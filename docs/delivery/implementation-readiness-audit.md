---
title: Bytewise implementation readiness audit
status: Approved
version: 0.4
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0004, 0005, 0006, 0007, 0008, 0009, 0010, 0011]
---

# Bytewise implementation readiness audit

## 1. Purpose and current decision

This audit consolidates approved decisions, implementation progress, remaining validation and milestone authorization boundaries.

**Lifecycle: Approved source of truth.** Gates A–D planning is approved. M0 engineering foundation is merged. The owner explicitly authorized the M1 public Java question slice on 2026-12-10; it is merged in PR #47 with automated CI green. Manual WCAG 2.2 AA assistive-technology review remains before final M1 acceptance. The owner has separately authorized M1.1 global public experience; implementation is in PR #48 with CI #46, CodeQL #46 and Security #52 passed. Manual screen-reader review and owner review/merge remain; M2 and later milestones remain gated.

## 2. Gate status

| Gate | Scope | Status |
|---|---|---|
| A — Product and content | Java-first product, MVP UX, learner/admin behavior, content rules and editorial baseline | Approved |
| B — Architecture and data | Modular monolith, component strategy, API boundary, physical data model and application architecture | Approved |
| C — Engineering and delivery | Coding standards, test strategy, runtime/toolchain, Docker, CI/CD, security and release policy | Approved |
| D — Implementation readiness | Traceability, initial vertical slice, detailed implementation backlog and explicit owner authorization | Plan approved; M1 explicitly authorized on 2026-12-10; M2+ gated |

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
- Testing: Vitest, React Testing Library, Playwright, axe-core and disposable real PostgreSQL integration tests. Accessibility release target: WCAG 2.2 Level AA across public, authentication, learner and admin experiences, with documented manual assistive-technology evaluation.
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

## 5. Gate D implementation plan

This section is the approved implementation plan for the first Bytewise release. M0 is authorized and is tracked separately below; the first product journey begins in M1 and remains gated.

### 5.1 First vertical slice — public Java question experience

**User outcome:** A visitor can open the Java learning area, choose a question category, navigate an ordered list of questions and read a rich question page without signing in. This slice is implemented in PR #47 on `feat/m1-java-question-experience`; automated CI checks are green.

Use the existing exemplar, **“Is Java pass-by-value or pass-by-reference?”**, as the first content fixture. Do not create a second sample question just to demonstrate the renderer.

| Step | Requirement / screen | Application boundary | Verification |
|---|---|---|---|
| VS-01 | Open Java landing and enter a question collection | Next.js route + server-side catalogue query | Playwright: landing and collection navigation |
| VS-02 | View ordered category questions in a side navigation | Category/question-list domain query + accessible UI | RTL: current item, ordering, selected state; Playwright: keyboard and mobile drawer |
| VS-03 | Open a canonical question URL and read the full content | Server Component + content query service + content repository port | Unit: content validation/mapping; Playwright: direct URL, refresh and navigation |
| VS-04 | Render typed question blocks without empty sections | Shared content renderer and question template | RTL: supported blocks, optional sections, code/table/callout behavior |
| VS-05 | Show correct loading, not-found and error states | Route boundary and application error mapping | Component and Playwright coverage for each state |

**Acceptance criteria**
- Public question pages require no sign-in.
- A direct URL, refresh or shared URL opens the same question and collection context.
- The collection is an ordered side list on desktop and an accessible collapsible drawer/sheet on small screens.
- The selected question is clearly identified; navigation is keyboard-operable and focus moves to the selected question heading.
- The entire vertical slice must be evaluated against applicable WCAG 2.2 Level A and AA criteria, including keyboard-only use, screen-reader semantics, focus behavior, contrast, text resize/reflow and responsive states; automated axe results are supplemented by manual testing. PR #47 adds automated keyboard/focus and responsive browser coverage, but manual assistive-technology review remains outstanding.
- The page renders only published content and never exposes drafts.
- Typed blocks render safely; arbitrary HTML, scripts, JSX and event handlers are not accepted as content.
- Optional editorial sections are omitted when absent; no empty headings appear.
- Unknown slugs return the designed not-found experience; repository failures produce a safe error state.
- No learner-specific progress, bookmarks or admin controls appear in this anonymous slice.

**Initial content scope:** one Java technology landing, one curated category, and the existing pass-by-value question exemplar. Keep the content fixture realistic enough to exercise explanation, code, testing, common mistakes, best practices, follow-ups and references.

### 5.2 Technical shape for the first slice

