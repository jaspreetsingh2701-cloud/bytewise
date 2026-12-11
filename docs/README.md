# Bytewise documentation

**Status:** Active documentation baseline  
**Source of truth:** This directory for product requirements, learning-content standards, architecture, technical decisions and delivery planning.

## Documentation principles

- Keep documents focused, readable and useful to product, design and engineering.
- Maintain one authoritative document per subject; link to it rather than duplicating content.
- Distinguish proposed direction from approved decisions and verified implementation.
- Record material technical decisions as numbered ADRs.
- Keep Bytewise and Paynex as separate products and repositories. Document their integration contract explicitly where learning assignments connect to Paynex.
- Do not begin application implementation until product requirements, architecture and engineering foundations have been reviewed and explicitly approved.

## Current documentation

| Document | Purpose | Lifecycle |
|---|---|---|
| [Documentation conventions](documentation-conventions.md) | Approved metadata, lifecycle, requirements, ADR and content-document conventions | Approved |
| [Development workflow](development-workflow.md) | Approved feature-branch, pull-request, commit and milestone-approval workflow | Approved |
| [Product requirements](PRODUCT_REQUIREMENTS.md) | Approved product vision, target learners, Java-first scope and MVP boundaries | Approved |
| [Product and content closure recommendations](product/product-and-content-closure-recommendations.md) | Approved Gate A decisions for launch scope, UX, metadata, Java content rollout and editorial quality | Approved |
| [Learner and admin product decisions](product/learner-and-admin-product-decision-proposals.md) | Approved anonymous access, learner progress, activity, plans, search, admin roles and MVP boundaries | Approved |
| [Content standards](CONTENT_STANDARDS.md) | Approved lesson, exercise, question, interview content and editorial quality expectations | Approved |
| [Information architecture and user journeys](design/information-architecture-and-user-journeys.md) | Approved navigation, screen inventory, role access and key learner/admin journeys | Approved |
| [Content data contract](design/content-data-contract.md) | Approved logical content entities, rich blocks, relationships, learner-state boundaries, validation and mock-first migration strategy | Approved |
| [Content contract decisions](design/content-contract-decision-proposals.md) | Approved authoring format, templates, curriculum hierarchy, difficulty, estimates, relationships, revision and deletion rules | Approved |
| [Content taxonomy and relationships](design/content-taxonomy-and-relationships.md) | Approved taxonomy, entity definitions and logical relationship cardinalities | Approved |
| [Learner and admin wireframes](design/learner-and-admin-wireframes.md) | Approved low-fidelity layouts and interaction requirements; final visual styling is governed by the design system | Approved |
| [MVP UX and functional specification](design/mvp-ux-functional-specification.md) | Approved screen-level behavior, acceptance criteria and cross-screen rules for the Java-first MVP | Approved |
| [Architecture closure recommendations](architecture/architecture-closure-recommendations.md) | Approved Gate B decisions for modular boundaries, UI primitives, API transport and physical data model | Approved |
| [Application architecture proposal](architecture/application-architecture-proposal.md) | Approved logical modules, responsibilities, trust boundaries, request flows and data ownership | Approved |
| [Design system](design/design-system.md) | Authoritative visual-system specification; approved accessibility/component constraints with visual tokens and presentation choices still open | Proposed |
| [Java flagship curriculum](curriculum/java-flagship-curriculum.md) | Proposed beginner-to-production Java roadmap, question map, practical path and Paynex milestones | Proposed |
| [Java content exemplars](curriculum/java-content-exemplars.md) | Representative deep-dive question, practical lesson, exercise and editorial review checklist | Proposed |
| [ADR 0001 — Product boundaries](decisions/0001-product-boundaries.md) | Separation of Bytewise and Paynex responsibilities | Approved |
| [ADR 0002 — MVP scope](decisions/0002-mvp-scope.md) | Initial product-scope constraints | Approved |
| [ADR 0003 — Next.js application framework](decisions/0003-nextjs-application-framework.md) | Approved Next.js, React and TypeScript foundation | Approved |
| [ADR 0004 — Tailwind CSS styling approach](decisions/0004-tailwind-css.md) | Approved Tailwind CSS and semantic design-token approach | Approved |
| [ADR 0005 — TanStack Query for server state](decisions/0005-tanstack-query-server-state.md) | Approved client-managed server-state and cache strategy | Approved |
| [ADR 0006 — Modular application boundary](decisions/0006-modular-application-boundary.md) | Approved modular monolith and dependency boundaries | Approved |
| [ADR 0007 — Supabase Auth](decisions/0007-supabase-auth.md) | Supabase Auth selected for social and email/password authentication; Bytewise retains authorization ownership | Approved |
| [ADR 0008 — UI component library strategy](decisions/0008-component-library.md) | Approved shadcn/ui component source backed by Base UI primitives | Approved |
| [ADR 0009 — PostgreSQL database](decisions/0009-postgresql-database.md) | PostgreSQL primary database and Supabase PostgreSQL preferred-provider direction, subject to operational validation | Approved |
| [ADR 0010 — Drizzle ORM](decisions/0010-drizzle-orm.md) | Drizzle ORM and reviewed, version-controlled SQL migrations | Approved |
| [Component library evaluation](technology/component-library-evaluation.md) | Historical options analysis; component-library decision is now governed by approved ADR 0008 | Superseded |
| [Database and ORM evaluation](technology/database-and-orm-evaluation.md) | Approved PostgreSQL/provider and Drizzle ORM evaluation; operational provider validation remains | Approved |
| [Physical data model](data/physical-data-model-proposal.md) | Approved relational mapping for content, revisions, taxonomy, curriculum, learner state and audit; executable schema remains an implementation task | Approved |
| [API and transport evaluation](technology/api-boundary-evaluation.md) | Approved hybrid server-first transport evaluation; route inventory and DTO details remain implementation-time work | Approved |
| [Core web technology stack](technology/core-web-stack-proposal.md) | Approved framework, styling, rendering, client server state and authentication boundaries; remaining integrations deferred | Approved |
| [Engineering standards and best practices](engineering/engineering-standards-and-best-practices.md) | Approved engineering principles, TypeScript/React/Next.js boundaries, security, accessibility, performance, review and AI-assisted development expectations | Approved |
| [Testing strategy and quality assurance](quality/testing-strategy.md) | Approved test layers, tools, Bytewise invariants, accessibility/security testing and CI quality gates | Approved |
| [DevOps and engineering toolchain](delivery/devops-and-engineering-toolchain-proposal.md) | Approved Node/package policy, lint/format/hooks, Docker/Compose, GitHub Actions, security scanning, environments, versioning and release workflow | Approved |
| [Source-code security scanning](engineering/security/code-scanning.md) | Authoritative CodeQL configuration, scan triggers, alert triage, remediation and relationship to other security controls | Approved |
| [Engineering and delivery closure recommendations](delivery/engineering-delivery-closure-recommendations.md) | Approved Gate C decisions for coding standards, testing, Docker, CI/CD, security, governance and releases | Approved |
| [Implementation readiness audit](delivery/implementation-readiness-audit.md) | Approved Gate D plan, current readiness status and explicit implementation authorization checklist | Approved |
| [Project scope and progress](delivery/project-status-and-roadmap.md) | Current approved product scope, milestone status, verified delivery evidence, open work and authorization boundaries | Active status record |
| [M1.1 — Global public experience](delivery/m1-1-global-public-experience.md) | Authorized scope, traceability, acceptance criteria and boundaries for the shared public shell, search and themes | Approved for implementation |
| [M2 — Public and authenticated learner experience](delivery/m2-public-private-authenticated-experience.md) | Public + private learner UI, Supabase Auth, basic profile and mock-first content/state; application persistence deferred | Approved for implementation |
| [ADR 0011 — API and transport boundary](decisions/0011-api-transport.md) | Approved hybrid server-first transport using server application services, Route Handlers and selective Server Actions | Approved |

