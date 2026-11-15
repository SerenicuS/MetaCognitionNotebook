# Documentation index

For current behavior, start with the [project overview and development commands](../README.md), [authoritative system architecture](ARCHITECTURE.md), [verification and release status](STATUS.md), [development roadmap](ROADMAP.md), and [long-term product vision](VISION.md). The in-app Help & Guide is the practical manual: 11 chapters, 44 sections, with stable IDs in [manual.ts](../src/help/manual.ts) and view-specific walkthrough text in [onboarding.ts](../src/help/onboarding.ts).

## Current evidence

### Core Project Documentation

| Document | Scope |
| --- | --- |
| [Project Overview (`../README.md`)](../README.md) | Product tour, studios, Echo Library, House of Thoughts, quickstart, build commands, and known limitations |
| [Documentation Index (`README.md`)](README.md) | Complete index of current documentation, reference specifications, and archived records |
| [System Architecture (`ARCHITECTURE.md`)](ARCHITECTURE.md) | Canonical storage, SQLite index, House-first contracts, Lorebook/Web of Thought, Echo Library, Cipher, Vault, Portable Universe, and publication architecture |
| [Verification & Release Status (`STATUS.md`)](STATUS.md) | Single source of truth for automated test counts, build/lint verification, and separate release-gate verdicts (`v0.8.0-beta.4`, `RC-06`, `v0.8.0-beta.5` candidates, `linux-port`) |
| [Development Roadmap (`ROADMAP.md`)](ROADMAP.md) | Milestone states, `v0.7.0` and `v0.8.0-beta.4` phase breakdowns, implemented post-Beta 4 candidates, and planned `v0.9.0`/`v1.0.0` milestones |
| [Product Vision & Long-Term Expansions (`VISION.md`)](VISION.md) | Project vision, core principles, future studio expansions (Philosophy, Notes, Essay, Poetry), cross-studio backlog, and prioritization guardrails |

### Reference Specifications (`docs/reference/`)

| Specification | Scope |
| --- | --- |
| [Portable Universe Format Specification v1 (`reference/PORTABLE_UNIVERSE_FORMAT_V1.md`)](reference/PORTABLE_UNIVERSE_FORMAT_V1.md) | Authoritative byte-level container, manifest schema, payload layout, canonical dependency collection, and safety bounds for `.mcuniverse` archives |
| [Linux Port & Cross-Platform Assessment (`reference/LINUX_PORT_ASSESSMENT.md`)](reference/LINUX_PORT_ASSESSMENT.md) | Fedora KDE Plasma (`x86_64`, WebKitGTK 4.1) port assessment, Phase 1/UI completion notes, remaining Phase 2 items, and CI matrix proposal |

## Historical reports

All point-in-time audits, implementation reports, test reports, and superseded specifications are preserved verbatim in `docs/archive/` with a top banner pointing to current authoritative documents. No historical report is a release approval; consult [ARCHITECTURE.md](ARCHITECTURE.md) for current design contracts and [STATUS.md](STATUS.md) for current verification and acceptance status.

### Archived Architecture Audits & Superseded Specifications (`docs/archive/`)

| Record | Historical Scope |
| --- | --- |
| [House-First Architecture Design](archive/HOUSE_FIRST_ARCHITECTURE_DESIGN.md) | v0.7.0 4-phase specification (normative schemas and invariants integrated verbatim into [ARCHITECTURE.md](ARCHITECTURE.md)) |
| [Long-Form Development Roadmap](archive/roadmap-long-form.md) | Original 1,551-line roadmap (active milestones merged into [ROADMAP.md](ROADMAP.md); Vision & Parts II–VI moved in full to [VISION.md](VISION.md)) |
| [Echo E3 Nested Lore Exploration Audit](archive/echo-e3-nested-exploration-audit.md) | Pre-implementation investigation and design options for nested dossier exploration |
| [Echo E3 Persistent References Audit](archive/echo-e3-persistent-references-audit.md) | Pre-implementation audit and data-model specification for `metadata.echo_references` |
| [Living Entity States Architecture Audit](archive/living-entity-states-architecture-audit.md) | Pre-implementation audit and hybrid state resolution specification for timeline-aware entity states |
| [Poetry Per-Stanza Cipher Architecture Audit](archive/poetry-per-stanza-cipher-architecture-audit.md) | Pre-implementation audit and stanza-identity/scope specification for Emotional Cipher |
| [House, Universe & Lorebook Navigation Audit](archive/lorebook-universe-navigation-audit.md) | Source-code audit and Finding #10 controlled-scope implementation outcome (`2026-10-30`) |
| [Lorebook Studio Architecture & UX Audit](archive/LOREBOOK_ARCHITECTURE_UX_AUDIT.md) | Pre-v0.6.2 Lorebook and Web of Thought usability audit |
| [v0.6.2 Documentation Audit & Synchronization](archive/DOCUMENTATION_AUDIT_v0.6.2.md) | Record of the v0.6.2 documentation and in-app Help synchronization pass (`2026-10-19`) |
| [Stage 1 Documentation Restructure Proposal](archive/DOCS_RESTRUCTURE_PROPOSAL.md) | Stage 1 audit and proposal for the `docs-restructure` reorganization (`2026-11-15`) |
| [Documentation Restructure Preservation Map](archive/RESTRUCTURE_MAP.md) | Complete section-by-section preservation map and verification proof for all 37 original markdown files |

