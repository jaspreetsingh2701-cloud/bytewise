---
title: Bytewise testing strategy and quality assurance
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0005, 0007, 0008, 0009, 0010, 0011]
---

# Bytewise testing strategy and quality assurance

## 1. Purpose and status

This document defines the approved testing model, test layers, quality expectations and toolchain direction for Bytewise. It is the authoritative testing strategy for the Java-first learning platform.

**Lifecycle: Approved.** Apply this testing model during implementation. Exact package versions remain subject to compatibility verification.

This document does not itself authorize implementation. The owner has separately authorized M0 to establish the approved test tooling and CI checks; product-feature implementation remains separately gated.

## 2. Testing principles

1. Test observable behavior and business invariants, not implementation details.
2. Put each test at the lowest layer that gives meaningful confidence; add higher-level tests for integration and user journeys.
3. Prefer deterministic, isolated tests with explicit data and no dependency on production services.
4. Use real PostgreSQL for tests of SQL, constraints, transactions and Drizzle behavior; mocks cannot prove database correctness.
5. Test authorization at trusted server boundaries. Hiding a button is not an authorization test.
6. Test both successful behavior and meaningful failure paths.
7. Keep tests readable, maintainable and proportionate to the risk of the feature.
8. Avoid brittle tests tied to private component structure, CSS class names or incidental implementation.
9. Treat flaky tests as defects; do not normalize retries that hide instability.
10. Every production bug should result in a regression test at the most appropriate layer.

## 3. Approved testing stack and implementation-time validation

| Concern | Approved direction | Purpose / limitation |
|---|---|---|
| Unit and integration runner | Vitest | Fast TypeScript/JavaScript tests, mocks, coverage and component test execution. |
| React component tests | React Testing Library | Verify user-visible behavior, semantics, interactions and accessible queries. |
| Browser end-to-end | Playwright | Exercise real browser journeys across routes, rendering, forms and responsive layouts. |
| Accessibility automation | axe-core integration with component/browser tests | Detect common accessibility violations; does not replace manual assistive-technology testing. |
| API and HTTP tests | Vitest with framework-compatible request/test utilities | Validate Route Handler inputs, outputs, status codes, auth and error behavior. |
| Database integration | Vitest + disposable PostgreSQL | Validate Drizzle queries, SQL constraints, transactions, migrations and repository adapters against real PostgreSQL. |
| Coverage | Vitest coverage provider; select V8 or Istanbul during M0 after compatibility and performance checks | Report coverage by package/module and changed code. |
| Static quality | TypeScript compiler, ESLint and Prettier | Catch type errors, unsafe patterns and inconsistent formatting before merge. |

### 3.1 Why this combination

- Vitest provides one primary runner for TypeScript unit, application and integration tests.
- React Testing Library tests components through roles, labels, text and user interactions rather than component internals.
- Playwright covers browser behavior that unit tests cannot faithfully reproduce, including Next.js routing, server rendering and full user journeys.
- PostgreSQL integration tests are necessary because an in-memory substitute cannot establish PostgreSQL constraint, transaction or query behavior.
- axe-core helps automate common accessibility checks, but keyboard and screen-reader evaluation remains necessary.

### 3.2 Next.js testing considerations

- Use component/unit tests for synchronous components, utilities and isolated client interactions.
- Next.js asynchronous Server Components, streaming and framework-specific routing behavior should be validated through browser-level tests where unit tooling does not provide faithful support.
- Test server-only application services independently from React components.
- Keep test utilities aligned with the selected Next.js version and official framework guidance at implementation time; do not assume every framework feature is supported by every runner.

### 3.3 Tool decision status

The test tools are approved. During M0, validate exact package versions and compatibility with the selected Next.js/React/TypeScript versions, Node runtime, ESM configuration, coverage provider and CI environment. Do not add Jest alongside Vitest without a demonstrated compatibility need.

## 4. Test layers and responsibilities

### 4.1 Static checks

Run on every pull request:

- TypeScript type checking.
- Linting and formatting checks.
- Import/boundary checks where feasible.
- Dependency and secret scanning as part of the security/DevOps plan.
- Build validation.

