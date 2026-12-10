---
title: Bytewise Java flagship curriculum
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise Java flagship curriculum

## 1. Purpose and status

This document proposes the first end-to-end Java curriculum for Bytewise. It connects the question-led learning experience with a practical, ordered learning path and defines where the separate Paynex capstone can reinforce the material.

The intended progression is from beginner Java knowledge to the ability to design, build, test and operate a production-minded backend application using Java and Spring Boot.

**Status:** Proposed for curriculum review. This is a course map, not a fixed calendar or a commitment that every topic ships in the first MVP.

The curriculum must remain suitable for a learner who has strong general software-development experience but is new to Java. It should not assume prior Java or Spring knowledge.

## 2. Learning outcomes

By the end of the full path, a learner should be able to:

1. Read, write, debug and explain modern Java code.
2. Apply object-oriented design, interfaces, composition, generics and collections appropriately.
3. Understand exceptions, streams, functional interfaces, concurrency and JVM fundamentals.
4. Build maintainable applications using Maven or an equivalent build lifecycle.
5. Write meaningful unit, integration and API tests.
6. Design relational schemas and work with SQL, JDBC, JPA and Hibernate.
7. Build REST APIs using Spring Boot, with validation, error handling and API documentation.
8. Apply authentication, authorization and secure coding practices.
9. Reason about transactions, consistency, idempotency and concurrency.
10. Explain when modular monoliths, service boundaries and asynchronous messaging are justified.
11. Build resilient, observable and maintainable backend workflows.
12. Containerize, automate, configure and deploy an application through a repeatable pipeline.
13. Apply these concepts to a safely simulated banking/payment domain in Paynex.

## 3. Curriculum structure

The course is divided into progressive stages. Each stage should contain lessons, practical exercises, assessment questions and links to deeper question-led content.

| Stage | Focus | Exit capability |
|---|---|---|
| 0 | Developer setup and Java orientation | Run, build and debug a basic Java program |
| 1 | Java language foundations | Write small programs using core language constructs |
| 2 | Object-oriented programming and design | Model behavior with classes, interfaces and composition |
| 3 | Core Java APIs and data handling | Use collections, generics, exceptions and common APIs safely |
| 4 | Modern Java and functional programming | Use lambdas, streams, optionals and modern language features appropriately |
| 5 | Concurrency and JVM foundations | Explain threads, synchronization, memory and runtime behavior |
| 6 | Build tooling and engineering quality | Build repeatable projects and write automated tests |
| 7 | SQL and persistence foundations | Model relational data and perform safe database operations |
| 8 | Spring fundamentals and Spring Boot | Build a structured backend application |
| 9 | REST API engineering | Deliver validated, documented and testable APIs |
| 10 | Persistence with JDBC, JPA and Hibernate | Understand persistence choices, transactions and query behavior |
| 11 | Security and application correctness | Protect endpoints and enforce business rules |
| 12 | Distributed systems and messaging | Reason about service communication, events and eventual consistency |
| 13 | Resilience, observability and performance | Diagnose failures and improve runtime behavior |
| 14 | Containers, CI/CD and deployment | Build and operate a repeatable application delivery workflow |
| 15 | Paynex capstone integration | Apply the complete learning path to a simulated financial domain |

The stages are a proposed sequence. Some subjects recur at increasing depth; for example, testing begins with simple unit tests and develops into integration, contract and end-to-end strategies.

## 4. Detailed stage outline

### Stage 0 — Developer setup and Java orientation

**Topics**
- What Java is: language, compiler, bytecode and JVM.
- JDK versus JRE versus JVM; modern JDK distribution choices.
- Install and verify a supported JDK.
- IDE/editor setup and command-line compilation.
- Source files, packages, class names and the entry point.
- Compile-time errors versus runtime errors.
- First program and basic debugging.

**Practical work**
- Install a JDK and verify `java` and `javac`.
- Compile and run a small program from the terminal and IDE.
- Inspect a simple project structure.
- Diagnose a deliberate compile error.

**Exit criteria**
- Learner can explain the compile/run path and create a working Java project.

**Question-led coverage**
- What is the difference between JDK, JRE and JVM?
- How does Java source become executable bytecode?
- What happens when a Java application starts?
- Why can Java run on different operating systems?

