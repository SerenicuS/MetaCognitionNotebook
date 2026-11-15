> **Archived / Superseded:** Stage 1 documentation restructure proposal; executed structure is indexed in [../README.md](../README.md).

# Documentation Restructure Proposal (Stage 1 Audit)

**Branch:** `docs-restructure`  
**Date:** 2026-11-15  
**Scope:** Read-only audit of all project documentation (`README.md` and `docs/*.md`). No existing files were moved, edited, renamed, or deleted.

---

## 1. Documentation Inventory

Total project markdown files: **37** (`1` root + `36` in `docs/`), totaling **11,280 lines / 1,035,335 bytes**.  
*(Note: `skills/system/run-workflow/SKILL.md`, 192 lines / 10,331 B, is an untracked agent system skill, not project documentation.)*

> **Working-tree note:** `HOUSE_FIRST_ARCHITECTURE_DESIGN.md`, `SYSTEM_DESIGN.md`, and `roadmap.md` currently show as deleted from repo root and untracked inside `docs/` (`git status -s`).

| File | Lines | Bytes | Purpose (1 line) | Stated Status / Date | Inbound Links / Overlap |
| --- | ---: | ---: | --- | --- | --- |
| `README.md` | 546 | 41,773 | Product overview, feature tour, quickstart, roadmap summary, status, limitations | Prerelease `v0.8.0-beta.4`; undated | Linked by `docs/README.md`, `docs/SYSTEM_DESIGN.md`, `docs/DOCUMENTATION_AUDIT_v0.6.2.md`, `docs/TEST_REPORT_*.md`; overlaps `ROADMAP.md`, `SYSTEM_DESIGN.md` |
| `docs/README.md` | 36 | 3,372 | Documentation index separating current evidence from historical reports | Undated; `v0.8.0-beta.4` | Linked by `README.md`, `docs/SYSTEM_DESIGN.md`, `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md`, `docs/TEST_REPORT_*.md`; omits 14 files in `docs/` |
| `docs/SYSTEM_DESIGN.md` | 808 | 102,473 | Authoritative architecture, storage, IPC, studios, Echo, Vault, Portable Universe, publication | Updated `2026-10-31` (`v0.8.0-beta.4`) | Linked by `README.md`, `docs/README.md`, `docs/DOCUMENTATION_AUDIT_v0.6.2.md`, `docs/TEST_REPORT_*.md`; overlaps `HOUSE_FIRST_*`, `echo-*`, `living-entity-*` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | 424 | 41,866 | House-first architecture spec, `library.json` schema, ownership invariants, 4-phase rollout | `FINAL ARCHITECTURAL SPECIFICATION`, `v0.7.0`, `2026-10-24` | Unlinked in `docs/README.md`; summarized in `docs/SYSTEM_DESIGN.md` |
| `docs/ROADMAP.md` | 199 | 28,332 | Concise milestone state definitions, `v0.7.0`–`v1.0.0` plans, and beta.4/beta.5 breakdown | `v0.8.0-beta.4 (Prerelease / In Acceptance)`; undated | Linked by `README.md`, `docs/README.md`, `docs/SYSTEM_DESIGN.md`, `docs/DOCUMENTATION_AUDIT_v0.6.2.md`, `docs/echo-e3-nested-exploration-audit.md` |
| `docs/roadmap.md` | 1,552 | 61,070 | Long-form product vision, milestone history, and future studio/backlog proposals | `v0.8.0-beta.4`; undated | Unlinked anywhere; **case-collides with `docs/ROADMAP.md` on Windows/macOS** |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | 434 | 22,292 | Byte-level `.mcuniverse` ZIP container, manifest schema, dependency collection, L1 record | Implemented L1 export/inspect (`v0.8.0-beta.4`), `2026-10-28` | Linked by `README.md`, `docs/README.md`, `docs/SYSTEM_DESIGN.md`, `docs/echo-e3-nested-exploration-audit.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | 293 | 24,582 | Read-only Fedora KDE Linux port assessment, blockers, portability, CI matrix | `2026-11-15`, `0.8.0-beta.4` | Unlinked; Phase 1 & icon/WebKitGTK UI work already started on `linux-port` |
| `docs/DOCUMENTATION_AUDIT_v0.6.2.md` | 55 | 9,061 | Record of v0.6.2 documentation/help synchronization pass | `2026-10-19` | Linked by `docs/README.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | 286 | 43,303 | RC-01–RC-05 remediation, test discovery counts, and Windows RC-06 attempt (`NO-GO`) | Updated `2026-10-31`, `0.8.0-beta.4` | Linked by `README.md`, `docs/README.md`, `docs/living-entity-states-acceptance-report.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | 108 | 12,355 | Universe overview and milestone narrative context acceptance report | `2026-10-28`, `0.8.0-beta.4` | Unlinked in `docs/README.md` |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | 85 | 9,659 | Relationship aggregation and publication acceptance fixes report | `2026-10-28`, `0.8.0-beta.4` | Unlinked in `docs/README.md` |
| `docs/acceptance-remediation-beta4.md` | 66 | 12,562 | Table of Beta 4 acceptance findings, root causes, and implemented remediations | Undated; commit `78339833` (`0.8.0-beta.4`) | Linked by `docs/echo-e3-nested-exploration-audit.md` |
| `docs/echo-e3-nested-exploration-audit.md` | 410 | 63,304 | Read-only architecture audit for Echo nested lore exploration | `2026-10-31`, `0.8.0-beta.4` (`a0cbcb2`) | Linked by `docs/SYSTEM_DESIGN.md` |
| `docs/echo-nested-exploration-implementation.md` | 137 | 16,858 | Implementation & browser acceptance report for Echo nested lore exploration | `2026-10-31`, `0.8.0-beta.4` | Linked by `README.md`, `docs/SYSTEM_DESIGN.md`, `docs/ROADMAP.md` |
| `docs/echo-e3-persistent-references-audit.md` | 1,095 | 75,285 | Read-only design audit & implementation plan for Echo E3 persistent references | `2026-10-31`, `v0.8.0-beta.4` | Unlinked in `docs/README.md` |
| `docs/echo-e3-acceptance-report.md` | 213 | 19,630 | Acceptance & remediation report for Echo E3 (`READY FOR RELEASE CANDIDATE v0.8.0-beta.5`) | `2026-10-31`, `0.8.0-beta.4` candidate | Unlinked in `docs/README.md` |
| `docs/living-entity-states-architecture-audit.md` | 687 | 54,023 | Read-only architecture audit & implementation plan for Living Entity States | `2026-10-31`, candidate `v0.9.0` | Unlinked in `docs/README.md` |
| `docs/living-entity-states-acceptance-report.md` | 330 | 28,451 | Acceptance & hardening audit report for Living Entity States (`FULL GO`) | `2026-10-31`, `v0.8.0-beta.4` | Unlinked in `docs/README.md`; links to `v0.8.0-release-candidate-acceptance.md` |
| `docs/lorebook-universe-navigation-audit.md` | 481 | 81,268 | Read-only audit + Finding #10 implementation outcome for House/Universe/Lorebook navigation | `2026-10-30`, `0.8.0-beta.4` | Unlinked in `docs/README.md` |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | 531 | 34,779 | Read-only architecture audit & plan for per-stanza Emotional Cipher | `2026-10-31`, target `v0.8.0` | Unlinked in `docs/README.md` |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | 409 | 35,717 | Pre-v0.6.2 Lorebook Studio & Web of Thought UX/architecture forensic audit | `2026-10-19` (marked historical) | Linked by `docs/README.md`, `docs/TEST_REPORT_v0.6.2.md` |
| `docs/TEST_REPORT_v0.3.0.md` | 271 | 19,698 | v0.3.0 Gilded Identity regression & release readiness report | `2026-10-18` (historical) | Linked by `docs/README.md`, `docs/ROADMAP.md` |
| `docs/TEST_REPORT_v0.3.1.md` | 93 | 9,727 | v0.3.1 The Thinking Desk implementation & verification report | `2026-10-18` (historical) | Linked by `docs/README.md`, `docs/ROADMAP.md` |
| `docs/TEST_REPORT_v0.4.0.md` | 122 | 12,486 | v0.4.0 The Writer's Workshop implementation & verification report | `2026-10-18` (historical) | Linked by `docs/README.md`, `docs/ROADMAP.md` |
| `docs/TEST_REPORT_v0.5.0.md` | 133 | 17,204 | v0.5.0 The Vault implementation & regression report | `2026-10-18` (historical) | Linked by `docs/README.md`, `docs/ROADMAP.md` |
| `docs/TEST_REPORT_v0.5.1.md` | 105 | 16,357 | v0.5.1 The Vault Recovery Polish report | `2026-10-18` (historical) | Linked by `docs/README.md`, `docs/ROADMAP.md`, `docs/TEST_REPORT_v0.5.0.md` |
| `docs/TEST_REPORT_v0.5.2.md` | 115 | 14,068 | v0.5.2 Emotional Cipher release & verification audit report | `2026-10-18` (historical) | Linked by `docs/README.md`, `docs/ROADMAP.md` |
| `docs/TEST_REPORT_v0.6.0.md` | 86 | 15,846 | v0.6.0 Web of Thought implementation & verification report | `2026-10-19` (historical) | Linked by `docs/README.md`, `docs/ROADMAP.md` |
| `docs/TEST_REPORT_v0.6.1.md` | 106 | 14,539 | v0.6.1 initial Help Center & onboarding report (superseded by overhaul) | `2026-10-19` (historical) | Linked by `docs/README.md` |
| `docs/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md` | 153 | 15,256 | v0.6.1 Help & Guide documentation overhaul report | `2026-10-19` (historical) | Linked by `docs/README.md`, `docs/ROADMAP.md`, `docs/SYSTEM_DESIGN.md`, `docs/TEST_REPORT_v0.6.1.md` |
| `docs/TEST_REPORT_v0.6.2.md` | 151 | 10,512 | v0.6.2 The Living Universe initial verification & release report | `2026-10-19` (historical) | Linked by `docs/README.md` |
| `docs/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md` | 138 | 7,631 | v0.6.2 critical bugfix report: cannot create first Universe | `2026-10-19` (historical) | Linked by `docs/README.md` |
| `docs/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md` | 119 | 9,834 | v0.6.2 save reliability & autosave UX report | `2026-10-19` (historical) | Linked by `docs/README.md` |
| `docs/TEST_REPORT_v0.6.2_RELATIONSHIPS.md` | 213 | 15,654 | v0.6.2 relationship integrity & entity-linked attributes report | `2026-10-19` (historical) | Linked by `docs/README.md` |
| `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` | 179 | 11,907 | v0.6.2 entity relationship consistency pass report | `2026-10-19` (historical) | Linked by `docs/README.md` |
| `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` | 148 | 22,601 | v0.6.2 relationship graph, reciprocal sync & archive safety report | `2026-10-19` (historical) | Linked by `docs/README.md`, `docs/DOCUMENTATION_AUDIT_v0.6.2.md`, `docs/TEST_REPORT_v0.6.2_*.md` |

---

## 2. Redundancy Findings

- **Duplicate Roadmaps:**
  - `docs/ROADMAP.md` (`## v0.8.0-beta.4`, `## v0.7.0`, `## Implemented historical milestones`, `## Planned versioned milestones & future candidates`)
  - `docs/roadmap.md` (`## 3. Development Milestones`, `## 4.`–`## 9.`, Parts II–VI)
  - `README.md` (`## Development Roadmap`, `### Future Expansions`)
  All three repeat the same milestone table (`v0.1.0`–`v1.0.0`) and future studio expansions (`Notes Studio`, `Essay Studio`, `EPUB`, `Location Sketchboard`).
