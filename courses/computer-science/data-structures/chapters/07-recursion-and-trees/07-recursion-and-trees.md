---
chapter_id: DATA-STRUCTURES-CH07
chapter_number: 7
title: "Recursion and Trees"
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
order: 7
---

# Chapter 7 — Recursion and Trees

## Chapter Overview

This chapter introduces recursion and the tree structure that makes recursive thinking especially useful. Learners build a reliable base-case/recursive-case pattern, understand binary-tree vocabulary, trace depth-first traversals, solve common tree problems and see why tree balance matters.

## Why This Chapter Matters

Trees represent hierarchical information such as folders, organisation charts, menus and expression structures. Recursion gives us a natural way to process these hierarchies: solve a problem at the current node, then solve the same kind of problem for its smaller subtrees. Understanding tree height also prepares learners for binary search trees and self-balancing structures in the next chapter.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Apply the recursive template to hierarchical data with confidence.
- Name the parts of a tree and implement preorder, inorder and postorder traversals.
- Solve height, depth and count problems with clean recursion.
- Explain why balance matters and show a degenerate tree's cost.
- Analyse recursive time and auxiliary stack-space costs.

## Prerequisites

Chapter 6 (Hash Tables), basic functions, conditionals, loops and the idea of a stack. The first lesson refreshes recursion from the beginning.

## Chapter Concepts

- Base cases, recursive cases and the call stack.
- Trees, roots, parents, children, leaves, depth and height.
- Binary trees and binary search tree distinction.
- Preorder, inorder and postorder traversals.
- Recursive counting, searching, depth and height.
- Balanced and degenerate tree shapes.
- The relationship between height and operation complexity.

## Lessons

1. [Recursion Refresher for Trees](./lessons/01-recursion-refresher-for-trees.md) — **completed**
2. [Binary Tree Vocabulary and Traversals](./lessons/02-binary-tree-vocabulary-and-traversals.md) — **completed**
3. [Recursive Tree Problems](./lessons/03-recursive-tree-problems.md) — **completed**
4. [Balanced and Unbalanced Trees](./lessons/04-balanced-and-unbalanced-trees.md) — **completed**

## Practical Activities

1. Draw each traversal order by hand on five different binary trees before coding.
2. Implement preorder, inorder and postorder traversals.
3. Write recursive functions for node count, leaf count, height and search.
4. Compare a balanced seven-node tree with a seven-node chain.
5. Measure recursive call depth for different tree shapes.
6. Implement both the simple and one-pass height-balance checks and compare their costs.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:
- Identify a base case and a recursive case.
- Trace recursive calls and returns accurately.
- Label the root, parent, child, sibling, leaf, depth and height.
- Produce preorder, inorder and postorder sequences for a given tree.
- Explain why inorder is not automatically sorted for every binary tree.
- Calculate node count, leaf count, depth and height recursively.
- Explain why balanced BST operations can be logarithmic while degenerate ones can be linear.
- Distinguish a binary tree's shape from the binary-search ordering rule.

## Key Takeaways

- Recursion needs a base case and a step that makes progress.
- A binary tree node has at most two children.
- Traversal orders differ by when the current node is visited.
- Recursive tree algorithms often visit every node once, taking O(n) time.
- Recursive stack space is O(h), where h is tree height.
- Balanced tree shape keeps height small; a degenerate tree behaves like a chain.
- Balance alone does not create binary-search ordering.

## Further Reading

- Python tutorial — defining functions: https://docs.python.org/3/tutorial/controlflow.html#defining-functions
- Open Data Structures: https://opendatastructures.org/
- Runestone Academy: https://runestone.academy/
- AVL tree overview: https://en.wikipedia.org/wiki/AVL_tree
- Red-black tree overview: https://en.wikipedia.org/wiki/Red%E2%80%93black_tree
