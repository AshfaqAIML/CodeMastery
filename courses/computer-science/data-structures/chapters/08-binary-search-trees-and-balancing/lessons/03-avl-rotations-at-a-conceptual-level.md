---
lesson_id: DATA-STRUCTURES-CH08-L03
title: "AVL Rotations at a Conceptual Level"
chapter_id: DATA-STRUCTURES-CH08
course_id: DATA-STRUCTURES
status: completed
order: 3
---

# AVL Rotations at a Conceptual Level

## Why this matters

An ordinary BST can become a chain when keys arrive in an unfavourable order. An **AVL tree** is a self-balancing BST that checks the height difference between the left and right subtrees of every node. When an insertion or deletion makes a node too unbalanced, the tree repairs its shape using a small operation called a **rotation**.

Rotations let the tree change its shape without changing the sorted order of its keys.

## Learning objectives

- Define the AVL balance condition and balance factor.
- Recognise the four imbalance patterns: LL, RR, LR and RL.
- Explain and trace left and right rotations.
- Understand why rotations preserve the BST ordering rule.
- Describe the height updates needed after a rotation.

## AVL balance condition

An AVL tree is a binary search tree in which, for every node, the heights of its left and right subtrees differ by at most one.

Using the convention from this course, an empty subtree has height -1 and a leaf has height 0. The **balance factor** is:

\[
BF(node) = height(left) - height(right)
\]

A node is locally balanced when its balance factor is -1, 0 or +1. If it becomes +2, the left side is too tall. If it becomes -2, the right side is too tall. The tree then needs a repair.

After inserting or deleting a key, the program walks back toward the root, updates heights and checks ancestors. A change deep in the tree can affect the balance of several ancestors, so the repair process must continue up the path.

## Single rotation: right rotation

A right rotation is used for a left-left (LL) imbalance. The left child of the unbalanced node moves up, and the old root moves down to become its right child.

![Right rotation: 20 becomes the parent of 10 and 30.](./03-right-rotation.svg)

Suppose the local subtree has:

- y as the unbalanced root.
- x as its left child.
- x.right as a middle subtree.

After a right rotation, x becomes the new local root, y becomes x.right, and the middle subtree becomes y.left.

The middle subtree must be moved carefully. All of its keys are greater than x but smaller than y, so it belongs between those two nodes. Moving it to y.left preserves the BST ordering.

~~~python
def rotate_right(y):
    x = y.left
    middle = x.right

    x.right = y
    y.left = middle

    update_height(y)  # old root becomes lower; update it first
    update_height(x)  # new root depends on the updated child height
    return x
~~~

The helper update_height(node) should set the node's height to one plus the maximum of its children's heights. It should use -1 for an empty child. The caller must reconnect the returned node as the root of the local subtree.

## Mirror operation: left rotation

A left rotation is the mirror image. It is used for a right-right (RR) imbalance. The right child moves up, the old root becomes its left child, and the right child's left subtree moves to the old root's right link.

~~~python
def rotate_left(x):
    y = x.right
    middle = y.left

    y.left = x
    x.right = middle

    update_height(x)
    update_height(y)
    return y
~~~

Again, the middle subtree is not discarded. Before the rotation it contains keys greater than x and smaller than y; after the rotation it remains between them.

A rotation changes only a constant number of links and updates a constant number of heights. The rotation itself therefore takes O(1) time.

## Four imbalance patterns

The four cases are named by the direction from the unbalanced node to the heavy grandchild.

- **LL — left-left:** The left subtree is too tall, and its left side is taller. Perform one right rotation.
- **RR — right-right:** The right subtree is too tall, and its right side is taller. Perform one left rotation.
- **LR — left-right:** The left subtree is too tall, but the left child leans to the right. First rotate that child left, then rotate the unbalanced node right.
- **RL — right-left:** The right subtree is too tall, but the right child leans to the left. First rotate that child right, then rotate the unbalanced node left.

![LL, RR, LR and RL patterns with repair directions.](./04-avl-four-cases.svg)

The double rotations solve the cases where a single rotation would leave one side too tall. They first turn the inward lean into an outer lean, then perform the appropriate single rotation.

