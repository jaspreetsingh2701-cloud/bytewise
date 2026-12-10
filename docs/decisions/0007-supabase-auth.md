---
title: Supabase Auth for Bytewise identity
status: Approved
version: 1.0
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0006]
---

# ADR 0007: Supabase Auth for Bytewise identity

- **Status:** Approved
- **Date:** 2026-12-10
- **Decision owners:** Product / Engineering
- **Related documents:** [Bytewise application architecture proposal](../architecture/application-architecture-proposal.md); [learner and admin product decisions](../product/learner-and-admin-product-decision-proposals.md)

## Context

Bytewise supports public learning content alongside account-based learner features such as bookmarks, explicit completion, activity history and learning progress. Administration also requires protected authoring, preview and publishing capabilities.

The product needs a reliable authentication foundation that supports social sign-in initially and can also support direct email/password accounts without changing identity providers later.

## Decision

**Use Supabase Auth as Bytewise's authentication provider.**

The intended authentication methods are:

- Google OAuth.
- GitHub OAuth.
- Email/password signup and sign-in. This may be enabled in the initial release or introduced in a later release; the architecture must support it without replacing Supabase Auth.

Supabase Auth owns authentication and managed identity/session capabilities. Bytewise owns application authorization and role assignment.

The initial application role model remains one explicitly granted Administrator role, with ordinary authenticated users receiving learner capabilities. Successful Google or GitHub authentication does not imply administrator access.

## Responsibilities and boundaries

### Supabase Auth

- Authenticate users through configured providers.
- Manage supported identity and session lifecycle capabilities.
- Provide the authenticated identity/session information required by the application.

### Bytewise

- Map provider identities to a stable application principal.
- Own learner and administrator role assignment.
- Enforce authorization on the server for every protected operation.
- Scope bookmarks, completion, activity and other learner-owned records to the verified principal.
- Define account lifecycle, linking, recovery and user-facing access behavior.
- Keep public content access available without requiring authentication.

### Future database integration

This ADR selects Supabase Auth only. It does not finalize the application content/learner database schema, ORM, repository implementation or migration strategy.

If Supabase PostgreSQL is selected for application persistence in a later decision, use row-level security as an additional data-access control for user-owned records. RLS must complement, not replace, the application's server-side authorization and domain rules.

## Rationale

- Provides the requested Google and GitHub sign-in options.
- Supports email/password authentication without introducing a second authentication system later.
- Reduces the need to implement and maintain password handling, OAuth flows and session infrastructure ourselves.
- Fits a TypeScript-oriented web application and offers a natural integration path if the project later adopts more Supabase services.
- Keeps authentication-provider concerns behind the identity/access boundary defined in the application architecture.

## Consequences

### Positive

- One identity provider can support social and direct email/password accounts.
- Authentication implementation is not coupled to the future content contract or learner-state domain.
- Public visitors can continue reading without creating an account.
- Bytewise retains control over roles and protected product capabilities.

### Trade-offs and responsibilities

- Bytewise depends on Supabase Auth availability and service configuration for authenticated experiences.
- OAuth provider setup, redirect URLs, allowed origins, email settings and production configuration must be managed securely.
- Account linking behavior must be explicitly configured and tested to avoid accidental account takeover or unintended identity merging.
- Session validation, role checks, learner-data ownership and admin authorization remain application responsibilities.
- Provider limits, pricing, data region, operational requirements and production suitability must be reviewed before launch.

## Security requirements

- Validate authenticated sessions at trusted server boundaries.
- Never trust user IDs or role claims supplied only by the browser.
- Never grant administrator access based solely on an OAuth provider, email domain or client-side state.
- Keep privileged Supabase credentials server-side and out of source control.
- Use least-privilege access and review OAuth redirect/callback configuration.
- Define secure session, CSRF, cookie, CORS and content-security controls as part of the detailed security design.
- If Supabase database RLS is used, test both permitted and denied access paths, including cross-user access attempts.
- Do not log passwords, access tokens, refresh tokens or unnecessary personal data.

## Deferred decisions

- Whether Supabase PostgreSQL will be the primary application database.
- Database schema, migrations, ORM and repository adapter.
- Exact Next.js/Supabase SDK integration and server/client session handling.
- Whether email/password is enabled at initial launch or a later release.
- Email verification, password recovery, MFA and passkey rollout details.
- Account linking policy and handling of duplicate provider identities.
- Exact role storage and permission representation.
- Hosting, deployment, data region, service tier and operational monitoring.

## Review triggers

Revisit this decision if Supabase Auth cannot meet required security, compliance, availability, regional, cost or account-lifecycle requirements, or if a future platform requirement justifies changing identity providers.
