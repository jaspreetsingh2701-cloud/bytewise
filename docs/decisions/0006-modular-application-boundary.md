---
title: ADR 0006 — Modular application boundary for the Bytewise MVP
status: Approved
version: 1.0
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0009, 0010]
---

# ADR 0006: Modular application boundary for the Bytewise MVP

- **Status:** Approved
- **Date:** 2026-12-10
- **Decision owners:** Product / Engineering
- **Related requirements:** Product requirements; MVP UX and functional specification

## Context

Bytewise combines public learning content, authenticated learner state, content administration, publishing, search and asset delivery. These capabilities have different access rules and data ownership boundaries, but the initial product is a single Java-first learning platform with a small operating team.

The architecture should allow clear separation of responsibilities without introducing distributed-system overhead before it is justified.

## Decision drivers

- Keep the MVP understandable and economical to build and operate.
- Preserve explicit domain ownership and enforceable access boundaries.
- Make shared content independent of learner-specific state.
- Support mock-first repositories and replaceable infrastructure adapters.
- Allow future extraction of a module if real scale, team or reliability needs justify it.
- Avoid premature microservices, distributed transactions and unnecessary network dependencies.

## Options considered

### Option A — Modular application (modular monolith)

A cohesive application/runtime with explicit domain modules, application use cases, repository ports and infrastructure adapters.

Benefits:
- Simpler local development, testing, deployment and observability.
- Straightforward transactions where multiple domain records must change atomically.
- Lower infrastructure and operational overhead.
- Domain boundaries can be tested and enforced in code.

Trade-offs:
- Requires discipline to prevent modules from importing internal implementation details of one another.
- Independent scaling and deployment are not available per module.
- A poorly enforced boundary can degrade into a tightly coupled monolith.

### Option B — Microservices from the beginning

Deploy content, learner state, identity, search and administration as separate services.

Benefits:
- Independent deployment and scaling boundaries.
- Separate service ownership can emerge as teams grow.

Trade-offs:
- Adds network failure modes, service authentication, distributed tracing and deployment coordination.
- Introduces eventual consistency and distributed transaction concerns.
- Increases local development and operational complexity for an early product.
- No current requirement demonstrates a need for independent service deployment.

### Option C — Unstructured single application

Implement features together without explicit domain boundaries.

Benefits:
- May appear fastest for a very small prototype.

Trade-offs:
- Blurs content and learner-state ownership.
- Makes authorization, testing and future technology expansion harder.
- Encourages storage and provider details to leak into UI code.

## Decision

**Proposed direction:** Use a modular application boundary for the Bytewise MVP. Define explicit modules for content catalogue, learner state, identity/access, administration/publishing, search and assets. Use application-facing repository contracts and infrastructure adapters to isolate persistence and external providers.

Do not introduce independently deployed microservices unless a documented future ADR demonstrates a concrete need.

This ADR is Approved. Approval of the architecture decision does not itself authorize product-feature implementation.

## Rationale

The modular application option best balances the current product scope, team size and need for maintainable boundaries. It preserves a path to future extraction without paying the operational cost of distributed services before there is evidence they are needed.

## Consequences

### Positive

- Domain boundaries and data ownership can be reviewed before implementation.
- Public content reads can be kept separate from learner-state capabilities.
- Mock and database adapters can implement the same repository contracts.
- Initial deployment and local development remain comparatively simple.

### Negative / trade-offs

- Module boundaries need explicit dependency rules and automated enforcement where practical.
- A single runtime may eventually need decomposition if independent scaling or team ownership becomes necessary.
- Care is needed to prevent a shared database from becoming a reason to bypass module ownership.

### Follow-up actions

- Review the [Bytewise application architecture proposal](../architecture/application-architecture-proposal.md).
- Define module dependency rules and test boundaries during detailed architecture/engineering design.
- Evaluate the proposal against the chosen framework and database in the technology-selection phase.
- Revisit only with evidence such as independent scaling needs, separate team ownership or distinct availability requirements.

## Review triggers

Revisit this ADR if Bytewise introduces multiple engineering teams, materially different scaling profiles, strict independent availability requirements, or integrations that require separate security/deployment boundaries.