## Recognising the cases by insertion order

Use three inserted keys:

- Insert 30, 20, 10: the path from 30 to the new key goes left, then left. This is LL; rotate right at 30.
- Insert 10, 20, 30: the path goes right, then right. This is RR; rotate left at 10.
- Insert 30, 10, 20: the path goes left, then right. This is LR; rotate left at 10, then right at 30.
- Insert 10, 30, 20: the path goes right, then left. This is RL; rotate right at 30, then left at 10.

After each repair, inspect the inorder traversal. It must still produce the keys in sorted order. This is a useful correctness check because rotations are intended to preserve the sequence, not to change the values or their ordering.

## A general rebalancing decision

The following is the central logic used after a child subtree has changed. It assumes that height(node), balance_factor(node) and the two rotations are already available.

~~~text
rebalance(node):
    update_height(node)
    balance = height(left) - height(right)

    if balance > 1:               # left side too tall
        if balance_factor(node.left) < 0:
            node.left = rotate_left(node.left)   # LR
        return rotate_right(node)                 # LL or repaired LR

    if balance < -1:              # right side too tall
        if balance_factor(node.right) > 0:
            node.right = rotate_right(node.right) # RL
        return rotate_left(node)                  # RR or repaired RL

    return node
~~~

A complete AVL insertion or deletion routine must also reconnect each returned subtree root to its parent and continue checking ancestors. Deletion has an additional detail: after removing a node, the child balance factor can be zero, so the case checks must be designed for both insertion and deletion rather than copied blindly from one example.

## Practical exercise

Insert each sequence into an initially empty AVL tree:

1. 30, 20, 10
2. 10, 20, 30
3. 30, 10, 20
4. 10, 30, 20

For every sequence:

- Draw the tree after each insertion.
- Identify the first unbalanced node.
- Name the case.
- State the first rotation.
- Draw the final tree and write its inorder traversal.

### Answer guidance

The final tree for each three-key sequence is rooted at 20, with 10 as the left child and 30 as the right child. The inorder traversal is 10, 20, 30 in every case. The repair types are respectively LL, RR, LR and RL.

## Common mistakes

- Rotating in the wrong direction.
- Forgetting to reconnect the middle subtree.
- Returning the old root instead of the new local root.
- Updating the new root's height before updating the lower node.
- Treating every imbalance as a single rotation.
- Assuming a rotation can repair a tree that never satisfied BST ordering.
- Forgetting to continue checking ancestors after an insertion or deletion.

## Complexity

Each rotation takes O(1) time. An AVL tree keeps its height O(log n), so search, insertion and deletion follow O(log n) root-to-leaf paths, with only a bounded amount of restructuring at each affected level. The exact implementation needs to maintain heights correctly; incorrect metadata can lead to incorrect balancing decisions.

## Summary

AVL trees preserve BST ordering while limiting local subtree-height differences. They repair imbalance using left and right rotations. LL and RR use one rotation; LR and RL use two. Rotations preserve inorder key order, but the implementation must move middle subtrees, update heights in the correct order and return the new local root.

## Key terminology

- **AVL tree:** A self-balancing BST where each node's subtree heights differ by at most one.
- **Balance factor:** Left-subtree height minus right-subtree height.
- **Rotation:** A local rearrangement that preserves BST ordering.
- **LL / RR:** Outer-side imbalance cases repaired by one rotation.
- **LR / RL:** Inner-side imbalance cases repaired by two rotations.
- **Inorder traversal:** Left subtree, node, right subtree.
- **Rebalancing:** Updating heights and applying rotations to restore the AVL condition.

## Knowledge assessment

1. What balance factors are allowed in an AVL tree?
2. Which rotation repairs an LL imbalance?
3. Which two rotations repair an LR imbalance, and in what order?
4. Why must the middle subtree be reattached during a rotation?
5. Why is the lower node's height updated first?
6. Why must the caller use the root returned by a rotation?
7. Why should deletion logic account for a child balance factor of zero?

## Further reading

- AVL tree overview: https://en.wikipedia.org/wiki/AVL_tree
- Open Data Structures: https://opendatastructures.org/
- CLRS, Introduction to Algorithms, balanced search trees.
