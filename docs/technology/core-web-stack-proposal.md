---
title: Bytewise core web technology stack proposal
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0004, 0005, 0007]
---

# Bytewise core web technology stack proposal

## 1. Purpose

This document records the approved core web stack for the Bytewise MVP and makes the relationships between framework rendering, styling, client-side server state and authentication explicit, while keeping unresolved decisions visible.

The core technology choices below are approved through ADRs 0003–0005. This approval settles the technology direction, not permission to begin application implementation; remaining architecture and engineering gates still apply.

## 2. Approved core stack

| Concern | Approved direction | Decision status | Notes |
|---|---|---|---|
| Web application | Next.js with React and TypeScript | Approved — ADR 0003 | App Router and server-first rendering are the working direction; validate supported versions and runtime before implementation. |
| Styling | Tailwind CSS with semantic design tokens | Approved — ADR 0004 | Tailwind is the styling mechanism; the design system remains the source of truth for visual rules. |
| Server-rendered public content | Next.js Server Components and framework data access | Approved direction | Prefer server rendering/static generation for published questions, lessons and public catalogue pages where freshness rules allow. |
| Interactive client server state | TanStack Query | Approved — ADR 0005 | Use for learner/admin interactions, mutations, client search and pagination where client cache behavior is valuable. |
| Authentication | Supabase Auth | Selected — ADR 0007 | Google/GitHub OAuth and email/password support; Bytewise owns application roles and server-side authorization. |
| Local UI state | React state and Context where appropriate | Working principle | Keep ephemeral state local; introduce a dedicated state library only when a concrete cross-component use case justifies it. |
| Component primitives | shadcn/ui component source backed by Base UI primitives | Approved — ADR 0008 | Bytewise owns tokens and domain components; exact component inventory and variants are implementation-time details. |
| Application database | PostgreSQL approved; Supabase PostgreSQL preferred initial provider subject to operational validation | Approved — ADR 0009 | Supabase Auth did not automatically select Supabase PostgreSQL; this is a separate decision. Neon remains the fallback provider. |
| Data access / ORM | Drizzle ORM | Approved — ADR 0010 | Keep Drizzle inside persistence adapters; map database records to domain contracts through repository ports. |
| API / transport boundary | Hybrid server-first model | Approved — ADR 0011 | Server Components call application services directly; Route Handlers are the primary browser HTTP boundary; Server Actions are selective. |

## 3. Rendering and data-flow principles

### Public learning content

- Public question, lesson, category, topic and roadmap pages should be server-rendered or statically generated when appropriate.
- Deliver useful HTML without requiring client JavaScript for basic reading and navigation.
- Keep public pages indexable and fast.
- Revalidate or refresh published content according to an explicit publication/cache policy.
- Do not fetch public content through a client query cache by default when the server can provide the required page data directly.

### Authenticated learner experiences

- Verify the Supabase session at trusted server boundaries.
- Fetch learner-specific data only after resolving the authenticated principal.
- Use TanStack Query for interactive client-managed data where background refresh, mutations, pagination or cache invalidation materially improve the experience.
- Partition or clear user-specific cache state when identity changes or a session ends.
- Never use cached client data as an authorization control.

### Admin experiences

- Protect admin routes and every admin operation with server-side authorization.
- Use client-side query/mutation patterns for interactive lists and editors where useful.
- Keep draft content and previews out of public caches and public search.
- Revalidate published content only after a successful authorized publication operation.

### Local interface state

Examples include an open mobile question drawer, selected tab, temporary form input and expanded table row. Prefer React component state. Use Context for genuinely shared UI state with a clear scope. Do not introduce Redux or Zustand by default.

## 4. Styling and responsive design principles

- Treat the design-system document as the authority for semantic colors, typography, spacing, breakpoints, themes and component behavior.
- Use Tailwind utilities to implement those tokens and layouts, not to invent arbitrary visual values.
- Support light and dark themes.
- Define responsive behavior at phone, tablet and desktop widths.
- Use shared accessible components for navigation, forms, dialogs, menus and feedback states.
- Keep content typography, code blocks, tables and diagrams readable on narrow screens.
- The component primitive strategy is approved; exact component inventory, variants and interaction details are finalized during implementation.

## 5. Supabase Auth integration boundary

Supabase Auth is the selected authentication provider under ADR 0007.

