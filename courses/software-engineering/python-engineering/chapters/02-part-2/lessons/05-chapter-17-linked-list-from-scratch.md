---
lesson_id: PYTHON-ENGINEERING-CH02-L05
title: "Linked List from Scratch"
chapter_id: PYTHON-ENGINEERING-CH02
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 5
tags: "python-mastery"
original_slug: "chapter-17-linked-list-from-scratch"
---

**Summary.** A Linked List is a linear data structure where elements are stored in separate objects called nodes, and each node points to the next node in the sequence.
**Prerequisites.** None recorded.

---

# Linked List from Scratch

## Concept Explanation

A Linked List is a linear data structure where elements are stored in separate objects called nodes, and each node points to the next node in the sequence.

Unlike arrays or Python lists, linked lists do not store elements in contiguous memory locations.

### Instead, every node contains:

- Data (value)

- Pointer (reference) to the next node

This structure allows efficient insertion and deletion operations because elements do not need to shift in memory.

### Linked lists are widely used in:

- Memory management

- Implementing stacks and queues

- Graph structures

- Operating systems

- Dynamic data storage

## Real-World Analogy

Imagine a treasure hunt map.

Each clue tells you where the next clue is located.

### Clue1 → Clue2 → Clue3 → Clue4 → End

You cannot directly jump to Clue3.

You must start from the beginning and follow the chain.

This is exactly how a linked list works.

## Linked List Structure

Each node has two components.

### Node+-------+---------+| Data | Next |+-------+---------+

### Example Linked List:

### Head ↓[10 | •] → [20 | •] → [30 | •] → None

- Head points to the first node

- The last node points to None

## Types of Linked Lists

### Singly Linked List

Each node points to one next node.

### → 20 → 30 → 40 → None

### Doubly Linked List

Each node has two pointers.

### Prev ← [10] → NextPrev ← [20] → NextPrev ← [30] → Next

Allows traversal forward and backward.

### Circular Linked List

The last node points back to the first node.

### → 20 → 30 ↑ ↓ └─────────┘

Used in round-robin scheduling systems.

## Node Implementation in Python

First we define a Node class.

```py
class Node: def __init__(self, data): self.data = data self.next = None
```

### Explanation:

- data stores the value

- next stores the reference to the next node

## Creating a Linked List

Now we create the LinkedList class.

```py
class LinkedList: def __init__(self): self.head = None
```

The head pointer stores the first node of the list.

## Insert at Beginning

Adding a node at the beginning is very efficient.

```py
def insert_at_beginning(self, data): new_node = Node(data) new_node.next = self.head self.head = new_node
```

### Diagram:

### Before insertion

### Head ↓[20] → [30] → None

### Insert 10

### After insertion

### Head ↓[10] → [20] → [30] → None

### Time Complexity

### O(1)

## Insert at End

```py
def insert_at_end(self, data): new_node = Node(data) if self.head is None: self.head = new_node return current = self.head while current.next: current = current.next current.next = new_node
```

### Example:

### Before10 → 20 → 30Insert 40After10 → 20 → 30 → 40

### Time Complexity

### O(n)

## Traversing a Linked List

Traversal means visiting every node.

```py
def display(self): current = self.head while current: print(current.data, end=" -> ") current = current.next
```

### Output

### -> 20 -> 30 -> None

## Delete a Node

Deleting requires adjusting node references.

```py
def delete(self, key): current = self.head if current and current.data == key: self.head = current.next return prev = None while current and current.data != key: prev = current current = current.next if current is None: return prev.next = current.next
```

### Example:

### → 20 → 30 → 40Delete 2010 → 30 → 40

## Complete Linked List Implementation

```py
class Node: def __init__(self, data): self.data = data self.next = Noneclass LinkedList: def __init__(self): self.head = None def insert_at_beginning(self, data): new_node = Node(data) new_node.next = self.head self.head = new_node def insert_at_end(self, data): new_node = Node(data) if not self.head: self.head = new_node return current = self.head while current.next: current = current.next current.next = new_node def display(self): current = self.head while current: print(current.data, end=" -> ") current = current.next
```

## Linked List vs Python List

## Time Complexity

## Applications

