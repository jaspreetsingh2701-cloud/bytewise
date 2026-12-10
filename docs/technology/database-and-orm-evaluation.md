---
title: Bytewise database and ORM evaluation
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0009, 0010]
---

# Bytewise database and ORM evaluation

## 1. Purpose and decision boundary

Evaluate persistence choices for Bytewise's Java-first MVP while preserving the approved logical content contract and modular application boundaries.

This evaluation records the approved relational database, managed PostgreSQL provider direction and TypeScript data-access approach. Supabase provider operations still require validation before production provisioning.

Supabase Auth is already approved (ADR 0007). That decision does not automatically select Supabase PostgreSQL. Database hosting and authentication are related operationally but remain separate decisions.

This is a technology evaluation, not a physical database schema, migration set, API contract, live provider account or implementation authorization.

## 2. Bytewise data characteristics

Bytewise needs to persist several related classes of data:

| Data area | Examples | Important properties |
|---|---|---|
| Content catalogue | Technologies, subjects, topics, categories, questions, lessons, exercises, resources | Stable identity, relationships, ordering, publication visibility |
| Content revisions | Drafts, immutable published revisions, current published pointer | Transactional publication, revision history, concurrency control |
| Taxonomy and curriculum | Topic associations, category membership, learning-path stages, lesson/exercise ordering | Referential integrity, many-to-many relations, deterministic order |
| Learner state | Bookmarks, completion, plan enrollment, resume state, preferences | User ownership, uniqueness, privacy, read-your-write |
| Activity | Meaningful learning events and recent activity | Append-oriented writes, time-based queries, retention |
| Administration | Roles, publishing actions, audit history | Strong authorization boundary, traceability, atomic changes |
| Search support | Searchable published content and filters | Derived/rebuildable indexes; drafts excluded from public results |

The system is not simply a document store. It has canonical entities, explicit associations, revision history, ownership constraints and multi-record operations.

## 3. Database engine evaluation

### PostgreSQL — recommended

Strengths:
- Relational constraints, foreign keys, unique constraints and transactions fit taxonomy, curriculum, revisions and learner ownership.
- Many-to-many relationships and ordered associations can be modeled explicitly.
- JSONB can hold bounded typed rich-content block payloads where flexibility is useful, while stable identity, relationships and queryable metadata remain relational.
- Indexing, full-text search and mature SQL support provide a credible MVP search foundation.
- Broad hosting choice reduces provider lock-in.

Trade-offs:
- Requires deliberate schema design, indexes and migration discipline.
- JSONB is not a substitute for relational modeling; arbitrary unstructured content would weaken integrity and queryability.
- Connection pooling and serverless connection limits must be handled for the chosen runtime/provider.

### MySQL — viable, not preferred

MySQL can support the core relational model and transactional requirements. It is a credible choice, but there is no current Bytewise requirement that favors it over PostgreSQL. PostgreSQL's JSONB and full-text capabilities, plus the provider options already aligned with the selected Supabase identity provider, make it the stronger default for this product.

Reconsider if hosting, organizational standards or operational constraints materially favor MySQL.

### Document database — not recommended for the primary store

A document database can store rich content naturally, but Bytewise still needs relational integrity across taxonomy, categories, learning paths, revisions, bookmarks and completion records. Duplicated or embedded associations would complicate cross-content queries, ordering, revision references and transactional publishing.

A document store is not justified as a primary database for the MVP. Rich content can be represented with JSONB inside PostgreSQL without giving up relational constraints around the surrounding entities.

### Decision direction

Use PostgreSQL as the primary application database. Keep rich content payloads structured and validated; use relational tables for identity, relationships, lifecycle, ownership and ordering.

## 4. Managed PostgreSQL provider evaluation

The database engine and the provider are separate choices. The following providers all expose PostgreSQL-compatible databases; the application should use standard PostgreSQL capabilities and avoid provider-specific features unless a documented requirement justifies them.

### Supabase PostgreSQL — recommended for the MVP

