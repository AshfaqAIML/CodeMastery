# Compiler Design — Chapter Outline

> Course ID `COMPILER-DESIGN` · domain `computer-science` · 12 chapters · 45 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master compiler design: lexing, parsing, semantic analysis, optimization, and code generation — and the tools and patterns behind every programming language. How source code becomes executable. The course is designed as a complete beginner-to-competency journey: What Compilers Do → Lexical Analysis → Syntax Analysis → ASTs and Semantic Analysis → Intermediate Representations → Runtime Environments and Memory → Code Generation → Optimisation → Project: A Tiny Interpreter → Project: A Tiny Compiler → Modern Tooling → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain every phase of a compiler — scanning, parsing, semantic analysis, IR, optimisation and code generation — in plain language.
- Write a working lexer, a recursive-descent parser and a tree-walking interpreter for a small language.
- Generate simple stack-machine code and explain register allocation and basic optimisations at a conceptual level.
- Read real compiler tools (parser generators, LLVM concepts) and know when to use them instead of hand-writing.

## Complete Chapter Index

### Chapter 1 — What Compilers Do

- **Directory:** `chapters/01-what-compilers-do`
- **Purpose:** Replace the mystery with a map: follow a program from source text to a running process, and meet every phase the course will later rebuild by hand.
- **Learning objectives:**
  - Explain what a compiler does and why studying one improves everyday programming.
  - Trace a five-line program through every stage from text to execution.
  - Name the classic compiler phases in order and state each phase's input and output.
  - Compare the two execution strategies with real languages as examples.
- **Concepts:** compiler vs interpreter; the classic phases; source, IR, target.
- **Lessons:**
  - 1. Introduction to Compiler Design *(published)*
  - 2. How a Program Becomes Machine Code *(planned)*
  - 3. The Phases of a Compiler *(planned)*
  - 4. Compilers vs Interpreters *(planned)*
- **Practical work:** Learners compile one program with verbose flags and match each intermediate artefact to a compiler phase.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what a compiler does and why studying one improves everyday programming?

### Chapter 2 — Lexical Analysis

- **Directory:** `chapters/02-lexical-analysis`
- **Purpose:** Turn raw characters into meaningful words: tokens, and build a real lexer for the course's example language.
- **Learning objectives:**
  - Classify characters into token types and hand-tokenise a real program.
  - Express token shapes with regular expressions and translate them into scanning logic.
  - Write a complete lexer for a small language, including numbers, strings and comments.
  - Generate a lexer with Flex and compare its behaviour with the hand-written one.
- **Concepts:** tokens; regular expressions; scanning loop; keywords vs identifiers.
- **Lessons:**
  - 1. Tokens: The Words of a Language *(planned)*
  - 2. Regular Expressions for Lexers *(planned)*
  - 3. Building a Lexer by Hand *(planned)*
  - 4. Automatic Lexers with Flex *(planned)*
- **Practical work:** Learners hand-tokenise ten sample programs, then write a lexer that produces identical token streams.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Compilers Do)
- **Expected competencies:** Can you, in your own words and without notes, classify characters into token types and hand-tokenise a real program?

### Chapter 3 — Syntax Analysis

- **Directory:** `chapters/03-syntax-analysis`
- **Purpose:** Check that tokens form a legal program and build the parse tree that captures its structure.
- **Learning objectives:**
  - Write a context-free grammar and derive a valid sentence from it step by step.
  - Draw parse trees for sentences and detect structurally invalid programs.
  - Implement a recursive-descent parser one grammar rule at a time.
  - Explain shift-reduce parsing and why parser generators favour it.
- **Concepts:** grammars; parse trees; recursive descent; bottom-up parsing.
- **Lessons:**
  - 1. Grammars: The Rules of a Language *(planned)*
  - 2. Derivations and Parse Trees *(planned)*
  - 3. Top-Down Parsing: Recursive Descent *(planned)*
  - 4. Bottom-Up Parsing, Conceptually *(planned)*
- **Practical work:** Learners write a ten-rule grammar for a mini language, derive parse trees by hand, then implement the parser.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Lexical Analysis)
- **Expected competencies:** Can you, in your own words and without notes, write a context-free grammar and derive a valid sentence from it step by step?

### Chapter 4 — ASTs and Semantic Analysis

- **Directory:** `chapters/04-asts-and-semantic-analysis`
- **Purpose:** Move from 'is it grammatical?' to 'does it make sense?': build an abstract syntax tree, then type-check it.
- **Learning objectives:**
  - Explain the difference between a parse tree and an AST and produce the latter.
  - Track what every name refers to across nested scopes without getting confused.
  - Walk the AST and accept or reject programs with precise type rules.
  - Design compiler error messages that locate the mistake and suggest the fix.
- **Concepts:** AST; symbol tables; scope; type checking; error messages.
- **Lessons:**
  - 1. From Parse Tree to AST *(planned)*
  - 2. Symbol Tables and Scope *(planned)*
  - 3. Type Checking *(planned)*
  - 4. Reporting Errors Humans Can Use *(planned)*
