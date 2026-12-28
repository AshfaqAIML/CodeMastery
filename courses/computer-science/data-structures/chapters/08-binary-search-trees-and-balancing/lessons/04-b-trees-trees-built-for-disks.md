---
lesson_id: DATA-STRUCTURES-CH08-L04
title: "B-Trees: Trees Built for Disks"
chapter_id: DATA-STRUCTURES-CH08
course_id: DATA-STRUCTURES
status: completed
order: 4
---

# B-Trees: Trees Built for Disks

## Why this matters

A binary tree makes at most two choices at each node. That is a natural shape for learning search-tree ideas, but it is not always the best way to organise large records on storage devices.

Databases and file systems often read and write data in fixed-size **pages** or blocks. Retrieving another page can be far more expensive than comparing several keys already loaded into memory. A **B-tree** is designed to keep many sorted keys in each node so that one page can guide a search among many ranges.

## Learning objectives

- Explain why a B-tree node stores multiple keys.
- Describe how keys divide the ranges assigned to child pointers.
- Trace search through a multi-key node.
- Explain insertion overflow and node splitting.
- Compare the storage goals of B-trees with the height-balancing goals of AVL trees.

## The central idea

A binary search tree node stores one key and has at most two children. A B-tree node can store several keys in sorted order and have several children.

For example, consider a node with separator keys 20 and 50. Its children represent three ranges:

- The left child contains keys smaller than 20.
- The middle child contains keys greater than 20 and smaller than 50.
- The right child contains keys greater than 50.

![A multi-key B-tree node divides key ranges among child pointers.](./05-btree-node.svg)

With k separator keys, an internal node can have up to k + 1 child ranges. Each key helps the search choose the next child. The wider node means the tree can branch more strongly and remain shallow even when it stores many records.

## The properties that keep the tree balanced

A B-tree is not just a node containing an arbitrary number of keys. Its rules constrain the number of keys and children each node may hold. These rules depend on the chosen B-tree order or minimum-degree convention.

The important high-level properties are:

- Keys inside each node remain sorted.
- Child pointers represent the ranges between those keys.
- A node cannot exceed its permitted key capacity.
- Except for special root rules, nodes must meet a minimum occupancy requirement.
- All leaves occur at the same depth, so the tree remains balanced.

Different textbooks and implementations use different definitions for order and minimum degree. For that reason, always state which convention is in use before quoting exact minimum and maximum key-count formulas.

## Searching through a B-tree

Searching follows the key ranges:

1. Read the current node.
2. Compare the target with the sorted separator keys.
3. If a key matches, the search is complete.
4. Otherwise choose the child whose range contains the target.
5. Repeat until the target is found or the search reaches a leaf without a match.

Suppose a node contains 20, 50 and 80. A target of 63 belongs in the child range between 50 and 80. The node does not need a separate binary-tree level for every comparison; it can use the several keys already read into memory.

A search can still require comparisons within each node. The main storage advantage is that each page visit examines multiple separator keys and can select among many child ranges.

## Insertion and node splitting

A B-tree keeps each node within its capacity. When a new key is inserted into a node that still has room, it is placed in sorted order.

When the node is already full, the insertion can cause an **overflow**. The general repair is a **split**:

1. Divide the overflowing node's keys into two groups.
2. Promote a separator key from the middle to the parent.
3. Keep the smaller keys in one node and larger keys in another.
4. Divide the child pointers consistently with the key ranges.
5. If the parent also overflows, split it too.

If the root overflows, the split creates a new root containing the promoted separator. The tree gains one level, and the leaves remain at the same depth.

The exact split position and occupancy calculations depend on the B-tree variant's capacity convention. The principle is consistent: split an overfull node and promote a separator so that the sorted ranges remain correct.

## A small conceptual example

Imagine a node that is allowed to contain at most three keys. It currently holds:

~~~text
[20 | 40 | 60]
~~~

An insertion of 50 would create:

~~~text
[20 | 40 | 50 | 60]
~~~

That exceeds the capacity. A split can promote one middle separator to the parent and leave the remaining keys in two child nodes. The parent now directs searches to the correct smaller or larger range.

