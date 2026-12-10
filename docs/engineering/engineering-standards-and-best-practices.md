---
title: Bytewise engineering standards and best practices
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0004, 0005, 0006, 0007, 0008, 0009, 0010, 0011]
---

# Bytewise engineering standards and best practices

## 1. Purpose and status

This document defines the engineering principles and implementation conventions expected across Bytewise. It is the authoritative starting point for code quality, modularity, frontend/backend boundaries, data access, security, accessibility, performance, documentation and review.

The standards apply to the approved Next.js, React, TypeScript, Tailwind CSS, TanStack Query, Supabase Auth, PostgreSQL and Drizzle direction. The approved ADRs are authoritative; unresolved implementation details remain explicit and are not silently treated as selected.

**Lifecycle: Approved.** Apply these standards during implementation; any material exception requires a reviewed decision. Tool direction for linting, formatting, testing and CI/CD is approved in the engineering-delivery baseline; exact versions and configuration are finalized in M0. Hosting and production deployment remain deferred.

This document does not itself authorize implementation. The owner has separately authorized M0 engineering-foundation work; product features and database-backed milestones remain separately gated.

## 2. How to interpret the standards

Each rule is classified to make expectations clear:

- **Required:** a baseline rule that implementation and code review must enforce.
- **Recommended:** the default approach; deviations should have a clear reason.
- **Decision pending:** a rule or tool that needs a later ADR or engineering decision.

A deviation from a Required rule must be discussed and documented before merge. A code comment alone is not sufficient justification for weakening a security or data-integrity control.

## 3. Core engineering principles

### 3.1 Required principles

1. **Separation of concerns:** UI rendering, application orchestration, domain rules and persistence have distinct responsibilities.
2. **High cohesion, low coupling:** keep closely related behavior together and minimize knowledge between unrelated modules.
3. **Dependency inversion:** business rules depend on stable interfaces, not framework, database or vendor implementations.
4. **Explicit ownership:** every state value, business rule, cache and data record has a clear owner.
5. **Correctness before cleverness:** prefer readable, testable solutions over abstractions that obscure behavior.
6. **Secure by default:** treat browser input, external data, content and AI-generated code as untrusted.
7. **Accessibility by design:** semantic structure, keyboard support and assistive-technology behavior are part of feature acceptance.
8. **Observable behavior:** important failures and business operations must be diagnosable without exposing sensitive data.

### 3.2 SOLID in practice

| Principle | Bytewise application |
|---|---|
| Single Responsibility | A component renders a focused UI; a use case coordinates one application action; a repository handles persistence operations. |
| Open/Closed | Extend behavior through composition and explicit strategies where variation is real; do not create speculative plugin systems. |
| Liskov Substitution | Implementations of a repository or service contract must preserve its documented behavior and error semantics. |
| Interface Segregation | Prefer small capability-specific interfaces over a large generic service/repository interface. |
| Dependency Inversion | Domain and application code depend on interfaces; Next.js, Supabase and Drizzle are adapters at the boundaries. |

### 3.3 DRY, KISS and YAGNI

- **DRY:** centralize duplicated business rules and invariants, not every repeated line or visual pattern.
- **KISS:** choose the simplest design that meets current requirements and quality constraints.
- **YAGNI:** do not add abstractions, microservices, event buses, global state libraries or extension points without a demonstrated use case.
- Duplication can be preferable to a premature abstraction when two workflows only look similar but have different reasons to change.

### 3.4 Modular monolith as the default

The approved MVP architecture is a modular monolith, not a collection of independently deployed microservices.

Keep domain capabilities explicit, initially including:

- Content catalogue and taxonomy.
- Curriculum and learning paths.
- Learner state (bookmarks, completion, activity and enrollment).
- Administration and publishing.
- Search and discovery.
- Identity integration and authorization.

Modules communicate through application-facing contracts. Avoid circular dependencies and direct access to another module's internal persistence implementation. Extract a service only when independent scaling, deployment, ownership or reliability needs justify the operational cost.

## 4. Codebase and module boundaries

### 4.1 Structural direction

