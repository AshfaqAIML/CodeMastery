# Data Structures — Chapter Outline

> Course ID `DATA-STRUCTURES` · domain `computer-science` · 14 chapters · 59 lessons (4 published; 55 completed manuscripts).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Arrays, linked lists, stacks, queues, trees, heaps, and graphs. Learn the structures every engineer must know. How data is organised — the heart of computer science. The course is designed as a complete beginner-to-competency journey: A Tour of Data Structures → Complexity Foundations → Arrays and Dynamic Arrays → Linked Lists in Depth → Stacks and Queues in Depth → Hash Tables → Recursion and Trees → Binary Search Trees and Balancing → Heaps and Priority Queues → Graphs → Tries and Specialty Structures → Choosing the Right Structure → Capstone: Build Your Own → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what each classic data structure is, how it stores data, and what operations it supports at what cost.
- Implement arrays, linked lists, stacks, queues, hash tables, trees, heaps and graphs from scratch with tests.
- Choose the right structure for a real problem and defend the choice with complexity and memory reasoning.
- Read structure documentation in any language's standard library and predict its behaviour.

## Complete Chapter Index

### Chapter 1 — A Tour of Data Structures

- **Directory:** `chapters/01-a-tour-of-data-structures`
- **Purpose:** See the whole zoo before studying each animal: what structures exist, the famous four the site already previews, and how to choose between them.
- **Learning objectives:**
  - Define a data structure as a contract of operations plus costs, with everyday analogies.
  - Explain how arrays store data side by side and what operations are instant versus expensive.
  - Explain how linked nodes trade random access for flexible insertion.
  - Explain the LIFO and FIFO disciplines and name real systems using each.
  - …plus 2 more lesson objectives recorded in the chapter file.
- **Concepts:** what a data structure is; arrays, lists, stacks and queues, trees previews; choosing structures.
- **Lessons:**
  - 1. What Is a Data Structure? *(completed)*
  - 2. Arrays *(published)*
  - 3. Linked Lists *(published)*
  - 4. Stacks and Queues *(published)*
  - 5. Trees and Binary Search Trees *(published)*
  - 6. Choosing Structures: A First Taste *(completed)*
- **Practical work:** Learners match six real scenarios to their natural structure and defend each pairing in one sentence.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, define a data structure as a contract of operations plus costs, with everyday analogies?
- **Visual enhancement:** 12 original embedded SVG diagrams plus a real-time Three.js 3D guided workbench for all six lessons. The workbench uses perspective 3D geometry, lighting, shadows, animated object transitions, orbit/zoom, object selection and synchronized explanations. It includes lesson navigation, step progress, previous/next, replay, autoplay/pause and keyboard controls. Public CDN dependency; SVGs remain static fallbacks.
### Chapter 2 — Complexity Foundations

- **Directory:** `chapters/02-complexity-foundations`
- **Purpose:** Give every later chapter its measurement tools: operation counting, amortisation, memory layout and honest benchmarks.
- **Learning objectives:**
  - Express each core operation's cost in Big-O terms and read cost tables fluently.
  - Explain amortisation with the dynamic-array doubling example.
  - Sketch how arrays, nodes and objects are laid out in RAM and its consequences.
  - Run fair benchmarks and avoid the classic measurement mistakes.
- **Concepts:** Big-O for operations; amortized cost; memory layout; benchmarking.
- **Lessons:**
  - 1. Measuring Work: Big-O for Structures *(completed)*
  - 2. Amortized Cost in Plain Language *(completed)*
  - 3. How Structures Live in Memory *(completed)*
  - 4. Benchmarking Structures Yourself *(completed)*
- **Practical work:** Learners benchmark two structures across input sizes and plot the curves against their Big-O predictions.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (A Tour of Data Structures)
- **Expected competencies:** Can you, in your own words and without notes, express each core operation's cost in Big-O terms and read cost tables fluently?
- **Visual enhancement:** 12 original SVG diagrams (three per lesson) and a standalone interactive Three.js lab for growth curves, amortised dynamic-array resizing, memory layout and a small browser benchmark.

