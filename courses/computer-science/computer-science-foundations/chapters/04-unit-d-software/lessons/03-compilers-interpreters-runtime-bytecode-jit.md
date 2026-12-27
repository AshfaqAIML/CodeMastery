---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH04-L03
title: "Compilers, Interpreters, and Runtime: How Code Actually Runs"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH04
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 3
tags: "compiler,interpreter,assembler,linker,loader,bytecode,jit,runtime,virtual-machine,java,python,javascript,c,object-code,executable,garbage-collection"
original_slug: "compilers-interpreters-runtime-bytecode-jit"
---

**Summary.** Part 14 ended with a program written in source code. But a CPU cannot read source code — it only executes machine instructions. This part follows the complete journey from text file to running program. You will meet compilers, interpreters, assemblers, linkers, loaders, bytecode, virtual machines, JIT compilers, and runtime systems — and learn the accurate story behind how C, Java, Python, and JavaScript really work.
**Prerequisites.** label: Part 8 — machine code and instruction sets; subjectSlug: computer-science-foundations; tutorialSlug: cpu-cores-threads-cache-fetch-decode-execute; label: Part 14 — source code and programming basics; subjectSlug: computer-science-foundations; tutorialSlug: programming-fundamentals-concepts

**Learning objectives.** By the end of this lesson you should be able to:
- The translation problem and the two classic solutions
- Compilers, object code, executables, linkers, loaders
- Interpreters and their trade-offs
- Bytecode and virtual machines (the Java model)
- JIT compilation
- How Python and JavaScript actually run
- Runtime systems and garbage collection

---

# Compilers, Interpreters, and Runtime: How Code Actually Runs

## 15.1 The Translation Problem

Recall two facts from earlier parts:

1. Part 8: a CPU executes only machine code — binary instructions specific to its instruction set architecture (x86, ARM…).
1. Part 14: humans write source code in high-level languages that no CPU understands directly.

So every program faces the same problem: **someone, somewhere, must translate source code into machine code.** The tools that do this translation are the subject of this part.

One more term before we begin:

**Platform:** The combination of a CPU architecture and an operating system — for example, "x86 Windows" or "ARM Android." Machine code is platform-specific: an executable built for x86 Windows cannot run on an ARM phone.

## 15.2 The Compiler: Translating the Whole Book

**Compiler:** A program that translates an entire source code file into machine code *before* the program ever runs. The translation happens once; the result can then run on its own.

> analogy: Real-World Analogy A compiler is like a book translator. They translate the entire novel into another language, publish the translation, and readers can then read it without the translator ever being present again.

The classic compiled language is **C**. Here is the journey of a C program:

```text
1. You write source code        →  program.c
2. The compiler translates it   →  program.o  (object code)
3. The linker finishes the job  →  program.exe (executable)
4. The loader puts it in RAM    →  the CPU runs it
```

Three new terms appear in that chain. Let us define each.

- **Object code** — The compiler's output: machine code for your file, but not yet a complete program. It may refer to functions living in other files or libraries, leaving "gaps" to be filled later.
- **Linker** — A tool that combines one or more object files and the library code they need into one complete executable. It fills every gap with the actual address of the needed function.
- **Executable** — The finished, self-contained machine-code file ready for the operating system to run. It no longer needs the compiler.

Why split compilation and linking? Real programs are built from many source files and reuse huge libraries. Compiling files separately means one small change does not force recompiling everything; the linker then stitches the pieces together.

And the final step — the **loader** — you have already met. Remember Part 12: when you launch a program, the operating system's loader copies the executable from storage into RAM and hands it to the CPU. Compilation prepared the machine code; the boot machinery runs it.

## 15.3 The Assembler

One more translator completes the family. Recall Part 14: assembly language is the symbolic version of machine code.

**Assembler:** A tool that translates assembly language into machine code. The translation is nearly one-to-one: each assembly instruction becomes one machine instruction.

Compilers actually use this step internally — high-level code is often first lowered to assembly, then assembled into machine code.

## 15.4 The Interpreter: Translating While Speaking

**Interpreter:** A program that reads your source code and executes it directly, piece by piece, without producing a separate machine-code file in advance.

> analogy: Real-World Analogy An interpreter is like a live conference translator. The speaker talks, the translator translates on the spot, and the audience hears the result immediately — but the translator must be present every single time.

The interpreter model has clear trade-offs:

### Advantages

- Fast development cycle: change code, run immediately, no compile step.
- Easier experimentation and debugging.
- One codebase can run on any machine that has the interpreter.

### Limitations

- The interpreter must be installed on every machine where the program runs.
- Translating while running adds overhead — interpreted code is typically slower than compiled code.
- Source code is usually distributed as-is, rather than as a self-contained binary.

## 15.5 Not Either/Or: The Real Picture

Here is where many explanations go wrong. They claim:

> "C is compiled. Python is interpreted."

That statement is not exactly false, but it hides the truth. Real language implementations mix techniques:

- "Compiled" languages may still interpret parts during development.
- "Interpreted" languages almost always compile to an intermediate form first.
- Many systems compile while the program runs .