**Recommended:** organize code by business capability, with framework-specific routing kept at the application edge. Final directory names and package layout remain an implementation decision.

A conceptual boundary:

```text
src/
  app/                    # Next.js routes, layouts and route handlers
  modules/
    content/
      domain/
      application/
      infrastructure/
      ui/
    learning/
    administration/
    search/
  shared/
    ui/
    validation/
    observability/
```

This is illustrative, not an approved directory tree. Do not create empty directories or split into packages until actual dependency and ownership needs are understood.

### 4.2 Dependency rules

**Required:**

- Domain code must not import Next.js, React, Drizzle, Supabase SDKs or HTTP request/response types.
- Application use cases may depend on domain types and repository/service interfaces.
- Infrastructure adapters implement those interfaces and contain vendor-specific code.
- Route Handlers and Server Actions translate transport input into application calls; they do not reimplement business rules.
- UI components consume page models or application-facing contracts, not raw database rows.
- Shared utilities must remain small and genuinely cross-cutting; avoid a dumping-ground `utils` module.
- No circular imports between domain modules.

### 4.3 Naming and file organization

- Use names that communicate business intent: `publish-question`, `complete-lesson`, `get-published-question`.
- Avoid vague names such as `common`, `manager`, `handler` or `data` when a precise role is available.
- Keep a file focused; split it when it has multiple independent reasons to change.
- Prefer named exports for application modules and shared utilities unless a framework convention requires otherwise.
- Keep import direction consistent and avoid deep imports into another module's private folders.

## 5. TypeScript standards

### 5.1 Type safety

**Required:**

- Enable TypeScript strict mode and keep strict checks enabled.
- Do not use `any` as a shortcut. Prefer `unknown`, narrow it, and validate it.
- Avoid non-null assertions and unsafe type casts; where unavoidable, document the invariant and keep the assertion at the narrowest boundary.
- Model finite states with discriminated unions rather than loosely related booleans.
- Use `readonly` for values that should not be mutated.
- Use exhaustive handling for important discriminated unions.
- Do not confuse compile-time types with runtime validation.

### 5.2 Boundary validation

- Validate all untrusted input at the boundary: URL parameters, query strings, request bodies, form submissions, uploaded metadata, external provider responses and imported content.
- Parse input into a trusted application input type before invoking a use case.
- Validate domain invariants in application/domain logic as well; UI validation is only a usability aid.
- The runtime validation library is **not selected yet**. Evaluate it in the tooling milestone rather than introducing one ad hoc.

### 5.3 Contract separation

Keep distinct types for:

- Transport DTOs (HTTP/form inputs and outputs).
- Domain concepts and value objects.
- Application use-case inputs/results.
- Persistence records and Drizzle-generated types.
- UI view models.

Map between these explicitly. Do not expose database rows, ORM types, provider tokens or internal exception objects as public API contracts.

### 5.4 Async and error handling

- Handle rejected promises at an appropriate application or transport boundary.
- Do not swallow errors or return fake success values.
- Use typed application errors for expected failure cases.
- Preserve the original cause when wrapping an unexpected error.
- Do not expose stack traces, SQL, secrets or provider internals to clients.

## 6. React and component engineering

### 6.1 Component responsibilities

- Components should have a clear rendering responsibility and explicit props.
- Prefer composition and small focused components over large components with many unrelated conditional branches.
- Keep domain-specific components in their owning module; place generic primitives in shared UI only when reuse and ownership are clear.
- Keep business rules out of presentational components.
- Use controlled inputs when state must be coordinated; otherwise prefer simple native form behavior.
- Avoid premature component abstraction. Two screens that look similar may have different interaction and accessibility needs.

### 6.2 Server and Client Components

**Required direction: server-first.**

- Use Server Components by default for public content, page composition and server-side data access.
- Add `"use client"` only at the smallest boundary that requires browser APIs, event handlers, local interactive state or client-side query behavior.
- Do not mark an entire route or layout as client-rendered just to support one interactive widget.
- Never import server-only secrets, database adapters or privileged SDKs into client bundles.
- Pass serializable, minimal view data across the server/client boundary.
- Client-side visibility checks are not authorization.

