---
title: ADR 0002 — Focused Bytewise MVP scope
status: Approved
version: 1.0
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# ADR 0002: Focused Bytewise MVP scope

- **Status:** Approved
- **Date:** 2026-12-10

## Context

A broad learning platform can expand into code execution, social features, AI tutoring, billing, and many other capabilities. Building all of these early would distract from the core learning experience.

## Decision

The initial MVP focuses on structured learning paths, lessons, rich technical content, exercises/assignments, basic assessments, interview questions, progress, bookmarks, and content discovery.

An embedded code editor and arbitrary code-execution playground are explicitly excluded from the initial MVP. Learners complete practical work in their own development environment and use Paynex as the capstone project where appropriate.

## Consequences

- Lower initial infrastructure and security burden.
- More effort can go into content quality and learning flow.
- Exercises must provide clear setup, acceptance criteria, and validation guidance.
- Revisit scope only through a documented decision supported by learner needs.
