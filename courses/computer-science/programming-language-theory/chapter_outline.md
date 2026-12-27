# Programming Language Theory — Chapter Outline

> Course ID `PROGRAMMING-LANGUAGE-THEORY` · domain `computer-science` · 10 chapters · 38 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Explore programming language theory: syntax vs semantics, paradigms, type systems, lambda calculus, and how language design shapes how we think. The science behind programming languages. The course is designed as a complete beginner-to-competency journey: Why Languages Look the Way They Do → Syntax and Grammars → Names, Scope and Binding → Types and Type Systems → Control and Data Abstraction → Memory Models → Paradigms → Semantics, Made Concrete → Language Design Decisions → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain core language concepts — syntax, semantics, scope, types, memory models and paradigms — with precision but without formalism overload.
- Analyse an unfamiliar programming language by asking the right questions instead of memorising its manual.
- Compare languages and paradigms on binding, typing and abstraction, and predict how each design choice shapes everyday code.
- Follow a small toy interpreter to see semantics made concrete, and reason about language features' trade-offs.

## Complete Chapter Index

### Chapter 1 — Why Languages Look the Way They Do

- **Directory:** `chapters/01-why-languages-look-the-way-they-do`
- **Purpose:** Show that every language's quirks are decisions, not accidents, and hand the learner the questions that reveal them.
- **Learning objectives:**
  - Explain what language theory is and why it makes you a faster learner of any language.
  - Separate what code looks like from what code does, with examples.
  - Place major languages in their families and explain inherited traits.
  - Ask the five questions that predict most of a new language's behaviour.
- **Concepts:** syntax versus semantics; language families; studying languages.
- **Lessons:**
  - 1. Introduction to Programming Language Theory *(published)*
  - 2. Syntax versus Semantics *(planned)*
  - 3. A Family Tree of Languages *(planned)*
  - 4. How to Study a Language *(planned)*
- **Practical work:** Learners compare a five-line program in two real languages and list every difference they can find.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what language theory is and why it makes you a faster learner of any language?

### Chapter 2 — Syntax and Grammars

- **Directory:** `chapters/02-syntax-and-grammars`
- **Purpose:** Explain why code has shape: grammars, ambiguity and the connection between syntax design and error messages.
- **Learning objectives:**
  - Explain syntax as an agreed shape that tools can process reliably.
  - Read and extend a small grammar without formal notation.
  - Explain ambiguity with the dangling-else example and its resolutions.
  - Connect grammar rules to why some languages report errors better than others.
- **Concepts:** grammars; parsing informally; ambiguity; error messages.
- **Lessons:**
  - 1. What Syntax Is For *(planned)*
  - 2. Grammars, Informally *(planned)*
  - 3. Why Code Can Be Ambiguous *(planned)*
  - 4. Syntax and Error Messages *(planned)*
- **Practical work:** Learners write a tiny grammar for a calculator language and hand-check five sentences against it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (Why Languages Look the Way They Do)
- **Expected competencies:** Can you, in your own words and without notes, explain syntax as an agreed shape that tools can process reliably?

### Chapter 3 — Names, Scope and Binding

- **Directory:** `chapters/03-names-scope-and-binding`
- **Purpose:** Answer the everyday question 'which x is this x?' with the theory of names, environments and closures.
- **Learning objectives:**
  - Explain how a language maps each name to a value at every moment.
  - Compare lexical and dynamic scoping with a double-defined variable puzzle.
  - Separate when a name exists from where it is visible.
  - Explain closures with a counter example and their everyday uses.
- **Concepts:** names and environments; scope; lifetime versus scope; closures.
- **Lessons:**
  - 1. Names and Environments *(planned)*
  - 2. Scope: Where a Name Lives *(planned)*
  - 3. Lifetime versus Scope *(planned)*
  - 4. Closures: Functions that Remember *(planned)*
- **Practical work:** Learners trace name lookups through nested scopes on paper, then predict closure behaviour in three puzzles.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Syntax and Grammars)
- **Expected competencies:** Can you, in your own words and without notes, explain how a language maps each name to a value at every moment?

### Chapter 4 — Types and Type Systems

