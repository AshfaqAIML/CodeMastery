---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH05-L04
title: "Data Structures: Arrays, Lists, Stacks, Queues, Hashes, Trees, and Graphs"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH05
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 32
order: 4
tags: "data-structures,array,linked-list,stack,queue,hash-table,tree,graph,complexity,operations,trade-offs"
original_slug: "data-structures-overview"
---

**Summary.** Part 18 taught you to measure algorithms. This part meets their partners: data structures — the ways data is organized in memory. The same operation can be instant or impossibly slow depending purely on organization. We survey the seven foundational structures — what problem each solves, how it works, what it costs, and where it is used — preparing you for the dedicated DSA course that follows this subject.
**Prerequisites.** label: Part 9 — memory addresses; subjectSlug: computer-science-foundations; tutorialSlug: memory-hierarchy-addresses-stack-heap-virtual; label: Part 16 — searching, sorting, recursion; subjectSlug: computer-science-foundations; tutorialSlug: algorithms-searching-sorting-recursion; label: Part 18 — Big O notation; subjectSlug: computer-science-foundations; tutorialSlug: time-space-complexity-big-o-notation

**Learning objectives.** By the end of this lesson you should be able to:
- Why data organization determines speed
- Arrays and linked lists — the two ways to hold a sequence
- Stacks and queues — the two ways to order processing
- Hash tables — near-instant lookup by key
- Trees — hierarchy and O(log n) search
- Graphs — connecting anything to anything
- How to choose the right structure

---

# Data Structures: Arrays, Lists, Stacks, Queues, Hashes, Trees, and Graphs

## 19.1 What Is a Data Structure?

**Data structure:** A specific way of organizing data in memory so that certain operations become fast and efficient.

Here is the core insight of this entire part:

> important: Key idea: Data has no single "correct" organization. The best structure depends on what you do most: look things up by position? by key? add to the front? process in order? Each structure is a bet that some operations matter more than others.

Think back to Part 16: binary search was dramatically faster than linear search — but only because the data was *organized* (sorted). Data structures are that principle turned into reusable, named tools.

Our tour, in order of appearance in most programs:

```text
Arrays        → contiguous boxes, instant by position
Linked lists  → chained nodes, instant at the ends
Stacks        → last in, first out
Queues        → first in, first out
Hash tables   → instant by key
Trees         → organized hierarchy, fast search
Graphs        → anything connected to anything
```

## 19.2 Arrays: Boxes in a Row

The **array** is the most fundamental structure: items stored in consecutive memory locations, side by side, each reachable by its position number (its **index**, starting at 0).

```text
Index:    0     1     2     3     4
        ┌─────┬─────┬─────┬─────┬─────┐
        │ "a" │ "b" │ "c" │ "d" │ "e" │
        └─────┴─────┴─────┴─────┴─────┘
```

> analogy: Real-World Analogy An array is a row of numbered lockers. If someone says "open locker 4," you walk straight to it — no searching. But inserting a new locker in the middle of the row means shifting every locker after it down one space.

**Core operations and costs:**

- Read by index: O(1) — the address is calculated directly.
- Search for a value: O(n) — check items one by one (unless sorted, then binary search: O(log n)).
- Insert/delete in the middle: O(n) — everything after must shift.
- Add at the end: usually O(1) — append, with occasional resizing behind the scenes.

**Strengths:** instant access by position, memory efficiency, simplicity. **Weaknesses:** slow inserts and deletes in the middle; fixed size in low-level languages unless resized.

**Used for:** nearly everything — lists of items, image pixels (Part 6), lookup tables, the internals of almost every other structure.

## 19.3 Linked Lists: The Scavenger Hunt

The **linked list** stores items in separate **nodes** scattered through memory. Each node holds two things: the data, and the memory address of the next node.

```text
head
 │
 ↓
┌──────┬─────┐    ┌──────┬─────┐    ┌──────┬──────┐
│ "a"  │  ───┼──→ │ "b"  │  ───┼──→ │ "c"  │ null │
└──────┴─────┘    └──────┴─────┘    └──────┴──────┘
```

