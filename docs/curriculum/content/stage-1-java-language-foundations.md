---
title: Java Stage 1 — Language foundations
status: Draft
content_batch: java-stages-0-1
stage: 1
technology: Java
difficulty: Beginner
version_context: Core Java language behavior. Examples use conventional syntax broadly supported by Java 8 and later unless a note says otherwise. Confirm the course JDK baseline before publication.
estimated_reading_minutes: 110
estimated_hands_on_minutes: 150
---

# Stage 1 — Java language foundations

## Stage outcome

You can write small Java programs using variables, types, expressions, control flow, methods, arrays and strings. You can reason about scope, conversions, numeric boundaries and method arguments, and you can test behavior with normal and edge-case inputs.

The stage builds on Stage 0: you should be able to compile and launch a small class from a terminal or IDE.

## Lesson 1.1 — Variables, types and values

A variable is a named storage location with a declared type. The type determines which values can be assigned and which operations are available.

```java
int age = 36;
double temperature = 24.5;
boolean isPublished = true;
char grade = 'A';
String technology = "Java";
```

Java has eight primitive types:

| Type | Broad purpose | Example |
|---|---|---|
| `byte` | Small signed integer | `byte retries = 3;` |
| `short` | Short signed integer | `short year = 2026;` |
| `int` | General-purpose 32-bit integer | `int count = 42;` |
| `long` | 64-bit integer | `long views = 3_000_000L;` |
| `float` | 32-bit binary floating point | `float ratio = 0.5f;` |
| `double` | 64-bit binary floating point | `double price = 19.99;` |
| `char` | 16-bit UTF-16 code unit | `char initial = 'J';` |
| `boolean` | Truth value | `boolean active = false;` |

`String` is a reference type provided by the Java platform, not a primitive type. Arrays and objects are also reference types.

### Declaration, initialization and reassignment

```java
int score;          // declaration
score = 10;         // assignment
score = score + 5; // reassignment; score is now 15
```

A local variable must be definitely assigned before it is read. Instance fields and static fields receive default values when their containing object/class is initialized; local variables do not receive the same automatic default initialization.

Prefer names that communicate meaning: `retryCount` is clearer than `x`. Use `final` when a local variable should not be reassigned after initialization.

## Lesson 1.2 — Primitive and reference types

A primitive variable holds a primitive value. A reference variable holds a reference value that identifies an object or array; it does not contain the entire object inline as an ordinary local variable.

```java
int first = 10;
int second = first;
second = 20;

System.out.println(first);  // 10
System.out.println(second); // 20
```

The primitive value is copied when assigned.

Now consider an object reference:

```java
StringBuilder first = new StringBuilder("Java");
StringBuilder second = first;

second.append(" learning");

System.out.println(first); // Java learning
System.out.println(second); // Java learning
```

The reference value is copied. Both variables initially refer to the same mutable object. The assignment did not clone the object.

A reference can also be `null`, meaning it does not currently refer to an object:

```java
String name = null;
// name.length(); // would throw NullPointerException
```

Check whether a reference may be null before dereferencing it, or design APIs so null is not an allowed value.

## Lesson 1.3 — Operators, expressions and conversions

Java expressions combine values and operators. Common operator groups include:

- Arithmetic: `+`, `-`, `*`, `/`, `%`.
- Comparison: `==`, `!=`, `<`, `<=`, `>`, `>=`.
- Logical: `&&`, `||`, `!`.
- Assignment: `=`, `+=`, `-=`, `*=`.
- Increment/decrement: `++`, `--`.

### Integer division and overflow

```java
System.out.println(5 / 2);     // 2
System.out.println(5.0 / 2);   // 2.5
System.out.println(5 % 2);     // 1
```

When both operands of integer division are integral types, the fractional part is discarded toward zero. This is not rounding.

Integer arithmetic can overflow its representable range. Java integer overflow does not automatically throw an exception:

