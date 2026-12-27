# TypeScript — Chapter Outline

> Course ID `TYPESCRIPT` · domain `computer-science` · 12 chapters · 44 lessons (2 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Add static types to JavaScript for safer, more maintainable code. The standard for modern web development. JavaScript with types. The course is designed as a complete beginner-to-competency journey: A Tour of TypeScript → Type Fundamentals → Functions → Objects and Interfaces → Unions and Narrowing → Generics, Properly → Utility and Advanced Types → Modules and Project Configuration → TypeScript and JavaScript Together → Tooling and Quality → Capstone Projects → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what TypeScript adds to JavaScript and convert real JavaScript files into typed TypeScript step by step.
- Use the type system's everyday core — primitives, interfaces, unions, generics and narrowing — to make illegal states unrepresentable.
- Configure a realistic TypeScript project (tsconfig, modules, declarations) and integrate third-party libraries safely.
- Read and write advanced types — mapped, conditional and template-literal types — and know when they are overkill.

## Complete Chapter Index

### Chapter 1 — A Tour of TypeScript

- **Directory:** `chapters/01-a-tour-of-typescript`
- **Purpose:** Understand the why and the how: what TypeScript is, the toolchain that powers it, and a preview of the advanced ground the course will cover.
- **Learning objectives:**
  - Explain what TypeScript is, why it exists and how it relates to JavaScript.
  - Show real JavaScript failure cases that types would have caught.
  - Install and drive the TypeScript compiler from the command line and an editor.
  - Preview generics and the advanced type tools, and understand where the course is heading.
- **Concepts:** what TypeScript adds; toolchain; type-driven development.
- **Lessons:**
  - 1. Introduction to TypeScript *(published)*
  - 2. Why TypeScript Exists: JavaScript's Gaps *(planned)*
  - 3. Setting Up the Toolchain *(planned)*
  - 4. Generics and Advanced Types *(published)*
- **Practical work:** Learners install the compiler, run a JS file as TS, fix its first type error and read the emitted output.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what TypeScript is, why it exists and how it relates to JavaScript?

### Chapter 2 — Type Fundamentals

- **Directory:** `chapters/02-type-fundamentals`
- **Purpose:** Build the daily vocabulary: primitives, inference and the any/unknown decision every file forces.
- **Learning objectives:**
  - Type strings, numbers, booleans and arrays and understand what the compiler now checks.
  - Predict what the compiler infers and where explicit annotations earn their keep.
  - Explain the two escape hatches and why unknown is the honest one.
  - Use assertions sparingly and know what they do and do not guarantee.
- **Concepts:** primitive types; inference; any vs unknown; assertions.
- **Lessons:**
  - 1. Primitive Types *(planned)*
  - 2. Type Inference *(planned)*
  - 3. any versus unknown *(planned)*
  - 4. Type Assertions and Their Risks *(planned)*
- **Practical work:** Learners annotate a program twice — fully and minimally — and discuss which version carries its weight.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (A Tour of TypeScript)
- **Expected competencies:** Can you, in your own words and without notes, type strings, numbers, booleans and arrays and understand what the compiler now checks?

### Chapter 3 — Functions

- **Directory:** `chapters/03-functions`
- **Purpose:** Type the building blocks of every program: parameters, returns, overloads and functions as values.
- **Learning objectives:**
  - Write typed functions and read the contract the signature now states.
  - Model arguments that may be absent with correct typing.
  - Express one operation with several call shapes, safely.
  - Store, pass and compose functions with their own type annotations.
- **Concepts:** parameter and return types; optional and default parameters; overloads; function types.
- **Lessons:**
  - 1. Typing Parameters and Returns *(planned)*
  - 2. Optional and Default Parameters *(planned)*
  - 3. Function Overloads in TypeScript *(planned)*
  - 4. Function Types as Values *(planned)*
- **Practical work:** Learners fully type four everyday functions, then define a callback's type and pass a matching function.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Type Fundamentals)
- **Expected competencies:** Can you, in your own words and without notes, write typed functions and read the contract the signature now states?

### Chapter 4 — Objects and Interfaces

- **Directory:** `chapters/04-objects-and-interfaces`
- **Purpose:** Type the shape of data: object types, interfaces and the readonly and index-signature tools that keep them precise.
- **Learning objectives:**
  - Model real-world data with object types, optional fields and exact shapes.
  - Name and reuse shapes with interfaces and explain structural typing in plain words.
  - Signal what must not change and let the compiler enforce it.
  - Type dynamic key collections like dictionaries and counts.
- **Concepts:** object types; interfaces; readonly; index signatures.
- **Lessons:**
  - 1. Object Types and Optionality *(planned)*
  - 2. Interfaces *(planned)*
  - 3. readonly and Immutability *(planned)*
  - 4. Index Signatures and Records *(planned)*
- **Practical work:** Learners describe a real API response as an interface, then deliberately break it in three places and read the errors.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Functions)
- **Expected competencies:** Can you, in your own words and without notes, model real-world data with object types, optional fields and exact shapes?

