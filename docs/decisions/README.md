# Architecture and product decisions

This directory contains numbered Architecture Decision Records (ADRs) and material product decisions.

## Conventions

- Number ADRs sequentially: `0001-short-title.md`.
- Use the [ADR template](ADR-TEMPLATE.md) when creating a new decision.
- Keep each ADR focused on one material decision.
- Record status, date, context, options considered, decision, rationale and consequences.
- Accepted ADRs are historical records. Supersede them rather than silently rewriting the decision.
- Link related requirements and design documents.

## Decisions

| ADR | Decision | Status |
|---|---|---|
| [0001 — Product boundaries](0001-product-boundaries.md) | Bytewise and Paynex are separate products with a defined educational integration | Accepted |
| [0002 — MVP scope](0002-mvp-scope.md) | Initial Bytewise scope and exclusions | Accepted |
| [0003 — Next.js application framework](0003-nextjs-application-framework.md) | Next.js with React and TypeScript | Approved |
| [0004 — Tailwind CSS styling approach](0004-tailwind-css.md) | Tailwind CSS with semantic design tokens | Approved |
| [0005 — TanStack Query for server state](0005-tanstack-query-server-state.md) | TanStack Query for selected client-managed server state | Approved |
| [0006 — Modular application boundary](0006-modular-application-boundary.md) | Proposed modular application boundary instead of premature microservices | Proposed |
| [0007 — Supabase Auth](0007-supabase-auth.md) | Supabase Auth selected for Bytewise identity; application roles remain Bytewise-owned | Approved |
| [0008 — UI component library strategy](0008-component-library.md) | Proposed shadcn/ui components backed by Base UI primitives | Proposed |
| [0009 — PostgreSQL database and managed provider](0009-postgresql-database.md) | PostgreSQL primary database; Supabase PostgreSQL preferred initial provider subject to validation | Proposed |
| [0010 — TypeScript data access and ORM](0010-drizzle-orm.md) | Drizzle ORM with reviewed, version-controlled SQL migrations | Proposed |
| [0011 — API and transport boundary](0011-api-transport.md) | Hybrid server-first model using direct server services, Route Handlers and selective Server Actions | Proposed |
