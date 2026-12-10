---
title: Bytewise learner and administration product decisions
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise learner and administration product decisions

## 1. Purpose and status

This document records the approved product behavior for anonymous visitors, signed-in learners and administrators.

The product owner explicitly approved the nine decisions recorded below. The decisions establish product behavior and initial scope; they do not select an authentication provider, database, API, frontend implementation or deployment platform. They do not select an authentication provider, database, API, frontend implementation or deployment platform. No application code or scaffolding is authorized.

## 2. Recommended product principles

1. Reading published learning content should remain frictionless and not require an account.
2. Personal learning state should belong to an authenticated learner and synchronize across their devices.
3. Progress should represent an intentional learning action, not passive page views.
4. Activity and streak metrics should be transparent, predictable and useful rather than gamified vanity metrics.
5. Admin permissions must be enforced by trusted server-side application logic.
6. Start with a small, understandable publishing workflow; add role complexity only when the operating model requires it.
7. Keep curated learning plans distinct from a learner's personal schedule and progress.

## 3. Anonymous visitor behavior

**Approved decision:** Anonymous visitors can browse and read all published public content, search, change the theme, and navigate roadmaps and learning paths.

Do not promise cross-device or durable personal progress to anonymous visitors. Avoid silently creating a persistent learner identity.

Optional local convenience, such as remembering the theme or last-opened page on the same browser, may be considered separately. It must be clearly distinguished from account-backed progress and must not be required for the public reading experience.

Sign-in prompts should appear when a visitor explicitly attempts a personal action such as bookmarking, marking an item complete or saving a personal plan. Preserve the intended destination/action through authentication where practical.

## 4. Signed-in learner state

**Approved decision:** Store personal learning state separately from shared content and associate it with a stable learner identity and stable content identity.

Approved learner capabilities:

- Bookmark and remove bookmarks for questions, lessons and resources.
- Explicitly mark a question, lesson or exercise complete and optionally reopen it.
- View progress for a learning path based on its defined completion rules.
- Resume a recently visited or in-progress item.
- Review recent learning activity and daily summaries.
- Maintain personal preferences such as theme.

Completion should not be inferred merely because a page was opened or remained visible. The learner should take an explicit action, unless a future content type has a separately approved completion rule.

A completion record should retain the content identity and the revision completed. If a materially changed revision is published, preserve historical completion and surface a review/re-completion state only under the approved revision policy. Do not silently erase a learner's history.

## 5. Daily activity, history and streak

**Approved decision:** Treat the activity stream as a record of meaningful learning actions, not a feed of every page view.

Qualifying activity events:

- Marking a question, lesson or exercise complete.
- Completing a meaningful exercise/checkpoint, if the product records that action.
- Adding or removing a bookmark should not count as learning activity by default.
- Opening or refreshing a page should not count as learning activity.

The activity history is presented as a calendar heatmap plus a chronological recent-activity list. These are complementary views, not separate sources of truth.

Streak mechanics are deferred from the first MVP. If introduced later, define:
- Which events qualify.
- Which timezone determines a calendar day.
- Whether a minimum number of actions or learning minutes is required.
- How missed days, travel and timezone changes are handled.
- Whether a grace/freeze mechanism exists.

Do not infer learning duration from tab-open time. Do not label a day active based solely on passive browsing.

## 6. Study plans and roadmaps

**Approved decision:** Separate three concepts:

- **Roadmap:** A curated view of concepts and their recommended progression. It is primarily for discovery and understanding dependencies.
- **Learning path:** The structured practical curriculum with stages, lessons and exercises.
- **Study plan:** A schedule or sequence that helps a learner decide what to study and when.

The first release uses curated roadmaps and curated study plans. Allow a signed-in learner to follow/enroll in a plan and track progress without editing the canonical plan.

Defer fully customizable plans, automatic plan generation, calendar integrations and adaptive scheduling until the Java learning experience has been validated.

A learner's enrollment/progress must not mutate the shared roadmap or plan definition.

## 7. Search scope and behavior

**Recommendation for the initial catalogue:** Search published questions, lessons, topics, categories and curated resources. Include technology and content-type context in results.

Initial filters:
- Technology.
- Content type.
- Category or topic.
- Difficulty where meaningful.

Search should:
- Exclude drafts, unpublished and archived content from public results.
- Support title and relevant body/metadata terms.
- Preserve stable links to canonical content.
- Provide a useful no-results state and clear filter reset.
- Avoid implying semantic/AI search unless that capability is deliberately selected and evaluated.

Advanced ranking, typo tolerance, personalization, autocomplete and semantic search can be evaluated after the size and usage of the Java catalogue are known.