### 6.3 Hooks and effects

- Follow the Rules of Hooks.
- Keep custom hooks focused on reusable stateful behavior, not as wrappers around every function.
- Use effects to synchronize with external systems (subscriptions, browser APIs, imperative widgets), not as a default mechanism for derived state or event-driven mutations.
- Derive values during render when possible.
- Clean up subscriptions, listeners and imperative resources.
- Ensure effect dependencies are correct; do not silence dependency warnings to hide stale-closure bugs.

### 6.4 State ownership

| State type | Default owner |
|---|---|
| Server-rendered public content | Next.js server data access |
| Interactive remote learner/admin data | TanStack Query when client cache behavior is useful |
| Temporary UI state (drawer, tab, expanded row) | Local React state |
| Shared UI state | React Context only when a clear shared scope exists |
| Durable learner data (bookmark, completion, enrollment) | PostgreSQL through application use cases |
| Authentication identity/session | Supabase Auth integration, verified at trusted server boundaries |

Do not copy the same server data into multiple state systems without a clear synchronization strategy. Never treat client cache or client state as an authorization source.

### 6.5 Component library ownership

The approved UI strategy is shadcn/ui component source backed by Base UI primitives, with Bytewise-owned source and semantic design tokens (ADR 0008).

- Use accessible primitives for complex interaction behavior.
- Keep Bytewise tokens and design-system rules authoritative for visual styling.
- Build domain components for question navigation, lesson progress, rich content and publishing workflows.
- Prefer semantic native HTML for simple content and controls.
- Do not assume a primitive library makes the complete page accessible.

## 7. Next.js data access, caching and API boundaries

### 7.1 Data fetching

- Server Components should call server-only application query services directly; do not make an HTTP request from the server to the same application's own Route Handler without a concrete reason.
- Browser-driven requests and mutations use the approved Route Handler boundary in ADR 0011.
- Server Actions may be used selectively for form-oriented interactions, calling the same application use cases as other transports.
- Do not duplicate business logic between Route Handlers and Server Actions.
- Keep external service and database access in server-only adapters.

### 7.2 Cache ownership

- Define cache policy by data class: public published content, private learner state, admin drafts and derived views.
- Public cache entries must be invalidated or revalidated when publication state changes.
- Private learner data must never be shared through a public cache; scope client cache by authenticated identity and clear or isolate it on sign-out/account change.
- Admin drafts and previews must not enter public caches or public search.
- TanStack Query is for selected client-managed server state, not a universal replacement for Next.js server data access.
- Do not add caching without documenting freshness, invalidation and privacy behavior.

### 7.3 HTTP/API conventions

ADR 0011 approves a hybrid server-first boundary. API contracts should follow these conventions:

- Use resource-oriented paths and appropriate HTTP methods.
- Validate path, query and body input at the transport boundary.
- Return stable, documented error codes and safe messages.
- Use bounded pagination; define stable ordering and cursor semantics where needed.
- Use idempotency controls for operations where retries could cause duplicate effects.
- Apply authentication, authorization, rate limits and input-size limits on the server.
- Set explicit cache headers/policies; private learner and admin responses must not be publicly cacheable.
- Keep DTOs independent from database and ORM types.
- Swagger/OpenAPI is deferred; it is not an MVP prerequisite. Revisit when API consumers or contract-documentation needs justify it.

## 8. Persistence and data integrity

### 8.1 Data access boundary

- PostgreSQL is the approved relational database direction; Supabase PostgreSQL is the preferred initial provider subject to operational validation.
- Drizzle ORM is approved for TypeScript data access.
- Keep Drizzle queries, schema definitions and generated types inside infrastructure/persistence adapters.
- Application code depends on repository ports, not Drizzle.
- Map persistence records to domain/application contracts.
- Use parameterized queries and safe query construction; never concatenate untrusted input into SQL.

### 8.2 Transactions and integrity