Advantages:
- Aligns operationally with the already selected Supabase Auth provider.
- Provides a full PostgreSQL database rather than a proprietary database abstraction.
- Dashboard, SQL editor, connection management and Supabase platform integration reduce initial operational setup.
- Supavisor connection pooling supports different connection modes for application traffic.
- Managed backups are available on paid plans; point-in-time recovery is an additional capability with plan and cost implications.

Trade-offs:
- Combines identity and database operations under one vendor, increasing the impact of a provider outage or account-level issue.
- Free-tier backup/recovery capabilities are not equivalent to paid production protection; independent exports and restore drills remain necessary.
- Region, compute, storage, egress, connection and recovery costs must be checked against the actual deployment location and expected workload.
- Supabase-specific features such as RLS and Auth integration should remain behind explicit boundaries so the core domain is not coupled to vendor SDK types.

### Neon — strong alternative

Advantages:
- Managed serverless PostgreSQL with database branching, autoscaling and scale-to-zero options.
- Branches can support isolated development, preview and CI environments.
- Pooled connections support request-oriented/serverless workloads.
- Can be paired with Supabase Auth without adopting Supabase's database.

Trade-offs:
- Introduces a second provider alongside Supabase Auth.
- Scale-to-zero and autoscaling behavior, compute limits, restore windows and pricing need workload-specific evaluation.
- Connection mode and feature constraints of transaction pooling must be understood; migrations and session-dependent operations may need a direct connection.

### Self-managed PostgreSQL — not recommended for the MVP

Advantages:
- Maximum control over hosting, extensions, version, configuration and data placement.
- Avoids dependency on a managed database product.

Trade-offs:
- The project must own patching, high availability, backups, point-in-time recovery, monitoring, failover, upgrades, security hardening and capacity planning.
- This adds operational burden without a current product requirement that needs this level of control.

### Provider recommendation

Prefer Supabase PostgreSQL for the initial Bytewise deployment, subject to a pre-implementation check of:
1. Supported database region and latency to the selected application hosting region.
2. Current plan limits, compute/storage/egress costs and connection limits.
3. Backup retention, PITR availability/cost and export options.
4. Direct and pooled connection behavior for application runtime and migrations.
5. RLS and service-role key handling, if RLS is adopted.

If these checks fail a measurable requirement, Neon is the preferred alternative. The schema and data-access layer must remain portable PostgreSQL.

No provider account or database should be created until the implementation gate is approved.

## 5. Data modeling principles

The physical schema must map to the approved logical content contract; it must not mechanically turn every logical field into a database column or place the whole catalogue into a single JSON document.

Recommended principles:
- Use relational tables for canonical entities, relationships, lifecycle state, ownership and ordered associations.
- Use stable internal IDs and unique canonical slugs where appropriate.
- Model many-to-many associations explicitly with unique constraints and ordering columns.
- Use foreign keys and check constraints for invariants that belong at the persistence boundary.
- Represent published content revisions as immutable records; update a publication pointer/state in the same transaction as the publish operation.
- Store typed rich-content blocks as validated structured JSON where the block model benefits from flexibility; version the block contract and validate on write/read.
- Keep learner-state records separate from shared content records.
- Enforce uniqueness such as one bookmark per learner/content pair and one completion per learner/content/revision according to the approved semantics.
- Store activity as append-oriented events with indexes designed for learner/time queries and a defined retention policy.
- Treat progress summaries and search documents as derived data unless a measured performance need justifies materialization.
- Add indexes for demonstrated access paths; avoid speculative indexes on every field.
- Define deletion behavior explicitly; use restrictive foreign keys or archival/soft-delete semantics where learner history or published references must survive.
- Use UTC timestamps and explicit semantics for created, updated, published and archived times.
- Avoid database enums for vocabularies likely to evolve frequently unless migration trade-offs are understood.

