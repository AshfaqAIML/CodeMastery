---
lesson_id: AIML-ENGINEER-CH03-L06
title: "Trees"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 48
order: 6
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-30-trees"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Trees

### Learning Objectives

By the end of this chapter you will be able to:

- Understand tree terminology and the properties that define each tree variant

- Implement binary trees and binary search trees from scratch in Python

- Perform all four tree traversals iteratively and recursively

- Understand and implement balanced trees conceptually

- Build and use heaps as tree-based priority structures

- Implement tries for string-based search problems

- Apply tree algorithms to graph problems and interview questions

- Recognize where trees appear in real AI/ML systems

### Introduction

Trees are the most important non-linear data structure in computer science. Unlike arrays and linked lists which are linear, trees branch — one node connects to many children, and those children connect to more children, forming a hierarchical structure that models the way information is actually organized in the real world.

File systems are trees. HTML and XML documents are trees. Decision tree models are trees. The abstract syntax tree of every Python program you write is a tree. The transformer attention hierarchy has tree-like properties. Trie-based tokenizers used in every modern LLM are trees. Understanding trees deeply gives you both the algorithmic toolkit for interviews and the conceptual vocabulary for understanding how AI systems are built.

### Tree Terminology

Before writing a single line of code, the vocabulary must be precise. Every tree interview question assumes you know these terms.

A              ← Root (level 0, depth 0)
          /   \
         B     C           ← Internal nodes (level 1)
        / \     \
       D   E     F         ← D, E are children of B; F is child of C (level 2)
      / \
     G   H                 ← Leaf nodes (level 3, no children)

Root — The single node at the top of the tree. Every tree has exactly one root. It has no parent.

Node — Each element in the tree. Contains a value and references to its children.

Edge — The link connecting a parent node to a child node.

Parent — A node that has one or more children. B is the parent of D and E.

Child — A node directly connected below a parent. D and E are children of B.

Leaf — A node with no children. G, H, E, F are leaves.

Internal Node — A non-leaf node. A, B, C, D are internal nodes.

Height of a node — The number of edges on the longest path from that node to a leaf. Height of G = 0. Height of D = 1. Height of B = 2. Height of A = 3.

Depth of a node — The number of edges from the root to that node. Depth of A = 0. Depth of B = 1. Depth of D = 2. Depth of G = 3.

Height of tree — The height of the root node. Equal to the maximum depth of any node.

```py
Level — All nodes at the same depth form a level. Level 0 = {A}, Level 1 = {B, C}.
```

Subtree — A node and all its descendants. The subtree rooted at B includes B, D, E, G, H.

Degree — The number of children a node has. Degree of B = 2. Degree of C = 1. Degree of G = 0.

Binary Tree — A tree where every node has at most 2 children (left and right).

Full Binary Tree — Every node has either 0 or 2 children. No node has exactly 1 child.

Complete Binary Tree — All levels are fully filled except possibly the last, which is filled left to right. Heaps are complete binary trees.

Perfect Binary Tree — All internal nodes have exactly 2 children and all leaves are at the same level. A perfect binary tree of height h has 2^(h+1) - 1 nodes.

Balanced Binary Tree — The height difference between left and right subtrees of every node is at most 1. Balanced trees guarantee O(log n) search.

### Binary Tree Implementation

```py
from __future__ import annotations
from typing import Optional, Generator
from collections import deque

class TreeNode:
    """
    A single node in a binary tree.
    The fundamental building block for all tree implementations.
    """
    __slots__ = ["val", "left", "right"]

    def __init__(self, val=0,
                 left: Optional[TreeNode] = None,
                 right: Optional[TreeNode] = None):
        self.val = val
        self.left = left
        self.right = right

    def __repr__(self):
        return f"TreeNode({self.val})"


class BinaryTree:
    """
    Binary Tree with full traversal and utility methods.
    Each node has at most 2 children: left and right.
    No ordering constraint (unlike BST).
    """

    def __init__(self, root_val=None):
        self.root = TreeNode(root_val) if root_val is not None else None

    # ─── Building from a List (Level-Order / BFS order) ────────
    @classmethod
    def from_list(cls, values: list) -> BinaryTree:
        """
        Build a binary tree from a list representation.
        None in the list represents a missing node.
        This is the standard LeetCode input format.

        Example: [1, 2, 3, 4, 5, None, 6]
              1
             / \\
            2   3
           / \   \\
          4   5   6
        """
        if not values or values[0] is None:
            return cls()

        tree = cls(values[0])
        queue = deque([tree.root])
        i = 1

        while queue and i < len(values):
            node = queue.popleft()

            # Assign left child
            if i < len(values) and values[i] is not None:
                node.left = TreeNode(values[i])
                queue.append(node.left)
            i += 1

            # Assign right child
            if i < len(values) and values[i] is not None:
                node.right = TreeNode(values[i])
                queue.append(node.right)
            i += 1

        return tree

    def to_list(self) -> list:
        """
        Serialize tree to level-order list (LeetCode format).
        Useful for testing and debugging.
        """
        if not self.root:
            return []

        result = []
        queue = deque([self.root])

        while queue:
            node = queue.popleft()
            if node:
                result.append(node.val)
                queue.append(node.left)
                queue.append(node.right)
            else:
                result.append(None)

        # Remove trailing Nones
        while result and result[-1] is None:
            result.pop()

        return result

    # ─── Tree Properties ───────────────────────────────────────

    def height(self, node: Optional[TreeNode] = None) -> int:
        """
        Height of the tree (or subtree rooted at node).
        Height = max edges from root to any leaf.
        Empty tree has height -1. Single node has height 0.

        Time:  O(n) — must visit every node
        Space: O(h) — recursion depth = tree height
        """
        if node is None:
            node = self.root
        if node is None:
            return -1
        left_h = self.height(node.left)
        right_h = self.height(node.right)
        return 1 + max(left_h, right_h)

    def size(self, node: Optional[TreeNode] = None) -> int:
        """
        Total number of nodes in the tree.
        Time: O(n) — visits every node
        """
        if node is None and self.root is not None:
            node = self.root
        if node is None:
            return 0
        return 1 + self.size(node.left) + self.size(node.right)

    def is_balanced(self, node: Optional[TreeNode] = None) -> bool:
        """
        Check if the tree is height-balanced.
        A tree is balanced if the left and right subtree heights
        differ by at most 1 at every node.

        Time:  O(n) — single pass using sentinel value
        Space: O(h)
        """

        def check_height(node) -> int:
            """Returns -2 as sentinel to signal imbalance."""
            if node is None:
                return -1
            left_h = check_height(node.left)
            if left_h == -2:
                return -2   # Propagate imbalance upward
            right_h = check_height(node.right)
            if right_h == -2:
                return -2
            if abs(left_h - right_h) > 1:
                return -2   # This node is unbalanced
            return 1 + max(left_h, right_h)

        root = node if node else self.root
        return check_height(root) != -2

    def __repr__(self):
        return f"BinaryTree({self.to_list()})"
```

### Tree Traversals

Traversal means visiting every node in a tree exactly once in a specific order. There are four fundamental traversals. Mastering all four — both recursive and iterative implementations — is mandatory for interviews.

1
        / \
       2   3
      / \
     4   5

### Inorder Traversal (Left → Root → Right)

For a BST, inorder traversal always produces a sorted sequence. This is one of the most tested properties in interviews.

