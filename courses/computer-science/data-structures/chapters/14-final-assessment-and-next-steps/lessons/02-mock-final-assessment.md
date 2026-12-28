---
lesson_id: DATA-STRUCTURES-CH14-L02
title: "Mock Final Assessment"
chapter_id: DATA-STRUCTURES-CH14
course_id: DATA-STRUCTURES
status: completed
order: 2
---

# Mock Final Assessment

## Why this matters

A musician preparing for a performance does not only read about music. They perform a complete practice run, notice where they hesitate and make adjustments. A **mock assessment** is a practice examination that resembles the real assessment but is used for learning, not as a final judgement.

This mock final samples the complete Data Structures course. It checks concepts, tracing, complexity, implementation reasoning and structure selection. Attempt the questions before reading the answer guidance.

## Learning objectives

- Answer questions across all major data structures.
- Trace operations and identify incorrect reasoning.
- Analyse time and space complexity.
- Choose structures for practical workloads.
- Use a transparent marking scheme to identify revision priorities.

![A mock examination becomes useful when learners mark their work, identify topic weaknesses and revise those areas.](./02-mock-exam-review-cycle.svg)

## Assessment instructions

- Suggested time: 75 minutes.
- Total: 30 questions, 60 marks.
- Questions 1–20: 2 marks each.
- Questions 21–30: 2 marks each.
- Attempt without notes or internet access.
- Show working for tracing and complexity questions.
- Suggested readiness threshold: 42/60 (70%), provided there is no major weakness in a core area.

This is a practice benchmark, not a certified examination. A score alone cannot prove mastery. Review the category breakdown and your working.

## Section A — Concepts and foundations

**1.** What is a data structure? Give one example and explain what it helps organise.

**2.** An algorithm performs one operation for every item in an input of n items. What is its time complexity? Explain briefly.

**3.** Why can a dynamic array append be amortised O(1) even though a resize operation is O(n)?

**4.** Which is generally faster for accessing the element at index 500, an array or a singly linked list? Why?

**5.** State the ordering rule followed by a stack and name one practical use.

**6.** State the ordering rule followed by a queue and name one practical use.

**7.** What is a hash collision? Name one collision-resolution method.

**8.** What does a hash table's load factor measure?

**9.** What is the difference between a binary tree and a binary search tree?

**10.** What is the heap property in a min-heap?

## Section B — Trace the structure

**11.** A stack receives push(4), push(7), push(9), pop(). What value is returned and what remains, from bottom to top?

**12.** A queue receives enqueue(A), enqueue(B), enqueue(C), dequeue(). What is returned and what remains at the front?

**13.** An array is [3, 6, 9, 12]. Insert 7 at index 2. What is the resulting array, and which elements shift?

**14.** In a singly linked list A → B → C → D, remove node C when you have a reference to its predecessor. Which link changes?

**15.** A BST contains 8 as root, 4 as left child and 12 as right child. Where does 10 belong?

**16.** A min-heap contains [2, 5, 4, 9, 7]. After extracting the minimum and restoring the heap, what is one valid resulting heap array?

**17.** In an unweighted graph, which traversal can find a shortest path in number of edges from a start vertex: BFS or DFS? Why?

**18.** A trie stores "car", "cart" and "cat". Which shared prefix nodes can be reused by all three words?

**19.** A Bloom filter says an item is definitely absent. What can you conclude? What if it says possibly present?

**20.** In union-find, what does find(x) identify?

## Section C — Complexity and design

**21.** Give the typical time complexity of indexed array access, linked-list search and hash-map lookup. State one important qualification about hash maps.

**22.** Why is building a binary heap from an array possible in O(n), rather than necessarily O(n log n)?

**23.** Compare an adjacency list and adjacency matrix for a sparse graph. Which usually uses less space, and why?

**24.** A service repeatedly needs the most urgent task. Which structure is a natural fit, and what operation retrieves the next task?

**25.** A text editor needs fast membership checks for a large set of exact identifiers. Which structure is a reasonable default, and what is its average expected lookup cost?

## Section D — Applied reasoning

**26.** You need to process customers in the order they arrive. Choose a structure and explain why a stack is a poor fit.

**27.** You need to autocomplete words by prefix. Choose a structure and explain what it stores along shared prefixes.

**28.** A hash map becomes slow because many keys collide. Explain one cause and one possible response.

**29.** You have implemented a custom dynamic array. Name two boundary cases you should test and explain why.

**30.** A benchmark says your custom hash map is slower than Python's dict. Give two plausible reasons and one conclusion you should not draw.

## Answer guidance and marking key

Award up to 2 marks per question:
- 2 marks: correct answer with the essential reasoning.
- 1 mark: partly correct or correct result without a necessary explanation.
- 0 marks: incorrect, missing or unsupported answer.

Suggested answers:

