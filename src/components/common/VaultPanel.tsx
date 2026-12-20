import React, { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { VaultEmblem } from './BrandIcon';
import { VaultPreviewCard } from './VaultPreviewCard';
import { ActiveNotebookConfirmation } from './ActiveNotebookConfirmation';
import type { ActivationStatus } from '@/services/vault';
import { api, isTauri } from '@/services/api';
import { backupSize, type RunVault, type VaultHistory, type VaultPreview, type VaultRestore, type VaultPhase } from '@/services/vault';

export interface VaultPanelProps {
  runVault: RunVault;
  onReindex?: () => void;
  isReindexing?: boolean;
}

export const VaultPanel: React.FC<VaultPanelProps> = ({ runVault, onReindex, isReindexing = false }) => {
  const [history, setHistory] = useState<VaultHistory | null>(null);
  const [preview, setPreview] = useState<VaultPreview | null>(null);
  const [restored, setRestored] = useState<VaultRestore | null>(null);
  const [status, setStatus] = useState('');
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [activation, setActivation] = useState<ActivationStatus | null>(null);
  const [returnConfirmed, setReturnConfirmed] = useState(false);
  const desktop = isTauri();
  const refresh = async () => { setHistory(await api.vaultHistory()); };
  useEffect(() => {
    if (!desktop) return;
    let current = true;
    api.vaultActivationStatus().then(value => { if (current) setActivation(value); }).catch(() => {});
    api.vaultHistory().then(value => { if (current) setHistory(value); }).catch(error => { if (current) { setFailed(true); setStatus(String(error)); } });
    return () => { current = false; };
  }, [desktop]);
  const perform = async (phase: VaultPhase, action: () => Promise<VaultPreview | null>) => {
    setBusy(true); setFailed(false); setStatus(`${phase}...`); setRestored(null); setPreview(null);
    try {
      const selected = await runVault(phase, action);
      if (selected) { setPreview(selected); setStatus('Verified. Review the backup before choosing whether to restore.'); }
      else setStatus('No backup selected.');
      await refresh();
    } catch (error) { setFailed(true); setStatus(`Failed: ${String(error)}`); }
    finally { setBusy(false); }
  };
  const restore = async () => {
    if (!preview) return;
    setBusy(true); setFailed(false); setStatus('Restoring...');
    try {
      const result = await runVault('Restoring', () => api.vaultRestore(preview.path, preview.archive_sha256));
      setRestored(result); setStatus(result ? 'Restore complete. Your active library was not changed.' : 'Restore canceled. No library was replaced.');
    } catch (error) { setFailed(true); setStatus(`Failed: ${String(error)}`); setPreview(null); }
    finally { setBusy(false); }
  };
  const activate = async (previous = false) => {
    if (!previous && !preview) return;
    setBusy(true); setFailed(false); setStatus('Preparing notebook activation and preserving current writing...');
    try {
      await runVault(previous ? 'Returning' : 'Activating', () => previous ? api.vaultRollback() : api.vaultActivate(preview!.path, preview!.archive_sha256));
      setStatus('Selection saved. Restart to activate the selected notebook.');
    } catch (error) { setFailed(true); setStatus(`Activation did not finish: ${String(error)}. If a selection was published, the restart screen will remain visible. Keep all recovery files.`); }
    finally { setBusy(false); }
  };

  const backups = history?.backups ?? [];
  const lastBackup = backups.find(b => !b.incomplete) ?? backups[0];
  const incompleteCount = backups.filter(b => b.incomplete).length;
  const healthLabel = !desktop
    ? 'Desktop only'
    : failed
    ? 'Attention needed'
    : incompleteCount > 0
    ? `${incompleteCount} incomplete`
    : backups.length > 0
    ? 'Healthy'
    : 'No backups';

  return (
    <section className="space-y-4" aria-label="The Vault backup and recovery">
      {/* 1. TOP — SUMMARY & STATUS */}
      <div className="rounded-xl border border-border/70 bg-muted/20 p-3.5 space-y-3">
        <div className="flex items-center gap-3">
          <VaultEmblem />
          <div className="min-w-0 flex-1">
            <h2 className="font-serif text-base font-semibold text-foreground leading-tight">The Vault</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Local backup &amp; recovery</p>
          </div>
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium border shrink-0 ${
            !desktop
              ? 'border-border text-muted-foreground bg-muted/40'
              : failed || incompleteCount > 0
              ? 'border-amber-500/40 text-amber-500 bg-amber-500/10'
              : backups.length > 0
              ? 'border-emerald-500/40 text-emerald-500 bg-emerald-500/10'
              : 'border-border text-muted-foreground bg-muted/40'
          }`}>
            {healthLabel}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border/50 text-xs">
          <div>
            <div className="text-[10.5px] uppercase tracking-wider text-muted-foreground">Backups</div>
            <div className="font-mono font-semibold text-foreground mt-0.5">{desktop ? backups.length : '—'}</div>
          </div>
          <div>
            <div className="text-[10.5px] uppercase tracking-wider text-muted-foreground">Last Backup</div>
            <div className="font-medium text-foreground mt-0.5 truncate">
              {desktop && lastBackup ? new Date(lastBackup.file_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '—'}
            </div>
          </div>
          <div>
            <div className="text-[10.5px] uppercase tracking-wider text-muted-foreground">Integrity</div>
            <div className="font-medium text-foreground mt-0.5 truncate">
              {!desktop ? 'Unavailable' : incompleteCount > 0 ? 'Review needed' : preview ? 'Verified' : backups.length > 0 ? 'Unverified' : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE — ACTIONS */}
      {!desktop ? (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {onReindex && (
              <button
                type="button"
                onClick={onReindex}
                disabled={isReindexing}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-foreground text-xs font-medium hover:bg-muted/50 disabled:opacity-50 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isReindexing ? 'animate-spin' : ''}`} />
                {isReindexing ? 'Scanning…' : 'Reindex from Disk'}
              </button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">Backup and restore require the desktop app.</p>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <button disabled={busy} onClick={() => perform('Creating', api.vaultCreate)} className="px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold disabled:opacity-50">Create Backup</button>
            <button disabled={busy} onClick={() => perform('Verifying', api.vaultChoose)} className="px-3 py-2 rounded-lg border border-border text-foreground text-xs hover:bg-muted/50 disabled:opacity-50">Restore / Choose Backup</button>
            <button disabled={busy} onClick={async () => {
              setBusy(true); setFailed(false);
              try { await runVault('Opening folder', api.vaultOpenFolder); }
              catch (error) { setFailed(true); setStatus(`Failed: ${String(error)}`); }
              finally { setBusy(false); }
            }} className="px-3 py-2 rounded-lg border border-border text-foreground text-xs hover:bg-muted/50 disabled:opacity-50">Open Backup Folder</button>
            {onReindex && (
              <button
                type="button"
                onClick={onReindex}
                disabled={isReindexing || busy}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-foreground text-xs hover:bg-muted/50 disabled:opacity-50 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isReindexing ? 'animate-spin' : ''}`} />
                {isReindexing ? 'Scanning…' : 'Reindex from Disk'}
              </button>
            )}
          </div>
          <p className="text-[11px] text-muted-foreground">Keep a verified copy on a separate drive; restoring never silently overwrites your active notebook.</p>
          {status && (
            <p role={failed ? 'alert' : 'status'} className={`text-xs break-words select-text ${failed ? 'text-rose-500' : 'text-muted-foreground'}`}>{status}</p>
          )}
        </div>
      )}

      {/* 3. BOTTOM — RECOVERY RESULTS, LOCAL BACKUPS & LIMITS */}
      {desktop && activation && activation.previous_path && (
        <div className="text-xs text-muted-foreground space-y-2 break-all select-text rounded-lg border border-border/60 bg-muted/10 p-3">
          <details>
            <summary className="cursor-pointer text-primary font-medium">Return to previous notebook</summary>
            <p className="mt-2">Previous notebook: <span className="font-mono">{activation.previous_path}</span></p>
            <p className="mt-1">Pre-switch backup: <span className="font-mono">{activation.preserved_backup}</span></p>
            <label className="flex items-start gap-2 mt-2">
              <input type="checkbox" checked={returnConfirmed} onChange={event => setReturnConfirmed(event.target.checked)} />
              <span>Use {activation.previous_path} after restart.</span>
            </label>
            <button disabled={busy || !returnConfirmed} onClick={() => activate(true)} className="mt-2 px-3 py-1.5 rounded-lg border border-primary/40 text-primary disabled:opacity-40">Return to Previous Notebook</button>
          </details>
        </div>
      )}

      {desktop && preview && (
        <>
          <VaultPreviewCard key={preview.archive_sha256} preview={preview} onRestore={restore} />
          {activation && <ActiveNotebookConfirmation key={`active-${preview.archive_sha256}`} preview={preview} currentPath={activation.active_path} onActivate={() => activate()} />}
        </>
      )}

      {desktop && restored && (
        <div className="rounded-lg border border-primary/30 p-3 text-xs text-foreground">
          <p>Recovered {restored.document_count} documents into:</p>
          <p className="font-mono break-all select-text mt-1">{restored.restored_path}</p>
        </div>
      )}

      {desktop && backups.length > 0 && (
        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">Known Local Backups</h3>
          {history?.folder && <p className="text-[11px] font-mono text-muted-foreground break-all select-text mb-2">{history.folder}</p>}
          <ul className="space-y-2 max-h-44 overflow-y-auto">
            {backups.map(backup => (
              <li key={backup.path} className="flex gap-3 items-center rounded-lg bg-muted/20 border border-border/60 p-2.5">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground break-all">{backup.name}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {new Date(backup.file_date).toLocaleString()} · {backupSize(backup.size)}
                    {backup.incomplete ? ' · Incomplete' : preview?.path === backup.path ? ' · Verified' : ''}
                  </p>
                </div>
                <button disabled={busy || backup.incomplete} onClick={() => perform('Verifying', () => api.vaultVerify(backup.path))} className="text-xs text-primary disabled:opacity-40 shrink-0">Verify</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <details className="text-[11px] text-muted-foreground">
        <summary className="cursor-pointer hover:text-foreground">Format limits</summary>
        <p className="mt-1.5">Uncompressed ZIP v1: up to 10,000 files, 64 MiB per file, 1 GiB total. Includes Markdown, frontmatter, tags, favorites, Attachments, and archived deletions.</p>
      </details>
    </section>
  );
};
