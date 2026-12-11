---
title: Java flagship complete question inventory
status: Draft
version: 2.0
last_updated: 2026-12-11
source_of_truth: true
curriculum: java-flagship
---

# Java flagship complete question inventory

## Purpose and status

This is the complete question-prompt inventory aligned to the consolidated 16-stage Java master curriculum and the original 12-phase course vision.

**This is a prompt inventory, not a set of completed answer pages.** The existing Stage 0–1 question bank contains short editorial drafts for its original questions. Newly added prompts still need full explanations, examples, references, technical review and publication approval. No question is marked published here, and the application catalogue is unchanged.

## Status definitions

- **Draft answer exists:** a short answer draft is present in the Stage 0–1 editorial question bank; it is not necessarily a complete or approved page.
- **Question drafted:** the prompt is inventoried; its answer/page still needs authoring.
- **In review / Published:** reserved for the editorial and publishing workflow; not assigned by this document.

## Difficulty guide

- **Beginner:** explain or apply a foundational concept.
- **Intermediate:** compare, trace, debug or apply a concept in a realistic feature.
- **Advanced:** reason about internals, trade-offs, performance, concurrency, failure modes or production constraints.

## Coverage summary

- **318 question prompts** across all 16 stages.
- Stage 0–1 retain the original question coverage; short answer drafts exist for the original 17 questions only.
- Stages 2–15 include question prompts spanning OOP/design patterns, core APIs, modern Java, concurrency/JVM, build/testing, SQL, Spring, REST, JPA, security, distributed systems, messaging, resilience, observability, deployment and Paynex.
- **0 questions are published by this document.**

## Stage 0 — Developer setup and Java orientation

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J0.1 | What are the JDK, JRE and JVM, and how do they relate? | Beginner | Draft answer exists |
| J0.2 | How does Java source become bytecode and execute on a JVM? | Beginner | Draft answer exists |
| J0.3 | Why is Java bytecode portable while JVM implementations are platform-specific? | Beginner | Draft answer exists |
| J0.4 | What happens during class loading, linking and initialization? | Intermediate | Draft answer exists |
| J0.5 | What are javac, java, classpath and module-path? | Intermediate | Draft answer exists |
| J0.6 | What is the Java application entry point? | Intermediate | Question drafted |
| J0.7 | How do compile-time errors differ from runtime exceptions and logical defects? | Advanced | Question drafted |
| J0.8 | How do you compile, run and debug a Java program from the terminal and IDE? | Advanced | Question drafted |

## Stage 1 — Java language foundations

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J1.1 | What are primitive and reference types? | Beginner | Draft answer exists |
| J1.2 | What are Java's primitive types, ranges and default values? | Beginner | Draft answer exists |
| J1.3 | What happens when two references point to the same object? | Beginner | Draft answer exists |
| J1.4 | What are widening and narrowing conversions? | Beginner | Draft answer exists |
| J1.5 | What is numeric promotion in Java expressions? | Beginner | Draft answer exists |
| J1.6 | Why does integer division discard the fractional part? | Beginner | Draft answer exists |
| J1.7 | What is integer overflow, and how does Java handle it? | Intermediate | Draft answer exists |
| J1.8 | Why can floating-point arithmetic produce surprising decimal results? | Intermediate | Draft answer exists |
| J1.9 | When should BigDecimal be used instead of float or double? | Intermediate | Draft answer exists |
| J1.10 | What is the difference between == and equals()? | Intermediate | Draft answer exists |
| J1.11 | Why are String objects immutable, and what is the String pool? | Intermediate | Draft answer exists |
| J1.12 | When should StringBuilder be preferred? | Intermediate | Draft answer exists |
| J1.13 | Is Java pass-by-value or pass-by-reference? | Intermediate | Question drafted |
| J1.14 | What is variable scope, and how is it different from object lifetime? | Advanced | Question drafted |
| J1.15 | What does static mean for fields and methods? | Advanced | Question drafted |
| J1.16 | How do arrays differ from ArrayList? | Advanced | Question drafted |
| J1.17 | How should console input be read and validated safely? | Advanced | Question drafted |