This is a conceptual illustration, not a complete insertion trace for every B-tree degree. A real implementation must also move the relevant child pointers and handle parent overflow.

## B-tree versus AVL tree

| Feature | AVL tree | B-tree |
|---|---|---|
| Keys per node | One | Multiple |
| Typical branching | At most two children | Many children |
| Main balancing idea | Limit subtree-height difference | Limit node occupancy and keep leaves at equal depth |
| Main design pressure | Keep comparison paths short | Reduce storage-page visits |
| Common setting | In-memory ordered structures | Database and file-system indexes |

Both structures maintain ordered search behaviour, but they are designed for different storage and performance environments. A B-tree is not simply an AVL tree with more child pointers.

Many database systems use B-tree variants, including B+ trees. A B+ tree commonly keeps record references or records in leaves and uses internal nodes as separators; leaves may also be linked for efficient range scans. The exact design depends on the database engine.

## Why the page idea matters

Suppose the data set is too large to keep every record in memory. A search structure that visits one new storage page for every comparison could cause many slow reads. A B-tree aims to place enough separator keys in each page that each visit eliminates a large part of the remaining search space.

This is why its nodes are often sized with storage pages in mind. The goal is not only to reduce CPU comparisons. It is to reduce the number of expensive trips to another storage block.

## Practical exercise

Imagine a B-tree node with separator keys 15, 35 and 70.

1. How many child ranges does it define?
2. Which child range should contain 26?
3. Which child range should contain 82?
4. Why must keys inside a node remain sorted?
5. What happens when a full node overflows?
6. What can happen if the root itself splits?

### Answer guidance

Three separator keys define four child ranges: below 15, between 15 and 35, between 35 and 70, and above 70. The value 26 uses the second range and 82 uses the final range. Sorted keys make range selection possible. Overflow leads to a split and promotion of a separator. If the root splits, a new root is created and the tree becomes one level taller.

## Common mistakes

- Calling a B-tree a binary tree.
- Assuming B-tree order terminology is identical across all books and implementations.
- Forgetting that the keys inside each node must be sorted.
- Promoting a separator without dividing child pointers consistently.
- Claiming the purpose is only to reduce CPU comparisons.
- Assuming every database uses exactly the same B-tree variant.

## Complexity and storage perspective

A B-tree's high branching factor keeps the number of levels small as the number of keys grows. Search, insertion and deletion are logarithmic in the number of stored keys under the B-tree's balancing rules. In storage-oriented analysis, the number of page visits is particularly important: each level generally requires another node/page to be accessed.

The actual cost depends on node capacity, in-node search strategy, caching, page size and implementation details. Do not interpret an asymptotic bound as a promise that every database query performs the same number of physical disk reads.

## Summary

B-trees store multiple sorted keys in each node and use those keys to divide child ranges. Their wide, shallow shape is useful when storage-page access is expensive. Balanced occupancy rules and node splitting keep their height controlled. AVL trees are balanced binary search trees; B-trees are multi-key search trees designed with high branching and page-oriented storage in mind.

## Key terminology

- **B-tree:** A balanced search tree whose nodes store multiple sorted keys and child references.
- **Separator key:** A key that divides the ranges assigned to child subtrees.
- **Node overflow:** A node contains more keys than its permitted capacity.
- **Node split:** Dividing an overflowing node and promoting a separator to its parent.
- **Storage page:** A fixed-size block read or written by a storage system.
- **B+ tree:** A B-tree variant commonly used for indexes, with data references concentrated in leaves and linked leaf nodes in many implementations.
- **Branching factor:** The number of child choices available from an internal node.

## Knowledge assessment

1. Why can a B-tree remain shallow with many keys?
2. If a node contains three separator keys, how many child ranges does it define?
3. Why must keys in a B-tree node be sorted?
4. What is promoted when a node splits?
5. What happens when the root overflows?
6. Why are B-trees useful for page-oriented storage?
7. How does a B-tree differ from an AVL tree?

## Further reading

- PostgreSQL indexes: https://www.postgresql.org/docs/current/indexes.html
- SQLite database file format: https://www.sqlite.org/fileformat.html
- B-tree overview: https://en.wikipedia.org/wiki/B-tree