```java
int maximum = Integer.MAX_VALUE;
System.out.println(maximum + 1); // Integer.MIN_VALUE
```

If a calculation must detect overflow, use an appropriate checked operation such as `Math.addExact` or validate bounds before calculating.

### Widening and narrowing conversions

Some conversions happen implicitly when they are safe in the language's type system, such as assigning an `int` to a `long`. A narrowing conversion may require an explicit cast and can lose information:

```java
int count = 130;
byte small = (byte) count;
System.out.println(small); // -126
```

Do not assume a cast validates a value. It changes how the value is represented and may truncate or wrap according to the conversion rules.

### Floating-point precision

Binary floating-point values cannot represent every decimal fraction exactly:

```java
System.out.println(0.1 + 0.2); // commonly prints 0.30000000000000004
```

Use floating-point types for approximate scientific/measurement calculations when appropriate. For decimal financial calculations, use `BigDecimal` with an explicit scale and rounding policy; do not construct it from a binary `double` when exact decimal input is intended.

## Lesson 1.4 — Conditions and loops

Use `if` when behavior depends on a boolean condition:

```java
int score = 78;

if (score >= 90) {
    System.out.println("Excellent");
} else if (score >= 60) {
    System.out.println("Pass");
} else {
    System.out.println("Try again");
}
```

Use `switch` when selecting among discrete alternatives. Choose the switch form appropriate to the selected course JDK and explain its version requirements.

### Loops

A `for` loop is useful when the iteration structure is known:

```java
for (int index = 0; index < 3; index++) {
    System.out.println(index);
}
```

A `while` loop repeats while its condition remains true:

```java
int attempts = 0;
while (attempts < 3) {
    attempts++;
}
```

A do-while loop checks its condition after the body, so it executes at least once.

Watch for off-by-one errors. For an array of length `n`, valid indexes are `0` through `n - 1`; the condition `index < n` is normally correct when iterating every element.

Use `break` and `continue` sparingly. A loop should make its termination condition easy to understand.

## Lesson 1.5 — Methods, parameters and return values

A method gives a behavior a name and defines its inputs and output.

```java
static int calculateTotal(int unitPrice, int quantity) {
    return unitPrice * quantity;
}

public static void main(String[] args) {
    int total = calculateTotal(25, 3);
    System.out.println(total); // 75
}
```

The method declaration includes a return type, method name and parameter list. A `void` method does not return a value. Parameters are local to the method invocation.

### Overloading

Methods may share a name when their parameter lists differ:

```java
static int add(int left, int right) {
    return left + right;
}

static double add(double left, double right) {
    return left + right;
}
```

The compiler selects an applicable overload based on the invocation's compile-time argument types and the language's overload-resolution rules. A different return type alone is not enough to overload a method.

### Scope and lifetime

A local variable is available only within its declared scope. A parameter is local to its method invocation. An instance field belongs to an object; a static field belongs to the class. Avoid using mutable static fields as a shortcut for sharing application state.

## Lesson 1.6 — Java is always pass-by-value

Java passes argument values to methods. The method parameter receives a copy of the argument value.

For a primitive, the copied value is a primitive:

```java
static void change(int value) {
    value = 99;
}

public static void main(String[] args) {
    int original = 10;
    change(original);
    System.out.println(original); // 10
}
```

For an object, the copied value is a reference. The caller and parameter can therefore refer to the same object:

```java
static void rename(StringBuilder value) {
    value.append(" Bytewise");
}

public static void main(String[] args) {
    StringBuilder title = new StringBuilder("Hello");
    rename(title);
    System.out.println(title); // Hello Bytewise
}
```

Reassigning the local parameter does not reassign the caller's variable:

```java
static void replace(StringBuilder value) {
    value = new StringBuilder("Replacement");
}

public static void main(String[] args) {
    StringBuilder title = new StringBuilder("Original");
    replace(title);
    System.out.println(title); // Original
}
```

