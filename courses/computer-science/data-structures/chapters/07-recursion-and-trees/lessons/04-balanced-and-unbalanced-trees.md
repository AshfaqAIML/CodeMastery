---
lesson_id: DATA-STRUCTURES-CH07-L04
title: "Balanced and Unbalanced Trees"
chapter_id: DATA-STRUCTURES-CH07
course_id: DATA-STRUCTURES
status: completed
difficulty: intermediate
estimated_minutes: 80
order: 4
---

# Balanced and Unbalanced Trees

## Shape changes performance

Two trees can contain exactly the same number of values but behave very differently. One may spread nodes across both sides; another may lean like a line of dominoes. The shape determines height, and height affects the cost of many tree operations.

## Learning objectives

- Explain balanced, unbalanced and degenerate tree shapes.
- Compare logarithmic and linear height.
- Explain why balance matters for search-tree operations.
- Distinguish a balanced shape from a binary search tree's ordering rule.
- Recognise that balance definitions vary across tree families.

## Balanced and degenerate shapes

A tree is **balanced** when its height stays small relative to its number of nodes. For many balanced search trees, height is O(log n). A **degenerate tree** resembles a linked list: each node has only one child, so height becomes O(n).

![Balanced tree height grows slowly; a degenerate tree becomes a long chain.](./05-balanced-vs-degenerate.svg)

For a perfect binary tree with h edges from root to leaf, the number of nodes is 2^(h+1) - 1. Therefore its height grows logarithmically as node count grows. In a chain of n nodes, height is n - 1.

## Why height affects operations

A binary search tree can decide whether to continue left or right after comparing a target with the current value. It follows one root-to-leaf path. If the tree is balanced, that path is O(log n). If the tree is degenerate, it may contain n nodes, giving O(n) search, insertion and deletion.

A plain binary tree does not automatically support ordered search. Balance alone does not create the search ordering rule; a binary search tree needs both an ordering invariant and a suitable shape.

## Compare the costs

| Shape | Height for n nodes | Search in a BST |
|---|---:|---:|
| Balanced | O(log n) | O(log n) |
| Degenerate chain | O(n) | O(n) |
| Arbitrary binary tree without ordering | Up to O(n) | O(n) general search |

## Check height with code

~~~python
def height(node):
    if node is None:
        return -1
    return 1 + max(height(node.left), height(node.right))

def is_height_balanced(node):
    # Educational O(n^2) version: simple, but recalculates heights.
    if node is None:
        return True
    difference = abs(height(node.left) - height(node.right))
    return (
        difference <= 1
        and is_height_balanced(node.left)
        and is_height_balanced(node.right)
    )
~~~

This version checks that the left and right subtree heights differ by at most one at every node. It is easy to understand, but can take O(n^2) time on a chain because height is recalculated repeatedly.

A more efficient version computes height and balance together, returning a special failure marker as soon as an imbalance is found.

~~~python
def balanced_height(node):
    if node is None:
        return -1
    left_height = balanced_height(node.left)
    if left_height is None:
        return None
    right_height = balanced_height(node.right)
    if right_height is None:
        return None
    if abs(left_height - right_height) > 1:
        return None
    return 1 + max(left_height, right_height)

def is_height_balanced_fast(node):
    return balanced_height(node) is not None
~~~

Each node is processed once, so the efficient version is O(n) time and O(h) recursive stack space. This is a teaching definition of height-balanced; specific self-balancing tree families have their own invariants and rotation rules.

## How self-balancing trees maintain shape

Self-balancing search trees adjust their structure after updates. An **AVL tree** maintains a strict height-balance condition. A **red-black tree** uses node colours and rules that guarantee logarithmic height without requiring the same strict local balance as AVL. Both use rotations: local rearrangements that preserve the search ordering while changing the shape.

These structures are studied in the next chapter, where the ordering invariant and balancing mechanisms are combined in detail.

## Exercises

1. Draw a balanced tree and a chain with seven nodes. Compare their heights.
2. Explain why a balanced BST search is logarithmic.
3. Explain why a balanced ordinary binary tree is not necessarily searchable by comparing left and right values.
4. Implement the efficient balance check and test an empty tree, a single node and a chain.
5. Explain the difference between AVL and red-black balancing at a high level.
6. Why is the simple balance checker O(n^2) on some trees?

**Answer guidance:** A seven-node perfect tree has height 2; a seven-node chain has height 6. A balanced tree has short height, but BST search also needs the ordering invariant. The simple checker recomputes subtree heights at many ancestors.

## Common mistakes

- Treating every binary tree as a binary search tree.
- Assuming balance means exactly equal left and right subtree sizes.
- Claiming all balanced-tree families use the same rule.
- Forgetting that a chain has linear height.
- Assuming a balanced shape alone makes arbitrary lookup logarithmic.
- Ignoring the cost of repeatedly recalculating height.

## Summary and terminology

Tree height controls the length of root-to-leaf paths. Balanced search trees keep height logarithmic, while a degenerate chain has linear height. Balance and search ordering are separate properties. AVL and red-black trees use different invariants to preserve efficient operations.

| Term | Meaning |
|---|---|
| Balanced tree | Tree whose height remains small relative to node count |
| Degenerate tree | Tree shaped like a chain |
| Height-balanced | Left and right subtree heights differ within a defined bound |
| Binary search tree | Binary tree with an ordering invariant |
| Rotation | Local rearrangement preserving search order |
| AVL tree | Self-balancing BST with strict height-balance rule |
| Red-black tree | Self-balancing BST using colour-based invariants |

## Knowledge check

1. What is the height of a chain containing n nodes?
2. What is the height order of a balanced search tree?
3. Does a balanced binary tree automatically satisfy BST ordering?
4. Why can a degenerate BST have O(n) search?
5. What does a tree rotation preserve?
6. Why is a one-pass balance checker more efficient?

## Further reading

- Open Data Structures — Binary Search Trees: https://opendatastructures.org/
- AVL tree overview: https://en.wikipedia.org/wiki/AVL_tree
- Red-black tree overview: https://en.wikipedia.org/wiki/Red%E2%80%93black_tree
