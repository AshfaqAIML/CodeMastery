# Computer Architecture — Chapter Outline

> Course ID `COMPUTER-ARCHITECTURE` · domain `computer-science` · 12 chapters · 46 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

CPU pipeline, memory hierarchy, instruction sets, and how code actually runs on silicon. How hardware executes software. The course is designed as a complete beginner-to-competency journey: The Big Picture → Numbers and Data Representation → Digital Logic → The CPU → Instruction Set Architectures → Pipelining → The Memory Hierarchy in Depth → Storage and Input/Output → Modern Performance → Architectures in the Real World → Capstone: A Paper CPU Simulator → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain how a computer computes: from transistors and logic gates up through CPUs, caches and virtual memory.
- Read and write simple assembly-level concepts and explain how machine code drives the hardware.
- Predict how memory-hierarchy behaviour affects program speed and apply that knowledge to write cache-friendlier code.
- Compare real processor families (x86, ARM) and measure architectural performance instead of guessing.

## Complete Chapter Index

### Chapter 1 — The Big Picture

- **Directory:** `chapters/01-the-big-picture`
- **Purpose:** Stand on the hilltop first: what a computer is made of, what the Memory Hierarchy is doing there, and how the course will descend into the machine layer by layer.
- **Learning objectives:**
  - Explain input, processing and output with everyday examples and name the hardware behind each.
  - Identify the CPU, memory, storage and I/O devices and say what each contributes.
  - Explain why computers stack fast-small above slow-big memory and estimate typical latencies.
  - Map the course chapters onto the machine's layers and set a study plan.
- **Concepts:** the three jobs of a computer; hardware anatomy; the memory hierarchy; layered learning path.
- **Lessons:**
  - 1. How Computers Compute: The Three Jobs *(planned)*
  - 2. Anatomy of a Computer *(planned)*
  - 3. The Memory Hierarchy *(published)*
  - 4. How This Course Is Organised *(planned)*
- **Practical work:** Learners label a real computer's components against the course's master diagram and inventory its memory levels.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain input, processing and output with everyday examples and name the hardware behind each?

### Chapter 2 — Numbers and Data Representation

- **Directory:** `chapters/02-numbers-and-data-representation`
- **Purpose:** Learn the machine's native language: how bits become integers, characters and decimals — and where surprises come from.
- **Learning objectives:**
  - Convert between binary and decimal by hand and explain why binary suits transistors.
  - Read hexadecimal fluently and explain its role in addresses and debugging.
  - Explain how negative integers are stored and predict overflow behaviour.
  - Explain IEEE 754 at a conceptual level and demonstrate classic rounding surprises.
- **Concepts:** binary; hexadecimal; two's complement; floating point.
- **Lessons:**
  - 1. Binary: The Language of Hardware *(planned)*
  - 2. Hexadecimal and Conversions *(planned)*
  - 3. Signed Numbers and Two's Complement *(planned)*
  - 4. Floating Point in Plain Language *(planned)*
- **Practical work:** Learners convert numbers between bases by hand and predict overflow and rounding results before running code.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (The Big Picture)
- **Expected competencies:** Can you, in your own words and without notes, convert between binary and decimal by hand and explain why binary suits transistors?

### Chapter 3 — Digital Logic

- **Directory:** `chapters/03-digital-logic`
- **Purpose:** Descend to the hardware floor: how transistors make gates, gates make circuits, and circuits remember bits.
- **Learning objectives:**
  - Explain how switches become AND, OR and NOT gates and write each gate's truth table.
  - Design a binary adder and explain how gates compose into function.
  - Explain selection with a multiplexer and sketch how an ALU could add and compare.
  - Explain how a circuit stores one bit and how bits scale into registers.
- **Concepts:** logic gates; combinational circuits; multiplexers; flip-flops.
- **Lessons:**
  - 1. From Transistors to Logic Gates *(planned)*
  - 2. Combining Gates: Useful Circuits *(planned)*
  - 3. Multiplexers and Arithmetic Circuits *(planned)*
  - 4. Flip-Flops and Memory Bits *(planned)*