### Archived Acceptance & Implementation Reports (`docs/archive/`)

| Record | Historical Scope |
| --- | --- |
| [v0.8.0 Release-Candidate Acceptance Report](archive/v0.8.0-release-candidate-acceptance.md) | RC-01–RC-05 remediation evidence, 56-file discovery snapshot, and Windows RC-06 attempt (`NO-GO / Blocked`) |
| [Echo E3 Persistent References Acceptance Report](archive/echo-e3-acceptance-report.md) | Acceptance matrix, remediations, and automated/browser verification for Echo E3 pronoun bindings |
| [Echo Nested Lore Exploration Implementation Report](archive/echo-nested-exploration-implementation.md) | Delivered nested dossier behavior, browser harness results, and performance benchmarks |
| [Living Entity States Acceptance & Hardening Report](archive/living-entity-states-acceptance-report.md) | Hardening audit, sentinel escaping (`F-03`), and automated verification for Living Entity States |
| [Beta 4 Narrative Context Acceptance Report](archive/ACCEPTANCE_NARRATIVE_CONTEXT_BETA4.md) | Universe overview, milestone narrative context, and publication integration report (`2026-10-28`) |
| [Beta 4 Relationship Aggregation Acceptance Report](archive/ACCEPTANCE_RELATIONSHIPS_BETA4.md) | Relationship aggregation, priority, and publication acceptance fixes (`2026-10-28`) |
| [Beta 4 Acceptance Remediation Summary](archive/acceptance-remediation-beta4.md) | Root-cause and remediation table for Beta 4 Chronicle focus, empty Book selection, and continuity fixes |

### Archived Milestone Test Reports (`docs/archive/TEST_REPORT_*.md`)

| Record | Milestone / Scope |
| --- | --- |
| [TEST_REPORT_v0.3.0.md](archive/TEST_REPORT_v0.3.0.md) | v0.3.0 — Gilded Identity & Desktop Ergonomics |
| [TEST_REPORT_v0.3.1.md](archive/TEST_REPORT_v0.3.1.md) | v0.3.1 — The Thinking Desk (Philosophy Studio) |
| [TEST_REPORT_v0.4.0.md](archive/TEST_REPORT_v0.4.0.md) | v0.4.0 — The Writer's Workshop (Tags, Favorites, Recent) |
| [TEST_REPORT_v0.5.0.md](archive/TEST_REPORT_v0.5.0.md) | v0.5.0 — The Vault (Initial backup and separate-folder recovery) |
| [TEST_REPORT_v0.5.1.md](archive/TEST_REPORT_v0.5.1.md) | v0.5.1 — The Vault Recovery Polish (Active notebook selection & journal recovery) |
| [TEST_REPORT_v0.5.2.md](archive/TEST_REPORT_v0.5.2.md) | v0.5.2 — The Emotional Cipher (`.mckey`, Key Library, `.mcpoem`/`.mccipher`) |
| [TEST_REPORT_v0.6.0.md](archive/TEST_REPORT_v0.6.0.md) | v0.6.0 — Initial Web of Thought |
| [TEST_REPORT_v0.6.1.md](archive/TEST_REPORT_v0.6.1.md) | v0.6.1 — Initial Help Center & Guided Onboarding (superseded by overhaul) |
| [TEST_REPORT_v0.6.1_HELP_OVERHAUL.md](archive/TEST_REPORT_v0.6.1_HELP_OVERHAUL.md) | v0.6.1 — Help & Guide Documentation Overhaul |
| [TEST_REPORT_v0.6.2.md](archive/TEST_REPORT_v0.6.2.md) | v0.6.2 — The Living Universe initial verification |
| [TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md](archive/TEST_REPORT_v0.6.2_CRITICAL_BUGFIX.md) | v0.6.2 — First-Universe empty-catalog creation fix |
| [TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md](archive/TEST_REPORT_v0.6.2_SAVE_AUTOSAVE.md) | v0.6.2 — Manual save and autosave reliability pass |
| [TEST_REPORT_v0.6.2_RELATIONSHIPS.md](archive/TEST_REPORT_v0.6.2_RELATIONSHIPS.md) | v0.6.2 — Relationship integrity & entity-linked attributes pass |
| [TEST_REPORT_v0.6.2_ENTITY_LINKS.md](archive/TEST_REPORT_v0.6.2_ENTITY_LINKS.md) | v0.6.2 — Entity relationship consistency & `EntityLinkField` pass |
| [TEST_REPORT_v0.6.2_GRAPH_SAFETY.md](archive/TEST_REPORT_v0.6.2_GRAPH_SAFETY.md) | v0.6.2 — Relationship graph, reciprocal synchronization & archive safety |
