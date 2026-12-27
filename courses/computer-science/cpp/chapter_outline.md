# C++ — Chapter Outline

> Course ID `CPP` · domain `computer-science` · 12 chapters · 47 lessons (2 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

C++ combines low-level control with high-level abstractions. Used in games, browsers, databases, and high-frequency trading. Performance with abstraction. The course is designed as a complete beginner-to-competency journey: A Tour of C++ → Language Fundamentals → Functions and References → Classes and Objects → Resource Management and RAII → Inheritance and Polymorphism → Templates and Generic Programming → The STL Beyond Containers → Error Handling → Modern C++ → Capstone Projects → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Write, compile and debug modern C++ programs using classes, references, templates and the STL.
- Manage C++ resources correctly with RAII, smart pointers and the Rule of Five.
- Design small class hierarchies that use inheritance and polymorphism deliberately rather than by habit.
- Use STL containers, iterators and algorithms instead of hand-rolled equivalents, and know which to pick.

## Complete Chapter Index

### Chapter 1 — A Tour of C++

- **Directory:** `chapters/01-a-tour-of-c`
- **Purpose:** Get oriented fast: see what C++ is, set up a working environment, run a first program, and preview the standard library that makes C++ productive.
- **Learning objectives:**
  - Explain what C++ is, where it is used, and how it relates to C.
  - Install a compiler and an editor, and build a first program from the command line.
  - Read a complete small program and identify its variables, control flow and functions.
  - Survey vector, map, set and friends and match each container to a realistic use.
- **Concepts:** what C++ is; toolchain setup; core language recap; the STL at a glance.
- **Lessons:**
  - 1. Introduction to C++ *(published)*
  - 2. Setting Up a C++ Environment *(planned)*
  - 3. A Crash Tour of Core C++ *(planned)*
  - 4. STL Containers *(published)*
- **Practical work:** Learners install a compiler, compile and run three starter programs, and compile a second version that deliberately triggers a warning they then fix.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what C++ is, where it is used, and how it relates to C?

### Chapter 2 — Language Fundamentals

- **Directory:** `chapters/02-language-fundamentals`
- **Purpose:** Build the day-to-day vocabulary: the type system, stream input/output, control flow and safe conversions.
- **Learning objectives:**
  - Choose the right fundamental type and explain modern initialization forms.
  - Read and write text with cin and cout and handle malformed input.
  - Direct program flow with if, loops, switch and range-for.
  - Use const correctly and explain which implicit conversions are dangerous.
- **Concepts:** fundamental types; streams; control flow; initialization and conversion.
- **Lessons:**
  - 1. Types, Literals and Initialization *(planned)*
  - 2. Input and Output with Streams *(planned)*
  - 3. Control Flow in C++ *(planned)*
  - 4. Constants and Conversions *(planned)*
- **Practical work:** Learners predict the output of twelve short programs before running each, then reconcile every wrong prediction.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (A Tour of C++)
- **Expected competencies:** Can you, in your own words and without notes, choose the right fundamental type and explain modern initialization forms?

### Chapter 3 — Functions and References

- **Directory:** `chapters/03-functions-and-references`
- **Purpose:** Master C++'s most distinctive daily tool — the reference — and the argument-passing decisions every function forces.
- **Learning objectives:**
  - Define multiple functions with one name and control default behaviour.
  - Explain what a reference is and how it differs from a pointer.
  - Choose the right parameter passing for size, mutability and clarity.
  - Trace local lifetimes and write a simple recursive function safely.
- **Concepts:** overloading; references; pass-by-value vs pass-by-reference; scope.
- **Lessons:**
  - 1. Function Overloading and Default Arguments *(planned)*
  - 2. References: Aliases for Values *(planned)*
  - 3. Passing by Value, Pointer and Reference *(planned)*
  - 4. Scope and Recursion in C++ *(planned)*
- **Practical work:** Learners rewrite one function four ways (value, pointer, reference, const reference) and write down when each is correct.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Language Fundamentals)
- **Expected competencies:** Can you, in your own words and without notes, define multiple functions with one name and control default behaviour?

### Chapter 4 — Classes and Objects

- **Directory:** `chapters/04-classes-and-objects`
- **Purpose:** Introduce user-defined types: fields, methods, constructors, destructors and the encapsulation that keeps them honest.
- **Learning objectives:**
  - Define a class with private data and public methods and use it from calling code.
  - Control object birth and death and explain the destructor's guarantee.
  - Enforce class invariants with private data and a minimal public surface.
  - Give classes natural arithmetic or comparison operators without surprising anyone.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** class definition; constructors and destructors; access specifiers; operator overloading; static members.
- **Lessons:**
  - 1. Your First Class *(planned)*
  - 2. Constructors and Destructors *(planned)*
  - 3. Encapsulation with Access Specifiers *(planned)*
  - 4. Operator Overloading *(planned)*
  - 5. static Members and Friends *(planned)*
- **Practical work:** Learners build a complete Money class with construction rules, operators and a static counter of live objects.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Functions and References)
- **Expected competencies:** Can you, in your own words and without notes, define a class with private data and public methods and use it from calling code?

