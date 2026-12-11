---
title: Bytewise project scope and progress
status: Active
version: 1.0
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0001, 0002, 0003, 0004, 0005, 0006, 0007, 0008, 0009, 0010, 0011]
---

# Bytewise project scope and progress

## 1. Current project position

Bytewise is a structured software-engineering learning platform. Its first substantial learning path is Java, Spring, databases and distributed systems, progressing from fundamentals toward production-oriented microservices. Paynex remains a separate educational banking/payment capstone used for selected practical exercises; it is not part of Bytewise's application domain.

**Current delivery state:** M0 engineering foundation is merged. The owner explicitly authorized M1 on 2026-12-10. The public Java question slice was merged in PR #47 (`feat/m1-java-question-experience`); its automated CI, browser, container/Compose, CodeQL and security checks passed. Manual assistive-technology and WCAG 2.2 AA review remains before M1 can be declared fully accepted. M1.1 is implemented in open PR #48; CI #46, CodeQL #46 and Security #52 passed on the current PR head. Owner review/merge and manual screen-reader review remain.

## 2. Approved product scope

### In scope for the initial product direction

- Public, Java-first learning experience with question-led and practical learning tracks.
- Structured content: technology, categories, topics, questions, lessons, exercises and curated learning paths.
- Public reading and search; authentication is required for personal learner features.
- Learner features in the approved roadmap: bookmarks, explicit completion, progress/resume and activity history.
- Administrator-managed content authoring, revisioning, preview and publishing.
- Responsive, accessible UX with WCAG 2.2 Level AA as the release target.
- Server-first Next.js application using the approved modular-monolith, data and API boundaries.
- Paynex links/integrations only where an approved learning exercise needs them; separate repositories and responsibilities.

### Explicitly out of initial MVP scope

- Embedded code editor, arbitrary code execution or hosted coding playground.
- Absorbing Paynex banking/payment business logic into Bytewise.
- Microservices or multiple independently deployed frontend applications.
- Hosting-provider selection, production deployment, production secrets or hosted database provisioning as part of M0.
- Unapproved frameworks, databases, state-management tools or architectural changes.

Refer to Product Requirements, ADR 0002, the approved architecture documents and the implementation readiness audit for full acceptance criteria and constraints.

## 3. Approved technical baseline

- Next.js App Router, React and strict TypeScript.
- Tailwind CSS with semantic design tokens; shadcn/ui component source backed by Base UI primitives.
- Modular monolith and server-first/RSC read paths.
- TanStack Query only for demonstrated client-managed server state.
- Supabase Auth with Bytewise-owned application authorization.
- PostgreSQL and Drizzle ORM with reviewed SQL migrations.
- Node.js 24 LTS policy and npm with committed lockfile.
- ESLint, Prettier, Vitest, React Testing Library and Playwright.
- Docker multi-stage build, Compose and Supabase CLI local development.
- GitHub Actions CI, CodeQL, secret scanning and filesystem/dependency scanning.
- Feature branches and pull requests; the owner reviews and merges.

## 4. Milestone status

| Milestone | Scope | Status | Exit / authorization |
|---|---|---|---|
| Planning gates A–D | Product, UX/content, architecture/data, engineering and delivery decisions | Approved | Planning baseline closed; changes require documented decision control |
| M0 — Engineering foundation | Repository scaffold, runtime/toolchain, quality checks, test setup, Docker/Compose, local Supabase configuration, CI/security workflows and governance | **Merged; core CI/security checks passed** | PR #37 merged. Local Supabase validation and actual GitHub repository settings remain follow-ups |
| M1 — Public Java question slice | Java landing, one category, ordered question navigation, one rich question page, mock repository and responsive/accessibility states | **Merged in PR #47; automated checks passed** | Manual WCAG 2.2 AA assistive-technology review remains |
| M1.1 — Global public experience | Shared responsive shell/navigation, public search over available published mock catalogue, initial filters and light/dark/system theme | **PR #48 open; CI, CodeQL and Security passed** | Owner review/merge and manual screen-reader review remain |
| M2 — Public + authenticated learner experience | Complete public/private learner UI, Supabase Auth, protected learner routes, dashboard and basic identity-backed profile; typed mock content/state | **Authorized; documentation PR in review** | Implementation follows review/merge of the M2 scope PR and M1.1 integration; no application DB schema or migrations |
| M3 — Persistent application data | PostgreSQL/Drizzle schema, migrations, deterministic content seeds, database repository adapter and durable learner state | Not started — gated | Requires separate milestone authorization; follows approved physical model and provider validation |
| M4 — Admin authoring and publishing | Protected content management, preview, immutable revisions, publish/unpublish/archive and audit | Not started — gated | Requires separate milestone authorization |
| M5 — Practical curriculum and expanded discovery | Broader Java Learning Path → Stage → Lesson → Exercise content, resources, and search coverage | Not started — gated | Requires separate milestone authorization and approved curriculum content |
| M6 — Product expansion | Additional technologies and validated follow-on learning capabilities | Future | Prioritize after the Java-first learner journey is validated |