- Use Next.js App Router and React Server Components for the public read path.
- Keep route components thin. Call server-only application query services directly; do not make an HTTP request from a Server Component to the application's own Route Handler.
- Define a content repository port and a deterministic mock/fixture adapter first, as already specified by the architecture.
- Map repository data to the approved logical content contract. UI components must not import Drizzle, Supabase or database types.
- Use client components only for interactive question navigation/drawer behavior and other genuinely interactive controls.
- Do not introduce TanStack Query into the initial server-rendered read path without a demonstrated client-managed server-state use case.
- Establish explicit public-content cache behavior and invalidation rules before enabling caching; do not cache draft or learner-scoped data as public content.
- Add Route Handlers only when a browser-driven HTTP interaction needs them. The initial public server-rendered read does not require a redundant API endpoint.

### 5.3 Delivery milestones and dependencies

| Milestone | Scope | Exit evidence |
|---|---|---|
| M0 — Engineering foundation | Merged in PR #37: Node 24.24.0, Next.js 16.5.1, React/TypeScript/Tailwind foundation, quality tooling, tests, Docker/Compose configuration, Supabase CLI configuration, GitHub Actions, security scanning and repository governance | Passed on merge commit: npm ci, format, lint, typecheck, Vitest/coverage, production build, production dependency audit, Playwright browser smoke tests, Docker image build, Compose validation, CodeQL, filesystem/dependency scan and secret scan. Remaining: validate local Supabase stack and verify actual GitHub branch rules/security settings. |
| M1 — Public question slice | Java landing, one category, ordered side navigation, one rich question page, mock repository, responsive/accessibility states | Merged in PR #47; manual WCAG 2.2 AA review remains |
| M1.1 — Global public experience | Shared public shell/navigation, anonymous search over available published catalogue fixtures, initial filters and light/dark/system theme | PR #48 open; CI, CodeQL and Security passed; manual screen-reader review and owner merge remain |
| M2 — Persistent content catalogue | Drizzle PostgreSQL adapter and reviewed migrations for technology, optional subject, category, topic, content identity/revision/publication and ordered associations; deterministic seed content; real PostgreSQL integration tests | Fresh database migration and seed pass; published question/category reads match mock contract; ordering, uniqueness and publication constraints tested |
| M3 — Identity and administrator access | Supabase Auth integration, server-side session validation, Bytewise user/role mapping and initial Administrator authorization | OAuth/email methods configured as approved; unauthenticated and non-admin requests denied at server boundary; no privileged secrets in client bundles |
| M4 — Admin authoring and publishing | Admin content list/editor, topic/category management, draft preview, immutable revision publication, unpublish/archive and audit trail | Admin can create/edit/preview/publish; public reads see only current published revision; non-admin cannot mutate content |
| M5 — Learner state | Bookmarks, explicit completion, dashboard/resume, rolling activity history and heatmap | State is isolated per learner; explicit completion and bookmark behavior verified; activity excludes passive views |
| M6 — Practical Java path and search | Learning Path → Stage → Lesson → Exercise, curated study plans, resources and approved initial search scope | Learner can navigate practical content; exercise acceptance criteria are visible; search returns only published supported content |

M0 is an engineering setup milestone, not product feature implementation. M1 deliberately proves the server-first content contract with fixtures before introducing database persistence. M2 then replaces the mock adapter with a PostgreSQL adapter behind the same repository port. M3–M6 build on the persistent content baseline.

### 5.4 Initial database scope for M2

The first migration set should be limited to the public content catalogue and must be derived from the Approved physical data model:

- `technology`
- `subject` (nullable relationship; do not require a subject for every item)
- `category`
- `topic`
- `content_item`
- `content_revision`
- `content_publication`
- `content_topic`
- `category_item`
- `content_relationship` only if the first authored question actually needs typed cross-links

Required integrity:
- Unique scoped slugs and stable content identity.
- One current published revision per content item, with immutable published revision snapshots.
- Exactly one primary topic for each question; optional secondary topics.
- Unique category/question association and deterministic category ordering.
- Valid content type and publication state.
- Foreign keys and indexes for actual lookup patterns.
- Public read adapter returns published revisions only.

Do **not** add learner-state tables, admin audit tables, study-plan enrollment, activity events or search infrastructure in M2. Add those with the milestones that introduce their behavior. Do not add a separate Module entity.

### 5.5 Repository structure and implementation boundaries

The first implementation should remain a single Next.js application and a modular monolith. The detailed directory names can be finalized during M0, but preserve these boundaries:

- `app/`: route composition, layouts, metadata and route-level loading/error/not-found UI.
- `modules/content/`: content domain contracts, validation, query use cases and repository ports.
- `modules/taxonomy/`: technology/category/topic read contracts and queries.
- `infrastructure/content/`: mock fixture adapter in M1; PostgreSQL/Drizzle adapter introduced in M2.
- `components/`: shared design-system primitives and Bytewise-specific question navigation/content renderer.
- `tests/` or colocated tests: unit, component, integration and E2E tests with clear ownership.
- `docs/`: existing approved product, architecture, engineering and delivery sources of truth.

