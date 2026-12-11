---
title: Java Stages 0–1 — Question bank
status: Draft
content_batch: java-stages-0-1
technology: Java
difficulty_range: Beginner
---

# Java Stages 0–1 — Question bank

These question-led pages complement the practical lessons. The short answers below are editorial starting points; a production question page should expand the mental model, examples, edge cases, testing guidance and references as appropriate. Do not present this entire bank as one long page.

## Stage 0 — Developer setup and Java orientation

### Q0.1 — What is the difference between JDK, JRE and JVM?

**Short answer:** The JVM executes Java bytecode. The JRE is the traditional runtime environment containing a JVM and runtime libraries. The JDK is the development kit, including runtime components and tools such as `javac`.

**Reasoning:** A developer needs the compiler and other development tools, which is why installing a JDK is the normal setup. Modern Java distributions commonly ship a JDK without requiring a separately installed JRE package.

**Common misconception:** Treating JDK, JRE and JVM as three interchangeable names for the same thing.

**Follow-up:** Why might `java -version` work while `javac -version` fails?

### Q0.2 — How does Java source code become executable?

**Short answer:** In the conventional workflow, `javac` compiles `.java` source into `.class` files containing bytecode. A Java launcher starts a JVM implementation, which loads and executes the classes.

**Reasoning:** Bytecode is defined independently of a particular processor instruction set. A compatible JVM implementation provides the execution environment. Runtime implementations may interpret bytecode and JIT-compile frequently executed code.

**Common misconception:** Saying that `javac` directly compiles every Java program into one native executable.

**Follow-up:** What are class loading, verification and JIT compilation?

### Q0.3 — Why is Java considered platform-independent?

**Short answer:** Java class files use a defined bytecode format, and compatible JVM implementations exist for different platforms.

**Qualification:** Portability is not automatic for every application. Native libraries, filesystem assumptions, environment variables, encodings, external commands and vendor-specific APIs can introduce platform dependencies.

**Follow-up:** What does "write once, run anywhere" depend on?

### Q0.4 — What is the role of the `main` method?

**Short answer:** In the traditional class-based launch form taught here, the launcher invokes the recognized entry-point method `public static void main(String[] args)`.

**Reasoning:** `static` allows invocation without first constructing an instance. The string array carries command-line arguments.

**Qualification:** Newer Java releases provide additional launch/entry-point forms. The course's beginner baseline should explicitly state which form it teaches.

**Follow-up:** What is the difference between command-line arguments and standard input?

### Q0.5 — What is the difference between a compile-time error and a runtime exception?

**Short answer:** A compile-time error prevents the source from compiling. A runtime exception occurs while an already compiled program is executing.

**Reasoning:** Compilation checks language and type rules, but it cannot prove that every execution path is logically correct or that runtime data will be valid.

**Follow-up:** What is a logic error, and why might it produce no exception?

## Stage 1 — Java language foundations

### Q1.1 — What is the difference between primitive and reference types?

**Short answer:** A primitive variable holds a primitive value. A reference variable holds a reference value identifying an object or array, or it may hold `null`.

**Reasoning:** Assigning a primitive copies its value. Assigning a reference copies the reference value; both variables may then identify the same object.

**Common misconception:** Assuming a reference variable contains an entire object or that assigning it clones the object.

**Follow-up:** What changes when the referenced object is mutable versus immutable?

### Q1.2 — What happens when integer division is used in Java?

**Short answer:** When both operands are integral types, integer division discards the fractional part toward zero.

**Example:** `5 / 2` evaluates to `2`; `5.0 / 2` evaluates to `2.5`.

**Common misconception:** Assuming integer division rounds to the nearest integer.

**Follow-up:** How do negative operands affect truncation toward zero?

### Q1.3 — What is integer overflow in Java?

**Short answer:** An integral calculation can produce a value outside the type's representable range. Ordinary integer arithmetic wraps according to the language's defined two's-complement behavior; it does not automatically throw an overflow exception.

**Practical implication:** Validate bounds or use methods such as `Math.addExact` when overflow must be detected.

**Follow-up:** Why can an overflow bug be especially dangerous in allocation sizes or financial/domain calculations?

