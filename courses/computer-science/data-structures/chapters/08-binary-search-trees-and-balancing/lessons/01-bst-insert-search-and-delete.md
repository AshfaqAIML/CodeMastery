---
lesson_id: DATA-STRUCTURES-CH08-L01
chapter_id: DATA-STRUCTURES-CH08
course_id: DATA-STRUCTURES
title: "BST Insert, Search and Delete"
status: completed
order: 1
---

# BST Insert, Search and Delete

A **binary search tree (BST)** stores distinct keys using one rule: every key in a node's left subtree is smaller, and every key in its right subtree is larger. This global rule—not merely the immediate children—makes searching possible.

![BST ordering: smaller keys are left and larger keys are right.](./01-bst-ordering.svg)

## Search and insertion

Compare the target with the current key. Equal means found; smaller means move left; larger means move right. Insertion follows the same path and attaches a node at the first empty link.

~~~python
class Node:
    def __init__(self, key):
        self.key = key
        self.left = self.right = None

def search(root, key):
    while root:
        if key == root.key:
            return root
        root = root.left if key < root.key else root.right
    return None

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.key:
        root.left = insert(root.left, key)
    elif key > root.key:
        root.right = insert(root.right, key)
    return root
~~~

This implementation ignores duplicate keys. A production system must document a duplicate policy.

## Deletion: three cases

- **Leaf:** remove it; the parent link becomes empty.
- **One child:** replace the node with its only child.
- **Two children:** copy the inorder successor (the smallest key in the right subtree), then delete that successor from its original position.

~~~python
def minimum(node):
    while node.left:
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

## Worked example

Insert 8, 3, 10, 1, 6, 14, 4, 7, 13. Searching for 7 visits 8 → 3 → 6 → 7. To delete 3, its successor is 4. Copy 4 into the node and remove the original 4.

## Complexity and practice

Search, insertion, deletion, minimum and maximum take O(h), where h is tree height. This is O(log n) for a balanced tree but O(n) for a chain.

1. Insert 12, 5, 18, 2, 9, 15, 19; trace search for 15.
2. Delete 5; identify its successor.
3. Explain why copying the successor without removing its old node is incorrect.

**Check:** Explain the three deletion cases and why the cost is O(h), not always O(log n). Avoid checking only immediate children or forgetting to return a replacement child.

Further reading: https://opendatastructures.org/
