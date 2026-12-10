---
title: Bytewise engineering and delivery closure recommendations
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise engineering and delivery closure recommendations

## 1. Purpose and approval boundary

This document consolidates Gate C recommendations for engineering standards, automated testing, developer tooling, containers, CI/CD, repository governance, security scanning and releases.

It builds on the approved product baseline and the Gate B architecture decisions. It does not install tools, create workflows or authorize application implementation.

**Lifecycle: Approved.** Gate C recommendations have been approved; implementation-time compatibility and plan checks remain required. The exact package versions and GitHub repository settings must be validated at implementation time against supported releases and the repository plan.

## 2. Runtime and package management

### Recommendation

- Use **Node.js 24 LTS** as the initial runtime baseline, subject to a compatibility check against the selected Next.js release and all native dependencies when implementation begins.
- Use **npm** as the package manager.
- Commit exactly one root `package-lock.json`; use `npm ci` in CI and container builds.
- Pin the runtime consistently in `.nvmrc`, `engines`, Docker base images and GitHub Actions setup.
- Do not use floating `latest` tags for runtime or base images.
- Upgrade Node.js on a planned cadence, after CI and container compatibility checks.

The application remains a single Next.js modular monolith. Do not introduce workspaces or multiple independently versioned packages until real code ownership or dependency boundaries justify them.

## 3. Static analysis and formatting

| Concern | Recommendation | Enforcement |
|---|---|---|
| Linting | ESLint flat config with Next.js and TypeScript-aware rules | Required CI check |
| Formatting | Prettier, one repository configuration | Required CI check |
| Type safety | TypeScript strict mode; explicit `typecheck` script | Required CI check |
| Import boundaries | ESLint rules and/or a focused dependency-boundary check | Required CI check |
| Runtime validation | A single schema-validation library at untrusted boundaries; choose after API/form spike | Required by engineering standards |
| Dependency hygiene | npm audit at a defined severity policy plus Dependabot alerts/updates | Required security check |

Rules:
- ESLint owns code-quality rules; Prettier owns formatting. Do not duplicate formatting rules in ESLint.
- Avoid broad `any`, unsafe type assertions and ignored compiler errors. Any exceptional escape hatch requires a narrow explanation.
- Do not suppress lint/type errors globally to make a build pass.
- Keep generated files, build output and vendor code outside normal lint/format checks.
- Pin exact tool versions through the lockfile; update deliberately.

## 4. Git hooks and commit discipline

### Local hooks

Use **Husky + lint-staged**:
- Pre-commit: format staged supported files and lint staged TypeScript/JavaScript.
- Commit message: enforce Conventional Commit syntax using a commit-message validator.
- Do not run the full test suite, production build, Playwright suite or heavyweight security scans in pre-commit hooks.
- Hooks improve feedback but are not a security boundary; CI remains authoritative.

### Commit convention

Use Conventional Commits:
- `feat`, `fix`, `docs`, `test`, `refactor`, `perf`, `build`, `ci`, `chore`, `revert`.
- Mark breaking changes explicitly with `!` and a migration note.
- Keep commits focused and understandable; use PRs for reviewable feature units.

## 5. Testing and quality gates

Use the approved testing strategy as the source of truth:
- **Vitest** for unit, application/service and integration tests.
- **React Testing Library** for user-observable component behavior.
- **Playwright** for browser E2E and critical Next.js journeys.
- **axe-core** for automated accessibility checks, supplemented by keyboard and screen-reader manual review.
- Disposable **real PostgreSQL** for repository, constraint, transaction and migration integration tests.

### Required pull-request checks

1. Install from the lockfile using `npm ci`.
2. Prettier check.
3. ESLint.
4. TypeScript typecheck.
5. Unit and component tests.
6. PostgreSQL integration tests for changed persistence behavior.
7. Next.js production build.
8. A small, stable Playwright smoke suite for critical user journeys.
9. Secret, dependency and applicable static security checks.

Run broader cross-browser E2E, full accessibility review, migration upgrade/rollback verification and deeper security checks before production release.

### Coverage

- Collect line, statement, function and branch coverage.
- Establish a baseline from the first representative vertical slice.
- Set initial changed-code and critical-module expectations after observing the baseline; do not invent a repository-wide percentage before meaningful code exists.
- Security, authorization, publication and data-integrity branches require explicit tests regardless of aggregate coverage.
- Coverage reports are diagnostic and do not replace review of test quality.

### Test reliability

- Tests must be deterministic, isolated and safe to run in parallel where practical.
- Never use production credentials or production data in automated tests.
- Avoid mocking the database for tests whose purpose is to validate SQL, constraints, transactions or migrations.
- Quarantine flaky tests only with an owner, issue and expiry/review date; do not silently skip them.

## 6. Docker and local development

### Container strategy

- Provide a multi-stage production Dockerfile for the Next.js application.
- Prefer Next.js standalone output for the runtime image where supported.
- Run as a non-root user; use a minimal, pinned Node LTS base image.
- Use `.dockerignore` to exclude local dependencies, Git history, caches, test output and all environment files/secrets.
- Keep build-time and runtime environment variables distinct; never bake secrets into image layers.
- Add a health endpoint/check appropriate to the application runtime.
- Scan the built image before release and publish immutable image digests.

### Local services

- Use **Docker Compose** for the application and any genuinely required local supporting services.
- Use the **Supabase CLI local stack** for Supabase Auth/PostgreSQL parity; it is Docker-backed and should own its local Supabase containers.
- Do not start a second unrelated PostgreSQL container in Compose when the local Supabase database is already running.
- Document startup, shutdown, reset, migrations, seed data, ports, health checks and safe volume cleanup.
- Local development must work without production credentials.

