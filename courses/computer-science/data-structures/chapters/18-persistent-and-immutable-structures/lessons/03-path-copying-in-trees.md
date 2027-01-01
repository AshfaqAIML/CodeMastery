---
lesson_id: DATA-STRUCTURES-CH18-L03
title: "Path Copying in Search Trees"
chapter_id: DATA-STRUCTURES-CH18
course_id: DATA-STRUCTURES
status: completed
order: 3
difficulty: advanced
estimated_minutes: 50
---

# Path Copying in Search Trees

## Why this matters

A binary search tree stores values according to an ordering rule. A normal insertion follows one path and eventually changes a child reference. If the tree is persistent, the old root must still describe the old tree. A simple technique called **path copying** achieves this: create new nodes from the changed leaf back toward the root, and reuse every subtree that was not changed.

The number of copied nodes is related to the height of the search path, not the total number of nodes. This is why tree shape has a direct effect on persistent update cost.

![A persistent tree update creates new nodes on one root-to-leaf path and shares untouched subtrees.](./05-path-copying-tree.svg)

## Learning objectives

- Explain why an in-place tree update breaks older versions.
- Implement persistent binary search tree insertion with path copying.
- Identify which nodes are new and which subtrees are shared.
- Relate update allocation to tree height.

## The binary search tree rule

For each node, every key in its left subtree is smaller than the node's key, and every key in its right subtree is larger. Searching compares the target key with the current node and follows one child. Insertion follows the same path until it reaches an empty child position.

The ordinary mutable operation might attach a new leaf by assigning a left or right field. If this node is reachable from an older version, that assignment changes the old version too. A persistent insertion must never modify a node reachable from an existing root.

## Path copying in four steps

Imagine inserting key 6 into a tree whose search path is 8 → 3 → 5 → empty right child.

1. Create a new leaf containing 6.
2. Create a new copy of node 5, using the new leaf as its right child and reusing its unchanged left child.
3. Create a new copy of node 3, pointing to the new copy of 5 and reusing its unchanged left subtree.
4. Create a new copy of node 8, pointing to the new copy of 3 and reusing its unchanged right subtree.

The new root is a complete new version. The previous root still points to the old path. Subtrees that were not on the search path are shared between both versions.

![Version roots point to separate copied paths while reusing unaffected subtrees.](./06-tree-version-roots.svg)

## An immutable search-tree node

This implementation stores a count for duplicate keys instead of placing equal keys arbitrarily on the left or right. The frozen node is immutable, and the insertion function returns a new root.

```python
from dataclasses import dataclass


@dataclass(frozen=True)
class TreeNode:
    key: int
    count: int = 1
    left: "TreeNode | None" = None
    right: "TreeNode | None" = None


def insert(node, key):
    if node is None:
        return TreeNode(key)

    if key == node.key:
        return TreeNode(
            node.key, node.count + 1, node.left, node.right
        )

    if key < node.key:
        new_left = insert(node.left, key)
        return TreeNode(node.key, node.count, new_left, node.right)

    new_right = insert(node.right, key)
    return TreeNode(node.key, node.count, node.left, new_right)


def contains(node, key):
    while node is not None:
        if key == node.key:
            return True
        node = node.left if key < node.key else node.right
    return False


root0 = None
root1 = insert(root0, 8)
root2 = insert(root1, 3)
root3 = insert(root2, 5)
root4 = insert(root3, 6)

assert not contains(root3, 6)
assert contains(root4, 6)
assert contains(root3, 5)
```

When the recursion returns, each call builds a replacement node for the path. The unchanged child reference is passed into the new node as-is. If the inserted key already exists, one replacement node is created with a larger count. The old node and its count remain unchanged.

## How many nodes are allocated?

Let h be the number of existing nodes on the search path. A persistent insertion into an empty position creates one leaf plus one replacement for each ancestor on the path. This is h + 1 new nodes under this counting convention. In an implementation that treats the empty child position as the final path level, the total is still proportional to the path length: O(h).

