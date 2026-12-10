---
title: Bytewise application architecture proposal
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise application architecture proposal

## 1. Purpose and decision boundary

This document defines the approved logical application architecture for the Java-first Bytewise MVP. It translates the approved product behavior, content contract and MVP UX specification into system responsibilities, boundaries, trust zones and data flows.

It is the approved logical architecture baseline, not a final deployment topology. Framework, styling, client server-state, authentication, database, ORM and API transport decisions are recorded in approved ADRs. Hosting, search, asset delivery, caching vendors and cloud deployment remain open.

No application code, scaffolding or infrastructure is authorized by this document.

## 2. Architecture goals

1. Serve published learning content publicly without requiring an account.
2. Keep question-led and practical learning experiences consistent while supporting multiple technologies over time.
3. Keep shared authored content separate from learner-specific progress, bookmarks, activity and plan enrollment.
4. Support a mock-first content repository that can later be backed by a database without coupling UI components to storage.
5. Protect admin authoring, draft preview and publication operations with server-enforced authorization.
6. Preserve canonical content identity, published revisions and learner history.
7. Make search, caching, observability, security and operational controls explicit responsibilities.
8. Keep the first release proportionate and avoid premature distributed-system complexity.

## 3. Approved high-level architecture

**Approved decision:** Start with a modular application (a modular monolith at the application/service boundary) rather than independently deployed microservices. Keep clear domain modules and repository interfaces so a module can be extracted later only if scale, team ownership or operational needs justify it.

This recommendation does not mean one giant code module or one shared data model. Domain boundaries and dependency rules remain explicit.

```mermaid
flowchart TB
  Visitor[Public visitor / learner / administrator]
  Browser[Web browser]
  Web[Web application and route layer]
  App[Application use cases]
  Auth[Identity and authorization boundary]
  Content[Content domain]
  Learning[Learner state domain]
  Admin[Administration and publishing domain]
  Search[Search application boundary]
  Repos[Repository interfaces]
  Mock[Mock / fixture adapters]
  DB[Future persistence adapter]
  Assets[Asset storage boundary]
  Telemetry[Logs, metrics and traces]

  Visitor --> Browser --> Web
  Web --> App
  App --> Auth
  App --> Content
  App --> Learning
  App --> Admin
  App --> Search
  Content --> Repos
  Learning --> Repos
  Admin --> Repos
  Search --> Repos
  Repos --> Mock
  Repos -. later .-> DB
  Content --> Assets
  App --> Telemetry
```

The diagram describes logical responsibilities. It does not prescribe process boundaries, network hops, runtime count or a particular backend framework.

## 4. Architectural layers and responsibilities

| Layer | Owns | Must not own |
|---|---|---|
| Experience / route layer | Route composition, page metadata, navigation, server/client rendering decisions, accessibility states | Database queries, authorization policy definitions, content lifecycle rules |
| Application use cases | Orchestrating actions such as publish question, bookmark item, mark complete, search catalogue | UI layout, storage-specific query syntax |
| Domain modules | Content, taxonomy, publication, learner state, study plans, administration rules | Framework request/response objects or vendor SDK types |
| Repository ports | Application-facing read/write contracts | Database table structure or UI state |
| Adapters | Mock fixtures initially; later database, identity, search and asset providers | Business rules duplicated from domain modules |
| Cross-cutting capabilities | Authorization enforcement, validation, audit, telemetry, rate limiting and error mapping | Hidden bypasses of domain/application boundaries |

Dependencies should point inward: routes and adapters depend on application/domain contracts, not the reverse. Domain rules should be testable without a browser, database or external provider.

## 5. Domain boundaries

### 5.1 Content catalogue

Owns shared, technology-neutral authored content and discovery structures:
- Technology and optional Subject.
- Topic and Category.
- Question and its immutable published revisions.
- Learning Path, Stage, Lesson and Exercise.
- Roadmap and curated Study Plan definitions.
- Resource and typed content relationships.
- Publication status, canonical slugs and content revision identity.

Rules:
- A Topic is a reusable concept; a Category is a curated ordered collection.
- Category membership and order are associations, not duplicated question records.
- Questions and lessons use the approved structured document envelope and typed block model.
- Public reads return only published content.
- Draft and preview reads require explicit admin authorization.
- Published revisions are immutable; edits create a new draft revision.
- The logical content contract is the application-facing contract; storage records are mapped to it.

### 5.2 Learner state

