---
lesson_id: C-PROGRAMMING-CH01-L01
title: "Introduction to C"
chapter_id: C-PROGRAMMING-CH01
course_id: C-PROGRAMMING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 12
order: 1
tags: "introduction,setup,hello-world"
original_slug: "introduction-to-c"
---

**Summary.** What C is, why it matters, and your first program.
**Prerequisites.** Basic familiarity with using a terminal / command line; A C compiler installed (GCC or Clang)

---

# Introduction to C

C is a general-purpose, compiled, statically-typed programming language created by Dennis Ritchie at Bell Labs in 1972. It sits one step above assembly language, giving programmers direct control over memory and hardware while remaining portable across platforms.

## Why C Still Matters

C is the foundation of modern computing. The Linux kernel, SQLite, Git, the Python interpreter (CPython), and most operating systems are written in C. Learning C teaches you how memory actually works, how the CPU executes your code, and why higher-level languages behave the way they do.

> analogy: Think of C as the engine of a car. You may drive a Python or JavaScript "car" every day, but underneath, the engine that makes everything run is written in C. Understanding the engine makes you a better driver — and lets you build one yourself.

## Your First Program

```c
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
```

### How the Code Works

- `#include <stdio.h>` is a **preprocessor directive** that brings in the standard input/output library — this is where `printf` is declared.
- `main` is the **entry point** — every C program starts executing here. The `int` before it means the function returns an integer status code to the operating system.
- `printf("Hello, World!\n")` writes formatted text to standard output. The `\n` is an escape sequence for a newline.
- `return 0;` tells the operating system the program succeeded. A non-zero value signals an error.

When you run the compiled program, the output is:

```output
Hello, World!
```

## Compiling and Running

Save the file as `hello.c` and compile it with GCC:

```bash
gcc hello.c -o hello
./hello
```

> diagram: The C compilation pipeline — source (.c) → preprocessor → compiler → assembler → object file (.o) → linker → executable.

The compiler does not run your code directly. It translates your source through several stages:

| Stage | Input | Output | Purpose |
|-------|-------|--------|---------|
| Preprocessor | `hello.c` | expanded source | Handles `#include` and `#define` |
| Compiler | expanded source | assembly | Translates C into assembly |
| Assembler | assembly | `hello.o` | Converts assembly to machine code |
| Linker | `hello.o` + libraries | `hello` executable | Resolves external symbols |

## Common Mistakes

1. **Forgetting the semicolon.** Every statement in C ends with `;`. Omitting it produces a compile error.
2. **Missing `#include <stdio.h>`.** Without it, `printf` is undeclared and the compiler warns about an implicit declaration.
3. **Using `""` instead of `'`** for single characters. Double quotes create a string; single quotes denote a single `char`.

> best-practice: Always compile with warnings enabled — `gcc -Wall -Wextra hello.c -o hello`. Treat warnings as errors early; they almost always indicate a real bug.

## Real-World Applications

- **Operating systems** — Linux, macOS, and Windows kernels are largely C.
- **Embedded systems** — microcontrollers in cars, appliances, and IoT devices.
- **Databases** — SQLite, PostgreSQL, and MySQL are written in C.
- **Interpreters** — CPython (Python), PHP, and Ruby are implemented in C.
- **Network infrastructure** — nginx, Redis, and the Curl library.

## Interview Questions

<details>
<summary>Why is C still used when we have modern languages like Python and Go?</summary>

C offers three things modern high-level languages trade away: **direct memory access** (via pointers), **deterministic performance** (no garbage collector pauses), and **tiny runtime footprint**. This makes it indispensable for operating systems, embedded firmware, and performance-critical infrastructure where you must control every byte and every cycle.
</details>

<details>
<summary>What is the difference between compiled and interpreted languages?</summary>

A **compiled** language (like C) is translated entirely into machine code *before* it runs, producing a standalone executable. An **interpreted** language (like Python) is read and executed line-by-line at runtime by another program (the interpreter). Compilation gives C faster startup and execution, while interpretation gives Python flexibility and portability at the cost of speed.
</details>

<details>
<summary>What does return 0 in main() actually do?</summary>

`return 0;` sends an exit status of `0` to the operating system. By convention, `0` means **success** and any non-zero value indicates an error type. Other programs or shell scripts can check this status (via `$?` in bash) to decide whether to continue. Returning a non-zero code lets you signal failures to automation pipelines.
</details>

## Practice Exercises

1. Modify the Hello World program to print your own name on a new line below "Hello, World!".
2. Change `return 0` to `return 1`, compile, and run the program. Then run `echo $?` in your shell — observe what value is printed.
3. Remove the `#include <stdio.h>` line, recompile with `-Wall`, and read the warning the compiler produces.

## Summary

C is a compiled, statically-typed language that gives you direct control over memory and hardware. It remains the lingua franca of systems programming — understanding it makes every higher-level language easier to reason about. In this tutorial you wrote, compiled, and ran your first C program and learned the compilation pipeline that turns source into an executable.

## Next Steps

Continue to **Variables and Data Types** to learn how C represents and stores information in memory.

---

### Recorded Learning Objectives

- Explain what C is and why it remains relevant in modern computing.
- Identify the key characteristics of C: compiled, statically typed, low-level.
- Write, compile, and run a basic C program using GCC.
- Describe the role of the main() function and the return 0 statement.
- Recognise real-world systems that are written in C.

### Recorded Key Takeaways

- C is a compiled, statically-typed, general-purpose language created in 1972.
- It sits one step above assembly, giving direct memory and hardware control.
- The Linux kernel, SQLite, Git, and CPython are all written in C.
- Every C program starts execution from the main() function.
- return 0 signals to the operating system that the program succeeded.

### Recorded Self-Assessment

- I can explain in one sentence what C is and why it is still used.
- I can write and compile a Hello World program without referencing notes.
- I can describe what the preprocessor, compiler, and linker each do.
- I can list at least three real-world systems written in C.

> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
