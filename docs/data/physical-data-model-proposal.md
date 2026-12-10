---
title: Bytewise physical data model proposal
status: Approved
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0009, 0010]
---

# Bytewise physical data model proposal

## 1. Purpose and boundary

Translate the approved logical content contract into the approved conceptual PostgreSQL relational model. This is a conceptual mapping, not executable DDL, a migration or a finalized schema. It follows ADR 0009 (PostgreSQL) and ADR 0010 (Drizzle ORM), both approved; operational provider validation and executable schema design remain separate implementation tasks.

## 2. Modeling principles

1. Stable content identity is separate from editable content revisions.
2. Published revisions are immutable; publication changes are transactional.
3. Shared authored content is separate from learner-specific records.
4. Relationships and ordered membership are explicit relational associations.
5. Structured rich-content blocks may use validated JSONB; identity, ownership, taxonomy and lifecycle remain relational.
6. Learner-owned rows map to a stable Bytewise principal linked to Supabase Auth, never a client-supplied user ID.
7. Foreign keys, unique constraints and check constraints enforce persistence invariants alongside application validation.
8. Database and Drizzle types are mapped to logical domain contracts at repository boundaries.
9. Search documents and progress summaries are derived and rebuildable.
10. Avoid premature event sourcing, generic EAV tables, partitioning and microservices.

## 3. Proposed entity groups

### Identity and authorization

| Entity | Important fields and relationships | Purpose |
|---|---|---|
| app_user | id, auth_subject, created_at, updated_at | Stable application principal; auth_subject uniquely maps Supabase Auth subject |
| user_role | user_id, role, granted_by, granted_at | Explicit Bytewise role grants; initial role is Administrator |
| admin_audit_event | id, actor_user_id, action, target_type, target_id, context, occurred_at | Trace privileged actions |

Authentication credentials, OAuth tokens and passwords are not stored here. Supabase Auth remains the identity provider; application roles are Bytewise-owned and checked server-side.

### Content identity and revisions

| Entity | Important fields and relationships | Purpose |
|---|---|---|
| content_item | id, content_type, slug, lifecycle_status, created_by, updated_by, timestamps | Stable identity for question, lesson, exercise or resource |
| content_revision | id, content_item_id, revision_number, document, metadata, created_by, created_at, change_summary | Immutable revision snapshot; document contains validated typed blocks |
| content_publication | content_item_id, revision_id, published_at, published_by | Current published revision pointer and publication history |
| content_slug_history (optional) | content_item_id, slug, valid_from, valid_to | Preserve redirects if slug changes are allowed |

The content type vocabulary must be constrained. If type-specific metadata becomes query-critical, add typed detail tables keyed by content_item_id rather than putting every field into an untyped JSON object.

Enforce that a publication references a revision belonging to the same content item. Publishing validates a draft and atomically switches the current published pointer. Published revision content is immutable.

### Taxonomy and discovery

| Entity | Important fields and relationships | Purpose |
|---|---|---|
| technology | id, slug, name, status, sort_order | Java initially; later technologies share the model |
| subject | id, technology_id, slug, name, sort_order | Optional grouping within a technology |
| topic | id, technology_id, subject_id nullable, slug, name, status | Reusable canonical concept |
| category | id, technology_id, subject_id nullable, slug, name, status | Curated ordered collection |
| content_topic | content_item_id, topic_id, is_primary, sort_order | Typed topic association |
| category_item | category_id, content_item_id, sort_order | Ordered membership without duplicated content |

A question has exactly one primary topic. Constraints must prevent duplicate associations, invalid cross-technology relationships and multiple primary topics. Subject remains optional. Category membership is distinct from topic membership; an item may appear in multiple categories at different positions.

### Practical curriculum

| Entity | Important fields and relationships | Purpose |
|---|---|---|
| learning_path | id, technology_id, slug, title, status | Curated practical curriculum |
| learning_stage | id, learning_path_id, slug, title, sort_order, outcomes, exit_criteria | Milestone within a learning path |
| stage_lesson | stage_id, lesson_content_item_id, sort_order | Ordered lesson placement |
| lesson_exercise | lesson_content_item_id, exercise_content_item_id, sort_order | Ordered exercise placement |
| study_plan | id, technology_id, slug, title, status, definition | Curated study-plan definition |

The approved hierarchy remains Learning Path → Stage → Lesson → Exercise. Do not add a Module table without a demonstrated product need. Roadmaps and curated study plans remain distinct from practical learning paths.

### Typed content relationships

A content_relationship association links source_content_item_id to target_content_item_id with a relationship_type and optional sort_order. Supported relationship types include prerequisiteFor, follows, reinforces, explains, practicalApplicationOf, followUpTo and relatedTo.

