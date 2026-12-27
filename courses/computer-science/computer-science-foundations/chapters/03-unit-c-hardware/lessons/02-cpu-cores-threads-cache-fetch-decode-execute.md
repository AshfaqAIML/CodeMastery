---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH03-L02
title: "The CPU: Cores, Threads, Cache, and How Instructions Run"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH03
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 2
tags: "cpu,processor,cores,threads,clock-speed,registers,alu,control-unit,cache,instruction-set-architecture,fetch-decode-execute"
original_slug: "cpu-cores-threads-cache-fetch-decode-execute"
---

**Summary.** Part 7 introduced the CPU as the computer's instruction executor. This part opens the chip. You will meet machine instructions, cores, threads, registers, the ALU, the control unit, and the cache levels — and then trace a real program through the fetch-decode-execute cycle to answer the question: what actually happens inside a CPU when a program runs?
**Prerequisites.** label: Part 7 — Computer Hardware Overview (CPU, RAM, storage roles); subjectSlug: computer-science-foundations; tutorialSlug: computer-hardware-overview; label: Part 6 — bits and bytes; subjectSlug: computer-science-foundations; tutorialSlug: bits-bytes-data-representation

**Learning objectives.** By the end of this lesson you should be able to:
- Machine instructions and instruction sets
- Clock speed, cores, and threads
- The control unit, ALU, and registers
- L1, L2, and L3 cache
- The fetch-decode-execute cycle
- A complete trace of a program running on the CPU

---

# The CPU: Cores, Threads, Cache, and How Instructions Run

## 8.1 The CPU's One Job

Strip away every complication, and the CPU has exactly one job:

> important: Key idea: The CPU reads instructions from memory and carries them out — one after another, billions of times per second. Everything else in this part is about how it does that so well.

"Reads an instruction, carries it out." That single loop is the heartbeat of every computer, from a smart thermostat to a supercomputer.

## 8.2 Instructions: The CPU's Vocabulary

**Machine instruction:** A single, low-level command a CPU can perform directly, encoded as a pattern of bits. Examples include "add two numbers," "load a value from memory," and "compare two values."

Remember Part 6: everything is bit patterns. An instruction is just another kind of bit pattern — one whose meaning is "do something." A typical instruction contains two parts:

- **Opcode (operation code)** — The part that says *which* operation to perform, such as ADD or LOAD.
- **Operands** — The part that says *what* to perform it on — which numbers or which memory locations.

A program is a long list of these instructions stored in memory. The CPU works through the list, one instruction at a time.

## 8.3 Instruction Set Architecture (ISA)

**Instruction Set Architecture (ISA):** The complete specification of every instruction a CPU understands — its full vocabulary and grammar. A CPU is built to one ISA, and software must be prepared for that same ISA to run on it.

The two ISAs you will hear about most:

- x86 (and its 64-bit form, x86-64): the traditional family for desktop and laptop computers.
- ARM: the dominant family in phones and tablets, and now common in laptops and servers too. It is designed around low power consumption.

> analogy: Real-World Analogy An ISA is like the language a worker speaks. It does not matter how brilliant your instructions are — if they are written in a language the worker does not speak, nothing happens. This is why software must be built specifically for the ISA it will run on.

## 8.4 Clock Speed: The CPU's Heartbeat

**Clock speed:** The rate at which the CPU's internal metronome ticks, measured in hertz (Hz) — cycles per second. One gigahertz (GHz) means one billion cycles per second.

Each tick of the clock lets the CPU advance its work: move an instruction along, perform a calculation, store a result. A 3.5 GHz CPU ticks 3.5 billion times per second.

But clock speed alone does not determine speed. Each tick, the CPU may complete more or less useful work depending on its design. That is why a newer 3 GHz chip can outperform an older 4 GHz chip — the newer one does more per tick.

## 8.5 Cores and Threads

