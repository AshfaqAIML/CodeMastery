---
lesson_id: DBMS-CH06-L02
title: "B-Trees, the Workhorse"
chapter_id: DBMS-CH06
course_id: DBMS
status: completed
order: 2
---

# B-Trees, the Workhorse

## Lesson Overview

In the previous lesson, you learned that an index is a separate structure. It stores ordered key information and references to the table rows that match those keys. You also saw that PostgreSQL's default index method is B-tree.

But how does the database find one key in an index that may contain millions of entries without reading every entry?

The answer is the B-tree. It organises keys into levels of pages. A small number of decisions at the top guides the search toward the page that can contain the value. The tree stays balanced as entries are added, so it does not slowly turn into a long, inefficient chain.

Imagine finding a book in a large library. You do not read every book title. You first consult a floor directory, then a shelf sign, then the shelf itself. Each sign narrows the area you need to search. A B-tree works in a similar way, except its directory pages are maintained automatically by the database.

By the end of this lesson, you will be able to trace a lookup through a B-tree, explain why its height grows slowly, and describe what happens when an insert reaches a full page.

**Scope:** We use PostgreSQL as the practical reference. The general ideas of multi-way search, balance and page splitting are shared by B-tree designs, but internal implementation details differ between database products. PostgreSQL calls its built-in access method B-tree; it is a multi-way balanced tree, not a binary search tree.

## Learning Objectives

By the end of this lesson, you should be able to:

1. Explain a B-tree as a multi-way balanced search tree.
2. Identify the root, internal pages and leaf pages.
3. Follow separator keys and child-page references to locate a value.
4. Explain why a B-tree can find values with a small number of page visits.
5. Trace a range search across neighbouring leaf pages.
6. Describe a page split, a cascading split and the creation of a new root.
7. Explain why B-tree balance makes lookup performance predictable as an index grows.
8. Identify common query patterns that PostgreSQL B-tree indexes can support.

## From an index to a B-tree

An ordinary PostgreSQL table stores its row versions in heap pages. A B-tree index is a separate set of pages.

Recall the two pieces introduced in Lesson 1:

- An **index key** is the value being organised, such as an order date or customer number.
- A **tuple identifier (TID)** points to the matching row version in the table heap.

A B-tree organises its index entries so PostgreSQL can navigate to the right key without scanning every entry from beginning to end.

The word **tree** describes the shape of the structure. One page can direct the search to several lower pages. Those pages can direct it to more pages, until the search reaches the bottom level.

The phrase **balanced tree** means that all leaf pages are at the same level. A search does not sometimes stop after one page and sometimes follow a path that is hundreds of pages deeper because one side has become a long chain.

A B-tree is **multi-way** because one page can hold many separator keys and references to child pages. It is not restricted to two children like a binary tree.

## The three important page roles

Think of a B-tree as a library directory with several levels.

### Root page: where the search begins

The **root** is the top page of the tree. Every search starts here.

It contains separator keys and references to lower pages. A separator key divides the key space into ranges. PostgreSQL can compare the value being searched with those separators to choose the next page.

For example, a teaching root page might contain:

~~~text
             ROOT PAGE
          +---------------+
          |   40   |  80  |
          +---------------+
            /       |      \
           /        |       \
        lower     middle   upper
        range     range    range
~~~

The example says:

- Values below 40 belong in the first child range.
- Values from 40 up to (but not including) 80 belong in the middle child range.
- Values of 80 or greater belong in the last child range.

This is a simplified teaching model. Real PostgreSQL pivot tuples, page boundaries and duplicate-key handling are more detailed.

### Internal pages: the directory between levels

An **internal page** is a page above the leaf level. It stores separator information and references to pages below it.

Think of it as a sign that says:

- For keys in this range, follow this reference.
- For keys in the next range, follow that reference.
- For keys in the final range, follow the other reference.

A large B-tree can have several levels of internal pages. The root may point to internal pages, which point to other internal pages, which eventually point to leaf pages.

The important rule is that each decision narrows the key range. You do not visit every child page.

### Leaf pages: where index entries are stored

A **leaf page** is a page at the bottom level of the tree. In PostgreSQL, leaf entries point to table row versions through TIDs.

A simplified leaf page might look like this:

~~~text
LEAF PAGE
+---------------------------------------+
| key  | table-row reference            |
|------|--------------------------------|
|  61  | TID (12, 4)                    |
|  64  | TID (18, 2)                    |
|  67  | TID (21, 7)                    |
|  70  | TID ( 9, 3)                    |
|  74  | TID (30, 1)                    |
+---------------------------------------+
~~~

