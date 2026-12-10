---
title: ADR 0005 — TanStack Query for server state
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003]
---

# ADR 0005: TanStack Query for server state

- **Status:** Proposed — pending review
- **Date:** 2026-12-10

## Context

Bytewise will read published questions, topics, lessons, roadmaps and resources. Signed-in learners will also read and update progress, bookmarks and activity. Admins will manage content through create, edit, review and publish workflows.

The application needs a consistent strategy for asynchronous server state, caching, retries, invalidation and mutations. This is distinct from local UI state such as an open drawer or selected tab.

## Options considered

1. **TanStack Query:** dedicated server-state cache and lifecycle for client-side queries and mutations.
2. **SWR:** lightweight stale-while-revalidate data fetching and caching.
3. **Framework-native fetching only:** use Next.js server-side data loading and caching, adding client-side state handling only when required.
4. **Apollo Client:** useful when the backend exposes GraphQL and normalized GraphQL caching is a core requirement; it adds GraphQL-specific concepts that are not currently required.

## Proposed decision

Use **TanStack Query** for client-managed server state where interactive client experiences need query caching, background refetching, mutation lifecycle, pagination or invalidation.

Do not use it indiscriminately for every data read. Use Next.js server-side data access for public content that can be rendered on the server or statically generated. Hydrate or seed the TanStack Query cache only when a client-side interactive experience benefits from continuing with the same data.

## Data ownership boundaries

| Data type | Preferred owner |
|---|---|
| Public question/lesson content rendered on the server | Next.js server-side data access and framework caching policy |
| Interactive client-side search/filter/pagination results | TanStack Query, when remote state is involved |
| Learner progress and bookmarks fetched/updated interactively | TanStack Query |
| Admin content lists and mutations | TanStack Query for client-managed workflows |
| Open drawer, active tab, temporary editor state | React component state |
| Small cross-component UI preferences | React Context or a focused client-state solution if justified |

## Cache and consistency principles

- Define query keys centrally and make them deterministic.
- Define stale time and garbage-collection behavior by data type; do not choose one global policy blindly.
- Invalidate or update affected queries after successful mutations.
- Handle optimistic updates only where rollback and conflict behavior are understood.
- Avoid duplicate independent caches for the same data without a clear synchronization strategy.
- Keep authentication and authorization on the server; a query cache is not a security boundary.
- Clear or partition user-specific cached data when the authenticated identity changes or a session ends.
- Never treat cached learner data as authoritative for authorization or sensitive operations.
- Define how published-content changes invalidate server-rendered output and client query caches.

## Rationale

TanStack Query is a strong fit for the interactive learner and admin surfaces, while Next.js server rendering remains a better fit for public content delivery. This split avoids turning a content-oriented application into a client-only application and makes cache ownership explicit.

## Consequences and constraints

- Add a typed API/repository boundary so components do not embed transport details.
- Define query-key conventions, query options, mutation patterns and error handling.
- Test loading, error, empty, stale and refetch states.
- Establish cache isolation for authenticated users.
- Validate library compatibility and licensing before implementation.
- Reconsider if the backend adopts GraphQL as the primary API and normalized caching becomes materially beneficial.

## Review triggers

Revisit if most application data is server-rendered and client interactivity is minimal, if the API becomes GraphQL-first, or if cache ownership proves difficult to reason about.