Owns data scoped to an authenticated learner:
- Bookmarks.
- Explicit completion records.
- Completion revision references.
- Recent meaningful activity events.
- Learning path progress/resume state.
- Study-plan enrollment and personal progress.
- Learner preferences where account synchronization is required.

Rules:
- Learner state is not embedded as mutable fields in shared content.
- Every read/write is scoped to the authenticated learner identity.
- Public content responses do not include another learner's state.
- Completion is explicit and records the content revision completed.
- Page views and bookmark changes do not count as learning activity.
- Aggregated progress is derived from defined completion rules; do not store multiple conflicting copies of the same progress calculation without a documented reason.

### 5.3 Identity and access

Owns the boundary between a verified identity and application permissions:
- Authentication establishes who the user is.
- Authorization determines what that identity may do.
- Initial operating model is one explicitly granted Administrator role.
- Learner access is not equivalent to admin access.
- Admin capabilities are checked server-side on every protected operation, not merely by hiding navigation.
- Provider-specific identity claims must be mapped into an application-owned principal/permission model.

**Selected authentication provider:** Supabase Auth.

Supabase Auth is the chosen identity provider for Bytewise. The initial sign-in experience is expected to support Google and GitHub OAuth. Email/password signup and sign-in will also be supported as a first-party option, either at initial launch or introduced in a later release; enabling it must not require replacing the identity provider.

Supabase Auth is responsible for authentication and managed identity/session capabilities. Bytewise remains responsible for its application-owned authorization model, including the explicitly granted Administrator role. Provider identities and claims must be mapped to a stable Bytewise principal; OAuth provider login must never automatically grant administrative permissions.

The Supabase Auth integration must be accessed through the appropriate server-side trust boundary. Protected operations must validate the session and enforce permissions server-side. Secrets and privileged service credentials must never be exposed to the browser. If Supabase PostgreSQL is used, row-level security policies should provide an additional data-access boundary rather than replacing application authorization checks.

The selection of Supabase Auth does not, by itself, select Supabase PostgreSQL. PostgreSQL is approved as the application database, Supabase PostgreSQL is the preferred initial managed provider subject to operational validation (ADR 0009), and Drizzle ORM is approved for TypeScript data access (ADR 0010). Hosting topology and deployment model remain open.

### 5.4 Administration and publishing

Owns authoring and content lifecycle use cases:
- Create and update drafts.
- Validate metadata, typed blocks, references and relationships.
- Preview a draft using the learner-facing renderer under admin authorization.
- Publish, unpublish and archive.
- Inspect inbound relationships and learner references before removal.
- Record auditable administrative actions.

Publishing should be an explicit application use case, not a generic unrestricted update to a content row. Permanent deletion remains exceptional and limited to never-published, unreferenced content.

### 5.5 Search and discovery

Owns a stable search interface over the approved catalogue:
- Published questions, lessons, topics, categories and curated resources.
- Filters for technology, content type, category/topic and difficulty where meaningful.
- Canonical result identity and URL.
- Exclusion of drafts, unpublished and archived content from public results.

Search implementation is replaceable. Initial implementation may use a simple catalogue-backed query if it satisfies expected catalogue size and relevance. A dedicated search service is not assumed for the MVP.

### 5.6 Asset and rich-content delivery

Owns safe delivery of approved images/diagrams and other managed assets:
- Asset identity, type, dimensions/metadata where useful, alternative text, caption and lifecycle.
- Content references assets by stable identity rather than embedding provider-specific storage URLs as domain identity.
- Validate MIME/type, size and access policy at upload boundaries.
- Public published assets may be delivered through an appropriate static/object-storage and CDN path, selected later.
- Draft-only assets must not become publicly discoverable before publication.

Arbitrary executable embeds, scripts and browser-side execution of code examples are prohibited by the approved content contract.

## 6. Request and data flows

### 6.1 Public question read

1. Browser requests a canonical question URL.
2. Route layer resolves the public content identity.
3. Application use case requests the published question revision through the content repository.
4. Repository adapter returns the logical content contract.
5. Application validates visibility and maps the result to a page model.
6. Web layer renders the page and safe typed content blocks.
7. Public response contains no private learner data.

The request may be rendered on the server and may use public caching once cache rules are defined. Exact rendering and caching mechanisms are technology decisions.

### 6.2 Authenticated learner action

1. Browser submits an action such as bookmark or mark complete.
2. Server verifies the session/token and resolves the stable learner principal.
3. Authorization and input validation run before mutation.
4. Application use case checks content identity/status and applies the domain rule.
5. Learner-state repository persists the learner-scoped record.
6. A meaningful activity event is recorded only for qualifying learning actions.
7. Response returns the updated state needed by the UI.
8. Relevant client/server caches are invalidated or refreshed according to the eventual cache-ownership policy.

