---
title: Bytewise logical content contract and mock-first strategy
status: Proposed
version: 0.2
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise logical content contract and mock-first strategy

## 1. Purpose and status

Define a storage-independent logical contract for Bytewise learning content. The contract should support the Java question-led and practical-learning experiences first, then additional technologies such as Python, React and Angular without requiring technology-specific UI structures.

This document brings together the existing taxonomy, content standards and Java content exemplars. It describes the shape and behavior content must support; it is not a database schema, API specification, serialization decision or implementation authorization.

All entity names, fields and rules below remain Proposed until reviewed and approved.

## 2. Core principles

1. **One logical contract, multiple possible sources.** UI and application services consume validated domain content, not raw mock files or database rows.
2. **Content is data, presentation is application behavior.** Content may describe supported blocks and metadata, but must not execute code or choose arbitrary application components.
3. **Author once, reuse by reference.** Categories, learning paths and related pages reference canonical content; they do not duplicate it.
4. **Separate shared content from personal learning state.** Completion, bookmarks, activity and enrollment belong to the learner, not the shared question or lesson.
5. **Validate at boundaries.** Authoring, mock loading, import and remote retrieval must reject or report invalid content.
6. **Publish deliberately.** Public discovery and search expose only published content; drafts and previews require authorization.
7. **Preserve identity.** Stable IDs and explicit slug-change behavior protect links, relationships and learner history.
8. **Keep the first release proportionate.** The contract should support the real product needs without forcing every content type or optional section into every record.

## 3. Contract layers and ownership

Keep these layers conceptually separate:

| Layer | Responsibility | Must not contain |
|---|---|---|
| Content domain contract | Technology-neutral logical shape of authored learning content | Database-specific columns or provider SDK objects |
| Content presentation model | Supported rich-text/block types and rendering semantics | Executable scripts or arbitrary component names |
| Repository contract | Application operations for retrieving and searching content | UI layout decisions or database query syntax |
| Transport contract | Network request/response, pagination and error representation, if an API is used | Persistence-only details |
| Persistence model | Database-specific storage, constraints, indexes and migrations | UI component implementation |
| Learner-state contract | Per-learner progress, bookmarks, activity and enrollment | Mutable fields embedded in shared content |

A layer may map to another, but the shapes should not be assumed identical. The UI should receive a stable application-facing model.

## 4. Logical content inventory

The proposed domain includes:

| Entity | Purpose | Notes |
|---|---|---|
| Technology | Course domain such as Java | Supports multiple technologies |
| Subject | Optional broad grouping within a technology | Never a mandatory taxonomy level |
| Topic | Canonical reusable concept | One owning technology; optional subject |
| Category | Curated, ordered discovery collection | May contain questions and other supported content types |
| Question | Question-led learning resource | One primary topic; optional secondary topics |
| LearningPath | Ordered practical curriculum | Belongs to one technology |
| Stage | Optional major curriculum milestone | Retain only if it adds useful grouping |
| Module | Cohesive curriculum grouping | Stage/Module distinction remains open |
| Lesson | Instructional unit | May cover multiple topics |
| Exercise | Practical task attached to a lesson or module | Includes testable acceptance criteria |
| Resource | Curated reference or supporting material | May be linked to multiple content items |
| ContentRelationship | Typed cross-link between canonical content items | Avoid opaque, untyped ID lists |
| ContentRevision | Authored revision and publication history | Detailed retention policy remains open |

### 4.1 Taxonomy and collection rules

- A Topic describes the concept being taught; a Category is an editorially curated collection.
- A Technology owns its Topics, Categories and Learning Paths.
- A Subject is optional and belongs to one Technology.
- A Question belongs to one Technology and has exactly one primary Topic; additional Topics are optional.
- A content item may appear in multiple Categories. Its order is defined by each category entry, not globally on the item.
- Learning paths contain explicitly ordered curriculum entries. Reusable lessons may be referenced from more than one context where appropriate.
- A Category or LearningPath references content by stable ID; it does not embed a second copy of the content body.
- Whether both Stage and Module are needed must be settled against the Java course before the curriculum contract is frozen.

## 5. Shared metadata

The following metadata is proposed as a common baseline. Fields may be required or optional depending on content type.