```py
def inorder_recursive(root: Optional[TreeNode]) -> list:
    """
    Inorder: Left → Root → Right
    For BST: produces sorted output.
    Time: O(n), Space: O(h) for call stack
    """
    result = []

    def dfs(node):
        if node is None:
            return
        dfs(node.left)       # Visit left subtree first
        result.append(node.val)  # Then visit root
        dfs(node.right)      # Then right subtree

    dfs(root)
    return result


def inorder_iterative(root: Optional[TreeNode]) -> list:
    """
    Iterative inorder using an explicit stack.
    Avoids recursion limit for very deep trees.
    The pattern: go as far left as possible,
    then process, then turn right.
    """
    result = []
    stack = []
    current = root

    while current or stack:
        # Go as far left as possible
        while current:
            stack.append(current)
            current = current.left

        # Process the node (leftmost unprocessed)
        current = stack.pop()
        result.append(current.val)

        # Turn right — now explore the right subtree
        current = current.right

    return result
```

### Preorder Traversal (Root → Left → Right)

Preorder is used to create a copy of the tree, serialize it, or print directory structures.

```py
def preorder_recursive(root: Optional[TreeNode]) -> list:
    """
    Preorder: Root → Left → Right
    Root is visited BEFORE its children.
    Used for: tree serialization, copying, expression trees.
    """
    result = []

    def dfs(node):
        if node is None:
            return
        result.append(node.val)  # Process root first
        dfs(node.left)
        dfs(node.right)

    dfs(root)
    return result


def preorder_iterative(root: Optional[TreeNode]) -> list:
    """
    Iterative preorder using a stack.
    Key insight: push right child before left
    so left is processed first (LIFO).
    """
    if not root:
        return []

    result = []
    stack = [root]

    while stack:
        node = stack.pop()
        result.append(node.val)
        # Push right first so left is processed first
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)

    return result
```

### Postorder Traversal (Left → Right → Root)

Postorder processes children before parent — used for deleting trees, evaluating expression trees, computing folder sizes.

```py
def postorder_recursive(root: Optional[TreeNode]) -> list:
    """
    Postorder: Left → Right → Root
    Children processed BEFORE parent.
    Used for: deletion, expression evaluation, dependency resolution.
    """
    result = []

    def dfs(node):
        if node is None:
            return
        dfs(node.left)
        dfs(node.right)
        result.append(node.val)  # Process root last

    dfs(root)
    return result


def postorder_iterative(root: Optional[TreeNode]) -> list:
    """
    Iterative postorder — two-stack method.
    Stack 1 drives a modified preorder (Root→Right→Left).
    Stack 2 reverses it to get Left→Right→Root.
    """
    if not root:
        return []

    stack1 = [root]
    stack2 = []

    while stack1:
        node = stack1.pop()
        stack2.append(node.val)
        if node.left:
            stack1.append(node.left)
        if node.right:
            stack1.append(node.right)

    return stack2[::-1]   # Reverse gives postorder
```

### Level-Order Traversal (BFS)

Level-order visits nodes level by level using a queue. Essential for finding shortest paths and computing level-based statistics.

```py
def level_order(root: Optional[TreeNode]) -> list[list]:
    """
    Level-order (BFS) traversal.
    Returns a list of lists — each inner list is one level.

    Time:  O(n)
    Space: O(w) where w is maximum width of the tree

    Real use: finding minimum depth, connecting nodes at same level,
              serializing trees for ML decision tree visualization.
    """
    if not root:
        return []

    result = []
    queue = deque([root])

    while queue:
        level_size = len(queue)   # Number of nodes at current level
        level = []

        for _ in range(level_size):
            node = queue.popleft()
            level.append(node.val)

            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        result.append(level)

    return result


def zigzag_level_order(root: Optional[TreeNode]) -> list[list]:
    """
    Level-order but alternating left-to-right and right-to-left.
    LeetCode #103.
    """
    if not root:
        return []

    result = []
    queue = deque([root])
    left_to_right = True

    while queue:
        level_size = len(queue)
        level = deque()

        for _ in range(level_size):
            node = queue.popleft()

            if left_to_right:
                level.append(node.val)
            else:
                level.appendleft(node.val)   # Insert at front for reverse

            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        result.append(list(level))
        left_to_right = not left_to_right

    return result
```

### Traversal Test

```py
# Build tree:    1
#               / \
#              2   3
#             / \
#            4   5

tree = BinaryTree.from_list([1, 2, 3, 4, 5])
root = tree.root

print(f"Tree:         {tree.to_list()}")
print(f"Height:       {tree.height()}")
print(f"Size:         {tree.size()}")
print(f"Balanced:     {tree.is_balanced()}")
print()
print(f"Inorder    (L→Root→R): {inorder_recursive(root)}")
print(f"Preorder   (Root→L→R): {preorder_recursive(root)}")
print(f"Postorder  (L→R→Root): {postorder_recursive(root)}")
print(f"Level-order:           {level_order(root)}")
print()
print(f"Inorder iterative:     {inorder_iterative(root)}")
print(f"Preorder iterative:    {preorder_iterative(root)}")
print(f"Postorder iterative:   {postorder_iterative(root)}")
```

### Binary Search Tree (BST)

A Binary Search Tree imposes an ordering constraint on the binary tree:

For every node N:

- All values in N's left subtree are less than N's value

- All values in N's right subtree are greater than N's value

- Both left and right subtrees are themselves valid BSTs

This property enables O(log n) search, insertion, and deletion on balanced trees.

8
      / \
     3   10
    / \    \
   1   6    14
      / \   /
     4   7  13

### BST Implementation

