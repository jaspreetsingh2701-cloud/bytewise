---
title: Bytewise project scope and progress
status: Active
version: 1.1
last_updated: 2026-12-11
source_of_truth: true
related_adrs: [0001, 0002, 0003, 0004, 0005, 0006, 0007, 0008, 0009, 0010, 0011]
---

# Bytewise — Project scope and progress

## 1. Product direction

Bytewise is a structured software-engineering learning platform. Java is the first flagship learning path, progressing from language fundamentals toward production-minded backend engineering with Spring, databases and distributed systems. Paynex remains a separate educational banking/payment capstone used only where a learning exercise benefits from it.

The product has two complementary learning tracks:
- **Question-led learning:** focused explanations, mental models, examples, common mistakes, trade-offs and follow-up questions.
- **Practical learning:** Learning Path → Stage → Lesson → Exercise, with explicit outcomes and testable acceptance criteria.

Learning content must follow `docs/CONTENT_STANDARDS.md` and the approved logical content contract in `docs/design/content-data-contract.md`.

## 2. Current verified delivery position

| Area | Current status | Evidence / note |
|---|---|---|
| M0 — Engineering foundation | Merged | Foundation, toolchain, quality gates, Docker/Compose and CI/security workflows delivered |
| M1 — Public Java question experience | Merged | PR #47; one published Java question fixture |
| M1.1 — Global public experience | Merged | PR #48; public shell, navigation, search over available catalogue and theme behavior |
| M2 — Supabase session foundation | Merged | PR #50 |
| M2 — Email/password authentication | Merged | PR #51; user has locally verified signup/signin flow |
| M2 — Complete learner experience | Incomplete | Protected dashboard/profile and end-to-end learner experience still need implementation/verification |
| Java curriculum definition | Draft/proposed | 16-stage course map; JDK baseline remains a decision to close before publication |
| Java content standards and logical contract | Approved | Editorial and domain rules exist |
| Published Java content | Very limited | One published question fixture currently exists |
| Stage 0–1 content authoring | In review | Editorial Markdown drafts are being delivered in PR `content/java-stages-0-1`; these are not production fixtures |
| M3 — Persistent application data | Not started / separately gated | PostgreSQL, Drizzle, migrations, durable learner state |
| M4 — Admin authoring and publishing | Not started / separately gated | CMS, preview, immutable revisions and publishing workflow |
| Hosting and production release | Deferred | Vercel is intentionally the final release step |

Merged PR history:
- #47 — public Java question experience
- #48 — global public experience
- #49 — approved M2 scope
- #50 — Supabase session foundation
- #51 — email/password authentication

Merged code and green automated checks do not by themselves prove manual accessibility acceptance, production readiness or completion of the remaining milestone scope.

## 3. Content delivery status

The first content batch targets Stage 0 and Stage 1 from the approved Java flagship curriculum.

| Deliverable | Status in current content PR |
|---|---|
| Stage 0 — developer setup and Java orientation | Draft authored |
| Stage 1 — Java language foundations | Draft authored |
| Stage 0–1 question bank | Draft authored |
| Stage 0–1 practical exercises | Draft authored |
| Severity scale and content backlog | Draft/approved baseline authored |
| Technical/editorial review | Pending |
| JDK baseline decision | Pending |
| Mapping to executable content contract and application fixtures | Pending |
| Public rendering and browser verification | Pending integration |

The Markdown files are editorial review artifacts only. The content serialization format and implementation-specific validation remain subject to the approved contract and engineering review. Do not expose these drafts through public routes or search.

## 4. Severity and priority

Use `docs/delivery/severity-and-content-backlog.md` as the source of truth.

- **S0 Critical:** security/privacy compromise, material data integrity issue or product-wide outage.
- **S1 High:** core learner journey blocked, serious accessibility barrier, or materially incorrect teaching.
- **S2 Medium:** important capability/content gap with a reasonable workaround.
- **S3 Low:** cosmetic or minor usability/editorial polish.

Severity measures impact. Priority (P0–P3) measures scheduling. Do not conflate them.

## 5. Next delivery sequence

1. Review and correct the Stage 0–1 content drafts; confirm technical accuracy, source quality and learner clarity.
2. Decide and document the course JDK baseline and version-support policy.
3. Map approved lesson, exercise and question content to the logical content contract; add validation and fixture coverage only after that mapping is reviewed.
4. Integrate content through repository/application boundaries; never let UI components import raw fixture files.
5. Complete the remaining M2 protected learner experience (dashboard, identity-backed profile, useful empty states and protected navigation).
6. Complete M3 persistent application data under its own approved scope: PostgreSQL/Drizzle, migrations, content adapter and durable learner state.
7. Complete M4 admin authoring, preview, revision and publishing workflows under its own approved scope.
8. Continue Java content in batches through Stages 2–15; prioritize technical accuracy and practical outcomes over raw item count.
9. Perform final release readiness, accessibility and security verification.
10. Configure Vercel, production Supabase project and production authentication as the final deployment/release step.

## 6. Scope boundaries

- No online code execution or hosted coding sandbox.
- No application database schema, migrations or durable learner state in M2.
- No CMS or admin publishing implementation before M4.
- No additional technology courses before the Java-first learner journey is validated.
- No production hosting, Vercel environment changes or production Supabase configuration until the final release step.
- No production signup activation until CAPTCHA/abuse controls, provider settings, redirect allowlists, authorization boundaries and operational checks are reviewed.

## 7. Working agreement

- Use feature branches and pull requests targeting `main`.
- The owner reviews and merges; never merge on the owner's behalf without explicit approval.
- Read committed repository files directly; ask for local-only/uncommitted files only when necessary.
- Do not request or expose secrets. Never use Supabase service-role credentials in browser code.
- Report verified checks separately from assumptions, editorial review and manual verification.
- Update source-of-truth documentation alongside material scope or delivery changes.
