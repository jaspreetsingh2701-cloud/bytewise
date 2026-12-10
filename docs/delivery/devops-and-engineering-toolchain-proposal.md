---
title: Bytewise DevOps and engineering toolchain proposal
status: Approved
version: 0.2
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0004, 0005, 0007, 0009, 0010, 0011]
---

# Bytewise DevOps and engineering toolchain proposal

## 1. Purpose and status

This document proposes repository tooling, local development, CI quality gates, container strategy, security automation, versioning and release workflow for Bytewise.

**Lifecycle: Approved.** This is the approved delivery/tooling source of truth. M0 foundation was merged in PR #37 (`6731a56ee826863246613c1d9f27f32e6b5eef4f`). On that merge commit, CI quality gates, browser smoke tests, container build/Compose validation, CodeQL analysis, filesystem/dependency scanning and secret scanning all completed successfully. Local Supabase-stack validation and repository settings verification remain tracked follow-ups.

M0 authorization is limited to engineering-foundation assets. It does not authorize M1 product features, hosted database provisioning, production secrets, hosting selection or deployment.

## 2. Design goals

- Reproducible local development across Windows, macOS and Linux.
- Catch formatting, type, lint, test, build and security issues before merge.
- Keep the developer workflow simple and fast.
- Build immutable, traceable artifacts for release.
- Keep credentials out of source code, images, logs and client bundles.
- Prefer open-source tools where practical.
- Protect main and require pull requests and automated checks.
- Separate CI validation from deployment permissions.
- Avoid premature multi-region or microservice infrastructure.

## 3. Approved toolchain direction

| Area | Proposed choice | Status / notes |
|---|---|---|
| Runtime | Node.js 24 LTS policy | Confirm exact supported patch and Next.js/native dependency compatibility at implementation. |
| Package manager | npm + committed lockfile | Approved default; use one lockfile and npm ci in CI. Revisit only if workspace needs justify it. |
| Lint | ESLint with Next.js and TypeScript rules | Approved direction; exact flat config/rules finalized in M0. |
| Formatter | Prettier | Approved; exact formatting options finalized in M0. |
| Type check | TypeScript compiler, strict mode | Required CI gate. |
| Unit/component tests | Vitest + React Testing Library | Approved test stack; exact versions/config finalized in M0. |
| Browser E2E | Playwright | Approved test stack; PR/release execution policy finalized in M0. |
| Git hooks | Husky + lint-staged | Approved direction; local hooks remain convenience checks, CI is authoritative. |
| Commit convention | Conventional Commits | Approved convention. |
| Containers | Docker multi-stage build + Compose | Approved engineering requirement; exact image and local topology finalized in M0. |
| Local Supabase | Supabase CLI local stack | Approved local development direction; validate current CLI workflow in M0. |
| CI/CD | GitHub Actions | Approved CI/CD platform direction; workflow files and required checks are M0 implementation. |
| Dependency updates | Dependabot | Approved direction, subject to repository/plan support. |
| Static application security | CodeQL | Approved direction, subject to repository/plan support and configuration. |
| Secret scanning | GitHub secret scanning where available; otherwise Gitleaks | Approved control objective; choose supported implementation based on repository plan. |
| Container scanning | Trivy | Approved direction; configure scope and severity policy in M0. |
| Versioning | Semantic Versioning (SemVer) | Approved release versioning policy; initial cadence and automation remain open. |
| Release automation | GitHub Releases + curated changelog; evaluate Release Please | Keep initial flow simple. |

Pin tool versions and validate compatibility at implementation time. Do not install latest versions dynamically in CI.

## 4. Runtime and package management

### 4.1 Node.js

- Use a supported Node.js LTS release compatible with the selected Next.js release.
- Pin the expected version in a repository version file and package.json engines.
- CI and local development must follow the same version policy.
- Upgrade through a reviewed PR that runs lint, type, unit, build and E2E checks.
- Do not use an end-of-life Node.js release.

### 4.2 Package manager

**Approved default: npm.**

- Commit exactly one lockfile and use npm ci in CI.
- Do not mix npm, pnpm and Yarn lockfiles.
- Review dependency and lockfile changes.
- Keep runtime dependencies separate from development tooling.
- Avoid adding packages for trivial functionality already provided by the platform.
- Re-evaluate pnpm if workspace needs, install performance or dependency isolation justify it.

Confirm the eventual repository/workspace layout before generating scripts.

## 5. Code quality toolchain

### 5.1 ESLint

- Use ESLint with the Next.js recommended configuration and TypeScript-aware rules.
- Enable React Hooks rules and useful accessibility rules.
- CI runs lint in non-fixing mode.
- No unexplained lint-disable directives; narrow suppressions include a reason.

