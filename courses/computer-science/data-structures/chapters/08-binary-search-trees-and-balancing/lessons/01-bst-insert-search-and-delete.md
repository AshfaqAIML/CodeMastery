---
lesson_id: DATA-STRUCTURES-CH08-L01
title: "BST Insert, Search and Delete"
chapter_id: DATA-STRUCTURES-CH08
course_id: DATA-STRUCTURES
status: completed
order: 1
---

# BST Insert, Search and Delete

## Why this matters

Imagine a library catalogue containing thousands of book records. A librarian needs to locate a book by its catalogue number, add new books and remove old records. A **binary search tree (BST)** is one way to organise keys so that each comparison tells us which part of the tree to inspect next.

A BST is not automatically fast. Its performance depends on its height and shape. This lesson explains the ordering rule, the three common operations and the cases where an ordinary BST becomes inefficient.

## Learning objectives

By the end of this lesson, you should be able to:

- State the BST ordering rule for entire subtrees.
- Search for a key and insert a new key while preserving that rule.
- Explain deletion of a leaf, a node with one child and a node with two children.
- Trace a worked example and explain why the root reference may change.
- Analyse the operations in terms of tree height.

## The BST ordering rule

A **binary tree** is a tree in which each node has at most two children. A **binary search tree** adds an ordering condition. For a node containing a key:

- Every key in its left subtree is smaller than the node's key.
- Every key in its right subtree is greater than the node's key.

The rule applies to every descendant, not only the immediate children. For example, if 20 is the root and 12 is in its left subtree, every descendant of that 12 must also be smaller than 20.

![BST ordering: smaller keys are left and larger keys are right.](./01-bst-ordering.svg)

This lesson uses distinct keys to keep the main algorithms clear. A real implementation must choose a duplicate policy: reject duplicate keys, store a count, or keep a collection of values for one key. Different policies change the details of insertion and deletion.

## Searching for a key

Start at the root and compare the target with the current key:

1. If they are equal, the key has been found.
2. If the target is smaller, move to the left child.
3. If the target is greater, move to the right child.
4. If the required child is empty, the key is not in the tree.

Every comparison discards the current node and one entire subtree from further consideration. The algorithm therefore follows one downward path rather than scanning every node.

~~~python
def search(root, key):
    current = root

    while current is not None:
        if key == current.key:
            return current
        if key < current.key:
            current = current.left
        else:
            current = current.right

    return None
~~~

The function returns the node when found and None otherwise. It does not change the tree.

## Inserting a new key

Insertion follows the same comparisons as search. Continue until the position where the required child is empty, then place a new node there.

~~~python
class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None


def insert(root, key):
    if root is None:
        return Node(key)

    if key < root.key:
        root.left = insert(root.left, key)
    elif key > root.key:
        root.right = insert(root.right, key)
    # Equal keys are ignored in this example.

    return root
~~~

Notice that the function returns the root. If the original tree is empty, the first insertion creates a new root. At a deeper level, the recursive call returns the updated child root, which is assigned back to root.left or root.right. The caller must keep the returned root:

~~~python
root = None
for value in [8, 3, 10, 1, 6, 14, 4, 7, 13]:
    root = insert(root, value)
~~~

The inserted values are not stored in sorted array order. They are placed according to comparisons, and the resulting shape depends on insertion order.

## Deleting a key

Deletion is more complicated because removing a node must not break the BST ordering rule. There are three structural cases.

### Case 1: the node is a leaf

A **leaf** has no children. Remove it by making the parent's reference to it empty. No other subtree needs to move.

### Case 2: the node has one child

Connect the parent directly to the node's only child. The child takes the removed node's place. This works because all values in that child subtree already lie on the correct side of the removed node's parent.

### Case 3: the node has two children

Choose the **inorder successor**, the smallest key in the node's right subtree. Copy that key into the node being deleted, then remove the successor from its original position.