**Core:** A complete, independent instruction-execution unit inside a CPU chip. Each core has its own control unit, ALU, and registers, and runs its own stream of instructions.

Early CPUs had one core — one worker. Modern chips put several cores on the same piece of silicon: a 4-core chip can execute four instruction streams at the same time; an 8-core chip, eight.

**Thread:** A single stream of instructions being executed. A program can be split into multiple threads so several streams run at once.

Most cores can follow more than one thread by rapidly interleaving them. When one thread pauses — for example, while waiting for data from memory — the core switches to the other thread instead of idling. Chip makers call this feature by names like *simultaneous multithreading* or *hyper-threading*. This is why a spec sheet might say "8 cores, 16 threads": eight physical workers, each keeping two tasks in motion.

> tip: Important: More cores help when work can genuinely be done in parallel. A task that is strictly step-by-step cannot be made faster by adding workers — you cannot bake a cake faster by hiring nine ovens if the recipe is one sequential chain. Part 31 explores this idea (concurrency and parallelism) properly.

## 8.6 Inside the CPU: Control Unit, ALU, and Registers

Every core contains three key parts.

### The Control Unit (CU)

**Control unit:** The coordinator of the CPU. It fetches each instruction, decodes what it means, and directs the other parts to carry it out — deciding when the ALU calculates, when data moves, and what happens next.

### The ALU

**ALU (Arithmetic Logic Unit):** The calculation engine. It performs arithmetic (addition, subtraction, and more) and logical operations (comparing values: is A equal to B? Is A greater than B?).

### Registers

**Register:** A tiny, extremely fast storage location built directly into the CPU. Registers hold the exact values the CPU is working on right now — the operands of the current instruction and its result.

A CPU typically has a few dozen registers, each holding one number (one word — 64 bits on a modern chip). Compare: RAM has billions of bytes. Registers are the smallest and fastest memory in the entire computer.

Two registers deserve special attention:

- **Program counter (PC)** — Holds the memory address of the *next* instruction to fetch. It is the CPU's bookmark in the program.
- **Instruction register (IR)** — Holds the instruction currently being decoded and executed.

> analogy: Real-World Analogy In a kitchen: the control unit is the head chef calling out what to do next; the ALU is the cook actually chopping and mixing; the registers are the chef's hands — holding exactly the ingredients being worked on this second.

## 8.7 Cache: Memory at Arm's Reach

Here is a problem: the CPU can tick billions of times per second, but reaching all the way out to RAM for every value is relatively slow. If the CPU waited for RAM every time, most of its speed would be wasted on waiting.

The solution is **cache**: small, very fast memory built close to (and partly inside) the CPU. It keeps copies of the data and instructions the CPU uses most, so they are available almost instantly.

- **Cache hit** — The needed data is in the cache — fast, no waiting.
- **Cache miss** — The data is not there; the CPU must fetch it from slower memory, costing time.

Caches come in three levels:

*The cache levels*
| Level | Typical size | Speed | Location |
|---|---|---|---|
| L1 | Tens of kilobytes | Fastest | Inside each core |
| L2 | Hundreds of KB to a few MB | Very fast | Per core |
| L3 | Several megabytes or more | Fast | Shared by all cores |

(A kilobyte, KB, is roughly a thousand bytes; a megabyte, MB, is roughly a million — see Part 5.) Notice the pattern: closer to the CPU means faster but smaller. Part 9 explains why this pattern — the memory hierarchy — exists everywhere.

> analogy: Real-World Analogy Cache is like keeping your most-used tools within arm's reach on the workbench instead of in the garage. The workbench is small, but the tools you grab constantly are right there. L1 is your hand, L2 is the workbench, L3 is the toolbox across the room, and RAM is the garage.

## 8.8 The Fetch-Decode-Execute Cycle

Now the centerpiece: the repeating cycle at the heart of every CPU.

