---
title: ADR 0009 — PostgreSQL database and managed provider
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0007]
---

# ADR 0009: PostgreSQL database and managed provider

- **Status:** Proposed — pending review
- **Date:** 2026-12-10

## Context

Bytewise stores a relational learning catalogue, taxonomy associations, ordered curriculum, immutable content revisions, learner-owned progress/bookmarks, activity events and administrative audit records. It requires referential integrity, transactions, unique ownership constraints and predictable querying.

Supabase Auth is already selected under ADR 0007. The database provider remains a separate decision.

## Decision drivers

- Relational integrity across catalogue, taxonomy, curriculum and learner state.
- Transactional publication and learner actions.
- Flexible but validated structured rich-content payloads.
- Standard SQL and portability between managed providers.
- Managed backups, recovery, pooling and practical operations for a small MVP.
- Avoid unnecessary operational burden and vendor-specific coupling.

## Options considered

1. PostgreSQL with managed Supabase PostgreSQL.
2. PostgreSQL with managed Neon.
3. Self-managed PostgreSQL.
4. MySQL as the relational alternative.
5. A document database as the primary store.

## Proposed decision

Use **PostgreSQL** as Bytewise's primary application database.

Prefer **Supabase PostgreSQL** as the initial managed provider, subject to validation of region, connection limits, current pricing, backup/recovery requirements and application-host compatibility before implementation. If those checks fail a required target, evaluate Neon as the preferred managed PostgreSQL alternative.

Use relational tables for canonical entities, relationships, lifecycle, ownership and ordering. Use bounded, validated JSONB for typed rich-content blocks where appropriate. Keep the application-facing logical content contract independent from physical tables and provider SDK types.

## Rationale

The catalogue and learner data are strongly relational. PostgreSQL provides the constraints and transactions needed for taxonomy, revisions, publication, learner ownership and history. JSONB supports structured content blocks without turning the entire data model into unvalidated documents.

Supabase PostgreSQL is the recommended initial provider because Supabase Auth is already selected and a single managed platform reduces initial integration and operations overhead. This is an operational preference, not a requirement to couple the domain model to Supabase. Neon remains a credible alternative, particularly if database branching and serverless scaling provide a better fit.

## Consequences

### Positive

- Strong relational constraints and transaction support.
- Standard PostgreSQL portability across managed providers.
- Flexible structured content blocks without sacrificing relational integrity.
- Potentially simpler initial operations alongside the selected Supabase Auth provider.

### Negative / trade-offs

- Schema design and migrations require deliberate SQL and relational modeling.
- Managed provider region, limits, backups, recovery and pricing must be verified.
- Supabase Auth and database availability share vendor-level operational dependency if both use Supabase.
- RLS, if adopted, adds policy design and testing responsibilities.

### Required controls

- Version-controlled and reviewed migrations.
- Separate application runtime and migration credentials/roles.
- Pooled runtime connections and appropriate direct migration connections.
- Database constraints for persistence-level invariants.
- RLS evaluation as defense in depth if Supabase PostgreSQL is used.
- Backups, off-site exports and tested restoration before production.
- Monitoring for connection saturation, slow queries, errors and backup health.

## Review triggers

Revisit provider choice if target-region availability, latency, cost, recovery objectives, connection behavior or security requirements cannot be met. Revisit PostgreSQL only if product/data requirements materially change or a compelling operational constraint favors another engine.

## Explicit non-goals

This ADR does not define the physical schema, table names, indexes, RLS policies, database roles, provider account, region, pricing plan, connection strings, migrations, ORM or application code. It does not authorize creating a Supabase project or database.