```py
class BST:
    """
    Binary Search Tree implementation.
    Supports: insert, search, delete, min, max,
              successor, predecessor, and all traversals.

    Average complexity (balanced): O(log n)
    Worst case (degenerate/sorted input): O(n)
    """

    def __init__(self):
        self.root: Optional[TreeNode] = None

    # ─── Insertion ─────────────────────────────────────────────

    def insert(self, val: int) -> None:
        """
        Insert a value while maintaining BST property.
        Duplicate values are ignored.
        Time: O(h) where h is tree height
        """
        self.root = self._insert(self.root, val)

    def _insert(self, node: Optional[TreeNode], val: int) -> TreeNode:
        """Recursive helper — returns the (possibly new) subtree root."""
        if node is None:
            return TreeNode(val)

        if val < node.val:
            node.left = self._insert(node.left, val)
        elif val > node.val:
            node.right = self._insert(node.right, val)
        # val == node.val: ignore duplicate

        return node

    def insert_iterative(self, val: int) -> None:
        """
        Iterative insertion — no recursion stack overhead.
        Preferred for very deep trees.
        """
        new_node = TreeNode(val)

        if self.root is None:
            self.root = new_node
            return

        current = self.root
        while True:
            if val < current.val:
                if current.left is None:
                    current.left = new_node
                    return
                current = current.left
            elif val > current.val:
                if current.right is None:
                    current.right = new_node
                    return
                current = current.right
            else:
                return  # Duplicate — ignore

    # ─── Search ────────────────────────────────────────────────

    def search(self, val: int) -> Optional[TreeNode]:
        """
        Search for a value. Returns the node if found, None otherwise.
        Time: O(h)
        """
        return self._search(self.root, val)

    def _search(self, node: Optional[TreeNode],
                val: int) -> Optional[TreeNode]:
        if node is None or node.val == val:
            return node
        if val < node.val:
            return self._search(node.left, val)
        return self._search(node.right, val)

    def search_iterative(self, val: int) -> Optional[TreeNode]:
        """Iterative search — preferred in production."""
        current = self.root
        while current:
            if val == current.val:
                return current
            elif val < current.val:
                current = current.left
            else:
                current = current.right
        return None

    def contains(self, val: int) -> bool:
        return self.search_iterative(val) is not None

    # ─── Min and Max ───────────────────────────────────────────

    def minimum(self, node: Optional[TreeNode] = None) -> Optional[TreeNode]:
        """
        Minimum value is always the leftmost node.
        Time: O(h)
        """
        node = node or self.root
        if node is None:
            return None
        while node.left:
            node = node.left
        return node

    def maximum(self, node: Optional[TreeNode] = None) -> Optional[TreeNode]:
        """
        Maximum value is always the rightmost node.
        Time: O(h)
        """
        node = node or self.root
        if node is None:
            return None
        while node.right:
            node = node.right
        return node

    # ─── Deletion ──────────────────────────────────────────────

    def delete(self, val: int) -> None:
        """
        Delete a value from the BST while preserving BST property.

        Three cases:
        1. Node has no children → simply remove it
        2. Node has one child → replace node with its child
        3. Node has two children → replace with inorder successor
           (minimum of right subtree), then delete the successor

        Time: O(h)
        """
        self.root = self._delete(self.root, val)

    def _delete(self, node: Optional[TreeNode],
                val: int) -> Optional[TreeNode]:
        if node is None:
            return None   # Value not found

        if val < node.val:
            node.left = self._delete(node.left, val)
        elif val > node.val:
            node.right = self._delete(node.right, val)
        else:
            # Found the node to delete

            # Case 1: No children
            if node.left is None and node.right is None:
                return None

            # Case 2: One child
            if node.left is None:
                return node.right
            if node.right is None:
                return node.left

            # Case 3: Two children
            # Find inorder successor (smallest in right subtree)
            successor = self.minimum(node.right)
            node.val = successor.val            # Copy successor value
            node.right = self._delete(node.right, successor.val)  # Delete successor

        return node

    # ─── Validation ────────────────────────────────────────────

    def is_valid_bst(self) -> bool:
        """
        Verify the tree satisfies BST property at every node.
        Uses min/max bounds propagated down the tree.
        Time: O(n), Space: O(h)
        """
        def validate(node, min_val=float('-inf'),
                     max_val=float('inf')) -> bool:
            if node is None:
                return True
            if node.val <= min_val or node.val >= max_val:
                return False
            return (validate(node.left, min_val, node.val) and
                    validate(node.right, node.val, max_val))

        return validate(self.root)

    # ─── Utility ───────────────────────────────────────────────

    def inorder(self) -> list:
        """Inorder traversal — returns sorted values for BST."""
        return inorder_recursive(self.root)

    def kth_smallest(self, k: int) -> Optional[int]:
        """
        Find the kth smallest element using inorder traversal.
        Time: O(h + k), Space: O(h)
        """
        count = [0]
        result = [None]

        def inorder(node):
            if node is None or result[0] is not None:
                return
            inorder(node.left)
            count[0] += 1
            if count[0] == k:
                result[0] = node.val
                return
            inorder(node.right)

        inorder(self.root)
        return result[0]

    def lowest_common_ancestor(
        self, p: int, q: int
    ) -> Optional[TreeNode]:
        """
        Find the Lowest Common Ancestor of nodes with values p and q.
        In a BST, exploit the ordering:
        - If both p,q < node → LCA is in left subtree
        - If both p,q > node → LCA is in right subtree
        - Otherwise → current node is LCA

        Time: O(h)
        """
        node = self.root
        while node:
            if p < node.val and q < node.val:
                node = node.left
            elif p > node.val and q > node.val:
                node = node.right
            else:
                return node
        return None

    def __repr__(self):
        return f"BST(inorder={self.inorder()})"


# ─── BST Usage and Verification ────────────────────────────────

bst = BST()
for val in [8, 3, 10, 1, 6, 14, 4, 7, 13]:
    bst.insert(val)

print(f"BST: {bst}")
print(f"Valid BST: {bst.is_valid_bst()}")
print(f"Search 6:  {bst.search_iterative(6)}")
print(f"Search 99: {bst.search_iterative(99)}")
print(f"Min: {bst.minimum().val}")
print(f"Max: {bst.maximum().val}")
print(f"3rd smallest: {bst.kth_smallest(3)}")
print(f"LCA(1, 7): {bst.lowest_common_ancestor(1, 7).val}")
print(f"LCA(4, 14): {bst.lowest_common_ancestor(4, 14).val}")

bst.delete(3)   # Node with two children
print(f"After deleting 3: {bst}")
bst.delete(14)  # Node with one child
print(f"After deleting 14: {bst}")
bst.delete(1)   # Leaf node
print(f"After deleting 1: {bst}")
```

### Balanced Trees

A plain BST degenerates to a linked list when elements are inserted in sorted order — giving O(n) operations instead of O(log n). Balanced trees automatically rebalance on insertion and deletion.

### The Problem with Unbalanced BSTs

```py
# Inserting in sorted order creates a completely skewed tree
bst_bad = BST()
for val in [1, 2, 3, 4, 5, 6, 7]:
    bst_bad.insert(val)

# This tree looks like a linked list:
#   1
#    \
#     2
#      \
#       3
#        \
#         ... (height = n-1, all operations O(n))

print(f"Height of skewed tree: ≈ {len(bst_bad.inorder()) - 1}")
# Search, insert, delete are all O(n) now — same as a linked list
```

### AVL Tree — Conceptual Understanding

An AVL tree (Adelson-Velsky and Landis, 1962) maintains balance by tracking the balance factor of each node:

Balance Factor = height(left subtree) - height(right subtree)

Valid balance factors: -1, 0, +1. Any node that reaches -2 or +2 triggers a rotation.