1. A way of organising data and the operations supported on it; for example, a queue organises waiting work in arrival order.
2. O(n), because work grows in proportion to the number of input items.
3. Most appends write one item; occasional copying is spread over many appends under geometric growth.
4. Array, because index arithmetic gives direct access; a linked list must follow links one by one.
5. Last in, first out (LIFO); examples include undo history or function-call tracking.
6. First in, first out (FIFO); examples include a print queue or customer line.
7. Different keys map to the same bucket; separate chaining or probing can resolve it.
8. Number of stored entries divided by number of buckets.
9. A binary tree has at most two children per node; a BST additionally maintains an ordering rule for keys.
10. Each parent key is no greater than its children, so a minimum is at the root.
11. 9 is returned; 4, 7 remain from bottom to top.
12. A is returned; B is at the front, followed by C.
13. [3, 6, 7, 9, 12]; 9 and 12 shift one position right.
14. Change B.next from C to D.
15. As the left child of 12, because 10 is greater than 8 and less than 12.
16. The resulting array for this sift-down is [4, 5, 7, 9]: move the final item (7) to the root, then swap it with the smaller child (4).
17. BFS, because it explores vertices in increasing number of edges from the start in an unweighted graph.
18. The prefix "ca" can be shared; the branches for r and t then distinguish the words. The path for "car" is also a prefix of "cart".
19. Definitely absent means it is not in the set, assuming a correctly maintained filter. Possibly present may be a false positive; verify against the original data.
20. The representative/root of the set containing x, used to determine connectivity or set membership.
21. Array index O(1), linked-list search O(n), hash-map lookup expected O(1) with good hashing and controlled load; worst case can be O(n).
22. Most nodes are near the leaves and require little sift-down work; the sum of work over all levels is linear.
23. Adjacency list usually uses O(V + E) space; a matrix uses O(V²), so lists are typically smaller when E is much less than V².
24. A priority queue, commonly implemented with a heap; extract the minimum or maximum according to priority convention.
25. A hash set; average expected membership lookup is O(1), with worst-case O(n).
26. A queue, because arrival order is FIFO. A stack reverses the order by serving the most recent arrival first.
27. A trie; shared prefix characters are represented by shared paths from the root.
28. Poor hash distribution or adversarial keys can create long chains/clusters. Improve the hash strategy, resize appropriately or use a robust implementation; analyse key behaviour.
29. Empty pop/access, first append, resize boundary, invalid index or repeated growth. These reveal off-by-one errors and broken invariants.
30. The built-in dict is highly optimised and implemented at a lower level; the custom map may have Python-level loops and per-bucket lists. Do not conclude that hash maps are a poor data structure or that every hash map is slow.

## Interpret your result

| Score | Interpretation | Recommended action |
|---:|---|---|
| 54–60 | Strong course-wide performance | Review any missed question, then proceed to Algorithms foundations. |
| 48–53 | Good working foundation | Revisit missed topics and complete one implementation task. |
| 42–47 | Provisional readiness | Focus revision on weak categories before progressing. |
| 30–41 | Important gaps remain | Revisit the relevant chapters and retake a fresh practice set. |
| 0–29 | Rebuild the foundations | Work through early chapters again in small sections, then reassess. |

Even with a score above 42, do not proceed on score alone if you cannot explain arrays, linked lists, stacks, queues, hashing, trees, heaps and graph traversal. Conversely, one difficult question does not mean you have failed the whole course; use the topic breakdown to guide practice.

## Practical exercise

Complete the assessment under the suggested time limit. Then create a table with:
- Question number.
- Your answer.
- Marks earned.
- Topic.
- Why the answer was wrong or incomplete, if applicable.
- The lesson or exercise you will revisit.

Choose the two weakest topics and complete a fresh problem for each without copying the answer key.

## Common mistakes

- Reading the answer key before attempting the questions.
- Memorising complexity labels without understanding the operation.
- Ignoring assumptions such as sparse graphs or expected hash distribution.
- Giving a correct multiple-choice-style answer without explaining why.
- Treating the suggested threshold as a guarantee of job readiness.
- Retaking the same questions repeatedly from memory rather than solving new examples.

## Summary

A mock final gives you a broad sample of the course and exposes gaps before you move on. The 30 questions test definitions, tracing, complexity, design and practical reasoning. Use the marking guide to find patterns in your mistakes, then practise the underlying skill. The score is a guide, not a substitute for demonstrated ability.

## Key terminology

- **Mock assessment:** a practice examination used to prepare and diagnose gaps.
- **Marking rubric:** rules for awarding marks consistently.
- **Short-answer reasoning:** a response that gives both a result and the reason behind it.
- **Readiness threshold:** a suggested score used as one signal, not an absolute guarantee.
- **False positive:** a membership structure reports “possibly present” for an item that is actually absent.
- **Sparse graph:** a graph with relatively few edges compared with the number of possible edges.

## Knowledge assessment

1. Why should you attempt the mock before reading the answer key?
2. What does a 70% threshold mean in this lesson, and what does it not mean?
3. Why can a hash map have O(n) worst-case lookup?
4. Why is BFS appropriate for shortest paths in an unweighted graph?
5. What is the difference between a Bloom filter's “definitely absent” and “possibly present” answers?
6. Name four different skill categories sampled by this examination.
7. What should you do after finding repeated mistakes in one topic?
8. Why is the built-in dict benchmark comparison not proof that hash maps are a poor choice?

## Further reading

- Python data structures: https://docs.python.org/3/tutorial/datastructures.html
- Open Data Structures: https://opendatastructures.org/
- MIT OpenCourseWare: https://ocw.mit.edu/