The key values are ordered. The TIDs lead PostgreSQL to the matching heap row versions.

A key value may match more than one table row. For example, many orders can have the same customer ID. The index must make it possible to find every matching row, not only the first one.

The leaf pages are also connected to neighbouring leaf pages. This matters for range searches: after finding the first matching key, PostgreSQL can continue through nearby leaf pages in index order.

## See the whole structure

The diagram below combines the roles.

![A simplified PostgreSQL-style B-tree with a root separator page, three leaf pages containing ordered keys and TIDs, and links between neighbouring leaf pages](./02-b-tree-page-navigation.svg)

The diagram is intentionally small so that you can follow one search by eye. A production index may contain thousands or millions of entries and several levels of pages.

Remember these roles:

| Page role | What it does |
|---|---|
| Root | Starts the search and divides the key space |
| Internal | Directs the search to a lower page |
| Leaf | Holds ordered index entries that lead to table rows |

PostgreSQL also stores a **metapage** at a fixed location near the beginning of the index. It contains information about the index structure. It is not another search level that you must follow for every lookup.

## Follow a search, one decision at a time

Suppose an index is organised around order numbers and you need the row for key 67.

Use the simplified tree shown in the diagram.

1. **Start at the root.** The separators are 40 and 80.
2. **Compare the target.** The value 67 is greater than or equal to 40, but less than 80.
3. **Choose the middle child.** The root's middle reference leads to the leaf range containing 67.
4. **Search the leaf page.** The keys are ordered, so the search can narrow its position within that page.
5. **Find the matching entry.** The entry for 67 contains a TID.
6. **Follow the TID when needed.** PostgreSQL can visit the corresponding heap page and check the row version's visibility before returning the requested table data.

The database has not examined every key in the entire index. It has followed a short path through the pages.

A useful way to describe the search is:

**Root → selected internal page(s) → leaf page → matching index entry → heap row, when required.**

The last heap visit is not always needed. An index-only scan can sometimes return the required values from the index itself when the index contains those values and PostgreSQL's visibility information makes that safe. That topic was introduced in Chapter 5 and will be explored further in Lesson 3.

## Why the tree stays balanced

Imagine a filing system where every new document is placed at the end of one long list. The list becomes longer every time a document arrives. Finding an item near the end eventually requires walking through almost the whole list.

A B-tree avoids that shape. It keeps many ordered entries on each page and adds another level only when the existing structure needs more room.

The balance property is simple to remember:

**All leaf pages stay at the same depth.**

That does not mean every page contains exactly the same number of entries. Some pages can be fuller than others. The important point is that one branch does not become dramatically deeper than another.

### Why several children make such a difference

A binary tree can direct a search to at most two children at each level. A database index page can hold many keys and child references because a page is much larger than one key.

The number of child ranges a page can represent is called its **fan-out**. Fan-out means how widely one page can branch into the next level.

For a simplified mental calculation, suppose every internal page can direct a search to 100 child pages:

| Number of page levels | Approximate number of leaf-page ranges reachable |
|---:|---:|
| 1 | 100 |
| 2 | 10,000 |
| 3 | 1,000,000 |
| 4 | 100,000,000 |

This is an illustration, not a PostgreSQL capacity guarantee. Real pages have headers, separator values, pointers, variable-length keys, free space and occupancy differences. Actual fan-out is not a fixed number.

The lesson from the calculation is that a high fan-out allows a tree to cover a very large number of leaf pages with only a few levels.

In algorithm language, a B-tree search is logarithmic in the number of entries relative to its branching capacity. You do not need to memorise a formula yet. Remember the practical meaning: as the index grows, the number of levels tends to grow slowly rather than one entry at a time.

### What does balanced not mean?

Do not confuse balance with perfect symmetry.

A B-tree does not promise that:

- Every page contains the same number of keys.
- Every internal page has exactly the same number of children.
- Every lookup takes exactly the same time.
- Every query using the indexed column must use the index.

It promises a controlled tree depth. Actual execution time also depends on cache state, storage, row visibility, how many rows match, and the work required after the index lookup.

## Range searches: find a starting point, then keep moving

B-trees are useful for more than exact matches.

Suppose the application asks for all orders placed during March:

~~~sql
SELECT order_id, ordered_on, status
FROM orders
WHERE ordered_on >= DATE '2026-03-01'
  AND ordered_on <  DATE '2026-04-01'
