import { VaultPanel } from './VaultPanel';
import { useHelp } from './HelpCenter';
import type { RunVault } from '@/services/vault';
import React, { useState } from 'react';
import { Modal } from './Modal';
import { LibraryInfo, ReindexReport, SavePreferences } from '@/types';
import { api } from '@/services/api';
import { useToast } from './Toast';
import { Moon, Sun, Monitor, Database, FolderCheck, LogOut, Save, Sliders, HelpCircle, BookOpen, Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';
import { EchoEditorPrototype } from '@/components/echo/EchoEditorPrototype';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  libraryInfo: LibraryInfo | null;
  onReindexed: () => void;
  theme: 'dark' | 'light' | 'system';
  onThemeChange: (theme: 'dark' | 'light' | 'system') => void;
  savePreferences: SavePreferences;
  onSavePreferencesChange: (prefs: SavePreferences) => void;
  onExit?: () => void;
  runVault: RunVault;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  libraryInfo,
  onReindexed,
  theme,
  onThemeChange,
  savePreferences,
  onSavePreferencesChange,
  onExit,
  runVault,
}) => {
  const { success, error } = useToast();
  const { openHelp } = useHelp();
  const [isReindexing, setIsReindexing] = useState(false);
  const [reindexResult, setReindexResult] = useState<ReindexReport | null>(null);
  const [isEchoLabOpen, setIsEchoLabOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'general' | 'storage' | 'help'>('general');

  const handleReindex = async () => {
    setIsReindexing(true);
    try {
      const report = await api.reindexLibrary();
      setReindexResult(report);
      success('Library Reindexed', `Scanned ${report.total_files_scanned} files, synced ${report.documents_indexed} documents.`);
      onReindexed();
    } catch (err) {
      error('Reindexing Failed', String(err));
    } finally {
      setIsReindexing(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Settings & Workspace Health"
      description="Configure appearance, saving preferences, storage paths, and backups."
      maxWidth="max-w-2xl"
    >
      {/* Tabs */}
      <div role="tablist" aria-label="Settings sections" className="flex items-center gap-1 border-b border-border/70 mb-4">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'general'}
          onClick={() => setActiveTab('general')}
          className={cn(
            'px-4 py-2 text-xs font-semibold border-b-2 transition-colors -mb-px',
            activeTab === 'general'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          General
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'storage'}
          onClick={() => setActiveTab('storage')}
          className={cn(
            'px-4 py-2 text-xs font-semibold border-b-2 transition-colors -mb-px',
            activeTab === 'storage'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          Storage &amp; Vault
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'help'}
          onClick={() => setActiveTab('help')}
          className={cn(
            'px-4 py-2 text-xs font-semibold border-b-2 transition-colors -mb-px',
            activeTab === 'help'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          )}
        >
          Help &amp; Guide
        </button>
      </div>

      <div className="space-y-5 max-h-[65vh] overflow-y-auto pr-1">
        {activeTab === 'general' && (
          <>
            {/* Appearance Section */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2.5">
                Interface Theme
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  onClick={() => onThemeChange('dark')}
                  className={cn(
                    'flex items-center justify-center gap-2 p-3 rounded-xl border text-[13px] font-medium transition-all',
                    theme === 'dark'
                      ? 'bg-accent border-primary text-primary font-semibold shadow-sm'
                      : 'bg-card border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  )}
                >
                  <Moon className="w-4 h-4" />
                  Charcoal &amp; Gold
                </button>
                <button
                  onClick={() => onThemeChange('light')}
                  className={cn(
                    'flex items-center justify-center gap-2 p-3 rounded-xl border text-[13px] font-medium transition-all',
                    theme === 'light'
                      ? 'bg-accent border-primary text-primary font-semibold shadow-sm'
                      : 'bg-card border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  )}
                >
                  <Sun className="w-4 h-4" />
                  Warm Ivory
                </button>
                <button
                  onClick={() => onThemeChange('system')}
                  className={cn(
                    'flex items-center justify-center gap-2 p-3 rounded-xl border text-[13px] font-medium transition-all',
                    theme === 'system'
                      ? 'bg-accent border-primary text-primary font-semibold shadow-sm'
                      : 'bg-card border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  )}
                >
                  <Monitor className="w-4 h-4" />
                  System Match
                </button>
              </div>
            </div>

            {/* Saving & Autosave Preferences */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2.5">
                Saving &amp; Autosave
              </label>
              <div className="space-y-2.5">
                {/* Mode selection */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSavePreferencesChange({ ...savePreferences, mode: 'automatic' })}
                    className={cn(
                      'flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all',
                      savePreferences.mode === 'automatic'
                        ? 'bg-accent border-primary text-primary shadow-sm'
                        : 'bg-card border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                    )}
                  >
                    <Save className="w-4 h-4 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[13px] font-semibold">Automatic Autosave</div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        Saves after inactivity (default).
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSavePreferencesChange({ ...savePreferences, mode: 'manual' })}
                    className={cn(
                      'flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all',
                      savePreferences.mode === 'manual'
                        ? 'bg-accent border-primary text-primary shadow-sm'
                        : 'bg-card border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                    )}
                  >
                    <Sliders className="w-4 h-4 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[13px] font-semibold">Manual Saving</div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        Save via Ctrl+S or Save button.
                      </div>
                    </div>
                  </button>
                </div>

                {/* Delay Slider (only in automatic mode) */}
                {savePreferences.mode === 'automatic' ? (
                  <div className="p-3 rounded-xl bg-muted/20 border border-border/70 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">Autosave Delay</span>
                      <span className="font-mono font-semibold text-primary px-2 py-0.5 rounded bg-primary/10">
                        {savePreferences.debounceSeconds} {savePreferences.debounceSeconds === 1 ? 'second' : 'seconds'}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="1"
                      value={savePreferences.debounceSeconds}
                      onChange={(e) =>
                        onSavePreferencesChange({
                          ...savePreferences,
                          debounceSeconds: Math.max(1, Math.min(10, parseInt(e.target.value, 10) || 3)),
                        })
                      }
                      className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                      <span>1s</span>
                      <span>3s (Default)</span>
                      <span>10s</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-2.5 rounded-xl bg-amber-950/20 border border-amber-800/40 text-xs text-amber-200/90">
                    Edits stay in memory until <kbd className="px-1 py-0.5 rounded bg-amber-900/40 text-[11px] font-mono border border-amber-700/60">Ctrl + S</kbd> or Save.
                  </div>
                )}

                <p className="text-[11px] text-muted-foreground/80">
                  Structural Universe, Book, and relationship edits save immediately in either mode.
                </p>
              </div>
            </div>

            {/* Keyboard Shortcuts Reference */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2">
                Keyboard Shortcuts
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded-lg bg-muted/10 border border-border/40">
                  <span className="text-muted-foreground text-[12.5px]">Universal Search</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-muted text-xs font-mono text-foreground border border-border">Ctrl + K</kbd>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-muted/10 border border-border/40">
                  <span className="text-muted-foreground text-[12.5px]">Save Document</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-muted text-xs font-mono text-foreground border border-border">Ctrl + S</kbd>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-muted/10 border border-border/40">
                  <span className="text-muted-foreground text-[12.5px]">New Document</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-muted text-xs font-mono text-foreground border border-border">Ctrl + N</kbd>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-muted/10 border border-border/40">
                  <span className="text-muted-foreground text-[12.5px]">Exit Application</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-muted text-xs font-mono text-foreground border border-border">Ctrl + Q</kbd>
                </div>
              </div>
            </div>

            {/* Developer Labs: Echo Library E0 Feasibility Prototype */}
            <div className="p-3.5 rounded-xl border border-primary/30 bg-primary/5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="p-1 rounded bg-primary/20 text-primary">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground">Echo Library E0 Labs Prototype</span>
                      <span className="text-[10px] uppercase font-bold px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                        Lab
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Isolated CodeMirror 6 prototype with mock lore recognition.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEchoLabOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-gold-hover hover:text-charcoal transition-colors shrink-0"
                >
                  Launch Lab
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'storage' && (
          <>
            {/* Top — Library Summary Stats & Storage Locations */}
            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-muted/20 border border-border/60">
                  <div className="text-xl font-serif font-semibold text-foreground">{libraryInfo?.document_count ?? 0}</div>
                  <div className="text-[10.5px] uppercase font-medium text-muted-foreground mt-0.5">Total Docs</div>
                </div>
                <div className="p-2.5 rounded-xl bg-muted/20 border border-border/60">
                  <div className="text-xl font-serif font-semibold text-primary">{libraryInfo?.poetry_count ?? 0}</div>
                  <div className="text-[10.5px] uppercase font-medium text-muted-foreground mt-0.5">Poems</div>
                </div>
                <div className="p-2.5 rounded-xl bg-muted/20 border border-border/60">
                  <div className="text-xl font-serif font-semibold text-primary">{libraryInfo?.philosophy_count ?? 0}</div>
                  <div className="text-[10.5px] uppercase font-medium text-muted-foreground mt-0.5">Philosophies</div>
                </div>
                <div className="p-2.5 rounded-xl bg-muted/20 border border-border/60">
                  <div className="text-xl font-serif font-semibold text-primary">{libraryInfo?.lorebook_count ?? 0}</div>
                  <div className="text-[10.5px] uppercase font-medium text-muted-foreground mt-0.5">Lorebooks</div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <div className="px-3 py-2.5 rounded-xl bg-muted/30 border border-border flex items-start gap-2.5">
                  <FolderCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">Canonical Content Directory (Markdown)</div>
                    <div className="text-[11px] font-mono text-muted-foreground break-all mt-0.5 select-all">
                      {libraryInfo?.library_path || 'Documents/MetaCognitionNotebook'}
                    </div>
                  </div>
                </div>

                <div className="px-3 py-2.5 rounded-xl bg-muted/30 border border-border flex items-start gap-2.5">
                  <Database className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">SQLite Rebuildable Index Database</div>
                    <div className="text-[11px] font-mono text-muted-foreground break-all mt-0.5 select-all">
                      {libraryInfo?.db_path || 'AppData/Local/com.metacognition.notebook/metadata.db'}
                    </div>
                  </div>
                </div>
              </div>

              {reindexResult && (
                <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-800/40 text-xs text-emerald-300">
                  Reindex complete: scanned {reindexResult.total_files_scanned} files, synced {reindexResult.documents_indexed} documents.
                  {reindexResult.errors.length > 0 && (
                    <div className="mt-1 text-rose-300">Errors: {reindexResult.errors.join(', ')}</div>
                  )}
                </div>
              )}
            </div>

            {/* Vault Summary, Actions & Backups (includes Reindex from Disk) */}
            <VaultPanel
              runVault={runVault}
              onReindex={handleReindex}
              isReindexing={isReindexing}
            />
          </>
        )}

        {activeTab === 'help' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <span className="p-2 rounded-lg bg-primary/15 text-primary shrink-0">
                  <BookOpen className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-serif font-semibold text-foreground">Help &amp; Guide</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Offline manual covering all studios, Echo Library, Houses, and Vault recovery. Press <kbd className="px-1 py-0.5 rounded bg-muted text-[11px] font-mono border border-border">F1</kbd> anytime.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openHelp('start')}
                className="px-3.5 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-gold-hover hover:text-charcoal transition-colors shrink-0"
              >
                Open Manual
              </button>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2.5">
                Quick Topics
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'start', label: 'Getting Started' },
                  { id: 'poetry', label: 'Poetry Studio & Cipher' },
                  { id: 'philosophy', label: 'Philosophy & Argument Web' },
                  { id: 'lorebook', label: 'Lorebook & Web of Thought' },
                  { id: 'vault', label: 'The Vault & Backups' },
                  { id: 'shortcuts', label: 'Shortcuts & Troubleshooting' },
                ].map(topic => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => openHelp(topic.id)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border/70 bg-card hover:bg-accent/50 hover:border-primary/40 text-xs font-medium text-foreground text-left transition-colors"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="truncate">{topic.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {isEchoLabOpen && (
          <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex flex-col p-4 animate-in fade-in duration-150">
            <div className="flex-1 rounded-2xl border border-border shadow-2xl overflow-hidden bg-card flex flex-col">
              <EchoEditorPrototype onClose={() => setIsEchoLabOpen(false)} />
            </div>
          </div>
        )}
      </div>

      {/* Footer info (pinned below scroll area) */}
      <div className="pt-3 mt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex flex-col">
            <span>MetaCognition Notebook v0.8.0 Beta 4 (Desktop Edition — Prerelease)</span>
            <span className="text-[11px] text-muted-foreground/60">Tauri 2 + Rust + SQLite</span>
          </div>
          {onExit && (
            <button
              onClick={onExit}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 text-xs font-medium transition-colors"
              title="Save changes and close application"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit Application</span>
            </button>
          )}
      </div>
    </Modal>
  );
};