## Stage 2 — Object-oriented programming and design

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J2.1 | What is the difference between a class, an object and an instance? | Beginner | Question drafted |
| J2.2 | How do constructors initialize object state and how does constructor chaining work? | Beginner | Question drafted |
| J2.3 | What is encapsulation, and how do access modifiers enforce boundaries? | Beginner | Question drafted |
| J2.4 | What is abstraction, and how is it different from encapsulation? | Beginner | Question drafted |
| J2.5 | What is the difference between an interface and an abstract class? | Beginner | Question drafted |
| J2.6 | How do inheritance and composition differ? | Beginner | Question drafted |
| J2.7 | When is composition preferable to inheritance? | Beginner | Question drafted |
| J2.8 | What is polymorphism and how does dynamic dispatch work? | Intermediate | Question drafted |
| J2.9 | What is the difference between method overloading and overriding? | Intermediate | Question drafted |
| J2.10 | What do this, super and final mean? | Intermediate | Question drafted |
| J2.11 | What are records and enums, and when are they useful? | Intermediate | Question drafted |
| J2.12 | What are cohesion and coupling? | Intermediate | Question drafted |
| J2.13 | What are the five SOLID principles, and what problem does each address? | Intermediate | Question drafted |
| J2.14 | How would you apply dependency inversion to a persistence service? | Intermediate | Question drafted |
| J2.15 | What makes an object immutable? | Intermediate | Question drafted |
| J2.16 | How do association, aggregation and composition appear in UML? | Advanced | Question drafted |
| J2.17 | What problem does the Strategy pattern solve? | Advanced | Question drafted |
| J2.18 | When are Factory Method and Builder useful? | Advanced | Question drafted |
| J2.19 | What do Adapter, Decorator and Observer patterns solve? | Advanced | Question drafted |
| J2.20 | How can design patterns become overengineering? | Advanced | Question drafted |

## Stage 3 — Core Java APIs and data handling

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J3.1 | What problem does the Java Collections Framework solve? | Beginner | Question drafted |
| J3.2 | How do List, Set, Queue and Map differ? | Beginner | Question drafted |
| J3.3 | How does ArrayList grow and provide indexed access? | Beginner | Question drafted |
| J3.4 | How does LinkedList store elements, and what are its trade-offs? | Beginner | Question drafted |
| J3.5 | How does HashMap calculate a bucket and handle collisions? | Beginner | Question drafted |
| J3.6 | Why must equals() and hashCode() obey a contract? | Beginner | Question drafted |
| J3.7 | What can go wrong when a mutable object is a HashMap key? | Beginner | Question drafted |
| J3.8 | When should HashSet, LinkedHashSet or TreeSet be used? | Beginner | Question drafted |
| J3.9 | How do HashMap, LinkedHashMap and TreeMap differ? | Intermediate | Question drafted |
| J3.10 | What are fail-fast iterators, and what do they not guarantee? | Intermediate | Question drafted |
| J3.11 | What are generics and how do they provide type safety? | Intermediate | Question drafted |
| J3.12 | What are bounded type parameters and wildcards? | Intermediate | Question drafted |
| J3.13 | What is the difference between extends and super in generic bounds? | Intermediate | Question drafted |
| J3.14 | What is type erasure? | Intermediate | Question drafted |
| J3.15 | How do Comparable and Comparator differ? | Intermediate | Question drafted |
| J3.16 | What are checked and unchecked exceptions? | Intermediate | Question drafted |
| J3.17 | When should an application create a custom exception? | Intermediate | Question drafted |
| J3.18 | Why should exceptions not be used for ordinary control flow? | Advanced | Question drafted |
| J3.19 | How does try-with-resources work? | Advanced | Question drafted |
| J3.20 | When should java.time types be used? | Advanced | Question drafted |
| J3.21 | How should BigDecimal scale and rounding be chosen for money? | Advanced | Question drafted |
| J3.22 | What is the difference between byte streams and character streams? | Advanced | Question drafted |

