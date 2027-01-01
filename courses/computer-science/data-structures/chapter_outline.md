# Data Structures — Chapter Outline

> Course ID `DATA-STRUCTURES` · domain `computer-science` · 20 chapters · 89 curriculum lessons (4 preserved published lessons; 85 completed manuscripts; 0 planned extension lessons).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Arrays, linked lists, stacks, queues, trees, heaps, and graphs. Learn the structures every engineer must know. How data is organised — the heart of computer science. The course is designed as a complete beginner-to-competency journey: Core track: A Tour of Data Structures → Complexity Foundations → Arrays and Dynamic Arrays → Linked Lists in Depth → Stacks and Queues in Depth → Hash Tables → Recursion and Trees → Binary Search Trees and Balancing → Heaps and Priority Queues → Graphs → Tries and Specialty Structures → Choosing the Right Structure → Capstone: Build Your Own → Core Track Assessment and Next Steps. Advanced extension: Advanced Range-Query Structures → Advanced String Indexes → Spatial Data Structures → Persistent and Immutable Data Structures → External-Memory and Storage-Engine Structures → Concurrent Data Structures and Professional Practice.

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

### Chapter 14 — Core Track Assessment and Next Steps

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

## Advanced Extension Curriculum (Chapters 15–20)

The original 14 chapters form the preserved core track. Six new chapters extend the course into dynamic range queries, full-text indexing, spatial search, persistent structures, storage-engine indexes and concurrent software. Chapter 15 is authored in full. Chapters 16–20 are approved plans and remain planned until their manuscripts and visual assets are completed.

### Chapter 15 — Advanced Range-Query Structures

- **Directory:** `chapters/15-advanced-range-query-structures` · **Difficulty:** advanced · **Time:** 10–12 hours · **Status:** completed.
- **Purpose and dependencies:** Efficient interval aggregates for static and changing arrays. Depends on complexity, arrays, recursion and trees (Chapters 2, 3, 7 and 8).
- **Learning objectives:** Define half-open ranges; derive prefix sums; implement Fenwick and segment trees; explain lazy propagation; build a sparse table; choose from workload evidence.
- **Concepts:** range aggregation, prefix sums, lowbit, one-based indexing, interval decomposition, associativity, identity, lazy tags, range addition, idempotence.
- **Lessons:**
  1. **Range Queries: From Prefix Sums to Updateable Queries** — Compare direct scans with prefix sums; derive build/query/update costs. Demonstration: daily sales. Exercise: calculate a range and trace a point update. SVGs: `01-range-query-window.svg` (boundaries), `02-prefix-sums-and-updates.svg` (static/dynamic trade-off).
  2. **Fenwick Trees: Fast Prefix Sums with Point Updates** — Derive lowbit blocks; convert indexes; implement add, prefix_sum and range_sum; trace both paths. Demonstration: live frequency counts. Exercise: update a value and verify prefixes. SVGs: `05-fenwick-blocks.svg`, `06-fenwick-update-path.svg`.
  3. **Segment Trees: Building a Queryable Hierarchy** — Build an interval hierarchy; implement sum queries and point assignment; explain associative operations and identity values. Exercise: adapt sum to minimum. SVGs: `03-segment-tree-interval-hierarchy.svg`, `04-segment-tree-query-cover.svg`.
  4. **Lazy Propagation: Efficient Range Updates** — Explain no/full/partial overlap, pending tags, push and delta-times-interval-length. Implement range addition and range sum. Exercise: compare nested updates with a brute-force list. SVGs: `07-lazy-tags-and-push.svg`, `08-range-update-decision-flow.svg`.
  5. **Sparse Tables and Choosing a Range-Query Structure** — Build power-of-two levels; query static minimum with overlapping blocks; explain idempotence and why overlap does not directly work for sum. Exercise: choose structures for several workloads. SVGs: `09-sparse-table-overlapping-blocks.svg`, `10-range-query-structure-selector.svg`.
