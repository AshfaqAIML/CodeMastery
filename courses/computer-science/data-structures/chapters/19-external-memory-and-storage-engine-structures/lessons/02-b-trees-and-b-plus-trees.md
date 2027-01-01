---
lesson_id: DATA-STRUCTURES-CH19-L02
title: "B-Trees and B+ Trees"
chapter_id: DATA-STRUCTURES-CH19
course_id: DATA-STRUCTURES
status: completed
order: 2
difficulty: advanced
estimated_minutes: 50
---

# B-Trees and B+ Trees

## Why this matters

A binary search tree makes one comparison at each node and chooses between two children. That is a useful model in RAM, but it can create too many page reads when the nodes live on persistent storage. A B-tree groups many keys into a page and makes a single page read useful for several comparisons. A B+ tree takes this idea further by keeping record references in linked leaf pages, while internal pages act mainly as routing guides.

B-trees and B+ trees are foundational storage indexes. They support point lookups and ordered range scans, and they remain balanced as keys are inserted and removed. Their most important design idea is not simply that a node has many children. It is that each node is sized to fit the storage page model from the previous lesson.

![An internal B+ tree page stores separator keys between child pointers, allowing one page to route a search among many ranges.](./03-bplus-node-fanout.svg)

## Learning objectives

- Explain the balancing rules and high fan-out of B-trees.
- Distinguish where records are stored in a B-tree and a B+ tree.
- Trace a search through internal separator keys to a leaf.
- Explain page splitting and separator promotion.
- Trace an ordered range scan through linked B+ tree leaves.
- Identify why database indexes often use B+ tree variants.

## B-tree structure

A B-tree is a balanced multiway search tree. Each node stores multiple sorted keys and child references. The keys divide the value space into ranges. To search for a key, the algorithm reads a node page, compares the target with its separator keys, and follows the child whose range contains the target.

A B-tree has rules that limit how full or empty nodes may be, except for the root's special cases. Those occupancy rules keep all leaves at the same depth and prevent the structure from degenerating into a long chain. When a node becomes too full during insertion, it splits and a separator key is promoted into its parent. Deletion may borrow a key from a sibling or merge nodes to restore the occupancy requirements.

The exact minimum and maximum number of keys depend on the chosen order or minimum degree definition. Be careful when comparing books: some define order as maximum children, while others define minimum degree. The invariant matters more than the label.

## B-tree versus B+ tree

In a classic B-tree, records or record references can appear in both internal and leaf nodes. A successful search may finish at an internal node. In a B+ tree, internal nodes contain routing separators, while all data records or record identifiers are stored in the leaves. Internal separators guide the search but are not the only copies of the indexed values.

That separation has useful consequences. Because internal nodes store only compact separators and child pointers, they can have high fan-out. The leaves can use a format optimised for records and ordered traversal. The leaf pages are usually linked to their neighbours, allowing the engine to continue a range scan without returning to the root for each next key.

A B+ tree often stores a separator equal to the smallest key in the right child. During a search, equality typically follows the right-hand child for that separator convention. A specific implementation may choose a different separator rule, so always follow the engine's invariant.

![Leaf pages of a B+ tree form an ordered chain, so a range scan can move to the next leaf without restarting at the root.](./04-linked-leaf-range-scan.svg)

## Search step by step

Suppose the root page contains separators 25 and 60. Its child ranges are less than 25, from 25 up to 60, and 60 or greater. To locate key 47:

1. Read the root page, unless it is already cached.
2. Compare 47 with 25 and 60.
3. Follow the middle child because 25 ≤ 47 < 60.
4. Read that child page and repeat the separator decision.
5. Continue until reaching a leaf.
6. Search the leaf's sorted entries and return the record identifier or value.

The CPU can use binary search inside a page when there are many separators. The page is already in memory once fetched; the key objective is to avoid fetching many separate pages. Search time is therefore often described as logarithmic in the number of records, but the practical I/O cost is closer to the number of page levels visited.

## Insertion and splitting

A simplified example uses leaf pages that hold at most three keys. Imagine a leaf contains [10, 20, 30] and we insert 25. The leaf would temporarily contain [10, 20, 25, 30], which exceeds its capacity. The engine splits the entries into two ordered leaves: [10, 20] and [25, 30]. It inserts separator 25 into the parent so that future searches can choose the correct leaf.

In a B+ tree, the separator is copied into the parent; the actual indexed key remains in the leaf. This detail is important. When a search for 25 reaches the parent separator, it still descends to the right leaf to find the actual leaf entry. If the parent also becomes full, it may split and promote a separator again. Splits can propagate toward the root. If the root splits, a new root is created, increasing the tree height by one.