Potential schema areas (not a finalized schema):
- Catalogue: technology, subject, topic, category, question, lesson, exercise, resource.
- Associations: question-topic, category-content, path-stage, stage-lesson, lesson-exercise, typed content relationships.
- Revisions/publication: content revision, publication state/pointer, admin audit event.
- Learner state: bookmark, completion, activity event, plan enrollment/progress, preference.
- Identity mapping/authorization: application profile/principal and role assignment, linked to the verified Supabase Auth subject without duplicating authentication credentials.

## 6. ORM and data-access evaluation

### Drizzle ORM — recommended

Drizzle is a TypeScript ORM with SQL-like and relational query APIs. It supports PostgreSQL drivers and a migration workflow that can generate SQL migration files from TypeScript schema definitions.

Advantages:
- Schema and queries stay close to PostgreSQL concepts and SQL.
- Type inference is available from schema definitions and query construction.
- Generated SQL migrations are visible, reviewable and can be committed.
- Supports standard PostgreSQL drivers and managed providers such as Supabase and Neon.
- Lightweight, composable and compatible with a repository/adapter boundary.
- Makes it easier to use explicit SQL when a query or database feature needs it.

Trade-offs:
- More SQL and relational modeling knowledge is required from the team.
- Some higher-level relation workflows require more deliberate query composition than a generated-client ORM.
- The team owns migration review and must understand generated SQL rather than treating it as automatically safe.
- It is not a substitute for domain validation, transactions or repository design.

### Prisma ORM — strong alternative

Advantages:
- Mature developer experience with a declarative schema, generated type-safe client and Prisma Studio.
- Prisma Migrate provides a structured migration workflow.
- Strong documentation and Next.js integration guidance.
- Familiar to this project's owner from previous work.

Trade-offs:
- Adds a schema DSL and generated-client workflow alongside the database's SQL schema.
- Generated abstractions can obscure query shape for complex PostgreSQL-specific operations; raw SQL remains available when needed.
- Prisma ORM v7 requires driver adapters for direct database connections; major-version changes and the current Prisma 8 release status should be checked before implementation.
- The team must manage generated client output, adapter compatibility, connection pools and migration configuration deliberately.

Prisma remains a valid choice if developer productivity and its integrated tooling outweigh the preference for SQL transparency.

### Kysely — query-builder alternative, not a full ORM

Advantages:
- Strong TypeScript typing while keeping SQL explicit.
- Useful when the team wants a thin query builder and direct control over SQL.
- Migration support is available, but schema modeling and domain mapping remain more manual.

Trade-offs:
- Does not provide the same higher-level model/relation abstraction as Prisma or Drizzle.
- More manual mapping and persistence conventions would be required.
- Better suited if the team explicitly prefers a query-builder-first approach.

### Direct SQL with node-postgres — viable, not preferred

Advantages:
- Maximum SQL transparency and minimal abstraction.
- Full access to PostgreSQL features.

Trade-offs:
- The project must own more query typing, mapping and consistency conventions.
- Repeated query boilerplate and manual result typing can grow across catalogue and learner workflows.
- A query builder offers useful safety without requiring a heavyweight abstraction.

## 7. Migration and schema change policy

Regardless of ORM:
- Database changes must be represented by version-controlled migration files.
- Migrations are reviewed as code; inspect generated SQL before merging.
- Never rely on an untracked dashboard edit or production schema push as the migration source of truth.
- Development migrations must be reproducible from an empty database.
- CI should validate migration ordering and apply migrations to a disposable PostgreSQL database.
- Production migrations run as a controlled deployment step, not concurrently from every application instance.
- Prefer backward-compatible expand-and-contract changes for deployed systems.
- Avoid destructive changes in the same release that removes old application code; stage them after compatibility is established.
- Back up before high-risk migrations and define recovery/rollback behavior.
- Do not assume every DDL migration can be safely rolled back; forward-fix may be required.
- Seed data must be deterministic and separate from schema migrations.
- Production credentials and direct migration connection strings remain secret and server-side.

For managed PostgreSQL with a pooler, use the provider's recommended pooled connection for normal application traffic and a direct connection for migration/administrative operations when required. Do not assume transaction-pooler connections support session-level behavior.

