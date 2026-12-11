---
title: Bytewise M1.1 — Global public experience
status: Approved for implementation
version: 1.0
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0004, 0006, 0008, 0011]
---

# Bytewise M1.1 — Global public experience

## 1. Purpose

M1.1 closes the shared public-experience requirements that were intentionally outside the first M1 question-content vertical slice. It does not redefine the product or pull later authenticated, persistence or CMS milestones forward.

This milestone is explicitly authorized by the product owner on 2026-12-10.

## 2. Source-of-truth requirements

This milestone traces to:
- Product Requirements: public discovery, search and light/dark themes.
- Learner and Admin Product Decisions: anonymous visitors may search and change theme; public search excludes unpublished content.
- MVP UX Functional Specification: section 3 shared shell, section 3.3 theme, section 7.1 search.
- Information Architecture: primary navigation and search-results screen.
- Learner/Admin Wireframes: global header and responsive navigation patterns.
- Design System: theme parity, semantic tokens, accessible interaction and responsive layout.
- ADR 0003/0004/0006/0008/0011: Next.js App Router, Tailwind, modular boundaries, selected UI primitives and server-first application boundary.

## 3. Scope

### Included
- Shared responsive public application header and navigation.
- Visible navigation to only routes/features that are actually available.
- Global search entry available to anonymous visitors.
- Search results page over currently available published catalogue data.
- Initial filters for technology, content type, category, topic and difficulty.
- Search across question title, summary, metadata and authored content blocks.
- Canonical result links, result count, clear filters, initial prompt and no-results state.
- Light, dark and system theme preferences.
- System preference detection when no explicit preference exists.
- Same-browser persistence for an explicit theme choice. M1.1 stores this anonymous preference in browser localStorage only; it is not learner identity or cross-device state. Account-synchronized preferences remain in the learner-state milestone.
- Keyboard-operable controls, visible focus and responsive/mobile navigation.
- Automated unit/component and browser coverage.

### Explicitly excluded
- Database, migrations, seed changes or a dedicated search service.
- Search over lessons/resources until those content types are actually available in the published catalogue.
- Authentication, account entry, learner dashboard, bookmarks, completion, progress or activity.
- Admin navigation, authoring, publishing or role management.
- Personalized, semantic/AI, typo-tolerant, autocomplete or advanced ranked search.
- Roadmap, study-plan or practical-learning routes that are not implemented and published.
- Paynex integration, code execution or hosted deployment.

## 4. Functional acceptance criteria

1. Every public route renders the same shared header.
2. Desktop navigation exposes Home, Technologies and the available Java question collection; it does not advertise unavailable routes.
3. Mobile navigation is keyboard-operable and keeps search/theme reachable.
4. Search works without authentication and uses GET query parameters so results are shareable and refresh-safe.
5. Only published catalogue items are searchable.
6. Search matches case-insensitively across title, summary, technology, category, topic, difficulty, prerequisites, objectives and authored content blocks.
7. Search filters can be combined and cleared.
8. Search result opens the canonical question URL and displays technology/type/category/topic/difficulty context.
9. Empty query state explains how to begin; no-results state explains how to broaden the search.
10. Theme selector exposes System, Light and Dark. System follows the OS preference; explicit choices persist in local storage.
11. Theme is applied before first paint where possible to avoid a flash of the wrong theme.
12. All new controls have accessible names, keyboard operation and visible focus. No behavior relies on hover or color alone.
13. Existing M1 question navigation and content rendering remain unchanged.
14. No new runtime dependency or external service is introduced.

## 5. Architecture and implementation boundaries

- Keep the public search read path server-rendered using the existing mock content repository/catalogue.
- Keep matching/filtering in the dedicated search module; the content module provides validated published catalogue data.
- Keep the shared header as a reusable application component; isolate theme state in a small client component.
- Do not introduce TanStack Query for server-rendered search results.
- Do not introduce API routes, database adapters, or persistence beyond the explicitly approved local theme preference.
- Preserve the existing content contract and published-status guard.

## 6. Verification

Required:
- Prettier, ESLint, TypeScript and production build.
- Unit tests for case-insensitive matching, body/metadata matching, combined filters and draft exclusion.
- Component tests for theme selection and persistence.
- Playwright tests for global navigation, search result/deep link, no-results state, theme switching and persistence after reload.
- Keyboard-only review of header, search and mobile navigation.
- Manual screen-reader review remains part of the WCAG 2.2 AA release evidence; automated axe checks alone are not a conformance claim.

## 7. Exit criteria

M1.1 is complete only when all acceptance criteria are implemented, automated checks pass on the PR head, the public journey is verified in a browser, and the documentation/status record is updated. The PR must target `main` from a feature branch. The owner reviews and merges it.

M1.1 does not mark M1's outstanding manual WCAG review complete. M2 remains a separate milestone and requires its own authorization.
