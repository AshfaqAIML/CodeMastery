# Java — Chapter Outline

> Course ID `JAVA` · domain `computer-science` · 12 chapters · 46 lessons (2 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Java powers enterprise systems, Android apps, and big data. Learn OOP, the JVM, and the modern Java ecosystem. Write once, run anywhere. The course is designed as a complete beginner-to-competency journey: Getting Started with Java → Language Fundamentals → Methods and Arrays → Classes and Objects in Depth → Inheritance and Polymorphism → Exception Handling → Generics and Collections → Functional Java → Concurrency Basics → Building Real Programs → Capstone Projects → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Write, compile and run complete Java programs using classes, objects, collections and exceptions.
- Design object-oriented Java programs with inheritance, interfaces and encapsulation deliberately applied.
- Use the Collections Framework and functional Java features to solve everyday programming problems.
- Build and test a real Java application with a modern build tool and the JUnit test framework.

## Complete Chapter Index

### Chapter 1 — Getting Started with Java

- **Directory:** `chapters/01-getting-started-with-java`
- **Purpose:** From zero to a running program, plus the object-first preview that explains how Java wants to be used.
- **Learning objectives:**
  - Explain what Java is, where it runs, and why the JVM matters.
  - Set up the JDK and compile and run a program from the command line.
  - Explain classes, methods and the main entry point in a complete small program.
  - Explain the object-oriented preview: classes, objects and messages, Java's native style.
- **Concepts:** the JDK and JVM; program structure; compilation; objects everywhere.
- **Lessons:**
  - 1. Introduction to Java *(published)*
  - 2. Installing the JDK and Running Your First Program *(planned)*
  - 3. How a Java Program Is Organized *(planned)*
  - 4. Object-Oriented Programming in Java *(published)*
- **Practical work:** Learners install the JDK, compile and run their first class from the command line, then explore its parts.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what Java is, where it runs, and why the JVM matters?

### Chapter 2 — Language Fundamentals

- **Directory:** `chapters/02-language-fundamentals`
- **Purpose:** Assemble the working vocabulary: types, operators, control flow and the strings every program manipulates.
- **Learning objectives:**
  - Choose among Java's primitive types and explain the reference-versus-primitive split.
  - Use arithmetic, comparison and logical operators and predict their results.
  - Direct program flow with modern if, switch and loop forms.
  - Manipulate text with String methods and format output cleanly.
- **Concepts:** primitive types; operators; control flow; strings.
- **Lessons:**
  - 1. Variables and Primitive Types *(planned)*
  - 2. Operators and Expressions *(planned)*
  - 3. Control Flow: if, switch and loops *(planned)*
  - 4. Strings and Text Blocks *(planned)*
- **Practical work:** Learners predict the output of a dozen small programs before running them and reconcile each difference.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (Getting Started with Java)
- **Expected competencies:** Can you, in your own words and without notes, choose among Java's primitive types and explain the reference-versus-primitive split?

### Chapter 3 — Methods and Arrays

- **Directory:** `chapters/03-methods-and-arrays`
- **Purpose:** Package logic into reusable methods and store collections of data in arrays before meeting their grown-up cousin.
- **Learning objectives:**
  - Write methods with parameters and return values and explain static context.
  - Provide multiple signatures of one operation and explain how Java picks between them.
  - Create, index and iterate arrays and avoid the classic off-by-one errors.
  - Compare arrays with ArrayList and convert code between them.
- **Concepts:** method definition; overloading; arrays; ArrayList.
- **Lessons:**
  - 1. Defining and Calling Methods *(planned)*
  - 2. Method Overloading *(planned)*
  - 3. Arrays in Java *(planned)*
  - 4. From Arrays to ArrayList *(planned)*
- **Practical work:** Learners refactor a 60-line main into well-named methods, then move its data from an array into an ArrayList.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Language Fundamentals)
- **Expected competencies:** Can you, in your own words and without notes, write methods with parameters and return values and explain static context?

### Chapter 4 — Classes and Objects in Depth

- **Directory:** `chapters/04-classes-and-objects-in-depth`
- **Purpose:** Turn Java's object preview into working design skill: designing classes that protect their own invariants.
- **Learning objectives:**
  - Choose fields and methods from a written description of what an object must do.
  - Control how objects are born and validate inputs at construction time.
  - Protect object rules with private state and a considered public surface.
  - Explain what belongs to the class rather than to any object.
- **Concepts:** class design; constructors; encapsulation; static members.
- **Lessons:**
  - 1. Designing a Class *(planned)*
  - 2. Constructors and this *(planned)*
  - 3. Encapsulation: Getters, Setters and Invariants *(planned)*
  - 4. static Members *(planned)*