## Stage 4 — Modern Java and functional programming

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J4.1 | What is a functional interface? | Beginner | Question drafted |
| J4.2 | How does a lambda expression represent behavior? | Beginner | Question drafted |
| J4.3 | What is the difference between a lambda and an anonymous class? | Beginner | Question drafted |
| J4.4 | When are method references clearer than lambdas? | Beginner | Question drafted |
| J4.5 | How is a Stream different from a Collection? | Beginner | Question drafted |
| J4.6 | What are source, intermediate and terminal stream operations? | Beginner | Question drafted |
| J4.7 | What does lazy evaluation mean in a stream pipeline? | Intermediate | Question drafted |
| J4.8 | How do filter, map and flatMap differ? | Intermediate | Question drafted |
| J4.9 | When should reduce be used, and when is a collector clearer? | Intermediate | Question drafted |
| J4.10 | How do groupingBy and partitioningBy collectors work? | Intermediate | Question drafted |
| J4.11 | What is the difference between findFirst and findAny? | Intermediate | Question drafted |
| J4.12 | Can a Java Stream be reused? | Intermediate | Question drafted |
| J4.13 | When is Optional appropriate, and where should it be avoided? | Intermediate | Question drafted |
| J4.14 | How can side effects make stream pipelines hard to reason about? | Advanced | Question drafted |
| J4.15 | What are the risks of parallel streams? | Advanced | Question drafted |
| J4.16 | How do records, switch expressions and pattern matching improve Java? | Advanced | Question drafted |
| J4.17 | How should code handle language features that differ across JDK versions? | Advanced | Question drafted |

## Stage 5 — Concurrency and JVM foundations

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J5.1 | What is the difference between a process and a thread? | Beginner | Question drafted |
| J5.2 | What are the main states in a Java thread lifecycle? | Beginner | Question drafted |
| J5.3 | What is the difference between Runnable and Callable? | Beginner | Question drafted |
| J5.4 | How do Future and ExecutorService work together? | Beginner | Question drafted |
| J5.5 | Why are bounded thread pools safer than unbounded thread creation? | Beginner | Question drafted |
| J5.6 | What is a race condition, and how can one be reproduced? | Beginner | Question drafted |
| J5.7 | What are atomicity, visibility and ordering? | Beginner | Question drafted |
| J5.8 | What does the Java Memory Model define? | Beginner | Question drafted |
| J5.9 | How does synchronized provide mutual exclusion and visibility? | Beginner | Question drafted |
| J5.10 | How does volatile differ from synchronized? | Intermediate | Question drafted |
| J5.11 | When should atomic classes or explicit locks be used? | Intermediate | Question drafted |
| J5.12 | What is a deadlock, and how can lock ordering reduce risk? | Intermediate | Question drafted |
| J5.13 | What are thread-safe and concurrent collections? | Intermediate | Question drafted |
| J5.14 | How does ConcurrentHashMap differ from HashMap? | Intermediate | Question drafted |
| J5.15 | How does CompletableFuture compose asynchronous tasks? | Intermediate | Question drafted |
| J5.16 | How should exceptions and cancellation be handled in CompletableFuture? | Intermediate | Question drafted |
| J5.17 | What is the difference between concurrency and parallelism? | Intermediate | Question drafted |
| J5.18 | What are heap, stack and metaspace? | Intermediate | Question drafted |
| J5.19 | How does garbage collection work conceptually? | Advanced | Question drafted |
| J5.20 | What are object reachability and memory leaks? | Advanced | Question drafted |
| J5.21 | What is class loading and what are class loaders responsible for? | Advanced | Question drafted |
| J5.22 | How can thread dumps and heap dumps help diagnose production issues? | Advanced | Question drafted |
| J5.23 | What are common CPU, allocation and GC signals to inspect? | Advanced | Question drafted |

## Stage 6 — Build tooling and engineering quality

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J6.1 | What problem does a build tool solve? | Beginner | Question drafted |
| J6.2 | What are the main Maven lifecycle phases? | Beginner | Question drafted |
| J6.3 | What is the difference between a Maven dependency and plugin? | Beginner | Question drafted |
| J6.4 | What are compile, provided, runtime and test dependency scopes? | Beginner | Question drafted |
| J6.5 | What are transitive dependencies and how can version conflicts occur? | Beginner | Question drafted |
| J6.6 | What are Maven profiles and when should they be used? | Beginner | Question drafted |
| J6.7 | What makes a build reproducible? | Intermediate | Question drafted |
| J6.8 | How does Gradle differ conceptually from Maven? | Intermediate | Question drafted |
| J6.9 | How should configuration and secrets be kept out of source control? | Intermediate | Question drafted |
| J6.10 | What are structured logs and why are they useful? | Intermediate | Question drafted |
| J6.11 | What is the difference between unit, integration and end-to-end tests? | Intermediate | Question drafted |
| J6.12 | What makes a test deterministic and isolated? | Intermediate | Question drafted |
| J6.13 | What are mocks, stubs, spies and fakes? | Advanced | Question drafted |
| J6.14 | When should a test use a real database or HTTP boundary instead of a mock? | Advanced | Question drafted |
| J6.15 | How do JUnit 5 lifecycle hooks and parameterized tests help? | Advanced | Question drafted |
| J6.16 | How can static analysis and dependency scanning improve quality? | Advanced | Question drafted |

