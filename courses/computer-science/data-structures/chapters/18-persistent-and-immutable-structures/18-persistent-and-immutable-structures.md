---
chapter_id: DATA-STRUCTURES-CH18
chapter_number: 18
title: "Persistent and Immutable Data Structures"
course_id: DATA-STRUCTURES
status: completed
difficulty: advanced
order: 18
---

# Chapter 18 — Persistent and Immutable Data Structures

## Chapter overview

Most beginner data structures are introduced through mutation: an array element changes, a linked-list pointer is redirected, or a tree node is updated in place. Mutation is efficient, but it overwrites the previous state. If an application must preserve history, support undo, compare snapshots or let several readers inspect different versions, it needs a way to keep earlier states available.

A **persistent data structure** preserves older versions when an update creates a new version. It does not usually copy every node. Instead, it creates new nodes along the part of the structure that changes and shares unchanged nodes with older versions. This technique is called **structural sharing**. With carefully designed immutable nodes, each version can be treated as a stable value.

The chapter builds that idea from a simple immutable stack to path-copying search trees and persistent segment trees. It ends with the engineering problem that makes persistence more than a coding trick: how long versions remain reachable, how much memory they retain, and when the design is worth its cost.

## Why this chapter matters

Persistent structures are useful in editors with undo history, configuration snapshots, compilers, functional programming, versioned indexes, time-travel debugging, collaborative systems and algorithms that compare historical states. The same concepts appear in copy-on-write filesystems, database snapshots and immutable application state, although those systems may use different storage layers and policies.

The main benefit is not simply that data cannot be changed. It is that an update can produce a new state while keeping old states valid. The main cost is additional nodes, references and memory lifetime management. A sound design balances history requirements with update rate, query speed and retained-version count.

## Learning objectives

By the end of this chapter, learners can:

- Distinguish mutable, immutable, ephemeral and persistent data structures.
- Explain partial persistence and full persistence.
- Implement a persistent stack using immutable linked nodes.
- Use path copying to update a binary search tree while retaining old roots.
- Build and update a persistent segment tree for historical range queries.
- Estimate the number of newly allocated nodes per update.
- Explain how garbage collection and root references affect retained memory.
- Choose a persistence strategy for an undo, snapshot or versioned-query workload.

## Prerequisites

Learners should understand linked lists, recursion, binary search trees, segment trees, references, object identity and Big-O notation. Chapters 4, 7, 8 and 15 provide the relevant foundations. The examples use Python frozen dataclasses; the same designs can be implemented with immutable records or private node types in other languages.

## Lessons

1. [Mutation, Immutability and Versions](./lessons/01-mutation-immutability-and-versions.md) — completed
2. [Persistent Linked Structures and Stacks](./lessons/02-persistent-linked-structures.md) — completed
3. [Path Copying in Search Trees](./lessons/03-path-copying-in-trees.md) — completed
4. [Persistent Segment Trees](./lessons/04-persistent-segment-trees.md) — completed
5. [Version Lifetimes and Engineering Trade-offs](./lessons/05-version-lifetimes-and-trade-offs.md) — completed

## Practical activities

- Draw an ordinary mutable stack after three pushes, then draw three persistent stack versions and mark shared nodes.
- Implement a persistent stack and prove that popping a newer version does not alter an older one.
- Insert keys into a path-copying binary search tree and retain each returned root.
- Build a persistent segment tree, update one position, and query both the original and updated roots.
- Count newly allocated nodes for each update and compare that count with a full-copy design.
- Keep and release selected version roots to observe when unreachable nodes can be reclaimed.

## Assessment design

The practical assessment requires both a persistent stack and a path-copying tree or segment tree. Tests must verify that all retained versions still return their original results after later updates. The learner must draw a sharing diagram, estimate per-update allocation, identify version roots that remain live, and describe how the memory profile changes when old versions are released.

## Visual assets

Ten original, dependency-free SVG diagrams are embedded in the lessons, two per lesson.

| Lesson | SVG asset | Visual purpose |
|---|---|---|
| 1 | 01-mutation-versus-immutability.svg | Contrasts in-place replacement with retained historical values. |
| 1 | 02-persistence-version-timeline.svg | Shows partial and full persistence as version graphs. |
| 2 | 03-persistent-list-structural-sharing.svg | Shows a new list prefix reusing an unchanged tail. |
| 2 | 04-persistent-stack-versions.svg | Shows push/pop results while previous stack roots remain valid. |
| 3 | 05-path-copying-tree.svg | Highlights the changed root-to-leaf path and shared sibling subtrees. |
| 3 | 06-tree-version-roots.svg | Compares roots for successive tree versions. |
| 4 | 07-persistent-segment-tree-update.svg | Shows new segment-tree nodes created along one update path. |
| 4 | 08-historical-range-query.svg | Compares queries made through two retained version roots. |
| 5 | 09-version-retention-and-memory.svg | Shows live roots retaining shared nodes and released roots becoming collectible. |
| 5 | 10-persistence-use-case-map.svg | Maps application needs to persistence strategies and trade-offs. |

Each SVG has a descriptive title and description, readable labels, a responsive viewBox and no external dependencies.

## Further reading

- Driscoll, James R., Neil Sarnak, Daniel D. Sleator and Robert E. Tarjan. “Making Data Structures Persistent.” Journal of Computer and System Sciences, 1989.
- Okasaki, Chris. Purely Functional Data Structures. Cambridge University Press, 1998.
- MIT OpenCourseWare, advanced data structures and persistent data structure lecture materials.
- CP-Algorithms, “Persistent Segment Tree”: https://cp-algorithms.com/data_structures/segment_tree.html