- **Practical work:** Learners print their ASTs as trees and implement type errors that point to the right source line.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Syntax Analysis)
- **Expected competencies:** Can you, in your own words and without notes, explain the difference between a parse tree and an AST and produce the latter?

### Chapter 5 — Intermediate Representations

- **Directory:** `chapters/05-intermediate-representations`
- **Purpose:** Learn why compilers translate to a middle language first, and meet the two IRs that dominate textbooks and real tools.
- **Learning objectives:**
  - Explain how one IR lets a compiler support many languages and many targets.
  - Lower real expressions and control flow into three-address instructions.
  - Represent a program as basic blocks and edges, and explain what optimisations see.
- **Concepts:** why an IR; three-address code; control-flow graphs.
- **Lessons:**
  - 1. Why an Intermediate Language? *(planned)*
  - 2. Three-Address Code *(planned)*
  - 3. Control-Flow Graphs *(planned)*
- **Practical work:** Learners translate a handful of statements into three-address code and draw their control-flow graphs.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (ASTs and Semantic Analysis)
- **Expected competencies:** Can you, in your own words and without notes, explain how one IR lets a compiler support many languages and many targets?

### Chapter 6 — Runtime Environments and Memory

- **Directory:** `chapters/06-runtime-environments-and-memory`
- **Purpose:** Explain the invisible machinery a compiler assumes: stack frames, the heap, and how names bind to storage at run time.
- **Learning objectives:**
  - Explain what a function call pushes onto the stack and what return does.
  - Compare stack and heap lifetimes and explain the compiler's role in each.
  - Explain reachability and describe mark-sweep at a conceptual level.
  - Connect source-level variables to runtime storage across scopes and calls.
- **Concepts:** stack frames; calling conventions; heap allocation; garbage collection.
- **Lessons:**
  - 1. Stack Frames and Function Calls *(planned)*
  - 2. Heap Allocation *(planned)*
  - 3. Garbage Collection Basics *(planned)*
  - 4. How Names Bind at Runtime *(planned)*
- **Practical work:** Learners draw the call stack for a recursive program at three points in time and label every frame's contents.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Intermediate Representations)
- **Expected competencies:** Can you, in your own words and without notes, explain what a function call pushes onto the stack and what return does?

### Chapter 7 — Code Generation

- **Directory:** `chapters/07-code-generation`
- **Purpose:** Complete the pipeline: choose target instructions, manage a tiny register set, and emit a running program.
- **Learning objectives:**
  - Emit working stack-machine code for expressions and explain the evaluation order.
  - Translate branches and loops into labels and jumps.
  - Choose target instructions and allocate a limited register set with spilling.
  - Improve generated code with local instruction-pattern rewrites.
- **Concepts:** instruction selection; register allocation; stack machines; peephole optimisation.
- **Lessons:**
  - 1. A Stack Machine Target *(planned)*
  - 2. Compiling Statements and Control Flow *(planned)*
  - 3. Instruction Selection and Register Allocation *(planned)*
  - 4. Peephole Optimisation *(planned)*
- **Practical work:** Learners emit code for a simple stack machine, then hand-allocate registers for the same program.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Runtime Environments and Memory)
- **Expected competencies:** Can you, in your own words and without notes, emit working stack-machine code for expressions and explain the evaluation order?

### Chapter 8 — Optimisation

- **Directory:** `chapters/08-optimisation`
- **Purpose:** Teach what compilers actually optimise, why they are conservative, and how data-flow reasoning justifies each change.
- **Learning objectives:**
  - Explain the goals, costs and safety rules of compiler optimisation.
  - Apply local optimisations by hand and count the instructions saved.
  - Explain invariant code motion and unrolling with their benefits and risks.
  - Explain how a compiler proves a value's properties flow through a CFG.
- **Concepts:** constant folding and propagation; dead code; loop transformations; data-flow analysis.
- **Lessons:**
  - 1. What Compilers Optimise and Why *(planned)*
  - 2. Constant Folding, Propagation and Dead Code *(planned)*
  - 3. Loop Transformations *(planned)*
  - 4. Data-Flow Analysis in Plain Language *(planned)*
- **Practical work:** Learners apply each optimisation to a sample program by hand and prove behaviour is preserved.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Code Generation)
- **Expected competencies:** Can you, in your own words and without notes, explain the goals, costs and safety rules of compiler optimisation?

### Chapter 9 — Project: A Tiny Interpreter

- **Directory:** `chapters/09-project-a-tiny-interpreter`
- **Purpose:** Put phases 1-4 to work: build a complete tree-walking interpreter for the course's small language, end to end.
- **Learning objectives:**
  - Write the grammar and a reference page for the language the project will run.
  - Assemble the front end and validate token streams and ASTs with a test suite.
  - Implement evaluation for expressions, statements and function calls.
  - Add a new construct end to end, from grammar to evaluation, without breaking old programs.