Static checks are not substitutes for runtime tests.

### 4.2 Unit tests

Test isolated functions and domain/application rules:

- Input normalization and validation helpers.
- Domain invariants and state transitions.
- Authorization policy decisions.
- Content publication and revision rules.
- Difficulty/metadata validation.
- Pagination and ordering logic.
- Cache key construction and cache policy helpers.
- Error mapping and response serialization.
- Utility functions with meaningful edge cases.

Do not mock the function being tested. Keep tests independent of network, clock and random sources where practical.

### 4.3 Component tests

Use React Testing Library to verify:

- Accessible names, roles and labels.
- User interactions and resulting visible state.
- Form validation and error announcements.
- Loading, empty, error, disabled and success states.
- Responsive drawer open/close behavior where testable at component level.
- Keyboard operation and focus behavior.
- Conditional controls for signed-in versus anonymous experiences.

Avoid asserting private React state, hook call counts, internal component trees or exact markup snapshots as the primary proof of behavior.

### 4.4 Application/service integration tests

Test interactions across application services and their adapters:

- Use cases call the correct repository capabilities.
- Authentication identity is mapped to a Bytewise principal.
- Authorization is checked before protected operations.
- Multi-step operations preserve transaction boundaries.
- Application errors map consistently to transport errors.
- Cache invalidation/revalidation is triggered after relevant mutations.
- External provider failures are handled without leaking provider details.

Mock external systems at adapter boundaries when the test is not specifically validating the adapter. Keep domain/application logic real.

### 4.5 API/Route Handler tests

For every Route Handler, cover as applicable:

- Valid request and expected response contract.
- Missing, malformed and out-of-range parameters.
- Invalid body and unsupported content type.
- Unauthenticated request.
- Authenticated but unauthorized request.
- Resource not found and archived/unpublished resource behavior.
- Conflict, duplicate submission and idempotency behavior.
- Pagination limits, ordering and cursor validation.
- Rate-limit behavior for sensitive/high-volume endpoints.
- Safe error envelope and no internal detail leakage.
- Cache headers for public versus private data.
- Unexpected dependency/database failures.

Server Actions should be tested through the same application use cases and relevant form/browser journeys. Do not duplicate business-rule tests for each transport adapter.

### 4.6 Database integration tests

Use an isolated, disposable PostgreSQL database that matches the supported production major version as closely as practical.

Validate:

- All migrations apply cleanly from an empty database.
- Constraints reject invalid relationships and duplicate records.
- Foreign keys and archival behavior preserve referential integrity.
- Content publication points to a valid immutable revision.
- Learner completion is scoped to the correct user and content revision.
- Bookmark uniqueness and enrollment rules.
- Transactions commit all intended writes or roll them all back.
- Concurrent publish/update behavior follows the defined consistency rules.
- Repository queries return stable ordering and bounded pagination.
- RLS policies, if enabled, prevent cross-user access under realistic database roles.
- Migration upgrade path works from the previous supported schema.

Do not use mocks to claim that SQL, migrations, indexes or RLS have been validated.

### 4.7 End-to-end tests

Playwright should cover a small number of high-value, complete journeys, not every UI variation.

Initial critical journeys:

1. Anonymous visitor opens Java, navigates a category and reads a question.
2. Anonymous visitor searches published questions and opens a result.
3. Learner signs in and sees personal dashboard.
4. Learner bookmarks a question and sees it in bookmarks.
5. Learner explicitly marks a lesson/question complete and sees progress update.
6. Learner resumes a practical learning path and navigates lesson/exercise content.
7. Administrator signs in and creates a draft question with required metadata.
8. Administrator previews and publishes content; the published item becomes publicly discoverable.
9. Non-admin user cannot access admin pages or invoke admin mutations directly.
10. Unpublished/archived content is excluded from public search and discovery according to the approved URL policy.

Test the highest-value desktop and mobile layouts. Do not multiply the entire E2E suite across every browser/device unless product analytics or support requirements justify it.

## 5. Feature-oriented test matrix

