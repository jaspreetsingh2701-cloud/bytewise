---
title: Bytewise project scope and progress
status: Active
version: 1.2
last_updated: 2026-12-11
source_of_truth: true
related_adrs: [0001, 0002, 0003, 0004, 0005, 0006, 0007, 0008, 0009, 0010, 0011]
---

# Bytewise — Project scope and progress

## 1. Product direction

Bytewise is a structured software-engineering learning platform. Java is the first flagship learning path, progressing from language fundamentals toward production-minded backend engineering with Spring, databases and distributed systems. Paynex remains a separate educational banking/payment capstone using synthetic data only.

The product has two complementary learning tracks:
- **Question-led learning:** focused explanations, mental models, examples, common mistakes, trade-offs and follow-up questions.
- **Practical learning:** Learning Path → Stage → Lesson → Exercise, with explicit outcomes and testable acceptance criteria.

Learning content follows [Learning Content Standards](../CONTENT_STANDARDS.md) and the approved [logical content contract](../design/content-data-contract.md).

## 2. Current verified delivery position

| Area | Current status | Evidence / note |
|---|---|---|
| M0 — Engineering foundation | Merged | Foundation and quality gates delivered |
| M1 — Public Java question experience | Merged | PR #47; one published Java question fixture |
| M1.1 — Global public experience | Merged | PR #48 |
| M2 — Supabase session foundation | Merged | PR #50 |
| M2 — Email/password authentication | Merged | PR #51 |
| M2 — Complete learner experience | Incomplete | Protected dashboard/profile and end-to-end journey remain |
| Java master curriculum | Proposed v2 | Original 12-phase scope reconciled with 16-stage sequence in this documentation batch |
| Java question inventory | Draft v2 | 222 prompts; prompts are not completed answer pages |
| Stage 0–1 editorial content | Draft | Existing explanations/exercises require technical and editorial review |
| Java question bank in the application | Available | All 222 prompts across 16 stages are publicly discoverable; one question has a complete answer page and 221 are prompt-only |
| M3 — Persistent application data | Deferred | PostgreSQL/Drizzle, migrations and durable learner state |
| M4 — Admin authoring and publishing | Deferred | CMS, preview, revisions and publishing workflow |
| Hosting and production release | Deferred | Vercel remains the final release step |

Merged PR history includes #47, #48, #49, #50, #51 and documentation-only question inventory PR #53.

## 3. Curriculum and question content

The Java course has one consolidated planning baseline:
- The original 12 phases describe broad backend-engineering outcomes.
- The 16 stages provide the learner-facing prerequisite order.
- The technology matrix records primary teaching proposals and alternatives without silently approving implementation choices.
- The question inventory covers the full course but is not a set of finished answers or published pages.

The expanded inventory is an editorial backlog. Related prompts may be grouped into coherent pages during authoring while stable IDs and traceability are preserved. Stage 0–1 drafts remain subject to technical/editorial review and the JDK baseline decision.

## 4. Next content sequence

1. Close JDK/Spring/database version decisions and review Stage 0–1 drafts.
2. Author Stage 2–5 Java content, including design patterns and JVM/concurrency depth.
3. Author Stage 6–7 build/testing and persistence foundations.
4. Author Stage 8–11 Spring, REST, ORM and security content.
5. Author Stage 12–14 distributed systems, resilience, observability and delivery content.
6. Author Stage 15 with Paynex milestones and current Paynex domain decisions.
7. Map reviewed content to the logical contract and application fixtures only after editorial approval.

## 5. Delivery sequence and scope boundaries

The UI-first learning experience remains the immediate product priority. Learner profiles, durable progress, bookmarks/streak persistence, CMS/admin authoring and production deployment remain later work under their own scope and approval gates.

- No online code execution or hosted coding sandbox.
- No M3 database schema/migrations or durable learner state as part of curriculum documentation.
- No M4 CMS/admin publishing implementation in this work.
- No production hosting or Vercel/Supabase settings changes.
- No public signup activation until security and abuse controls are reviewed.

## 6. Working agreement

- Use feature branches and pull requests targeting main.
- The owner reviews and merges; never merge on the owner's behalf without explicit approval.
- Read committed repository files directly; ask for local-only/uncommitted files only when necessary.
- Never request or expose secrets.
- Report verified checks separately from assumptions, editorial review and manual verification.
