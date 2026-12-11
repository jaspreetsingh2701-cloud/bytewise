---
title: Bytewise MVP UX and functional specification
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise MVP UX and functional specification

## 1. Purpose and boundaries

This document converts the approved Bytewise product decisions into screen-level behavior and testable acceptance criteria for the Java-first MVP.

It complements:
- [Product Requirements](../PRODUCT_REQUIREMENTS.md) for product intent and scope.
- [Information Architecture and User Journeys](information-architecture-and-user-journeys.md) for navigation and journeys.
- [Learner and admin wireframes](learner-and-admin-wireframes.md) for low-fidelity screen structure.
- [Learner and admin product decisions](../product/learner-and-admin-product-decision-proposals.md) for approved access, learner-state, activity, search, admin and MVP behavior.
- [Content Contract Decisions](content-contract-decision-proposals.md) for the approved content rules.

This is the approved functional specification, not a visual design, component specification, API contract, database schema or implementation authorization. It does not select frameworks, libraries, authentication providers or infrastructure.

## 2. MVP experience map

### Public

1. Home.
2. Technology catalogue and technology landing page (Java is the only active flagship course initially).
3. Category/topic discovery and ordered question collection.
4. Question detail.
5. Roadmap and curated study-plan discovery/detail.
6. Practical learning path overview.
7. Lesson and exercise detail.
8. Search results.
9. Curated resources.

### Signed-in learner

1. Dashboard and resume.
2. Bookmarks.
3. Explicit completion and personal progress.
4. Recent meaningful learning activity and calendar heatmap.
5. Personal preferences, including theme.

### Authorized administrator

1. Protected admin workspace.
2. Content list/search/filter.
3. Question and lesson authoring.
4. Topic, category and taxonomy management.
5. Preview, validation, publish, unpublish and archive.
6. Dependency inspection and audit history.

Public visitors can read published content without signing in. Personal progress and bookmarks require authentication. Streaks, points, badges, leaderboards, custom plan building and AI/personalized search are outside the initial MVP.

## 3. Shared application shell and global behavior

### 3.1 Desktop

- Header provides Bytewise home, technology/course discovery, roadmaps, practical learning, resources, search, theme control and account entry.
- Signed-in learners can reach Dashboard and Bookmarks from the authenticated navigation/account area.
- Administration is not exposed as a public destination. An authorized administrator can reach it through a protected account/admin entry.
- The current location is clear through page title, breadcrumbs or equivalent orientation.
- Avoid crowding the global navigation with every taxonomy level.

### 3.2 Mobile and tablet

- Use a compact header and an accessible navigation drawer or equivalent responsive navigation.
- Search and theme controls remain reachable.
- Question collection navigation opens in a mobile drawer/sheet; it must not create nested scrolling that makes the article unusable.
- Admin tables and editors adapt to narrow viewports without hiding required actions or metadata.
- No essential action depends on hover.

### 3.3 Theme

- Light and dark themes are available to public visitors and signed-in learners.
- Theme selection is a preference, not a learner activity event.
- Retain the chosen theme on the same browser. Signed-in preference may synchronize across devices; the persistence mechanism is an architecture decision.
- Respect system preference when the user has not explicitly chosen a theme.

### 3.4 Shared states and accessibility

Every applicable screen must define:
- Loading/skeleton state.
- Empty state with a relevant next action.
- Recoverable error state.
- Not-found or unavailable state.
- Forbidden/unauthorized state for protected areas.
- Validation and unsaved-change states for forms.
- Success feedback for state-changing actions.

All controls and workflows must conform to the approved WCAG 2.2 Level AA target. They must be keyboard operable, expose correct names/roles/states to assistive technology, show visible and unobscured focus, preserve logical reading and heading order, support text resize/reflow and reduced motion, and provide accessible instructions, validation and status announcements. Status must not be communicated by color alone. Apply these requirements to public, authentication, learner and admin screens, including loading, empty, error, selected, expanded and form-validation states. Automated checks supplement manual keyboard and screen-reader evaluation; they do not replace it.

## 4. Public discovery screens

### 4.1 Home

**Purpose:** Explain Bytewise and route a visitor into the Java learning experience.

**Primary content:**
- Concise platform proposition.
- Java as the available flagship technology.
- Two clear entry points: question-based learning and practical learning.
- Curated starting points and available roadmaps/study plans.
- Search entry.

**Acceptance criteria:**
- A first-time visitor can identify what Bytewise teaches and where to start without signing in.
- Question-based and practical learning are visibly distinct and cross-linked.
- Only genuinely available content is presented as available; future technologies are labelled as coming later or omitted.
- The page does not require an account to open published learning content.

### 4.2 Technology catalogue and Java landing