- **Overlapping Architecture Specs:**
  - `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` (`## 3`–`## 6`) is largely duplicated/summarized in `docs/SYSTEM_DESIGN.md` (`## House of Thoughts architecture`).
  - `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` (`## Container and bounds`, `## Manifest schema`) overlaps with `docs/SYSTEM_DESIGN.md` (`## Portable Universe system (.mcuniverse)`).
  - Pre-implementation audits (`docs/echo-e3-nested-exploration-audit.md`, `docs/echo-e3-persistent-references-audit.md`, `docs/living-entity-states-architecture-audit.md`, `docs/poetry-per-stanza-cipher-architecture-audit.md`) repeat large sections of existing architecture (`## 2. Verified Existing Architecture` / `## 1. Existing ... Architecture`) already documented in `docs/SYSTEM_DESIGN.md`.
- **Repeated Current-Status & Feature-List Blocks:**
  - `v0.8.0-beta.4` capability lists and Echo E0–E3 clarifications appear in `README.md` (`## Current Development Status`), `docs/ROADMAP.md` (`## v0.8.0-beta.4`, `## Planned versioned milestones & future candidates`), `docs/roadmap.md` (`## 7. v0.8.0-beta.4`), and `docs/SYSTEM_DESIGN.md` (`## Echo Library`, `## Web of Thought`).
