---
lesson_id: DATA-STRUCTURES-CH01-L05
title: "Trees and Binary Search Trees"
chapter_id: DATA-STRUCTURES-CH01
course_id: DATA-STRUCTURES
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 20
order: 5
tags: "trees,bst,binary,traversal"
original_slug: "trees"
---

**Summary.** Hierarchical structures and ordered lookup.
**Prerequisites.** None recorded.

---

# Trees

A tree is a hierarchical structure of nodes. Each node has a value and a list of child nodes. The top node is the **root**; nodes with no children are **leaves**.

## Binary Tree

Each node has at most two children: `left` and `right`.

```python
class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
```

## Binary Search Tree (BST)

A BST maintains the invariant: for every node, all values in the left subtree are smaller, and all in the right subtree are larger.

```python
def insert(root, val):
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = insert(root.left, val)
    else:
        root.right = insert(root.right, val)
    return root
```

## Traversals

```python
def inorder(node):
    if node:
        inorder(node.left)
        print(node.val)
        inorder(node.right)
```

- **In-order** (left, root, right): visits BST nodes in sorted order.
- **Pre-order** (root, left, right): useful for serialising.
- **Post-order** (left, right, root): useful for deleting/freeing.
- **Level-order**: BFS using a queue.

## Complexity (balanced BST)

| Operation | Complexity |
|-----------|------------|
| Search    | O(log n)   |
| Insert    | O(log n)   |
| Delete    | O(log n)   |

An unbalanced BST degrades to O(n). Self-balancing variants (AVL, Red-Black) guarantee O(log n).

## Key Takeaways

- Trees model hierarchical data.
- BSTs give O(log n) search when balanced.
- Traversal order matters — in-order visits a BST in sorted order.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.

## Visual Learning Lab

![A tree diagram identifies a root, child nodes and leaf nodes in a hierarchy.](./05-tree-hierarchy.svg)

![A binary search tree places smaller keys to the left and larger keys to the right at each node.](./05-bst-ordering.svg)

**Explore in 3D:** [Open the interactive binary-search-tree simulation](../interactive-3d-playground.html#tree). Insert numeric values and search for a key while viewing the tree from different angles.


## Guided Visual Walkthrough

Follow a six-step visual sequence that builds this lesson one idea at a time. Each step synchronises an isometric SVG scene with its explanation, learning goal, observation and takeaway. Use Previous and Next to control the sequence, Replay to restart, or Auto play to watch the sequence advance. Keyboard controls are available: Left and Right arrows move between steps, Space toggles play/pause, and Home restarts the lesson.

[Open the guided visual walkthrough for Trees and Binary Search Trees](../guided-visual-lessons.html?lesson=trees). The guided experience is self-contained and does not require a 3D library or external runtime. The existing static SVG diagrams above remain available as a fallback, and the original [free-exploration 3D playground](../interactive-3d-playground.html) is retained as an optional companion.