The chain starts at a special pointer called the **head**. The last node points nowhere (`null`), marking the end.

> analogy: Real-World Analogy A linked list is a scavenger hunt. The first clue tells you where the second clue is; the second tells you where the third is. You can add a new clue anywhere just by redirecting one pointer — but to reach clue number 5, you must follow the chain from the start.

**Core operations and costs:**

- Access by index: O(n) — follow the chain from the head.
- Insert/delete at the head: O(1) — redirect one pointer.
- Insert/delete elsewhere: O(n) to find the spot, then O(1) to relink.

*Array vs linked list*
| Operation | Array | Linked list |
|---|---|---|
| Read item #k | O(1) ✓ | O(n) |
| Insert at front | O(n) | O(1) ✓ |
| Delete in middle | O(n) | O(n) find + O(1) unlink |
| Memory layout | Contiguous | Scattered |

**Used for:** situations with heavy insert/delete at the ends, building blocks of other structures (queues, trees, graphs), and — a famous exam favorite — interview problems.

## 19.4 Stacks: Last In, First Out

**Stack:** A structure where items are added and removed from the same end — the top. The last item added is the first removed: **LIFO** (Last In, First Out).

```text
        push →   ┌─────┐
                 │  c  │  ← top (first to leave)
                 ├─────┤
                 │  b  │
                 ├─────┤
                 │  a  │
                 └─────┘
        pop  ←   removes "c" first
```

**Operations** — all O(1):

- push — place an item on top
- pop — remove the top item
- peek — look at the top without removing

> analogy: Real-World Analogy A stack of plates. You add plates on top and take them from the top. The plate placed last is the one used first.

You already know the most important stack in computing: Part 9's **call stack**, where pending function calls wait, and Part 16's recursion, which depends on it. Other everyday uses: the browser *back* button (pages popped in reverse visit order), undo in editors, and checking matching parentheses in code.

> info: Naming note: The data structure "stack" and the memory region "the stack" (Part 9) share a name because the memory region works exactly like the structure — pushing and popping function frames. Same idea, two layers.

## 19.5 Queues: First In, First Out

**Queue:** A structure where items enter at the back and leave from the front. The first item added is the first removed: **FIFO** (First In, First Out).

```text
enqueue →  [ d | c | b | a ]  → dequeue
           back               front
           (newest)           (oldest leaves first)
```

**Operations** — O(1) for both:

- enqueue — add to the back
- dequeue — remove from the front

> analogy: Real-World Analogy A line at a ticket counter. The first person to arrive is the first served. Nobody cuts in.

Queues run the computing world quietly:

- A printer processes documents in the order they arrived.
- An operating system schedules tasks waiting for the CPU.
- Web servers hold incoming requests in queues when they arrive faster than they can be handled — a pattern that scales up into the message queues of distributed systems (Part 32).

## 19.6 Hash Tables: Instant Lookup by Key

Now the structure that most deserves the word "magical." Problem: you have thousands of items and want to find one by a **key** — a username, a product ID, a word. Searching an array is O(n). Can we do better?

**Hash table:** A structure that stores key–value pairs and can find a value from its key in (on average) O(1) time, using a **hash function**.

**Hash function:** A function that converts a key into a number — a position in an internal array (a "bucket"). The same key always produces the same number.

```text
store("amina", 555-0142)

key "amina"  →  hash function  →  bucket 3

buckets:   [0]      [1]      [2]      [3]          [4]
                                 │
                          "amina": 555-0142

Later:  look up "amina" → hash → bucket 3 → found, one step.
```

> analogy: Real-World Analogy A coatroom with a clever attendant. When you hand over your coat, the attendant computes a hook number from your ticket and hangs it there. When you return the ticket, they compute the same hook number and grab the coat instantly — no searching through every coat.