| Capability | Unit | Component | Service/API | PostgreSQL | E2E |
|---|---:|---:|---:|---:|---:|
| Public content and taxonomy | Yes | Yes | Yes | Yes | Critical paths |
| Question detail and navigation | Yes | Yes | Yes | As needed | Yes |
| Search and filters | Yes | Yes | Yes | Yes | Main journey |
| Authentication/session mapping | Yes | Relevant UI | Yes | If persistence involved | Sign-in journey |
| Admin authorization | Policy tests | UI states | Mandatory | RLS where applicable | Direct-access denial |
| Content authoring/publishing | Yes | Yes | Mandatory | Mandatory | Admin journey |
| Bookmarks/completion | Yes | Yes | Mandatory | Mandatory | Learner journey |
| Activity and dashboard | Aggregation | Yes | Yes | Mandatory | Core resume flow |
| Learning path and exercises | Progress rules | Yes | Yes | Mandatory | Main journey |
| Cache invalidation | Policy tests | Limited | Mandatory | As needed | Publish-to-public visibility |
| Error/loading/empty states | Yes | Mandatory | Yes | Failure cases | Critical screens |

“Mandatory” means the feature must have coverage at that layer before release. “As needed” means add tests where persistence or behavior makes the layer relevant.

## 6. Bytewise-specific invariants to test

### 6.1 Identity and authorization

- Every protected operation derives the principal from a verified server-side session.
- Client-supplied user IDs or role claims are never trusted as proof of identity or privilege.
- Only explicitly provisioned administrators receive admin permissions.
- Google/GitHub login does not imply admin access.
- A learner cannot read or mutate another learner's private records.
- Unauthenticated and unauthorized responses do not disclose protected resource data.

### 6.2 Content lifecycle and revisions

- Draft content is not publicly discoverable.
- Publishing creates/points to an immutable published revision.
- Editing a draft does not mutate a published revision.
- Unpublishing/archiving preserves historical references and learner history.
- A published question has required metadata and valid typed content blocks.
- A category can include the same question without duplicating the canonical question.
- Category ordering is deterministic.
- Prerequisite relationships cannot contain cycles.
- Public search indexes only eligible published content.

### 6.3 Learner state

- Completion is explicit; page views do not mark content complete.
- Completion references the content identity and revision according to the approved revision policy.
- Duplicate completion requests behave safely and consistently.
- Bookmarks are unique per learner/content target.
- Daily activity records only qualifying learning actions; passive views and bookmarks do not count unless product decisions are changed.
- User A's dashboard, bookmarks and activity never include User B's data.

### 6.4 Cache and rendering

- Public published content can be cached according to its policy.
- Admin drafts and private learner responses are not placed in shared public caches.
- Publishing/unpublishing invalidates or revalidates affected public content and search results.
- Sign-out/account switching cannot reveal stale data from a previous user.
- Server-only modules and privileged secrets never enter client bundles.

## 7. Test data, fixtures and isolation

- Use synthetic fixtures with stable identifiers and explicit relationships.
- Keep fixture builders close to the test domain; avoid one enormous global fixture.
- Tests must not depend on execution order or shared mutable database state.
- Reset or isolate database state between tests using transactions, per-suite schemas or disposable databases as appropriate.
- Avoid production data and real user credentials.
- Keep external network calls disabled in ordinary unit tests.
- Use deterministic clocks, IDs and random values where they affect assertions.
- Test OAuth through controlled provider/session fixtures or a dedicated local test setup; never automate against a real personal account.
- Make test setup visible; hidden global setup must not obscure the behavior under test.

## 8. Mocking policy

Mock only boundaries that are external, nondeterministic, expensive or irrelevant to the behavior under test.

Good candidates:
- OAuth provider responses when testing Bytewise session mapping.
- Email/notification provider adapters if introduced.
- Clock and ID generators.
- Network failures from external integrations.

Avoid:
- Mocking domain rules in tests intended to validate those rules.
- Mocking Drizzle/PostgreSQL to claim database correctness.
- Mocking the entire application service graph in E2E tests.
- Deep mocks that mirror private implementation details.
- Mocking Next.js behavior when a browser test can verify the real framework behavior.

