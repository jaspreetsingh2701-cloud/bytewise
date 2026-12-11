---
title: Java flagship question inventory
status: Draft
version: 0.1
last_updated: 2026-12-11
source_of_truth: true
curriculum: java-flagship
---

# Java flagship question inventory

## Purpose and status

This is the master question inventory for the proposed 16-stage Java flagship curriculum. It makes question coverage visible across the complete learning path and gives each question a stable identifier for future content and UI integration.

**This is an inventory, not 117 completed learning pages.** The 17 Stage 0–1 questions already have short-answer editorial drafts in [Stages 0–1 question bank](stages-0-1-question-bank.md). The questions added for Stages 2–15 are question statements only. They still need full explanations, examples, references, technical review and publication approval.

The curriculum itself remains proposed. The JDK/Spring/database version baseline, release scope and some implementation choices remain open. Version-sensitive questions must be finalized against the approved baseline before publication.

## Status definitions

- **Draft answer exists:** a short editorial answer is present in the Stage 0–1 question-bank document; it is not yet a complete published page.
- **Question drafted:** the question is inventoried, but its answer/page has not yet been authored.
- **Planned:** the question is a proposed extension or capstone assessment, not a committed published resource.

No question in this document is marked published.

## Difficulty guide

- **Beginner:** define, explain, identify or apply a concept in a small example.
- **Intermediate:** compare, trace, debug or apply a concept in a realistic feature.
- **Advanced:** reason about trade-offs, performance, concurrency, failure modes or production constraints.

Difficulty indicates expected reasoning, not the length of the answer. A page may include follow-up questions at a higher level.

## Stage 0 — Developer setup and Java orientation

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J0.1 | What is the difference between the JDK, JRE and JVM? | Beginner | Draft answer exists |
| J0.2 | How does Java source code become executable? | Beginner | Draft answer exists |
| J0.3 | Why is Java considered platform-independent? | Beginner | Draft answer exists |
| J0.4 | What is the role of the `main` method? | Beginner | Draft answer exists |
| J0.5 | What is the difference between a compile-time error and a runtime exception? | Beginner | Draft answer exists |

## Stage 1 — Java language foundations

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J1.1 | What is the difference between primitive and reference types? | Beginner | Draft answer exists |
| J1.2 | What happens when integer division is used in Java? | Beginner | Draft answer exists |
| J1.3 | What is integer overflow in Java? | Intermediate | Draft answer exists |
| J1.4 | What is the difference between widening and narrowing conversion? | Beginner | Draft answer exists |
| J1.5 | Why can `0.1 + 0.2` differ from `0.3`? | Intermediate | Draft answer exists |
| J1.6 | What is the difference between `==` and `equals()`? | Beginner | Draft answer exists |
| J1.7 | Why are Java Strings immutable? | Beginner | Draft answer exists |
| J1.8 | What is method overloading? | Beginner | Draft answer exists |
| J1.9 | Is Java pass-by-value or pass-by-reference? | Intermediate | Draft answer exists |
| J1.10 | What is the difference between an array and an ArrayList? | Beginner | Draft answer exists |
| J1.11 | What does `static` mean in Java? | Beginner | Draft answer exists |
| J1.12 | What is variable scope, and how is it different from lifetime? | Intermediate | Draft answer exists |

## Stage 2 — Object-oriented programming and design

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J2.1 | What is the difference between a class and an object? | Beginner | Question drafted |
| J2.2 | How do constructors initialize an object, and how do constructor overloads work? | Beginner | Question drafted |
| J2.3 | What is encapsulation, and how do access modifiers support it? | Beginner | Question drafted |
| J2.4 | What is the difference between an interface and an abstract class? | Intermediate | Question drafted |
| J2.5 | How do method overriding and runtime polymorphism work? | Intermediate | Question drafted |
| J2.6 | When is composition a better choice than inheritance? | Intermediate | Question drafted |
| J2.7 | How would you apply the SOLID principles to a small account-management domain? | Advanced | Question drafted |