Why does this work? The successor is greater than every key in the deleted node's left subtree, and it is no greater than the remaining keys in the right subtree. Also, the successor cannot have a left child: if it did, that child would be smaller and would contradict the successor being the minimum. Its original removal is therefore reduced to the leaf or one-child case.

~~~python
def minimum(node):
    if node is None:
        raise ValueError("minimum requires a non-empty subtree")

    while node.left is not None:
        node = node.left
    return node


def delete(root, key):
    if root is None:
        return None

    if key < root.key:
        root.left = delete(root.left, key)
    elif key > root.key:
        root.right = delete(root.right, key)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left

        successor = minimum(root.right)
        root.key = successor.key
        root.right = delete(root.right, successor.key)

    return root
~~~

As with insertion, keep the returned root: deleting the root of a tree with one child replaces the root reference with that child. Deleting a missing key leaves the tree unchanged.

## Trace a complete example

Insert the keys 8, 3, 10, 1, 6, 14, 4, 7 and 13.

To search for 7:

- Compare with 8. Since 7 is smaller, move left.
- Compare with 3. Since 7 is larger, move right.
- Compare with 6. Since 7 is larger, move right.
- Compare with 7. The key is found.

Now delete 3. It has two children, 1 and 6. The smallest key in its right subtree is 4, so 4 is its inorder successor. Replace 3 with 4, then remove the original 4 from the left child of 6. The ordering rule remains valid.

## Complexity: think in terms of height

Let h be the number of edges on the longest path from the root to a leaf.

| Operation | Time |
|---|---:|
| Search | O(h) |
| Insert | O(h) |
| Delete | O(h) |
| Find minimum or maximum | O(h) |
| Traverse every node | O(n) |

When a BST is reasonably balanced, its height is proportional to log n, so root-to-leaf operations can take O(log n). If the tree becomes a chain, the height is O(n), and an operation may inspect almost every node. An ordinary BST does not automatically maintain balance; the next lessons explain why that matters and how self-balancing trees repair their shape.

## Practical exercise

Build a BST by inserting 12, 5, 18, 2, 9, 15 and 19.

1. Draw the tree after each insertion.
2. Trace a search for 15.
3. Delete 5. Identify its inorder successor.
4. Delete 18. State which deletion case applies.
5. Insert the keys in ascending order instead. Compare the final height.

### Answer guidance

The search for 15 compares 12, 18 and 15. The successor of 5 is 9. When deleting 18 from this example, it has two children (15 and 19); its successor is 19. Ascending insertion produces a one-sided chain, demonstrating that insertion order affects height.

## Common mistakes

- Checking only immediate children rather than all keys in each subtree.
- Assuming every binary tree is a BST.
- Forgetting to return the replacement child after deleting a node with zero or one child.
- Copying a successor's key without removing its original node.
- Claiming all ordinary BST operations are O(log n).
- Failing to define how duplicate keys are handled.

## Summary

A BST combines binary branching with an ordering rule. Search and insertion follow one path from the root. Deletion preserves order by handling leaf, one-child and two-child cases; the two-child case commonly uses the inorder successor. The cost is O(h), so maintaining a small height is essential for good performance.

## Key terminology

- **BST invariant:** Every key in the left subtree is smaller and every key in the right subtree is larger.
- **Successor:** The next larger key; for a node with a right subtree, its right subtree's minimum.
- **Predecessor:** The next smaller key.
- **Leaf:** A node with no children.
- **Height:** The number of edges on a longest downward path.
- **Inorder traversal:** Visit left subtree, node, then right subtree; for a BST with distinct keys, this produces sorted order.

## Knowledge assessment

1. State the BST invariant using the words entire subtree.
2. Why does a search follow only one branch at each node?
3. What are the three deletion cases?
4. Why does the inorder successor work for a two-child deletion?
5. Why must insertion and deletion return a root reference?
6. What is the worst-case time for search in a degenerate BST?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- CLRS, Introduction to Algorithms, binary search trees.
- C++ associative containers: https://en.cppreference.com/w/cpp/container
