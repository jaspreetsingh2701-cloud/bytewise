---
title: Bytewise API and transport boundary evaluation
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0005, 0006, 0007, 0010, 0011]
---

# Bytewise API and transport boundary evaluation

## 1. Purpose

Define how Next.js invokes application use cases, how browser-driven operations cross the server boundary, and where API contracts belong.

Distinguish:
- Server Components calling application services directly.
- Next.js Route Handlers exposing same-origin HTTP endpoints.
- Server Actions as a form/action transport.
- Database repositories as a private persistence boundary.

This evaluation does not create endpoints or authorize implementation.

## 2. Bytewise requirements

- Public learning pages render server-first and avoid unnecessary browser round trips.
- Learner interactions (bookmark, completion, plan enrollment, preferences) need authenticated mutations and cache updates.
- Admin authoring and publishing require server-enforced authorization and validation.
- TanStack Query is approved for selected client-managed server state, not every read.
- Domain/application use cases remain reusable regardless of transport.
- Database and Drizzle types do not leak into request/response contracts.
- No immediate external mobile app or third-party API consumer is established.
- A future educational link to Paynex does not imply a shared backend API.

## 3. Options

### Server Components call application services directly

Use server-only application services/repositories for server-rendered page reads. Do not make an HTTP request from a Server Component to the same application's own Route Handler solely to fetch its data.

Advantages: avoids an internal HTTP hop, supports server-first rendering and keeps public reads efficient.

Trade-offs: server-only imports and module boundaries must be enforced; client components cannot call these services; request identity must be a verified principal.

### Next.js Route Handlers as the browser HTTP boundary — recommended

Use Route Handlers for browser-driven client queries/mutations and any deliberately exposed HTTP contract. They authenticate, validate, invoke application use cases and map results to stable DTOs.

Advantages: explicit HTTP semantics, works with TanStack Query and fetch, independently testable, clear location for status codes, headers, cache policy, rate limits and error mapping.

Trade-offs: endpoint/DTO maintenance, HTTP error handling and careful cache/authorization defaults. Do not use them for server-rendered reads that can call application services directly.

### Server Actions for all browser mutations

Server Actions are convenient for form submissions and mutations initiated by the UI.

Advantages: progressive-enhancement and form integration, less client HTTP plumbing for simple forms.

Trade-offs: framework-specific transport, less suitable as the only boundary for TanStack Query interactions or independent consumers; still requires validation, authentication, authorization and error handling. Duplicating the same use case across Route Handlers and Server Actions creates multiple pathways.

### Separate backend service

A separately deployed backend (for example, NestJS) offers independent deployment and ownership, but adds runtime, networking, authentication, deployment and observability complexity. No current MVP requirement justifies it.

## 4. Approved transport model

Adopt a hybrid, server-first model:

1. Server Components call server-only application query services directly. Do not self-fetch internal Route Handlers.
2. Route Handlers provide the primary HTTP boundary for browser-driven queries and mutations used by TanStack Query or requiring explicit HTTP semantics.
3. Server Actions may be used selectively for form submissions where progressive enhancement or framework form integration provides concrete value.
4. Route Handlers and Server Actions call the same application use cases; they do not duplicate business logic.
5. Application use cases own business rules, authorization invocation and transaction orchestration.
6. Repository ports/adapters own persistence; Drizzle remains inside the PostgreSQL adapter.
7. Defer a separate backend unless independent clients, teams, deployment or workload requirements justify it.

## 5. API conventions

Use resource-oriented JSON HTTP endpoints for Route Handlers.

- Use nouns for resource paths and HTTP methods for intent.
- Use plural resource names consistently.
- Use canonical IDs in mutation payloads; never accept userId as authority for learner ownership.
- Keep request/response DTOs independent from database rows and Drizzle types.
- Validate body, query, path and content type at the boundary.
- Use stable machine-readable error codes and safe messages.
- Use cursor pagination for potentially large collections; enforce a maximum page size.
- Define deterministic sorting/filtering and reject invalid filter values.
- Use idempotency protection where duplicate writes would be harmful.
- Never expose stack traces, SQL, provider details or internal exception text.
- Set explicit cache headers. Learner/admin responses must never be publicly cacheable.
- Keep same-origin browser requests as default; define CORS only for an intentional separate origin.
- Avoid premature /v1 URL versioning for a private same-deployment API. Add versioning before independent consumers or compatibility-sensitive releases.