- **Practical work:** Implement each structure and compare it with brute-force references on small inputs.
- **Assessment:** Boundary tests, coding tasks, complexity analysis and a workload-selection memo.
- **Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Half-open range | 1 | `01-range-query-window.svg` | Selected and excluded endpoints. |
| Prefix sum trade-off | 1 | `02-prefix-sums-and-updates.svg` | O(1) static query versus O(n) update. |
| Fenwick block ranges | 2 | `05-fenwick-blocks.svg` | Lowbit-derived stored intervals. |
| Fenwick update traversal | 2 | `06-fenwick-update-path.svg` | Internal update path. |
| Segment hierarchy | 3 | `03-segment-tree-interval-hierarchy.svg` | Parent and child intervals. |
| Canonical query cover | 3 | `04-segment-tree-query-cover.svg` | Disjoint nodes covering a range. |
| Lazy tag | 4 | `07-lazy-tags-and-push.svg` | Deferred update and push. |
| Overlap cases | 4 | `08-range-update-decision-flow.svg` | No/full/partial overlap. |
| Sparse overlap | 5 | `09-sparse-table-overlapping-blocks.svg` | Idempotent minimum query. |
| Workload selection | 5 | `10-range-query-structure-selector.svg` | Query/update profile to structure. |
- **Expected competency:** Implement, test and compare range-query structures and justify a selection.

### Chapter 16 — Advanced String Indexes

- **Directory:** `chapters/16-advanced-string-indexes` · **Difficulty:** advanced · **Time:** 7–9 hours · **Status:** completed.
- **Purpose:** Index every starting position in a text so substring search, repeated-substring discovery and related operations can reuse suffix order and shared-prefix information.
- **Dependencies:** Chapters 6 and 11 (hash tables, tries and prefix sharing).
- **Learning objectives:** Distinguish prefix, suffix, substring and subsequence; construct a suffix array with prefix doubling; search its pattern interval; build an LCP array with Kasai's algorithm; explain suffix trees, suffix links and suffix automata; choose an index for a workload.
- **Concept coverage:** suffix enumeration, lexicographic order, sentinel symbols, suffix arrays, prefix doubling, lower and upper bounds, LCP arrays, inverse ranks, Kasai's algorithm, repeated substrings, suffix-tree compression, suffix links, end-position equivalence classes, suffix-automaton transitions and clone states.
- **Lessons:**
  1. **From Tries to Suffix Indexes** — Distinguish prefixes, suffixes, substrings and subsequences; enumerate and sort suffixes; explain why a substring is a prefix of one or more suffixes. Example: banana and mississippi. Exercise: list and sort suffixes of abracadabra. SVGs: `01-suffixes-of-a-string.svg` and `02-prefix-index-versus-suffix-index.svg`.
  2. **Suffix Arrays: Ordering Every Starting Position** — Construct a suffix array directly and with prefix doubling; explain rank pairs; locate all occurrences with lower and upper binary-search bounds. Example: search ana in banana. Exercise: index mississippi and compare with direct sorting. SVGs: `03-suffix-array-order.svg`, `11-prefix-doubling-ranks.svg` and `04-suffix-array-pattern-search.svg`.
  3. **Longest Common Prefix Arrays and Kasai's Algorithm** — Define LCP positions; construct the inverse rank; reuse a carried prefix length; find a longest repeated substring. Example: banana gives LCP [0, 1, 3, 0, 0, 2]. Exercise: compare Kasai with a naive reference on several strings. SVGs: `05-lcp-neighbour-comparison.svg` and `06-repeated-substring-from-lcp.svg`.
  4. **Suffix Trees and Suffix Automata** — Explain a compressed suffix trie, unique terminal symbols, edge-label ranges, suffix links, end-position classes, transitions and clone states. Demonstration: the suffix tree of aba$ and a conceptual automaton state graph. Exercise: count distinct substrings by brute force for a short text. SVGs: `07-suffix-tree-compression.svg` and `08-suffix-automaton-states.svg`.
  5. **String-Index Case Studies and Structure Selection** — Compare direct scanning, KMP, tries, Aho–Corasick, rolling hashes, suffix arrays, suffix trees and suffix automata. Teach index build costs, query costs, text updates, overlapping matches, benchmarking and security of derived indexes. Exercise: choose an approach for six real workloads. SVGs: `09-string-index-selection.svg` and `10-text-search-pipeline.svg`.
