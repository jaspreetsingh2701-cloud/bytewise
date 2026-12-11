---
title: Bytewise M2 — Public and authenticated learner experience
status: Approved for implementation
version: 1.0
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0004, 0005, 0006, 0007, 0008, 0011]
---

# Bytewise M2 — Public and authenticated learner experience

## 1. Purpose and approval

M2 completes the first usable public and private learner-facing experience. It adds real authentication and protected learner routes while keeping the learning catalogue and learner-state data mock-backed.

The product owner authorized this milestone and the associated documentation update on 2026-12-10. This document is the milestone-level source of truth. It does not supersede the approved logical content contract, physical data model or ADRs.

## 2. Product outcome

A visitor can discover and read available Java learning content without an account. A learner can create an account or sign in with Supabase Auth, retain a valid session, enter a protected learner area, view a dashboard and basic profile, and navigate the learner-facing learning experience.

The application uses the approved content contract and repository boundaries so fixture-backed content can later be replaced by PostgreSQL/Drizzle adapters without rewriting page components.

## 3. Scope

### 3.1 Public experience

Preserve the delivered M1/M1.1 behavior and complete the approved public entry points needed for the learner journey:

- Shared responsive public shell, navigation and theme behavior.
- Public home/Java entry and available technology, category, topic and question discovery.
- Published question detail and ordered question navigation.
- Public search and the filters already approved for the available catalogue.
- Public learning-path overview and lesson/question navigation where fixture content exists.
- Loading, empty, error, not-found and responsive/accessibility states.

Only content represented by validated fixtures and marked published may appear in public discovery. Do not advertise unavailable content as complete.

### 3.2 Supabase authentication and access

- Integrate the approved Supabase Auth provider using the existing application architecture.
- Implement the agreed initial account entry flows: sign-up, sign-in and sign-out, plus session restoration and auth callback handling.
- Support email/password where configured. Provide Google/GitHub OAuth entry points only when their provider configuration is present; missing configuration must fail clearly and safely rather than appearing to authenticate.
- Protect learner routes on trusted server boundaries. Redirect unauthenticated visitors to sign-in while preserving a safe return destination.
- Provide accessible pending, validation, authentication-error and expired-session states.
- Keep public reading available without authentication.
- Treat authentication as identity only. Bytewise authorization remains application-owned; ordinary learner access never grants Administrator permission.
- Keep secrets and privileged credentials server-side. Use environment variables and documented local setup; never commit credentials.

### 3.3 Private learner experience

- Protected learner application shell/navigation.
- Learner dashboard with a clear starting/resume area and meaningful empty states.
- Basic profile page showing identity information available from the authenticated Supabase user (for example, email and available display name/avatar metadata).
- Protected learner access to the question and practical-learning UI that exists in the mock catalogue.
- Consistent loading, empty, error, unauthorized and responsive/accessibility states.

The M2 profile is an identity-backed view, not a new application profile database. Do not create a profile table or store extended profile/preferences in application tables during M2.

### 3.4 Mock-first content and learner-state boundary

- Store initial Java learning fixtures in version-controlled TypeScript/JSON data files, not in a database.
- Reuse the approved logical content contract and stable IDs; do not invent a second UI-specific content shape.
- UI and application services consume repository interfaces and validated domain models, not fixture files directly.
- Implement the mock content adapter behind the existing repository boundary.
- Use a mock learner-state adapter or clearly identified empty/demo state only where needed to render the dashboard and learner UI.
- Any mock interactions are demonstrative and non-durable. Do not claim bookmarks, completion, activity or progress are saved across reloads/devices.
- Keep persistence adapters replaceable. The later database adapter must implement the same application-facing contracts.

## 4. Database and local development decision

**Do not implement the Bytewise application database in M2.** In particular, M2 does not add application tables, Drizzle schema, SQL migrations, database seeds, or PostgreSQL-backed content/learner repositories.

Supabase Auth is a managed identity service backed by Supabase infrastructure. Local authentication development should use the already approved Supabase CLI local stack. That local stack includes its supporting local PostgreSQL service; this does not mean M2 creates or owns the Bytewise application schema.

No separate manually installed PostgreSQL server is required for M2. The application must not connect directly to or modify Supabase-managed Auth tables. Application data tables are deferred to M3 and will use the approved PostgreSQL + Drizzle direction, subject to the provider validation already recorded in ADRs 0009 and 0010.