```py
class AVLNode:
    """AVL Tree node with height tracking."""
    __slots__ = ["val", "left", "right", "height"]

    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
        self.height = 1   # New node is always a leaf


class AVLTree:
    """
    Self-balancing AVL Tree.
    Guarantees O(log n) for all operations by maintaining
    balance factor in [-1, 0, 1] at every node.

    Rebalancing uses four rotation types:
    - LL Rotation (Right Rotation): Left-heavy left child
    - RR Rotation (Left Rotation): Right-heavy right child
    - LR Rotation: Left-heavy right child → Left then Right
    - RL Rotation: Right-heavy left child → Right then Left
    """

    def __init__(self):
        self.root = None

    def _height(self, node) -> int:
        return node.height if node else 0

    def _balance_factor(self, node) -> int:
        return self._height(node.left) - self._height(node.right) if node else 0

    def _update_height(self, node) -> None:
        node.height = 1 + max(self._height(node.left),
                               self._height(node.right))

    def _right_rotate(self, y: AVLNode) -> AVLNode:
        """
        Right rotation (LL case):

        Before:        After:
            y              x
           / \            / \
          x   T3         T1   y
         / \                 / \
        T1  T2              T2  T3
        """
        x = y.left
        T2 = x.right

        # Perform rotation
        x.right = y
        y.left = T2

        # Update heights (y first — it's now lower)
        self._update_height(y)
        self._update_height(x)

        return x   # New root of this subtree

    def _left_rotate(self, x: AVLNode) -> AVLNode:
        """
        Left rotation (RR case):

        Before:        After:
            x              y
           / \            / \
          T1   y          x  T3
              / \        / \
             T2  T3     T1  T2
        """
        y = x.right
        T2 = y.left

        y.left = x
        x.right = T2

        self._update_height(x)
        self._update_height(y)

        return y

    def _rebalance(self, node: AVLNode, val: int) -> AVLNode:
        """
        Rebalance after insertion if needed.
        Four cases based on balance factor and insertion side.
        """
        self._update_height(node)
        bf = self._balance_factor(node)

        # LL Case — inserted into left subtree of left child
        if bf > 1 and val < node.left.val:
            return self._right_rotate(node)

        # RR Case — inserted into right subtree of right child
        if bf < -1 and val > node.right.val:
            return self._left_rotate(node)

        # LR Case — inserted into right subtree of left child
        if bf > 1 and val > node.left.val:
            node.left = self._left_rotate(node.left)
            return self._right_rotate(node)

        # RL Case — inserted into left subtree of right child
        if bf < -1 and val < node.right.val:
            node.right = self._right_rotate(node.right)
            return self._left_rotate(node)

        return node   # Already balanced

    def insert(self, val: int) -> None:
        """Insert while maintaining AVL balance property."""
        self.root = self._insert(self.root, val)

    def _insert(self, node: Optional[AVLNode],
                val: int) -> AVLNode:
        # Standard BST insert
        if node is None:
            return AVLNode(val)
        if val < node.val:
            node.left = self._insert(node.left, val)
        elif val > node.val:
            node.right = self._insert(node.right, val)
        else:
            return node   # Duplicate

        return self._rebalance(node, val)

    def height(self) -> int:
        return self._height(self.root)

    def inorder(self) -> list:
        result = []
        def dfs(node):
            if not node:
                return
            dfs(node.left)
            result.append(node.val)
            dfs(node.right)
        dfs(self.root)
        return result


# Demonstrate: AVL stays balanced even with sorted input
avl = AVLTree()
for val in [1, 2, 3, 4, 5, 6, 7]:
    avl.insert(val)

print(f"AVL height with sorted input: {avl.height()}")  # ≈ 2 (not 6!)
print(f"AVL inorder: {avl.inorder()}")                  # [1,2,3,4,5,6,7]

# Compare: BST with same sorted input
bst_sorted = BST()
for val in [1, 2, 3, 4, 5, 6, 7]:
    bst_sorted.insert(val)

# BST height would be 6 (degenerate linked list)
# AVL height is at most ⌊1.44 log₂(n+2)⌋
```

### Heaps

A heap is a complete binary tree that satisfies the heap property:

- Min-heap: every parent is smaller than or equal to its children

- Max-heap: every parent is greater than or equal to its children

The critical insight: heaps are stored in arrays, not as linked nodes. For a node at index i:

- Left child is at index 2i + 1

- Right child is at index 2i + 2

- Parent is at index (i - 1) // 2

```py
class MinHeap:
    """
    Min-heap implementation from scratch.
    Demonstrates the array-based complete binary tree representation.

    Python's heapq module uses the same logic internally.
    Understanding this helps you debug heap-based algorithms.
    """

    def __init__(self):
        self._data = []

    def _parent(self, i: int) -> int:
        return (i - 1) // 2

    def _left(self, i: int) -> int:
        return 2 * i + 1

    def _right(self, i: int) -> int:
        return 2 * i + 2

    def _swap(self, i: int, j: int) -> None:
        self._data[i], self._data[j] = self._data[j], self._data[i]

    def push(self, val) -> None:
        """
        Insert a value.
        1. Append to end (maintains complete tree property)
        2. Sift up until heap property is restored

        Time: O(log n)
        """
        self._data.append(val)
        self._sift_up(len(self._data) - 1)

    def _sift_up(self, i: int) -> None:
        """Bubble element up until it is ≥ its parent."""
        while i > 0:
            parent = self._parent(i)
            if self._data[i] < self._data[parent]:
                self._swap(i, parent)
                i = parent
            else:
                break

    def pop(self) -> int:
        """
        Remove and return minimum (root).
        1. Swap root with last element
        2. Remove last element (the old root)
        3. Sift down the new root until heap property restored

        Time: O(log n)
        """
        if not self._data:
            raise IndexError("pop from empty heap")
        if len(self._data) == 1:
            return self._data.pop()

        min_val = self._data[0]
        self._data[0] = self._data.pop()   # Move last to root
        self._sift_down(0)
        return min_val

    def _sift_down(self, i: int) -> None:
        """Sink element down until it is ≤ both children."""
        n = len(self._data)

        while True:
            smallest = i
            left = self._left(i)
            right = self._right(i)

            if left < n and self._data[left] < self._data[smallest]:
                smallest = left
            if right < n and self._data[right] < self._data[smallest]:
                smallest = right

            if smallest == i:
                break   # Heap property satisfied

            self._swap(i, smallest)
            i = smallest

    def peek(self) -> int:
        """Return minimum without removing — O(1)."""
        if not self._data:
            raise IndexError("empty heap")
        return self._data[0]

    def heapify(self, arr: list) -> None:
        """
        Build a heap from an arbitrary list in O(n).
        Start from last non-leaf and sift down each node.
        More efficient than n individual pushes (O(n) vs O(n log n)).
        """
        self._data = arr[:]
        # Last non-leaf index: (n//2 - 1)
        for i in range(len(self._data) // 2 - 1, -1, -1):
            self._sift_down(i)

    def __len__(self) -> int:
        return len(self._data)

    def __repr__(self) -> str:
        return f"MinHeap({self._data})"


# ─── Test ──────────────────────────────────────────────────────
heap = MinHeap()
for val in [5, 3, 8, 1, 9, 2, 7]:
    heap.push(val)

print(f"Heap: {heap}")
print(f"Min:  {heap.peek()}")

sorted_vals = []
while heap:
    sorted_vals.append(heap.pop())
print(f"Heap sort result: {sorted_vals}")  # [1, 2, 3, 5, 7, 8, 9]

# heapify in O(n)
heap2 = MinHeap()
heap2.heapify([5, 3, 8, 1, 9, 2, 7])
print(f"After heapify: {heap2}")
```

### Tries

A trie (prefix tree) is a tree where each node represents a character. A path from root to a marked node spells out a complete word. Tries enable O(L) string search where L is the word length — independent of the total number of words stored.

This is directly relevant to AI/ML: every subword tokenizer (BPE, WordPiece, SentencePiece) used in BERT, GPT, LLaMA is built on trie-like prefix matching.

