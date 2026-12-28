---
lesson_id: DATA-STRUCTURES-CH01-L03
title: "Linked Lists"
chapter_id: DATA-STRUCTURES-CH01
course_id: DATA-STRUCTURES
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 3
tags: "linked-list,nodes,pointers,singly,doubly"
original_slug: "linked-lists"
---

**Summary.** Nodes connected by pointers; O(1) insert/delete at known positions.
**Prerequisites.** None recorded.

---

# Linked Lists

A linked list is a sequence of nodes, each holding a value and a pointer to the next node. Unlike arrays, nodes are not contiguous in memory.

## Singly Linked List

```python
class Node:
    def __init__(self, val):
        self.val = val
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def prepend(self, val):
        node = Node(val)
        node.next = self.head
        self.head = node

    def traverse(self):
        cur = self.head
        while cur:
            print(cur.val, end=" -> ")
            cur = cur.next
        print("None")
```

## Complexity

| Operation                | Complexity |
|--------------------------|------------|
| Access by index          | O(n)       |
| Insert/delete at head    | O(1)       |
| Insert/delete at tail    | O(1) (with tail pointer) / O(n) without |
| Insert/delete in middle  | O(1) given the node pointer |

## Doubly Linked Lists

Each node has a `prev` and `next` pointer, enabling backward traversal and O(1) deletion given a node.

## When to Use

- Frequent insertions/deletions at the ends or middle (with a pointer).
- Unknown size, growing dynamically.
- Implementing other structures (stacks, queues, LRU caches).

## When Not to Use

- You need random access by index — use an array.
- Cache performance matters heavily (linked lists are cache-unfriendly).

## Key Takeaways

- Linked lists trade random access for fast insert/delete.
- Singly lists use one pointer per node; doubly uses two.
- Watch out for memory overhead per node.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.

## Visual Learning Lab

![A singly linked list has a head reference and nodes connected by next pointers.](./03-singly-linked-nodes.svg)

![Singly linked nodes store a next reference, while doubly linked nodes store both previous and next references.](./03-singly-vs-doubly-linked.svg)

**Explore in 3D:** [Open the interactive linked-list simulation](../interactive-3d-playground.html#list). Add and remove nodes, search for values and rotate the 3D view to follow the links.


## Guided Visual Walkthrough

Follow a six-step visual sequence that builds this lesson one idea at a time. Each step synchronises an isometric SVG scene with its explanation, learning goal, observation and takeaway. Use Previous and Next to control the sequence, Replay to restart, or Auto play to watch the sequence advance. Keyboard controls are available: Left and Right arrows move between steps, Space toggles play/pause, and Home restarts the lesson.

[Open the guided visual walkthrough for Linked Lists](../guided-visual-lessons.html?lesson=lists). The guided experience is self-contained and does not require a 3D library or external runtime. The existing static SVG diagrams above remain available as a fallback, and the original [free-exploration 3D playground](../interactive-3d-playground.html) is retained as an optional companion.
