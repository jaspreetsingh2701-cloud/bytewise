---
title: Bytewise architecture closure recommendations
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0006, 0008, 0009, 0010, 0011]
---

# Bytewise architecture closure recommendations

## 1. Purpose and approval boundary

This document consolidates the remaining architecture decisions needed to close Gate B. It builds on approved decisions for Next.js/React/TypeScript, Tailwind, TanStack Query, Supabase Auth, PostgreSQL and Drizzle ORM.

**Lifecycle: Approved.** Gate B architecture and data recommendations were approved and reconciled in PR #32. This document does not authorize application code, package installation, database creation, credentials, migrations, routes or infrastructure.

## 2. Recommended architecture decisions

### 2.1 Application boundary — approve ADR 0006

**Recommendation:** Use a modular monolith within the Next.js application. Do not start with independently deployed microservices.

Initial domain modules:
- **Content catalogue:** technology, subject, topic, category, question, lesson, exercise, resource and public discovery.
- **Curriculum and plans:** learning paths, stages, curated roadmaps/study plans and enrollment.
- **Learner state:** bookmarks, explicit completion, progress aggregation, activity and preferences.
- **Identity and access:** authenticated principal, role checks and authorization policies.
- **Administration and publishing:** drafts, immutable revisions, preview, publication lifecycle and audit.
- **Search:** indexed discovery over published content and approved filters.
- **Assets:** controlled metadata and storage-provider boundary for diagrams and other media.

Dependency rules:
- UI and transport layers depend on application use cases, not persistence implementations.
- Domain/application modules own business rules and invariants.
- Persistence adapters implement repository ports and contain Drizzle/PostgreSQL types.
- External providers are accessed through narrow adapters.
- Cross-module access uses published application contracts; no imports of another module's internal persistence code.
- Avoid circular dependencies and a generic shared module that becomes a dumping ground.

A module may be extracted into a separate service only when independent scaling, deployment, team ownership, security isolation or reliability needs justify the operational cost.

### 2.2 Generic UI component strategy — approve ADR 0008

**Recommendation:** Use selected shadcn/ui component source backed by Base UI primitives.

Ownership:
1. Base UI provides interaction behavior for supported complex controls.
2. Selected shadcn/ui source is copied into the repository and maintained by Bytewise.
3. Bytewise semantic design tokens define visual styling and theme behavior.
4. Product-specific components (question navigation, learning-path progress, rich content, admin publishing) remain Bytewise-owned domain components.
5. Native semantic HTML remains preferred for simple content and controls.

Before implementation, validate compatibility with the selected Next.js/React versions and test keyboard, screen-reader, focus, touch, responsive drawer, light/dark and reduced-motion behavior. The component library does not itself certify page-level accessibility.

### 2.3 Server and API transport — approve ADR 0011

**Recommendation:** Use a hybrid server-first model:
- Server Components call server-only application query services directly for initial page reads. They must not self-fetch the application's own Route Handlers just to render server data.
- Next.js Route Handlers are the primary same-origin JSON HTTP boundary for browser-driven queries and mutations, including TanStack Query operations.
- Server Actions are selective, primarily for form workflows where progressive enhancement or framework form integration provides clear value.
- Route Handlers and Server Actions invoke the same application use cases; neither owns duplicate business rules.
- Application use cases invoke repository ports; Drizzle remains inside PostgreSQL adapters.
- No separate backend service is required for the MVP.

HTTP conventions:
- Resource-oriented JSON endpoints with validated request DTOs and stable response/error contracts.
- Server-side authentication and authorization for every protected operation.
- Bounded pagination and explicit cache policy per resource.
- Do not expose database rows or Drizzle inferred types as API contracts.
- Do not add a `/v1` prefix until an independent consumer or compatibility-sensitive contract justifies API versioning.
- OpenAPI/Swagger remains deferred until formal external consumers, generated client needs or interactive API documentation justify it.

The exact route inventory, DTOs, validation library, cookie/session and CSRF details, rate limits and cache headers remain implementation-design work after this transport decision is approved.

### 2.4 Physical data model — approve the conceptual model with the approved logical hierarchy