| Field | Meaning | Contract rule |
|---|---|---|
| id | Stable internal identity | Required, immutable, opaque; not derived from title or array position |
| type | Content discriminator | Required controlled value, e.g. question or lesson |
| technologyId | Owning technology | Required for technology-scoped content |
| title | Display title | Required, human-readable |
| slug | Public route segment | Required for publicly addressable content; uniqueness scope to be decided |
| summary | Short discovery description | Recommended for list/search surfaces |
| status | Editorial lifecycle state | Controlled value; see lifecycle section |
| difficulty | Learner difficulty | Controlled scale; meaning must be documented |
| estimatedReadingMinutes | Reading-only estimate | Optional positive integer; not combined with hands-on time |
| estimatedHandsOnMinutes | Practical effort estimate | Optional positive integer |
| prerequisites | Required prior knowledge/content | Stable references; not free-form copied titles |
| objectives | Observable learning outcomes | Ordered list of concise outcomes |
| primaryTopicId | Canonical main topic | Required for a Question; other types may use topic links |
| topicIds | Additional topic associations | Optional; deduplicated references |
| tags | Search/discovery terms | Optional; normalized and curated |
| versionContext | Relevant language/runtime/framework versions | Optional but required when behavior is version-sensitive |
| author/editor metadata | Accountability | Identity and timestamps; exact user model remains open |
| createdAt / updatedAt | Lifecycle timestamps | System-managed; UTC representation at implementation boundary |
| lastReviewedAt | Last technical/editorial review | Recommended for published technical content |
| references | Supporting sources | Structured references, not bare unlabelled URLs |

Avoid copying derived values such as category titles, topic names or technology labels into every content record unless a later search/indexing requirement justifies a denormalized projection.

## 6. Content types and their required shape

### 6.1 Question

A Question is a focused question-led learning resource. Proposed required content:
- A clear question/problem statement.
- A short answer or orientation.
- A detailed explanation that teaches the mental model.
- Learning objectives.
- Primary Topic and owning Technology.
- Editorial metadata and publication state.

Optional structured sections may include:
- Prerequisites.
- Internal working or execution flow.
- Diagrams.
- Code examples.
- Expected output and walkthrough.
- Testing and validation.
- Edge cases.
- Common mistakes and misconceptions.
- Best practices and trade-offs.
- Performance, security or operational considerations.
- Real-world relevance.
- Follow-up questions.
- Summary/revision notes.
- Related content and references.

Do not require every section on every question. A section is included only when it adds learning value; absent sections are omitted rather than represented as empty headings.

### 6.2 Lesson

A Lesson is an instructional unit in the practical learning path. Proposed required content:
- Purpose and learner-facing explanation.
- Learning objectives.
- Technology and relevant version context.
- Ordered content sections.
- Prerequisites where applicable.
- At least one meaningful learning activity or explicit explanation of why the lesson is conceptual-only.
- Related Exercises and content links.

A lesson may include concepts, worked examples, code, diagrams, checks for understanding, implementation walkthroughs and references.

### 6.3 Exercise / assignment

An Exercise is a practical task, not merely a reading page. It should define:
- Scenario and objective.
- Prerequisites and starter context.
- Requirements and constraints.
- Ordered acceptance criteria that can be checked.
- Suggested validation approach, including tests where relevant.
- Extension challenges where useful.
- Common pitfalls or hints when pedagogically appropriate.
- Expected deliverables or evidence, if the task requires them.

An exercise must not imply that Bytewise executes learner code unless a future product decision explicitly adds that capability. The initial learning experience can describe local execution and testing instructions.

### 6.4 Category and ordered entries

A Category contains metadata (title, description, technology, optional subject and status) plus ordered references to supported content items.

Each entry should conceptually carry:
- Referenced content ID and type.
- Position/order within this Category.
- Optional contextual label or note when the collection's framing differs.
- Optional availability/visibility rule if a future product requirement needs one.

The same Question may occupy different positions in different Categories. Duplicate references within the same Category should be rejected unless an explicit use case is approved.

### 6.5 Learning path and curriculum entries

A LearningPath has an outcome, owning Technology, audience/level, prerequisites and an explicitly ordered curriculum.

The current curriculum proposal uses Stage → Module → Lesson → Exercise. The detailed contract should support ordered parent-child relationships, but Stage and Module must not both become mandatory until the Java course proves that both are useful. A simplified path may be Technology → LearningPath → Module → Lesson → Exercise.

Ordering belongs to the parent-child relationship. Do not use array position as an item's stable identity.

### 6.6 Topic, Subject, Technology and Resource

- Technology: stable key, name, description, lifecycle/visibility and optional icon/presentation metadata.
- Subject: stable identity, Technology ownership, name and optional description.
- Topic: stable identity, Technology ownership, optional Subject association, name/slug/description and optional parent Topic only if a hierarchy is approved.
- Resource: title, source/publisher, URL or other locator, resource type, description, version/date context and review metadata.

Topic hierarchies, resource type vocabularies and icon choices remain open.