ORDER BY ordered_on;
~~~

A B-tree index on ordered_on stores values in order. PostgreSQL can seek to the first key in the requested range, then move through the matching entries in leaf-page order until the upper boundary is reached.

This is different from starting at the first index entry and testing every key. The tree first helps locate the beginning of the range.

In the simplified diagram, imagine searching for keys from 64 through 92:

1. The root directs the search for 64 to leaf page B.
2. The first key in that page within the requested range is 67; the page also contains 70.
3. The next leaf page supplies 80 and 90.
4. The scan stops before 100 because it exceeds the upper boundary.

This uses the same key values shown in the diagram. A range scan does not require the lower boundary itself to exist as an indexed key.

This is why linked leaf pages matter. The search does not need to return to the root for every next key.

B-tree indexes can support common ordered comparisons:

~~~sql
-- Equality
WHERE customer_id = 42

-- Less than or equal to
WHERE order_id <= 5000

-- A range
WHERE ordered_on >= DATE '2026-03-01'
  AND ordered_on < DATE '2026-04-01'

-- A set of values
WHERE status IN ('pending', 'processing')

-- An ordered result
ORDER BY ordered_on
~~~

PostgreSQL documents B-tree support for equality and range comparisons, combinations such as BETWEEN and IN, and retrieval in sorted order. Whether a B-tree is the best plan for a particular query is a separate cost decision made by the planner.

## What happens when a new key arrives?

A B-tree must support both searching and changing. Inserts cannot be allowed to destroy the order or create one very long branch.

Suppose a leaf page is nearly full:

~~~text
Before the insert

+---------------------------+
| 30 | 40 | 50 | 60         |
+---------------------------+

New key: 45
~~~

The database first follows the tree to the correct leaf page. It then tries to place the new entry in sorted position.

If the page has enough free space, the insert can fit:

~~~text
+------------------------------+
| 30 | 40 | 45 | 50 | 60       |
+------------------------------+
~~~

The page has not overflowed, so there is no need for a split.

### When the page has no room

Now imagine that the page is full and cannot fit another entry. The B-tree needs to make space.

A **page split** creates a new sibling page and redistributes entries so that both pages can hold their assigned ranges. The parent page is updated with a separator and a reference to the new page.

A simplified teaching picture is:

~~~text
Before:
Parent
   |
   v
Leaf: [30 | 40 | 50 | 60]     (full)

After:
             Parent
             /    \
            v      v
       Leaf A    Leaf B
       [30|40]   [45|50|60]
~~~

The separator in the parent helps future searches choose the correct leaf. Real PostgreSQL pivot tuples and page-split details are more sophisticated than this drawing; the example shows the purpose, not the exact on-disk byte layout.

### A split can travel upward

A leaf split needs a new reference in its parent. What happens if that parent is also full?

1. The leaf page splits.
2. The parent receives another separator and downlink.
3. If the parent has no room, it splits too.
4. Its parent must then be updated.
5. This can continue upward through several levels.

This is called a **cascading split**.

Most inserts do not require a split. A split happens when the target page cannot fit the incoming entry after the relevant cleanup and space-management steps.

### What if the root is full?

The root is special because every search starts there.

If a split reaches the root and the root cannot fit the new downlink, PostgreSQL creates a new root one level above the old root. The old root becomes a lower-level page, and the new root directs searches into the expanded tree.

~~~text
Before root split:

             ROOT
          [ 40 | 80 ]
          /    |    \
         v     v     v
       pages  pages  pages

After root split (simplified):

             NEW ROOT
                |
                v
           OLD ROOT LEVEL
           /            \
          v              v
       old pages      new pages
~~~

The tree gains a level, but the leaf pages remain at the same depth. The balance property is preserved.

PostgreSQL's implementation also uses page-level links and carefully coordinated page updates so searches can continue correctly while the index changes. You do not need to implement those concurrency rules yourself; the database engine handles them.

## Why inserts remain manageable

A B-tree does not keep the tree balanced by sorting the entire index again after every insert.

Instead, it changes the part of the structure where the new key belongs:

- If the leaf has space, it inserts the entry there.
- If the leaf is full, it splits that page.
- If the parent cannot accept a new reference, the split can move upward.
- If the root must split, the tree receives a new top level.

This local-change approach is why an index can accept new entries while keeping its search structure ordered and balanced.

The operation is not free. A split writes pages and changes parent information. Inserts and updates can also require changes to every relevant index on the table. The write and storage costs are the focus of Lesson 4, **When Indexes Hurt**.