## Stage 7 — SQL and persistence foundations

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J7.1 | What is a relational database and how is data represented? | Beginner | Question drafted |
| J7.2 | What are primary keys, foreign keys, unique constraints and check constraints? | Beginner | Question drafted |
| J7.3 | What is normalization and what anomalies does it help prevent? | Beginner | Question drafted |
| J7.4 | How do one-to-one, one-to-many and many-to-many relationships map to tables? | Beginner | Question drafted |
| J7.5 | How do SELECT, INSERT, UPDATE and DELETE work? | Beginner | Question drafted |
| J7.6 | How do INNER JOIN and LEFT JOIN differ? | Beginner | Question drafted |
| J7.7 | How do GROUP BY, HAVING and aggregate functions work? | Beginner | Question drafted |
| J7.8 | What is the difference between WHERE and HAVING? | Beginner | Question drafted |
| J7.9 | What is an index and how does it accelerate reads? | Intermediate | Question drafted |
| J7.10 | What are the costs of indexes for writes and storage? | Intermediate | Question drafted |
| J7.11 | How do you read a database query execution plan? | Intermediate | Question drafted |
| J7.12 | What do the ACID properties guarantee? | Intermediate | Question drafted |
| J7.13 | What are dirty reads, non-repeatable reads and phantom reads? | Intermediate | Question drafted |
| J7.14 | How do transaction isolation levels affect concurrent transactions? | Intermediate | Question drafted |
| J7.15 | What are optimistic and pessimistic database locks? | Intermediate | Question drafted |
| J7.16 | What is JDBC and how does Java obtain a Connection? | Intermediate | Question drafted |
| J7.17 | Why should PreparedStatement be used for parameterized SQL? | Advanced | Question drafted |
| J7.18 | What is connection pooling and what happens when the pool is exhausted? | Advanced | Question drafted |
| J7.19 | How should schema migrations be versioned and applied safely? | Advanced | Question drafted |
| J7.20 | What are the main differences between PostgreSQL and MySQL? | Advanced | Question drafted |
| J7.21 | When is MongoDB a better fit than a relational model? | Advanced | Question drafted |

## Stage 8 — Spring fundamentals and Spring Boot

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J8.1 | What problem does the Spring Framework solve? | Beginner | Question drafted |
| J8.2 | What are Inversion of Control and Dependency Injection? | Beginner | Question drafted |
| J8.3 | What is the Spring IoC container? | Beginner | Question drafted |
| J8.4 | How do BeanFactory and ApplicationContext differ? | Beginner | Question drafted |
| J8.5 | What is a Spring bean and how is it discovered? | Beginner | Question drafted |
| J8.6 | What are common Spring bean scopes? | Beginner | Question drafted |
| J8.7 | What are the stages of a Spring bean lifecycle? | Beginner | Question drafted |
| J8.8 | Why is constructor injection usually preferred? | Beginner | Question drafted |
| J8.9 | What do @Component, @Service and @Repository communicate? | Intermediate | Question drafted |
| J8.10 | How do component scanning and configuration classes work? | Intermediate | Question drafted |
| J8.11 | What is the difference between Spring Framework and Spring Boot? | Intermediate | Question drafted |
| J8.12 | How do Spring Boot starters simplify dependency management? | Intermediate | Question drafted |
| J8.13 | How does conditional auto-configuration decide what to configure? | Intermediate | Question drafted |
| J8.14 | How can an application inspect or troubleshoot auto-configuration? | Intermediate | Question drafted |
| J8.15 | How do configuration properties and profiles support environments? | Intermediate | Question drafted |
| J8.16 | What are Spring AOP and cross-cutting concerns? | Intermediate | Question drafted |
| J8.17 | How do JDK dynamic proxies and class-based proxies differ? | Advanced | Question drafted |
| J8.18 | What are common proxy limitations such as self-invocation? | Advanced | Question drafted |
| J8.19 | When should filters, interceptors or AOP advice be used? | Advanced | Question drafted |
| J8.20 | How does Spring MVC fit into the Spring architecture? | Advanced | Question drafted |
| J8.21 | How should a Spring application be divided into layers? | Advanced | Question drafted |