- **Practical work:** Learners build truth tables by hand for every gate and circuit in the chapter and verify them with a logic simulator.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Numbers and Data Representation)
- **Expected competencies:** Can you, in your own words and without notes, explain how switches become AND, OR and NOT gates and write each gate's truth table?

### Chapter 4 — The CPU

- **Directory:** `chapters/04-the-cpu`
- **Purpose:** Assemble the machine's heart: registers, the ALU and the instruction cycle that ticks billions of times a second.
- **Learning objectives:**
  - Explain what registers hold and why they are the fastest storage in the machine.
  - Explain arithmetic and logic operations at the circuit level.
  - Walk one instruction through the full cycle and state each stage's job.
  - Trace how a datapath connects registers, ALU and memory for a load, an add and a store.
- **Concepts:** registers; ALU; fetch-decode-execute; datapath.
- **Lessons:**
  - 1. Registers: The CPU's Workbench *(planned)*
  - 2. The ALU and Its Operations *(planned)*
  - 3. The Instruction Cycle: Fetch, Decode, Execute *(planned)*
  - 4. A Simple Datapath *(planned)*
- **Practical work:** Learners hand-execute a tiny program on a paper CPU, writing the register values after every cycle.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Digital Logic)
- **Expected competencies:** Can you, in your own words and without notes, explain what registers hold and why they are the fastest storage in the machine?

### Chapter 5 — Instruction Set Architectures

- **Directory:** `chapters/05-instruction-set-architectures`
- **Purpose:** Meet the contract between hardware and software: the instruction set, through the lens of RISC versus CISC and ARM versus x86.
- **Learning objectives:**
  - Define the ISA as the hardware/software contract and list what it specifies.
  - Compare the two design philosophies and explain their historical and modern convergence.
  - Explain where each family dominates and what that means for phones, laptops and servers.
  - Decode a few real instructions and connect them to the fetch-decode-execute cycle.
- **Concepts:** ISA; RISC vs CISC; ARM vs x86; machine code and assembly.
- **Lessons:**
  - 1. What an Instruction Set Architecture Is *(planned)*
  - 2. RISC vs CISC *(planned)*
  - 3. ARM and x86 in the Real World *(planned)*
  - 4. Machine Code and Assembly Basics *(planned)*
- **Practical work:** Learners read short assembly listings for both a RISC and a CISC style and annotate every instruction.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (The CPU)
- **Expected competencies:** Can you, in your own words and without notes, define the ISA as the hardware/software contract and list what it specifies?

### Chapter 6 — Pipelining

- **Directory:** `chapters/06-pipelining`
- **Purpose:** Explain the trick that made processors fast: assembly-line execution — and the hazards that try to stall it.
- **Learning objectives:**
  - Explain pipelining with a factory analogy and count the speed-up on a five-stage pipe.
  - Classify data, control and structural hazards and explain how each is mitigated.
  - Explain why processors guess branch outcomes and what a misprediction costs.
  - Explain how modern CPUs run several instructions at once while preserving semantics.
- **Concepts:** pipelining; hazards; branch prediction; superscalar execution.
- **Lessons:**
  - 1. Assembly Lines for Instructions *(planned)*
  - 2. Pipeline Hazards *(planned)*
  - 3. Branch Prediction *(planned)*
  - 4. Superscalar and Out-of-Order Execution *(planned)*
- **Practical work:** Learners draw pipeline diagrams for straight-line and branching code and count cycles saved versus stalled.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Instruction Set Architectures)
- **Expected competencies:** Can you, in your own words and without notes, explain pipelining with a factory analogy and count the speed-up on a five-stage pipe?

### Chapter 7 — The Memory Hierarchy in Depth

- **Directory:** `chapters/07-the-memory-hierarchy-in-depth`
- **Purpose:** Return to the published Memory Hierarchy lesson's promise: understand caches and virtual memory well enough to write code that benefits from them.
- **Learning objectives:**
  - Quantify the speed gap between CPU and RAM and explain why the hierarchy exists.
  - Explain cache lines, hits, misses and locality with everyday analogies.
  - Explain direct, set-associative and fully associative mapping at a conceptual level.
  - Explain how address translation protects programs and how the TLB keeps it fast.
