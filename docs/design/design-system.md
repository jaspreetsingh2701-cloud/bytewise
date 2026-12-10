---
title: Bytewise design system
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: [0004, 0008]
---

# Bytewise design system

## 1. Purpose and principles

This document defines the visual language and interaction rules shared by Bytewise learner and admin experiences. It is the source of truth for design tokens, typography, themes, layout, component behavior and accessibility expectations.

The design system should make Bytewise feel like a focused technical-learning workspace: readable for long-form content, efficient for question navigation, calm rather than visually noisy, and consistent across technologies as the platform expands beyond Java.

Principles:

- **Content first:** technical explanations and code examples receive the strongest visual hierarchy.
- **Consistent by default:** shared components use shared tokens and documented variants.
- **Accessible by design:** keyboard, screen-reader, contrast and reduced-motion behavior are requirements, not polish.
- **Responsive by intent:** desktop navigation patterns adapt deliberately to smaller screens.
- **Theme parity:** light and dark themes are both first-class.
- **Semantic tokens:** components consume purpose-based tokens, not arbitrary palette values.
- **Technology-neutral content:** the visual system must support prose, code, diagrams, tables, exercises and assessment feedback.

The design-system structure and governing principles are established. Specific visual values and selected presentation details remain Proposed until reviewed and approved. This document does not authorize UI implementation.

## 2. Token architecture

Tokens are organized into three layers:

1. **Primitive tokens** describe raw palette, spacing, typography and shape values.
2. **Semantic tokens** describe purpose, such as page background, primary text, border, focus ring and success state.
3. **Component tokens** are allowed only when a component needs a stable, reusable exception that cannot be expressed cleanly with semantic tokens.

Prefer semantic tokens in application components. Primitive values should normally be referenced only by the semantic-token layer.

### 2.1 Color token families

Define color tokens for these roles. Exact brand colors and numeric values remain subject to visual review.

| Token family | Required roles |
|---|---|
| Brand | primary, primary-hover, primary-active, on-primary |
| Neutral | page, surface, elevated-surface, subtle-surface, inverse-surface |
| Text | primary, secondary, muted, inverse, link |
| Border | default, subtle, strong |
| Focus | focus-ring |
| Status | success, warning, danger, info, each with foreground, background and border roles |
| Code | code-surface, code-text, inline-code-surface |
| Data visualization | chart-series palette with accessible distinctions |

Do not communicate status through color alone. Pair status colors with text, icons or other non-color cues.

### 2.2 Theme requirements

- Support light and dark themes from the same semantic token names.
- Theme selection must not change information hierarchy or remove content.
- Respect the operating-system preference on first visit unless the product decision later specifies another default.
- Persist an explicit user choice for signed-in learners; define anonymous persistence during the authentication/session design.
- Avoid flashes of the wrong theme during initial render.
- Check code blocks, syntax highlighting, diagrams, charts, images and third-party embeds in both themes.
- Theme controls must expose their current state accessibly.

### 2.3 Spacing and sizing

Use a consistent spacing scale based on a 4-pixel base unit. Define semantic aliases for common layout needs rather than introducing one-off values.

Required token groups:

- spacing scale (4, 8, 12, 16, 20, 24, 32, 40, 48, 64 pixels as initial candidates)
- content max-widths for reading and application layouts
- sidebar widths and collapsed widths
- control heights and touch-target minimums
- icon sizes
- border widths and radii
- elevation/shadow levels

Values are proposed starting points, not final visual measurements. Reading width should prioritize comfortable line length for technical prose and code.

### 2.4 Typography

Typography must distinguish long-form learning content, navigation, metadata, UI controls and code.

| Role | Intended use |
|---|---|
| Display | Landing-page or major page heading; use sparingly |
| Heading | Page, section and subsection hierarchy |
| Body | Explanations, instructions and descriptive text |
| UI | Buttons, labels, navigation and controls |
| Caption | Metadata, helper text and timestamps |
| Code | Inline code, code blocks, terminal output and identifiers |

Proposed font candidates for review:

- Sans-serif: **Inter**, with a system sans-serif fallback.
- Monospace: **JetBrains Mono**, with a system monospace fallback.

Both are candidate choices, not approved assets. Confirm font loading strategy, subsets, weights, licensing and performance before implementation. Avoid loading unnecessary weights or character sets. Use a readable line height for long-form content and preserve clear heading hierarchy.

### 2.5 Motion

- Use motion to explain state changes or spatial relationships, not as decoration.
- Keep transitions short and consistent.
- Respect `prefers-reduced-motion`.
- Avoid auto-playing animations in learning content.
- Ensure drawers, dialogs and menus remain usable when motion is reduced.

## 3. Layout and responsive behavior

Define shared breakpoints as named design tokens; do not scatter raw media-query values across components.

Core layout regions:

- global header and primary navigation
- optional technology/course navigation
- main content region
- contextual side navigation for question collections
- optional right-side table of contents or contextual panel
- footer and utility surfaces