## What B-trees are good at in PostgreSQL

PostgreSQL creates a B-tree index by default when you write CREATE INDEX without specifying another method:

~~~sql
CREATE INDEX orders_ordered_on_idx
ON orders (ordered_on);
~~~

The index is suitable for ordered values such as dates, numbers and text when the data type has a defined ordering.

Typical uses include:

| Query need | Why a B-tree may help |
|---|---|
| Exact match | Navigate to the key's range |
| Less than / greater than | Navigate to a boundary and read the relevant side |
| Date or number range | Seek to the lower boundary and scan in order |
| BETWEEN or IN | Search one or more ordered key ranges |
| ORDER BY | Read matching entries in index order when the plan makes this worthwhile |

A B-tree is not the right answer for every search problem. PostgreSQL also provides Hash, GiST, SP-GiST, GIN and BRIN index methods for different data and operators. Chapter 1 introduced the database families; this chapter focuses on the ordinary B-tree because it is the default method for many common ordered comparisons.

### An index does not force an index scan

Chapter 5 taught you to read the plan rather than guess. Keep using that habit.

Even when a suitable B-tree exists, PostgreSQL may choose a sequential scan. If a query needs a large proportion of a table, reading the table pages in order can be cheaper than visiting many index entries and then fetching scattered heap rows.

The planner compares estimated costs. A B-tree gives the engine an available access path; it does not force the engine to choose it.

Do not use one EXPLAIN result from a tiny temporary table as proof that indexes are unnecessary or always beneficial. Table size, value distribution, statistics, cache state and the columns requested all affect the plan.

## Practical demonstration: watch a B-tree support a range query

This exercise uses a temporary table. It will not alter the main shop tables from Chapter 5. A temporary table belongs to your current PostgreSQL session and is removed when that session ends.

The data is deliberately generated so the date values are spread across a year.

### Step 1: create the practice table

~~~sql
CREATE TEMP TABLE btree_lab_orders (
    order_id   bigint PRIMARY KEY,
    ordered_on date NOT NULL,
    total      numeric(10, 2) NOT NULL
);

INSERT INTO btree_lab_orders (order_id, ordered_on, total)
SELECT
    g,
    DATE '2026-01-01' + ((g * 37) % 365),
    (100 + (g % 900))::numeric(10, 2)
FROM generate_series(1, 50000) AS series(g);

ANALYZE btree_lab_orders;
~~~

The table contains 50,000 rows. The primary key creates its own unique index. We will create a separate B-tree for the order date after capturing a baseline.

### Step 2: capture a baseline without the date index

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on
FROM btree_lab_orders
WHERE ordered_on >= DATE '2026-03-01'
  AND ordered_on <  DATE '2026-04-01'
ORDER BY ordered_on
LIMIT 30;
~~~

Save the plan. Look for the scan type, any sort, actual rows, buffers and execution time.

Your output may differ from someone else's. The values in this lesson are not target timings.

### Step 3: create the B-tree index

~~~sql
CREATE INDEX btree_lab_orders_ordered_on_idx
ON btree_lab_orders (ordered_on);

ANALYZE btree_lab_orders;
~~~

No USING btree clause is necessary because B-tree is the default method.

### Step 4: run the same query again

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on
FROM btree_lab_orders
WHERE ordered_on >= DATE '2026-03-01'
  AND ordered_on <  DATE '2026-04-01'
ORDER BY ordered_on
LIMIT 30;
~~~

Compare the two plans:

- Did the scan node change?
- Did PostgreSQL use the index for the date range?
- Did the sort remain, or could ordering come from the index?
- How many rows did the plan actually return?
- How did buffer activity and execution time change?

PostgreSQL may still prefer a sequential scan, depending on its estimates and environment. That is a valid result. Your goal is to interpret the evidence, not to force the index to appear.

### Step 5: inspect the index definition

~~~sql
SELECT
    indexname,
    indexdef
FROM pg_indexes
WHERE tablename = 'btree_lab_orders'
ORDER BY indexname;
~~~

You should see the primary-key index and the date index. The catalog tells you which index definitions exist; it does not display every B-tree page in a friendly tree diagram.

### Step 6: check the index size

~~~sql
SELECT
    pg_size_pretty(
        pg_relation_size('btree_lab_orders'::regclass)
    ) AS table_heap_size,
    pg_size_pretty(
        pg_relation_size('btree_lab_orders_ordered_on_idx'::regclass)
    ) AS date_index_size;