Let us see this clearly through the two most instructive examples: Java and Python.

## 15.6 Bytecode and Virtual Machines: The Java Story

Java's designers faced a problem in the 1990s: compiled machine code only runs on the platform it was built for. They wanted programs that ran anywhere. Their solution had two pieces.

- **Bytecode** — An intermediate, compact instruction set — more abstract than machine code, more concrete than source code. It is not meant for any real CPU; it is meant for a software machine.
- **Virtual machine** — A computer simulated entirely in software. It behaves like a real machine — accepting instructions and running them — but it is itself just a program.

The Java pipeline works like this:

```text
1. You write Java source code          →  App.java
2. The Java compiler translates it     →  App.class (bytecode)
3. The JVM runs the bytecode           →  the CPU executes the result
```

The **JVM (Java Virtual Machine)** is the virtual machine that executes Java bytecode. The trick is:

- Bytecode is platform-independent — one compilation serves all machines.
- The JVM is platform-specific — a different JVM build exists for Windows, Linux, macOS, ARM, x86…

> analogy: Real-World Analogy Bytecode is like a universal language — say, a carefully designed common tongue. An author writes the book once in that common tongue. Every country then has its own local translator (the JVM) who renders the common tongue into the local language (machine code). Write once, run anywhere.

This architecture is why Java became famous for the slogan "write once, run anywhere," and why the same idea powers much more than Java today — Python and JavaScript use it too, as you will see.

## 15.7 JIT Compilation: The Best of Both Worlds

Interpreting bytecode instruction by instruction is slower than running real machine code. Java's answer was **JIT compilation**.

**JIT (Just-In-Time) compilation:** Compiling bytecode into real machine code *while the program is running*, typically focusing on the parts of the program that execute most often.

> analogy: Real-World Analogy Imagine our live conference translator notices that one speech is being repeated at every session. Instead of re-translating it live each time, they write down a full translation once and simply read it aloud afterward. Effort spent once, speed gained forever.

A modern JVM therefore does three things: it interprets bytecode at first, watches which code runs most, and JIT-compiles those hot spots to native machine code. The result approaches compiled speed while keeping Java's portability.

## 15.8 How Python Actually Runs

Python is commonly called "an interpreted language." The accurate picture is:

```text
1. You write Python source code           →  app.py
2. The Python implementation compiles it  →  bytecode (automatic)
3. The Python virtual machine executes    →  the CPU runs the result
   the bytecode
```

So Python has a compile step too — you just do not run it by hand. The standard Python implementation then executes that bytecode on its virtual machine. This is why Python programs need Python installed to run, and why the same `.py` file works on Windows, macOS, and Linux.

> info: Terminology note: People still call Python "interpreted" because the compile-to-bytecode step is automatic and invisible, and because there is no separate machine-code executable. Both statements — "Python is interpreted" and "Python compiles to bytecode" — are shorthand for the same pipeline above.

## 15.9 How JavaScript Actually Runs

JavaScript began life as a simple interpreted language inside web browsers. Then the demands of the modern web made speed essential, and engines evolved:

1. The browser's JavaScript engine parses your code.
1. It compiles it to bytecode and executes it.
1. It watches for hot spots and JIT-compiles them to machine code — the same trick as the JVM.

Modern JavaScript engines are therefore sophisticated hybrid systems: parsing, bytecode interpretation, and JIT compilation working together. And since Node.js (a runtime built on the Chrome engine), JavaScript also runs outside browsers — on servers.

## 15.10 Runtime Systems: The Support Crew That Never Leaves

**Runtime system (runtime):** The software that supports a program *while it is running*: executing bytecode, managing memory, providing built-in functions, handling errors. If the program needs it to run, the runtime must be present on the machine.

You have already met three runtimes in disguise:

- The JVM is Java's runtime.
- The Python virtual machine is Python's runtime.
- The browser engine / Node.js is JavaScript's runtime.

Even compiled languages like C have a small runtime — a library of support code that starts your program and provides basic services.

### Garbage Collection

One runtime duty deserves its own definition, because it shapes how entire languages feel:

**Garbage collection:** Automatic memory management. The runtime periodically finds memory on the heap (Part 9) that the program no longer uses and reclaims it, so the programmer never has to free it by hand.

Java, Python, and JavaScript all use garbage collection. C and C++ do not — the programmer allocates and frees memory manually, which grants power and speed at the cost of responsibility. This trade-off will matter a great deal when you learn those languages.

## 15.11 Five Languages, Five Journeys

*How major languages really reach the CPU*
| Language | Translation model | What actually runs | Needs installed to run |
|---|---|---|---|
| C | Compiled ahead of time to machine code | Native executable | Nothing (just the OS) |
| C++ | Compiled ahead of time to machine code | Native executable | Nothing (just the OS) |
| Java | Compiled to bytecode; JVM interprets + JIT compiles | Bytecode on the JVM | A JVM |
| Python | Auto-compiled to bytecode; virtual machine executes | Bytecode on the Python VM | A Python interpreter |
| JavaScript | Bytecode + JIT inside an engine | Engine-managed code | A browser engine or Node.js |