- Put related writes that must succeed or fail together in a database transaction.
- Enforce critical invariants with database constraints as well as application checks.
- Use unique, foreign-key, check and not-null constraints intentionally.
- Design indexes from known query patterns and validate with query plans; avoid indexing every column.
- Define concurrency behavior for publishing, revision updates and learner completion.
- Preserve immutable published content revisions and stable content identity.
- Keep learner state separate from shared content records.
- Treat derived search/progress views as rebuildable, not canonical sources of truth.

### 8.3 Migrations

- SQL migrations must be version-controlled, reviewed and reproducible.
- Never make untracked production schema changes.
- Review generated migration SQL before applying it.
- Test forward migrations against a disposable database in CI; define rollback or forward-fix strategy for each production change.
- Separate schema migration from application startup.
- Do not place secrets or environment-specific data in migrations.
- Migration tooling and deployment sequencing will be finalized in the DevOps milestone.

### 8.4 Supabase security

- Supabase Auth establishes identity; Bytewise owns application roles and authorization.
- OAuth provider login or email address must never automatically grant administrator privileges.
- Verify sessions and permissions on every protected server operation.
- If Supabase PostgreSQL is used, apply and test Row Level Security as defense in depth for user-scoped records.
- RLS does not replace application-level authorization, validation or safe query design.
- Privileged service credentials must remain server-side and must never be sent to the browser.

## 9. Security and privacy

Security review is required for every feature that handles identity, learner data, authored content, admin operations, uploads or external integrations.

### 9.1 Baseline controls

- Follow OWASP guidance relevant to the application and its API boundaries.
- Enforce authorization on the server for every protected read and mutation; deny by default.
- Prevent SQL injection with parameterized queries and safe ORM usage.
- Prevent XSS by rendering content safely; do not inject arbitrary HTML or execute authored scripts.
- Apply CSRF protections appropriate to the chosen cookie/session and request model.
- Configure secure cookies, HTTPS, content security policy and appropriate security headers before production.
- Validate and constrain uploads (type, size, content and access policy); do not trust file extensions alone.
- Rate-limit authentication, search and sensitive mutation endpoints as appropriate.
- Keep dependencies updated and review security advisories.
- Do not commit secrets, API keys, tokens, private keys or production data.

### 9.2 Sensitive data and logging

- Collect and retain only data needed for product behavior.
- Do not log passwords, access/refresh tokens, authorization headers, secrets or unnecessary personal information.
- Sanitize untrusted values before logging to prevent log injection.
- Restrict access to administrative audit events and operational logs.
- Define retention, deletion and export behavior for learner data before production launch.
- Use synthetic or anonymized data in development and automated tests.

### 9.3 Threat modeling

Before M1 product-feature implementation and before any production deployment, document trust boundaries, assets, actors, abuse cases and mitigations for:
- Authentication, account linking and session lifecycle.
- Learner-specific bookmarks, completion and activity.
- Admin content authoring, preview, publishing and role assignment.
- Rich content, external links, diagrams and file uploads.
- Search, query parameters and public endpoints.
- Database access, migrations, backups and privileged credentials.

## 10. Accessibility and responsive behavior

**Approved product requirement: Bytewise targets WCAG 2.2 Level AA conformance across the complete portal.** This applies to public discovery and learning pages, signed-in learner experiences, authentication flows, and every administrator workflow—not only the first Java question slice. Accessibility is a release requirement and part of definition of done.

WCAG conformance is evaluated against all applicable Level A and Level AA success criteria. Automated tools alone cannot establish conformance. Do not claim that the portal is universally accessible or WCAG-conformant without a documented evaluation of the implemented experience. Level AAA criteria should be adopted wherever applicable and feasible, but Bytewise does not claim full AAA conformance.

**Required implementation and review expectations:**

