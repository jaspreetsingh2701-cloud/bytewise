---
title: Bytewise content taxonomy and relationships
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise content taxonomy and relationships

## 1. Purpose and status

This document proposes a logical content taxonomy and relationship model for Bytewise. It resolves the most important vocabulary and navigation questions raised in the product requirements and information architecture.

It is a conceptual model, not a database schema, API contract or implementation instruction. Relationship cardinalities and examples are proposed for product review. Database normalization, indexes, field types, API shapes and technology choices belong to later architecture work.

## 2. Design goals

The model should:
- Support Java first and additional technologies without Java-specific structural assumptions.
- Support both question-led learning and ordered practical learning.
- Separate conceptual taxonomy from curated navigation collections.
- Allow the same question or lesson to appear in multiple relevant learning contexts without duplicating content.
- Support stable URLs and references.
- Keep learner-specific state separate from shared learning content.
- Allow administrators to manage content and taxonomy without requiring application code changes for ordinary content updates.
- Remain understandable for a small initial course rather than introducing an over-generalized content-management framework.

## 3. Proposed vocabulary

| Concept | Definition | Example |
|---|---|---|
| Technology | A top-level technology/course domain | Java |
| Subject | An optional broad discipline within a technology | Core Java, JVM, Spring |
| Topic | A reusable concept that learners study | HashMap, garbage collection, dependency injection |
| Category | A curated collection used to browse a set of learning items | Java Collections questions |
| Question | A question-led learning resource with a detailed explanation | How does HashMap work internally? |
| Learning path | An ordered practical curriculum with a learning outcome | Java to production microservices |
| Stage | A major milestone in a learning path | Java foundations |
| Module | A cohesive unit within a stage | Collections and generics |
| Lesson | An instructional unit within a module | Choosing the right collection |
| Exercise/assignment | A practical task with requirements and acceptance criteria | Implement a transaction-safe transfer service |
| Resource | A curated reference or external learning resource | Official Java Collections documentation |
| Learning collection | An explicitly ordered set of questions or other learning items | Java Collections interview set |

### 3.1 Category and Topic are different

This distinction is central to the proposed model.

**Topic is the concept.** It describes what the learner is studying. It should be reusable across questions, lessons, exercises and roadmaps.

**Category is a curated browse experience.** It groups selected content for navigation, practice or interview preparation. It can have a deliberate order and editorial description.

For example:
- Topic: HashMap
- Topic: ConcurrentHashMap
- Category: Java Collections questions
- Category: Java Collections internals
- Category: Java concurrency interview questions

A question about HashMap may appear in more than one category while retaining the same canonical topic association. It should not be copied to create a second version of the same content.

Categories may overlap. Their purpose is to help users navigate and follow a curated sequence, not to define the canonical concept taxonomy.

### 3.2 Subject is optional

Do not force every technology into a rigid Subject level.

A technology may have subjects when they provide useful broad organization. For Java, examples might include:
- Core Java
- JVM
- Spring ecosystem
- Backend engineering

A small technology course may work perfectly well with topics and categories and no Subject records. A subject is an optional grouping, not a mandatory parent between Technology and Topic.

## 4. Proposed navigation and relationship model

The logical model has two related but distinct structures.

### 4.1 Conceptual taxonomy

```text
Technology
  ├── optional Subjects
  └── Topics
       ├── Questions
       ├── Lessons
       ├── Exercises
       └── Roadmap references
```

- Each Topic belongs to one Technology.
- A Topic may optionally be associated with one Subject.
- A Subject belongs to one Technology.
- A Question belongs to one Technology and has one primary Topic.
- A Question may reference additional Topics where genuinely useful.
- A Lesson belongs to one Technology and may cover multiple Topics.
- An Exercise belongs to a Lesson or practical module and may reference relevant Topics.

### 4.2 Curated discovery

```text
Technology
  ├── Categories
  │    └── ordered content entries
  │          ├── Question
  │          ├── Lesson
  │          └── Resource
  └── Learning paths
       └── ordered Stages
            └── ordered Modules
                 ├── ordered Lessons
                 └── Exercises
```

