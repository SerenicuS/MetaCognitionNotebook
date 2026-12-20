import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Key,
  Check,
  AlertTriangle,
  ShieldAlert,
  Upload,
  FilePlus2,
} from 'lucide-react';
import {
  CipherKey,
  PoemCipherMetadata,
  classifyCipherKey,
  computeTextFingerprint,
  decodeWithCipherKey,
  extractBasePoemTitle,
  formatCipheredPoemTitle,
  resolveUniquePoemTitle,
  truncateDisplayLabel,
  validateCipherKey,
} from '@/utils/emotionalCipher';
import { api } from '@/services/api';
import { cn } from '@/utils/cn';

interface SimpleDecodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFullCipherTools: () => void;
  poemContent: string;
  poemTitle: string;
  cipherMeta: PoemCipherMetadata;
  onCreateNewPoem?: (
    title: string,
    content: string,
    metadataJson?: string,
    tags?: string[]
  ) => Promise<void> | void;
}

export const SimpleDecodeModal: React.FC<SimpleDecodeModalProps> = ({
  isOpen,
  onClose,
  onOpenFullCipherTools,
  poemContent,
  poemTitle,
  cipherMeta,
  onCreateNewPoem,
}) => {
  const [dictionaries, setDictionaries] = useState<CipherKey[]>([]);
  const [selectedKeyId, setSelectedKeyId] = useState<string>('');
  const [showKeySelector, setShowKeySelector] = useState<boolean>(false);
  const [allowBestEffort, setAllowBestEffort] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const expectedKeyId = cipherMeta.key_id || cipherMeta.dictionary_id || '';
  const basePoemTitle = useMemo(() => extractBasePoemTitle(poemTitle), [poemTitle]);

  const showToast = (msg: string, isError = false) => {
    if (isError) {
      setErrorMessage(msg);
      setStatusMessage(null);
    } else {
      setStatusMessage(msg);
      setErrorMessage(null);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setShowKeySelector(false);
    setAllowBestEffort(false);
    setStatusMessage(null);
    setErrorMessage(null);

    let cancelled = false;
    (async () => {
      try {
        const list = await api.listCipherDictionaries();
        if (cancelled) return;
        setDictionaries(list);

        const poemFp = computeTextFingerprint(poemContent);
        const matchedByMeta = expectedKeyId ? list.find(k => k.id === expectedKeyId) : undefined;
        const matchedByFp = list.find(
          k => k.encoded_fingerprint && k.encoded_fingerprint === poemFp
        );
        const bestKey = matchedByMeta || matchedByFp;

        if (bestKey) {
          setSelectedKeyId(bestKey.id);
        } else if (expectedKeyId) {
          setSelectedKeyId(expectedKeyId);
        } else if (list.length > 0) {
          setSelectedKeyId(list[0].id);
        }
      } catch (err: any) {
        if (!cancelled) {
          showToast(err?.message || 'Failed to load Cipher Keys.', true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isOpen, expectedKeyId, poemContent]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const selectableKeys = useMemo(() => {
    const poemKeys: CipherKey[] = [];
    const reusableDicts: CipherKey[] = [];
    for (const k of dictionaries) {
      if (classifyCipherKey(k) === 'poem_key') {
        poemKeys.push(k);
      } else {
        reusableDicts.push(k);
      }
    }
    const paired = poemKeys.filter(k => k.id === expectedKeyId);
    const otherPoemKeys = poemKeys.filter(k => k.id !== expectedKeyId);
    return [...paired, ...otherPoemKeys, ...reusableDicts];
  }, [dictionaries, expectedKeyId]);

  const selectedKey = useMemo(
    () => dictionaries.find(k => k.id === selectedKeyId) ?? null,
    [dictionaries, selectedKeyId]
  );

  const isSelectedKeyPoemMatch = useMemo(() => {
    if (!selectedKey) return false;
    if (expectedKeyId && selectedKey.id === expectedKeyId) return true;
    const fp = computeTextFingerprint(poemContent);
    return Boolean(selectedKey.encoded_fingerprint && selectedKey.encoded_fingerprint === fp);
  }, [selectedKey, expectedKeyId, poemContent]);

  const decodeResult = useMemo(() => {
    if (!selectedKey) {
      if (expectedKeyId) {
        return {
          decodedText: poemContent,
          fidelity: 'invalid_key' as const,
          mismatchReason: 'missing_metadata' as const,
          statusLabel: 'Missing Key',
          warnings: [],
          error: `Missing Cipher Key "${cipherMeta.dictionary_name || expectedKeyId}". Import its .mckey file or choose another key.`,
          keyId: expectedKeyId,
          keyName: cipherMeta.dictionary_name || expectedKeyId,
          sourceFingerprintMatched: false,
          encodedFingerprintMatched: false,
        };
      }
      return {
        decodedText: poemContent,
        fidelity: 'invalid_key' as const,
        statusLabel: 'No Key Selected',
        warnings: [],
        error: 'Select a Cipher Key or import a .mckey file to decode this poem.',
        keyId: '',
        keyName: '',
        sourceFingerprintMatched: false,
        encodedFingerprintMatched: false,
      };
    }

    return decodeWithCipherKey(poemContent, selectedKey, {
      expectedKeyId: expectedKeyId || undefined,
      isMatchedKey: isSelectedKeyPoemMatch,
      poemManifest: cipherMeta.manifest,
      allowBestEffortOnMismatch: allowBestEffort,
    });
  }, [
    poemContent,
    selectedKey,
    expectedKeyId,
    isSelectedKeyPoemMatch,
    cipherMeta,
    allowBestEffort,
  ]);

  const handleImportKeyFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showToast('Cipher Key file exceeds maximum size limit (10 MB).', true);
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = async event => {
      try {
        const raw = JSON.parse(String(event.target?.result || ''));
        const validated = validateCipherKey(raw, { disallowDuplicateOriginals: true });
        const importedKey: CipherKey = {
          ...validated,
          committed: true,
          updated_at: new Date().toISOString(),
        };
        const saved = await api.saveCipherDictionary(importedKey);
        const list = await api.listCipherDictionaries();
        setDictionaries(list);
        setSelectedKeyId(saved.id);
        setShowKeySelector(false);
        setAllowBestEffort(false);
        showToast(`Imported "${saved.name}".`);
      } catch (err: any) {
        showToast(err?.message || 'Invalid Cipher Key (.mckey) file.', true);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleSaveAsNewPoem = async () => {
    if (
      !poemContent.trim() ||
      decodeResult.fidelity === 'mismatch' ||
      decodeResult.fidelity === 'invalid_key'
    ) {
      return;
    }
    setIsSaving(true);
    try {
      const existingDocs = await api.listDocuments();
      const existingTitles = existingDocs.map(d => d.title);
      const desiredTitle = formatCipheredPoemTitle(basePoemTitle, 'decoded');
      const targetTitle = resolveUniquePoemTitle(desiredTitle, existingTitles);
      const targetContent = decodeResult.decodedText;
      const metaJson = JSON.stringify({
        poetic_form: 'Free Verse',
      });

      if (onCreateNewPoem) {
        await onCreateNewPoem(targetTitle, targetContent, metaJson, []);
      } else {
        await api.createDocument('poetry', targetTitle, undefined, targetContent, metaJson, []);
      }
      showToast(`Saved "${targetTitle}".`);
    } catch (err: any) {
      showToast(err?.message || 'Failed to save decoded poem.', true);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  const isVerified =
    decodeResult.fidelity === 'lossless' || decodeResult.sourceFingerprintMatched;
  const activeKeyName =
    selectedKey?.name || cipherMeta.dictionary_name || expectedKeyId || 'Unmatched Key';
  const activeMode = (selectedKey?.mode || cipherMeta.mode || 'manual').toUpperCase();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Decode Poem"
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl border border-border bg-card text-card-foreground shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".mckey,application/json"
          className="hidden"
          onChange={handleImportKeyFile}
        />

        {/* Compact Header */}
        <div className="px-5 py-3.5 border-b border-border flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-foreground truncate">Decode Poem</h2>
            <p className="text-xs text-muted-foreground truncate">{poemTitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0"
            aria-label="Close decode dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Paired Cipher Info Bar */}
        <div className="px-5 py-2.5 border-b border-border/70 bg-muted/20 space-y-2 shrink-0">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 min-w-0 flex-wrap">
              <Key className="w-3.5 h-3.5 text-primary shrink-0" />
              <span
                className="text-xs font-medium text-foreground truncate"
                title={activeKeyName}
              >
                {truncateDisplayLabel(activeKeyName, 36)}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-primary/15 border border-primary/30 text-[10px] font-mono uppercase text-primary font-semibold shrink-0">
                {activeMode}
              </span>
              {isVerified ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-semibold text-emerald-400 shrink-0">
                  <Check className="w-3 h-3" />
                  Verified
                </span>
              ) : decodeResult.fidelity === 'ambiguous' ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-semibold text-amber-400 shrink-0">
                  <AlertTriangle className="w-3 h-3" />
                  Ambiguous
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-[10px] font-semibold text-rose-400 shrink-0">
                  <AlertTriangle className="w-3 h-3" />
                  {decodeResult.statusLabel}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowKeySelector(prev => !prev)}
                className={cn(
                  'px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors',
                  showKeySelector
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-background text-foreground hover:bg-muted/60'
                )}
              >
                {showKeySelector ? 'Hide Keys' : 'Change Key'}
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-background text-[11px] font-medium text-foreground hover:bg-muted/60 transition-colors"
                title="Import a standalone .mckey file"
              >
                <Upload className="w-3 h-3 text-primary" />
                Import Key
              </button>
            </div>
          </div>

          {(showKeySelector || !selectedKey) && selectableKeys.length > 0 && (
            <div className="pt-2 border-t border-border/50 flex items-center gap-2 flex-wrap">
              <select
                value={selectedKeyId}
                onChange={e => {
                  setSelectedKeyId(e.target.value);
                  setAllowBestEffort(false);
                  setShowKeySelector(false);
                }}
                className="flex-1 min-w-[220px] px-2.5 py-1.5 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                aria-label="Select cipher key"
              >
                {selectableKeys.map(k => {
                  const isPaired = Boolean(expectedKeyId && k.id === expectedKeyId);
                  const isDict = classifyCipherKey(k) !== 'poem_key';
                  const suffix = isPaired ? ' · Paired' : isDict ? ' · Dictionary' : '';
                  return (
                    <option key={k.id} value={k.id}>
                      {isPaired ? '★ ' : ''}
                      {truncateDisplayLabel(k.name, 46)} ({k.mappings.length} rules){suffix}
                    </option>
                  );
                })}
              </select>
            </div>
          )}
        </div>

        {/* Inline Status / Error Feedback */}
        {(statusMessage || errorMessage) && (
          <div
            className={cn(
              'px-5 py-2 text-xs border-b border-border/60 shrink-0',
              errorMessage
                ? 'bg-rose-500/10 text-rose-300'
                : 'bg-emerald-500/10 text-emerald-300'
            )}
          >
            {errorMessage || statusMessage}
          </div>
        )}

        {/* Decoded Output */}
        <div className="flex-1 overflow-y-auto px-6 py-5 bg-background/40">
          {decodeResult.fidelity === 'mismatch' || decodeResult.fidelity === 'invalid_key' ? (
            <div className="py-10 flex flex-col items-center justify-center text-center space-y-3 text-muted-foreground">
              <ShieldAlert className="w-8 h-8 text-rose-400/80" />
              <div className="space-y-1 max-w-md">
                <p className="text-sm font-semibold text-foreground">
                  {decodeResult.mismatchReason === 'text_modified'
                    ? 'The ciphered poem text was edited after encoding.'
                    : decodeResult.mismatchReason === 'wrong_key'
                    ? 'The selected Cipher Key does not match this poem.'
                    : decodeResult.error}
                </p>
                <p className="text-xs leading-relaxed">
                  {decodeResult.mismatchReason === 'text_modified'
                    ? 'Exact fingerprint verification stopped because the text changed.'
                    : 'Choose the matching key above or import its .mckey file.'}
                </p>
              </div>
              {decodeResult.fidelity === 'mismatch' && selectedKey && (
                <button
                  type="button"
                  onClick={() => setAllowBestEffort(true)}
                  className="px-3 py-1.5 rounded-lg border border-rose-400/40 bg-rose-500/15 text-xs font-medium text-rose-300 hover:bg-rose-500/25 transition-colors"
                >
                  Force Best-Effort Reversal
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {decodeResult.warnings.length > 0 && (
                <div className="px-3.5 py-2 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs space-y-1">
                  {decodeResult.warnings.map((w, i) => (
                    <div key={i}>• {w}</div>
                  ))}
                </div>
              )}
              <div className="font-serif text-base leading-relaxed whitespace-pre-wrap text-foreground">
                {decodeResult.decodedText || (
                  <span className="italic text-muted-foreground">No text to decode.</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Minimal Footer */}
        <div className="px-5 py-3 border-t border-border bg-muted/20 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFullCipherTools();
            }}
            className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
          >
            Open Full Cipher Tools
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg border border-border bg-background text-xs font-medium text-foreground hover:bg-muted/60 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleSaveAsNewPoem}
              disabled={
                isSaving ||
                !poemContent.trim() ||
                decodeResult.fidelity === 'mismatch' ||
                decodeResult.fidelity === 'invalid_key'
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              Save as New Poem
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