Never trust a learner ID supplied by the browser as the authority for record ownership.

### 6.3 Admin content publication

1. Administrator opens the protected authoring route.
2. Server verifies authenticated identity and explicit Administrator permission.
3. Draft is loaded through an admin-only application use case.
4. Content is validated against the approved contract and relationship rules.
5. Preview renders through the same content renderer as the public experience, but remains protected.
6. Publish command revalidates permission, revision and publication constraints.
7. System creates an immutable published revision and updates the publication pointer/state atomically.
8. Audit event records actor, action, target, time and relevant change context.
9. Public discovery/search becomes eligible to expose the newly published revision after its indexes/caches are refreshed.

The exact transaction, concurrency and search-index strategy is deferred to data/API design.

### 6.4 Mock-first content read

1. Application use case calls a repository interface.
2. Initial adapter reads validated mock fixtures.
3. Adapter maps fixture data into the logical content contract.
4. UI and application use cases consume the same contract regardless of adapter.
5. A future database adapter implements the same repository port and mapping/validation rules.

Mocks must not become an alternate source of business rules. Fixtures should be deterministic, representative and validated in automated checks once implementation is authorized.

## 7. Data ownership and consistency boundaries

| Data | Owner | Visibility | Consistency expectation |
|---|---|---|---|
| Published content revision | Content catalogue | Public | Immutable revision; publication state explicit |
| Draft content | Content/admin domain | Authorized admin only | Mutable draft with revision/concurrency control |
| Taxonomy and collection ordering | Content catalogue | Public when published; admin write | Referential integrity and stable ordering |
| Bookmark | Learner state | Owning learner only | Read-your-write behavior expected |
| Completion | Learner state | Owning learner only | Durable explicit action; revision-aware |
| Activity event | Learner state | Owning learner only | Append-oriented; qualifying event semantics |
| Study-plan enrollment | Learner state | Owning learner only | Separate from canonical plan definition |
| Admin audit event | Administration/security boundary | Authorized operators | Append-only or tamper-evident policy to be selected |
| Search document/index | Search adapter | Public published catalogue | Derived/rebuildable from canonical content |

Canonical content is the source of truth. Search indexes, dashboards and progress summaries are derived views and must be rebuildable or reconcilable from their authoritative records.

## 8. Cross-cutting architecture requirements

### Validation
- Validate untrusted input at every external boundary.
- Validate content fixtures/imports before they enter the repository.
- Enforce domain invariants in application/domain logic, not only in UI forms.
- Return safe, actionable validation errors without leaking internal details.

### Error handling
- Use a consistent application error taxonomy (validation, unauthenticated, forbidden, not found, conflict, rate limited, dependency unavailable, unexpected).
- Map internal errors to safe transport responses at the edge.
- Do not expose stack traces, secrets, SQL or provider internals to browsers.
- Preserve correlation/trace identifiers for support and diagnostics.

### Caching
- Distinguish public published content, private learner state, admin drafts and derived search/progress data.
- Public content may be cached only with a clear publication invalidation strategy.
- Private learner responses must not be shared across users or placed in a public cache.
- Drafts and admin previews must not enter public caches.
- Cache invalidation follows successful content publication/unpublication and learner mutations where relevant.
- Exact browser, framework, CDN and application cache ownership is deferred to technology/operations design.

### Observability
- Instrument request failures, latency, key use cases, authorization denials, publication actions and dependency health.
- Use structured logs with correlation identifiers.
- Avoid logging credentials, session tokens, private content drafts or unnecessary learner data.
- Define retention and access policy for logs and audit events during operations design.

### Performance and resilience
- Keep public content reads independent of learner-state availability where feasible; anonymous/public reading should not fail because a learner dashboard dependency is down.
- Degrade optional dashboard/search-derived features safely and communicate unavailable states.
- Bound pagination, payload size and rich-content nesting.
- Avoid introducing synchronous dependencies that are not necessary for a page's core purpose.
- Set measurable performance and availability targets in the NFR phase.

## 9. Security and privacy trust boundaries

