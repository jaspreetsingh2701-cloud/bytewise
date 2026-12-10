---
title: Bytewise product and content closure recommendations
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise product and content closure recommendations

## 1. Purpose and status

This document records approved resolutions for the launch-critical open questions in the product requirements, MVP UX specification, content standards and Java curriculum.

**Lifecycle: Approved.** The product owner approved these recommendations through PR #28. They do not approve architecture, engineering tooling, infrastructure or application implementation.

The existing PRD, UX specification, content standards, taxonomy and curriculum remain authoritative for their respective subjects. This document records recommended decisions to close Gate A without duplicating those documents.

## 2. Recommended product boundary

1. Java is the only complete technology course in the initial release. Other technologies remain future expansion candidates.
2. Java has two connected learning modes: question-led learning and the practical learning path.
3. Public visitors can browse and read published content. Sign-in is required for personal bookmarks, completion, progress, activity and plan enrollment.
4. The first release supports one explicitly provisioned Administrator role.
5. The first release includes curated roadmaps/study plans where the corresponding content is authored and published. It does not include custom plan creation, adaptive scheduling, streaks, points, badges, leaderboards or AI/personalized search.
6. Paynex remains a separate educational capstone. It does not process real funds or payment credentials.

## 3. Approved UX decisions and recommendations

| Open question | Recommended decision | Rationale |
|---|---|---|
| Navigation labels and grouping | Use a compact primary navigation: Technologies, Roadmaps, Practical learning, Resources and Search. Put Dashboard and Bookmarks in the signed-in account area; expose Admin only to authorized administrators. | Keeps public discovery focused and avoids placing every taxonomy level in the global header. |
| Search within the question side list | Do not add a separate collection-local search in the first release. Keep the ordered list and rely on global search; reconsider if real collections become too large to scan. | Avoids two search experiences before usage demonstrates a need. |
| In-page table of contents | Generate a contextual TOC from authored section headings for long question/lesson pages; omit it when there are too few headings to be useful. | Improves navigation in deep technical content without requiring authors to maintain duplicate navigation metadata. |
| Mobile question navigation | Use a labelled, full-height side drawer/sheet. Opening it moves focus into the drawer; selecting a question closes it and moves focus to the selected page heading; Escape closes it and restores focus to the trigger. | Provides a predictable accessible equivalent of the desktop side navigation. |
| Heatmap and activity list | Show a rolling 12-month activity heatmap and the 20 most recent qualifying activity events. Do not expire learner activity as part of the MVP; provide timezone-aware day grouping. | Gives useful long-term context while keeping the dashboard recent-activity list compact. |
| Practical-path progress | Count required learning units only. A lesson with required exercises is complete only when the lesson and all required exercises are explicitly complete; optional extension exercises do not affect the denominator. Display completed/total counts alongside percentages. | Makes progress explainable and prevents optional work from distorting completion. |
| Curated study plans | Include published curated plans and learner enrollment/progress in the MVP; defer custom plan creation and calendar/adaptive scheduling. | This preserves the agreed distinction between a curated plan and a learner's personal schedule. |
| Required metadata | Enforce the per-content minimums in Section 4 below. Keep contextual fields optional when genuinely inapplicable; never invent a category or subject solely to satisfy a form. | Keeps content quality consistent without forcing irrelevant taxonomy. |
| Accessibility and browser support | Adopt WCAG 2.2 AA as the product target. Support the current and previous major versions of Chrome, Edge, Firefox and Safari, plus current iOS Safari and Android Chrome; validate responsive layouts and keyboard operation in that matrix. | Establishes a measurable baseline for design and release testing. |
| Archived public URLs | Return a clear unavailable/not-found experience for archived or unpublished content. Redirect only when an administrator explicitly records a relevant replacement; never redirect every archived item to the home page. | Avoids misleading redirects while allowing intentional content migration. |

## 4. Minimum metadata by content type

These are the approved minimum validation requirements for the first release.

### Question

Required:
- Stable ID and canonical slug.
- Title and concise question/problem statement.
- Technology.
- One primary topic.
- Difficulty: Beginner, Intermediate or Advanced.
- Estimated reading minutes.
- Draft/published lifecycle state.
- Structured content body with at least one meaningful instructional block.

Conditional:
- Category membership, subject, prerequisites, secondary topics, version context, references and review date, when applicable.
- Version context is mandatory when the explanation or code is version-sensitive.

### Lesson

Required:
- Stable ID and canonical slug.
- Title and learning path/stage placement.
- Technology.
- Learning objectives.
- Difficulty and separate reading/hands-on estimates.
- Structured lesson content.
- Lifecycle state.

Conditional:
- Prerequisites, topic associations, version context, references and linked questions/exercises, when applicable.

### Exercise

Required:
- Stable ID and title.
- Parent lesson.
- Objective, task instructions and measurable acceptance criteria.
- Required versus optional classification.
- Validation/testing guidance.
- Lifecycle state.

### Topic and category

Required:
- Stable ID, unique technology-scoped slug and name.
- Topic description or category description.
- Lifecycle state.
- Category membership has an explicit, unique order within that category.

A Topic remains a reusable concept; a Category remains an ordered curated collection. Subject remains optional.

## 5. Java curriculum release strategy

The 16-stage Java curriculum is the long-term course map, not a requirement to author every lesson before the platform can launch.

Recommended content rollout:
1. Establish the complete course outline and prerequisite relationships across all stages.
2. Publish one coherent beginner-to-intermediate learning slice with both question-led and practical content.
3. Validate the end-to-end learner journey, editorial quality and progress behavior.
4. Add subsequent stages in dependency order, including Spring Boot and production engineering.
5. Introduce Paynex assignments only after the required Java/backend learning has been published.

The first public release must not present empty or placeholder stages as complete. Clearly label planned content as unavailable or omit it from learner navigation until it is ready.

A launch slice should include enough published questions and at least one complete lesson-to-exercise sequence to validate both learning modes. The exact question and lesson counts should be based on authored, reviewed content rather than an arbitrary quota.

## 6. Content quality and review rules

Before publication, every question, lesson and exercise must pass the relevant editorial checklist:

- Technically accurate and appropriate to the stated Java/runtime/framework version.
- Clear learning objective and prerequisite context.
- Complete, understandable explanation rather than a memorized interview answer.
- Code examples include required context and expected behavior.
- Testing/validation guidance is included where behavior or implementation is taught.
- Relevant edge cases, common mistakes and trade-offs are covered.
- References are credible and version-aware where the subject changes over time.
- No empty headings, filler sections, unsupported claims or unverified claims that code was executed.
- Cross-links resolve to valid, published or intentionally previewable content.
- A reviewer other than the author performs the initial quality review where staffing permits; the initial CMS role remains a single trusted Administrator, with review evidence recorded in the publishing checklist.

## 7. Gate A exit criteria

Gate A can be marked complete when the owner approves:

- [x] The product boundary and first-release exclusions in Section 2.
- [x] The UX recommendations in Section 3, including any explicitly changed choices.
- [x] The minimum metadata and validation rules in Section 4.
- [x] The phased Java curriculum release strategy in Section 5.
- [x] The editorial quality and review rules in Section 6.
- [x] The corresponding source-of-truth documents are updated to reflect the approved decisions.

Gate A approval covers product and content decisions. Architecture/data and engineering/delivery were separately approved under Gates B and C. M0 engineering-foundation implementation is now authorized; product-feature implementation remains separately gated.
