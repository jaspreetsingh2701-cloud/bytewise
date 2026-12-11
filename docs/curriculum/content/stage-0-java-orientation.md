---
title: Java Stage 0 — Developer setup and Java orientation
status: Draft
content_batch: java-stages-0-1
stage: 0
technology: Java
difficulty: Beginner
version_context: Core Java concepts; command examples are platform-neutral where possible. Select and document the course JDK baseline before publication.
estimated_reading_minutes: 55
estimated_hands_on_minutes: 60
---

# Stage 0 — Developer setup and Java orientation

## Stage outcome

By the end of this stage, you can explain how Java source code becomes a running program, verify a JDK installation, compile and run a small class from a terminal, recognize the basic project layout, and use an IDE or debugger to investigate a simple failure.

This stage assumes no prior Java knowledge. You do not need an IDE to understand the compile/run process; the command line makes each step visible.

## Before you begin

You need:
- A supported JDK distribution selected for the course or your team.
- A terminal.
- A text editor. An IDE is optional but recommended once the command-line flow is understood.
- Permission to install developer tools on your machine.

**Version policy:** The Java course-wide JDK baseline is still a curriculum decision. Do not infer it from the version installed on an individual developer's machine. The examples in this stage use the traditional class-based entry point and avoid newer language syntax so the concepts remain broadly applicable. Confirm the selected JDK's vendor support policy and installation instructions before publishing machine-specific setup steps.

## Lesson 0.1 — What Java is

Java is both a programming language and an ecosystem of tools and runtime components. You write source code in the Java language. A compiler translates that source into class files containing Java bytecode. A Java Virtual Machine (JVM) loads and executes that bytecode.

The usual development loop is:

1. Write source code in a file such as `HelloBytewise.java`.
2. Compile it with the Java compiler, `javac`.
3. The compiler produces a class file such as `HelloBytewise.class`.
4. Launch the class with the `java` launcher.
5. The JVM loads the class and executes its entry point.

The bytecode is not native machine code for one particular processor. A compatible JVM implementation on another operating system can execute the same class-file format. This portability depends on using compatible Java APIs and runtime behavior; platform-specific native libraries or operating-system assumptions can still reduce portability.

### The three terms: JDK, JRE and JVM

- **JVM (Java Virtual Machine):** The abstract machine specification and its implementations that load and execute Java class files. A JVM implementation is part of a Java runtime.
- **JRE (Java Runtime Environment):** The traditional term for the runtime components needed to run Java applications, including a JVM and standard libraries. Modern distributions commonly provide a JDK rather than a separately installed JRE, so do not assume a separate JRE download is required.
- **JDK (Java Development Kit):** The development kit. It includes the runtime plus tools such as the Java compiler, debugger and other development utilities.

A useful mental model: the JVM executes; the JDK lets you develop and execute; JRE describes the runtime environment.

### What happens after you launch a program?

At a high level, the JVM implementation loads class definitions, verifies class-file structure and bytecode constraints, links and initializes classes when required, and executes methods. Runtime implementations may interpret bytecode, compile frequently executed code to native machine code using just-in-time (JIT) compilation, or combine execution techniques.

Do not assume every method is immediately compiled to native code. The exact optimization strategy is an implementation detail.

### Check your understanding

1. Which tool normally compiles a `.java` source file?
2. Does the JVM execute Java source text directly in the traditional compile/run workflow?
3. Why is the JDK needed by someone writing Java code?
4. Does bytecode guarantee that every application is portable without changes?

## Lesson 0.2 — Install and verify a JDK

Choose a JDK distribution that is appropriate for your course, organization and support requirements. Different vendors distribute compatible Java platforms; check the vendor's lifecycle, licensing, update cadence and operating-system support rather than choosing only by download popularity.

After installation, open a **new** terminal so updated environment variables are loaded.

Run:

```bash
java -version
javac -version
```

Both commands should resolve and report compatible versions. The version output may include a vendor or build identifier. `java` verifies that the launcher is available; `javac` verifies that the compiler is available.

If `java` works but `javac` is not found, you may have a runtime-only installation or a PATH configuration that does not point to the JDK's tools.

### PATH and JAVA_HOME

- **PATH** tells the shell where to look for executable commands such as `java` and `javac`.
- **JAVA_HOME** is a convention used by build tools and scripts to identify a JDK installation directory. It is not itself what makes the shell find `java`; PATH must still include the JDK's executable directory when needed.

Avoid copying a path from another machine. Installation directories differ by operating system, vendor and package manager.

### Troubleshooting checklist