- **Scattered Test Counts & Verification Snapshots:**
  - Test counts and pass/fail summaries are repeated across `README.md` (`## Current Development Status`), `docs/ROADMAP.md` (`## v0.7.0`), `docs/roadmap.md` (`## 6.`–`## 7.`), `docs/SYSTEM_DESIGN.md` (`## Echo Library`), `docs/v0.8.0-release-candidate-acceptance.md` (`## 6.`), `docs/echo-e3-acceptance-report.md` (`## 2.`), `docs/living-entity-states-acceptance-report.md` (`## 5.`), `docs/LINUX_PORT_ASSESSMENT.md` (`## 1.`), and all 15 `docs/TEST_REPORT_*.md` files.

---

## 3. Contradictions & Staleness

| Issue | Locations | Classification |
| --- | --- | --- |
| **Echo E3 implemented vs. not implemented (internal self-contradictions)** | `docs/SYSTEM_DESIGN.md` L395 (`Implemented in working tree`) vs. L805 (`Persistent explicit references (E3) are not implemented`); `README.md` L196, L227, L466 (`Implemented in working tree`) vs. L479 (`planned for Milestone E3`); `docs/ROADMAP.md` L117 (`They are not implemented in the current codebase`) vs. L120, L146, L157 (`Implemented in working tree`) | **Verifiable from repo** (`src/utils/echoReconciliation.ts`, `EchoBindingModal.tsx`, `EchoReferencesDrawer.tsx` exist in repo; `L805`, `L479`, and `ROADMAP.md` L117 are stale) |
| **Conflicting release verdicts** | `docs/echo-e3-acceptance-report.md` (`READY FOR RELEASE CANDIDATE (v0.8.0-beta.5)`); `docs/living-entity-states-acceptance-report.md` (`Final Verdict: FULL GO`); `docs/v0.8.0-release-candidate-acceptance.md` (`NO-GO for final v0.8.0 stable`, `RC-06 is BLOCKED`) | **Needs author decision** (clarify whether beta.5 is superseded by RC-06 `NO-GO` or tracks a separate prerelease gate) |
| **Conflicting test counts vs. actual repo** | `README.md` L468 (`644` frontend / `47` suites, `183` Rust); `docs/roadmap.md` L606 (`644`/`47`, `183`); `docs/SYSTEM_DESIGN.md` L325 (`714`); `docs/living-entity-states-acceptance-report.md` (`756`/`48`, `204`); `docs/v0.8.0-release-candidate-acceptance.md` (`815`/`48`, `56` files); `docs/LINUX_PORT_ASSESSMENT.md` (`818`/`48`, `213`). Actual current repo: `59` test files in `tests/`, `823` frontend tests (`48` suites), `216` Rust tests | **Verifiable from repo** (historical reports froze older snapshots; centralizing live counts in `docs/STATUS.md` resolves drift) |
| **`FINAL` doc with `Target` / `Current Scope` / `Phase 2` wording** | `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` L3 (`FINAL ARCHITECTURAL SPECIFICATION — PHASES 1–4 ... COMPLETED`) vs. L264 (`Phase 3/4 Target`), L284 (`Phase 1 ... Current Scope`), L292 (`Stop and report after Phase 1`), L305 (`## 9. Phase 2 Implementation Status`) | **Verifiable from repo** (Phases 1–4 are implemented; `HOUSE_FIRST_*` retains historical phase-plan prose) |
| **In-app Help section count mismatch** | `README.md` L460 (`11 chapters, 43 sections`); `docs/README.md` L3 (`11 chapters, 44 sections`); `src/help/manual.ts` (`55` `{id:'...'}` entries) | **Verifiable from repo** (`src/help/manual.ts` has 55 section IDs) |
| **Case-insensitive filename collision** | `docs/ROADMAP.md` (199 lines) and `docs/roadmap.md` (1,552 lines) coexist in `docs/` | **Needs author decision** (merge into one `docs/ROADMAP.md` and archive/remove `docs/roadmap.md` so Windows/macOS checkouts do not collide) |
| **Stale platform & path references** | `docs/roadmap.md` L9 (`Platform focus: Windows desktop`); `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` has `file:///d:/Jetbrains_IDE_Projects/rustrover/...` links; `README.md`, `docs/README.md`, `scripts/check-documentation.mjs` point to root `SYSTEM_DESIGN.md` after it was moved to `docs/` | **Verifiable from repo** |