## 7. Rich content representation

Question and lesson bodies need more structure than a single untyped text field, but the serialization format is not yet selected.

The logical model should support an ordered list of **content blocks**. Each block has:
- A stable block identifier within its containing revision.
- A controlled block type.
- Optional heading/anchor metadata.
- A payload validated according to that block type.
- Optional presentation hints from a small approved set.

Candidate block types:

| Block type | Intended use | Important constraints |
|---|---|---|
| Rich text | Paragraphs, emphasis, inline links and lists | Sanitized/validated; no arbitrary HTML or scripts |
| Code example | Source code and configuration | Language, optional filename/version, code and expected output |
| Diagram | Flow, sequence, architecture or lifecycle | Approved source format or managed asset; accessible description |
| Callout | Note, tip, warning or important concept | Controlled callout variant |
| Table | Comparisons, structured facts and reference data | Explicit headers and cell content |
| Steps | Ordered procedure or walkthrough | Ordered, individually addressable steps |
| Test/validation | Test scenario, assertion or validation guidance | Expected behavior and optional code |
| Follow-up question | Related question and optional explanation | Stable content reference or clearly identified inline prompt |
| Resource/reference list | Supporting sources | Structured references with labels and context |

This is a logical capability list, not a decision to use Markdown, MDX, JSON blocks, HTML or a particular editor.

### 7.1 Code example contract

A code example should support:
- Language identifier.
- Optional language/runtime/framework version.
- Optional filename and caption.
- Source code as text.
- Optional setup/import/run instructions.
- Optional expected output or expected behavior.
- Optional explanation or annotations.
- Verification status and verification date only when evidence exists.

Runnable examples must state what makes them runnable (for example, complete class, imports, project setup or command). Partial snippets must be labelled as snippets. Never claim code was executed or verified without evidence.

Code content is inert text. It must never be evaluated or executed by the content renderer.

### 7.2 Diagram and media contract

A diagram should have a type/source format, source or managed asset reference, accessible text description and optional caption. The eventual renderer must not assume all users can perceive color or inspect an image.

If Mermaid or another text diagram format is selected, constrain supported syntax and validate it. If uploaded images are supported, store managed asset references and metadata rather than embedding large binary data in content records.

The exact diagram syntax, image pipeline and asset storage are not selected here.

### 7.3 Links and embeds

Internal links use stable content references and are resolved to current routes by the application. External links carry a URL and descriptive label, with source/review metadata where relevant.

Arbitrary third-party embeds, iframe HTML, inline event handlers and script content are out of scope unless separately reviewed for security, privacy and accessibility.

## 8. Difficulty and time estimates

### Difficulty

A single documented scale should be used consistently across Questions, Lessons and Exercises. Candidate labels are Beginner, Intermediate and Advanced. The scale must describe expected prerequisite knowledge and reasoning complexity, not simply page length.

Do not infer difficulty from category position or estimated time.

### Time estimates

Keep separate measures:
- **Reading time:** time to read and understand the authored page, expressed in minutes.
- **Hands-on time:** estimated time to complete coding, testing or other practical work, expressed in minutes.
- **Total plan duration:** derived at the learning-plan level only when a meaningful estimate can be calculated.

All estimates are editorial guidance, not promises. A question may have reading time and no hands-on estimate; an exercise may have hands-on time and little reading time.

## 9. Relationships and cross-links

Use explicit, controlled relationship types between canonical content IDs. Proposed initial vocabulary:

| Relationship | Direction/meaning | Example |
|---|---|---|
| prerequisite | A must be understood before B | Variables → methods |
| follows | B is the next recommended item after A | Lesson 1 → Lesson 2 |
| reinforces | A provides another way to practise B | Exercise → Topic |
| explains | A provides a deeper explanation of B | Question → Topic |
| practicalApplication | A applies the concept taught by B | Exercise → Question |
| followUp | A extends or challenges B | Advanced question → foundational question |
| related | Useful association without a strict learning dependency | Question ↔ Question |

Relationship direction and reciprocal display behavior must be explicit. A prerequisite graph must be checked for cycles. Avoid using a generic "related" relationship where a stronger pedagogical meaning exists.

A collection membership (such as Category entry or LearningPath placement) is not the same as a semantic cross-link; it carries its own order and context.

## 10. Publication lifecycle and revision history

Proposed content lifecycle:
- Draft
- In review
- Published
- Unpublished
- Archived

