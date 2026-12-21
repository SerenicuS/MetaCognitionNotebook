import React, { useState } from 'react';
import type { DocumentMetadata, CharacterFields, LoreCategory } from '@/types';
import type { Plan, Thought } from '@/utils/thought';
import {
  User,
  Tag,
  Eye,
  Plus,
  X,
  Sparkles,
  Shield,
} from 'lucide-react';

interface CharacterProfileFieldsProps {
  fields: CharacterFields;
  onChange: (key: string, value: any) => void;
  readOnly?: boolean;
  isInteractive: boolean;
  documentId?: string;
  universeId?: string;
  plan?: Plan | null;
  onSaveThought?: (
    expected: () => number,
    plan: import('@/utils/relationships').PlanMutation,
    acknowledge: (result: Thought) => void
  ) => Promise<boolean>;
  allDocuments: DocumentMetadata[];
  onNavigateToEntity: (id: string) => void;
  onOpenCreateFaction?: (initialName?: string) => void;
  handleCreateEntity: (category: LoreCategory, initialName?: string) => void;
}

export const CharacterProfileFields: React.FC<CharacterProfileFieldsProps> = ({
  fields,
  onChange,
  readOnly = false,
}) => {
  const [aliasInput, setAliasInput] = useState('');

  // Normalize aliases to string[]
  const rawAliases = fields.aliases;
  const aliases: string[] = Array.isArray(rawAliases)
    ? rawAliases.filter(Boolean)
    : typeof rawAliases === 'string'
    ? (rawAliases as string)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const handleAddAlias = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    const splitItems = trimmed
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const updated = [...new Set([...aliases, ...splitItems])];
    onChange('aliases', updated);
    setAliasInput('');
  };

  const handleRemoveAlias = (indexToRemove: number) => {
    const updated = aliases.filter((_, idx) => idx !== indexToRemove);
    onChange('aliases', updated);
  };

  return (
    <div className="space-y-4">
      {/* ==================== 1. CORE IDENTITY ==================== */}
      <div className="p-3.5 rounded-xl border border-border/70 bg-card/50 space-y-3">
        <div className="flex items-center gap-1.5 pb-2 border-b border-border/40 text-foreground font-semibold text-xs">
          <User className="w-3.5 h-3.5 text-sky-400" />
          <span>Core Identity</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Species / Race / Origin */}
          <div>
            <label className="block text-muted-foreground font-medium mb-1">
              Species / Race / Origin
            </label>
            <input
              type="text"
              disabled={readOnly}
              value={fields.species || ''}
              onChange={(e) => onChange('species', e.target.value)}
              placeholder="e.g. Human, Moon Elf, Synthetic, Celestial"
              className="w-full px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Gender / Pronouns */}
          <div>
            <label className="block text-muted-foreground font-medium mb-1">
              Gender / Pronouns
            </label>
            <input
              type="text"
              disabled={readOnly}
              value={fields.gender || ''}
              onChange={(e) => onChange('gender', e.target.value)}
              placeholder="e.g. She/Her, He/Him, Non-binary, Agender"
              className="w-full px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Aliases & Titles */}
          <div className="sm:col-span-2">
            <label className="block text-muted-foreground font-medium mb-1">
              Aliases, Epithets &amp; Known Titles
            </label>
            <div className="space-y-2">
              {aliases.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {aliases.map((alias, idx) => (
                    <span
                      key={`${alias}-${idx}`}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 border border-primary/30 text-primary text-xs font-medium"
                    >
                      <Tag className="w-3 h-3 text-primary/70" />
                      <span>{alias}</span>
                      {!readOnly && (
                        <button
                          type="button"
                          onClick={() => handleRemoveAlias(idx)}
                          className="hover:text-rose-400 p-0.5 rounded"
                          title={`Remove ${alias}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              )}

              {!readOnly && (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={aliasInput}
                    onChange={(e) => setAliasInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddAlias(aliasInput);
                      }
                    }}
                    placeholder="Add an alias or epithet (press Enter or comma-separate multiple)..."
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddAlias(aliasInput)}
                    className="px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 text-foreground font-medium flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== 2. APPEARANCE & PERSONALITY ==================== */}
      <div className="p-3.5 rounded-xl border border-border/70 bg-card/50 space-y-3">
        <div className="flex items-center gap-1.5 pb-2 border-b border-border/40 text-foreground font-semibold text-xs">
          <Eye className="w-3.5 h-3.5 text-emerald-400" />
          <span>Appearance &amp; Temperament</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-muted-foreground font-medium mb-1">
              Physical Appearance
            </label>
            <textarea
              rows={3}
              disabled={readOnly}
              value={fields.physical_appearance || ''}
              onChange={(e) => onChange('physical_appearance', e.target.value)}
              placeholder="Baseline height, build, complexion, hair/eyes, distinctive features..."
              className="w-full px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary resize-y"
            />
          </div>

          <div>
            <label className="block text-muted-foreground font-medium mb-1">
              Personality &amp; Behavioral Habits
            </label>
            <textarea
              rows={3}
              disabled={readOnly}
              value={fields.personality || ''}
              onChange={(e) => onChange('personality', e.target.value)}
              placeholder="Temperament, speech patterns, worldview, social demeanor, core habits..."
              className="w-full px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary resize-y"
            />
          </div>
        </div>
      </div>

      {/* ==================== 3. CAPABILITIES & LIMITATIONS ==================== */}
      <div className="p-3.5 rounded-xl border border-border/70 bg-card/50 space-y-3">
        <div className="flex items-center gap-1.5 pb-2 border-b border-border/40 text-foreground font-semibold text-xs">
          <Shield className="w-3.5 h-3.5 text-primary" />
          <span>Capabilities &amp; Limitations</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-muted-foreground font-medium mb-1">
              Strengths &amp; Capabilities
            </label>
            <input
              type="text"
              disabled={readOnly}
              value={fields.strengths || ''}
              onChange={(e) => onChange('strengths', e.target.value)}
              placeholder="e.g. Tactical acumen, arcane fluency, endurance"
              className="w-full px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-muted-foreground font-medium mb-1">
              Weaknesses &amp; Flaws
            </label>
            <input
              type="text"
              disabled={readOnly}
              value={fields.weaknesses || ''}
              onChange={(e) => onChange('weaknesses', e.target.value)}
              placeholder="e.g. Unforgiving pride, sworn vow, frail health"
              className="w-full px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-primary shrink-0" />
          Baseline encyclopedic profile. Evolving states, ages, roles, and affiliations are tracked in Universe Timeline and Web of Thought.
        </p>
      </div>
    </div>
  );
};