---

## 4. Readability & Structural Issues

- **Oversized monolithic files without TOCs:** `docs/roadmap.md` (1,552 lines), `docs/echo-e3-persistent-references-audit.md` (1,095 lines), `docs/SYSTEM_DESIGN.md` (808 lines), `docs/living-entity-states-architecture-audit.md` (687 lines), `README.md` (546 lines), `docs/poetry-per-stanza-cipher-architecture-audit.md` (531 lines) lack tables of contents.
- **Mixed audiences:** `README.md` mixes marketing/user tour with internal beta.4/beta.5 engineering details (`StoryNode.changes`, `metadata.echo_references`, `RC-01–RC-05`). `docs/SYSTEM_DESIGN.md` mixes stable architecture invariants with historical test counts and release caveats.
- **Inconsistent heading hierarchy:** `docs/TEST_REPORT_v0.6.2_ENTITY_LINKS.md` uses `#` headings inside code-like verification summaries (`L124: # tests 271`); `docs/roadmap.md` uses `# PART I`–`# PART VI` alongside `# MetaCognition Notebook`; `docs/living-entity-states-*.md` use two top-level `#` / `##` title lines before `## 1.`.
- **Unindexed documents:** 14 of 36 files in `docs/` are not listed in `docs/README.md`, making it unclear which audits/reports are active vs. superseded.