### Q1.4 — What is the difference between widening and narrowing conversion?

**Short answer:** Widening converts to a type with a broader range/precision under the language's conversion rules. Narrowing may lose information and often requires an explicit cast.

**Example:** Casting `130` to `byte` does not reject the value; the resulting byte is `-126`.

**Common misconception:** Believing an explicit cast validates that a value fits.

**Follow-up:** What is numeric promotion in an arithmetic expression?

### Q1.5 — Why can `0.1 + 0.2` differ from `0.3`?

**Short answer:** Binary floating-point formats cannot represent every decimal fraction exactly, so rounding occurs during representation and arithmetic.

**Practical implication:** Use `BigDecimal` with an explicit rounding policy for decimal calculations that require decimal semantics, such as monetary amounts.

**Follow-up:** Why is `new BigDecimal(0.1)` not equivalent to constructing from the decimal string `"0.1"`?

### Q1.6 — What is the difference between `==` and `equals()`?

**Short answer:** For primitives, `==` compares values. For references, `==` compares identity (whether both references identify the same object). `equals()` compares logical equality as defined by the object's class.

**Example:** Two separately created `String` instances can contain equal text while `first == second` is false and `first.equals(second)` is true.

**Common misconception:** Relying on string interning or literal pooling to use `==` for text comparison.

**Follow-up:** What contract should a class preserve between `equals()` and `hashCode()`? (Detailed treatment belongs to Stage 3.)

### Q1.7 — Why are Java Strings immutable?

**Short answer:** A String's character sequence cannot be changed after the String object is created. Operations that appear to modify text return another String.

**Reasoning:** Immutability makes strings easier to share safely and supports stable behavior for operations such as hashing. Repeated concatenation in a loop can create many intermediate String objects; `StringBuilder` is often more suitable for incremental construction.

**Common misconception:** Calling `concat` changes the existing String in place.

**Follow-up:** When should `StringBuilder` be preferred?

### Q1.8 — What is method overloading?

**Short answer:** A class can declare methods with the same name but different parameter lists. The compiler resolves an applicable overload using the invocation's compile-time types and overload-resolution rules.

**Important constraint:** Changing only the return type does not create a valid overload.

**Follow-up:** How does overloading differ from overriding? (Overriding is covered in Stage 2.)

### Q1.9 — Is Java pass-by-value or pass-by-reference?

**Short answer:** Java is always pass-by-value. The method parameter receives a copy of the argument value. For an object argument, the copied value is a reference.

**Reasoning:** Mutating the shared object through the copied reference may be visible to the caller. Reassigning the local parameter does not replace the caller's variable.

**Common misconception:** Calling Java object arguments "pass-by-reference" because mutation can be observed by the caller.

**Follow-up:** What changes when an object is immutable?

### Q1.10 — What is the difference between an array and an ArrayList?

**Short answer:** An array has a fixed length after creation and can hold primitives or references. `ArrayList` is a resizable collection of reference elements (with primitives represented through wrapper types when needed).

**Scope note:** ArrayList and the Collections Framework receive deeper coverage in Stage 3.

**Follow-up:** What exception occurs when an array index is outside its valid range?

### Q1.11 — What does `static` mean in Java?

**Short answer:** A static member belongs to the class rather than to an individual instance.

**Reasoning:** A static method can be called without constructing an instance, but it does not have an implicit `this` reference. It can directly access static members, not instance members without an object reference.

**Common misconception:** Assuming `static` means a value is immutable or globally safe to mutate.

**Follow-up:** When is mutable static state a design risk?

### Q1.12 — What is variable scope?

**Short answer:** Scope is the region of source code where a declared name can be used. Lifetime concerns how long the associated storage/value exists during execution; scope and lifetime are related but not identical concepts.

**Example:** A variable declared inside a method block cannot be accessed outside that block.

**Follow-up:** How do local variables, parameters, instance fields and static fields differ?

## Editorial follow-up work

Before publication, expand each question with the relevant content-standard sections: objectives, prerequisites, mental model, complete examples where useful, testing/edge cases, common mistakes, practical implications, summary and reliable references. Questions that overlap should cross-link rather than repeat the same explanation.
