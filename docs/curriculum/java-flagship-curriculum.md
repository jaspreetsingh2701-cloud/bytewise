---
title: Bytewise Java master curriculum
status: Proposed
version: 2.0
last_updated: 2026-12-11
source_of_truth: true
related_adrs: []
---

# Bytewise Java master curriculum

## Purpose and status

This consolidated curriculum reconciles the original 12-phase backend-engineering vision with the 16-stage prerequisite sequence. The 12 phases describe broad outcomes; the 16 stages define the learner-facing order. They are two views of one course.

**Status: Proposed.** This is a course map, not a claim that all material is authored or published. The course starts from first principles for learners who may be experienced developers but are new to Java/Spring. Exact JDK, Spring Boot and database versions remain open decisions.

## Graduate outcomes

Learners completing the full path should be able to:
1. Write, debug and explain modern Java, including OOP, functional and concurrent code.
2. Explain JVM execution, memory, garbage collection and performance diagnostics.
3. Build maintainable applications with Maven and automated tests.
4. Model relational data and reason about SQL, indexes, transactions, isolation and locking.
5. Build REST APIs and backend applications with Spring Framework and Spring Boot.
6. Use JDBC, JPA/Hibernate and Spring Data JPA intentionally.
7. Apply authentication, authorization and secure coding.
8. Choose appropriate service boundaries and synchronous/asynchronous communication.
9. Design resilient systems with caching, retries, rate limits, idempotency and observability.
10. Containerize, deliver and operate applications through CI/CD.
11. Explain CQRS, event sourcing, Saga, multi-tenancy and scaling.
12. Apply these concepts in Paynex, a separate educational simulation using synthetic data only.

## Original 12 phases mapped to 16 stages

| Original phase | Intended coverage | Stages |
|---|---|---|
| 1. Java foundations | Core Java, OOP, SOLID, collections, generics, streams, exceptions, concurrency, CompletableFuture, JVM/GC and design patterns | 0–5 |
| 2. Spring Framework | Spring Core, IoC/DI, bean lifecycle, AOP/proxies, Spring MVC/REST | 8–9 |
| 3. Spring Boot | Auto-configuration, starters, profiles, layers, validation, filters/interceptors, Actuator | 8–9, 13 |
| 4. Database and persistence | JDBC, JPA/Hibernate, Spring Data JPA, relationships, transactions, PostgreSQL and MongoDB comparison | 7, 10 |
| 5. Microservices architecture | Monolith/modular monolith/microservices, DDD, service boundaries, database-per-service, gateway, discovery, config and load balancing | 12–13 |
| 6. Inter-service communication | REST, OpenFeign, WebClient, gRPC, Kafka, RabbitMQ, ActiveMQ, Spring Cloud Stream, event-driven design, Saga and Outbox | 12 |
| 7. Security | Spring Security, authn/authz, JWT, OAuth 2.0/OIDC, Keycloak, RBAC and service identity | 11–12 |
| 8. Resilience and performance | Circuit breaker, retry/backoff, rate limiting, bulkhead, timeouts, Redis/distributed caching and idempotency | 12–13 |
| 9. Testing | JUnit 5, Mockito, Spring Boot Test, MockMvc, Testcontainers, WireMock and contract tests | 6, 9–10, 12 |
| 10. Production engineering | Docker/Compose, Kubernetes, CI/CD, GitHub Actions, logging, Prometheus/Grafana and OpenTelemetry | 13–14 |
| 11. Advanced architecture | CQRS, event sourcing, Saga, API versioning, multi-tenancy, database/horizontal scaling and optimization | 12–13, 15 |
| 12. Capstone | Multi-service business application, security, cache, resilience, tests, CI/CD, Docker and architecture docs | 15 |

## 16-stage learning path

### Stage 0 — Developer setup and Java orientation
**Outcome:** Set up a supported JDK, compile/run Java, understand source → bytecode → JVM, and debug a basic program.
**Coverage:** Java language/platform; JDK/JRE/JVM and distributions; source files, packages and entry point; javac/bytecode; classpath/module-path orientation; compile versus runtime errors; IDE/terminal workflow and debugger.
**Practice:** Install/verify JDK; compile/run from terminal and IDE; inspect project structure; diagnose a compile error.

