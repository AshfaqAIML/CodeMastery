# Parallel & High-Performance Computing — Chapter Outline

> Course ID `PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING` · domain `computer-science` · 12 chapters · 46 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master parallel and high-performance computing: threads, processes, SIMD, GPUs, distributed compute, and the techniques for making numerical and ML workloads fast. Using many cores and many machines to go fast. The course is designed as a complete beginner-to-competency journey: Why Parallelism → Hardware Foundations → Threads and Shared Memory → Coordinating Threads → Parallel Patterns → Correctness in Parallel Programs → SIMD and Vectorisation → Measuring Performance → Distributed Memory and MPI → GPU Computing → HPC in Practice → Capstone and Final Assessment.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain why modern hardware is parallel and what that means for everyday software performance.
- Write correct shared-memory parallel programs: threads, locks, atomics and thread pools, without data races.
- Apply the classic parallel patterns — map, reduce, stencil, pipeline — and measure real speed-ups honestly.
- Describe how distributed-memory (MPI-style) and GPU execution models differ from shared memory, and when to use each.

## Complete Chapter Index

### Chapter 1 — Why Parallelism

- **Directory:** `chapters/01-why-parallelism`
- **Purpose:** Explain the hardware story that made parallel programming unavoidable, and define the vocabulary the rest of the course uses.
- **Learning objectives:**
  - Explain what HPC is and why every programmer now meets parallelism.
  - Explain why clock speeds stopped rising and cores multiplied instead.
  - Locate parallelism in data, tasks and pipelines with everyday examples.
  - Distinguish dealing with many things from literally doing many things at once.
- **Concepts:** the end of frequency scaling; kinds of parallelism; concurrency versus parallelism.
- **Lessons:**
  - 1. Introduction to Parallel & High-Performance Computing *(published)*
  - 2. The End of Free Speed *(planned)*
  - 3. Where Parallelism Lives *(planned)*
  - 4. Concurrency versus Parallelism *(planned)*
- **Practical work:** Learners time one-core versus multi-core versions of a task and classify real workloads as concurrent or parallel.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what HPC is and why every programmer now meets parallelism?

### Chapter 2 — Hardware Foundations

- **Directory:** `chapters/02-hardware-foundations`
- **Purpose:** Ground the software in reality: cores, caches, memory walls and the visibility surprises that cause parallel bugs.
- **Learning objectives:**
  - Explain how cache misses dominate performance and what software can do about it.
  - Explain hyperthreading-style tricks and what they realistically deliver.
  - Explain when one thread is guaranteed to see another's writes — and when it is not.
  - Separate the two performance axes and reason about which one a workload hits.
- **Concepts:** cores and caches; memory hierarchy effects; memory models; latency versus bandwidth.
- **Lessons:**
  - 1. Cores, Caches and the Memory Wall *(planned)*
  - 2. Simultaneous Multithreading *(planned)*
  - 3. Memory Models in Plain Language *(planned)*
  - 4. Latency versus Bandwidth *(planned)*
- **Practical work:** Learners run two cache-friendly and cache-hostile versions of a loop and explain the measured difference.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (Why Parallelism)
- **Expected competencies:** Can you, in your own words and without notes, explain how cache misses dominate performance and what software can do about it?

### Chapter 3 — Threads and Shared Memory

- **Directory:** `chapters/03-threads-and-shared-memory`
- **Purpose:** Take the first real steps in parallel code: create threads, share data, and meet the data race head-on before learning the cures.
- **Learning objectives:**
  - Start several threads, pass them work, and wait for them to finish.
  - Reproduce a lost-update race and explain the interleaving that caused it.
  - Protect shared data with a mutex and state the cost of doing so.
  - Use atomic operations for simple shared state without locks.
- **Concepts:** threads; data races; mutexes; atomics.
- **Lessons:**
  - 1. Your First Threads *(planned)*
  - 2. Data Races, Demonstrated *(planned)*
  - 3. Mutual Exclusion with Locks *(planned)*
  - 4. Beyond Locks: Atomic Operations *(planned)*