**Purpose:** Browse active technologies and understand the Java course.

**Acceptance criteria:**
- Java is presented as the initial complete course.
- Future technologies are not presented as fully available courses.
- Java landing explains the question track and practical path separately.
- Users can navigate directly to question discovery, practical path, roadmaps, study plans and resources where those items exist.
- Course availability and progress labels reflect actual published content, not hard-coded assumptions.

### 4.3 Category/topic discovery and question collection

**Purpose:** Let a learner select a curated question collection and move quickly through its ordered questions.

**Desktop behavior:**
- Show the collection context and an ordered question side navigation.
- Show one selected question in the main reading region.
- Clearly identify the current question.
- For signed-in learners, show the saved completion state for each question.
- For public visitors, show neutral navigation markers only; never fabricate progress.
- Previous/next follows the collection-specific order.
- Selecting an item updates the canonical URL so refresh, deep-linking and sharing return to the selected question.
- A question may appear in multiple collections; order is specific to the collection.

**Mobile behavior:**
- Provide a clearly labelled Questions control that opens the ordered collection list.
- Selecting a question closes the list and moves focus to the selected question heading.
- Previous/next remains available in the reading experience.
- Avoid nested scroll traps.

**Acceptance criteria:**
- The learner can navigate to any question in the collection without returning to a category grid.
- Current item and completion state are distinguishable without relying on color.
- Refreshing or sharing the URL opens the same question and collection context.
- Empty collections and unavailable questions have explicit states.
- The collection list contains only published content visible to the current user.

### 4.4 Question detail

**Purpose:** Deliver a deep, readable learning resource.

**Required metadata when applicable:** title, technology, optional subject, primary topic, category/collection context, difficulty, estimated reading time, version context and publication/review information where appropriate.

**Content structure:** Render the approved typed content blocks using the question editorial template. Common sections include orientation/key takeaway, explanation, internal working, diagrams, examples/code, testing and validation, common mistakes, best practices, follow-ups, practical relevance and references. Optional sections are omitted when not applicable; never render empty headings.

**Learner actions:**
- Bookmark/unbookmark (signed-in only).
- Mark complete/reopen completion (signed-in only).
- Navigate previous/next within the current collection.
- Follow typed links to related questions, lessons and exercises.

**Acceptance criteria:**
- Public visitors can read the full published question.
- A personal action by an anonymous visitor triggers a sign-in prompt that preserves the intended item/action.
- Completion changes only after an explicit learner action.
- Completion and bookmark state are personal and never leak across accounts.
- Code blocks, diagrams, references and long-form sections remain usable on mobile.
- Draft, unpublished and archived content is not exposed through public routes or search.

## 5. Roadmaps, study plans and practical learning

### 5.1 Roadmap detail

**Purpose:** Show a curated progression of concepts and dependencies.

**Acceptance criteria:**
- Explain the roadmap goal, intended audience and technology.
- Display ordered concepts/stages and their relationships.
- Link each item to available questions or lessons.
- Public visitors can inspect the roadmap.
- A roadmap is not presented as the practical curriculum or a personal schedule.
- Learner enrollment/progress never mutates the shared roadmap definition.

### 5.2 Curated study-plan detail

**Purpose:** Present a curated schedule or sequence a learner can follow.

**Acceptance criteria:**
- Show the intended outcome, recommended sequence and estimated effort where defined.
- Signed-in learners can follow/enroll and track their own progress.
- Anonymous visitors can inspect published plans.
- Learner state is separate from the canonical plan.
- Custom plan creation, adaptive scheduling and calendar integration are deferred.

### 5.3 Practical learning path overview

**Purpose:** Explain the ordered Java curriculum from foundations to production-level engineering.

**Approved hierarchy:** Learning Path → Stage → Lesson → Exercise.

**Acceptance criteria:**
- Show path outcomes, prerequisites, stages and estimated effort where defined.
- Each stage shows its lessons and associated exercises.
- Do not introduce a separate Module level in the MVP.
- Public visitors can inspect the curriculum.
- Signed-in learner progress is based on explicit completion records and defined path rules.
- Paynex-linked assignments appear only after their prerequisite learning has been introduced.
- The curriculum definition is not mutated by a learner's personal progress.

### 5.4 Lesson detail

**Purpose:** Teach a focused practical concept and prepare the learner for an exercise.

**Acceptance criteria:**
- Show title, objectives, prerequisites and reading/hands-on estimates where defined.
- Render the approved lesson template and typed content blocks.
- Provide code examples, testing/validation guidance and common pitfalls where relevant.
- Link to related questions and exercises.
- Signed-in learners can bookmark and explicitly mark complete/reopen.
- Exercises are performed in the learner's own development environment; do not imply in-browser code execution.