### Stage 1 — Java language foundations

**Topics**
- Variables, primitive types and reference types.
- Type conversion, casting and numeric behavior.
- Operators and expressions.
- Conditional statements and loops.
- Methods, parameters, return values and overloading.
- Scope, lifetime and pass-by-value semantics.
- Arrays and strings.
- Basic input/output.
- Debugging, stack traces and simple algorithmic reasoning.

**Practical work**
- Calculator and input-validation exercises.
- String and array processing tasks.
- Small command-line application with multiple methods.
- Boundary-case tests for numeric and string inputs.

**Exit criteria**
- Learner can break a problem into methods and implement it with appropriate types and control flow.

**Question-led coverage**
- Primitive versus reference types.
- Is Java pass-by-value or pass-by-reference?
- String immutability and the string pool.
- `==` versus `equals()`.
- Method overloading and method signatures.
- `static` versus instance members.

### Stage 2 — Object-oriented programming and design

**Topics**
- Classes, objects, fields, methods and constructors.
- Encapsulation and access modifiers.
- Inheritance and composition.
- Polymorphism and dynamic dispatch.
- Abstract classes and interfaces.
- Overriding versus overloading.
- `this`, `super`, `final` and `static`.
- Records and enums where appropriate.
- Packages and visibility.
- SOLID principles, cohesion, coupling and dependency inversion.
- Basic UML/class relationship reading.

**Practical work**
- Model a simple account/customer domain using plain Java objects.
- Refactor inheritance-heavy code toward composition where appropriate.
- Define interfaces and multiple implementations.
- Write tests for business behavior independently of frameworks.

**Exit criteria**
- Learner can design a small object model, explain trade-offs and avoid unnecessary inheritance.

**Question-led coverage**
- Interface versus abstract class.
- Encapsulation versus abstraction.
- Composition versus inheritance.
- Compile-time versus runtime polymorphism.
- Why favor composition over inheritance?
- Explain SOLID with practical examples.
- What makes a class immutable?

### Stage 3 — Core Java APIs and data handling

**Topics**
- Collections hierarchy and use cases.
- List, Set, Map and Queue abstractions.
- ArrayList versus LinkedList.
- HashMap internals at an appropriate depth.
- equals/hashCode contract.
- Iteration, iterators and fail-fast behavior.
- Generics, bounded types and wildcards.
- Comparable and Comparator.
- Exception hierarchy and custom exceptions.
- try-with-resources.
- Date/time API.
- BigDecimal and precise decimal arithmetic.
- Basic file and stream I/O.

**Practical work**
- Build an in-memory account registry and transaction lookup.
- Choose collection types based on access patterns.
- Implement sorting/filtering and duplicate detection.
- Model monetary values using BigDecimal with explicit scale/rounding policy.
- Parse and validate input files.

**Exit criteria**
- Learner can select standard library types intentionally and handle data/errors safely.

**Question-led coverage**
- How does HashMap work and handle collisions?
- HashMap versus ConcurrentHashMap.
- ArrayList versus LinkedList.
- Why must equals and hashCode be consistent?
- Checked versus unchecked exceptions.
- When should exceptions not be used for control flow?
- Why is BigDecimal preferred over floating point for money?

### Stage 4 — Modern Java and functional programming

**Topics**
- Functional interfaces and lambda expressions.
- Method references.
- Stream pipeline: source, intermediate and terminal operations.
- Lazy evaluation and short-circuiting.
- map, flatMap, filter, reduce and collectors.
- Optional and null-handling trade-offs.
- Immutability and side-effect control.
- Modern Java language features, including records, switch expressions and pattern matching as supported by the chosen JDK baseline.
- Sequencing and compatibility awareness.

**Practical work**
- Transform transaction collections using streams.
- Group and summarize transactions by account, date or type.
- Refactor imperative code and compare readability/performance.
- Use Optional only at appropriate API boundaries.

**Exit criteria**
- Learner can read and write functional-style Java without forcing streams into every problem.

**Question-led coverage**
- Stream versus Collection.
- map versus flatMap.
- Intermediate versus terminal operations.
- findFirst versus findAny.
- When should Optional be used or avoided?
- Can a stream be reused?
- What are the risks of parallel streams?