- **Practical work:** Build a suffix array, search patterns, compute LCP values, detect a longest repeated substring and validate results against a simple reference implementation.
- **Assessment:** Manual suffix enumeration, a tested prefix-doubling implementation, binary-search pattern lookup, Kasai trace, repeated-substring analysis and a workload-selection memo.
- **Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Suffix formation | 1 | `01-suffixes-of-a-string.svg` | Shows suffixes from each starting position. |
| Prefix and suffix indexes | 1 | `02-prefix-index-versus-suffix-index.svg` | Contrasts dictionary-prefix and full-text indexing. |
| Suffix-array order | 2 | `03-suffix-array-order.svg` | Maps sorted suffixes to starting positions. |
| Prefix doubling | 2 | `11-prefix-doubling-ranks.svg` | Shows rank-pair rounds and doubling. |
| Pattern interval | 2 | `04-suffix-array-pattern-search.svg` | Shows lower/upper bounds around matching suffixes. |
| Adjacent LCP | 3 | `05-lcp-neighbour-comparison.svg` | Shows LCP values between ordered suffixes. |
| Longest repeated substring | 3 | `06-repeated-substring-from-lcp.svg` | Highlights the maximum adjacent LCP. |
| Suffix-tree compression | 4 | `07-suffix-tree-compression.svg` | Shows a compressed trie of suffixes. |
| Automaton states | 4 | `08-suffix-automaton-states.svg` | Shows transitions and suffix links. |
| Structure selection | 5 | `09-string-index-selection.svg` | Maps workloads to string indexes. |
| Text-search pipeline | 5 | `10-text-search-pipeline.svg` | Shows index construction, querying and update handling. |
- **Expected competency:** Can construct and query a suffix array, compute LCP information, explain tree/automaton representations and choose a string index from concrete workload evidence.

### Chapter 17 — Spatial Data Structures

- **Directory:** `chapters/17-spatial-data-structures` · **Difficulty:** advanced · **Time:** 7–9 hours · **Status:** completed in this branch; publication follows merge and seed deployment.
- **Purpose/dependencies:** Index points, regions and geometric objects; builds on recursion and trees (Chapters 7–10).
- **Objectives/concepts:** Coordinate spaces, nearest neighbours, orthogonal range search, k-d trees, split axes, bounding boxes, quadtrees, octrees, R-trees, spatial joins and dimensionality limits.
- **Lessons:**
  1. [Spatial Queries and Coordinates](./chapters/17-spatial-data-structures/lessons/01-spatial-queries-and-coordinates.md) — Define coordinate and query semantics; implement a brute-force inclusive window query. Visuals: point cloud/window; spatial-query types.
  2. [K-D Trees: Partitioning Points](./chapters/17-spatial-data-structures/lessons/02-kd-trees.md) — Build a median-split tree and trace nearest-neighbour pruning. Visuals: k-d partitions; nearest-neighbour pruning.
  3. [Quadtrees and Octrees: Dividing Space](./chapters/17-spatial-data-structures/lessons/03-quadtrees-and-octrees.md) — Subdivide 2D and 3D regions; manage capacity, depth and boundaries. Visuals: quadtree subdivision; octree cells.
  4. [R-Trees and Bounding Rectangles](./chapters/17-spatial-data-structures/lessons/04-r-trees-and-bounding-rectangles.md) — Index extended geometries using MBRs and exact refinement. Visuals: R-tree hierarchy; window-search pipeline.
  5. [Spatial Index Selection and Case Studies](./chapters/17-spatial-data-structures/lessons/05-spatial-index-selection.md) — Compare index families by geometry, dimension, updates and selectivity. Visuals: structure selection; spatial-query pipeline.
- **Practical/assessment:** Implement a small k-d tree or quadtree; compare query answers to brute force; assess boundary handling, pruning traces and index-selection rationale.
- **Visual asset index:** Eleven original SVGs completed: two per lesson, plus a dedicated quadtree range-pruning diagram in Lesson 3. The diagrams cover coordinates, query shapes, k-d partitions, pruning, quadtree/octree subdivision, R-tree filtering and structure selection.
- **Expected competency:** Model spatial queries, validate indexed answers and justify an index for a stated workload.