## Stage 3 — Core Java APIs and data handling

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J3.1 | How do List, Set, Map and Queue differ, and when would you choose each? | Beginner | Question drafted |
| J3.2 | How does HashMap store entries and handle hash collisions? | Intermediate | Question drafted |
| J3.3 | Why must equals() and hashCode() obey a contract? | Intermediate | Question drafted |
| J3.4 | What are the practical trade-offs between ArrayList and LinkedList? | Intermediate | Question drafted |
| J3.5 | How do Java generics, bounded types and wildcards improve type safety? | Intermediate | Question drafted |
| J3.6 | What is the difference between checked and unchecked exceptions? | Beginner | Question drafted |
| J3.7 | Why should monetary values use BigDecimal with an explicit rounding policy? | Intermediate | Question drafted |

## Stage 4 — Modern Java and functional programming

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J4.1 | What is a functional interface, and how does a lambda implement it? | Beginner | Question drafted |
| J4.2 | How is a Stream different from a Collection? | Beginner | Question drafted |
| J4.3 | What is the difference between map() and flatMap()? | Intermediate | Question drafted |
| J4.4 | What are intermediate and terminal stream operations? | Beginner | Question drafted |
| J4.5 | How does lazy evaluation affect a stream pipeline? | Intermediate | Question drafted |
| J4.6 | When should Optional be used, and when should it be avoided? | Intermediate | Question drafted |
| J4.7 | What risks should you consider before using parallel streams? | Advanced | Question drafted |

## Stage 5 — Concurrency and JVM foundations

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J5.1 | What is the difference between a process and a thread? | Beginner | Question drafted |
| J5.2 | What is a race condition, and how can you reproduce one? | Intermediate | Question drafted |
| J5.3 | How do synchronized and volatile differ? | Intermediate | Question drafted |
| J5.4 | What causes a deadlock, and how can a design reduce its likelihood? | Advanced | Question drafted |
| J5.5 | Why should applications use ExecutorService instead of creating unbounded threads? | Intermediate | Question drafted |
| J5.6 | How does CompletableFuture compose asynchronous work and failures? | Advanced | Question drafted |
| J5.7 | What are heap, stack and garbage collection at a conceptual level? | Intermediate | Question drafted |

## Stage 6 — Build tooling and engineering quality

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J6.1 | What are the main phases of the Maven lifecycle? | Beginner | Question drafted |
| J6.2 | What is the difference between a direct and a transitive dependency? | Beginner | Question drafted |
| J6.3 | How do dependency scopes affect compilation, tests and runtime? | Intermediate | Question drafted |
| J6.4 | What is the difference between a unit test and an integration test? | Beginner | Question drafted |
| J6.5 | What are mocks, stubs and fakes, and when is each appropriate? | Intermediate | Question drafted |
| J6.6 | What makes an automated test deterministic and isolated? | Intermediate | Question drafted |
| J6.7 | What should be tested with a real collaborator rather than a mock? | Advanced | Question drafted |

## Stage 7 — SQL and persistence foundations

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J7.1 | What are primary keys, foreign keys and unique constraints? | Beginner | Question drafted |
| J7.2 | What is the difference between an INNER JOIN and a LEFT JOIN? | Beginner | Question drafted |
| J7.3 | What problem does a database index solve, and what does it cost? | Intermediate | Question drafted |
| J7.4 | What do the ACID properties guarantee about a transaction? | Intermediate | Question drafted |
| J7.5 | How do transaction isolation levels affect concurrent operations? | Advanced | Question drafted |
| J7.6 | Why is PreparedStatement safer than building SQL with string concatenation? | Intermediate | Question drafted |
| J7.7 | What is connection pooling, and what happens when a pool is exhausted? | Advanced | Question drafted |