The question collection experience has a specific requirement: on wide screens, show a persistent question list beside the reading area; on narrow screens, expose it through an accessible drawer or sheet. Preserve the learner's selected question and progress context when the drawer opens or closes.

Admin authoring screens may use denser layouts than learner-facing pages, but must use the same tokens and component language.

## 4. Component standards

Build and document reusable components around actual product needs. The initial component inventory should include:

- application shell, header, navigation and responsive side navigation
- breadcrumbs and page headers
- question list item, question status indicator and question content sections
- learning-path stage, lesson navigation and exercise summary
- cards only where they support a genuine summary or choice; do not replace the question side list with a tile grid
- buttons, icon buttons, links and segmented controls
- text inputs, text areas, selects, checkboxes, radio groups and form fields
- tabs, accordions, dialogs, drawers and popovers
- badges, alerts, tooltips and status messages
- tables, code blocks, inline code, callouts and copy-code controls
- skeletons, empty states, error states and loading indicators
- pagination or load-more controls where the content model requires them

For each component, document:

- purpose and when to use it
- variants and sizes
- anatomy and content rules
- interactive states (default, hover, focus-visible, active, disabled, loading, error, selected)
- keyboard and screen-reader behavior
- responsive behavior
- light/dark theme behavior
- examples and anti-patterns

Do not create a component solely to wrap another component without adding a meaningful contract.

## 5. Styling rules

- Tailwind CSS is the approved styling approach under ADR 0004.
- Map semantic design tokens to the styling system; do not hardcode palette values in page-level markup.
- Prefer shared components for repeated patterns.
- Keep conditional styling readable; extract complex variant logic into named component variants.
- Avoid global element selectors that create surprising cross-page effects.
- Keep content typography styles scoped and predictable.
- Do not use arbitrary values when a token or documented exception exists.
- Do not use inline styles for ordinary layout or theming.
- Keep CSS custom properties as the runtime source for theme-dependent values.
- Avoid styling based on DOM structure or fragile selectors.
- Document exceptions and remove temporary styling once the underlying component is corrected.

## 6. Accessibility and interaction

**Approved requirement:** The complete Bytewise portal targets WCAG 2.2 Level AA conformance, as approved in the product and engineering baseline. This applies to public, authentication, learner and administrator experiences. Applicable Level A and AA failures block release; automated scans supplement documented manual keyboard and assistive-technology evaluation. Level AAA criteria should be adopted where applicable and feasible, without claiming full AAA conformance. See the engineering standards and testing strategy for the authoritative conformance and verification policy.

Requirements:

- Full keyboard access with visible focus indicators.
- Logical focus order and focus restoration after dialogs/drawers close.
- Semantic landmarks and correctly nested headings.
- Accessible names and descriptions for controls.
- Sufficient text and non-text contrast in both themes.
- Minimum target sizes appropriate to the control and platform.
- No color-only meaning.
- Screen-reader announcements for asynchronous status changes when needed.
- Correct table headers and captions for data tables.
- Code examples must remain selectable and understandable without syntax colors.
- Avoid unexpected focus movement and context changes.

## 7. Content-specific presentation

Learning content requires consistent patterns for:

- question statement and expected outcome
- explanation and step-by-step reasoning
- code examples and output
- testing and validation
- common mistakes and edge cases
- best practices and trade-offs
- follow-up questions
- references, version notes and estimated reading time

Code blocks should support horizontal overflow without breaking the page, preserve whitespace, expose a language label when known and provide an accessible copy action. Tables must remain usable on narrow screens.

## 8. Design-system governance

- This document owns design-token names, visual roles and styling conventions.
- Component API details belong in component documentation or the component catalogue when that exists.
- Product-specific page structure belongs in wireframes and information architecture.
- Changes to shared tokens or component behavior should be reviewed for impact across learner and admin experiences.
- Do not add a one-off token for a single screen without documenting why a shared semantic token is insufficient.
- Update this document in the same PR when an approved visual rule changes.

## 9. Open visual-system decisions

- Final brand palette and exact token values.
- Final font selection and font-hosting strategy.
- Exact responsive breakpoints and content widths.
- Component primitive strategy is approved in ADR 0008: selected shadcn/ui component source backed by Base UI primitives, adapted to Bytewise-owned tokens and domain components.
- Syntax-highlighting and diagram-rendering approach.
- Formal accessibility target and audit process.
- Whether design tokens will be maintained as CSS variables only or generated from a structured token source.

## 10. Component implementation direction

The approved component strategy is recorded in [ADR 0008 — UI component library strategy](../decisions/0008-component-library.md). The [component library evaluation](../technology/component-library-evaluation.md) is retained as historical options analysis; ADR 0008 is authoritative. The design system remains authoritative for Bytewise tokens and visual behavior. Selecting a component primitive does not establish that a composed page is accessible; every implementation must meet the portal-wide WCAG 2.2 Level AA requirement.

## 11. Related documents

- [Learner and admin wireframes](learner-and-admin-wireframes.md)
- [Information architecture and user journeys](information-architecture-and-user-journeys.md)
- [ADR 0004 — Styling with Tailwind CSS](../decisions/0004-tailwind-css.md)