## Stage 9 — REST API engineering

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J9.1 | What makes an HTTP API resource-oriented? | Beginner | Question drafted |
| J9.2 | What are the semantics of GET, POST, PUT, PATCH and DELETE? | Beginner | Question drafted |
| J9.3 | What does idempotency mean for an HTTP operation? | Beginner | Question drafted |
| J9.4 | How should an API choose status codes and response headers? | Beginner | Question drafted |
| J9.5 | What is the difference between path, query and header parameters? | Beginner | Question drafted |
| J9.6 | Why should request/response DTOs be separate from persistence entities? | Beginner | Question drafted |
| J9.7 | How should validation be applied to incoming request data? | Beginner | Question drafted |
| J9.8 | How should an API return consistent validation and domain errors? | Intermediate | Question drafted |
| J9.9 | What is the role of @ControllerAdvice? | Intermediate | Question drafted |
| J9.10 | What is the Spring MVC request lifecycle? | Intermediate | Question drafted |
| J9.11 | How do servlet filters and Spring MVC interceptors differ? | Intermediate | Question drafted |
| J9.12 | When should a HandlerMethodArgumentResolver be used? | Intermediate | Question drafted |
| J9.13 | What are offset and cursor pagination trade-offs? | Intermediate | Question drafted |
| J9.14 | How should sorting and filtering be designed safely? | Intermediate | Question drafted |
| J9.15 | What are common API versioning strategies? | Intermediate | Question drafted |
| J9.16 | What is OpenAPI and how does Swagger UI use it? | Advanced | Question drafted |
| J9.17 | How can an API support retries safely with idempotency keys? | Advanced | Question drafted |
| J9.18 | How do Spring Boot Test and MockMvc test API behavior? | Advanced | Question drafted |
| J9.19 | How should API integration tests verify persistence effects? | Advanced | Question drafted |
| J9.20 | What are backward-compatible and breaking API changes? | Advanced | Question drafted |

## Stage 10 — JDBC, JPA, Hibernate and persistence patterns

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J10.1 | What is the difference between JDBC, JPA and Hibernate? | Beginner | Question drafted |
| J10.2 | What is Spring Data JPA and what does it add? | Beginner | Question drafted |
| J10.3 | What are entity, repository and persistence context? | Beginner | Question drafted |
| J10.4 | What are transient, managed, detached and removed entity states? | Beginner | Question drafted |
| J10.5 | How does dirty checking detect entity changes? | Beginner | Question drafted |
| J10.6 | What is the difference between flush and commit? | Beginner | Question drafted |
| J10.7 | How do JPA relationship mappings work? | Beginner | Question drafted |
| J10.8 | What are owning and inverse sides of a relationship? | Intermediate | Question drafted |
| J10.9 | What are lazy and eager fetching, and what are their risks? | Intermediate | Question drafted |
| J10.10 | What is the N+1 query problem and how can it be detected? | Intermediate | Question drafted |
| J10.11 | How can entity graphs, fetch joins and projections improve query behavior? | Intermediate | Question drafted |
| J10.12 | What are JPQL and native SQL, and when is each appropriate? | Intermediate | Question drafted |
| J10.13 | How do transaction boundaries and propagation work in Spring? | Intermediate | Question drafted |
| J10.14 | What is the difference between read-only and read-write transactions? | Intermediate | Question drafted |
| J10.15 | How do optimistic and pessimistic locking work with JPA? | Intermediate | Question drafted |
| J10.16 | What is the purpose of @Version? | Advanced | Question drafted |
| J10.17 | How can batch inserts and updates be configured and measured? | Advanced | Question drafted |
| J10.18 | When is direct JDBC or jOOQ preferable to an ORM? | Advanced | Question drafted |
| J10.19 | How should migrations work with JPA schema validation? | Advanced | Question drafted |
| J10.20 | What are the trade-offs between relational and MongoDB persistence? | Advanced | Question drafted |

