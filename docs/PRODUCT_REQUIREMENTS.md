---
title: Bytewise product requirements
status: Approved
version: 1.0
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise — Product Requirements

**Status:** Approved for the Java-first product scope  
**Scope:** Product definition and initial release direction

## 1. Product vision

Bytewise is a technology-learning platform that helps developers understand technologies deeply, prepare for technical interviews, and apply concepts through practical, structured learning.

The platform will grow across technology domains. Java is the first flagship course. Python, Angular, React and other technologies may be introduced after the Java learning experience and its supporting platform have been validated.

Bytewise is not limited to an interview-question bank. It combines two complementary learning modes:
1. **Question-based learning:** curated questions with deep explanations, examples, testing guidance, follow-up questions and interview preparation.
2. **Practical learning:** an ordered, hands-on learning flow with exercises and projects that help learners apply concepts in their own development environment.

## 2. Product principles

- Core educational content should be discoverable and readable without requiring an account.
- Sign-in should add personal learning capabilities, not unnecessarily gate public knowledge.
- A question should teach a concept, not merely provide a short interview answer.
- Learners should be able to move quickly between related questions and understand their progress.
- Content should be structured, version-aware, technically accurate and maintainable.
- Authoring and administration must be separate from the public learner experience and protected by roles.
- Start with Java, but design the product and content model to support additional technologies.
- Prefer open-source and cost-effective solutions where practical, without compromising security or maintainability.

## 3. Target learners

Primary audience:
- Developers learning a new technology or moving into a new engineering domain.
- Frontend and full-stack developers moving into Java, backend engineering and production systems.
- Developers who want practical understanding in addition to interview preparation.

Secondary audience:
- Engineers preparing for technical interviews.
- Self-directed learners who want structured roadmaps, plans and visible progress.

The Java course should start from beginner-level Java knowledge and progress towards advanced and production-level engineering topics.

## 4. Technology strategy and course structure

### 4.1 Initial technology

Java is the first complete course and the proving ground for the platform. The product should not be hard-coded around Java-specific entities or navigation.

Potential future technology areas include Python, Angular, React and other technologies. These are future expansion candidates, not commitments to include them in the first release.

### 4.2 Two learning modes within the Java course

**A. Question-based learning**
- A browsable, categorized collection of technical questions.
- Each question has a detailed learning page rather than a shallow question-and-answer card.
- Questions are organized by technology, subject, category and topic.
- Learners can move between questions using a persistent or readily accessible side navigation.
- The question list should expose completion state for signed-in learners.

**B. Practical learning flow**
- An ordered curriculum that takes the learner from foundations to applied engineering.
- Stages, lessons, exercises and assignments.
- Clear prerequisites, learning outcomes and estimated effort.
- Practical work is completed in the learner's own development environment.
- Selected assignments may use Paynex as the companion capstone project.

The question-based and practical tracks should reinforce each other. Where useful, questions should link to the corresponding lesson or practical exercise, and lessons should link to relevant questions.

## 5. Public learning experience (no login required)

Visitors should be able to access the core learning and discovery experience without creating an account.

Expected capabilities:
- Browse technology areas and categories.
- Explore roadmaps and learning plans.
- Browse questions and practical learning paths.
- Read full question and lesson content.
- Navigate between questions through a question side navigation.
- Search across relevant learning content.
- Browse curated resources.
- Use light and dark themes.
- View prerequisites, difficulty and estimated reading time where available.

Do not require sign-in merely to read public learning material. Clearly explain when a feature requires an account, such as saving personal progress.

## 6. Signed-in learner experience

An account adds personal features and synchronizes learner activity.

Candidate capabilities:
- Personal dashboard.
- Progress across technologies, roadmaps, plans, stages, lessons, exercises and questions, where applicable.
- Mark questions or lessons as completed and revisit their state.
- Daily activity history, a rolling 12-month activity heatmap and recent meaningful learning events.
- Bookmarks for questions, lessons and resources.
- Resume recently visited or in-progress learning.
- Personal learning plans and plan progress.
- Profile and account preferences, including theme preference.

The phrase "day stream" is interpreted as a daily activity stream/history. The MVP uses a rolling 12-month activity heatmap and the 20 most recent qualifying activity events. Streaks are deferred.

Progress must be tied to a signed-in learner. Anonymous visitors can read content, but personal progress and bookmarks should not be promised to persist across devices or sessions unless a separate design explicitly supports it.

## 7. Question discovery and navigation experience

### 7.1 Information hierarchy

The approved content discovery model uses Technology as the course root. Subject is an optional broad grouping; Topic is the canonical reusable concept; Category is a curated, ordered collection; and Question is a learning resource with one primary Topic and optional secondary Topics. Categories reference questions without duplicating their content. Category and Topic are distinct concepts, not successive mandatory hierarchy levels.

### 7.2 Category and question listing

Categories provide a way to browse a subject area and its questions. For a selected category or topic, use a question-oriented layout with a side navigation/list rather than a grid of question tiles.

