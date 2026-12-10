---
title: ADR 0008 — UI component library strategy
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0004]
---

# ADR 0008: UI component library strategy

- **Status:** Proposed — pending review
- **Date:** 2026-12-10

## Context

Bytewise has approved Next.js, React, TypeScript and Tailwind CSS with semantic design tokens. It needs accessible generic controls for learner and admin experiences while preserving a distinct product design language and ownership of domain-specific components.

The platform includes responsive question navigation, drawers, forms, menus, dialogs, tabs, code/content presentation and an admin content-management experience. Reimplementing complex interaction behavior from scratch would create unnecessary accessibility and maintenance risk.

## Decision drivers

- Strong keyboard, focus-management and screen-reader behavior.
- Compatibility with React, TypeScript and Tailwind CSS.
- Full control over Bytewise visual tokens and component APIs.
- Ability to customize and maintain source code locally.
- Avoidance of unnecessary runtime dependencies and generic visual constraints.
- Clear separation between generic controls and Bytewise domain components.

## Options considered

1. **shadcn/ui with Base UI primitives:** copy selected component source into the repository; Base UI provides unstyled accessible interaction behavior.
2. **Base UI directly:** use headless primitives and build all visual components locally.
3. **Radix Primitives directly:** use Radix headless primitives and build local wrappers/components.
4. **Native HTML and custom React only:** minimize dependencies but implement complex interaction behavior ourselves.
5. **Fully styled component suite:** adopt a broad prebuilt visual system such as Material UI.

## Proposed decision

Use **shadcn/ui with Base UI primitives** as the default source for generic interactive UI components.

- Add only components needed by approved product requirements.
- Treat copied component source as Bytewise-owned code that must be reviewed, tested and maintained locally.
- Use Bytewise semantic design tokens and design-system rules instead of accepting upstream visual defaults without review.
- Build custom Bytewise domain components for question navigation, learning paths, progress, rich learning content and admin publishing workflows.
- Prefer native semantic HTML for simple content and controls where it meets the requirement.
- Do not introduce a second component library without a new ADR.

## Rationale

shadcn/ui aligns with the approved Tailwind approach and gives Bytewise editable component source rather than requiring the product to adopt a fixed visual system. Base UI supplies the interaction primitives for complex components and is the default primitive choice for new shadcn/ui projects as of July 2026; Radix remains supported. This offers a practical balance between accessibility, customization and engineering effort.

Using the component source locally also makes ownership explicit: Bytewise can adapt APIs and styling, but it must deliberately review upstream changes and maintain its local components.

## Consequences

### Positive

- Less low-level interaction code for common controls.
- Stronger alignment with the approved styling and design-token strategy.
- Local control over component source, variants and visual language.
- Clear boundary between generic UI and product-specific domain components.

### Negative / trade-offs

- Copied source is not automatically updated when upstream components change.
- The team must maintain a component inventory and review local modifications.
- Accessibility still requires application-level testing; using primitives alone does not make the entire interface conformant.
- Compatibility and behavior must be checked when upgrading React, Next.js, Tailwind or the primitive library.

### Follow-up actions

- Validate representative components in a future UI implementation spike after implementation gates are approved.
- Define component naming, variants, accessibility tests and local customization conventions in engineering standards.
- Review licensing, maintenance, version compatibility and browser support at implementation kickoff.

## Review triggers

Revisit if Base UI no longer meets accessibility or product needs, shadcn's copied-source model becomes difficult to maintain, a different primitive provides a materially better fit, or Bytewise adopts a different styling system.