For a reasonably balanced tree, h is O(log n), so an update allocates O(log n) nodes. For a badly skewed tree, h can be O(n), and update allocation can also be O(n). Path copying preserves the shape; it does not automatically balance the tree. A persistent AVL or red-black tree needs immutable versions of its balancing rotations as well. Those designs still copy changed nodes, but the exact reconstruction is more involved.

An important point: this method does not copy every node in the tree. Suppose the root has 1,000,000 descendants but a search path has height 20. Only roughly 21 nodes may be new, while the large untouched subtrees remain shared.

## Deletion and rotations

Deletion can also use path copying. The function first finds the key, creates replacement nodes along the path back to the root, and reuses unaffected branches. If the node has two children, the algorithm may replace its key with its in-order successor and then persistently delete that successor from the right subtree. The number of copied nodes remains related to the paths changed.

Balanced trees add another layer. A rotation changes a small group of relationships. To preserve older versions, construct fresh nodes for the rotated portion rather than editing the existing nodes. Every other subtree reference can remain shared. This is a general pattern: any local pointer rewrite becomes construction of new immutable nodes.

## Version roots are the history handles

The root references act as version identifiers. Keeping root3 means version 3 remains available. Creating root4 does not invalidate it. A user interface may store a selected root for each undo step. A database-like system may store roots in an indexed version table.

![Successive roots preserve the tree state that existed after each insertion.](./06-tree-version-roots.svg)

There is no need to duplicate the entire tree for each version. A root can point to a mostly shared node graph. However, retaining many roots can keep old nodes alive. Later lessons examine that lifetime cost.

## Common mistakes

- Reassigning a child pointer on a node reachable from an old root.
- Copying the full tree instead of copying only the modified path.
- Assuming every tree has logarithmic height.
- Forgetting to return the new root from every recursive call.
- Reusing a mutable child node whose contents may later change.
- Treating path copying as a balancing algorithm.

## Exercises with answer guidance

1. An insertion path contains 12 existing nodes before the empty child. About how many new nodes are needed? **Guidance:** one new leaf plus 12 copied ancestors, or 13 nodes with this implementation.
2. A tree has 100,000 nodes but height 18. What determines path-copy update allocation? **Guidance:** height, not total node count.
3. Why does a sorted insertion sequence cause trouble for this plain BST? **Guidance:** it can become a chain, making height and update allocation O(n).
4. How can a persistent rotation preserve the old version? **Guidance:** create new nodes for the rotated local structure; do not change existing nodes.

## Knowledge check

- What does path copying duplicate? **Answer:** the nodes along the changed root-to-leaf path.
- What happens to an untouched sibling subtree? **Answer:** the new version reuses the same subtree reference.
- What is persistent insertion cost in a balanced tree? **Answer:** O(log n) new nodes and time proportional to the path length, excluding application-specific payload costs.

## Summary

Path copying makes tree updates persistent by rebuilding the changed path from the leaf back to the root. The untouched subtrees are shared. The update creates O(h) nodes, where h is tree height. Balanced trees keep h small; a plain unbalanced BST may still degrade to linear height.

## Key terminology

- **Path copying:** rebuilding immutable nodes along the path affected by an update.
- **Search path:** the sequence of nodes visited when locating a key or insertion position.
- **Subtree:** a node and every descendant reachable from it.
- **Root version:** the root reference that identifies one complete tree state.
- **In-order successor:** the next key in sorted order within a binary search tree.
- **Rotation:** a local rearrangement used by balanced search trees.
- **Height:** the number of levels on the longest root-to-leaf path.
- **Duplicate count:** the number of occurrences stored for one equal key.

## Further reading

- Driscoll et al., “Making Data Structures Persistent,” 1989.
- MIT OpenCourseWare, advanced data structures.
- Okasaki, Purely Functional Data Structures, 1998.