### Chapter 3 — Arrays and Dynamic Arrays

- **Directory:** `chapters/03-arrays-and-dynamic-arrays`
- **Purpose:** Master contiguous storage, indexing, resizing and multidimensional layouts, then use workload and memory reasoning to choose arrays appropriately.
- **Learning objectives:**
  - Explain zero-based index arithmetic and calculate addresses under stated assumptions.
  - Contrast rectangular and jagged layouts and traverse each correctly.
  - Implement a dynamic array and explain amortised constant appends.
  - Solve representative array problems and analyse time and extra space.
  - Explain cache locality and identify workloads where arrays are a strong choice.
- **Concepts:** indexing; address arithmetic; insertion and deletion shifts; rectangular and jagged arrays; row-major layout; dynamic arrays; capacity and resizing; prefix sums; two pointers; cache locality.
- **Lessons:**
  - 1. Array Mechanics and Indexing *(completed)*
  - 2. Multidimensional and Jagged Arrays *(completed)*
  - 3. Dynamic Arrays and Resizing *(completed)*
  - 4. Array Problem Walkthrough *(completed)*
  - 5. When Arrays Win *(completed)*
- **Practical work:** Learners implement a dynamic array from scratch, test growth and boundary cases, solve array exercises using scans, two pointers and prefix sums, and defend structure choices.
- **Assessment:** chapter knowledge check covers indexing, row-major offsets, jagged traversal, resizing, amortised analysis, array patterns and structure selection.
- **Dependencies:** Chapter 2 (Complexity Foundations)
- **Expected competencies:** Can you calculate array positions, implement a resizable array, solve common array tasks and justify when array-based storage fits a workload?
- **Visual enhancement:** 15 original SVG diagrams (three per lesson), embedded in learner Markdown, plus a standalone interactive Three.js lab for indexed operations, shifting, length/capacity, geometric growth and row-major matrix offsets.

### Chapter 4 — Linked Lists in Depth

- **Directory:** `chapters/04-linked-lists-in-depth`
- **Purpose:** Understand the structure that trades memory for flexibility: nodes, pointers between them, and the algorithms that walk them.
- **Learning objectives:**
  - Implement insert, delete and search and trace every pointer change.
  - Extend the list with back-links and exploit them for deletion in O(1).
  - Reverse a list, find its middle, and detect cycles with pointer techniques.
  - Simplify list code with sentinel nodes and enumerate the classic edge cases.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** node chains; singly and doubly linked; list algorithms; sentinel nodes.
- **Lessons:**
  - 1. Singly Linked Lists from Scratch *(completed)*
  - 2. Doubly Linked Lists *(completed)*
  - 3. List Algorithms: Reversal, Middle and Cycles *(completed)*
  - 4. Sentinels and Edge Cases *(completed)*
  - 5. When Lists Win *(completed)*
- **Practical work:** Learners implement singly and doubly linked lists and hand-trace every pointer update on paper.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Arrays and Dynamic Arrays)
- **Expected competencies:** Can you, in your own words and without notes, implement insert, delete and search and trace every pointer change?

### Chapter 5 — Stacks and Queues in Depth

- **Directory:** `chapters/05-stacks-and-queues-in-depth`
- **Purpose:** Build the two order-disciplined structures that power parsing, scheduling and search, and recognise their fingerprints in real systems.
- **Learning objectives:**
  - Implement a stack and explain its role in parsing, undo and recursion.
  - Implement a circular queue and explain where deques fit.
  - Evaluate arithmetic expressions with a stack and trace the algorithm by hand.
  - Solve the classic two-stack problems, including a queue made of two stacks.
- **Concepts:** LIFO and FIFO; circular buffers; deques; expression evaluation.
- **Lessons:**
  - 1. Stack Mechanics and Uses *(completed)*
  - 2. Queue Variants: Circular and Deques *(completed)*
  - 3. Expression Evaluation with Stacks *(completed)*
  - 4. Two-Stack Problems *(completed)*