### 5.5 Exercise detail

**Purpose:** Give the learner an actionable task with a clear definition of done.

**Acceptance criteria:**
- Show objective, prerequisites, task instructions and expected deliverables.
- Include measurable acceptance criteria and validation/testing guidance.
- Separate required work from optional extension challenges.
- Link to relevant lesson and question material.
- A learner can explicitly record completion if exercise completion is included in the learner-state model.
- No code execution sandbox is implied by the exercise page.

## 6. Signed-in learner experience

### 6.1 Dashboard

**Purpose:** Help a learner resume and understand meaningful progress.

**Priority order:**
1. Continue/resume learning.
2. Practical path progress.
3. Recent meaningful learning activity.
4. Bookmarks shortcut.
5. Calendar activity heatmap.

**Acceptance criteria:**
- Dashboard requires authentication and shows only the current learner's data.
- Resume links to the most relevant recent/in-progress content and restores the correct canonical destination.
- Progress uses explicit completion records and documented denominators; it never treats page views as completion.
- Empty state guides a new learner to Java fundamentals or another appropriate starting point.
- Activity history contains qualifying learning actions only.
- Heatmap and chronological activity list represent the same underlying events.
- No streak, points, badges or leaderboard are shown in the MVP.

### 6.2 Bookmarks

**Purpose:** Provide a durable personal list of saved questions, lessons and resources.

**Acceptance criteria:**
- Bookmarking requires authentication.
- Add/remove actions provide immediate, accessible confirmation.
- Bookmarks survive sign-out/sign-in and are scoped to the learner.
- Opening a bookmark resolves to the canonical content URL.
- If content is archived or unavailable, the learner sees a clear unavailable state rather than a broken page.
- Bookmark changes do not count as daily learning activity.

### 6.3 Progress and completion

**Purpose:** Reflect learner-declared completion consistently across content navigation, dashboard and practical path.

**Acceptance criteria:**
- Completion is an explicit action; opening or scrolling through content does not complete it.
- A learner can reopen an item where the content type supports reopening.
- Completion records retain content identity and completed revision.
- Progress aggregation uses only the approved completion rules for that path/collection.
- Published content revisions do not silently erase historical completion.
- The same completion state is reflected consistently in the question list, lesson/path view and dashboard.

### 6.4 Activity history and heatmap

**Purpose:** Show meaningful learning actions over time.

**Qualifying events:** Explicitly completing a question, lesson or exercise; a separately defined meaningful exercise checkpoint may qualify if the product records it.

**Non-qualifying events:** Page views, refreshes, theme changes, bookmark add/remove, passive tab-open duration.

**Acceptance criteria:**
- A qualifying event is recorded once per actual learner action and associated with the learner and content.
- Heatmap day grouping follows the learner's configured timezone; timezone handling and historical recalculation rules must be specified in architecture.
- The chronological activity list and heatmap are consistent.
- No minimum learning duration is inferred from browser presence.
- Streaks are not part of the MVP.

## 7. Search and resources

### 7.1 Search

**MVP scope:** Published questions, lessons, topics, categories and curated resources.

**Initial filters:** Technology, content type, category/topic and difficulty where applicable.

**Acceptance criteria:**
- Search is available to anonymous and signed-in visitors.
- Results contain title, content type, technology and useful context such as category/topic or difficulty where available.
- Draft, unpublished and archived content is excluded from public results.
- Selecting a result opens its canonical URL.
- Filters can be combined and cleared.
- No-results state explains how to broaden or clear the query.
- Search does not claim semantic/AI behavior, personalization, typo tolerance or advanced ranking in the MVP.

### 7.2 Resources

**Acceptance criteria:**
- Published resources can be browsed and searched.
- Resource metadata identifies title, resource type, technology/topic context and destination.
- External destinations are clearly identified.
- Broken or removed external destinations can be reported or reviewed through content maintenance.
- Bookmarking a resource requires sign-in.

## 8. Admin workspace

### 8.1 Access and shell

- One trusted Administrator role is the initial operating model.
- Admin access is explicitly granted; ordinary learner accounts cannot access admin functions.
- Every protected page and operation is authorized server-side, including preview and content APIs.
- Hiding an admin link in the UI is not a security control.
- Admin actions that change publication state or taxonomy are audited.

### 8.2 Content list

**Acceptance criteria:**
- List supports content type, title/slug, technology, status, difficulty and updated-time context where applicable.
- Search and filters can be combined and cleared.
- Create/edit actions are available only to an authorized administrator.
- List clearly distinguishes Draft, Published, Unpublished and Archived states.
- Empty, loading and failure states are defined.
- Bulk destructive operations are not required for the MVP.

### 8.3 Question and lesson authoring

