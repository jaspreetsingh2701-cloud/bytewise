# Bytewise — Product Requirements (Draft)

**Status:** Draft for review  
**Scope:** Initial product discovery and MVP definition

## 1. Product vision

Help software engineers learn engineering concepts in a deliberate sequence, understand why technologies and patterns exist, and apply those ideas in realistic projects.

## 2. Target learners

Initial audience:
- Developers moving into Java and backend engineering.
- Frontend or full-stack developers learning Spring and distributed systems.
- Engineers preparing for practical technical interviews.
- Self-directed learners who need a structured curriculum and visible progress.

The initial content should assume beginner-level Java and Spring knowledge, while allowing the overall material to progress to advanced topics.

## 3. Core learning experience

A learner should be able to:
1. Browse a learning path and understand prerequisites and outcomes.
2. Follow ordered modules and lessons.
3. Read explanations with diagrams, code examples, comparisons, and real-world context.
4. Complete exercises and assignments outside the platform's runtime.
5. Answer quizzes or knowledge checks where appropriate.
6. Study interview questions, answers, and follow-ups.
7. Bookmark material and track lesson/path progress.
8. Return to a daily or weekly learning plan.

## 4. Initial content programme

The first flagship path is a Java-to-production-microservices curriculum:
- Java fundamentals and object-oriented programming.
- Collections, generics, exceptions, streams, concurrency, JVM fundamentals.
- Spring fundamentals and dependency injection.
- Spring Boot and API development.
- SQL, PostgreSQL, JDBC, JPA, and Hibernate.
- Testing and maintainability.
- Microservices boundaries and distributed-system fundamentals.
- Synchronous communication and asynchronous messaging.
- Security, authentication, authorization, and service-to-service security.
- Resilience, observability, performance, and operations.
- Containers, orchestration, CI/CD, and deployment.
- A practical banking/payment capstone implemented in Paynex.

The detailed syllabus, duration, and ordering belong in a separate curriculum document after review.

## 5. Standard lesson structure

Use the sections that apply to the topic:
1. Learning objectives and prerequisites.
2. What it is.
3. Why it exists / the problem it solves.
4. Mental model and internal working.
5. Diagram or execution flow.
6. Practical code example.
7. Alternatives and comparison.
8. Real-world use cases.
9. Common mistakes and edge cases.
10. Best practices and operational concerns.
11. Exercises or assignment.
12. Interview questions and follow-ups.
13. Summary and revision notes.
14. References and version notes.

Do not force every section into a trivial lesson. Preserve accuracy and learner focus.

## 6. MVP capability candidates

- Learning paths, modules, topics, and lessons.
- Lesson content rendering (text, code, diagrams, references).
- Exercise and assignment descriptions.
- Knowledge checks / quizzes (exact format to be decided).
- Learner accounts and basic profile.
- Progress tracking.
- Bookmarks.
- Search and basic content discovery.
- Responsive and accessible learner experience.
- Basic content authoring workflow (editorial workflow to be decided).

## 7. Explicit initial exclusions

- Browser-based code editor.
- Running arbitrary learner-submitted code.
- Multi-language execution sandbox.
- Real-time collaboration or social feed.
- Paid subscriptions, billing, and marketplace.
- Native mobile applications.
- AI tutor or generated answers as a core dependency.

These may be reconsidered through explicit product decisions, not added implicitly.

## 8. Product quality attributes

- Beginner-friendly clarity without sacrificing technical correctness.
- Accessible navigation and readable content.
- Responsive performance on common devices and networks.
- Secure authentication and safe handling of learner data.
- Content versioning and maintainability.
- Observable and testable application behavior.
- Affordable development and operation; prefer open-source/free components where feasible.
- Avoid vendor lock-in when the cost of avoiding it is reasonable.

## 9. Relationship with Paynex

Paynex is a separate application and repository. It serves as the practical project for exercises on APIs, persistence, transactions, messaging, security, consistency, observability, and deployment. Bytewise should define exercises and expected outcomes; Paynex should own its own code, domain model, and technical decisions.

## 10. Open questions

- Which learner roles and account capabilities are needed for MVP?
- Is the initial platform single-author, or does it need multiple authors and review/publish states?
- Which content representation best supports rich lessons and version control?
- What is the minimum viable assessment model?
- Should progress be tracked at lesson, exercise, module, and path levels?
- What search capability is sufficient for the first release?
- What hosting and identity options meet the cost, privacy, and licensing goals?
