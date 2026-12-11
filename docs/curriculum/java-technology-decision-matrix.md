---
title: Java course technology decision matrix
status: Proposed
version: 1.0
last_updated: 2026-12-11
source_of_truth: true
related_adrs: []
---

# Java course technology decision matrix

## Purpose and status

This document preserves the original course technology choices and comparison set. It is a teaching/capstone planning proposal, not an approved deployment architecture. Material implementation choices must be recorded through the repository ADR process before becoming binding.

## Selection matrix

| Capability | Primary teaching proposal | Alternatives | Comparison topics |
|---|---|---|---|
| Language/runtime | Java 21 LTS candidate | Java 25 LTS | Support lifecycle, language features, compatibility and ecosystem readiness |
| Framework | Spring Framework / Spring Boot | Quarkus, Micronaut | Startup/runtime model, ecosystem, programming model and operational footprint |
| Database | PostgreSQL | MySQL; MongoDB for document use cases | SQL behavior, types, indexes, transactions, modelling and operations |
| Persistence | Spring Data JPA / Hibernate | JDBC, jOOQ | Abstraction, SQL control, mapping, performance and complexity |
| Cache | Redis | Caffeine, Hazelcast | Local/distributed scope, data structures, consistency and invalidation |
| Search | Elasticsearch | OpenSearch | Indexing/search model, operations, licensing and ecosystem |
| Messaging | RabbitMQ | Kafka, ActiveMQ, managed cloud messaging | Queue vs log, ordering, delivery, retention, routing, throughput and operations |
| API Gateway | Spring Cloud Gateway | Kong, NGINX | Routing, filters/plugins, policy, performance and operational ownership |
| Service discovery | Eureka | Consul, Kubernetes DNS | Registration, health, discovery model and platform coupling |
| Identity provider | Keycloak with Spring Security | Other OAuth 2.0/OIDC providers | Protocol support, identity lifecycle, operations and deployment burden |
| Resilience | Resilience4j | Explicit timeout/retry/bulkhead patterns | Policy composition, metrics, state, testing and failure amplification |
| Testing | JUnit 5 + Mockito | Testcontainers, WireMock, contract testing | Fidelity, isolation, speed, reproducibility and maintenance |
| Containerization | Docker + Compose | Podman | Image compatibility, runtime model, local workflows and security |
| Orchestration | Kubernetes | K3s | Scheduling, networking, scaling, operational complexity and resource needs |
| CI/CD | GitHub Actions | Jenkins | Hosted/self-managed, pipeline-as-code, extensibility, secrets and cost |
| Metrics/dashboard | Prometheus + Grafana | VictoriaMetrics | Collection, retention, query language, visualization and operations |
| Distributed tracing | OpenTelemetry | Jaeger | Instrumentation standard versus backend/storage/UI responsibilities |
| API documentation | OpenAPI / Swagger | Spring REST Docs | Contract-first versus code/documentation coupling and verification |
| Build | Maven | Gradle | Convention, lifecycle, dependency model, flexibility and build performance |
| Version control | Git + GitHub | GitLab | Hosting, collaboration, CI integration, access controls and workflow |

## Required teaching template

For each primary option and meaningful alternative, explain:

1. What it is and the problem it addresses.
2. How it works internally at a learner-appropriate depth.
3. Why the capability exists and what constraints it introduces.
4. When it is appropriate and when it is not.
5. Strengths, weaknesses, operational cost and failure modes.
6. Real-world workload fit and selection criteria.
7. Why the capstone uses (or does not use) it.

Do not implement every alternative. The objective is conceptual breadth and informed selection, not disconnected demos.

## Capstone guardrails

- Start Paynex as a modular monolith. Do not add microservices, gateway, discovery or broker merely to demonstrate tools.
- Add distributed components only when a milestone has a requirement that justifies them.
- Use synthetic data only; Paynex is not connected to real financial rails or accounts.
- Confirm current version support, licensing, security posture and operating cost before adoption.
- Record accepted implementation decisions in docs/decisions and link the relevant ADR from the curriculum.

## Open decisions

- Java 21 versus Java 25 baseline and support policy.
- Spring Boot / Spring Framework version.
- PostgreSQL version and local/CI test strategy.
- Whether Maven remains the sole build tool.
- RabbitMQ versus Kafka for the first justified asynchronous workflow.
- Whether Keycloak is hands-on or remains a comparison topic.
- Whether Kubernetes is conceptual-only or an optional deployment extension.