## 8. Repository and transaction boundaries

Repository interfaces remain the application-facing boundary. ORM models and database rows must not leak into UI components or become the logical content contract.

Application use cases should own transaction boundaries for multi-record business operations, including:
- Publishing a content revision and updating its publication pointer.
- Creating a learner completion and its qualifying activity event.
- Archiving content while preserving references/history.
- Updating taxonomy associations and maintaining ordering constraints.

Transactions should be as short as practical. External network calls, file uploads and long-running work must not be held open inside database transactions. Use idempotency/concurrency controls for retryable mutations and conflicting admin edits.

## 9. Security and reliability requirements

- Validate Supabase Auth identity server-side and map it to an application-owned principal.
- Never trust a user ID supplied by the browser to scope learner records.
- If Supabase PostgreSQL is selected, evaluate RLS policies for learner-owned records and privileged content operations. RLS is defense in depth, not a replacement for application authorization.
- Keep service-role and database credentials server-side; use least-privilege database roles for runtime, migrations and administration.
- Separate public read access from privileged draft and publishing access.
- Use parameterized queries; do not concatenate untrusted input into SQL.
- Rate-limit and bound expensive search/list queries.
- Define connection, statement and transaction timeouts.
- Monitor connection saturation, slow queries, error rates, storage, backup health and migration outcomes.
- Define backup retention, off-site exports and periodic restore drills before production.
- Establish data retention and deletion rules for activity, audit and learner records.

## 10. Decision summary

| Decision area | Recommendation | Status |
|---|---|---|
| Primary database engine | PostgreSQL | Approved — ADR 0009 |
| Managed provider | Supabase PostgreSQL, subject to region/cost/recovery validation; Neon fallback | Approved direction — ADR 0009 |
| Data modeling | Relational core plus bounded validated JSONB for rich blocks | Approved direction |
| Data access | Drizzle ORM | Approved — ADR 0010 |
| Migrations | Version-controlled SQL migrations, reviewed and applied through controlled CI/CD | Approved direction |
| Application boundary | Repository ports and application-owned transaction boundaries | Approved architecture direction; detailed contracts are implementation work |

## 11. Open questions before implementation

- Which Supabase region is suitable for the selected application host and target learners?
- What are the expected MVP content volume, concurrent users and activity write rates?
- Which paid plan and recovery objectives are required before public launch?
- What database roles are needed for public reads, application runtime, migrations and administration?
- Which tables require RLS, and how will server-side service access be constrained?
- What are the exact physical entities, unique constraints, indexes and deletion policies?
- Which PostgreSQL extensions, if any, are genuinely required?
- What are the transaction isolation and optimistic concurrency requirements for concurrent admin edits?
- What migration verification and restore drill are required in CI/staging?

These questions are implementation-readiness work, not reasons to block a provisional technology direction.

## 12. References

- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [Supabase Database overview](https://supabase.com/docs/guides/database/overview)
- [Supabase connection pooling and limits](https://supabase.com/docs/guides/database/connecting-to-postgres/pooling-and-limits)
- [Supabase database backups](https://supabase.com/docs/guides/platform/backups)
- [Neon PostgreSQL overview](https://neon.com/docs/introduction)
- [Neon connection pooling](https://neon.com/docs/connect/connection-pooling)
- [Drizzle ORM overview](https://orm.drizzle.team/docs/overview)
- [Drizzle PostgreSQL setup](https://orm.drizzle.team/docs/get-started-postgresql)
- [Drizzle migrations](https://orm.drizzle.team/docs/migrations)
- [Prisma ORM v7 overview](https://www.prisma.io/docs/orm/v7)
- [Prisma PostgreSQL support](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/postgresql)
- [Kysely introduction](https://www.kysely.dev/docs/intro)

## 13. Scope boundary

This document records approved technology direction and remaining operational validation. It does not create a database, schema, ORM package, migration, seed, environment variable, provider account, secret, container or application code. ADRs 0009 and 0010 are Approved.