- **Concepts:** latency gaps; cache lines; cache mapping and replacement; virtual memory and TLB.
- **Lessons:**
  - 1. Why Memory Is Slow: The Processor Gap *(planned)*
  - 2. Caches: Fast Memory Beside the CPU *(planned)*
  - 3. Cache Mapping and Replacement *(planned)*
  - 4. Virtual Memory and the TLB *(planned)*
- **Practical work:** Learners run two versions of the same program — row-major and column-major — and explain the measured gap with cache-line reasoning.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Pipelining)
- **Expected competencies:** Can you, in your own words and without notes, quantify the speed gap between CPU and RAM and explain why the hierarchy exists?

### Chapter 8 — Storage and Input/Output

- **Directory:** `chapters/08-storage-and-input-output`
- **Purpose:** Complete the machine tour with the slow-but-persistent parts: drives, device communication and interrupts.
- **Learning objectives:**
  - Compare SSDs and HDDs on speed, cost and durability and explain why both persist.
  - Explain port-mapped and memory-mapped I/O and read a device register's role.
  - Explain how devices signal the CPU and how DMA offloads bulk transfers.
  - Explain what buses do and compare USB and PCIe at a survey level.
- **Concepts:** SSD vs HDD; memory-mapped I/O; interrupts and DMA; buses.
- **Lessons:**
  - 1. Drives and Their Trade-offs *(planned)*
  - 2. How the CPU Talks to Devices *(planned)*
  - 3. Interrupts and DMA *(planned)*
  - 4. Buses and I/O Protocols *(planned)*
- **Practical work:** Learners trace the journey of a saved file from the CPU to the disk and back, naming every intermediary.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (The Memory Hierarchy in Depth)
- **Expected competencies:** Can you, in your own words and without notes, compare SSDs and HDDs on speed, cost and durability and explain why both persist?

### Chapter 9 — Modern Performance

- **Directory:** `chapters/09-modern-performance`
- **Purpose:** Explain what 'fast' means today: latency versus throughput, multicore scaling and specialised accelerators.
- **Learning objectives:**
  - Distinguish latency from throughput and read benchmark results critically.
  - Explain why cores multiplied and what limits their scaling.
  - Explain why GPUs accelerate some workloads by orders of magnitude.
  - Explain how power and heat constrain clock speeds and drive design choices.
- **Concepts:** latency vs throughput; multicore; GPUs and accelerators; power limits.
- **Lessons:**
  - 1. Measuring Performance Honestly *(planned)*
  - 2. Multicore and Parallel Hardware *(planned)*
  - 3. GPUs and Specialized Chips *(planned)*
  - 4. Power: The Real Ceiling *(planned)*
- **Practical work:** Learners benchmark single- versus multi-threaded and CPU- versus GPU-shaped workloads and interpret the results.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Storage and Input/Output)
- **Expected competencies:** Can you, in your own words and without notes, distinguish latency from throughput and read benchmark results critically?

### Chapter 10 — Architectures in the Real World

- **Directory:** `chapters/10-architectures-in-the-real-world`
- **Purpose:** Leave the abstract machine and read today's landscape: phones, clouds, hardware security and an honest CPU comparison.
- **Learning objectives:**
  - Explain how phone chips balance performance, power and integration.
  - Explain what data-center servers optimise for and why it differs from phones.
  - Explain hardware security features such as secure enclaves at a survey level.
  - Compare two real processors using published specifications and defend a workload-based verdict.
- **Concepts:** mobile architectures; data-center design; hardware security features; CPU comparison method.
- **Lessons:**
  - 1. Smartphones: Architecture on a Power Budget *(planned)*
  - 2. The Cloud's Hardware *(planned)*
  - 3. Security Features in Modern CPUs *(planned)*
  - 4. Case Study: Comparing Two Real CPUs *(planned)*