### Chapter 18 — Persistent and Immutable Data Structures

- **Directory:** `chapters/18-persistent-and-immutable-structures` · **Difficulty:** advanced · **Time:** 6–8 hours · **Status:** completed in this branch; publication follows merge and seed deployment.
- **Purpose/dependencies:** Preserve historical states by structural sharing; builds on linked structures and trees (Chapters 4, 7, 8 and 15).
- **Objectives/concepts:** Immutability, partial/full persistence, structural sharing, path copying, version roots, persistent stacks and segment trees, snapshots, garbage collection and memory growth.
- **Lessons:**
  1. [Mutation, Immutability and Versions](./chapters/18-persistent-and-immutable-structures/lessons/01-mutation-immutability-and-versions.md) — Compare mutation, immutable updates and persistence; distinguish partial and full persistence. Visuals: mutation comparison; version timeline.
  2. [Persistent Linked Structures and Stacks](./chapters/18-persistent-and-immutable-structures/lessons/02-persistent-linked-structures.md) — Implement push, pop and peek with an immutable linked stack. Visuals: list sharing; stack versions.
  3. [Path Copying in Search Trees](./chapters/18-persistent-and-immutable-structures/lessons/03-path-copying-in-trees.md) — Rebuild only the changed search path and share untouched subtrees. Visuals: path-copy process; retained roots.
  4. [Persistent Segment Trees](./chapters/18-persistent-and-immutable-structures/lessons/04-persistent-segment-trees.md) — Retain old roots and query historical range sums after point updates. Visuals: persistent update; historical range query.
  5. [Version Lifetimes and Engineering Trade-offs](./chapters/18-persistent-and-immutable-structures/lessons/05-version-lifetimes-and-trade-offs.md) — Estimate memory growth, reachability and version-retention policies. Visuals: retained roots; design trade-offs.
- **Practical/assessment:** Build a persistent stack and path-copy tree or segment tree; test old-version correctness and explain memory cost.
- **Visual asset index:** Ten original SVGs completed, two per lesson, for mutation, version graphs, list sharing, path copying, historical range queries and retained memory.
- **Expected competency:** Implement a persistent structure and explain its allocation, sharing and memory-lifetime behaviour.

### Chapter 19 — External-Memory and Storage-Engine Structures

- **Directory:** `chapters/19-external-memory-and-storage-engine-structures` · **Difficulty:** advanced · **Time:** 8–10 hours · **Status:** completed in this branch; publication follows merge and seed deployment.
- **Purpose/dependencies:** Explain page-oriented indexes and log-structured storage; builds on hashing, trees, heaps and Bloom filters (Chapters 6, 8, 9, 11 and 15).
- **Objectives/concepts:** Memory hierarchy, pages, fan-out, B/B+ trees, database indexes, LSM trees, memtables, SSTables, compaction, write-ahead logs, Bloom filters, caching and write amplification.
- **Lessons:**
  1. [Why Storage Pages Change the Design](./chapters/19-external-memory-and-storage-engine-structures/lessons/01-why-storage-pages-change-the-design.md) — Compare storage layers, page transfers, cache behaviour and fan-out. Visuals: storage hierarchy; page-oriented tree.
  2. [B-Trees and B+ Trees](./chapters/19-external-memory-and-storage-engine-structures/lessons/02-b-trees-and-b-plus-trees.md) — Trace page routing, splits, separators and linked-leaf range scans. Visuals: internal-node fan-out; linked leaves.
  3. [Log-Structured Merge Trees](./chapters/19-external-memory-and-storage-engine-structures/lessons/03-log-structured-merge-trees.md) — Follow writes through the WAL, memtables, SSTable flushes and levels. Visuals: LSM write path; SSTable levels.
  4. [Compaction, Filters and Write Amplification](./chapters/19-external-memory-and-storage-engine-structures/lessons/04-compaction-filters-and-write-amplification.md) — Explain leveled/tiered compaction, tombstones, amplification and Bloom-filter false positives. Visuals: compaction merge; Bloom-filter read path.
  5. [Storage Index Case Studies](./chapters/19-external-memory-and-storage-engine-structures/lessons/05-storage-index-case-studies.md) — Compare B+ tree and LSM behaviour for transactions, ingestion and analytics; produce a workload-based design memo. Visuals: B+ versus LSM; workload map.
