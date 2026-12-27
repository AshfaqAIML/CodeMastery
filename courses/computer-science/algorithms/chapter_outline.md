# Algorithms — Chapter Outline

> Course ID `ALGORITHMS` · domain `computer-science` · 16 chapters · 68 lessons (4 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Complexity analysis, sorting, searching, recursion, dynamic programming, and graphs. The toolkit of every serious engineer. Step-by-step recipes for solving problems. The course is designed as a complete beginner-to-competency journey: A Tour of Algorithms → Correctness and Complexity → Brute Force and Complete Search → Sorting, Properly Understood → Binary Search and Its Variants → Two Pointers and Sliding Windows → Hashing and Hash Maps → Recursion and Divide-and-Conquer → Backtracking → Greedy Algorithms → Dynamic Programming, Properly Understood → Graphs I: Representation and Traversal → Graphs II: Shortest Paths, MSTs and Ordering → String Algorithms → Practice Arena: Interview-Style Problems → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Analyse an algorithm's running time and space honestly using Big-O, and predict how it behaves on larger inputs.
- Recognise the classic algorithm families — brute force, divide-and-conquer, greedy, backtracking and dynamic programming — and choose the right one for a problem.
- Implement searching, sorting, hashing, recursion and graph algorithms correctly from scratch.
- Solve unfamiliar problems by mapping them onto known patterns and explaining the reasoning out loud.

## Complete Chapter Index

### Chapter 1 — A Tour of Algorithms

- **Directory:** `chapters/01-a-tour-of-algorithms`
- **Purpose:** Show the whole landscape before the climb: what algorithms are, how they are judged, and a preview of the four classic families the course covers.
- **Learning objectives:**
  - Define an algorithm precisely with everyday examples and list the properties every algorithm must have.
  - Read Big-O notation as a growth-rate label and rank common complexities from constant to factorial.
  - Explain what sorting algorithms do and compare the classic approaches at survey level.
  - Explain how linear and binary search differ and why the right search depends on the data.
  - …plus 2 more lesson objectives recorded in the chapter file.
- **Concepts:** what an algorithm is; Big-O notation; sorting, searching and dynamic programming previews.
- **Lessons:**
  - 1. What Is an Algorithm? *(planned)*
  - 2. Big-O Notation *(published)*
  - 3. Sorting Algorithms *(published)*
  - 4. Searching Algorithms *(published)*
  - 5. Dynamic Programming *(published)*
  - 6. Algorithms in Everyday Life *(planned)*
- **Practical work:** Learners trace three everyday algorithms (a sorting hand of cards, a phone contact search, planning errands) and classify the four published preview lessons by family.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, define an algorithm precisely with everyday examples and list the properties every algorithm must have?

### Chapter 2 — Correctness and Complexity

- **Directory:** `chapters/02-correctness-and-complexity`
- **Purpose:** Establish the discipline of algorithmic thinking: proving to yourself an algorithm is correct, and measuring its cost before optimising.
- **Learning objectives:**
  - State a loop invariant and use it to argue that a loop produces the intended result.
  - Count the operations an algorithm performs and express the result as a Big-O growth curve.
  - Measure memory use as its own complexity and explain a real time-space trade-off.
  - Time a program empirically and reconcile the measurement with its theoretical complexity.
- **Concepts:** loop invariants; correctness reasoning; counting operations; space complexity.
- **Lessons:**
  - 1. Loop Invariants and Correctness *(planned)*
  - 2. Counting Operations: Time Complexity *(planned)*
  - 3. Space Complexity and Trade-offs *(planned)*
  - 4. Timing Code: Prediction vs Reality *(planned)*
- **Practical work:** Learners write loop invariants for three textbook loops and empirically time two algorithms to verify their Big-O predictions.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (A Tour of Algorithms)
- **Expected competencies:** Can you, in your own words and without notes, state a loop invariant and use it to argue that a loop produces the intended result?

### Chapter 3 — Brute Force and Complete Search

- **Directory:** `chapters/03-brute-force-and-complete-search`
- **Purpose:** Teach the honest baseline of problem solving: try every possibility, understand its cost, and learn when it is actually the right answer.
- **Learning objectives:**
  - Write a complete-search solution and identify the input size where it becomes hopeless.
  - Generate all orderings and selections of a set, first by hand, then in code.
  - Cut away impossible branches of a brute-force search early and measure the speed-up.
  - Decide from the input size whether complete search is a legitimate solution or a trap.
- **Concepts:** exhaustive search; permutations and combinations; search trees; pruning.
- **Lessons:**
  - 1. The Power of Trying Everything *(planned)*
  - 2. Generating Permutations and Combinations *(planned)*
  - 3. Pruning the Search *(planned)*
  - 4. When Brute Force Is Enough *(planned)*
- **Practical work:** Learners generate all permutations of small inputs by hand, then implement complete-search solutions and watch the cost explode as input grows.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Correctness and Complexity)
- **Expected competencies:** Can you, in your own words and without notes, write a complete-search solution and identify the input size where it becomes hopeless?

