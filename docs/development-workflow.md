# Development workflow

**Status:** Proposed baseline  
**Applies to:** Bytewise repository

## Branch and pull-request policy

1. Never commit or push directly to `main`.
2. Create a feature branch from the latest `main` for every unit of work.
3. Make all changes on that branch, including documentation-only changes.
4. Open a pull request targeting `main`.
5. Keep PRs focused and describe scope, rationale, affected requirements, risks and verification.
6. Review the PR diff and required checks before merging.
7. Do not merge a PR on the user's behalf unless the user explicitly asks for that action.

Suggested branch prefixes:

- `docs/<short-description>`
- `feat/<short-description>`
- `fix/<short-description>`
- `refactor/<short-description>`
- `test/<short-description>`
- `chore/<short-description>`

## Commit conventions

Use Conventional Commits:

- `docs:` documentation changes
- `feat:` new functionality
- `fix:` bug fixes
- `refactor:` behavior-preserving restructuring
- `test:` test-only changes
- `chore:` tooling and maintenance

Keep commits small and descriptive. Do not include secrets, generated artifacts that should not be versioned, or unrelated changes.

## Pull-request expectations

A PR should include:

- What changed and why.
- Links to relevant requirements, tasks and ADRs.
- Screenshots or diagrams for material UX/architecture changes.
- Tests and checks performed, with results.
- Known limitations, risks and follow-up work.
- Documentation updates for any changed behavior or decision.

## Approval gates

- Product requirements and MVP scope must be approved before application implementation.
- Architecture, technology choices, data model and API contracts must be reviewed before building dependent features.
- Engineering standards, test strategy and quality gates must be agreed before the implementation foundation is established.
- A PR must satisfy the quality checks agreed for its change type.
- AI-generated changes must be reviewed, tested and verified like any other contribution.

## Main branch

Treat `main` as the reviewed integration branch. Branch protection and required status checks should be configured in GitHub before implementation begins, subject to repository settings and available plan features. This document records our working policy; it does not itself enforce GitHub permissions.