```py
class TrieNode:
    """A single node in a Trie."""
    __slots__ = ["children", "is_end", "count"]

    def __init__(self):
        self.children: dict[str, TrieNode] = {}
        self.is_end: bool = False     # True if this node ends a word
        self.count: int = 0           # Number of words passing through


class Trie:
    """
    Prefix Tree (Trie) implementation.
    Efficient for: autocomplete, spell checking, prefix search,
                   IP routing, tokenization vocabulary lookup.

    Time complexity per operation: O(L) where L = word length
    Space complexity: O(ALPHABET_SIZE × L × N) for N words
    """

    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        """
        Insert a word into the trie.
        Creates nodes for each character if they don't exist.
        Time: O(L)
        """
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
            node.count += 1
        node.is_end = True

    def search(self, word: str) -> bool:
        """
        Return True if the word exists in the trie (exact match).
        Time: O(L)
        """
        node = self._traverse(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> bool:
        """
        Return True if any word in the trie starts with prefix.
        Time: O(L)
        """
        return self._traverse(prefix) is not None

    def _traverse(self, prefix: str) -> Optional[TrieNode]:
        """Follow the path for prefix. Returns last node or None."""
        node = self.root
        for char in prefix:
            if char not in node.children:
                return None
            node = node.children[char]
        return node

    def delete(self, word: str) -> bool:
        """
        Delete a word from the trie.
        Returns True if word was found and deleted.
        Prunes branches that are no longer needed.
        Time: O(L)
        """
        def _delete(node: TrieNode, word: str, depth: int) -> bool:
            if depth == len(word):
                if not node.is_end:
                    return False   # Word doesn't exist
                node.is_end = False
                return True

            char = word[depth]
            if char not in node.children:
                return False

            deleted = _delete(node.children[char], word, depth + 1)
            if deleted:
                node.children[char].count -= 1
                # Prune node if it has no more words passing through
                if node.children[char].count == 0:
                    del node.children[char]
            return deleted

        return _delete(self.root, word, 0)

    def autocomplete(self, prefix: str, max_results: int = 10) -> list[str]:
        """
        Return all words that start with prefix.
        Used in: search engines, IDE autocomplete, chatbot suggestion.

        Time: O(L + output size)
        """
        node = self._traverse(prefix)
        if node is None:
            return []

        results = []

        def dfs(node: TrieNode, current: str) -> None:
            if len(results) >= max_results:
                return
            if node.is_end:
                results.append(current)
            for char, child in sorted(node.children.items()):
                dfs(child, current + char)

        dfs(node, prefix)
        return results

    def count_words_with_prefix(self, prefix: str) -> int:
        """
        Count all words that start with a given prefix.
        Uses the count field stored at each node.
        Time: O(L)
        """
        node = self._traverse(prefix)
        return node.count if node else 0

    def word_count(self) -> int:
        """Total number of unique words in the trie."""
        count = 0
        def dfs(node):
            nonlocal count
            if node.is_end:
                count += 1
            for child in node.children.values():
                dfs(child)
        dfs(self.root)
        return count


# ─── Trie Usage ────────────────────────────────────────────────

trie = Trie()

# Build a mini ML vocabulary
ml_vocab = [
    "model", "modeling", "module",
    "train", "trainer", "training",
    "transformer", "transfer",
    "token", "tokenize", "tokenizer", "tokenization",
    "batch", "batchnorm",
    "loss", "layer", "learn", "learning"
]

for word in ml_vocab:
    trie.insert(word)

print(f"Words in trie: {trie.word_count()}")
print(f"search('model'):        {trie.search('model')}")
print(f"search('mode'):         {trie.search('mode')}")
print(f"starts_with('token'):   {trie.starts_with('token')}")
print(f"starts_with('xyz'):     {trie.starts_with('xyz')}")
print(f"count_with('tran'):     {trie.count_words_with_prefix('tran')}")
print(f"autocomplete('token'):  {trie.autocomplete('token')}")
print(f"autocomplete('tra'):    {trie.autocomplete('tra')}")
print(f"autocomplete('mo'):     {trie.autocomplete('mo')}")

trie.delete("module")
print(f"\nAfter deleting 'module':")
print(f"search('module'):       {trie.search('module')}")
print(f"search('model'):        {trie.search('model')}")   # Unaffected
```

### Segment Trees (Overview)

A segment tree is a binary tree used for range queries and point updates on arrays in O(log n) time. It is important for competitive programming and appears in some ML systems for efficient range-based feature lookups.

```py
class SegmentTree:
    """
    Segment Tree for range sum queries and point updates.

    Time: O(n) build, O(log n) query, O(log n) update
    Space: O(n)

    Real use in ML: range sum queries on sorted feature arrays,
    online learning with range statistics, time series analytics.
    """

    def __init__(self, nums: list):
        self.n = len(nums)
        self.tree = [0] * (4 * self.n)  # 4n is safe upper bound
        if nums:
            self._build(nums, 0, 0, self.n - 1)

    def _build(self, nums: list, node: int, start: int, end: int) -> None:
        if start == end:
            self.tree[node] = nums[start]
            return
        mid = (start + end) // 2
        left_child = 2 * node + 1
        right_child = 2 * node + 2
        self._build(nums, left_child, start, mid)
        self._build(nums, right_child, mid + 1, end)
        self.tree[node] = self.tree[left_child] + self.tree[right_child]

    def query(self, left: int, right: int) -> int:
        """Range sum query for indices [left, right]. Time: O(log n)."""
        return self._query(0, 0, self.n - 1, left, right)

    def _query(self, node: int, start: int, end: int,
               left: int, right: int) -> int:
        if right < start or end < left:
            return 0   # Out of range — identity for sum
        if left <= start and end <= right:
            return self.tree[node]   # Fully within range
        mid = (start + end) // 2
        left_sum = self._query(2*node+1, start, mid, left, right)
        right_sum = self._query(2*node+2, mid+1, end, left, right)
        return left_sum + right_sum

    def update(self, idx: int, val: int) -> None:
        """Point update — set nums[idx] = val. Time: O(log n)."""
        self._update(0, 0, self.n - 1, idx, val)

    def _update(self, node: int, start: int, end: int,
                idx: int, val: int) -> None:
        if start == end:
            self.tree[node] = val
            return
        mid = (start + end) // 2
        if idx <= mid:
            self._update(2*node+1, start, mid, idx, val)
        else:
            self._update(2*node+2, mid+1, end, idx, val)
        self.tree[node] = self.tree[2*node+1] + self.tree[2*node+2]


# Test
training_losses = [2.4, 1.8, 1.5, 1.2, 0.9, 0.7, 0.5, 0.4]
seg_tree = SegmentTree(training_losses)

print(f"Sum of losses epoch 2-5: {seg_tree.query(2, 5):.2f}")  # 1.5+1.2+0.9+0.7
print(f"Sum of losses epoch 0-7: {seg_tree.query(0, 7):.2f}")  # all

seg_tree.update(4, 0.1)   # Epoch 4 had much better performance
print(f"After update, sum 2-5:   {seg_tree.query(2, 5):.2f}")
```

### Trees in AI/ML Systems

### Decision Trees as Literal Trees

The scikit-learn DecisionTreeClassifier builds an explicit binary tree structure. Each internal node is a feature split. Each leaf is a class label. The entire model is a binary tree traversed from root to leaf for each prediction.

```py
from sklearn.tree import DecisionTreeClassifier
from sklearn.datasets import load_iris

iris = load_iris()
dt = DecisionTreeClassifier(max_depth=3, random_state=42)
dt.fit(iris.data, iris.target)

# Access the underlying tree structure
tree = dt.tree_
print(f"Decision tree nodes:  {tree.node_count}")
print(f"Decision tree depth:  {tree.max_depth}")
print(f"Left children:  {tree.children_left[:10]}")
print(f"Right children: {tree.children_right[:10]}")
print(f"Feature splits: {tree.feature[:10]}")
print(f"Thresholds:     {tree.threshold[:10].round(3)}")
# -2 means leaf node
```

### Transformer Attention as Hierarchical Trees

While transformers are not trees structurally, their attention patterns often learn hierarchical tree-like dependency structures — especially in syntactic tasks. This connection between transformers and formal tree grammars is an active research area.

### Abstract Syntax Trees in Code LLMs

Code LLMs like GitHub Copilot and CodeLlama train on code. Code has tree structure — every Python program is an Abstract Syntax Tree. Some code models explicitly use tree structure in their architecture.

