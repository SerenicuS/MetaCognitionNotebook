# AGENTS.md — MetaCognition Notebook

Guidance for AI coding agents working in this repository.

## 1. Architecture & Directory Map

MetaCognition Notebook is a Tauri 2 desktop app (Rust backend + SQLite + local filesystem vault) with a React 18 / TypeScript / Tailwind CSS / CodeMirror 6 frontend.

### Frontend (`src/`)
- **Entry & Root State**:
  - `src/main.tsx` — React mount + theme initialization.
  - `src/App.tsx` — Top-level application state (documents, active document, active House, `Plan`/Thought state, autosave/mutation/exit coordinators, modal open states, save preferences).
- **Layout & Navigation**:
  - `src/components/layout/AppLayout.tsx` — Main shell: left sidebar (HouseSwitcher, studio category tabs, document list, LorebookScopeSelector, TagManager, quick actions) + header bar + studio/manuscript workspace routing.
- **Studios (`src/components/studios/`)**:
  - `PoetryStudio.tsx`, `EmotionalCipherModal.tsx` — Poetry writing workspace and Emotional Cipher / vocabulary pool tooling.
  - `PhilosophyStudio.tsx`, `philosophy/ArgumentWebEditor.tsx`, `philosophy/ArgumentWebGraph.tsx` — Philosophy essays, claims/premises/counterarguments, and argument web graph.
  - `LorebookStudio.tsx` + `lorebook/` (`BookView.tsx`, `UniverseDashboard.tsx`, `UniverseOverview.tsx`, `UniverseSelector.tsx`, `UniverseStateExplorer.tsx`, `UniverseSafety.tsx`, `LorebookScopeSelector.tsx`, `LorebookPublicationModal.tsx`, `PortableUniverseModal.tsx`, `EntityGuidedFields.tsx`, `EntityLinkField.tsx`, `EntityRelationshipsCard.tsx`, `HistoricalEntityStatesCard.tsx`, `CharacterProfileFields.tsx`, `CharacterAffiliationSelector.tsx`, `FactionOrganizationEditor.tsx`, `RelationshipGraph.tsx`, `RelationshipExplanation.tsx`, `RelationshipFeedback.tsx`, `MilestoneNarrative.tsx`) — Worldbuilding studio, universes, continuities, entity dossiers, state engine, publication, and portable universe export/import.
  - `ThoughtWalkthrough.tsx`, `WebOfThought.tsx` — Planning desk / thought walkthrough & graph.
- **Manuscripts (`src/components/manuscript/`)**:
  - `ManuscriptLibraryView.tsx`, `ManuscriptAssembler.tsx`, `ManuscriptOutlineTree.tsx`, `ManuscriptNodeEditor.tsx`, `ManuscriptPreview.tsx`, `ManuscriptExportModal.tsx`, `CreateManuscriptModal.tsx`, `DocumentPickerModal.tsx`.
- **Editor & Echo (`src/components/editor/`, `src/components/echo/`)**:
  - `MarkdownEditor.tsx` — CodeMirror 6 markdown editor with Echo integration, toolbar, word/line counts, and formatting actions.
  - `echo/` — Live lore recognition (`echoExtension.ts`, `EchoEditorPrototype.tsx`, `EchoDocumentationPopup.tsx`, `EchoReferencesDrawer.tsx`, `EchoBindingModal.tsx`, `EchoClarificationModal.tsx`, `EchoExploration.tsx`).
- **Houses (`src/components/house/`)**:
  - `HouseSwitcher.tsx`, `HouseManagementModal.tsx`, `MoveDocumentModal.tsx`, `MoveUniverseModal.tsx`.
- **Shared Components & Modals (`src/components/common/`, `src/components/atmosphere/`)**:
  - `Modal.tsx`, `CreateDocumentModal.tsx`, `SearchModal.tsx`, `SettingsModal.tsx`, `UnsavedChangesModal.tsx`, `HelpCenter.tsx`, `DocumentOrganization.tsx`, `TagManager.tsx`, `VaultPanel.tsx`, `VaultPreviewCard.tsx`, `ActiveNotebookConfirmation.tsx`, `EntityArchivePreview.tsx`, `SelectDropdown.tsx`, `BrandIcon.tsx`, `Toast.tsx`.
  - `atmosphere/WritingAtmospherePlayer.tsx` — Ambient audio player.
