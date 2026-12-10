---
title: Bytewise implementation readiness audit
status: Proposed
version: 0.2
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0004, 0005, 0006, 0007, 0008, 0009, 0010, 0011]
---

# Bytewise implementation readiness audit

## 1. Purpose and current decision

This audit consolidates what Bytewise has approved, what remains open, and what must be completed before implementation.

**Lifecycle: Proposed.** This audit does not authorize application code, scaffolding, package installation, database provisioning, migrations, containers, CI workflows, secrets or deployments.

## 2. Gate status

| Gate | Scope | Status |
|---|---|---|
| A — Product and content | Java-first product, MVP UX, learner/admin behavior, content rules and editorial baseline | Approved |
| B — Architecture and data | Modular monolith, component strategy, API boundary, physical data model and application architecture | Approved |
| C — Engineering and delivery | Coding standards, test strategy, runtime/toolchain, Docker, CI/CD, security and release policy | Approved |
| D — Implementation readiness | Traceability, initial vertical slice, detailed implementation backlog and explicit owner authorization | In progress |

Approval means the direction is accepted; it does not mean any feature, tool, infrastructure or workflow has been implemented or verified.

## 3. Approved foundation

- Product: public Java-first learning platform, with question-led and practical learning tracks; Paynex remains a separate educational capstone.
- Learner experience: public reading/search; sign-in for personal progress, bookmarks and activity.
- Content: typed structured blocks, separate question/lesson templates, revision-aware publishing, reusable topics and categories; hierarchy is Learning Path → Stage → Lesson → Exercise.
- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS and semantic design tokens.
- UI primitives: shadcn/ui component source backed by Base UI, with Bytewise-owned domain components and design tokens.
- Client server-state: TanStack Query only where client-managed server state is needed; server-first reads remain the default.
- Identity: Supabase Auth; Bytewise owns application roles and authorization.
- Architecture/API: modular monolith; Server Components call server-only application services; Route Handlers provide the browser HTTP boundary; Server Actions are selective adapters over shared use cases.
- Persistence: PostgreSQL with Supabase PostgreSQL preferred initially subject to operational validation; Drizzle ORM; reviewed SQL migrations.
- Engineering: strict TypeScript, ESLint, Prettier, Husky/lint-staged, Conventional Commits and PR-only changes.
- Testing: Vitest, React Testing Library, Playwright, axe-core and disposable real PostgreSQL integration tests.
- Delivery: Docker multi-stage image, Compose for app dependencies, Supabase CLI local stack, GitHub Actions, protected main, security/dependency/container scanning, SemVer and owner-approved releases.

## 4. Remaining decisions and validation

These are implementation-readiness details, not reasons to reopen approved direction:

1. Confirm exact Node.js 24 LTS patch and Next.js/native dependency compatibility when implementation starts.
2. Confirm current package versions/configuration for ESLint, Prettier, Vitest, Playwright, axe-core, Husky and lint-staged.
3. Verify Supabase region, pricing, connection pooling, backup/restore and recovery requirements before production provisioning.
4. Finalize design tokens, typography and remaining component interaction details within the approved design system.
5. Complete the Java first-release lesson/exercise inventory and content authoring backlog; the long-term 16-stage roadmap need not all ship at once.
6. Define the initial schema/migration set from the approved physical model and test migration/restore procedures.
7. Verify GitHub plan support and configure branch rules, required checks, Dependabot, CodeQL and secret scanning accordingly.
8. Select hosting/deployment provider and define initial staging/production environments; hosting remains unselected.

## 5. Gate D deliverables

Before implementation, produce one compact implementation plan containing:
- Requirement-to-screen-to-module-to-test traceability for the first release.
- The first vertical slice, acceptance criteria, dependencies and verification steps.
- Initial repository structure and package/script inventory derived from approved architecture.
- Initial database tables and migrations in scope for that slice.
- Explicit deferred items and operational assumptions.
- Milestone sequence for public content, authentication, learner progress and admin publishing.

Candidate first slice: render one published Java category and question from the approved content contract through the server-side repository boundary, with responsive question navigation and tests for content validation, rendering and navigation.

## 6. Implementation authorization

- All changes use feature branches and PRs targeting `main`; no direct commits to `main`.
- The owner reviews and merges PRs. Do not merge on the owner's behalf without an explicit request.
- Documentation approval is not implementation authorization.
- No application code, package installation, Docker/Compose assets, CI workflows, database provisioning, migrations, secrets or deployments until the owner explicitly approves Gate D.
- Implementation status and verification evidence must be recorded separately from document approval.

## 7. Final readiness checklist

- [x] Gate A — Product and content approved.
- [x] Gate B — Architecture and data approved.
- [x] Gate C — Engineering and delivery approved.
- [ ] First-slice traceability and acceptance criteria reviewed.
- [ ] Initial implementation milestone and dependency sequence approved.
- [ ] Initial schema/migration scope approved.
- [ ] Hosting and environment assumptions recorded or explicitly deferred.
- [ ] Owner explicitly authorizes implementation.

**Current decision: Gates A–C are closed. Gate D remains open. No application implementation is authorized yet.**