```py
import ast

code = """
def train(model, data, lr=0.001):
    optimizer = Adam(model.parameters(), lr=lr)
    for batch in data:
        loss = model(batch)
        loss.backward()
        optimizer.step()
"""

tree = ast.parse(code)
print(ast.dump(tree, indent=2))
# The entire program is a tree of nodes
# FunctionDef → For → Assign → Call → ...
```

### Important Tree Interview Problems

```py
def max_depth(root: Optional[TreeNode]) -> int:
    """
    Maximum depth (height) of a binary tree.
    LeetCode #104.
    """
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))


def is_symmetric(root: Optional[TreeNode]) -> bool:
    """
    Check if a tree is a mirror image of itself.
    LeetCode #101.
    """
    def is_mirror(left, right) -> bool:
        if left is None and right is None:
            return True
        if left is None or right is None:
            return False
        return (left.val == right.val and
                is_mirror(left.left, right.right) and
                is_mirror(left.right, right.left))

    return is_mirror(root.left, root.right) if root else True


def path_sum(root: Optional[TreeNode], target: int) -> bool:
    """
    Check if tree has a root-to-leaf path summing to target.
    LeetCode #112.
    """
    if root is None:
        return False
    if root.left is None and root.right is None:
        return root.val == target
    remaining = target - root.val
    return path_sum(root.left, remaining) or path_sum(root.right, remaining)


def diameter(root: Optional[TreeNode]) -> int:
    """
    Diameter = longest path between any two nodes (in edges).
    The path may or may not pass through the root.
    LeetCode #543.
    Time: O(n)
    """
    max_diam = [0]

    def height(node) -> int:
        if node is None:
            return -1
        left_h = height(node.left)
        right_h = height(node.right)
        # Diameter through this node = left_h + right_h + 2
        max_diam[0] = max(max_diam[0], left_h + right_h + 2)
        return 1 + max(left_h, right_h)

    height(root)
    return max_diam[0]


def right_side_view(root: Optional[TreeNode]) -> list:
    """
    Return the rightmost value at each level.
    LeetCode #199.
    BFS: take the last element of each level.
    """
    if not root:
        return []
    result = []
    queue = deque([root])
    while queue:
        level_size = len(queue)
        for i in range(level_size):
            node = queue.popleft()
            if i == level_size - 1:
                result.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return result


def invert_tree(root: Optional[TreeNode]) -> Optional[TreeNode]:
    """
    Mirror a binary tree — swap left and right at every node.
    LeetCode #226. The famous "invert a binary tree" problem.
    """
    if root is None:
        return None
    root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root


def lowest_common_ancestor_bt(
    root: Optional[TreeNode], p: TreeNode, q: TreeNode
) -> Optional[TreeNode]:
    """
    LCA for a general binary tree (not BST — no ordering to exploit).
    LeetCode #236.
    Key insight: if both p and q are in a subtree, return their LCA.
    If only one is found, return that one (it's the LCA candidate).
    """
    if root is None or root == p or root == q:
        return root

    left = lowest_common_ancestor_bt(root.left, p, q)
    right = lowest_common_ancestor_bt(root.right, p, q)

    if left and right:
        return root   # p and q found in different subtrees — root is LCA
    return left or right   # Both in same subtree


# Quick tests
tree = BinaryTree.from_list([3, 9, 20, None, None, 15, 7])
root = tree.root
print(f"Max depth:     {max_depth(root)}")
print(f"Is symmetric:  {is_symmetric(root)}")
print(f"Diameter:      {diameter(root)}")
print(f"Right view:    {right_side_view(root)}")

sym_tree = BinaryTree.from_list([1, 2, 2, 3, 4, 4, 3])
print(f"Symmetric tree: {is_symmetric(sym_tree.root)}")

path_tree = BinaryTree.from_list([5, 4, 8, 11, None, 13, 4, 7, 2])
print(f"Path sum 22:   {path_sum(path_tree.root, 22)}")
```

### Common Mistakes

### Forgetting the Base Case in Recursive Tree Functions

# WRONG — no base case, causes AttributeError on None.left
def bad_inorder(node):
    bad_inorder(node.left)     # Crashes when node is None
    result.append(node.val)
    bad_inorder(node.right)

# CORRECT — always check for None first
def good_inorder(node):
    if node is None:
        return
    good_inorder(node.left)
    result.append(node.val)
    good_inorder(node.right)

### Confusing Height and Depth

# Height: measured from node DOWN to the farthest leaf
# Depth:  measured from ROOT down to the node
# They are different! A leaf has depth = its level, height = 0
# The root has depth = 0, height = height of the whole tree

### Off-by-One in Height Calculation

# WRONG — empty tree returns 0 but leaf also returns 0 — ambiguous
def wrong_height(node):
    if node is None:
        return 0
    return 1 + max(wrong_height(node.left), wrong_height(node.right))
# Leaf returns 1 with this version — height of single node = 0 is correct

# CORRECT — empty tree returns -1 so leaf returns 0
def correct_height(node):
    if node is None:
        return -1
    return 1 + max(correct_height(node.left), correct_height(node.right))

### Using BST Assumptions on a General Binary Tree

# WRONG — assumes BST ordering for LCA, but tree is not a BST
def wrong_lca(root, p, q):
    if p.val < root.val and q.val < root.val:
        return wrong_lca(root.left, p, q)
    ...
# Only valid for BST! For general binary tree use the postorder approach.

### Interview Questions

### Beginner Level

What is the difference between a binary tree and a binary search tree?

A binary tree is a tree where each node has at most two children — left and right — with no ordering constraint on values. A binary search tree is a binary tree with an additional ordering property: for every node, all values in the left subtree are strictly less than the node's value, and all values in the right subtree are strictly greater. This ordering makes search, insertion, and deletion O(log n) on a balanced BST versus O(n) on a plain binary tree.

What is the difference between inorder, preorder, and postorder traversal?

All three are depth-first traversals that differ only in when the root node is visited relative to its children. Inorder visits Left → Root → Right — it produces sorted output on a BST. Preorder visits Root → Left → Right — used for serialization and copying. Postorder visits Left → Right → Root — children are processed before parent, used for deletion and expression evaluation. A mnemonic: the prefix tells you when the root is visited — Pre=root first, Post=root last, In=root in the middle.

What makes a binary tree balanced and why does it matter?

A binary tree is balanced when the height difference between the left and right subtrees is at most 1 at every node. It matters because the height of the tree determines the time complexity of search, insertion, and deletion — all are O(h). A balanced tree has h = O(log n). An unbalanced tree degenerates to a linked list with h = O(n), turning all operations from O(log n) to O(n).

### Intermediate Level

How does BST deletion work for a node with two children?

When deleting a node with two children you cannot simply remove it because two subtrees would be disconnected. The standard approach is to find the node's inorder successor — the smallest value in its right subtree, which is always the leftmost node of the right subtree. Copy the successor's value into the node being deleted, then delete the successor from the right subtree. The successor has at most one child (no left child), so deleting it falls into the simpler one-child or no-child case.

Explain how a trie works and why it is more efficient than a hash map for prefix search.

A trie stores strings by decomposing them into characters, where each node represents one character and a path from root to a marked node forms a complete word. For prefix search — finding all words starting with a given prefix — a trie is O(L + output_size) where L is the prefix length. A hash map requires O(N) to scan all N stored words and check each one for the prefix. Additionally, a trie naturally groups words by shared prefixes, which a hash map does not. The trade-off is that a trie uses more memory proportional to the total character count.

