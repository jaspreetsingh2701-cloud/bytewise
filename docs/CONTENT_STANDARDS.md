# Bytewise — Learning Content Standards

## Audience and voice

- Assume no prior Java or Spring knowledge at the beginning of the flagship path.
- Define jargon before relying on it.
- Prefer concrete examples and step-by-step explanations.
- State when a simplification is being used and where it stops being accurate.
- Separate conceptual explanations from framework-specific behavior.
- Write for understanding first; interview readiness is a valuable outcome, not a substitute for learning.

## Content taxonomy

The content model must support multiple technologies. Use the following terms consistently until the formal content model is approved:

- **Technology:** a broad technology area, such as Java, Python, React or Angular.
- **Subject:** a major discipline or subject grouping within a technology, if needed.
- **Category:** a curated browse/search grouping.
- **Topic:** a specific concept or area of study.
- **Question:** a question-led learning resource associated with the relevant technology, subject, category and topic.
- **Learning path:** an ordered curriculum made of stages/modules and lessons.
- **Exercise / assignment:** practical work associated with a lesson or topic.

Do not assume Category and Topic are interchangeable. The information architecture must define their relationship and avoid duplicate or confusing taxonomy.

## Question metadata

Each question should have, as applicable:
- Stable identifier / slug.
- Title.
- Technology.
- Subject.
- Category.
- Topic.
- Difficulty level with a documented scale.
- Estimated reading time in minutes (an estimate, not a guarantee).
- Short description or question statement.
- Prerequisites and learning objectives.
- Related questions, lessons and exercises.
- Tags/search keywords where useful.
- Content status (draft, in review, published, unpublished/deprecated).
- Author/editor and created/updated timestamps.
- References and last-reviewed date.
- Technology/framework/runtime version context where relevant.

Required fields, controlled vocabularies and relationship cardinality must be defined in the content-model design.

## Question page structure

Use the sections that apply to the question:
1. Title and the question/problem statement.
2. Short answer or orientation, where useful.
3. Learning objectives and prerequisites.
4. Conceptual explanation: what it is and why it matters.
5. Internal working, mental model or execution flow.
6. Diagram, sequence or lifecycle where it improves understanding.
7. Practical code example or implementation example.
8. Testing and validation: what to test, how to test it and why.
9. Common mistakes, misconceptions and edge cases.
10. Best practices and trade-offs.
11. Real-world use cases and operational considerations.
12. Follow-up questions with explanations or links.
13. Related topics, lessons and exercises.
14. Summary / revision notes.
15. References and version notes.

Not every question requires every section. Keep the page focused and do not pad short topics with irrelevant headings. Testing guidance should be included whenever behavior, implementation quality, accessibility, security, performance or reliability is part of the subject.

## Lesson metadata

Each lesson should eventually have:
- Stable identifier and title.
- Learning path, module and topic.
- Prerequisites.
- Learning objectives.
- Estimated study time (clearly marked as an estimate).
- Difficulty level.
- Technology and version context.
- Content status (draft, reviewed, published, deprecated).
- References and last-reviewed date.

## Technical explanations

For each significant technology or design pattern:
- Explain the problem it addresses.
- Explain how it works, not only how to call its API.
- Show a minimal example and, where useful, a realistic example.
- Describe failure modes, edge cases and operational implications.
- Compare credible alternatives and explain selection criteria.
- Distinguish standards/specifications from a particular vendor's implementation.
- Identify version-sensitive details.

## Code examples

- Keep examples focused and complete enough to understand.
- Name required language/runtime/framework versions.
- Include imports, configuration and execution instructions when needed.
- Avoid insecure defaults and hard-coded secrets.
- Explain important lines and expected output.
- Do not claim an example was executed or verified unless it was.

## Diagrams

Use diagrams for architecture, lifecycle, sequence, state, data flow and asynchronous processing when they materially improve understanding. Label boundaries, protocols, actors and failure paths. Keep diagrams consistent with accompanying text and code.

## Exercises

Every substantial exercise should define:
- Scenario and learning objective.
- Prerequisites.
- Starter context or relevant Paynex area (if applicable).
- Required behavior and constraints.
- Acceptance criteria.
- Suggested validation approach.
- Extension challenges.
- Common pitfalls (where useful).

Exercises should not require an in-platform code execution environment.

## Interview preparation

Questions should be grouped by technology, subject/topic and difficulty. Answers should include reasoning, trade-offs and realistic follow-ups, not memorized one-liners. Include coding questions only where they reinforce the lesson or interview objective.

## Authoring, review and publishing

- Content creation and editing are restricted to authorized admin roles.
- Support a draft/review/published lifecycle; exact reviewer roles remain to be decided.
- Public learners should see only published content.
- Preview drafts before publication.
- Record meaningful authoring changes and administrative actions.
- Avoid permanently deleting content that is referenced by learner progress or other content without an explicit retention/redirect policy.
- Review links, examples, diagrams, metadata and version notes before publishing.

## References and maintenance

Prefer official documentation, specifications and high-quality primary sources. Include links and the relevant version/date for material that changes. Review content when major supported versions or security guidance change.