## Stage 11 — Security and application correctness

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J11.1 | What is the difference between authentication and authorization? | Beginner | Question drafted |
| J11.2 | What are the main components of the Spring Security filter chain? | Beginner | Question drafted |
| J11.3 | How are authentication and SecurityContext established? | Beginner | Question drafted |
| J11.4 | What is the difference between a role and an authority? | Beginner | Question drafted |
| J11.5 | What is RBAC and where should authorization rules live? | Beginner | Question drafted |
| J11.6 | How should passwords be stored and verified securely? | Beginner | Question drafted |
| J11.7 | What is the difference between a session cookie and a bearer token? | Beginner | Question drafted |
| J11.8 | What is a JWT and what are its header, payload and signature? | Intermediate | Question drafted |
| J11.9 | How should JWT issuer, audience, expiry and signature be validated? | Intermediate | Question drafted |
| J11.10 | What does a valid JWT signature not guarantee? | Intermediate | Question drafted |
| J11.11 | What problems do OAuth 2.0 and OpenID Connect solve? | Intermediate | Question drafted |
| J11.12 | What are common OAuth 2.0 grant flows and when are they used? | Intermediate | Question drafted |
| J11.13 | What role can Keycloak play in an OAuth/OIDC architecture? | Intermediate | Question drafted |
| J11.14 | What is the difference between CORS and CSRF? | Intermediate | Question drafted |
| J11.15 | When is CSRF protection required? | Intermediate | Question drafted |
| J11.16 | How should request data be validated, encoded and authorized? | Advanced | Question drafted |
| J11.17 | Why must authorization be enforced server-side? | Advanced | Question drafted |
| J11.18 | How should secrets and signing keys be managed and rotated? | Advanced | Question drafted |
| J11.19 | What is service-to-service authentication and workload identity? | Advanced | Question drafted |
| J11.20 | How should security events and privileged actions be audited? | Advanced | Question drafted |

## Stage 12 — Distributed systems, microservices and messaging

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J12.1 | What are the trade-offs between a monolith, modular monolith and microservices? | Beginner | Question drafted |
| J12.2 | What is domain-driven design and what is a bounded context? | Beginner | Question drafted |
| J12.3 | How should service boundaries be identified? | Beginner | Question drafted |
| J12.4 | What does database-per-service mean and why is shared database coupling risky? | Beginner | Question drafted |
| J12.5 | What is an API Gateway and what responsibilities should it own? | Beginner | Question drafted |
| J12.6 | What are service discovery and centralized configuration? | Beginner | Question drafted |
| J12.7 | How do client-side and server-side load balancing differ? | Beginner | Question drafted |
| J12.8 | When should services communicate synchronously over REST? | Beginner | Question drafted |
| J12.9 | What are OpenFeign and WebClient, and how do their models differ? | Beginner | Question drafted |
| J12.10 | When might gRPC be preferable to REST? | Beginner | Question drafted |
| J12.11 | What are the key differences between RabbitMQ, Kafka and ActiveMQ? | Intermediate | Question drafted |
| J12.12 | What is the difference between a message queue and an append-only event log? | Intermediate | Question drafted |
| J12.13 | What is event-driven architecture? | Intermediate | Question drafted |
| J12.14 | What are commands, events and messages? | Intermediate | Question drafted |
| J12.15 | What does Spring Cloud Stream abstract? | Intermediate | Question drafted |
| J12.16 | What are at-most-once and at-least-once delivery? | Intermediate | Question drafted |
| J12.17 | Why must message consumers be idempotent? | Intermediate | Question drafted |
| J12.18 | How do ordering, partitioning and consumer groups affect processing? | Intermediate | Question drafted |
| J12.19 | What is schema evolution and how can event contracts remain compatible? | Intermediate | Question drafted |
| J12.20 | What are retries, dead-letter queues and poison messages? | Intermediate | Question drafted |
| J12.21 | What is the transactional Outbox pattern and which dual-write problem does it address? | Advanced | Question drafted |
| J12.22 | What is a Saga and how do orchestration and choreography differ? | Advanced | Question drafted |
| J12.23 | When are compensating actions needed? | Advanced | Question drafted |
| J12.24 | Why are distributed transactions difficult? | Advanced | Question drafted |
| J12.25 | What does eventual consistency mean to downstream services and users? | Advanced | Question drafted |
| J12.26 | How should distributed workflows be traced and correlated? | Advanced | Question drafted |

