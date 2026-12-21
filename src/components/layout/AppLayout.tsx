import { LorebookScopeSelector } from '@/components/studios/lorebook/LorebookScopeSelector';
import { ALL_UNIVERSES, attributionLabel, classifyLoreDocument, houseUniverses, scopedSidebarDocuments, type LorebookScope } from '@/utils/lorebookNavigation';
import type { Plan, Thought } from '@/utils/thought';
import React, { useState, useEffect, useMemo, useRef, useId } from 'react';
import {
  Search,
  Settings,
  Plus,
  ChevronLeft,
  ChevronRight,
  Layers,
  Check,
  Clock,
  Tag,
  FolderOpen,
  AlertCircle,
  Star,
  Globe,
  Save,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { TagManager } from '@/components/common/TagManager';
import { api } from '@/services/api';
import { normalizeTags, selectLibrary, workshop, type LibraryView, type LibrarySort, type OrganizationPatch } from '@/utils/organization';
import type { SearchResult } from '@/types';
import { DocumentMetadata, DocumentType, DocumentDetail, LibraryInfo, SaveStatus } from '@/types';
import { PoetryStudio } from '@/components/studios/PoetryStudio';
import { PhilosophyStudio } from '@/components/studios/PhilosophyStudio';
import { LorebookStudio } from '@/components/studios/LorebookStudio';
import { ManuscriptAssembler } from '@/components/manuscript/ManuscriptAssembler';
import { ManuscriptLibraryView } from '@/components/manuscript/ManuscriptLibraryView';
import { WritingAtmospherePlayer } from '@/components/atmosphere/WritingAtmospherePlayer';
import { BookOpen } from 'lucide-react';
import { BrandSquareIcon, StudioIcon } from '@/components/common/BrandIcon';
import { cn } from '@/utils/cn';
import { HouseSwitcher } from '@/components/house/HouseSwitcher';
import { computeStudioCounts, isStudioEnabled, isManuscriptEnabled, getEnabledStudios } from '@/utils/house';
import type { HouseRecord } from '@/types';
import type { CreateModalOptions } from '@/App';

export interface AppLayoutProps {
  lorebookScope?: LorebookScope;
  lorebookScopeReady?: boolean;
  onLorebookScopeChange?: (scope: LorebookScope) => void;
  onOpenUniverse?: (id: string) => Promise<void>;
  onOpenImportedUniverse?: (id: string, houseId: string) => Promise<void>;
  onRefreshLibrary?: () => Promise<void>;
  documents: DocumentMetadata[];
  activeDocument: DocumentDetail | null;
  selectedCategory: DocumentType | 'all';
  onSelectCategory: (category: DocumentType | 'all') => void;
  onSelectDocument: (id: string, docType?: DocumentType) => void;
  onOpenCreateModal: (defaultType?: DocumentType, options?: CreateModalOptions) => void;
  onOpenCreateManuscriptModal?: () => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  onSaveThought?: (expected:()=>number, plan:import('@/utils/relationships').PlanMutation, acknowledge:(result:Thought)=>void)=>Promise<boolean>;
  onSaveDocument: (content: string, metadataJson?: string) => Promise<void> | void;
  onRetrySave?: () => Promise<boolean>;
  onRenameDocument: (id: string, newTitle: string) => Promise<void>;
  onDeleteDocument: (id: string) => Promise<void>;
  onUpdateOrganization: (id: string, patch: OrganizationPatch) => Promise<boolean>;
  onManageTag: (oldName: string, newName?: string) => Promise<boolean>;
  organizationBusy: boolean;
  tagCatalog: string[];
  onCancelOrganization: () => void;
  saveStatus: SaveStatus;
  libraryInfo: LibraryInfo | null;
  isLoadingDoc?: boolean;
  onCreateDocument?: (
    docType: DocumentType,
    title: string,
    initialContent?: string,
    metadataJson?: string,
    tags?: string[]
  ) => Promise<void>;
  onSaveDocumentById?: (
    id: string,
    content?: string,
    title?: string,
    tags?: string[],
    metadataJson?: string,
    options?: { isMetadataOnly?: boolean }
  ) => Promise<void>;
  plan?: Plan | null;
  onManualSave?: () => Promise<boolean> | void;
  saveMode?: 'automatic' | 'manual';
  activeHouse?: HouseRecord | null;
  houses?: HouseRecord[];
  onSwitchHouse?: (houseId: string) => Promise<void>;
  onOpenHouseManagement?: (initialTab?: 'active' | 'archived' | 'integrity') => void;
  onCreateHouse?: () => void;
  onMoveDocument?: (doc: DocumentDetail | DocumentMetadata) => void;
  onMoveUniverse?: (universeId: string) => void;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  lorebookScope = ALL_UNIVERSES,
  lorebookScopeReady = true,
  onLorebookScopeChange = () => {},
  onOpenUniverse,
  onOpenImportedUniverse,
  onRefreshLibrary,
  documents,
  activeDocument,
  selectedCategory,
  onSelectCategory,
  onSelectDocument,
  onOpenCreateModal,
  onOpenCreateManuscriptModal,
  onOpenSearch,
  onOpenSettings,
  onSaveThought,
  onSaveDocument,
  onRetrySave,
  onRenameDocument,
  onDeleteDocument,
  saveStatus,
  onUpdateOrganization,
  onManageTag,
  organizationBusy,
  tagCatalog,
  onCancelOrganization,
  libraryInfo,
  isLoadingDoc = false,
  onCreateDocument,
  onSaveDocumentById,
  plan,
  onManualSave,
  saveMode = 'automatic',
  activeHouse = null,
  houses = [],
  onSwitchHouse = async () => {},
  onOpenHouseManagement = () => {},
  onCreateHouse = () => {},
  onMoveDocument,
  onMoveUniverse,
}) => {
  const [isPrimaryCollapsed, setIsPrimaryCollapsed] = useState(false);
  const isCreationAvailable = useMemo(() => {
    if (!activeHouse) return true;
    return activeHouse.enabled_studios.length > 0 || isManuscriptEnabled(activeHouse);
  }, [activeHouse]);

  const permittedStudios = useMemo(() => {
    return getEnabledStudios(activeHouse);
  }, [activeHouse]);
  const [isSecondaryCollapsed, setIsSecondaryCollapsed] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [view, setView] = useState<LibraryView>('all');
  const [sort, setSort] = useState<LibrarySort>('modified');
  const [tagManagerOpen, setTagManagerOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[] | undefined>();
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const [searchRetry, setSearchRetry] = useState(0);

  useEffect(() => {
    setSelectedTags([]);
    setFilterQuery('');
  }, [activeHouse?.id]);

  useEffect(() => {
    let current = true;
    if (!filterQuery.trim()) { setSearchResults(undefined); setSearching(false); setSearchError(false); return; }
    setSearching(true);
    setSearchError(false);
    setSearchResults([]);
    const timer = setTimeout(async () => {
      try {
        const results = await api.searchDocuments(filterQuery.trim());
        if (current) setSearchResults(results);
      } catch {
        if (current) { setSearchResults([]); setSearchError(true); }
      } finally { if (current) setSearching(false); }
    }, 150);
    return () => { current = false; clearTimeout(timer); };
  }, [filterQuery, documents, searchRetry]);

  // Editable document title in header
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleValue, setTitleValue] = useState('');
  const [tagsPopoverOpen, setTagsPopoverOpen] = useState(false);
  const [tagDraft, setTagDraft] = useState('');
  const tagsPopoverRef = useRef<HTMLDivElement>(null);
  const tagSuggestionsId = useId();

  useEffect(() => {
    if (activeDocument) {
      setTitleValue(activeDocument.metadata.title);
      setEditingTitle(false);
      setTagsPopoverOpen(false);
      setTagDraft('');
    }
  }, [activeDocument?.metadata.id]);

  useEffect(() => {
    if (!tagsPopoverOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (tagsPopoverRef.current && !tagsPopoverRef.current.contains(e.target as Node)) {
        setTagsPopoverOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTagsPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [tagsPopoverOpen]);

  const handleTitleBlur = async () => {
    setEditingTitle(false);
    if (activeDocument && titleValue.trim() && titleValue.trim() !== activeDocument.metadata.title) {
      await onRenameDocument(activeDocument.metadata.id, titleValue.trim());
    }
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleBlur();
    } else if (e.key === 'Escape') {
      setTitleValue(activeDocument ? activeDocument.metadata.title : '');
      setEditingTitle(false);
    }
  };

  // Reference/content features continue receiving the complete House collection.
  const sidebarDocuments = selectedCategory === 'lorebook'
    ? scopedSidebarDocuments(documents, lorebookScope, plan || null, activeHouse?.id || 'house-default', houses)
    : documents;
  const filteredDocs = selectLibrary(sidebarDocuments, { studio: selectedCategory, tags: selectedTags, view, sort, query: filterQuery }, searchResults);

  // Studio document counts strictly scoped to Active House documents (excluding internal catalog doc)
  const studioCounts = useMemo(() => computeStudioCounts(documents), [documents]);
  const allTags = Array.from(new Set([...tagCatalog, ...documents.flatMap(doc => doc.tags)])).sort((a, b) => a.localeCompare(b));
  const filterTags = selectedCategory === 'lorebook'
    ? Array.from(new Set(sidebarDocuments.filter(d => d.doc_type === 'lorebook').flatMap(d => d.tags))).sort((a,b) => a.localeCompare(b))
    : allTags;
  const clearFilters = () => { setSelectedTags([]); setFilterQuery(''); setView('all'); };


  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background app-atmospheric-bg text-foreground font-sans">
      {/* ======================================================== */}
      {/* ======================================================== */}
      {/* REGION A: PRIMARY SIDEBAR */}
      {/* ======================================================== */}
      <aside
        className={cn(
          'relative flex flex-col justify-between border-r border-border/80 bg-card/60 transition-all duration-200 select-none shrink-0 z-20',
          isPrimaryCollapsed ? 'w-20' : 'w-[272px]'
        )}
      >
        <div>
          {/* Brand Identity */}
          <div className="flex items-center justify-between p-3.5 border-b border-border/80">
            <div className="flex items-center overflow-hidden">
              <BrandSquareIcon className="w-11 h-11 rounded-lg" />
            </div>

            <button
              onClick={() => setIsPrimaryCollapsed(!isPrimaryCollapsed)}
              className="text-muted-foreground hover:text-foreground p-1.5 rounded-md transition-colors"
              title={isPrimaryCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              {isPrimaryCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* House of Thoughts Selector */}
          <HouseSwitcher
            activeHouse={activeHouse}
            houses={houses}
            onSwitchHouse={onSwitchHouse}
            onOpenHouseManagement={onOpenHouseManagement}
            onCreateHouse={onCreateHouse}
            isCollapsed={isPrimaryCollapsed}
          />

          {/* Global Search Trigger (Top of Sidebar) */}
          <div className="px-3 pt-3">
            <button
              onClick={onOpenSearch}
              className={cn(
                'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg border border-border/60 bg-background/50 text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-accent/40 hover:border-border transition-colors',
                isPrimaryCollapsed && 'justify-center px-0'
              )}
              title="Search (Ctrl + F / K)"
              aria-label="Search library (Ctrl + F / K)"
            >
              <Search className="w-4 h-4 shrink-0" />
              {!isPrimaryCollapsed && (
                <>
                  <span className="flex-1 text-left">Search</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-muted text-[10.5px] text-muted-foreground font-mono">Ctrl K</kbd>
                </>
              )}
            </button>
          </div>

          {/* Quick Create Button */}
          <div className="p-3 pt-2">
            <button
              onClick={() => {
                if (!isCreationAvailable) return;
                if (selectedCategory === 'manuscript') {
                  if (onOpenCreateManuscriptModal) onOpenCreateManuscriptModal();
                } else if (selectedCategory === 'lorebook') {
                  if (!isStudioEnabled(activeHouse, 'lorebook')) {
                    const fallback = permittedStudios[0] || 'poetry';
                    onOpenCreateModal(fallback);
                  } else {
                    onOpenCreateModal('lorebook', {
                      universeId: lorebookScope.kind === 'universe' ? lorebookScope.universeId : undefined,
                      action: 'add_to_universe',
                    });
                  }
                } else {
                  const targetStudio = (selectedCategory !== 'all' && isStudioEnabled(activeHouse, selectedCategory))
                    ? selectedCategory
                    : (permittedStudios[0] || 'poetry');
                  onOpenCreateModal(targetStudio);
                }
              }}
              disabled={!isCreationAvailable}
              className={cn(
                'w-full flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-lg font-serif font-semibold tracking-wide text-sm shadow-sm transition-all',
                isCreationAvailable
                  ? 'bg-primary text-primary-foreground hover:bg-gold-hover hover:text-charcoal'
                  : 'bg-muted/40 text-muted-foreground/50 cursor-not-allowed',
                isPrimaryCollapsed && 'px-0'
              )}
              title={
                !isCreationAvailable
                  ? "No writing studios enabled for this House"
                  : selectedCategory === 'manuscript'
                  ? "Create New Manuscript"
                  : "Create New Document"
              }
            >
              <Plus className="w-4 h-4 shrink-0" />
              {!isPrimaryCollapsed && (
                <span>{selectedCategory === 'manuscript' ? "New Manuscript" : "New Document"}</span>
              )}
            </button>
          </div>

          {/* Primary Navigation Sections */}
          <nav className="px-2.5 space-y-1.5 mt-2">
            <button
              onClick={() => onSelectCategory('all')}
              className={cn(
                'w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] font-medium transition-colors',
                selectedCategory === 'all'
                  ? 'bg-accent/80 text-gold-rich border-l-2 border-l-gold-rich border-primary/30 font-semibold shadow-[0_0_12px_rgba(221,186,120,0.12)]'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent/40'
              )}
              title="All Documents in this House"
            >
              <Layers className="w-5 h-5 shrink-0 text-muted-foreground" />
              {!isPrimaryCollapsed && (
                <>
                  <span className="flex-1 text-left truncate">All Library</span>
                  <span className="text-xs font-mono text-muted-foreground/70">{studioCounts.all}</span>
                </>
              )}
            </button>

            {/* Authoring Studios Group */}
            {!isPrimaryCollapsed && (
              <div className="pt-2 pb-1 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                Authoring Studios
              </div>
            )}

            {isStudioEnabled(activeHouse, 'poetry') && (
              <button
                onClick={() => onSelectCategory('poetry')}
                className={cn(
                  'w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15.5px] font-medium transition-colors',
                  selectedCategory === 'poetry'
                    ? 'bg-accent/80 text-gold-rich border-l-2 border-l-gold-rich border-primary/30 font-semibold shadow-[0_0_12px_rgba(221,186,120,0.12)]'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/40'
                )}
                title="Poetry Studio"
              >
                <StudioIcon type="poetry" className="w-9 h-9 rounded-lg shrink-0" isActive={selectedCategory === 'poetry'} />
                {!isPrimaryCollapsed && (
                  <>
                    <span className="flex-1 text-left truncate font-serif font-semibold tracking-wide">Poetry Studio</span>
                    <span className="text-xs font-mono text-muted-foreground/70">{studioCounts.poetry}</span>
                  </>
                )}
              </button>
            )}

            {isStudioEnabled(activeHouse, 'philosophy') && (
              <button
                onClick={() => onSelectCategory('philosophy')}
                className={cn(
                  'w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15.5px] font-medium transition-colors',
                  selectedCategory === 'philosophy'
                    ? 'bg-accent/80 text-gold-rich border-l-2 border-l-gold-rich border-primary/30 font-semibold shadow-[0_0_12px_rgba(221,186,120,0.12)]'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/40'
                )}
                title="Philosophy Studio"
              >
                <StudioIcon type="philosophy" className="w-9 h-9 rounded-lg shrink-0" isActive={selectedCategory === 'philosophy'} />
                {!isPrimaryCollapsed && (
                  <>
                    <span className="flex-1 text-left truncate font-serif font-semibold tracking-wide">Philosophy Studio</span>
                    <span className="text-xs font-mono text-muted-foreground/70">{studioCounts.philosophy}</span>
                  </>
                )}
              </button>
            )}

            {isStudioEnabled(activeHouse, 'lorebook') && (
              <button
                onClick={() => onSelectCategory('lorebook')}
                className={cn(
                  'w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15.5px] font-medium transition-colors',
                  selectedCategory === 'lorebook'
                    ? 'bg-accent/80 text-gold-rich border-l-2 border-l-gold-rich border-primary/30 font-semibold shadow-[0_0_12px_rgba(221,186,120,0.12)]'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/40'
                )}
                title="Lorebook Studio"
              >
                <StudioIcon type="lorebook" className="w-9 h-9 rounded-lg shrink-0" isActive={selectedCategory === 'lorebook'} />
                {!isPrimaryCollapsed && (
                  <>
                    <span className="flex-1 text-left font-serif font-semibold tracking-wide whitespace-nowrap">Lorebook Studio</span>
                    <span className="text-xs font-mono text-muted-foreground/70">{studioCounts.lorebook}</span>
                  </>
                )}
              </button>
            )}

            {/* House Workspace Tools Section */}
            {isManuscriptEnabled(activeHouse) && (
              <div className="pt-3 mt-3 border-t border-border/70 space-y-1">
                {!isPrimaryCollapsed && (
                  <div className="pb-1 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                    House Tools
                  </div>
                )}
                <button
                  onClick={() => {
                    onSelectCategory('manuscript');
                    onSelectDocument('');
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors border',
                    selectedCategory === 'manuscript'
                      ? 'bg-accent/80 text-gold-rich border-primary/40 font-semibold shadow-[0_0_12px_rgba(221,186,120,0.12)]'
                      : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-accent/40'
                  )}
                  title="Manuscript Tools (Compilation & Export)"
                >
                  <BookOpen className="w-4 h-4 shrink-0 text-primary" />
                  {!isPrimaryCollapsed && (
                    <>
                      <div className="flex-1 text-left min-w-0">
                        <span className="block truncate font-serif text-[13.5px] font-medium">Manuscript Tools</span>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground/70">
                        {studioCounts.manuscript}
                      </span>
                    </>
                  )}
                </button>
              </div>
            )}
          </nav>
        </div>

        {/* Bottom Actions: Atmosphere & Settings */}
        <div className="p-2.5 border-t border-border/60 space-y-1">
          <WritingAtmospherePlayer isCollapsed={isPrimaryCollapsed} />
          <button
            onClick={onOpenSettings}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-[13.5px] font-medium text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors"
            title="Workspace Settings"
          >
            <Settings className="w-4 h-4 shrink-0" />
            {!isPrimaryCollapsed && <span>Settings</span>}
          </button>
        </div>
      </aside>

      {/* ======================================================== */}
      {/* REGION B: SECONDARY NAVIGATION PANEL */}
      {/* ======================================================== */}
      <aside aria-label={selectedCategory === 'lorebook' ? 'Lorebook entries' : 'Document library'}
        aria-hidden={isSecondaryCollapsed}
        className={cn(
          'relative flex flex-col bg-card/30 transition-[width] duration-200 ease-in-out select-none shrink-0 z-10',
          isSecondaryCollapsed ? 'w-0 border-r-0 overflow-hidden pointer-events-none' : 'w-80 border-r border-border/60'
        )}
      >
        {/* Panel Header */}
        <div className="p-3.5 border-b border-border/60">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              {selectedCategory !== 'all' ? (
                <StudioIcon type={selectedCategory} className="w-7 h-7 rounded-md shrink-0" isActive={true} />
              ) : (
                <Layers className="w-4.5 h-4.5 text-primary shrink-0" />
              )}
              <span className="text-[15px] font-semibold uppercase tracking-wider text-muted-foreground font-serif truncate">
                {selectedCategory === 'all'
                  ? 'All Documents'
                  : selectedCategory === 'poetry'
                  ? 'Poetry Library'
                  : selectedCategory === 'philosophy'
                  ? 'Philosophical Works'
                  : selectedCategory === 'manuscript'
                  ? 'Manuscript Library'
                  : 'Lorebook Entries'}
              </span>
            </div>
          </div>

          {selectedCategory === 'lorebook' && (
            <button
              onClick={() => onSelectDocument('')}
              className="mb-2.5 w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 text-xs font-medium transition-colors"
              title="Open Universe Overview & Worldbuilding Dashboard"
            >
              <Globe className="w-3.5 h-3.5" />
              Universe Dashboard
            </button>
          )}

          {selectedCategory === 'manuscript' && activeDocument && (
            <button
              onClick={() => onSelectDocument('')}
              className="mb-2.5 w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 text-xs font-medium transition-colors"
              title="Open Manuscript Library Overview"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Manuscripts Overview
            </button>
          )}

          {selectedCategory === 'lorebook' && <LorebookScopeSelector scope={lorebookScope} plan={plan || null} houseId={activeHouse?.id || 'house-default'} houseName={activeHouse?.name} houses={houses} ready={lorebookScopeReady} onChange={next => { setSelectedTags([]); onLorebookScopeChange(next); }}/> }
          {/* Quick Filter Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-2.5" />
            <input
              type="text"
              value={filterQuery}
              onChange={e => setFilterQuery(e.target.value)}
              aria-label="Search library titles and writing"
              placeholder="Search titles and writing..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-background/80 border border-border/60 text-[13.5px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div role="group" aria-label="Library view" className="flex gap-1 mt-3 text-xs">
            {(['all', 'favorites', 'recent'] as const).map(value => <button key={value} aria-pressed={view === value} onClick={() => setView(value)} className={cn('flex-1 rounded py-1.5 capitalize', view === value ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-muted/50')}>{value === 'all' ? 'All' : value}</button>)}
          </div>
          <details className="mt-3 text-xs text-muted-foreground">
            <summary className="cursor-pointer">Sort &amp; filter{selectedTags.length ? ` · ${selectedTags.length} tags` : ''}</summary>
            <div className="mt-3 max-h-48 overflow-y-auto space-y-3">
              {view === 'recent' ? <p>Most recently opened first.</p> : <label className="flex items-center justify-between gap-2">Sort by
                <select aria-label="Sort documents" value={sort} onChange={event => setSort(event.target.value as LibrarySort)} className="rounded border border-border bg-background text-foreground p-1.5">
                  <option value="modified">Last modified</option><option value="created">Date created</option><option value="title-asc">Title A–Z</option><option value="title-desc">Title Z–A</option>
                </select>
              </label>}
              <p>Match every selected tag</p>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by tags">
                {Array.from(new Set([...filterTags, ...selectedTags])).map(tag => <button key={tag} aria-pressed={selectedTags.includes(tag)} onClick={() => setSelectedTags(previous => previous.includes(tag) ? previous.filter(value => value !== tag) : [...previous, tag])} className={cn('px-2 py-1 rounded break-all border', selectedTags.includes(tag) ? 'bg-primary/15 text-primary border-primary/40' : 'bg-muted/40 border-transparent')}><Tag className="inline w-3 h-3 mr-1" />{tag}</button>)}
                {!filterTags.length && <p>No tags yet. Add one from a document.</p>}
              </div>
              <button onClick={() => setTagManagerOpen(true)} className="text-primary hover:underline">Manage library tags</button>
            </div>
          </details>
          {(filterQuery || selectedTags.length > 0 || view !== 'all') && <button onClick={clearFilters} className="text-xs text-primary mt-2 hover:underline">Clear filters</button>}
          <p role="status" className="text-xs text-muted-foreground mt-2">{searching ? 'Searching…' : searchError ? 'Search unavailable.' : `${filteredDocs.length} documents`}
            {searchError && <button onClick={() => setSearchRetry(value => value + 1)} className="ml-2 text-primary underline">Retry search</button>}
          </p>
          {!activeDocument && organizationBusy && saveStatus === 'error' && <div role="alert" className="text-xs text-rose-500 mt-2">
            Organization update not saved.
            <div className="flex gap-3 mt-1"><button onClick={() => onRetrySave?.()} className="underline">Retry</button><button onClick={onCancelOrganization} className="underline">Cancel pending update</button></div>
          </div>}
        </div>

        {/* Document List */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
          {filteredDocs.length === 0 ? (
            <div className="py-12 px-4 text-center">
              <FolderOpen className="w-8 h-8 text-muted-foreground/40 mx-auto mb-2" />
              <div className="text-sm font-medium text-foreground">No documents found</div>
              <p className="text-xs text-muted-foreground mt-1">
                {searching ? 'Searching your writing…' : view === 'recent' ? 'Documents appear here when you open them.' : view === 'favorites' ? 'Star a document to keep it close.' : filterQuery || selectedTags.length ? 'Try clearing filters or choosing fewer tags.' : 'Create your first piece to begin writing'}
              </p>
              {selectedCategory !== 'manuscript' && (
                <button
                  onClick={() => {
                    if (!isCreationAvailable) return;
                    const targetStudio = (selectedCategory !== 'all' && isStudioEnabled(activeHouse, selectedCategory))
                      ? selectedCategory
                      : (permittedStudios[0] || 'poetry');
                    onOpenCreateModal(targetStudio);
                  }}
                  disabled={!isCreationAvailable}
                  className={cn(
                    "mt-3 text-xs font-medium inline-flex items-center gap-1",
                    isCreationAvailable
                      ? "text-primary hover:underline"
                      : "text-muted-foreground/40 cursor-not-allowed"
                  )}
                >
                  <Plus className="w-3.5 h-3.5" />
                  Create now
                </button>
              )}
            </div>
          ) : (
            filteredDocs.map(doc => {
              const isActive = activeDocument?.metadata.id === doc.id;
              return (
                <div
                  key={doc.id}
                  data-document-id={doc.id}
                  onClick={() => onSelectDocument(doc.id)}
                  className={cn(
                    'group relative flex items-start gap-2.5 p-3 rounded-xl cursor-pointer transition-all border',
                    isActive
                      ? 'bg-accent border-primary/40 text-accent-foreground shadow-sm'
                      : 'border-transparent hover:bg-accent/40 text-foreground/80'
                  )}
                >
                  <div className="pt-1.5 shrink-0">
                    <span
                      className={cn(
                        'w-2.5 h-2.5 rounded-full inline-block transition-colors',
                        isActive ? 'bg-primary shadow-sm shadow-primary/50' : 'bg-muted-foreground/40 group-hover:bg-primary/70'
                      )}
                    />
                  </div>

                  <div className={cn('flex-1 min-w-0', workshop(doc).favorite && 'pr-5')}>
                    <button onClick={event => { event.stopPropagation(); onSelectDocument(doc.id); }} className="block text-left w-full text-[14.5px] font-medium truncate leading-tight font-serif tracking-wide text-foreground focus-visible:outline-primary">{doc.title}</button>
                    {selectedCategory === 'lorebook' && (() => {
                      const attr = classifyLoreDocument(doc, plan || null, activeHouse?.id || 'house-default', houses);
                      return (
                        <p className="text-[10px] mt-1 break-words text-muted-foreground" title={attr.reason}>
                          {attr.kind === 'assigned'
                            ? attributionLabel(attr, houseUniverses(plan || null, activeHouse?.id || 'house-default', houses))
                            : 'Unassigned'}
                        </p>
                      );
                    })()}
                    <div className="flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground min-w-0">
                      <span className="uppercase text-[10.5px] font-mono tracking-wider text-muted-foreground/80 shrink-0">{doc.doc_type}</span>
                      <span className="shrink-0">•</span>
                      <span className="whitespace-nowrap shrink-0" title={view === 'recent' ? 'Last opened' : 'Last modified'}>{new Date(view === 'recent' ? workshop(doc).last_opened_at! : doc.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                      {doc.tags.length > 0 && (
                        <>
                          <span className="shrink-0">•</span>
                          <span title={doc.tags.join(', ')} className="truncate min-w-0">#{doc.tags[0]}{doc.tags.length > 1 ? ` +${doc.tags.length - 1}` : ''}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {workshop(doc).favorite && (
                    <span
                      className="absolute right-3 top-3.5 text-primary pointer-events-none"
                      aria-hidden="true"
                      title="Favorited"
                    >
                      <Star className="w-3.5 h-3.5" fill="currentColor" />
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </aside>

      {/* ======================================================== */}
      {/* REGION C: MAIN EDITOR WORKSPACE */}
      {/* ======================================================== */}
      <main className="flex-1 min-w-0 flex flex-col h-full overflow-hidden bg-background">
        {activeDocument ? (
          <>
            {/* Top Workspace Header (Single Consolidated Bar) */}
            <div className="flex flex-wrap gap-2 items-center justify-between px-4 lg:px-6 py-2 border-b border-border/80 bg-card/20 shrink-0">
              <div className="flex items-center gap-2 flex-1 min-w-[12rem]">
                {/* Secondary Sidebar Toggle */}
                <button
                  type="button"
                  onClick={() => setIsSecondaryCollapsed(!isSecondaryCollapsed)}
                  aria-expanded={!isSecondaryCollapsed}
                  aria-label={isSecondaryCollapsed ? 'Show document list' : 'Hide document list'}
                  className="text-muted-foreground hover:text-foreground p-1.5 rounded-lg hover:bg-muted/40 transition-colors shrink-0"
                  title={isSecondaryCollapsed ? 'Show document list' : 'Hide document list'}
                >
                  {isSecondaryCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
                </button>

                {/* Document Type Badge */}
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-primary/30 bg-accent/70 text-gold-rich shrink-0 shadow-sm">
                  <StudioIcon type={activeDocument.metadata.doc_type} className="w-5 h-5 rounded shrink-0" isActive={true} />
                  <span className="text-[12px] font-serif uppercase tracking-wider font-semibold text-gold-rich">
                    {activeDocument.metadata.doc_type}
                  </span>
                </div>

                {/* Document Title (read-only bar; editable when Rename is triggered) */}
                {editingTitle ? (
                  <input
                    type="text"
                    value={titleValue}
                    autoFocus
                    onChange={e => setTitleValue(e.target.value)}
                    onBlur={handleTitleBlur}
                    onKeyDown={handleTitleKeyDown}
                    aria-label="Active document title"
                    className="text-base font-serif font-semibold text-foreground bg-muted/60 px-2.5 py-1 rounded-md border border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 flex-1 max-w-md transition-all shadow-sm"
                  />
                ) : (
                  <h1 className="text-base font-serif font-semibold text-foreground truncate max-w-md tracking-wide">
                    {activeDocument.metadata.title}
                  </h1>
                )}
              </div>

              {/* Right Cluster: Save + Status */}
              <div className="flex items-center gap-2 shrink-0">
                {onManualSave && activeDocument && (
                  <button
                    type="button"
                    onClick={() => onManualSave()}
                    disabled={saveStatus === 'saving' || saveStatus === 'saved'}
                    title="Save changes now (Ctrl+S)"
                    className={cn(
                      'flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors shadow-xs',
                      saveStatus === 'saved'
                        ? 'border-border/40 text-muted-foreground/60 cursor-default bg-transparent'
                        : saveStatus === 'unsaved' || saveStatus === 'editing'
                        ? 'border-primary/50 bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer font-semibold'
                        : 'border-border text-foreground hover:bg-muted/40 cursor-pointer'
                    )}
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                )}

                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-center gap-1.5 text-xs select-none"
                >
                  {saveStatus === 'saved' && (
                    <div className="flex items-center gap-1 text-emerald-500 dark:text-emerald-400" title="All changes saved to disk">
                      <Check className="w-3.5 h-3.5" />
                      <span className="text-xs font-medium">Saved</span>
                    </div>
                  )}
                  {saveStatus === 'saving' && (
                    <div className="flex items-center gap-1 text-sky-500 dark:text-sky-400" title="Saving changes...">
                      <Clock className="w-3.5 h-3.5 animate-spin" />
                      <span className="text-xs font-medium">Saving...</span>
                    </div>
                  )}
                  {saveStatus === 'unsaved' && (
                    <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400" title="Unsaved changes in memory. Press Ctrl+S or click Save to persist.">
                      <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                      <span className="text-xs font-semibold">Unsaved</span>
                    </div>
                  )}
                  {saveStatus === 'editing' && (
                    <div className="flex items-center gap-1 text-primary dark:text-primary" title={saveMode === 'manual' ? 'Unsaved changes in memory' : 'Unsaved changes (saving automatically)'}>
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse inline-block" />
                      <span className="text-xs font-medium">{saveMode === 'manual' ? 'Unsaved' : 'Editing'}</span>
                    </div>
                  )}
                  {saveStatus === 'error' && (
                    <div className="flex items-center gap-1 text-rose-500 dark:text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span className="text-xs font-medium">Save Error</span>
                      {organizationBusy && <button onClick={onCancelOrganization} title="Cancel queued organization changes. Completed changes stay; writing is retained." className="text-[11px] underline ml-1">Cancel</button>}
                      {onRetrySave && (
                        <button
                          type="button"
                          onClick={() => onRetrySave()}
                          className="text-[11px] underline font-semibold hover:text-rose-600 dark:hover:text-rose-300 ml-1 px-1 py-0.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-rose-500"
                          title="Retry saving document (Ctrl+S)"
                        >
                          Retry
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Specialized Studio Body / Document Loading State */}
            {isLoadingDoc ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-muted-foreground animate-in fade-in duration-150">
                <Clock className="w-6 h-6 animate-spin text-primary mb-2" />
                <span className="text-xs font-medium">Opening document...</span>
              </div>
            ) : (
              <div className="flex-1 overflow-hidden">
                {activeDocument.metadata.doc_type === 'poetry' && (
                  <PoetryStudio
                    document={activeDocument}
                    onSave={onSaveDocument}
                    saveStatus={saveStatus}
                    isFavorite={workshop(activeDocument.metadata).favorite}
                    tagCount={activeDocument.metadata.tags.length}
                    onToggleFavorite={() => void onUpdateOrganization(activeDocument.metadata.id, { favorite: !workshop(activeDocument.metadata).favorite })}
                    onManageTags={() => setTagsPopoverOpen(true)}
                    onRenameDocument={() => setEditingTitle(true)}
                    onMoveDocument={onMoveDocument ? () => onMoveDocument(activeDocument) : undefined}
                    onDeleteDocument={() => {
                      if (window.confirm(`Archive "${activeDocument.metadata.title}" to Backups?`)) {
                        void onDeleteDocument(activeDocument.metadata.id);
                      }
                    }}
                    onCreateNewPoem={
                      onCreateDocument
                        ? async (title, content, meta, tags) => {
                            await onCreateDocument('poetry', title, content, meta, tags);
                          }
                        : undefined
                    }
                  />
                )}
                {activeDocument.metadata.doc_type === 'philosophy' && (
                  <PhilosophyStudio
                    document={activeDocument}
                    onSave={onSaveDocument}
                    saveStatus={saveStatus}
                    isFavorite={workshop(activeDocument.metadata).favorite}
                    tagCount={activeDocument.metadata.tags.length}
                    onToggleFavorite={() => void onUpdateOrganization(activeDocument.metadata.id, { favorite: !workshop(activeDocument.metadata).favorite })}
                    onManageTags={() => setTagsPopoverOpen(true)}
                    onRenameDocument={() => setEditingTitle(true)}
                    onMoveDocument={onMoveDocument ? () => onMoveDocument(activeDocument) : undefined}
                    onDeleteDocument={() => {
                      if (window.confirm(`Archive "${activeDocument.metadata.title}" to Backups?`)) {
                        void onDeleteDocument(activeDocument.metadata.id);
                      }
                    }}
                  />
                )}
                {activeDocument.metadata.doc_type === 'lorebook' && (
                  <LorebookStudio
                    scope={lorebookScope} scopeReady={lorebookScopeReady} onScopeChange={onLorebookScopeChange}
                    onOpenUniverse={onOpenUniverse} onOpenImportedUniverse={onOpenImportedUniverse} onRefreshLibrary={onRefreshLibrary}
                    activeHouse={activeHouse}
                    houses={houses}
                    onMoveUniverse={onMoveUniverse}
                    document={activeDocument}
                    allDocuments={documents}
                    onSaveThought={onSaveThought}
                    onRequestBackup={onOpenSettings}
                    notebookKey={libraryInfo?.library_path || 'browser-preview'}
                    onSave={onSaveDocument}
                    onManualSave={onManualSave}
                    saveStatus={saveStatus}
                    onOpenDocument={(docId) => {
                      if (!docId && selectedCategory === 'all') {
                        onSelectCategory('lorebook');
                      }
                      onSelectDocument(docId);
                    }}
                    onCreateDocument={onCreateDocument}
                    onSaveDocument={onSaveDocumentById}
                    onDeleteDocument={onDeleteDocument}
                    onOpenCreateModal={(opts) => onOpenCreateModal('lorebook', opts)}
                    plan={plan}
                  />
                )}
                {activeDocument.metadata.doc_type === 'manuscript' && (
                  <ManuscriptAssembler
                    document={activeDocument}
                    onSaveDocument={async (id, content, title, tags, metadataJson) => {
                      // F-03 Guard: Document UUID can never be supplied as body
                      if (content === id || (id && content === activeDocument.metadata.id)) {
                        const err = new Error('Manuscript save aborted: document ID supplied as content body.');
                        console.error(err.message);
                        throw err;
                      }
                      if (onSaveDocumentById) {
                        await onSaveDocumentById(id, content, title, tags, metadataJson);
                      } else {
                        onSaveDocument(content, metadataJson);
                      }
                    }}
                    saveStatus={saveStatus}
                    documents={documents}
                    onOpenDocumentInStudio={(docId, docType) => {
                      onSelectCategory(docType);
                      onSelectDocument(docId);
                    }}
                  />
                )}
              </div>
            )}
          </>
        ) : selectedCategory === 'lorebook' ? (
          <div className="flex-1 overflow-hidden">
            <LorebookStudio
              scope={lorebookScope} scopeReady={lorebookScopeReady} onScopeChange={onLorebookScopeChange}
              onOpenUniverse={onOpenUniverse} onOpenImportedUniverse={onOpenImportedUniverse} onRefreshLibrary={onRefreshLibrary}
              activeHouse={activeHouse}
              houses={houses}
              onMoveUniverse={onMoveUniverse}
              document={null}
              allDocuments={documents}
              onSaveThought={onSaveThought}
              onRequestBackup={onOpenSettings}
              notebookKey={libraryInfo?.library_path || 'browser-preview'}
              onSave={onSaveDocument}
              onManualSave={onManualSave}
              saveStatus={saveStatus}
              onOpenDocument={onSelectDocument}
              onCreateDocument={onCreateDocument}
              onSaveDocument={onSaveDocumentById}
              onDeleteDocument={onDeleteDocument}
              onOpenCreateModal={(opts) => onOpenCreateModal('lorebook', opts)}
              plan={plan}
            />
          </div>
        ) : selectedCategory === 'manuscript' ? (
          <div className="flex-1 overflow-hidden">
            <ManuscriptLibraryView
              documents={documents.filter(d => d.doc_type === 'manuscript')}
              onSelectDocument={onSelectDocument}
              onCreateManuscript={() => {
                if (onOpenCreateManuscriptModal) onOpenCreateManuscriptModal();
                else onOpenCreateModal('poetry');
              }}
            />
          </div>
        ) : (
          /* Empty Workspace State */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center select-none">
            <BrandSquareIcon className="w-32 h-32 rounded-3xl mb-6 shadow-xl" />
            <h2 className="text-4xl font-serif font-bold tracking-wide text-foreground">
              MetaCognition Notebook
            </h2>
            <p className="text-base text-muted-foreground max-w-lg mt-3 leading-relaxed font-sans">
              A universal workspace designed for poetic rhythm, philosophical inquiry, and conceptual worldbuilding.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mt-10 max-w-3xl w-full">
              {isStudioEnabled(activeHouse, 'poetry') && (
                <div
                  onClick={() => onOpenCreateModal('poetry')}
                  className="p-7 rounded-2xl border border-border/80 bg-card/60 hover:bg-card hover:border-gold-rich/70 hover:shadow-[0_0_20px_rgba(221,186,120,0.18)] cursor-pointer transition-all text-left group w-64"
                >
                  <StudioIcon type="poetry" className="w-20 h-20 rounded-2xl mb-4 shrink-0 group-hover:scale-105 transition-transform" isActive={true} />
                  <div className="text-lg font-semibold text-foreground font-serif tracking-wide group-hover:text-gold-rich transition-colors">Poetry Studio</div>
                  <div className="text-sm text-muted-foreground mt-2 leading-relaxed">Stanzas, lines, meter, and exact cadence.</div>
                </div>
              )}

              {isStudioEnabled(activeHouse, 'philosophy') && (
                <div
                  onClick={() => onOpenCreateModal('philosophy')}
                  className="p-7 rounded-2xl border border-border/80 bg-card/60 hover:bg-card hover:border-gold-rich/70 hover:shadow-[0_0_20px_rgba(221,186,120,0.18)] cursor-pointer transition-all text-left group w-64"
                >
                  <StudioIcon type="philosophy" className="w-20 h-20 rounded-2xl mb-4 shrink-0 group-hover:scale-105 transition-transform" isActive={true} />
                  <div className="text-lg font-semibold text-foreground font-serif tracking-wide group-hover:text-gold-rich transition-colors">Philosophy Studio</div>
                  <div className="text-sm text-muted-foreground mt-2 leading-relaxed">Dialectics, premises, arguments, and objections.</div>
                </div>
              )}

              {isStudioEnabled(activeHouse, 'lorebook') && (
                <div
                  onClick={() => onOpenCreateModal('lorebook', {
                    universeId: lorebookScope.kind === 'universe' ? lorebookScope.universeId : undefined,
                  })}
                  className="p-7 rounded-2xl border border-border/80 bg-card/60 hover:border-gold-rich/70 hover:shadow-[0_0_20px_rgba(221,186,120,0.18)] cursor-pointer transition-all text-left group w-64"
                >
                  <StudioIcon type="lorebook" className="w-20 h-20 rounded-2xl mb-4 shrink-0 group-hover:scale-105 transition-transform" isActive={true} />
                  <div className="text-lg font-semibold text-foreground font-serif tracking-wide group-hover:text-gold-rich transition-colors">Lorebook Studio</div>
                  <div className="text-sm text-muted-foreground mt-2 leading-relaxed">Cosmologies, factions, characters, and canon.</div>
                </div>
              )}
            </div>

            <div className="mt-9 text-[13px] text-muted-foreground flex items-center gap-4">
              <span>Press <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border text-foreground font-mono text-xs">Ctrl + S</kbd> to save</span>
              <span>•</span>
              <span>Press <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border text-foreground font-mono text-xs">Ctrl + F</kbd> to search</span>
              <span>•</span>
              <span>Press <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border text-foreground font-mono text-xs">Ctrl + N</kbd> for new document</span>
            </div>
          </div>
        )}
      </main>
      {tagsPopoverOpen && activeDocument && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div ref={tagsPopoverRef} className="w-full max-w-sm rounded-xl border border-border bg-card shadow-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-serif font-semibold text-foreground flex items-center gap-2">
                <Tag className="w-4 h-4 text-primary" />
                Document Tags
              </span>
              <button
                type="button"
                onClick={() => setTagsPopoverOpen(false)}
                className="p-1 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted/50"
                aria-label="Close tags dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
              {activeDocument.metadata.tags.length === 0 ? (
                <span className="text-xs text-muted-foreground">No tags yet.</span>
              ) : (
                activeDocument.metadata.tags.map(tag => (
                  <span key={tag} className="inline-flex max-w-full items-center gap-1 rounded bg-primary/10 text-foreground px-2 py-0.5 text-xs">
                    <span className="break-all">{tag}</span>
                    <button
                      type="button"
                      disabled={organizationBusy}
                      aria-label={`Remove tag ${tag}`}
                      onClick={() => void onUpdateOrganization(activeDocument.metadata.id, { tags: activeDocument.metadata.tags.filter(v => v !== tag) })}
                      className="p-0.5 hover:text-rose-400 disabled:opacity-50"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))
              )}
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!tagDraft.trim()) return;
                if (await onUpdateOrganization(activeDocument.metadata.id, { tags: normalizeTags([...activeDocument.metadata.tags, ...tagDraft.split(',')]) })) {
                  setTagDraft('');
                }
              }}
              className="flex gap-2"
            >
              <input
                aria-label="New document tags"
                list={tagSuggestionsId}
                autoFocus
                value={tagDraft}
                onChange={e => setTagDraft(e.target.value)}
                placeholder="Add tag(s), comma-separated"
                disabled={organizationBusy}
                className="min-w-0 flex-1 px-2.5 py-1.5 bg-background text-foreground border border-border rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <datalist id={tagSuggestionsId}>
                {allTags.filter(t => !activeDocument.metadata.tags.includes(t)).map(t => <option key={t} value={t} />)}
              </datalist>
              <button
                type="submit"
                disabled={organizationBusy || !tagDraft.trim()}
                className="px-3 py-1.5 border border-primary/40 rounded-lg text-xs font-medium text-primary hover:bg-primary/10 disabled:opacity-50"
              >
                Add
              </button>
            </form>
          </div>
        </div>
      )}
      {tagManagerOpen && <TagManager tags={allTags} busy={organizationBusy} onClose={() => setTagManagerOpen(false)} onChange={async (oldName, newName) => {
        const saved = await onManageTag(oldName, newName);
        if (saved) setSelectedTags(previous => Array.from(new Set(previous.flatMap(tag => tag === oldName ? newName === undefined ? [] : [newName.trim()] : [tag]))));
        return saved;
      }} />}
    </div>
  );
};