### Stage 5 — Concurrency and JVM foundations

**Topics**
- Process versus thread.
- Thread lifecycle and task execution.
- Runnable, Callable, Future and ExecutorService.
- Race conditions, visibility and atomicity.
- synchronized, volatile, locks and atomic classes.
- Deadlocks and thread safety.
- Concurrent collections.
- CompletableFuture fundamentals.
- Heap, stack, metaspace and garbage collection concepts.
- Class loading and runtime memory model at an introductory level.
- Profiling and diagnosing basic memory/CPU issues.

**Practical work**
- Simulate concurrent account operations in an isolated exercise.
- Reproduce a race condition and fix it.
- Use an executor instead of creating unbounded threads.
- Compose asynchronous tasks and handle failures.
- Inspect a simple heap/thread diagnostic.

**Exit criteria**
- Learner can identify basic concurrency hazards and choose safer primitives for a bounded problem.

**Question-led coverage**
- Thread versus process.
- synchronized versus volatile.
- What is a race condition?
- What is a deadlock and how can it be avoided?
- How does ConcurrentHashMap differ from HashMap?
- Heap versus stack.
- How does garbage collection work at a high level?
- Future versus CompletableFuture.

### Stage 6 — Build tooling and engineering quality

**Topics**
- Maven project structure and lifecycle.
- Dependencies, scopes and transitive dependencies.
- Plugins, profiles and reproducible builds.
- Gradle concepts as a comparison, not necessarily a second required build system.
- Environment configuration and secrets hygiene.
- Logging fundamentals and structured logs.
- Unit testing with JUnit.
- Assertions, test fixtures and test naming.
- Mockito and test doubles.
- Test boundaries: unit versus integration.
- Static analysis, formatting and dependency hygiene.

**Practical work**
- Create a Maven-based Java project with clear package boundaries.
- Add JUnit tests for core business logic.
- Mock external collaborators where appropriate.
- Configure repeatable test/build commands.
- Introduce a failing test and debug it.

**Exit criteria**
- Learner can build and test a Java project from a clean checkout using documented commands.

**Question-led coverage**
- Maven lifecycle phases.
- Dependency scope and transitive dependencies.
- Unit versus integration tests.
- Mock versus stub versus fake.
- What should and should not be mocked?
- How do you test exceptions?
- What makes a test deterministic?

### Stage 7 — SQL and persistence foundations

**Topics**
- Relational modeling, tables, keys and constraints.
- Normalization and relationship cardinality.
- SQL SELECT, INSERT, UPDATE and DELETE.
- Joins, grouping, aggregation and subqueries.
- Indexes and query plans.
- Transactions and ACID.
- Isolation levels and locking concepts.
- Connection management and connection pools.
- JDBC connections, statements, prepared statements and result sets.
- SQL injection and parameterized queries.
- Database migrations and schema evolution.

**Practical work**
- Model customers, accounts and transaction records in a relational database.
- Write queries for balances/history in a deliberately simplified exercise.
- Use JDBC with prepared statements.
- Demonstrate transaction commit/rollback.
- Inspect a query plan and add an appropriate index.

**Exit criteria**
- Learner can explain the database interaction lifecycle and write safe, understandable SQL.

**Question-led coverage**
- Primary key versus unique key.
- Inner join versus left join.
- What is an index and what are its trade-offs?
- ACID properties.
- Transaction isolation levels.
- JDBC Statement versus PreparedStatement.
- What is connection pooling?
- How does SQL injection occur?

### Stage 8 — Spring fundamentals and Spring Boot

**Topics**
- Why Spring exists and what problems it addresses.
- Inversion of Control and Dependency Injection.
- ApplicationContext and bean lifecycle.
- Component scanning and configuration.
- Stereotype annotations and bean registration.
- Constructor injection and dependency boundaries.
- Configuration properties and profiles.
- Spring Boot auto-configuration and starters.
- Application startup and configuration precedence.
- Layering and package/module organization.
- Dependency management and supported version compatibility.

**Practical work**
- Convert a plain Java service into a Spring-managed application.
- Configure beans using constructor injection.
- Externalize configuration.
- Build a small Spring Boot application with a health endpoint.
- Test application-context wiring.

