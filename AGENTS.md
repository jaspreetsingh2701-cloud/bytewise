# AGENTS.md — Bytewise

## Mission

Build Bytewise as a high-quality, structured software-engineering learning platform. Keep the learning product distinct from the Paynex capstone application.

## Mandatory workflow

1. Read the README and relevant documents under `docs/` before proposing changes.
2. Check `docs/decisions/` before selecting or changing a technology, architecture pattern, dependency, or hosting service.
3. For a material decision not already recorded, write a decision proposal with context, options, trade-offs, recommendation, cost/licensing implications, and consequences. Do not silently turn a proposal into an accepted decision.
4. Update relevant documentation when implementation changes product behavior, architecture, data contracts, content structure, or operational procedures.
5. Keep changes small, coherent, and reviewable. Explain assumptions and identify unresolved questions.
6. M0 engineering-foundation work is merged. The owner explicitly authorized M1 public Java question-slice implementation on 2026-12-10. Keep implementation within the approved M1 acceptance criteria; M2 and later milestones still require separate explicit owner authorization.
7. All work uses a feature branch and pull request targeting `main`. The owner reviews and merges PRs; never merge on the owner's behalf without an explicit request.

## Product boundaries

- Bytewise owns roadmaps, learning paths, lessons, diagrams, examples, exercises, assessments, interview questions, bookmarks, and learner progress.
- Paynex is a separate hands-on banking/payment system. Bytewise may link to Paynex exercises, but must not absorb Paynex business logic.
- Do not add an online code editor, arbitrary code execution, or hosted coding sandbox to the initial MVP unless a new approved decision explicitly changes scope.

## Learning-content quality

- Explain from first principles when the target learner is a beginner.
- Distinguish facts, recommendations, assumptions, and version-dependent behavior.
- Include runnable, version-appropriate examples where useful; never invent APIs or claim code was tested unless it was.
- Cover alternatives and trade-offs for important architectural choices.
- Include diagrams for non-trivial flows and architecture.
- Exercises must state prerequisites, objective, constraints, expected outcomes, and acceptance criteria.
- Interview material should progress from fundamentals to senior-level reasoning and follow-up questions.
- Cite authoritative sources for external technical claims in content where practical; note source/version dates for fast-changing material.

## Approved engineering expectations

- Follow the approved modular-monolith architecture and ADRs; do not introduce new technology or architecture choices silently.
- Use the approved Node.js 24 LTS policy with npm; verify exact runtime and dependency compatibility in M0.
- Apply strict TypeScript, ESLint, Prettier, Vitest, React Testing Library and Playwright standards as the M0 foundation is established.
- Prefer simple, maintainable designs over speculative complexity.
- Prefer open-source/free options when they meet requirements; verify current licence, support, and operating costs.
- Apply accessibility, security, privacy, and performance requirements from the design stage.
- Add automated tests appropriate to the feature and document how to run them.
- Never commit secrets, credentials, personal data, or generated build artifacts.

## Required checks before completion

- Summarize changed files and user-visible behavior.
- Report tests/checks actually run and their outcomes.
- Call out skipped checks and known limitations honestly.
- Ensure documentation and examples agree with the implementation.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