Category membership, topic association and curriculum placement use dedicated association tables, not this generic relationship table. Enforce no self-links, uniqueness of equivalent edges and acyclic prerequisite relationships through application validation and integrity tests.

### Learner state

| Entity | Important fields and relationships | Purpose |
|---|---|---|
| bookmark | user_id, content_item_id, created_at | One bookmark per learner/content item |
| completion | id, user_id, content_item_id, revision_id, completed_at | Explicit completion tied to revision completed |
| activity_event | id, user_id, event_type, target_content_item_id nullable, occurred_at, safe_metadata | Append-oriented meaningful learning activity |
| study_plan_enrollment | id, user_id, study_plan_id, enrolled_at, status | Learner enrollment |
| learner_preference | user_id, preference_key, preference_value, updated_at | Account-synchronized preferences only |

Bookmarks do not count as learning activity. Completion is explicit and preserves the revision completed. Initial uniqueness proposal: one completion per learner, content item and revision. Re-completion semantics require final product confirmation.

Activity uses a controlled event vocabulary. Do not store full request payloads, credentials or unnecessary personal data in event metadata. Retention and deletion policies are required before production.

### Search and derived data

Start with indexed PostgreSQL queries and/or PostgreSQL full-text search if sufficient. Search documents, progress aggregates and dashboard summaries are derived from canonical content and learner-state records. Add materialized views or a dedicated search service only after measured requirements justify them.

Derived data must be rebuildable or reconcilable and must never be the only record of publication, completion or ownership.

## 4. Relationship overview

Conceptually:
- Technology has many optional Subjects, Topics, Categories and Learning Paths.
- Content Item has many Revisions and at most one current Publication pointer.
- Content Item and Topic are many-to-many through Content Topic.
- Category and Content Item are many-to-many through ordered Category Item.
- Learning Path has ordered Stages; Stages have ordered Lessons; Lessons have ordered Exercises.
- App User has Bookmarks, Completions, Activity Events, Plan Enrollments and Role Grants.
- Content Item may have typed relationships to other Content Items.

This is a conceptual map, not executable ERD or schema.

## 5. Constraints and indexes to validate

| Area | Proposed control |
|---|---|
| Identity | Unique auth_subject; unique role per user |
| Content identity | Unique slug in defined scope; valid content_type and lifecycle_status |
| Revisions | Unique content_item_id + revision_number; immutable published revisions |
| Publication | Revision must belong to same item; one current publication per item |
| Taxonomy | Unique scoped slugs; unique association pairs; exactly one primary topic per question |
| Ordering | Parent ID + sort_order index; stable ID tie-breaker |
| Bookmarks | Unique user_id + content_item_id |
| Completion | Unique user_id + content_item_id + revision_id if revision-specific re-completion is approved |
| Activity | user_id + occurred_at descending index; controlled event_type |
| Audit | target_type + target_id + occurred_at and actor/time indexes |
| Search | Index only fields used by confirmed query patterns |

Do not add indexes speculatively. Validate with representative query plans and data volumes.

## 6. Transaction boundaries

Use one transaction for:
- Publishing a validated revision and switching the publication pointer.
- Creating a completion and its qualifying activity event.
- Updating ordered associations where uniqueness must remain consistent.
- Archiving content and recording the audit event.
- Granting/revoking an admin role and recording the audit event.

Keep transactions short. Do not hold them open for network calls, asset uploads or long-running work. Use optimistic concurrency for simultaneous admin edits and idempotency controls for retryable writes where necessary.

## 7. Deletion, archival and privacy

- Unpublish/archive published content; do not hard-delete it.
- Never cascade-delete learner history when content is archived.
- Hard-delete only never-published, unreferenced content after an explicit audited admin action.
- Define learner export/deletion and activity retention before production.
- Decide whether learner history is anonymized, retained or deleted after account removal.
- Apply a retention/access policy to audit records; do not turn them into an uncontrolled personal-data store.

## 8. Open decisions before executable schema

- Discriminator-only content item versus typed detail tables.
- Slug uniqueness scope and redirect behavior.
- Whether publication history is retained separately from the current pointer.
- Exact completion/re-completion and study-plan progress semantics.
- Activity event vocabulary and retention.
- RLS policy matrix and database roles.
- Physical naming, timestamp precision and JSONB block versioning.
- Search implementation and query-driven indexes.
- Asset metadata/storage relationship.
- Migration naming, seed strategy and schema ownership in the repository.

## 9. Approval boundary

The conceptual relational model is Approved. This document does not create DDL, Drizzle schema, migrations, seed data, database tables or application code. Executable schema and migration design remain M2 implementation work and must follow the approved model.