**Exit criteria**
- Learner can explain how Spring creates and wires application objects and can structure a small Boot application.

**Question-led coverage**
- What is IoC and DI?
- BeanFactory versus ApplicationContext.
- What is a Spring bean lifecycle?
- @Component versus @Service versus @Repository.
- Constructor injection versus field injection.
- How does Spring Boot auto-configuration work?
- What are Spring profiles?

### Stage 9 — REST API engineering

**Topics**
- Resource-oriented API design.
- HTTP methods, status codes and headers.
- Request/response DTOs and domain models.
- Controllers, services and repositories.
- Validation and binding.
- Centralized exception handling and consistent error responses.
- Pagination, filtering and sorting.
- API versioning and backward compatibility.
- OpenAPI documentation.
- Idempotent HTTP operations and safe retries.
- Integration testing of web endpoints.

**Practical work**
- Build a CRUD API for a non-financial practice domain first.
- Add validation and centralized error handling.
- Add pagination and sorting.
- Document endpoints with OpenAPI.
- Test success, validation, not-found and conflict responses.

**Exit criteria**
- Learner can design and test a predictable REST API with clear contracts.

**Question-led coverage**
- PUT versus PATCH.
- POST versus PUT idempotency.
- Common HTTP status-code choices.
- DTO versus entity.
- How does validation work in Spring?
- ControllerAdvice and exception handling.
- Offset versus cursor pagination.
- How should APIs evolve without breaking clients?

### Stage 10 — Persistence with JDBC, JPA and Hibernate

**Topics**
- JDBC revisited and abstraction trade-offs.
- ORM concepts and object-relational impedance mismatch.
- JPA specification versus Hibernate implementation.
- Entity lifecycle and persistence context.
- Entity mapping and relationships.
- Fetch types and N+1 query problem.
- Cascades and orphan removal.
- JPQL and native queries.
- Dirty checking and flush behavior.
- Transaction boundaries and propagation.
- Optimistic and pessimistic locking.
- Repository abstractions.
- Database migrations and test database strategy.

**Practical work**
- Persist the practice domain using JPA/Hibernate.
- Compare a JDBC query with an ORM-based implementation.
- Detect and fix an N+1 query.
- Add transaction boundaries and rollback tests.
- Reproduce and handle a concurrent-update conflict.

**Exit criteria**
- Learner can explain what the ORM is doing and recognize when direct SQL or JDBC may be more appropriate.

**Question-led coverage**
- JPA versus Hibernate.
- Entity states: transient, managed, detached and removed.
- Lazy versus eager loading.
- What is the N+1 problem?
- save versus saveAndFlush.
- @Transactional behavior and proxy limitations.
- Optimistic versus pessimistic locking.
- First-level versus second-level cache.

### Stage 11 — Security and application correctness

**Topics**
- Security principles and threat modeling basics.
- Authentication versus authorization.
- Password hashing and credential handling.
- Session and token-based authentication concepts.
- Spring Security filter chain.
- Roles, authorities and method/route protection.
- Input validation and output encoding.
- CORS and CSRF concepts.
- Secrets and configuration management.
- Least privilege and service-to-service identity.
- Audit logging and sensitive-data handling.
- Secure error responses and dependency updates.

**Practical work**
- Secure selected API routes.
- Implement role-based authorization.
- Add negative tests for unauthenticated and unauthorized requests.
- Store configuration outside source control.
- Review logs for accidental sensitive-data exposure.

**Exit criteria**
- Learner can describe and test a basic security boundary rather than relying on frontend visibility.

**Question-led coverage**
- Authentication versus authorization.
- How does Spring Security filter chain work?
- Role versus authority.
- JWT trade-offs and validation.
- CORS versus CSRF.
- Why hash passwords instead of encrypting them?
- Why is authorization required on the server?

### Stage 12 — Distributed systems and messaging

**Topics**
- Modular monolith versus microservices.
- Domain boundaries and bounded contexts.
- Synchronous HTTP communication and failure modes.
- Message brokers and asynchronous event handling.
- Event schema and compatibility.
- At-least-once delivery and duplicate messages.
- Idempotent consumers.
- Retry, timeout, backoff and dead-letter handling.
- Transactional outbox pattern.
- Sagas and compensating actions.
- Eventual consistency and read projections.
- Service discovery and configuration concepts.
- Avoiding distributed monoliths and premature service splitting.