## 8. Admin roles and publishing workflow

**Approved decision for the initial operating model:** Start with one trusted Administrator role that can manage taxonomy and content, preview, publish, unpublish and archive. Keep permissions logically distinct in the authorization model so separate roles can be introduced later without redesigning every operation.

Do not assume that every signed-in account is an administrator. Admin access must be granted explicitly and checked server-side for every protected operation, including APIs and draft preview.

Future role separation may be introduced if multiple contributors are added:

| Capability | Author | Reviewer | Publisher | Administrator |
|---|---:|---:|---:|---:|
| Create/edit own drafts | Yes | Optional | Optional | Yes |
| Edit assigned drafts | Yes | Yes | Yes | Yes |
| Submit for review | Yes | Yes | Yes | Yes |
| Approve/reject review | No | Yes | Optional | Yes |
| Publish/unpublish | No | No | Yes | Yes |
| Manage taxonomy | No | No | Optional | Yes |
| Manage roles and access | No | No | No | Yes |
| View audit history | Scoped | Scoped | Scoped | Yes |

The table is a future role model, not a requirement to implement all roles in the MVP.

Approved content lifecycle:
1. Author creates or edits a draft.
2. Content is validated and previewed.
3. For a single-admin MVP, the same administrator may publish after review.
4. When multiple contributors exist, a separate reviewer/publisher workflow can be enabled.
5. Publish, unpublish, archive and deletion actions are audited.

## 9. Content removal and learner references

Apply the approved content-contract rule: unpublish or archive by default; permanent deletion is exceptional and restricted to never-published content with no dependencies.

Before archive or removal, show the administrator known inbound relationships, category/path placements and learner-state references. Preserve learner history and resolve public URLs through an explicit unavailable/redirect policy.

A user-facing action should not imply that archiving removes historical learner records.

## 10. Recommended MVP boundary

The following is the approved initial prioritization.

### Core MVP candidates

- Public browsing and reading of published Java content.
- Technology, category, topic and content-type discovery.
- Question collection side navigation and detailed question pages.
- Practical Java learning path with stages, lessons and exercises.
- Basic search across the initial published catalogue.
- Authentication and learner profile.
- Bookmarks.
- Explicit completion for questions and lessons.
- Basic progress/resume experience.
- Theme preference.
- Protected admin content and taxonomy management.
- Draft validation, preview, publish, unpublish and archive.
- Responsive and accessible learner/admin experiences.

### Defer until the learning loop is validated

- Streaks, points, badges and leaderboards.
- Advanced activity analytics and elaborate dashboards.
- Custom study-plan builder and adaptive scheduling.
- Multiple granular admin roles unless multiple contributors require them.
- Personalized or AI-powered search.
- AI tutor, social feed and notifications.
- Additional technology courses beyond the Java flagship.

## 11. Privacy and data minimization

- Collect only learner data needed to provide the stated personal features.
- Explain what activity is recorded and how it appears in the dashboard.
- Do not treat passive page views as evidence of learning.
- Keep learner state inaccessible to other learners.
- Restrict administrative access to learner data to a documented operational need.
- Define account export/deletion and retention requirements during security and data-lifecycle design.
- Avoid collecting sensitive personal information that is not needed for a learning platform.

## 12. Approved product decisions

The product owner approved these decisions:

1. Anonymous visitors can read and search, but personal progress/bookmarks require sign-in; no anonymous cross-device progress.
2. Completion is explicit, not inferred from page views.
3. Daily activity counts meaningful learning actions; passive views and bookmarks do not qualify.
4. Heatmap and recent activity list are the preferred activity presentation; streaks are deferred.
5. Roadmaps, learning paths and study plans are distinct; the first release uses curated plans rather than a custom plan builder.
6. Initial search covers published questions, lessons, topics, categories and resources with basic filters.
7. Start with one trusted Administrator role; preserve a path to separate author/reviewer/publisher roles later.
8. The MVP includes bookmarks, explicit completion and basic progress/resume, while advanced gamification and personalization are deferred.
9. Archive/unpublish defaults preserve learner history and references, consistent with the approved content contract.

These approved product behaviors and scope boundaries do not approve architecture, technology selections, engineering/DevOps foundations or application implementation. It would not approve architecture, technology selections, engineering/DevOps foundations or application implementation.

## 13. Related source-of-truth documents

- [Product Requirements](../PRODUCT_REQUIREMENTS.md)
- [Information Architecture and User Journeys](information-architecture-and-user-journeys.md)
- [Content Contract Decisions](content-contract-decision-proposals.md)
- [Content Data Contract](content-data-contract.md)
