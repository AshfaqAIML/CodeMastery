# Object-Oriented Programming — Chapter Outline

> Course ID `OBJECT-ORIENTED-PROGRAMMING` · domain `computer-science` · 10 chapters · 39 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn the principles of OOP — encapsulation, inheritance, polymorphism, and abstraction — and how they help manage complexity in large codebases. Modeling software as interacting objects. The course is designed as a complete beginner-to-competency journey: What Object-Oriented Programming Is → Designing Classes Well → Encapsulation → Inheritance → Polymorphism → Abstraction and Interfaces → Composition over Inheritance → SOLID, Gently → Pitfalls and Design Smells → Capstone and Final Assessment.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain the four pillars of object-oriented programming — encapsulation, inheritance, polymorphism and abstraction — in plain language.
- Design small class-based programs that model a real problem domain with clear responsibilities.
- Apply composition and the SOLID principles to avoid the classic inheritance traps.
- Refactor a procedural or tangled program into an object-oriented design with honest reasoning about the trade-offs.

## Complete Chapter Index

### Chapter 1 — What Object-Oriented Programming Is

- **Directory:** `chapters/01-what-object-oriented-programming-is`
- **Purpose:** Replace vague impressions with a working definition: objects as things that know things and do things, and why OOP emerged at all.
- **Learning objectives:**
  - Explain what OOP is, name its pillars, and describe the problems it addresses.
  - Show how scattered data and functions become hard to change and why grouping them helps.
  - Distinguish the blueprint (class) from the instance (object) with everyday analogies.
  - Read and write a small class in pseudocode and trace a program that uses it.
- **Concepts:** objects; classes; the problem OOP solves; messages.
- **Lessons:**
  - 1. Introduction to Object-Oriented Programming *(published)*
  - 2. The Problem OOP Solves *(planned)*
  - 3. Classes and Objects: The Core Idea *(planned)*
  - 4. A First Class in Pseudocode *(planned)*
- **Practical work:** Learners take a procedural program and list what would need to change in three places if one field were added — the motivating pain of the paradigm.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what OOP is, name its pillars, and describe the problems it addresses?

### Chapter 2 — Designing Classes Well

- **Directory:** `chapters/02-designing-classes-well`
- **Purpose:** Turn 'make a class' into a design skill: choosing responsibilities, naming honestly and controlling object birth.
- **Learning objectives:**
  - Decide what an object must remember and what it can be asked to do.
  - Name classes by what they do, not by the data they happen to store.
  - Ensure every object starts life valid with constructor rules.
  - Distinguish same-object from equal-value and why the difference leaks into real bugs.
- **Concepts:** state and behaviour; naming; constructors; identity versus equality.
- **Lessons:**
  - 1. State and Behaviour *(planned)*
  - 2. Choosing Good Class Names *(planned)*
  - 3. Constructors and Object Birth *(planned)*
  - 4. Object Identity versus Equality *(planned)*
- **Practical work:** Learners extract candidate classes from a written problem description and critique each other's choices.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Object-Oriented Programming Is)
- **Expected competencies:** Can you, in your own words and without notes, decide what an object must remember and what it can be asked to do?

### Chapter 3 — Encapsulation

- **Directory:** `chapters/03-encapsulation`
- **Purpose:** Teach the pillar that keeps objects trustworthy: hide the internals, expose a promise, and enforce the object's own rules.
- **Learning objectives:**
  - Show how exposed internals let calling code break an object's rules.
  - Decide which access deserves a method and which deserves no access at all.
  - Grow an interface from real use cases instead of guesses.
  - Recognise over-encapsulation and choose pragmatic boundaries.
- **Concepts:** information hiding; invariants; minimal interface; when encapsulation hurts.
- **Lessons:**
  - 1. Why Hide Internal State *(planned)*
  - 2. Getters, Setters and Invariants *(planned)*
  - 3. Designing Small Public Surfaces *(planned)*
  - 4. When Encapsulation Hurts *(planned)*
- **Practical work:** Learners harden a class with a broken invariant, then shrink its public surface to the minimum that supports its use cases.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Designing Classes Well)
- **Expected competencies:** Can you, in your own words and without notes, show how exposed internals let calling code break an object's rules?

### Chapter 4 — Inheritance

- **Directory:** `chapters/04-inheritance`
- **Purpose:** Share behaviour through hierarchies — deliberately, with the is-a test and its famous exceptions.
- **Learning objectives:**
  - Eliminate duplication by moving shared behaviour into a base class.
  - Apply the is-a test and recognise square-rectangle-style traps.
  - Specialise inherited behaviour while keeping the base class's promises.
  - Read a real framework hierarchy and explain why it is shaped that way.