**Practical work**
- Begin with a modular monolith and explicit module boundaries.
- Add an asynchronous notification workflow.
- Demonstrate duplicate event delivery and idempotent handling.
- Add an outbox-based publication exercise only after transactional fundamentals are understood.
- Model a failure and recovery path.

**Exit criteria**
- Learner can explain why and when asynchronous communication is useful and reason about duplicate delivery and partial failure.

**Question-led coverage**
- Monolith versus microservices.
- Synchronous versus asynchronous communication.
- What is eventual consistency?
- At-most-once versus at-least-once delivery.
- Why must consumers be idempotent?
- What problem does the transactional outbox solve?
- What is a saga?
- Retry versus compensation.

### Stage 13 — Resilience, observability and performance

**Topics**
- Timeouts, retries, exponential backoff and jitter.
- Circuit breakers and bulkheads.
- Rate limiting and backpressure concepts.
- Health, readiness and liveness.
- Structured logs and correlation/trace identifiers.
- Metrics, traces and service-level indicators.
- Distributed tracing fundamentals.
- JVM/application profiling.
- Database query performance and connection pool monitoring.
- Cache fundamentals and invalidation risks.
- Capacity, bottleneck and load-testing basics.
- Incident diagnosis and runbooks.

**Practical work**
- Introduce a controlled downstream failure and observe recovery behavior.
- Add request correlation across service boundaries.
- Add health checks and useful metrics.
- Profile a deliberately inefficient query or code path.
- Write a short incident investigation and remediation note.

**Exit criteria**
- Learner can explain how to detect, diagnose and mitigate common application failures.

**Question-led coverage**
- Liveness versus readiness.
- Why can retries amplify an outage?
- What is a circuit breaker?
- Logs versus metrics versus traces.
- What is a correlation ID?
- How do you find a slow SQL query?
- What are cache invalidation trade-offs?

### Stage 14 — Containers, CI/CD and deployment

**Topics**
- Docker images, containers, layers and registries.
- Dockerfile fundamentals and multi-stage builds.
- Container security and non-root execution.
- Docker Compose for local multi-service development.
- Environment configuration and secret injection.
- CI pipeline stages: build, test, static analysis and image validation.
- Artifact versioning and immutable image tags.
- CD, environment promotion and approval gates.
- Deployment strategies and rollback.
- Database migration safety.
- Backups and recovery fundamentals.
- Kubernetes concepts as an advanced extension, not a prerequisite for the first production-minded application.

**Practical work**
- Containerize the Spring Boot application.
- Run the app and required dependencies locally with Docker Compose.
- Build and test in CI.
- Publish or retain a versioned image artifact in a controlled pipeline.
- Document deployment, health verification and rollback steps.

**Exit criteria**
- Learner can reproduce a tested application environment and explain how a change moves safely from commit to deployment.

**Question-led coverage**
- Image versus container.
- Docker layer caching.
- Multi-stage Docker builds.
- Docker Compose use cases.
- CI versus CD.
- Why immutable image tags?
- Readiness checks and graceful shutdown.
- How should database migrations be deployed safely?

### Stage 15 — Paynex capstone integration

Paynex is a separate educational simulation. It must never connect to real funds, real payment rails, real card data or real customer credentials, and must not claim production banking or regulatory compliance.

The capstone should apply concepts progressively rather than asking learners to build a large microservices system before they understand the underlying Java, persistence and transaction concepts.

**Proposed capstone milestones**

| Milestone | Paynex learning outcome | Bytewise prerequisite |
|---|---|---|
| P0 — Domain orientation | Understand synthetic customers, accounts, transfers and financial invariants | OOP, modeling, collections |
| P1 — Core application | Implement a modular Java application with clear domain/service boundaries | Java, OOP, testing |
| P2 — Persistence | Persist domain data with relational constraints and transactions | SQL, JDBC, JPA |
| P3 — API layer | Expose validated REST endpoints and consistent error contracts | Spring Boot, REST |
| P4 — Financial correctness | Model exact money, balanced records, idempotency and concurrency safeguards | BigDecimal, transactions, locking, tests |
| P5 — Security | Protect APIs and enforce server-side permissions | Spring Security |
| P6 — Asynchronous workflows | Add notifications/events with duplicate handling and recovery | Messaging, outbox, idempotent consumers |
| P7 — Operability | Add logs, metrics, health checks and resilience | Observability, resilience |
| P8 — Delivery | Containerize, automate CI and document deployment/rollback | Docker, CI/CD |