Use contract-like tests to ensure adapters honor their application interfaces, without introducing a dedicated contract-testing platform until independent services/consumers justify it.

## 9. Accessibility, visual and responsive testing

**Release target:** WCAG 2.2 Level AA conformance across every Bytewise surface and workflow: public, authentication, signed-in learner and administrator. Automated checks are necessary but insufficient; conformance requires review against every applicable Level A and AA success criterion.

### Automated and code-level checks

- Integrate axe-core into component and browser tests; fail CI for newly introduced serious/critical violations and define a reviewed process for all remaining findings.
- Test semantic roles, accessible names, labels, descriptions, heading structure and landmark navigation with user-facing queries.
- Check color contrast for text, controls, focus indicators, boundaries and meaningful graphical objects, including theme variants.
- Test form labels, instructions, required state, error association and live-region announcements.
- Check image alternatives, decorative-image handling, captions and accessible names for icon-only controls.
- Include automated checks for supported interactive states, not just initial page load.

### Manual assistive-technology and interaction checks

- Test every critical journey using keyboard only: navigation, question side navigation, mobile drawer, search, sign-in, bookmarks, completion, lessons/exercises and admin authoring/publishing.
- Verify logical tab order, visible and unobscured focus, no keyboard traps, skip navigation, focus entry/restoration, Escape behavior and correct focus after route/state changes.
- Manually evaluate screen-reader reading order, landmarks, headings, names/roles/states, status messages, validation errors, loading feedback and dynamic updates.
- Maintain a documented browser/assistive-technology matrix. At minimum, cover NVDA with Firefox and Chrome on Windows, VoiceOver with Safari on macOS/iOS, and TalkBack with Chrome on Android for representative critical journeys; record versions and results.
- Verify 200% text resize and 400% zoom/reflow at the applicable narrow viewport, orientation changes, text spacing, contrast, reduced motion and target size.
- Test content-specific patterns: code blocks, syntax highlighting, tables, diagrams, charts, equations, pagination and embedded media.
- Test both light and dark themes and all responsive layouts.
- Re-test affected criteria after fixes and retain reproducible evidence (test case, environment, result and issue reference).

### Release and defect policy

- Track findings against the exact WCAG 2.2 success criterion, conformance level, affected route/component, impact and reproduction steps.
- Applicable Level A and AA failures are release blockers. A clean axe scan is not proof of conformance.
- Do not mark a feature verified or release-ready until its accessibility checks pass alongside functional, security and performance acceptance.
- Where a third-party widget or embedded resource fails, replace it, remediate it or provide an equivalent accessible path; document ownership and verification.
- Level AAA criteria should be considered and implemented where applicable and feasible, without representing the product as AAA-conformant.

Use visual regression snapshots selectively for stable, high-value pages after layout design is approved; do not make screenshot diffs the only acceptance criterion. Keep screenshot baselines deterministic (fixed viewport, fonts, data and animations).

## 10. Security testing

Security tests should be risk-based and included in feature work, not postponed to a final penetration test.

Minimum cases:
- Anonymous and learner access to admin routes and mutations is denied.
- Cross-user IDOR attempts against bookmarks, completion and activity are denied.
- Invalid or oversized content input is rejected safely.
- Rich content cannot execute scripts or inject unsafe HTML.
- SQL-like input cannot alter query behavior.
- Authentication/session expiration and sign-out invalidate protected access.
- Rate limits and abuse controls protect sensitive endpoints where implemented.
- Secrets and tokens are absent from client bundles, API errors and logs.
- RLS tests validate tenant/user boundaries if RLS is part of the deployed design.
- Dependency, secret and container scans are added to CI in the DevOps milestone.

Automated tests do not replace threat modeling, code review or independent security assessment.

## 11. Coverage policy

Coverage is a diagnostic, not a quality score by itself.