## Stage 13 — Resilience, observability and performance

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J13.1 | What is the difference between fault tolerance and resilience? | Beginner | Question drafted |
| J13.2 | Why should every remote call have an explicit timeout? | Beginner | Question drafted |
| J13.3 | How can retries amplify an outage? | Beginner | Question drafted |
| J13.4 | How do exponential backoff and jitter reduce retry storms? | Beginner | Question drafted |
| J13.5 | What is a circuit breaker and what are its states? | Beginner | Question drafted |
| J13.6 | What is a bulkhead and how does it isolate resource exhaustion? | Beginner | Question drafted |
| J13.7 | What is rate limiting and where can it be enforced? | Beginner | Question drafted |
| J13.8 | What is backpressure and why does it matter? | Beginner | Question drafted |
| J13.9 | What is idempotency and how does it protect retried operations? | Beginner | Question drafted |
| J13.10 | What does Resilience4j provide? | Beginner | Question drafted |
| J13.11 | What is cache-aside and when is it useful? | Intermediate | Question drafted |
| J13.12 | What are write-through and write-behind cache patterns? | Intermediate | Question drafted |
| J13.13 | How does local Caffeine cache differ from distributed Redis cache? | Intermediate | Question drafted |
| J13.14 | How should cache keys, TTLs and invalidation be designed? | Intermediate | Question drafted |
| J13.15 | Why is cache invalidation difficult in distributed systems? | Intermediate | Question drafted |
| J13.16 | What are cache stampedes and how can they be mitigated? | Intermediate | Question drafted |
| J13.17 | What are liveness, readiness and startup probes? | Intermediate | Question drafted |
| J13.18 | How do logs, metrics and distributed traces answer different questions? | Intermediate | Question drafted |
| J13.19 | What are the four golden signals? | Intermediate | Question drafted |
| J13.20 | What is a correlation/trace ID and how should it propagate? | Intermediate | Question drafted |
| J13.21 | How do Prometheus and Grafana work together? | Intermediate | Question drafted |
| J13.22 | What does OpenTelemetry standardize? | Advanced | Question drafted |
| J13.23 | How can thread dumps, heap dumps and profilers diagnose latency? | Advanced | Question drafted |
| J13.24 | How should slow SQL and connection-pool saturation be investigated? | Advanced | Question drafted |
| J13.25 | What are load, stress, soak and capacity tests? | Advanced | Question drafted |
| J13.26 | What should an operational runbook contain? | Advanced | Question drafted |
| J13.27 | How can graceful degradation and load shedding protect a service? | Advanced | Question drafted |

## Stage 14 — Containers, CI/CD and deployment

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J14.1 | What is the difference between a container image and a running container? | Beginner | Question drafted |
| J14.2 | How do image layers and build cache work? | Beginner | Question drafted |
| J14.3 | Why use multi-stage Docker builds for Java services? | Beginner | Question drafted |
| J14.4 | Why should production containers run as non-root? | Beginner | Question drafted |
| J14.5 | What are Docker volumes and networks? | Beginner | Question drafted |
| J14.6 | What does Docker Compose provide for local development? | Beginner | Question drafted |
| J14.7 | How should configuration and secrets be supplied to containers? | Beginner | Question drafted |
| J14.8 | What are image scanning, SBOMs and dependency supply-chain risks? | Beginner | Question drafted |
| J14.9 | What is the difference between continuous integration, delivery and deployment? | Intermediate | Question drafted |
| J14.10 | What stages should a Java CI pipeline run? | Intermediate | Question drafted |
| J14.11 | How should GitHub Actions workflows handle caching and secrets? | Intermediate | Question drafted |
| J14.12 | What is an immutable build artifact? | Intermediate | Question drafted |
| J14.13 | Why are immutable image tags safer than a mutable latest tag? | Intermediate | Question drafted |
| J14.14 | What are blue/green, rolling and canary deployment strategies? | Intermediate | Question drafted |
| J14.15 | How can database migrations be made compatible with rolling deployments? | Intermediate | Question drafted |
| J14.16 | What is a rollback and when is roll-forward safer? | Intermediate | Question drafted |
| J14.17 | What are Kubernetes Pods, Deployments, Services and ConfigMaps? | Intermediate | Question drafted |
| J14.18 | What are readiness/liveness probes and resource requests/limits? | Advanced | Question drafted |
| J14.19 | What does Ingress or Gateway do in Kubernetes? | Advanced | Question drafted |
| J14.20 | When is K3s useful compared with managed Kubernetes? | Advanced | Question drafted |
| J14.21 | What operational complexity does Kubernetes introduce? | Advanced | Question drafted |
| J14.22 | How should backups and restore drills fit deployment operations? | Advanced | Question drafted |