## 6. Capability inventory (not final endpoint paths)

| Capability | Access | Initial transport direction |
|---|---|---|
| Published technologies/categories/topics/questions/lessons/resources | Public read | Server Component direct read; Route Handler only for client-driven search/filter |
| Catalogue search | Public read | Route Handler for interactive client queries |
| Bookmarks | Authenticated learner | Route Handler |
| Completion and progress | Authenticated learner | Route Handler |
| Recent activity | Authenticated learner | Route Handler |
| Curated plans | Public definitions; private enrollment | Server read and Route Handler mutation |
| Preferences | Authenticated learner | Route Handler |
| Admin drafts and preview | Administrator | Protected Route Handler or selective Server Action |
| Publishing/unpublishing/archiving | Administrator | Explicit protected mutation with concurrency and audit |
| Taxonomy management | Administrator | Protected mutation boundary |
| Admin audit | Administrator | Protected read |

This inventory identifies capabilities, not a commitment to expose every operation in the MVP.

## 7. Error contract

Proposed JSON error shape:
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request could not be processed.",
    "details": [],
    "requestId": "opaque-correlation-id"
  }
}

The code is stable and machine-readable. The message is safe for clients. Details contain only safe field-level validation information. Request ID correlates with server logs. Never return raw stack traces or provider/database errors.

Expected HTTP categories include success, created, no content, validation failure, unauthenticated, forbidden, not found, conflict, rate limited and unexpected dependency/server failure. Exact mapping belongs in the API contract.

## 8. Authentication, authorization and isolation

- Resolve Supabase Auth session on the server and map it to a stable Bytewise principal.
- Authenticate and authorize every protected request independently.
- Learner ownership derives from the verified principal, never a body/query user ID.
- Admin operations require an explicit Bytewise Administrator role.
- Validate resource ownership and publication state within application use cases.
- Keep privileged provider/database credentials server-side.
- RLS is defense in depth if selected for Supabase PostgreSQL.
- Private responses must not enter shared caches.
- TanStack Query keys for private data must be identity-scoped; clear or partition private cache on sign-out/account switch.
- Protect cookie-authenticated mutations against CSRF using framework protections and explicit origin/security policy.

## 9. Cache ownership

| Data | Initial strategy |
|---|---|
| Public published content | Server-rendered; cache only with publication invalidation and freshness policy |
| Public search | Bounded results; short/no cache until requirements are measured |
| Learner state | Private, identity-scoped; no shared public cache |
| Admin drafts/previews | Private and excluded from shared caches |
| Mutation responses | Return authoritative updated state; invalidate only affected query keys/server caches |
| Derived progress/activity | Private and identity-scoped; freshness based on product requirements |

TanStack Query, Next.js caching and HTTP/CDN caching are not interchangeable. Assign an owner to each layer and define invalidation after writes.

## 10. Testing requirements

- Unit-test application use cases without Next.js or a database.
- Contract-test request validation, DTO mapping, status codes and error envelopes.
- Test authorization for anonymous, learner and administrator principals.
- Test cross-user access and private-cache isolation.
- Integration-test repository adapters and transactions against PostgreSQL.
- Test pagination, filtering, sorting, conflict handling and idempotency.
- Verify Server Components do not self-fetch internal Route Handlers.
- Verify all transports call the same application use cases.

## 11. Open decisions

Before implementation, finalize the MVP route inventory and DTOs, validation library, cookie/session and CSRF details, pagination limits, search semantics, cache headers/invalidation, OpenAPI approach if independent consumers emerge, Server Action use cases and rate limits.

## 12. Scope boundary

This document does not create routes, Server Actions, DTO code, OpenAPI files, a separate backend, middleware, packages or application code. ADR 0011 is Approved; route inventory, DTOs and transport-specific security details remain implementation-time work.