Approved starting policy:
- Collect line, statement, function and branch coverage for unit and service tests.
- Report coverage by module and changed code, not only one repository-wide percentage.
- Prioritize domain invariants, authorization, content lifecycle, learner-state isolation and transaction logic.
- Do not write low-value tests solely to raise a percentage.
- Establish an initial baseline before setting hard thresholds.
- After baseline, introduce gradual thresholds and prevent material regressions; raise targets as critical modules mature.
- Critical security and data-integrity branches require explicit tests regardless of overall percentage.

**No numeric global coverage threshold is approved.** Set a target after the first representative implementation and review it against test quality and runtime.

## 12. Pull request and CI quality gates

### 12.1 Approved pull request quality gates

Required before merge once CI is implemented:

1. Formatting check.
2. Lint/static analysis.
3. TypeScript type check.
4. Unit tests.
5. Relevant component and service integration tests.
6. Build check.
7. Migration validation for schema changes.
8. Security/dependency/secret checks as configured.
9. Required review and no unresolved blocking comments.

### 12.2 Test selection

- Run fast static checks and unit tests for every PR.
- Run affected integration tests for changed modules.
- Run database migration/integration tests when persistence, schema or repository behavior changes.
- Run critical E2E smoke journeys on every PR when CI runtime permits; otherwise run on main and release candidates with risk-based PR selection.
- Run the complete browser suite and broader security checks before release.
- Never skip required checks silently. Any temporary bypass must be authorized, time-bounded and documented.

### 12.3 Failure policy

- A failing required check blocks merge.
- A flaky test is investigated and fixed; quarantining requires an owner, issue and expiry/review date.
- Do not use unlimited retries to mask nondeterminism.
- Preserve useful test artifacts (logs, traces, screenshots) while excluding secrets and personal data.
- A test may be skipped only with a documented reason and follow-up.

## 13. Test environments and release confidence

- Unit/component tests should run locally without cloud credentials.
- Database integration tests should use disposable local/CI PostgreSQL.
- Browser tests should use isolated test configuration and synthetic users.
- Use a dedicated non-production Supabase project or local Supabase stack only if needed for integration coverage; never point tests at production.
- Keep staging and production credentials separate.
- Before production release, run critical E2E smoke tests and verify migrations, authentication, authorization, content publication and learner data isolation.
- Define backup/restore and rollback validation in the operations plan.

## 14. Test ownership and maintenance

- The author of a feature owns its tests and regression coverage.
- Reviewers assess test relevance and whether assertions prove the acceptance criteria.
- Domain/application module owners maintain fixtures and test helpers for their modules.
- Remove obsolete tests when behavior is intentionally changed; update the requirement/ADR and regression expectations together.
- Keep the test suite fast enough to be used continuously. Track slow tests and optimize setup rather than weakening coverage.
- Document exceptional skips, quarantines and known gaps.

## 15. Deferred decisions

The following are intentionally not finalized here:

- Exact Vitest, Playwright, Testing Library and axe package versions.
- V8 versus Istanbul coverage provider.
- Browser/device matrix and CI parallelism.
- Numeric coverage thresholds.
- Local Supabase CLI usage and the extent of provider integration tests.
- Visual regression tooling and baseline management.
- Contract testing platform (not currently justified).
- Performance/load testing tool and service-level targets.
- Mutation testing.
- CI workflow implementation, containers, artifact retention and test sharding.

These belong in the tooling/DevOps and operational readiness milestones.

## 16. Approval checklist

- [x] Test pyramid and layer responsibilities are approved.
- [x] Vitest is the approved primary TypeScript test runner.
- [x] React Testing Library is approved for component behavior.
- [x] Playwright is approved for browser E2E.
- [x] PostgreSQL integration tests use a real disposable PostgreSQL instance.
- [x] Bytewise-specific identity, authorization, content lifecycle and learner-state invariants are included.
- [x] Accessibility and security test expectations are approved.
- [x] CI quality gates and failure policy are approved.
- [x] Coverage policy starts with a baseline rather than an arbitrary global threshold.
- [x] Deferred decisions are correctly assigned to the DevOps/tooling and operational milestones.

Approval of this strategy establishes testing expectations. M0 implementation authorization is recorded in the implementation-readiness audit; M1 product implementation remains separately gated.