- Use semantic HTML landmarks, headings, lists, buttons, links, labels and form controls; preserve meaningful reading and focus order.
- Provide complete keyboard operation for every action and workflow, with no keyboard traps; ensure visible, unobscured and predictable focus.
- Implement correct focus entry, containment where appropriate, Escape behavior and focus restoration for dialogs, menus and mobile drawers.
- Provide accessible names, roles, states, descriptions, instructions and programmatically associated validation/error feedback.
- Meet text and non-text contrast requirements; never communicate meaning or state by color alone.
- Support text resizing, browser zoom, reflow and orientation without loss of content or functionality; avoid unnecessary horizontal scrolling.
- Respect reduced-motion preferences and avoid content that flashes in ways that can trigger seizures.
- Provide meaningful text alternatives for informative images, diagrams and charts; mark decorative visuals appropriately.
- Make code samples, tables, equations, diagrams, media and rich learning content usable with assistive technology and at narrow widths.
- Provide captions for prerecorded video with audio and appropriate alternatives/transcripts for other relevant media.
- Ensure touch targets, pointer interactions and authentication flows meet applicable WCAG 2.2 AA requirements.
- Test loading, empty, error, validation, selected, expanded, disabled and other relevant interaction states—not only the default screen.
- Evaluate representative journeys manually with keyboard-only use and supported screen readers; automated scans are supplemental.
- Third-party components and embedded content do not exempt Bytewise from evaluating the complete user experience. Provide an accessible alternative or replace a component that cannot meet the requirement.

A feature must not be marked complete while an applicable Level A or AA failure remains unresolved. Any claimed exception must identify the affected criterion, user impact, mitigation and owner-approved remediation plan; it does not automatically waive the release requirement.

## 11. Performance and user experience

- Measure before optimizing; record the user-visible problem and baseline.
- Use Core Web Vitals and real-user performance data as the primary experience indicators when available.
- Keep public learning pages server-first and minimize client JavaScript.
- Split code at meaningful route/feature boundaries; lazy-load non-critical interactive modules.
- Optimize image dimensions, modern formats, responsive sources and loading priority; do not lazy-load the true above-the-fold LCP image.
- Load fonts deliberately and avoid unnecessary font weights.
- Avoid waterfalls and duplicate requests; parallelize independent server reads where safe.
- Use pagination or bounded result sizes for large lists.
- Add indexes and caching based on measured access patterns and freshness requirements.
- Avoid premature memoization, virtualization or custom caching when profiling does not justify the complexity.

## 12. Code quality, formatting and comments

Tool selection will be handled in the tooling/DevOps milestone. The expected outcomes are:

- Consistent formatting and import ordering.
- Static linting for correctness, unsafe patterns and accessibility where supported.
- Type checking as a required quality gate.
- No unexplained lint/type suppressions; narrow exceptions must explain why they are safe.
- Remove dead code, unused exports, debug statements and temporary bypasses before merge.
- Use comments to explain intent, invariants or non-obvious trade-offs, not to narrate obvious code.
- Name booleans as predicates (`isPublished`, `hasPermission`); name actions with verbs.
- Keep configuration explicit and environment-specific values outside source code.
- Do not commit generated build output, local secrets or machine-specific files.

## 13. Observability and operational readiness

- Use structured logs with consistent severity and correlation/request identifiers.
- Capture errors and latency for important application use cases and external dependencies.
- Record security-relevant admin actions in an auditable form.
- Avoid high-cardinality or personally identifying metric labels.
- Define health checks and dependency-failure behavior.
- Public content reading should degrade gracefully when optional learner dashboard capabilities are unavailable.
- Production readiness requires defined backup, restore, deployment, rollback and incident-response procedures; details belong in the operations milestone.

## 14. Documentation, ADRs and code review

### 14.1 Documentation

- Keep one authoritative source for each subject and link to it.
- Update product, architecture, API, data and operational documentation in the same PR when behavior or decisions change.
- Clearly distinguish Proposed, Approved and implemented/verified states.
- Record significant trade-offs in numbered ADRs.
- Keep examples runnable or label them explicitly as illustrative.
- Do not add empty placeholder documents.

### 14.2 Pull requests

Every PR should include:

1. What changed and why.
2. Related requirement, issue or ADR.
3. Scope boundaries and notable design decisions.
4. Tests/checks performed and their results.
5. Security, accessibility, data migration and performance impact where relevant.
6. Risks, follow-ups and any deliberate deviation from standards.