### Chapter 5 — Unions and Narrowing

- **Directory:** `chapters/05-unions-and-narrowing`
- **Purpose:** Teach TypeScript's superpower: model 'one of several shapes' and let the compiler verify every case is handled.
- **Learning objectives:**
  - Say a value is one of several types and work with it correctly.
  - Narrow values to exact words and numbers and see the precision payoff.
  - Model related shapes with a tag field and exhaustiveness checking.
  - Teach the compiler when it is safe to treat a value as a narrower type.
- **Concepts:** union types; literal types; discriminated unions; type guards.
- **Lessons:**
  - 1. Union Types *(planned)*
  - 2. Literal Types *(planned)*
  - 3. Discriminated Unions *(planned)*
  - 4. Type Guards and Narrowing *(planned)*
- **Practical work:** Learners replace an error-prone optional-fields object with a discriminated union and delete every null check.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Objects and Interfaces)
- **Expected competencies:** Can you, in your own words and without notes, say a value is one of several types and work with it correctly?

### Chapter 6 — Generics, Properly

- **Directory:** `chapters/06-generics-properly`
- **Purpose:** Take the published preview seriously: write reusable typed code where the types flow through, not around.
- **Learning objectives:**
  - Write functions that keep their input and output types connected.
  - Build reusable typed shapes and data structures.
  - Require that type parameters provide what the function actually needs.
  - Design generic APIs that stay convenient for the everyday case.
- **Concepts:** generic functions; generic interfaces; constraints; defaults.
- **Lessons:**
  - 1. Generic Functions *(planned)*
  - 2. Generic Interfaces and Classes *(planned)*
  - 3. Constraints with extends *(planned)*
  - 4. Default Type Parameters *(planned)*
- **Practical work:** Learners convert three duplicated functions into one generic each and write the constraint that keeps them safe.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Unions and Narrowing)
- **Expected competencies:** Can you, in your own words and without notes, write functions that keep their input and output types connected?

### Chapter 7 — Utility and Advanced Types

- **Directory:** `chapters/07-utility-and-advanced-types`
- **Purpose:** Open the type-level toolbox: mapped, conditional and template-literal types and the standard utility family.
- **Learning objectives:**
  - Transform existing shapes into new types with one mapped rule.
  - Express type-level decisions with conditions and infer.
  - Type generated strings such as IDs and event names precisely.
  - Use Partial, Pick, Omit, Record and friends instead of hand-built copies.
- **Concepts:** mapped types; conditional types; template literal types; Partial, Pick and Omit.
- **Lessons:**
  - 1. Mapped Types *(planned)*
  - 2. Conditional Types *(planned)*
  - 3. Template Literal Types *(planned)*
  - 4. The Utility Type Family *(planned)*
- **Practical work:** Learners build a small type-level toolkit — a Pluck variant and a kebab-case converter — then decide where it is overkill.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Generics, Properly)
- **Expected competencies:** Can you, in your own words and without notes, transform existing shapes into new types with one mapped rule?

### Chapter 8 — Modules and Project Configuration

- **Directory:** `chapters/08-modules-and-project-configuration`
- **Purpose:** Move from single files to real projects: imports, tsconfig decisions and a structure that scales.
- **Learning objectives:**
  - Organise code into modules and control what each file exports.
  - Configure strictness and compile targets with the settings that matter most.
  - Understand .d.ts files and where a library's types come from.
  - Lay out a TypeScript project so types, code and tests stay findable.
- **Concepts:** modules; tsconfig; declaration files; project layout.
- **Lessons:**
  - 1. Modules and Imports *(planned)*
  - 2. tsconfig Essentials *(planned)*
  - 3. Declaration Files *(planned)*
  - 4. Organizing a Real Project *(planned)*
- **Practical work:** Learners split a one-file program into modules with clean boundaries and a documented tsconfig.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Utility and Advanced Types)
- **Expected competencies:** Can you, in your own words and without notes, organise code into modules and control what each file exports?

### Chapter 9 — TypeScript and JavaScript Together

- **Directory:** `chapters/09-typescript-and-javascript-together`
- **Purpose:** Face the reality that TS code lives in a JS world: migrations, third-party typing and the classic pitfalls.
- **Learning objectives:**
  - Migrate real JavaScript to TypeScript with allowJs and strict checks.
  - Add types for third-party libraries and handle those without them.
  - Avoid the traps that make strict mode feel impossible, one by one.
