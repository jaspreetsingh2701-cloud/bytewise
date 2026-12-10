---
title: ADR 0001 — Product boundaries and companion capstone
status: Approved
version: 1.0
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# ADR 0001: Product boundaries and companion capstone

- **Status:** Approved
- **Date:** 2026-12-10

## Context

The learning experience and the practical application serve different purposes. Combining them in one application or repository would couple educational content delivery to the capstone's business domain and implementation lifecycle.

## Decision

Maintain two separate products and repositories:
- **Bytewise:** learning paths, lessons, examples, exercises, assessments, interview preparation, bookmarks, and learner progress.
- **Paynex:** the practical banking/payment application used in selected exercises.

Bytewise may link to Paynex source locations and define assignments against it. Paynex owns its own domain model, APIs, persistence, infrastructure, and delivery lifecycle.

## Consequences

- Separate deployment and release lifecycles.
- Clear ownership and simpler product boundaries.
- Exercises need stable references to Paynex tasks, branches, tags, or documentation as the project evolves.
- Cross-product integration should remain lightweight until a concrete requirement justifies more.