1. Browser input, URL parameters, content submissions and client state are untrusted.
2. Authentication establishes identity; server-side authorization enforces permission.
3. Admin preview, draft retrieval, publishing, taxonomy mutation and audit access are privileged operations.
4. Learner-state queries are always scoped to the verified principal.
5. Public routes expose only published content and public metadata.
6. Content blocks, links, diagrams and assets are validated and rendered safely; authored content is data, never executable application code.
7. Secrets remain server-side and outside source control.
8. Apply rate limits and abuse controls to authentication, search and mutation endpoints as appropriate.
9. Apply secure session/cookie/token, CSRF, CORS, CSP, dependency and supply-chain controls according to the chosen stack.
10. Define privacy notice, learner data export/deletion, retention and audit access policies before production launch.

A detailed threat model and security control matrix remain required before production readiness. Their completion does not reopen the approved logical architecture.

## 10. Deployment and runtime topology — intentionally deferred

The logical design should be deployable initially as a small number of cohesive runtime units. It does not assume:
- Microservices or independently deployed domain services.
- A specific database or managed database vendor.
- A specific authentication provider.
- A specific search engine.
- A specific cloud, edge or hosting provider.
- A specific object-storage or CDN vendor.
- Kubernetes or another production orchestrator.

Docker is a confirmed engineering requirement. Local development/test container topology, image strategy, secrets, persistent volumes, networking and production deployment are part of the Engineering & DevOps foundation phase.

## 11. Implementation-time validation and deferred decisions

The logical architecture and technology direction below are approved. The following work remains before the corresponding capabilities can be implemented or released; it is not a request to re-approve decisions already recorded in ADRs.

| Area | Approved direction | Remaining work |
|---|---|---|
| Framework and rendering | Next.js App Router, React, TypeScript; server-first rendering | Verify exact compatible versions and supported runtime at implementation |
| Styling and UI primitives | Tailwind CSS, semantic tokens, shadcn/ui source backed by Base UI | Finalize Bytewise visual tokens; validate representative components against WCAG 2.2 AA |
| Client server-state | TanStack Query only for demonstrated client-managed server state | Define query keys/invalidation for actual client use cases as they are implemented |
| Database and data access | PostgreSQL, Supabase PostgreSQL preferred subject to operational validation, Drizzle ORM | Validate region, cost, pooling, backup/restore and recovery; derive reviewed migrations from the approved physical model |
| Authentication | Supabase Auth; Bytewise owns application roles and authorization | Configure selected providers, account lifecycle, session handling and server-side authorization |
| API/transport | Server Components call application services; Route Handlers and selective Server Actions are adapters | Finalize first use-case/DTO inventory as M0/M1 implementation planning requires |
| Search | Application-owned search contract | Choose implementation based on catalogue size, relevance, filters and operational cost |
| Assets and diagrams | Application-owned asset boundary | Choose storage, image processing, access control and delivery |
| Caching and CDN | Explicit cache ownership and privacy boundaries | Define cache matrix, invalidation and provider only when deployment needs are known |
| Observability | Logs, metrics and tracing are required operational capabilities | Select telemetry, retention, alerting and incident response |
| Deployment | Docker and CI/CD direction approved; hosting intentionally deferred | Select hosting, environments, deployment approvals and rollback after requirements/cost review |

## 12. Approved architecture review

The following logical architecture decisions were reviewed and approved through the architecture gate and their related ADRs:

- [x] Modular monolith with explicit domain modules and dependency boundaries.
- [x] Separate content catalogue and learner-state ownership.
- [x] Application use cases and repository ports isolate storage/provider details.
- [x] Mock-first and database-backed adapters preserve the logical content contract.
- [x] Public, learner and administrator trust boundaries are defined.
- [x] Public reading is independent of optional learner-state capabilities.
- [x] Admin publishing and draft preview are privileged and must be audited.
- [x] Revision, canonical identity and learner-history rules are represented.
- [x] Search, asset, cache and observability boundaries are established; implementation choices remain deferred where noted.
- [x] Detailed technology decisions are recorded in their respective ADRs.

This approval does not mean the threat model, privacy controls, deployment topology, endpoint inventory, schema migrations or infrastructure have been implemented or verified.

## 13. Explicit non-goals

This proposal does not:
- Create or approve an executable database schema or migrations; the conceptual model is documented separately.
- Define exact endpoint paths, HTTP methods or request/response DTOs; the proposed transport boundary is recorded in ADR 0011.
- Change the approved framework, authentication, database or ORM decisions recorded in their ADRs.
- Specify production infrastructure, cloud vendor or orchestrator.
- Authorize microservices, message brokers or event-driven infrastructure.
- Define the final monorepo/package layout.
- Authorize application code, scaffolding, migrations, containers or deployment workflows.

No application code or scaffolding should begin until product, architecture, technology and engineering/DevOps approval gates are complete.
