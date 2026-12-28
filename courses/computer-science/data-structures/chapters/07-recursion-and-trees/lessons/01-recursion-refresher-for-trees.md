---
lesson_id: DATA-STRUCTURES-CH07-L01
title: "Recursion Refresher for Trees"
chapter_id: DATA-STRUCTURES-CH07
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 70
order: 1
---

# Recursion Refresher for Trees

## Why recursion matters

Imagine opening a set of nested boxes. One box may contain smaller boxes, and each smaller box may contain more boxes. You can solve the same task at every level: open a box, inspect its contents, and repeat for each smaller box. This is the central idea of **recursion**: a function solves a problem by calling itself on smaller parts of that problem.

Trees are naturally recursive. A tree may contain smaller trees hanging from its branches. Once you understand the pattern, operations such as counting nodes, measuring height and visiting every value become much easier to express.

## Learning objectives

- Identify the base case and recursive case in a function.
- Trace recursive calls and returns using a call stack.
- Explain why tree algorithms naturally use recursion.
- Write recursive functions over a simple binary-tree node.
- Recognise infinite recursion and missing base cases.

## The two essential parts

Every safe recursive function needs:

1. **Base case:** the smallest situation that can be answered immediately. It stops the recursion.
2. **Recursive case:** a step that makes the remaining problem smaller and calls the function again.

A countdown makes the pattern visible:

~~~python
def countdown(n):
    if n <= 0:          # base case
        print("Done")
        return
    print(n)
    countdown(n - 1)    # smaller problem

countdown(3)
~~~

The output is 3, 2, 1, Done. Each call waits for the next call to finish before it returns. These waiting calls form the **call stack**, much like a stack of plates: the most recently started call finishes first.

![Recursive calls descend to a base case, then return in reverse order.](./01-recursion-call-stack.svg)

## A binary tree as nested smaller problems

A **tree** is a structure made of nodes connected in parent-child relationships. A **binary tree** is a tree where each node has at most two children, commonly called left and right. A missing child is represented by None in Python.

~~~python
class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

tree = Node(
    "A",
    Node("B", Node("D"), Node("E")),
    Node("C", None, Node("F"))
)
~~~

The root is A. Its left subtree begins at B and its right subtree begins at C. Each child can itself be viewed as the root of a smaller tree. That is why recursion fits.

## The recursive template

For a tree operation, ask:

- What should happen if the current node is empty?
- What should happen at this node?
- What should happen to the left subtree?
- What should happen to the right subtree?
- How should the results be combined?

~~~python
def visit_all(node):
    if node is None:       # base case: empty tree
        return
    print(node.value)      # work at current node
    visit_all(node.left)   # solve left subtree
    visit_all(node.right)  # solve right subtree

visit_all(tree)
~~~

The function handles the current node, then delegates the two smaller tree problems to itself. This example prints each node once.

## Trace the calls

For the tree A with children B and C, and B with children D and E, the calls begin:

1. visit_all(A): print A.
2. visit_all(B): print B.
3. visit_all(D): print D.
4. visit_all(None): return immediately.
5. visit_all(None): return immediately.
6. visit_all(E): print E, then return after its empty children.
7. Return to A, then visit C and its subtree.

The output is A, B, D, E, C, F. The order depends on where the current-node work is placed relative to the recursive calls.

## A second example: sum the values

~~~python
def tree_sum(node):
    if node is None:
        return 0
    return node.value + tree_sum(node.left) + tree_sum(node.right)

numbers = Node(10, Node(4), Node(6))
assert tree_sum(numbers) == 20
~~~

The base case returns 0 because an empty tree contributes nothing to the sum. The recursive case adds the current value to the sums of the two smaller trees.

## Complexity and limitations

If a tree has n nodes and each node is processed once, this traversal takes O(n) time. The recursive call stack uses O(h) space, where h is the tree height. A balanced tree has height around log n; a chain-shaped tree can have height n. Deep recursion may exceed a language's recursion limit, so iterative algorithms can be preferable for very deep structures.

## Exercises

1. Write a recursive function that counts nodes.
2. Write a function that returns the number of leaves (nodes with no children).
3. Trace the calls for a chain A → B → C.
4. Change tree_sum so it returns the maximum value, using None as the empty-tree result carefully.
5. Explain why the base case must be checked before accessing node.value.
6. Create a deliberately broken recursive function and explain why it never reaches a base case.

**Answer guidance:** Count nodes with 0 for None and 1 + left count + right count otherwise. A leaf has no left and no right child. A chain of n nodes has recursive depth n.

## Common mistakes

- Forgetting the base case.
- Writing a recursive call that does not make the problem smaller.
- Accessing node.value before checking whether node is None.
- Assuming recursive calls return in the same order they started.
- Confusing tree height with the total number of nodes.
- Ignoring recursion depth on a very unbalanced tree.

## Summary and terminology

Recursion solves a problem through smaller versions of itself. A base case stops the process; a recursive case makes progress. Trees fit this model because each child is the root of a smaller subtree. Every recursive tree function should define what an empty tree means.

| Term | Meaning |
|---|---|
| Recursion | A function calling itself on smaller problems |
| Base case | Situation answered without another recursive call |
| Recursive case | Step that reduces the problem and calls again |
| Node | One item in a tree |
| Root | Top node of a tree |
| Child | Node directly below another node |
| Subtree | A node together with its descendants |
| Call stack | Records active function calls and where they resume |

## Knowledge check

1. What two parts should a recursive function contain?
2. Why is None a useful base case for tree algorithms?
3. Why does recursion fit a tree's structure?
4. What is stored in the call stack?
5. What is the time complexity of visiting every node once?
6. How does a chain-shaped tree affect recursive stack space?

## Further reading

- Python tutorial — defining functions: https://docs.python.org/3/tutorial/controlflow.html#defining-functions
- Open Data Structures: https://opendatastructures.org/
- Runestone — Recursion: https://runestone.academy/