- **Concepts:** inheritance; the is-a test; overriding; hierarchies.
- **Lessons:**
  - 1. Sharing Behaviour through Inheritance *(planned)*
  - 2. The is-a Test and Its Exceptions *(planned)*
  - 3. Overriding Methods *(planned)*
  - 4. Inheritance Hierarchies in the Wild *(planned)*
- **Practical work:** Learners design a two-level hierarchy for a menu system, then stress it with one requirement change.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Encapsulation)
- **Expected competencies:** Can you, in your own words and without notes, eliminate duplication by moving shared behaviour into a base class?

### Chapter 5 — Polymorphism

- **Directory:** `chapters/05-polymorphism`
- **Purpose:** Unlock the payoff of a good hierarchy: one call site, many behaviours, with substitution that never lies.
- **Learning objectives:**
  - Explain dispatch: how the right method is chosen at run time.
  - State when a subclass may honestly stand in for its parent.
  - Route multiple payment types through one interface without type checks.
  - Spot downcasts as a design smell and remove them with better abstraction.
- **Concepts:** dynamic dispatch; substitution; abstract classes; downcasting.
- **Lessons:**
  - 1. One Method Call, Many Behaviours *(planned)*
  - 2. Substitutability: The Liskov Idea in Plain Language *(planned)*
  - 3. Polymorphism in Practice: A Payments Example *(planned)*
  - 4. Downcasting and Why to Avoid It *(planned)*
- **Practical work:** Learners process one list of mixed objects through a single loop, then remove a failing instanceof chain.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Inheritance)
- **Expected competencies:** Can you, in your own words and without notes, explain dispatch: how the right method is chosen at run time?

### Chapter 6 — Abstraction and Interfaces

- **Directory:** `chapters/06-abstraction-and-interfaces`
- **Purpose:** Program against intentions rather than implementations — the discipline behind testable, swap-friendly designs.
- **Learning objectives:**
  - Separate what something is for from how it currently works.
  - Extract an interface from real callers and keep it small.
  - Write code that depends on the abstraction, not a concrete class.
  - Swap file storage for database storage behind one interface.
- **Concepts:** abstract versus concrete; interfaces; programming to an interface; multiple implementations.
- **Lessons:**
  - 1. Abstract versus Concrete *(planned)*
  - 2. Designing with Interfaces *(planned)*
  - 3. Programming to an Interface *(planned)*
  - 4. Case Study: Storage Backends *(planned)*
- **Practical work:** Learners define an interface from use cases alone, then build two implementations against it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Polymorphism)
- **Expected competencies:** Can you, in your own words and without notes, separate what something is for from how it currently works?

### Chapter 7 — Composition over Inheritance

- **Directory:** `chapters/07-composition-over-inheritance`
- **Purpose:** Learn the modern corrective to inheritance abuse: build behaviour from parts that collaborate.
- **Learning objectives:**
  - Choose between containing a thing and being a thing with real examples.
  - Assemble complex behaviour from simple collaborating objects.
  - Hand work to the objects that own it and keep classes small.
  - Rescue a deep hierarchy by extracting collaborators step by step.
- **Concepts:** has-a versus is-a; composition; delegation; refactoring hierarchies.
- **Lessons:**
  - 1. Has-a versus Is-a *(planned)*
  - 2. Building with Composition *(planned)*
  - 3. Delegation *(planned)*
  - 4. Refactoring an Inheritance Mess *(planned)*
- **Practical work:** Learners refactor a broken inheritance chain into composition and document what improved.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Abstraction and Interfaces)
- **Expected competencies:** Can you, in your own words and without notes, choose between containing a thing and being a thing with real examples?

### Chapter 8 — SOLID, Gently

- **Directory:** `chapters/08-solid-gently`
- **Purpose:** Meet the five principles that keep object designs changeable — explained as habits, not dogma.
- **Learning objectives:**
  - Spot classes doing three jobs and split them by responsibility.
  - Add behaviour without editing battle-tested code.
  - Keep subclasses honest and interfaces small enough to be real.
  - Depend on abstractions and know when the principle is not worth the ceremony.
- **Concepts:** single responsibility; open-closed; Liskov substitution; interface segregation and dependency inversion.
- **Lessons:**
  - 1. One Class, One Job: Single Responsibility *(planned)*
  - 2. Open for Extension, Closed for Modification *(planned)*
  - 3. Substitution and Interface Segregation *(planned)*
  - 4. Dependency Inversion and Applying SOLID without Dogma *(planned)*
