# C Programming — Chapter Outline

> Course ID `C-PROGRAMMING` · domain `computer-science` · 12 chapters · 50 lessons (4 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn C — the language behind operating systems, compilers, and embedded devices. Master memory, pointers, and low-level control. The foundational language of systems programming. The course is designed as a complete beginner-to-competency journey: C Foundations → Arrays and Strings → Pointers and Memory Mastery → Structures, Unions and Enumerations → Files and Input/Output → The Build Process and the Preprocessor → Building Custom Data Structures → Advanced C → Tools, Debugging and Quality → C in the Real World → Capstone Projects → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Write, compile and debug complete C programs using functions, arrays, pointers and structures.
- Manage memory consciously: allocate, use and free heap memory without leaks or corruption.
- Read and modify real C code, including code that uses the preprocessor, file I/O and custom data structures.
- Explain how a C program becomes a running process, from preprocessor to linker.

## Complete Chapter Index

### Chapter 1 — C Foundations

- **Directory:** `chapters/01-c-foundations`
- **Purpose:** Get a first complete C program running within the first hour, then assemble the core vocabulary: variables, operators, control flow, functions and the very first taste of pointers.
- **Learning objectives:**
  - Explain what C is and why it still powers operating systems, and compile and run a first program.
  - Declare integers, floats and characters and predict how C stores and converts them.
  - Use arithmetic, comparison and logical operators and predict the result of operator precedence.
  - Direct a program's path with branches, loops and switch, and trace each by hand.
  - …plus 2 more lesson objectives recorded in the chapter file.
- **Concepts:** compilation with GCC; variables and types; operators; control flow; functions; pointers: first contact.
- **Lessons:**
  - 1. Introduction to C *(published)*
  - 2. Variables and Data Types *(published)*
  - 3. Operators and Expressions *(planned)*
  - 4. Control Flow: if, loops, switch *(published)*
  - 5. Functions: Your First Building Blocks *(planned)*
  - 6. Pointers: The Basics *(published)*
- **Practical work:** Learners write, compile and run every example with GCC, predicting each program's output before running it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what C is and why it still powers operating systems, and compile and run a first program?

### Chapter 2 — Arrays and Strings

- **Directory:** `chapters/02-arrays-and-strings`
- **Purpose:** Store many values in one name and learn how C treats text as arrays of characters — the source of both its power and its classic bugs.
- **Learning objectives:**
  - Declare, initialise and index arrays safely and explain the off-by-one trap.
  - Model grids and matrices with multidimensional arrays and walk one with nested loops.
  - Explain C strings, the terminating zero byte, and why forgetting it breaks programs.
  - Use and re-implement the standard string functions and choose safe variants.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** array indexing; multidimensional arrays; strings as char arrays; string library functions; arrays as arguments.
- **Lessons:**
  - 1. Declaring and Using Arrays *(planned)*
  - 2. Multidimensional Arrays *(planned)*
  - 3. Strings: Arrays of Characters *(planned)*
  - 4. The string.h Toolkit *(planned)*
  - 5. Passing Arrays to Functions *(planned)*
- **Practical work:** Learners implement their own versions of strlen, strcpy and strcat before using the real library versions.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (C Foundations)
- **Expected competencies:** Can you, in your own words and without notes, declare, initialise and index arrays safely and explain the off-by-one trap?

### Chapter 3 — Pointers and Memory Mastery

- **Directory:** `chapters/03-pointers-and-memory-mastery`
- **Purpose:** Turn the basics from chapter 1 into working control over memory — the skill that separates C beginners from C programmers.
- **Learning objectives:**
  - Explain pointer arithmetic precisely and predict what p+1 points to for each type.
  - Explain the deep relationship between arrays and pointers and when they are not interchangeable.
  - Use pointer parameters to let functions modify their caller's variables.
  - Allocate and release heap memory and state the rules that keep it safe.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** pointer arithmetic; pointers and arrays; pointer parameters; malloc and free; heap bugs.
- **Lessons:**
  - 1. Addresses, Dereferencing and Pointer Arithmetic *(planned)*
  - 2. Pointers and Arrays *(planned)*
  - 3. Pointers and Functions *(planned)*
  - 4. Dynamic Memory: malloc and free *(planned)*
  - 5. Common Pointer Bugs and Their Fixes *(planned)*
- **Practical work:** Learners draw memory diagrams for every example: stack, heap and pointer arrows, before and after each operation.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Arrays and Strings)
- **Expected competencies:** Can you, in your own words and without notes, explain pointer arithmetic precisely and predict what p+1 points to for each type?