### Stage 1 — Java language foundations
**Outcome:** Write small programs using types, expressions, control flow, methods, arrays, strings and I/O.
**Coverage:** Primitive/reference types; assignment/aliasing/null; conversions, overflow and numeric precision; operators; conditions/loops; methods, overloading and pass-by-value; scope/lifetime/static; arrays; String/StringBuilder, equality and string pool; I/O; debugging and boundary tests.
**Practice:** Calculator, input validator, array/string processors and a CLI application.

### Stage 2 — Object-oriented programming and design
**Outcome:** Model domains with cohesive classes and explain design trade-offs.
**Coverage:** Classes/objects/constructors; encapsulation/access; inheritance/composition; polymorphism/dynamic dispatch; abstract classes/interfaces; overriding/overloading; this/super/final; records/enums; packages; SOLID, cohesion/coupling, UML and immutability; design patterns: Strategy, Factory, Builder, Adapter, Decorator, Observer and dependency injection.
**Practice:** Model a synthetic account/customer domain; refactor inheritance-heavy code; apply patterns only where justified.

### Stage 3 — Core Java APIs and data handling
**Outcome:** Select standard-library abstractions and handle data/failures safely.
**Coverage:** Collections hierarchy; List/Set/Map/Queue; ArrayList/LinkedList; HashMap internals/collisions; equals/hashCode; iterators/fail-fast behavior; generics/bounds/wildcards; Comparable/Comparator; checked/unchecked/custom exceptions; try-with-resources; java.time; BigDecimal; file and stream I/O.
**Practice:** In-memory account registry, transaction lookup, sorting/filtering, file parsing and monetary arithmetic.

### Stage 4 — Modern Java and functional programming
**Outcome:** Use functional Java when it improves clarity.
**Coverage:** Functional interfaces, lambdas, method references, Stream pipeline/laziness, map/flatMap/filter/reduce/collectors, Optional, immutability/side effects, records, switch expressions, pattern matching and version compatibility; parallel-stream trade-offs.
**Practice:** Transform/group/summarize synthetic transactions; compare imperative and functional implementations.

### Stage 5 — Concurrency and JVM foundations
**Outcome:** Identify concurrency hazards and explain runtime behavior.
**Coverage:** Process/thread; Runnable/Callable/Future/ExecutorService; race conditions, visibility and atomicity; synchronized/volatile/locks/atomics; deadlocks; concurrent collections; CompletableFuture; heap/stack/metaspace; GC; class loading; Java Memory Model; profiling, thread and heap diagnostics.
**Practice:** Reproduce/fix a race; use bounded executors; compose async tasks; inspect diagnostics.

### Stage 6 — Build tooling and engineering quality
**Outcome:** Build reproducible projects and useful automated tests.
**Coverage:** Maven structure/lifecycle, scopes/transitive dependencies, plugins/profiles and reproducibility; Gradle comparison; config/secrets hygiene; structured logging; JUnit 5, Mockito, test doubles, unit/integration boundaries, static analysis and dependency hygiene.
**Practice:** Maven project with clear boundaries, deterministic tests and clean-checkout commands.

### Stage 7 — SQL and persistence foundations
**Outcome:** Model relational data and reason about correctness/performance.
**Coverage:** Relational modelling/normalization; keys and constraints; SQL CRUD, joins, aggregation; indexes/query plans; ACID, isolation anomalies and locks; JDBC, PreparedStatement, transactions and connection pools; migration concepts. PostgreSQL is the primary teaching proposal; MySQL and MongoDB are comparisons.
**Practice:** Synthetic account/transfer schema, query plans, constraints and transaction behavior.

### Stage 8 — Spring fundamentals and Spring Boot
**Outcome:** Explain the Spring container and build a structured Boot application.
**Coverage:** Spring Core, IoC/DI, BeanFactory/ApplicationContext, bean scopes/lifecycle, component scanning, constructor injection, annotations, configuration properties/profiles, starters and conditional auto-configuration, AOP/proxies, application layers and Spring MVC foundations.
**Practice:** Layered application; inspect bean wiring/auto-configuration; environment configuration; demonstrate AOP and proxy limitations.

