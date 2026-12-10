---
title: ADR 0003 — Next.js application framework
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# ADR 0003: Next.js application framework

- **Status:** Proposed — pending review
- **Date:** 2026-12-10

## Context

Bytewise is a content-heavy learning platform with public, indexable learning material and authenticated learner/admin experiences. It needs strong routing, server rendering for public content, responsive interactive screens and a maintainable path as more technology courses are added.

## Options considered

1. **Next.js (React framework):** integrated routing, server rendering, static generation, server components and deployment flexibility.
2. **React with Vite:** lean client application and flexible backend integration, but server rendering, routing conventions and content delivery need additional choices.
3. **Remix / React Router framework mode:** server-oriented routing and data loading with a different ecosystem and set of conventions.

## Proposed decision

Use **Next.js with React and TypeScript** for the Bytewise web application.

Use server-rendered or statically generated output where it benefits public learning content and discoverability. Use client components only where interaction requires them, such as learner controls, question navigation, search interactions and admin editing.

Do not treat every page as a client-rendered application. Keep the server/client boundary intentional.

## Rationale

- Public question and lesson content benefits from server-rendered HTML and search-engine discoverability.
- The product combines content pages with interactive signed-in workflows.
- React and TypeScript align with the proposed frontend component and type-contract approach.
- Next.js provides routing and rendering capabilities without requiring a separate client framework.

## Consequences and constraints

- Define server/client component boundaries and data-fetching conventions before implementation.
- Avoid putting secrets or privileged data access in client components.
- Choose a hosting and deployment model separately; this ADR does not select a provider.
- Establish cache invalidation and freshness rules for published content.
- Avoid coupling domain logic to Next.js route handlers where a separate application/service boundary is more appropriate.
- Validate framework version, Node.js compatibility, supported runtime and licensing at implementation kickoff.

## Rejected or deferred alternatives

- Vite remains viable if the product's rendering or deployment requirements change materially.
- A separate backend/API architecture remains a separate decision and is not determined by choosing Next.js.

## Review triggers

Revisit if public content does not need server rendering, deployment constraints make the framework unsuitable, or the team chooses a different full-stack architecture.