**Acceptance criteria:**
- Editor captures the approved metadata and structured content envelope.
- Question and lesson templates share the typed block model but present different editorial structures.
- Only the restricted Markdown subset is allowed within prose blocks; arbitrary MDX, JSX, scripts, HTML and event handlers are not accepted.
- Editor supports draft save, validation, preview and explicit publish/unpublish/archive actions.
- Validation checks required metadata, block structure, relationships, references and version context when required.
- Unsaved changes are clearly identified; accidental navigation warns before discarding edits.
- Preview uses the learner-facing rendering path but is restricted to authorized admins.
- Published revisions are immutable; edits create a new draft revision rather than modifying the published snapshot.

### 8.4 Taxonomy management

**Acceptance criteria:**
- Admin can create/edit topics and categories and associate content according to the approved taxonomy rules.
- A Topic is a reusable concept; a Category is a curated ordered collection.
- Category ordering is maintained on the category membership association, not by duplicating the question.
- Before archive/removal, show inbound relationships and affected category/path placements.
- Prevent operations that orphan references unless the administrator completes an explicit reassignment/migration.
- All high-impact taxonomy actions are confirmed and audited.

### 8.5 Publish, unpublish and archive

**Acceptance criteria:**
- Drafts are not visible publicly, in public search or sitemap.
- Publishing requires valid content and explicit administrator action.
- Published content is exposed through stable canonical URLs.
- Unpublish/archive removes content from public discovery while preserving historical learner references.
- Permanent deletion is restricted to never-published content with no dependencies, as defined in the approved content contract.
- Show dependency impact before archive/removal.
- Audit actor, action, target, timestamp and relevant before/after state.

## 9. Cross-screen consistency rules

- One canonical content identity and URL are used across search, bookmarks, related content and learner progress.
- Personal state is separate from shared content.
- Completion and bookmark indicators use the same state and labels everywhere.
- The current collection/path context is preserved when navigating between related items.
- Content status is consistent across admin list, editor, preview and public discovery.
- No public surface leaks drafts or private learner data.
- All published content uses the same approved rendering contract regardless of whether it is served from mock fixtures or a future database repository.

## 10. Proposed MVP acceptance checklist

The MVP is functionally ready for implementation planning when:

- [ ] A public visitor can browse and read the published Java question and practical learning catalogue without an account.
- [ ] Question collections use an ordered side navigation on desktop and an accessible drawer/sheet on mobile.
- [ ] Question pages render the approved content model and support stable deep links.
- [ ] Practical curriculum follows Learning Path → Stage → Lesson → Exercise.
- [ ] Search covers the approved published content types and initial filters.
- [ ] Sign-in unlocks learner bookmarks, explicit completion, progress, resume and activity history.
- [ ] Dashboard and question/path views agree on learner state.
- [ ] Heatmap and recent activity are based on meaningful learning events; no streak is included.
- [ ] A single trusted Administrator can manage content and taxonomy through a protected CMS workflow.
- [ ] Draft preview, validation, publish, unpublish and archive behave as specified.
- [ ] Content revision and learner history rules are preserved.
- [ ] Responsive and keyboard behavior is specified and testable against WCAG 2.2 Level AA for every applicable screen and interaction state.
- [ ] Every MVP feature has acceptance criteria and known dependencies.
- [ ] Product owner approves the final screen/interaction specification.

## 11. Approved UX decisions

The previously open UX questions are resolved by [Product and content closure recommendations](../product/product-and-content-closure-recommendations.md). The approved choices cover navigation grouping, no collection-local search in the first release, generated in-page table of contents for long pages, accessible mobile question drawer behavior, activity range and retention, required-unit progress aggregation, curated study-plan inclusion, per-content metadata, WCAG 2.2 AA/browser support, and archived URL behavior.

Any future change to these behaviors must update this specification through a reviewed documentation PR.

## 12. Approval boundary

This document is Approved for MVP screen behavior and acceptance criteria. It will not approve architecture, framework/library choices, API or database design, authentication provider, engineering standards, DevOps, deployment or application implementation.

No application code or scaffolding should begin until all product, architecture, technology and engineering/DevOps approval gates are complete.
\n\n## 13. M1.1 delivery allocation\n\nThe shared public application shell, responsive global navigation, anonymous search entry/results experience, basic filters over the currently available published catalogue, and light/dark/system theme behavior are delivered as M1.1. Search must never imply coverage of content types that are not yet present in the published catalogue. Authentication, learner state, admin workflows, persistent catalogue/search infrastructure and the practical curriculum remain in their separately approved milestones. See [M1.1 — Global public experience](../delivery/m1-1-global-public-experience.md) for implementation-specific acceptance criteria.\n