- A Category belongs to one Technology.
- A Category contains an explicitly ordered set of content entries.
- A content item may appear in multiple Categories.
- A Learning Path belongs to one Technology.
- Stages, Modules and Lessons have explicit order within their parent.
- A Lesson may be referenced from more than one learning path/module if the curriculum needs reuse; the relationship carries its own order and contextual notes.
- Categories do not own or duplicate the underlying content.

### 4.3 Cross-links between learning modes

Questions, lessons and exercises may link to each other through typed relationships:
- explains / expands
- prerequisite for
- practical application of
- reinforces
- follow-up to
- related to

Use explicit relationship types rather than relying only on unstructured arrays of IDs. The initial release may support a small subset, but the meaning of each link should be clear to the learner.

## 5. Proposed relationship cardinalities

| Relationship | Proposed cardinality | Notes |
|---|---|---|
| Technology → Subject | 1 to 0..many | Subjects are optional |
| Technology → Topic | 1 to 1..many | A topic has exactly one owning technology |
| Subject → Topic | 1 to 0..many | A topic may have zero or one subject |
| Technology → Category | 1 to 0..many | Category is a technology-scoped collection |
| Topic → Question (primary topic) | 1 to 0..many | Each question has one primary topic |
| Question → additional Topics | 0..many | Optional secondary topic associations |
| Category ↔ content item | many-to-many | Category entries include explicit order |
| Technology → Learning Path | 1 to 0..many | Multiple paths may exist later |
| Learning Path → Stage | 1 to 1..many | Ordered |
| Stage → Module | 1 to 1..many | Ordered |
| Module → Lesson | 1 to 1..many | Ordered |
| Lesson → Exercise | 1 to 0..many | Exercises may be optional |
| Lesson ↔ Topic | many-to-many | A lesson can teach several concepts |
| Question ↔ Question | many-to-many | Typed links such as follow-up or related |
| Question ↔ Lesson | many-to-many | Typed learning relationship |
| Resource ↔ Topic/content | many-to-many | Curated relevance links |

The cardinalities above are logical recommendations. The final model may simplify Stage and Module if the Java curriculum does not need both levels.

## 6. Example: Java Collections

The following is illustrative content, not a commitment to the final Java syllabus.

### Technology and optional subjects

- Technology: Java
- Subject: Core Java

### Topics

- Collections Framework
- List
- Set
- Map
- HashMap
- ConcurrentHashMap
- Iteration
- Generics

### Categories

| Category | Curated content |
|---|---|
| Java Collections fundamentals | Questions introducing collection interfaces and use cases |
| Java Collections internals | Questions about HashMap, hashing, collisions and resizing |
| Java Collections interview practice | Selected questions ordered from foundational to advanced |
| Java concurrency collections | ConcurrentHashMap and thread-safe collection questions |

### Questions

- What is the Java Collections Framework?
- How do List, Set and Map differ?
- How does HashMap work internally?
- How are hash collisions handled?
- How does ConcurrentHashMap differ from HashMap?

Each question has one primary topic. For example, "How does HashMap work internally?" has HashMap as its primary topic and may also reference Collections Framework and Generics as secondary topics. The same question may appear in both "Java Collections internals" and "Java Collections interview practice" without duplicating its content.

### Practical learning

A lesson such as "Choosing and using Java collections" may cover List, Set and Map topics and link to several question pages. An exercise may ask the learner to choose a suitable collection for a realistic use case and justify complexity, ordering and concurrency trade-offs.

## 7. Content identity and URL rules

Proposed rules:
- Every content entity has a stable internal identifier that does not change when its title changes.
- Publicly addressable content has a human-readable slug unique within its content route scope.
- Titles are editable; identifiers are not derived from array position or display order.
- Changing a slug should use an explicit redirect/alias policy so old links do not silently break.
- Ordering belongs to the relationship/collection entry, not to the content entity globally. The same question may have different positions in different categories.
- Related-content references use stable IDs and typed relationships, not copied titles.
- Deleted or archived content must have a defined resolution behavior before destructive operations are enabled.