## 7. GitHub Actions and branch governance

### Pull-request workflow

Use GitHub Actions with least-privilege token permissions, pinned action versions and explicit concurrency/cancellation behavior.

For every PR targeting `main`:
- Validate formatting, lint, types, tests and production build.
- Run relevant PostgreSQL integration tests.
- Run the critical Playwright smoke suite.
- Run secret/dependency/security checks.
- Upload useful test and coverage reports without exposing secrets.

Use caching only as a performance optimization; correctness must not depend on stale caches.

### Main branch rules

Configure a protected `main` branch/ruleset:
- PR required; no direct pushes.
- At least one approving review (owner review for this single-owner project is acceptable as the initial process).
- Required CI checks must pass.
- Require conversation resolution.
- Dismiss stale approvals when new commits materially change the PR, where supported.
- Block force pushes and deletion.
- Require linear history only if it does not obstruct the chosen merge strategy.
- Keep repository administration and workflow permissions restricted.

The exact enforcement options depend on repository visibility and GitHub plan; verify settings rather than assuming a documentation change enforces them.

## 8. Security and supply-chain controls

Recommended baseline:
- Dependabot version updates and security alerts.
- CodeQL where supported for the repository/language.
- Gitleaks or equivalent secret scanning in CI if native secret scanning is unavailable or insufficient.
- Trivy image and filesystem scanning for container and dependency risks.
- Review dependency licenses and maintain an allow/exception policy.
- Use least-privilege GitHub Actions permissions and pin third-party actions to immutable commit SHAs where practical.
- Never commit `.env` files, OAuth secrets, Supabase service-role keys, database credentials or signing secrets.
- Use GitHub Environments and protected deployment approvals for production secrets.
- Prefer OIDC/federated identity over long-lived cloud credentials when the deployment provider supports it.
- Document vulnerability reporting and response in `SECURITY.md`.

A scan finding must have a documented disposition: fix, upgrade, mitigate or time-bound exception with an owner.

## 9. Versioning, changelog and release

- Use **Semantic Versioning** for published application releases.
- While the product is pre-1.0, use `0.y.z` and communicate that public interfaces may change; start `1.0.0` only when the product owner considers the first stable release contract ready.
- Maintain a curated `CHANGELOG.md` with Added, Changed, Deprecated, Removed, Fixed and Security sections.
- Tag releases with immutable version tags and preserve the source commit and build artifact/image digest.
- Initially use a **manual, owner-approved release** rather than automatic deployment on every merge.
- Release sequence: CI green → staging deployment → smoke/security/migration verification → explicit production approval → deploy immutable artifact → post-deploy health check.
- Define rollback for application artifacts and a separate forward-fix/restore policy for database changes. Do not assume a destructive database migration can be safely rolled back.
- Defer Release Please or other automated version PRs until release cadence and package/release structure are known.

## 10. Repository documentation and AI-assisted work

Before application implementation, add and maintain:
- `AGENTS.md`: concise repository instructions and links to authoritative standards; no duplicated long policy.
- `CONTRIBUTING.md`: setup, scripts, branch/PR workflow, tests and commit conventions.
- `SECURITY.md`: supported versions and vulnerability reporting.
- `CODEOWNERS`: ownership for sensitive code, migrations and workflow/security files.
- Pull request template: scope, requirement/ADR references, verification, risks and follow-ups.
- Issue templates only where they improve actual project workflow.

AI-generated changes must follow the same requirements, architecture, review, security and test gates as human-written changes. Never accept generated code or claim tests passed without running them.

## 11. Explicitly deferred

These are not blockers for the initial engineering foundation unless a concrete deployment or product need emerges:
- Production hosting provider and deployment topology.
- Advanced multi-environment promotion automation beyond a protected staging/production release.
- Paid observability, error tracking and commercial security platforms.
- Release automation and automatic SemVer PRs.
- Visual regression platform and broad cross-browser matrix beyond the agreed baseline.
- Load testing and mutation testing before performance/security targets are measurable.
- Multiple independently versioned packages or monorepo tooling.

## 12. Gate C exit criteria

- [ ] Engineering standards are Approved and reconciled with approved architecture ADRs.
- [ ] Vitest, React Testing Library, Playwright and axe-core roles are Approved.
- [ ] Coverage baseline-first policy and required test layers are Approved.
- [ ] Node.js 24 LTS/npm policy is Approved, subject to implementation-time compatibility verification.
- [ ] ESLint, Prettier, TypeScript checks, Husky and lint-staged responsibilities are Approved.
- [ ] Docker multi-stage image and Compose/Supabase local-development boundary are Approved.
- [ ] GitHub Actions PR checks and protected-main requirements are Approved.
- [ ] Dependabot, CodeQL, secret scanning and Trivy responsibilities are Approved, subject to repository-plan support.
- [ ] SemVer, changelog and manual release/rollback policy are Approved.
- [ ] AGENTS.md, CODEOWNERS, CONTRIBUTING.md, SECURITY.md and PR template are required before implementation.

Gate C approval establishes engineering and delivery standards only. It does not create these files, install packages, configure repository settings, provision services or authorize application code. Those actions belong to the separately approved implementation-readiness gate.

## 13. Related source-of-truth documents

- [Engineering standards and best practices](../engineering/engineering-standards-and-best-practices.md)
- [Testing strategy and quality assurance](../quality/testing-strategy.md)
- [DevOps and engineering toolchain proposal](devops-and-engineering-toolchain-proposal.md)
- [Implementation readiness audit](implementation-readiness-audit.md)