> important: Key idea: Every language ends as machine code in the CPU eventually. The differences are when the translation happens (before running, at startup, or while running) and who does it (compiler, virtual machine, JIT).

## 15.12 Why This Matters

- Performance: ahead-of-time compiled code starts fast and runs lean; JIT code starts slower but optimizes while running; interpreted code is simplest but slowest.
- Portability: bytecode plus a virtual machine gives "write once, run anywhere"; native executables must be rebuilt for each platform.
- Deployment: shipping a C program means shipping an executable; shipping a Python program means ensuring a Python runtime exists on the target machine. (Containers, Part 30, largely exist to solve exactly this problem.)
- Tooling: interpreters enable interactive development; compilers catch certain errors before the program ever runs.

## Where This Knowledge Is Used Later

- C and C++ courses — compilation, linking, and manual memory management are daily reality there.
- Java and Python courses — JVM tuning and Python's runtime behavior affect real performance work.
- Operating Systems (Part 20) — the loader, executable formats, and process creation live here.
- Cloud and containers (Parts 29–30) — "works on my machine" problems are runtime-environment problems.
- Interviews — "Is Python compiled or interpreted?" is a classic question, and now you can give the accurate answer.

## Common Beginner Mistakes

1. Mistake: Believing languages divide cleanly into "compiled" and "interpreted." **Why it happens:** It is a convenient teaching shortcut. **Better approach:** Think of a spectrum of translation strategies: ahead-of-time compilation, bytecode + virtual machine, interpretation, and JIT — often combined in one language.
1. Mistake: Assuming compiled programs are always faster in every situation. **Why it happens:** "Compiled = fast" is repeated everywhere. **Better approach:** A JIT compiler can optimize based on how the program actually behaves at runtime, sometimes beating a generic ahead-of-time build. Language, workload, and implementation all matter.
1. Mistake: Thinking the JVM only runs Java. **Why it happens:** The name says Java. **Better approach:** The JVM runs anything compiled to its bytecode — Kotlin and Scala, for example. Virtual machines are general platforms, not single-language tools.
1. Mistake: Expecting a Python script to run on a machine without Python installed. **Why it happens:** The script is "just one small file." **Better approach:** Bytecode needs its virtual machine. No runtime, no execution. This is why deployment environments are set up carefully — a theme that returns in Parts 29 and 30.

## Check Your Understanding

### Practical Questions

1. Why can't the CPU execute Python source code directly?
1. What is the difference between object code and an executable?
1. What problem do bytecode and virtual machines solve?
1. What does a JIT compiler do that a plain interpreter does not?
1. Which languages from this part use garbage collection?

### Exercises (answers below)

1. Put these in the order they occur for a C program: executable, source code, object code, running process.
1. A teammate says: "Java is interpreted, so it must be slow." Using this part, write a two-sentence correction.
1. Your Python file runs on Windows, macOS, and Linux without changes. Which two concepts from this part explain why?

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>
                        Source code → object code → executable → running
                        process.
                    </li>
                    <li>
                        Java is compiled to bytecode, and the JVM then
                        interprets <em>and</em> JIT-compiles hot spots to
                        native machine code while running — so mature
                        Java code often runs near compiled speed.
                    </li>
                    <li>
                        Bytecode (platform-independent) and the Python
                        virtual machine / runtime (provided per platform).
                    </li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Draw the Java pipeline and the C pipeline side by side from memory. Circle the step that makes Java portable.
1. On your own computer, find out what runs your favorite program: is it a native executable, or does it need a runtime (browser, JVM, Python)?

## Summary

- CPUs run only machine code; every high-level language needs translation.
- A compiler translates whole source files ahead of time; C's pipeline produces object code, which the linker turns into an executable, which the loader places in RAM.
- An interpreter executes code directly, at the cost of runtime overhead and a runtime dependency.
- Java compiles to bytecode, which the JVM executes — giving platform independence.
- JIT compilation turns hot bytecode into machine code while the program runs.
- Python auto-compiles to bytecode and runs on its virtual machine; JavaScript engines combine bytecode with JIT.
- Runtime systems support programs during execution and, in Java/Python/JavaScript, manage memory through garbage collection.

## Learning Objectives (recorded)

- The translation problem and the two classic solutions
- Compilers, object code, executables, linkers, loaders
- Interpreters and their trade-offs
- Bytecode and virtual machines (the Java model)
- JIT compilation
- How Python and JavaScript actually run
- Runtime systems and garbage collection

## Key Takeaways (recorded)

- All code ends as machine code; languages differ in when and how the translation happens.
- "Compiled vs interpreted" is a spectrum, not a binary.
- Bytecode + virtual machine = write once, run anywhere.
- Where translation happens determines what must be installed to run your program.

## Self-Assessment (recorded)

- Explain the full C journey: source → object → executable → RAM → CPU?
- Define compiler, interpreter, assembler, linker, and loader?
- Explain bytecode and virtual machines with the universal-language analogy?
- Describe what JIT compilation does and why it exists?
- Give the accurate execution model for Python and JavaScript?
- Define runtime system and garbage collection?

