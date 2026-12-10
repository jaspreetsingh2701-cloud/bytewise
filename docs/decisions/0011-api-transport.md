---
title: ADR 0011 — API and transport boundary
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0005, 0006, 0007, 0010]
---

# ADR 0011: API and transport boundary

- **Status:** Proposed — pending review
- **Date:** 2026-12-10

## Context

Bytewise uses Next.js, React and TypeScript. Public learning content should render server-first. Selected client-managed server state uses TanStack Query. Learner and administrator interactions require authenticated, validated mutations. Application use cases must remain independent from framework and persistence adapters.

## Options considered

1. Server Components call application services directly.
2. Next.js Route Handlers expose a same-origin JSON HTTP boundary.
3. Server Actions handle browser mutations.
4. A separate backend service exposes the API.

These options are complementary in some cases. See the API/transport evaluation for trade-offs.

## Decision

Adopt a **hybrid, server-first transport model**:

- Server Components call server-only application query services directly. Do not make internal HTTP requests to the application's own Route Handlers solely to load server-rendered page data.
- Next.js Route Handlers are the primary HTTP boundary for browser-driven queries and mutations, including operations consumed through TanStack Query.
- Server Actions may be used selectively for form-specific interactions where progressive enhancement or framework form integration provides concrete value. They call the same application use cases as Route Handlers.
- Application use cases own business rules, authorization invocation and transaction orchestration.
- Repository ports/adapters own persistence; Drizzle and database types remain inside the persistence boundary.
- Do not create a separate backend service for the MVP. Reconsider only when independent clients, teams, deployment or workload requirements justify it.

Use resource-oriented JSON HTTP conventions, validated DTOs, stable error codes, bounded pagination, explicit cache policies and server-side authorization. Do not introduce URL versioning until an independently consumed or compatibility-sensitive API contract exists.

## Rationale

This avoids unnecessary self-HTTP calls for server-rendered pages while providing explicit HTTP semantics for client interactions. It keeps use cases transport-independent and avoids duplicating business logic across Server Actions and Route Handlers. A separate backend would add operational complexity without a current product requirement.

## Consequences

### Positive
- Server-first public content delivery.
- Predictable HTTP boundary for TanStack Query and browser-driven interactions.
- Reusable application use cases across transports.
- No premature backend service or microservices deployment.

### Trade-offs
- Route Handlers require DTO, status, error and cache conventions.
- Selective Server Actions require discipline to avoid duplicate pathways.
- Server-only module boundaries and request-scoped identity must be enforced.
- Exact route inventory and DTOs remain separate design work.

## Required controls

- Validate inputs at transport boundaries and enforce domain rules in application use cases.
- Resolve Supabase Auth identity on the server; never trust client-supplied learner IDs.
- Enforce Administrator permission server-side for every protected admin operation.
- Keep private learner/admin responses out of shared caches.
- Use identity-scoped client cache keys and clear/partition private state on account changes.
- Test authorization, DTO contracts, error mapping, pagination and cross-user isolation.
- Keep database/ORM types out of API contracts.

## Review triggers

Revisit if Bytewise adds independent clients, external API consumers, a separately owned backend team, long-running workloads or deployment/scaling needs that justify a distinct backend service.

## Explicit non-goals

This ADR does not define exact route paths, request/response schemas, validation library, OpenAPI generation, CSRF implementation details, rate limits, code, middleware or deployment topology. It does not authorize application implementation.