These are boundary responsibilities, not a demand to create every folder or abstraction before it is needed. Avoid premature generic frameworks and duplicate domain layers.

### 5.6 Deferred from the first slice

- Sign-in, learner progress, bookmarks, activity and dashboard.
- Admin authoring, publishing and role management.
- Practical learning path, exercises and study-plan enrollment.
- Dedicated search infrastructure and advanced search. Basic public search over the currently available published catalogue is implemented in M1.1.
- Paynex integration or implementation.
- OpenAPI/Swagger, separate backend services, Kubernetes, multi-region hosting and advanced analytics.
- Production hosting selection until operational requirements and cost are evaluated.

### 5.7 Gate D review checklist

- [x] Approve the M0–M6 sequence and the M1 mock-first/M2 PostgreSQL progression.
- [x] Approve the first slice content scope: Java landing, one category and the existing pass-by-value exemplar.
- [x] Approve the M2 initial database table scope and explicit exclusions.
- [x] Confirm hosting remains deferred until deployment requirements are known.
- [x] Explicitly authorize M0 engineering-foundation implementation.
- [x] Owner explicitly authorizes M1 public Java question-slice implementation on 2026-12-10; M2+ remain gated.

**The planning items above are approved. M0 foundation is merged. The owner explicitly authorized M1 public Java question-slice implementation on 2026-12-10. M2 and later milestones remain blocked until separately authorized.**

## 6. M0 implementation status and authorization

**M0 status: Merged in PR #37.** Its committed lockfile, CI quality gates, browser smoke tests, production container build, Compose validation, CodeQL and security scans passed on the merge commit. Remaining operational follow-ups are local Supabase stack validation and verification of actual GitHub branch rules/security settings. Hosting, production secrets, hosted database provisioning and deployment remain out of scope.

## 7. Implementation authorization

- All changes use feature branches and PRs targeting `main`; no direct commits to `main`.
- The owner reviews and merges PRs. Do not merge on the owner's behalf without an explicit request.
- Documentation approval alone is not implementation authorization; the owner's explicit M1 authorization for the public Java question slice is recorded in this audit.
- M1 may implement only the approved public Java question slice: Java landing, one Java Fundamentals collection, ordered question navigation, the existing pass-by-value exemplar, mock-first published-content reads and responsive/accessibility states. It must not introduce persistence, authentication, admin authoring, learner state, search infrastructure, Paynex integration, hosted services or code execution.
- M1.1 is separately authorized for the shared public header/navigation, anonymous search over currently available published catalogue fixtures, basic approved filters, empty/no-results states and light/dark/system theme. It must not introduce database/search infrastructure, authentication, learner state, admin functionality, unpublished content, unavailable navigation destinations, Paynex integration, hosted services or code execution.
- M2+ work requires separate milestone authorization.
- Implementation status and verification evidence must be recorded separately from document approval.

## 8. Final readiness checklist

- [x] Gate A — Product and content approved.
- [x] Gate B — Architecture and data approved.
- [x] Gate C — Engineering and delivery approved.
- [x] First-slice traceability and acceptance criteria reviewed in the approved Gate D plan.
- [x] Initial implementation milestone and dependency sequence approved in the approved Gate D plan.
- [x] Initial schema/migration scope approved as planning scope; executable schema and migrations remain implementation work.
- [x] WCAG 2.2 Level AA accessibility test matrix and release evidence process included in implementation and CI planning (PR #34).
- [x] Hosting and environment assumptions recorded as deferred.
- [x] Owner explicitly authorizes M0 engineering-foundation implementation.
- [x] Owner explicitly authorizes M1 public Java question-slice implementation on 2026-12-10; implementation is merged in PR #47 with automated CI green.
- [x] Owner explicitly authorizes M1.1 global public-experience implementation on 2026-12-10; scope is recorded in `m1-1-global-public-experience.md`.
- [ ] Complete manual WCAG 2.2 AA review with assistive technology before marking M1 fully accepted.

**Current decision: Gates A–D planning is approved; M0 is merged; M1 is merged in PR #47 with manual WCAG 2.2 AA review outstanding; M1.1 is in PR #48 with automated checks passed; manual screen-reader review and owner merge remain. M2 and later milestones remain separately gated.**


## 9. M1.1 authorization and traceability

M1.1 is authorized by the product owner on 2026-12-10 to close the approved shared public-experience requirements that were outside the M1 question-content slice. Its scope, requirement traceability, boundaries and acceptance criteria are maintained in [M1.1 — Global public experience](m1-1-global-public-experience.md). M1.1 uses the existing mock catalogue and server-rendered search; it does not authorize M2 persistence, identity, learner state, admin CMS, search infrastructure or deployment.