### Chapter 4 — Structures, Unions and Enumerations

- **Directory:** `chapters/04-structures-unions-and-enumerations`
- **Purpose:** Group data the way real programs do: records with multiple fields, memory-saving unions, and named constants that make code readable.
- **Learning objectives:**
  - Define structures, access their fields and copy or pass them correctly.
  - Build collections of records with arrays of structs and nested members.
  - Explain what a union stores and why it shares memory between members.
  - Use enumerations and typedef to give C code readable, self-documenting names.
- **Concepts:** struct; nested structures; unions; enum; typedef.
- **Lessons:**
  - 1. Structures: Grouping Related Data *(planned)*
  - 2. Nested Structures and Arrays of Structures *(planned)*
  - 3. Unions and Memory Layout *(planned)*
  - 4. Enums and typedef *(planned)*
- **Practical work:** Learners model a realistic record (a student, a song, a network packet) as a struct and pass it around a small program.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Pointers and Memory Mastery)
- **Expected competencies:** Can you, in your own words and without notes, define structures, access their fields and copy or pass them correctly?

### Chapter 5 — Files and Input/Output

- **Directory:** `chapters/05-files-and-input-output`
- **Purpose:** Make programs that remember: reading and writing files, both text and binary, with honest error handling.
- **Learning objectives:**
  - Open, use and close files with FILE pointers and explain why closing matters.
  - Read and write text files line by line and character by character.
  - Write and read fixed-size records with binary mode and fseek positioning.
  - Check every I/O return value and report failures with errno and perror.
- **Concepts:** FILE pointers; text vs binary mode; random access with fseek; error handling.
- **Lessons:**
  - 1. Files and Streams *(planned)*
  - 2. Reading and Writing Text Files *(planned)*
  - 3. Binary Files and Random Access *(planned)*
  - 4. Checking and Handling Errors *(planned)*
- **Practical work:** Learners write a command-line note-taking tool that persists its data across runs, then corrupt the file deliberately and recover.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Structures, Unions and Enumerations)
- **Expected competencies:** Can you, in your own words and without notes, open, use and close files with FILE pointers and explain why closing matters?

### Chapter 6 — The Build Process and the Preprocessor

- **Directory:** `chapters/06-the-build-process-and-the-preprocessor`
- **Purpose:** Open the black box: what gcc actually does in its four stages, and how macros and headers shape every C project.
- **Learning objectives:**
  - Walk a program through preprocessing, compilation, assembly and linking and name each output.
  - Write object and function macros and explain their dangers with a broken example.
  - Split a program across files with headers and include guards that compile cleanly.
  - Use #ifdef to build one program for two platforms and explain when it becomes abuse.
- **Concepts:** preprocess, compile, assemble, link; macros; header files; include guards; conditional compilation.
- **Lessons:**
  - 1. From Source to Executable *(planned)*
  - 2. Macros and #define *(planned)*
  - 3. Header Files and Modular Programs *(planned)*
  - 4. Conditional Compilation *(planned)*
- **Practical work:** Learners run the build stages one at a time and inspect the outputs, then split a program into multiple .c and .h files.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Files and Input/Output)
- **Expected competencies:** Can you, in your own words and without notes, walk a program through preprocessing, compilation, assembly and linking and name each output?

### Chapter 7 — Building Custom Data Structures