- **Styles & Themes**:
  - `src/index.css` — CSS custom properties (`:root` light theme, `.dark` dark theme), atmospheric vignette backgrounds, custom scrollbars, native `<select>` baseline styling.
  - `tailwind.config.js` — Semantic HSL color tokens (`background`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`) plus brand palette (`gold`, `charcoal`, `ivory`) and fonts (`sans`, `serif`, `mono`).
  - `src/utils/theme.ts` — Theme binding (`bindTheme`).
- **Services, Hooks, Types & Utils**:
  - `src/services/api.ts` — Tauri `invoke` wrapper + `MockStorage` in-memory fallback when running in a plain browser (non-Tauri) preview.
  - `src/services/commands.ts` — Typed Tauri IPC command names and argument signatures (`CommandArgs`, `CommandName`).
  - `src/services/autosave.ts` — `SaveCoordinator`, `CommandQueue`, `MutationQueue`, `ExitCoordinator`, `flushWorkspace`, `flushChildEditors`.
  - `src/services/vault.ts`, `portable.ts`, `publication.ts`, `entityArchive.ts`, `lorebookNavigation.ts`.
  - `src/hooks/useLorebookScope.ts` — Lorebook universe/book scoping hook.
  - `src/types/index.ts` — Core TypeScript domain types (`DocumentMetadata`, `DocumentDetail`, `HouseRecord`, `SavePreferences`, etc.).
  - `src/help/` (`content.ts`, `manual.ts`, `onboarding.ts`).

### Backend (`src-tauri/src/`)
- `lib.rs` — Tauri builder setup, `NotebookManager` initialization/locking, `tauri::generate_handler!` IPC registration.
- `commands.rs` — Primary Tauri command handlers (documents, tags, houses, organization, search, cipher, vault, etc.).
- `db.rs` — SQLite (`rusqlite`) connection, WAL mode, schema migrations (`schema_version`), `documents`, `collections`, `tags`, `document_tags`, `document_links`, and house/notebook tables.
- `storage.rs` — Filesystem markdown/library persistence and reindexing.
- `models.rs` — Shared Rust structs/enums serialized over Tauri IPC.
- Domain modules: `notebook.rs` / `notebook/`, `vault.rs` / `vault/`, `portable.rs` / `portable/`, `publication/`, `thought.rs` / `thought/`, `cipher.rs`, `music.rs`, `organization.rs`.

---

## 2. Build, Dev, and Test Commands

- **Frontend Dev Server** (Vite on `http://localhost:5173`, uses `MockStorage` in browser):
  ```bash
  npm run dev
  ```
- **Frontend Typecheck & Production Build**:
  ```bash
  npm run build
  ```
  (Runs `tsc && vite build`; outputs to `dist/`.)
- **Preview Production Build**:
  ```bash
  npm run preview
  ```
- **Tauri Desktop Dev / Build**:
  ```bash
  npm run tauri dev
  npm run tauri build
  ```
- **Frontend Unit/Integration Test Suite** (Node `tsx --test` across `tests/*.test.ts`):
  ```bash
  npm test
  ```
- **Rust Backend Tests**:
  ```bash
  cargo test --manifest-path src-tauri/Cargo.toml
  ```
- **Playwright**:
  Not installed in `package.json` or system `PATH`. Use the configured Playwright MCP server tools (`browser_navigate`, `browser_resize`, `browser_take_screenshot`, `browser_snapshot`, `browser_click`, etc.) against `npm run dev` or `npm run preview`, or install `@playwright/test` if automated CI scripts are added later.

---

## 3. UI / Refactoring Rules (Guardrails for Future Edits)

1. **Preserve IPC, Schemas & Core Editor**: Do **not** alter Rust/Tauri IPC command signatures (`src-tauri/src/commands.rs`, `src/services/commands.ts`), SQLite schemas/migrations (`src-tauri/src/db.rs`), or CodeMirror 6 / Echo editor core behavior unless explicitly requested.
2. **No Duplicate Controls**: Never expose multiple buttons/entry points for the same action across headers, sidebars, and studio toolbars unless intentionally scoped (and clearly distinct).
3. **Group Related Actions by Function**: Keep document actions, view/mode toggles, export/publish actions, and global app settings in separate, logically grouped clusters—never scatter unrelated buttons across a single bar.
4. **Concise Copy**: Avoid redundant helper banners, multi-sentence instructional callouts, and filler descriptions. Prefer crisp labels and tooltips.
5. **Theme Consistency**: Use semantic Tailwind/CSS variable tokens (`bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `gold-*`, etc. from `src/index.css` and `tailwind.config.js`) rather than hardcoded one-off hex colors. Support both light and dark modes.

### Poetry Studio, Philosophy Studio, Lorebook Studio & Global UI Conventions (Finalized)
- **Top document header**: Single read-only bar — `[Toggle Sidebar] + [Badge] + Title` on the left; `Save` + status indicator on the right. No inline rename, favorite, tags pills, or `...` overflow menu in the header.
- **Poetry toolbar**: Left-aligned popover menu group — **`Document`** (Rename, Add/Remove from Favorites, Manage Tags, Move House, Import/Export, Delete), **`Form & Font`** (poetic form + Serif/Sans/Mono), **`Word Count`** (stanzas/lines/words), **`Poem Tools`** (`Emotional Cipher`).
- **Ciphered poem pill & Decode modal**: Contextual `Ciphered · <Key> | Decode →` pill sits on the far right of the Poetry toolbar row (never inside the title canvas) and opens the simplified `SimpleDecodeModal` (flat key selector without `<optgroup>` headers or placeholder option, no authoring tabs). Only genuinely ciphered poems display it; saving a decoded poem strips `cipher` metadata and the `cipher` tag so it saves as a plain unciphered poem.
- **Philosophy toolbar**: Left-aligned popover menu group — **`Document`** (Rename, Add/Remove from Favorites, Manage Tags, Move House, Delete), **`Writing Mode`** (`Freeform Writing` / `Structured Reasoning`), **`Word Count`** (Words & Blocks), and **`Philosophy Tools`** (`Argument Web`).
- **Philosophy contextual right pill & canvas**: Writing View is the default canvas (no inline `About reasoning roles` wall above blocks). In Structured Reasoning mode, a contextual **`? Roles Guide`** pill sits on the far right of the toolbar row (removed from both the canvas and `Philosophy Tools`); when inside `Argument Web`, a **`← Back to Writing`** pill sits in that same right-side slot.
- **Lorebook Studio 4-layer hierarchy & dashboard conventions**:
  - **`Universe Timeline`**: Single owner for creating, editing, and archiving macro canon milestones (`StoryNode` where `book_id === null`), eras, and continuity branches.
  - **`Worldbuilding`**: Pure static baseline catalog across 6 types (`Character`, `Location`, `Faction / Nation`, `World Rule / System`, `Culture / History`, `Item / Artifact`). `Event` and `Other Lore` are excluded from new creation; dynamic/story-biased fields (`Age`, `Vital Status`, `Narrative Role`, `Current Owner`, etc.) and shared bottom dynamic cards (`HistoricalEntityStatesCard`, `EntityRelationshipsCard`) are removed from the baseline entity editor without deleting saved `metadata_json`.
  - **`Books & Stories`**: Active stories/spinoffs that continue, expand, or diverge from the Universe Timeline; `Story Plot` replaces `Story Milestones` with plain-English copy and a single `+ Add Plot Point` action.
  - **`Web of Thought`**: Focused on inspecting and editing dynamic entity states and relationships across Books & Timeline (no duplicate milestone creation or chronicle editing).
  - **Dashboard & form consistency**: Uniform outer container width across all Universe tabs and Book Detail view; top action bar holds only the `Universe` menu (no global `+ Create` dropdown); each tab owns a single contextual creation trigger using a scoped inline form (hidden while the form is open).
- **Sidebar & document list**: Global `Search` sits near the top of the left sidebar; `Help & Guide` lives inside `Settings` (alongside `General` and `Storage & Vault`); `Atmosphere` anchors in the bottom-left sidebar footer; `ALL DOCUMENTS` rows have no interactive favorite star button (only a small non-interactive filled gold star when favorited).

---

## 4. Known Fragile Areas

- **Monolithic Components**:
  - `src/components/studios/EmotionalCipherModal.tsx` (~3,356 lines)
  - `src/App.tsx` (~1,358 lines)
  - `src/components/editor/MarkdownEditor.tsx` (~1,185 lines)
  - `src/components/layout/AppLayout.tsx` (~1,038 lines)
  - `src/components/common/CreateDocumentModal.tsx` (~909 lines)
  - `src/components/echo/EchoDocumentationPopup.tsx` (~856 lines)
  - `src/components/studios/LorebookStudio.tsx` (~818 lines)
  - `src/components/house/HouseManagementModal.tsx` (~801 lines)
  Refactoring layout in `AppLayout.tsx` or `App.tsx` requires care because state, autosave coordination, and modal triggers are tightly coupled to UI callbacks.
- **Autosave & Revision Coordination**:
  - `src/services/autosave.ts` + `App.tsx` (`SaveCoordinator`, `MutationQueue`, `pendingEditRef`, `latestRevisionRef`, `flushWorkspace`, `flushChildEditors`) govern document and `Plan` persistence. UI changes that unmount editors or switch documents/houses/universes must preserve flush-before-switch guarantees.
- **Native `<select>` Styling Across WebViews**:
  - `src/index.css` contains explicit `-webkit-appearance: none` rules for WebKitGTK + WebView2, alongside custom `SelectDropdown.tsx`. Mixing native `<select>` and `SelectDropdown` can cause visual inconsistency.
- **Browser vs. Tauri Parity**:
  - `src/services/api.ts` (`MockStorage`) powers browser previews (`npm run dev`), while desktop uses Tauri IPC. Some desktop-only features (native file dialogs, vault folder opening, real SQLite persistence) behave as mocks or no-ops in browser mode.