## Planned documentation map

Documents are added only when a real decision, implementation need or operational process requires them. Existing source-of-truth documents take precedence; avoid duplicate or empty placeholders.

| Area | Planned authoritative documents |
|---|---|
| Product | PRD, MVP scope, roadmap, personas, glossary |
| Design | Design system, wireframes, accessibility specifications |
| Architecture | System architecture, component boundaries, integrations, security architecture |
| Technology | Tech stack, engineering standards, coding conventions, technology evaluations |
| Data | Detailed logical content model, database schema, data dictionary, data lifecycle |
| API | API documentation, API conventions, error handling and contracts |
| Quality | Acceptance criteria, testing strategy, quality gates |
| Delivery | Task breakdown, development workflow, CI/CD, versioning and releases |
| Operations | Docker/local development, environments, observability, deployment, rollback and recovery |
| Content operations | Curriculum design, lesson authoring, review, publishing and content versioning |

## Reading order

1. [Product requirements](PRODUCT_REQUIREMENTS.md) and [content standards](CONTENT_STANDARDS.md).
2. Product decisions in [decisions](decisions/README.md).
3. [Information architecture and user journeys](design/information-architecture-and-user-journeys.md), [content data contract](design/content-data-contract.md), [content taxonomy and relationships](design/content-taxonomy-and-relationships.md) and [content contract decisions](design/content-contract-decision-proposals.md).
4. [Learner and admin wireframes](design/learner-and-admin-wireframes.md) and [design system](design/design-system.md).
5. [Java flagship curriculum](curriculum/java-flagship-curriculum.md) and representative content design.
6. Architecture and technology decisions, including the database/ORM evaluation.
7. [Physical data model proposal](data/physical-data-model-proposal.md) and API/transport decisions.
8. [Engineering standards](engineering/engineering-standards-and-best-practices.md) and [testing strategy](quality/testing-strategy.md).
9. [DevOps and engineering toolchain proposal](delivery/devops-and-engineering-toolchain-proposal.md) and [implementation readiness audit](delivery/implementation-readiness-audit.md).

## Document lifecycle

Use the lifecycle and metadata conventions in [documentation conventions](documentation-conventions.md). A document being Approved does not mean the feature it describes has been implemented or verified.

## Change control

- Material product or architecture changes must update the relevant source-of-truth document.
- Significant technical decisions require a numbered ADR.
- Keep assumptions, open questions, risks and deferred scope visible.
- Update related documentation in the same PR as the change it describes.
- All changes go through a feature branch and PR targeting `main`; direct commits to `main` are not part of our workflow.