- **Directory:** `chapters/04-types-and-type-systems`
- **Purpose:** Explain what a type is, what checking happens when, and why the static-dynamic debate has no winner.
- **Learning objectives:**
  - Explain types as promises about values and what they prevent.
  - Compare when errors are caught and what each strategy costs in flexibility.
  - Explain how a language can check types without you writing them all.
  - Explain what 'the type checker does not lie' means, without formal proofs.
- **Concepts:** types; static versus dynamic checking; inference; soundness in plain words.
- **Lessons:**
  - 1. What a Type Is *(planned)*
  - 2. Static versus Dynamic Checking *(planned)*
  - 3. Type Inference *(planned)*
  - 4. Soundness, Simply *(planned)*
- **Practical work:** Learners classify five languages' type systems on a chart and predict which errors each catches before running.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Names, Scope and Binding)
- **Expected competencies:** Can you, in your own words and without notes, explain types as promises about values and what they prevent?

### Chapter 5 — Control and Data Abstraction

- **Directory:** `chapters/05-control-and-data-abstraction`
- **Purpose:** Survey the abstraction tools languages offer for control and data, from functions to variants.
- **Learning objectives:**
  - Explain first-class functions and what they enable with everyday examples.
  - Compare the two control-abstraction styles and what each assumes.
  - Model 'this AND that' data with records and tuples.
  - Model 'this OR that' data with variants and see what they make impossible.
- **Concepts:** functions as values; recursion and iteration; product types; sum types.
- **Lessons:**
  - 1. Functions as Values *(planned)*
  - 2. Recursion and Iteration as Choices *(planned)*
  - 3. Records and Product Types *(planned)*
  - 4. Variants and Sum Types *(planned)*
- **Practical work:** Learners model one small domain twice — once with records, once with variants — and compare the guarantees each gives.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Types and Type Systems)
- **Expected competencies:** Can you, in your own words and without notes, explain first-class functions and what they enable with everyday examples?

### Chapter 6 — Memory Models

- **Directory:** `chapters/06-memory-models`
- **Purpose:** Explain the invisible machine behind every variable: stacks, heaps, and the three cleanup philosophies.
- **Learning objectives:**
  - Explain stack frames and why local variables vanish on return.
  - Explain heap allocation and the lifetime decisions it forces.
  - Explain reachability and compare tracing versus reference counting.
  - Explain the ownership idea that lets a language free memory deterministically.
- **Concepts:** stack; heap; garbage collection; ownership.
- **Lessons:**
  - 1. The Stack: Function Memory *(planned)*
  - 2. The Heap: Long-Lived Data *(planned)*
  - 3. Garbage Collection Strategies *(planned)*
  - 4. Ownership: A Modern Alternative *(planned)*
- **Practical work:** Learners trace memory for a program with recursion and one growing list, labelling every allocation and free.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Control and Data Abstraction)
- **Expected competencies:** Can you, in your own words and without notes, explain stack frames and why local variables vanish on return?

### Chapter 7 — Paradigms

- **Directory:** `chapters/07-paradigms`
- **Purpose:** Meet the major programming styles as coherent philosophies, each solving a real problem.
- **Learning objectives:**
  - Explain the state-and-commands philosophy and its object-oriented extension.
  - Explain the values-and-transformation philosophy and its purity dividends.
  - Explain the describe-the-answer philosophy with a tiny logic example.
  - Explain why modern languages borrow from several philosophies at once.
- **Concepts:** imperative and object-oriented; functional; logic and declarative; multi-paradigm reality.
- **Lessons:**
  - 1. Imperative and Object-Oriented *(planned)*
  - 2. Functional *(planned)*
  - 3. Logic and Declarative *(planned)*
  - 4. Multi-Paradigm Reality *(planned)*
- **Practical work:** Learners solve one tiny problem in three paradigms and write a comparison note on what each made easy or hard.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Memory Models)
- **Expected competencies:** Can you, in your own words and without notes, explain the state-and-commands philosophy and its object-oriented extension?

### Chapter 8 — Semantics, Made Concrete

- **Directory:** `chapters/08-semantics-made-concrete`
- **Purpose:** Define what 'what the program does' means, using a toy interpreter to make the theory tangible.
- **Learning objectives:**
  - Distinguish the three classical approaches at a survey level.
  - Follow step-by-step execution rules to see semantics made concrete.
  - Explain when two programs mean the same thing and why it matters.