### Chapter 5 — Resource Management and RAII

- **Directory:** `chapters/05-resource-management-and-raii`
- **Purpose:** Learn the idea that makes modern C++ safe: tie every resource to an object's lifetime, then automate the cleanup.
- **Learning objectives:**
  - Demonstrate the classic leak and double-free bugs raw pointers invite.
  - Explain the RAII pattern and why it makes cleanup unconditional.
  - Own heap memory with smart pointers and choose between unique and shared ownership.
  - Define correct copy and move behaviour and explain the Rule of Five.
- **Concepts:** manual new/delete dangers; RAII; smart pointers; copy and move semantics.
- **Lessons:**
  - 1. The Problem new and delete Create *(planned)*
  - 2. RAII: Resource Acquisition Is Initialization *(planned)*
  - 3. Smart Pointers: unique_ptr and shared_ptr *(planned)*
  - 4. Copy, Move and the Rule of Five *(planned)*
- **Practical work:** Learners leak memory in a deliberately bad version, prove it, then fix it with unique_ptr and run the before/after comparison.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Classes and Objects)
- **Expected competencies:** Can you, in your own words and without notes, demonstrate the classic leak and double-free bugs raw pointers invite?

### Chapter 6 — Inheritance and Polymorphism

- **Directory:** `chapters/06-inheritance-and-polymorphism`
- **Purpose:** Build the object-oriented machinery C++ classes can share: base classes, virtual dispatch and clean hierarchies.
- **Learning objectives:**
  - Derive a class from a base and explain what is inherited and what is not.
  - Explain virtual dispatch and write overrides with the override keyword.
  - Define pure virtual functions and program against an abstract interface.
  - Store heterogeneous objects in one container and operate on them via the base interface.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** inheritance; virtual functions; abstract classes; dynamic dispatch; pitfalls.
- **Lessons:**
  - 1. Inheritance Basics *(planned)*
  - 2. Virtual Functions and Overriding *(planned)*
  - 3. Abstract Classes and Interfaces *(planned)*
  - 4. Polymorphism in Practice *(planned)*
  - 5. Polymorphism Pitfalls: Slicing and Shadowing *(planned)*
- **Practical work:** Learners build a two-level Shape hierarchy, call through base pointers, then break it with slicing and repair it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Resource Management and RAII)
- **Expected competencies:** Can you, in your own words and without notes, derive a class from a base and explain what is inherited and what is not?

### Chapter 7 — Templates and Generic Programming

- **Directory:** `chapters/07-templates-and-generic-programming`
- **Purpose:** Write code once that works for many types, and understand what the compiler does on your behalf.
- **Learning objectives:**
  - Write a function once and use it with multiple types, explaining instantiation.
  - Build a generic class and control its template parameters.
  - Specialize a template for one type and explain when specialization is warranted.
  - Choose between overloading and templates on purpose, with reasons.
- **Concepts:** function templates; class templates; specialization; template trade-offs.
- **Lessons:**
  - 1. Function Templates *(planned)*
  - 2. Class Templates *(planned)*
  - 3. Template Specialization *(planned)*
  - 4. When Templates Beat Overloads *(planned)*
- **Practical work:** Learners write generic min, swap and a small stack template, then instantiate them for three different types.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Inheritance and Polymorphism)
- **Expected competencies:** Can you, in your own words and without notes, write a function once and use it with multiple types, explaining instantiation?

### Chapter 8 — The STL Beyond Containers

- **Directory:** `chapters/08-the-stl-beyond-containers`
- **Purpose:** Unlock the other two-thirds of the standard library: iterators, the algorithms library, and callable customization.
- **Learning objectives:**
  - Explain the iterator abstraction and walk every container with a uniform loop.
  - Find, count and transform data with standard algorithms instead of raw loops.
  - Sort with custom orders and search efficiently in sorted ranges.
  - Pass lambdas and function objects to algorithms to change their behaviour.
- **Concepts:** iterators; algorithms library; sorting and searching; callables and lambdas.
- **Lessons:**
  - 1. Iterators *(planned)*
  - 2. The Algorithms Library *(planned)*
  - 3. Sorting and Searching with the STL *(planned)*
  - 4. Customising Algorithms with Callables *(planned)*
- **Practical work:** Learners replace every hand-written loop they own with an STL algorithm, then defend each replacement as clearer or revert it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Templates and Generic Programming)
- **Expected competencies:** Can you, in your own words and without notes, explain the iterator abstraction and walk every container with a uniform loop?

### Chapter 9 — Error Handling

- **Directory:** `chapters/09-error-handling`
- **Purpose:** Handle failure honestly in C++: exceptions, their guarantees, and the legitimate alternatives.
- **Learning objectives:**
  - Throw and catch exceptions correctly and explain stack unwinding.
  - Explain the basic and strong guarantees and write code that keeps them.
  - Compare error codes, expected values and asserts, and know when each fits.