- **Directory:** `chapters/07-building-custom-data-structures`
- **Purpose:** Use everything so far — pointers, structs, dynamic memory — to build the structures every C program borrows from libraries.
- **Learning objectives:**
  - Explain what a data structure must guarantee and set up a test harness for the chapter.
  - Implement a singly linked list with insert, search and delete, drawing the node updates.
  - Grow an array at runtime with realloc and double its capacity safely.
  - Combine structs, arrays and hashing into a working key-value table.
- **Concepts:** linked nodes; dynamic arrays; hash table basics; ownership of memory.
- **Lessons:**
  - 1. Why Build Your Own Structures *(planned)*
  - 2. Linked Lists in C *(planned)*
  - 3. Dynamic Arrays *(planned)*
  - 4. A Simple Hash Table in C *(planned)*
- **Practical work:** Learners build each structure from a blank file and test it with boundary cases until it survives them all.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (The Build Process and the Preprocessor)
- **Expected competencies:** Can you, in your own words and without notes, explain what a data structure must guarantee and set up a test harness for the chapter?

### Chapter 8 — Advanced C

- **Directory:** `chapters/08-advanced-c`
- **Purpose:** Introduce the tools experienced C programmers lean on daily: function pointers, bit tricks, storage qualifiers and command-line arguments.
- **Learning objectives:**
  - Store functions in variables and build a dispatch table that replaces a switch.
  - Set, clear and test bits with masks and explain when bit tricks beat arithmetic.
  - Explain the three qualifiers' real effects on compilation and program behaviour.
  - Accept and validate command-line arguments in a real program.
- **Concepts:** function pointers; bitwise operations; const, static, volatile; argc and argv.
- **Lessons:**
  - 1. Function Pointers *(planned)*
  - 2. Bit Manipulation *(planned)*
  - 3. const, static and volatile *(planned)*
  - 4. The Command Line: argc and argv *(planned)*
- **Practical work:** Learners build a tiny plugin dispatcher with function pointers and read flag bits from a status byte with bitwise masks.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Building Custom Data Structures)
- **Expected competencies:** Can you, in your own words and without notes, store functions in variables and build a dispatch table that replaces a switch?

### Chapter 9 — Tools, Debugging and Quality

- **Directory:** `chapters/09-tools-debugging-and-quality`
- **Purpose:** Make bugs findable: compiler warnings, a real debugger, a memory-leak detector and a build tool — the professional C workflow.
- **Learning objectives:**
  - Compile with -Wall -Wextra and fix every warning until the build is silent.
  - Set breakpoints, step, inspect variables and pinpoint a crash with GDB.
  - Run a program under Valgrind, interpret its report and fix every leak.
  - Write a Makefile that rebuilds only what changed and automate the full build.
- **Concepts:** warning flags; GDB basics; Valgrind; Make.
- **Lessons:**
  - 1. Compiler Warnings and Flags *(planned)*
  - 2. Debugging with GDB *(planned)*
  - 3. Finding Leaks with Valgrind *(planned)*
  - 4. Building with Make *(planned)*
- **Practical work:** Learners debug three deliberately broken programs using only GDB, then prove their fixes with Valgrind.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Advanced C)
- **Expected competencies:** Can you, in your own words and without notes, compile with -Wall -Wextra and fix every warning until the build is silent?

### Chapter 10 — C in the Real World

- **Directory:** `chapters/10-c-in-the-real-world`
- **Purpose:** Connect the language to its habitats: kernels, embedded devices and open-source codebases the learner can actually read.
- **Learning objectives:**
  - Explain why kernels are written in C and where C appears inside Linux.
  - Explain the constraints that keep C dominant on microcontrollers.
  - Navigate an unfamiliar C codebase with grep, headers and a call graph.
  - Compare two published C style guides and adopt a consistent personal standard.
- **Concepts:** systems programming; embedded constraints; reading large codebases; coding standards.
- **Lessons:**
  - 1. C in Operating Systems *(planned)*
  - 2. C in Embedded Devices *(planned)*
  - 3. Reading Real C Code *(planned)*
  - 4. C Coding Standards *(planned)*