What is the time complexity of building a heap from n elements?

Building a heap with n individual heappush calls is O(n log n). The heapify operation on an existing array is O(n). The O(n) result for heapify is non-intuitive — the key insight is that most nodes are near the leaves and require little or no sifting. Half the nodes are leaves requiring zero work. A quarter require at most one swap. An eighth require at most two swaps. Summing this geometric series gives O(n) total work.

### Advanced Level

What is the AVL balance condition and what are the four rotation cases?

```py
An AVL tree maintains the invariant that the balance factor — height(left) minus height(right) — is in {-1, 0, +1} at every node. When an insertion violates this, one of four rotations restores balance. LL rotation (right rotation): when a node's left child is left-heavy — pivot on the left child. RR rotation (left rotation): when a node's right child is right-heavy — pivot on the right child. LR rotation: when a node's left child is right-heavy — first left-rotate the left child, then right-rotate the node. RL rotation: when a node's right child is left-heavy — first right-rotate the right child, then left-rotate the node.
```

How does the Morris Traversal achieve O(1) space for inorder traversal?

Morris Traversal achieves O(1) space by temporarily modifying the tree structure. For each node without a left child, visit it and move right. For each node with a left child, find the inorder predecessor — the rightmost node of the left subtree. If the predecessor's right pointer is null, set it to point back to the current node (creating a thread), then move to the left child. If the predecessor's right pointer already points to the current node, the left subtree is done — visit the current node, restore the predecessor's right pointer to null, and move right. This eliminates the need for a stack or recursion while visiting every node exactly twice, giving O(n) time and O(1) space.

### Practical Exercises

Exercise 1: Given a binary tree, return the sum of all values at the deepest level only. Use level-order traversal and return the sum of the last level.

Exercise 2: Implement serialize(root) and deserialize(data) for a binary tree. Serialize to a comma-separated string using preorder traversal with None markers. Deserialize back to the exact same tree structure.

Exercise 3: Given a BST and a target value, find the value in the BST closest to the target. If the tree is balanced this should run in O(log n).

Exercise 4: Build a trie from a list of ML library names. Implement a function that given a prefix returns the most commonly inserted word with that prefix (you will need to track insertion counts at end nodes).

Exercise 5: Given a binary tree, return all root-to-leaf paths as strings in the format "1->2->4". Use DFS with backtracking.

Exercise 6 (Hard): Given a binary tree, find the maximum path sum where the path can start and end at any node (not necessarily root to leaf). LeetCode #124.

### Mini Project: Decision Tree Visualizer

```py
# decision_tree_visualizer.py
# Builds a decision tree from scratch for a classification problem
# and visualizes the tree structure using ASCII art
# Demonstrates trees as the literal foundation of a core ML algorithm

import math
from dataclasses import dataclass, field
from typing import Optional

@dataclass
class DTNode:
    """A node in a decision tree."""
    feature_idx: Optional[int] = None    # Which feature to split on
    threshold: Optional[float] = None    # Split threshold
    left: Optional['DTNode'] = None      # Left subtree (feature <= threshold)
    right: Optional['DTNode'] = None     # Right subtree (feature > threshold)
    is_leaf: bool = False
    prediction: Optional[int] = None    # Class label for leaf nodes
    gini: float = 0.0
    samples: int = 0
    class_counts: dict = field(default_factory=dict)


def gini_impurity(y: list) -> float:
    """Gini impurity: 1 - Σ(p_i²)."""
    if not y:
        return 0.0
    n = len(y)
    counts = {}
    for label in y:
        counts[label] = counts.get(label, 0) + 1
    return 1.0 - sum((c / n) ** 2 for c in counts.values())


def best_split(X: list, y: list) -> tuple:
    """
    Find the best feature and threshold to split on.
    Minimizes weighted average Gini impurity.
    Returns (feature_idx, threshold, left_indices, right_indices).
    """
    best_gini = float('inf')
    best_feat = None
    best_thresh = None
    best_left = None
    best_right = None

    n_features = len(X[0])

    for feat_idx in range(n_features):
        # Get unique thresholds (midpoints between sorted unique values)
        values = sorted(set(row[feat_idx] for row in X))
        thresholds = [(values[i] + values[i+1]) / 2
                      for i in range(len(values) - 1)]

        for thresh in thresholds:
            left_idx  = [i for i, row in enumerate(X)
                         if row[feat_idx] <= thresh]
            right_idx = [i for i, row in enumerate(X)
                         if row[feat_idx] > thresh]

            if not left_idx or not right_idx:
                continue

            left_y  = [y[i] for i in left_idx]
            right_y = [y[i] for i in right_idx]

            n = len(y)
            weighted_gini = (len(left_y)/n  * gini_impurity(left_y) +
                             len(right_y)/n * gini_impurity(right_y))

            if weighted_gini < best_gini:
                best_gini  = weighted_gini
                best_feat  = feat_idx
                best_thresh = thresh
                best_left  = left_idx
                best_right = right_idx

    return best_feat, best_thresh, best_left, best_right


def build_decision_tree(X: list, y: list,
                        depth: int = 0,
                        max_depth: int = 3,
                        min_samples: int = 2) -> DTNode:
    """
    Recursively build a decision tree using CART algorithm.
    Stopping conditions: max depth, min samples, or pure node.
    """
    counts = {}
    for label in y:
        counts[label] = counts.get(label, 0) + 1

    node = DTNode(
        gini=round(gini_impurity(y), 4),
        samples=len(y),
        class_counts=counts
    )

    # Stopping conditions → make a leaf
    if (depth >= max_depth or
        len(y) < min_samples or
        len(set(y)) == 1):
        node.is_leaf = True
        node.prediction = max(counts, key=counts.get)
        return node

    feat, thresh, left_idx, right_idx = best_split(X, y)

    if feat is None:   # No valid split found
        node.is_leaf = True
        node.prediction = max(counts, key=counts.get)
        return node

    node.feature_idx = feat
    node.threshold = round(thresh, 4)

    left_X  = [X[i] for i in left_idx]
    left_y  = [y[i] for i in left_idx]
    right_X = [X[i] for i in right_idx]
    right_y = [y[i] for i in right_idx]

    node.left  = build_decision_tree(left_X,  left_y,  depth+1, max_depth, min_samples)
    node.right = build_decision_tree(right_X, right_y, depth+1, max_depth, min_samples)

    return node


def print_tree(node: DTNode, feature_names: list,
               class_names: list, prefix: str = "",
               is_left: bool = True) -> None:
    """Print the decision tree in ASCII art format."""
    if node is None:
        return

    connector = "├── " if is_left else "└── "
    child_prefix = prefix + ("│   " if is_left else "    ")

    if node.is_leaf:
        label = class_names[node.prediction]
        counts_str = ", ".join(f"{class_names[k]}:{v}"
                               for k, v in node.class_counts.items())
        print(f"{prefix}{connector}[LEAF] Predict: {label} "
              f"| samples={node.samples} "
              f"| gini={node.gini:.3f} "
              f"| ({counts_str})")
    else:
        feat_name = feature_names[node.feature_idx]
        print(f"{prefix}{connector}[SPLIT] {feat_name} <= {node.threshold} "
              f"| samples={node.samples} "
              f"| gini={node.gini:.3f}")
        print_tree(node.left,  feature_names, class_names,
                   child_prefix, is_left=True)
        print_tree(node.right, feature_names, class_names,
                   child_prefix, is_left=False)


def predict(node: DTNode, sample: list) -> int:
    """Traverse the tree to predict a class for one sample."""
    if node.is_leaf:
        return node.prediction
    if sample[node.feature_idx] <= node.threshold:
        return predict(node.left, sample)
    return predict(node.right, sample)


def tree_stats(node: DTNode, depth: int = 0) -> dict:
    """Compute statistics about the built tree."""
    if node.is_leaf:
        return {"leaves": 1, "max_depth": depth, "internal": 0}
    left  = tree_stats(node.left,  depth + 1)
    right = tree_stats(node.right, depth + 1)
    return {
        "leaves":    left["leaves"] + right["leaves"],
        "max_depth": max(left["max_depth"], right["max_depth"]),
        "internal":  left["internal"] + right["internal"] + 1
    }


# ─── Main: Iris-style classification ───────────────────────────

def main():
    # Simplified Iris dataset (sepal_length, petal_length)
    # Classes: 0=Setosa, 1=Versicolor, 2=Virginica
    import random
    random.seed(42)

    X_train = []
    y_train = []

    # Setosa: small sepal, small petal
    for _ in range(20):
        X_train.append([random.uniform(4.0, 5.5),
                         random.uniform(1.0, 2.0)])
        y_train.append(0)

    # Versicolor: medium
    for _ in range(20):
        X_train.append([random.uniform(5.5, 7.0),
                         random.uniform(3.0, 5.0)])
        y_train.append(1)

    # Virginica: large petal
    for _ in range(20):
        X_train.append([random.uniform(6.0, 8.0),
                         random.uniform(4.5, 7.0)])
        y_train.append(2)

    feature_names = ["sepal_length", "petal_length"]
    class_names   = ["Setosa", "Versicolor", "Virginica"]

    print("=" * 60)
    print("  DECISION TREE FROM SCRATCH")
    print("=" * 60)

    # Build the tree
    tree = build_decision_tree(X_train, y_train,
                               max_depth=3, min_samples=2)

    print("\nTree Structure:")
    print("─" * 60)
    print("[ROOT]")
    print_tree(tree, feature_names, class_names, prefix="", is_left=True)

    stats = tree_stats(tree)
    print(f"\nTree Statistics:")
    print(f"  Internal nodes: {stats['internal']}")
    print(f"  Leaf nodes:     {stats['leaves']}")
    print(f"  Max depth:      {stats['max_depth']}")

    # Evaluate
    correct = sum(1 for x, y in zip(X_train, y_train)
                  if predict(tree, x) == y)
    accuracy = correct / len(y_train)
    print(f"\nTraining Accuracy: {accuracy:.1%}")

    # Predict new samples
    print("\nPredictions on new samples:")
    test_samples = [
        ([4.8, 1.5], "Should be Setosa"),
        ([6.2, 4.2], "Should be Versicolor"),
        ([7.1, 5.8], "Should be Virginica"),
    ]
    for sample, description in test_samples:
        pred = predict(tree, sample)
        print(f"  {sample} → {class_names[pred]:12s}  ({description})")

if __name__ == "__main__":
    main()
```