M0 is foundation work, not delivery of the learner-facing product. PR #47 is the first public Java learning slice; its green CI is evidence for that PR head, not proof of manual accessibility acceptance or production readiness. M1.1 implements the shared public shell and the subset of search that can be backed by the currently available published mock catalogue. M2 completes the public/private learner-facing UI using typed mock content; M3 adds persistent application data; M5 expands the practical curriculum and search coverage.

## 5. Verified M0 evidence

Merged foundation commit: `6731a56ee826863246613c1d9f27f32e6b5eef4f` (PR #37).

The GitHub Actions runs associated with that merge commit completed successfully:

| Workflow | Verified jobs | Result |
|---|---|---|
| CI | Quality gates; browser smoke tests; container build and Compose validation | Passed |
| CodeQL | Analyze TypeScript and JavaScript | Passed |
| Security | Filesystem and dependency scan; secret scanning | Passed |

The repository also contains a committed `package-lock.json`; the CI workflow uses `npm ci`.

These results are evidence for the merge commit only. They do not prove that every future PR is green, that repository branch protection is configured, or that production security/operations are complete.

## 6. Dependency-update policy

Bytewise does not want automatic routine dependency-version upgrade PRs.

- The routine Dependabot configuration file `.github/dependabot.yml` has been removed in PR #45.
- Keep GitHub vulnerability alerts and Dependabot security updates enabled separately, where available.
- Dependency upgrades should be intentional, reviewed changes with compatibility checks and passing CI.
- Existing Dependabot PRs created before the configuration change are separate from future update scheduling; they require individual closure or review.

Do not re-enable routine version updates without explicit owner approval.

## 7. Remaining M0 follow-ups

1. Validate the Supabase CLI local stack and documented reset/migration workflow on a developer machine.
2. Verify actual GitHub branch protection/ruleset settings: PR requirement, required checks, reviewer policy, conversation resolution and force-push restrictions, subject to plan support.
3. Verify repository security settings: vulnerability alerts, Dependabot security updates and available secret-scanning/push-protection controls.
4. Confirm existing routine Dependabot PRs (#38–#43) are closed or otherwise intentionally resolved after PR #45 is merged.
5. Keep the toolchain/security docs synchronized with actual repository settings; do not claim settings are enabled until verified.

Hosting, hosted Supabase project, production secrets, deployment and release automation remain deferred.

## 8. Working agreement and change control

- M1 public Java question-slice implementation was explicitly authorized on 2026-12-10 and merged in PR #47.
- M1.1 global public-experience implementation is explicitly authorized by the owner on 2026-12-10; its exact scope and acceptance criteria are in `m1-1-global-public-experience.md`.
- M2 public/private learner experience and Supabase Auth were explicitly authorized by the owner on 2026-12-10; the scope is recorded in `m2-public-private-authenticated-experience.md`. Implementation follows review/merge of the documentation PR and the M1.1 integration prerequisite. M3 and later milestones require separate explicit owner authorization.
- Work through a feature branch and PR targeting `main`; do not push directly to `main`.
- The owner reviews and merges PRs. Never merge on the owner's behalf without an explicit request.
- Keep product, architecture, data and security decisions documented before implementation.
- Update the relevant source-of-truth documentation in the same PR as material changes.
- Report checks actually run; distinguish merged code, passing automation, local verification and production readiness.