- **Practical work:** Learners download a small open-source C project, build it, navigate its structure and make a one-line change.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Tools, Debugging and Quality)
- **Expected competencies:** Can you, in your own words and without notes, explain why kernels are written in C and where C appears inside Linux?

### Chapter 11 — Capstone Projects

- **Directory:** `chapters/11-capstone-projects`
- **Purpose:** Integrate the whole course into two real programs the learner designs, builds, debugs and reviews personally.
- **Learning objectives:**
  - Build a file-backed library manager covering structs, files and dynamic memory.
  - Build a small shell covering processes, arguments and command dispatch.
  - Review both projects against the course checklists and write an honest retrospective.
- **Concepts:** project design; integration; code review of one's own work.
- **Lessons:**
  - 1. Project: A Command-Line Library Manager *(planned)*
  - 2. Project: A Mini Unix Shell *(planned)*
  - 3. Project Retrospective and Code Review *(planned)*
- **Practical work:** Learners ship the two projects with a Makefile, clean Valgrind output and a short design document.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (C in the Real World)
- **Expected competencies:** Can you, in your own words and without notes, build a file-backed library manager covering structs, files and dynamic memory?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every course outcome with a sampled assessment and plan the learner's path into systems programming.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated written and practical assessment sampling every chapter.
  - Choose an informed follow-on — embedded, operating systems or C++ — with reasons.
- **Concepts:** consolidated assessment; self-assessment; next specialisations.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where C Can Take You Next *(planned)*
- **Practical work:** Learners complete the course-wide assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Projects)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. C Foundations
  ↓ 2. Arrays and Strings
  ↓ 3. Pointers and Memory Mastery
  ↓ 4. Structures, Unions and Enumerations
  ↓ 5. Files and Input/Output
  ↓ 6. The Build Process and the Preprocessor
  ↓ 7. Building Custom Data Structures
  ↓ 8. Advanced C
  ↓ 9. Tools, Debugging and Quality
  ↓ 10. C in the Real World
  ↓ 11. Capstone Projects
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners write, compile and run every example with GCC, predicting each program's output before running it.
- Chapter 2: Learners implement their own versions of strlen, strcpy and strcat before using the real library versions.
- Chapter 3: Learners draw memory diagrams for every example: stack, heap and pointer arrows, before and after each operation.
- Chapter 4: Learners model a realistic record (a student, a song, a network packet) as a struct and pass it around a small program.
- Chapter 5: Learners write a command-line note-taking tool that persists its data across runs, then corrupt the file deliberately and recover.
- Chapter 6: Learners run the build stages one at a time and inspect the outputs, then split a program into multiple .c and .h files.
- Chapter 7: Learners build each structure from a blank file and test it with boundary cases until it survives them all.
- Chapter 8: Learners build a tiny plugin dispatcher with function pointers and read flag bits from a status byte with bitwise masks.
- Chapter 9: Learners debug three deliberately broken programs using only GDB, then prove their fixes with Valgrind.
- Chapter 10: Learners download a small open-source C project, build it, navigate its structure and make a one-line change.
- Chapter 11: Learners ship the two projects with a Makefile, clean Valgrind output and a short design document.
- Chapter 12: Learners complete the course-wide assessment and grade it against written answer guidance.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important C Programming terminology (for example: compilation with GCC, variables and types, operators, control flow, functions, pointers: first contact, array indexing, multidimensional arrays) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The C Programming Language, 2nd edition, by Kernighan and Ritchie — the classic text.
- cppreference.com (C section) — accurate, current reference for the standard library.
- GCC online documentation (gcc.gnu.org/onlinedocs) — compiler flags, warnings and extensions.
- Beej's Guide to C Programming (beej.us) — a friendly, practical beginner tutorial.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches the C language itself. Data structures and algorithms in C are covered by the dedicated Algorithms and Data Structures courses; this course only builds small structures as practice projects.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
