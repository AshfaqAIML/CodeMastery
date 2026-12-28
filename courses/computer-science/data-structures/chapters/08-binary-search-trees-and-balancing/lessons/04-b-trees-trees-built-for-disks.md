---
lesson_id: DATA-STRUCTURES-CH08-L04
chapter_id: DATA-STRUCTURES-CH08
course_id: DATA-STRUCTURES
title: "B-Trees: Trees Built for Disks"
status: completed
order: 4
---

# B-Trees: Trees Built for Disks

Database systems often spend more time retrieving storage pages than comparing keys already in memory. A **B-tree** reduces page visits by storing multiple sorted keys in each node.

![A multi-key B-tree node divides key ranges among child pointers.](./05-btree-node.svg)

## How the node works

A binary node has at most two children. A B-tree node can hold several sorted keys and multiple child pointers. Separator keys divide the ranges assigned to adjacent children. For example, with separator keys 20 and 50, the middle child contains keys between 20 and 50.

## Search

Compare the target with the sorted keys in the current node. If it matches, stop. Otherwise follow the child pointer whose range contains the target. Repeat until found or the appropriate leaf position is reached.

## Insertion and splitting

Nodes have a permitted key-count range. If insertion overflows a node, split it into two nodes and promote a separator key to the parent. Splitting can propagate upward. A root split creates a new root and increases height by one. Capacity formulas depend on the B-tree order or minimum-degree convention; state the convention before quoting formulas.

## Compare with AVL

| Feature | AVL tree | B-tree |
|---|---|---|
| Keys per node | One | Multiple |
| Branching | At most two children | Many children |
| Main concern | Bound comparison depth | Reduce storage-page visits |
| Common setting | In-memory ordered structures | Database and filesystem indexes |

A B-tree is not a binary tree with a different name. Its wide nodes are designed to use storage pages efficiently.

## Check your understanding

1. With keys 20 and 50, which child range contains 37? **The middle child.**
2. Why store several keys per node? **One page visit can direct the search among many ranges.**
3. What happens on overflow? **Split and promote a separator; splitting may continue upward.**

Avoid assuming all B-tree variants use identical order terminology. Explain how splitting preserves sorted key ranges.

Further reading: https://www.postgresql.org/docs/current/indexes.html and https://www.sqlite.org/fileformat.html
