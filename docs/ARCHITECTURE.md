# MetaCognition Notebook — System Design

Authoritative architecture for **v0.8.0-beta.4 — The Living Continuity**, updated for release-blocker remediation 2026-10-31, with the Echo architecture below synchronized to the subsequent Nested Lore Exploration implementation. This describes implemented behavior, not an official final release or security certification. [README](../README.md) introduces the product; [documentation index](README.md) identifies historical evidence and pending acceptance.

## Table of Contents

- [Architecture and boundaries](#architecture-and-boundaries)
- [Canonical storage and index](#canonical-storage-and-index)
- [House of Thoughts architecture](#house-of-thoughts-architecture)
- [House-First Architecture Specification (Detailed Contracts)](#house-first-architecture-specification-detailed-contracts)
- [Lorebook Architecture & Worldbuilding](#lorebook-architecture--worldbuilding)
- [Web of Thought & Graph Readability (Phase C4)](#web-of-thought--graph-readability-phase-c4)
- [Web of Thought — Universe State Explorer & Alternate Continuities (Phases W1–W4)](#web-of-thought--universe-state-explorer--alternate-continuities-phases-w1w4)
- [Echo Library — Recognition & Nested Lore Exploration](#echo-library--recognition--nested-lore-exploration)
- [Writing Atmosphere — Local Ambient Audio Player (M1)](#writing-atmosphere--local-ambient-audio-player-m1)
- [In-App Help & Guide Architecture](#in-app-help--guide-architecture)
- [Organization and search](#organization-and-search)
- [Studios and portable poem files](#studios-and-portable-poem-files)
- [Web of Thought and continuity](#web-of-thought-and-continuity)
- [Relationships and reciprocal views](#relationships-and-reciprocal-views)
- [Archive and failure boundaries](#archive-and-failure-boundaries)
- [Vault backup and recovery](#vault-backup-and-recovery)
- [Portable Universe system (.mcuniverse)](#portable-universe-system-mcuniverse)
- [Reader-facing Lorebook publication (.md and .pdf)](#reader-facing-lorebook-publication-md-and-pdf)
- [Help, preferences and accessibility](#help-preferences-and-accessibility)
- [Build, verification and operational limits](#build-verification-and-operational-limits)

## Architecture and boundaries

Tauri 2 hosts a React 18 / TypeScript / Vite frontend with a CodeMirror 6 writing engine and Rust 2021 backend. The frontend owns view state, CodeMirror editor state, and pending writing; the backend validates commands and owns filesystem and index access. Markdown with JSON frontmatter is canonical. SQLite is a derived metadata/tag/house index. Planning relationships and worldbuilding entities are stored canonically in Markdown and never sourced from an uncoupled SQLite graph.

```mermaid
flowchart TD
    UI["React UI (HouseSwitcher, Studios, Library, BookView, Help, Settings)"] --> CM6["CodeMirror 6 Editor Engine (MarkdownEditor)"]
    CM6 --> ECHO["Echo Recognition & Nested Exploration (Derived UI)"]
    UI --> TEXTAREA["Fallback Textarea Inspect Adapter"]
    TEXTAREA --> ECHO
    CM6 --> APP["App Acknowledged Plan & Save Coordination (SaveCoordinator)"]
    APP --> IPC["Ordered Commands / Tauri IPC"]
    IPC --> RUST["Rust Validation, Write Mutex, Registry Lock"]
    RUST --> REG["Canonical House Registry (library/library.json)"]
    RUST --> JRN["Operation Journal (.operations/universe_move_journal.json)"]
    RUST --> MD["Canonical Markdown & JSON Frontmatter (house_id)"]
    RUST --> DB["SQLite Document, Tag & House Index (Schema v2)"]
    MD --> REINDEX["Startup Validation / Move Recovery / Reindex"]
    REINDEX --> DB
    RUST --> VAULT["Verified Portable Vault Archives (Registry-Aware)"]
    VAULT --> SLOT["Separate Restored Notebook & Rebuilt Index"]
    SLOT --> SELECT["Activation Journal / Restart Selection"]
```

The diagram shows control and data flow, not a distributed transaction. Filesystem writes and SQLite commits remain separate operations.

| Area | Source of truth / scope |
| --- | --- |
| Notebook | A selected canonical root and its corresponding index; not a Book |
| House | Canonical workspace and ownership boundary recorded in `library/library.json`; not a filesystem directory |
| Authoring Studio | Poetry, Philosophy, or Lorebook primary writing environment; enabled per House |
| Manuscript Tools | Optional House-level assembly workspace under House Tools; enabled per House via `manuscript_tools_enabled` |
| Universe | Stable planning ID/name, owned by at most one House; logical worldbuilding workspace |
| Lore entity | Ordinary Lorebook document with a stable UUID and resolved Universe attribution; planning registration uses that same UUID |
| Book | Stable planning ID, owning Universe, name/description and continuity |
| Chapter | Ordinary Lorebook prose document with chapter entry type and Universe/Book/order metadata |
| Story Node | Stable planning milestone with scope/order/state records; never Chapter prose |
| Universe timeline | Nodes scoped to Universe with no Book |
| Book timeline | Nodes scoped to one Universe and one Book |
| Relationship | Canonical planning definition referencing entity IDs, optional Book/context node |
| Echo Recognition | Derived name/alias discovery, CodeMirror marks, textarea inspection and session-local dossiers scoped to the original writing document's House/Universe |

Universe and Book membership describes ownership within the planning model. A milestone's entity references, relationship endpoints, and shared-event links are references: they neither copy prose nor transfer document ownership.

### Source map and command boundaries

- [App.tsx](../src/App.tsx): document lifecycle, acknowledged plan, queues, guarded navigation/exit and Vault coordination.
- [AppLayout.tsx](../src/components/layout/AppLayout.tsx): library views, search/filter/sort and navigation.
- [HouseSwitcher.tsx](../src/components/house/HouseSwitcher.tsx), [HouseManagementModal.tsx](../src/components/house/HouseManagementModal.tsx), [MoveDocumentModal.tsx](../src/components/house/MoveDocumentModal.tsx), [MoveUniverseModal.tsx](../src/components/house/MoveUniverseModal.tsx), [house.ts](../src/utils/house.ts): House of Thoughts navigation, workspace switcher, House management, move coordination, and scoped count calculations.
- [LorebookStudio.tsx](../src/components/studios/LorebookStudio.tsx), [UniverseDashboard.tsx](../src/components/studios/lorebook/UniverseDashboard.tsx), [BookView.tsx](../src/components/studios/lorebook/BookView.tsx): Universe-first UI, in-situ chapter writing canvas, and separate prose/planning views.
- [MarkdownEditor.tsx](../src/components/editor/MarkdownEditor.tsx): production CodeMirror 6 and fallback textarea adapters, live Echo decorations/inspection, original-source session identity, toolbar toggle and keyboard shortcuts.
- [echoLore.ts](../src/utils/echoLore.ts): conversion of Lorebook Markdown documents into Echo entities; unified attribute extraction supporting canonical `metadata.attributes: LorebookAttribute[]` and legacy `custom_fields`.
- [echoExtension.ts](../src/components/echo/echoExtension.ts), [EchoDocumentationPopup.tsx](../src/components/echo/EchoDocumentationPopup.tsx), [EchoClarificationModal.tsx](../src/components/echo/EchoClarificationModal.tsx): CodeMirror `StateField`/`RangeSet` decorations and event handlers, safe dossier rendering, and initial reference clarification.
- [echoMatching.ts](../src/utils/echoMatching.ts), [echoContext.ts](../src/utils/echoContext.ts): shared indexed discovery, original House/Universe eligibility and derived dossier projections.
- [EchoExploration.tsx](../src/components/echo/EchoExploration.tsx), [explorationState.ts](../src/components/echo/explorationState.ts): UUID navigation, in-surface ambiguity, bounded history and guarded canonical-body loading.
- [CharacterProfileFields.tsx](../src/components/studios/lorebook/CharacterProfileFields.tsx): Character encyclopedia profile fields, guided fields, and custom attributes.
- [FactionOrganizationEditor.tsx](../src/components/studios/lorebook/FactionOrganizationEditor.tsx), [CharacterAffiliationSelector.tsx](../src/components/studios/lorebook/CharacterAffiliationSelector.tsx), [universe.ts](../src/utils/universe.ts): Faction organization hierarchy, branches, official positions, UUID-bound position holders, and reverse office lookups (`getCharacterHeldOffices`).
- [RelationshipGraph.tsx](../src/components/studios/lorebook/RelationshipGraph.tsx), [relationshipGraph.ts](../src/utils/relationshipGraph.ts): Web of Thought graph exploration, focused entity mode, direct-neighbor highlighting, and relationship table.
- [ManuscriptAssembler.tsx](../src/components/manuscript/ManuscriptAssembler.tsx), [ManuscriptLibraryView.tsx](../src/components/manuscript/ManuscriptLibraryView.tsx), [CreateManuscriptModal.tsx](../src/components/manuscript/CreateManuscriptModal.tsx): optional House Tools assembly workspace, outline tree, reading preview, and PDF/MD compilation.
- [lib.rs](../src-tauri/src/lib.rs): startup selection and registered IPC command inventory. [commands.ts](../src/services/commands.ts) and [api.ts](../src/services/api.ts): typed frontend calls and mock boundary.
- [commands.rs](../src-tauri/src/commands.rs), [models.rs](../src-tauri/src/models.rs), [storage.rs](../src-tauri/src/storage.rs), [db.rs](../src-tauri/src/db.rs): document validation, Markdown I/O, House registry management, move operations, and index.
- [thought.rs](../src-tauri/src/thought.rs): planning schema/validation/revision writes; [thought.ts](../src/utils/thought.ts), [universe.ts](../src/utils/universe.ts): planning operations and compatibility.
- [portable.rs](../src-tauri/src/portable.rs), [portable/validate.rs](../src-tauri/src/portable/validate.rs), [portable/json.rs](../src-tauri/src/portable/json.rs), [portable/import.rs](../src-tauri/src/portable/import_commit.rs), [portable/preview.rs](../src-tauri/src/portable/import_plan.rs): Portable Universe package export, zip validation, read-only import planning, separate-copy identity remapping, staging journal, and roll-forward/rollback recovery.
- [publication/models.rs](../src-tauri/src/publication/models.rs), [publication/generator.rs](../src-tauri/src/publication/generator.rs), [publication/export.rs](../src-tauri/src/publication/export.rs), [publication/pdf.rs](../src-tauri/src/publication/pdf.rs): Reader-facing Lorebook publication engine, shared `PublicationDocument` privacy-filtered model, spoiler milestone filter, Markdown export, and print-ready PDF renderer.
- [PortableUniverseModal.tsx](../src/components/studios/lorebook/PortableUniverseModal.tsx), [LorebookPublicationModal.tsx](../src/components/studios/lorebook/LorebookPublicationModal.tsx), [portable.ts](../src/services/portable.ts), [publication.ts](../src/services/publication.ts): User-facing Universe export/import and Lorebook publication interfaces.
- [relationships.ts](../src/utils/relationships.ts): semantic identity, perspective and queued attempts.
- [vault.rs](../src-tauri/src/vault.rs), [notebook.rs](../src-tauri/src/notebook.rs), [cipher.rs](../src-tauri/src/cipher.rs): specialized native persistence.

Document commands include list/get/create/save/rename/delete/reindex/search, library information and organization/tag operations. Planning uses thought_get / thought_save. Portable Universe commands include portable_universe_export, portable_universe_inspect, portable_universe_import_preview, portable_universe_import_commit, portable_universe_recover_imports, and portable_universe_has_pending_journal. Lorebook publication uses publish_lorebook_markdown and publish_lorebook_pdf. Dialog helpers include pick_file_dialog and pick_save_dialog. Vault, activation and Cipher have distinct command groups. Backend mutation guards remain necessary even when the UI is disabled.

## Canonical storage and index

Startup resolves the OS Documents directory and app-local data directory. The default root is `Documents/MetaCognitionNotebook`; if Documents resolution fails, startup falls back to the current directory. Active recovery can select another managed root. Settings reports the actual canonical/index locations.

```text
<active root>/
  library.json   manifest and canonical House registry (house_registry)
  Poetry/        *.md
  Philosophy/    *.md
  Lorebooks/     *.md (including shared _web_of_thought catalog)
  Manuscripts/   *.md
  Backups/       archived document, corrupted registry, and recovery files
  Attachments/   initialized; no attachment editing UI
  Dictionaries/  JSON dictionaries and .mckey recovery keys
  Vocabulary/    imported text pools
  .operations/   operation journals (e.g. universe_move_journal.json)
```

Default SQLite is app-local `metadata.db` with foreign keys and WAL enabled. Recovered slots use their own `.vault-recovery/metadata.db`. App-local `Vault/`, `Notebooks/` and `NotebookActivations/` are separate from canonical studio directories.

### Frontmatter and document lifecycle

A canonical file begins with `---json`, a JSON object, and a closing `---` line, followed by the body:

```text
---json
{"id":"document-uuid","title":"Example","type":"lorebook","created_at":"2026-10-19T00:00:00Z","updated_at":"2026-10-19T00:00:00Z","tags":[],"parent_id":null,"metadata":{}}
---
Document body
```

`metadata_json` in IPC/SQLite is the serialized metadata object, not a second body. Poetry form/Cipher metadata, Philosophy composition/blocks/Argument Web, and Lorebook attributes/organization/ownership coexist with reserved namespaces. Unknown supported metadata/frontmatter fields are retained when rewriting; formatting of JSON may change.

Creation validates studio/title, allocates an identity/path and writes the canonical file before indexing. Reads support raw Markdown without frontmatter, using indexed identity where available; durable frontmatter is added on supported writes. Do not rename/copy raw imports casually during recovery because their identity may depend on the index/catalog.

Writing uses a temporary file beside the destination, file flush and rename. This narrows partial-file exposure, but does not guarantee durability under every Windows sharing, permission, device or power failure. File/index operations are not one atomic transaction. Error handling may attempt to restore original bytes; if recovery fails, retain files and follow the reported reindex/recovery instructions.

Startup validates/scans canonical files and reconstructs the document/tag index. `replace_index` is a SQLite transaction, retaining the previous index on insertion failure. Reindex cannot recover deleted prose, infer historical values or reconstruct every raw-import identity from an anonymous file alone.

### SQLite schema

[db.rs](../src-tauri/src/db.rs) migrates to schema version **2** inside an explicit SQLite transaction, adding first-class House ownership attribution:

| Table | Stored fields / role |
| --- | --- |
| schema_version | version (migrated to 2) |
| documents | id, title, doc_type, unique relative_path, parent_id, metadata_json, created_at, updated_at, `house_id` (TEXT NOT NULL DEFAULT 'house-default') |
| tags | id, unique name |
| document_tags | document_id/tag_id composite key, cascading foreign keys |
| collections | id, name, doc_type, parent_id, created_at, updated_at; deferred generic structure |
| document_links | source_id/target_id composite key, description; deferred generic structure |

Indexes cover `idx_documents_doc_type`, `idx_documents_parent_id`, `idx_documents_house_id`, and composite tag joins. Schema migration 1 -> 2 checks `PRAGMA table_info(documents)` to guarantee idempotency and never deletes `metadata.db` on migration failure. If database migration fails, `lib.rs` activates `write_blocked` protection to safeguard user documents.

## House of Thoughts architecture

**House of Thoughts** is the organizational foundation introduced in v0.7.0. It provides logical workspace boundaries above individual Studios without restructuring the physical Markdown filesystem.

### House registry and identity

The canonical House registry resides in `library/library.json` under the `house_registry` key:

```json
{
  "name": "MetaCognition Notebook Library",
  "version": "1.0",
  "created_at": "2026-10-21T00:00:00Z",
  "description": "Canonical managed library for MetaCognition Notebook documents",
  "house_registry": {
    "schema_version": 1,
    "default_house_id": "house-default",
    "houses": [
      {
        "id": "house-default",
        "name": "Primary House",
        "description": "Default creative workspace containing all initial writings.",
        "color": "amber",
        "icon": "castle",
        "enabled_studios": ["poetry", "philosophy", "lorebook"],
        "manuscript_tools_enabled": true,
        "universe_ids": [],
        "created_at": "2026-10-21T00:00:00Z",
        "updated_at": "2026-10-21T00:00:00Z",
        "archived": false
      }
    ]
  }
}
```

- **Canonical Location & Versioning**: Stored inside `library/library.json`. The top-level `"version"` field remains `"1.0"` to preserve external script and Vault compatibility; the registry itself tracks its own `schema_version: 1`. All unrelated top-level keys are preserved via `serde_json::Map` read-modify-write.
- **Stable Identifiers**: The permanent Primary House uses stable ID `"house-default"`. Custom Houses receive slugged IDs with unique random suffixes (e.g. `"house-worldbuilding-a8f2"`).
- **Default House Compatibility**: Legacy documents lacking a `house_id` in frontmatter and unassigned Lorebook Universes automatically resolve to `"house-default"` in memory and SQLite without modifying disk files.
- **Protection of Default House**: `house-default` cannot be archived or deleted. Attempting to archive it is rejected with a validation error.
- **Concurrency & Lock Ordering**: Mutations to `library/library.json` are guarded by an in-process mutex (`StorageManager.registry_lock`). The strict backend lock order is `state.db` -> `state.storage.registry_lock` to prevent deadlocks with Vault backup capture and index writers. Writes use a temporary file beside the destination with `sync_all()` and atomic rename.
- **Registry Corruption Handling**: If `library/library.json` is malformed or invalid, the backend preserves the corrupted bytes to `library/Backups/library_corrupt_<timestamp>_<uuid>.json` and operates in-memory using a synthesized fallback registry derived from distinct frontmatter `house_id` values plus `"house-default"`. It never silently overwrites canonical files.
- **Archiving & Active Fallback**: Archiving a House sets `archived: true` and releases its active name for reuse while keeping all its documents, universes, and relationships intact. If the active House is archived, active resolution falls back to `house-default`.

### Document ownership contract

- **Frontmatter Authority**: Ownership is defined by a top-level `house_id` field in the canonical Markdown `---json` frontmatter block (e.g. `"house_id": "house-default"`).
- **Disk Write Policy**: To protect byte-preservation on legacy files, saving an existing legacy document that lacks a `house_id` on disk and belongs to `"house-default"` does NOT inject `house_id` into frontmatter. Explicit non-default House assignments, or documents that already possess a `house_id` key, are persisted explicitly.
- **Normalization**: Absent `house_id` normalizes to `"house-default"`. Explicit empty strings, whitespace, control characters, or path separators are rejected during creation and logged as validation errors during reindexing.
- **Physical Paths Unchanged**: Canonical files remain in top-level studio directories (`Poetry/`, `Philosophy/`, `Lorebooks/`, `Manuscripts/`). Documents are never physically moved into per-House folders, ensuring Vault path allowlists and relative reference integrity remain stable.

### Lorebook Universe ownership invariants

Scoping in Lorebook operates at the **Universe** boundary via `universe_ids: Vec<String>` in each `HouseRecord`:
1. **Invariant L1 (Single Owning House)**: Every `Universe.id` belongs to at most one House in `house_registry`.
2. **Invariant L2 (Disjoint Assignments)**: The sets of `universe_ids` across all Houses are strictly pairwise disjoint.
3. **Invariant L3 (Default Fallback)**: Any Universe in Web of Thought not listed in any House resolves deterministically to `"house-default"`.
4. **Invariant L4 (Entity Ownership Agreement)**: Every Lorebook entity document's `house_id` must agree with its owning Universe's House. Cross-House entity linking is rejected.
5. **Invariant L5 (Coordinated Move Integrity)**: Moving a Universe moves all its owned entity documents, Books, and Story Nodes, and preserves internal relationships.
6. **Invariant L6 (Archived House Retention)**: Archiving a House retains its `universe_ids` and entity documents without dropping or reassigning them.
7. **Invariant L7 (No Silent Reassignment)**: Consistency mismatches are reported by `inspect_house_integrity`, never silently reassigned.
8. **Global Catalog Invariant**: The Web of Thought planning catalog (`Lorebooks/_web_of_thought.md`) is a global system document owned by `"house-default"` and is never duplicated or assigned to custom Houses.

### Safe mutation operations

#### Single-document House moves
`move_document_to_house(doc_id, target_house_id)`:
- Validates that the target House exists and is not archived.
- Validates that the document's studio type is enabled in the target House (or manuscript tools enabled for manuscripts).
- Rejects moving the shared Web of Thought catalog (`_web_of_thought`).
- Rejects moving Universe-bound Lorebook entities individually (they must move with their Universe; standalone Lorebooks move freely).
- Rewrites the canonical Markdown frontmatter first (`update_document_house_id`), preserving exact body, formatting, and unknown frontmatter fields.
- Updates the derived SQLite index second.
- Operation is idempotent: moving to the current House succeeds as a no-op.
- `coordinateDocumentMove` in `src/services/autosave.ts` flushes in-flight/pending saves first, serializes through `CommandQueue`, and updates frontend document state.

#### Coordinated Lorebook Universe moves
`move_universe_to_house(universe_id, target_house_id)`:
- Coordinated multi-document move governed by a durable journal at `library/.operations/universe_move_journal.json`.
- **Journal Stages**: `Prepared` -> `RegistryUpdated` -> `FilesWritten` -> `IndexUpdated` -> `Completed` (journal unlinked upon completion).
- **Deterministic Roll-Forward Recovery**: `StorageManager::recover_universe_move` inspects the journal on startup and library reindex, automatically resuming and completing remaining stages across crashes or power loss.
- **Pre-Write Rollback**: If validation fails before disk writes begin, in-memory registry updates are safely reverted (`revert_universe_in_registry_unlocked`) and the journal is cleaned up.
- **Re-Entrant Locking**: Employs unlocked registry helpers to perform atomic updates while holding `registry_lock` without deadlocks.
- **Save Coordination**: `coordinateUniverseMove` flushes active editor saves and drains pending autosaves through `MutationQueue`.

#### Read-only integrity diagnostics
`inspect_house_integrity` scans the library and compares canonical Markdown files against the SQLite derived index and House registry:
- Detects orphaned documents with unknown `house_id` attributions.
- Detects mismatches between disk frontmatter and derived SQLite index.
- Detects incomplete/interrupted Universe moves via `has_pending_universe_move_journal()`.
- Surfaces findings non-destructively in the House Management modal without mutating files.

### Vault backup and recovery integration

- **Registry Protection**: `library/library.json` is included in Vault archives. On backup creation, the registry lock is acquired under the database lock (`db` -> `registry_lock`) to prevent capturing partial states.
- **Backup Barrier During Moves**: `create_backup_locked` checks `has_pending_universe_move_journal()` and rejects backup capture if an interrupted Universe move is in progress, preventing inconsistent backup archives.
- **Restoration Validation**: `vault::inspect` parses and validates the `house_registry` schema in `library.json` before restore. Missing registries in legacy archives synthesize `"house-default"`.
- **Separate-Folder Recovery**: Reconstructs the full multi-house SQLite index with `house_id` values populated from restored frontmatter.

### Frontend House-first UX architecture

- **House Switcher (Region A)**: Primary workspace selector situated above authoring studios. Displays active House name, custom icon, and color theme.
- **Save & Switch Barrier**: `handleSwitchHouse` executes a mandatory `flushSave` barrier, flushes pending mutation queues, and waits for `CommandQueue` to become idle. If an active save fails, the switch is blocked and the user is alerted. Active document is unmounted if it does not belong to the target House.
- **Active House Persistence**: Persisted in `localStorage` key `mc_active_house_id`. Falls back safely to `"house-default"` if unassigned or archived.
- **Studio Enablement**: Authoring Studios (Poetry, Philosophy, Lorebook) are conditionally rendered according to `isStudioEnabled(activeHouse, studio)`. Empty state quick-create cards also respect studio enablement.
- **House Tools (Manuscript Tools)**: Manuscript Tools is presented in a dedicated **House Tools** subsection below authoring studios, styled with an `optional` badge and rendered only when `isManuscriptEnabled(activeHouse)` is true.
- **House Library Scoping**: `houseDocuments` strictly contains documents where `(doc.house_id || 'house-default') === activeHouse.id`. The internal Web of Thought catalog is filtered out via `isCatalogDoc`.
- **House-Scoped Badge Counts**: Studio badge counts in Region A use `computeStudioCounts(documents)`, strictly tallying active House documents. A House with 0 Philosophy documents strictly displays `0`.
- **Cross-House Document Selection**: If a document from another House is selected (e.g. from global search), `performSelectDocument` reconciles `activeHouseId` to match the opened document, keeping sidebar counts and library in sync.

## House-First Architecture Specification (Detailed Contracts)

## 3. Canonical House Registry Specification (`library/library.json`)

### 3.1 Existing Schema & Writers Audit
Currently, `library/library.json` has two writers in the codebase:
1. [`StorageManager::initialize()`](../src-tauri/src/storage.rs#L37-L47), which creates `library/library.json` when initializing a new library root if `!manifest_path.exists()`.
2. [`vault::restore_inner()`](../src-tauri/src/vault.rs#L831-L858), which extracts `library/library.json` from a `.mcbackup` archive prior to calling `storage.initialize()`.

### 3.2 Version Invariant & Unrelated Field Preservation
- **Do NOT bump `"version": "1.0"` to `"2.0"`:** Existing `library/library.json` files use `"version": "1.0"`. Introducing `"version": "2.0"` is unnecessary and risks breaking external scripts or version checks. The top-level `"version"` field **must remain `"1.0"`** (or whatever string is already present in an existing file). Versioning for the House registry is tracked strictly inside `house_registry.schema_version: 1`.
- **Unknown/Unrelated Field Preservation:** Any read-modify-write of `library/library.json` must deserialize the root JSON object into a `serde_json::Map<String, serde_json::Value>` (or a struct with `#[serde(flatten)] pub extra: BTreeMap<String, Value>`), preserve `name`, `version`, `created_at`, `description`, and any custom user or tool fields verbatim, and update only the `"house_registry"` key.

### 3.3 Canonical Schema in `library/library.json`
```json
{
  "name": "MetaCognition Notebook Library",
  "version": "1.0",
  "created_at": "2026-10-21T00:00:00Z",
  "description": "Canonical managed library for MetaCognition Notebook documents",
  "house_registry": {
    "schema_version": 1,
    "default_house_id": "house-default",
    "houses": [
      {
        "id": "house-default",
        "name": "Primary House",
        "description": "Default creative workspace containing all initial writings.",
        "color": "amber",
        "icon": "castle",
        "enabled_studios": ["poetry", "philosophy", "lorebook", "manuscript"],
        "universe_ids": [],
        "created_at": "2026-10-21T00:00:00Z",
        "updated_at": "2026-10-21T00:00:00Z",
        "archived": false
      }
    ]
  }
}
```

### 3.4 Atomic Read-Modify-Write & Concurrency Protection
When Phase 2 introduces House registry mutations:
1. **In-Process Mutex Serialization:** `StorageManager` (or `AppState`) will guard `library/library.json` read-modify-write operations with a dedicated `Mutex<()>` (and coordinate with Vault backup locks) so concurrent IPC commands cannot interleave reads and writes.
2. **Atomic Temp-File Write + Sync + Rename:**
   - Read current bytes of `library/library.json` (if present).
   - Parse as `serde_json::Value::Object(map)`.
   - Validate and insert/update `map["house_registry"]`.
   - Write serialized pretty JSON to `library/.library.json.<uuid>.tmp`, call `file.sync_all()`, and atomically `std::fs::rename` over `library/library.json`.

### 3.5 Corrupted `library.json` Handling (No Silent Replacement)
If `library/library.json` exists on disk but contains malformed JSON or an invalid `house_registry` structure:
1. **Never silently overwrite canonical data:** Reading the registry **must not** automatically overwrite a corrupted `library/library.json`.
2. **Preserve Corrupted File:** Before any recovery action can write a replacement `library/library.json`, the exact corrupted bytes are copied to `library/Backups/library_corrupt_<timestamp>_<uuid>.json` with `sync_all()`.
3. **Degraded In-Memory Fallback & Explicit Recovery Approval:**
   - On startup/read, if `library/library.json` is corrupt, the backend reports a structured `registry_Diagnostic` / corruption warning and operates in-memory using a synthesized read-only recovery registry derived from distinct `house_id` values discovered in Markdown frontmatter plus `"house-default"`.
   - Overwriting `library/library.json` on disk with the reconstructed registry requires either an **explicit user-approved recovery action** (e.g., `repair_house_registry`) or an explicit House mutation after the corrupt file has been safely preserved in `library/Backups/`.

### 3.6 Vault Archive Compatibility vs. Binary Compatibility
We distinguish two separate compatibility dimensions:
1. **Vault Archive Compatibility:**
   - **Older Vault archive (`.mcbackup` from v0.6.x / v0.7.0) restored into Newer Binary:** `library/library.json` has no `house_registry`, and Markdown files have no `house_id`. The newer binary lazily resolves all documents to `"house-default"` and synthesizes the default `"house-default"` registry entry.
   - **Newer Vault archive (`.mcbackup` containing `house_registry` in `library.json` and `house_id` in frontmatter) restored into Older Binary:** Because `library/library.json` is already in `vault.rs#allowed()`, `vault.rs#L497` validates `library.json` via `serde_json::from_slice::<serde_json::Value>()`, and `Frontmatter` in older binaries does not use `#[serde(deny_unknown_fields)]`, an older binary can verify and restore the archive without error.
2. **Older Application Binary Opening Newer Library:**
   - An older binary ignores `house_registry` in `library/library.json`.
   - In older binaries, `Frontmatter` preserves unknown top-level frontmatter keys in `extra: BTreeMap<String, Value>` (`src-tauri/src/models.rs#L83`), so saving an existing document in a recent v0.6.2/v0.7.0 binary preserves `"house_id"` via `extra`! However, an older binary will display all documents together in the flat Studio lists rather than filtering by House.

---

## 4. Document Frontmatter Ownership Contract

### 4.1 Resolution of `type` vs. `doc_type`
To eliminate any ambiguity between the canonical Markdown frontmatter and in-memory/IPC structs:
- **Canonical Markdown Frontmatter (`Frontmatter` in `src-tauri/src/models.rs`):**
  Uses `"type"` on disk via `#[serde(rename = "type")] pub doc_type: DocumentType`.
  ```json
  {
    "id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
    "title": "Meditations on First Philosophy",
    "type": "philosophy",
    "house_id": "house-default",
    "created_at": "2026-10-21T18:00:00Z",
    "updated_at": "2026-10-21T18:30:00Z",
    "tags": ["epistemology", "rationalism"]
  }
  ```
- **In-Memory / IPC Struct (`DocumentMetadata` in `src-tauri/src/models.rs` and `src/types/index.ts`):**
  Uses `doc_type: DocumentType` and `house_id: String` (TypeScript: `house_id?: string` during Phase 1 compatibility).

### 4.2 Canonical Default House ID & Normalization Rules
- **Canonical Default Constant:** `pub const DEFAULT_HOUSE_ID: &str = "house-default";`
- **Normalization (`normalize_house_id`):**
  When parsing `Frontmatter`:
  1. **Missing (`None`):** Resolves to `"house-default"`.
  2. **Empty or Whitespace-Only (`Some("")`, `Some("   ")`):** Treated as malformed/absent and normalized to `"house-default"`.
  3. **Control Characters or Path Separators:** If a `house_id` string contains control characters (`char::is_control`) or path separators (`/`, `\`), it is rejected/normalized to `"house-default"` during indexing so malformed manual edits cannot poison queries or UI state.
  4. **Valid Non-Empty Trimmed String (e.g. `"house-fantasy"`):** Preserved verbatim (`trimmed.to_string()`), even before Phase 2 registry validation exists. In Phase 2+, if a valid `house_id` is not yet in `house_registry`, it is surfaced as an unindexed/orphaned House candidate for recovery rather than silently overwritten on disk.

### 4.3 Disk Write Policy for Legacy Documents (Preserving Absent `house_id` on Unrelated Saves)
A critical backward-compatibility question is whether saving an unrelated edit to a legacy document (whose on-disk frontmatter lacked `house_id`) should inject `"house_id": "house-default"` into the file on disk or keep `house_id` absent on disk when it is still `"house-default"`.

**Selected Phase 1 & Compatibility Policy:**
1. **Startup & Reindexing:** Scanning or indexing a legacy document without `house_id` **never** rewrites the file on disk. In memory (`DocumentMetadata.house_id`) and in SQLite (`documents.house_id`), it resolves to `"house-default"`.
2. **Saving Existing Legacy Documents (`write_document_atomic`):**
   - If the existing file on disk already had a `"house_id"` key in its frontmatter, OR if `doc.metadata.house_id != "house-default"`, `write_document_atomic` serializes `"house_id": "<doc.metadata.house_id>"` in the frontmatter.
   - If the existing file on disk did **not** have a `"house_id"` key in its frontmatter AND `doc.metadata.house_id == "house-default"`, `write_document_atomic` keeps `house_id` omitted (`None`) in the serialized frontmatter.
   - **Why this policy is superior:** Unrelated prose edits, tag updates, or metadata-only saves on legacy documents do not unexpectedly mutate frontmatter keys or alter byte-preservation invariants when ownership is still the implicit default (`"house-default"`).
3. **Newly Created Documents:**
   - In Phase 1 (before explicit House selection UI exists), newly created documents resolve to `house_id = "house-default"` in `DocumentMetadata` and SQLite, and omit redundant `"house_id": "house-default"` on disk unless an explicit non-default `house_id` is provided (or `house_id` was already present in frontmatter). When a document is explicitly assigned or created in a specific House in Phase 2/3, or when `house_id` is present in frontmatter, `"house_id"` is persisted in top-level frontmatter.

---

## 5. Lorebook & Web of Thought Universe Ownership Specification

### 5.1 Single Shared Planning Catalog Invariant
As enforced in [`src-tauri/src/thought.rs#L238-L242`](../src-tauri/src/thought.rs#L238-L242), the library contains **at most one** `_web_of_thought` catalog document in `library/Lorebooks/`.
- The `_web_of_thought` catalog document itself is a global system document (`house_id = "house-default"`) and **must never** be duplicated per House.
- All `thought.rs` structs (`Plan`, `Universe`, `Book`, `EntityRef`, `Node`, `Change`, `RelationshipChange`, `Relationship`) retain `#[serde(deny_unknown_fields)]` without modification.

### 5.2 Formal Lorebook Universe Ownership Invariants
House scoping in Lorebook operates at the **Universe** boundary via `universe_ids: Vec<String>` inside each `HouseRecord` in `library/library.json`. Every operation must uphold these 7 invariants:

1. **Invariant L1 — Single Owning House per Universe:**
   Every `Universe.id` in the Web of Thought `Plan` belongs to **at most one** explicit `HouseRecord.universe_ids` list in `house_registry`.
2. **Invariant L2 — No Duplicate Universe Assignments:**
   The sets of `universe_ids` across all `HouseRecord` entries in `house_registry.houses` must be pairwise disjoint:
   $$\forall H_i \neq H_j,\quad H_i.\text{universe\_ids} \cap H_j.\text{universe\_ids} = \emptyset$$
   Any attempt to assign a `universe_id` to a House removes it from any prior House within the same atomic registry update, or rejects duplicate registry payloads during validation.
3. **Invariant L3 — Default Resolution for Legacy/Unassigned Universes:**
   Any `Universe` present in the Web of Thought `Plan` whose `id` is not listed in any `HouseRecord.universe_ids` resolves deterministically to `default_house_id` (`"house-default"`).
4. **Invariant L4 — Entity Ownership Agreement with Universe Ownership:**
   For every `EntityRef { id, universe_id }` in `Plan.entities`, the referenced Lorebook entity document's `house_id` must agree with the owning House of `universe_id`.
   - When an entity document is created or linked to `universe_id` in House $H$, the entity document's `house_id` is $H$.
   - Cross-House entity linking (linking an entity owned by House $A$ into a Universe owned by House $B$) is rejected by validation.
5. **Invariant L5 — Universe Move Semantics (Cascade Integrity):**
   Moving a Universe $U$ from House $A$ to House $B$ is a coordinated operation that:
   - Preserves all `Book` records with `book.universe_id == U`.
   - Preserves all `Node` (milestone/event) records with `node.universe_id == U`, including their `changes` and `relationship_changes`.
   - Preserves all `Relationship` records with `rel.universe_id == U`.
   - Updates `house_id` to House $B$ on all Lorebook entity documents registered in `Plan.entities` with `entity.universe_id == U` (rolling back if any canonical file write fails), and atomically moves $U$ from $A.\text{universe\_ids}$ to $B.\text{universe\_ids}$ in `library/library.json`.
6. **Invariant L6 — Archived House Universe Retention:**
   Archiving a House (`archived: true`) retains its `universe_ids` and all associated Lorebook entities, books, nodes, and relationships intact. Neither the Universe nor its entities are deleted or silently dumped into `"house-default"`.
7. **Invariant L7 — Invalid Ownership Detection (Never Silently Reassign):**
   If a consistency check detects a mismatch (e.g., an entity document has `house_id = "house-b"` while its `EntityRef` in `Plan.entities` belongs to Universe $U$ owned by `"house-a"`, or `library.json` lists a `universe_id` under two Houses), the backend **must detect and report the ownership conflict** rather than silently reassigning or dropping entities, relationships, or universes.

---

## 6. SQLite Migration, Rollback, & Compatibility Guarantees

### 6.1 Correction: Deleting `metadata.db` Is NOT a Release Rollback Strategy
The initial draft claimed that deleting `metadata.db` was the rollback strategy for Phase 1. That was inaccurate and incomplete:
1. The application does **not** automatically delete `metadata.db` on startup failure; in [`src-tauri/src/lib.rs#L39-L55`](../src-tauri/src/lib.rs#L39-L55), if `Database::open` or `migrate()` returns an error, the app opens an in-memory fallback DB and calls `fallback.freeze_writes()`, blocking all saves until resolved.
2. Furthermore, `metadata.db` also stores the `tags` catalog table (including unused tags created or retained via tag management). Deleting `metadata.db` without a Vault catalog or reindex loses unused tag catalog entries that are not currently attached to any Markdown file.

### 6.2 Phase 1 SQLite Schema Migration (Version 1 -> Version 2)
In [`src-tauri/src/db.rs`](../src-tauri/src/db.rs):
- We do **NOT** create a `houses` table in SQLite. `library/library.json` is the single source of truth for the House registry (in Phase 2), avoiding dual-storage synchronization bugs between SQLite and `library.json`.
- Schema migration v2 adds `house_id TEXT NOT NULL DEFAULT 'house-default'` to `documents` and creates `idx_documents_house_id`:
  ```rust
  if current_version < 2 {
      let has_house_id: bool = self
          .conn
          .prepare("PRAGMA table_info(documents)")?
          .query_map([], |row| row.get::<_, String>(1))?
          .filter_map(Result::ok)
          .any(|col| col == "house_id");

      let tx = self.conn.unchecked_transaction()?;
      if !has_house_id {
          tx.execute(
              "ALTER TABLE documents ADD COLUMN house_id TEXT NOT NULL DEFAULT 'house-default'",
              [],
          )?;
      }
      tx.execute(
          "CREATE INDEX IF NOT EXISTS idx_documents_house_id ON documents(house_id)",
          [],
      )?;
      tx.execute("INSERT INTO schema_version (version) VALUES (2)", [])?;
      tx.commit()?;
  }
  ```
- **Idempotency & Safety:** Checking `PRAGMA table_info(documents)` inside the migration guarantees that even if a previous database had `house_id` added partially or if `migrate()` is inspected across connections, it will never fail with `duplicate column name: house_id`.
- **No Unconditional DB Deletion:** `db.rs` and `lib.rs` never delete `metadata.db` on migration failure. If migration fails, `Database::open` returns `Err`, and `lib.rs` enters read-only write-blocked mode to protect user data.

### 6.3 End-to-End Compatibility & Recovery Matrix

| Scenario | Behavior & Recovery Guarantee |
| :--- | :--- |
| **1. Legacy Markdown documents without `house_id`** | Parsed with `Frontmatter.house_id = None`, normalized to `DocumentMetadata.house_id = "house-default"`, indexed in SQLite as `'house-default'`. Files on disk are **not** modified on startup or reindex. |
| **2. Newly attributed Markdown documents (`house_id` present)** | Parsed with `Frontmatter.house_id = Some(id)`, normalized, and persisted in both `DocumentMetadata.house_id` and SQLite `documents.house_id`. Preserved across edits, organization updates, and reindexing. |
| **3. Existing v1 SQLite database (`metadata.db`)** | Upgraded in-place inside a SQLite transaction to schema version 2. Existing rows receive `house_id = 'house-default'` via SQLite column default; subsequent startup `scan_and_reindex()` updates any row whose Markdown frontmatter specifies an explicit `house_id`. |
| **4. Rebuilt SQLite database (`scan_and_reindex`)** | If `metadata.db` is absent or rebuilt on a fresh environment, `Database::open` creates the v2 table schema and `scan_and_reindex()` populates every document's `house_id` from its Markdown frontmatter (or `'house-default'` if absent). |
| **5. Older Vault backups (`.mcbackup` from v0.6.x / v0.7.0)** | Restored cleanly by `vault::restore_separate`. Missing `house_id` in `state/catalog.json` `raw_documents` deserializes to `"house-default"` via `#[serde(default = "default_house_id")]`. Missing `house_id` in Markdown files indexes as `"house-default"`. |
| **6. Failed SQLite migration** | Transaction rolls back cleanly; `metadata.db` is left untouched on disk; `lib.rs` activates `write_blocked` protection and surfaces the startup error rather than deleting `metadata.db` or risking silent state loss. |
| **7. Older binary encountering new metadata** | Older binaries (`v0.6.2` / `v0.7.0`) parse `Frontmatter` without `deny_unknown_fields`, capturing `"house_id"` inside `Frontmatter.extra` (`BTreeMap<String, Value>`) and preserving it when saving! Older SQLite schemas ignore unknown `schema_version` rows (`SELECT MAX(version)` is `>= 1`) and ignore the extra `house_id` column in `SELECT id, title, doc_type, ...` queries because columns are selected by name, not `SELECT *`. |


### 9.3 Phase 3B-2 Implemented & Verified Capabilities (Coordinated Lorebook Universe Moves)
1. **Durable Multi-Document Operation Journaling (`src-tauri/src/models.rs`, `src-tauri/src/storage.rs`):**
   - Journal path: `library/.operations/universe_move_journal.json`.
   - Journal schema: records `operation_id`, `universe_id`, `source_house_id`, `target_house_id`, `stage`, `documents` list with per-document status (`Pending`, `Written`, `Indexed`), and timestamps.
   - Stage progression: `Prepared` -> `RegistryUpdated` -> `FilesWritten` -> `IndexUpdated` -> `Completed` (journal deleted upon successful completion).
2. **Deterministic Roll-Forward Recovery Protocol (`src-tauri/src/storage.rs`, `src-tauri/src/commands.rs`):**
   - Implemented `StorageManager::recover_universe_move`: inspects pending journal on startup or reindexing and completes remaining stages deterministically.
   - Live rollback on validation/pre-write failures: in-memory / live execution errors before canonical disk modifications safely revert the House registry mapping (`revert_universe_in_registry_unlocked`) and remove the journal.
   - Re-entrant mutex deadlock prevention: dedicated `mutate_house_registry_unlocked`, `reassign_universe_in_registry_unlocked`, and `revert_universe_in_registry_unlocked` methods ensure atomic operations holding `registry_lock` never deadlock.
   - Reindex integration: `reindex_library_impl` automatically invokes pending move recovery before scanning files.
3. **Canonical Data-Preservation & Non-Destructive Mutation:**
   - Canonical Markdown files are rewritten in place using `update_document_house_id`, preserving exact body text, UTF-8 formatting, unknown frontmatter fields, tags, and timestamps.
   - Storage paths and document IDs remain unchanged (no directory movement).
   - Shared Web of Thought catalog (`library/Lorebooks/_web_of_thought/catalog.json`) is strictly preserved as a global catalog (`house-default`) and is NOT modified, moved, or duplicated.
   - Inter-universe relationships and manuscript outline links remain intact without broken references.
4. **Vault Backup Hardening (`src-tauri/src/vault.rs`):**
   - In `create_backup_locked`, `has_pending_universe_move_journal()?` blocks backup creation with an explicit error: `"Cannot create vault backup while a universe move operation is pending or incomplete. Please restart or reindex the library to recover."`
5. **Read-Only Integrity Scanner Extension (`src-tauri/src/storage.rs`):**
   - `inspect_house_integrity` detects interrupted universe moves via `has_pending_universe_move_journal()`, reporting `IntegrityIssueType::IncompleteUniverseMove` with stage details and incrementing `incomplete_universe_move_count`.
6. **Frontend Coordination & Autosave Flushing (`src/services/autosave.ts`, `src/services/api.ts`):**
   - `coordinateUniverseMove` flushes active editor saves, drains pending saves, and serializes move commands via `MutationQueue`.
   - After a successful move, dispatches post-move callbacks and reconciles active editor metadata.
   - `MockStorage` and test harness updated to support universe moves in mock/browser mode.


## Lorebook Architecture & Worldbuilding

Lorebook Studio manages fictional Universes, practical character encyclopedias, faction organizational structures, relationships, Books, and Chapters.

### Character profile architecture (Phase C1)

[CharacterProfileFields.tsx](../src/components/studios/lorebook/CharacterProfileFields.tsx) and [types/index.ts](../src/types/index.ts) define practical encyclopedia profiles for Character entities:
- **Guided Fields**:
  - `role`: Writer-defined character role or archetype (e.g. "Commander of the Vanguard", "Court Herbalist").
  - `primary_faction_id`: Optional UUID linking the character to their primary faction entity.
  - `aliases`: Array of alternate names, titles, or pseudonyms (e.g. `["The Silver Hawk", "Lady Kat"]`).
- **Custom Attributes (`LorebookAttribute[]`)**:
  - Stored canonically in `metadata.attributes: LorebookAttribute[]` where each entry is `{ id: string, key: string, value: string }`.
  - Allows authors to define arbitrary fictional parameters (e.g. *Magic Affinity*, *Birthplace*, *Weapon of Choice*) without rigid RPG templates.
  - **Schema Compatibility**: To preserve legacy and prototype entities, `convertDocumentToEchoEntity` in [echoLore.ts](../src/utils/echoLore.ts) checks `metadata.attributes` first, and merges any legacy key-value pairs from `metadata.custom_fields` without migrating or rewriting files.
- **Markdown Narrative**: The freeform Markdown body remains the primary narrative canvas for character biographies and background lore.

### Faction organizations & official positions (Phase C2)

[FactionOrganizationEditor.tsx](../src/components/studios/lorebook/FactionOrganizationEditor.tsx) and [universe.ts](../src/utils/universe.ts) introduce an optional organizational hierarchy for Faction and Nation entities:
- **Data Model (`metadata.faction_fields`)**:
  - `branches`: List of organizational sub-units (`FactionBranch`), each having `{ id, name, description?, parent_branch_id? }`.
  - `positions`: List of official positions (`FactionPosition`), each having `{ id, title, rank?, branch_id?, holder_ids?, description? }`.
  - `holder_ids`: Array of Character entity document UUIDs assigned to this position.
- **Reverse Lookup (`getCharacterHeldOffices`)**:
  - [universe.ts](../src/utils/universe.ts) computes all official positions held by a given character across all factions in the Universe.
  - Enables character profile views and Echo dossiers to display institutional roles (e.g. "Holds office: Captain of the Royal Guard in The Crown Alliance") without duplicating data in character documents.
- **Decoupled Architecture**: Defining an organization is entirely optional. Factions without organizations remain simple lore entities.

### Relationship consistency & Web of Thought cohesion (Phase C3)

[relationships.ts](../src/utils/relationships.ts) guarantees consistency between guided entity fields and canonical Web of Thought relationships:
- **Single Canonical Store**: All relationships reside in `plan.relationships` in `Lorebooks/_web_of_thought.md`.
- **Bi-Directional Synchronization**: Selecting an affiliation in [CharacterAffiliationSelector.tsx](../src/components/studios/lorebook/CharacterAffiliationSelector.tsx) updates or creates the canonical `plan.relationships` record (`Member of` / `Affiliated with`).
- **Reciprocal Projection**: Reciprocal perspectives are derived dynamically (e.g. Character "Member of" Faction produces Faction "Members" view).
- **Duplicate Prevention**: Normalized endpoint IDs, kind, and context prevent contradictory duplicate entries.

## Web of Thought & Graph Readability (Phase C4)

[RelationshipGraph.tsx](../src/components/studios/lorebook/RelationshipGraph.tsx) and [relationshipGraph.ts](../src/utils/relationshipGraph.ts) provide an interactive visualization of worldbuilding connections:
- **Exploration Modes**:
  - **Focused Entity Mode**: Renders the selected focal entity and its depth-1 direct neighbors, filtering out background clutter.
  - **Full Universe Mode**: Surveys all active entities and relationships across the fictional Universe.
- **Visual Styling by Category**: Distinct colors, SVG geometric shapes (ellipses, hexagons, diamonds, rectangles), and iconography for Characters, Factions, Locations, Artifacts, Events, and Rules.
- **Connection Table**: Tabular view accompanying the visual graph, allowing sortable and searchable inspection of relationships.
- **Read-Only Faction Hierarchy View**: Collapsible tree rendering faction branches and position holders.
- **Current Limits**: Graph rendering employs deterministic 120-pass force placement and 80-pass rectangular separation with a 240-edge rendering cap. In dense entity clusters, crossing lines and label collisions may still occur.


## Web of Thought — Universe State Explorer & Alternate Continuities (Phases W1–W4)

Web of Thought is a universe-wide state and continuity tracking system centered on historical milestone snapshots and explicit alternate branches:

### Architecture & Components
- **[UniverseDashboard.tsx](../src/components/studios/lorebook/UniverseDashboard.tsx)**:
  - Top-level destination `activeTab: 'web_of_thought'`.
  - Subviews: **Universe States** (`wotView: 'states'`, default) and **Connections** (`wotView: 'connections'`, relationship graph).
  - Backward compatibility: legacy `'relationships'` tab alias seamlessly resolves to Web of Thought with `wotView: 'connections'`.
  - Overview tab quick stat card routes directly to Web of Thought.
  - Consolidated navigation: Standalone "Web of Thought" button in the Lorebook document editor header was removed; navigation is centralized in the Universe Dashboard and deep links from Book View and Echo Library dossiers.
- **[UniverseStateExplorer.tsx](../src/components/studios/lorebook/UniverseStateExplorer.tsx)**:
  - Continuity Selector: Switch smoothly between Canonical History and author-created Alternate Branches; toggle archived branches visibility.
  - Branching Actions: "Branch from Current Milestone" creates an explicit `Branch` save point; rename and archive branch controls.
  - Milestone Navigation: Previous/Next controls, chronological dropdown scoped to active continuity, era/date indicator, and "+ Add Milestone" workflow.
  - Universe State Matrix: Tabular inspection of all active Universe entities, showing category, entity title, current state value, property key, and state provenance badge (identifying source milestone and source continuity name).
  - Filters & Search: Filter by category (Characters, Factions, Locations, Artifacts, Events, etc.), origin, changed-here, and search query.
  - State Assignment Modal: Category status presets (`Alive`/`Deceased`, `Active`/`Fallen`, `Operational`/`Destroyed`), custom status support, explicit `Unknown` and `Not Yet Introduced` options, author notes, and "Revert to Predecessor" action.
  - "What Changed?" Diff Mode: Comparative inspection highlighting newly assigned, modified, or inherited states relative to the immediate predecessor milestone.
  - "Compare Timelines" Diff Mode: Arbitrary cross-milestone and cross-continuity diff engine with difference classification (`value_change`, `provenance_only`, `unassigned_to_state`, `state_to_unassigned`, `none`).
  - Empty states: Helpful onboarding prompts and CTAs; "Create First Historical Event" initiates the creation of the initial milestone with an inline dialog.
- **[stateEngine.ts](../src/utils/stateEngine.ts)**:
  - Pure, deterministic milestone state resolution engine with predecessor inheritance, branch hierarchy traversal, and ancestry validation.
  - Functions: `resolveUniverseStateAtMilestone()`, `validateMilestoneAncestry()`, `getMilestonePredecessors()`, `assignMilestoneState()`, `clearMilestoneState()`, `compareMilestoneStates()`.
  - State Provenance: `explicit` (assigned at milestone), `inherited` (carried forward from earlier milestone or parent branch), `unknown` (explicitly marked unknown), `unassigned` (no state recorded), and `not_yet_introduced` (milestone precedes introduction). Tracks `sourceBranchId` and `sourceContinuityName`.
  - Non-destructive persistence: State changes are saved as canonical `Change` records on `StoryNode.changes` on the shared Plan. Canonical Lorebook Markdown entity documents and manuscript prose are never modified.
  - Canonical Document Auto-Registration & Scope Isolation: When assigning a state to an entity in `assignMilestoneState()`, if the entity is not yet registered in `plan.entities`, the engine verifies against the active document list (`docs`) that the document exists, belongs to the active Universe (`metadata.universe_id === plan.universe_id`), and belongs to the active House (`house_id === activeHouseId`). If valid, it auto-registers `{ id: doc.id, name: doc.title, universe_id: plan.universe_id, category: doc.metadata.category || 'other' }` into `plan.entities`. This prevents "Entity not found in planning desk" errors without generating duplicate IDs or mutating document frontmatter.
- **[thought.rs](../src-tauri/src/thought.rs) & [thought.ts](../src/utils/thought.ts)**:
  - Backward-compatible `Branch` model: stable UUID, `universe_id`, `name`, `description`, `divergence_node_id`, `parent_continuity_id`, `archived`, `created_at`, `updated_at`.
  - `StoryNode.branch_id` and `Book.branch_id` optional fields.
  - Full Rust backend validation of branches: divergence node existence, universe matching, cycle-free parent continuity chain, and node branch ownership.
  - Backend Entity Ownership & House Validation: `save_impl` validates that every entity in `plan.entities` has matching `entity.universe_id == plan.universe_id`. For every entity existing in SQLite `metadata.db`, it queries the indexed `universe_id` and `house_id`, verifying they strictly match the Universe and its owning House in `house_registry`. Cross-House entity references are rejected at the persistence boundary.

## Echo Library — Recognition & Nested Lore Exploration

Echo is implemented in the working tree for Lorebook Studio and Book View's chapter editor. It provides lexical discovery and one stable, nonmodal dossier without opening another document. Click a recognized CodeMirror mark or use `Alt+E` / `Mod-Shift-E`; the fallback textarea offers **Inspect lore at cursor** and the same shortcuts without decorations or an engine switch. Hover-to-open and a dedicated side panel remain future options.

The [architecture audit](archive/echo-e3-nested-exploration-audit.md) records the pre-implementation investigation and recommendations. The [implementation report](archive/echo-nested-exploration-implementation.md) records the delivered design and historical verification; current verification counts and acceptance status are tracked in [STATUS.md](STATUS.md). Packaged Windows acceptance remains outstanding.

### Component boundaries and shared recognition

| Component | Implemented responsibility |
| --- | --- |
| [MarkdownEditor.tsx](../src/components/editor/MarkdownEditor.tsx) | Owns the writing engine, initial inspection/clarification, original-source session token, persistent references state, and focus return. |
| [echoMatching.ts](../src/utils/echoMatching.ts) | Pure string-based term index and matcher shared by editor and preview adapters. |
| [echoContext.ts](../src/utils/echoContext.ts) | Eligible UUID catalog and lazy secondary dossier projections using Lorebook ownership rules. |
| [echoExtension.ts](../src/components/echo/echoExtension.ts) | CodeMirror `Text` adapter, entity/reference state fields, invertedEffects for undo/redo, decorations and click handling. |
| [echoReconciliation.ts](../src/utils/echoReconciliation.ts) | Deterministic, non-heuristic reference reconciliation, context anchor validation, and CRLF normalization. |
| [EchoBindingModal.tsx](../src/components/echo/EchoBindingModal.tsx) | Searchable entity chooser scoped to active House and Universe. |
| [EchoReferencesDrawer.tsx](../src/components/echo/EchoReferencesDrawer.tsx) | Manage References drawer for inspection, jump-to, retargeting, and anchor repair. |
| [EchoExploration.tsx](../src/components/echo/EchoExploration.tsx), [explorationState.ts](../src/components/echo/explorationState.ts) | Current visit, UUID navigation, nested chooser, history, canonical-body requests and stale-response rejection. |
| [EchoDocumentationPopup.tsx](../src/components/echo/EchoDocumentationPopup.tsx) | Safe Markdown subset, selectable/scrollable content, dossier sections, reference action banner, navigation shell and explicit exit actions. |

The shared index normalizes canonical titles and supported character aliases to lowercase, ignores terms shorter than two characters, deduplicates candidates by UUID, and orders candidates deterministically by category, title and UUID. Aliases come from `character_fields.aliases`, including supported legacy string forms; Echo does not invent aliases for other fields. Matching uses Unicode letter/number boundaries and longest-term precedence. Distinct term-length lookups replace the former large regex alternation; the index is reused rather than rebuilt on each text edit.

The CodeMirror adapter scans the complete writing text and recomputes matches after document edits, entity-set updates or reference effects. Selection-only transactions do not require a rescan. Candidate marks retain the matched term while candidate UUIDs live in editor state; confirmed marks carry an entity UUID. Confirmed ranges map through edits and invalidate when their text changes. These are lexical suggestions, not evidence that the author intended a canonical relationship.

### Immutable original context and eligibility

The session is rooted in the original writing document, not in the currently previewed entry or sidebar browsing scope. `MarkdownEditor` freezes a token containing notebook identity, source document UUID, normalized House UUID, resolved source Universe UUID, original chapter milestone, author Echo policy identifier, catalog identity/revision and editor engine. Each nested visit changes only the target UUID/history. The original milestone also determines the applicable continuity.

[echoContext.ts](../src/utils/echoContext.ts) delegates ownership to [classifyLoreDocument](../src/utils/lorebookNavigation.ts):

- An explicit valid Universe UUID must agree with the document's House and catalog ownership. Unknown/foreign explicit UUIDs never fall back to a matching name.
- Legacy names resolve only when unique within the correct House. Missing House attribution follows the established `house-default` convention. Catalog-only ownership is accepted when unambiguous and consistent.
- Conflicting registrations, uncertain ownership, or a registry assigning one Universe to multiple Houses are denied. There is no fallback to a sidebar-selected or arbitrary Universe.
- Candidates must be Lorebook documents, not the system catalog, and must satisfy the existing author Echo `metadata.archived` exclusion. No new draft/speculative, private, spoiler-cutoff or archived-Universe policy is introduced.

UUID actions recheck the source catalog rather than resolving a target title with an arbitrary first match. Existing relationship buttons use `targetId`. Eligible documents and relationship endpoints also bound organization/office labels, candidate labels and historical entity projections. Newly discovered unavailable endpoints are excluded from subsequent secondary projections for that session. Missing or denied entries never fall back to a different same-title entity and use a neutral unavailable display.

Author Echo eligibility is separate from reader publication allowlists and spoiler filtering. A publication request does not grant Echo access, and author dossiers are not reader-safe publication projections. Ownership enforcement here is an application-context boundary; the generic local `get_document` read command is not itself an original-editor-context authorization API.

### Canonical reads and safe preview text

Only the active destination body is fetched lazily through `api.getDocument(UUID)` / `get_document`; linked neighbors are not recursively fetched. The body is the canonical saved Markdown content, not a metadata summary or an automatically reconstructed historical document. Rich metadata, offices and relationships are derived for the active visit from the eligible catalog, without duplicating entities or persisting projections.

Before a request, the UUID must be eligible. On completion, the controller checks request generation, session/catalog identity, response UUID, document type, House, Universe and existing archive policy. Close/reopen, rapid navigation and context changes invalidate obsolete results. An issued IPC read may still finish, but cannot publish into a newer session. Loading, empty body, unavailable entry and read failure with Retry are distinct UI states. There is no global/persistent body cache or mutation of `EchoEntity.description` to cache fetched prose.

Factory instructions are suppressed only by the existing exact, heading-specific display rules in [loreTemplateProse.ts](../src/utils/loreTemplateProse.ts). Discovery then runs on visible human-readable text leaves in the existing React Markdown subset: paragraphs, headings, lists, quotes, bold/italic and line breaks. It does not join unrelated formatting nodes, linkify code or Markdown destinations, or execute raw HTML. React text escaping is retained; no `dangerouslySetInnerHTML`, canonical link rewriting or general Markdown engine is introduced.

### UUID navigation, ambiguity and visit history

A single eligible nested text match navigates directly; multiple eligible UUIDs open a chooser **inside the current dossier**, with permitted titles, categories and short UUID suffixes. The existing initial editor clarification UI remains available for ambiguous source references. No title collision is resolved by first-match ordering. Current-entry self mentions remain plain text, while collisions with other eligible UUIDs still expose those alternatives.

The session-local reducer stores target UUID, active dossier section and body scroll for each visit. Back, Forward and compact breadcrumbs revisit that history; choosing a new destination after Back truncates the Forward branch. Consecutive duplicate pushes are suppressed, while deliberate cycles such as A → B → A are allowed. The latest 50 visits are retained, with truncation indicated and an All visits control for longer retained paths. This bounds retained UI state without limiting continued exploration. Bodies and React trees are not stored in visit history.

Native inline buttons support click/Enter/Space; mouse selection for copying does not trigger navigation. The dialog has a meaningful accessible name and polite destination/loading announcements. Initial inspection and subsequent visits focus the heading. Escape cancels an active nested chooser first; otherwise it closes the dossier. Close and Return to Editor return focus to the same live source editor. Outside pointer dismissal does not override focus/caret placement on the clicked control. Navigation/Close controls remain reachable while the preview body scrolls independently.

### Historical context, editor lifecycle and autosave

Both [LorebookStudio.tsx](../src/components/studios/LorebookStudio.tsx) and [BookView.tsx](../src/components/studios/lorebook/BookView.tsx) supply valid original chapter milestone context when available. `EchoExploration` derives state with `resolveUniverseStateAtMilestone` over eligible documents and the original milestone/continuity, memoized in the mounted session. Historical badges show resolved state, provenance and author notes. Unbound or invalid milestone context does not fabricate historical values.

The older W4 `getCachedResolvedUniverseState` / `resolveEntityHistoricalEchoState` helpers remain in [stateEngine.ts](../src/utils/stateEngine.ts), but the current nested controller does not use their global cache. Opening a dossier is not guaranteed to be an O(1) historical resolution. Canonical prose, current profile fields and static relationship information are not reconstructed historical snapshots; the dossier labels that distinction. Explicit **Inspect in Web of Thought**, where supplied by the host, retains original Universe/continuity/milestone and the current target UUID.

Nested exploration does not replace the source UUID/key, editor text, engine or studio, and does not recreate the `EditorView`. It dispatches no prose edit or undo step. Source selection and scroll are retained, with focus returned using the same live editor and without overriding deliberate writer movements. The textarea adapter retains its own native content, selection and scroll without a CodeMirror overlay.

Save coordination remains owned by App/Lorebook Studio and Book View. Exploration does not save, flush/cancel pending saves, mutate the plan or relationships, or record a Recent opening; already scheduled writer autosave can complete naturally. **Open in Lorebook** is an explicit exit action routed through the existing guarded document-opening callback. Exploration alone never calls that navigation path.

The session is invalidated on source document, notebook, House, resolved source Universe, chapter milestone, eligible-catalog revision, Echo-enabled state or engine changes. A refresh closes stale history/choosers rather than silently reauthorizing them. The overlay portal stays inside App's `data-echo-boundary`, inheriting Vault/recovery `inert` blocking while escaping studio overflow clipping. Invalidated sessions do not focus an obsolete/destroyed editor.

### Discovery, confirmations, persistence and graph relationships

| Concept | Current status and storage |
| --- | --- |
| Dynamic Echo discovery | Implemented. Derived title/alias matches and nested controls; no canonical write or permanent author binding. |
| Ephemeral editor confirmation | Implemented. A chosen source span maps to a UUID/range in CodeMirror state; it is not serialized into Markdown or a durable reference table. |
| Nested exploration history | Implemented. Session-local UUID/section/scroll visits, independent of Recent and canonical graph history. |
| Persistent UUID prose references (E3) | Implemented in working tree (proposed v0.8.0-beta.5 candidate). Durable frontmatter metadata storage under `metadata.echo_references` with CodeMirror transaction mapping, `invertedEffects` undo/redo, contextual anchor validation, and Manage References drawer. Clean prose with 0 synthetic tokens. |
| Canonical graph relationships | Implemented separately as explicit `plan.relationships` records in canonical planning Markdown. Matching or visiting an entry neither creates nor changes one. |

No Echo schema, migration, SQLite table, or Vault format change is required by the implemented exploration UI. Living Entity States and Echo E3 Persistent References are fully integrated into the existing `_web_of_thought.md` and document frontmatter metadata schemas without SQLite migrations or prose mutations. Optional hover opening and a side panel remain future work in the [roadmap](ROADMAP.md).

## 6. Recommended Binding Data Model

Persistent references should be stored in the document's canonical JSON frontmatter under `metadata.echo_references`.

### 6.1 TypeScript Interface (`src/components/echo/types.ts`)

```typescript
export interface EchoContextAnchor {
  /** Leading characters immediately preceding the span (up to 24 chars) */
  before: string;
  /** Trailing characters immediately following the span (up to 24 chars) */
  after: string;
}

export interface EchoPersistentReference {
  /** Stable UUID for this specific reference binding */
  id: string;
  /** Canonical UUID of the referenced Lorebook entity */
  targetId: string;
  /** Start character offset in normalized LF document body */
  from: number;
  /** End character offset in normalized LF document body */
  to: number;
  /** Exact text slice bound by the author (e.g., "He", "her", "the captain") */
  matchedText: string;
  /** Contextual text anchors for external edit re-alignment */
  anchor: EchoContextAnchor;
  /** Status of the reference binding */
  status: 'active' | 'unresolved' | 'detached';
  /** Timestamp when created (ISO 8601 UTC) */
  createdAt: string;
  /** Timestamp when last updated (ISO 8601 UTC) */
  updatedAt: string;
}
```

### 6.2 Canonical Frontmatter JSON Representation

An example chapter document with pronoun bindings:

```markdown
---json
{
  "id": "chap-9b1c-4e8a",
  "title": "Chapter 4: The Silent Vigil",
  "type": "lorebook",
  "house_id": "house-default",
  "created_at": "2026-10-31T08:00:00Z",
  "updated_at": "2026-10-31T09:30:00Z",
  "tags": ["act-1", "kael"],
  "parent_id": "book-ab12-34cd",
  "metadata": {
    "entry_type": "chapter",
    "universe_id": "univ-valoria-101",
    "book_id": "book-ab12-34cd",
    "chapter_order": 4,
    "milestone_id": "node-fall-of-kael",
    "echo_references": [
      {
        "id": "ref-7f3a-11e9",
        "targetId": "ent-kael-8821",
        "from": 28,
        "to": 30,
        "matchedText": "He",
        "anchor": {
          "before": "entered the temple. ",
          "after": " knew the Abyssals"
        },
        "status": "active",
        "createdAt": "2026-10-31T09:15:00Z",
        "updatedAt": "2026-10-31T09:15:00Z"
      },
      {
        "id": "ref-8e4b-22f0",
        "targetId": "ent-theron-4412",
        "from": 64,
        "to": 67,
        "matchedText": "him",
        "anchor": {
          "before": "He looked at ",
          "after": ". He smiled."
        },
        "status": "active",
        "createdAt": "2026-10-31T09:20:00Z",
        "updatedAt": "2026-10-31T09:20:00Z"
      }
    ]
  }
}
---
The knight entered the temple. He knew the Abyssals were waiting.
```


> **Verified Implementation Contract (`src/components/echo/types.ts`, `src-tauri/src/portable/validate.rs`):** In addition to the canonical fields above, `EchoPersistentReference` accepts optional backward-compatibility aliases `entityId?: string` (alias for `targetId`), `contextAnchor?: EchoContextAnchor` (alias for `anchor`), and `version?: number`. During Separate Copy Portable Universe imports, both `targetId` and `entityId` are remapped consistently.

## Writing Atmosphere — Local Ambient Audio Player (M1)

Writing Atmosphere is a local-first audio player built into the application shell ([WritingAtmospherePlayer.tsx](../src/components/atmosphere/WritingAtmospherePlayer.tsx)), designed for distraction-free background listening during creative writing sessions.

### Architectural Invariants & Safety
1. **Completely Local & Offline**: Audio playback reads exclusively from the user's application-managed local `Music/` folder (`local_data_dir().join("Music")`). Zero network calls, zero external telemetry, and zero cloud streaming.
2. **Strict Path-Traversal Prevention**: The Rust backend ([music.rs](../src-tauri/src/music.rs)) strictly canonicalizes paths and validates that all requested tracks reside within the canonical `Music/` root directory. Paths containing `..`, absolute drive letters, or symbolic escapes are rejected immediately.
3. **Supported Formats**: Reads `.mp3`, `.wav`, `.ogg`, `.flac`, `.m4a`, and `.aac` via native HTML5 `<audio>` blobs constructed in-memory from bytes returned by `music_get_track_bytes`.
4. **Category Subfolders & Normalization**: Automatically scans the root `Music/` directory and category subfolders (`lofi/`, `medieval/`, `scifi/`, or user-defined folders). Folder names are normalized to human-readable category labels (e.g., `lofi` / `lo-fi` -> `"Lo-Fi"`).
5. **Title Sanitization**: Leading track numbering (e.g. `01 - `, `02. `, `1_`) and underscores are stripped in Rust for clean presentation while preserving Unicode and case.
6. **No Autoplay on Startup**: Playback is never initiated automatically upon application launch. Volume, category selection, and repeat modes (`all`, `one`, `off`) persist safely in `localStorage` under key `mc_atmosphere_preferences`.
7. **Persistent Global Audio**: The player is mounted at the root application shell ([App.tsx](../src/App.tsx)), persisting uninterrupted across House, Studio, document, and chapter transitions.

## In-App Help & Guide Architecture

The in-app manual ([manual.ts](../src/help/manual.ts), [content.ts](../src/help/content.ts), [HelpCenter.tsx](../src/components/common/HelpCenter.tsx)) provides fully offline, accessible documentation organized into 11 numbered chapters:
1. `getting-started`: Overview, document creation permitted by active House, saving in CodeMirror 6, interface layout.
2. `poetry-studio`: Stanza composition, poetic forms, and Emotional Cipher.
3. `philosophy-studio`: Freeform reflection, structured reasoning blocks, and Argument Web.
4. `lorebook-studio`: Universes, Books, Chapters, Character profiles, Faction official positions and branches, Web of Thought visual relationship exploration (240-edge graph limits).
5. `manuscript-tools`: Multi-studio document assembly, outlining, and PDF/Markdown export.
6. `the-vault`: Verified local backups, separate-folder inspection, and active notebook recovery.
7. `document-management`: Tags, Favorites, Recent opened history, and archiving.
8. `shortcuts-troubleshooting`: Keyboard shortcuts (`Ctrl+E` / `Mod-e` for Echo Library), common problems, and file locations.
9. `houses-of-thoughts`: Managing Houses, creative domains, studio enablement, and universe isolation.
10. `echo-library`: Live entity and alias recognition in CodeMirror 6, contextual reference dossiers, and disambiguation.
11. `writing-atmosphere`: Managing local audio files in `Music/`, supported formats, player controls, and offline operation.

## Organization and search

No schema migration is required. Tags continue using the existing frontmatter `tags` array and SQLite `tags` / `document_tags` tables. Favorites and recency use the existing indexed `metadata_json` object and canonical JSON frontmatter:

```json
{
  "chapter": "II",
  "_workshop": {
    "favorite": true,
    "last_opened_at": "2026-10-18T08:00:00+00:00"
  }
}
```

Missing fields mean unstarred and never recorded as opened. `_workshop` is reserved for application organization; existing unknown properties within it are retained. A non-object namespace fails safely. Existing studio metadata, including Philosophy composition/boundary information and Lorebook attributes, is preserved by organization commands.

`organization.rs` provides two additional Tauri commands:

| Command | Frontend arguments | Result |
| --- | --- | --- |
| `update_organization` | `{ id, patch: { tags?, favorite?, opened? } }` | Updated `DocumentMetadata` |
| `manage_tag` | `{ oldName, newName? }` | `{ updated: DocumentMetadata[], errors: string[] }` |

Neither command accepts a document body. The backend holds the existing database mutex, reads the current canonical file, applies only the requested organization fields, writes the same body through the temporary-file writer, then updates the index. It leaves logical `updated_at`, `created_at`, identity and paths unchanged. A failed index transaction triggers an attempt to restore the original file bytes. If restoration itself fails, the returned error explicitly directs reindex recovery. A process crash between file and index writes remains a cross-resource limitation; startup reindex rebuilds the index from canonical files.

Library-wide tag operations use per-document commits, not a global filesystem transaction. Each successful document is included in `updated`, and failed documents are identified in `errors`. Retrying the same rename/remove is idempotent and finishes remaining matches. Renaming to an existing tag merges exact, trimmed names without duplicates. Case is preserved and comparisons are case-sensitive. Only the selected old tag name is removed from the registry once it has no assignments; unrelated unused names are preserved. The UI includes the existing tag catalog as well as assigned tags, so unused names can also be renamed or removed. New tags are created naturally by assignment rather than through a standalone creation form.

The storage writer preserves unknown top-level frontmatter fields. Frontmatter formatting can change when it is rewritten, while the body remains exact. Raw Markdown imports retain their indexed identity on reads and receive durable frontmatter when their first organization update is saved. Merely reading, searching, or listing documents never records history or rewrites a file.

The App explicitly queues an `opened: true` patch after an editor is displayed through selection, startup auto-opening, or creation. The backend records current UTC time when that patch is persisted. Only the latest timestamp per document is stored; this is not a full event log. Recent is ordered by that value, never by `updated_at`. Filesystem mtime can change when frontmatter is written, but logical last-modified sorting remains about writing/title changes.

`src/utils/organization.ts` supplies shared metadata handling, normalization, and library selection. Sorting/filtering runs over library metadata in React. All and Favorites support modified-descending, created-descending, locale-aware title ascending/descending with stable ID tie-breaking. Recent always uses last-opened descending. Studio, tag intersection (AND), view and search-result IDs compose. The library search uses the existing full-body/title search API with a 150ms debounce and ignores obsolete responses. The independent global search modal keeps its own studio filter and also rejects obsolete responses. Native snippet boundaries are UTF-8-safe.

Shared `DocumentOrganization` controls sit above all three studios. `AppLayout` adds compact library views, an optional Sort & filter section, clear-filter feedback and empty states. `TagManager` provides global rename/merge/remove with inline removal confirmation. The existing Gilded Identity tokens, studio canvases and canonical path scheme are retained. Filter/view/sort selections are session state; durable organization lives in Markdown.

Search first obtains applicable document metadata from SQLite, then StorageManager::search performs case-insensitive substring checks over titles and canonical bodies. Title matches precede body checks for that document; body read failures are skipped. It is neither SQLite FTS nor semantic search, and large-library performance is not established. A recent timestamp is not revision history.

## Studios and portable poem files

Poetry stores stanza text, form and supported metadata. Its UI provides form/font/counts and stanza operations, not automated meter/rhyme analysis. Imports of .txt/.md/.mcpoem create new documents with duplicate-title resolution and a 5 MB limit. Exports support text, Markdown frontmatter and poem packages.

### Poetry Studio & Emotional Cipher Engine

Emotional Cipher provides creative lexical transformations for verse while strictly preserving original verse structure and author-facing Markdown prose.

#### Architecture & Scopes
1. **Dual Scope Model**:
   - `whole_poem`: Single shared mapping dictionary applied globally across all stanzas.
   - `per_stanza`: Independent manual substitution dictionaries for each stanza. The same original word can map to distinct replacements across different stanzas (e.g. Stanza 1: `love → ember`, Stanza 2: `love → silence`, Stanza 3: `love → home`).
2. **Stable Stanza Identity**:
   - Stanzas are tracked by stable UUIDs (`stz-xxxx`) in document frontmatter (`metadata.cipher.stanzas`) without polluting verse Markdown text with synthetic tokens, anchors, or HTML comments.
   - Each stanza entry records `content_fingerprint` and `line_preview` to detect structural edits and maintain reconciliation.
3. **Reconciliation Engine**:
   - Coordinated add/delete/up/down edits carry explicit stanza IDs. Text-only imports and external edits use unique content fingerprints; uncertain or duplicate-refrain mappings remain in `unresolved_stanzas`. Equal counts and positional proximity are not identity evidence. Split/merge helpers are engine APIs, not delivered split/merge or drag-and-drop UI.
   - Deleted stanzas with active mappings are preserved safely in `unresolved_stanzas` to prevent unrecoverable rule loss.
4. **Reversible Scope Transitions & Conflict Detection**:
   - Returning from Whole Poem restores the authoritative `per_stanza_backup`, including empty rule sets and stanza IDs, across saved/reopened records. Without a prior backup, the first transition clones global rules. Exact saved ordered-text snapshots and coordinated editor IDs provide identity evidence; ambiguous external changes remain recoverable.
   - Switching from Per Stanza to Whole Poem validates whether identical words have conflicting targets across stanzas. If conflicts exist, an in-modal conflict resolution dialog allows the author to select which substitution prevails. The per-stanza state is preserved in `per_stanza_backup`.
5. **Serialization & Formats**:
   - Cipher keys support `version: 2` with `algorithm_version: "2.0"` and `scope: "per_stanza"`.
   - `.mccipher` envelope version 1 preserves algorithm 1.0/2.0 separately and bundles per-stanza keys/manifests. Recovery is verified using fingerprints; ambiguity is reported rather than called lossless. `.mckey` and bundled keys preserve the optional `recovery_version: 1` extension (`whole_poem_backup`, `per_stanza_backup`, `unresolved_stanzas`, `stanza_snapshot`); unknown recovery versions or unsupported recovery-record fields are rejected. `.mcpoem` carries complete supported poem editing state. Merge proposals report conflicts, retain both source entries, and require explicit choices before becoming authoritative; cancellation leaves input unchanged.
   - Zero SQLite schema changes: All cipher metadata lives in frontmatter and `.mckey` / `.mccipher` JSON packages.

Philosophy new documents default to freeform. Optional structured blocks have reasoning roles and stable boundaries; legacy documents without composition mode retain structured interpretation. Switching presentation preserves text rather than generating an argument or joining existing blocks destructively.

### 3.2 Approved Hybrid Architecture Specification

In document frontmatter (`document.metadata.metadata_json`), under `poetry.cipher`:

```json
{
  "poetic_form": "Free Verse",
  "cipher": {
    "version": 2,
    "scope": "per_stanza",
    "key_id": "key-poem-solitude-2026",
    "stanzas": [
      {
        "id": "stz-e1a4b820",
        "index": 0,
        "content_fingerprint": "a8f3b21c...",
        "line_preview": "The river sings in winter...",
        "mappings": [
          { "original": "love", "replacement": "ember" },
          { "original": "cold", "replacement": "silver" }
        ]
      },
      {
        "id": "stz-c4d9f102",
        "index": 1,
        "content_fingerprint": "b71e403d...",
        "line_preview": "The river knows what silence...",
        "mappings": [
          { "original": "love", "replacement": "silence" },
          { "original": "cold", "replacement": "glass" }
        ]
      }
    ]
  }
}
```

## 6. Data Model, Frontmatter Schema & Backward Compatibility

### 6.1 TypeScript Schema Definitions

In `src/types/index.ts` and `src/utils/emotionalCipher.ts`:

```typescript
export type CipherScope = 'whole_poem' | 'per_stanza';

export interface StanzaCipherEntry {
  id: string;                      // Stable stanza UUID (e.g. "stz-a1b2c3d4")
  index: number;                   // Visual ordinal index (0, 1, 2...)
  content_fingerprint?: string;    // FNV-1a hash of the source stanza text
  line_preview?: string;           // First line snippet (for human diagnostics)
  mappings: CipherMapping[];       // Substitution rules for this stanza
  manifest?: CipherManifest;       // Exact substitution spans for this stanza
  source_fingerprint?: string;     // Stanza source text fingerprint
  encoded_fingerprint?: string;    // Stanza encoded text fingerprint
}

export interface PoemCipherMetadata {
  version: 1 | 2;                  // v1 = legacy whole-poem, v2 = scope-aware
  scope: CipherScope;              // 'whole_poem' (default) | 'per_stanza'
  
  // Whole-poem fields (active when scope === 'whole_poem')
  key_id?: string;
  dictionary_id?: string;
  dictionary_name?: string;
  mode?: CipherMode;
  algorithm_version?: '1.0' | '2.0';
  source_fingerprint?: string;
  encoded_fingerprint?: string;
  manifest?: CipherManifest;
  
  // Per-stanza fields (active when scope === 'per_stanza')
  stanzas?: StanzaCipherEntry[];
  
  // Reversibility archives (preserves configuration across scope toggles)
  whole_poem_backup?: {
    mappings: CipherMapping[];
    key_id?: string;
    dictionary_name?: string;
  };
  per_stanza_backup?: StanzaCipherEntry[];
}

export interface PoetryMetadata {
  poetic_form?: string;
  rhyme_scheme?: string;
  meter?: string;
  cipher?: PoemCipherMetadata;
}
```

### 6.2 Backward Compatibility & Zero-Migration Guarantee

1. **Legacy Poems (v1 / Unscoped)**:
   - Any poem metadata lacking `scope` or `version: 2` is automatically treated as `scope: 'whole_poem'`.
   - Existing whole-poem decoding, key matching, and export work without any changes.
   - Zero database migrations; SQLite continues storing raw Markdown in files and derived metadata in `metadata_json`.
2. **Export Packages (`.mcpoem`, `.mccipher`, `.mckey`)**:
   - In `.mcpoem`: `cipherMeta` includes `scope: 'per_stanza'` and `stanzas` array. Unpacking recognizes both v1 and v2 poems.
   - In `.mckey`: A per-stanza key exports with `algorithm_version: '2.0'` and includes `stanzas: [...]`. A v1 reader reading a v2 key gracefully displays an informative upgrade message rather than crashing.
   - In `.mccipher`: Encoded poem text is stored along with the stanza-scoped manifest. Decode validates each stanza's fingerprint.
3. **House & Universe Isolation**:
   - Poetry documents remain strictly isolated to their owning House.
   - Stanza cipher dictionaries are scoped to the active notebook's `Dictionaries/` folder and respect House restrictions.


#### Verified Recovery Version & Reconciliation Contract (`src-tauri/src/cipher.rs`, `src/utils/emotionalCipher.ts`)

| Contract Area | Verified Behavior |
| --- | --- |
| **RC-02 — silent recovery-metadata loss** | TS and Rust preserve/validate the optional `recovery_version: 1` extension: `whole_poem_backup`, `per_stanza_backup`, `unresolved_stanzas`, `stanza_snapshot`. Legacy unversioned versions of these known fields are accepted and labelled version 1 by key validation; unsupported versions or unsupported/malformed recovery-record fields are explicitly rejected. Manual key save/export, encoded/decoded package import and new-poem save carry the extension. Reassignment retains conflicting alternatives rather than clearing all unresolved rules. Actual TS → disk → Rust → disk → TS verification passes |
| **RC-03 — identity drift** | Removed equal-count and proximity fallback. Explicit coordinated editor IDs or an exact saved ordered-text snapshot supply identity evidence; otherwise only unique content fingerprints match. Duplicate refrains, reorder+edit, same-count insert/delete and external split/merge retain uncertain entries as unresolved with fresh unmapped target IDs. No positional reassignment overrides contradictory content. Snapshot reopen, safe structural operations and duplicate-ID evidence tests pass |
| **RC-04 — unsafe merge** | `mergeStanzaEntries` returns a proposal with `entries`, `unresolved`, `conflicts`, `merged`. Conflicts leave the original entries unchanged and recoverable. Every conflicting word needs an explicit valid choice before a merged dictionary is authoritative. Resolved and non-conflicting merges retain both source entries as recovery records. Cancellation and incomplete-choice tests pass. No split/merge UI or drag-and-drop support is claimed |

### Philosophy Studio & Argument Web

The **Argument Web** is a document-local visual thinking and structural inspection graph tool. It is strictly non-judgmental: it never assesses logical validity, truth, persuasiveness, or soundness.

#### Data Model & Persistence
Stored entirely within the document frontmatter JSON (`metadata.argument_web`), requiring zero database schema changes and retaining full compatibility with the Vault backup system:
- `main_thesis`: optional single overarching thesis object with `id`, `title`, `content`, optional `passage_source`, and optional canvas `position`.
- `nodes`: list of passage-based argument nodes with `id`, `title`, `snapshot` (verbatim excerpt), `source` (`start_offset`, `end_offset`, optional `block_index`, `block_id`), optional canvas `position`, `created_at`, `updated_at`.
- `relationships`: list of manual links with `id`, `source_id`, `target_id`, `relation_type` (`supports`, `challenges`, `expands`, `related`), and optional `explanation`.
- `dismissed_insights`: list of dismissed structural observation IDs.

#### Relationship Invariants
- Self-loops are strictly prohibited (`source_id !== target_id`).
- Both endpoints must exist in the document web.
- Exact duplicate connections (same endpoints and relation type) are prohibited.
- For non-directional `related` relationships, symmetry is enforced: connecting `B` to `A` when `A -> B` exists is rejected as a duplicate.
- Distinct relation types between the same nodes (e.g. `expands` and `supports`) are permitted.

#### Source Location Verification
- **Verified**: passage snapshot matches the exact recorded start/end offsets.
- **Moved**: passage has moved within the document (e.g. due to edits elsewhere). Candidate occurrences are provided with snippet previews. The system **never silently relinks**; the writer must choose "Relink Here" deliberately.
- **Unlocated**: passage can no longer be found anywhere in document text. The writer can relink to newly highlighted text or delete the node.

#### Structural Insights & Layout
- Structural insights engine identifies:
  - Disconnected arguments (no edges).
  - Arguments with no incoming support.
  - Separate clusters / subgraphs.
  - Arguments requiring source review.
- Insights can be dismissed and restored.
- Deterministic layout positions the Main Thesis centrally and arranges argument tiers without arbitrary node count caps (accommodating 20–50+ nodes).

### Emotional Cipher

[emotionalCipher.ts](../src/utils/emotionalCipher.ts) applies non-recursive substitutions with longest-phrase precedence and layout/casing handling. Quick swaps eligible words; Random draws from offline vocabulary pools; Manual uses rules/reusable dictionaries. Collision warnings and verified poem-specific records distinguish exact recovery from best-effort reversal.

Temporary previews become persisted keys through save/export operations. .mckey stores the exact key; .mccipher bundles encoded text and key. Import & Decode verifies and creates a recovered original, while Import Cipher Package retains encoded text/key. Saving a ciphered poem and key is sequential, not transactional. Partial failures must be inspected; a similar dictionary name or reroll is not a replacement for the original key.

Dictionaries use versioned JSON, imported vocabulary uses text files, and poem-specific keys are retained in Dictionaries. Key deletion checks poem references. These files participate in Vault, but Cipher is not encryption or an independent security boundary.

## Web of Thought and continuity

One ordinary Lorebook Markdown document, `Lorebooks/Web_of_Thought_<id>.md`, stores the shared `_web_of_thought` namespace. Format 1 includes revision, Universes, Books, entities, nodes and `plan.relationships`. Discovery rejects duplicate/malformed/future catalogs. Opening an empty desk alone creates no catalog; explicit creation does. The catalog has an 8 MiB / 30,000-ID validation bound, not a measured performance guarantee.

Universe and Book names can change without changing IDs. New Universe-first entities/Chapters use explicit ownership IDs; legacy string labels resolve by a unique case-insensitive name where possible. Unassigned/ambiguous entries remain accessible without silent reassignment. Planning renames do not rewrite legacy labels. The optional Universe archived flag defaults false and retains format 1; older strict readers may reject records where it is true.

Story Nodes retain IDs when reordered. Each has a Universe, optional Book, position, summary/perspective, optional date/status, questions, entity references, sparse property/relationship observations, history links and archive state. Order is normalized within its scope. Node archival preserves records and excludes them from active evaluation.

A property observation records entity/property, nullable new value, optional previous-value expectation and explanation. A value is direct at its node, earlier/uncertain evidence later, or unknown. Expected previous values do not backfill earlier nodes. Reordering recomputes conflicts; it does not rewrite observations or infer elapsed time, causes or unrecorded events. Comparisons use one timeline scope, with no automatic cross-Book state overlay.

Books are Canonical, Alternate or Standalone. A Canonical Book milestone can be explicitly confirmed for promotion as a copied/linked Universe history event. The original Book perspective survives. Other Books can reference shared history without overwriting their descriptions. Changing continuity does not promote anything or reverse a prior explicit promotion.

### Living Entity States & Timeline Evolution

A Lorebook entity has exactly one canonical identity (stable document UUID), but its properties and relationships evolve chronologically across the story timeline without duplicating the entity into multiple documents.

1. **Ownership Boundary**:
   - Canonical Lorebook Markdown documents own the canonical identity and baseline profile (`character_fields`, `faction_fields`, `location_fields`, `attributes`, and prose).
   - Web of Thought owns milestone-specific property changes (`StoryNode.changes`) and relationship changes (`StoryNode.relationship_changes`).
   - Markdown prose purity is strictly preserved: no synthetic XML tags, delimiters, or hidden tokens in prose.
2. **Historical Property Resolution**:
   - `resolveEntityLivingState`: Deterministically walks the chronological predecessor lineage from divergence/genesis up to the requested milestone.
   - Origin provenance is tracked per property:
     - `baseline`: Value inherited from canonical document profile when no milestone override exists.
     - `inherited`: Value inherited from a prior milestone along the active continuity branch.
     - `explicit`: Explicit override defined at the active milestone.
     - `cleared`: Explicitly cleared at this milestone (`__LIVING_STATE_CLEARED__`), masking earlier baseline/inherited values without deleting the baseline profile.
   - Reverting an override resumes natural predecessor or baseline inheritance.
3. **Historical Relationship Evolution**:
   - `resolveMilestoneRelationships`: Resolves directional and symmetric relationships through chronological ancestor lineage.
   - Context milestone activation: Relationships with `context_node_id` become active at and downstream from that milestone.
   - Milestone label transitions: Authors can record relationship label changes at specific milestones.
   - Severance: Relationships marked with `[severed]` become inactive at that milestone and downstream, preserving earlier historical existence without rewriting the past.
   - Restoration: Downstream milestones can explicitly restore an inherited severance (`[restored]` or custom label) while preserving earlier historical severance at previous milestones, or clearing a local severance restores inherited continuity.
   - Sentinel Disambiguation: Author-entered literal text matching system sentinels (`[cleared]`, `[severed]`, `__LIVING_STATE_CLEARED__`, etc.) is safely escaped with a leading backslash prefix (`\`) without colliding with sentinel evaluation, while legacy unescaped sentinels maintain 100% backward compatibility.
   - Reciprocal consistency: Source and target perspectives reflect symmetrical or inverted roles based on semantic rules.
4. **Echo E3 & Dossier Integration**:
   - Echo dossiers, chapter in-situ inspection, and persistent E3 references target canonical UUIDs, while projecting historical attributes and relationships at the chapter's milestone context.
   - Nested exploration preserves the chapter's historical milestone context while traversing references.
5. **Author-Facing UX**:
   - `HistoricalEntityStatesCard` embedded in Lorebook Studio provides a timeline milestone picker, attribute status badges, inline override/clear/revert controls, and relationship severance/restoration.
   - Web of Thought Universe State Explorer provides a macro timeline matrix and diffing.

## 5. Recommended Canonical Data Model

### 5.1 Identity Principles
1. **Stable Canonical UUID**: An entity has exactly **one** UUID (e.g. `entity-kael`) stored in `doc.id`. Historical states NEVER receive synthetic UUIDs.
2. **Baseline Profile (Genesis State)**: The attributes stored in `doc.metadata.character_fields` (or `location_fields`, `faction_fields`, etc.) represent the entity's **canonical baseline profile**. By author convention, this represents the entity at their introduction or canonical baseline.
3. **Sparse Milestone Deltas**: A historical state is defined as an explicit set of property overrides (`Change`) and relationship adjustments (`RelationshipChange`) attached to a specific `StoryNode` in the shared `Plan`.
4. **Attribute Non-Destructiveness**: Authoring an override at a milestone never alters the entity's baseline Markdown document.

### 5.2 Property Key Contract
To support evolving attributes beyond `'status'`, `Change.property_key` adopts a standardized dot-delimited path format:

```typescript
// Property Key Namespace Specification:
export type LivingPropertyKey =
  // Standard Status (Phase W1)
  | 'status'
  // Character Guided Attributes (Phase C1)
  | 'character.role'
  | 'character.occupation'
  | 'character.affiliation'
  | 'character.residence'
  | 'character.narrative_role'
  | 'character.clothing_attire'
  | 'character.physical_appearance'
  | 'character.personality'
  | 'character.vital_status'
  | 'character.age'
  // Location Guided Attributes
  | 'location.region'
  | 'location.location_type'
  | 'location.inhabitants'
  | 'location.factions'
  // Faction Guided Attributes (Phase C2)
  | 'faction.faction_type'
  | 'faction.leadership'
  | 'faction.headquarters'
  | 'faction.territory'
  // Custom Attributes (meta.attributes)
  | `attribute.${string}`; // e.g. "attribute.weapon", "attribute.title"
```

### 5.3 Rust Data Compatibility
Because `src-tauri/src/thought.rs` defines `Change` as:
```rust
record!(Change { 
    id: String, 
    entity_id: String, 
    property_key: String, 
    previous_value: Option<String>, 
    new_value: Option<String>, 
    note: String 
});
```
`property_key: String` is **already generic**! It can store `"character.role"`, `"character.occupation"`, or `"attribute.weapon"` without modifying a single line of Rust struct definitions or violating `#[serde(deny_unknown_fields)]`.

### 5.4 Value Clearing Contract
To distinguish between an inherited value and an explicitly deleted/cleared value:
- `new_value === null`: The property is **explicitly cleared / revoked** at this milestone (e.g. Kael is stripped of his title; his `role` becomes `null`).
- `new_value === undefined` or no `Change` record: The property **inherits** from earlier predecessor milestones.
- `new_value === "not_introduced"`: The entity does not yet exist or participate in the story world.


#### Verified Sentinel & Escaping Contract (`src/utils/stateEngine.ts`)

3. **Finding F-03 (Resolved)**: Sentinel disambiguation with leading backslash prefix escaping (`\\`) enables authors to enter literal text matching system sentinels (`[cleared]`, `[severed]`, `__LIVING_STATE_CLEARED__`) without collision, while maintaining 100% backward compatibility for legacy unescaped sentinels.
   - `resolveEntityLivingState` unescapes literal values upon resolution.
   - `HistoricalEntityStatesCard.tsx` escapes user-entered text before dispatching mutations.
   - Legacy unescaped persisted sentinels (`__LIVING_STATE_CLEARED__`, `[cleared]`, `[severed]`, etc.) continue to be recognized as cleared or severed with 100% backward compatibility.
   - Verified via subtest 28 (escaped author input vs unescaped legacy sentinels).

## Relationships and reciprocal views

`plan.relationships` is the single canonical collection. Definitions include stable ID, source/target entity IDs, label, direction, Universe, optional Book/context milestone, description and archive state. Node observations record later changes without overwriting history. A timeless baseline has no context node; missing/archived context can produce unknown evidence. Book views distinguish local observations from shared read-only definitions.

[relationships.ts](../src/utils/relationships.ts) centralizes normalized semantic families and perspective:

| Author-entered connection | Reciprocal display |
| --- | --- |
| Character Member of / Affiliated with Faction | Faction Members |
| Faction Led by Character | Character Leads |
| Faction Controls Location | Location Controlled by |
| Allied with / Rival of | Same symmetric meaning at both endpoints |

Residence and ownership/creator/site/participant families also have explicit aliases. Membership does not imply leadership. Unknown custom labels retain incoming direction rather than inventing an inverse. Symmetric alliances/rivalries render without arrows, including legacy directed records in those families.

Duplicate identity includes normalized kind/orientation, Universe, Book and context. Equivalent reverse/symmetric input is rejected, while distinct kinds or contexts coexist. Existing historical duplicates are not destructively merged. Live endpoint/type/Universe checks protect new edits; missing historical IDs remain inspectable. Guided single-value replacement archives the applicable baseline, retaining contextual history. Legacy free text remains until explicit conversion; ambiguous candidates require a choice.

### State synchronization and writing protection

[autosave.ts](../src/services/autosave.ts) supplies revision-tracked SaveCoordinator, retained MutationQueue, serialized CommandQueue and workspace/exit coordination. App owns the acknowledged plan and latest-plan reference; Lorebook consumes it directly rather than fetching a competing local copy.

Planning mutations may be functional transforms or snapshots. Transforms execute against the latest acknowledged plan at their ordered turn; snapshots retain the expected revision from submission. Prepared payload/IDs/revision survive retries for idempotence. Native thought_save compares canonical expected revision under the write mutex, validates the plan and rejects stale writes. Identical lost-ack retries are accepted. It preserves catalog body and unrelated metadata; indexing failure attempts restoration or retains a discoverable first-save catalog.

A failed action remains queued; additional edits are blocked behind the known failed head. Retry / Ctrl+S repeats the retained attempt. Explicit cancellation clears uncompleted queued changes and reloads acknowledged canonical data after writing flush; active writes and completed operations cannot be undone by cancellation. **There is no automatic whole-plan conflict merge in the current save handler.** The older reconcilePlans helper/tests remain in the repository but are not an active-handler guarantee.

Acknowledgements publish before dependent views. Each action reports its own outcome even if a later queued action fails. Library read generations reject stale responses; entity editor keys prevent one entity's local fields following another document. Relationship acknowledgements preserve newer pending prose.

Automatic writing save defaults to **1.2 seconds** (debounced) in CodeMirror 6 chapter writing, with configurable options in [savePreferences.ts](../src/utils/savePreferences.ts). Manual writing remains pending until Save / Ctrl+S; navigation/normal exit presents Save / Discard / Cancel for unsaved writing. Organization/planning actions have their own immediate persistence lifecycle. flushWorkspace drains mutations and writing and rechecks for newly queued work; ordinary navigation, close and Vault operations use that coordination. Failed writing stays in memory for retry, so process termination can still lose unsaved edits.

## Archive and failure boundaries

| Action | Persisted effect | Recovery boundary |
| --- | --- | --- |
| Relationship unlink | Archives only selected relationship; retains identity/history | Immediate panel Undo is transient; refuses an equivalent active replacement or missing endpoint |
| Milestone archive | Retains node and observations but excludes active evaluation | Archived milestones can be explicitly recovered |
| Entity/document archive | Canonical file retained under Backups; entity links archived first | No one-click document recovery browser or durable archive intent journal |
| Universe archive | Selector visibility flag only; content/Books/Chapters/history retained | Archived Universes supports Inspect / Recover |
| Permanent Universe deletion | Not implemented | No aggregate destructive protocol |

[entityArchive.ts](../src/services/entityArchive.ts) stages entity archival: flush pending work, review all active affected links and retained milestone references, verify no unreviewed links arrived, persist relationship archives, then archive the document. Retry remembers completed stages in-session. First-stage failure moves no document; second-stage failure can leave the entity intact with archived links. Process termination loses in-session intent, so inspect retained files rather than assuming automatic continuation.

The native [archive guard](../src-tauri/src/thought.rs) runs under the database/write mutex and rejects deleting the shared catalog or an entity still referenced by active links. Storage archival uses timestamp/UUID/original-name copies and reports move/copy-remove failures. Database removal follows file preservation; it is not an atomic file/database operation. A crash after file movement can leave a stale index until startup reindex.

Universe danger-zone review lists scoped content/Books/milestones/relationships and requires the exact name. Its backup action opens Settings → Vault; it does not itself create a backup. Archive does not erase documents or observations. Keep a verified Vault backup before risky changes, and never delete Backups casually.

## Vault backup and recovery

A unique UTC/UUID filename ends in `.mcbackup`. It is a standard ZIP with Stored entries, a `manifest.json`, `library/...` payload and `state/catalog.json`. The manifest declares `format_version`, `app_version`, UTC `created_at`, and ordered file entries containing portable `path`, byte `size` and lowercase hexadecimal `sha256`. It contains no absolute machine-specific paths. User-authored writing/metadata is preserved, so paths deliberately written by an author are not scrubbed from their prose.

The catalog contains tag names and metadata for indexed raw Markdown imports. Canonical frontmatter is authoritative for all normal documents; no live SQLite, WAL or untrusted archived database is opened on restore. Unused collection/link tables have no supported UI and are not captured. App-local theme preferences, credentials, unrelated files/caches and older `.mcbackup` archives are excluded. Existing attachments and archived deletions are included as files. Unassigned tags are preserved separately because they have no canonical document assignment.

Backup capture holds the same database mutex as all app writes. Frontend VaultCoordinator flushes pending writing/metadata, then runs through CommandQueue while an interaction overlay pauses editing/navigation. Close waits for the operation and then flushes again. A failed autosave aborts capture. The backend captures the allowed trees, verifies the completed temporary archive, then rescans/re-hashes sources before publication to detect concurrent external edits. This coordinates application writes; it is not a filesystem/VSS snapshot against arbitrary external writers. Source changes detected during capture abort publication.

Verification uses bounded streaming hashing/read limits and a bounded ZIP central-directory preflight before constructing ZipArchive. It verifies central/local flags, filenames, CRC/size fields, contiguous non-overlapping data extents, entry counts and UTF-8 names. It rejects exact/case aliases, file/directory conflicts, traversal, absolute/ADS paths, Windows devices, symlinks/reparse source entries and non-regular ZIP files. It independently checks manifest membership, each size/hash, supported format version, UTC date, document studio/path agreement, document identity and supported JSON metadata. SHA-256 checks detect changes relative to the manifest; they are not signatures or source authentication.

Limits: at most 10,000 payload/catalog files plus the manifest; 64 MiB per payload file, 1 GiB total payload, 4 MiB manifest/catalog, 16 MiB central directory, and bounded portable path components. Format 1 rejects compression, encryption, ZIP64, comments and multipart ZIPs. A `.mcbackup` is not encrypted. Failed captures retain `.partial` files; the history labels them incomplete and does not treat them as verified. Known-backup history lists the managed Vault directory; external archives are selected through the native file picker rather than silently scanned elsewhere.

### Separate-folder recovery

Verification pins the selected archive digest to its preview. **Choose folder & restore separate copy** requires confirmation and a parent outside the active library; it does not publish an active selection. The backend re-verifies before extraction into a new unique .partial staging folder, using validated paths/create-new files and phase metadata in `.vault-recovery/restore.json`.

Raw imports receive durable frontmatter from catalog identity without changing prose. A fresh index is rebuilt/validated/checkpointed/closed, including document counts and SQLite integrity, before publishing the new folder by rename. Free-space checks estimate twice payload plus 64 MiB reserve; actual quota/disk errors can still occur. Interrupted staging and completed but unacknowledged copies are retained. Retry creates a fresh folder. The original notebook remains active; extraction success is not activation success.

### Active selection, restart and startup recovery

Active recovery uses a persistent selection store. The default slot remains `Documents/MetaCognitionNotebook` plus app-local `metadata.db`. Each selected slot has its own canonical root and index. Separate-folder recovery and its confirmation are unchanged; it never publishes a selection. Vault's managed backup directory remains app-local `Vault/`, independent of the selected index path.

NotebookManager uses an app-local exclusive OS file lock held for the process lifetime, rejecting concurrent instances of this version. Relaunch allows a bounded three-second wait for the departing process. Older versions do not participate; they must be closed. Startup reads the highest numbered committed record in `NotebookActivations/`. Records are immutable format-1 JSON with generation, active/previous root and index paths, verified preservation-backup path and outcome text. These local records contain absolute paths and are not portable backup metadata. Partial records are ignored; malformed committed records and noncanonical names fail closed.

Activation runs through the existing frontend flush/command queue, interaction overlay and backend write mutex. It verifies the selected archive against the preview digest, captures/verifies the current notebook into `Vault/`, restores a new unique managed notebook under app-local `Notebooks/`, validates/rebuilds/closes its separate index, then writes and fsyncs a unique partial selection record, closes it and renames it to a new generation filename in the same directory. No existing library, live index, or selection record is renamed over or deleted. The previous canonical folder/index remain in place, as does the verified pre-activation portable backup.

Publication is one selection-file rename, not an atomic filesystem/database replacement or a guarantee against hardware/power failure. There is no destructive replacement protocol to roll back. Before publication, any failure leaves the current selection/runtime writable and retains any prepared artifacts. After publication, an in-memory backend write barrier rejects create/save/rename/delete/reindex/tag mutations before filesystem changes. The frontend keeps writing surfaces inert, reconciles the authoritative selection even after an IPC error and requires restart; if reconciliation itself fails, it blocks editing until close/reopen. Normal close waits for activation and skips a redundant old-notebook flush once selection is published. The verified pending draft was flushed before preparation.

Restart launches a new process, which resolves the persisted slot before loading documents. It validates the supported source inventory and identities, checks SQLite integrity, scans canonical files, retains indexed raw-import identity, and transactionally replaces the selected document/tag index. A failed insertion rolls back that SQLite transaction. Frontend state starts fresh and opens from the selected index, including correct empty-library behavior. A success/recovery message appears and Settings retains both preservation locations. The old process never points its mounted editor at the new files.

If the selected notebook cannot open, startup validates the previous slot and publishes a new rollback generation before exposing it to editing. If that also fails, or rollback publication fails, startup stops with a native error dialog and retains all evidence. A corrupt committed journal is not guessed around; no empty fallback library is created for that case. Restore to Separate Folder remains an inspection tool; manual recovery can require restoring drive/path access or repairing the journal with assistance. Partial staging/records and completed unselected notebooks are retained, never automatically resumed or deleted. A process killed after publication needs no old-runtime acknowledgement: the next startup validates the new selection. Filesystem/device permissions, actual disk-full/quota behavior, forced-kill boundaries and Tauri restart on real Windows remain manual verification items.

Settings exposes Return to Previous Notebook with explicit confirmation. It preserves the current notebook/backup, validates the prior slot, appends a new selection generation, and uses the same restart/write barriers. It is reversible selection between retained folders, not a rollback that overwrites newer writing. No arbitrary folder picker, general notebook manager, schema migration, encryption, Google Drive or unrelated milestone is introduced.

### Vault emblem and themes

The official unmodified `src/assets/brand/vault.jpg` and `vault-light.jpg` masters are 2048x2048 JPEGs copied from the supplied files. Gold-pixel bounds are approximately (304,304)-(1744,1745) dark and (299,299)-(1748,1749) light: about 70% visible width. VaultEmblem uses a 64x64px object-contain image, yielding about 45px apparent artwork, in the Settings Vault section header. No cropping, recoloring, display derivative or studio-icon filter is applied. The JPEG edge colors are close to the existing charcoal/ivory backgrounds. Other studio icons are unchanged. There is no fourth studio or new studio navigation entry.

VaultEmblem reuses useIsDarkTheme, which observes the existing root dark class. `bindTheme` retains this root-class system and subscribes to live matchMedia changes only in System mode. Manual Dark/Light changes update the class immediately; System updates when the OS preference changes. No independent Vault theme state is introduced. Asset SHA-256 fixtures pin the exact artwork; theme resolution and live OS events have automated coverage. Native small-size visual alignment and JPEG blending still require desktop verification.

## Portable Universe system (.mcuniverse)

MetaCognition Notebook provides a self-contained, versioned archive format (`.mcuniverse`) for exporting, inspecting, migrating, and importing complete fictional Universes across notebooks or between Houses with full data fidelity. For the complete byte-level container specification, see [Portable Universe Format Specification (v1)](reference/PORTABLE_UNIVERSE_FORMAT_V1.md).

```mermaid
flowchart TD
    EXPORT["Export Request (Universe, Books, Chapters)"] --> FLUSH["Flush Active Writes (SaveCoordinator)"]
    FLUSH --> PKG["Backend Builder (portable.rs)"]
    PKG --> MANIFEST["Generate manifest.json & SHA-256 digests"]
    PKG --> ZIP[".mcuniverse Archive (Stored, No Traversal)"]
    
    ZIP --> INSPECT["Inspect / Preview (portable_universe_import_preview)"]
    INSPECT --> VAL["Zip & Manifest Integrity Validation"]
    INSPECT --> PLAN["Construct Import Plan & Fingerprint"]
    PLAN --> POLICY{"Identity Policy"}
    POLICY -->|"Preserve Identities"| CHECK["Collision Preflight (Index & Catalog)"]
    POLICY -->|"Separate Copy"| REMAP["Authoritative Backend Remapping (Fresh UUIDs)"]
    
    CHECK --> COMMIT["Commit (portable_universe_import_commit)"]
    REMAP --> COMMIT
    COMMIT --> JOURNAL["Staging Journal (.operations/portable_universe_import_journal.json)"]
    JOURNAL --> WRITE["Stage Files -> Update Registry -> Write Markdown -> Rebuild Index"]
    WRITE --> DONE["Completed Journal Cleanup"]
```

### Archive container and integrity validation

A `.mcuniverse` archive is a standard ZIP container using uncompressed (Stored) entries with strict layout and safety rules enforced by `src-tauri/src/portable/validate.rs`:
- **Manifest**: Contains `manifest.json` declaring `format_version: "portable_universe/1.0"`, application version, creation timestamp, universe identity metadata, and an ordered inventory of payload files with relative path, size, and lowercase hexadecimal SHA-256 checksums.
- **Payload layout**:
  - `universe/metadata.json`: Complete Universe planning definition.
  - `entities/*.md`: Individual Lorebook entity documents formatted in canonical Markdown with JSON frontmatter.
  - `books/<book_id>/book.json`: Book metadata and chapter sequencing.
  - `books/<book_id>/chapters/*.md`: Chapter prose documents with canonical frontmatter.
  - `planning/web_of_thought.json`: Scoped Web of Thought records (story nodes, milestones, alternate branches, and relationships) belonging strictly to the exported universe.
- **Validation constraints**: Preflights ZIP central directory before extraction, enforces entry count bounds (max 5,000 files), file size bounds (64 MiB max per entry, 1 GiB total), rejects ZIP64, encryption, directory traversal, absolute paths, backslashes, NTFS alternate data streams, Windows reserved device names (`CON`, `PRN`, `AUX`, `NUL`, `COM1-9`, `LPT1-9`), and symlinks/reparse points. All entries must match their manifest SHA-256 digest exactly.

### Canonical catalog extraction and merging

MetaCognition Notebook stores Web of Thought planning canonically in a single shared catalog file (`Lorebooks/_web_of_thought.md`) per notebook:
- **Export extraction**: During export, the backend extracts only the planning objects associated with the selected Universe ID:
  - `plan.universes`: The exported Universe entry.
  - `plan.entities`: Registrations of Lorebook entities belonging to the Universe.
  - `plan.books`: Scoped Book planning records.
  - `plan.nodes`: Scoped Universe-level and Book-level Story Nodes / milestones.
  - `plan.branches`: Alternate historical continuities belonging to the Universe.
  - `plan.relationships`: Relationships where both entities belong to the Universe.
- **Import merging**: On import commit, the backend reconstructs the planning records, maps them to the destination House, merges them cleanly into the destination notebook's `_web_of_thought.md` under the write lock, and preserves unrelated universes and historical records intact.

### Identity policies and remapping semantics

The import engine (`src-tauri/src/portable/import_commit.rs` and `preview.rs`) is strictly backend-authoritative. Frontend preview payloads cannot inject arbitrary ID remappings or bypass integrity checks.

1. **Preserve Identities (`preserve_identities`)**:
   - Retains all original UUIDs from the archive package.
   - Enforces preflight collision checks: if any entity UUID, book UUID, chapter UUID, story node UUID, or branch UUID already exists in the destination notebook's SQLite index or `_web_of_thought.md`, the preview rejects the import with a structured collision diagnostic.
   - Assigns the imported records to the selected destination House.
2. **Separate Copy (`separate_copy`)**:
   - Generates an authoritative operation identity and unique copy namespace.
   - Deterministically generates brand-new, collision-free UUIDs for the Universe, all Lorebook entities, Books, Chapters, Story Nodes, Branches, and Relationships.
   - Completely rewrites internal references across schemas:
     - Entity `parent_id` hierarchies, custom attribute links, and alias indices.
     - Book chapter ordering arrays and active chapter pointers.
     - Chapter frontmatter `milestone_id` and `milestone_ids` references.
     - Story Node `milestone_ids` and scoped `chapter_ids`.
     - Branch `divergence_milestone_id` and recursive `parent_branch_id` trees.
     - Relationship `source_id`, `target_id`, and `context_milestone_id` endpoints.
   - Guarantees that two separate imports of the exact same `.mcuniverse` package into the same House or different Houses create distinct, fully isolated worlds that never cross-link or collide.

### Staging, mutation locks, and recovery journals

Import operations touch multiple physical Markdown files, the canonical House registry, the shared Web of Thought catalog, and the SQLite index:
- **Write locks**: All import previews and commits run under the native backend `write_mutex` and `registry_lock`.
- **Durable operation journal**: The commit process writes an operation journal to `library/.operations/portable_universe_import_journal.json`.
- **Multi-phase progression**:
  1. `Prepared`: Import plan and destination fingerprint verified.
  2. `FilesStaged`: New Markdown files staged in temporary staging directories.
  3. `RegistryUpdated`: Universe ownership registered in `library/library.json`.
  4. `MarkdownWritten`: Staged files committed to their canonical paths under `Lorebooks/`.
  5. `CatalogMerged`: `_web_of_thought.md` updated with merged planning records.
  6. `IndexUpdated`: SQLite document, tag, and house tables updated.
  7. `Completed`: Journal file safely unlinked.
- **Crash and restart recovery**: During startup initialization (`portable_universe_recover_imports`), the application inspects `.operations/` for uncompleted journals. If an interrupted import is detected, the engine deterministically rolls forward completed stages or safely rolls back uncommitted file mutations, ensuring the notebook never boots into a corrupted, half-imported state.

---

## Reader-facing Lorebook publication (.md and .pdf)

MetaCognition Notebook provides a dedicated publication pipeline that transforms rich worldbuilding lore into clean, reader-facing Markdown and styled PDF documents. This workflow is strictly separated from `.mcuniverse` backup/import: published documents are designed for external human readers, tabletop RPG campaigns, and collaborators, and **cannot be imported back into the application as a Universe**.

### Shared publication model (`PublicationDocument`)

Both Markdown and PDF renderers consume an identical intermediate structured document model defined in `src-tauri/src/publication/models.rs`:
- **Structure**: Title, author, Universe name, optional introduction, table of contents, structured category sections (`characters`, `factions`, `locations`, `rules`, etc.), faction hierarchies, relationship summaries, chronological historical milestones, alternate continuities, and optional Book/Chapter prose excerpts.
- **Strict privacy allowlist**: The generator (`src-tauri/src/publication/generator.rs`) extracts lore through an explicit field allowlist. Internal system UUIDs, House IDs, canonical file paths, JSON frontmatter blocks, editor metadata, private author notes, drafts, and archived materials are stripped at the backend boundary before rendering.
- **Spoiler milestone cutoff**: Authors can specify a cutoff milestone. Any events, relationship evolutions, or historical states recorded after the selected milestone are omitted from the publication, protecting readers from narrative spoilers.

### Markdown publication (`publish_lorebook_markdown`)

- Produces clean, readable GitHub-flavored Markdown.
- Features standardized typographic headings, attribute summary lists, collapsible or indented faction hierarchy trees, and reciprocal relationship descriptions.
- Emits a publication header clarifying that the document is a reader-facing export and not an application backup.

### PDF publication (`publish_lorebook_pdf`)

- Produces a multi-page, formatted reference book using print-conscious typography.
- Features:
  - Formatted title page with antique gold visual accents matching the Gilded Identity.
  - Optional author introduction and table of contents.
  - Category section chapters with clean horizontal dividers and structured attribute tables.
  - Visual faction organization trees with rank and position holders.
  - Relationship tables and historical milestone timelines.
- **Font & Unicode constraints (WinAnsiEncoding)**:
  - The native PDF engine uses standard PDF Type 1 core fonts (Times-Roman, Helvetica) encoded in Windows-1252 (`WinAnsiEncoding`).
  - Characters outside the Windows-1252 range (such as CJK ideographs, Cyrillic, emojis, or specialized symbols) cannot be rendered by Type 1 fonts and are safely substituted with visible `[?]` placeholders to prevent PDF generation failure or corrupt font streams.
  - **Preflight diagnostics and safety gate**: Before publishing, the engine analyzes all selected text for unsupported glyphs and returns a structured `unsupported_glyphs` diagnostic list with character samples and line locations.
  - **Author confirmation**: The user interface displays explicit warning banners and requires the user to check an informed confirmation checkbox before allowing PDF export when unsupported glyphs are present. TrueType/OpenType font embedding is planned for future publication updates.

---

## Help, preferences and accessibility

Help content is a compiled TypeScript hierarchy (`src/help/manual.ts`), with 11 chapters and 44 sections. `src/help/content.ts` derives chapter/section numbers from order, generates typed paragraph/heading/ordered-step/example/warning/note/internal-link blocks, and retains stable section IDs and the ten-term glossary. Each section supplies purpose, scenario, prerequisites, steps, example, result, mistakes and related IDs. Search covers normalized chapter/title/heading/keyword/body/note text with AND-token matching. No manually numbered titles, Markdown renderer or documentation framework is used. It uses no network, document command, generated sample project or new dependency. Sidebar Help & Guide is the global entry; Studio guide/F1 and explicit Web/Vault links select context. Unknown IDs fall back visibly to Getting started. Search is ephemeral UI state. HelpProvider retains expanded chapters and last section in memory across dialog closes for the app session; selecting a section from an entry point, search, related link or Previous/Next reveals the destination chapter. There is no new persistent navigation key. Old contextual IDs continue to resolve.

HelpProvider renders Help outside an inert application wrapper. The dialog labels its heading/search/navigation, focuses search, wraps Tab/Shift+Tab while excluding collapsed chapter panels and closed note contents, includes native note summaries, handles Escape and guide-search shortcuts and restores the invoking focus if still connected. App shortcuts avoid opening background search/create dialogs; Ctrl+S and Ctrl+Q remain on the normal save/exit path. Starting a Vault operation closes Help. ContextHelp notes are explicitly toggled, uniquely ID-linked, described when open and Escape-dismissable; hidden notes have an explicit display rule to avoid utility-style overrides. Tokens inherit Dark/Light/System; scoped focus and reduced-motion rules avoid unrelated visual redesign.

Web of Thought defaults to beginner presentation, not a new persistence model. Beginning/Ending buttons invoke the existing normal node insertion only on an author's explicit click, with generic titles rather than example lore. Compare Story Nodes is the clearer label for the existing world-state diff. Relationship tools appear after Show advanced tools; continuity, date/status, shared history and detailed state evidence are secondary expandable groups. Core Universe/Book creation is more discoverable. The advanced desk retains legacy membership/refresh controls. Universe-first creation registers entities in the shared plan; ordinary authors do not need manual catalog attachment. The planning schema, namespaces, IDs, archive/restore paths, write coordination and sparse-state semantics described above are unchanged.

The walkthrough is an inline, opt-in six-step panel. A pure reducer clamps navigation, distinguishes Skip/Finish, allows restart and closes/resets on notebook-context change. No active step is persisted. The keyed component also resets on notebook change/unmount. Show this step calls view-only callbacks/ref focus; absent, disabled, detached or renamed controls produce instruction fallback rather than selector errors or automatic actions. Starting it reveals beginner controls for the session without overwriting a separately saved advanced-mode preference. Eryndor/The Fall of Eryndor/Peaceful→Destroyed/The Great Betrayal occur only in instructional text.

App-local `mc_thought_help_v1` stores version 1, beginner/advanced mode and unseen/skipped/completed status using the established localStorage settings approach. Status updates reread mode to avoid clobbering another preference. Malformed/future/blocked storage falls back safely; persistence failure is reported as session-only. Preferences are global to this app origin/profile, not portable notebook metadata, and are excluded from Vault like theme preferences. No SQLite migration, filesystem store or automatic sample/catalog write is introduced.

`tests/v061_help.test.ts` exercises production search/routing, rendered guide structure, focus wrapping logic, walkthrough transitions/preferences/context reset, no-write rendering, graceful target fallback and contextual-note accessibility attributes. Existing v0.6.0 world-state/persistence and prior Vault/cipher/studio suites remain enabled. Rendered markup/helper tests do not replace actual browser focus, screen-reader, native restart, visual or first-time-author acceptance. `tests/v061_manual.test.ts` adds hierarchy renumbering, chapter transitions, nested search, related-link integrity, previous/next boundaries, both worked examples, absent-feature accuracy, hidden-target focus filtering and offline/no-command rendering of all 44 sections. No Rust, document API, notebook schema or save lifecycle changed in the manual overhaul. See [TEST_REPORT_v0.6.1_HELP_OVERHAUL.md](archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md) for the historical overhaul verification and full contents; [TEST_REPORT_v0.6.1.md](archive/TEST_REPORT_v0.6.1.md) retains the initial onboarding report.

The current manual distinguishes the Book workspace's Chapters & Prose / Story Milestones Timeline from the separate detailed Web of Thought desk. Eryndor practice starts with Universe creation; its state-comparison instructions explicitly switch to that desk. Existing section IDs/hierarchy are retained.

## Build, verification and operational limits

The root [package scripts](../package.json) define Vite development/preview, TypeScript + production frontend build, Node/tsx tests and the Tauri CLI. [Cargo.toml](../src-tauri/Cargo.toml) uses bundled SQLite. [tauri.conf.json](../src-tauri/tauri.conf.json) connects the dev server/frontend distribution and native bundle resources. Commands and Windows prerequisites are in the [README](../README.md#getting-started).

Native startup uses a process-lifetime lock, selection validation and index reconstruction before documents load. Normal frontend close handling flushes/guards pending writing; forced termination does not run that protocol. Restart is a new process loading the selected slot, not an in-place switch of a mounted editor.

Local-first writing needs no cloud account/API. This is not an audited security guarantee: local files/archives are unencrypted, Tauri CSP is currently null, and filesystem access/recovery remains subject to OS permissions. No network/telemetry certification or universal sandbox guarantee is claimed. Do not use Cipher to protect secrets.

Known engineering limits: a single active editing canvas, whole-catalog snapshot persistence/discovery scanning, unmeasured upper-bound search/graph performance, no automatic external conflict merge, no crash-atomic multi-file archive, and no attachment editor. Persistent explicit references (E3) are implemented in the working tree via frontmatter metadata (`metadata.echo_references`) without prose tokens. These are implementation boundaries, not fixes delivered by this documentation pass. [Roadmap](ROADMAP.md) distinguishes subsequent planned work.

Portable Universe remains a Lorebook/Universe archive: Poetry and Philosophy are excluded regardless of `universe_id`. Vault covers whole-notebook backup/recovery. Poetry-inclusive Universe portability requires a separate enhancement scope. No canonical prose markers or SQLite migration were introduced by this remediation.
