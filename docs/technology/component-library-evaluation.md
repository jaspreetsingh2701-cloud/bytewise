---
title: Bytewise component library evaluation
status: Superseded
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0003, 0004, 0008]
---

# Bytewise component library evaluation

## 1. Purpose

Evaluate the reusable UI implementation approach for Bytewise, which has an approved Next.js, React, TypeScript and Tailwind CSS foundation. This document evaluates component behavior and source ownership separately from Bytewise's visual design system.

This evaluation records the options considered. The decision has since been approved in ADR 0008; that ADR is authoritative if this historical analysis and the decision record differ.

## 2. Bytewise requirements

The approach must support:

- Accessible buttons, inputs, selects, checkboxes, menus, tabs, tooltips, dialogs, popovers and drawers.
- Responsive navigation and a mobile question-list drawer.
- Light and dark themes driven by semantic CSS design tokens.
- A consistent experience across public learning, authenticated learner and admin workflows.
- TypeScript-friendly APIs and controlled/uncontrolled interaction patterns.
- Custom domain components such as question navigation rows, progress indicators, learning-path stages, content blocks and admin publishing controls.
- Keyboard navigation, focus management, screen-reader semantics and reduced-motion behavior.
- Local ownership of the component API and styling, without forcing Bytewise into a generic visual theme.

## 3. Options considered

### Option A — shadcn/ui with Base UI primitives (recommended)

shadcn/ui provides component source that is added to the application and owned/edited locally. Base UI supplies unstyled interaction primitives underneath the selected components.

**Benefits**
- Fits the approved React, TypeScript and Tailwind stack.
- Provides a starting implementation for common controls while leaving source code and visual styling under Bytewise ownership.
- Base UI handles complex interaction behavior such as keyboard navigation, ARIA semantics and focus management.
- Supports semantic CSS variables and light/dark theming.
- Reduces the amount of low-level interaction code Bytewise must build and maintain.

**Trade-offs**
- Copied components become Bytewise-maintained code; upstream fixes do not automatically update local copies.
- Generated defaults must be reviewed and adapted to Bytewise tokens, accessibility requirements and component conventions.
- Avoid adding every available component; install only what product requirements need.
- Base UI and shadcn component APIs still require compatibility checks against the selected Next.js/React versions at implementation kickoff.

### Option B — Use Base UI directly

Use Base UI primitives and build all visual components and wrappers in Bytewise.

**Benefits**
- Strong control over component API, styling and composition.
- Headless primitives work with Tailwind and CSS variables.
- Avoids adopting shadcn's component source conventions.

**Trade-offs**
- More implementation and design-system work for common components.
- Bytewise must build and maintain more component anatomy, variants and composition patterns.
- Still relies on a third-party primitive layer for complex interaction behavior.

### Option C — Use Radix Primitives directly

Build Bytewise components over Radix's unstyled primitives.

**Benefits**
- Mature, accessible primitives with established keyboard and focus behavior.
- Flexible styling and composition.
- Appropriate for teams that already use Radix or need its specific API.

**Trade-offs**
- More component assembly and styling work than adopting a prepared component source layer.
- Requires direct ownership of more wrappers and visual conventions.
- Radix remains supported by shadcn/ui; it is not deprecated, but is no longer shadcn's default for new projects.

### Option D — Build all controls from native HTML and custom React

**Benefits**
- Minimal dependency surface and complete control.
- Native elements are excellent for simple semantic controls.

**Trade-offs**
- Reimplementing dialogs, menus, comboboxes, popovers and focus behavior is costly and error-prone.
- Higher accessibility and cross-browser maintenance burden.
- Not recommended for complex interactive primitives.

### Option E — Adopt a fully styled component suite

Examples include Material UI or similar batteries-included systems.

**Benefits**
- Broad component inventory and established patterns.
- Faster initial assembly for applications that accept the suite's design language.

**Trade-offs**
- More work to align a strongly branded, content-focused learning interface with Bytewise's own design system.
- Can encourage generic product styling and unnecessary component surface.
- Not the best fit when Tailwind and semantic tokens are already approved.

## 4. Recommended direction

Adopt **shadcn/ui components using Base UI primitives** as the default starting point for generic interactive controls.

Use the following ownership model:

1. **Primitive behavior:** Base UI for supported complex interactions.
2. **Generic UI source:** selected shadcn/ui component source copied into the Bytewise repository and maintained by Bytewise.
3. **Design language:** Bytewise semantic CSS tokens and design-system rules; do not treat upstream defaults as the product design.
4. **Domain components:** custom React components owned by Bytewise, composed from generic UI components and native semantic HTML.
5. **Native HTML:** prefer native elements for simple semantics and controls where they meet requirements without extra abstraction.

Do not create a parallel wrapper for every primitive. Add a Bytewise component abstraction only when it establishes a meaningful product API, accessibility contract, reusable variant or domain behavior.

## 5. Component ownership boundaries

| Component category | Preferred approach |
|---|---|
| Button, input, checkbox, select | Selected shadcn source, adapted to Bytewise tokens |
| Dialog, popover, dropdown, tabs, tooltip | shadcn source backed by Base UI |
| Responsive drawer/sheet | Base UI-backed component where behavior fits; validate mobile and focus behavior |
| Application header and global navigation | Custom Bytewise composition |
| Question list and completion marker | Custom domain components |
| Learning-path stage and lesson navigation | Custom domain components |
| Rich content renderer, code block and callout | Custom content components with safe typed-block rendering |
| Admin editor and publishing workflow | Custom domain UI composed from generic controls |
| Simple links, headings, lists and tables | Native semantic HTML styled with Tailwind |

## 6. Governance and quality requirements

- Keep the design-system document authoritative for semantic tokens and visual rules.
- Maintain a short component inventory documenting installed components and local modifications.
- Do not modify vendor behavior casually; record meaningful upstream-source changes in component comments or local documentation.
- Review keyboard interaction, focus order/restoration, accessible names, screen-reader behavior and touch interactions.
- Test both light and dark themes and responsive layouts.
- Verify contrast and visible focus; a primitive library does not guarantee the complete page is accessible.
- Prefer semantic HTML and avoid ARIA when native semantics already provide the required behavior.
- Pin dependency versions through the package manager and review release notes before upgrades.
- Check current licenses, maintenance status, React compatibility and supported browser matrix before implementation.
- Avoid importing unused components or adding a second component library without an ADR.

## 7. Implementation validation required later

Before implementation, validate a small representative component set against Bytewise's actual needs:

- Button and form field.
- Dialog and dropdown menu.
- Tabs.
- Responsive drawer for the question list.
- Select/combobox if required by admin taxonomy editing.

The validation must include keyboard-only use, screen-reader spot checks, mobile touch behavior, focus restoration, dark mode, reduced motion, and visual alignment with the design tokens. This is a future implementation spike and is not authorized by this proposal.

## 8. References

- [shadcn/ui — Base UI as the default (July 2026)](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default)
- [shadcn/ui — Base UI documentation and Radix comparison](https://ui.shadcn.com/docs/changelog/2026-01-base-ui)
- [Base UI — overview](https://base-ui.com/react/overview/about)
- [Base UI — accessibility](https://base-ui.com/react/overview/accessibility)
- [Radix Primitives — component documentation](https://www.radix-ui.com/primitives/docs/components)

## 9. Scope boundary

This evaluation does not install packages, generate components, create application code or authorize UI implementation. The component choice is approved in ADR 0008. The representative implementation validation described above remains future work and is not authorized by this document.