### Chapter 4 — Sorting, Properly Understood

- **Directory:** `chapters/04-sorting-properly-understood`
- **Purpose:** Go from knowing sorts exist to understanding how they work, why they differ, and how to pick one deliberately.
- **Learning objectives:**
  - Implement insertion and selection sort and explain when simple sorts beat clever ones.
  - Implement merge sort and explain why its guaranteed cost is O(n log n).
  - Implement quick sort, trace the partition step, and explain its best and worst cases.
  - Sort with a heap and connect the heap structure to priority behaviour.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** insertion sort; merge sort; quick sort; heap sort; stability.
- **Lessons:**
  - 1. Sorting by Insertion and Selection *(planned)*
  - 2. Merge Sort: Divide and Conquer *(planned)*
  - 3. Quick Sort: Partitioning *(planned)*
  - 4. Heap Sort and the Heap Idea *(planned)*
  - 5. Stability and Choosing a Sort *(planned)*
- **Practical work:** Learners implement each classic sort, instrument them with counters, and race them on sorted, reversed and random data.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Brute Force and Complete Search)
- **Expected competencies:** Can you, in your own words and without notes, implement insertion and selection sort and explain when simple sorts beat clever ones?

### Chapter 5 — Binary Search and Its Variants

- **Directory:** `chapters/05-binary-search-and-its-variants`
- **Purpose:** Master the most underrated algorithmic idea: halving the search space, then applying the same idea to problems that are not searches at all.
- **Learning objectives:**
  - Implement binary search on a sorted array and state its exact loop invariant.
  - Adapt binary search to find the leftmost and rightmost matching element.
  - Apply binary search to a non-array problem where the answer space is sorted.
  - Diagnose infinite loops and off-by-one errors from a broken binary search.
- **Concepts:** halving; boundary searches; binary search on the answer; off-by-one bugs.
- **Lessons:**
  - 1. The Halving Trick: Binary Search *(planned)*
  - 2. Boundary Searches: First and Last Position *(planned)*
  - 3. Binary Search on the Answer *(planned)*
  - 4. Common Binary Search Bugs *(planned)*
- **Practical work:** Learners implement binary search three times from scratch, deliberately break it with off-by-one errors, then fix boundary variants.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Sorting, Properly Understood)
- **Expected competencies:** Can you, in your own words and without notes, implement binary search on a sorted array and state its exact loop invariant?

### Chapter 6 — Two Pointers and Sliding Windows

- **Directory:** `chapters/06-two-pointers-and-sliding-windows`
- **Purpose:** Teach the linear-scan patterns that replace nested loops, using order in the data to avoid redundant work.
- **Learning objectives:**
  - Solve pair-sum and merge problems with two moving indices instead of nested loops.
  - Maintain a window over an array and update its state incrementally as it slides.
  - Choose between fixed-size and grow-shrink windows and implement both.
  - Solve the longest-substring and min-window families of problems end to end.
