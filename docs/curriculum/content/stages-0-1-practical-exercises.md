---
title: Java Stages 0–1 — Practical exercises
status: Draft
content_batch: java-stages-0-1
technology: Java
---

# Java Stages 0–1 — Practical exercises

These exercises are designed for local development. Bytewise does not execute learner code. Each task includes observable acceptance criteria and a suggested validation approach.

## Stage 0 exercise — Set up, compile and diagnose

**Objective:** Verify a JDK installation and demonstrate the complete source-to-bytecode-to-runtime workflow.

**Prerequisites:** Stage 0 lessons 0.1–0.3.

**Tasks**
1. Install a course-supported JDK distribution.
2. Record the output of `java -version` and `javac -version`.
3. Create `HelloBytewise.java` with the traditional class entry point.
4. Compile it from the terminal.
5. Run it and capture the expected output.
6. Introduce a deliberate syntax error, record the compiler diagnostic, fix it and compile again.
7. Compile into a separate output directory using `javac -d`, then launch with `java -cp`.

**Acceptance criteria**
- Both launcher and compiler commands resolve.
- The reported JDK versions are compatible.
- The class compiles and prints the expected line.
- The deliberate syntax error is diagnosed and corrected.
- The learner can explain the purpose of the output directory and class path.
- No generated class files are committed as source artifacts.

**Evidence:** Terminal transcript or screenshots plus a short explanation of each command.

**Extension:** Pass one command-line argument and print it from `args`.

## Stage 1 exercise 1 — Type-aware unit converter

**Objective:** Practise variables, numeric types, arithmetic, methods and input validation.

**Scenario:** Build a command-line converter that converts Celsius to Fahrenheit and Fahrenheit to Celsius.

**Requirements**
- Read a numeric temperature and a conversion direction.
- Keep conversion logic in separate methods.
- Use meaningful names and appropriate numeric types.
- Reject unknown directions and invalid numeric input with a clear message.
- Display the result with a documented precision/formatting choice.
- Do not silently treat invalid input as zero.

**Acceptance criteria**
- Celsius 0 converts to Fahrenheit 32.
- Fahrenheit 32 converts to Celsius 0.
- Negative temperatures are handled.
- Invalid text is rejected without an uncaught parsing exception.
- Unknown conversion directions are rejected.
- Conversion logic can be tested without reading from standard input.

**Suggested tests:** Normal values, negative values, decimal values, invalid text and unsupported direction.

**Extension:** Add a third conversion with explicit unit labels.

## Stage 1 exercise 2 — Number classifier

**Objective:** Practise conditions, boolean expressions, remainder and boundary reasoning.

**Scenario:** Classify an integer as positive, negative or zero, and report whether it is even or odd when applicable.

**Requirements**
- Extract classification logic into methods.
- Handle zero explicitly.
- Use the remainder operator for parity.
- Avoid duplicated condition branches.

**Acceptance criteria**
- Positive even and odd values are classified correctly.
- Negative even and odd values are classified correctly.
- Zero is reported as zero and even.
- Tests cover values around zero, including -1, 0 and 1.

**Extension:** Add a range check and explain the difference between inclusive and exclusive bounds.

## Stage 1 exercise 3 — Array statistics

**Objective:** Practise arrays, loops, indexes, numeric accumulation and edge cases.

**Scenario:** Given an array of integer scores, calculate the minimum, maximum and average.

**Requirements**
- Handle an empty array explicitly; do not divide by zero.
- Use a loop to find minimum and maximum.
- Use a sufficiently wide accumulator for the sum.
- Define how the average is represented and rounded.
- Do not access an index outside the array.

**Acceptance criteria**
- A normal positive array produces the expected minimum, maximum and average.
- A one-element array returns that element for minimum, maximum and average.
- Negative values are handled.
- Empty input produces a documented result or validation error.
- Average calculation does not accidentally use integer division when a fractional result is expected.
- Tests cover a boundary and mixed-sign values.

**Extension:** Return a new sorted copy without mutating the input array.

## Stage 1 exercise 4 — Text analyzer

**Objective:** Practise String APIs, immutability, loops, arrays and equality.

**Scenario:** Analyze a line of text and report its length, trimmed text, number of words and whether it matches a supplied search term ignoring case.

**Requirements**
- Treat null input explicitly in the method contract.
- Distinguish the original string from the trimmed result.
- Define how repeated whitespace is handled when counting words.
- Use content equality rather than reference identity.
- Avoid changing the caller's original String (Strings are immutable).

**Acceptance criteria**
- Leading/trailing spaces do not create extra words.
- Repeated spaces between words are handled according to the documented rule.
- Empty and whitespace-only input are handled.
- Case-insensitive search works.
- Tests include punctuation and non-ASCII text without assuming one Java char always equals one user-perceived character.

**Extension:** Count character/code-point frequencies and explain the distinction between UTF-16 code units and Unicode code points.

## Stage 1 exercise 5 — Method argument behavior lab

**Objective:** Demonstrate pass-by-value for primitives and object references.

**Scenario:** Write three methods: one that reassigns a primitive parameter, one that mutates a mutable object, and one that reassigns a local object parameter.

**Requirements**
- Print or assert caller-visible state before and after each call.
- Explain which copied values are involved.
- Use a small mutable class or StringBuilder for the object mutation example.
- Do not describe the behavior as Java passing objects by reference.

**Acceptance criteria**
- Primitive caller variable remains unchanged after local parameter reassignment.
- Mutation of the shared mutable object is visible to the caller.
- Reassignment of the local reference parameter does not replace the caller's reference.
- The explanation uses the phrase "copied reference value" accurately.

**Extension:** Repeat the experiment with an immutable String and explain why concatenation does not mutate the original.

## Stage 1 exercise 6 — Command-line learner profile

**Objective:** Combine methods, conditions, loops, arrays/strings and input validation in a small program.

**Scenario:** Build a command-line program that collects a learner's name and a fixed set of assessment scores, validates them, then prints a summary.

**Requirements**
- Keep input, validation, calculation and display responsibilities in separate methods.
- Reject blank names.
- Validate scores against a documented range.
- Calculate total and average.
- Classify the result using clearly defined thresholds.
- Handle invalid numeric input and retry or exit with a useful message.
- Do not use global mutable static state to share the profile.

**Acceptance criteria**
- Valid learner data produces a correct summary.
- Blank names and out-of-range scores are rejected.
- Invalid numeric input does not crash the application unexpectedly.
- Average calculations preserve the intended precision.
- The program is decomposed into small, clearly named methods.
- Tests cover valid data, invalid data and threshold boundaries.

**Extension:** Store the profile in a small class with private fields and validated construction. This extension previews Stage 2; do not require object-oriented design concepts to complete the core exercise.

## Review rubric

| Dimension | Meets expectation when |
|---|---|
| Correctness | All acceptance criteria pass, including boundary cases |
| Readability | Names, method boundaries and control flow are understandable |
| Type safety | Types and conversions are intentional; no avoidable lossy casts |
| Input handling | Invalid input is handled explicitly |
| Tests | Tests demonstrate expected behavior and important edge cases |
| Explanation | Learner can explain the relevant Java behavior, not just show output |

**Completion rule:** Reading the exercise page or opening a code editor is not completion. Completion requires the learner to satisfy the acceptance criteria and provide the requested evidence. Bytewise does not execute or grade submitted code in this milestone.
