---
lesson_id: PYTHON-DSA-CH01-L07
title: "Linked Lists"
chapter_id: PYTHON-DSA-CH01
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 7
tags: "python-dsa"
original_slug: "chapter-7-linked-lists"
---

**Summary.** A linked list is a fundamental data structure used to store a collection of elements in a sequential manner. Unlike arrays, where elements are stored in contiguous memory locations, linked lists store elements in separate memory locations connected using…
**Prerequisites.** None recorded.

---

# Linked Lists

## Introduction

A linked list is a fundamental data structure used to store a collection of elements in a sequential manner. Unlike arrays, where elements are stored in contiguous memory locations, linked lists store elements in separate memory locations connected using pointers (or references).

Linked lists are widely used in computer science because they provide flexible memory usage and efficient insertion and deletion operations.

For example:

inserting an element in the middle of an array requires shifting many elements

inserting an element in a linked list only requires updating pointers

Linked lists are used in many real-world systems such as:

memory management in operating systems

implementing stacks and queues

hash tables with chaining

graph adjacency lists

In this chapter, we will study:

nodes and pointers

singly linked lists

doubly linked lists

circular linked lists

insertion, deletion, and reversal operations

common interview problems

Understanding linked lists is important because they introduce pointer-based data structures, which are used to build more complex structures like trees and graphs.

## Intuition Behind Linked Lists

Imagine a treasure hunt game.

Each clue tells you where the next clue is hidden.

### Example:

### Clue1 → Clue2 → Clue3 → Clue4

You cannot jump directly to Clue4 unless you follow the chain from the beginning.

This is exactly how a linked list works.

### Each element (called a node) contains:

- the data

- a pointer to the next node

### Visualization:

### [10 | next] → [20 | next] → [30 | next] → [40 | NULL]

### Here:

- the first node is called the head

- the last node points to NULL

## Nodes and Pointers

A node is the fundamental unit of a linked list.

### Each node contains two parts:

- data – the value stored in the node

- next pointer – a reference to the next node

### Structure of a node:

### ┌──────────┬───────────┐│ data │ next │└──────────┴───────────┘

### Example linked list:

Head ↓┌────┬────┐ ┌────┬────┐ ┌────┬────┐│10 │ •──┼──→ │20 │ •──┼──→ │30 │NULL│└────┴────┘ └────┴────┘ └────┴────┘

Each node stores the memory reference of the next node.

## Singly Linked List

A singly linked list is the simplest type of linked list.

### Each node contains:

- data

- pointer to the next node

### Structure:

### Head → Node1 → Node2 → Node3 → NULL

### Example:

### → 20 → 30 → 40 → NULL

Traversal always starts from the head.

## Python Implementation of Singly Linked List

First we define a Node class.

```py
class Node: def __init__(self, data): self.data = data self.next = None
```

Now we create the LinkedList class.

```py
class LinkedList: def __init__(self): self.head = None
```

## Inserting a Node

### Insert at Beginning

```py
def insert_at_beginning(self, data): new_node = Node(data) new_node.next = self.head self.head = new_node
```

### Example:

### Before:20 → 30 → 40Insert 10After:10 → 20 → 30 → 40

### Insert at End

```py
def insert_at_end(self, data): new_node = Node(data) if self.head is None: self.head = new_node return temp = self.head while temp.next: temp = temp.next temp.next = new_node
```

## Deleting a Node

Example: delete a node by value.

```py
def delete_node(self, key): temp = self.head if temp and temp.data == key: self.head = temp.next return prev = None while temp and temp.data != key: prev = temp temp = temp.next if temp is None: return prev.next = temp.next
```

### Example:

### Before:10 → 20 → 30 → 40Delete 20After:10 → 30 → 40

## Reverse a Linked List

Reversing a linked list is a common interview problem.

### Example:

### Original:10 → 20 → 30 → 40Reversed:40 → 30 → 20 → 10

### Python implementation:

```py
def reverse(self): prev = None current = self.head while current: next_node = current.next current.next = prev prev = current current = next_node self.head = prev
```

## Doubly Linked List

### A doubly linked list stores two pointers:

- pointer to next node

- pointer to previous node

### Structure:

### NULL ← 10 ⇄ 20 ⇄ 30 ⇄ 40 → NULL

### Node structure:

### ┌────────┬─────────┬────────┐│ prev │ data │ next │└────────┴─────────┴────────┘

### Advantages:

- traversal in both directions

- easier deletion operations

### Disadvantages:

- extra memory required for previous pointer

## Circular Linked List

In a circular linked list, the last node points back to the first node.

### Example:

### → 20 → 30 → 40↑ ↓└────────────────┘

There is no NULL pointer.

### Circular lists are used in:

- round-robin scheduling

- multiplayer game loops

- playlist cycling

## Skills Learned

### After studying linked lists, students learn:

- pointer-based data structures

- memory-efficient storage

- dynamic memory allocation

- traversal using references

- building complex structures

### These concepts form the foundation for advanced structures such as:

- trees

- graphs

- hash tables

## Example Problems

### Detect Cycle in Linked List

A cycle occurs when a node points back to a previous node.

### Example:

### → 20 → 30 → 40 ↑ ↓ └────────┘

The Floyd’s Cycle Detection Algorithm (Tortoise and Hare) is commonly used.

### Find Middle Element

### Use two pointers:

- slow pointer moves 1 step

- fast pointer moves 2 steps

When fast pointer reaches the end, slow pointer is at the middle.

### Merge Two Sorted Lists

### Example:

### List1: 1 → 3 → 5List2: 2 → 4 → 6Merged:1 → 2 → 3 → 4 → 5 → 6

## Time Complexity

## Exercises

### Conceptual Questions

- What is a linked list?

- What is a node in a linked list?

- What is the difference between singly and doubly linked lists?

- Why are linked lists memory efficient?

- What is a circular linked list?

### Coding Exercises

- Implement a LinkedList class in Python.

- Write a function to insert a node at the beginning.

- Write a function to delete a node by value.

- Write a program to reverse a linked list.

- Write a program to find the middle node.

### Interview Problems

- Detect a cycle in a linked list.

- Merge two sorted linked lists.

- Remove the Nth node from the end.

- Find the intersection point of two linked lists.

## Summary

Understanding linked lists is essential because they introduce pointer-based thinking, which is required for many advanced algorithms and systems programming concepts.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- A linked list stores elements as nodes connected by pointers.
- Each node contains data and a pointer to the next node.
- Linked lists allow efficient insertion and deletion.
- Types include singly linked lists, doubly linked lists, and circular linked lists.
- Linked lists are widely used in memory management, graph representation, and dynamic data structures.

