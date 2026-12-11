---
title: Bytewise information architecture and user journeys
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise information architecture and user journeys

## 1. Purpose and status

This document defines the approved navigation model, screen inventory and user journeys. It is an information-architecture baseline, not a pixel-perfect visual specification or implementation authorization.

The product requirements remain authoritative for product intent. The content standards remain authoritative for learning-content quality.

## 2. Experience principles

- Public visitors can discover and read published learning content without signing in.
- Sign-in adds personal capabilities; it should not interrupt public reading.
- Keep question-led learning and practical learning visibly distinct but cross-linked.
- Prefer clear, predictable navigation over dense dashboards or decorative content tiles.
- For question collections, use a question list/side navigation rather than a grid of question cards as the primary navigation pattern.
- Show progress only when it is meaningful and explain what it measures.
- Keep administration separate from learner navigation and enforce authorization on the server.
- Design responsive behavior deliberately; desktop navigation must have an accessible mobile equivalent.
- Use semantic, keyboard-operable and screen-reader-friendly patterns.

## 3. Approved global information architecture

### 3.1 Primary navigation

| Area | Purpose | Public access |
|---|---|---|
| Home | Explain Bytewise and provide entry points into learning | Yes |
| Technologies | Browse available technology courses; Java is the initial course | Yes |
| Roadmaps | Explore curated progression through a technology | Yes |
| Learning plans | Explore structured study plans | Yes |
| Practical learning | Enter the ordered curriculum, lessons and exercises | Yes |
| Resources | Browse curated external and internal learning resources | Yes |
| Search | Find questions, lessons, topics and resources | Yes |
| Dashboard | Personal learning overview and continuation | Sign-in required |
| Bookmarks | Saved learning content | Sign-in required |
| Account/preferences | Profile, theme and account settings | Sign-in required |
| Administration | Manage content and publishing workflows | Authorized admin only |

The exact navigation labels, grouping and placement remain subject to wireframe review. Do not expose administration as an ordinary public navigation item.

### 3.2 Content discovery hierarchy

The approved logical definitions and cardinalities are maintained in [Content taxonomy and relationships](content-taxonomy-and-relationships.md).

The approved browse experience is:

Technology → optional Subject filter/grouping → Category (curated collection) → ordered Questions

Topics are reusable concepts rather than necessarily a visible navigation level. A Topic may be browsed directly when that improves discovery, but it is not interchangeable with a Category. Each question has one primary Topic and may have secondary topic associations. A question may appear in multiple Categories without duplicating its content.

Practical learning has a separate ordered path:

Technology → Learning path → Stage → Lesson → Exercise/assignment

The approved Java curriculum hierarchy does not include a separate Module level. Questions and practical learning items should cross-link using meaningful relationship types.

## 4. Screen inventory

| Screen | Primary audience | Main purpose | Key states or actions |
|---|---|---|---|
| Home | Public, learner | Explain the platform and route users into Java learning | Initial, loading, error |
| Technology catalogue | Public, learner | Browse available technologies | Empty catalogue, available courses |
| Technology landing | Public, learner | Introduce a technology and its learning modes | Course overview, roadmap and practical entry points |
| Categories/topics browse | Public, learner | Explore a selected content area | Selected category/topic, empty results |
| Question collection | Public, learner | Navigate a curated question set | Current item, completion indicator for learner, empty list |
| Question detail | Public, learner | Read and study a complete question | Loading, not found, published, archived/unavailable |
| Roadmap detail | Public, learner | Understand a progression and its linked content | Overview, stage/topic selection |
| Learning plan detail | Public, learner | Follow a curated study schedule | Not started, in progress, completed |
| Practical path overview | Public, learner | Understand curriculum structure and prerequisites | Path overview and progress when signed in |
| Lesson detail | Public, learner | Learn a practical curriculum concept | Content, related questions, exercise |
| Exercise/assignment detail | Public, learner | Understand task requirements and validation | Not started, in progress, self-reported completion if supported |
| Resource library | Public, learner | Find curated learning references | Search/filter, empty results |
| Search results | Public, learner | Find relevant learning content | Query, filters, no results, error |
| Sign-in/sign-up | Visitor | Authenticate for personal features | Validation, error, success |
| Learner dashboard | Learner | Resume learning and see personal activity | New learner, active learner, no activity |
| Bookmarks | Learner | Revisit saved content | Empty and populated |
| Activity history | Learner | Review daily learning activity | Empty, active, historical |
| Account/preferences | Learner | Manage profile and preferences | Loading, validation, saved state |
| Admin content list | Admin | Find and manage content | Filtered, empty, error, permission denied |
| Admin question editor | Admin | Create/edit question metadata and content | Draft, validation errors, unsaved changes |
| Admin topic/taxonomy editor | Admin | Manage taxonomy and associations | Create, edit, dependency warnings |
| Admin preview/review | Admin/reviewer if role exists | Review content before publication | Draft preview, review feedback |
| Admin publishing controls | Admin | Publish, unpublish or archive content | Confirmation, success, failure |
| Admin audit history | Admin | Inspect administrative changes | Empty, filtered, detail |

