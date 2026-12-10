---
title: ADR 0004 — Tailwind CSS styling approach
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# ADR 0004: Tailwind CSS styling approach

- **Status:** Proposed — pending review
- **Date:** 2026-12-10

## Context

Bytewise needs a consistent responsive interface across public learning pages, learner tools and admin workflows. The design system will define semantic tokens and shared component behavior. The styling approach must support those rules without creating a large, difficult-to-maintain stylesheet.

## Options considered

1. **Tailwind CSS:** utility-first styling, responsive variants, design-token integration and a constrained styling vocabulary.
2. **CSS Modules:** locally scoped styles and explicit CSS, with more manual conventions for responsive utilities and shared tokens.
3. **Vanilla CSS with global conventions:** maximum control but requires stronger discipline to prevent drift and naming conflicts.
4. **CSS-in-JS:** component-local styling options, with runtime/build and ecosystem trade-offs depending on the library.

## Proposed decision

Use **Tailwind CSS** for application styling, with the design-system document as the authority for semantic tokens, typography, spacing, themes and component behavior.

Tailwind utilities are the implementation mechanism, not the design system itself. Define semantic CSS custom properties for theme-dependent values and connect Tailwind theme configuration/utilities to those values.

## Rationale

- Encourages consistent spacing and responsive patterns.
- Keeps common layout and styling close to the component that uses it.
- Supports dark-mode variants and design-token integration.
- Reduces the need for large collections of bespoke stylesheets.
- Works well with reusable React components when class composition is governed.

## Consequences and constraints

- Do not scatter arbitrary color, spacing or typography values across page markup.
- Establish conventions for class ordering, conditional classes and component variants.
- Extract repeated patterns into shared components rather than copying long utility strings.
- Keep complex content styles scoped and documented.
- Avoid making Tailwind class names the public API of reusable components.
- Verify the current major version, configuration model, framework compatibility and license before implementation.
- Keep custom CSS for cases where it provides clearer semantics or capabilities than utilities.

## Review triggers

Revisit if styling becomes difficult to maintain, design tokens cannot be represented cleanly, or build/runtime constraints materially change.