- **Practical work:** Learners implement both structures on top of an array, then use a stack to evaluate arithmetic expressions.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Linked Lists in Depth)
- **Expected competencies:** Can you, in your own words and without notes, implement a stack and explain its role in parsing, undo and recursion?

### Chapter 6 — Hash Tables

- **Directory:** `chapters/06-hash-tables`
- **Purpose:** Open the door to constant-time lookup: hashing, collisions, resizing and the discipline of good key design.
- **Learning objectives:**
  - Explain what a hash function must achieve and evaluate one with simple tests.
  - Implement both collision strategies and compare their trade-offs.
  - Explain when and why a hash table resizes and what it costs.
  - Choose between the hash-backed abstractions for counting, membership and lookup.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** hash functions; chaining and probing; load factor; key design.
- **Lessons:**
  - 1. Hash Function Intuition *(completed)*
  - 2. Collisions: Chaining versus Probing *(completed)*
  - 3. Load Factor and Resizing *(completed)*
  - 4. Maps, Sets and Multisets *(completed)*
  - 5. Hash Tables in the Wild *(completed)*
- **Practical work:** Learners build a hash map from scratch, break it with adversarial keys, then improve the hash and re-measure.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Stacks and Queues in Depth)
- **Expected competencies:** Can you, in your own words and without notes, explain what a hash function must achieve and evaluate one with simple tests?

### Chapter 7 — Recursion and Trees

- **Directory:** `chapters/07-recursion-and-trees`
- **Purpose:** Introduce the structure that mirrors recursive code: trees, their vocabulary, and the traversals that walk them.
- **Learning objectives:**
  - Apply the recursive template to hierarchical data with confidence.
  - Name the parts of a tree and implement pre-, in- and post-order traversals.
  - Solve height, depth and count problems with clean recursion.
  - Explain why balance matters and show a degenerate tree's cost.
- **Concepts:** recursion on trees; binary trees; traversals; balance.
- **Lessons:**
  - 1. Recursion Refresher for Trees *(completed)*
  - 2. Binary Tree Vocabulary and Traversals *(completed)*
  - 3. Recursive Tree Problems *(completed)*
  - 4. Balanced and Unbalanced Trees *(completed)*
- **Practical work:** Learners draw each traversal order by hand on five trees before coding any of them.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Hash Tables)
- **Expected competencies:** Can you, in your own words and without notes, apply the recursive template to hierarchical data with confidence?

### Chapter 8 — Binary Search Trees and Balancing

- **Directory:** `chapters/08-binary-search-trees-and-balancing`
- **Purpose:** Study the ordered dictionary that keeps searches logarithmic: BST operations, why balance matters, and how trees stay shallow.
- **Learning objectives:**
  - Implement the three core BST operations and trace the deletion cases.
  - Demonstrate the sorted-insert degeneration and measure its search cost.
  - Explain single and double rotations and rebalance a tree by hand.
  - Explain why databases and filesystems choose wide, shallow B-trees.
- **Concepts:** BST operations; balance factors; AVL rotations; B-trees.
- **Lessons:**
  - 1. BST Insert, Search and Delete *(completed)*
  - 2. Why Balance Matters *(completed)*
  - 3. AVL Rotations at a Conceptual Level *(completed)*
  - 4. B-Trees: Trees Built for Disks *(completed)*
- **Practical work:** Learners insert and delete on paper BSTs, perform an AVL rotation by hand, and compare search costs before and after.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Recursion and Trees)
- **Expected competencies:** Can you, in your own words and without notes, implement the three core BST operations and trace the deletion cases?

### Chapter 9 — Heaps and Priority Queues

- **Directory:** `chapters/09-heaps-and-priority-queues`
- **Purpose:** Learn the structure that answers 'what is the most important item right now?' in logarithmic time.
- **Learning objectives:**
  - Explain how a heap keeps the extreme element at the root and why arrays suit it.
  - Implement sift-up and sift-down and state their complexity.
  - Build a heap in linear time and produce heapsort from it.
  - Apply priority queues to scheduling and top-k problems.
