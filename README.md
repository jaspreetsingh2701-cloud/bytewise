# Bytewise

Bytewise is a structured software-engineering learning platform. It teaches concepts through sequenced roadmaps, explanations, diagrams, practical examples, exercises, assessments, and interview preparation.

## Product relationship

Bytewise is the learning product. Its companion repository, [Paynex](https://github.com/jaspreetsingh2701-cloud/paynex), is the practical banking and payment system used for selected hands-on exercises. They are separate applications with separate responsibilities.

## Learning principles

- Start from fundamentals and build toward advanced engineering topics.
- Teach concepts before asking learners to implement them.
- Use a repeatable lesson structure: purpose, mental model, internals, diagrams, code, alternatives, trade-offs, real-world use, pitfalls, practice, and interview questions.
- Explain meaningful alternatives rather than presenting one tool as universally best.
- Prefer open-source and free-to-use tooling where practical; verify current licences and usage constraints before adoption.
- Keep the first product scope focused. An embedded code editor or code-execution playground is explicitly out of the initial MVP.

## Initial content direction

The first substantial learning path is Java, Spring, databases, and distributed systems, progressing from beginner foundations to production-oriented microservices. Paynex will provide a coherent domain in which selected concepts can be applied.

## Documentation-first workflow

Product requirements, architecture decisions, data/content models, and delivery milestones are documented and approved. M0 engineering foundation has been merged and its main CI, browser-smoke, container-build, CodeQL and security-scan workflows passed on the merge commit. Remaining local/repository governance verification is tracked separately. M1 implementation is underway on the approved public Java question slice.

## Repository map

- `docs/`: product requirements, architecture, decisions, plans, and content standards.
- `AGENTS.md`: repository-wide instructions for people and AI coding agents.
- `README.md`: product overview and contributor entry point.

## Status

Product, architecture, data, engineering and delivery planning gates are approved. M0 foundation is merged; the merge commit passed CI, browser smoke tests, container/Compose validation, CodeQL and security scans. Remaining operational verification is tracked in the implementation readiness audit. M1 public Java question experience is being implemented; hosting is still unselected.