- **Concepts:** two pointers; sliding window; invariants on ranges; merging sequences.
- **Lessons:**
  - 1. The Two-Pointer Pattern *(planned)*
  - 2. Sliding Window Fundamentals *(planned)*
  - 3. Fixed versus Dynamic Windows *(planned)*
  - 4. Classic Window Problems *(planned)*
- **Practical work:** Learners rewrite four nested-loop solutions as single-pass two-pointer or window solutions and verify identical outputs.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Binary Search and Its Variants)
- **Expected competencies:** Can you, in your own words and without notes, solve pair-sum and merge problems with two moving indices instead of nested loops?

### Chapter 7 — Hashing and Hash Maps

- **Directory:** `chapters/07-hashing-and-hash-maps`
- **Purpose:** Explain the structure behind instant lookups: what hash functions do, what breaks them, and how to use them well.
- **Learning objectives:**
  - Build a working hash table with a simple hash function and explain what it buys you.
  - Handle hash collisions with chaining and open addressing, and compare their trade-offs.
  - Choose hash sets and hash maps to detect duplicates and count frequencies in real problems.
  - Design hashable keys for composite data and recognise keys that silently break lookups.
- **Concepts:** hash functions; collisions; chaining and probing; load factor; key design.
- **Lessons:**
  - 1. Hash Tables by Hand *(planned)*
  - 2. Collisions and Resolution Strategies *(planned)*
  - 3. Sets and Maps in Practice *(planned)*
  - 4. Designing Good Keys *(planned)*
- **Practical work:** Learners build a tiny hash table with their own hash function, break it with bad keys, then fix the hash and re-measure.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Two Pointers and Sliding Windows)
- **Expected competencies:** Can you, in your own words and without notes, build a working hash table with a simple hash function and explain what it buys you?

### Chapter 8 — Recursion and Divide-and-Conquer

- **Directory:** `chapters/08-recursion-and-divide-and-conquer`
- **Purpose:** Build the mental model of self-referential problem solving that underpins merges, quick sorts, tree walks and dynamic programming.
- **Learning objectives:**
  - Write simple recursive routines and identify the base case that stops them.
  - Trace a recursive call on paper, drawing the stack at every step, and diagnose stack overflow.
  - Decompose a problem into smaller self-similar subproblems and combine their results.
  - Convert a recursive routine to a loop or explicit stack and know when each form is clearer.
- **Concepts:** base cases; the call stack; divide-and-conquer; recursion to iteration.
- **Lessons:**
  - 1. Recursion: A Function That Calls Itself *(planned)*
  - 2. The Call Stack, Visualised *(planned)*
  - 3. Divide-and-Conquer Strategy *(planned)*
  - 4. Turning Recursion into Iteration *(planned)*
- **Practical work:** Learners trace recursion on paper with call-stack diagrams, then convert one recursive routine to an iterative one.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Hashing and Hash Maps)
- **Expected competencies:** Can you, in your own words and without notes, write simple recursive routines and identify the base case that stops them?

### Chapter 9 — Backtracking

- **Directory:** `chapters/09-backtracking`
- **Purpose:** Teach systematic trial-and-error: build a candidate solution piece by piece, undo mistakes, and prune hopeless paths early.
- **Learning objectives:**
  - Explain the backtracking template and apply it to a small decision tree by hand.
  - Solve N-Queens and grid-path puzzles with backtracking and a clear constraint check.
  - Generate all subsets and permutations with backtracking and compare them to complete search.
  - Add early-exit pruning to a backtracking solution and quantify how much work it saves.
- **Concepts:** candidate building; undo (backtrack); constraint checks; pruning.
- **Lessons:**
  - 1. Explore, Undo, Explore Again *(planned)*
  - 2. N-Queens and Grid Paths *(planned)*
  - 3. Subsets, Permutations and Combinations *(planned)*
  - 4. Pruning in Backtracking *(planned)*
- **Practical work:** Learners solve N-Queens on paper first with the undo discipline, then implement it and count explored states with and without pruning.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Recursion and Divide-and-Conquer)
- **Expected competencies:** Can you, in your own words and without notes, explain the backtracking template and apply it to a small decision tree by hand?