## Stage 8 — Spring fundamentals and Spring Boot

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J8.1 | What are Inversion of Control and Dependency Injection? | Beginner | Question drafted |
| J8.2 | What is a Spring bean, and how does its lifecycle work? | Intermediate | Question drafted |
| J8.3 | What is the difference between BeanFactory and ApplicationContext? | Intermediate | Question drafted |
| J8.4 | How do @Component, @Service and @Repository differ in intent? | Beginner | Question drafted |
| J8.5 | Why is constructor injection generally preferred over field injection? | Intermediate | Question drafted |
| J8.6 | How does Spring Boot auto-configuration decide what to configure? | Advanced | Question drafted |
| J8.7 | How do Spring profiles and externalized configuration support environments? | Intermediate | Question drafted |

## Stage 9 — REST API engineering

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J9.1 | What is the difference between POST, PUT and PATCH? | Beginner | Question drafted |
| J9.2 | What does idempotency mean for an HTTP operation? | Intermediate | Question drafted |
| J9.3 | How should an API choose between common 2xx, 4xx and 5xx status codes? | Beginner | Question drafted |
| J9.4 | Why should API request/response DTOs be separate from persistence entities? | Intermediate | Question drafted |
| J9.5 | How do validation and centralized exception handling work in Spring APIs? | Intermediate | Question drafted |
| J9.6 | What are the trade-offs between offset and cursor pagination? | Advanced | Question drafted |
| J9.7 | How can an API evolve without breaking existing clients? | Advanced | Question drafted |

## Stage 10 — Persistence with JDBC, JPA and Hibernate

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J10.1 | What is the difference between JPA and Hibernate? | Beginner | Question drafted |
| J10.2 | What are the transient, managed, detached and removed entity states? | Intermediate | Question drafted |
| J10.3 | How do lazy and eager fetching affect database access? | Intermediate | Question drafted |
| J10.4 | What is the N+1 query problem, and how can it be detected? | Advanced | Question drafted |
| J10.5 | What is the difference between flushing and committing a transaction? | Advanced | Question drafted |
| J10.6 | How do optimistic and pessimistic locking differ? | Advanced | Question drafted |
| J10.7 | What does the persistence context cache, and what are its boundaries? | Intermediate | Question drafted |

## Stage 11 — Security and application correctness

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J11.1 | What is the difference between authentication and authorization? | Beginner | Question drafted |
| J11.2 | How does the Spring Security filter chain process a request? | Advanced | Question drafted |
| J11.3 | What is the difference between a role and an authority? | Intermediate | Question drafted |
| J11.4 | How should a JWT be validated, and what does a valid signature not prove? | Advanced | Question drafted |
| J11.5 | What are CORS and CSRF, and why are they not interchangeable? | Intermediate | Question drafted |
| J11.6 | Why should passwords be hashed with a purpose-built password-hashing algorithm? | Intermediate | Question drafted |
| J11.7 | Why must authorization be enforced on the server even when the UI hides an action? | Intermediate | Question drafted |

## Stage 12 — Distributed systems and messaging

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J12.1 | When is a modular monolith a better choice than microservices? | Intermediate | Question drafted |
| J12.2 | What are the failure modes of synchronous service-to-service HTTP calls? | Advanced | Question drafted |
| J12.3 | What is eventual consistency, and how can a client observe it? | Advanced | Question drafted |
| J12.4 | What is the difference between at-most-once and at-least-once message delivery? | Intermediate | Question drafted |
| J12.5 | Why must an event consumer be designed to handle duplicate messages? | Advanced | Question drafted |
| J12.6 | What problem does the transactional outbox pattern solve? | Advanced | Question drafted |
| J12.7 | What is a saga, and when is compensation preferable to a distributed transaction? | Advanced | Question drafted |