Reviewers should verify correctness, maintainability, boundary direction, authorization, validation, error behavior, accessibility, tests and documentation—not merely formatting.

All changes use a feature branch and PR targeting `main`. No direct commits to `main`; merge only after explicit owner approval.

## 15. AI-assisted development

AI-generated code is a draft, not trusted implementation.

- Provide agents with the relevant requirements, ADRs, architecture, coding standards and task acceptance criteria.
- Maintain repository-level `AGENTS.md` instructions once the engineering setup milestone is approved; keep them concise and link to authoritative documents rather than duplicating them.
- Restrict agent scope to the requested task and explicitly identify files or boundaries it must not change.
- Inspect every changed file and understand the generated logic before accepting it.
- Run relevant tests, type checks, linting and security checks; do not claim verification that was not performed.
- Review authorization, input validation, SQL, secrets, error handling and dependency changes manually.
- Reject fabricated APIs, dependencies, test results, credentials or undocumented architecture changes.
- Do not allow an agent to merge PRs, change protected-branch settings, access production secrets or perform destructive operations without explicit authorization.
- Keep generated code subject to the same review and quality gates as human-written code.

## 16. Enforcement and future engineering gates

| Area | Baseline in this document | Follow-up deliverable |
|---|---|---|
| TypeScript and code quality | Strict typing, explicit boundaries, no unexplained unsafe casts | Lint, format, type-check and pre-commit tool decisions |
| Architecture | Modular monolith, dependency direction, repository ports | Final module map and architecture approval |
| React/Next.js | Server-first, narrow client boundaries, explicit state ownership | Component implementation spike and ADR 0008 approval |
| API | Validated DTOs, stable errors, bounded pagination, authorization | ADR 0011 approval, route inventory and contract conventions |
| Database | Drizzle boundary, transactions, constraints and reviewed migrations | Physical schema review and migration/CI workflow |
| Security | Threat model, server authorization, secrets and privacy controls | Security control matrix, scans and release gates |
| Accessibility | WCAG 2.2 Level AA conformance across all portal surfaces | Criterion-by-criterion evaluation, assistive-technology test matrix and release evidence |
| Testing | Tests required for behavior and regressions | Separate testing strategy, framework choices and coverage policy |
| Delivery | PR-only workflow and review expectations | Branch protection, CI/CD, versioning and release standards |
| Operations | Logs, health, backups and rollback expectations | Docker/Compose, hosting, monitoring, recovery and incident runbooks |
| AI development | Inspect and verify generated code | Repository `AGENTS.md`, agent permissions and review checklist |

## 17. Explicitly deferred decisions

This document does not select:

- Runtime validation or form libraries.
- ESLint rules, formatter, import sorter or pre-commit tooling.
- Unit, integration, contract, end-to-end or security testing frameworks.
- Coverage thresholds or CI quality-gate implementation.
- Docker image strategy, Compose topology, GitHub Actions workflows or hosting provider.
- Semantic versioning automation, changelog tooling or release automation.
- OpenAPI/Swagger generation or UI.
- Search engine, asset storage/CDN, observability vendor or error-tracking service.
- Final source directory/package layout.
- Production availability, latency, retention or recovery objectives.

These decisions require focused evaluation and approval in subsequent milestones.

## 18. Approval checklist

- [ ] Engineering principles and SOLID application are appropriate.
- [ ] Modular monolith and dependency boundaries are approved.
- [ ] TypeScript strictness and runtime boundary validation expectations are approved.
- [ ] React/Next.js server-first and state-ownership rules are approved.
- [ ] API and persistence boundaries align with approved ADRs.
- [ ] Security, privacy and threat-model expectations are sufficient.
- [x] WCAG 2.2 Level AA is the approved accessibility target across public, learner, authentication and admin experiences; conformance evidence is required for release.
- [ ] Performance and observability expectations are measurable enough for implementation planning.
- [ ] AI-assisted development and PR review expectations are accepted.
- [ ] Separate testing and DevOps milestones are agreed.

Approval of this document establishes engineering expectations only. It does not authorize application implementation.