- **Concepts:** semantics; operational rules; equivalence; refactoring safety.
- **Lessons:**
  - 1. What Semantics Means *(planned)*
  - 2. Operational Semantics with a Toy Interpreter *(planned)*
  - 3. Equivalence and Safe Refactoring *(planned)*
- **Practical work:** Learners extend a tiny toy interpreter with one new construct and prove it preserves old behaviour.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Paradigms)
- **Expected competencies:** Can you, in your own words and without notes, distinguish the three classical approaches at a survey level?

### Chapter 9 — Language Design Decisions

- **Directory:** `chapters/09-language-design-decisions`
- **Purpose:** Study how real features got chosen: the trade-offs, the case studies and how designs evolve.
- **Learning objectives:**
  - Explain how readability and error-proneness drive real design decisions.
  - Explain the central trade-off and where languages place themselves on it.
  - Analyse documented design decisions from real languages and their consequences.
  - Explain how languages evolve without breaking their existing programs.
- **Concepts:** designing for humans; safety versus expressiveness; famous case studies; feature evolution.
- **Lessons:**
  - 1. Designing for Humans *(planned)*
  - 2. Safety versus Expressiveness *(planned)*
  - 3. Case Studies from Famous Languages *(planned)*
  - 4. How New Features Get Adopted *(planned)*
- **Practical work:** Learners write a one-page design review of a language feature they love or hate, arguing the original trade-off.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Semantics, Made Concrete)
- **Expected competencies:** Can you, in your own words and without notes, explain how readability and error-proneness drive real design decisions?

### Chapter 10 — Final Assessment and Next Steps

- **Directory:** `chapters/10-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and direct the learner to compiler design or deeper theory with confidence.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Design a tiny language's grammar, typing and memory rules as a capstone.
- **Concepts:** consolidated assessment; self-assessment; mini-language creation.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Creating Your Own Mini Language *(planned)*
- **Practical work:** Learners complete the consolidated assessment and sketch a spec for a language of their own.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Language Design Decisions)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. Why Languages Look the Way They Do
  ↓ 2. Syntax and Grammars
  ↓ 3. Names, Scope and Binding
  ↓ 4. Types and Type Systems
  ↓ 5. Control and Data Abstraction
  ↓ 6. Memory Models
  ↓ 7. Paradigms
  ↓ 8. Semantics, Made Concrete
  ↓ 9. Language Design Decisions
  ↓ 10. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners compare a five-line program in two real languages and list every difference they can find.
- Chapter 2: Learners write a tiny grammar for a calculator language and hand-check five sentences against it.
- Chapter 3: Learners trace name lookups through nested scopes on paper, then predict closure behaviour in three puzzles.
- Chapter 4: Learners classify five languages' type systems on a chart and predict which errors each catches before running.
- Chapter 5: Learners model one small domain twice — once with records, once with variants — and compare the guarantees each gives.
- Chapter 6: Learners trace memory for a program with recursion and one growing list, labelling every allocation and free.
- Chapter 7: Learners solve one tiny problem in three paradigms and write a comparison note on what each made easy or hard.
- Chapter 8: Learners extend a tiny toy interpreter with one new construct and prove it preserves old behaviour.
- Chapter 9: Learners write a one-page design review of a language feature they love or hate, arguing the original trade-off.
- Chapter 10: Learners complete the consolidated assessment and sketch a spec for a language of their own.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Programming Language Theory terminology (for example: syntax versus semantics, language families, studying languages, grammars, parsing informally, ambiguity, error messages, names and environments) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Concepts, Techniques and Models of Computer Programming (Van Roy and Haridi) — the deep-dive companion.
- Programming Language Pragmatics, by Michael Scott — practical theory in readable form.
- Crafting Interpreters (craftinginterpreters.com) — for the operational-semantics and interpreter material.
- Robert Harper's Practical Foundations for Programming Languages — for reference depth.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course explains the ideas behind language design for working programmers. It deliberately avoids heavy formal notation; compiler implementation belongs to the Compiler Design course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **10** (programme limit is 25 — within limit).