## Stage 13 — Resilience, observability and performance

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J13.1 | What is the difference between liveness and readiness checks? | Beginner | Question drafted |
| J13.2 | Why can retries amplify an outage, and how do backoff and jitter help? | Advanced | Question drafted |
| J13.3 | What does a circuit breaker do, and what are its states? | Intermediate | Question drafted |
| J13.4 | How do logs, metrics and distributed traces answer different questions? | Intermediate | Question drafted |
| J13.5 | What is a correlation ID, and how should it flow across services? | Intermediate | Question drafted |
| J13.6 | How would you investigate a slow database query in a running application? | Advanced | Question drafted |
| J13.7 | What makes cache invalidation difficult in a distributed application? | Advanced | Question drafted |

## Stage 14 — Containers, CI/CD and deployment

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J14.1 | What is the difference between a Docker image and a container? | Beginner | Question drafted |
| J14.2 | How do Docker layers and build cache affect image builds? | Intermediate | Question drafted |
| J14.3 | Why use a multi-stage Docker build for a Java application? | Intermediate | Question drafted |
| J14.4 | What problems does Docker Compose solve during local development? | Beginner | Question drafted |
| J14.5 | What is the difference between continuous integration and continuous delivery/deployment? | Beginner | Question drafted |
| J14.6 | Why are immutable image tags safer than deploying a mutable latest tag? | Intermediate | Question drafted |
| J14.7 | How can database migrations be deployed safely with application changes? | Advanced | Question drafted |

## Stage 15 — Paynex capstone integration

Paynex is a separate educational simulation. All examples must use synthetic data and must not connect to real funds, payment rails, card data or customer credentials. Paynex's repository remains authoritative for domain invariants and architecture decisions.

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J15.1 | How would you model customers, accounts and transfers without mixing domain rules into controllers? | Intermediate | Question drafted |
| J15.2 | What invariants should a simulated account transfer preserve? | Advanced | Question drafted |
| J15.3 | How should monetary amounts and currency be represented and validated? | Intermediate | Question drafted |
| J15.4 | How can a transfer operation remain correct if two requests arrive concurrently? | Advanced | Question drafted |
| J15.5 | How would you make a transfer API idempotent when a client retries after a timeout? | Advanced | Question drafted |
| J15.6 | How would you represent ledger entries so a transaction can be audited and reconciled? | Advanced | Question drafted |
| J15.7 | How can an outbox and idempotent consumer coordinate a transfer-related notification? | Advanced | Question drafted |
| J15.8 | Which authorization checks belong at the API boundary and which belong in domain operations? | Advanced | Question drafted |
| J15.9 | What logs, metrics and traces would help investigate a failed or delayed simulated transfer? | Advanced | Question drafted |

## Coverage and next authoring work

- **117 questions are inventoried** across all 16 stages.
- **17 questions** (J0.1–J0.5 and J1.1–J1.12) have short-answer editorial drafts in the existing Stage 0–1 question-bank document.
- **100 questions** (J2.1–J15.9) are newly inventoried question statements and still need answers.
- **0 questions** are marked published by this inventory.
- The application currently has a much smaller published question slice; this document does not change the app catalogue or make these questions visible to learners.

Recommended authoring order:
1. Review and approve the JDK/Spring/database baseline and the curriculum release scope.
2. Expand Stage 0–1 answers to the full question-page standard and technically review them.
3. Author Stages 2–4, then 5–7, then 8–11, then 12–14 in prerequisite order.
4. Author Stage 15 alongside the corresponding Paynex milestones, checking Paynex's current domain model and decisions rather than duplicating them.
5. Map only reviewed, approved content into the logical content contract and UI fixtures. Keep draft/planned content visibly distinct from published content.

## Related documents

- [Java flagship curriculum](../java-flagship-curriculum.md)
- [Learning content standards](../../CONTENT_STANDARDS.md)
- [Content data contract](../../design/content-data-contract.md)
- [Stage 0–1 question-bank answer drafts](stages-0-1-question-bank.md)
- [Stage 0–1 practical exercises](stages-0-1-practical-exercises.md)
- [Severity and content backlog](../../delivery/severity-and-content-backlog.md)
