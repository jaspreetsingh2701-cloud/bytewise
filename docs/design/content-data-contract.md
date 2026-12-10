---
title: Bytewise content data contract and mock-first strategy
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise content data contract and mock-first strategy

## 1. Purpose

Define how Bytewise can begin with representative mock learning content while preserving a clear migration path to database-backed retrieval.

This document records a proposed architectural requirement. It does not select a database, backend framework, validation library, content format or hosting provider. Those choices belong to later architecture and technology evaluation.

## 2. Core principle

**Application features depend on stable content contracts, not on the storage mechanism.**

The initial experience may read local mock data. A later implementation may retrieve the same logical content from an API backed by a database. The question page, category navigation, search and learner-facing components should not need to know which source supplied the content.

The contract is the boundary. Mock files and database records are adapters behind that boundary.

## 3. Proposed evolution

### Initial phase: mock-backed content

- Define versioned, typed content contracts before creating substantial mock content.
- Store realistic synthetic Java questions, topics, lessons and related content in structured mock data.
- Validate mock records against the contracts during development and CI.
- Access mock data through repository interfaces rather than importing JSON directly into UI components.
- Include representative cases: optional sections, code examples, related content, long explanations, draft/published states and missing optional metadata.

### Later phase: database-backed content

- Design database tables and relationships from the approved content model.
- Map database records to the same application-facing contracts in a repository/API adapter.
- Import approved mock content using a repeatable, idempotent migration/import process.
- Replace the mock repository implementation with the database-backed implementation through configuration or dependency wiring.
- Preserve stable content identifiers and slugs so links, references and learner state remain consistent.
- Keep UI-facing contracts stable where practical; introduce an explicit contract version/change when a genuine product requirement requires a breaking change.

The goal is to avoid unnecessary UI rewrites, not to claim that database migration requires no mapping, migration scripts or data cleanup.

## 4. Contract ownership and boundaries

The eventual design should distinguish:

1. **Content domain contracts:** technology, subject, category, topic, question, learning path, stage/module, lesson, exercise/assignment and resource.
2. **Content repository contracts:** operations the application needs, such as retrieving a published question by slug, listing questions in a curated collection, finding related content and searching supported content types.
3. **Transport/API contracts:** request, response, pagination, filtering and error shapes exposed across a network boundary, if an API is adopted.
4. **Persistence model:** database-specific tables, columns, indexes, constraints and migrations.

These models may map to one another, but they are not automatically identical. Do not leak database row shapes or provider-specific SDK objects into UI components.

## 5. Initial content entities to model

The following are candidate entities for design, not a finalized schema:

| Entity | Responsibility |
|---|---|
| Technology | Top-level technology/course identity, such as Java |
| Subject | Optional major discipline grouping |
| Category | Curated browse grouping |
| Topic | Reusable concept or area of study |
| Question | Question-led learning resource |
| Learning path | Ordered practical curriculum |
| Stage/module | Curriculum grouping |
| Lesson | Instructional unit |
| Exercise/assignment | Practical task with acceptance criteria |
| Resource | Curated reference or external learning material |
| Content relationship | Typed relationship between related content items |

Learner-specific data such as bookmarks, completion state, activity events and plan enrollment should be modeled separately from published content. This avoids mixing personal state into shared question records.

## 6. Contract design requirements

- Use stable identifiers that do not depend on titles or array positions.
- Use human-readable slugs for public routes where appropriate; define uniqueness and change behavior.
- Represent relationships by identifiers or typed references, not copied titles.
- Define required versus optional fields and controlled vocabularies.
- Define difficulty levels and estimated-time semantics consistently.
- Represent rich content using an explicitly defined, validated structure; do not allow arbitrary UI component names or executable code in content records.
- Store code examples with language and optional version/caption metadata.
- Support optional sections without forcing empty headings into rendered pages.
- Represent references with enough metadata to identify source, URL and relevant version/review context.
- Define publication state and visibility rules. Public queries must return only content approved for public visibility.
- Include created/updated metadata and content review/version context where useful.
- Define deletion/archive behavior before destructive lifecycle operations are implemented.
- Define pagination and deterministic ordering for collections; do not depend on unspecified database return order.
- Keep learner progress/bookmarks/activity separate and refer to stable content IDs.
- Validate external data at repository/API boundaries, not only at authoring time.

## 7. Repository abstraction

The application should consume focused repository operations rather than know about storage details. Candidate operations include:

- Retrieve a published question by slug.
- List questions for a selected curated collection in a stable order.
- Retrieve a topic/category and its linked content.
- Retrieve a lesson and its exercises.
- Retrieve related questions/lessons.
- Search supported published content.
- Retrieve a roadmap or learning plan.

Exact interfaces, query capabilities, pagination and error types will be defined after information architecture and content relationships are approved.

The mock repository should implement the same interface expected of a future database-backed adapter. UI components should not branch on whether data is mocked or remote.

## 8. Mock data quality and validation

Mock data should be representative, internally consistent and clearly synthetic.

At minimum, the initial fixture set should cover:
- Several Java questions across more than one difficulty level.
- Questions with and without code examples.
- Questions with optional sections and follow-up questions.
- A topic/category collection with explicit ordering.
- Related question and lesson links.
- A short and a long question page.
- Published and draft records, with draft visibility restricted to admin preview contexts.
- Lessons and exercises linked to relevant questions.
- Invalid fixtures for contract-validation tests where appropriate.

Mock data must not become an undocumented second source of truth. The contract definitions are authoritative; fixtures are sample records conforming to them.

## 9. Migration and compatibility expectations

Before database integration:
- Approve the logical content model and relationship cardinalities.
- Define ID/slug generation and immutability rules.
- Define content format serialization and rendering compatibility.
- Define uniqueness, referential integrity and deletion/archive rules.
- Define a repeatable import process with validation and useful error reporting.
- Test that imported records produce equivalent application-facing content to the mock repository.
- Plan rollback and reconciliation for failed or partial imports.
- Keep learner-state migration separate from public content import.

A database migration is not complete merely because records have been inserted. Referential integrity, publication visibility, ordering, rendering and related-content behavior must be verified.

## 10. Explicit non-decisions

This document does not decide:
- PostgreSQL, Supabase or another database/provider.
- Whether the initial mock data is JSON, TypeScript objects or another file format.
- Zod or another schema-validation library.
- REST, GraphQL or another API style.
- Server-side rendering, static generation, revalidation or client fetching strategy.
- The final entity fields, cardinalities, indexes or database normalization.
- The content authoring editor or rich-text storage format.
- Whether the first database-backed phase uses a managed backend or a custom API.

These are later architecture and technology decisions and must be evaluated with cost, security, maintainability, portability and operational trade-offs.

## 11. Acceptance criteria for the future implementation

The mock-first design will be considered successfully implemented only when:
- All mock content validates against the approved contracts.
- UI features access content through repository interfaces.
- No learner-facing UI imports mock fixtures directly.
- Mock and database adapters return equivalent application-facing contract shapes for the same test cases.
- Public retrieval excludes drafts and archived/unpublished content.
- Ordering and relationships are deterministic and validated.
- A repeatable import process reports invalid records and does not silently create partial, inconsistent content.
- Content changes do not require UI component changes unless the content contract itself has intentionally changed.

## 12. Review and approval

Review this strategy alongside the information architecture and content standards. The detailed content model and repository interfaces should be designed only after taxonomy and content relationships are agreed.

Approval of this document records the intended migration strategy; it does not authorize application scaffolding or database selection.