- **Practical work:** Learners score a deliberately bad design against SOLID and fix the two worst violations.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Composition over Inheritance)
- **Expected competencies:** Can you, in your own words and without notes, spot classes doing three jobs and split them by responsibility?

### Chapter 9 — Pitfalls and Design Smells

- **Directory:** `chapters/09-pitfalls-and-design-smells`
- **Purpose:** Build the diagnostic eye: recognise the classic object-oriented failure modes and their cures.
- **Learning objectives:**
  - Recognise classes that know too much and methods that long for another class.
  - Avoid inventing taxonomies before the domain proves them.
  - Recognise data-only classes with the logic living elsewhere and rebalance them.
  - Move a procedural core into honest objects one step at a time.
- **Concepts:** god objects; feature envy; premature hierarchies; anemic models.
- **Lessons:**
  - 1. God Objects and Feature Envy *(planned)*
  - 2. Premature Hierarchies *(planned)*
  - 3. Anemic Models *(planned)*
  - 4. Refactoring toward Objects *(planned)*
- **Practical work:** Learners autopsy three codebases (adapted excerpts) and prescribe refactors with reasons.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (SOLID, Gently)
- **Expected competencies:** Can you, in your own words and without notes, recognise classes that know too much and methods that long for another class?

### Chapter 10 — Capstone and Final Assessment

- **Directory:** `chapters/10-capstone-and-final-assessment`
- **Purpose:** Integrate the course: model a real domain from a written brief, then verify every outcome with the consolidated assessment.
- **Learning objectives:**
  - Derive classes, responsibilities and relationships from a library brief.
  - Design and sketch a complete object model for a chosen small domain.
  - Pass the consolidated assessment and choose the OOP-flavoured language course that fits next.
- **Concepts:** domain modelling; design walkthrough; consolidated assessment.
- **Lessons:**
  - 1. Case Study: Modelling a Library *(planned)*
  - 2. Project: Design a Small Domain *(planned)*
  - 3. Final Assessment and Next Steps *(planned)*
- **Practical work:** Learners produce a short design document, a pseudocode implementation and a design-review checklist for their own model.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Pitfalls and Design Smells)
- **Expected competencies:** Can you, in your own words and without notes, derive classes, responsibilities and relationships from a library brief?

## Course Progression Map

```text
START
  ↓ 1. What Object-Oriented Programming Is
  ↓ 2. Designing Classes Well
  ↓ 3. Encapsulation
  ↓ 4. Inheritance
  ↓ 5. Polymorphism
  ↓ 6. Abstraction and Interfaces
  ↓ 7. Composition over Inheritance
  ↓ 8. SOLID, Gently
  ↓ 9. Pitfalls and Design Smells
  ↓ 10. Capstone and Final Assessment
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners take a procedural program and list what would need to change in three places if one field were added — the motivating pain of the paradigm.
- Chapter 2: Learners extract candidate classes from a written problem description and critique each other's choices.
- Chapter 3: Learners harden a class with a broken invariant, then shrink its public surface to the minimum that supports its use cases.
- Chapter 4: Learners design a two-level hierarchy for a menu system, then stress it with one requirement change.
- Chapter 5: Learners process one list of mixed objects through a single loop, then remove a failing instanceof chain.
- Chapter 6: Learners define an interface from use cases alone, then build two implementations against it.
- Chapter 7: Learners refactor a broken inheritance chain into composition and document what improved.
- Chapter 8: Learners score a deliberately bad design against SOLID and fix the two worst violations.
- Chapter 9: Learners autopsy three codebases (adapted excerpts) and prescribe refactors with reasons.
- Chapter 10: Learners produce a short design document, a pseudocode implementation and a design-review checklist for their own model.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Object-Oriented Programming terminology (for example: objects, classes, the problem OOP solves, messages, state and behaviour, naming, constructors, identity versus equality) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Head First Object-Oriented Analysis and Design — beginner-friendly design thinking.
- Refactoring, 2nd edition, by Martin Fowler — for the refactoring chapters.
- Clean Code, by Robert C. Martin — practical design hygiene.
- The language courses in this repository (Java, C++, TypeScript) — where these concepts are applied in specific syntax.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches object-oriented THINKING in a language-independent way using pseudocode and small examples. The syntax of OOP in a specific language belongs to the Java, C++ and TypeScript courses.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **10** (programme limit is 25 — within limit).
