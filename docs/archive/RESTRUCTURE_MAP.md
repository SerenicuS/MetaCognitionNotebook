> **Archived / Superseded:** Documentation restructure preservation proof and section-by-section mapping for branch `docs-restructure`. See [../README.md](../README.md) for the current documentation index.

# Documentation Restructure Preservation Map & Verification Proof

**Date:** 2026-11-15  
**Original Files Audited:** 37 (`README.md` + 36 `docs/*.md`)  
**Total Original Section Headings Verified:** 898 / 898 (100.0% present in restructured tree; 0 missing)

## Table of Contents

- [1. Archive Byte-Identity & Diff-Stat Verification](#1-archive-byte-identity--diff-stat-verification)
- [2. Summary of Consolidated / Dropped Duplicate Blocks](#2-summary-of-consolidated--dropped-duplicate-blocks)
- [3. Complete Section-by-Section Preservation Map (All 898 Headings)](#3-complete-section-by-section-preservation-map-all-898-headings)

---

## 1. Archive Byte-Identity & Diff-Stat Verification

Every archived file in `docs/archive/` was moved via pure `git mv` (`100%` rename similarity) and then updated in a separate commit with only (a) the 1-line `> **Archived / Superseded:**` banner and (b) relative link depth adjustments (`../` → `../../` and `file://d:/...` → `../../`). Automated verification confirms **0 prose or code lines** were altered:

| Original File | Archived Path | Banner Added | Link-Only Line Edits | Prose / Code Diff |
| --- | --- | --- | --- | --- |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | +2 (banner) | 0 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | +2 (banner) | 0 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/DOCUMENTATION_AUDIT_v0.6.2.md` | `docs/archive/DOCUMENTATION_AUDIT_v0.6.2.md` | +2 (banner) | 12 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | +2 (banner) | 14 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | +2 (banner) | 17 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.3.0.md` | `docs/archive/TEST_REPORT_v0.3.0.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.3.1.md` | `docs/archive/TEST_REPORT_v0.3.1.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.4.0.md` | `docs/archive/TEST_REPORT_v0.4.0.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.5.0.md` | `docs/archive/TEST_REPORT_v0.5.0.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.5.1.md` | `docs/archive/TEST_REPORT_v0.5.1.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.5.2.md` | `docs/archive/TEST_REPORT_v0.5.2.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.6.0.md` | `docs/archive/TEST_REPORT_v0.6.0.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.6.1.md` | `docs/archive/TEST_REPORT_v0.6.1.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.6.2.md` | `docs/archive/TEST_REPORT_v0.6.2.md` | +2 (banner) | 3 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | +2 (banner) | 6 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | +2 (banner) | 1 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | +2 (banner) | 0 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | +2 (banner) | 17 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | +2 (banner) | 12 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/acceptance-remediation-beta4.md` | `docs/archive/acceptance-remediation-beta4.md` | +2 (banner) | 0 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/echo-e3-acceptance-report.md` | `docs/archive/echo-e3-acceptance-report.md` | +2 (banner) | 0 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/echo-e3-nested-exploration-audit.md` | `docs/archive/echo-e3-nested-exploration-audit.md` | +2 (banner) | 36 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/echo-e3-persistent-references-audit.md` | `docs/archive/echo-e3-persistent-references-audit.md` | +2 (banner) | 0 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/echo-nested-exploration-implementation.md` | `docs/archive/echo-nested-exploration-implementation.md` | +2 (banner) | 0 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/living-entity-states-acceptance-report.md` | `docs/archive/living-entity-states-acceptance-report.md` | +2 (banner) | 0 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/living-entity-states-architecture-audit.md` | `docs/archive/living-entity-states-architecture-audit.md` | +2 (banner) | 11 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/lorebook-universe-navigation-audit.md` | `docs/archive/lorebook-universe-navigation-audit.md` | +2 (banner) | 4 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` | +2 (banner) | 7 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/roadmap.md` | `docs/archive/roadmap-long-form.md` | +2 (banner) | 0 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |
| `docs/v0.8.0-release-candidate-acceptance.md` | `docs/archive/v0.8.0-release-candidate-acceptance.md` | +2 (banner) | 22 lines (relative/file:// link targets only) | **0 lines** (100% prose/code identical) |

---

## 2. Summary of Consolidated / Dropped Duplicate Blocks

No unique invariant, contract, migration rule, recovery protocol, version history entry, or verification record was dropped:
- **Test counts & verification snapshots** previously scattered across `README.md` (`## Current Development Status`), `docs/SYSTEM_DESIGN.md` (`L325`), `docs/ROADMAP.md` (`L20`, `L77`), `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` (`## L1 verification record — 2026-10-28`), and `docs/LINUX_PORT_ASSESSMENT.md` (`## 1. Baseline Verification Results`) were consolidated into **[`docs/STATUS.md`](../STATUS.md)** (which preserves both the live counts and the historical L1 and Linux baseline tables).
- **Duplicate beta.4 capability list** in `README.md` (`## Current Development Status` items 1–10 and Echo clarification callout, which duplicated `docs/ROADMAP.md` `### Core Capabilities in Beta 4`) was replaced in `README.md` by a concise status summary linking to [`docs/STATUS.md`](../STATUS.md) and [`docs/ROADMAP.md`](../ROADMAP.md); the full list remains in [`docs/ROADMAP.md`](../ROADMAP.md) and [`docs/archive/roadmap-long-form.md`](roadmap-long-form.md).
- **Duplicate milestone narrative (`Part I`)** in `docs/roadmap.md` (`§2`–`§9`) is preserved verbatim in [`docs/archive/roadmap-long-form.md`](roadmap-long-form.md), while its non-duplicate `v0.7.0`, `v0.9.0`, and `v1.0.0` details were merged into [`docs/ROADMAP.md`](../ROADMAP.md) and its `§1 Project Vision` and `Parts II–VI` were moved in full to [`docs/VISION.md`](../VISION.md).

---

## 3. Complete Section-by-Section Preservation Map (All 898 Headings)

| Original File | Original Section Heading | New Location(s) |
| --- | --- | --- |
| `README.md` | `# MetaCognition Notebook` | `README.md` |
| `README.md` | `### A personal sanctuary for writing, reflection, and imagination.` | `README.md` |
| `README.md` | `## Welcome to MetaCognition Notebook` | `README.md` |
| `README.md` | `## 🎬 See MetaCognition Notebook in Action` | `README.md` |
| `README.md` | `## Explore the Studios` | `README.md` |
| `README.md` | `### Poetry Studio` | `README.md` |
| `README.md` | `#### Emotional Cipher` | `README.md` |
| `README.md` | `### Philosophy Studio` | `README.md` |
| `README.md` | `### Lorebook Studio` | `README.md` |
| `README.md` | `#### Character Profiles & Custom Parameters` | `README.md` |
| `README.md` | `#### Faction Hierarchies & Official Positions` | `README.md` |
| `README.md` | `#### Relationship Consistency` | `README.md` |
| `README.md` | `#### Web of Thought: Universe State Explorer & Connections` | `README.md` |
| `README.md` | `#### Chapter Writing in Book View` | `README.md` |
| `README.md` | `#### Universe Management` | `README.md` |
| `README.md` | `#### Portable Universe Archives (`.mcuniverse`)` | `README.md` |
| `README.md` | `#### Reader-Facing Lorebook Publication (`.md` and `.pdf`)` | `README.md` |
| `README.md` | `## Echo Library — Live Lore Recognition & Writing Assistance` | `README.md` |
| `README.md` | `### Key Capabilities` | `README.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `README.md` | `### Nested Lore Exploration` | `README.md` |
| `README.md` | `### Persistent References & Pronoun Binding (Phase E3)` | `README.md` |
| `README.md` | `## House of Thoughts — Workspaces Above Studios` | `README.md` |
| `README.md` | `### Key Capabilities` | `README.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `README.md` | `## More Than a Writing Application` | `README.md` |
| `README.md` | `### Your Writing, Your Files` | `README.md` |
| `README.md` | `### The Vault — Protect Your Writing` | `README.md` |
| `README.md` | `### Understanding Package Formats: Backups vs. Universes vs. Publications` | `README.md` |
| `README.md` | `### Organize Your Creative Space` | `README.md` |
| `README.md` | `### A Workspace That Feels Personal` | `README.md` |
| `README.md` | `### Writing Atmosphere — Local Ambient Audio Player` | `README.md` |
| `README.md` | `### In-App Help & Guide` | `README.md` |
| `README.md` | `### Flexible Saving` | `README.md` |
| `README.md` | `## Getting Started` | `README.md` |
| `README.md` | `### Requirements` | `README.md` |
| `README.md` | `### Clone the Repository` | `README.md` |
| `README.md` | `### Install Dependencies` | `README.md` |
| `README.md` | `### Run the Desktop Application` | `README.md` |
| `README.md` | `### Build the Windows NSIS Installer` | `README.md` |
| `README.md` | `### Run Tests` | `README.md` |
| `README.md` | `### Build the Frontend` | `README.md` |
| `README.md` | `## Development Roadmap` | `README.md` |
| `README.md` | `### Future Expansions` | `README.md` |
| `README.md` | `## Current Development Status` | `README.md` |
| `README.md` | `## Known Limitations` | `README.md` |
| `README.md` | `## Documentation` | `README.md` |
| `README.md` | `## Built With` | `README.md` |
| `README.md` | `## AI-Assisted Development` | `README.md` |
| `README.md` | `## License` | `README.md` |
| `README.md` | `### Every thought begins somewhere.` | `README.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `# Universe overview and milestone narrative context — acceptance report` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `## 1. Architecture findings and reused canonical fields` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `## 2. Files changed in this enhancement` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `## 3. Universe Dashboard` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `## 4. Milestone editor and viewer` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `## 5. Book and Chapter navigation` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `## 6. Markdown and PDF publications` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `## 7. Compatibility, privacy and timeline safety` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `## 8. Verification` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | `## 9. Remaining limitations` | `docs/archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `# v0.8.0-beta.4 acceptance fixes: relationship aggregation and publication` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `## Changed files for this acceptance fix` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `## Canonical sources` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `## Aggregation and priority` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `## UI changes` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `## Publication changes` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `## Historical limitations` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `## Verification` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md`, `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md`, `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | `## Remaining acceptance issues` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md` |
| `docs/DOCUMENTATION_AUDIT_v0.6.2.md` | `# v0.6.2 Documentation Audit & Synchronization` | `docs/archive/DOCUMENTATION_AUDIT_v0.6.2.md` |
| `docs/DOCUMENTATION_AUDIT_v0.6.2.md` | `## Findings and corrections` | `docs/archive/DOCUMENTATION_AUDIT_v0.6.2.md` |
| `docs/DOCUMENTATION_AUDIT_v0.6.2.md` | `## Organization and files updated` | `docs/archive/DOCUMENTATION_AUDIT_v0.6.2.md` |
| `docs/DOCUMENTATION_AUDIT_v0.6.2.md` | `## Validation performed for this pass` | `docs/archive/DOCUMENTATION_AUDIT_v0.6.2.md` |
| `docs/DOCUMENTATION_AUDIT_v0.6.2.md` | `## Evidence boundaries and remaining work` | `docs/archive/DOCUMENTATION_AUDIT_v0.6.2.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `# MetaCognition Notebook — House-First Architecture Technical Design` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `## 1. Executive Summary` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md`, `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md`, `docs/archive/TEST_REPORT_v0.3.0.md`, `docs/archive/TEST_REPORT_v0.6.2.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md`, `docs/archive/echo-e3-persistent-references-audit.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `## 2. Verified Current Architecture & Coupling Points` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 2.1 Backend Coupling Points (Rust / Tauri)` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `## 3. Canonical House Registry Specification (`library/library.json`)` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 3.1 Existing Schema & Writers Audit` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 3.2 Version Invariant & Unrelated Field Preservation` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 3.3 Canonical Schema in `library/library.json`` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 3.4 Atomic Read-Modify-Write & Concurrency Protection` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 3.5 Corrupted `library.json` Handling (No Silent Replacement)` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 3.6 Vault Archive Compatibility vs. Binary Compatibility` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `## 4. Document Frontmatter Ownership Contract` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 4.1 Resolution of `type` vs. `doc_type`` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 4.2 Canonical Default House ID & Normalization Rules` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 4.3 Disk Write Policy for Legacy Documents (Preserving Absent `house_id` on Unrelated Saves)` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `## 5. Lorebook & Web of Thought Universe Ownership Specification` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 5.1 Single Shared Planning Catalog Invariant` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 5.2 Formal Lorebook Universe Ownership Invariants` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `## 6. SQLite Migration, Rollback, & Compatibility Guarantees` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 6.1 Correction: Deleting `metadata.db` Is NOT a Release Rollback Strategy` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 6.2 Phase 1 SQLite Schema Migration (Version 1 -> Version 2)` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 6.3 End-to-End Compatibility & Recovery Matrix` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `## 7. SaveCoordinator & House-Switching Protocol (Phase 3/4 Target)` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `## 8. Implemented Four-Phase Architecture` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### Phase 1: House Ownership Compatibility Foundation (Current Scope)` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### Phase 2: Canonical House Registry (`library/library.json`)` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `## 9. Phase 2 Implementation Status & Operational Verification` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 9.1 Implemented & Verified Capabilities` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 9.2 Phase 3A & Phase 3B-1 Implemented & Verified Capabilities` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 9.3 Phase 3B-2 Implemented & Verified Capabilities (Coordinated Lorebook Universe Moves)` | `docs/ARCHITECTURE.md`, `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 9.4 Phase 4: House-First UX & Navigation (Completed)` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 9.5 Phase 4 Manual Acceptance Fixes: Scoped Counts & Navigation Isolation (Completed)` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `### 9.6 Full Verification Summary` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `# MetaCognition Notebook — Linux Port & Cross-Platform Assessment` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `## 1. Baseline Verification Results (Linux `x86_64`)` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `## 2. Prioritized Issue List` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `### A. Blockers (Must Fix for Linux Release)` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `### B. Should-Fix (Reliability, UX, & Linux Parity)` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `### C. Nice-to-Have (Polish & Ergonomics)` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `## 3. Codebase Audit Summary (By Category)` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `## 4. Data Portability Analysis (Windows ↔ Linux)` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `### Existing Cross-Platform / Portability Tests` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `## 5. Linux Packaging Plan` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `### Target Formats` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `### Recommended Linux Build Dependencies (Fedora)` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `## 6. Proposed GitHub Actions Matrix (`windows-latest` + `ubuntu`)` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `## 7. New Tests Needed for Cross-Platform Safety` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `## 8. Where Unsure / Needs Runtime Verification on Fedora KDE Plasma` | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `# MetaCognition Notebook — Lorebook Studio Architecture & UX Audit` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 1. Executive Summary` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md`, `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md`, `docs/archive/TEST_REPORT_v0.3.0.md`, `docs/archive/TEST_REPORT_v0.6.2.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md`, `docs/archive/echo-e3-persistent-references-audit.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Core Finding: The Underlying Inversion of Abstraction` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 2. Current Architecture Diagram (As Implemented)` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Relationship Enforcement Classification` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 3. Detailed Trace of the 10 Current Creation Workflows` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 1. Create a New Lorebook Entry` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 2. Select Character, Location, Faction, Event, or Another Entry Type` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 3. Assign a Universe` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 4. Assign a Book or Chapter` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 5. Create a Universe or Book Through Web of Thought` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 6. Create a Story Node` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 7. Link an Existing Lore Entity to a Story Node` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 8. Create and View a Relationship Between Two Entities` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 9. Open the Relationship Graph` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### 10. Change a Book's Continuity Classification` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 4. Entity Types and Data Ownership Analysis` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 5. Web of Thought Complexity Audit` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Why Web of Thought Overwhelms Ordinary Writers` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 6. Relationship Graph UX Audit` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Exact Location & Prerequisites` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Graph Implementation Realities` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 7. Confirmed UX and Architectural Problems` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Problem 1: Flattend Container Inversion (Character = Lorebook)` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Problem 2: Dead Hierarchy Metadata (Universe, Book, Chapter)` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Problem 3: Disconnected Web of Thought Universe vs Document Universe` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Problem 4: Web of Thought Catalog File Pollution` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Problem 5: Buried Relationship Graph` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 8. Proposed Universe-First Information Architecture` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### The Structural Model` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Architectural Principles` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 9. Recommended User Journey (First 5 Minutes)` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Step 1: Open Lorebook Studio` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Step 2: Create a Universe` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Step 3: The Universe Dashboard` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Step 4: Add a Character` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Step 5: Add a Book & Plan the Story` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 10. Migration and Data Safety Assessment` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Compatibility Guarantees (Zero Data Loss)` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 11. Prioritized Improvement Roadmap` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Phase 1: Immediate UX Decluttering & Fixes (Zero Migration Risk)` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Phase 2: Universe-First Navigation & Entity Grouping` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Phase 3: In-Context Relationships & Embedded Graph` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `### Phase 4: Unified Story & Book Narrative View` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | `## 12. Open Design Decisions for User Review` | `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `# Portable Universe format 1 — L1` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `## Implementation and APIs` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `## Container and bounds` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `## Manifest schema` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `## Canonical dependency collection` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `## Ordering and later remapping` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `## Snapshot and publication safety` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `## Deliberately unsupported in L1` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `## Consequences for L2` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `## L1 verification record — 2026-10-28` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/README.md` | `# Documentation index` | `docs/README.md` |
| `docs/README.md` | `## Current evidence` | `docs/README.md` |
| `docs/README.md` | `## Historical reports` | `docs/README.md` |
| `docs/ROADMAP.md` | `# Development roadmap` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `## Milestone states` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `## v0.8.0-beta.4 — The Living Continuity (Current Prerelease Milestone)` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### Core Capabilities in Beta 4` | `docs/ROADMAP.md`, `docs/archive/roadmap-long-form.md` |
| `docs/ROADMAP.md` | `### Phase implementation breakdown` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `## v0.7.0 — House of Thoughts (Implemented / In Stabilization)` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### Phase implementation breakdown` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `## Implemented historical milestones` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `## Planned versioned milestones & future candidates` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### Persistent Echo References & Pronoun Binding — E3` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### Optional Echo Interaction Extensions` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### Web of Thought Polish` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### Web of Thought — Living Entity States & Historical Evolution` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### Poetry Studio — Per-Stanza Emotional Cipher` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### Manuscript Tools Expansion` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### v0.9.0 — Conversation Archive` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `### v1.0.0 — The First Edition` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `## Future studio development — versions not assigned` | `docs/ROADMAP.md` |
| `docs/ROADMAP.md` | `## Deferred / Exploratory architecture` | `docs/ROADMAP.md` |
| `docs/SYSTEM_DESIGN.md` | `# MetaCognition Notebook — System Design` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Architecture and boundaries` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Source map and command boundaries` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Canonical storage and index` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Frontmatter and document lifecycle` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### SQLite schema` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## House of Thoughts architecture` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### House registry and identity` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Document ownership contract` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Lorebook Universe ownership invariants` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Safe mutation operations` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `#### Single-document House moves` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `#### Coordinated Lorebook Universe moves` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `#### Read-only integrity diagnostics` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Vault backup and recovery integration` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Frontend House-first UX architecture` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Lorebook Architecture & Worldbuilding` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Character profile architecture (Phase C1)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Faction organizations & official positions (Phase C2)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Relationship consistency & Web of Thought cohesion (Phase C3)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Web of Thought & Graph Readability (Phase C4)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Web of Thought — Universe State Explorer & Alternate Continuities (Phases W1–W4)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Architecture & Components` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Echo Library — Recognition & Nested Lore Exploration` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Component boundaries and shared recognition` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Immutable original context and eligibility` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Canonical reads and safe preview text` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### UUID navigation, ambiguity and visit history` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Historical context, editor lifecycle and autosave` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Discovery, confirmations, persistence and graph relationships` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Writing Atmosphere — Local Ambient Audio Player (M1)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Architectural Invariants & Safety` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## In-App Help & Guide Architecture` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Organization and search` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Studios and portable poem files` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Poetry Studio & Emotional Cipher Engine` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `#### Architecture & Scopes` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Philosophy Studio & Argument Web` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `#### Data Model & Persistence` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `#### Relationship Invariants` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `#### Source Location Verification` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `#### Structural Insights & Layout` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Emotional Cipher` | `docs/ARCHITECTURE.md`, `docs/archive/roadmap-long-form.md` |
| `docs/SYSTEM_DESIGN.md` | `## Web of Thought and continuity` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Living Entity States & Timeline Evolution` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Relationships and reciprocal views` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### State synchronization and writing protection` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Archive and failure boundaries` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Vault backup and recovery` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Separate-folder recovery` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Active selection, restart and startup recovery` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Vault emblem and themes` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Portable Universe system (.mcuniverse)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Archive container and integrity validation` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Canonical catalog extraction and merging` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Identity policies and remapping semantics` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Staging, mutation locks, and recovery journals` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Reader-facing Lorebook publication (.md and .pdf)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Shared publication model (`PublicationDocument`)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### Markdown publication (`publish_lorebook_markdown`)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `### PDF publication (`publish_lorebook_pdf`)` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Help, preferences and accessibility` | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | `## Build, verification and operational limits` | `docs/ARCHITECTURE.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `# MetaCognition Notebook — v0.3.0 Regression Testing & Release Readiness Audit Report` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `## 1. Executive Summary` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md`, `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md`, `docs/archive/TEST_REPORT_v0.3.0.md`, `docs/archive/TEST_REPORT_v0.6.2.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md`, `docs/archive/echo-e3-persistent-references-audit.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### Headline Results:` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `## 2. Test Environment` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `## 3. Feature Inventory: Implemented vs. Planned Roadmap Concepts` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### Currently Implemented Features (v0.3.0 Scope):` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### Planned Roadmap Concepts (Explicitly NOT Implemented in v0.3.0):` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `## 4. Automated Test Results` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### A. TypeScript / Node Test Suites (`npm test`)` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### B. Rust Backend Test Suite (`cargo test`)` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### C. Frontend Production Build (`npm run build`)` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### D. Desktop Release Compilation (`cargo build --release`)` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `## 5. Feature-by-Feature Verification Matrix` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `## 6. Regressions and Bugs Discovered & Resolved` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### 1. Critical Application Lifecycle Hang & Orphan Process (Fixed)` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### 2. Asset Whitespace & Small Visual Appearance (Fixed)` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### 3. Version Divergence (Fixed)` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `## 7. Desktop & Manual Verification Checklist` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `## 8. Risk Assessment & Known Limitations` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `## 9. Release Readiness Recommendation` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.0.md` | `### **Final Verdict:** **READY TO COMMIT**` | `docs/archive/TEST_REPORT_v0.3.0.md` |
| `docs/TEST_REPORT_v0.3.1.md` | `# v0.3.1 — The Thinking Desk: Implementation and Verification` | `docs/archive/TEST_REPORT_v0.3.1.md` |
| `docs/TEST_REPORT_v0.3.1.md` | `## Implemented behavior` | `docs/archive/TEST_REPORT_v0.3.1.md`, `docs/archive/TEST_REPORT_v0.5.0.md`, `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/TEST_REPORT_v0.3.1.md` | `## Compatibility and storage` | `docs/archive/TEST_REPORT_v0.3.1.md` |
| `docs/TEST_REPORT_v0.3.1.md` | `## Files changed` | `docs/archive/TEST_REPORT_v0.3.1.md`, `docs/archive/TEST_REPORT_v0.4.0.md` |
| `docs/TEST_REPORT_v0.3.1.md` | `## Commands actually run` | `docs/archive/TEST_REPORT_v0.3.1.md` |
| `docs/TEST_REPORT_v0.3.1.md` | `## Known limitations` | `docs/archive/TEST_REPORT_v0.3.1.md` |
| `docs/TEST_REPORT_v0.3.1.md` | `## Manual testing checklist (not yet performed)` | `docs/archive/TEST_REPORT_v0.3.1.md` |
| `docs/TEST_REPORT_v0.4.0.md` | `# v0.4.0 - The Writer's Workshop` | `docs/archive/TEST_REPORT_v0.4.0.md` |
| `docs/TEST_REPORT_v0.4.0.md` | `## Implemented features` | `docs/archive/TEST_REPORT_v0.4.0.md` |
| `docs/TEST_REPORT_v0.4.0.md` | `## Storage, schema and compatibility` | `docs/archive/TEST_REPORT_v0.4.0.md` |
| `docs/TEST_REPORT_v0.4.0.md` | `## Files changed` | `docs/archive/TEST_REPORT_v0.3.1.md`, `docs/archive/TEST_REPORT_v0.4.0.md` |
| `docs/TEST_REPORT_v0.4.0.md` | `## Commands and exact results` | `docs/archive/TEST_REPORT_v0.4.0.md` |
| `docs/TEST_REPORT_v0.4.0.md` | `## Remaining limitations` | `docs/archive/TEST_REPORT_v0.4.0.md` |
| `docs/TEST_REPORT_v0.4.0.md` | `## Native desktop checklist - not yet performed` | `docs/archive/TEST_REPORT_v0.4.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `# v0.5.0 — The Vault: Implementation and Regression Report` | `docs/archive/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Architecture assessment` | `docs/archive/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Implemented behavior` | `docs/archive/TEST_REPORT_v0.3.1.md`, `docs/archive/TEST_REPORT_v0.5.0.md`, `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Format, compatibility and locations` | `docs/archive/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Verification and restore safety` | `docs/archive/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Official Vault visual identity` | `docs/archive/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Automated results` | `docs/archive/TEST_REPORT_v0.5.0.md`, `docs/archive/TEST_REPORT_v0.5.1.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Google Drive: deferred` | `docs/archive/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Changed-file inventory` | `docs/archive/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Manual desktop checklist — pending` | `docs/archive/TEST_REPORT_v0.5.0.md`, `docs/archive/TEST_REPORT_v0.6.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## Remaining limits and release decision` | `docs/archive/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.0.md` | `## v0.5.1 follow-up` | `docs/archive/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.1.md` | `# v0.5.1 — The Vault Recovery Polish` | `docs/archive/TEST_REPORT_v0.5.1.md` |
| `docs/TEST_REPORT_v0.5.1.md` | `## Problem and architectural decision` | `docs/archive/TEST_REPORT_v0.5.1.md` |
| `docs/TEST_REPORT_v0.5.1.md` | `## User workflow and preservation` | `docs/archive/TEST_REPORT_v0.5.1.md` |
| `docs/TEST_REPORT_v0.5.1.md` | `## Protocol, failures and startup recovery` | `docs/archive/TEST_REPORT_v0.5.1.md` |
| `docs/TEST_REPORT_v0.5.1.md` | `## Automated results` | `docs/archive/TEST_REPORT_v0.5.0.md`, `docs/archive/TEST_REPORT_v0.5.1.md` |
| `docs/TEST_REPORT_v0.5.1.md` | `## Files changed for the recovery improvement` | `docs/archive/TEST_REPORT_v0.5.1.md` |
| `docs/TEST_REPORT_v0.5.1.md` | `## Manual Windows acceptance checklist — still required` | `docs/archive/TEST_REPORT_v0.5.1.md` |
| `docs/TEST_REPORT_v0.5.1.md` | `## Remaining limitations and recovery instructions` | `docs/archive/TEST_REPORT_v0.5.1.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `# MetaCognition Notebook — v0.5.2 Release & Verification Audit Report` | `docs/archive/TEST_REPORT_v0.5.2.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `## Milestone: The Emotional Cipher — Reliability, Mandatory Cipher Keys (`.mckey`) & Key Library Management` | `docs/archive/TEST_REPORT_v0.5.2.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `## 1. Root-Cause Investigation of 64-Word and 92-Word Decode Failures` | `docs/archive/TEST_REPORT_v0.5.2.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `## 2. Mandatory Cipher Keys (`.mckey`), UX Cleanup & Poetry Import/Export Architecture` | `docs/archive/TEST_REPORT_v0.5.2.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `## 3. Automated Test Execution & Build Verification` | `docs/archive/TEST_REPORT_v0.5.2.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `### 3.1 Full Frontend Test Suite (`npm test`)` | `docs/archive/TEST_REPORT_v0.5.2.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `### 3.2 TypeScript Type Check (`npx tsc --noEmit`)` | `docs/archive/TEST_REPORT_v0.5.2.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `### 3.3 Rust Backend Test Suite (`cargo test`)` | `docs/archive/TEST_REPORT_v0.5.2.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `### 3.4 Production Frontend Build (`npm run build`)` | `docs/archive/TEST_REPORT_v0.5.2.md`, `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.5.2.md` | `## 4. Manual Desktop Verification Checklist` | `docs/archive/TEST_REPORT_v0.5.2.md` |
| `docs/TEST_REPORT_v0.6.0.md` | `# v0.6.0 — Web of Thought` | `docs/archive/TEST_REPORT_v0.6.0.md` |
| `docs/TEST_REPORT_v0.6.0.md` | `## Architecture and implementation phases` | `docs/archive/TEST_REPORT_v0.6.0.md` |
| `docs/TEST_REPORT_v0.6.0.md` | `## Canonical format and compatibility` | `docs/archive/TEST_REPORT_v0.6.0.md` |
| `docs/TEST_REPORT_v0.6.0.md` | `## Automated checks` | `docs/archive/TEST_REPORT_v0.6.0.md` |
| `docs/TEST_REPORT_v0.6.0.md` | `## Changed files` | `docs/archive/TEST_REPORT_v0.6.0.md`, `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.0.md` | `## Manual desktop checklist — pending` | `docs/archive/TEST_REPORT_v0.5.0.md`, `docs/archive/TEST_REPORT_v0.6.0.md` |
| `docs/TEST_REPORT_v0.6.0.md` | `## Limits and deliberate deferrals` | `docs/archive/TEST_REPORT_v0.6.0.md` |
| `docs/TEST_REPORT_v0.6.1.md` | `# v0.6.1 — Help Center & Guided Onboarding` | `docs/archive/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.1.md` | `## Inspection and scope` | `docs/archive/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.1.md` | `## Implemented guides` | `docs/archive/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.1.md` | `## Beginner presentation and walkthrough` | `docs/archive/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.1.md` | `## Contextual help and accessibility` | `docs/archive/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.1.md` | `## Automated verification` | `docs/archive/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.1.md` | `## Changed-file inventory for v0.6.1` | `docs/archive/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.1.md` | `## Manual acceptance — still required` | `docs/archive/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.1.md` | `## Limits and release recommendation` | `docs/archive/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `# v0.6.1 Help & Guide Documentation Overhaul` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `## Outcome and inspection` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `## Complete table of contents` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `### 1. Getting Started` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `### 2. Poetry Studio` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `### 3. Philosophy Studio` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `### 4. Lorebook Studio & Web of Thought` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `### 5. The Vault` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `### 6. Document Management` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `### 7. Shortcuts and Troubleshooting` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `## Presentation and navigation` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `## Expanded instructional examples` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `### Eryndor: endpoints first, then the middle` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `### Emotional Cipher: sender to receiver` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `## Data safety and compatibility` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `## Verification` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md`, `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md`, `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `## Files modified in this overhaul` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `## Manual desktop acceptance still required` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | `## Limitations and recommendation` | `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `# MetaCognition Notebook — v0.6.2 "The Living Universe" Verification & Release Report` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `## 1. Executive Summary` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md`, `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md`, `docs/archive/TEST_REPORT_v0.3.0.md`, `docs/archive/TEST_REPORT_v0.6.2.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md`, `docs/archive/echo-e3-persistent-references-audit.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `## 2. Information Architecture & Key Implementations` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `### 2.1 First-Class Universe Logical Container` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `### 2.2 8 Distinct Worldbuilding Categories & Guided Fields` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `### 2.3 First-Class Books & Chapters Prose Integration` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `### 2.4 In-Context World Relationships` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `### 2.5 Obsolete Workflow Elimination & Vault Compatibility` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `## 3. Automated Test Verification Results` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `### 3.1 Frontend Test Suite (`npm test`)` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `### 3.2 Rust Backend Suite (`cargo test`)` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `### 3.3 TypeScript Compilation (`npx tsc --noEmit`)` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `### 3.4 Production Frontend Build (`npm run build`)` | `docs/archive/TEST_REPORT_v0.5.2.md`, `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `## 4. Manual Desktop Verification Guide` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2.md` | `## 5. Artifacts and References` | `docs/archive/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `# MetaCognition Notebook — v0.6.2 Critical Bugfix Verification Report: Cannot Create First Universe` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `## 1. Executive Summary & Root Cause Analysis` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md`, `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### Reported Desktop Regression` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### Root Cause Identification` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `## 2. Architecture & Implementation` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### 2.1 Explicit 5-State Planning Lifecycle` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### 2.2 Base Plan Resolution (`resolveBasePlan`)` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### 2.3 Creation Flow in `App.tsx`` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### 2.4 Actionable Error Handling & Modal States` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### 2.5 Rust Backend Folder Existence Check` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `## 3. Comprehensive Verification Matrix` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### 3.1 Rust Tests (`cargo test`)` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### 3.2 TypeScript / Node Integration Tests (`npm test`)` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `### 3.3 TypeScript Compilation & Production Build` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | `## 4. Constraint Compliance` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `# MetaCognition Notebook — v0.6.2 Entity Relationship Consistency Pass Report` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `## 1. Executive Summary` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md`, `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md`, `docs/archive/TEST_REPORT_v0.3.0.md`, `docs/archive/TEST_REPORT_v0.6.2.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md`, `docs/archive/echo-e3-persistent-references-audit.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `### Key Achievements` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `## 2. Guided Field Audit & Taxonomy` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `## 3. Component Architecture: `EntityLinkField`` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `### Key Capabilities` | `README.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `## 4. Test Verification & Results` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `### 1. New Unit & Integration Suite (`tests/v062_entity_links.test.ts`)` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `### 2. Full Test Suite Verification` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `### 3. Rust Backend Verification` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `### 4. Production Build Verification` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | `## 5. Desktop QA Checklist` | `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `# v0.6.2 Relationship Graph, Reciprocal Synchronization & Archive Safety` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Outcome and architecture audit` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Confirmed synchronization root causes` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Canonical mutation and rendering behavior` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Reciprocal rules` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Graph layout and interaction` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Unlink and entity archive safety` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Universe Settings danger zone` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Metadata and compatibility` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Verification results` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Changed files` | `docs/archive/TEST_REPORT_v0.6.0.md`, `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Manual Windows QA still required` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | `## Remaining risks and recommendation` | `docs/archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `# MetaCognition Notebook — v0.6.2 Relationship Integrity & Entity-Linked Attributes Report` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `## 1. Confirmed Root Cause of "Invalid Relationship"` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `### The Diagnostic Trail` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `## 2. Architecture & Implementation Fixes` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `### 2.1 Entity Synchronization & Relationship Validation (`universe.ts`)` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `### 2.2 Entity-Linked Character Affiliations (`CharacterAffiliationSelector.tsx`)` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `### 2.3 Queue Wedging Protection (`App.tsx`)` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `### 2.4 Universe Graph Consistency (`UniverseDashboard.tsx`)` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `## 3. Audit & Classification of Other Guided Fields (Part 4)` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `## 4. Modified & Created Files` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `## 5. Test Verification Results` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `### 5.1 Relationship Integrity Test Suite (`tests/v062_relationships.test.ts`)` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `### 5.2 Full Test Suite Results` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `## 6. Remaining Manual Desktop QA Steps` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | `## 7. Policy Compliance` | `docs/archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `# MetaCognition Notebook — v0.6.2 Save Reliability & Autosave UX Report` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `## 1. Executive Summary & Root Cause Analysis` | `docs/archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md`, `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `### Problem A — Intermittent "Organization not saved"` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `#### Confirmed Root Cause:` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `#### Risk Analysis & Data Safety:` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `### Problem B — Aggressive Autosave vs Manual Save` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `#### Previous Autosave Behavior:` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `#### New Autosave & Manual Save Architecture:` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `## 2. Modified & Created Files` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `## 3. Test Verification Results` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `### 3.1 New Save & Autosave Integration Test Suite (`tests/v062_save_autosave.test.ts`)` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `### 3.2 Full Test Suite Results` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | `## 4. Policy Compliance` | `docs/archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` |
| `docs/acceptance-remediation-beta4.md` | `# v0.8.0-beta.4 acceptance remediation` | `docs/archive/acceptance-remediation-beta4.md` |
| `docs/echo-e3-acceptance-report.md` | `# Echo Library E3: Persistent References & Pronoun Binding — Acceptance & Remediation Report` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 1. Acceptance Matrix` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 2. Tests Executed and Exact Results` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `### Automated Test Suites` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 3. Remediation of Acceptance Findings` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `### Finding 1: Unmounted BookView Autosave Debounce Leak & Parent Navigation Flush` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `### Finding 2: CodeMirror Undo Did Not Re-activate References Detached by Text Edits` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `### Finding 3: Rust Portable Universe Validator Flags `anchor` and `updatedAt`` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 4. Confirmed Behaviors & Guarantees` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 5. Data Integrity Assessment` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 6. House and Universe Isolation Assessment` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 7. Portable Universe and Vault Assessment` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 8. Browser Acceptance Results` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 9. Windows Packaged Acceptance Status & Limitations` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `## 10. Release-Readiness Verdict` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-acceptance-report.md` | `### Final Verdict: **READY FOR RELEASE CANDIDATE (v0.8.0-beta.5)**` | `docs/archive/echo-e3-acceptance-report.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `# Echo E3 — Nested Lore Exploration Architecture Audit` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 1. Executive summary` | `docs/archive/echo-e3-nested-exploration-audit.md`, `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 2. Existing Echo architecture` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Component boundaries` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Settings boundary` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 3. Recognition and preview data flow` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Recognition` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Preview construction` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Safe reuse for preview recognition` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 4. Identity and nested resolution` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Existing identities are different concepts` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Deterministic resolver contract (proposed)` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 5. Privacy/spoiler/House/Universe boundaries` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Current policy, precisely` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Four contexts` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 6. CodeMirror and fallback editor lifecycle` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 7. Interaction design comparison` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Proposed interaction contract` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 8. Recommended architecture` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Derived session and shared services (proposed)` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Storage conclusion` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 9. Performance and cycle handling` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 10. Cross-feature regression risks` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 11. Required product decisions` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 12. Proposed implementation phases` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 13. Automated and Windows acceptance strategy` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### What exists and what was verified` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `### Proposed E3 coverage matrix` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | `## 14. Source references` | `docs/archive/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `# MetaCognition Notebook — Echo Library E3: Persistent References & Pronoun Binding Architecture Audit and Implementation Plan` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 1. Executive Summary` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md`, `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md`, `docs/archive/TEST_REPORT_v0.3.0.md`, `docs/archive/TEST_REPORT_v0.6.2.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md`, `docs/archive/echo-e3-persistent-references-audit.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### Core Audit Findings` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 2. Verified Current Architecture` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 2.1 Editor Lifecycle & Ephemeral Confirmation` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 2.2 Lexical Matching & Candidate Suppression` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 2.3 Save Pipeline & Atomic Storage` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 3. Relevant Source Files and Functions` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 4. Existing Constraints and Invariants` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 5. Persistence Architecture Comparison` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### Comparative Analysis & Verdict` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 6. Recommended Binding Data Model` | `docs/ARCHITECTURE.md`, `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 6.1 TypeScript Interface (`src/components/echo/types.ts`)` | `docs/ARCHITECTURE.md`, `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 6.2 Canonical Frontmatter JSON Representation` | `docs/ARCHITECTURE.md`, `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 7. Reference-Span Edit Tracking Strategy` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 7.1 In-Editor Live Transformations (`echoExtension.ts`)` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 7.2 External Edit Re-Anchoring Algorithm` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 8. Save and Crash-Consistency Strategy` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 8.1 Single-Channel Atomic Persistence` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 8.2 Rapid Navigation & Document Switching` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 9. CodeMirror Integration Plan` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 9.1 Extensions and State Fields` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 9.2 Fallback Textarea Engine Support` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 10. Pronoun UX Recommendation` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 10.1 Interaction Workflow` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 10.2 Pronoun UX Principles` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 11. House & Universe Authorization Model` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 11.1 Scoped Entity Resolution` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 11.2 Handling Unresolved Bindings` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 12. Historical-Context Integration` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 12.1 Milestone Awareness (Phase W4 Integration)` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 13. Portable Universe and Vault Compatibility` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 13.1 Portable Universe Format v1 (`.mcuniverse`)` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Export Behavior` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Import Behavior` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 13.2 Vault Backup and Recovery` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 13.3 Document Lifecycle Operations` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 14. Migration and Backward Compatibility Assessment` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 15. Security and Data-Loss Risks` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 16. Performance Considerations` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 17. Proposed Implementation Phases` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 18. Automated and Windows Acceptance Matrix` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 19. Unresolved Product Decisions` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 20. Clear Go / No-Go Recommendation` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### Verdict: **GO**` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `## 21. Final E3 Implementation Contracts` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 21.1 Exact Persisted Data Model` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### TypeScript Contract (`src/components/echo/types.ts`)` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### JSON Frontmatter Schema Snippet` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 21.2 Offset Coordinate Contract` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 21.3 Undo/Redo Strategy` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### History Integration via `invertedEffects`` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Behavior Across Operations` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 21.4 Save Snapshot Strategy` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Single Coherent Revision Capture` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 21.5 Re-Anchoring and Invalidation Algorithm` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Distinguishing Detached Anchors from Unresolved Targets` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 21.6 Portable Import and Remapping Policy` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Maintaining Compatibility with Portable Universe Format v1` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 21.7 Reference Management UX` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### 1. Entry Points` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### 2. Manage References Drawer Specification` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### 3. Core Management Operations` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 21.8 Required Regression Tests` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Layer 1: CodeMirror Unit Tests (`tests/echo_references_codemirror.test.ts`)` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Layer 2: Persistence & Save Integration Tests (`tests/echo_references_persistence.test.ts`)` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Layer 3: Identity & Boundary Security Tests (`tests/echo_references_isolation.test.ts`)` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `#### Layer 4: Portable Universe & Vault Tests (`tests/echo_references_portable.test.ts`)` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### 21.9 Implementation Readiness Verdict` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-e3-persistent-references-audit.md` | `### Final Verdict: **READY FOR IMPLEMENTATION**` | `docs/archive/echo-e3-persistent-references-audit.md` |
| `docs/echo-nested-exploration-implementation.md` | `# Echo Nested Lore Exploration — implementation and acceptance` | `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/echo-nested-exploration-implementation.md` | `## Implemented behavior` | `docs/archive/TEST_REPORT_v0.3.1.md`, `docs/archive/TEST_REPORT_v0.5.0.md`, `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/echo-nested-exploration-implementation.md` | `## Identity, eligibility and isolation` | `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/echo-nested-exploration-implementation.md` | `## Editor preservation and integration` | `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/echo-nested-exploration-implementation.md` | `## Files` | `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/echo-nested-exploration-implementation.md` | `## Verification` | `docs/archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md`, `docs/archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md`, `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/echo-nested-exploration-implementation.md` | `### Browser acceptance` | `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/echo-nested-exploration-implementation.md` | `### Performance evidence` | `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/echo-nested-exploration-implementation.md` | `## Packaged Windows acceptance — outstanding` | `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/echo-nested-exploration-implementation.md` | `## Deferred capabilities and limitations` | `docs/archive/echo-nested-exploration-implementation.md` |
| `docs/living-entity-states-acceptance-report.md` | `# MetaCognition Notebook — Web of Thought: Living Entity States` | `docs/archive/living-entity-states-acceptance-report.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-acceptance-report.md` | `## Acceptance & Hardening Audit Report` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `## 1. Executive Summary & Verdict` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `### Final Verdict: **FULL GO**` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `## 2. Verified Implementation Behavior` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `## 3. Findings by Severity` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `### Summary of Findings` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `### Detailed Findings` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `#### Finding F-01: In-Situ Relationship Restoration on Inherited Milestones is a No-Op` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `#### Finding F-02: Snapshot Mutations in `HistoricalEntityStatesCard` vs Functional Transforms` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `#### Finding F-03: Natural-Language Sentinel Collision Risk` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `#### Finding F-04: Missing Dedicated Rust Integration Test for Remapped Relationship Changes` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `#### Finding F-05: Empty-String Property Overrides Blocked by UI` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `## 4. Detailed Architectural Assessments` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `### 4.1 Data Integrity Assessment` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `### 4.2 Historical Relationship Assessment` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `### 4.3 Echo E3 Integration Assessment` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `### 4.4 Portable Universe & Vault Durability Assessment` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `## 5. Automated Test Execution Results` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `## 6. Verification Status Matrix` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `## 7. Applied Remediations & Hardening Verification` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-acceptance-report.md` | `## 8. Packaged Windows Desktop Acceptance Checklist` | `docs/archive/living-entity-states-acceptance-report.md` |
| `docs/living-entity-states-architecture-audit.md` | `# MetaCognition Notebook — Web of Thought: Living Entity States` | `docs/archive/living-entity-states-acceptance-report.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## Read-Only Architecture Audit & Implementation Plan` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 1. Executive Summary` | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md`, `docs/archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md`, `docs/archive/TEST_REPORT_v0.3.0.md`, `docs/archive/TEST_REPORT_v0.6.2.md`, `docs/archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md`, `docs/archive/echo-e3-persistent-references-audit.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### The Problem: Static Entity Profiles vs. Evolving Historical Narratives` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### Core Architectural Principle` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 2. Verified Existing Architecture` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 2.1 Web of Thought Data Structure (`thought.rs` & `thought.ts`)` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 2.2 Phase W1–W4 Universe State Engine (`src/utils/stateEngine.ts`)` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 2.3 Existing Canonical Relationships (`src/utils/relationships.ts`)` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 2.4 Existing Echo Lore Integration (`src/utils/echoLore.ts`)` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 3. Source File Evidence Matrix` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 4. Evaluation of State Storage Architectures` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### Detailed Architecture Comparison` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### Architectural Recommendation: Approach C (Hybrid Model)` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 5. Recommended Canonical Data Model` | `docs/ARCHITECTURE.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 5.1 Identity Principles` | `docs/ARCHITECTURE.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 5.2 Property Key Contract` | `docs/ARCHITECTURE.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 5.3 Rust Data Compatibility` | `docs/ARCHITECTURE.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 5.4 Value Clearing Contract` | `docs/ARCHITECTURE.md`, `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 6. Historical State Resolution Algorithm` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 6.1 Formal Resolution Specification` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 6.2 Deterministic Resolver Implementation Contract` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 6.3 Edge-Case Handling Table` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 7. Relationship Evolution Model` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 7.1 The Dilemma of Time-Bounded Relationships` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 7.2 Relationship Evolution Lifecycle` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 7.3 Severance & Termination Contract` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 7.4 Reciprocal Link & Perspective Integrity` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 8. Echo E3 Integration & Historical Inspection` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 8.1 The Invariant: Persistent Binding to Canonical Identity` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 8.2 Runtime Historical Context Injection` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 8.3 Nested Exploration Continuity` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 9. Author-Facing UX Proposal` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 9.1 Guiding Principles` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 9.2 UI Surfaces` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `#### A. Historical States Drawer in Lorebook Studio (`CharacterProfileFields.tsx`)` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `#### B. Living Attributes Tab in State Explorer (`UniverseStateExplorer.tsx`)` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `#### C. Milestone Comparison Modal` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 10. Portability and Recovery Assessment` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 10.1 Portable Universe v1 Compatibility` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `#### Safety Verification` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### 10.2 Vault Backup & Recovery` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 11. Security and Data-Loss Risk Analysis` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 12. Phased Implementation Plan` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 13. Acceptance Test Matrix` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 14. Decisions Requiring Author Approval` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `## 15. Clear GO / NO-GO Verdict` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/living-entity-states-architecture-audit.md` | `### Final Verdict: **GO**` | `docs/archive/living-entity-states-architecture-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `# House, Universe, and Lorebook navigation architecture audit` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 1. Executive summary` | `docs/archive/echo-e3-nested-exploration-audit.md`, `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 2. Current ownership model` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 3. Current navigation and active-Universe state` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 4. Lorebook sidebar data-flow trace` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 5. Entry creation and opening flow` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 6. House/Universe isolation findings` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 7. Cross-feature dependencies` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 8. Comparison of Options A, B, and C` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 9. Recommended design` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 10. Implementation boundaries and risks` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 11. Questions requiring product decisions` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## 12. Suggested implementation phases for a future task` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Source references` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `## Implementation Outcome — Finding #10 (2026-10-30)` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Root cause and controlled state` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Sidebar projection and selector` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Preferences and loading` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Attribution and legacy behavior` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Bounded creation and Book safeguards` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Portable import refresh and guarded navigation` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Files changed and cross-feature boundaries` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Reproduction and validation evidence` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/lorebook-universe-navigation-audit.md` | `### Remaining limits and manual Windows acceptance checklist` | `docs/archive/lorebook-universe-navigation-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `# Architecture Audit & Implementation Plan — Poetry Studio Per-Stanza Emotional Cipher` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## Executive Summary` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### Core Acceptance Invariant` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 1. Existing Poetry Studio & Emotional Cipher Architecture` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 1.1 Component Hierarchy & Data Flow` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 1.2 Current Source Files & Functions` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 1.3 Verified Current Limitations` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 2. Stanza Identification Strategy` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 2.1 Audit of Existing Stanza Parsing` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 2.2 Edge Case Analysis` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 2.3 Recommended Segmentation Contract: Zero Prose Pollution` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 3. Stanza Mapping Architecture: Hybrid Identity Model` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 3.1 Architectural Evaluation of Options` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 3.2 Approved Hybrid Architecture Specification` | `docs/ARCHITECTURE.md`, `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 3.3 Structural Edit Lifecycle & Mutation Semantics` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 4. Mode Switching Semantics & Conflict Resolution` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 4.1 Mode Transition Matrix` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 4.2 Transition Contract: Whole Poem → Per Stanza` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 4.3 Transition Contract: Per Stanza → Whole Poem (Conflict Resolution)` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `#### Conflict Detection Algorithm:` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 5. Manual Cipher Substitution Engine & Word Replacement` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 5.1 Stanza-Scoped Execution Model` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 5.2 Verification of Replacement Contracts` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 6. Data Model, Frontmatter Schema & Backward Compatibility` | `docs/ARCHITECTURE.md`, `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 6.1 TypeScript Schema Definitions` | `docs/ARCHITECTURE.md`, `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 6.2 Backward Compatibility & Zero-Migration Guarantee` | `docs/ARCHITECTURE.md`, `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 7. Author-Facing UX Architecture` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 7.1 Scope Selector in EmotionalCipherModal` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 7.2 In-Studio Visual Indicators (`PoetryStudio.tsx`)` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 8. Comprehensive Testing & Verification Plan` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 8.1 Required Automated Test Cases` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 9. Risk Analysis & Mitigation Matrix` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 10. Phased Implementation Roadmap` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `## 11. Acceptance Matrix & GO / NO-GO Recommendation` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 11.1 Acceptance Criteria Checklist` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | `### 11.2 Recommendation: FULL GO FOR ARCHITECTURE` | `docs/archive/poetry-per-stanza-cipher-architecture-audit.md` |
| `docs/roadmap.md` | `# MetaCognition Notebook — Development Roadmap` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 1. Project Vision` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Core Principles` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 2. Roadmap Status Definitions` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 3. Development Milestones` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `# PART I — ESTABLISHED MILESTONES` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 4. v0.1.0–v0.6.1: Foundation and Creative Infrastructure` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Foundation` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Three Studios` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Reliability Improvements` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Gilded Identity` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Thinking Desk and Writer's Workshop` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### The Vault` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Emotional Cipher` | `docs/ARCHITECTURE.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Web of Thought` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Help Center and Guided Onboarding` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 5. v0.6.2 — The Living Universe` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Objective` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Worldbuilding Organization` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Entity Relationships` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Interactive Relationship Graph` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Persistence and Synchronization` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Archive and Recovery Safety` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Remaining Acceptance Work` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Known Limitations` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Exit Criteria` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 6. v0.7.0 — House of Thoughts (Evolved from Manuscript Tools)` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Objective` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Core Architecture` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Houses` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Studios Within Houses` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Manuscript Tools` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### House Management Capabilities` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### House Registry` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### House-Scoped Document Operations` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Lorebook Universe Ownership` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### House-First Navigation` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### House-First Implementation Phases` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Phase 1 — Ownership Compatibility Foundation` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Phase 2 — Canonical House Registry` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Phase 3A — House-Scoped Operations` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Phase 3B-1 — Safe Single-Document House Moves` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Phase 3B-2 — Coordinated Lorebook Universe Moves` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Phase 4 — House-First Interface` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Manuscript Tools Capabilities` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Manuscript Organization` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Writing History` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Export` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Writer Experience` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Technical Considerations` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Data Ownership and Compatibility` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Persistence and Recovery` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Manuscript Reliability` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Scope Boundaries` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Acceptance Criteria` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### House Organization` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Document and Universe Safety` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Manuscript Tools` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Release Readiness` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Scope Notes` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 7. v0.8.0-beta.4 — The Living Continuity` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Objective` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Core Capabilities in Beta 4` | `docs/ROADMAP.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Implemented Foundation (Phases C1–C4, E0–E2.5)` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Future Candidate: Echo Library E3 — Persistent Explicit References` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### 7.5. Milestone M1 — Writing Atmosphere & In-App Guide Refresh` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Objective` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Implemented Capabilities` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### 7.6. Milestone W0–W4 — Web of Thought Historical State Overhaul` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Objective` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Implemented Capabilities` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### 7.7. Milestone L0–L4 — Portable Universe & Lorebook Publication` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Objective` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Implemented Capabilities` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 8. v0.9.0 — Conversation Archive` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Objective` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Candidate Directions` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Important Boundaries` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Planning Criteria` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 9. v1.0.0 — First Edition` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Objective` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Product Quality Goals` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Data and Compatibility` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Release Readiness` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Scope Control` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `# PART II — FUTURE STUDIO EXPANSIONS` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 10. Philosophy Studio Expansion` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Vision` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Features` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Philosophical Entries` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Argument Workspace` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Concept Connections` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Reflection and Revision` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Reading and Research` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Design Principles` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Initial Implementation Sequence` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Acceptance Criteria` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 11. Notes Studio` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Vision` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Features` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### General Notes` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Organization` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Writing Experience` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Knowledge Connections` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Design Considerations` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Acceptance Criteria` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 12. Essay Studio` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Vision` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Writing Modes` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Essays` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Letters` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Features` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Structure` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Research and References` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Editing and Review` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Letter-Specific Features` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Design Principles` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Acceptance Criteria` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 13. Poetry Studio Expansion` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Vision` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Candidate Improvements` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Writing Experience` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Organization` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Creative Tools & Emotional Cipher Enhancement` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Presentation` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Boundaries` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Acceptance Criteria` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `# PART III — CROSS-STUDIO EXPANSIONS` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 14. Interconnected Writing` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Vision` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Candidate Capabilities` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Technical Requirements` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Risks` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 15. Unified Search and Discovery` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Candidate Features` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Design Principles` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 16. Writing Statistics and Personal Insights` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Candidate Features` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Boundaries` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 17. Import, Export, and Interoperability` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Goals` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Candidate Improvements` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Safety Requirements` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `# PART IV — LOREBOOK LONG-TERM BACKLOG` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 18. Safe Universe Reset and Permanent Deletion` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Motivation` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Proposed Capabilities` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Reset Universe` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Permanent Universe Deletion` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Technical Prerequisites` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Acceptance Criteria` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 19. Additional Worldbuilding Improvements` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Candidate Features` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Worldbuilding Navigation` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Web of Thought Polish & Relationship Exploration` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Timeline Experience` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Continuity Tools` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Location Sketchboard (Proposed Lorebook Expansion)` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `#### Worldbuilding Templates` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Boundaries` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `# PART V — ENGINEERING AND PRODUCT QUALITY` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 20. Reliability and Data Safety` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Priorities` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Engineering Principles` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 21. Performance and Scalability` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Areas to Monitor` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Possible Improvements` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 22. Accessibility and Usability` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Goals` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Testing Priorities` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 23. Documentation and Developer Experience` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Documentation Structure` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Maintenance Rules` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `# PART VI — PRIORITIZATION` | `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 24. Recommended Development Order` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Current Status: In Stabilization` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Immediate Focus` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Established Next Milestones` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `### Future Expansion` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 25. Feature Prioritization Criteria` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 26. Non-Goals and Guardrails` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 27. Definition of Done` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/roadmap.md` | `## 28. Final Direction` | `docs/VISION.md`, `docs/archive/roadmap-long-form.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `# v0.8.0 release-candidate acceptance — remediation and Windows results` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `## 1. RC-01 through RC-05 remediation` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `## 2. Package responsibilities and Portable Universe scope` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `## 3. Files changed in this stabilization pass` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `## 4. Permanent regression coverage` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `## 5. Real round trips and durability evidence` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `## 6. Actual discovery, counts and exit codes` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `## 7. Documentation verification` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `## 8. Final Windows desktop acceptance attempt — RC-06` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `### 8.1 Safe-environment gate` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `### 8.2 Fresh remediated NSIS build evidence` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `### 8.3 Manual setup and evidence protocol` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `### 8.4 Scenario-by-scenario results and manual checklist` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `### 8.5 Defects, limitations and next action` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | `## 9. Final release recommendation after this Windows attempt` | `docs/archive/v0.8.0-release-candidate-acceptance.md` |
