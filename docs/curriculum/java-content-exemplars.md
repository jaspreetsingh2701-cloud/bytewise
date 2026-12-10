---
title: Bytewise Java content exemplars
status: Proposed
version: 0.1
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise Java content exemplars

## 1. Purpose

This document turns the Java curriculum and learning-content standards into concrete editorial examples. It demonstrates the expected depth and structure of:

- A question-led learning page.
- A practical lesson.
- An exercise with testable acceptance criteria.
- Cross-links between question content and the practical path.

These are editorial prototypes, not final published course content or application fixtures. They help validate content quality and the future content contract before we author a large question bank or build the CMS.

## 2. Editorial rules demonstrated

- Teach the mental model before presenting a memorized interview answer.
- Distinguish Java language guarantees from implementation details of a particular JVM or JDK.
- State assumptions and version context.
- Keep code examples small enough to reason about, but complete enough to run when presented as runnable.
- Include tests that demonstrate behavior and edge cases.
- Explain why common incorrect approaches fail.
- Connect concepts to practical engineering work without forcing every lesson into the Paynex capstone.
- Use optional sections only when they add value; do not render empty headings.
- Make estimates explicit and distinguish reading time from hands-on effort.

## 3. Question exemplar: Is Java pass-by-value or pass-by-reference?

### Metadata

| Field | Proposed value |
|---|---|
| Technology | Java |
| Primary topic | Method invocation and parameter passing |
| Suggested category | Java Fundamentals |
| Difficulty | Beginner |
| Estimated reading time | 8 minutes |
| Estimated practice time | 15–20 minutes |
| Prerequisites | Variables, primitive types, objects and methods |
| Related topics | Primitive and reference types; object identity; immutability |
| Related practical lesson | Method parameters and object behavior |
| Version context | Core Java language behavior; confirm examples against the selected course JDK before publication |

### The question

**Is Java pass-by-value or pass-by-reference? What happens when a method changes a primitive parameter or modifies an object passed to it?**

### Short answer

Java is always pass-by-value. When an argument is passed to a method, Java copies the value into the method parameter.

- For a primitive, the copied value is the primitive value.
- For an object reference, the copied value is the reference. The caller and method parameter initially refer to the same object, but the method cannot replace the caller's variable by reassigning its local parameter.

This distinction explains why a method can mutate an object that the caller can still observe, while reassigning the method parameter does not reassign the caller's variable.

### Learning objectives

After this page, a learner should be able to:

1. Explain what Java copies during a method invocation.
2. Predict the effect of changing a primitive parameter.
3. Distinguish mutating an object from reassigning a reference parameter.
4. Explain why observing an object mutation does not mean Java passes references by reference.
5. Write small tests that verify the behavior.

### Build the mental model

Think of a variable holding either:

- A primitive value, such as the integer `10`; or
- A reference value that identifies an object.

When a method is called, the parameter receives a copy of the argument's value. If that value is an object reference, both the caller's variable and the parameter contain reference values that identify the same object.

The reference itself is copied. The object is not automatically copied.

### Example 1: primitive parameter

```java
public class ParameterExample {
    static void changeNumber(int value) {
        value = 99;
    }

    public static void main(String[] args) {
        int original = 10;

        changeNumber(original);

        System.out.println(original); // 10
    }
}
```

The method receives its own copy of the integer value. Updating the local parameter does not change `original`.

### Example 2: mutating an object

```java
class Profile {
    String city;

    Profile(String city) {
        this.city = city;
    }
}

public class ObjectParameterExample {
    static void changeCity(Profile profile) {
        profile.city = "Delhi";
    }

    public static void main(String[] args) {
        Profile user = new Profile("Pune");

        changeCity(user);

        System.out.println(user.city); // Delhi
    }
}
```

The local parameter contains a copy of the reference value. Both references identify the same `Profile` object. The method changes that object's field, so the caller observes the mutation.

### Example 3: reassigning the local reference

```java
static void replaceProfile(Profile profile) {
    profile = new Profile("Mumbai");
}

public static void main(String[] args) {
    Profile user = new Profile("Pune");

    replaceProfile(user);

    System.out.println(user.city); // Pune
}
```

The method assigns a different reference to its local parameter. It does not change the caller's `user` variable.

### Testing and validation

A learner should predict each output before running the examples. Then verify the behavior with a small JUnit test or a simple main method.

Suggested checks:

| Test case | Expected observation |
|---|---|
| Method changes a primitive parameter | Caller primitive remains unchanged |
| Method changes a mutable object's field | Caller observes the changed field |
| Method reassigns its object parameter | Caller still refers to the original object |
| Method mutates an immutable object through an available API | No in-place mutation occurs; a new value/object may be returned |