### Chapter 10 — Greedy Algorithms

- **Directory:** `chapters/10-greedy-algorithms`
- **Purpose:** Show when taking the locally best choice at every step provably works — and, just as importantly, when it silently fails.
- **Learning objectives:**
  - Explain the greedy strategy with coin and scheduling examples and state when it can apply.
  - Prove a greedy algorithm correct with a simple exchange argument in plain language.
  - Implement interval scheduling and explain the Huffman coding greedy at conceptual level.
  - Construct inputs where an appealing greedy strategy gives the wrong answer, and detect that risk.
- **Concepts:** greedy choice property; exchange arguments; interval scheduling; greedy failure cases.
- **Lessons:**
  - 1. Take the Best Now: The Greedy Idea *(planned)*
  - 2. Arguing Greedy Is Correct: Exchange Arguments *(planned)*
  - 3. Interval Scheduling and Huffman Coding *(planned)*
  - 4. When Greedy Fails *(planned)*
- **Practical work:** Learners implement two greedy classics, prove correctness with an exchange argument, and collect a gallery of greedy failures.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Backtracking)
- **Expected competencies:** Can you, in your own words and without notes, explain the greedy strategy with coin and scheduling examples and state when it can apply?

### Chapter 11 — Dynamic Programming, Properly Understood

- **Directory:** `chapters/11-dynamic-programming-properly-understood`
- **Purpose:** Turn the published Dynamic Programming preview into working skill: recognise overlapping subproblems, memoise, then tabulate.
- **Learning objectives:**
  - Identify when a recursive solution repeats work by drawing its call tree.
  - Convert a slow recursion into a fast one with a memo and state what the memo keys mean.
  - Rebuild a memoized solution as a bottom-up table with a clear fill order.
  - Solve the 0/1 knapsack problem and adapt it to subset-sum and partition variants.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** overlapping subproblems; memoization; tabulation; knapsack; longest common subsequence.
- **Lessons:**
  - 1. Overlapping Subproblems *(planned)*
  - 2. Memoization: Remember Your Work *(planned)*
  - 3. Tabulation: Bottom-Up Thinking *(planned)*
  - 4. Knapsack and Its Family *(planned)*
  - 5. Longest Common Subsequence and Edit Distance *(planned)*
- **Practical work:** Learners solve the same three problems twice — top-down then bottom-up — and draw the subproblem table by hand each time.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Greedy Algorithms)
- **Expected competencies:** Can you, in your own words and without notes, identify when a recursive solution repeats work by drawing its call tree?

### Chapter 12 — Graphs I: Representation and Traversal

- **Directory:** `chapters/12-graphs-i-representation-and-traversal`
- **Purpose:** Open the world of connected data: what graphs are, how to store them, and the two traversals that power most graph algorithms.
- **Learning objectives:**
  - Define vertices, edges, and directed versus weighted graphs with everyday examples.
  - Choose between adjacency lists and adjacency matrices for a given problem and justify it.
  - Implement BFS, explain the queue invariant, and use it for shortest paths in unweighted graphs.
  - Implement DFS, explain the stack/recursion duality, and use it for cycle detection.
  - …plus 1 more lesson objectives recorded in the chapter file.
- **Concepts:** graph vocabulary; adjacency list vs matrix; breadth-first search; depth-first search; connected components.
- **Lessons:**
  - 1. What Is a Graph? *(planned)*
  - 2. Representing Graphs in Code *(planned)*
  - 3. Breadth-First Search *(planned)*
  - 4. Depth-First Search *(planned)*
  - 5. Connected Components and Applications *(planned)*
- **Practical work:** Learners represent a real social network as a graph both ways, then run BFS and DFS by hand before coding them.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Dynamic Programming, Properly Understood)
- **Expected competencies:** Can you, in your own words and without notes, define vertices, edges, and directed versus weighted graphs with everyday examples?

