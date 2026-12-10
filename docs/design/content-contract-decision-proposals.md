---
title: Content contract decisions
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Content contract decisions

## Purpose

This document records the approved product and domain rules that should sit on top of the storage-independent logical content contract. It is intended to close the remaining content-model questions before implementation planning.

The decisions in this document were explicitly approved by the product owner. They do not select a database, API, serialization library or CMS implementation. They do not select a database, API, serialization library or CMS implementation. No application code or scaffolding is authorized by this document.

## 1. Authoring and rendering format

**Approved decision:** Use a structured document envelope containing an ordered sequence of typed content blocks. Permit a restricted Markdown subset only inside prose/rich-text blocks.

This hybrid approach supports a predictable authoring experience and future structured admin editor while retaining convenient prose authoring.

### Allowed block types for the initial content model

- Rich text / prose: paragraphs, emphasis, inline code, and a constrained set of lists and links.
- Heading: semantic heading level and text; headings are authored as explicit blocks rather than arbitrary HTML.
- Code example: language, optional title, source text, optional explanation, and optional version context.
- Callout: approved semantic variants such as note, tip, warning and important.
- Table: structured headers and rows with accessible labels.
- Steps: ordered instructional steps, each containing supported child blocks.
- Diagram: validated diagram source using an explicitly supported syntax, or a managed image asset with alt text and caption.
- Test / expected result: language-neutral test intent, input/setup, expected outcome and optional code.
- Reference: title, destination, source type and optional access date.

The exact block catalogue may evolve through documented review. The first release should avoid arbitrary custom components.

### Content safety and validation

- Do not execute arbitrary MDX, JSX, scripts, HTML, event handlers or embedded application code supplied as content.
- Treat code examples as inert text; never evaluate them in the learner's browser.
- Validate block types, required fields, nesting depth, link schemes, diagram syntax and asset metadata before publication.
- Render links safely and provide accessible names; external links should be distinguishable.
- Diagrams must have a text alternative or equivalent explanation.
- Exclude arbitrary third-party embeds from the initial scope.
- Unknown block types must fail validation or render a safe unsupported-content fallback; they must not execute.

## 2. Question and lesson templates

**Approved decision:** Questions and lessons use the same underlying typed block system, with distinct editorial templates and metadata.

- A question template may include problem/context, short answer or mental model, detailed explanation, examples, internal workings, testing/validation, common mistakes, best practices, follow-up questions, real-world relevance and references.
- A lesson template may include learning objectives, prerequisites, concepts, worked examples, practical steps, tests/expected results, common mistakes, best practices, exercise links and references.
- Sections are optional and ordered. Do not render empty headings or placeholder sections.
- A content item may use only the sections that add value; editorial checklists should encourage completeness without forcing irrelevant sections.

## 3. Java curriculum hierarchy

**Approved hierarchy for the first release:**

Technology → Learning Path → Stage → Lesson → Exercise

Defer a separate Module entity.

A Stage represents a meaningful milestone in the learning path and has outcomes and exit criteria. A Lesson is a focused instructional unit. An Exercise is a practical task with acceptance criteria and, where appropriate, tests or expected outputs.

The current Java curriculum is already organized into stages. Adding both Stage and Module now would introduce an extra grouping level without a demonstrated learner or authoring need. Revisit Module if later courses require nested grouping within a stage or if course operations show that stages are too broad.

This does not remove the ability to group or order lessons within a stage.

## 4. Difficulty levels

**Approved decision:** Use three controlled values:

- Beginner
- Intermediate
- Advanced

Difficulty should describe the knowledge and reasoning required, not the estimated time, learner seniority or job title.

Approved editorial rubric:

| Level | Guidance |
|---|---|
| Beginner | Requires foundational knowledge; tests one concept or a small number of directly related concepts; explanation can proceed step by step. |
| Intermediate | Combines multiple concepts; requires applying knowledge, tracing behavior or making a bounded design choice. |
| Advanced | Requires deeper internals, non-obvious trade-offs, complex debugging or synthesis across several concepts. |

Authors should be able to explain the chosen level during review. Avoid numeric scores until there is a demonstrated need for finer ranking.