The side navigation should:
- List the questions belonging to the selected context.
- Make the current question obvious.
- Allow quick navigation to another question.
- Show completion state for signed-in learners.
- Remain usable on smaller screens, with a suitable collapsible or alternate mobile treatment.
- Support a clear ordering, such as curriculum order or curated order.

The main content area displays the selected question and its full learning content. The design should avoid forcing users back to a category grid after every question.

### 7.3 Search

Search should help users find questions and learning content by relevant terms and metadata. Search scope, filtering, ranking and implementation are open design decisions. Search should not be confused with the category/roadmap navigation hierarchy.

## 8. Question content requirements

A question page should be a substantial learning resource. Depending on the topic, it should include:
1. Question title and concise problem statement.
2. Technology, subject, category and topic context.
3. Difficulty level and estimated reading/study time.
4. Prerequisites and learning objectives where useful.
5. Detailed explanation and the reasoning behind the answer.
6. Internal working, mental model or execution flow where relevant.
7. Examples, code snippets and diagrams where useful.
8. Testing or validation guidance, including what to test and why.
9. Common mistakes and misconceptions.
10. Best practices and relevant trade-offs.
11. Follow-up questions with answers or links to related questions.
12. Real-world relevance and practical application.
13. References and version context.

Not every question requires every section. Content should be appropriate to the question while maintaining a consistently high standard. Testing guidance is especially important for questions about behavior, implementation, accessibility, security and reliability.

## 9. Practical learning experience

The practical track should support:
- Learning paths and roadmaps.
- Learning Path → Stage → Lesson → Exercise, with reusable topic associations.
- Prerequisites and measurable learning outcomes.
- Theory, diagrams, code examples and exercises.
- Assignments with explicit requirements and acceptance criteria.
- Suggested validation and testing approaches.
- Extension challenges and common pitfalls.
- Links to relevant question-based content.
- Links to Paynex assignments where appropriate.

The initial flagship curriculum is Java-to-production-microservices. Candidate subject areas include:
- Java fundamentals and object-oriented programming.
- Collections, generics, exceptions, streams, concurrency and JVM fundamentals.
- Spring fundamentals, dependency injection and Spring Boot.
- REST API development.
- SQL, PostgreSQL, JDBC, JPA and Hibernate.
- Testing and maintainability.
- Microservice boundaries and distributed-system fundamentals.
- Synchronous communication and asynchronous messaging.
- Security, authentication and authorization.
- Resilience, observability, performance and operations.
- Containers, orchestration, CI/CD and deployment.
- A practical banking/payment capstone implemented in Paynex.

The detailed syllabus, ordering, duration and assignment mapping will be defined in a separate curriculum document.

## 10. Learner-facing platform capabilities

The product should provide or plan for the following connected surfaces:
- Technology catalogue.
- Categories and topic browsing.
- Roadmaps.
- Learning plans and study schedules.
- Question collections and question detail pages.
- Practical learning paths and lessons.
- Curated resources.
- Search and content discovery.
- Learner dashboard and progress.
- Bookmarks.
- Daily activity history and heatmap; streaks are deferred.
- Light and dark themes.

The exact release phase for each surface will be determined through MVP prioritization. A feature being listed here does not automatically mean it is required in the first release.

## 11. Admin content-management experience

Bytewise requires a separate, protected administration experience. It must not be available to ordinary visitors or learner accounts.

Authorized administrators should be able to:
- Create, view, edit and delete questions/topics and their content.
- Manage technologies, subjects, categories and topic associations.
- Set and update question metadata.
- Save drafts and manage content publication state.
- Preview content before publishing.
- Maintain references and version-sensitive details.
- Review content completeness and quality before publication.

### 11.1 Initial question metadata

The authoring form should support at least:
- Title.
- Technology.
- Subject.
- Category.
- Topic.
- Difficulty.
- Estimated reading time in minutes.
- Short description or question statement.
- Content body and structured sections.
- Prerequisites / related questions where relevant.
- Tags or searchable keywords, if justified.
- References.
- Content status (draft, review, published, unpublished/deprecated).
- Created/updated metadata.

The exact field names, required/optional rules and data relationships will be finalized in the content model.

### 11.2 Roles and security

- Public visitors have read access only to published public content.
- Learners can manage their own personal data, progress and bookmarks.
- Administrators can access content-management functions according to their assigned permissions.
- Authorization must be enforced server-side, not merely by hiding admin navigation in the UI.
- Administrative actions should be auditable.
- Unpublish/archive is the default and preserves learner history and references. Permanent deletion is restricted to never-published, unreferenced content under the approved content contract.

The admin area should be designed as a content-management workflow, not as a publicly accessible form or an unrestricted CRUD API.

## 12. Initial MVP direction

The MVP should prove the core learning loop and the content operations required to maintain it.

**Core candidate capabilities**
- Technology/category/topic/question content model that supports Java first and future technologies.
- Public browsing and reading without login.
- Detailed question pages with structured learning content.
- Question side navigation and related-question navigation.
- Practical Java learning path with stages, lessons and exercises.
- Search across the initial content catalogue.
- Sign-in and learner profile.
- Learner progress and completion state.
- Bookmarks.
- Basic learner dashboard and daily activity history.
- Theme selection, including dark mode.
- Admin-only question/topic management with draft and publish workflow.
- Responsive and accessible experience.