- **Concepts:** language design; lexer + parser reuse; AST evaluation; extension planning.
- **Lessons:**
  - 1. Designing a Small Language *(planned)*
  - 2. Wiring Lexer to Parser *(planned)*
  - 3. Walking the AST *(planned)*
  - 4. Extending the Language *(planned)*
- **Practical work:** Learners build an interpreter that runs real test programs, then extend the language with one new feature.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Optimisation)
- **Expected competencies:** Can you, in your own words and without notes, write the grammar and a reference page for the language the project will run?

### Chapter 10 — Project: A Tiny Compiler

- **Directory:** `chapters/10-project-a-tiny-compiler`
- **Purpose:** Go one step further than interpretation: compile the small language to stack-machine code and run it on a written VM.
- **Learning objectives:**
  - Emit stack-machine code for the whole small language.
  - Write the bytecode interpreter that executes the emitted programs.
  - Add two safe optimisations and measure the instruction-count reduction.
  - Build a differential test harness that compares interpreter and compiler outputs.
- **Concepts:** back-end assembly; code emission; testing a compiler; small virtual machines.
- **Lessons:**
  - 1. Compiling to a Stack Machine *(planned)*
  - 2. A Small Virtual Machine *(planned)*
  - 3. A Little Optimiser *(planned)*
  - 4. Testing a Compiler *(planned)*
- **Practical work:** Learners compile every test program from the interpreter chapter and diff the outputs — they must agree exactly.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Project: A Tiny Interpreter)
- **Expected competencies:** Can you, in your own words and without notes, emit stack-machine code for the whole small language?

### Chapter 11 — Modern Tooling

- **Directory:** `chapters/11-modern-tooling`
- **Purpose:** Place the hand-built knowledge inside the real ecosystem: parser generators, LLVM-style pipelines and JIT compilation.
- **Learning objectives:**
  - Use a parser generator on the course grammar and read its conflict reports.
  - Explain LLVM's pass pipeline and where the course's phases appear in it.
  - Explain JIT compilation and when it beats ahead-of-time compilation.
- **Concepts:** parser generators; LLVM ecosystem; just-in-time compilation.
- **Lessons:**
  - 1. Parser Generators in Practice *(planned)*
  - 2. The LLVM Toolchain *(planned)*
  - 3. Just-In-Time Compilation *(planned)*
- **Practical work:** Learners regenerate their parser with a parser generator and compare it with their recursive-descent version.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Project: A Tiny Compiler)
- **Expected competencies:** Can you, in your own words and without notes, use a parser generator on the course grammar and read its conflict reports?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner toward languages, toolchains or graduate theory as their next step.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and identify weak areas.
  - Pass a consolidated assessment covering lexing through code generation.
  - Choose between language tools, graduate theory or contributing to real compilers with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Compilers Take You Next *(planned)*
- **Practical work:** Learners complete the assessment, demo one project, and write their own compiler-learning roadmap.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Modern Tooling)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and identify weak areas?

## Course Progression Map

```text
START
  ↓ 1. What Compilers Do
  ↓ 2. Lexical Analysis
  ↓ 3. Syntax Analysis
  ↓ 4. ASTs and Semantic Analysis
  ↓ 5. Intermediate Representations
  ↓ 6. Runtime Environments and Memory
  ↓ 7. Code Generation
  ↓ 8. Optimisation
  ↓ 9. Project: A Tiny Interpreter
  ↓ 10. Project: A Tiny Compiler
  ↓ 11. Modern Tooling
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners compile one program with verbose flags and match each intermediate artefact to a compiler phase.
- Chapter 2: Learners hand-tokenise ten sample programs, then write a lexer that produces identical token streams.
- Chapter 3: Learners write a ten-rule grammar for a mini language, derive parse trees by hand, then implement the parser.
- Chapter 4: Learners print their ASTs as trees and implement type errors that point to the right source line.
- Chapter 5: Learners translate a handful of statements into three-address code and draw their control-flow graphs.
- Chapter 6: Learners draw the call stack for a recursive program at three points in time and label every frame's contents.
- Chapter 7: Learners emit code for a simple stack machine, then hand-allocate registers for the same program.
- Chapter 8: Learners apply each optimisation to a sample program by hand and prove behaviour is preserved.
- Chapter 9: Learners build an interpreter that runs real test programs, then extend the language with one new feature.
- Chapter 10: Learners compile every test program from the interpreter chapter and diff the outputs — they must agree exactly.
- Chapter 11: Learners regenerate their parser with a parser generator and compare it with their recursive-descent version.
- Chapter 12: Learners complete the assessment, demo one project, and write their own compiler-learning roadmap.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Compiler Design terminology (for example: compiler vs interpreter, the classic phases, source, IR, target, tokens, regular expressions, scanning loop, keywords vs identifiers, grammars) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches how compilers work by building small ones. It does not teach machine-level performance tuning or language design theory in depth — those belong to the Programming Language Theory and Computer Architecture courses.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
