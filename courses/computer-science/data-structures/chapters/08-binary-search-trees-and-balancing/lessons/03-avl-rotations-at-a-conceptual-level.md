---
lesson_id: DATA-STRUCTURES-CH08-L03
chapter_id: DATA-STRUCTURES-CH08
course_id: DATA-STRUCTURES
title: "AVL Rotations at a Conceptual Level"
status: completed
order: 3
---

# AVL Rotations at a Conceptual Level

An **AVL tree** is a BST in which the left and right subtree heights differ by at most one at every node. Its balance factor is height(left) − height(right), so valid values are −1, 0 and +1.

A **rotation** is a local rearrangement that changes tree shape while preserving the inorder key sequence.

![Right rotation: 20 becomes the parent of 10 and 30.](./03-right-rotation.svg)

## Single rotations

A right rotation lifts the left child and moves the old root down to the right. A left rotation is its mirror. The middle subtree must be reattached between the two nodes so that key ranges remain valid.

## Four cases

- **LL:** outer-left heavy; one right rotation.
- **RR:** outer-right heavy; one left rotation.
- **LR:** left child leans right; left rotation at child, then right rotation at root.
- **RL:** right child leans left; right rotation at child, then left rotation at root.

![LL, RR, LR and RL patterns with repair directions.](./04-avl-four-cases.svg)

~~~python
def rotate_right(y):
    x = y.left
    middle = x.right
    x.right = y
    y.left = middle
    update_height(y)  # lower node first
    update_height(x)
    return x

def rotate_left(x):
    y = x.right
    middle = y.left
    y.left = x
    x.right = middle
    update_height(x)
    update_height(y)
    return y
~~~

Assume update_height sets height to 1 + max(child heights), with empty-child height −1. A rotation itself changes a constant number of links: O(1). Full AVL insertion and deletion must also update ancestor heights and select the right case.

## Trace and practise

- Insert 30, 20, 10: LL, right rotation.
- Insert 10, 20, 30: RR, left rotation.
- Insert 30, 10, 20: LR.
- Insert 10, 30, 20: RL.

Why update the lower node's height first? Because the new root's height depends on it. Draw all four cases and verify inorder order stays unchanged.

Common errors: wrong direction, losing the middle subtree, not returning the new local root, and updating heights in the wrong order.

Further reading: https://en.wikipedia.org/wiki/AVL_tree