```text
     ┌─────────────────────────────────────────────────┐
     │                                                 │
     ↓                                                 │
1. FETCH ──→ 2. DECODE ──→ 3. EXECUTE ──→ update PC ──┘
(read the     (what does     (the ALU      (move the
instruction    it mean?)      calculates,   bookmark to
at the PC)                    results are   the next
                              written)      instruction)
```

### The three steps

1. **1. Fetch** The control unit uses the program counter to find the next instruction in memory. It copies that instruction into the instruction register, then advances the program counter to point at the following instruction.
1. **2. Decode** The control unit interprets the instruction's opcode: which operation is requested, and which registers or memory locations are involved.
1. **3. Execute** The requested action happens: the ALU performs a calculation, a value is loaded from memory into a register, or a result is stored back to memory.

Then the cycle repeats — billions of times per second. Modern CPUs overlap these steps in a pipeline, so several instructions are in flight at once, like cars on a highway. But the basic cycle remains the model for understanding any CPU.

## 8.9 Worked Example: What Happens When a Program Runs

Let us trace a tiny program that adds 5 and 3 and saves the result. It is written here in human-readable form, but each line is really a machine instruction stored in memory as bits:

```text
Memory address   Instruction            Meaning
──────────────────────────────────────────────────
100              LOAD  R1, 5            put 5 into register R1
101              LOAD  R2, 3            put 3 into register R2
102              ADD   R1, R2           R1 = R1 + R2
103              STORE R1, [200]        write R1 into memory address 200
```

Here is the CPU working through it, cycle by cycle:

### Cycle 1

```text
FETCH:    PC = 100 → fetch "LOAD R1, 5" into the IR; PC becomes 101
DECODE:   opcode is LOAD; operand: register R1, value 5
EXECUTE:  R1 ← 5
```

### Cycle 2

```text
FETCH:    PC = 101 → fetch "LOAD R2, 3"; PC becomes 102
DECODE:   opcode is LOAD; operand: register R2, value 3
EXECUTE:  R2 ← 3
```

### Cycle 3

```text
FETCH:    PC = 102 → fetch "ADD R1, R2"; PC becomes 103
DECODE:   opcode is ADD; operands: R1 and R2
EXECUTE:  ALU computes 5 + 3 = 8; R1 ← 8
```

### Cycle 4

```text
FETCH:    PC = 103 → fetch "STORE R1, [200]"; PC becomes 104
DECODE:   opcode is STORE; write R1's value to address 200
EXECUTE:  memory[200] ← 8
```

The program ends with the value 8 sitting in memory address 200, ready to be used — perhaps to be displayed by the rest of the program.

> important: Look back at Part 3: this is exactly the calculator example — input (5 and 3), processing (the ALU adding), memory (registers and addresses), and output (the result, later shown on screen). Same model, now seen from the inside.

## 8.10 What Makes a CPU Fast?

CPU performance is the product of several factors, not one:

- Clock speed: more ticks per second means more opportunities to work.
- Work per tick: a better design completes more useful work each cycle. Engineers measure this as instructions per cycle (IPC).
- Core count: more cores means more simultaneous streams — when the software can use them.
- Cache size and layout: fewer cache misses means less waiting for memory.

In rough form:

```text
Performance ≈ clock speed × work per tick × useful cores
```

This is why comparing CPUs by a single number never works, and why the "GHz myth" from Part 7 dies here: raw clock speed is only one factor of four.

## Where This Knowledge Is Used Later

- Part 9 — Memory — the cache discussion grows into the full memory hierarchy.
- Part 20 — Operating Systems — the OS decides which threads run on which cores.
- Part 31 — Concurrency — cores and threads are the physical basis of parallel execution.
- C and C++ — performance work is largely about cache behavior and instruction efficiency.
- Interviews — "explain the fetch-decode-execute cycle" and "what is the difference between a core and a thread?" are classics.

## Common Beginner Mistakes