A production implementation must also handle concurrent page modification, logging, recovery, sibling links, page identifiers and variable-length keys. The clean split sequence is the conceptual foundation, not a complete production algorithm.

## Why leaf links matter for range scans

A B+ tree range query may request all keys from 31 through 78. A B+ tree first descends to the leaf containing the starting key. It finds the first qualifying entry, returns entries until the leaf ends, follows the next-leaf pointer, and continues until it passes the upper bound.

Without a leaf chain, the implementation could find the successor by navigating from the root or using a more complicated traversal stack. Leaf links make the sequential path explicit. They do not guarantee that every leaf is physically adjacent on storage, but they provide a logical order that the engine can use for prefetching and efficient iteration.

An index range scan is not automatically cheap. If a range matches most of a table, fetching every leaf and then many scattered table pages may be slower than a sequential table scan. The optimiser compares selectivity, clustering, cache state and other costs before choosing a plan.

## A small routing model

The following code illustrates separator routing within one internal node. It does not implement node splitting or persistence; it isolates the decision made after a node page has been read.

```python
from bisect import bisect_right


def choose_child(separators, key):
    """Return the child slot for right-inclusive separator routing."""
    if separators != sorted(separators):
        raise ValueError("Separators must be sorted")
    return bisect_right(separators, key)


separators = [25, 60, 90]
for key in [10, 25, 47, 60, 95]:
    print(key, "-> child", choose_child(separators, key))
```

With this convention, a key equal to a separator moves to the child on its right. The function returns a child slot, not a page identifier. A full tree implementation would use that slot to load a child pointer from the page.

## Database index connections

A database can use a B+ tree as a primary index or as a secondary index. A clustered index determines or closely follows the physical organisation of table rows, so nearby index keys may lead to nearby row locations. A secondary index stores key-to-row references separately; fetching rows can involve extra page reads if the matching rows are scattered.

Composite indexes store more than one column in each key. Column order matters: an index on (customer_id, created_at) is naturally useful for predicates that constrain the leading customer_id column and then a range of created_at values. It may not serve a predicate that only filters created_at efficiently. This is an index-design issue built on the same ordered key structure.

## Common mistakes

- Assuming a B-tree and B+ tree store records in exactly the same places.
- Forgetting that B+ tree separators are routing values and the records remain in leaves.
- Treating the theoretical key capacity as the normal occupancy of every page.
- Assuming linked leaves are physically adjacent on the device.
- Expecting an index range scan to beat a table scan for every large range.
- Ignoring the extra reads caused by scattered row locations in a secondary index.

## Exercises with answer guidance

1. Why can a B+ tree internal node have more children than a binary search tree node? **Guidance:** it stores many separators and child pointers inside one page.
2. A leaf with capacity three contains [10, 20, 30]. Insert 25. Show the two resulting leaves and the separator copied to the parent. **Guidance:** [10, 20] and [25, 30], with separator 25.
3. Why does a B+ tree range scan follow leaf links? **Guidance:** the leaves hold all indexed records in sorted order, so the scan can continue sequentially.
4. A query returns 70% of a table. Why might the optimiser ignore a B+ tree index? **Guidance:** following the index and fetching scattered rows can cost more than scanning the table.

## Knowledge check

- Where are records stored in a typical B+ tree? **Answer:** in the leaf level; internal nodes route searches.
- What causes a B-tree node split? **Answer:** an insertion would make the node exceed its allowed capacity.
- What is separator promotion or copying? **Answer:** adding a key to the parent so it can direct future searches to the correct child.
- What makes a range scan efficient? **Answer:** ordered leaf entries and links between adjacent leaf pages.

## Summary

B-trees and B+ trees organise many keys per storage page, reducing tree height and page reads. Search follows separators from root to leaf. Insertions can split full pages and propagate separators upward. B+ trees store records in leaves and usually link those leaves in key order, making range scans straightforward. Real query cost still depends on selectivity, clustering, caching and whether fetching table rows causes additional random I/O.

## Key terminology

- **B-tree:** a balanced multiway search tree with multiple keys and child pointers per node.
- **B+ tree:** a B-tree variant with records or record references at the leaves and routing separators in internal nodes.
- **Separator key:** a value that divides child key ranges.
- **Node split:** dividing an overfull node and updating its parent.
- **Leaf chain:** ordered links among leaf pages.
- **Range scan:** an ordered traversal of all index entries within a key interval.
- **Selectivity:** the fraction of rows or keys matched by a predicate.
- **Clustered index:** an index whose key order corresponds closely to the table's row storage order.

## Further reading

- Bayer and McCreight, “Organization and Maintenance of Large Ordered Indexes,” 1972.
- Comer, “The Ubiquitous B-Tree,” ACM Computing Surveys, 1979.
- Graefe, “Modern B-Tree Techniques,” 2011.