### 5.2 Prettier

- Use Prettier as the single formatting authority.
- Commit configuration and ignore files.
- Run formatting checks in CI; local scripts may auto-fix.
- Avoid conflicting ESLint formatting rules.
- Agree on line width, quotes, semicolons and trailing commas before implementation.

### 5.3 TypeScript

- Keep strict mode enabled.
- CI runs tsc --noEmit.
- Do not let lint suppressions replace type correctness.
- Avoid broad any, unchecked casts and ignored compiler errors.
- Include application, test and configuration source in type checking where practical.

### 5.4 Developer scripts

The eventual scripts should provide predictable commands for dev, build, start, lint, lint:fix, format, format:check, typecheck, test, test:watch, test:coverage, test:e2e and a fast aggregate check. Final names depend on repository structure.

No script should silently skip failures or report success after partial execution.

## 6. Git hooks and commit discipline

### 6.1 Husky and lint-staged

- Husky manages Git hooks.
- lint-staged runs fast formatting and lint checks on staged files.
- Pre-commit stays fast; do not run the full browser suite on every commit.
- CI repeats required checks because local hooks can be bypassed or unavailable.
- Hooks must not require network access or developer-specific global installations.

### 6.2 Conventional Commits

Examples:
- feat(content): add question publishing workflow
- fix(learning): prevent duplicate completion records
- test(auth): cover administrator authorization
- docs(architecture): clarify module boundaries
- chore(deps): update Next.js

Approved types: feat, fix, docs, test, refactor, perf, build, ci, chore and revert. Breaking changes must be clearly marked and documented. Commit conventions do not replace PR descriptions.

## 7. Docker and local development

### 7.1 Container strategy

- Provide a multi-stage Dockerfile for the production Next.js application.
- Use a minimal runtime image, non-root user, production-only dependencies and predictable startup.
- Use .dockerignore to exclude .git, local dependencies, build caches, secrets and test artifacts.
- Never copy .env files or credentials into an image.
- Pin base image tags deliberately and update through reviewed PRs.
- Scan images before release.
- Keep build-time and runtime configuration distinct; secrets are supplied at runtime.

### 7.2 Docker Compose and Supabase

Compose should make local dependencies reproducible without creating duplicate infrastructure.

Approved local development direction:
- Next.js application service for containerized local validation.
- Supabase CLI local stack for Auth and PostgreSQL, using its supported local workflow.
- Optional supporting services only when the product needs them.
- Named volumes for local persistence and a documented reset command.
- Health checks and readiness conditions where supported.
- Synthetic data only; no production credentials or data.

Do not run a second PostgreSQL container alongside the Supabase local database unless a documented reason exists. Local Supabase is not a production deployment model.

### 7.3 Developer experience

Document prerequisites, supported Node/Docker versions, first-time setup, environment variable names (never values), starting/stopping services, database reset and migration commands, lint/type/test commands, troubleshooting and safe cleanup.

## 8. GitHub Actions CI

### 8.1 Pull request workflow

Required PR check categories (exact workflow/job configuration is an M0 implementation detail):

1. Checkout the exact PR commit.
2. Set up the pinned Node.js version.
3. Enable npm cache keyed by the lockfile.
4. Install with npm ci.
5. Check formatting.
6. Run ESLint.
7. Run TypeScript type checking.
8. Run unit/component tests and publish coverage summary.
9. Build the Next.js application.
10. Run database migration checks when schema changes.
11. Run configured security checks.

Run E2E smoke tests on every PR if runtime permits; otherwise use risk-based PR selection plus mandatory main/release runs. Decide the exact policy before implementation.

### 8.2 Workflow design

- Separate CI validation, security and release workflows or clearly separated jobs.
- Use least-privilege workflow permissions; default to read-only repository access.
- Pin third-party actions to immutable commit SHAs and update through reviewed changes.
- Use concurrency groups to cancel superseded PR runs where safe.
- Cache dependencies, not secrets or mutable outputs that could compromise correctness.
- Preserve useful failure artifacts (logs, traces, screenshots) without sensitive data.
- Never expose deployment credentials to untrusted fork PR workflows.
- Use explicit timeouts and avoid unbounded jobs.

### 8.3 Main branch protection

Protect main with:
- Pull requests required; no direct pushes.
- Required CI status checks.
- At least one authorized reviewer.
- Stale approvals dismissed when new commits materially change the PR, if supported.
- Conversation resolution before merge.
- Force pushes and branch deletion disabled.
- Admin bypass restricted and documented.
- A documented merge strategy; squash merge is a reasonable default.