- **Practical work:** Learners create a race deliberately, watch it corrupt a counter, then fix it with a lock and with an atomic.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Hardware Foundations)
- **Expected competencies:** Can you, in your own words and without notes, start several threads, pass them work, and wait for them to finish?

### Chapter 4 — Coordinating Threads

- **Directory:** `chapters/04-coordinating-threads`
- **Purpose:** Move beyond mutual exclusion: waiting safely for conditions, pooling threads and structuring parallel work.
- **Learning objectives:**
  - Create and diagnose a deadlock, then apply the lock-ordering discipline.
  - Let threads wait for state instead of spinning.
  - Reuse threads for many tasks and size the pool sensibly.
  - Express work as tasks with dependencies instead of raw threads.
- **Concepts:** deadlock; condition variables; thread pools; task parallelism.
- **Lessons:**
  - 1. Deadlock and How to Avoid It *(planned)*
  - 2. Condition Variables and Signalling *(planned)*
  - 3. Thread Pools and Work Queues *(planned)*
  - 4. Structured Task Parallelism *(planned)*
- **Practical work:** Learners build a small producer-consumer queue, then deadlock it deliberately and undo the deadlock.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Threads and Shared Memory)
- **Expected competencies:** Can you, in your own words and without notes, create and diagnose a deadlock, then apply the lock-ordering discipline?

### Chapter 5 — Parallel Patterns

- **Directory:** `chapters/05-parallel-patterns`
- **Purpose:** Teach the reusable shapes of parallel programs, so problems map to known solutions rather than ad-hoc threading.
- **Learning objectives:**
  - Classify problems by whether the data or the work splits naturally.
  - Apply one function to many items and to neighbourhoods of a grid.
  - Combine many values into results in parallel, step by step.
  - Overlap stages of work to keep every part of the system busy.
- **Concepts:** data versus task parallelism; map and stencil; reduce and scan; pipelines.
- **Lessons:**
  - 1. Data versus Task Parallelism *(planned)*
  - 2. Map and Stencil Patterns *(planned)*
  - 3. Reduce and Scan *(planned)*
  - 4. Pipelines and Producer-Consumer *(planned)*
- **Practical work:** Learners implement map, reduce and a two-stage pipeline from scratch and identify which pattern three real workloads need.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Coordinating Threads)
- **Expected competencies:** Can you, in your own words and without notes, classify problems by whether the data or the work splits naturally?

### Chapter 6 — Correctness in Parallel Programs

- **Directory:** `chapters/06-correctness-in-parallel-programs`
- **Purpose:** Face the hardest truth of the field: parallel bugs hide. Learn to reproduce, test and design them away.
- **Learning objectives:**
  - Make intermittent failures repeatable with stress, seeding and instrumentation.
  - Combine race detectors, stress tests and invariants into a practical test strategy.
  - Design for reproducible results even when execution interleaves.
  - Apply a written checklist that catches the classic parallel bugs before review.
- **Concepts:** race reproduction; testing strategies; determinism; stress testing.
- **Lessons:**
  - 1. Reproducing Races *(planned)*
  - 2. Testing Parallel Programs *(planned)*
  - 3. Determinism Where Possible *(planned)*
  - 4. A Correctness Checklist *(planned)*
- **Practical work:** Learners stress-test their own earlier code, use a race detector, and make one nondeterministic section deterministic.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Parallel Patterns)
- **Expected competencies:** Can you, in your own words and without notes, make intermittent failures repeatable with stress, seeding and instrumentation?

### Chapter 7 — SIMD and Vectorisation

- **Directory:** `chapters/07-simd-and-vectorisation`
- **Purpose:** Explain the quietest form of parallelism — one instruction acting on many values — and how to let the compiler use it.
- **Learning objectives:**
  - Explain SIMD with the conveyor-belt analogy and where it appears.
  - Read a vectorisation report and spot what blocks the compiler.
  - Understand hand-written vector code and the maintenance price it charges.
