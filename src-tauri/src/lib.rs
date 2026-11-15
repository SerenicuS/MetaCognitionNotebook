pub mod models;
pub mod db;
pub mod storage;
pub mod commands;
pub mod organization;
pub mod vault;
pub mod portable;
pub mod notebook;
pub mod cipher;
pub mod thought;
pub mod music;
pub mod publication;

use tauri::Manager;

pub(crate) fn file_manager_command(path: &std::path::Path) -> std::process::Command {
    #[cfg(windows)]
    let mut cmd = std::process::Command::new("explorer.exe");
    #[cfg(target_os = "macos")]
    let mut cmd = std::process::Command::new("open");
    #[cfg(all(unix, not(target_os = "macos")))]
    let mut cmd = std::process::Command::new("xdg-open");
    cmd.arg(path);
    cmd
}

/// Opens an existing directory in the platform's file manager.
pub(crate) fn open_directory_in_file_manager(path: &std::path::Path) -> Result<(), String> {
    if path
        .components()
        .any(|c| matches!(c, std::path::Component::ParentDir))
    {
        return Err("Invalid directory path: parent traversal is not allowed".into());
    }
    if !path.is_dir() {
        return Err(format!("Directory does not exist: {}", path.display()));
    }
    file_manager_command(path)
        .spawn()
        .map_err(|e| format!("Failed to open file manager: {}", e))?;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            // Resolve Documents/MetaCognitionNotebook directory
            let doc_dir = app.path().document_dir().unwrap_or_else(|_| {
                std::env::current_dir().unwrap_or_else(|_| std::path::PathBuf::from("."))
            });
            let library_root = doc_dir.join("MetaCognitionNotebook");

            let local_data_dir = app.path().app_local_data_dir().map_err(std::io::Error::other)?;
            let manager = notebook::NotebookManager { data: local_data_dir.clone(), default: notebook::Slot {
                root: library_root, index: local_data_dir.join("metadata.db"),
            }};
            let initialize = || -> Result<_, String> {
                let lock = manager.lock()?;
                let state = manager.startup()?;
                Ok((state,lock))
            };
            let (state, lock) = initialize().map_err(|error| {
                rfd::MessageDialog::new().set_title("Notebook recovery needs attention")
                    .set_description(format!("{error}\n\nNo notebook was replaced. Keep the original notebook, Vault backups, Notebooks and NotebookActivations folders. Restore a verified backup to a separate folder for inspection. Close other app instances before retrying.\nApp data: {}", local_data_dir.display()))
                    .set_level(rfd::MessageLevel::Error).show();
                std::io::Error::other(error)
            })?;
            app.manage(state);
            app.manage(notebook::NotebookRuntime { manager, _lock: lock });

            // Ensure Music directory and standard category subfolders exist
            let _ = music::resolve_music_dir(app.handle());

            Ok(())
        })
        .on_window_event(|window, event| {
            if let tauri::WindowEvent::Destroyed = event {
                // Ensure process terminates cleanly when the window is destroyed
                window.app_handle().exit(0);
            }
        })
        .invoke_handler(tauri::generate_handler![
            portable::portable_universe_export,
            portable::portable_universe_inspect,
            portable::portable_universe_import_preview,
            portable::portable_universe_import_commit,
            portable::portable_universe_recover_imports,
            commands::portable_universe_has_pending_journal,
            publication::lorebook_publish_preview,
            publication::lorebook_publish_markdown,
            publication::lorebook_publish_pdf,
            thought::thought_get,
            thought::thought_save,
            commands::get_library_info,
            commands::list_documents,
            commands::get_document,
            commands::create_document,
            commands::save_document,
            commands::rename_document,
            commands::delete_document,
            commands::reindex_library,
            commands::search_documents,
            commands::list_tags,
            commands::update_organization,
            commands::manage_tag,
            commands::list_houses,
            commands::get_house,
            commands::create_house,
            commands::update_house,
            commands::archive_house,
            commands::restore_house,
            commands::move_document_to_house,
            commands::assign_universe_to_house,
            commands::create_universe_in_house,
            commands::move_universe_to_house,
            commands::recover_pending_universe_moves,
            commands::inspect_house_integrity,
            commands::exit_app,
            commands::save_export_file,
            commands::pick_file_dialog,
            commands::pick_save_dialog,
            notebook::vault_activate,
            notebook::vault_activation_status,
            notebook::vault_rollback,
            notebook::vault_restart,
            vault::vault_history,
            vault::vault_create,
            vault::vault_verify,
            vault::vault_choose,
            vault::vault_restore,
            vault::vault_open_folder,
            cipher::cipher_list_dictionaries,
            cipher::cipher_get_dictionary,
            cipher::cipher_save_dictionary,
            cipher::cipher_delete_dictionary,
            cipher::cipher_export_dictionary,
            cipher::cipher_import_dictionary,
            cipher::cipher_list_vocabulary_pools,
            cipher::cipher_get_vocabulary_sample,
            cipher::cipher_import_vocabulary_pool,
            cipher::cipher_delete_vocabulary_pool,
            music::music_list_tracks,
            music::music_get_track_bytes,
            music::music_open_folder,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::ffi::OsStr;

    #[test]
    fn open_directory_rejects_missing_and_traversal_paths() {
        let dir = tempfile::tempdir().unwrap();
        let traversal = dir.path().join("..").join("somewhere");
        assert!(open_directory_in_file_manager(&traversal).is_err());

        let missing = dir.path().join("does-not-exist");
        assert!(open_directory_in_file_manager(&missing).is_err());
    }

    #[test]
    fn file_manager_command_uses_platform_opener() {
        let dir = tempfile::tempdir().unwrap();
        let cmd = file_manager_command(dir.path());
        #[cfg(windows)]
        let expected = "explorer.exe";
        #[cfg(target_os = "macos")]
        let expected = "open";
        #[cfg(all(unix, not(target_os = "macos")))]
        let expected = "xdg-open";
        assert_eq!(cmd.get_program(), OsStr::new(expected));
        let args: Vec<&OsStr> = cmd.get_args().collect();
        assert_eq!(args, vec![dir.path().as_os_str()]);
    }
}