- **Practical work:** Learners compare two publicly documented processors in a short written analysis using the course's checklist.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Modern Performance)
- **Expected competencies:** Can you, in your own words and without notes, explain how phone chips balance performance, power and integration?

### Chapter 11 — Capstone: A Paper CPU Simulator

- **Directory:** `chapters/11-capstone-a-paper-cpu-simulator`
- **Purpose:** Solidify everything by building a small simulated CPU and running real (tiny) programs on it.
- **Learning objectives:**
  - Build a minimal machine with one instruction and explain how it computes anything.
  - Extend the simulator with a register file, memory and the fetch-decode-execute loop.
  - Write and run a small program on the simulator and verify it cycle by cycle.
- **Concepts:** integrated simulation; instruction implementation; program verification.
- **Lessons:**
  - 1. A One-Instruction Computer *(planned)*
  - 2. Adding Registers and Memory *(planned)*
  - 3. Running Real Programs *(planned)*
- **Practical work:** Learners implement a simple simulator in any language and run three provided test programs to expected completion.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Architectures in the Real World)
- **Expected competencies:** Can you, in your own words and without notes, build a minimal machine with one instruction and explain how it computes anything?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every course outcome and connect the learner to the natural follow-ons: operating systems, performance engineering or digital design.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and record confidence honestly.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose an informed follow-on course with reasons based on assessment results.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Computer Architecture Takes You Next *(planned)*
- **Practical work:** Learners complete the course-wide assessment and map their results onto a study plan.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone: A Paper CPU Simulator)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and record confidence honestly?

## Course Progression Map

```text
START
  ↓ 1. The Big Picture
  ↓ 2. Numbers and Data Representation
  ↓ 3. Digital Logic
  ↓ 4. The CPU
  ↓ 5. Instruction Set Architectures
  ↓ 6. Pipelining
  ↓ 7. The Memory Hierarchy in Depth
  ↓ 8. Storage and Input/Output
  ↓ 9. Modern Performance
  ↓ 10. Architectures in the Real World
  ↓ 11. Capstone: A Paper CPU Simulator
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners label a real computer's components against the course's master diagram and inventory its memory levels.
- Chapter 2: Learners convert numbers between bases by hand and predict overflow and rounding results before running code.
- Chapter 3: Learners build truth tables by hand for every gate and circuit in the chapter and verify them with a logic simulator.
- Chapter 4: Learners hand-execute a tiny program on a paper CPU, writing the register values after every cycle.
- Chapter 5: Learners read short assembly listings for both a RISC and a CISC style and annotate every instruction.
- Chapter 6: Learners draw pipeline diagrams for straight-line and branching code and count cycles saved versus stalled.
- Chapter 7: Learners run two versions of the same program — row-major and column-major — and explain the measured gap with cache-line reasoning.
- Chapter 8: Learners trace the journey of a saved file from the CPU to the disk and back, naming every intermediary.
- Chapter 9: Learners benchmark single- versus multi-threaded and CPU- versus GPU-shaped workloads and interpret the results.
- Chapter 10: Learners compare two publicly documented processors in a short written analysis using the course's checklist.
- Chapter 11: Learners implement a simple simulator in any language and run three provided test programs to expected completion.
- Chapter 12: Learners complete the course-wide assessment and map their results onto a study plan.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Computer Architecture terminology (for example: the three jobs of a computer, hardware anatomy, the memory hierarchy, layered learning path, binary, hexadecimal, two's complement, floating point) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Computer Organization and Design (Patterson and Hennessy) — the standard beginner-to-intermediate text.
- Computer Systems: A Programmer's Perspective (Bryant and O'Hallaron) — for the memory and performance chapters.
- ARM and x86 developer documentation portals (developer.arm.com, intel.com) for ISA reference material.
- The Computer Science Foundations and Operating Systems courses in this repository for adjacent material.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course explains hardware behaviour from the programmer's viewpoint. Operating systems internals live in the Operating Systems course; digital-electronics design belongs to hardware engineering programmes.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