- **Practical/assessment:** Simulate an LSM flush and merge, trace a B+ tree range scan, calculate amplification and recommend an index for a write-heavy log-ingestion workload.
- **Visual asset index:** Ten original SVGs completed, two per lesson, for access hierarchy, page fan-out, B+ tree routing and leaf scans, LSM write/level structure, compaction, Bloom-filter lookup and workload selection.
- **Expected competency:** Explain and compare storage-engine index trade-offs, trace the key I/O paths and defend a storage-index recommendation using workload evidence.

### Chapter 20 — Concurrent Data Structures and Professional Practice

- **Directory:** `chapters/20-concurrent-data-structures-and-professional-practice` · **Difficulty:** advanced · **Time:** 8–10 hours · **Status:** completed in this branch; publication follows merge and seed deployment.
- **Purpose/dependencies:** Reason about shared-state correctness and professional container selection; builds on complexity, pointers, trees, hashing and storage (Chapters 2, 4–10 and 19).
- **Objectives/concepts:** Race conditions, critical sections, mutexes, condition variables, producer-consumer queues, backpressure, concurrent maps, sharding, atomics, compare-and-swap, lock-free structures, ABA, linearizability, stress tests, invariants, throughput and latency.
- **Lessons:**
  1. [Concurrency and Shared-State Safety](./chapters/20-concurrent-data-structures-and-professional-practice/lessons/01-concurrency-and-shared-state-safety.md) — Interleave updates, find lost writes and protect critical sections. Visuals: race interleaving; lock boundary.
  2. [Concurrent Queues and Producer-Consumer Workflows](./chapters/20-concurrent-data-structures-and-professional-practice/lessons/02-concurrent-queues-and-producer-consumer-workflows.md) — Coordinate enqueue/dequeue and handle bounded queues/backpressure. Visuals: producer-consumer queue; bounded queue.
  3. [Concurrent Maps and Sharded Structures](./chapters/20-concurrent-data-structures-and-professional-practice/lessons/03-concurrent-maps-and-sharded-structures.md) — Compare global locks with bucket/shard protection. Visuals: global lock; sharded map.
  4. [Lock-Free Ideas, Atomics and the ABA Problem](./chapters/20-concurrent-data-structures-and-professional-practice/lessons/04-lock-free-ideas-atomics-and-the-aba-problem.md) — Explain CAS retries, ABA and lock-free/wait-free distinction. Visuals: CAS loop; ABA transition.
  5. [Correctness, Benchmarking and Professional Design](./chapters/20-concurrent-data-structures-and-professional-practice/lessons/05-correctness-benchmarking-and-professional-design.md) — Explain linearizability; stress-test invariants; present a reasoned final design. Visuals: operation history; benchmark review.
- **Practical/assessment:** Build a producer-consumer workflow using a documented thread-safe queue; stress-test it and compare throughput; assess concurrency traces and a final portfolio.
- **Visual asset index:** Ten original SVGs completed, two per lesson, for races, critical sections, queues, backpressure, sharding, CAS, ABA and verification.
- **Expected competency:** Select a safe concurrent container and justify its correctness and performance.

\n## Course Progression Map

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
- Chapter 14: Learners complete the core-track assessment and plan advanced study.\n- Chapter 15: Learners implement and compare prefix sums, Fenwick trees, segment trees, lazy propagation and sparse tables.\n- Chapter 16: Learners construct a suffix array and LCP index.\n- Chapter 17: Learners build and query a small spatial index.\n- Chapter 18: Learners implement a persistent stack and trace tree path copying.\n- Chapter 19: Learners simulate an LSM write path and trace a B+ tree range scan.\n- Chapter 20: Learners design a safe concurrent queue workflow and present a final portfolio.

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

> Curriculum chapter count: **20** (programme requirement: 18–25). Current branch inventory: 20 authored chapters and 89 lessons (4 preserved published lessons plus 85 completed manuscripts). All 20 chapters and 89 lessons are authored in this branch.
