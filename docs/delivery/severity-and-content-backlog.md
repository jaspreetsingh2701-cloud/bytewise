---
title: Bytewise severity framework and content backlog
status: Approved
version: 1.0
last_updated: 2026-12-11
source_of_truth: true
---

# Bytewise severity framework and content backlog

## 1. Purpose

Use one impact-based severity scale to classify product defects, security/accessibility findings, content defects and delivery gaps. Severity describes impact; priority describes when the team chooses to address the item. A lower-severity item may be scheduled earlier because of dependencies or low implementation cost.

## 2. Severity definitions

| Severity | Name | Definition | Examples |
|---|---|---|---|
| S0 | Critical | Security compromise, material privacy/data exposure, destructive data integrity issue, or product-wide outage with no safe workaround | Unauthorized access to another learner's private data; leaked privileged credentials |
| S1 | High | Core learner journey is blocked, a key learning outcome is materially wrong, or a serious accessibility barrier prevents a learner completing a primary task | Incorrect Java language explanation; public/private route boundary failure; a core lesson cannot be completed |
| S2 | Medium | Important capability or content is incomplete, but the primary journey remains usable or a reasonable workaround exists | Missing supporting exercise; incomplete search filters; non-critical learner dashboard state |
| S3 | Low | Cosmetic, editorial polish or minor usability issue with little effect on comprehension or task completion | Minor spacing issue; small wording inconsistency; decorative icon alignment |

### Classification rules

- Classify by the credible user or system impact, not by the number of changed lines or implementation effort.
- For security/privacy and data-integrity issues, assess the worst credible impact and escalate when uncertain.
- A technical content error that teaches a false language guarantee is at least S1. A typo that does not change meaning is generally S3.
- Accessibility barriers on a primary learning or account task are S1; minor non-blocking presentation issues may be S2/S3 depending on impact.
- Record affected journey, evidence, scope, workaround, owner and target milestone.
- Reassess severity when new evidence changes the impact.

## 3. Priority guidance

| Priority | Meaning |
|---|---|
| P0 | Must be resolved before the current milestone can be accepted or the affected release can proceed |
| P1 | Next planned delivery after P0 items |
| P2 | Planned follow-up; does not block the current release |
| P3 | Opportunistic or later improvement |

Do not automatically map S0 to a routine backlog priority. S0 issues require immediate containment and escalation. S1 items affecting the current release are normally P0.

## 4. Current Java content backlog

Initial classification for the approved Java-first learning path:

| Item | Severity | Priority | Target |
|---|---|---|---|
| Validate factual accuracy and version context for all published Java material | S1 | P0 | Content batch review |
| Author complete Stage 0 orientation/setup lessons | S1 | P0 | Content batch 0–1 |
| Author complete Stage 1 language-foundation lessons | S1 | P0 | Content batch 0–1 |
| Add question-led coverage for Stage 0 and Stage 1 topics | S1 | P0 | Content batch 0–1 |
| Add practical exercises with testable acceptance criteria | S1 | P0 | Content batch 0–1 |
| Validate content against approved logical content contract before fixture integration | S1 | P0 | Content integration |
| Add protected learner dashboard and identity-backed profile | S1 | P1 | M2 completion |
| Add durable bookmarks, completion and progress | S2 | P2 | M3 |
| Add admin authoring, preview, revisions and publishing | S2 | P2 | M4 |
| Expand Stages 2–7 and then 8–15 | S2 | P2 | Subsequent content batches |
| Improve search breadth/ranking after catalogue growth | S2 | P2 | Follow-on discovery |
| Add further technologies after validating Java-first journey | S3 | P3 | Product expansion |
| Non-blocking visual polish | S3 | P3 | Ongoing |

The initial backlog is a planning baseline. Reclassify individual findings when evidence is available; do not use the table to hide a specific S0/S1 defect.

## 5. Content batch 0–1 acceptance

The first content batch is ready for technical/editorial review when:
- Stage 0 and Stage 1 lesson drafts cover the approved curriculum topics and exit criteria.
- Each lesson has an outcome, prerequisites/context, explanations, examples and checks for understanding.
- Stage 0/1 question prompts have accurate answers and clear links to deeper lesson material.
- Practical exercises have scenario, requirements, acceptance criteria and suggested tests.
- Version-sensitive claims are identified and references are primary/reliable.
- No code is described as executed or verified unless it has actually been run.
- The selected JDK baseline is documented before publication.
- The drafts are mapped to the approved content domain contract before application fixtures are added.

## 6. Delivery sequencing

1. Author and review content in small batches.
2. Confirm the content serialization/authoring mapping to the approved contract.
3. Integrate validated content through repository fixtures/adapters without coupling UI to raw files.
4. Complete the M2 learner-facing journeys.
5. Implement M3 persistence and M4 administration under their own approved scopes.
6. Perform final release, hosting and production-auth verification after content and learner journeys are ready.

## 7. Non-goals and safeguards

- This document does not change the approved content domain contract or select a physical database schema.
- These editorial Markdown files are review drafts, not published content fixtures.
- Do not expose draft content through public routes or search.
- Do not implement a CMS, database migration, online code execution or durable learner progress as part of this content-authoring batch.
- The owner reviews and merges PRs; no branch is merged automatically.