- Open a fresh terminal after changing environment variables.
- Check which executable is being resolved: `which java` on Unix-like shells or `where java` in Windows Command Prompt.
- Check `java -version` and `javac -version` separately.
- Look for multiple JDK installations earlier in PATH.
- Confirm JAVA_HOME points to the JDK root, not its `bin` directory.
- Do not download random DLLs or replace runtime files to fix a PATH issue.

## Lesson 0.3 — Your first Java program

Create a file named `HelloBytewise.java`:

```java
public class HelloBytewise {
    public static void main(String[] args) {
        System.out.println("Hello, Bytewise!");
    }
}
```

From the directory containing the file, run:

```bash
javac HelloBytewise.java
java HelloBytewise
```

Expected output:

```text
Hello, Bytewise!
```

The public top-level class is named `HelloBytewise`, so the source file is named `HelloBytewise.java`. Java is case-sensitive: `HelloBytewise` and `hellobytewise` are different identifiers.

### Understand the entry point

- `public` makes the method accessible to the launcher under the traditional entry-point convention.
- `static` means the method belongs to the class rather than requiring an instance.
- `void` means the method does not return a value.
- `main` is the conventional entry-point method name.
- `String[] args` receives command-line arguments as an array of strings.

This is the traditional entry-point form used throughout the beginner examples. Newer Java releases add other launch and entry-point capabilities; those are outside this introductory example.

### What the commands do

- `javac HelloBytewise.java` compiles source into a class file.
- `java HelloBytewise` asks the launcher to find and launch the class. Do not append `.class` to the class name in this command.

You can inspect the generated file in the directory. A class file contains bytecode and metadata; it is not intended to be edited as source code.

## Lesson 0.4 — Errors, debugging and project structure

Three kinds of problems are useful to distinguish:

1. **Compile-time error:** The compiler cannot accept the source, for example because of a missing semicolon or an incompatible type.
2. **Runtime failure:** The program compiles but fails while running, for example because it dereferences `null`.
3. **Logic error:** The program runs but produces an incorrect result, for example because a condition uses the wrong comparison.

A compiler cannot prove that your program's business logic is correct. A successful compilation is one check, not a complete correctness guarantee.

### Deliberate compile error

Change the print line to:

```java
System.out.println("Hello, Bytewise!")
```

Compile again. Read the compiler's file name, line and diagnostic. Add the missing semicolon, then compile again. The goal is to use the diagnostic as evidence rather than randomly changing code.

### Basic project layout

A small Java project often separates source code and generated output:

```text
hello-bytewise/
  src/
    HelloBytewise.java
  out/
```

The exact layout depends on the build tool and project convention. First create the output directory (the compiler does not create it for you):

```bash
mkdir -p out
```

In PowerShell, use:

```powershell
New-Item -ItemType Directory -Force out
```

Then compile and launch:

```bash
javac -d out src/HelloBytewise.java
java -cp out HelloBytewise
```

Here `-d out` directs compiler output to the `out` directory, and `-cp out` adds that directory to the class path used by the launcher.

An IDE provides editing, navigation, compilation feedback and debugging tools. It does not replace understanding the compiler, runtime, class path or program behavior.

### Debugging routine

1. Reproduce the problem with the smallest useful input.
2. Read the first relevant compiler diagnostic or exception message.
3. Locate the source line and inspect nearby values.
4. Use a debugger breakpoint or temporary diagnostic output.
5. Form one hypothesis and test it.
6. Remove temporary debugging output and add a regression test when appropriate.

## Stage 0 exit checklist

You are ready to move on when you can:
- Explain the roles of JDK, JRE and JVM without treating them as interchangeable.
- Describe source → compiler → bytecode → JVM execution.
- Verify `java` and `javac` from a terminal.
- Compile and launch the sample program.
- Explain why the public class name and file name match in this example.
- Distinguish compile-time, runtime and logic errors.
- Diagnose and fix the deliberate missing-semicolon error.

## References

- [Java SE 21 — Java Virtual Machine Specification](https://docs.oracle.com/javase/specs/jvms/se21/html/)
- [Java SE 21 — Java Language Specification](https://docs.oracle.com/javase/specs/jls/se21/html/)
- [Dev.java — Getting Started with Java](https://dev.java/learn/getting-started/)
- [Oracle — The Java Tutorials: Getting Started](https://docs.oracle.com/javase/tutorial/getStarted/)

**Editorial note:** These references provide technical grounding, not a final course JDK selection. Verify vendor-specific installation links and the supported baseline before publication.