- **Practical work:** Learners design a BankAccount class whose rules cannot be broken from outside code.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Methods and Arrays)
- **Expected competencies:** Can you, in your own words and without notes, choose fields and methods from a written description of what an object must do?

### Chapter 5 — Inheritance and Polymorphism

- **Directory:** `chapters/05-inheritance-and-polymorphism`
- **Purpose:** Build Java's class-sharing machinery properly: extension, overriding and dispatch that makes hierarchies pay their way.
- **Learning objectives:**
  - Derive classes, inherit behaviour and explain what is and is not inherited.
  - Replace inherited behaviour correctly and use the annotation as a safety net.
  - Explain and demonstrate one call site choosing different implementations.
  - Define contracts with abstract classes and interfaces and choose between them.
- **Concepts:** inheritance; overriding; dynamic dispatch; abstract classes and interfaces.
- **Lessons:**
  - 1. Extending Classes *(planned)*
  - 2. Overriding and @Override *(planned)*
  - 3. Polymorphism and Dynamic Dispatch *(planned)*
  - 4. Abstract Classes and Interfaces *(planned)*
- **Practical work:** Learners build a Shape hierarchy, process mixed shapes through one list, and explain the dispatch at work.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Classes and Objects in Depth)
- **Expected competencies:** Can you, in your own words and without notes, derive classes, inherit behaviour and explain what is and is not inherited?

### Chapter 6 — Exception Handling

- **Directory:** `chapters/06-exception-handling`
- **Purpose:** Make programs that fail honestly: Java's exception model, its checked/unchecked split and cleanup you can rely on.
- **Learning objectives:**
  - Handle failures with try/catch and explain what finally guarantees.
  - Distinguish the two families and design which your code should use.
  - Define meaningful exception types that carry useful context.
  - Clean up resources automatically with try-with-resources.
- **Concepts:** try/catch/finally; checked versus unchecked exceptions; custom exceptions; try-with-resources.
- **Lessons:**
  - 1. Exceptions: try, catch and finally *(planned)*
  - 2. Checked versus Unchecked Exceptions *(planned)*
  - 3. Creating Custom Exceptions *(planned)*
  - 4. try-with-resources *(planned)*
- **Practical work:** Learners take a crashing program, classify its failures and make every path produce a clear, recoverable result.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Inheritance and Polymorphism)
- **Expected competencies:** Can you, in your own words and without notes, handle failures with try/catch and explain what finally guarantees?

### Chapter 7 — Generics and Collections

- **Directory:** `chapters/07-generics-and-collections`
- **Purpose:** Master Java's most-used library: type-safe containers, the interfaces behind them and the choice between them.
- **Learning objectives:**
  - Read and write generic types and explain what they prevent.
  - Tour the core interfaces and their standard implementations.
  - Choose and use the right container for counting, membership and ordering.
  - Sort custom objects with natural and ad-hoc orderings.
- **Concepts:** generics; List, Set and Map; comparators; collection choice.
- **Lessons:**
  - 1. Generics: Type Parameters *(planned)*
  - 2. The Collections Framework *(planned)*
  - 3. Lists, Sets and Maps in Practice *(planned)*
  - 4. Comparators and Sorting *(planned)*
- **Practical work:** Learners solve five data-processing exercises choosing containers deliberately and justifying each choice.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Exception Handling)
- **Expected competencies:** Can you, in your own words and without notes, read and write generic types and explain what they prevent?

### Chapter 8 — Functional Java

- **Directory:** `chapters/08-functional-java`
- **Purpose:** Meet modern Java's functional side: lambdas, streams and Optional, and when they beat the classic loop.
- **Learning objectives:**
  - Write lambdas and explain the single-method interfaces behind them.
  - Build map/filter/reduce pipelines over collections.
  - Replace error-prone null checks with Optional.
  - Choose between loops and streams on readability and performance grounds.
- **Concepts:** lambdas; functional interfaces; stream pipeline; Optional.
- **Lessons:**
  - 1. Lambdas and Functional Interfaces *(planned)*
  - 2. The Stream API *(planned)*
  - 3. Optional: Handling Absence *(planned)*
  - 4. When Streams Beat Loops *(planned)*
- **Practical work:** Learners rewrite five loop-based exercises as stream pipelines, then judge which version they would keep.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Generics and Collections)
- **Expected competencies:** Can you, in your own words and without notes, write lambdas and explain the single-method interfaces behind them?

### Chapter 9 — Concurrency Basics

- **Directory:** `chapters/09-concurrency-basics`
- **Purpose:** Introduce running work in parallel safely: threads, the problems they create, and the tools that tame them.
- **Learning objectives:**
  - Start threads and explain what runs concurrently and what does not.
  - Reproduce a lost-update race and explain exactly why it happens.
  - Protect shared state with synchronized blocks and state the cost.
  - Manage threads with executor services instead of raw threads.