This inventory is a candidate set, not a commitment that every screen ships in the MVP.

## 5. Key layout and navigation patterns

### 5.1 Question collection and detail

On wide screens, the approved learning workspace has two primary regions:

- Question navigation region: the ordered list of questions in the selected collection, with the current question clearly identified.
- Main reading region: the selected question and its learning content.

The question list should:
- Preserve a clear order (curated/curriculum order, not incidental database order).
- Indicate the current question.
- Indicate completion for signed-in learners without making completion the only navigation signal.
- Allow quick movement to adjacent and arbitrary questions.
- Support long lists through a considered scrolling/search/filter approach.
- Avoid making a question tile grid the primary navigation experience.

The main reading region should provide:
- Clear title, concise problem statement and relevant metadata.
- Readable section hierarchy and code examples.
- In-page table of contents where content length justifies it.
- Related questions, lessons and exercises.
- Bookmark and completion actions for signed-in learners.

On smaller screens, the side navigation should become an accessible collapsible question drawer or equivalent compact selector. The current question and the ability to move to the next/previous item must remain obvious. The exact mobile interaction needs wireframe validation.

### 5.2 Practical learning

The practical curriculum should provide:
- A path overview with goals, prerequisites and estimated effort.
- A clear ordered stage/module/lesson outline.
- A lesson reading experience with relevant examples and related questions.
- Exercises with requirements, acceptance criteria and validation guidance.
- Clear navigation back to the path and forward to the next learning unit.

Do not imply that Bytewise executes learner code in the initial release.

### 5.3 Learner dashboard

The dashboard should prioritize continuation over vanity metrics:
- Resume the most relevant in-progress learning item.
- Show progress by learning path or course where definitions are reliable.
- Provide recent activity and bookmarks.
- Present daily activity history only after its event definitions and privacy implications are designed.
- Avoid inventing streaks or completion percentages from page views alone.

### 5.4 Admin workspace

The admin experience should be task-oriented:
- Search/filter content by type, technology, status and taxonomy.
- Create and edit structured content.
- Preview as a learner would see it.
- Validate required metadata and references.
- Move content through the agreed review/publishing lifecycle.
- Warn before archive/delete actions that affect links, related content, bookmarks or learner progress.
- Record actor, action, timestamp and affected content for auditable operations.

Server-side authorization is mandatory. Hiding admin controls in the client is not an authorization mechanism.

## 6. User journeys

### 6.1 Public visitor discovers and reads a Java question

1. Visitor opens Bytewise home.
2. Visitor selects Java.
3. Visitor chooses a question-based learning entry point.
4. Visitor browses a category/topic collection.
5. Visitor selects a question from the side navigation.
6. Visitor reads the explanation, examples, testing guidance and related content.
7. Visitor navigates to another question or a related practical lesson.
8. If the visitor chooses to bookmark or synchronize progress, Bytewise explains that sign-in is required.

Success: the visitor can reach and understand published content without creating an account.

### 6.2 Learner signs in and resumes learning

1. Learner browses public content.
2. Learner chooses a personal action such as bookmarking or saving completion.
3. Bytewise prompts for authentication without losing the intended destination.
4. After authentication, Bytewise returns the learner to the original content/action.
5. Learner's personal state is loaded.
6. Learner can resume from the dashboard or content navigation.

Success: authentication preserves the learner's context and does not unnecessarily interrupt reading.

### 6.3 Learner studies a question collection

1. Learner opens a category/topic question collection.
2. Learner sees the ordered question list.
3. Current question and any saved completion state are visible.
4. Learner opens a question and studies its content.
5. Learner marks it complete only through an explicit completion action or a future approved rule.
6. The list and dashboard reflect the updated state.
7. Learner navigates to another question.

Success: question navigation is fast and progress state is consistent across the relevant screens.

### 6.4 Learner follows the practical Java curriculum

1. Learner opens the Java practical path.
2. Learner reviews the path goals, prerequisites and stages.
3. Learner opens the next available lesson.
4. Learner studies the concept and examples.
5. Learner completes the associated exercise in their own development environment.
6. Learner uses documented acceptance criteria and validation guidance.
7. Learner records completion if the product supports explicit self-reported completion.
8. Learner follows links to relevant questions or Paynex assignments.

Success: the learner can understand what to study, what to build and how to validate their work.

### 6.5 Learner bookmarks and revisits content

1. Signed-in learner bookmarks a question, lesson or resource.
2. The bookmark action confirms the saved state.
3. Learner opens Bookmarks later.
4. Learner filters or navigates saved items if that capability is in scope.
5. Learner opens the original content.