### Chapter Summary

- Trees are hierarchical non-linear structures. Every node has a parent (except the root) and zero or more children

- Binary trees have at most 2 children per node. BSTs add the ordering constraint: left subtree < node < right subtree

- Four traversals: Inorder (L→Root→R, gives sorted output for BST), Preorder (Root→L→R, serialization), Postorder (L→R→Root, deletion), Level-order (BFS, level-by-level)

- BST operations are O(log n) average but O(n) worst case on unbalanced/sorted input

- AVL trees maintain balance factor in {-1, 0, 1} using four rotation types — guarantee O(log n) always

- Heaps are complete binary trees stored as arrays. Min-heap root = minimum. heapify is O(n), individual pushes are O(log n)

- Tries enable O(L) string operations where L = string length — used in autocomplete, spell checking, and LLM tokenizers

- Segment trees support range queries and point updates in O(log n) — useful for range-based ML features

- Decision trees in scikit-learn are literal binary trees traversed during prediction

### Cheat Sheet

# Build tree from list (LeetCode format)
tree = BinaryTree.from_list([1, 2, 3, None, None, 4, 5])

# Traversals (recursive)
def inorder(node):
    if not node: return
    inorder(node.left); visit(node); inorder(node.right)

def preorder(node):
    if not node: return
    visit(node); preorder(node.left); preorder(node.right)

def postorder(node):
    if not node: return
    postorder(node.left); postorder(node.right); visit(node)

# Level-order (BFS)
from collections import deque
q = deque([root])
while q:
    node = q.popleft(); visit(node)
    if node.left:  q.append(node.left)
    if node.right: q.append(node.right)

# BST insert (recursive)
def insert(node, val):
    if not node: return TreeNode(val)
    if val < node.val: node.left  = insert(node.left, val)
    else:              node.right = insert(node.right, val)
    return node

# BST search
def search(node, val):
    while node:
        if val == node.val: return node
        node = node.left if val < node.val else node.right

# Height
def height(node):
    if not node: return -1
    return 1 + max(height(node.left), height(node.right))

# Trie
trie = Trie()
trie.insert("word")
trie.search("word")       # True
trie.starts_with("wor")  # True
trie.autocomplete("wor")  # ["word"]

# Heap (Python)
import heapq
h = []; heapq.heappush(h, val); heapq.heappop(h)
heapq.heapify(list)
heapq.nlargest(k, iterable)

### Revision Notes

- BST inorder → sorted sequence (use this in interviews to verify BST property)

- Height of leaf = 0; height of empty tree = -1

- BST worst case = sorted input → linked list → O(n) — use AVL or Red-Black in production

- AVL: balance factor = height(left) - height(right) ∈ {-1, 0, 1}

- Heap parent at (i-1)//2; left child at 2i+1; right child at 2i+2

- heapify = O(n); n heappushes = O(n log n)

- Trie operations O(L) per word regardless of vocabulary size N

- LCA in BST: both smaller → go left; both larger → go right; otherwise → current node is LCA

- Always handle the None base case first in recursive tree functions

### Further Reading

- LeetCode Tree Problems: https://leetcode.com/tag/tree

- Visualgo Tree Visualization: https://visualgo.net/en/bst

- CP-Algorithms Segment Tree: https://cp-algorithms.com/data_structures/segment_tree.html

- Stanford CS166 Balanced BSTs: https://web.stanford.edu/class/cs166

- Scikit-learn Decision Tree Internals: https://scikit-learn.org/stable/modules/tree.html

### Assignment

Build a complete ML Hyperparameter Search Tree:

- Implement a SearchTree that stores hyperparameter configurations (dicts) at each node, where the key ordering is based on validation accuracy (BST property on accuracy score)

- Support insert(config, accuracy), best_config() (maximum accuracy), configs_above(threshold) (all configs with accuracy above threshold)

- Add a Trie-based config name index — each config has a string name and the trie supports prefix-based config lookup

- Implement prune(min_accuracy) — remove all leaf nodes with accuracy below the threshold, then repeat until no more leaves can be pruned

- Track tree balance and print a warning if the tree becomes unbalanced (height > 2 × log2(n))

- Run a simulation: insert 20 random hyperparameter configs with random accuracies, find the top 3, prune configs below 0.75, and print the final tree structure

CHECKPOINT: Current Position: Part 5 → Chapter 31 Complete Next: Part 5 → Chapter 32: Graphs

Type "Continue" to proceed to Chapter 32.

## Part 5: Data Structures & Algorithms