### Chapter 13 — Graphs II: Shortest Paths, MSTs and Ordering

- **Directory:** `chapters/13-graphs-ii-shortest-paths-msts-and-ordering`
- **Purpose:** Complete the graph toolkit with weighted-edge algorithms and the ordering idea behind build systems and course schedules.
- **Learning objectives:**
  - Implement Dijkstra's algorithm with a priority queue and explain its greedy invariant.
  - Detect negative cycles with Bellman-Ford and explain why Dijkstra fails on them.
  - Build a minimum spanning tree both ways and connect the result to network design.
  - Order tasks with dependencies using DFS or Kahn's algorithm and detect cycles.
- **Concepts:** Dijkstra; Bellman-Ford and negative edges; minimum spanning trees; topological sort.
- **Lessons:**
  - 1. Dijkstra's Algorithm *(planned)*
  - 2. Negative Edges and Bellman-Ford *(planned)*
  - 3. Minimum Spanning Trees: Kruskal and Prim *(planned)*
  - 4. Topological Sort *(planned)*
- **Practical work:** Learners run Dijkstra and Kruskal by hand on weighted maps, then implement them and check against their hand traces.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 12 (Graphs I: Representation and Traversal)
- **Expected competencies:** Can you, in your own words and without notes, implement Dijkstra's algorithm with a priority queue and explain its greedy invariant?

### Chapter 14 — String Algorithms

- **Directory:** `chapters/14-string-algorithms`
- **Purpose:** Introduce the specialized techniques for text: matching patterns, prefix tables, and prefix trees.
- **Learning objectives:**
  - Treat text as data and count the cost of the obvious ways to search it.
  - Implement naive substring search and measure exactly why it is slow on bad inputs.
  - Build and use the KMP prefix table to match patterns in linear time.
  - Store strings in a trie and answer prefix queries a hash table cannot.
- **Concepts:** pattern matching; KMP and prefix tables; tries; string hashing.
- **Lessons:**
  - 1. Strings as Algorithmic Objects *(planned)*
  - 2. Naive Matching and Its Cost *(planned)*
  - 3. KMP: Never Go Backwards *(planned)*
  - 4. Prefix Trees (Tries) *(planned)*
- **Practical work:** Learners implement naive matching, then KMP on the same input, and build a small trie used as a search autocomplete.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 13 (Graphs II: Shortest Paths, MSTs and Ordering)
- **Expected competencies:** Can you, in your own words and without notes, treat text as data and count the cost of the obvious ways to search it?

### Chapter 15 — Practice Arena: Interview-Style Problems

- **Directory:** `chapters/15-practice-arena-interview-style-problems`
- **Purpose:** Convert knowledge into speed: recognising patterns, timeboxing attempts, and debugging a wrong answer under pressure.
- **Learning objectives:**
  - Read a fresh problem and name the likely technique with evidence before writing code.
  - Attempt problems within a fixed time budget and record what blocked progress.
  - Locate a wrong answer by shrinking the failing input to the smallest case.
  - Express a solution with good names, structure and a stated complexity.
- **Concepts:** pattern spotting; timeboxing; debugging wrong answers; clean solution code.
- **Lessons:**
  - 1. Spotting the Pattern *(planned)*
  - 2. Timeboxed Practice Rounds *(planned)*
  - 3. Debugging a Wrong Answer *(planned)*
  - 4. Writing Solutions a Reviewer Can Read *(planned)*
- **Practical work:** Learners solve timed sets, write a one-paragraph approach before coding, and review each other's solutions against a clarity rubric.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 14 (String Algorithms)
- **Expected competencies:** Can you, in your own words and without notes, read a fresh problem and name the likely technique with evidence before writing code?

### Chapter 16 — Final Assessment and Next Steps

- **Directory:** `chapters/16-final-assessment-and-next-steps`
- **Purpose:** Consolidate the whole course with a sampled assessment over every chapter and point the learner at the next specialisations.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and identify the weakest areas.
  - Pass a consolidated assessment that samples problems from every chapter of the course.
  - Choose an informed next topic — competitive programming, interview prep or advanced theory — with reasons.