### Stage 9 — REST API engineering
**Outcome:** Deliver validated, documented and testable HTTP APIs.
**Coverage:** Resource modelling; HTTP methods/status/headers; controllers/services/repositories; DTOs; validation and exception handling; filters/interceptors/argument resolvers; pagination/sorting; versioning; idempotency; OpenAPI/Swagger; Spring MVC lifecycle; Spring Boot Test and MockMvc.
**Practice:** Synthetic account API with consistent errors, pagination, docs and integration tests.

### Stage 10 — JDBC, JPA, Hibernate and persistence patterns
**Outcome:** Understand persistence context, ORM trade-offs and transaction correctness.
**Coverage:** JDBC versus ORM; JPA versus Hibernate; Spring Data JPA; entity lifecycle; relationships; lazy/eager fetching and N+1; JPQL/native SQL; dirty checking/flush; transaction boundaries/propagation; optimistic/pessimistic locking; batching; migrations; query tuning; MongoDB document modelling and consistency comparison.
**Practice:** Persist synthetic domain; detect/fix N+1; compare repository, JPQL and JDBC; test locks and transaction boundaries.

### Stage 11 — Security and application correctness
**Outcome:** Protect resources and enforce authorization at trusted boundaries.
**Coverage:** Threat modelling; authn/authz; Spring Security filter chain; password hashing; sessions/tokens/JWT validation; OAuth 2.0/OIDC; Keycloak as a possible provider; roles/authorities/RBAC; request/method authorization; CORS/CSRF; input validation/encoding; secrets; service identity and audit logs.
**Practice:** Secure API routes, test role boundaries and document trust assumptions.

### Stage 12 — Distributed systems, microservices and messaging
**Outcome:** Choose boundaries and communication patterns based on failure, consistency and operational costs.
**Coverage:** Monolith/modular monolith/microservices; DDD/bounded contexts; database-per-service; API Gateway; discovery/config/load balancing; REST/OpenFeign/WebClient/gRPC; Kafka/RabbitMQ/ActiveMQ; Spring Cloud Stream; sync/async; event-driven design; delivery semantics/schema compatibility; idempotent consumers; retries/timeouts/DLQ; Outbox; Saga orchestration/choreography; distributed transactions and eventual consistency.
**Practice:** Begin with modular boundaries; add async workflows only when a concrete requirement justifies them. Compare alternatives without deploying all of them.

### Stage 13 — Resilience, observability and performance
**Outcome:** Diagnose partial failure, load and production behavior.
**Coverage:** Timeouts, retry/backoff/jitter, circuit breakers, bulkheads, rate limiting, backpressure, idempotency, Resilience4j; Redis/distributed cache and Caffeine/local cache; cache-aside/invalidation; health/readiness/liveness; structured logs, metrics, Prometheus/Grafana, OpenTelemetry traces, correlation IDs; profiling, DB/pool monitoring, load/capacity tests and runbooks.
**Practice:** Add bounded resilience, cache a read path, instrument a workflow and investigate a degraded dependency.

### Stage 14 — Containers, CI/CD and deployment
**Outcome:** Package, validate, release and operate repeatably.
**Coverage:** Docker images/layers, multi-stage and non-root images, Compose, config/secrets, GitHub Actions CI, immutable artifacts, CD/environment promotion, migration safety, rollback, backups, deployment strategies, Kubernetes concepts and K3s comparison.
**Practice:** Containerize app, run dependencies with Compose, automate tests/builds and document rollback. Kubernetes is an advanced extension, not a capstone prerequisite.

### Stage 15 — Paynex capstone integration
**Outcome:** Apply the course to a coherent backend domain and explain its design/operational trade-offs.
**Milestones:** P0 domain orientation; P1 modular app foundation; P2 relational persistence; P3 REST APIs; P4 financial correctness; P5 security; P6 async workflows; P7 resilience/observability; P8 delivery and architecture review.
**Coverage:** Domain boundaries; synthetic customers/accounts/transfers/ledger; money/currency; invariants; concurrency/idempotency; audit/reconciliation; authorization; Outbox/events; testing; observability; deployment and architecture docs.
**Safety boundary:** Paynex is a separate educational simulation. Use synthetic data only; never connect to real funds, payment rails, card data or real customer credentials. Do not represent it as a production banking system or compliant financial service. Paynex's repository is authoritative for its domain invariants and architecture decisions.