Whether slugs are globally unique or unique within a technology/content type will be confirmed during route and API design.

## 8. Shared content versus learner state

Shared content and personal learner data must remain separate.

### Shared content

Examples:
- Technologies, subjects, topics and categories.
- Questions, lessons and exercises.
- Learning paths, stages, modules and ordered entries.
- Resources and typed content relationships.
- Publication status and content revision metadata.

### Learner-specific state

Examples:
- Question/lesson completion.
- Bookmarks.
- Learning path enrollment and personal progress.
- Personal study-plan state.
- Activity events and daily summaries.
- Last visited/resume position.

Learner state should reference stable content identifiers. It must not be stored by mutating shared content records. This allows many learners to read the same content while maintaining independent progress.

The exact completion semantics, activity event definitions and anonymous local progress behavior remain product decisions.

## 9. Content lifecycle and revisions

A content item should have a publication lifecycle separate from its revision history.

Candidate lifecycle:
- Draft
- In review
- Published
- Unpublished
- Archived

A revision represents a meaningful authored version of content. Publication status answers whether it is publicly visible; revision history answers what changed and when.

Before implementation, decide:
- Whether every publish action creates an immutable revision.
- Whether learners need to see the revision they completed.
- Whether significant content changes should reset, preserve or re-evaluate completion.
- How bookmarks and links behave when content is archived.
- Whether old revisions remain accessible to administrators.
- Whether a content item can be restored after archival.

Do not equate a simple updated timestamp with full version history.

## 10. Validation and integrity rules

The future content contract and persistence layer should validate at least:
- Every Topic references an existing Technology.
- Every Subject belongs to the same Technology as its Topics.
- Every Question references an existing Technology and primary Topic within that Technology.
- Every Category contains only valid content entries belonging to its Technology.
- Category entries have deterministic, unique ordering within that Category.
- Learning path stages, modules and lessons have valid parents and deterministic order.
- Cross-links reference existing content and use supported relationship types.
- Public routes and search expose only Published content.
- Draft preview requires authorized access.
- Slugs are unique within the approved route scope.
- Learner state references stable content IDs and handles archived content predictably.
- Circular prerequisite relationships are rejected or explicitly handled.

Validation should report the offending record and relationship rather than silently dropping invalid associations.

## 11. What this model deliberately does not decide

- Database tables, column names, SQL types, indexes or constraints.
- JSON/Markdown/rich-text serialization format.
- Validation library or programming language.
- API protocol, endpoint shapes or GraphQL schema.
- Exact URL patterns and slug uniqueness scope.
- Final Java syllabus, question inventory or category ordering.
- Whether Stage and Module are both needed.
- Detailed content revision storage and learner-progress migration policy.
- Search indexing or recommendation algorithms.

These decisions require subsequent design and technology evaluation.

## 12. Review questions

Please review these proposed product-level choices:

1. **Category vs Topic:** Is it correct that Topic represents the canonical concept, while Category is a curated, ordered collection that can include multiple topics and questions?
2. **Subject:** Should Subject remain optional rather than a mandatory hierarchy level?
3. **Question ownership:** Should each question have exactly one primary Topic, with optional secondary Topic associations?
4. **Question collections:** Should a question be allowed to appear in multiple categories with a different order in each?
5. **Practical curriculum:** Is the proposed Stage → Module → Lesson → Exercise hierarchy appropriate, or should Stage and Module be collapsed?
6. **Cross-linking:** Should questions and lessons link to each other using typed relationships such as prerequisite, practical application and follow-up?

These are the decisions to settle before turning the logical model into a detailed content contract or mock data.

## 13. Review and approval

This model is Proposed. After review, update the information architecture and content standards to use the approved terminology. Only then should the logical model be translated into typed contracts and representative mock records.

Approval of this document does not authorize application implementation, database selection or API design.