The precise explanation is not "objects are passed by reference". Java copies the reference value. Mutation through that reference may be visible to other references to the same mutable object; local parameter reassignment is not visible as a reassignment of the caller's variable.

## Lesson 1.7 — Arrays and strings

### Arrays

An array stores a fixed number of elements of one component type. Indexes start at zero.

```java
int[] scores = {80, 90, 75};

System.out.println(scores.length); // 3
System.out.println(scores[0]);     // 80
```

Array length is fixed after creation. Accessing an index outside the valid range throws `ArrayIndexOutOfBoundsException`.

Arrays are reference types. Assigning an array variable copies the reference, not the array:

```java
int[] first = {1, 2, 3};
int[] second = first;
second[0] = 99;

System.out.println(first[0]); // 99
```

Use `java.util.Arrays` helpers such as `Arrays.toString`, `Arrays.equals` and `Arrays.sort` where appropriate.

### Strings

A `String` is immutable: operations that appear to modify a string produce another string rather than changing the original object.

```java
String language = "Java";
language.concat(" SE");

System.out.println(language); // Java
```

The result of `concat` was ignored. Assign it if you need the new value:

```java
language = language.concat(" SE");
```

Use `StringBuilder` when repeatedly constructing or modifying text in a loop.

### Equality: == versus equals

For primitive operands, `==` compares values. For reference operands, `==` tests whether the references identify the same object. The `equals` method expresses logical equality according to the class's implementation.

```java
String first = new String("Java");
String second = new String("Java");

System.out.println(first == second);      // false
System.out.println(first.equals(second)); // true
```

Do not rely on string interning to make reference equality behave like text equality. Use `equals` for string content comparisons. Use `Objects.equals(a, b)` when null-safe equality is useful.

## Lesson 1.8 — Basic input and output

`System.out.println` writes a line to standard output. A beginner command-line program can read input using `Scanner`:

```java
import java.util.Scanner;

public class Greeting {
    public static void main(String[] args) {
        try (Scanner scanner = new Scanner(System.in)) {
            System.out.print("What is your name? ");
            String name = scanner.nextLine().trim();

            if (name.isEmpty()) {
                System.out.println("Name cannot be blank.");
                return;
            }

            System.out.println("Hello, " + name + "!");
        }
    }
}
```

The try-with-resources statement closes the scanner when the block exits. In a larger application, be deliberate about ownership of `System.in`; closing a scanner closes its underlying input stream too.

When parsing numeric input, handle invalid text deliberately. Do not assume user input is valid simply because the prompt asks for a number.

## Stage 1 debugging and testing habits

For each program, test:
- A normal input.
- The smallest valid input.
- The largest supported input where practical.
- Empty input where relevant.
- Invalid input.
- Boundary conditions such as array index zero and the last valid index.

Read stack traces from the exception type and message to the relevant application frames. Fix the cause rather than hiding the exception with an empty catch block.

## Stage 1 exit checklist

You are ready to move on when you can:
- Select primitive types and explain when a reference type is used.
- Explain assignment and aliasing for object/array references.
- Predict integer division, remainder, narrowing conversion and integer overflow behavior.
- Write conditions and loops without off-by-one errors.
- Define methods with parameters and return values.
- Explain overloading and scope.
- Demonstrate Java pass-by-value for both primitive and reference arguments.
- Process arrays and strings safely.
- Choose `==` or `equals` appropriately.
- Read input and handle invalid values.
- Test normal, boundary and invalid cases.

## References

- [Java Language Specification, Java SE 21 — Types, Values and Variables](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html)
- [Java Language Specification, Java SE 21 — Conversions and Contexts](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html)
- [Java Language Specification, Java SE 21 — Expressions](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html)
- [Dev.java — Learn Java](https://dev.java/learn/)
- [Java API — String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html)
- [Java API — Arrays](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html)
- [Java API — BigDecimal](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html)

**Editorial note:** This is an authoring draft, not a published content fixture. Confirm the supported JDK baseline, examples and links during technical review.
