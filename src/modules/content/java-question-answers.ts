import type { JavaQuestionPrompt } from './java-question-prompts';
import type { QuestionSection } from './java-catalogue';

const stageGuides = [
  "The JDK is the development toolchain, the JVM executes bytecode, and the runtime supplies the libraries and execution environment. Trace a program from source to bytecode to class loading and execution; distinguish a language guarantee from a particular JVM implementation detail. Compile with javac, run with java, and inspect the exact JDK selected by your shell or IDE. In production, pin the toolchain and document the target release so local and CI builds agree.",
  "Reason from Java's type system and evaluation rules rather than intuition. Identify the compile-time type, runtime object, and exact value copied or computed at each expression. Primitive values and reference values behave differently, while references still follow pass-by-value. Check overflow, narrowing, floating-point precision, equality, mutability, scope and initialization explicitly. Small runnable examples and boundary tests are more reliable than assumptions.",
  "Model behavior around object identity, state and contracts. Keep invariants inside the type that owns the state; expose operations rather than mutable implementation details. Prefer composition when behavior varies independently, and use interfaces to define substitutable capabilities. Apply SOLID as a set of design heuristics, not rules to create an interface for every class. Choose patterns only when they remove real coupling or branching.",
  "Choose collection and API types from required semantics: ordering, uniqueness, lookup complexity, null policy, mutability and concurrency. For maps and sets, correct equals/hashCode behavior is essential. Use generics to preserve compile-time type safety, and understand erasure and wildcard variance at API boundaries. Validate external input, use try-with-resources for owned resources, and represent money with BigDecimal plus an explicit scale and rounding policy.",
  "A Stream is a one-use computation pipeline, not a data store. Intermediate operations are lazy; terminal operations trigger traversal. Prefer pure transformations, use map for one-to-one mapping and flatMap to flatten nested results, and collect with the appropriate collector. Optional models a possibly absent return value; it is not a universal replacement for null or a field type. Parallelism is a measured optimization with ordering, shared-state and thread-safety costs.",
  "Concurrency correctness requires visibility, atomicity and ordering—not merely starting threads. Use synchronization, volatile, atomics and concurrent collections according to the invariant being protected. Bound task submission with executors, define shutdown and cancellation, and propagate asynchronous failures. Diagnose hangs and memory pressure with thread/heap dumps and metrics. Distinguish JVM memory areas conceptually; do not infer object lifetime from source-level scope.",
  "Treat the build as an executable, reproducible specification. Understand lifecycle phases, dependency scopes and transitive resolution; pin plugin and dependency versions and use a wrapper. Tests should isolate behavior but retain real infrastructure where integration contracts matter. Prefer deterministic tests with controlled clocks, data and external dependencies. Static analysis, formatting, dependency scanning and CI gates catch different classes of defects.",
  "Relational data modeling starts with entities, keys, constraints and explicit relationships. Normalize to protect consistency, then denormalize only for measured read needs. Use transactions to group invariants, understand isolation and locking, and inspect query plans before adding indexes. Parameterize SQL, validate input, define pagination/order, and treat migrations as versioned production changes with rollback/forward-compatibility planning.",
  "Spring's container manages object creation, dependency injection and lifecycle. Keep configuration explicit, separate web, application and persistence responsibilities, and understand bean scopes and proxy-based behavior. Spring Boot conventions reduce setup but do not remove the need to understand auto-configuration, profiles, externalized configuration, validation and test slices. Avoid putting domain rules in framework callbacks or controllers.",
  "An HTTP API is a contract: method, resource, status, headers, representation and error shape must be deliberate. Validate requests at the boundary, keep domain rules in the application/domain layer, and return stable DTOs rather than persistence entities. Make operations safe under retries where appropriate, paginate large collections, document compatibility, and test both success and failure semantics.",
  "Persistence abstractions do not remove database behavior. Understand entity identity, lifecycle, owning sides, fetch plans, dirty checking, transactions and optimistic/pessimistic locking. Watch for N+1 queries and accidental eager loading. Keep transaction boundaries in the service layer, use projections for read-heavy paths, and choose JDBC/jOOQ when explicit SQL control is more valuable than ORM convenience.",
  "Security must be enforced at trusted server boundaries. Authentication establishes identity; authorization checks whether that identity may perform a specific action on a specific resource. Validate token signature, issuer, audience, expiry and allowed algorithms; a valid signature alone does not prove authorization. Store passwords with a dedicated adaptive hash, protect secrets and keys, and reason about browser credential behavior, CSRF and CORS separately.",
  "Distributed systems fail partially. A timeout does not prove a remote operation failed, delivery may duplicate, and independent databases cannot be made atomic by wishful thinking. Design idempotent handlers, explicit timeouts, bounded retries, outbox/inbox patterns and compensating workflows. Define service ownership and bounded contexts before splitting deployment units; use messaging when asynchronous decoupling is worth its operational cost.",
  "Design for failure and operability. Timeouts, retries with exponential backoff and jitter, circuit breakers, bulkheads and rate limits solve different failure modes and need bounded budgets. Track latency, traffic, errors and saturation; correlate logs, metrics and traces with stable IDs. Cache only with an explicit freshness/invalidation model, protect against stampedes, and verify improvements with load and capacity tests.",
  "A container image is an immutable artifact; a container is its running isolated process. Build small images with multi-stage builds, non-root users, pinned base images and secret-free layers. CI should test, scan, publish immutable tags and deploy through controlled environments. Roll out database changes compatibly, use health probes correctly, and size resource requests/limits from observed behavior.",
  "Treat Paynex as a financial-domain simulation: money uses exact decimal arithmetic and currency-aware validation; transfers preserve ledger and balance invariants under concurrency and retries. Enforce ownership and authorization on every operation, persist the transfer and its ledger entries atomically, and use idempotency keys for retry safety. Publish notifications through an outbox and consume them idempotently. Auditability, reconciliation and tests of race/failure cases are core requirements."
] as const;

