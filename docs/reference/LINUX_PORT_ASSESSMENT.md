# MetaCognition Notebook — Linux Port & Cross-Platform Assessment

**Date:** 2026-11-15  
**Target Version:** `0.8.0-beta.4`  
**Scope:** Assessment-only pass on Fedora KDE Plasma (`x86_64`, WebKitGTK 4.1, Node 22, stable Rust). No source, config, or lockfiles were modified.  
**Goal:** First-class Windows + Linux support (macOS only if low-cost).

## Table of Contents

- [1. Baseline Verification Results (Linux `x86_64`)](#1-baseline-verification-results-linux-x86_64)
- [2. Prioritized Issue List](#2-prioritized-issue-list)
- [3. Codebase Audit Summary (By Category)](#3-codebase-audit-summary-by-category)
- [4. Data Portability Analysis (Windows ↔ Linux)](#4-data-portability-analysis-windows--linux)
- [5. Linux Packaging Plan](#5-linux-packaging-plan)
- [6. Proposed GitHub Actions Matrix (`windows-latest` + `ubuntu`)](#6-proposed-github-actions-matrix-windows-latest--ubuntu)
- [7. New Tests Needed for Cross-Platform Safety](#7-new-tests-needed-for-cross-platform-safety)
- [8. Where Unsure / Needs Runtime Verification on Fedora KDE Plasma](#8-where-unsure--needs-runtime-verification-on-fedora-kde-plasma)

---

## 1. Baseline Verification Results (Linux `x86_64`)

Current test counts, verification results, and the pre-Phase 1 baseline snapshot are maintained in [STATUS.md](../STATUS.md#4-linux-port--cross-platform-support-linux-port).

> **Post-assessment implementation status (`linux-port`):**
> - **Phase 1 completed (`6df3e5a`–`ee4698a`):** Fixed all 18 `cargo clippy --all-targets -- -D warnings` lints; unified `vault_open_folder` and `music_open_folder` via a shared cross-platform `open_directory_in_file_manager` helper (`explorer` / `open` / `xdg-open`); resolved bundled Emotional Cipher vocabulary via Tauri `resource_dir`; added `scripts/rpm-version.mjs` for `.deb`/`.rpm` bundling (`0.8.0-beta.4` → RPM `0.8.0` / `0.beta.4`).
> - **Icons & WebKitGTK UI fixes completed (`0b1f831`–`77bb2ca`):** Regenerated standard Linux hicolor icons (`32`, `48`, `64`, `128`, `256`, `512` px) ordered largest-first in `tauri.conf.json`; generated 66 Lanczos `srcset` variants for in-app brand/studio icons; added `color-scheme: dark`/`light` + native `<select>` styling and accessible `SelectDropdown` for Poetic Form.
> - **Phase 2 items** (`sync_all()` on parent directories, CRLF normalization on raw reads, GStreamer `.m4a`/`.aac` fallback notes, Linux font fallbacks, CI matrix) remain planned below.

---

## 2. Prioritized Issue List

### A. Blockers (Must Fix for Linux Release)

1. **RPM bundling fails on pre-release hyphenated version (`0.8.0-beta.4`)**
   - **Location:** `src-tauri/tauri.conf.json:4`, `package.json:4`, `src-tauri/Cargo.toml:3`
   - **Root Cause:** `rpmbuild` rejects `-` in the RPM `Version:` tag. Tauri passes `version` directly unless overridden or mapped.
   - **Fix:** Use `tauri.conf.json` `bundle.linux.rpm.release` (or CI version-splitting script) to map `0.8.0-beta.4` → RPM `Version: 0.8.0` and `Release: 0.beta.4` (or `0.1.beta.4` so `0.8.0` final upgrades cleanly).
   - **Effort:** S (1–2 hours, including CI/scripted mapping).

2. **Bundled Emotional Cipher vocabulary fails to resolve in installed Linux packages**
   - **Location:** `src-tauri/src/cipher.rs:153-180` (`resolve_bundled_vocabulary_path`)
   - **Root Cause:** Searches only CWD-relative paths (`resources/dictionaries/random_words.txt`, `../resources/...`) and `std::env::current_exe().parent()?.join("resources/...")`. On Windows NSIS, `resources/` sits next to the `.exe`. On Linux `.deb`/`.rpm`, the binary is in `/usr/bin/` while Tauri places `bundle.resources` under `/usr/lib/<product>/resources/` (and inside AppImage under `usr/lib/<product>/resources/`).
   - **Fix:** Pass `app.path().resource_dir()` (from `tauri::Manager`) into `resolve_bundled_vocabulary_path` as the primary lookup path, keeping CWD/exe fallbacks for `cargo test` and dev mode.
   - **Effort:** S (1–2 hours).

3. **`vault_open_folder` is explicitly disabled on non-Windows platforms**
   - **Location:** `src-tauri/src/vault.rs:1020-1036`
   - **Root Cause:** `#[cfg(not(windows))]` returns `Err("Open folder is available on Windows".into())`, whereas `music_open_folder` (`src-tauri/src/music.rs:227-255`) already implements `explorer.exe` / `open` / `xdg-open`.
   - **Fix:** Extract a shared `open_directory_in_file_manager(path: &Path)` helper using `explorer.exe` (Windows), `open` (macOS), and `xdg-open` (Linux/Unix) and call it from both `vault_open_folder` and `music_open_folder`.
   - **Effort:** XS (< 30 mins).

4. **`cargo clippy --all-targets -- -D warnings` fails with 18 errors**
   - **Location:** `src-tauri/src/storage.rs:1450`, `src-tauri/src/cipher.rs` (4 lints), `src-tauri/src/publication/generator.rs` (12 lints), `src-tauri/src/publication/pdf.rs:108`
   - **Root Cause:** Accumulated Clippy lints (`single_char_add_str`, `unnecessary_map_or`, `new_without_default`, `too_many_arguments`, etc.) fail strict CI gates.
   - **Fix:** Address the 18 lints (or add targeted `#[allow(clippy::too_many_arguments)]` where appropriate).
   - **Effort:** S (30–60 mins).

---

### B. Should-Fix (Reliability, UX, & Linux Parity)

5. **WebKitGTK `<a download>` on `blob:` URLs for `.mckey` and `.mccipher` exports**
   - **Location:** `src/components/studios/EmotionalCipherModal.tsx:847`, `:880`
   - **Root Cause:** Browser-style `a.download = ...; a.click()` on `blob:` URLs is unreliable in WebKitGTK inside Tauri unless download requests are explicitly intercepted, whereas `commands::save_export_file` + `pick_save_dialog` (`src-tauri/src/commands.rs:940`) uses native `rfd` dialogs.
   - **Fix:** Route `.mckey` and `.mccipher` exports through `pick_save_dialog` + `save_export_file` (or verify WebKitGTK download handling in `tauri dev`).
   - **Effort:** S (1–2 hours).

6. **Parent directory `fsync` missing after atomic `fs::rename` on POSIX filesystems**
   - **Location:** `src-tauri/src/notebook.rs:126-134`, `src-tauri/src/storage.rs:273-277`, `:625-630`, `:975-980`, `src-tauri/src/vault.rs:776-792`, `:884-928`, `src-tauri/src/portable/import_commit.rs:129-134`
   - **Root Cause:** Every atomic write calls `file.sync_all()` and `drop(file)` before `fs::rename()`, which is great for NTFS and prevents Windows sharing-violation errors. However, on Linux (`ext4`, `btrfs`, `xfs`), `fsync` on the file does not flush the directory entry created/updated by `fs::rename()` or `fs::create_dir_all()`. On sudden power loss, the renamed file can disappear or revert.
   - **Fix:** Add a `#[cfg(unix)]` helper `sync_parent_dir(path: &Path)` that opens the parent directory and calls `sync_all()` (ignoring `EINVAL` on filesystems that don't support dir fsync), and invoke it after `fs::rename` in `notebook.rs`, `storage.rs`, `vault.rs`, and `import_commit.rs`.
   - **Effort:** S (1–2 hours).

7. **Audio codec availability on Fedora Linux for `.m4a` / `.aac` / `.mp3`**
   - **Location:** `src-tauri/src/music.rs:7`, `src/utils/atmosphere.ts:147-160`, `src/components/atmosphere/WritingAtmospherePlayer.tsx:130-143`
   - **Root Cause:** `WritingAtmospherePlayer` plays `Blob` URLs via HTML5 `<audio>`. On Linux, WebKitGTK 4.1 delegates decoding to GStreamer. `.wav`, `.ogg`, and `.flac` work out of the box on Fedora, `.mp3` works with `mpg123` (included in modern Fedora), **but `.m4a` and `.aac` frequently fail on stock Fedora** without `gstreamer1-libav` / `gstreamer1-plugins-bad-free` / RPM Fusion codecs.
   - **Fix:** Test playback of all 6 formats in `tauri dev` on Fedora; surface a clear user-facing error message when `audioRef.current.play()` rejects with `NotSupportedError` (suggesting `.ogg`/`.flac`/`.mp3` or installing GStreamer AAC codecs), and document codec requirements for Linux users.
   - **Effort:** S (1–2 hours, mostly verification + error UX).

8. **External CRLF (`\r\n`) sensitivity in Markdown frontmatter parsing**
   - **Location:** `src-tauri/src/storage.rs:16-17`, `:831`, `:907`, `:1005`, `:1101`
   - **Root Cause:** `FRONTMATTER_PREFIX = "---json\n"` and `FRONTMATTER_SUFFIX = "\n---\n"`. Files written by the app always use LF (`\n`), so app-generated files are safe. However, if a user edits a `.md` file in a Windows editor (e.g. Notepad) that converts line endings to `\r\n`, `strip_prefix("---json\n")` fails and the file is misparsed as raw markdown (exposing the JSON frontmatter in the body).
   - **Fix:** Accept both `---json\n` / `\n---\n` and `---json\r\n` / `\r\n---\r\n` (normalizing frontmatter delimiters on parse while preserving body line endings or normalizing consistently).
   - **Effort:** S (1–2 hours).

9. **Uncommitted `rfd` GTK3 feature in `src-tauri/Cargo.toml` & Linux system dependency docs**
   - **Location:** `src-tauri/Cargo.toml:28`
   - **Root Cause:** `rfd = { version = "0.17", default-features = false, features = ["gtk3"] }` is currently uncommitted. Without `gtk3` (or `xdg-portal`), `rfd` fails to compile on Linux. Note: `gtk3` feature is safe on Windows/macOS as well (ignored on non-Linux targets), and avoids `ashpd`/portal async runtime conflicts, though Flatpak/sandboxed environments prefer `xdg-portal`.
   - **Fix:** Commit `features = ["gtk3"]` cleanly and document Linux build prerequisites (`webkit2gtk4.1-devel`, `gtk3-devel`, `openssl-devel`, `libappindicator-gtk3-devel`, `librsvg2-devel`).
   - **Effort:** XS (< 30 mins).

10. **Windows-centric copy in Help Manual**
    - **Location:** `src/help/manual.ts:43`, `:73`
    - **Root Cause:** Manual steps explicitly say `"open the application's local Music directory in Windows File Explorer"`, `"AppData\\Local\\com.metacognition.notebook\\Music"`, and `"native Windows file save dialog"`.
    - **Fix:** Update phrasing to OS-neutral terms (`system file manager`, `native save dialog`) and list both Windows (`%LOCALAPPDATA%\com.metacognition.notebook\Music`) and Linux (`~/.local/share/com.metacognition.notebook/Music`) paths.
    - **Effort:** XS (< 30 mins).

---

### C. Nice-to-Have (Polish & Ergonomics)

11. **Web font fallback & offline typography on Linux**
    - **Location:** `tailwind.config.js:71-75`, `src/index.css:59`
    - **Root Cause:** `fontFamily` lists `Inter`, `Cormorant Garamond`, `Merriweather`, `JetBrains Mono`, `Fira Code`, and Windows-only fallbacks (`Segoe UI`, `Cambria`, `Times New Roman`, `Georgia`, `Consolas`). None of these fonts are bundled in `src/` or `public/` and none are preinstalled on stock Fedora KDE (which ships `Noto Sans`, `Noto Serif`, `Liberation Sans/Serif/Mono`, `DejaVu`).
    - **Fix:** Add Linux system serif/sans/mono fallbacks (`"Noto Serif"`, `"Liberation Serif"`, `"Noto Sans"`, `"Liberation Mono"`) to `tailwind.config.js`, or bundle WOFF2 files for `Cormorant Garamond` / `Inter` / `JetBrains Mono` in `src/assets/fonts/` for identical offline typography across Windows and Linux (especially in Poetry Studio).
    - **Effort:** S–M (30 mins for fallback list; 2–3 hours to bundle WOFF2).

12. **AppImage bundling & `linuxdeploy` verification**
    - **Location:** `src-tauri/tauri.conf.json:31` (`targets: "all"`)
    - **Root Cause:** AppImage has not yet been built/tested on Fedora. On modern Fedora (glibc/libharfbuzz/libgdk_pixbuf), Tauri's `linuxdeploy` often fails unless `NO_STRIP=true` is set, and AppImages may require `fuse` or `--appimage-extract-and-run` in containers/CI.
    - **Fix:** Test `npx tauri build --bundles appimage` on Fedora and configure `NO_STRIP=true` in CI if needed.
    - **Effort:** S (1–2 hours).

13. **WebKitGTK visual & shortcut runtime verification**
    - **Location:** `src/index.css:68,75` (`background-attachment: fixed`), `src/index.css:79-92` (`::-webkit-scrollbar`), `src/components/editor/MarkdownEditor.tsx:700-725` (`Alt+E`, `Alt+B`, `Alt+R`, `Mod-Shift-E/B/R`), `src/App.tsx:1005,1045` (`F1`, `Ctrl+S`)
    - **Details:** Code-level audit shows no broken APIs, and `::-webkit-scrollbar` is supported by WebKitGTK. However, `background-attachment: fixed` can cause scroll jank or compositing artifacts in WebKitGTK, and KDE Plasma / WebKitGTK shortcut interception (`Alt+E/B/R`, `Ctrl+Shift+E/B/R`, `F1`) cannot be verified statically.
    - **Effort:** S (1 hour manual smoke test in `tauri dev` on KDE Plasma).

14. **Large frontend bundle chunk warning**
    - **Location:** `vite.config.ts` (`dist/assets/index-*.js` is 2.24 MB)
    - **Fix:** Configure `build.rollupOptions.output.manualChunks` (not Linux-specific, but improves startup/memory on WebKitGTK).
    - **Effort:** S (1 hour).

---

## 3. Codebase Audit Summary (By Category)

| Audit Area | Findings |
|---|---|
| **Path separators & string-built paths** | Rust backend consistently uses `PathBuf::join()` (`storage.rs`, `notebook.rs`, `vault.rs`, `music.rs`, `cipher.rs`). Relative paths are normalized with `.replace('\\', "/")` (`music.rs:182`, `portable/collect.rs:39`) and `vault::safe_path` (`vault.rs:109`) explicitly rejects `\` and drive prefixes. |
| **Case-sensitivity hazards** | Folder names `Poetry`, `Philosophy`, `Lorebooks`, `Manuscripts` (`storage.rs:39-41,863-868,1148`), `Dictionaries` (`cipher.rs:183`), and `Vault` (`vault.rs:1023`) are TitleCase. On Linux (`ext4`), manually placed lowercase folders (e.g. `lorebooks/`) will be ignored. Conversely, `vault::unique_names` (`vault.rs:223-230`) rejects case-colliding filenames (`Poem.md` + `poem.md`) using `.to_uppercase()` so Linux notebooks cannot produce archives that break Windows NTFS. |
| **`cfg(windows)` / `cfg(target_os)`** | • `src-tauri/src/main.rs:1` (`windows_subsystem = "windows"`) — standard.<br>• `src-tauri/src/music.rs:230-250` — handles Windows, macOS, and Linux (`xdg-open`).<br>• `src-tauri/src/portable/collect.rs:19-25` & `src-tauri/src/vault.rs:90-98` — `MetadataExt` reparse-point check on Windows, `is_symlink()` on non-Windows.<br>• `src-tauri/src/vault.rs:1025-1036` — **broken on Linux** (returns error). |
| **App data & notebook root** | `src-tauri/src/lib.rs:21-29` uses `app.path().document_dir()` (`~/Documents/MetaCognitionNotebook` on Linux via `xdg-user-dirs`) and `app.path().app_local_data_dir()` (`~/.local/share/com.metacognition.notebook`). `NotebookActivations/*.json` (`notebook.rs:18-30`) stores machine-local absolute `PathBuf`s, which is correct for local state and not exported in `.mcbackup`. |
| **Atomic write, fsync, locking** | `notebook.rs:52-68` uses `fs2::FileExt::try_lock_exclusive` on `notebook.lock` (works via `flock` on Linux). All atomic writes use temp file + `sync_all()` + `drop(file)` + `fs::rename()`, plus `fs2::available_space` (`vault.rs:654`, `statvfs` on Linux). Missing: parent-directory `fsync` after `fs::rename()`. |
| **CRLF / LF sensitivity** | App-written `.md` files always use `\n`. Frontmatter parser (`storage.rs:16-17,831`) requires `\n` and will misparse externally CRLF-edited files. Frontend (`PoetryStudio.tsx:61`, `echoReconciliation.ts:11`, `emotionalCipher.ts:200`) normalizes `\r\n` → `\n`. |
| **ZIP entry naming** | `.mcbackup` (`vault.rs:108-151,754-773`) and `.mcuniverse` (`portable.rs:576-586`) strictly enforce `/` separators, reject `\`, reject Windows reserved names (`CON`, `PRN`, `AUX`, `NUL`, `COM1-9`, `LPT1-9`), reject symlinks, and enforce case-insensitive uniqueness. |
| **Capabilities & updater** | `src-tauri/capabilities/default.json` uses minimal core permissions (`core:default`, `core:window:allow-destroy`, `core:window:allow-close`, `core:app:allow-exit`). No Tauri updater plugin is configured. |
| **PDF generation** | `src-tauri/src/publication/pdf.rs:10-63` and `src/utils/lorebookPdf.ts:15-89` (`jsPDF`) use standard PDF Type 1 `Times`/`Helvetica` with WinAnsi sanitization; no OS font path dependencies. |

---

## 4. Data Portability Analysis (Windows ↔ Linux)

| Artifact | Windows → Linux | Linux → Windows | Notes |
|---|---|---|---|
| **`.mcbackup`** (Vault) | **Yes** | **Yes** | ZIP with `/` paths, UTF-8 JSON/Markdown, SHA-256 manifest, Windows-reserved-name & case-collision guards enforced on all platforms (`vault.rs:108-151,223-242`). |
| **`.mcuniverse`** (Portable Universe) | **Yes** | **Yes** | Shares `vault::safe_path` and `vault::unique_names` (`portable/collect.rs:40,48`); `/` paths only; relative asset paths normalized. |
| **`.mcpoem` / `.mckey` / `.mccipher`** | **Yes** | **Yes** | Pure UTF-8 JSON (`emotionalCipher.ts`, `cipher.rs`). Caveat: `.mckey`/`.mccipher` UI export uses `<a download>` (`EmotionalCipherModal.tsx:847,880`), which needs WebKitGTK verification. |
| **Raw Notebook Folder** (copied manually) | **Yes** (with caveat) | **Mostly Yes** (with caveats) | App-created folders use TitleCase (`Poetry/`, `Lorebooks/`, etc.) and LF (`\n`). Caveats: (1) Externally CRLF-edited `.md` files fail frontmatter parsing (`storage.rs:831`); (2) A Linux-created folder with two case-differing files (`Poem.md` & `poem.md`) or Windows-reserved names (`CON.md`) will collide/fail when copied to Windows NTFS. |

### Existing Cross-Platform / Portability Tests
- `src-tauri/src/vault/tests.rs`: `unsafe_windows_paths_traversal_and_nested_backups_are_rejected`, `windows_device_aliases_and_unicode_case_aliases_are_rejected`, `complete_library_roundtrip_preserves_studios_metadata_attachments_archives_and_catalog`
- `src-tauri/src/portable/tests.rs` & `tests_l2a.rs` / `tests_l2b.rs`: ZIP entry validation, manifest limits, universe remapping
- `src-tauri/tests/poetry_release_integrity.rs`: `.mcpoem` / `.mckey` boundary and Vault restore integrity
- `src-tauri/src/music.rs:261+`: `test_path_traversal_prevention`, `test_scan_music_directory_filters_and_groups`

---

## 5. Linux Packaging Plan

### Target Formats
1. **`.deb` (Debian / Ubuntu / Mint)** — Already builds cleanly via `npx tauri build --bundles deb`. Outputs to `target/release/bundle/deb/`.
2. **`.rpm` (Fedora / RHEL / openSUSE)** — Currently blocked by `0.8.0-beta.4` containing `-`.
   - **Solution:** In `tauri.conf.json` (or CI `--config` override), keep `version: "0.8.0"` for RPM and set `bundle.linux.rpm.release: "0.beta.4"` (or `"1"` for stable releases). Verify desktop file, icon installation, and `resources/` under `/usr/lib/meta-cognition-notebook/resources/` (once Blocker #2 is fixed).
3. **`AppImage` (Distro-agnostic portable Linux)** — Not yet tested.
   - **Solution:** Run `NO_STRIP=true npx tauri build --bundles appimage` on Fedora (or Ubuntu 22.04/24.04 in CI for maximum glibc compatibility — **AppImages built on older Ubuntu LTS glibc run on Fedora, whereas AppImages built on newer Fedora glibc often fail on older Ubuntu/Debian**).
4. **Flatpak (Flathub / Fedora Software)** — Optional future target.
   - **Notes:** Requires a `flatpak-builder` manifest (`org.metacognition.Notebook`) using `org.gnome.Platform` + `org.freedesktop.Sdk.Extension.rust-stable` + `node22`. Note that `rfd` with `features = ["gtk3"]` works inside Flatpak when `--filesystem=home` or portal file chooser is used, though switching `rfd` to `xdg-portal` (or `gtk3` with GTK's `GtkFileChooserNative`) gives native portal integration. `xdg-open` works via Flatpak's `org.freedesktop.portal.OpenURI`.

### Recommended Linux Build Dependencies (Fedora)
```bash
sudo dnf install webkit2gtk4.1-devel openssl-devel curl wget file libappindicator-gtk3-devel librsvg2-devel gtk3-devel
```

---

## 6. Proposed GitHub Actions Matrix (`windows-latest` + `ubuntu`)

No `.github/workflows/` directory currently exists. Recommended `.github/workflows/ci.yml`:

```yaml
name: CI & Cross-Platform Build

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test-and-lint:
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-22.04, windows-latest]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - uses: dtolnay/rust-toolchain@stable
        with:
          components: clippy
      - uses: Swatinem/rust-cache@v2
        with:
          workspaces: src-tauri

      - name: Install Linux system dependencies
        if: runner.os == 'Linux'
        run: |
          sudo apt-get update
          sudo apt-get install -y libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf libgtk-3-dev libssl-dev

      - run: npm ci
      - run: npx tsc --noEmit
      - run: npm test
      - run: npm run build
      - run: cargo test --manifest-path src-tauri/Cargo.toml
      - run: cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings

  bundle:
    needs: test-and-lint
    if: github.event_name == 'push'
    strategy:
      fail-fast: false
      matrix:
        include:
          - os: windows-latest
            bundles: nsis
          - os: ubuntu-22.04
            bundles: deb,rpm,appimage
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - uses: dtolnay/rust-toolchain@stable
      - uses: Swatinem/rust-cache@v2
        with:
          workspaces: src-tauri

      - name: Install Linux bundle dependencies
        if: runner.os == 'Linux'
        run: |
          sudo apt-get update
          sudo apt-get install -y libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf libgtk-3-dev libssl-dev rpm

      - run: npm ci
      - name: Build Tauri bundles (Windows)
        if: runner.os == 'Windows'
        uses: tauri-apps/tauri-action@v0
        with:
          args: --bundles nsis

      - name: Build Tauri bundles (Linux)
        if: runner.os == 'Linux'
        env:
          NO_STRIP: "true"
        uses: tauri-apps/tauri-action@v0
        with:
          # Map pre-release version for RPM if version contains '-'
          args: --bundles deb,rpm,appimage
```

> **CI Note:** Building Linux `.deb`/`.rpm`/AppImage on `ubuntu-22.04` ensures the resulting `AppImage` links against an older `glibc` (2.35), making it compatible with Fedora, Ubuntu 22.04+, and Debian 12+.

---

## 7. New Tests Needed for Cross-Platform Safety

1. **CRLF frontmatter parsing test (`src-tauri/src/storage.rs`)**
   - Verify `parse_document_content` and `update_document_house_id` correctly parse `---json\r\n...\r\n---\r\n` files edited externally on Windows without falling back to raw markdown.
2. **Bundled resource resolution test (`src-tauri/src/cipher.rs`)**
   - Verify `resolve_bundled_vocabulary_path` resolves from an explicit `resource_dir` path (simulating `/usr/lib/<app>/resources/` on Linux) in addition to CWD/exe-adjacent paths.
3. **Case-sensitivity & Windows-reserved-name notebook scan test (`src-tauri/src/storage.rs` / `vault.rs`)**
   - On Linux, create a test temp library containing `Poetry/Note.md` and `Poetry/note.md` (or `Poetry/CON.md`) and assert that Vault capture (`vault::create`) rejects them with an explicit portability error rather than producing an un-restorable Windows archive.
4. **Parent directory `fsync` / atomic write test (`src-tauri/src/notebook.rs`, `storage.rs`)**
   - Unit test verifying `sync_parent_dir` succeeds on Linux directories without `EINVAL`/`EISDIR` regressions.
5. **Cross-OS fixture roundtrip test (`.mcbackup`, `.mcuniverse`, `.mcpoem`, `.mckey`, `.mccipher`)**
   - Check in a small Windows-generated `.mcbackup` and `.mcuniverse` fixture (including attachments and a CRLF-normalized note) and run `vault::verify` + `vault::restore_separate` + `portable_universe_inspect` in CI on both `ubuntu-22.04` and `windows-latest`.

---

## 8. Where Unsure / Needs Runtime Verification on Fedora KDE Plasma

Because this pass was static + CLI test/build only (no GUI session launched), the following must be verified manually in `npm run tauri dev` and the installed `.rpm`/`.deb`/`AppImage` on Fedora KDE Plasma:

1. **KDE Menu Launch & Tray/Window Behavior:** Confirm whether the `.deb` / `.rpm` desktop entry launches cleanly on Wayland vs XWayland (`WEBKIT_DISABLE_DMABUF_RENDERER=1` is sometimes needed on NVIDIA/Wayland with WebKitGTK 4.1).
2. **Audio Codec Playback:** Test `.mp3`, `.wav`, `.ogg`, `.flac`, `.m4a`, and `.aac` in Writing Atmosphere Player on stock Fedora (specifically `.m4a`/`.aac` GStreamer support).
3. **`<a download>` Exports:** Test `.mckey` and `.mccipher` export buttons in `EmotionalCipherModal.tsx` inside WebKitGTK to see if `blob:` downloads save to `~/Downloads` or silently no-op.
4. **Keyboard Shortcuts:** Test `Alt+E`, `Alt+B`, `Alt+R`, `Mod-Shift-E/B/R`, `Ctrl+S`, and `F1` inside CodeMirror and modals under KDE Plasma for any WM/WebKit shortcut collisions.
5. **CSS & Font Rendering:** Visually inspect Poetry Studio, dark/light atmospheric vignette (`background-attachment: fixed`), and custom scrollbars in WebKitGTK 4.1.
6. **AppImage Build:** Run `NO_STRIP=true npx tauri build --bundles appimage` on Fedora and verify the resulting `.AppImage` launches.