- **Concepts:** threads; race conditions; synchronization; executors.
- **Lessons:**
  - 1. Threads: Running Work in Parallel *(planned)*
  - 2. Race Conditions, Demonstrated *(planned)*
  - 3. Synchronization and Safety *(planned)*
  - 4. Executors and Task Submission *(planned)*
- **Practical work:** Learners create a race condition deliberately, prove it with repeated runs, then fix it correctly.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Functional Java)
- **Expected competencies:** Can you, in your own words and without notes, start threads and explain what runs concurrently and what does not?

### Chapter 10 — Building Real Programs

- **Directory:** `chapters/10-building-real-programs`
- **Purpose:** Leave single-file programs behind: packages, a build tool, real tests and debugging on a grown-up project.
- **Learning objectives:**
  - Structure a multi-file project with sensible packages.
  - Write unit tests, run them in the build, and read failures productively.
  - Use breakpoints and inspect state in a real debugger.
  - Build, test and run a project from a single build command.
- **Concepts:** packages and projects; JUnit; debugging; Maven or Gradle.
- **Lessons:**
  - 1. Organizing Packages and Projects *(planned)*
  - 2. Testing with JUnit *(planned)*
  - 3. Debugging Java Applications *(planned)*
  - 4. Using Maven or Gradle *(planned)*
- **Practical work:** Learners move a course project into a Maven or Gradle build with a passing JUnit suite.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Concurrency Basics)
- **Expected competencies:** Can you, in your own words and without notes, structure a multi-file project with sensible packages?

### Chapter 11 — Capstone Projects

- **Directory:** `chapters/11-capstone-projects`
- **Purpose:** Integrate everything into two console applications designed, built, tested and reviewed by the learner.
- **Learning objectives:**
  - Build a lending system covering collections, classes and file persistence.
  - Build an accounts system covering encapsulation, exceptions and inheritance.
  - Review both projects against the course checklist and write a retrospective.
- **Concepts:** project design; integration; self code review.
- **Lessons:**
  - 1. Project: A Library Lending Console App *(planned)*
  - 2. Project: A Simple Banking System *(planned)*
  - 3. Project Retrospective and Code Review *(planned)*
- **Practical work:** Learners ship both projects with a passing test suite and a short written design note.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Building Real Programs)
- **Expected competencies:** Can you, in your own words and without notes, build a lending system covering collections, classes and file persistence?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and choose the Java specialisation that matches the learner's goals.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated written and practical assessment sampling every chapter.
  - Choose an informed follow-on — Android, back-end or desktop — with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Java Can Take You Next *(planned)*
- **Practical work:** Learners complete the course-wide assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Projects)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. Getting Started with Java
  ↓ 2. Language Fundamentals
  ↓ 3. Methods and Arrays
  ↓ 4. Classes and Objects in Depth
  ↓ 5. Inheritance and Polymorphism
  ↓ 6. Exception Handling
  ↓ 7. Generics and Collections
  ↓ 8. Functional Java
  ↓ 9. Concurrency Basics
  ↓ 10. Building Real Programs
  ↓ 11. Capstone Projects
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners install the JDK, compile and run their first class from the command line, then explore its parts.
- Chapter 2: Learners predict the output of a dozen small programs before running them and reconcile each difference.
- Chapter 3: Learners refactor a 60-line main into well-named methods, then move its data from an array into an ArrayList.
- Chapter 4: Learners design a BankAccount class whose rules cannot be broken from outside code.
- Chapter 5: Learners build a Shape hierarchy, process mixed shapes through one list, and explain the dispatch at work.
- Chapter 6: Learners take a crashing program, classify its failures and make every path produce a clear, recoverable result.
- Chapter 7: Learners solve five data-processing exercises choosing containers deliberately and justifying each choice.
- Chapter 8: Learners rewrite five loop-based exercises as stream pipelines, then judge which version they would keep.
- Chapter 9: Learners create a race condition deliberately, prove it with repeated runs, then fix it correctly.
- Chapter 10: Learners move a course project into a Maven or Gradle build with a passing JUnit suite.
- Chapter 11: Learners ship both projects with a passing test suite and a short written design note.
- Chapter 12: Learners complete the course-wide assessment and grade it against written answer guidance.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Java terminology (for example: the JDK and JVM, program structure, compilation, objects everywhere, primitive types, operators, control flow, strings) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The Java Tutorials (docs.oracle.com/javase/tutorial) — Oracle's official beginner material.
- Head First Java — a friendly, visual introduction to the language and its object model.
- Effective Java, 3rd edition, by Joshua Bloch — best practices, read after the basics.
- JUnit 5 official documentation (junit.org) for the testing chapter.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches Java the language and its standard ecosystem. Android development belongs to the Mobile Development course; back-end Java frameworks belong to the backend courses.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