- **Concepts:** SIMD; vectorisation; intrinsics; data layout.
- **Lessons:**
  - 1. One Instruction, Many Values *(planned)*
  - 2. How Compilers Vectorise *(planned)*
  - 3. Intrinsics and When to Use Them *(planned)*
- **Practical work:** Learners inspect compiler vectorisation reports and restructure one loop so it vectorises.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Correctness in Parallel Programs)
- **Expected competencies:** Can you, in your own words and without notes, explain SIMD with the conveyor-belt analogy and where it appears?

### Chapter 8 — Measuring Performance

- **Directory:** `chapters/08-measuring-performance`
- **Purpose:** Replace guesses with measurements: honest timing, profiling and the scaling laws that interpret the numbers.
- **Learning objectives:**
  - Benchmark with warmups, repeats and variance in mind.
  - Find where time actually goes instead of where it seems to go.
  - Compute the maximum speed-up a program's serial part permits.
  - Interpret scaling curves the way HPC practitioners report them.
- **Concepts:** honest timing; profiling; Amdahl's law; scaling.
- **Lessons:**
  - 1. Timing without Fooling Yourself *(planned)*
  - 2. Profilers and Hot Spots *(planned)*
  - 3. Amdahl's Law and Speed-Up Limits *(planned)*
  - 4. Strong versus Weak Scaling *(planned)*
- **Practical work:** Learners profile a slow program, fix the real hot spot, and plot speed-up against thread count.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (SIMD and Vectorisation)
- **Expected competencies:** Can you, in your own words and without notes, benchmark with warmups, repeats and variance in mind?

### Chapter 9 — Distributed Memory and MPI

- **Directory:** `chapters/09-distributed-memory-and-mpi`
- **Purpose:** Cross the border from one computer to many: message passing, collective operations and the program shapes that survive clusters.
- **Learning objectives:**
  - Contrast distributed memory with shared memory and explain why networks change everything.
  - Exchange messages between ranks and manage matching tags and order.
  - Broadcast, scatter and gather data across ranks with collectives.
  - Structure an SPMD program so ranks stay balanced and communication stays small.
- **Concepts:** message passing; send and receive; collectives; SPMD design.
- **Lessons:**
  - 1. Many Computers, One Problem *(planned)*
  - 2. MPI: Send and Receive *(planned)*
  - 3. Collective Operations *(planned)*
  - 4. Designing MPI Programs *(planned)*
- **Practical work:** Learners write and run two small MPI programs: a ping-pong exchange and a distributed sum.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Measuring Performance)
- **Expected competencies:** Can you, in your own words and without notes, contrast distributed memory with shared memory and explain why networks change everything?

### Chapter 10 — GPU Computing

- **Directory:** `chapters/10-gpu-computing`
- **Purpose:** Explain the many-cores-per-chip model: why GPUs are different, how their hierarchy of threads works and when moving pays.
- **Learning objectives:**
  - Explain the GPU's many-simple-cores design and the workloads it rewards.
  - Explain the GPU's execution hierarchy conceptually.
  - Reason about fast shared memory versus slow device memory.
  - Decide with a cost model whether a workload justifies the transfer overhead.
- **Concepts:** GPU architecture; threads, blocks and grids; GPU memory hierarchy; data transfer costs.
- **Lessons:**
  - 1. Why GPUs Are Different *(planned)*
  - 2. Threads, Blocks and Grids *(planned)*
  - 3. The GPU Memory Hierarchy *(planned)*
  - 4. When to Move Work to a GPU *(planned)*
- **Practical work:** Learners hand-schedule a small grid of made-up 'threads' onto blocks and reason about memory traffic per computation.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Distributed Memory and MPI)
- **Expected competencies:** Can you, in your own words and without notes, explain the GPU's many-simple-cores design and the workloads it rewards?

### Chapter 11 — HPC in Practice

- **Directory:** `chapters/11-hpc-in-practice`
- **Purpose:** See how real high-performance work runs: clusters, queues, schedulers, storage and reproducible reporting.
- **Learning objectives:**
  - Explain how shared supercomputers allocate work fairly.
  - Tour simulation, weather and molecular workloads and their parallel shapes.
  - Explain why writing results can become the bottleneck.
  - Report performance honestly with the run conditions attached.