Milestones and service boundaries are intentionally provisional. Start with a modular monolith unless a specific learning objective justifies extracting a service. The capstone is not a reason to introduce distributed complexity prematurely.

The Paynex repository remains authoritative for its domain model, invariants, architecture and technical decisions. Bytewise should link to those documents rather than duplicate them.

## 5. Question-led learning track

Question-led content is not a second, unrelated syllabus. It reinforces the practical curriculum and provides an interview-oriented route through the same concepts.

### 5.1 Organization

Use the approved taxonomy definitions:

- Technology: Java.
- Subject: optional broad grouping, not a required hierarchy level.
- Topic: canonical concept being taught.
- Category: curated ordered question collection.
- Question: one rich learning resource with one primary topic and optional secondary topics.

Suggested Java categories (curated collections):

1. Java Basics
2. Object-Oriented Programming
3. Core Java and Collections
4. Exceptions and Generics
5. Modern Java and Streams
6. Concurrency and JVM
7. Build Tools and Testing
8. SQL and JDBC
9. Spring Core and Spring Boot
10. REST API Development
11. JPA and Hibernate
12. Spring Security
13. Transactions and Data Integrity
14. Microservices and Messaging
15. Resilience and Observability
16. Docker and CI/CD

These categories may overlap intentionally. A question can appear in multiple collections without duplicating its content.

### 5.2 Representative question coverage by topic

| Topic | Representative questions |
|---|---|
| Java runtime | JDK/JRE/JVM; compilation and bytecode; class loading |
| Types and semantics | Primitive/reference types; pass-by-value; String immutability |
| OOP | Encapsulation; abstraction; inheritance/composition; polymorphism |
| Object contracts | equals/hashCode; immutability; records |
| Collections | List/Set/Map; HashMap internals; ConcurrentHashMap |
| Generics | Bounds; wildcards; type erasure |
| Exceptions | Checked/unchecked; custom exceptions; exception propagation |
| Functional Java | Lambdas; functional interfaces; map/flatMap; Optional |
| Concurrency | Thread safety; synchronization; volatile; deadlocks; executors |
| JVM | Heap/stack; garbage collection; memory diagnostics |
| Build/test | Maven lifecycle; JUnit; Mockito; unit/integration testing |
| SQL/JDBC | ACID; isolation; indexes; PreparedStatement; connection pools |
| Spring core | IoC; DI; bean lifecycle; auto-configuration |
| REST | HTTP methods; status codes; DTOs; validation; pagination |
| Persistence | JPA/Hibernate; entity lifecycle; N+1; locking; transactions |
| Security | Filter chain; JWT; roles/authorities; CORS/CSRF |
| Distributed systems | Idempotency; outbox; saga; eventual consistency |
| Operations | Retries; circuit breaker; observability; Docker; CI/CD |

Each representative question should be authored as a complete learning page, not just a short answer. The content standard applies: clear explanation, mental model, examples, testing/validation where relevant, common mistakes, best practices, follow-ups, real-world relevance and version context.

### 5.3 Difficulty progression

Use difficulty as an indication of expected reasoning, not as a proxy for content length:

- **Beginner:** identify, define, explain and apply a concept in a small example.
- **Intermediate:** compare alternatives, trace behavior, debug issues and apply concepts in a realistic feature.
- **Advanced:** reason about performance, concurrency, failure modes, trade-offs and production constraints.

A question may have a beginner explanation and advanced follow-ups. Do not force every concept into exactly one difficulty band.

## 6. Practical learning lesson template

Each lesson should define:

- Stage, module and canonical topic references.
- Title and short purpose.
- Learner level and prerequisites.
- Measurable learning outcomes.
- Estimated effort, distinguishing reading time from hands-on time.
- Concept explanation and mental model.
- Worked example(s).
- Testing or validation approach.
- Common mistakes and debugging guidance.
- Exercise(s) with explicit requirements and acceptance criteria.
- Extension challenge where useful.
- Related question pages.
- Paynex milestone link, if applicable.
- References and applicable Java/Spring/database/tool versions.

An exercise should be independently understandable and testable. Include expected behavior, constraints, edge cases and a suggested validation strategy. Do not require Paynex for every early Java exercise.

## 7. Assessment and completion model

Proposed assessment types:

- Knowledge checks: short questions that verify understanding.
- Code reading: predict output or identify behavior.
- Debugging: diagnose and correct a broken example.
- Implementation exercises: build a small, bounded feature.
- Design reasoning: explain a trade-off or choose an appropriate abstraction.
- Capstone acceptance: demonstrate a Paynex milestone against explicit criteria.

Completion should be explicit and meaningful. Merely opening a question or lesson must not count as mastery. The product-level rules for completion, retries and assessment scoring remain subject to the learner-progress design.

## 8. Course sequencing and workload

This document defines sequence, not calendar duration.

Do not publish a fixed number of weeks or hours until:
- the depth of each lesson and exercise is estimated;
- prerequisite relationships are checked;
- the expected learner profile is confirmed;
- the amount of Paynex work per milestone is known;
- review and practice time are included, not just reading time.

When scheduling is designed, distinguish estimated reading time, guided practice time and independent project time. A learner should be able to follow the path at a self-paced speed.

## 9. Content quality and technical versioning

- Start with a supported modern Java LTS baseline selected in a separate technology decision.
- Pin Java, Spring Boot, Maven, database and major library versions in runnable examples.
- Do not mix incompatible versions in a single lesson without clearly explaining the migration.
- Prefer official Java, Spring, Maven, JUnit and database documentation as primary references.
- Review security, concurrency, persistence and financial-correctness content especially carefully.
- Label simplified examples and state what must change before production use.
- Avoid teaching microservices, distributed transactions or Kubernetes as default solutions to simple problems.
- Keep Paynex financial examples synthetic and educational.

## 10. Dependencies and open decisions

Before this curriculum is approved, resolve or explicitly defer:

1. The target learner baseline: absolute programming beginner or developer new to Java. This proposal assumes a developer with general programming experience who is new to Java.
2. The exact JDK LTS baseline and supported language features.
3. Whether Maven is the single required build tool, with Gradle as optional comparison.
4. The database and version used for SQL/JDBC/JPA exercises.
5. The Spring Boot baseline and compatibility matrix.
6. Whether Java certification-style questions are in scope or whether the focus remains practical engineering and interviews.
7. Which stages and lessons are MVP versus later advanced material.
8. How much of Paynex is required for course completion.
9. Whether the learner can choose a question-led route independently or is guided through the practical path.
10. Estimated course workload and optional weekly plans.
11. Assessment and completion rules.
12. Whether Kubernetes remains an optional advanced extension.

## 11. Approval gates

This curriculum can be approved in stages:

- **Curriculum structure:** stage order, learning outcomes and beginner-to-production progression.
- **Question map:** categories, topics, representative questions and cross-links.
- **Practical path:** lessons, exercises, prerequisites and exit criteria.
- **Paynex integration:** milestones, dependencies and simulation safety.
- **Release scope:** MVP lessons/questions versus later expansion.
- **Workload:** estimates and optional schedule after content depth is known.

Approval of this curriculum does not approve application implementation. Content contracts, technology decisions, engineering standards, data/API design and implementation readiness remain separate gates.

## 12. Related documents

- [Product requirements](../PRODUCT_REQUIREMENTS.md)
- [Learning content standards](../CONTENT_STANDARDS.md)
- [Content taxonomy and relationships](../design/content-taxonomy-and-relationships.md)
- [Content data contract](../design/content-data-contract.md)
- [Information architecture and user journeys](../design/information-architecture-and-user-journeys.md)
- Paynex [product requirements](https://github.com/jaspreetsingh2701-cloud/paynex/blob/main/docs/PRODUCT_REQUIREMENTS.md)
- Paynex [domain model](https://github.com/jaspreetsingh2701-cloud/paynex/blob/main/docs/DOMAIN_MODEL.md)