One wrinkle: two keys can hash to the same bucket. This is a **collision**, and hash tables handle it with well-known techniques (chaining several items in one bucket, or probing for the next free bucket). With a good hash function and enough buckets, collisions stay rare, and lookups stay near O(1). In the worst case — everything colliding — a hash table degrades to O(n). Good designs make that vanishingly unlikely.

**Used for:** dictionaries/maps in every language (Python's `dict`, JavaScript's objects), database indexes, caches, counting word frequencies (Part 17's example), and detecting duplicates.

## 19.7 Trees: Organized Hierarchy

**Tree:** A structure of connected nodes arranged in levels: one **root** at the top, each node pointing to child nodes below it, and **leaves** at the bottom with no children.

```text
              [50]            ← root
             /    \
          [30]    [70]
          /  \    /  \
       [20] [40][60] [80]    ← leaves
```

The most important variant is the **binary search tree**: every node holds a value, smaller values go to its left, larger values to its right. Sound familiar? Searching it is binary search (Part 16) brought to life — at each node, throw away half the remaining possibilities:

```text
Find 60:
[50] → 60 is larger → go right
[70] → 60 is smaller → go left
[60] → found.   Three steps.
```

On a **balanced** tree — one whose levels stay even — search, insert, and delete are all **O(log n)**. If items arrive already sorted and the tree is allowed to lean into a chain, it degrades to O(n); self-balancing variants exist to prevent exactly that (studied in DSA).

> analogy: Real-World Analogy A family tree or an organization chart: one ancestor at the top, branches below, each person connected to their direct descendants. Trees are how computers represent anything hierarchical.

**Used for:** file systems (folders inside folders), web page structure (elements inside elements), database indexes (B-trees), decision logic, and expression evaluation.

## 19.8 Graphs: Anything Connected to Anything

**Graph:** A structure of **nodes** (items) connected by **edges** (relationships). Unlike trees, any node can connect to any other, and connections can form loops.

```text
   (A)────(B)
    │  ╲    │
    │    ╲  │
   (C)────(D)────(E)
```

Two useful refinements:

- Directed edges have a direction (A follows B, but B may not follow A back — social media). Undirected edges go both ways (friendships).
- Weighted edges carry a value — distance, cost, or time — used when finding the cheapest path.

> analogy: Real-World Analogy A road map: cities are nodes, roads are edges, distances are weights. Your navigation app is solving graph problems all day long.

**Used for:** social networks, maps and navigation, the web itself (pages are nodes, links are edges), dependency tracking (which library needs which), and recommendation engines.

## 19.9 Choosing a Structure

The professional's cheat sheet:

*Structure selection guide*
| If you mostly need to… | Reach for | Because |
|---|---|---|
| Access items by position | Array | O(1) indexed reads |
| Add/remove at the ends frequently | Linked list | O(1) relinking, no shifting |
| Process newest first (undo, back) | Stack | LIFO order |
| Process in arrival order | Queue | FIFO fairness |
| Look up by key, fast | Hash table | Average O(1) lookup |
| Keep data sorted with fast search/insert | Balanced tree | O(log n) operations |
| Model relationships and paths | Graph | Any-to-any connections |

> important: Key idea: Data structures and algorithms are partners: the structure decides which algorithms are possible, and the algorithm decides which structure pays off. That partnership is why the field's name is DSA — Data Structures and Algorithms, always together.

## Where This Knowledge Is Used Later

- DSA in C++ — this part's map becomes the territory: implementations, balancing, graph algorithms.
- Databases (Part 24) — indexes are trees (B-trees) and hashes in disguise.
- Operating Systems (Part 20) — queues schedule processes; trees organize file systems.
- Networking and the Web — routing is graph traversal; DNS is a giant tree.
- Distributed systems (Part 32) — message queues and caches are these structures at planetary scale.
- Interviews — structure choice is the first question in nearly every coding problem.

## Common Beginner Mistakes

1. Mistake: Choosing a structure out of habit instead of by operation. **Why it happens:** Arrays are familiar, so everything becomes an array. **Better approach:** Start with the question: "What operations will I do most, and how often?" Then pick the structure whose strengths match. The table in 19.9 is exactly that workflow.
1. Mistake: Believing hash tables are always O(1). **Why it happens:** The average case is quoted everywhere. **Better approach:** O(1) is the *average* with a good hash function and spare capacity. Collisions push toward O(n). Professionals remember both numbers.
1. Mistake: Assuming every binary search tree is fast. **Why it happens:** The O(log n) claim is taught before the caveat. **Better approach:** A tree's speed depends on its shape. Insert sorted data into a naive tree and it becomes a chain — O(n). Balance is what buys the logarithm.
1. Mistake: Mixing up stacks and queues under pressure. **Why it happens:** Both restrict where you add and remove. **Better approach:** Anchor each to its physical image: stack = plates (last on, first off); queue = line (first come, first served). Then LIFO/FIFO labels are obvious.

## Check Your Understanding

### Practical Questions

1. Why is reading array item #k instant, but finding a value by content slow?
1. What does a linked list node store besides its data?
1. Which structure does a browser's back button use, and why?
1. What is a hash collision, and what happens when many occur?
1. Why must a binary search tree be balanced to stay fast?
1. Why is the web naturally modeled as a graph rather than a tree?

### Exercises (answers below)

Choose the best structure for each scenario and justify it:

1. A music player's playlist, where you jump to track number 37 instantly.
1. A customer support system that answers the oldest ticket first.
1. An editor's undo history.
1. A phone's contacts app: find a person's number from their name.
1. A file browser showing folders inside folders.
1. A navigation app finding a route between two cities.

<details>
            <summary>Show sample answers</summary>
            <div class="answer">
                <ol>
                    <li><strong>Array</strong> — jumping to position 37 is O(1) indexed access.</li>
                    <li><strong>Queue</strong> — FIFO matches "oldest first."</li>
                    <li><strong>Stack</strong> — the most recent action is undone first (LIFO).</li>
                    <li><strong>Hash table</strong> — name is the key; lookup is near-instant.</li>
                    <li><strong>Tree</strong> — folders are a hierarchy of parents and children.</li>
                    <li><strong>Weighted graph</strong> — cities are nodes, roads are edges, distances are weights.</li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Push 1, 2, 3 onto a stack, then pop twice. What is on top? Repeat with a queue and compare.
1. Draw the binary search tree built by inserting 50, 30, 70, 20, 40 in that order. Then trace the search for 20.
1. Look around one app you use daily and identify one array, one stack or queue, and one hash table at work.

## Summary

- A data structure is an organization of data chosen to make specific operations fast.
- Arrays give O(1) access by position but O(n) middle edits; linked lists flip that trade-off.
- Stacks are LIFO; queues are FIFO — both O(1) per operation.
- Hash tables map keys to buckets through a hash function for average O(1) lookup.
- Balanced binary search trees keep search, insert, and delete at O(log n); trees also model every hierarchy.
- Graphs model arbitrary relationships: social networks, maps, the web.
- Structure choice begins with the question "which operations dominate?"

## Learning Objectives (recorded)

- Why data organization determines speed
- Arrays and linked lists — the two ways to hold a sequence
- Stacks and queues — the two ways to order processing
- Hash tables — near-instant lookup by key
- Trees — hierarchy and O(log n) search
- Graphs — connecting anything to anything
- How to choose the right structure

## Key Takeaways (recorded)

- Organization determines speed — the same data can be instant or hopeless depending on its structure.
- Every structure is a bet on which operations matter most.
- Hash tables and balanced trees are the two great accelerators: O(1) by key, O(log n) by order.
- Data structures and algorithms are one discipline, not two.

## Self-Assessment (recorded)

- Define a data structure and explain why it affects complexity?
- Compare arrays and linked lists operation by operation?
- Explain LIFO and FIFO with everyday analogies?
- Describe how a hash table finds a value in one step?
- Explain why balance matters in a binary search tree?
- Pick a structure for a described workload and justify it?

