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
| [0003 — Next.js application framework](0003-nextjs-application-framework.md) | Proposed web application framework | Proposed |
| [0004 — Tailwind CSS styling approach](0004-tailwind-css.md) | Proposed styling and design-token integration approach | Proposed |
| [0005 — TanStack Query for server state](0005-tanstack-query-server-state.md) | Proposed client-side server-state and cache strategy | Proposed |
| [0006 — Modular application boundary](0006-modular-application-boundary.md) | Proposed modular application boundary instead of premature microservices | Proposed |\n| [0007 — Supabase Auth](0007-supabase-auth.md) | Supabase Auth selected for Bytewise identity; application roles remain Bytewise-owned | Approved |
