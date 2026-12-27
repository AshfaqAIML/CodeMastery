# Logic Building with C++ — Chapter Outline

> Course ID `LOGIC-BUILDING-CPP` · domain `computer-science` · 25 chapters · 25 lessons.
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

A comprehensive 25-unit course that transforms beginners into industry-ready problem solvers using C++. Covers mindset & syntax, core logic building, DSA patterns, advanced algorithms, dynamic programming, graph theory, greedy methods, and interview preparation — with 135+ practice problems, complexity analysis, and real-world applications.

## Target Audience

Absolute beginners and early learners in the course's domain. The material assumes little or no prior knowledge; every unfamiliar term is explained when it first appears, and every lesson builds on what came before it in simple, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Each lesson opens with why the topic matters, teaches it with worked examples and analogies, then checks understanding with exercises or self-assessment before moving on. Technical accuracy is never sacrificed for simplicity, and no jargon is used before it has been explained.

## Prerequisites

None at course level — the first chapter starts from zero. Individual lessons record their own prerequisites in their manuscripts.

## Learning Outcomes

- Understand what programming actually is (and what it isn't).
- Break down a large, confusing real-world problem into tiny, logical steps.
- Write "pseudocode" (plain-English instructions) before writing real code.
- Understand the anatomy of a basic C++ program.
- Explain how human-readable code becomes machine-executable instructions (Compilation).
- Declare and use variables, constants, and the correct data types.
- Control the flow of a program using if, else, switch, and nested conditions.
- Write for, while, and do-while loops to automate repetitive tasks.
- Use break and continue to manipulate loop execution.
- Design and write custom functions to decompose complex problems.
- Understand and apply the "Single Responsibility" rule for functions.
- Differentiate between Local and Global scope, and avoid "shadowing" bugs.

## Complete Chapter Index

### Chapter 1 — Programming Mindset & How Computers Solve Problems

- **Directory:** `chapters/01-unit-01-programming-mindset`
- **Purpose:** Develop the right mental model for programming.
- **Learning objectives:**
  - Understand what programming actually is (and what it isn't).
  - Break down a large, confusing real-world problem into tiny, logical steps.
  - Write "pseudocode" (plain-English instructions) before writing real code.
- **Lessons:**
  - 1. How Computers Think: The Algorithmic Mindset — Understand how computers process instructions and why algorithms matter.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** none (course start)
- **Expected competencies:** completing “How Computers Think: The Algorithmic Mindset” and the chapter's recorded takeaways.

### Chapter 2 — C++ Foundations for Problem Solving

- **Directory:** `chapters/02-unit-02-cpp-foundations`
- **Purpose:** Master variables, data types, input/output, and basic C++ syntax.
- **Learning objectives:**
  - Understand the anatomy of a basic C++ program.
  - Explain how human-readable code becomes machine-executable instructions (Compilation).
  - Declare and use variables, constants, and the correct data types.
- **Lessons:**
  - 1. Variables, Data Types & Input/Output — Learn how C++ stores data and how to read from and write to the console.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–1
- **Expected competencies:** completing “Variables, Data Types & Input/Output” and the chapter's recorded takeaways.

### Chapter 3 — Conditions, Loops & Core Logic Building

- **Directory:** `chapters/03-unit-03-conditions-loops`
- **Purpose:** Master if-else, switch, for/while/do-while loops.
- **Learning objectives:**
  - Control the flow of a program using if, else, switch, and nested conditions.
  - Write for, while, and do-while loops to automate repetitive tasks.
  - Use break and continue to manipulate loop execution.
- **Lessons:**
  - 1. Conditionals & Loops — Learn how programs make decisions and repeat tasks.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–2
- **Expected competencies:** completing “Conditionals & Loops” and the chapter's recorded takeaways.

### Chapter 4 — Functions, Scope, References & Modular Thinking

- **Directory:** `chapters/04-unit-04-functions`
- **Purpose:** Write reusable code blocks and understand scope.
- **Learning objectives:**
  - Design and write custom functions to decompose complex problems.
  - Understand and apply the "Single Responsibility" rule for functions.
  - Differentiate between Local and Global scope, and avoid "shadowing" bugs.
- **Lessons:**
  - 1. Functions, Parameters & Scope — Break code into reusable functions.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–3
- **Expected competencies:** completing “Functions, Parameters & Scope” and the chapter's recorded takeaways.

### Chapter 5 — Arrays, Strings & Fundamental Data Handling

- **Directory:** `chapters/05-unit-05-arrays-strings`
- **Purpose:** Work with collections of data using arrays and strings.
- **Learning objectives:**
  - Store and manage collections of data using std::vector (modern C++ arrays).
  - Traverse, search, update, and count elements in 1D and 2D collections.
  - Understand and manipulate text using std::string and ASCII values.
- **Lessons:**
  - 1. Arrays & String Manipulation — Store and process collections of data.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–4
- **Expected competencies:** completing “Arrays & String Manipulation” and the chapter's recorded takeaways.

### Chapter 6 — Problem-Solving Patterns I: Numbers, Arrays & Strings

- **Directory:** `chapters/06-unit-06-problem-solving-patterns`
- **Purpose:** Learn classic patterns: two pointers, sliding window, number theory.
- **Learning objectives:**
  - Identify and apply the Frequency Counting pattern to optimize lookups.
  - Implement the Running Sum / Prefix Sum pattern to answer range queries in $O(1)$ time.
  - Master the Two-Variable Traversal (Two Pointers) pattern to eliminate nested loops.
- **Lessons:**
  - 1. Classic Problem-Solving Patterns — Two pointers, sliding window, and number theory.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–5
- **Expected competencies:** completing “Classic Problem-Solving Patterns” and the chapter's recorded takeaways.

### Chapter 7 — Time Complexity, Space Complexity & Performance Thinking

- **Directory:** `chapters/07-unit-07-time-space-complexity`
- **Purpose:** Analyze algorithm efficiency using Big-O notation.
- **Learning objectives:**
  - Understand and calculate Time Complexity (how runtime grows with input size).
  - Understand and calculate Space Complexity (how memory usage grows with input size).
  - Differentiate between Big O (worst-case), Big Omega (best-case), and Big Theta (average-case).
- **Lessons:**
  - 1. Big-O Notation & Complexity Analysis — Learn to analyze how your code scales.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–6
- **Expected competencies:** completing “Big-O Notation & Complexity Analysis” and the chapter's recorded takeaways.

### Chapter 8 — Searching & Sorting Foundations

- **Directory:** `chapters/08-unit-08-searching-sorting`
- **Purpose:** Master binary search, merge sort, quick sort.
- **Learning objectives:**
  - Implement and analyze Linear Search and Binary Search.
  - Understand the mechanics, intuition, and trade-offs of Bubble, Selection, Insertion, Merge, and Quick Sort.
  - Explain the concept of Stability in sorting algorithms.
- **Lessons:**
  - 1. Binary Search & Sorting Algorithms — Search in O(log n) and sort in O(n log n).
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–7
- **Expected competencies:** completing “Binary Search & Sorting Algorithms” and the chapter's recorded takeaways.

### Chapter 9 — Recursion & Backtracking

- **Directory:** `chapters/09-unit-09-recursion-backtracking`
- **Purpose:** Think recursively and solve combinatorial problems.
- **Learning objectives:**
  - Understand the mechanics of recursion and the Call Stack.
  - Identify and implement Base Cases and Recursive Steps.
  - Differentiate between Tail and Non-Tail recursion.
- **Lessons:**
  - 1. Recursion & Backtracking — Master recursive thinking and explore all possibilities.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–8
- **Expected competencies:** completing “Recursion & Backtracking” and the chapter's recorded takeaways.

### Chapter 10 — Pointers, References, Dynamic Memory & C++ STL Foundations

- **Directory:** `chapters/10-unit-10-pointers-stl`
- **Purpose:** Understand pointers, dynamic allocation, and STL.
- **Learning objectives:**
  - Understand memory addresses and the difference between the Stack and the Heap.
  - Master Pointers (storing addresses) and References (aliases), and know when to use each.
  - Safely handle null states using nullptr.
- **Lessons:**
  - 1. Pointers & C++ STL — Master pointers and the Standard Template Library.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–9
- **Expected competencies:** completing “Pointers & C++ STL” and the chapter's recorded takeaways.

### Chapter 11 — STL Containers for Problem Solving

- **Directory:** `chapters/11-unit-11-stl-containers`
- **Purpose:** Master deque, priority_queue, and advanced container usage.
- **Learning objectives:**
  - Understand the internal mechanics, strengths, and weaknesses of all major STL containers.
  - Differentiate between Sequential, Adapter, and Associative containers.
  - Master the $O(1)$ vs $O(\log N)$ trade-off between unordered_ and sorted containers.
- **Lessons:**
  - 1. Advanced STL Containers — Deque and priority queue for problem solving.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–10
- **Expected competencies:** completing “Advanced STL Containers” and the chapter's recorded takeaways.

### Chapter 12 — Linked Lists

- **Directory:** `chapters/12-unit-12-linked-lists`
- **Purpose:** Singly, doubly, and circular linked lists.
- **Learning objectives:**
  - Design and implement Singly, Doubly, and Circular Linked Lists from scratch.
  - Perform core operations: Traversal, Insertion, Deletion, and Searching.
  - Master the Iterative and Recursive Reversal of a linked list.
- **Lessons:**
  - 1. Linked Lists: Operations & Patterns — Master linked list operations.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–11
- **Expected competencies:** completing “Linked Lists: Operations & Patterns” and the chapter's recorded takeaways.

### Chapter 13 — Stacks, Queues, Deques & Monotonic Structures

- **Directory:** `chapters/13-unit-13-stacks-queues`
- **Purpose:** Master LIFO/FIFO and monotonic patterns.
- **Learning objectives:**
  - Apply Stack (LIFO) and Queue (FIFO) logic to solve parsing and simulation problems.
  - Utilize a Deque to optimize sliding window problems.
  - Master the Monotonic Stack pattern to find the "Next Greater" or "Next Smaller" elements in $O(N)$ time.
- **Lessons:**
  - 1. Stacks, Queues & Monotonic Structures — LIFO, FIFO, and monotonic stack/queue patterns.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–12
- **Expected competencies:** completing “Stacks, Queues & Monotonic Structures” and the chapter's recorded takeaways.

### Chapter 14 — Hashing, Maps & Frequency-Based Problem Solving

- **Directory:** `chapters/14-unit-14-hashing`
- **Purpose:** Use hash maps for O(1) lookups and frequency counting.
- **Learning objectives:**
  - Understand the internal mechanics of Hash Tables, Hash Functions, and Collisions.
  - Master unordered_map and unordered_set for $O(1)$ average-time lookups.
  - Implement Frequency Maps to solve counting, grouping, and deduplication problems.
- **Lessons:**
  - 1. Hashing & Frequency Counting — Hash maps for O(1) lookups.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–13
- **Expected competencies:** completing “Hashing & Frequency Counting” and the chapter's recorded takeaways.

### Chapter 15 — Trees & Binary Search Trees

- **Directory:** `chapters/15-unit-15-trees-bst`
- **Purpose:** Traverse, insert, delete, and search in tree structures.
- **Learning objectives:**
  - Understand tree terminology: Root, Leaf, Parent, Child, Height, and Depth.
  - Implement a Binary Tree using recursive node structures and pointers.
  - Master the three Depth-First Search (DFS) traversals: Preorder, Inorder, and Postorder.
- **Lessons:**
  - 1. Trees & Binary Search Trees — Tree traversals and BST operations.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–14
- **Expected competencies:** completing “Trees & Binary Search Trees” and the chapter's recorded takeaways.

### Chapter 16 — Heaps, Priority Queues & Scheduling Problems

- **Directory:** `chapters/16-unit-16-heaps`
- **Purpose:** Min/max heap operations and priority-based problem solving.
- **Learning objectives:**
  - Understand the structural and mathematical properties of Min-Heaps and Max-Heaps.
  - Master the C++ std::priority_queue and customize it for complex objects.
  - Solve "Top K" problems efficiently using a heap of size $K$.
- **Lessons:**
  - 1. Heaps & Priority Queues — Heap operations for scheduling.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–15
- **Expected competencies:** completing “Heaps & Priority Queues” and the chapter's recorded takeaways.

### Chapter 17 — Graphs & Network Thinking

- **Directory:** `chapters/17-unit-17-graphs`
- **Purpose:** Represent and traverse graphs using BFS, DFS.
- **Learning objectives:**
  - Understand graph terminology: Vertices, Edges, Directed/Undirected, Weighted/Unweighted, Degrees, and Paths.
  - Represent graphs in C++ using Adjacency Matrices and Adjacency Lists.
  - Implement Breadth-First Search (BFS) and Depth-First Search (DFS) from scratch.
- **Lessons:**
  - 1. Graph Representation & Traversal — BFS, DFS, and connected components.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–16
- **Expected competencies:** completing “Graph Representation & Traversal” and the chapter's recorded takeaways.

### Chapter 18 — Advanced Graph Algorithms

- **Directory:** `chapters/18-unit-18-advanced-graphs`
- **Purpose:** Dijkstra, Bellman-Ford, MST, topological sort.
- **Learning objectives:**
  - Implement Dijkstra’s Algorithm to find the shortest path in weighted graphs.
  - Understand the intuition behind Bellman-Ford and Floyd-Warshall, and when to use them over Dijkstra.
  - Define a Minimum Spanning Tree (MST) and implement both Kruskal’s and Prim’s algorithms.
- **Lessons:**
  - 1. Advanced Graph Algorithms — Shortest paths and minimum spanning trees.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–17
- **Expected competencies:** completing “Advanced Graph Algorithms” and the chapter's recorded takeaways.

### Chapter 19 — Greedy Algorithms & Optimization Thinking

- **Directory:** `chapters/19-unit-19-greedy`
- **Purpose:** Make locally optimal choices for global optimization.
- **Learning objectives:**
  - Understand the Greedy Choice Property and Optimal Substructure.
  - Differentiate between Local Optimum and Global Optimum.
  - Identify exactly when a Greedy approach works, and when it catastrophically fails (requiring Dynamic Programming).
- **Lessons:**
  - 1. Greedy Algorithms — Greedy strategy and proof.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–18
- **Expected competencies:** completing “Greedy Algorithms” and the chapter's recorded takeaways.

### Chapter 20 — Dynamic Programming I: The Core Mental Model

- **Directory:** `chapters/20-unit-20-dp1`
- **Purpose:** Master memoization, tabulation, and classic DP patterns.
- **Learning objectives:**
  - Identify the two mandatory properties of a DP problem: Overlapping Subproblems and Optimal Substructure.
  - Transform a naive, exponential-time recursive solution into an efficient $O(N)$ solution using Memoization (Top-Down).
  - Convert a memoized recursive solution into an iterative Tabulation (Bottom-Up) solution.
- **Lessons:**
  - 1. Dynamic Programming I — DP fundamentals and classic patterns.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–19
- **Expected competencies:** completing “Dynamic Programming I” and the chapter's recorded takeaways.

### Chapter 21 — Dynamic Programming II: Advanced Patterns

- **Directory:** `chapters/21-unit-21-dp2`
- **Purpose:** 2D DP, interval DP, bitmask DP.
- **Learning objectives:**
  - Apply the 5-Step DP Framework: State $\rightarrow$ Transition $\rightarrow$ Base Case $\rightarrow$ Ordering $\rightarrow$ Answer.
  - Master the 0/1 Knapsack pattern and its variations (Subset Sum, Partition Equal Subset Sum).
  - Solve 2D Grid DP problems (Unique Paths, Minimum Path Sum).
- **Lessons:**
  - 1. Dynamic Programming II — Advanced DP patterns.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–20
- **Expected competencies:** completing “Dynamic Programming II” and the chapter's recorded takeaways.

### Chapter 22 — Advanced Problem-Solving Patterns

- **Directory:** `chapters/22-unit-22-advanced-patterns`
- **Purpose:** Suffix arrays, trie, segment tree, union-find.
- **Learning objectives:**
  - Implement Difference Arrays for $O(1)$ range updates.
  - Master 2D Prefix Sums for instant submatrix queries.
  - Apply Sweep-Line Thinking and Coordinate Compression to solve geometry and event-based problems.
- **Lessons:**
  - 1. Advanced Data Structures — Suffix arrays, trie, segment tree.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–21
- **Expected competencies:** completing “Advanced Data Structures” and the chapter's recorded takeaways.

### Chapter 23 — Real-World Algorithms & System-Like Problem Solving

- **Directory:** `chapters/23-unit-23-real-world`
- **Purpose:** Apply algorithms to scheduling, caching, recommendation.
- **Learning objectives:**
  - Translate business requirements from Food Delivery, E-Commerce, Quick Commerce, Logistics, and Social platforms into computational models.
  - Select the optimal Data Structure and Algorithm for real-world constraints (latency, scale, memory).
  - Implement system-like components: Search Autocomplete (Tries), Driver Assignment (Heaps), Order Batching (Greedy/Bin Packing), and Feed Ranking (Custom Sorting).
- **Lessons:**
  - 1. Real-World Algorithms — Industry-relevant algorithmic applications.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–22
- **Expected competencies:** completing “Real-World Algorithms” and the chapter's recorded takeaways.

### Chapter 24 — Interview Problem Solving & Competitive Coding Strategy

- **Directory:** `chapters/24-unit-24-interview`
- **Purpose:** Approach, time management, and strategies.
- **Learning objectives:**
  - Master the REACTO framework (Repeat, Examples, Approach, Code, Test, Optimize) for structured problem-solving.
  - Ask high-value clarifying questions to uncover hidden constraints and assumptions.
  - Confidently articulate a brute-force solution before optimizing it.
- **Lessons:**
  - 1. Interview Problem Solving Strategy — Crack coding interviews with strategy.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–23
- **Expected competencies:** completing “Interview Problem Solving Strategy” and the chapter's recorded takeaways.

### Chapter 25 — Capstone: Become an Industry-Ready Problem Solver

- **Directory:** `chapters/25-unit-25-capstone`
- **Purpose:** Synthesize everything into a comprehensive portfolio.
- **Learning objectives:**
  - Synthesize multiple data structures and algorithms to solve complex, multi-faceted business problems.
  - Design modular, decoupled C++ architectures that separate data models from business logic.
  - Build a personal, reusable Algorithm Toolkit for rapid problem-solving in future interviews and projects.
- **Lessons:**
  - 1. Capstone Project — Bring it all together.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–24
- **Expected competencies:** completing “Capstone Project” and the chapter's recorded takeaways.

## Course Progression Map

START
Chapter 1: Programming Mindset & How Computers Solve Problems
  ↓
Chapter 2: C++ Foundations for Problem Solving
  ↓
Chapter 3: Conditions, Loops & Core Logic Building
  ↓
Chapter 4: Functions, Scope, References & Modular Thinking
  ↓
Chapter 5: Arrays, Strings & Fundamental Data Handling
  ↓
Chapter 6: Problem-Solving Patterns I: Numbers, Arrays & Strings
  ↓
Chapter 7: Time Complexity, Space Complexity & Performance Thinking
  ↓
Chapter 8: Searching & Sorting Foundations
  ↓
Chapter 9: Recursion & Backtracking
  ↓
Chapter 10: Pointers, References, Dynamic Memory & C++ STL Foundations
  ↓
Chapter 11: STL Containers for Problem Solving
  ↓
Chapter 12: Linked Lists
  ↓
Chapter 13: Stacks, Queues, Deques & Monotonic Structures
  ↓
Chapter 14: Hashing, Maps & Frequency-Based Problem Solving
  ↓
Chapter 15: Trees & Binary Search Trees
  ↓
Chapter 16: Heaps, Priority Queues & Scheduling Problems
  ↓
Chapter 17: Graphs & Network Thinking
  ↓
Chapter 18: Advanced Graph Algorithms
  ↓
Chapter 19: Greedy Algorithms & Optimization Thinking
  ↓
Chapter 20: Dynamic Programming I: The Core Mental Model
  ↓
Chapter 21: Dynamic Programming II: Advanced Patterns
  ↓
Chapter 22: Advanced Problem-Solving Patterns
  ↓
Chapter 23: Real-World Algorithms & System-Like Problem Solving
  ↓
Chapter 24: Interview Problem Solving & Competitive Coding Strategy
  ↓
Chapter 25: Capstone: Become an Industry-Ready Problem Solver

END

## Practical Work

Worked examples, dry runs, practice problems and project work are embedded inside the lesson manuscripts themselves (the course was authored that way). Learners should type out and run every example, then attempt each exercise before reading its solution or recorded takeaways.

## Assessment Framework

Assessment is continuous and embedded: every lesson carries recorded learning objectives, key takeaways and — where the author provided them — self-assessment prompts. A chapter is mastered when a learner can explain its concepts in their own words and pass every lesson's self-check without looking back.

## Glossary Requirements

Important terminology must be explained in simple language the first time it appears. The lesson manuscripts already follow this rule (each chapter introduces and defines its own terms); future chapter generation must continue to explain every new term on first use.

## Learning Resources

- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.
- The provenance of this library is documented in `docs/COURSE_MIGRATION_MAP.md`.
- Always prefer official documentation for technical claims; never fabricate citations (see the course README's research policy).

## Scope Boundaries

This course teaches Logic Building with C++ as scoped by its recorded lessons. Related-but-different subjects live in their own courses elsewhere in the library (see the domain README at `../../README.md` and the master catalog at `docs/COURSE_CATALOG.md`) — do not duplicate their material here.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist and are non-empty;
- lesson numbering is sequential and matches this outline;
- every lesson keeps its original educational content intact (lossless policy);
- the chapter's `status` frontmatter reflects reality (`published` only when live on the website).

> Chapter count: **25** (programme limit is 25 — within limit).