### Linked lists are used in:

- Implementing stacks and queues

- Graph adjacency lists

- Hash table collision handling

- Memory allocation systems

- Undo/redo systems

### Example:

Many operating systems use linked lists for process scheduling.

## Common Mistakes

### Forgetting to update head

### When deleting the first node, you must update:

### self.head = self.head.next

### Losing node references

If pointers are incorrectly changed, the rest of the list can become unreachable.

### Infinite loops

If a pointer accidentally points to a previous node, traversal may never end.

## Interview Traps

### Interviewers commonly ask:

- Reverse a linked list

- Detect cycle in linked list

- Find middle node

- Merge two sorted lists

- Remove nth node from end

### Example problem:

Reverse a linked list.

### Expected solution:

### O(n)

Using pointer manipulation.

## Practice Questions

- Implement a singly linked list.

- Insert node at beginning.

- Insert node at end.

- Delete node by value.

- Reverse a linked list.

## Mini Project

### Music Playlist System

A music playlist behaves like a linked list.

### Song1 → Song2 → Song3 → Song4

### Operations:

- Add song

- Remove song

- Skip song

- Play next

Each song points to the next song, forming a chain.

## Key Takeaways

Linked List stores elements in nodes connected by pointers.

### Important characteristics:

### Dynamic sizeEfficient insertionsEfficient deletionsSequential access

However, linked lists have slower random access compared to arrays.

Understanding linked lists is important because they are used as the foundation of many advanced data structures such as:

- Graphs

- Hash tables

- Trees

- Memory allocators.

## Summary

A Linked List is a linear data structure in which elements are stored in nodes, and each node contains two parts: data and a reference (pointer) to the next node. Unlike arrays or Python lists, linked lists do not store elements in contiguous memory locations. Instead, each node is connected to the next node through pointers, forming a chain.

The first node of a linked list is called the head, and it acts as the starting point for accessing the list. The last node points to None, indicating the end of the list.

Linked lists allow efficient insertion and deletion operations because nodes can be added or removed by changing pointers rather than shifting elements as in arrays.

The most common type is the Singly Linked List, where each node points to only the next node. Other variations include Doubly Linked Lists, where nodes have pointers to both previous and next nodes, and Circular Linked Lists, where the last node connects back to the first node.

Basic operations on linked lists include insertion, deletion, and traversal. Insertion at the beginning is very efficient because it only requires updating the head pointer. Traversal involves moving from one node to the next until the end of the list is reached.

Compared to Python lists, linked lists provide faster insertions and deletions but slower random access, because elements must be accessed sequentially from the head.

Linked lists are used in many real-world systems such as implementing stacks and queues, graph adjacency lists, memory management systems, and hash table collision handling.

Understanding linked lists is important because they form the foundation for many advanced data structures like trees, graphs, and hash tables, and they frequently appear in technical coding interviews.

## Summary

A Tree is a hierarchical data structure that organizes elements in a parent–child relationship. Unlike arrays and linked lists, which store elements sequentially, trees represent data in levels starting from a single node called the root.

Each element in a tree is called a node, and connections between nodes are called edges. A node can have child nodes, and nodes with no children are called leaf nodes.

Important tree terminology includes root, parent, child, leaf, edge, subtree, and height. The root is the topmost node, and every other node is connected through parent–child relationships.

A common type of tree is the Binary Tree, where each node can have at most two children, called the left child and right child.

Trees are often implemented in Python using a Node class, where each node contains a value and references to its left and right children.

A key operation performed on trees is tree traversal, which means visiting each node of the tree.

Depth First Traversal (DFS) and Breadth First Traversal (BFS).

Each traversal visits nodes in a different order depending on the problem being solved.

Breadth First Traversal, also called Level Order Traversal, visits nodes level by level from top to bottom. It is typically implemented using a queue.

Tree traversal generally has O(n) time complexity because every node must be visited once.

Trees are widely used in many real-world systems such as file systems, database indexing, search engines, expression evaluation in compilers, and hierarchical data representation.

Understanding trees and traversal techniques is essential because they form the basis for many advanced data structures such as binary search trees, heaps, and graph structures, and they frequently appear in technical programming interviews.

