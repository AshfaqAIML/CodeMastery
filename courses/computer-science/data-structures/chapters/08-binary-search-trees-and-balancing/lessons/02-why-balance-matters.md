---
lesson_id: DATA-STRUCTURES-CH08-L02
chapter_id: DATA-STRUCTURES-CH08
course_id: DATA-STRUCTURES
title: "Why Balance Matters"
status: completed
order: 2
---

# Why Balance Matters

A BST can obey its ordering rule and still be slow. Insert sorted keys into an ordinary BST and it can become a chain.

![Balanced tree compared with a degenerate chain.](./02-balanced-vs-degenerate.svg)

## Height determines work

A search follows one root-to-leaf path. If the tree has height h, its cost is O(h). A well-shaped tree roughly doubles its capacity at each level, giving height proportional to log n. A chain of n nodes has height n−1 and can require O(n) comparisons.

Insert 10, 20, 30, 40, 50 in that order: each new key goes right. Insert 30, 20, 40, 10, 25, 35, 50 instead: the tree is much shallower.

For 1,023 nodes, a full balanced tree has 10 edges to its deepest leaf; a chain has 1,022. Here height counts edges: empty tree −1, leaf 0.

## Balance versus ordering

BST ordering determines which keys belong on each side. Balance concerns subtree heights. A tree can satisfy one without the other. A self-balancing BST preserves ordering while repairing shape after updates.

The **balance factor** is height(left) − height(right). AVL trees require −1, 0 or +1 at every node.

## Investigation

Build Tree A by inserting 1 through 15 in ascending order. Build Tree B by inserting 8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13, 15. Measure both heights and comparisons when searching for 15.

## Check your understanding

1. Edge-height of a chain with 8 nodes? **7.**
2. Why is sorted insertion harmful? **It repeatedly extends one side.**
3. Does balance alone guarantee sorted inorder traversal? **No; BST ordering is also needed.**

Do not confuse node count with height or assume every BST is balanced. Explain how O(h) becomes O(log n) in a balanced tree and O(n) in a chain.

Further reading: https://opendatastructures.org/
