# Contributing to Bytewise

## Prerequisites

- Node.js 24.24.0 (use the repository .nvmrc).
- npm bundled with the supported Node.js release.
- Docker Engine/Desktop and the Docker Compose plugin for container workflows.
- Supabase CLI for the local Auth/PostgreSQL stack.

## First-time setup

1. Install the pinned Node.js version.
2. Run npm install once to generate or refresh package-lock.json when dependencies change; commit the resulting lockfile.
3. On a clean checkout with a committed lockfile, use npm ci.
4. Start the application with npm run dev.
5. Run the local Supabase stack with npm run db:start when a task needs Auth or PostgreSQL.
6. Stop the local Supabase stack with npm run db:stop.

The local Supabase stack is managed by the Supabase CLI and its Docker containers. Do not add a second PostgreSQL service to Compose.

## Daily commands

- npm run dev — local Next.js development server.
- npm run lint — ESLint.
- npm run format:check — Prettier verification.
- npm run typecheck — strict TypeScript check.
- npm test — Vitest unit/component tests.
- npm run test:coverage — Vitest with V8 coverage.
- npm run test:e2e — Playwright browser tests.
- npm run build — production build.
- npm run check — formatting, lint, typecheck, unit tests and production build.

For browser tests, install the Chromium browser once with npx playwright install chromium.

## Git workflow

- Create a focused feature branch from main.
- Use Conventional Commit messages (for example, feat(content): add question renderer).
- Keep commits small and reviewable.
- Run relevant checks before opening a PR.
- All changes merge through reviewed pull requests; do not push directly to main.

## Scope boundaries

M0 establishes the engineering foundation only. Do not add M1 learning pages, content repositories, database schemas, migrations, authentication integration, admin features or learner features without their milestone authorization.

Read AGENTS.md and the relevant source-of-truth documents under docs/ before making material changes.