~~~

The table heap and the index are separate physical structures, and both use storage. Your exact sizes will depend on the data and PostgreSQL build.

When you finish, you can remove the temporary table explicitly:

~~~sql
DROP TABLE btree_lab_orders;
~~~

Closing the session also removes it.

## Practical exercises

Attempt these before reading the answer guidance.

### Exercise 1: trace an exact lookup

A root page has separators 25 and 70. Its child ranges are:

- First child: keys below 25.
- Second child: keys from 25 up to (but not including) 70.
- Third child: keys 70 and above.

The query searches for 58.

1. Which child should the root select?
2. Which page level should contain the actual key-to-TID entry?
3. What does PostgreSQL do with the TID if the query needs a table column that is not available from the index?

### Exercise 2: understand the benefit of fan-out

An imaginary index page can direct the search to 50 child pages. Assume each next level can do the same.

1. How many leaf-page ranges can be reached after two such levels?
2. How many after three?
3. Why is this more useful for a database than a structure that branches into only two children?

### Exercise 3: follow a range

A query asks for all index keys from 38 through 83.

The first matching leaf page contains 30, 38, 42, 49 and 55. Its next leaf page contains 60, 68, 72 and 83. The next page begins with 90.

1. Where does the range scan begin?
2. Which values are returned?
3. At what point can the scan stop?

### Exercise 4: explain an insert split

A leaf page contains 10, 20, 30 and 40, and the teaching example assumes it cannot accept another entry. A new key 25 must be inserted.

1. Which leaf page should receive the new value?
2. What happens when the page has no room?
3. Why must the parent be updated?
4. What happens if the parent is also full?

### Exercise 5: decide what a B-tree can support

For each requirement, state whether a B-tree is a reasonable candidate and explain why:

1. Find orders with order_id = 700.
2. Find orders with ordered_on greater than or equal to March 1, 2026.
3. Return orders in ascending date order.
4. Find rows where a text column contains a word anywhere in the middle of a long document.
5. Find all rows in a small table where nearly every row is needed.

### Exercise 6: read your own experiment

Run the practical demonstration and write a short comparison containing:

- The baseline scan and sort operations.
- The operations in the plan after creating the index.
- Actual rows and buffer activity in both plans.
- Whether the index was selected.
- One reason the result might differ on another machine.

Do not claim that an index made the query faster unless your measurements support that conclusion.

## Answer guidance

### Exercise 1

The middle child is selected because 58 is between 25 and 70. The actual key-to-TID entry is at the leaf level. If PostgreSQL needs a column that is not available from the index, it follows the TID to the table heap and checks the row version's visibility.

### Exercise 2

Two levels can reach approximately 50 × 50 = 2,500 leaf-page ranges. Three can reach approximately 50 × 50 × 50 = 125,000. The example is simplified, but it shows how many-way branching allows a shallow tree to cover many pages. A binary tree would need many more levels for the same number of entries.

### Exercise 3

The scan seeks to the first qualifying key, 38, in the first page. It returns 38, 42, 49, 55, 60, 68, 72 and 83. It stops when the next key, 90, is greater than the upper boundary.

### Exercise 4

The target leaf is the page containing the 10–40 range. The database attempts to insert 25 in sorted position. If the page cannot fit it, the page splits and the parent receives a new separator and downlink. If the parent is full, it can split too; a split can cascade upward. If the root must split, a new root adds a level.

### Exercise 5

1. **Yes.** Equality on an ordered key is a standard B-tree use.
2. **Yes.** A range comparison is a standard use.
3. **Often.** A B-tree can provide ordered entries, though a scan plus sort can still be cheaper for some workloads.
4. **Usually not as a plain B-tree search.** A pattern that begins with a wildcard, such as a contains-anywhere search, does not provide the simple left-anchored range that an ordinary B-tree uses. PostgreSQL has other index methods and full-text search features for different text-search requirements.
5. **Often not.** If nearly every row is required, a sequential scan may be cheaper than an index scan followed by many heap visits.

### Exercise 6

There is no single correct plan or timing. A good report states what your own EXPLAIN (ANALYZE, BUFFERS) output showed, whether PostgreSQL chose the index, and what changed in rows, buffers, sorting and elapsed time. A second machine may differ because of PostgreSQL version, table size, data distribution, statistics, cache state, concurrent activity and hardware.

## Common mistakes to avoid

