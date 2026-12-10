---
title: ADR 0010 — TypeScript data access and ORM
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0006, 0009]
---

# ADR 0010: TypeScript data access and ORM

- **Status:** Proposed — pending review
- **Date:** 2026-12-10

## Context

Bytewise's approved application direction is Next.js, React and TypeScript. The proposed primary database is PostgreSQL (ADR 0009). The data-access layer must support relational catalogue queries, learner-state mutations, transaction boundaries and version-controlled migrations while preserving repository ports and the storage-independent logical content contract.

## Decision drivers

- Strong TypeScript inference and maintainable developer experience.
- Clear visibility into generated SQL and PostgreSQL behavior.
- First-class PostgreSQL support and compatibility with managed providers.
- Reviewable, version-controlled migrations.
- Fit for Next.js server-side execution and pooled database connections.
- Avoidance of unnecessary abstraction and provider lock-in.

## Options considered

1. **Drizzle ORM:** TypeScript schema, SQL-like and relational query APIs, SQL migration generation.
2. **Prisma ORM:** declarative schema, generated type-safe client, Prisma Migrate and Studio.
3. **Kysely:** type-safe SQL query builder; not a full ORM.
4. **Direct SQL with node-postgres:** minimal abstraction and maximum SQL control.

## Proposed decision

Use **Drizzle ORM** for PostgreSQL data access.

- Keep Drizzle schema and query code inside the persistence adapter/infrastructure boundary.
- Keep database records and Drizzle inferred types out of UI components and domain contracts.
- Implement repository ports that map persistence records to the approved logical/domain contracts.
- Generate SQL migrations, inspect and review them, commit them to version control, and apply them through controlled deployment workflows.
- Use explicit SQL through Drizzle when necessary for PostgreSQL-specific queries; do not force complex queries into an awkward abstraction.
- Keep transaction boundaries in application use cases that coordinate multiple repository operations.

## Rationale

Drizzle's SQL-oriented approach fits a relational content platform and makes query behavior and migrations visible for review. It provides TypeScript inference without requiring the application to treat ORM models as its domain contract. Its support for standard PostgreSQL drivers also preserves provider choice.

Prisma is a strong alternative and may offer a faster high-level developer experience, especially given the project owner's familiarity. However, the proposed direction prioritizes SQL transparency, explicit migration review and a thinner persistence abstraction. Kysely remains attractive if the team later chooses query-builder-first access rather than ORM relation helpers.

## Consequences

### Positive

- Type-safe schema and query composition.
- SQL migrations can be inspected and versioned.
- PostgreSQL features remain accessible without hiding the underlying database model.
- Repository boundaries prevent ORM coupling from spreading into the product.

### Negative / trade-offs

- Developers need working SQL and relational modeling knowledge.
- Query and relation composition can require more explicit code than Prisma.
- Generated migrations still require human review; they are not automatically safe.
- The team owns persistence mapping, transaction discipline and migration operations.

## Required migration controls

- Use generated SQL migration files as the reviewed change artifact.
- Never use an unreviewed schema push against shared or production environments.
- Test migrations against a disposable PostgreSQL database in CI.
- Verify clean database creation from the full migration history.
- Apply production migrations once through a controlled release job.
- Use expand-and-contract for changes that must coexist with deployed application versions.
- Keep seeds deterministic and separate from schema migrations.
- Document backup and recovery expectations for destructive or high-risk changes.

## Review triggers

Revisit if Drizzle's migration workflow or type model becomes a material maintenance burden, Prisma's capabilities provide a clearly better fit, the application moves away from PostgreSQL, or a query-builder-first approach becomes preferable.

## Explicit non-goals

This ADR does not install Drizzle, define the physical schema, create repository implementations, generate migrations, create database credentials or authorize application code. Approval selects the data-access direction only; detailed schema and API contracts remain separate work.
