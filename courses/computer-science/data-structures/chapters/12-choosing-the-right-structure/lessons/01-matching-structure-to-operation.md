---
lesson_id: DATA-STRUCTURES-CH12-L01
title: "Matching Structure to Operation"
chapter_id: DATA-STRUCTURES-CH12
course_id: DATA-STRUCTURES
status: completed
order: 1
---

# Matching Structure to Operation

## Why this matters

A common beginner mistake is to ask, “Which data structure is the fastest?” There is no single answer. A structure that makes searching easy may make insertion expensive. A structure that keeps items in order may use more memory than a simple array.

The better question is: **What operations will the program perform, how often, and under what constraints?** This is operation analysis: describing a workload as a set of operations and estimating how much each one matters.

## Learning objectives

- Translate a program's operation mix into a structure shortlist.
- Distinguish access, search, insertion, deletion, ordering and priority operations.
- Use expected operation frequency and input size to compare candidates.
- Defend a structure choice using complexity and workload assumptions.

## Begin with the job, not the structure

Imagine a shopkeeper's notebook. If the shopkeeper mostly looks up a customer's current balance by customer ID, a fast key lookup matters. If the shopkeeper mostly prints customers alphabetically, ordered traversal matters. If the shopkeeper repeatedly asks for the most urgent unpaid order, priority matters.

The same data can be organised in different ways depending on the question asked of it.

![A workload analysis path from program operations to a suitable data structure.](./01-operation-workload-map.svg)

## Name the operations

Before choosing, list the required operations in plain language:

- **Access by position:** retrieve the item at index i.
- **Search by value:** find whether a value exists, or locate its position.
- **Lookup by key:** retrieve the value associated with a key.
- **Insert and delete:** add or remove items.
- **Maintain order:** keep items sorted or visit them in sorted order.
- **Find an extreme:** repeatedly retrieve the smallest, largest or highest-priority item.
- **Prefix query:** find strings beginning with given characters.
- **Connectivity query:** ask whether two objects belong to the same connected group.

Then estimate frequency. A workload might perform one million lookups for every hundred updates. Another may insert and delete constantly. These are different workloads and may deserve different structures.

## A comparison table

| Structure | Strong fit | Important cost or limitation |
|---|---|---|
| Dynamic array | Index access, compact iteration, append | Middle insertion/deletion shifts items |
| Linked list | Local insertion/deletion when node is already known | Finding a position requires traversal |
| Hash map | Exact key lookup and updates | No natural sorted order; collisions and resizing |
| Balanced search tree | Ordered lookup, insertion, deletion | More pointer and balancing overhead |
| Heap / priority queue | Repeated minimum or maximum retrieval | Not a general sorted collection |
| Trie | Prefix search over strings | Can use substantial memory |
| Bloom filter | Compact “definitely absent / possibly present” check | False positives; no exact values |
| Union-find | Merging groups and connectivity checks | Does not return paths or shortest routes |
| Graph adjacency list | Sparse relationships and neighbour traversal | Edge lookup may require scanning neighbours |

These are general patterns, not promises about every implementation. A language library may use a particular variant with different guarantees.

## Worked workload: a course enrolment system

Suppose a system stores 100,000 students. It must:
- Find a student by unique ID very frequently.
- Update a student's record occasionally.
- Display all students alphabetically once per day.
- Check whether a student is enrolled in a course.

A reasonable first design is a hash map from student ID to student record, plus a set of course IDs for each student. The hash map handles exact lookup and updates. If alphabetical display is important, sort the records when the report is generated, or maintain an ordered index if sorted queries are frequent enough to justify its cost.

Do not automatically choose a balanced tree just because one report is alphabetical. If sorting happens once daily while lookups happen millions of times, sorting on demand may be simpler and cheaper overall.

## Quantify the workload

Suppose candidate A costs about 1 unit for lookup and 100 units for insertion. Candidate B costs 5 units for lookup and 5 units for insertion.

For 10,000 lookups and 10 insertions:
- A: 10,000 × 1 + 10 × 100 = 11,000 units.
- B: 10,000 × 5 + 10 × 5 = 50,050 units.

For 100 lookups and 10,000 insertions:
- A: 100 × 1 + 10,000 × 100 = 1,000,100 units.
- B: 100 × 5 + 10,000 × 5 = 50,500 units.

These are illustrative operation units, not benchmark timings. The calculation shows why operation frequency changes the answer.

## A practical decision procedure

1. Write down required operations.
2. Estimate the number of items and the frequency of each operation.
3. Identify hard requirements: ordering, exactness, stable iteration, memory limits or update patterns.
4. Remove structures that cannot support required behaviour.
5. Compare complexity for the dominant operations.
6. Consider memory and implementation complexity.
7. Prototype and benchmark with realistic data.
8. Revisit the decision if the workload changes.

## Practical exercise

Choose structures for each workload and explain your reasoning.

1. A photo gallery needs instant access to image number 500 and mostly appends new images.
2. A dictionary application suggests words after each typed character.
3. A task scheduler repeatedly removes the highest-priority task.
4. A service checks whether two devices have become connected after links are added.
5. A product catalogue needs exact SKU lookup and frequent price updates.
6. A report generator visits every record in sorted key order.

### Answer guidance

1. Dynamic array or vector: index access and append are central.
2. Trie: prefix queries are the defining operation.
3. Priority queue: retrieve the next highest-priority item efficiently.
4. Union-find for incremental undirected connectivity; use graph traversal if paths or arbitrary removals are needed.
5. Hash map keyed by SKU is a strong starting point.
6. Balanced search tree or sort records before reporting, depending on how often sorted output is needed.

Other answers can be valid if they state assumptions and trade-offs.

## Common mistakes

- Choosing based on a single Big-O value without considering the whole workload.
- Treating average-case performance as a worst-case guarantee.
- Ignoring ordering, memory, iteration and update requirements.
- Using a heap as though it were a fully sorted array.
- Choosing a specialised approximate structure when exact answers are mandatory.
- Optimising a rare operation while ignoring the dominant workload.

## Summary

Choose a data structure by analysing the operations a program needs, their frequency, the data size and the constraints. A good choice is a reasoned compromise, not a universal winner. Start with a workload description, shortlist structures that meet the requirements, compare their costs and validate the design with realistic tests.

## Key terminology

- **Workload:** The operations a program performs and how frequently it performs them.
- **Operation analysis:** Studying those operations to guide design.
- **Lookup:** Finding a value using a key.
- **Dominant operation:** The operation that contributes most to total work.
- **Constraint:** A requirement or limit, such as memory, ordering or exactness.
- **Candidate structure:** A data structure being considered for a task.
- **Trade-off:** A benefit gained at the cost of another benefit or resource.

## Knowledge assessment

1. Why is there no universally fastest data structure?
2. What information belongs in a workload description?
3. Why might a hash map plus sorting be better than a balanced tree?
4. Which structure naturally supports repeated extraction of the smallest item?
5. Why is union-find unsuitable for shortest-path queries?
6. What should happen after a theoretical shortlist is created?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python data structures: https://docs.python.org/3/tutorial/datastructures.html
- C++ container library overview: https://en.cppreference.com/w/cpp/container