---

## 5. Proposed Target Structure & File Fates

```text
README.md                         # Concise user/contributor overview, quickstart, build/test commands, links
docs/
  README.md                       # Documentation index (current docs vs. archive)
  ARCHITECTURE.md                 # Stable system design, data model, storage, IPC, invariants (no test counts)
  ROADMAP.md                      # Single unified roadmap & future plans (merges ROADMAP.md + roadmap.md)
  STATUS.md                       # ONLY authoritative place for current test counts, verification & acceptance status
  reference/
    PORTABLE_UNIVERSE_FORMAT_V1.md
    LINUX_PORT_ASSESSMENT.md      # Active until Phase 2 Linux port completes, then archive or fold into ARCHITECTURE
  archive/                        # Historical audits, test reports, superseded design specs (preserved as-is + 1-line note)
    ...
```

### File Fate Table

| Existing File | Fate | Target / Note |
| --- | --- | --- |
| `README.md` | **Keep (trim)** | Keep overview, quickstart, build/test, license; move granular engineering status/counts to `docs/STATUS.md` |
| `docs/README.md` | **Keep (update)** | Index all current docs and `docs/archive/` |
| `docs/SYSTEM_DESIGN.md` | **Merge into `docs/ARCHITECTURE.md` + `docs/archive/`** | Distill stable architecture into `docs/ARCHITECTURE.md`; archive snapshot with top note |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | **Merge into `docs/ARCHITECTURE.md` + `docs/archive/`** | Preserve `library.json` schema, invariants L1–L7, rollback/journal rules in `ARCHITECTURE.md`; archive original |
| `docs/ROADMAP.md` | **Merge into `docs/ROADMAP.md`** | Keep concise structure; fix self-contradicting `Planned` vs. `Implemented` section |
| `docs/roadmap.md` | **Merge into `docs/ROADMAP.md` + `docs/archive/`** | Preserve Part II–VI future studio/backlog vision in `docs/ROADMAP.md`; archive `roadmap.md` (eliminates case collision) |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | **Move to `docs/reference/`** | Move L1 verification record to `docs/STATUS.md` or keep as historical appendix; spec stays in `docs/reference/` |
| `docs/LINUX_PORT_ASSESSMENT.md` | **Move to `docs/reference/`** | Keep accessible during Phase 2 Linux port; move baseline test counts to `docs/STATUS.md` |
| `docs/v0.8.0-release-candidate-acceptance.md` | **Merge status into `docs/STATUS.md` + `docs/archive/`** | Current RC-01–RC-06 status goes to `docs/STATUS.md`; full report preserved in `docs/archive/` |
| `docs/echo-e3-acceptance-report.md` | **Move to `docs/archive/`** | Extract current E3 status/counts into `docs/STATUS.md` |
| `docs/living-entity-states-acceptance-report.md` | **Move to `docs/archive/`** | Extract current Living States status/counts into `docs/STATUS.md` |
| `docs/echo-nested-exploration-implementation.md` | **Move to `docs/archive/`** | Extract browser acceptance summary into `docs/STATUS.md` |
| `docs/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md` | **Move to `docs/archive/`** | Preserve acceptance record |
| `docs/ACCEPTANCE_RELATIONSHIPS_BETA4.md` | **Move to `docs/archive/`** | Preserve acceptance record |
| `docs/acceptance-remediation-beta4.md` | **Move to `docs/archive/`** | Preserve remediation record |
| `docs/echo-e3-nested-exploration-audit.md` | **Move to `docs/archive/`** | Historical pre-implementation audit |
| `docs/echo-e3-persistent-references-audit.md` | **Move to `docs/archive/`** | Historical pre-implementation audit (any unique frontmatter schema invariants preserved in `ARCHITECTURE.md`) |
| `docs/living-entity-states-architecture-audit.md` | **Move to `docs/archive/`** | Historical pre-implementation audit (sentinel/clearing contract preserved in `ARCHITECTURE.md`) |
| `docs/lorebook-universe-navigation-audit.md` | **Move to `docs/archive/`** | Historical audit + Finding #10 record |
| `docs/poetry-per-stanza-cipher-architecture-audit.md` | **Move to `docs/archive/`** | Historical pre-implementation audit (stanza ID/recovery contract preserved in `ARCHITECTURE.md`) |
| `docs/LOREBOOK_ARCHITECTURE_UX_AUDIT.md` | **Move to `docs/archive/`** | Already marked historical |
| `docs/DOCUMENTATION_AUDIT_v0.6.2.md` | **Move to `docs/archive/`** | Historical v0.6.2 doc audit |
| `docs/TEST_REPORT_v0.3.0.md` .. `docs/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md` (15 files) | **Move to `docs/archive/`** | Preserved verbatim with 1-line archive header pointing to `docs/STATUS.md` and `docs/ARCHITECTURE.md` |

