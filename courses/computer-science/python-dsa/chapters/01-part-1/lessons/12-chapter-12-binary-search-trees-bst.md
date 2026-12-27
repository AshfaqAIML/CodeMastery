---
lesson_id: PYTHON-DSA-CH01-L12
title: "Binary Search Trees (BST)"
chapter_id: PYTHON-DSA-CH01
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 12
tags: "python-dsa"
original_slug: "chapter-12-binary-search-trees-bst"
---

**Summary.** A Binary Search Tree (BST) is a special type of binary tree that maintains a specific ordering property among its elements. This ordering allows efficient searching, insertion, and deletion operations. In a Binary Search Tree: all values in the left subtree…
**Prerequisites.** None recorded.

---

# Binary Search Trees (BST)

## Introduction

A Binary Search Tree (BST) is a special type of binary tree that maintains a specific ordering property among its elements. This ordering allows efficient searching, insertion, and deletion operations.

In a Binary Search Tree:

all values in the left subtree of a node are smaller than the node

all values in the right subtree of a node are greater than the node

Because of this property, many operations on a BST can be performed much faster than in unsorted data structures such as arrays or linked lists.

Binary Search Trees are widely used in:

database indexing

searching systems

memory management

dictionary implementations

symbol tables in compilers

In this chapter, we will study:

properties of binary search trees

insertion operations

deletion operations

searching in BST

validation of BST

lowest common ancestor problem

BSTs are extremely important in both academic studies and coding interviews.

## Intuition Behind Binary Search Trees

Consider a sorted list of numbers.

### Example:

### [2, 5, 7, 10, 15, 20]

If we want to search for a number, we often use binary search, which repeatedly divides the list into halves.

A Binary Search Tree organizes data so that binary search can be performed naturally.

### Example BST:

### / \ 5 15 / \ \ 2 7 20

### If we want to search for 7:

- Compare with root (10) → smaller → go left

- Compare with 5 → larger → go right

- Found 7

This reduces the search space quickly.

## Problem the Concept Solves

Searching in an unsorted list requires scanning every element.

### Example:

### → 20 → 30 → 40 → 50

### Worst-case search time:

### O(n)

### But in a balanced Binary Search Tree:

### / \ 20 40 / \ 10 50

Searching requires fewer comparisons.

### Time complexity becomes:

### O(log n)

This efficiency makes BSTs extremely useful for large datasets.

## Core Theory

## BST Property

### For every node in a BST:

### Left subtree values < Node value < Right subtree values

### Example:

### / \ 30 70 / \ / \ 20 40 60 80

### Here:

- values left of 50 are smaller

- values right of 50 are larger

This property must hold for every node in the tree.

## Searching in BST

Searching begins at the root.

### Steps:

- compare target value with current node

- if equal → found

- if smaller → move to left subtree

- if larger → move to right subtree

### Python Implementation

```py
def search(root, key): if root is None or root.data == key: return root if key < root.data: return search(root.left, key) return search(root.right, key)
```

## Insertion in BST

Insertion follows the same rule as searching.

### Steps:

- start from root

- compare new value with current node

- move left or right accordingly

- insert node when empty position found

### Example insertion:

Insert 25 into the tree.

### / \ 20 40

### Result:

### / \ 20 40 \ 25

### Python Implementation

```py
def insert(root, key): if root is None: return Node(key) if key < root.data: root.left = insert(root.left, key) else: root.right = insert(root.right, key) return root
```

## Deletion in BST

Deletion is more complex than insertion.

There are three cases.

## Case 1 — Node with No Children (Leaf Node)

Simply remove the node.

### Example:

### / 5

### Delete 5:

### 10

## Case 2 — Node with One Child

Replace node with its child.

### Example:

### / 5 \ 7

### Delete 5:

### / 7

## Case 3 — Node with Two Children

Replace node with inorder successor.

### Example:

### / \ 30 70

Inorder successor of 50 is 60.

### Python Implementation

```py
def delete(root, key): if root is None: return root if key < root.data: root.left = delete(root.left, key) elif key > root.data: root.right = delete(root.right, key) else: if root.left is None: return root.right elif root.right is None: return root.left temp = min_value_node(root.right) root.data = temp.data root.right = delete(root.right, temp.data) return root
```

## BST Traversals

Tree traversals are commonly used with BSTs.

### Example tree:

### / \ 30 70 / \ / \ 20 40 60 80

### Inorder Traversal

### 30 40 50 60 70 80

### Important property:

Inorder traversal of BST produces sorted output.

## Visualization

### BST example:

### Insert: 50, 30, 70, 20, 40 50 / \ 30 70 / \ 20 40

### Search for 40:

### → left30 → right40 → found

## Time Complexity

Worst case occurs when the tree becomes skewed.

### Example:

### \ 20 \ 30 \ 40

## Example Problems

## Validate BST

Check whether a tree satisfies BST property.

## Lowest Common Ancestor (LCA)

Find the lowest node that is an ancestor of two nodes.

### Example:

### / \ 10 30 / \ 5 15

LCA of 5 and 15 is 10.

## Kth Smallest Element

Use inorder traversal.

## Variations and Related Trees

Binary Search Trees have several improved variants.

### Examples include:

- AVL Trees (self-balancing BST)

- Red-Black Trees

- Splay Trees

- B-Trees

These structures ensure better performance.

## Real-World Applications

Binary search trees are widely used in computing systems.

## Databases

Database indexes often use tree structures.

## File Systems

Directory structures sometimes use tree-based indexing.

## Memory Management

Operating systems track memory blocks using tree structures.

## Compiler Design

Symbol tables often use BST-based implementations.

## Common Mistakes Beginners Make

### Forgetting BST property

Nodes must always satisfy ordering rules.

### Incorrect deletion logic

Handling two-child deletion incorrectly.

### Ignoring worst-case complexity

Unbalanced BST behaves like linked list.

## Interview Tips

BST problems frequently appear in coding interviews.

### Common problems include:

- insert into BST

- delete node from BST

- validate BST

- lowest common ancestor

- kth smallest element

### Interviewers expect candidates to:

- understand recursion

- implement BST operations

- analyze complexity

## Exercises

### Conceptual Questions

- What is a Binary Search Tree?

- What property must every BST satisfy?

- Why does inorder traversal produce sorted output?

- What happens when BST becomes skewed?

- What is an inorder successor?

### Coding Exercises

- Implement BST insertion in Python.

- Implement BST search.

- Write a program to find minimum element in BST.

### Interview Problems

- Validate a binary search tree.

- Find lowest common ancestor.

- Find kth smallest element in BST.

## Summary

Binary Search Trees are fundamental data structures used in many searching, indexing, and database systems.

## Key Takeaways (recorded)

- Key points from this chapter:
- A Binary Search Tree (BST) is a binary tree with an ordering property.
- For every node: left subtree < node < right subtree.
- BST supports efficient search, insertion, and deletion operations.
- Inorder traversal of a BST produces sorted data.
- BST performance depends on tree balance.
- Balanced variants such as AVL trees and Red-Black trees improve performance.

