---
title: Bytewise learner and admin low-fidelity wireframes
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise learner and admin low-fidelity wireframes

## 1. Purpose and status

This document turns the approved product direction and information architecture into low-fidelity screen structures and interaction requirements.

These are structural wireframes, not visual designs. They define information hierarchy, key controls, responsive behavior and screen states. They do not select a frontend framework, component library, CSS system or implementation architecture.

Content taxonomy and curriculum hierarchy decisions are recorded in their respective source-of-truth documents. Where a screen depends on an unresolved decision, that dependency is called out.

## 2. Shared application shell

### Desktop shell

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ BYTEWISE     Technologies  Roadmaps  Practical  Resources       Search  ☾  │
│                                                                    Sign in  │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│                         Page content                                        │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

For authenticated learners, replace Sign in with an account menu and expose Dashboard and Bookmarks in the account/navigation area. Administration is shown only to authorized admins and must be protected server-side.

### Mobile shell

```text
┌──────────────────────────────┐
│ ☰  BYTEWISE             ☾  ◉ │
├──────────────────────────────┤
│                              │
│        Page content          │
│                              │
└──────────────────────────────┘
```

- The menu opens an accessible navigation drawer.
- Search remains reachable without navigating through multiple nested menus.
- Theme and account actions have accessible names and visible focus.
- Do not rely on hover for navigation or essential information.

## 3. Java technology landing page

### Desktop structure

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Java                                                                         │
│ Learn Java from fundamentals to production backend engineering.              │
│ [Start practical path]  [Explore questions]                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ Choose how to learn                                                          │
│                                                                              │
│ Question-based learning                 Practical learning                  │
│ Browse concepts, deep explanations      Follow an ordered curriculum,       │
│ and interview follow-ups.               build projects and validate work.   │
│ [Browse Java questions]                 [View Java path]                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ Recommended starting points                                                  │
│ - Java fundamentals                                                         │
│ - Object-oriented programming                                               │
│ - Collections                                                               │
│ - Exceptions and concurrency                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Roadmaps and study plans                 Curated resources                   │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Requirements

- Clearly distinguish the question track from the practical track.
- Do not imply that a learner must sign in to read published content.
- Show course status honestly (for example, available, coming later); do not present unfinished technologies as active courses.
- Keep the first Java action obvious without overwhelming the page with every category.

## 4. Category question collection and question detail

