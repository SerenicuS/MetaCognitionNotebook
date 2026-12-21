import React, { useState, useId } from 'react';
import type { DocumentMetadata, LorebookMetadata, LoreCategory } from '@/types';
import type { Plan, Thought } from '@/utils/thought';
import {
  ChevronDown,
  ChevronRight,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { CharacterProfileFields } from './CharacterProfileFields';
import { FactionOrganizationEditor } from './FactionOrganizationEditor';
import { EntityLinkField } from './EntityLinkField';
import { CREATOR_LABEL } from '@/utils/universe';

interface EntityGuidedFieldsProps {
  metadata: LorebookMetadata;
  onChange: (patch: Partial<LorebookMetadata>) => void;
  readOnly?: boolean;
  documentId?: string;
  universeId?: string;
  plan?: Plan | null;
  onSaveThought?: (
    expected: () => number,
    plan: import('@/utils/relationships').PlanMutation,
    acknowledge: (result: Thought) => void
  ) => Promise<boolean>;
  allDocuments?: DocumentMetadata[];
  onNavigateToEntity?: (id: string) => void;
  onOpenCreateFaction?: (initialName?: string) => void;
  onOpenCreateEntity?: (category: LoreCategory, initialName?: string) => void;
}

export const EntityGuidedFields: React.FC<EntityGuidedFieldsProps> = ({
  metadata,
  onChange,
  readOnly = false,
  documentId,
  universeId,
  plan = null,
  onSaveThought,
  allDocuments = [],
  onNavigateToEntity = () => {},
  onOpenCreateFaction,
  onOpenCreateEntity,
}) => {
  const itemClassificationId = useId();
  const [isExpanded, setIsExpanded] = useState(true);
  const entryType = String(metadata.entry_type || '').toLowerCase();

  const isCharacter = entryType === 'character';
  const isLocation = entryType === 'location';
  const isFaction = entryType === 'faction' || entryType === 'nation';
  const isRule = entryType === 'concept' || entryType === 'rule';
  const isCulture = entryType === 'culture' || entryType === 'history';
  const isItem = entryType === 'artifact' || entryType === 'item';

  if (!isCharacter && !isLocation && !isFaction && !isRule && !isCulture && !isItem) {
    return null;
  }

  const handleFieldChange = (section: keyof LorebookMetadata, key: string, value: any) => {
    const currentSection = (metadata[section] as Record<string, any>) || {};
    onChange({
      [section]: {
        ...currentSection,
        [key]: value,
      },
    });
  };

  const handleCreateEntity = (category: LoreCategory, initialName?: string) => {
    if (onOpenCreateEntity) {
      onOpenCreateEntity(category, initialName);
    } else if (category === 'factions' && onOpenCreateFaction) {
      onOpenCreateFaction(initialName);
    }
  };

  const isInteractive = Boolean(documentId && universeId);

  return (
    <div className="border border-border/80 rounded-xl bg-card/40 overflow-hidden mb-6 transition-all">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-3.5 bg-muted/20 hover:bg-muted/40 text-left transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <Sliders className="w-4 h-4 text-primary" />
          <span className="text-sm font-serif font-semibold text-foreground">
            {isCharacter && 'Character Baseline Profile'}
            {isLocation && 'Location Geography & Classification'}
            {isFaction && 'Faction / Nation Baseline Structure'}
            {isRule && 'System Rules & Limitations'}
            {isCulture && 'Culture & Society Baseline'}
            {isItem && 'Item & Artifact Baseline Properties'}
          </span>
          <span className="text-xs text-muted-foreground font-sans">
            (Static Baseline Attributes)
          </span>
        </div>
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="p-4 space-y-4 border-t border-border/60 text-xs">
          {/* ==================== CHARACTER FIELDS ==================== */}
          {isCharacter && (
            <CharacterProfileFields
              fields={metadata.character_fields || {}}
              onChange={(key, val) => handleFieldChange('character_fields', key, val)}
              readOnly={readOnly}
              isInteractive={isInteractive}
              documentId={documentId}
              universeId={universeId}
              plan={plan}
              onSaveThought={onSaveThought}
              allDocuments={allDocuments}
              onNavigateToEntity={onNavigateToEntity}
              onOpenCreateFaction={onOpenCreateFaction}
              handleCreateEntity={handleCreateEntity}
            />
          )}

          {/* ==================== LOCATION FIELDS ==================== */}
          {isLocation && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-muted-foreground font-medium mb-1">Location Type</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.location_fields?.location_type || ''}
                  onChange={(e) => handleFieldChange('location_fields', 'location_type', e.target.value)}
                  placeholder="e.g. Citadel, Sanctuary, Archipelagic Province"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-muted-foreground font-medium mb-1">Region / Province</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.location_fields?.region || ''}
                  onChange={(e) => handleFieldChange('location_fields', 'region', e.target.value)}
                  placeholder="e.g. Northern Marches, Sunken Vale"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          )}

          {/* ==================== FACTION FIELDS ==================== */}
          {isFaction && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-muted-foreground font-medium mb-1">Faction / Organization Type</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.faction_fields?.faction_type || ''}
                  onChange={(e) => handleFieldChange('faction_fields', 'faction_type', e.target.value)}
                  placeholder="e.g. Sovereign Kingdom, Holy Order, Underground Syndicate"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-muted-foreground font-medium mb-1">Ideology / Core Doctrine</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.faction_fields?.ideology || ''}
                  onChange={(e) => handleFieldChange('faction_fields', 'ideology', e.target.value)}
                  placeholder="e.g. Absolute purity of the Arcana, Isolationism"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Structural Branches & Positions (without holder assignments) */}
              <div className="md:col-span-2 pt-3 border-t border-border/60">
                <FactionOrganizationEditor
                  fields={metadata.faction_fields || {}}
                  onChange={(patch) => {
                    const currentSection = metadata.faction_fields || {};
                    onChange({
                      faction_fields: {
                        ...currentSection,
                        ...patch,
                      },
                    });
                  }}
                  readOnly={readOnly}
                  allDocuments={allDocuments}
                  universeId={universeId}
                  universes={plan?.universes || []}
                  onNavigateToEntity={onNavigateToEntity}
                  hideHolders={true}
                />
              </div>
            </div>
          )}

          {/* ==================== CULTURE / HISTORY FIELDS ==================== */}
          {isCulture && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-muted-foreground font-medium mb-1">Traditions &amp; Customs</label>
                <textarea
                  rows={2}
                  disabled={readOnly}
                  value={metadata.culture_fields?.traditions || ''}
                  onChange={(e) => handleFieldChange('culture_fields', 'traditions', e.target.value)}
                  placeholder="e.g. Seasonal rites, coming-of-age ceremonies, funerary practices"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary resize-y"
                />
              </div>

              <div>
                <label className="block text-muted-foreground font-medium mb-1">Social Structure</label>
                <textarea
                  rows={2}
                  disabled={readOnly}
                  value={metadata.culture_fields?.social_structure || ''}
                  onChange={(e) => handleFieldChange('culture_fields', 'social_structure', e.target.value)}
                  placeholder="e.g. Clan councils, guild hierarchy, kinship norms"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary resize-y"
                />
              </div>

              <div>
                <label className="block text-muted-foreground font-medium mb-1">Language &amp; Expression</label>
                <textarea
                  rows={2}
                  disabled={readOnly}
                  value={metadata.culture_fields?.language || ''}
                  onChange={(e) => handleFieldChange('culture_fields', 'language', e.target.value)}
                  placeholder="e.g. Spoken dialects, writing scripts, oral traditions, art forms"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary resize-y"
                />
              </div>

              <div>
                <label className="block text-muted-foreground font-medium mb-1">Core Beliefs &amp; Values</label>
                <textarea
                  rows={2}
                  disabled={readOnly}
                  value={metadata.culture_fields?.beliefs || ''}
                  onChange={(e) => handleFieldChange('culture_fields', 'beliefs', e.target.value)}
                  placeholder="e.g. Cosmology, ethics, taboos, revered virtues"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary resize-y"
                />
              </div>
            </div>
          )}

          {/* ==================== ITEM / ARTIFACT FIELDS ==================== */}
          {isItem && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-muted-foreground font-medium mb-1">Item Classification (optional)</label>
                <input
                  type="text"
                  disabled={readOnly}
                  list={itemClassificationId}
                  aria-label="Item classification (optional)"
                  value={metadata.artifact_fields?.artifact_type || ''}
                  onChange={(e) => handleFieldChange('artifact_fields', 'artifact_type', e.target.value)}
                  placeholder="Choose a suggestion or enter a custom classification"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <datalist id={itemClassificationId}>
                  {['Everyday Item', 'Weapon/Equipment', 'Technology/Device', 'Artifact/Relic', 'Consumable/Material', 'Document/Record', 'Custom'].map((value) => (
                    <option key={value} value={value} />
                  ))}
                </datalist>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Baseline classification for any object, device, document, or relic.
                </p>
              </div>

              <div>
                <label className="block text-muted-foreground font-medium mb-1">Origin / Era of Creation</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.artifact_fields?.origin || ''}
                  onChange={(e) => handleFieldChange('artifact_fields', 'origin', e.target.value)}
                  placeholder="e.g. Forged in the First Age, manufactured in the capital, or unknown"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Creator / Artisan */}
              <div className="md:col-span-2">
                {isInteractive ? (
                  <EntityLinkField
                    currentDocId={documentId!}
                    universeId={universeId!}
                    plan={plan}
                    onSaveThought={onSaveThought}
                    allDocuments={allDocuments}
                    onNavigateToEntity={onNavigateToEntity}
                    fieldLabel="Creator / Artisan"
                    icon={Sparkles}
                    allowedCategories={['characters', 'factions']}
                    relationshipLabel={CREATOR_LABEL}
                    matchingLabels={['created by', 'forged by', 'craftsman', 'built by']}
                    reciprocalLabels={['created', 'forged']}
                    isSource={true}
                    multiple={false}
                    legacyText={metadata.artifact_fields?.creator || ''}
                    onClearLegacyText={() => handleFieldChange('artifact_fields', 'creator', '')}
                    onOpenCreateEntity={handleCreateEntity}
                    readOnly={readOnly}
                  />
                ) : (
                  <div>
                    <label className="block text-muted-foreground font-medium mb-1">Creator / Artisan</label>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={metadata.artifact_fields?.creator || ''}
                      onChange={(e) => handleFieldChange('artifact_fields', 'creator', e.target.value)}
                      placeholder="e.g. Master Smith Corin, Solar Guild"
                      className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-muted-foreground font-medium mb-1">Powers &amp; Properties</label>
                <textarea
                  rows={2}
                  disabled={readOnly}
                  value={metadata.artifact_fields?.powers || ''}
                  onChange={(e) => handleFieldChange('artifact_fields', 'powers', e.target.value)}
                  placeholder="Inherent traits, mechanisms, enchantments, or physical properties..."
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary resize-y"
                />
              </div>
            </div>
          )}

          {/* ==================== RULES / SYSTEMS FIELDS ==================== */}
          {isRule && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-muted-foreground font-medium mb-1">System Type</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.rule_fields?.system_type || ''}
                  onChange={(e) => handleFieldChange('rule_fields', 'system_type', e.target.value)}
                  placeholder="e.g. Hard Magic System, Divine Miracle, Advanced Tech"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-muted-foreground font-medium mb-1">Fundamental Principles</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.rule_fields?.principles || ''}
                  onChange={(e) => handleFieldChange('rule_fields', 'principles', e.target.value)}
                  placeholder="e.g. Energy conservation, blood resonance"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-muted-foreground font-medium mb-1">Limitations &amp; Costs</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.rule_fields?.limitations || ''}
                  onChange={(e) => handleFieldChange('rule_fields', 'limitations', e.target.value)}
                  placeholder="What restricts this power? What is the sacrifice?"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-muted-foreground font-medium mb-1">Exceptions &amp; Rare Variants</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.rule_fields?.exceptions || ''}
                  onChange={(e) => handleFieldChange('rule_fields', 'exceptions', e.target.value)}
                  placeholder="Known anomalies or legendary rule-breakers"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-muted-foreground font-medium mb-1">Consequences &amp; Backlash</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={metadata.rule_fields?.consequences || ''}
                  onChange={(e) => handleFieldChange('rule_fields', 'consequences', e.target.value)}
                  placeholder="What happens when pushed past the safe threshold?"
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border/80 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