Example assertion:

```java
@Test
void reassigningParameterDoesNotReplaceCallersReference() {
    Profile user = new Profile("Pune");

    replaceProfile(user);

    assertEquals("Pune", user.city);
}
```

The final published version should include the complete imports and test class if the snippet is presented as a standalone runnable example.

### Common mistakes

1. **Saying Java passes objects by reference.** This confuses a copied reference value with pass-by-reference parameter semantics.
2. **Assuming pass-by-value means the object is copied.** Only the reference value is copied; the referenced object is shared.
3. **Confusing mutation with reassignment.** Changing an object's state and assigning a new reference to a local parameter are different operations.
4. **Using primitive examples alone to explain all parameter behavior.** Include both primitive and reference examples.
5. **Assuming every object can be mutated.** Immutability and API design determine whether observable state can change.

### Best practices and design implications

- Prefer methods whose names and contracts make mutation clear.
- Avoid surprising mutation of caller-owned objects when a return value or immutable type would be clearer.
- Use immutable value objects where they simplify reasoning and thread safety.
- Do not rely on callers understanding hidden side effects; document meaningful mutation behavior.
- In code reviews, distinguish changing an object's state from changing which object a variable refers to.

### Follow-up questions

1. What is the difference between a primitive variable and an object reference?
2. What does object immutability mean in Java?
3. Why can two variables refer to the same object?
4. What is the difference between `==` and `equals()` for objects?
5. How do arrays behave when passed to methods?
6. Does Java copy an object when a method receives an object argument?

### Real-world relevance

This behavior matters when passing collections, DTOs and domain objects into service methods. A method that mutates a shared collection may affect other code that holds a reference to it. Understanding the parameter model helps developers reason about side effects, API contracts, defensive copying and thread safety.

### Summary

Java copies argument values at method invocation. For object arguments, the copied value is an object reference. Mutating the referenced object can be visible to the caller; reassigning the method's local parameter cannot replace the caller's variable.

### References to add before publication

- Official Java Language Specification section covering method invocation and argument passing.
- Official Java documentation for classes, objects and reference values.
- JUnit documentation for the testing example.

The content reviewer should add exact official URLs and confirm the course JDK context before publishing.

## 4. Practical lesson exemplar: Classes, objects and encapsulation

### Metadata

| Field | Proposed value |
|---|---|
| Technology | Java |
| Learning path | Java to production backend engineering |
| Stage | 2 — Object-oriented programming and design |
| Module | Classes and object behavior |
| Primary topic | Classes, objects and encapsulation |
| Difficulty | Beginner |
| Estimated reading time | 12 minutes |
| Estimated hands-on time | 35–50 minutes |
| Prerequisites | Java language foundations; variables and methods |
| Related questions | Is Java pass-by-value?; What is encapsulation?; What makes an object immutable? |
| Paynex dependency | None; use a standalone practice domain |

### Purpose

Learn how a class defines state and behavior, how objects hold their own state, and how encapsulation protects valid object state from arbitrary external changes.

### Learning outcomes

By the end, the learner can:

- Define a class with fields, constructors and methods.
- Create multiple objects from the same class.
- Explain the difference between class and object.
- Restrict direct field access.
- Validate state changes through methods.
- Write tests for valid and invalid operations.

### Concept explanation

A class is a definition that describes the data and behavior its objects expose. An object is a runtime instance created from that class.

Encapsulation means keeping an object's internal representation controlled behind a public contract. It is not simply making every field private and generating getters/setters. The class should own the rules that keep its state valid.

### Worked example: a bounded reading-list item

```java
public class ReadingItem {
    private final String title;
    private boolean completed;

    public ReadingItem(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title is required");
        }

        this.title = title;
        this.completed = false;
    }

    public String getTitle() {
        return title;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void markCompleted() {
        completed = true;
    }
}
```

Usage:

```java
ReadingItem javaBook = new ReadingItem("Effective Java");
ReadingItem springBook = new ReadingItem("Spring in Action");

javaBook.markCompleted();

System.out.println(javaBook.isCompleted());   // true
System.out.println(springBook.isCompleted()); // false
```

Each object has its own state. The class controls how that state is initialized and changed.

### Why not expose every field?

If `completed` were public, any caller could assign arbitrary values directly. If the class later needs rules such as completion timestamps or audit events, direct field access makes those rules harder to enforce consistently.

A behavior-oriented method such as `markCompleted()` communicates intent and provides one place to maintain invariants.

### Testing and validation

Tests should cover:

- A valid title is accepted.
- A null or blank title is rejected.
- New items begin incomplete.
- Calling `markCompleted()` changes the state.
- Completing one object does not change another object.

Example:

```java
@Test
void eachReadingItemMaintainsIndependentState() {
    ReadingItem first = new ReadingItem("Effective Java");
    ReadingItem second = new ReadingItem("Spring in Action");

    first.markCompleted();

    assertTrue(first.isCompleted());
    assertFalse(second.isCompleted());
}
```

### Common mistakes

- Treating encapsulation as private fields plus unrestricted setters.
- Putting validation only in the UI instead of enforcing it in the domain object.
- Making every method public without considering the class contract.
- Using inheritance when composition would be simpler.
- Creating mutable objects without defining who owns and may change their state.

### Best practices

- Keep invariants inside the object that owns the state.
- Expose behavior rather than implementation details.
- Use immutable fields when values should not change after construction.
- Keep classes focused on one coherent responsibility.
- Test observable behavior rather than private implementation details.

### Exercise: Build a reading-list manager

Create a small command-line program that manages a collection of `ReadingItem` objects.

**Requirements**

1. Add a reading item with a nonblank title.
2. List all items and their completion state.
3. Mark an item complete by a stable identifier chosen by the learner.
4. Reject unknown identifiers with a clear error.
5. Keep each item's state independent.
6. Do not expose mutable internal collection state directly to callers.

**Acceptance criteria**

- A valid item can be added and listed.
- Blank titles are rejected.
- An item can be marked complete.
- Completing one item does not affect other items.
- Unknown identifiers do not silently modify another item.
- Unit tests cover normal behavior and the specified error cases.
- The collection manager does not return its mutable internal list directly.

**Suggested validation**

Write JUnit tests for each acceptance criterion. Include at least one test that attempts to mutate a collection returned by the manager and verify that internal state remains protected according to the chosen API contract.

**Extension challenges**

- Add a due date using the Java date/time API.
- Add filtering for completed and incomplete items.
- Sort items without changing the manager's stored order.
- Introduce an interface only if a second implementation creates a real need.

### Related question pages

- Is Java pass-by-value or pass-by-reference?
- What is encapsulation?
- What makes a class immutable?
- Composition versus inheritance.
- What is the difference between `==` and `equals()`?

### Lesson completion

A learner should be able to explain the class/object distinction, demonstrate encapsulation, complete the exercise and pass the acceptance tests. Opening the lesson or reading the page alone must not count as practical completion.

## 5. Cross-linking example

The two exemplars demonstrate the intended relationship:

- The question page explains a language concept and includes a focused validation example.
- The practical lesson teaches a broader skill and links to the question when parameter passing or object state becomes relevant.
- The exercise uses a separate non-financial domain and does not depend on Paynex.
- Paynex links should be introduced only when the learner has acquired the necessary prerequisites and the capstone milestone provides a meaningful application.

Links should be typed relationships, not copied titles embedded in content. Candidate relationship types include prerequisite, reinforces, practical application, follow-up and related concept. The final controlled vocabulary belongs in the approved content contract.

## 6. Editorial review checklist

Before a question or lesson is marked ready for publication, reviewers should confirm:

- [ ] The intended learner level and prerequisites are clear.
- [ ] The explanation is technically accurate and distinguishes language guarantees from implementation details.
- [ ] Code is complete enough for its stated purpose and includes version context.
- [ ] Expected output or behavior is stated.
- [ ] Tests validate meaningful behavior and edge cases.
- [ ] Common mistakes are realistic and explained.
- [ ] Best practices include rationale and trade-offs.
- [ ] Follow-up questions deepen the concept rather than repeat it.
- [ ] References point to reliable primary sources.
- [ ] Related-content links use stable content references.
- [ ] Reading and hands-on estimates are separate.
- [ ] No unsupported claims of execution or verification are made.
- [ ] Content is original and does not reproduce another site's wording or distinctive presentation.

## 7. Open questions

1. Should question and lesson content be authored in Markdown with validated frontmatter, a structured block format, or another format?
2. Which code syntax-highlighting and diagram formats should the content contract support?
3. Should question pages support multiple answer variants for different Java versions?
4. How should references and review dates be represented in the future contract?
5. What minimum reviewer evidence is required before technical content can be published?

These decisions should be resolved as part of the detailed content contract and CMS authoring design.

## 8. Related documents

- [Java flagship curriculum](java-flagship-curriculum.md)
- [Learning content standards](../CONTENT_STANDARDS.md)
- [Content data contract and mock-first strategy](../design/content-data-contract.md)
- [Content taxonomy and relationships](../design/content-taxonomy-and-relationships.md)
