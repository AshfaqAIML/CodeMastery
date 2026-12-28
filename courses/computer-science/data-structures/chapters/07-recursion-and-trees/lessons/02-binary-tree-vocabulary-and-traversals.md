---
lesson_id: DATA-STRUCTURES-CH07-L02
title: "Binary Tree Vocabulary and Traversals"
chapter_id: DATA-STRUCTURES-CH07
course_id: DATA-STRUCTURES
status: completed
difficulty: intermediate
estimated_minutes: 75
order: 2
---

# Binary Tree Vocabulary and Traversals

## Why tree vocabulary matters

A family tree, organisation chart and folder system all show relationships that branch. A **tree** is a collection of nodes connected without cycles, organised around a root. A **binary tree** allows each node at most two children: left and right.

## Learning objectives

- Identify root, parent, child, sibling, leaf, edge, depth and height.
- Distinguish a binary tree from a binary search tree.
- Implement preorder, inorder and postorder traversals.
- Trace traversal orders by hand and verify them with code.

## Tree vocabulary

- **Root:** the starting node at the top.
- **Parent / child:** a node and the nodes directly below it.
- **Siblings:** nodes sharing the same parent.
- **Leaf:** a node with no children.
- **Edge:** a connection between a parent and child.
- **Depth:** number of edges from the root to a node; root depth is 0.
- **Height of a node:** number of edges on the longest downward path from it to a leaf.
- **Subtree:** a node together with all descendants below it.

![Binary tree showing root, child relationships, leaves and levels.](./02-binary-tree-anatomy.svg)

A binary tree is not automatically sorted. A **binary search tree** is a special binary tree with an ordering rule for values. That distinction matters: traversals work on any binary tree, while search-tree operations rely on the ordering rule.

## Three depth-first traversals

A traversal is a systematic way to visit every node. Depth-first traversal follows a branch before moving to another branch.

![Preorder, inorder and postorder differ in when the current node is visited.](./03-tree-traversal-orders.svg)

For each node:
- **Preorder:** visit node, then left subtree, then right subtree.
- **Inorder:** visit left subtree, then node, then right subtree.
- **Postorder:** visit left subtree, then right subtree, then node.

~~~python
def preorder(node):
    if node is None:
        return []
    return [node.value] + preorder(node.left) + preorder(node.right)

def inorder(node):
    if node is None:
        return inorder_empty
    return inorder(node.left) + [node.value] + inorder(node.right)

def postorder(node):
    if node is None:
        return []
    return postorder(node.left) + postorder(node.right) + [node.value]

inorder_empty = []
root = Node("A", Node("B", Node("D"), Node("E")), Node("C", None, Node("F")))
assert preorder(root) == ["A", "B", "D", "E", "C", "F"]
assert inorder(root) == ["D", "B", "E", "A", "C", "F"]
assert postorder(root) == ["D", "E", "B", "F", "C", "A"]
~~~

The functions return lists for clarity. For large trees, appending to a shared output list can avoid repeated list construction.

## Trace a small tree

For root A, left child B, right child C, and B's children D and E:
- Preorder: A, B, D, E, C.
- Inorder: D, B, E, A, C.
- Postorder: D, E, B, C, A.

Notice that inorder visits the left subtree before the parent, but it does not sort arbitrary tree values. It produces sorted order only when the tree obeys the binary-search-tree ordering property.

## Complexity

Each traversal visits every node once: O(n) time. Recursive stack space is O(h), where h is tree height. The returned list itself uses O(n) additional space.

## Exercises

1. Draw a six-node binary tree and label its root, leaves, siblings and depths.
2. Calculate preorder, inorder and postorder for your drawing.
3. Implement all three traversals with an output list parameter.
4. Explain why inorder traversal of an arbitrary binary tree is not necessarily sorted.
5. Count the leaves in a tree with only a root and two children.
6. Compare a binary tree and a binary search tree.

**Answer guidance:** A node with no children is a leaf. A binary search tree adds an ordering invariant; the general binary tree does not.

## Extended trace: compare the traversal orders

Use this tree:

~~~text
        A
       / \
      B   C
     / \   \
    D   E   F
~~~

Preorder visits A, then explores B and its descendants, then C and its descendants. Its sequence is A, B, D, E, C, F. This is useful when the parent must be processed before its children, such as copying a tree structure or recording a hierarchy from top to bottom.

Inorder first completes the left subtree, visits the current node and then processes the right subtree. Its sequence is D, B, E, A, C, F. Inorder has a special property for a binary search tree: because smaller keys are stored to the left and larger keys to the right, inorder produces sorted keys. A general binary tree has no such ordering guarantee.

Postorder completes both children before visiting the parent. Its sequence is D, E, B, F, C, A. This order is useful when a parent operation depends on results from both child subtrees, such as deleting every node or calculating a value from child results.

For each recursive traversal, the base case is an empty node. It performs no visit and returns immediately. The recursive calls process the left and right children in the order required by the traversal. The difference among the three algorithms is only the location of the visit statement; the recursive structure is otherwise the same.

## Additional practice: trace an irregular tree

Draw a tree in which the root has only a right child, and that child has only a left child. Write preorder, inorder and postorder. Then add a second leaf to the root's left side and trace again. This helps distinguish missing children from missing levels: a binary tree does not have to be full or perfectly balanced.

When reporting a tree's height or node depth, state the measurement convention. In this course, depth and height count edges: the root depth is zero, a leaf height is zero, and an empty tree has height minus one.

## Common mistakes

- Calling every binary tree a binary search tree.
- Mixing the three visit orders.
- Counting nodes instead of edges when using the definitions in this lesson.
- Assuming the root has depth 1; here it has depth 0.
- Assuming inorder always sorts values.
- Forgetting that an empty tree returns an empty traversal.

## Summary and terminology

Trees describe hierarchical relationships. A binary tree has at most two children per node. Preorder, inorder and postorder differ only in when the current node is processed relative to its subtrees. Each traversal is O(n).

| Term | Meaning |
|---|---|
| Binary tree | Tree where each node has at most two children |
| Leaf | Node with no children |
| Depth | Edges from root to node |
| Height | Longest downward edge path to a leaf |
| Traversal | A systematic visit order |
| Preorder | Node, left, right |
| Inorder | Left, node, right |
| Postorder | Left, right, node |

## Knowledge check

1. How many children can a binary-tree node have?
2. What is the root's depth under this lesson's convention?
3. State the three depth-first traversal orders.
4. Does inorder sort every binary tree?
5. What is the time complexity of a complete traversal?
6. What extra property makes a binary search tree different?

## Further reading

- Open Data Structures — Binary Trees: https://opendatastructures.org/
- Python data structures: https://docs.python.org/3/tutorial/datastructures.html