Success: bookmarks remain associated with the learner and do not break when content metadata changes.

### 6.6 Administrator creates and publishes a question

1. Authorized administrator signs in.
2. Administrator opens the protected admin workspace.
3. Administrator creates a question and supplies required metadata.
4. Administrator associates the question with the approved taxonomy and related learning items.
5. Administrator authors structured content and references.
6. System validates required fields and content structure.
7. Administrator previews the learner-facing page.
8. Content enters review or is published according to the approved workflow.
9. Published content becomes publicly discoverable.
10. The administrative action is recorded.

Success: content can be added or updated without changing application components or deploying a new frontend solely for a content edit.

### 6.7 Administrator archives or removes content

1. Administrator selects a content item for archival/removal.
2. System displays references and known dependencies, including related content and learner-state relationships.
3. Administrator reviews the impact and confirms an allowed action.
4. System applies the approved archive/redirect/deletion policy.
5. Affected public links and learner references receive predictable behavior.
6. The action is audited.

Success: content lifecycle changes do not silently orphan learner progress or create broken navigation.

## 7. Access matrix

| Capability | Public visitor | Signed-in learner | Authorized admin |
|---|---:|---:|---:|
| Read published content | Yes | Yes | Yes |
| Browse/search public catalogue | Yes | Yes | Yes |
| View personal dashboard | No | Own data | Only if separately authorized |
| Manage own bookmarks/progress | No | Yes | Only own learner state unless explicitly privileged |
| Create/edit content | No | No | Yes, according to role |
| Preview drafts | No | No | Yes, according to role |
| Publish/archive content | No | No | Explicit permission required |
| Manage users/roles | No | No | Separate elevated permission if needed |
| View audit history | No | No | Explicit permission required |

The initial operating model is one trusted Administrator role; finer author/reviewer/publisher roles may be introduced later if multiple contributors require them.

## 8. Shared interaction states

Design every relevant screen for:
- Initial/loading state.
- Empty state with a useful next action.
- Error state with retry or recovery guidance.
- Not-found or unavailable content.
- Unauthorized/forbidden access.
- Unsaved changes and validation errors in authoring.
- Success feedback after state-changing actions.
- Responsive navigation and long-content behavior.
- Keyboard focus, accessible names and reduced-motion preferences.

Do not expose draft or unpublished content through public routes, search, sitemap or related-content queries.

## 9. Open design questions

These decisions can be resolved during design and content-model review without blocking this initial information architecture:

1. Is Subject a required hierarchy level, optional grouping, or unnecessary for the Java MVP?
2. Is Category a curated navigation collection while Topic is a reusable concept, and can a question belong to multiple topics?
3. Does the question side navigation operate within a category, topic, roadmap stage or an explicitly curated collection?
4. What is the mobile question-navigation interaction?
5. What is the exact dashboard heatmap range and recent-activity retention window?
6. What exact completion aggregation applies to a path when lessons contain multiple exercises?
7. Should following a curated study plan be part of MVP or a later increment?
8. Which dashboard metrics are genuinely useful for the MVP?
9. What formal accessibility conformance target and browser/device support matrix should apply?
10. What public URL behavior should apply to archived content (unavailable page or redirect)?
11. Which content types are searchable in the first release, and what filters are essential?
12. What draft preview and review workflow is needed for a single-admin MVP?

## 10. Approval status and boundary

This information architecture is Approved and is the source of truth for navigation, screen inventory and user journeys. Low-fidelity layouts are maintained in the wireframes; detailed visual styling is governed by the design system. Approval does not itself authorize product-feature implementation.


## 11. Public discovery implementation alignment (December 2026)

The public discovery experience is being delivered incrementally against the approved information architecture. The current public global navigation is:

- Home
- Technologies
- Categories
- Roadmaps
- Plans
- Resources
- Search (available through the global search control and footer)

The Java curriculum is the first fully populated technology. Categories currently map to its 16 published curriculum stages; this is an intentional presentation over the existing content catalogue, not a claim that the underlying taxonomy is already technology-neutral or many-to-many.

Roadmaps communicate competency progression and link each Java stage to its questions. Study plans are transparent, generated schedules that distribute the current published Java question bank across 7, 30, 60 or 90 days. They do not persist learner completion, promise reminders, or create personal progress records. Those capabilities remain dependent on the separately scoped learner milestone.

Resources currently prioritize official Java, Spring, build-tool, testing and database documentation. This curated list is maintained as code until a content-authoring workflow is approved.

Practical learning remains a distinct product surface in the approved architecture, but its full curriculum and exercise experience is deferred to M5. It must not be presented as a fully available feature in the current public navigation. Learner dashboard, bookmarks, saved progress and admin authoring remain governed by their respective parked milestones.

The public question workspace retains ordered stage navigation, and now adds in-page section links plus previous/next navigation across the full published Java catalogue. Public search must always query the complete published catalogue, not a single featured question.