## Stage 15 — Paynex capstone integration

| ID | Question | Difficulty | Status |
|---|---|---|---|
| J15.1 | How should Paynex domain boundaries be separated from HTTP and persistence concerns? | Beginner | Question drafted |
| J15.2 | What entities and value objects are needed for a synthetic account and transfer domain? | Beginner | Question drafted |
| J15.3 | What invariants must a simulated transfer preserve? | Beginner | Question drafted |
| J15.4 | How should money, currency, precision and rounding be represented? | Beginner | Question drafted |
| J15.5 | How should a transfer be made atomic within a relational database? | Beginner | Question drafted |
| J15.6 | How can concurrent requests avoid lost updates and double spending in the simulation? | Beginner | Question drafted |
| J15.7 | How should idempotency keys protect a transfer retried after a timeout? | Beginner | Question drafted |
| J15.8 | How should ledger entries support auditability and reconciliation? | Intermediate | Question drafted |
| J15.9 | Which domain rules belong in domain services rather than controllers? | Intermediate | Question drafted |
| J15.10 | How should authentication and authorization protect account operations? | Intermediate | Question drafted |
| J15.11 | How should a transfer event be published without a database/message dual-write? | Intermediate | Question drafted |
| J15.12 | How should consumers handle duplicate, delayed and out-of-order events? | Intermediate | Question drafted |
| J15.13 | Which workflows justify a Saga, and what compensations are safe? | Intermediate | Question drafted |
| J15.14 | What should be cached, and what financial data should not be served stale? | Intermediate | Question drafted |
| J15.15 | What tests prove invariants, transaction boundaries and concurrency behavior? | Advanced | Question drafted |
| J15.16 | What metrics, logs and traces help diagnose a failed simulated transfer? | Advanced | Question drafted |
| J15.17 | How should Paynex be containerized, tested in CI and deployed? | Advanced | Question drafted |
| J15.18 | How would you explain the architecture, trade-offs, limitations and future evolution? | Advanced | Question drafted |

## Authoring rules

The inventory is an editorial backlog, not a requirement to create one page per prompt. Related prompts may be combined when they share a learning objective; split them when prerequisites or expected depth differ. Preserve stable IDs and record any consolidation/split mapping rather than silently reusing an ID.

Author in prerequisite order: Stages 0–1 review; Stages 2–5 Java; Stages 6–7 engineering quality and persistence; Stages 8–11 Spring/API/ORM/security; Stages 12–14 distributed systems and operations; Stage 15 alongside Paynex milestones.

## Required answer-page structure

Follow [Learning Content Standards](../../CONTENT_STANDARDS.md) and the [Java master curriculum](../java-flagship-curriculum.md). Use only sections that add value:

1. Problem statement and concise answer.
2. Learning objectives and prerequisites.
3. Conceptual explanation and mental model.
4. Internal working, lifecycle or execution flow.
5. Diagram where useful.
6. Practical code example with version context and expected output.
7. Testing and validation.
8. Common mistakes, edge cases and misconceptions.
9. Best practices and trade-offs.
10. Performance, security and operational implications where relevant.
11. Real-world example and explained follow-ups.
12. Summary, references and review/version notes.

## Related documents

- [Java master curriculum](../java-flagship-curriculum.md)
- [Java technology decision matrix](../java-technology-decision-matrix.md)
- [Stage 0–1 short-answer drafts](stages-0-1-question-bank.md)
- [Stage 0–1 practical exercises](stages-0-1-practical-exercises.md)
- [Learning content standards](../../CONTENT_STANDARDS.md)
- [Logical content contract](../../design/content-data-contract.md)