---

## 6. Content-Preservation Map

| Source File | Section(s) | Destination in Target Structure |
| --- | --- | --- |
| `README.md` | Welcome, Demo, Studios, Echo, House, Vault, Package Formats, Getting Started, Built With, AI-Assisted Dev, License | `README.md` (kept) |
| `README.md` | Development Roadmap, Future Expansions | Link to `docs/ROADMAP.md` (exact duplicate of `docs/ROADMAP.md` summary dropped after linking) |
| `README.md` | Current Development Status, Known Limitations | `docs/STATUS.md` (status/counts) + `docs/ARCHITECTURE.md` (engineering limits); `README.md` keeps 3-line summary + link |
| `docs/SYSTEM_DESIGN.md` | Architecture & boundaries, Canonical storage & SQLite, House architecture, Lorebook/Web of Thought, Echo, Writing Atmosphere, In-App Help, Studios & Cipher, Vault, Portable Universe, Publication, Operational limits | `docs/ARCHITECTURE.md` |
| `docs/SYSTEM_DESIGN.md` | Historical test counts in Echo (`L325`) & Help (`L793`) | `docs/STATUS.md` / `docs/archive/` |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `§1`–`§6` (`library.json` schema, invariants L1–L7, frontmatter ownership, SQLite rollback rules, move journal) | `docs/ARCHITECTURE.md` (House of Thoughts & Invariants section) |
| `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` | `§7`–`§9` (Phased rollout plan & Phase 2/4 verification snapshots) | `docs/archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` |
| `docs/ROADMAP.md` | Milestone states, `v0.7.0`–`v1.0.0`, Future candidates (with E3/Living States/Per-Stanza moved out of "not implemented") | `docs/ROADMAP.md` |
| `docs/roadmap.md` | `§1` Project Vision & Core Principles; Parts II–VI (Future Studio Expansions, Cross-Studio, Long-term Backlog, Quality/Non-Goals/DoD) | `docs/ROADMAP.md` |
| `docs/roadmap.md` | `§2`–`§9` (Milestone status tables & v0.1.0–v0.8.0-beta.4 summaries duplicating `ROADMAP.md`) | `docs/archive/roadmap.md` (exact duplicate status blocks superseded by `docs/ROADMAP.md` & `docs/STATUS.md`) |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `Implementation and APIs` through `Consequences for L2` | `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/PORTABLE_UNIVERSE_FORMAT_V1.md` | `L1 verification record — 2026-10-28` | `docs/STATUS.md` (summary) + retained in `docs/reference/PORTABLE_UNIVERSE_FORMAT_V1.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `§2`–`§8` (Issue list, Audit, Portability, Packaging, CI Matrix, Tests needed, Unverified runtime) | `docs/reference/LINUX_PORT_ASSESSMENT.md` |
| `docs/LINUX_PORT_ASSESSMENT.md` | `§1` Baseline Verification Results | `docs/STATUS.md` (with note that Phase 1 + icon/WebKitGTK UI commits followed) |
| `docs/v0.8.0-release-candidate-acceptance.md` | `§1`–`§9` (RC-01–RC-06 status, counts, Windows NSIS attempt, `NO-GO` verdict) | Summary in `docs/STATUS.md`; full report in `docs/archive/v0.8.0-release-candidate-acceptance.md` |
| `docs/echo-e3-persistent-references-audit.md`, `docs/living-entity-states-architecture-audit.md`, `docs/poetry-per-stanza-cipher-architecture-audit.md` | Canonical data-model invariants (`metadata.echo_references`, `__LIVING_STATE_CLEARED__` / `\\` escaping, stanza ID / `recovery-version-1` contract) | Verified & preserved in `docs/ARCHITECTURE.md`; full audits in `docs/archive/` |
| All other audits, acceptance reports, `DOCUMENTATION_AUDIT_v0.6.2.md`, and 15 `TEST_REPORT_*.md` files | All sections | Preserved intact in `docs/archive/` with a 1-line archive header; current verification/acceptance state summarized in `docs/STATUS.md` |

---

## 7. Breakage & Reference Inventory

Search across `src/`, `src-tauri/`, `tests/`, `scripts/`, `package.json`, `.github/`, `README.md`, and `docs/` found **zero** doc-path references in `src/`, `src-tauri/`, `tests/`, `package.json`, or `.github/` (in-app help lives in `src/help/manual.ts` and `src/help/onboarding.ts`, independent of `docs/`).

Places that **will break** when files move unless updated:
1. **`scripts/check-documentation.mjs`**:
   - Lines 9–10: hardcodes `'SYSTEM_DESIGN.md'` at repo root and only reads top-level `docs/*.md` (would miss `docs/reference/` and `docs/archive/`).
   - Lines 54–56: hardcodes `['README.md', 'SYSTEM_DESIGN.md', 'docs/ROADMAP.md']` for version-string assertion.
   - Line 26: rejects `file:///` URIs (currently triggered by `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md` once scanned).
2. **`README.md`**: local links to `SYSTEM_DESIGN.md`, `docs/echo-nested-exploration-implementation.md`, `docs/v0.8.0-release-candidate-acceptance.md`, `docs/PORTABLE_UNIVERSE_FORMAT_V1.md`, `docs/ROADMAP.md`, `docs/README.md`.
3. **`docs/README.md`**: relative links to `../SYSTEM_DESIGN.md`, `PORTABLE_UNIVERSE_FORMAT_V1.md`, `v0.8.0-release-candidate-acceptance.md`, `DOCUMENTATION_AUDIT_v0.6.2.md`, `LOREBOOK_ARCHITECTURE_UX_AUDIT.md`, and all 15 `TEST_REPORT_*.md` files.
4. **Cross-doc links inside `docs/`**:
   - `docs/SYSTEM_DESIGN.md` links to `docs/echo-e3-nested-exploration-audit.md`, `docs/echo-nested-exploration-implementation.md`, `docs/PORTABLE_UNIVERSE_FORMAT_V1.md`, `docs/ROADMAP.md`, `docs/README.md`.
   - `docs/ROADMAP.md` links to `echo-nested-exploration-implementation.md` and 8 `TEST_REPORT_*.md` files.
   - `docs/echo-e3-nested-exploration-audit.md` links to `PORTABLE_UNIVERSE_FORMAT_V1.md` and `acceptance-remediation-beta4.md`.
   - `docs/living-entity-states-acceptance-report.md` links to `v0.8.0-release-candidate-acceptance.md`.
   - `docs/DOCUMENTATION_AUDIT_v0.6.2.md` and `docs/TEST_REPORT_*.md` link to `../SYSTEM_DESIGN.md`, `README.md`, `TEST_REPORT_v0.6.2_GRAPH_SAFETY.md`, `LOREBOOK_ARCHITECTURE_UX_AUDIT.md`.
5. **External/ephemeral links in `docs/v0.8.0-release-candidate-acceptance.md`**: 27 links to `../scratch/rc-acceptance/...` (will break if `scratch/` is cleaned or moved).
6. **Machine-specific links in `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md`**: 12 `../../...` links (need conversion to repo-relative links if kept in `docs/`).

---

## 8. Proposed Documentation Style Guide

- **Heading hierarchy:** One `# Title` per document; major sections use `##`; subsections `###`. Never use `#` for command output or log lines inside prose. Documents >250 lines include a short TOC after the metadata block.
- **Standard status labels:**
  - `Planned` — designed or proposed; not yet in codebase.
  - `Implemented (Unverified)` — code exists; automated/manual verification incomplete.
  - `Verified (Automated)` — automated tests/lints/builds pass; native desktop acceptance pending.
  - `Pending Acceptance` — awaiting manual OS/packaged desktop verification.
  - `Accepted / Released` — native acceptance passed and tagged/released.
  - `Archived / Superseded` — historical record; top line links to current authoritative doc.
- **Single source for dates & counts:** Automated test counts, clippy/build results, and RC/platform acceptance status live **only** in `docs/STATUS.md` (with explicit run date, OS, and commit/branch). `README.md`, `docs/ARCHITECTURE.md`, and `docs/ROADMAP.md` link to `docs/STATUS.md` instead of repeating counts.
- **Link hygiene:** Repo-relative markdown links only (`../src/...`, `reference/...`); zero `file:///` URIs.

---

## 9. Questions Before Stage 2

1. **Uncommitted root-to-`docs/` moves:** Should Stage 2 commit the already-moved `docs/SYSTEM_DESIGN.md`, `docs/HOUSE_FIRST_ARCHITECTURE_DESIGN.md`, and `docs/roadmap.md` into the new `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, and `docs/archive/` layout directly?
2. **Release-verdict framing in `docs/STATUS.md`:** `echo-e3-acceptance-report.md` says `READY FOR RELEASE CANDIDATE (v0.8.0-beta.5)` while `v0.8.0-release-candidate-acceptance.md` says `NO-GO for final v0.8.0 stable` (`RC-06 BLOCKED`). How should `docs/STATUS.md` state the current release status (e.g., `0.8.0-beta.4` baseline, `v0.8.0` stable `NO-GO / RC-06 Blocked`, Linux port in progress on `linux-port`)?
3. **Long-term future studios (`docs/roadmap.md` Parts II–VI):** Should the detailed future studio proposals (Philosophy/Poetry expansions, Notes Studio, Essay Studio) be merged into `docs/ROADMAP.md` in full, or summarized in `docs/ROADMAP.md` with the full text kept in `docs/archive/roadmap.md`?
4. **Scope of `scripts/check-documentation.mjs` update:** Should Stage 2 update `scripts/check-documentation.mjs` to recursively check `docs/reference/` and `docs/archive/`, fix the `SYSTEM_DESIGN.md` → `docs/ARCHITECTURE.md` version check, and fix the `file:///` links in archived `HOUSE_FIRST_ARCHITECTURE_DESIGN.md`?
5. **`scratch/rc-acceptance/` links in `docs/v0.8.0-release-candidate-acceptance.md`:** When archiving `v0.8.0-release-candidate-acceptance.md`, should its 27 `../scratch/...` links be left as-is (historical) or converted to plain text paths so `check-documentation.mjs` passes even if `scratch/` is deleted later?