- **Concepts:** incremental migration; @types packages; untyped libraries; pitfalls.
- **Lessons:**
  - 1. Migrating a JS File Step by Step *(planned)*
  - 2. Using JS Libraries: @types and Beyond *(planned)*
  - 3. Common Migration Pitfalls *(planned)*
- **Practical work:** Learners migrate a small JS project file by file with allowJs, fixing every error the migration surfaces.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Modules and Project Configuration)
- **Expected competencies:** Can you, in your own words and without notes, migrate real JavaScript to TypeScript with allowJs and strict checks?

### Chapter 10 — Tooling and Quality

- **Directory:** `chapters/10-tooling-and-quality`
- **Purpose:** Complete the professional loop: linting typed code, testing with types and building for production.
- **Learning objectives:**
  - Configure ESLint for TS and fix a realistic set of warnings.
  - Write tests where types catch broken fixtures before runtime does.
  - Emit, bundle and verify a production build end to end.
- **Concepts:** linting; testing; builds; review.
- **Lessons:**
  - 1. Linting TypeScript *(planned)*
  - 2. Testing Typed Code *(planned)*
  - 3. Building for Production *(planned)*
- **Practical work:** Learners add ESLint and a typed test file to their project and take both through a production build.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (TypeScript and JavaScript Together)
- **Expected competencies:** Can you, in your own words and without notes, configure ESLint for TS and fix a realistic set of warnings?

### Chapter 11 — Capstone Projects

- **Directory:** `chapters/11-capstone-projects`
- **Purpose:** Prove the skills on two realistic typed programs, from data model to working build.
- **Learning objectives:**
  - Build a command-line tool whose arguments and outputs are fully typed.
  - Type a real public API's requests, responses and errors.
  - Review both projects and write where types paid off and where they cost effort.
- **Concepts:** typed CLI design; API client typing; retrospective.
- **Lessons:**
  - 1. Project: A Typed CLI Tool *(planned)*
  - 2. Project: Typing an API Client *(planned)*
  - 3. Project Retrospective *(planned)*
- **Practical work:** Learners ship both projects with strict mode on and zero any in their own code.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Tooling and Quality)
- **Expected competencies:** Can you, in your own words and without notes, build a command-line tool whose arguments and outputs are fully typed?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every course outcome and point the learner at the frontend or backend path where TypeScript will work for them.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated written and practical assessment sampling every chapter.
  - Choose an informed follow-on — frontend, Node back-end or library work — with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where TypeScript Takes You Next *(planned)*
- **Practical work:** Learners complete the course-wide assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Projects)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. A Tour of TypeScript
  ↓ 2. Type Fundamentals
  ↓ 3. Functions
  ↓ 4. Objects and Interfaces
  ↓ 5. Unions and Narrowing
  ↓ 6. Generics, Properly
  ↓ 7. Utility and Advanced Types
  ↓ 8. Modules and Project Configuration
  ↓ 9. TypeScript and JavaScript Together
  ↓ 10. Tooling and Quality
  ↓ 11. Capstone Projects
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners install the compiler, run a JS file as TS, fix its first type error and read the emitted output.
- Chapter 2: Learners annotate a program twice — fully and minimally — and discuss which version carries its weight.
- Chapter 3: Learners fully type four everyday functions, then define a callback's type and pass a matching function.
- Chapter 4: Learners describe a real API response as an interface, then deliberately break it in three places and read the errors.
- Chapter 5: Learners replace an error-prone optional-fields object with a discriminated union and delete every null check.
- Chapter 6: Learners convert three duplicated functions into one generic each and write the constraint that keeps them safe.
- Chapter 7: Learners build a small type-level toolkit — a Pluck variant and a kebab-case converter — then decide where it is overkill.
- Chapter 8: Learners split a one-file program into modules with clean boundaries and a documented tsconfig.
- Chapter 9: Learners migrate a small JS project file by file with allowJs, fixing every error the migration surfaces.
- Chapter 10: Learners add ESLint and a typed test file to their project and take both through a production build.
- Chapter 11: Learners ship both projects with strict mode on and zero any in their own code.
- Chapter 12: Learners complete the course-wide assessment and grade it against written answer guidance.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important TypeScript terminology (for example: what TypeScript adds, toolchain, type-driven development, primitive types, inference, any vs unknown, assertions, parameter and return types) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The official TypeScript Handbook (typescriptlang.org/docs/handbook) — the authoritative tutorial.
- TypeScript documentation's type manipulation and utility-type pages (typescriptlang.org).
- Total TypeScript tutorials (totaltypescript.com) — high-quality free intermediate material.
- MDN JavaScript reference (developer.mozilla.org) — because TypeScript assumes JavaScript knowledge.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches the TypeScript language itself. It assumes basic JavaScript and points to the JavaScript courses in this repository for refreshers; UI frameworks belong to the Frontend Development course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