- **Calling a B-tree a binary tree.** A B-tree page can direct the search to many children.
- **Thinking the root stores every row.** The root is a search guide. Leaf pages contain the entries that lead to table rows.
- **Assuming all pages have the same number of keys.** Balance refers to leaf depth, not equal page occupancy.
- **Assuming every lookup has the same number of page reads.** The tree height is controlled, but cache state, page layout and heap access still matter.
- **Thinking the parent always stores the exact key that was inserted.** Separator and pivot-key representation is an implementation detail; the parent needs enough information to route future searches correctly.
- **Thinking every insert splits a page.** Most inserts fit into an existing page.
- **Thinking a split rebalances the whole index.** It is a local page operation that can cascade to ancestors if necessary.
- **Assuming PostgreSQL must use a B-tree whenever one exists.** The planner compares costs and may select another plan.
- **Assuming an index scan always avoids heap access.** An ordinary index scan may still need the heap to retrieve columns and verify visibility.

## Lesson Summary

A B-tree is a multi-way balanced search tree. It organises index keys across pages so that the database can narrow a search through a small number of levels.

- The root is where a search starts.
- Internal pages guide the search to lower pages.
- Leaf pages contain ordered index entries that point to table row versions.
- Fan-out describes how many child ranges a page can direct the search into.
- All leaf pages remain at the same depth, so the tree does not become a long chain on one side.
- A range scan can seek to its first matching key and continue through neighbouring leaf pages.
- If a page cannot fit a new entry, it can split. Parent updates can cause cascading splits, and a root split can add a new level.
- PostgreSQL uses B-tree by default for many equality, range and ordering needs, but the planner decides whether an index path is worthwhile.

The key idea is this:

**A B-tree keeps a large ordered index searchable by using many small page-level decisions instead of examining every entry.**

## Key Terminology

| Term | Meaning |
|---|---|
| B-tree | A multi-way balanced search tree that organises keys across pages |
| Root | The top page where a search begins |
| Internal page | A page containing separator information and references to lower pages |
| Leaf page | The bottom-level page containing index entries |
| Separator key | A key value used to divide ranges and guide a search |
| Downlink | A reference from an internal page to a lower index page |
| Fan-out | The number of child ranges a page can direct a search toward |
| Tree height | The number of levels on a path from the root to a leaf |
| Page split | Creating a new page and redistributing entries when a page cannot fit an incoming entry |
| Cascading split | A split that causes a parent to split, possibly continuing upward |
| Sibling page | A page connected to a neighbouring page at the same level |
| Range scan | Reading entries within an ordered lower and upper boundary |

## Knowledge Assessment

Answer these without looking at the lesson.

1. What is a B-tree, and how is it different from a binary search tree?
2. What is the job of the root page?
3. What information does an internal page use to guide a search?
4. What is stored at the leaf level of a PostgreSQL B-tree?
5. Explain fan-out in your own words.
6. Why does a high fan-out help keep a B-tree shallow?
7. What does it mean for a B-tree to be balanced?
8. Describe the steps PostgreSQL follows conceptually to find one indexed key.
9. Why can a B-tree be useful for a date-range query?
10. What happens when a target leaf page cannot fit a new index entry?
11. Why can a leaf split cause a parent page to split?
12. What changes when the root page itself has to split?
13. Does every insert cause a page split? Explain.
14. Name two query patterns that a PostgreSQL B-tree can support.
15. Why might PostgreSQL choose a sequential scan even when a suitable B-tree index exists?

## Expected Learning Outcome

After this lesson, you should be able to explain why B-trees keep lookups logarithmic and inserts manageable, trace a search from root to leaf, describe how a full page splits, and understand why PostgreSQL uses B-tree as its general-purpose default index method.

You are now ready for **Lesson 3 — Composite and Covering Indexes**, where you will learn how the order of columns in an index changes which queries it can serve, and when an index can supply every value a query needs.

## References

- PostgreSQL 19 Documentation, [B-Tree Indexes](https://www.postgresql.org/docs/current/btree.html) — structure, levels, page splits, deletion and deduplication.
- PostgreSQL 19 Documentation, [Index Types](https://www.postgresql.org/docs/current/indexes-types.html) — B-tree equality, range and ordering use cases.
- PostgreSQL 19 Documentation, [CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html) — index creation and available index methods.
- PostgreSQL 18 Documentation, [pageinspect](https://www.postgresql.org/docs/18/pageinspect.html) — optional low-level page inspection functions.
- Silberschatz, Korth and Sudarshan, *Database System Concepts* — balanced tree indexes and database storage structures.