### Desktop layout

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Java / Categories / Java Collections Questions                              │
│ Java Collections Questions                         Search questions  [🔎]   │
├───────────────────────┬──────────────────────────────────────────────────────┤
│ QUESTION LIST         │ How does HashMap work internally?                    │
│                       │ Java · Intermediate · ~8 min read                    │
│ ● What is Collection? │                                                      │
│ ● List vs Set         │ Short orientation / key takeaway                    │
│ ✓ List vs ArrayList   │                                                      │
│ ▶ HashMap internals   │ Detailed explanation                                 │
│ ○ Hash collisions     │ - Concept and mental model                           │
│ ○ ConcurrentHashMap   │ - Internal working / lifecycle                       │
│                       │ - Diagram where useful                              │
│                       │                                                      │
│                       │ Code example                                          │
│                       │ Testing and validation                               │
│                       │ Common mistakes and edge cases                       │
│                       │ Best practices and trade-offs                        │
│                       │ Follow-up questions                                   │
│                       │ Related lessons and exercises                       │
│                       │ References and version notes                         │
│                       │                                                      │
│                       │ [Bookmark] [Mark complete]                           │
│                       │ [← Previous question] [Next question →]              │
└───────────────────────┴──────────────────────────────────────────────────────┘
```

Legend:
- ▶ current question.
- ✓ completed by the signed-in learner.
- ○ not yet completed / no saved completion.
- ● neutral list marker for a public visitor where learner state is unavailable.

The actual visual treatment must not rely on color alone. Use text, icon semantics and accessible labels to distinguish states.

### Behavior

- The left list represents one explicitly ordered Category/learning collection, not every question in the technology.
- The current question remains highlighted while scrolling the main content.
- Selecting a question updates the main reading region and route/URL so the item can be shared and refreshed.
- Previous/next follows the collection's explicit order.
- Search/filter within a very long collection is optional and should not replace the curated order.
- For public visitors, do not display fake or inferred progress.
- For signed-in learners, completion and bookmark state are personal data and must load independently of shared content.
- Authentication prompts should preserve the intended question and action.
- A question may be present in more than one collection; its position is collection-specific.

### Mobile layout

```text
┌──────────────────────────────┐
│ Java / Collections           │
│ HashMap internals            │
│ [☰ Questions (12)]           │
├──────────────────────────────┤
│ How does HashMap work        │
│ internally?                  │
│ Java · Intermediate · 8 min  │
│                              │
│ Key takeaway                 │
│                              │
│ Explanation                  │
│                              │
│ Diagram                      │
│                              │
│ Code example                 │
│                              │
│ Testing / mistakes / tips    │
│                              │
│ [Bookmark] [Complete]        │
│ [Previous]       [Next]      │
└──────────────────────────────┘
```

- Questions opens a keyboard-accessible drawer or sheet containing the ordered list.
- Selecting an item closes the drawer and moves focus predictably to the question heading.
- Previous/next remains available without opening the drawer.
- Avoid trapping the learner in a nested scroll region on small screens.
- Preserve the reading position only where it is useful and predictable.

### Question page content hierarchy

1. Title, short description, technology, difficulty and estimated reading time.
2. Short answer/orientation.
3. Learning objectives and prerequisites when useful.
4. Explanation and internal working.
5. Diagram or execution flow where useful.
6. Code examples with language/version context.
7. Testing and validation.
8. Common mistakes and edge cases.
9. Best practices and trade-offs.
10. Follow-ups and related learning items.
11. References and review/version notes.

Optional sections should be omitted when not relevant; do not render empty headings.

## 5. Practical learning path overview

### Desktop structure

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Java Practical Path                                                          │
│ From Java foundations to a production-style backend capstone                │
│ Prerequisites · Estimated effort · Learning outcomes                        │
│ [Start learning]                                                             │
├──────────────────────────────┬───────────────────────────────────────────────┤
│ PATH OUTLINE                 │ Selected stage / path overview                │
│                              │                                               │
│ 1. Java foundations          │ What you will learn                           │
│    1.1 Syntax and types       │                                               │
│    1.2 OOP                    │ Outcomes and prerequisites                    │
│    1.3 Collections            │                                               │
│                              │ Lessons and exercises                         │
│ 2. Backend foundations       │                                               │
│    2.1 HTTP and REST          │ Related question bank                        │
│    2.2 Spring Boot            │                                               │
│                              │                                               │
│ 3. Production engineering    │                                               │
│                              │                                               │
│ 4. Paynex capstone           │                                               │
└──────────────────────────────┴───────────────────────────────────────────────┘
```

### Requirements

- Show the full path structure and prerequisites before asking a learner to start.
- Clearly distinguish stages, lessons and exercises in labels and hierarchy.
- Show progress only for signed-in learners with a defined completion rule.
- Allow public visitors to inspect the curriculum.
- Each lesson links to relevant question-based explanations.
- Paynex assignments are introduced only when the learner has reached the necessary prerequisites.