GitHub settings must be configured in repository settings; documentation alone does not enforce protection. Validate plan and organization capabilities before relying on specific rulesets.

## 9. Security automation and supply-chain hygiene

### 9.1 Dependencies

- Routine Dependabot version-update PRs are intentionally disabled. Bytewise does not want scheduled or automatic dependency-version upgrade PRs.
- Keep GitHub vulnerability alerts and Dependabot security updates enabled separately, where available; these are security remediation signals/PRs, not routine version updates.
- Upgrade dependencies only through an explicitly planned, human-reviewed change with compatibility checks and CI evidence.
- Do not auto-merge dependency updates.
- Remove unused and abandoned dependencies.
- Review package provenance, maintainer activity and license before adding high-impact dependencies.

### 9.2 Code and secret scanning

- Use CodeQL for static analysis of supported first-party source languages. The current JavaScript/TypeScript workflow, triggers, alert triage and limitations are documented in [Source-code security scanning](../engineering/security/code-scanning.md).
- Enable GitHub secret scanning/push protection where available.
- Use Gitleaks or equivalent CI scanning if native coverage is unavailable or insufficient.
- Scan tracked repository content and PR changes.
- Treat a detected credential as compromised: revoke/rotate it; deleting a line from Git does not invalidate the secret.
- Require reviewed, auditable exceptions for false positives.

### 9.3 Container and dependency scanning

- Use Trivy for container image and relevant filesystem/dependency scans.
- Fail builds on agreed severity thresholds after reviewing noise and exploitability.
- Retain machine-readable scan results as release evidence.
- Keep base images and OS packages updated.
- Every finding exception needs an owner, rationale and expiry/review date.

### 9.4 License policy

Review direct and transitive dependency licenses before adoption. Define an allow/deny policy before the dependency set grows. Free-to-use does not necessarily mean permissively licensed.

## 10. Environments and secrets

Environment direction (provider selection remains open):
- **Local:** developer machine, synthetic data and local Supabase.
- **CI/preview:** isolated test configuration and synthetic users/data; no production secrets.
- **Staging:** production-like configuration with separate Supabase project and credentials.
- **Production:** protected deployment environment and least-privilege credentials.

Hosting provider and exact environment count remain open.

Secrets:
- Never commit secrets in source, .env, fixtures, Docker layers or workflow files.
- Commit .env.example with variable names, descriptions and safe placeholders only.
- Separate public browser configuration from server-only secrets.
- Use GitHub Actions secrets or OIDC/federated identity for deployment where supported.
- Prefer short-lived credentials and scoped service roles.
- Restrict production secret access and deployment approval.
- Rotate exposed credentials immediately; history rewriting is not a substitute.

Supabase:
- Keep local, staging and production projects separate.
- Browser code may contain only explicitly public project configuration and publishable keys.
- Service-role and privileged credentials remain server-side.
- Apply database migrations through controlled workflows, not ad hoc production console edits.

## 11. Versioning and release workflow

### 11.1 SemVer

Use Semantic Versioning for releases:
- MAJOR: incompatible behavior or contract changes.
- MINOR: backward-compatible capabilities.
- PATCH: backward-compatible fixes.

Before the first public release, versioning may remain 0.y.z; communicate that pre-1.0 behavior may change. Decide initial version policy before publishing releases.

### 11.2 Changelog

Maintain CHANGELOG.md with Added, Changed, Deprecated, Removed, Fixed and Security sections. Release notes summarize user-visible changes, migration requirements and known limitations. Avoid noise from every internal commit.

### 11.3 Release flow

Approved release-flow direction:
1. Merge reviewed PRs into protected main.
2. Prepare a release candidate from a known green commit.
3. Run complete required tests, migration checks and security scans.
4. Build a tagged immutable artifact/image.
5. Deploy to staging and run smoke checks.
6. Obtain release approval.
7. Deploy the same artifact to production.
8. Create a GitHub Release with SemVer tag and curated changelog.

Evaluate Release Please for automated version PRs and changelog generation once cadence is known. Do not add release automation before deciding between continuous and manually approved releases.

### 11.4 Rollback and database changes

- Application artifacts must be immutable and traceable to a commit.
- Keep the previous known-good artifact available.
- Prefer backward-compatible expand/contract database migrations.
- Do not assume database rollback is safe after new-schema data has been written.
- Define forward-fix or restore strategy for destructive/data migrations.
- Ensure application rollback remains compatible with the current database schema.

## 12. Repository governance