Rules:
- Public routes, category lists, roadmaps and search return Published content only.
- Draft preview is a separate authorized capability and must not leak through public APIs, caches or search indexes.
- Unpublished content is not publicly discoverable but may remain available to authorized editors.
- Archived content is retained for history and relationship resolution; it is not normally shown in public discovery.
- A publish action should record who approved it and when.
- Meaningful authored changes should be traceable to a revision.

A ContentRevision concept should capture at least a revision identity, parent content identity, revision number or equivalent sequence, content snapshot/change record, author, creation time, review evidence and publication event. Whether revisions are full immutable snapshots or a different audit model remains open.

A simple updatedAt field is not a substitute for revision history. Exact retention, diffing, rollback and revision restoration policies require a later content-operations decision.

## 11. Identity, slugs and ordering

- IDs are stable, immutable and independent of title, slug and display order.
- Slugs are human-readable and unique within a route scope that will be defined during route design.
- A title change does not automatically change an ID.
- A slug change requires an explicit redirect/alias policy so old public links do not silently fail.
- Learner state references stable content IDs, not slugs or titles.
- Collection ordering is explicit and scoped to the collection/parent relationship.
- Ordering values must be deterministic and unique within their scope; gaps may be allowed to simplify reordering.
- A content item can be reused in multiple contexts without changing its canonical identity.

ID generation, slug policy and route patterns remain undecided.

## 12. Learner-state boundary

Learner state is separate from shared content. Candidate learner-owned records include:
- Bookmark references.
- Completion state for a question, lesson or exercise.
- LearningPath enrollment and per-item progress.
- Daily activity events or summaries.
- Last visited item and resume position.
- Personal study plan and preferences.

Each learner-state record references a stable content ID and, where required, a content revision. The product must define whether completion follows the latest revision, remains attached to the completed revision or is re-evaluated after material changes.

Activity events and daily streak/heatmap calculations should be derived from clearly defined events and timezone semantics; do not store ambiguous "day stream" values in content records. Anonymous/local progress behavior remains a separate product decision.

## 13. Repository contract and source adapters

The application should consume domain-level operations such as:

- Get a published Question by technology and slug.
- Get a Question by stable ID for authorized preview.
- List a Category and its ordered, visible entries.
- Get a Topic and its linked published content.
- Get a LearningPath with ordered curriculum entries.
- Get a Lesson and its Exercises.
- Resolve typed related-content links.
- Search published content by supported filters and pagination.
- Retrieve authorized draft/revision information for admin workflows.

The repository contract should define:
- Input filters and pagination semantics.
- Stable ordering.
- Not-found versus unavailable/unauthorized behavior.
- Validation/error reporting for malformed records.
- Visibility enforcement for published and draft content.
- Whether operations return a complete domain object or a summary/list projection.

### Mock-first implementation boundary

For the initial implementation phase (only after approval):
- Mock fixtures conform to the approved domain contracts.
- UI and application services call repository interfaces; they do not import fixture files directly.
- Mock records include realistic relationships, ordering, optional sections, version context and publication states.
- Mock data is validated in automated checks.
- Invalid fixtures are used to verify that validation reports useful errors.

For a later database-backed phase:
- Database rows map to the same application-facing domain contracts.
- Import is repeatable, idempotent and reports invalid records.
- Public visibility, relationships, ordering and rendered content are compared against mock-backed behavior.
- Learner-state migration is planned separately from shared-content import.

The purpose is to avoid unnecessary UI rewrites, not to promise a zero-effort database migration.

## 14. Validation and integrity requirements

The eventual contract validator and persistence layer should check at least:

- Required fields and supported content type/block discriminators.
- Stable ID uniqueness and slug uniqueness within the approved scope.
- Valid owning Technology for all technology-scoped entities.
- Valid Subject/Topic ownership relationships.
- Exactly one valid primary Topic for each Question.
- No duplicate secondary Topic references.
- Valid Category entries, supported content types and unique deterministic order per Category.
- Valid LearningPath parent-child structure and unique order within each parent.
- Valid typed relationship endpoints and relationship types.
- No cycles in prerequisite relationships.
- Valid internal links and references to existing content.
- Valid difficulty and positive time estimates.
- Valid version context where the content is marked version-sensitive.
- No public exposure of Draft, In review, Unpublished or Archived content.
- Authorized-only preview and revision access.
- Learner-state references to known content IDs and defined behavior for archived content.
- Valid content block payloads and safe rendering constraints.

Errors should identify the record, field/relationship and reason. Invalid associations must not be silently dropped.

## 15. Representative contract examples

The following are illustrative logical shapes, not final JSON schemas, TypeScript types, database records or serialization choices. They demonstrate relationships and separation of concerns.

### Question (conceptual example)