- **Concepts:** heap property; sift up and down; build-heap; priority queues.
- **Lessons:**
  - 1. The Heap Property *(completed)*
  - 2. Insert and Extract Operations *(completed)*
  - 3. Building a Heap and Heapsort *(completed)*
  - 4. Priority Queues in Practice *(completed)*
- **Practical work:** Learners implement a binary heap over an array and use it to schedule a day of prioritised tasks.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Binary Search Trees and Balancing)
- **Expected competencies:** Can you, in your own words and without notes, explain how a heap keeps the extreme element at the root and why arrays suit it?

### Chapter 10 — Graphs

- **Directory:** `chapters/10-graphs`
- **Purpose:** Represent connected data: the vocabulary, the two standard storage layouts, and the traversals every graph algorithm reuses.
- **Learning objectives:**
  - Define vertices, edges, directedness, weights, cycles and connectivity with examples.
  - Implement both representations and choose between them with reasons.
  - Implement both traversals and state what each is naturally good at.
  - Represent weighted graphs and preview the shortest-path problem.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** graph vocabulary; adjacency list and matrix; BFS and DFS; weighted edges.
- **Lessons:**
  - 1. Graph Vocabulary *(completed)*
  - 2. Adjacency List versus Matrix *(completed)*
  - 3. Traversals: BFS and DFS on Graphs *(completed)*
  - 4. Weighted Edges at a Glance *(completed)*
  - 5. Graphs in the Real World *(completed)*
- **Practical work:** Learners build both representations for the same graph and implement both traversals on each.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Heaps and Priority Queues)
- **Expected competencies:** Can you, in your own words and without notes, define vertices, edges, directedness, weights, cycles and connectivity with examples?

### Chapter 11 — Tries and Specialty Structures

- **Directory:** `chapters/11-tries-and-specialty-structures`
- **Purpose:** Meet the purpose-built structures that solve narrow problems brilliantly: prefix trees, membership sketches and disjoint sets.
- **Learning objectives:**
  - Store strings in a trie and answer prefix queries fast.
  - Explain probabilistic membership tests and their honest error model.
  - Implement union-find with path compression and apply it to connectivity problems.
- **Concepts:** tries; bloom filters; union-find.
- **Lessons:**
  - 1. Prefix Trees (Tries) *(completed)*
  - 2. Bloom Filters and Membership Sketches *(completed)*
  - 3. Union-Find (Disjoint Sets) *(completed)*
- **Practical work:** Learners implement a trie autocomplete and a union-find with path compression, then measure both.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Graphs)
- **Expected competencies:** Can you, in your own words and without notes, store strings in a trie and answer prefix queries fast?

### Chapter 12 — Choosing the Right Structure

- **Directory:** `chapters/12-choosing-the-right-structure`
- **Purpose:** Turn knowledge into judgement: given an operation profile and constraints, pick a structure and defend the decision.
- **Learning objectives:**
  - Translate a program's operation mix into a structure shortlist.
  - Reason about memory versus speed trade-offs with concrete numbers.
  - Predict a library structure's behaviour from its documented complexity.
  - Decide structures for a cache, a leaderboard, a logger and a social feed.
- **Concepts:** operation analysis; time-space trade-offs; reading documentation; case studies.
- **Lessons:**
  - 1. Matching Structure to Operation *(completed)*
  - 2. Time-Space Trade-offs *(completed)*
  - 3. Reading Library Documentation *(completed)*
  - 4. Case Studies in Structure Choice *(completed)*
- **Practical work:** Learners work four real case studies end to end, presenting their structure choice and its complexity defence.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Tries and Specialty Structures)
- **Expected competencies:** Can you, in your own words and without notes, translate a program's operation mix into a structure shortlist?

### Chapter 13 — Capstone: Build Your Own