Add during implementation setup:
- AGENTS.md — concise repository instructions, architecture boundaries, commands, testing expectations and prohibited actions; link to authoritative docs.
- Pull request template — summary, requirements/ADR, verification, risks and follow-ups.
- Issue templates — bug report and feature proposal if useful.
- CODEOWNERS — ownership for sensitive modules and workflow/security files.
- .editorconfig — consistent editor defaults.
- .gitignore and .dockerignore — exclude generated and sensitive files.
- .env.example — environment variable names only.
- CONTRIBUTING.md — setup, branch, commit, test and PR process.
- SECURITY.md — security reporting process.
- CHANGELOG.md — release history once versioning begins.

Do not add empty templates before there is a real process to support them.

## 13. Proposed pipeline

```text
Developer branch
      |
      v
Local hooks (format + staged lint)
      |
      v
Pull Request -> protected main
      |
      +--> Format / lint / typecheck
      +--> Unit & component tests
      +--> Build
      +--> Migration checks (when changed)
      +--> Security / dependency checks
      +--> E2E smoke tests (policy-dependent)
      |
      v
Review + required checks green
      |
      v
Merge to main
      |
      v
Release candidate -> full tests + scans
      |
      v
Staging deployment + smoke tests
      |
      v
Approval -> production deployment
      |
      v
Monitor / rollback if needed
```

## 14. Cost and plan caveats

- GitHub Actions minutes, artifact retention, advanced security features and branch rules may depend on repository visibility and plan.
- Prefer open-source tools where they meet the need, while accounting for maintenance and false-positive burden.
- Supabase local development uses Docker resources; document supported machine requirements.
- Avoid paid observability, security or release services until need is demonstrated.
- Do not promise zero-cost hosting or unlimited CI capacity without validating current provider limits and pricing.

## 15. Remaining implementation-time decisions

The toolchain direction is approved. M0 implementation has established an initial configuration baseline. The remaining work is verification and repository-level configuration, not a reopening of Gate C:

1. Generate and commit package-lock.json with npm; validate the exact dependency graph and peer compatibility using npm ci.
2. Run formatting, ESLint, TypeScript, Vitest/coverage, Playwright and production build locally and in GitHub Actions.
3. Build the production Docker image and validate the Compose configuration.
4. Validate the Supabase CLI local stack against supabase/config.toml; no hosted project is provisioned.
5. Verify CodeQL, Gitleaks, Trivy and Dependabot behavior and resolve actionable findings.
6. Verify repository ruleset/branch-protection support, then configure required checks and reviewer policy where available.
7. Hosting provider, deployment environments, production secrets and approval gates remain deferred.
8. Release cadence, changelog ownership and automated release tooling remain deferred.
9. Backup/restore objectives, monitoring, alerting and incident-response procedures remain operational follow-up work.

## 16. M0 initial version pins and verification status

The initial manifest pins the following versions. These are implementation pins, not claims of successful installation; compatibility becomes verified only after npm generates the lockfile and the complete checks pass.

| Concern | Initial pin |
|---|---|
| Node.js runtime | 24.24.0 |
| Next.js | 16.5.1 |
| React / React DOM | 19.3.1 |
| TypeScript | 6.0.2 |
| Tailwind CSS / PostCSS integration | 4.3.5 |
| ESLint / Next.js config | 10.16.0 / 16.5.1 |
| Vitest / V8 coverage | 5.1.2 |
| React Testing Library | 16.3.3 |
| Playwright | 1.65.2 |
| Prettier | 3.10.2 |
| jsdom | 31.0.1 |

**Current M0 verification state:** the foundation is merged in PR #37. The merge commit's CI quality gates, browser smoke tests, container build/Compose validation, CodeQL, filesystem/dependency scanning and secret scanning all passed. The lockfile is committed. Local Supabase-stack validation and actual GitHub repository ruleset/security-setting verification remain outstanding; no hosted project or production deployment is part of M0.

## 17. Approved delivery-direction checklist

- [x] Node.js 24 LTS policy and npm default.
- [x] ESLint, Prettier, strict TypeScript and Husky/lint-staged direction.
- [x] Vitest, React Testing Library, Playwright and accessibility testing direction.
- [x] Docker multi-stage image, Compose and Supabase CLI local development direction.
- [x] GitHub Actions CI/CD direction and PR quality-gate categories.
- [x] Protected main, PR review and required-check governance direction, subject to GitHub plan support.
- [x] Dependency, code, secret and container scanning direction, subject to availability.
- [x] Environment/secrets separation and no-secret-in-source policy.
- [x] SemVer, curated changelog and owner-approved release direction.
- [x] Hosting and deeper operations correctly deferred.

Gate C approved the delivery/tooling direction. M0 implementation is authorized and is being delivered through the current feature branch and PR. Production secrets, hosted environments and deployments remain outside M0.