```yaml
id: q-java-parameter-passing
type: question
technologyId: tech-java
title: Is Java pass-by-value or pass-by-reference?
slug: java-pass-by-value
status: draft
difficulty: beginner
primaryTopicId: topic-java-method-invocation
topicIds:
  - topic-java-method-invocation
  - topic-java-reference-types
estimatedReadingMinutes: 8
estimatedHandsOnMinutes: 15
objectives:
  - Explain what Java copies during method invocation.
  - Distinguish object mutation from parameter reassignment.
versionContext:
  language: Java
  baseline: pending-course-jdk-decision
sections:
  - type: richText
    heading: Short answer
    payload: Structured explanation content
  - type: codeExample
    heading: Reassigning a local reference
    payload:
      language: java
      source: "Illustrative source text"
      expectedBehavior: "The caller's variable still refers to the original object."
relationships:
  - type: followUp
    targetId: q-java-object-immutability
references: []
```

### Category membership (conceptual example)

```yaml
id: category-java-fundamentals
technologyId: tech-java
title: Java Fundamentals
entries:
  - contentType: question
    contentId: q-java-parameter-passing
    order: 10
  - contentType: question
    contentId: q-java-equals-contract
    order: 20
```

### Learner state (conceptual example)

```yaml
learnerId: learner-placeholder
contentId: q-java-parameter-passing
contentType: question
state: completed
completedAt: illustrative-timestamp
contentRevisionId: optional-revision-reference
```

These examples are intentionally incomplete. They show that canonical content, collection placement and personal progress are separate records. They must not be copied into application fixtures until the contract and field semantics are approved.

## 16. Explicit non-decisions

This document does not select:
- JSON, TypeScript objects, Markdown/frontmatter, MDX or a structured block serialization format.
- Zod, JSON Schema or another validation library.
- PostgreSQL, Supabase or another database/provider.
- REST, GraphQL or another API style.
- Database tables, columns, indexes, constraints or migration tooling.
- Next.js rendering/fetching strategy or cache ownership.
- A CMS/editor or content authoring workflow implementation.
- Final ID generation, slug scope or public route patterns.
- Final Stage/Module hierarchy.
- Final revision snapshot, diff, retention and rollback policy.
- Search indexing, ranking or recommendations.
- Anonymous progress and exact daily activity/streak semantics.

Each decision should be evaluated in its appropriate architecture, product or engineering standards document and recorded in an ADR when material.

## 17. Decisions required for approval

Review and resolve these points before the contract is treated as stable:

1. **Content body format:** Should authoring use Markdown with validated frontmatter, a structured block model, or a hybrid? The UI still needs safe rich content and typed code/diagram blocks.
2. **Question/lesson sections:** Does the proposed optional section model cover the teaching experience shown in the Java exemplars?
3. **Stage and Module:** Keep both, or collapse to one curriculum grouping for the first Java release?
4. **Difficulty scale:** Approve Beginner / Intermediate / Advanced, with documented definitions?
5. **Time estimates:** Keep separate reading and hands-on minutes?
6. **Relationships:** Approve the proposed typed relationship vocabulary, or identify which links are needed in the first release?
7. **Revision behavior:** Should a published edit create a new immutable revision, and how should learner completion relate to revisions?
8. **Content deletion:** Prefer archive/unpublish over hard deletion when references or learner state exist?
9. **Version context:** Which minimum language/runtime/framework version metadata must be present for Java questions and lessons?

## 18. Acceptance criteria for a future implementation

The mock-first content implementation is ready for review only when:
- All fixtures validate against the approved contract.
- Fixtures cover question, lesson, exercise, category ordering, curriculum ordering, relationships, optional sections and publication states.
- Learner-facing UI consumes repository operations rather than fixture imports.
- Mock and future database adapters return equivalent application-facing shapes for equivalent records.
- Public retrieval and search exclude non-published content.
- Admin preview is separately authorized and cannot leak through public caches or routes.
- Relationships and ordering are deterministic and integrity-checked.
- A repeatable import reports invalid records and does not silently create partial inconsistent content.
- A contract change is versioned and reviewed for impact on content, repositories, APIs and UI.

## 19. Review and approval

This document is Proposed. Review it with:
- [Content taxonomy and relationships](content-taxonomy-and-relationships.md)
- [Information architecture and user journeys](information-architecture-and-user-journeys.md)
- [Learning content standards](../CONTENT_STANDARDS.md)
- [Java content exemplars](../curriculum/java-content-exemplars.md)

Approval establishes a logical content contract for subsequent design work. It does not approve a serialization format, database, API, CMS, application scaffolding or implementation. Application code remains blocked until the previously agreed approval gates are satisfied.
