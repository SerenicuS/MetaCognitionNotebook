# MetaCognition Notebook — Product Vision & Long-Term Expansions

Long-term product vision, future studio expansions, cross-studio capabilities, worldbuilding backlog, and prioritization guardrails. For active milestone schedules and implemented scope, see [ROADMAP.md](ROADMAP.md). For current verification and release status, see [STATUS.md](STATUS.md). Full historical milestone narratives are preserved in [archive/roadmap-long-form.md](archive/roadmap-long-form.md).

## Table of Contents

- [1. Project Vision](#1-project-vision)
- [Part II — Future Studio Expansions](#part-ii--future-studio-expansions)
  - [10. Philosophy Studio Expansion](#10-philosophy-studio-expansion)
  - [11. Notes Studio](#11-notes-studio)
  - [12. Essay Studio](#12-essay-studio)
  - [13. Poetry Studio Expansion](#13-poetry-studio-expansion)
- [Part III — Cross-Studio Expansions](#part-iii--cross-studio-expansions)
  - [14. Interconnected Writing](#14-interconnected-writing)
  - [15. Unified Search and Discovery](#15-unified-search-and-discovery)
  - [16. Writing Statistics and Personal Insights](#16-writing-statistics-and-personal-insights)
  - [17. Import, Export, and Interoperability](#17-import-export-and-interoperability)
- [Part IV — Lorebook Long-Term Backlog](#part-iv--lorebook-long-term-backlog)
  - [18. Safe Universe Reset and Permanent Deletion](#18-safe-universe-reset-and-permanent-deletion)
  - [19. Additional Worldbuilding Improvements](#19-additional-worldbuilding-improvements)
- [Part V — Engineering and Product Quality](#part-v--engineering-and-product-quality)
  - [20. Reliability and Data Safety](#20-reliability-and-data-safety)
  - [21. Performance and Scalability](#21-performance-and-scalability)
  - [22. Accessibility and Usability](#22-accessibility-and-usability)
  - [23. Documentation and Developer Experience](#23-documentation-and-developer-experience)
- [Part VI — Prioritization](#part-vi--prioritization)
  - [24. Recommended Development Order](#24-recommended-development-order)
  - [25. Feature Prioritization Criteria](#25-feature-prioritization-criteria)
  - [26. Non-Goals and Guardrails](#26-non-goals-and-guardrails)
  - [27. Definition of Done](#27-definition-of-done)
  - [28. Final Direction](#28-final-direction)

---
## 1. Project Vision

MetaCognition Notebook is a local-first creative writing and thinking environment designed to give different forms of expression their own dedicated workspace.

Rather than treating every idea as an interchangeable note, MetaCognition Notebook organizes writing into specialized studios.

The long-term vision is to provide a unified environment for:

- Poetry and emotional expression
- Philosophy and critical thinking
- Fictional universes and worldbuilding
- Personal notes and research
- Essays, letters, and structured writing
- Creative reflection and idea development
- Long-form manuscript creation
- Personal knowledge and writing archives

The application should remain useful without cloud accounts, subscriptions, or mandatory online services.

### Core Principles

1. **Local-first ownership** — User writing belongs to the user and remains accessible through local files.
2. **Creative specialization** — Different writing forms deserve interfaces designed for their workflows.
3. **Interconnected thinking** — Related ideas, characters, works, and concepts should be connectable without forcing everything into one structure.
4. **Durable information** — Preserve stable identities, historical context, and recoverable data.
5. **Calm design** — Prioritize writing, reading, reflection, and navigation over unnecessary interface complexity.
6. **Transparency** — Clearly distinguish implemented features from experimental or planned functionality.
7. **Sustainable development** — Prefer maintainable systems and safe incremental improvements over feature accumulation.

---

---

## Part II — FUTURE STUDIO EXPANSIONS

The following expansions are desired development directions.

**They do not have finalized version assignments.**

Their implementation order may change after v0.6.2 stabilization and further product design.

---

## 10. Philosophy Studio Expansion

**Status:** Proposed  
**Priority:** High — next major design focus after Lorebook stabilization

### Vision

Transform Philosophy Studio into a dedicated workspace for exploring questions, arguments, contradictions, beliefs, and evolving perspectives.

The goal is to support the process of thinking, not merely the act of typing philosophical essays.

### Proposed Features

#### Philosophical Entries

- Questions and inquiries
- Reflections
- Arguments
- Counterarguments
- Thought experiments
- Personal positions
- Open problems

#### Argument Workspace

- Claims and supporting reasons
- Objections and counterarguments
- Responses and revisions
- Connections between related claims
- Optional visual argument mapping

#### Concept Connections

- Link related philosophical concepts.
- Associate arguments with broader questions.
- Track agreement and disagreement.
- Distinguish references from logical dependencies.

#### Reflection and Revision

- Revisit earlier positions.
- Record changes in interpretation.
- Compare competing explanations.
- Preserve the history of evolving ideas where supported.

#### Reading and Research

- References to books, papers, and other sources
- Notes associated with philosophical concepts
- Quotations with attribution
- Clear distinction between sourced material and personal interpretation

### Design Principles

- Avoid imposing a single philosophical methodology.
- Do not automatically label subjective arguments as objectively true or false.
- Support ambiguity and unresolved questions.
- Keep structured reasoning optional.
- Preserve freeform writing as a first-class workflow.

### Initial Implementation Sequence

1. Audit existing Philosophy Studio behavior.
2. Identify missing workflows.
3. Design entry categories and navigation.
4. Prototype argument and concept linking.
5. Define persistence and compatibility.
6. Implement a small vertical slice.
7. Test with real philosophical writing.
8. Expand only after usability validation.

### Proposed Acceptance Criteria

- [ ] Users can write freely without mandatory argument structures.
- [ ] Structured arguments are easy to create and revise.
- [ ] Related concepts can be navigated.
- [ ] Arguments and counterarguments remain distinguishable.
- [ ] Existing Philosophy documents remain compatible.
- [ ] No unsupported claims of automatic logical correctness are made.

---

## 11. Notes Studio

**Status:** Proposed  
**Version:** Unassigned

### Vision

Provide a flexible home for everyday thinking and information that does not naturally belong in Poetry, Philosophy, or Lorebook.

### Proposed Features

#### General Notes

- Quick notes
- Personal observations
- Research notes
- Meeting or discussion notes
- Learning notes
- Idea fragments
- Reference material

#### Organization

- Folders or collections
- Tags
- Favorites or pinned notes
- Search and filtering
- Recently edited notes
- Related-note links

#### Writing Experience

- Fast note creation
- Lightweight editing
- Minimal mandatory metadata
- Markdown compatibility
- Easy conversion or movement between organizational contexts where safe

#### Knowledge Connections

- Links between notes
- Links to existing studio documents where appropriate
- Backlinks or related-document views
- Clear handling of missing or archived references

### Design Considerations

Notes Studio should not become a duplicate of every specialized studio.

Its strength should be flexibility, low friction, and easy retrieval.

### Proposed Acceptance Criteria

- [ ] Creating a note requires minimal interaction.
- [ ] Notes are searchable and organizable.
- [ ] Links preserve stable identities.
- [ ] Moving or archiving notes does not silently break unrelated content.
- [ ] Existing studios retain their distinct purpose.

---

## 12. Essay Studio

**Status:** Proposed  
**Version:** Unassigned

### Vision

Create a structured writing environment for essays, letters, and other deliberate long-form compositions.

Essay Studio should support both formal writing and personal expression.

### Proposed Writing Modes

#### Essays

- Analytical essays
- Reflective essays
- Argumentative essays
- Personal essays
- Research-oriented writing

#### Letters

- Personal letters
- Open letters
- Reflective letters
- Formal correspondence
- Unsent letters

### Proposed Features

#### Structure

- Title and metadata
- Sections and headings
- Outline navigation
- Draft organization
- Optional writing templates

#### Research and References

- Source notes
- Quotations
- Citation placeholders
- Reference organization
- Links to supporting notes

#### Editing and Review

- Draft status
- Revision history where supported
- Word count and writing statistics
- Focused editing modes
- Export integration with Manuscript Tools

#### Letter-Specific Features

- Optional recipient metadata
- Date and location fields
- Salutation and closing templates
- Personal or formal formatting
- Private drafts

### Design Principles

- Templates must remain optional.
- Do not force every essay into a five-paragraph structure.
- Letters should not require an actual recipient.
- Citation formatting should be accurate before being advertised as automated.
- Avoid duplicating Manuscript Tools functionality unnecessarily.

### Proposed Acceptance Criteria

- [ ] Users can create essays and letters.
- [ ] Structured outlines remain optional.
- [ ] Writing is preserved in canonical storage.
- [ ] Exports reflect the selected document type.
- [ ] Source and citation workflows are clearly documented.
- [ ] Long documents remain practical to edit.

---

## 13. Poetry Studio Expansion

**Status:** Proposed  
**Version:** Unassigned

### Vision

Continue refining Poetry Studio as a focused environment for poetic expression, experimentation, and revisiting earlier work.

### Candidate Improvements

#### Writing Experience

- Improved poetry-focused editing
- Better stanza and line handling
- Optional distraction-free presentation
- Improved navigation across poetry collections

#### Organization

- Collections and sequences
- Themes and tags
- Draft and completed-work organization
- Easier browsing of related poems

#### Creative Tools & Emotional Cipher Enhancement

- **Per-Stanza Manual Ciphering**: Allow writers to customize word substitutions stanza by stanza.
- **Differential Mapping**: Repeated words across different stanzas may receive distinct cipher mappings.
- **Whole-Poem Mode**: Support optional whole-poem ciphering alongside stanza-specific mappings.
- **Content Preservation**: Ensure cipher operations preserve original poem content and backward compatibility with `.mckey` / `.mccipher` files.
- Refinements to Emotional Cipher key management
- Better import/export usability
- Additional optional creative experiments

#### Presentation

- Poetry-oriented export layouts
- Print-friendly formatting
- Collection presentation
- Reading-focused views

### Boundaries

- Do not treat Emotional Cipher as security encryption.
- Preserve exact line breaks and meaningful whitespace.
- Avoid intrusive automatic rewriting.
- Keep creative tools optional.

### Proposed Acceptance Criteria

- [ ] Poetry formatting survives save and export.
- [ ] Existing poems remain compatible.
- [ ] Cipher operations do not silently overwrite originals.
- [ ] Collection navigation remains intuitive.
- [ ] Creative features do not obstruct ordinary writing.

---

## Part III — CROSS-STUDIO EXPANSIONS

## 14. Interconnected Writing

**Status:** Exploratory

### Vision

Allow related content across studios to connect naturally while preserving the identity and purpose of each studio.

### Candidate Capabilities

- Links between notes and philosophical entries
- References from essays to research notes
- Connections between poetry and personal reflections
- Links between Lorebook entities and supporting writing
- Backlinks and related-document discovery
- Stable cross-studio document references

### Technical Requirements

- Stable document identities
- Safe handling of archived or missing targets
- No unnecessary duplication of canonical content
- Clear ownership of documents
- Consistent search and navigation
- Compatibility with existing notebooks

### Risks

Cross-studio linking must not create hidden dependencies that make documents difficult to archive, move, or recover.

---

## 15. Unified Search and Discovery

**Status:** Exploratory

### Candidate Features

- Search across supported studios
- Filters by studio and document type
- Search within a selected Universe or collection
- Recent and frequently accessed writing
- Saved searches where useful
- Related-document discovery
- Optional backlinks

### Design Principles

Search should help users retrieve their own writing without requiring cloud services.

Any automatic classification or recommendation features must be clearly identified and remain optional.

---

## 16. Writing Statistics and Personal Insights

**Status:** Exploratory

### Candidate Features

- Word and character counts
- Writing activity summaries
- Document and collection statistics
- Draft completion tracking
- Writing history visualization
- Optional personal writing goals

### Boundaries

- Avoid turning a reflective writing application into a mandatory productivity tracker.
- Do not interpret writing frequency as emotional or psychological health.
- Keep analytics local where practical.
- Make activity tracking transparent and optional.

---

## 17. Import, Export, and Interoperability

**Status:** Ongoing / Proposed

### Goals

- Preserve readable local source files.
- Improve export quality.
- Support practical document portability.
- Reduce dependency on proprietary formats.
- Maintain recoverable notebook backups.

### Candidate Improvements

- Broader document export support
- Improved Markdown interoperability
- Structured notebook export
- More robust import validation
- Export previews
- Clear format compatibility documentation

### Safety Requirements

- Imports must not silently overwrite existing documents.
- Failed exports must not damage canonical writing.
- Format conversion must preserve as much meaningful content as possible.
- Unsupported content must be reported clearly.

---

## Part IV — LOREBOOK LONG-TERM BACKLOG

## 18. Safe Universe Reset and Permanent Deletion

**Status:** Deferred  
**Priority:** Medium

### Motivation

During testing and worldbuilding experimentation, users may want to completely reset a Universe rather than merely hide it.

Current Universe archiving preserves all content and does not provide a clean reset.

### Proposed Capabilities

#### Reset Universe

- Reset selected worldbuilding content while retaining the Universe identity, if explicitly requested.
- Offer a clear preview of what will be reset.
- Distinguish between resetting relationships, timelines, Books, and documents.
- Require explicit confirmation.

#### Permanent Universe Deletion

- Delete an entire Universe and its owned content only after validated safeguards are implemented.
- Display a complete impact summary.
- Distinguish owned documents from shared or externally referenced content.
- Require typed-name confirmation.
- Require or strongly encourage a verified backup.
- Protect other Universes and the shared planning catalog.

### Technical Prerequisites

- Define exact ownership and deletion boundaries.
- Validate all affected document paths.
- Create a durable operation journal or equivalent recovery mechanism.
- Design interruption and restart behavior.
- Prevent partial deletion from appearing successful.
- Ensure native backend guards match UI rules.
- Test index reconstruction and Vault recovery.
- Test failures at every destructive stage.

### Acceptance Criteria

- [ ] Users can preview the complete deletion scope.
- [ ] Unrelated Universes remain intact.
- [ ] Shared planning data is not accidentally removed.
- [ ] Interrupted operations can be safely recovered or resumed.
- [ ] The application does not falsely report partial deletion as complete.
- [ ] Backup and recovery instructions are clear.
- [ ] Destructive behavior is covered by automated and manual tests.

**Important:** Do not implement hard deletion as a simple cascade of filesystem removals without validated recovery semantics.

---

## 19. Additional Worldbuilding Improvements

**Status:** Exploratory

### Candidate Features

#### Worldbuilding Navigation

- Improved large-Universe navigation
- Favorites and recently accessed entities
- Entity browsing by type
- Better handling of very large lore collections

#### Web of Thought Polish & Relationship Exploration

- **Better Edge Routing**: Improve layout algorithms to minimize line crossings in dense entity clusters.
- **Label Readability**: Enhance collision avoidance and text legibility at low zoom levels.
- **Focused Exploration**: Refine direct-neighbor navigation without changing canonical relationship semantics.
- Additional relationship perspectives
- Better dense-graph readability
- Relationship grouping
- Improved edge-label placement
- Optional graph layout modes
- Relationship-focused navigation

#### Timeline Experience

- Improved chronological navigation
- Better milestone comparison
- Clearer Book versus Universe history views
- Easier inspection of historical entity states

#### Continuity Tools

- Clearer alternate-continuity organization
- Better visibility of Book-specific changes
- Consistency checks where semantics are well defined
- Warnings for missing references

#### Location Sketchboard (Proposed Lorebook Expansion)

- Spatial visual planning and sketching board for worldbuilding locations and regional maps.
- Interactive placement and spatial relationships between Lorebook locations without mandatory geospatial coordinates.
- Connect locations visually to faction territories, milestone events, and chapters.

#### Worldbuilding Templates

- Optional entity templates
- Customizable guided fields
- Reusable worldbuilding structures
- Better support for unconventional fictional settings

### Boundaries

- Avoid turning freeform worldbuilding into mandatory data entry.
- Do not automatically infer fictional facts without user approval.
- Preserve historical relationships and timeline context.
- Do not break existing entity IDs.
- Maintain compatibility with canonical Markdown storage.

---

## Part V — ENGINEERING AND PRODUCT QUALITY

## 20. Reliability and Data Safety

**Status:** Continuous

### Priorities

- Reliable autosave and manual save
- Visible unsaved-state feedback
- Safe navigation and close behavior
- Optimistic revision protection
- Recoverable failed operations
- Backup validation
- Startup indexing and repair
- Clear archive semantics
- Compatibility with older notebooks

### Engineering Principles

1. Canonical writing must not be silently overwritten by stale state.
2. Failed operations must remain visible.
3. Destructive actions must have clear scope and confirmation.
4. Recovery must be tested, not merely described.
5. Automated tests must not be presented as proof of visual usability.
6. New features must preserve existing notebooks whenever possible.

---

## 21. Performance and Scalability

**Status:** Continuous

### Areas to Monitor

- Large notebooks
- Large Lorebook Universes
- Dense relationship graphs
- Long manuscripts
- Search responsiveness
- Startup indexing
- Memory consumption
- Frontend bundle size
- Save-queue responsiveness

### Possible Improvements

- Lazy loading where justified
- Better document virtualization
- Incremental search/index updates
- Graph rendering optimizations
- Code splitting
- Reduced unnecessary component rerenders

Performance work should be guided by measurement rather than premature optimization.

---

## 22. Accessibility and Usability

**Status:** Continuous

### Goals

- Keyboard navigation
- Visible focus indicators
- Readable typography
- Sufficient contrast
- Scalable interfaces
- Clear status messages
- Accessible dialogs
- Usable light and dark themes
- Predictable interaction patterns

### Testing Priorities

- Windows display scaling
- Narrow windows
- Keyboard-only workflows
- Screen-reader labels
- Long document titles
- Dense graph interactions
- Modal focus management
- Error and recovery messages

---

## 23. Documentation and Developer Experience

**Status:** Continuous

### Documentation Structure

- `README.md` — Public introduction, features, setup, and project status
- `SYSTEM_DESIGN.md` — Technical architecture and data model
- `docs/ROADMAP.md` — Established milestones and future development
- `docs/README.md` — Documentation index
- Historical reports — Implementation and verification records
- In-app Help Center — User-facing instructions

### Maintenance Rules

- Update documentation when implemented behavior changes.
- Keep planned features separate from available features.
- Preserve historical reports.
- Verify commands and links.
- Document important limitations.
- Keep architecture descriptions aligned with code.
- Do not claim unperformed testing.
- Do not describe unpublished builds as released products.

---

## Part VI — PRIORITIZATION

## 24. Recommended Development Order

The following order is a planning recommendation, not a commitment to change established version assignments.

### Current Status: In Stabilization

- **Philosophy Studio: Argument Web** — Implemented and verified.
- **v0.7.0 House of Thoughts** — Implemented and verified; manual Windows acceptance pending.
- **v0.8.0-beta.3 Writing Atmosphere & Echo Library Preview** — Implemented and verified (E0–E2.5, M1).
- **v0.8.0-beta.4 The Living Continuity** — Implemented and verified (W0–W4 Web of Thought overhaul, historical state engine, alternate continuities, Echo chapter context, empty-state & state assignment fixes, L0–L4 Portable Universe exchange, safe import planning & recovery, and Lorebook publication).

### Immediate Focus

1. Windows desktop acceptance testing for v0.8.0-beta.4 across installed workflows.
2. Verify Windows NSIS installer packaging (`npm run tauri -- build --bundles nsis`).
3. Resolve any edge-case defects identified during manual desktop testing.

### Established Next Milestones

4. **Echo Library E3** — Design review and technical specification for persistent explicit references.
5. **v0.9.0 Conversation Archive** — Specification and local storage model for AI conversation archives.
6. **v1.0.0 First Edition** — Comprehensive production hardening, final packaging, and public release distribution.

### Future Expansion

7. **Location Sketchboard** — Visual planning board for worldbuilding locations and regional maps.
8. **Notes Studio** — Fast scratchpad and informal note-taking with minimal metadata.
9. **Essay Studio** — Dedicated composition environment for essays and formal correspondence.
10. **Poetry Studio Expansion** — Per-stanza manual Emotional Cipher substitutions and rhyme/meter analysis.
11. **Manuscript Tools Expansion** — EPUB export packaging and draft revision snapshot history.
12. **Safe Universe Reset and Deletion** — Recoverable reset and permanent deletion workflows governed by durable journaling.

This sequence may change based on dependencies, user feedback, and technical feasibility.

---

## 25. Feature Prioritization Criteria

Before committing a major feature, evaluate:

| Criterion | Guiding question |
|---|---|
| User value | Does this improve an actual writing or thinking workflow? |
| Product identity | Does it strengthen the purpose of MetaCognition Notebook? |
| Data safety | Can it preserve and recover user writing? |
| Complexity | Is the maintenance cost justified? |
| Compatibility | Can existing notebooks continue working? |
| Usability | Can users understand the feature without extensive training? |
| Performance | Will it remain practical with larger notebooks? |
| Testability | Can important behavior be verified reliably? |
| Scope | Does it belong in this milestone? |

A feature should not be prioritized solely because it is technically impressive.

---

## 26. Non-Goals and Guardrails

MetaCognition Notebook does not need to become every kind of productivity application.

Unless deliberately reconsidered, the following are not core requirements:

- Mandatory cloud accounts
- Subscription-dependent writing access
- Mandatory AI-generated content
- Automatic publication of private writing
- Social networking features
- Competitive productivity systems
- Forced writing templates
- Destructive migrations without recovery planning
- Replacing all specialized studios with one generic editor

Future AI-assisted functionality, if explored, should be optional, transparent, and designed around user control.

---

## 27. Definition of Done

A feature is not considered complete merely because it compiles.

For substantial development work, completion should include:

- [ ] Feature behavior matches the approved specification.
- [ ] Canonical data ownership is understood.
- [ ] Existing writing remains compatible.
- [ ] Errors and partial failures are handled.
- [ ] Relevant automated tests pass.
- [ ] Manual interaction is reviewed where applicable.
- [ ] Accessibility considerations are evaluated.
- [ ] User-facing guidance is updated.
- [ ] Technical documentation is updated.
- [ ] Known limitations are recorded.
- [ ] Release status is reported accurately.

A successful build is evidence of compilation, not proof of complete acceptance.

---

## 28. Final Direction

MetaCognition Notebook should evolve into a cohesive personal creative environment rather than a collection of disconnected tools.

Poetry should support expression.

Philosophy should support inquiry.

Lorebook should support imagination and worldbuilding.

Notes should support everyday thinking.

Essay Studio should support deliberate composition, including essays and letters.

Future libraries and archives should help users rediscover and preserve their work.

The long-term goal is not to maximize feature count. It is to create a dependable, thoughtfully designed place where ideas can be written, connected, revisited, and developed over time.

---

*This roadmap is a living planning document. Established milestone names are preserved, while proposed and exploratory features remain subject to design, feasibility, and development priorities.*

*Last planning update: October 25, 2026.*