- **Directory:** `chapters/13-capstone-build-your-own`
- **Purpose:** Prove ownership: implement two structures entirely from scratch, then benchmark them against the language's built-ins.
- **Learning objectives:**
  - Implement a tested dynamic array with correct growth behaviour.
  - Implement a tested hash map with a documented collision strategy.
  - Benchmark both structures against built-in equivalents and explain the gaps.
- **Concepts:** integration; from-scratch implementation; benchmarking against built-ins.
- **Lessons:**
  - 1. Build a Dynamic Array Library *(completed)*
  - 2. Build a Hash Map from Scratch *(completed)*
  - 3. Benchmark and Compare Your Structures *(completed)*
- **Practical work:** Learners build, test and benchmark a dynamic array and a hash map, then write a short comparison report.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 12 (Choosing the Right Structure)
- **Expected competencies:** Can you, in your own words and without notes, implement a tested dynamic array with correct growth behaviour?

### Chapter 14 — Final Assessment and Next Steps

- **Directory:** `chapters/14-final-assessment-and-next-steps`
- **Purpose:** Verify every course outcome and hand the learner to the Algorithms course with a clear reading of their readiness.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every structure and operation.
  - Continue into the Algorithms course with an honest read on readiness.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(completed)*
  - 2. Mock Final Assessment *(completed)*
  - 3. Where Data Structures Take You Next *(completed)*
- **Practical work:** Learners complete the course-wide assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 13 (Capstone: Build Your Own)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. A Tour of Data Structures
  ↓ 2. Complexity Foundations
  ↓ 3. Arrays and Dynamic Arrays
  ↓ 4. Linked Lists in Depth
  ↓ 5. Stacks and Queues in Depth
  ↓ 6. Hash Tables
  ↓ 7. Recursion and Trees
  ↓ 8. Binary Search Trees and Balancing
  ↓ 9. Heaps and Priority Queues
  ↓ 10. Graphs
  ↓ 11. Tries and Specialty Structures
  ↓ 12. Choosing the Right Structure
  ↓ 13. Capstone: Build Your Own
  ↓ 14. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners match six real scenarios to their natural structure and defend each pairing in one sentence.
- Chapter 2: Learners benchmark two structures across input sizes and plot the curves against their Big-O predictions.
- Chapter 3: Learners implement a dynamic array from scratch, including growth doubling, and compare its amortised cost with theory.
- Chapter 4: Learners implement singly and doubly linked lists and hand-trace every pointer update on paper.
- Chapter 5: Learners implement both structures on top of an array, then use a stack to evaluate arithmetic expressions.
- Chapter 6: Learners build a hash map from scratch, break it with adversarial keys, then improve the hash and re-measure.
- Chapter 7: Learners draw each traversal order by hand on five trees before coding any of them.
- Chapter 8: Learners insert and delete on paper BSTs, perform an AVL rotation by hand, and compare search costs before and after.
- Chapter 9: Learners implement a binary heap over an array and use it to schedule a day of prioritised tasks.
- Chapter 10: Learners build both representations for the same graph and implement both traversals on each.
- Chapter 11: Learners implement a trie autocomplete and a union-find with path compression, then measure both.
- Chapter 12: Learners work four real case studies end to end, presenting their structure choice and its complexity defence.
- Chapter 13: Learners build, test and benchmark a dynamic array and a hash map, then write a short comparison report.
- Chapter 14: Learners complete the course-wide assessment and grade it against written answer guidance.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Data Structures terminology (for example: what a data structure is, arrays, lists, stacks and queues, trees previews, choosing structures, Big-O for operations, amortized cost, memory layout, benchmarking, indexing) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Data Structures and Algorithm Analysis, by Mark Allen Weiss — standard reference text.
- Open Data Structures, by Pat Morin (opendatastructures.org) — free online with implementations.
- CLRS, Introduction to Algorithms (chapters on data structures) — for theory depth.
- The Data Structures course manuscripts in this repository's computer-science domain.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches the structures themselves. Algorithm techniques (when to apply which structure to solve a puzzle) live in the Algorithms course; the two courses cross-reference each other.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **14** (programme limit is 25 — within limit).
