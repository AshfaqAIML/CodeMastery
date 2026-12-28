---
lesson_id: DATA-STRUCTURES-CH08-L02
title: "Why Balance Matters"
chapter_id: DATA-STRUCTURES-CH08
course_id: DATA-STRUCTURES
status: completed
order: 2
---

# Why Balance Matters

## Why this matters

A binary search tree can be perfectly correct and still perform poorly. Consider inserting the numbers 10, 20, 30, 40 and 50 into an empty ordinary BST in that order. Each new number is larger than the previous ones, so it becomes the right child of the last node. The tree turns into a chain.

The main promise of a search tree is that comparisons help us avoid examining large parts of the data. A chain loses much of that advantage. This is why **balance** is important.

## Learning objectives

- Explain why operation costs depend on tree height.
- Compare a balanced tree with a degenerate, chain-shaped tree.
- Show how insertion order affects an ordinary BST.
- Distinguish the BST ordering rule from the balance condition.
- Explain why self-balancing trees are useful.

## Height determines the work

A search starts at the root and follows one path down to the target or to an empty child. If that path contains h edges, the algorithm performs at most about h + 1 key comparisons. The time is therefore O(h).

In a tree with a good shape, each level can hold roughly twice as many nodes as the level above it. The number of possible positions grows quickly as the tree gets deeper. This means a tree with many nodes can still have a relatively small height.

![Balanced tree compared with a degenerate chain.](./02-balanced-vs-degenerate.svg)

For a perfect binary tree with 1,023 nodes, there are 10 edges from the root to the deepest leaves. A chain of 1,023 nodes has 1,022 edges. A search near the bottom of the first tree may inspect around 11 nodes; the same search in the chain may inspect more than a thousand.

For a balanced tree, height grows on the order of log n. For a chain, height grows on the order of n. The data structure's shape changes the cost of the same search procedure.

## The sorted-insertion trap

Compare these two insertion sequences.

**Sequence A:** 10, 20, 30, 40, 50

Every new item is greater than the current node, so insertion repeatedly follows the right child. The result resembles a linked list.

**Sequence B:** 30, 20, 40, 10, 25, 35, 50

The first key is near the middle of the range. Later keys are placed on both sides, making the tree much shallower.

Both trees obey the BST invariant. The difference is shape, not correctness. This is a crucial distinction: ordinary BST performance depends on the order in which keys arrive.

## Balance is not the same as ordering

Two separate properties are involved:

- **BST ordering** tells us where keys belong. Every left-subtree key is smaller than the node, and every right-subtree key is greater.
- **Balance** describes the shape of the tree. Its left and right subtrees should not become excessively different in height.

A tree can be balanced but not obey the BST ordering rule. It can also obey the BST ordering rule while being extremely unbalanced. A search tree needs both correct ordering and a controlled height to provide reliable ordered lookup performance.

## Balance factor

A common way to measure local height difference is the **balance factor**:

\[
BF(node) = height(left) - height(right)
\]

A positive value means the left subtree is taller. A negative value means the right subtree is taller. A value of zero means both sides have equal height.

AVL trees, introduced in the next lesson, require each node's balance factor to be -1, 0 or +1. Other self-balancing trees use different rules, but the goal is similar: stop the height from growing like a chain.

## Why not simply insert the middle value first?

If all keys are known in advance and updates are rare, choosing middle values first can create a well-shaped BST. But in a live system, values usually arrive over time. The program may not know all future keys, and repeated updates can gradually change the shape.

A self-balancing BST does not rely on the caller to provide a helpful insertion order. It performs local restructuring after updates to preserve a height guarantee. AVL and red-black trees are examples. A B-tree uses a different multi-key node design to remain shallow and suit page-oriented storage.

## Worked investigation

Create two trees containing the same 15 keys.

- Tree A: insert 1, 2, 3, …, 15 in ascending order.
- Tree B: insert 8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13 and 15.

Measure each tree's height using the convention in this course: an empty tree has height -1 and a leaf has height 0.

Then search for 15 in both trees and count the comparisons. The key set is identical, but the path lengths will be very different. This is a simple experiment that shows why a complexity statement must mention the shape or height of the tree.

## Complexity comparison

| Tree shape | Height for n nodes | Search / insert / delete |
|---|---:|---:|
| Well-balanced | O(log n) | O(log n) |
| Degenerate chain | O(n) | O(n) |

The table describes the height-based behaviour. The balanced row applies only when the structure actively maintains a suitable balance condition. An ordinary BST has no such guarantee for arbitrary insertion order.

## Practical exercise

1. Draw the BST created by inserting 5, 10, 15, 20 and 25 in order.
2. Draw a second BST with the same keys, inserting 15, 10, 20, 5, 12, 18 and 25.
3. Count the comparisons needed to find 25 in each tree.
4. Explain why both trees are valid BSTs even though their performance differs.
5. Explain one reason a live application cannot always rely on inserting the middle value first.

### Answer guidance

The ascending sequence produces a chain. The second order places the median first and distributes the other values across both sides. Both maintain the BST ordering invariant. The first tree is slow because its height is linear; the second is shallower. A live application may not know future keys or control their arrival order.

## Common mistakes

- Saying a BST is always O(log n).
- Confusing the number of nodes with the height.
- Assuming a balanced shape automatically means keys are correctly ordered.
- Measuring only successful searches; unsuccessful searches also follow a path to an empty child.
- Believing a one-time balanced insertion order prevents later degeneration.

## Summary

The height of a BST determines the work needed by operations that follow a root-to-leaf path. A balanced tree keeps height small, while a degenerate tree behaves like a chain. An ordinary BST can degenerate when input arrives in an unfavourable order, so self-balancing structures are needed when predictable performance matters.

## Key terminology

- **Balanced tree:** A tree whose shape keeps subtree heights within a defined limit.
- **Degenerate tree:** A tree whose shape is chain-like.
- **Balance factor:** Left-subtree height minus right-subtree height.
- **Self-balancing BST:** An ordered search tree that restructures itself after updates.
- **Height:** The number of edges on the longest path from the root to a leaf.
- **BST invariant:** The ordering rule that keeps smaller keys left and larger keys right.

## Knowledge assessment

1. Why is the cost of BST search O(h)?
2. What is the height of a chain containing 8 nodes when height is counted in edges?
3. How can sorted input create a degenerate BST?
4. How is balance different from BST ordering?
5. What does a positive balance factor indicate?
6. Why do live systems benefit from self-balancing trees?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- AVL tree overview: https://en.wikipedia.org/wiki/AVL_tree
- Red-black tree overview: https://en.wikipedia.org/wiki/Red%E2%80%93black_tree