- **Concepts:** consolidated assessment; self-assessment; learning path planning.
- **Lessons:**
  - 1. Course-Wide Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Algorithms Take You Next *(planned)*
- **Practical work:** Learners complete the course-wide assessment, grade themselves honestly, and draft their next-steps plan.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 15 (Practice Arena: Interview-Style Problems)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and identify the weakest areas?

## Course Progression Map

```text
START
  ↓ 1. A Tour of Algorithms
  ↓ 2. Correctness and Complexity
  ↓ 3. Brute Force and Complete Search
  ↓ 4. Sorting, Properly Understood
  ↓ 5. Binary Search and Its Variants
  ↓ 6. Two Pointers and Sliding Windows
  ↓ 7. Hashing and Hash Maps
  ↓ 8. Recursion and Divide-and-Conquer
  ↓ 9. Backtracking
  ↓ 10. Greedy Algorithms
  ↓ 11. Dynamic Programming, Properly Understood
  ↓ 12. Graphs I: Representation and Traversal
  ↓ 13. Graphs II: Shortest Paths, MSTs and Ordering
  ↓ 14. String Algorithms
  ↓ 15. Practice Arena: Interview-Style Problems
  ↓ 16. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners trace three everyday algorithms (a sorting hand of cards, a phone contact search, planning errands) and classify the four published preview lessons by family.
- Chapter 2: Learners write loop invariants for three textbook loops and empirically time two algorithms to verify their Big-O predictions.
- Chapter 3: Learners generate all permutations of small inputs by hand, then implement complete-search solutions and watch the cost explode as input grows.
- Chapter 4: Learners implement each classic sort, instrument them with counters, and race them on sorted, reversed and random data.
- Chapter 5: Learners implement binary search three times from scratch, deliberately break it with off-by-one errors, then fix boundary variants.
- Chapter 6: Learners rewrite four nested-loop solutions as single-pass two-pointer or window solutions and verify identical outputs.
- Chapter 7: Learners build a tiny hash table with their own hash function, break it with bad keys, then fix the hash and re-measure.
- Chapter 8: Learners trace recursion on paper with call-stack diagrams, then convert one recursive routine to an iterative one.
- Chapter 9: Learners solve N-Queens on paper first with the undo discipline, then implement it and count explored states with and without pruning.
- Chapter 10: Learners implement two greedy classics, prove correctness with an exchange argument, and collect a gallery of greedy failures.
- Chapter 11: Learners solve the same three problems twice — top-down then bottom-up — and draw the subproblem table by hand each time.
- Chapter 12: Learners represent a real social network as a graph both ways, then run BFS and DFS by hand before coding them.
- Chapter 13: Learners run Dijkstra and Kruskal by hand on weighted maps, then implement them and check against their hand traces.
- Chapter 14: Learners implement naive matching, then KMP on the same input, and build a small trie used as a search autocomplete.
- Chapter 15: Learners solve timed sets, write a one-paragraph approach before coding, and review each other's solutions against a clarity rubric.
- Chapter 16: Learners complete the course-wide assessment, grade themselves honestly, and draft their next-steps plan.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Algorithms terminology (for example: what an algorithm is, Big-O notation, sorting, searching and dynamic programming previews, loop invariants, correctness reasoning, counting operations, space complexity, exhaustive search) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Introduction to Algorithms (CLRS, 4th edition), MIT Press — the canonical reference text.
- Algorithms, 4th edition, by Sedgewick and Wayne (algs4.cs.princeton.edu) — code-first companion material.
- Problem Sets and lecture notes from MIT OpenCourseWare 6.006 Introduction to Algorithms (ocw.mit.edu).
- The Algorithms course manuscripts in this repository's computer-science domain for worked examples.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches algorithm TECHNIQUES (how to solve problems). The Data Structures course teaches the STRUCTURES used to organise data; this course references it where a structure appears.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **16** (programme limit is 25 — within limit).