1. Mistake: Judging a CPU by GHz alone. **Why it happens:** GHz is the simplest number on the box. **Better approach:** Remember the four factors: clock, work per tick, cores, cache. A newer chip at lower GHz routinely beats an older chip at higher GHz.
1. Mistake: Confusing cores and threads. **Why it happens:** Spec sheets list both side by side. **Better approach:** A core is physical hardware — a real execution unit. A thread is a stream of instructions being executed. One core can interleave two threads, but it is still one worker.
1. Mistake: Believing more cores speed up everything. **Why it happens:** "More is better" feels obvious. **Better approach:** Strictly sequential work cannot be split among cores. Extra cores only help work that can run in parallel — a theme that returns in Part 31.
1. Mistake: Thinking the CPU stores files or programs long term. **Why it happens:** The CPU gets credit for everything the computer does. **Better approach:** The CPU executes; it holds almost nothing. Programs live in storage, run from RAM, and touch the CPU only as a stream of instructions passing through registers.

## Check Your Understanding

### Practical Questions

1. What are the two parts of a machine instruction?
1. What does the program counter keep track of?
1. Why does cache exist? What is the cost of a cache miss?
1. Why do phones use ARM-based CPUs while many desktops use x86?
1. In one sentence, why is GHz not enough to compare CPUs?

### Exercises (answers below)

1. Name the three steps of the instruction cycle in order.
1. Trace this program in your head, tracking PC and R1: 200: LOAD R1, 10 201: ADD R1, R1 What is in R1 at the end? What is the PC after the second cycle?
1. A chip has 6 cores and 12 threads. How many physical execution units does it have? How many instruction streams can it interleave?
1. Put these in order from fastest/smallest to slowest/largest: L3 cache, register, L1 cache, RAM.

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>Fetch, decode, execute.</li>
                    <li>
                        R1 holds 20 (10 + 10). After executing the
                        instruction at address 201, the PC is 202.
                    </li>
                    <li>Six physical cores; twelve interleaved threads.</li>
                    <li>
                        Register → L1 cache → L3 cache → RAM
                        (each step is larger but slower).
                    </li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Look up your own CPU's model. Find its core count, thread count, clock speed, and cache size. Map each to a concept from this part.
1. Write your own three-instruction program using LOAD, ADD, and STORE, then trace it cycle by cycle like the worked example.

## Summary

- The CPU's only job is to read instructions from memory and carry them out.
- Machine instructions are bit patterns made of an opcode (what to do) and operands (what to do it on).
- The ISA is the CPU's complete instruction vocabulary; x86 and ARM are the dominant families.
- Clock speed counts ticks per second; performance also depends on work per tick, cores, and cache.
- A core is a full execution unit; a thread is a stream of instructions. One core can interleave multiple threads.
- Inside each core: the control unit coordinates, the ALU calculates, and registers hold the values in play.
- Cache (L1, L2, L3) keeps frequently used data close, avoiding slow trips to RAM.
- Every program runs as repeated fetch-decode-execute cycles, guided by the program counter.

## Learning Objectives (recorded)

- Machine instructions and instruction sets
- Clock speed, cores, and threads
- The control unit, ALU, and registers
- L1, L2, and L3 cache
- The fetch-decode-execute cycle
- A complete trace of a program running on the CPU

## Key Takeaways (recorded)

- Fetch → decode → execute, billions of times per second: that is the entire secret of the CPU.
- Registers are the fastest and smallest memory; RAM is far away; cache bridges the gap.
- Performance is a product of several factors — never one number.
- The PC always knows where the CPU is in the program, like a bookmark.

## Self-Assessment (recorded)

- Explain what a machine instruction contains?
- Define ISA and name two examples?
- Distinguish a core from a thread?
- Describe the jobs of the control unit, ALU, and registers?
- Explain why L1, L2, and L3 caches exist?
- Trace a short program through fetch-decode-execute?