- **Concepts:** exceptions; exception safety; error codes and expected values.
- **Lessons:**
  - 1. Exceptions: throw, try and catch *(planned)*
  - 2. Exception Safety Guarantees *(planned)*
  - 3. Alternatives to Exceptions *(planned)*
- **Practical work:** Learners make a constructor fail three ways (throw, error code, assert) and write guidance for choosing between them.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (The STL Beyond Containers)
- **Expected competencies:** Can you, in your own words and without notes, throw and catch exceptions correctly and explain stack unwinding?

### Chapter 10 — Modern C++

- **Directory:** `chapters/10-modern-c`
- **Purpose:** Round out the language with the modern features professional codebases assume: moves, type deduction and compile-time safety.
- **Learning objectives:**
  - Explain rvalues and moves, and demonstrate the speed-up they give real code.
  - Use auto and decltype correctly and state where explicit types remain better.
  - Represent maybe-absent values safely with std::optional instead of sentinels.
  - Explain what constexpr and noexcept promise and where they earn their keep.
- **Concepts:** move semantics; type deduction; std::optional; constexpr and noexcept.
- **Lessons:**
  - 1. Move Semantics *(planned)*
  - 2. Type Deduction: auto and decltype *(planned)*
  - 3. std::optional and Nullable Values *(planned)*
  - 4. Modern Idioms: constexpr and noexcept *(planned)*
- **Practical work:** Learners profile a copy-heavy program, add move semantics, and measure the improvement.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Error Handling)
- **Expected competencies:** Can you, in your own words and without notes, explain rvalues and moves, and demonstrate the speed-up they give real code?

### Chapter 11 — Capstone Projects

- **Directory:** `chapters/11-capstone-projects`
- **Purpose:** Integrate the course into two complete programs designed, built, tested and reviewed by the learner personally.
- **Learning objectives:**
  - Build a file-backed contact manager covering classes, containers and I/O.
  - Build an account system covering RAII, inheritance and error handling.
  - Review both projects against the course checklist and write an honest retrospective.
- **Concepts:** project design; integration; self code review.
- **Lessons:**
  - 1. Project: A Contact Manager *(planned)*
  - 2. Project: A Bank Account Simulation *(planned)*
  - 3. Project Retrospective and Modernization Review *(planned)*
- **Practical work:** Learners ship both projects with clean builds under -Wall -Wextra and a short written design rationale.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Modern C++)
- **Expected competencies:** Can you, in your own words and without notes, build a file-backed contact manager covering classes, containers and I/O?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner at C++'s main specialisations with an honest self-read.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated written and practical assessment sampling every chapter.
  - Choose an informed follow-on — game development, systems or DSA — with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where C++ Can Take You Next *(planned)*
- **Practical work:** Learners complete the course-wide assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Projects)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. A Tour of C++
  ↓ 2. Language Fundamentals
  ↓ 3. Functions and References
  ↓ 4. Classes and Objects
  ↓ 5. Resource Management and RAII
  ↓ 6. Inheritance and Polymorphism
  ↓ 7. Templates and Generic Programming
  ↓ 8. The STL Beyond Containers
  ↓ 9. Error Handling
  ↓ 10. Modern C++
  ↓ 11. Capstone Projects
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners install a compiler, compile and run three starter programs, and compile a second version that deliberately triggers a warning they then fix.
- Chapter 2: Learners predict the output of twelve short programs before running each, then reconcile every wrong prediction.
- Chapter 3: Learners rewrite one function four ways (value, pointer, reference, const reference) and write down when each is correct.
- Chapter 4: Learners build a complete Money class with construction rules, operators and a static counter of live objects.
- Chapter 5: Learners leak memory in a deliberately bad version, prove it, then fix it with unique_ptr and run the before/after comparison.
- Chapter 6: Learners build a two-level Shape hierarchy, call through base pointers, then break it with slicing and repair it.
- Chapter 7: Learners write generic min, swap and a small stack template, then instantiate them for three different types.
- Chapter 8: Learners replace every hand-written loop they own with an STL algorithm, then defend each replacement as clearer or revert it.
- Chapter 9: Learners make a constructor fail three ways (throw, error code, assert) and write guidance for choosing between them.
- Chapter 10: Learners profile a copy-heavy program, add move semantics, and measure the improvement.
- Chapter 11: Learners ship both projects with clean builds under -Wall -Wextra and a short written design rationale.
- Chapter 12: Learners complete the course-wide assessment and grade it against written answer guidance.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important C++ terminology (for example: what C++ is, toolchain setup, core language recap, the STL at a glance, fundamental types, streams, control flow, initialization and conversion) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- cppreference.com — the authoritative C++ reference for all standard-library material.
- A Tour of C++, 3rd edition, by Bjarne Stroustrup — a compact overview from the language's creator.
- learncpp.com — a well-maintained, beginner-friendly step-by-step tutorial.
- The C++ Core Guidelines (isocpp.github.io/CppCoreGuidelines) for modern best practice.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches the C++ language itself with modern idioms. Competitive-coding C++ lives in CPP For DSA, and logical problem-solving practice lives in Logic Building with C++ — this course defers to them for exercise volume.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