**Recommendation:** Approve the conceptual relational model in [physical data model proposal](../data/physical-data-model-proposal.md), subject to the following consistency checks:
- Preserve the approved Learning Path → Stage → Lesson → Exercise hierarchy; no Module entity.
- Keep stable content identity separate from immutable content revisions and publication pointers/history.
- Keep taxonomy and category ordering relational and explicit.
- Keep learner-owned bookmarks, completion, activity, enrollment and preferences separate from shared content.
- Preserve revision-aware completion and historical references.
- Use JSONB only for validated typed rich-content blocks; keep ownership, relationships, lifecycle, ordering and access boundaries relational.
- Keep search indexes and progress aggregates rebuildable from canonical records.
- Use database constraints for persistence invariants and application authorization for access decisions.

This is approval of a logical relational mapping only. Executable DDL, Drizzle schema, indexes, migration files, RLS policies and seed data require a later reviewed implementation design.

### 2.5 Reconcile the approved database and ORM choices

ADR 0009 and ADR 0010 are already Approved:
- PostgreSQL is the primary database.
- Supabase PostgreSQL is the preferred initial managed provider, conditional on region, cost, connection pooling, backup and recovery validation; Neon is the fallback.
- Drizzle ORM is the approved TypeScript data-access approach.
- Repository ports isolate persistence and Drizzle types.
- SQL migrations are generated, reviewed, version-controlled and applied through controlled workflows.

Before creating a provider project or database, perform an operational validation checklist for region/data residency, pricing, compute/connection limits, pooled runtime connections, direct migration connections, backup retention, export and restore testing, and compatibility with the chosen application host. This validation is a deployment prerequisite, not a reason to reopen the approved PostgreSQL/Drizzle decisions without evidence.

## 3. Cross-cutting architecture rules

- **Authentication:** Supabase Auth establishes identity; Bytewise owns roles and authorization. OAuth provider identity never grants administrator privileges.
- **Authorization:** Enforce access in server-side use cases/transport boundaries; hidden UI controls are not security controls.
- **Caching:** Next.js owns server-rendered/public data caching according to explicit policies. TanStack Query owns only selected client-managed server state. Local UI state remains in React state/Context. Never share personalized learner/admin data through a public cache key or response.
- **Validation:** Validate untrusted input at transport boundaries and enforce domain invariants in application/domain logic; database constraints provide an additional integrity layer.
- **Transactions:** Application use cases coordinate short database transactions. Do not hold transactions open across network calls, uploads or long-running work.
- **Observability:** Use structured, privacy-conscious logs and actionable metrics; never log secrets, tokens or unnecessary personal learning content.
- **Failure handling:** Define timeouts, bounded retries and idempotency for retryable mutations. Avoid retrying non-idempotent writes blindly.
- **Testing:** Test module dependency rules, authorization, cache isolation, repository transactions and critical learner/admin journeys.

## 4. Gate B exit criteria

- [x] ADR 0006 approved for modular-monolith boundaries and dependency rules.
- [x] ADR 0008 approved for shadcn/ui + Base UI ownership strategy.
- [x] ADR 0011 approved for the hybrid server-first transport model.
- [x] Physical data model approved with the approved no-Module curriculum hierarchy.
- [x] Application architecture proposal reconciled with all approved ADRs.
- [x] Provider operational validation criteria and deferred implementation details are recorded.
- [x] No unresolved architecture contradiction remains between product, logical content, data and API documents.

Gate B approval is limited to architecture and data decisions. Engineering and delivery standards were separately approved under Gate C; implementation and operational configuration remain milestone-scoped.

## 5. Related authoritative documents

- [Application architecture proposal](../architecture/application-architecture-proposal.md)
- [ADR 0006 — Modular application boundary](../decisions/0006-modular-application-boundary.md)
- [ADR 0008 — UI component library strategy](../decisions/0008-component-library.md)
- [ADR 0009 — PostgreSQL database and provider](../decisions/0009-postgresql-database.md)
- [ADR 0010 — Drizzle ORM](../decisions/0010-drizzle-orm.md)
- [ADR 0011 — API and transport boundary](../decisions/0011-api-transport.md)
- [Physical data model proposal](../data/physical-data-model-proposal.md)