- **Concepts:** clusters and schedulers; scientific workloads; I/O at scale; reproducibility.
- **Lessons:**
  - 1. Clusters, Queues and Schedulers *(planned)*
  - 2. Typical Scientific Workloads *(planned)*
  - 3. Storage and I/O at Scale *(planned)*
  - 4. Reproducible Results and Reporting *(planned)*
- **Practical work:** Learners write a job script for a made-up scheduler, estimate a run's core-hours and produce a results report.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (GPU Computing)
- **Expected competencies:** Can you, in your own words and without notes, explain how shared supercomputers allocate work fairly?

### Chapter 12 — Capstone and Final Assessment

- **Directory:** `chapters/12-capstone-and-final-assessment`
- **Purpose:** Parallelise a real workload end to end and verify every course outcome with the consolidated assessment.
- **Learning objectives:**
  - Take a serial program through profiling, parallelisation and correctness checks.
  - Present speed-up, scaling and remaining bottlenecks with honest numbers.
  - Pass the consolidated assessment and choose among GPU, MPI or systems specialisations.
- **Concepts:** parallelising a workload; analysis and reporting; consolidated assessment.
- **Lessons:**
  - 1. Project: Parallelise a Workload *(planned)*
  - 2. Analyse and Report Results *(planned)*
  - 3. Final Assessment and Next Steps *(planned)*
- **Practical work:** Learners take a serial program, parallelise it, measure honestly and write a short performance report.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (HPC in Practice)
- **Expected competencies:** Can you, in your own words and without notes, take a serial program through profiling, parallelisation and correctness checks?

## Course Progression Map

```text
START
  ↓ 1. Why Parallelism
  ↓ 2. Hardware Foundations
  ↓ 3. Threads and Shared Memory
  ↓ 4. Coordinating Threads
  ↓ 5. Parallel Patterns
  ↓ 6. Correctness in Parallel Programs
  ↓ 7. SIMD and Vectorisation
  ↓ 8. Measuring Performance
  ↓ 9. Distributed Memory and MPI
  ↓ 10. GPU Computing
  ↓ 11. HPC in Practice
  ↓ 12. Capstone and Final Assessment
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners time one-core versus multi-core versions of a task and classify real workloads as concurrent or parallel.
- Chapter 2: Learners run two cache-friendly and cache-hostile versions of a loop and explain the measured difference.
- Chapter 3: Learners create a race deliberately, watch it corrupt a counter, then fix it with a lock and with an atomic.
- Chapter 4: Learners build a small producer-consumer queue, then deadlock it deliberately and undo the deadlock.
- Chapter 5: Learners implement map, reduce and a two-stage pipeline from scratch and identify which pattern three real workloads need.
- Chapter 6: Learners stress-test their own earlier code, use a race detector, and make one nondeterministic section deterministic.
- Chapter 7: Learners inspect compiler vectorisation reports and restructure one loop so it vectorises.
- Chapter 8: Learners profile a slow program, fix the real hot spot, and plot speed-up against thread count.
- Chapter 9: Learners write and run two small MPI programs: a ping-pong exchange and a distributed sum.
- Chapter 10: Learners hand-schedule a small grid of made-up 'threads' onto blocks and reason about memory traffic per computation.
- Chapter 11: Learners write a job script for a made-up scheduler, estimate a run's core-hours and produce a results report.
- Chapter 12: Learners take a serial program, parallelise it, measure honestly and write a short performance report.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Parallel & High-Performance Computing terminology (for example: the end of frequency scaling, kinds of parallelism, concurrency versus parallelism, cores and caches, memory hierarchy effects, memory models, latency versus bandwidth, threads) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches parallelism concepts with small, runnable examples. GPU kernel optimisation and supercomputer administration are advanced follow-ons; distributed cloud systems belong to the Distributed Systems course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