## 5. Explicit exclusions

- Bytewise application database schema, Drizzle schema, migrations, seed scripts and persistent data adapters.
- Durable bookmarks, completion, activity history, progress, resume state or synchronized learner preferences.
- Admin CMS, admin authoring, draft preview, publication workflow, role-management UI or audit workflows.
- Additional technology courses beyond the approved Java-first fixtures.
- Advanced/semantic/AI search, dedicated search infrastructure or personalization.
- Production Supabase project provisioning, production OAuth secrets, hosting, deployment or production operations.
- Online code editor, arbitrary code execution or hosted coding sandbox.

These remain in later milestones or existing explicit product exclusions.

## 6. Architecture constraints

- Follow ADRs 0003–0011 and the approved modular-monolith/application architecture.
- Server Components use server-only application query services for server-rendered reads.
- Route Handlers remain the HTTP boundary for browser-driven queries/mutations; Server Actions are selective adapters only.
- Keep authentication/session resolution in the identity boundary and authorization in application use cases.
- Keep fixture access behind repositories. UI components must not import fixture files directly.
- Keep domain contracts independent of Supabase SDK types, database rows and Drizzle types.
- Do not add a separate backend service or new state-management library.
- Do not introduce persistent browser storage as a substitute for the deferred learner database.

## 7. Acceptance criteria

### Public
- [ ] Existing M1/M1.1 public journeys remain functional.
- [ ] Anonymous visitors can browse and read all available published fixtures.
- [ ] Public routes do not expose drafts, private learner state or protected pages.
- [ ] Public navigation only advertises routes backed by available content.
- [ ] Public UI remains responsive and keyboard accessible.

### Authentication and protected access
- [ ] Sign-up, sign-in and sign-out work against the local Supabase Auth stack.
- [ ] Session restoration works after a page reload.
- [ ] Protected routes reject anonymous access on the server, not only in client navigation.
- [ ] A learner cannot access admin capabilities by changing client state or user metadata.
- [ ] Safe return-to behavior, callback errors, invalid credentials and expired sessions have accessible handling.
- [ ] No secrets or privileged credentials are exposed in browser bundles or committed files.

### Private learner experience
- [ ] Authenticated learners can open the protected dashboard and basic profile.
- [ ] Profile identity details come from the authenticated Supabase user; no application profile table is created.
- [ ] Learners can navigate the available protected learning UI.
- [ ] Empty/demo learner state is clearly distinguished from durable saved progress.
- [ ] Account changes do not leak one learner's client-side state into another session.

### Architecture and quality
- [ ] Content fixtures validate against the approved logical contract.
- [ ] UI reads through repository/application boundaries rather than importing fixture data.
- [ ] Mock adapter can be replaced by a future database adapter without changing UI-facing domain contracts.
- [ ] Unit, component, integration and browser tests cover auth, route protection, public access and key learner journeys.
- [ ] TypeScript, lint, formatting, production build and required CI/security checks pass on the PR head.
- [ ] Manual keyboard and screen-reader review is recorded; automated accessibility checks are not treated as WCAG conformance by themselves.

## 8. Delivery sequence after M2

- **M3 — Persistent application data:** finalize executable schema from the approved physical model; implement PostgreSQL/Drizzle migrations and deterministic seeds; replace mock content repository with a database adapter; add durable learner profile extension (only if needed), bookmarks, completion, activity and progress persistence; enforce ownership and test authorization/RLS where applicable.
- **M4 — Administration and publishing:** implement the protected content-management workflow, revisions, preview, publish/unpublish/archive and audit trail using the same content contract.
- Further search, curriculum breadth and additional technologies are prioritized after the first end-to-end learner journey is validated.

## 9. Verification and exit

M2 is complete when all acceptance criteria are met, required CI/security checks pass on the PR head, public and authenticated journeys are browser-verified, and documentation/status records reflect the verified result.

All implementation is delivered through feature branches and PRs targeting `main`. The product owner reviews and merges. Do not merge on the owner's behalf without explicit instruction.

Passing automated checks do not by themselves establish production readiness, provider configuration, or WCAG 2.2 AA conformance. Report local-stack validation, configured OAuth providers, manual accessibility review and any skipped checks separately.