## Technology stack proposal and decision status

These are teaching reference proposals, not silently approved implementation mandates. See [Java technology decision matrix](java-technology-decision-matrix.md).

| Area | Primary proposal | Alternatives to understand |
|---|---|---|
| Language/runtime | Java 21 LTS candidate | Java 25 LTS |
| Framework | Spring Framework / Spring Boot | Quarkus, Micronaut |
| Database | PostgreSQL | MySQL, MongoDB for document cases |
| Persistence | Spring Data JPA / Hibernate | JDBC, jOOQ |
| Cache | Redis | Caffeine, Hazelcast |
| Search | Elasticsearch | OpenSearch |
| Messaging | RabbitMQ | Kafka, ActiveMQ, cloud messaging |
| API Gateway | Spring Cloud Gateway | Kong, NGINX |
| Service discovery | Eureka | Consul, Kubernetes DNS |
| Security/identity | Spring Security, Keycloak | Other OAuth/OIDC providers |
| Resilience | Resilience4j | Explicit timeout/retry/bulkhead patterns |
| Testing | JUnit 5, Mockito | Testcontainers, WireMock, contract testing |
| Containers | Docker / Compose | Podman |
| Orchestration | Kubernetes | K3s |
| CI/CD | GitHub Actions | Jenkins |
| Metrics/dashboard | Prometheus + Grafana | VictoriaMetrics |
| Tracing | OpenTelemetry | Jaeger backend |
| API docs | OpenAPI / Swagger | Spring REST Docs |
| Build | Maven | Gradle |
| Version control | Git + GitHub | GitLab |

Open decisions: JDK baseline/support window; Spring Boot version; PostgreSQL version; build-tool policy; capstone messaging implementation; whether Keycloak is hands-on or comparative; deployment target. Resolve through ADRs before implementation.

## How alternatives must be taught

For each significant choice explain: what it is; the problem addressed; internal operation; why it exists; when to use/avoid; strengths, weaknesses, cost and failure modes; real-world fit; and why the primary capstone option was selected. Do not implement every alternative, but do not leave theory gaps.

## Learning-platform capabilities

- Topic-wise question banks and curated categories.
- Roadmap with all 16 stages, prerequisites, outcomes and honest availability.
- Reusable 7-, 30-, 60- and 90-day study plans.
- Daily challenge: one question/exercise per day; streak history requires later learner-state persistence.
- Curated resources with source/version/review metadata.
- Practical path: Learning Path → Stage → Lesson → Exercise.
- Learner dashboard, bookmarks and activity heatmap; these depend on identity and durable learner state and are deferred.

These are product capabilities, not claims they are already implemented. Bytewise does not include hosted arbitrary code execution in the initial scope.

## Question and lesson authoring standard

Follow [Learning Content Standards](../CONTENT_STANDARDS.md) and the [logical content contract](../design/content-data-contract.md). A question page should include only useful sections: problem/short answer; objectives/prerequisites; mental model; internals/flow; diagram; code and expected output; testing; mistakes/edge cases; trade-offs; performance/security/operations; real-world example; explained follow-ups; summary/references/version notes. Exercises must state scenario, objective, prerequisites, requirements, constraints, acceptance criteria and validation.

## Content status and release policy

The curriculum and inventory are planning documents. Stage 0–1 answers remain drafts until reviewed. New prompts are not complete answers. Public content requires complete material, metadata, references, version context, technical/editorial review and explicit publication approval. The application catalogue is unchanged by this documentation work.

## Authoring sequence

1. Close version decisions and review Stage 0–1.
2. Author Stages 2–5.
3. Author Stages 6–7.
4. Author Stages 8–11.
5. Author Stages 12–14.
6. Author Stage 15 with Paynex milestones.
7. Validate examples/references and map approved content to application fixtures.

## Related documents

- [Java technology decision matrix](java-technology-decision-matrix.md)
- [Complete Java question inventory](content/java-question-inventory.md)
- [Learning content standards](../CONTENT_STANDARDS.md)
- [Logical content contract](../design/content-data-contract.md)
- [Project scope and progress](../delivery/project-status-and-roadmap.md)