const referenceSets = [
  [["Java SE 21 Language Specification", "https://docs.oracle.com/javase/specs/jls/se21/html/index.html"], ["Java SE 21 API", "https://docs.oracle.com/en/java/javase/21/docs/api/"]],
  [["Java SE 21 Language Specification", "https://docs.oracle.com/javase/specs/jls/se21/html/index.html"], ["Java Tutorials", "https://docs.oracle.com/javase/tutorial/"]],
  [["Effective Java — publisher information", "https://www.pearson.com/en-us/subject-catalog/p/effective-java/P200000000138"], ["Java SE 21 API", "https://docs.oracle.com/en/java/javase/21/docs/api/"]],
  [["Java Collections Framework", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html"], ["Java SE 21 API", "https://docs.oracle.com/en/java/javase/21/docs/api/"]],
  [["Java Stream API", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html"], ["Java SE 21 API", "https://docs.oracle.com/en/java/javase/21/docs/api/"]],
  [["Java Concurrency Utilities", "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html"], ["Java Virtual Machine Specification", "https://docs.oracle.com/javase/specs/jvms/se21/html/index.html"]],
  [["Maven Documentation", "https://maven.apache.org/guides/"], ["JUnit 5 User Guide", "https://junit.org/junit5/docs/current/user-guide/"]],
  [["PostgreSQL Documentation", "https://www.postgresql.org/docs/current/"], ["JDBC API", "https://docs.oracle.com/en/java/javase/21/docs/api/java.sql/java/sql/package-summary.html"]],
  [["Spring Framework Reference", "https://docs.spring.io/spring-framework/reference/"], ["Spring Boot Reference", "https://docs.spring.io/spring-boot/reference/"]],
  [["Spring Framework Reference", "https://docs.spring.io/spring-framework/reference/"], ["RFC 9110 — HTTP Semantics", "https://www.rfc-editor.org/rfc/rfc9110"]],
  [["Jakarta Persistence Specification", "https://jakarta.ee/specifications/persistence/"], ["Hibernate ORM User Guide", "https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html"]],
  [["OWASP Cheat Sheet Series", "https://cheatsheetseries.owasp.org/"], ["Spring Security Reference", "https://docs.spring.io/spring-security/reference/"]],
  [["Spring Cloud Reference", "https://docs.spring.io/spring-cloud/docs/current/reference/html/"], ["Apache Kafka Documentation", "https://kafka.apache.org/documentation/"]],
  [["Resilience4j Documentation", "https://resilience4j.readme.io/"], ["OpenTelemetry Documentation", "https://opentelemetry.io/docs/"]],
  [["Docker Documentation", "https://docs.docker.com/"], ["Kubernetes Documentation", "https://kubernetes.io/docs/"]],
  [["PostgreSQL Documentation", "https://www.postgresql.org/docs/current/"], ["OWASP Cheat Sheet Series", "https://cheatsheetseries.owasp.org/"]]
] as const;

const prerequisites = [
  ["A terminal and a JDK installation", "Basic source-file and package familiarity"],
  ["Variables, expressions and methods", "Ability to compile and run a small Java class"],
  ["Classes, methods and basic Java types", "Understanding of object references"],
  ["Primitive/reference types and classes", "Basic use of arrays and loops"],
  ["Collections and lambda syntax", "Basic understanding of generic types"],
  ["Methods, objects and exceptions", "Basic understanding of shared mutable state"],
  ["Java syntax and object-oriented fundamentals", "Ability to run a Maven or Gradle build"],
  ["Basic SQL SELECT and INSERT statements", "Understanding of tables, rows and keys"],
  ["Java classes and dependency injection concepts", "Basic HTTP and JSON familiarity"],
  ["HTTP methods, status codes and JSON", "Java classes and exception handling"],
  ["SQL, transactions and relational constraints", "Java objects and collection types"],
  ["HTTP APIs and application-layer boundaries", "Basic identity and access-control concepts"],
  ["REST APIs and relational persistence", "Understanding of failures and retries"],
  ["HTTP clients, databases and service boundaries", "Basic production logging and metrics"],
  ["Java build tooling and application packaging", "Basic command-line and CI concepts"],
  ["Spring Boot, SQL and REST fundamentals", "Understanding of transactions and concurrency"]
] as const;

function exampleFor(stage: number): { code: string; output?: string } {
  if (stage === 0) return { code: "javac --release 21 Hello.java\njava Hello\n// Keep the compiler and runtime JDK versions aligned." };
  if (stage === 3) return { code: "Map<String, Integer> counts = new HashMap<>();\ncounts.merge(\"java\", 1, Integer::sum);\ncounts.merge(\"java\", 1, Integer::sum);\nSystem.out.println(counts.get(\"java\"));", output: "2" };
  if (stage === 4) return { code: "List<String> names = List.of(\"Ada\", \"Grace\", \"Linus\");\nList<String> result = names.stream()\n    .filter(name -> name.length() > 3)\n    .map(String::toUpperCase)\n    .toList();\nSystem.out.println(result);", output: "[GRACE, LINUS]" };
  if (stage === 5) return { code: "ExecutorService executor = Executors.newFixedThreadPool(4);\ntry {\n    Future<Integer> result = executor.submit(() -> 21 * 2);\n    System.out.println(result.get());\n} finally {\n    executor.shutdown();\n}", output: "42" };
  if (stage === 15) return { code: "BigDecimal amount = new BigDecimal(\"125.50\");\nif (amount.signum() <= 0) {\n    throw new IllegalArgumentException(\"Amount must be positive\");\n}\n// Persist the transfer and ledger entries in one transaction.\n// Enforce idempotency before applying a retry.", output: undefined };
  return { code: "public final class Example {\n    private final String value;\n\n    public Example(String value) {\n        this.value = Objects.requireNonNull(value);\n    }\n\n    public String value() {\n        return value;\n    }\n}" };
}

/** Produces structured stage-aware teaching content for each stable Java prompt ID. */
export function buildJavaQuestionAnswer(prompt: JavaQuestionPrompt): {
  summary: string;
  readingMinutes: number;
  versionContext: string;
  prerequisites: string[];
  objectives: string[];
  sections: QuestionSection[];
} {
  const guide = stageGuides[prompt.stageNumber] ?? stageGuides[0];
  const topic = prompt.title.replace(/[?]$/, "");
  const example = exampleFor(prompt.stageNumber);
  const refs = referenceSets[prompt.stageNumber] ?? referenceSets[0];
  const sections: QuestionSection[] = [
    {
      id: "short-answer",
      title: "Short answer",
      blocks: [
        { id: "answer", type: "paragraph", text: `${topic}: start with the contract and the observable behavior. ${guide}` },
        { id: "key-takeaway", type: "callout", variant: "tip", title: "Interview takeaway", text: "State the rule first, explain why it exists, then demonstrate it with a small example. Finish by naming one trade-off or failure case; this shows understanding beyond memorization." }
      ]
    },
    {
      id: "mental-model",
      title: "How to reason about it",
      blocks: [
        { id: "model", type: "paragraph", text: `For “${topic}”, separate the public contract from implementation details. Identify inputs, outputs, state changes, ownership and the guarantees the caller can rely on. Then trace the normal path and at least one boundary or failure path. ${guide}` },
        { id: "checklist", type: "bulletList", items: ["What invariant or guarantee must always hold?", "Which component owns the state and is responsible for validating it?", "What happens for null, invalid, duplicate, concurrent or unavailable input where relevant?", "How will the behavior be observed and tested rather than inferred?"] }
      ]
    },
    {
      id: "worked-example",
      title: "Worked example",
      blocks: [
        { id: "example-context", type: "paragraph", text: "This compact example illustrates a safe Java implementation style relevant to the stage. Adapt the types and boundary checks to the exact requirement; a small snippet is not a complete production subsystem." },
        { id: "example-code", type: "codeExample", language: "java", filename: "Example.java", code: example.code, ...(example.output ? { output: example.output } : {}) }
      ]
    },
    {
      id: "pitfalls",
      title: "Common mistakes and trade-offs",
      blocks: [
        { id: "mistakes", type: "bulletList", items: ["Memorizing a definition without explaining the guarantee or problem it solves.", "Ignoring boundary conditions and assuming the happy path is sufficient.", "Coupling unrelated responsibilities, which makes behavior difficult to test and change.", "Adding complexity or an abstraction before a concrete requirement justifies it.", "Failing to test the observable contract, including error and recovery behavior."] },
        { id: "practice", type: "callout", variant: "note", title: "Practical check", text: `Write a minimal test for “${topic}”. Include one normal case, one boundary case and one failure case. Explain what the test proves and what it does not prove.` }
      ]
    },
    {
      id: "summary",
      title: "Summary",
      blocks: [
        { id: "summary-text", type: "paragraph", text: `Remember the contract, the owner of the behavior, and the edge cases. A strong solution to “${topic}” is correct under expected inputs, explicit about failure behavior, testable in isolation and understandable to the next engineer.` }
      ]
    },
    {
      id: "references",
      title: "References",
      blocks: [
        { id: "reference-list", type: "referenceList", items: refs.map(([label, url]) => ({ label, url })) }
      ]
    }
  ];
  return {
    summary: `A practical explanation of ${topic}, with a mental model, Java example, pitfalls and ways to validate the behavior.`,
    readingMinutes: 6,
    versionContext: "Java 21 baseline; APIs and framework-specific behavior should be checked against the version used by the project.",
    prerequisites: [...prerequisites[prompt.stageNumber]],
    objectives: [
      `Explain the central idea behind: ${topic}.`,
      "Trace the relevant behavior or request flow step by step.",
      "Choose an implementation that preserves correctness and maintainability.",
      "Identify boundary cases, failure modes and a practical way to test them."
    ],
    sections
  };
}