- Authentication methods: Google OAuth, GitHub OAuth and email/password support.
- Supabase establishes identity and manages supported authentication/session capabilities.
- Bytewise maps the verified identity to its own application principal and owns learner/admin role assignment.
- Admin permissions are explicitly granted and checked server-side; OAuth provider identity or email address alone never grants admin rights.
- Keep privileged credentials server-side.
- If operational validation confirms Supabase PostgreSQL for application persistence, row-level security should add a database-level ownership boundary and be tested independently.

## 6. Why this combination

The combination aligns with the product's two main experience types:

1. **Public, content-heavy learning:** server rendering and static generation support fast, indexable pages and avoid unnecessary client-side fetching.
2. **Interactive signed-in tools:** TanStack Query can manage client-side learner/admin server state without taking over server rendering or ephemeral UI state.

React and TypeScript provide a shared component and contract language. Tailwind offers a consistent responsive styling mechanism when governed by semantic design tokens. Supabase Auth avoids building and maintaining OAuth and password authentication infrastructure ourselves.

## 7. Important alternatives and trade-offs

| Area | Alternative | Why it is not the current recommendation | When to reconsider |
|---|---|---|---|
| Web framework | React + Vite | Server rendering, routing and public content delivery would require additional choices and integration. | If deployment or product constraints favor a client-rendered application. |
| Styling | CSS Modules | Fully viable, but requires more conventions for responsive utilities and consistent composition. | If utility-class composition becomes difficult to maintain. |
| Client server state | SWR or framework-native fetching only | SWR is viable; framework-native fetching remains preferred for server-rendered reads. TanStack Query offers a richer mutation/cache lifecycle for interactive client workflows. | If client-managed remote state remains very small or a different API model changes cache needs. |
| GraphQL client | Apollo Client | No GraphQL API requirement has been established. | If a GraphQL-first API and normalized cache become explicit requirements. |
| Global client state | Redux Toolkit or Zustand | No current requirement demonstrates complex global client-owned state. | If multiple unrelated client workflows need coordinated, durable client state. |
| Authentication | Self-managed Passport.js strategies or another provider | Supabase Auth has already been selected; another auth layer would duplicate responsibilities without a concrete need. | If security, compliance, regional, cost or availability requirements cannot be met. |

## 8. Decisions intentionally deferred

The following must be addressed in subsequent technology/data/API/security work:

- Operational validation of the selected Supabase PostgreSQL provider: region, cost, pooling, backup and recovery (ADR 0009).
- Finalize API/transport details under ADR 0011: route inventory, DTOs, validation and cache/security conventions.
- Exact Supabase SDK integration and session/cookie strategy for Next.js.
- OAuth callback configuration, email verification, password recovery and account-linking policy.
- Exact component inventory, variants and rich editor/authoring interface for structured content.
- Exact API route inventory, DTO schemas and validation/error serialization details.
- Validation and form libraries.
- Search implementation and ranking.
- Asset storage, image processing and CDN.
- Exact package versions, tool configuration, CI job layout and coverage-provider selection.
- Hosting, observability, secrets, backups, recovery and production deployment.

These are not implied by the approved core stack.

## 9. Approval record

- [x] Approved: Next.js with React and TypeScript (ADR 0003).
- [x] Approved: Tailwind CSS with semantic design tokens (ADR 0004).
- [x] Approved: TanStack Query for selected client-managed server state (ADR 0005).
- [x] Confirmed: server-first public content rendering and intentional client boundaries.
- [x] Confirmed: React state/Context is the default for local UI state; no global state library is added prematurely.
- [x] Supabase Auth remains the selected authentication provider (ADR 0007).
- [x] PostgreSQL and Supabase PostgreSQL preferred-provider direction approved, subject to operational validation (ADR 0009).
- [x] Drizzle ORM and reviewed migration workflow approved (ADR 0010).
- [x] API/transport model approved (ADR 0011); deployment model remains open.

## 10. Scope boundary

The database/provider and ORM directions are approved in ADRs 0009–0010, subject to operational validation. This document does not select a hosting provider, editor or search engine. It does not create application code, package manifests, scaffolding, Supabase projects, schemas, migrations, containers or deployment workflows.

M0 engineering-foundation implementation is authorized. Product-feature milestones remain separately gated; hosting and production deployment are not authorized by M0.