## 5. Time estimates

**Approved decision:** Keep reading and hands-on estimates separate.

- `estimatedReadingMinutes`: approximate time to read and understand the published content.
- `estimatedHandsOnMinutes`: approximate time to complete the associated practical work.

Either value may be absent when it is not meaningful. Estimates are guidance, not deadlines or performance metrics. Do not combine them into one duration because reading and implementation effort represent different learner activities.

## 6. Relationships and ordering

**Approved decision:** Use controlled, typed relationships rather than arbitrary free-form links.

Approved relationship types:

- `prerequisiteFor`
- `follows`
- `reinforces`
- `explains`
- `practicalApplicationOf`
- `followUpTo`
- `relatedTo`

Category membership and learning-path placement are separate ordered associations, not generic semantic relationships. Ordering belongs to the containing category or path and must be deterministic.

Validation should check that referenced content exists, relationship directions are valid, duplicate relationships are handled consistently, and prerequisite relationships do not form cycles. The exact allowed source/target entity combinations should be specified in the eventual executable schema.

## 7. Publication revisions and learner progress

**Approved decision:** Published revisions are immutable.

- Editing published content creates a new draft revision; it does not mutate the currently published revision.
- Publishing a revision makes it the current published version while preserving prior revisions for authorized comparison and rollback.
- Learner completion is associated with the stable content identity and records the revision completed.
- A minor editorial correction should not automatically reset learner completion.
- A materially changed explanation, exercise, expected result or learning objective should be flagged for review of whether prior completion remains valid.
- The content owner/reviewer must classify materiality as part of the publishing workflow; the exact notification and re-completion UX remains a product decision.

This separates stable content identity from the revision a learner actually completed.

## 8. Unpublishing, archiving and deletion

**Approved decision:** Unpublish or archive by default; restrict permanent deletion.

- Published content should normally be unpublished or archived, preserving references and historical learner records.
- Permanent deletion should be permitted only for content that has never been published and has no inbound references, category/path membership, bookmarks, progress or other dependent records.
- Deletion must be an authorized, audited admin operation enforced by the domain/backend, not only by hiding a UI action.
- If a content item is referenced elsewhere, require the references to be resolved or the item to be archived instead.
- Retention, privacy and legal deletion requirements may override this default and must be handled explicitly if they arise.

## 9. Technology and version context

**Approved decision:** Version context is conditional, but required whenever the behavior, syntax or example is version-sensitive.

- State a minimum or target version when a code example relies on a version-specific feature or behavior.
- Distinguish verified behavior from illustrative pseudocode.
- Keep the Java/JDK baseline as a separate curriculum and technology decision; this document does not choose it.
- Content reviews should re-check version-sensitive examples when the supported course baseline changes.

## 10. Decisions deliberately deferred

The following remain open and should be addressed in their appropriate design work:

- Database engine, physical schema and migration strategy.
- API shape, transport and validation implementation.
- Exact serialization format and schema-validation library.
- Authentication provider, admin role model and authorization implementation.
- Content editor interaction design and preview/publishing workflow details.
- Search indexing, filtering and ranking.
- Learner notifications and re-completion behavior after material revisions.
- Asset storage, diagram renderer and allowed diagram syntax.
- Java/JDK baseline and version support policy.

## 11. Review and acceptance checklist

Approval review completed. The approved rules are:

- The block model can represent the Java question and lesson exemplars without arbitrary executable content.
- The same logical contract can be represented by mock fixtures and later mapped from persistent storage.
- Question and lesson templates remain flexible without empty sections.
- Stage → Lesson → Exercise is sufficient for the Java flagship curriculum.
- Difficulty definitions are understandable to authors and learners.
- Reading and hands-on estimates remain distinct.
- Relationship and prerequisite validation rules are implementable.
- Published revision history and learner completion semantics are clear.
- Archive/unpublish defaults preserve references and learner history.
- Version-sensitive examples can be reviewed and maintained.

Approval of this document approves the domain rules only. It would not authorize application implementation; the product, architecture, technology and engineering/DevOps approval gates remain in force.
