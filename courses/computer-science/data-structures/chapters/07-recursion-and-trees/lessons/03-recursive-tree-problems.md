---
lesson_id: DATA-STRUCTURES-CH07-L03
title: "Recursive Tree Problems"
chapter_id: DATA-STRUCTURES-CH07
course_id: DATA-STRUCTURES
status: completed
difficulty: intermediate
estimated_minutes: 80
order: 3
---

# Recursive Tree Problems

## Turn tree questions into smaller questions

A tree often asks for a whole-tree answer that can be assembled from answers about its left and right subtrees. This lesson develops a reliable pattern for height, depth, node count, leaf count and searching.

## Learning objectives

- Define height and depth using a consistent edge-count convention.
- Calculate node count, leaf count and height recursively.
- Search a general binary tree.
- State the time and stack-space costs of recursive tree problems.

## The combine pattern

For each function, decide what an empty tree contributes, then combine the current node with results from its children.

![Recursive tree calculations return child answers and combine them at the parent.](./04-recursive-tree-calculations.svg)

~~~python
def count_nodes(node):
    if node is None:
        return 0
    return 1 + count_nodes(node.left) + count_nodes(node.right)

def count_leaves(node):
    if node is None:
        return 0
    if node.left is None and node.right is None:
        return 1
    return count_leaves(node.left) + count_leaves(node.right)

def height(node):
    # Height counts edges; an empty tree has height -1.
    if node is None:
        return -1
    return 1 + max(height(node.left), height(node.right))

def contains(node, target):
    if node is None:
        return False
    if node.value == target:
        return True
    return contains(node.left, target) or contains(node.right, target)
~~~

The empty-tree height is defined as -1 so a leaf has height 0. Some books define height by counting nodes instead; either convention is valid if it is used consistently.

## Worked example

Consider a root A with left child B and right child C, while B has children D and E. There are five nodes and three leaves: D, E and C. The root's height is 2 edges because the longest path A → B → D contains two edges.

The recursive count is:
- count_nodes(A) = 1 + count_nodes(B) + count_nodes(C)
- count_nodes(B) = 1 + 1 + 1 = 3
- count_nodes(C) = 1 + 0 + 0 = 1
- count_nodes(A) = 1 + 3 + 1 = 5

## Depth of a particular value

Depth is measured from the root, so a recursive search can carry the current depth as an argument.

~~~python
def find_depth(node, target, depth=0):
    if node is None:
        return None
    if node.value == target:
        return depth
    left_result = find_depth(node.left, target, depth + 1)
    if left_result is not None:
        return left_result
    return find_depth(node.right, target, depth + 1)
~~~

This works for a general binary tree and returns None if the value is absent. If duplicate values exist, it returns the first match in preorder search order.

## Complexity

Counting, height and general search may need to inspect every node: O(n) time. Recursive auxiliary space is O(h). A balanced tree has h = O(log n), while a chain can have h = O(n). Search can stop early when a match is found, but its worst case remains O(n).

## Exercises

1. Implement a function that returns the sum of all node values.
2. Implement find_depth and test root, leaf and missing values.
3. For a seven-node perfect binary tree, calculate node count, leaf count and height.
4. Explain why empty-tree height is -1 under the edge-count convention.
5. Modify contains to count how many nodes match a target.
6. Trace height on a chain of four nodes.

**Answer guidance:** A perfect binary tree with three levels has seven nodes, four leaves and height 2. A four-node chain has height 3. The empty tree has height -1 so a leaf's height becomes 0.

## Common mistakes

- Mixing node-count and edge-count definitions of height.
- Returning 0 for empty height while claiming height counts edges.
- Forgetting to combine both child results.
- Assuming a general tree search can use binary-search ordering.
- Using a false-like value that is also a valid result instead of None for missing depth.
- Ignoring worst-case recursion depth.

## Summary and terminology

Tree problems become manageable when each function defines its empty-tree result and combines child answers. Node count, leaf count, height and general search take O(n) worst-case time and O(h) recursive stack space.

| Term | Meaning |
|---|---|
| Node count | Number of nodes in the tree |
| Leaf count | Number of nodes with no children |
| Height | Longest downward path, measured here in edges |
| Depth | Distance in edges from root |
| General search | Search that may inspect both subtrees |
| Auxiliary space | Extra memory used by the algorithm |

## Knowledge check

1. What does count_nodes return for None?
2. Under edge counting, what is the height of a leaf?
3. Why can a general tree search require O(n) time?
4. What is the recursive stack-space cost in terms of tree height?
5. How many leaves does a perfect three-level binary tree have?
6. Why should missing depth be represented by None?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python recursion and functions: https://docs.python.org/3/tutorial/controlflow.html