### Lesson detail structure

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Java Practical Path / Stage 1 / Module 2                                     │
├───────────────────────┬──────────────────────────────────────────────────────┤
│ STAGE / LESSON OUTLINE │ Lesson: Working with Java collections                │
│                       │ Objectives                                           │
│ ✓ Previous lesson     │ Prerequisites                                        │
│ ▶ Current lesson      │                                                      │
│ ○ Next lesson         │ Explanation and examples                             │
│                       │                                                      │
│ Exercises             │ Guided implementation                               │
│ - Exercise 1          │                                                      │
│ - Exercise 2          │ Validation checklist                                 │
│                       │                                                      │
│                       │ Related questions                                   │
│                       │ [Bookmark] [Mark complete]                           │
│                       │ [Previous lesson] [Next lesson]                      │
└───────────────────────┴──────────────────────────────────────────────────────┘
```

Exercises are completed in the learner's own development environment. Bytewise provides instructions, acceptance criteria and validation guidance; it does not promise an in-browser code execution environment.

## 6. Learner dashboard

### Desktop structure

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Your learning                                                               │
├──────────────────────────────────────────────────────────────────────────────┤
│ Continue learning                                                           │
│ Java · Collections · HashMap internals                         [Resume]     │
├──────────────────────────────────────────────────────────────────────────────┤
│ Practical path progress                 Recent activity                     │
│ Java practical path                     - Completed lesson                  │
│ [Meaningful progress indicator]         - Studied question                   │
│                                         - Bookmarked resource                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Bookmarks                             Activity history                      │
│ Saved questions, lessons              Daily activity view, once semantics   │
│ and resources                         and privacy are approved               │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Requirements

- The primary action is resume learning.
- Progress calculations must be based on explicit completion rules, not page views.
- Distinguish completed content from viewed content.
- Empty states should guide a new learner toward Java fundamentals.
- Activity history must use a documented event definition and avoid exposing private activity to other learners.
- A rolling 12-month activity heatmap and recent meaningful activity are in scope; streaks are deferred.

## 7. Admin content management

### Admin content list

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Administration / Content                                                    │
│ [Questions] [Lessons] [Topics] [Categories] [Learning paths]                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ Search title/slug   Technology   Status   Difficulty   [Filter] [+ Create]  │
├──────────────────────────────────────────────────────────────────────────────┤
│ Title                     Type       Status       Updated       Actions      │
│ HashMap internals         Question   Published    10 Dec        Edit · ...   │
│ Java generics             Question   Draft        09 Dec        Edit · ...   │
│ Collections lesson        Lesson     In review    08 Dec        Edit · ...   │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Search and filters should work together.
- Show status, content type and last-updated information.
- Actions depend on the admin's server-authorized role.
- Destructive or high-impact actions require dependency checks and confirmation.

### Question editor

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Create question                                      [Save draft] [Preview]  │
├──────────────────────────────────────────────────────────────────────────────┤
│ CONTENT METADATA                       │ CONTENT AUTHORING                   │
│                                       │                                     │
│ Title                                 │ Short description                   │
│ Slug                                  │ Question statement                  │
│ Technology                            │ Learning objectives                 │
│ Subject (optional)                    │ Prerequisites                       │
│ Primary topic                         │ Explanation sections                │
│ Additional topics                     │ Code examples                       │
│ Categories + collection order        │ Diagrams / callouts                 │
│ Difficulty                            │ Testing and validation              │
│ Estimated read minutes                │ Common mistakes                     │
│ Version context                       │ Best practices                      │
│ Tags                                  │ Follow-up questions                 │
│ References                            │ Related lessons / exercises         │
│                                       │                                     │
│ Status / author / review metadata     │ [Preview as learner]                │
└──────────────────────────────────────────────────────────────────────────────┘
```

The final editor may use tabs or a single-column flow; the wireframe is about the fields and authoring sequence, not a mandatory two-column UI.

### Authoring workflow

1. Create a draft.
2. Enter required metadata and content.
3. Validate relationships and references.
4. Preview the learner-facing page.
5. Save or submit for review according to the approved role model.
6. Publish only with explicit permission.
7. Record the authoring/publishing action in audit history.

The system must warn about unsaved changes and invalid or cross-technology relationships. Public routes, search and sitemap must never expose drafts.

### Taxonomy management

- Provide dedicated management views for Topics and Categories.
- A Topic represents a concept; a Category represents a curated ordered collection.
- Show linked questions, lessons and other content before allowing archive/removal.
- Category membership ordering is managed within the Category, not on the Question itself.
- Prevent deleting a Topic or Category when dependencies would be orphaned unless a defined migration/reassignment action is completed.

## 8. Shared visual and interaction requirements

These are design requirements, not a selected design system:
- Responsive layouts with deliberate desktop, tablet and mobile behavior.
- Semantic heading hierarchy and landmarks.
- Keyboard access to navigation, drawers, menus, forms and code controls.
- Visible focus indicators.
- Accessible names and status announcements for bookmark/completion actions.
- Color contrast suitable for both light and dark themes.
- Do not communicate completion, difficulty or status by color alone.
- Code blocks support horizontal scrolling without breaking the page layout.
- Long-form reading uses a comfortable line length and spacing.
- Respect reduced-motion preferences.
- Loading, empty, error, not-found, forbidden and validation states are designed, not left to browser defaults.

## 9. Unresolved design decisions

1. Exact global navigation grouping and labels.
2. Whether the question list has collection-local search/filter in the first release.
3. Whether question content includes an in-page table of contents by default or only for long pages.
4. Exact mobile drawer behavior and whether it is modal or non-modal.
5. Separate Module level in the practical curriculum.
6. Whether learner completion is explicit for all content types.
7. Which dashboard metrics and activity events are included in MVP.
8. Admin roles and whether review/publish require separate permissions.
9. Final rich-content editor interaction and supported block types.
10. Exact taxonomy reassignment/archive behavior.

## 10. Approval status and boundary

These low-fidelity wireframes are Approved as layout and interaction references. Final visual styling, typography, color, spacing and component variants are governed by the design system. Approval does not itself authorize product-feature implementation.

These wireframes do not authorize application implementation or select a frontend technology, component library or visual design system. Screen-level acceptance criteria are consolidated in [MVP UX and functional specification](mvp-ux-functional-specification.md).