**Candidates for phased delivery after MVP validation**
- Advanced personalized study-plan generation.
- Daily challenges and randomized revision rounds.
- Advanced analytics and streak mechanics.
- Multiple administrator/editor/reviewer permission tiers.
- Rich media and advanced content authoring.
- Additional technology courses such as Python, Angular and React.
- AI tutoring, subscriptions, social features and other expansion ideas.

The Java-first MVP boundary is approved. Screen-level behavior and acceptance criteria are defined in the approved MVP UX specification.

### 12.1 Approved delivery sequence

The first usable release is delivered in deliberate slices so the public and authenticated learner experience can be validated before building the application data layer:

- **M1/M1.1 — Public foundation:** public Java question experience, shared shell, discovery/search over available published content and theme behavior.
- **M2 — Public and authenticated learner experience:** complete the public/private learner-facing UI, integrate Supabase Auth, protect learner routes, and provide the dashboard plus a basic identity-backed profile. Learning content and any illustrative learner state remain typed, validated mock data behind repository contracts. M2 does not create application tables, Drizzle schema or migrations.
- **M3 — Persistent application data:** implement the approved PostgreSQL/Drizzle persistence model and replace mock content/learner-state adapters with database-backed repositories. Persist bookmarks, completion, activity and progress only in this phase.
- **M4 — Administration and publishing:** implement the protected authoring, preview, revision and publishing workflow.

This sequence does not change the approved technology decisions. Supabase Auth is used in M2; the local Supabase CLI stack supplies the development services needed to exercise it. Its supporting local PostgreSQL service is not the same as creating Bytewise application tables. Do not access or modify Supabase-managed Auth tables directly. The application schema and migrations remain deferred to M3.

## 13. Explicit exclusions for the initial release

- Browser-based code editor.
- Running arbitrary learner-submitted code.
- Multi-language execution sandbox.
- Real-time collaboration or social feed.
- Paid subscriptions, billing and marketplace.
- Native mobile applications.
- AI tutor or generated answers as a core dependency.

These may be reconsidered through explicit product decisions, not added implicitly.

## 14. Product quality attributes

- Beginner-friendly clarity without sacrificing technical correctness.
- Accessible navigation, semantic content and readable code.
- Responsive layouts for desktop, tablet and mobile.
- Good performance for content-heavy pages and question navigation.
- Secure authentication, authorization and safe learner-data handling.
- Reliable progress and bookmark persistence.
- Content versioning, review and maintainability.
- Observable and testable application behavior.
- Affordable development and operation; prefer open-source/free components where feasible.
- Avoid vendor lock-in when the cost of avoiding it is reasonable.

## 15. Relationship with Paynex

Paynex is a separate application and repository. It serves as the practical project for exercises on APIs, persistence, transactions, messaging, security, consistency, observability and deployment.

Bytewise owns the curriculum, explanations, question content, learner experience and assignment definitions. Paynex owns its own code, domain model, APIs, persistence, infrastructure and delivery lifecycle.

Any connection between a Bytewise assignment and Paynex should use a documented, stable reference rather than tightly coupling the two products.

## 16. Success measures to define

Potential measures include:
- Learners who start and complete a learning path.
- Question and lesson completion rates.
- Return visits and meaningful learning activity.
- Search success (users finding and opening relevant content).
- Bookmark usage and return-to-content behavior.
- Content quality and freshness, including review coverage.
- Admin publishing throughput and content defect rate.

Targets and event definitions should be specified before implementation and should avoid collecting unnecessary personal data.

## 17. Product decisions and remaining work

The Java-first product boundary, public versus signed-in capabilities, learner progress/activity rules, study-plan scope, search scope, admin role model, UX behavior, metadata minimums and editorial expectations are approved in the linked source-of-truth documents.

The detailed Java syllabus and release sequencing remain in the [Java flagship curriculum](curriculum/java-flagship-curriculum.md). Technical choices such as database implementation, hosting, theme persistence mechanism and content serialization are handled by architecture and technology decisions, not by this product requirements document.

## 18. Reference product: InterviewLane

Bytewise uses [InterviewLane](https://interviewlane.com/) and its public repository
(https://github.com/The-Atul-Sharma/InterviewLane) as product and experience references.
The intent is to learn from its information architecture and learning/practice flows,
not to copy its source code, visual design, brand or frontend-interview-specific content.

Reference areas that inform Bytewise:
- Categories and question collections.
- Detailed question pages with explanations and follow-ups.
- Roadmaps and study plans.
- Daily challenges and revision.
- Dashboard, progress history and bookmarks.
- Search and curated resources.
- Content administration.

Bytewise-specific adaptation:
- Support multiple technology domains, starting with Java.
- Combine question-based learning with a separate practical curriculum.
- Use a question side navigation/list for rapid movement between questions instead of a tile grid.
- Keep public learning content accessible without login.
- Provide personal progress and bookmarks after login.
- Provide a separate role-protected admin content-management experience.
- Treat question content as a deep learning resource, not just a short interview answer.
