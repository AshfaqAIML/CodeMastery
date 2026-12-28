---
lesson_id: DBMS-CH06-L01
title: "What an Index Is, Physically"
chapter_id: DBMS-CH06
course_id: DBMS
status: completed
order: 1
---

# What an Index Is, Physically

## Lesson Overview

Chapter 5 taught you how PostgreSQL chooses a plan and how to measure the work performed by that plan. You saw that a query may use a sequential scan, an index scan or another operation.

Now we will open the idea of an index itself.

An **index** is a separate data structure that helps the database find table rows without examining every row in the table. It stores selected key values in an organised form and records where the corresponding table rows can be found.

Think of the index at the back of a textbook. The index lists a topic and points you to the page where the topic appears. It does not contain the entire textbook, and it does not rearrange the book's pages into alphabetical order. It is a separate finding aid.

A database index works in a related way, but its pointers are physical references managed by the database engine. In PostgreSQL, an ordinary index entry points to a row version in the table's heap storage.

By the end of this lesson, you will understand what is physically stored, how an index leads to a table row, why the table is not automatically sorted by the indexed column, and why an index consumes storage and needs maintenance.

**Scope:** This lesson uses PostgreSQL to explain the physical idea. Other database products may implement indexes differently. The next lesson, **B-Trees, the Workhorse**, will examine the default PostgreSQL B-tree structure and how it searches and changes its pages.

## Learning Objectives

After completing this lesson, you should be able to:

1. Explain an index as a separate structure that helps locate table rows.
2. Distinguish a table's heap pages from an index's pages.
3. Explain the relationship between an index key and a tuple identifier (TID).
4. Describe the basic journey from an index lookup to a heap row.
5. Explain why an index does not automatically sort the table itself.
6. Recognise the physical storage and maintenance costs of indexes.
7. Use simple PostgreSQL commands to create, inspect and measure an index.

## Start with the table: where rows live

A relational table is the logical object you work with in SQL. PostgreSQL stores ordinary table rows in a physical structure called the **heap**.

The word heap can be confusing. Here it does not mean a programming heap or a priority queue. It means the table's row-storage structure. Rows occupy pages, and the pages contain the row versions stored by the database.

Recall Chapter 2:

- A page is a fixed-size unit of database storage.
- A table is stored as a collection of pages.
- Each page has a header and item identifiers that help locate the row data on that page.
- A row is not necessarily stored next to the row that was inserted before or after it.

In a typical PostgreSQL build, a database page is 8 kB. The exact page size is determined when PostgreSQL is compiled. For this lesson, think of pages as numbered containers that hold table rows.

Suppose we have a shop table:

~~~sql
CREATE TABLE orders (
    order_id    bigint PRIMARY KEY,
    customer_id bigint NOT NULL,
    ordered_on  date NOT NULL,
    status      text NOT NULL
);
~~~

The table is a logical set of orders. Physically, PostgreSQL stores its row versions in heap pages. A simplified picture might be:

~~~text
orders heap (table storage)

Heap page 0                 Heap page 1
+------------------+        +------------------+
| order 105        |        | order 109        |
| order 101        |        | order 108        |
| order 112        |        | order 103        |
| order 107        |        | order 114        |
+------------------+        +------------------+

Heap page 2                 Heap page 3
+------------------+        +------------------+
| order 102        |        | order 110        |
| order 111        |        | order 104        |
| order 106        |        | order 113        |
+------------------+        +------------------+
~~~

This is an illustration, not a promise about insertion order or actual page placement. The important point is that the table's heap is not automatically arranged in order of `order_id`, `customer_id` or `ordered_on`.

A query that asks for all rows may read the heap pages in a sequential scan. A query that needs one particular row may benefit from a separate index.

## What is stored in an index?

An index is stored separately from the table's main heap storage. It has its own pages and its own internal organisation.

For a simple B-tree index on `customer_id`, a simplified leaf entry could be thought of as:

| Index key | Pointer to table row |
|---:|---|
| 12 | (heap block 0, item 2) |
| 12 | (heap block 3, item 1) |
| 27 | (heap block 1, item 4) |
| 42 | (heap block 2, item 3) |
| 42 | (heap block 3, item 2) |
| 58 | (heap block 0, item 1) |

This table is only a teaching representation of entries. PostgreSQL's on-disk format contains page and tuple metadata, and duplicate keys can be represented more compactly. You should not assume that the database stores a plain two-column text table like the one above.

The two important ideas are:

- The **key** is the indexed value, such as `customer_id = 42`.
- The **pointer** tells PostgreSQL where the corresponding table row version is stored.

PostgreSQL calls the physical pointer a **tuple identifier**, usually abbreviated **TID**. A TID contains a heap page number (block number) and an item number within that page. The SQL system column `ctid` exposes a row version's current physical location in this form.

For example, a TID such as `(2,3)` means the third item identifier on heap block 2. It does not mean customer number 2 or order number 3.

Do not use `ctid` as an application's primary key. It identifies a physical row version at a point in time. An update or a table rewrite can change the physical location. Use a proper primary key, such as `order_id`, to identify a business row.

## The physical relationship: two structures, one lookup

When you create an index, PostgreSQL does not usually copy the entire table into a second sorted table. Instead, it builds a separate structure containing the indexed key values and references to the matching table row versions.

Here is the conceptual relationship:

1. The query asks for a row, for example `WHERE customer_id = 42`.
2. PostgreSQL uses the index access method to search the index for key 42.
3. The matching index entry supplies a TID.
4. PostgreSQL follows the TID to the relevant heap page and item.
5. PostgreSQL checks whether that row version is visible to the query's transaction snapshot.
6. The required column values are returned to the query.

The index helps the database locate candidate rows. The heap remains the main place where ordinary table row data is stored.

This is why an ordinary index scan can involve two kinds of page access:

- Pages belonging to the index, where PostgreSQL searches for key entries.
- Pages belonging to the heap, where PostgreSQL fetches the referenced table row versions.

The index and heap are separate physical structures. Finding a key in the index does not mean PostgreSQL has already retrieved every column from the table.

![An index stored separately from the table heap; index keys point through TIDs to row versions on heap pages](./01-what-an-index-is-physically.svg)

## Follow one lookup step by step

Imagine the query:

~~~sql
SELECT order_id, customer_id, status
FROM orders
WHERE customer_id = 42;
~~~

Suppose the index contains entries for customer 42 that point to these locations:

~~~text
Key 42
  -> TID (2, 3)
  -> TID (3, 2)
  -> TID (8, 1)
~~~

PostgreSQL follows each TID to the corresponding heap item. If the rows are stored on three different heap pages, the engine may need to visit those three pages to retrieve the requested row values.

This gives you an important distinction:

- The index tells PostgreSQL **where to look**.
- The heap contains the ordinary table row data PostgreSQL may still need to read.

A single key can match many rows. For example, hundreds of orders may belong to the same customer. The index must be able to identify all qualifying row versions, not just one.

A very selective query might match only a few rows, making index access attractive. A query that needs most of the table may be better served by a sequential scan. The planner compares the estimated work and chooses a path; creating an index does not force PostgreSQL to use it.

## Why a sorted index does not sort the table

This is one of the most important ideas to remember.

Suppose the table's heap pages contain order records in a physical order that looks irregular. You create:

~~~sql
CREATE INDEX orders_customer_id_idx
ON orders (customer_id);
~~~

PostgreSQL builds a separate index structure ordered by `customer_id` for the B-tree access method. It does not automatically rewrite the table heap so that all rows for customer 12 sit together, followed by all rows for customer 27, then customer 42.

The heap and index have different jobs:

| Structure | Main job |
|---|---|
| Table heap | Stores table row versions |
| B-tree index | Organises key values and points to matching heap row versions |

This also explains why an index scan may involve visits to many different heap pages. Entries that are next to each other in index order can point to table rows that are physically far apart.

The `CLUSTER` command can rewrite a table into the order of an index at the time it runs, but it is a separate operation and later changes can disturb that physical order. It is not what `CREATE INDEX` does, and it is not a permanent promise that the table stays sorted. We will not use it as a shortcut in this lesson.

## A first look at a PostgreSQL B-tree index

The default PostgreSQL index method is B-tree. A **B-tree** is a balanced, multi-way search tree: instead of each node having only two child branches, a page can contain many ordered keys and references to lower-level pages.

You do not need to learn its search algorithm yet. That is the subject of Lesson 2. For now, remember its physical layers:

- A **metapage** stores information about the index structure.
- **Internal pages** hold keys and references that guide the search to lower levels.
- **Leaf pages** are at the bottom of the tree and contain index entries that point to table row versions.
- Leaf pages are linked to neighbouring leaf pages, which helps the access method move through ordered entries.

A simplified picture is:

~~~text
                    Root / internal page
                  [ 20 | 40 | 60 | 80 ]
                    /    |    |    \
                   /     |    |     \
                  v      v    v      v

              Internal / leaf-level pages
                 (many keys per page)

                         |
                         v
                     Leaf pages
              [key -> TID] [key -> TID]
              [key -> TID] [key -> TID]
                         |
                         v
                   Table heap rows
~~~

The real B-tree is not a binary tree and its page structure is more detailed than this drawing. The diagram only shows the idea that upper pages guide a search and leaf entries lead to table rows.

An index also has a metapage and other page-level metadata. Every index page consumes storage. Large indexes may span many pages and their own relation files.

In Lesson 2, you will learn how B-tree lookup follows these pages, why the tree stays balanced, what happens when a page fills, and how inserts and deletes affect the structure.

## Other index methods: the key idea is not always the same

An index is not always a B-tree. PostgreSQL supports several index access methods, each designed for different kinds of data and search operations.

| Method | Broad purpose |
|---|---|
| B-tree | Ordered values; equality, ranges and ordered retrieval |
| Hash | Equality comparisons |
| GiST | Framework for specialised searches such as geometric or range-related operations |
| SP-GiST | Partitioned search structures for data with suitable space-partitioning properties |
| GIN | Values with multiple components, such as arrays or text-search documents |
| BRIN | Compact summaries of ranges of physically nearby table blocks |

This table is an introduction, not a selection guide. Each method has rules about the operators it supports, the types of data it can index and the queries that can use it. The B-tree is the general-purpose default for many ordinary equality and range searches, but another method can be a better fit for a specialised workload.

A B-tree index is not simply a smaller copy of the entire table. It is an access structure designed around selected keys and supported operations.

## A practical PostgreSQL demonstration

We will create a small temporary table so that you can see the relationship between a table, its index and the physical row identifier without changing the course's main `customers`, `orders` or `order_lines` tables.

Run this in one PostgreSQL session. A temporary table belongs to that session and disappears when the session ends.

### Step 1: create sample rows

~~~sql
CREATE TEMP TABLE index_demo_orders (
    order_id    bigint PRIMARY KEY,
    customer_id bigint NOT NULL,
    ordered_on  date NOT NULL,
    total       numeric(10, 2) NOT NULL
);

INSERT INTO index_demo_orders (order_id, customer_id, ordered_on, total)
SELECT
    g,
    ((g - 1) % 1000) + 1,
    DATE '2026-01-01' + ((g - 1) % 365),
    (100 + (g % 900))::numeric(10, 2)
FROM generate_series(1, 10000) AS series(g);
~~~

The table contains:

- 10,000 order rows.
- 1,000 customer identifiers.
- Ten orders for each customer.
- A primary key on `order_id`.

The primary key has a supporting unique index created by PostgreSQL. We will add a second index for `customer_id`.

### Step 2: look at physical row identifiers

~~~sql
SELECT
    order_id,
    customer_id,
    ctid
FROM index_demo_orders
ORDER BY order_id
LIMIT 8;
~~~

The `ctid` column may display values such as `(0,1)`, `(0,2)` or `(1,1)`. Your exact output can differ.

Read a `ctid` as a physical address inside the current table: the first number identifies a heap block and the second identifies an item on that block. It is useful for understanding storage and some low-level diagnostics, not for identifying an order in application code.

The SQL `ORDER BY order_id` controls the order in which rows are returned. It does not prove that their physical heap positions are in that order.

### Step 3: create a separate index

~~~sql
CREATE INDEX index_demo_orders_customer_id_idx
ON index_demo_orders (customer_id);
~~~

This creates an index relation separate from the temporary table's heap. The index stores customer key information and pointers to the relevant heap row versions.

Run:

~~~sql
ANALYZE index_demo_orders;
~~~

This collects statistics the planner can use when deciding how to retrieve rows. It does not reorganise the heap into customer order.

### Step 4: inspect the table's index definitions

~~~sql
SELECT
    indexname,
    indexdef
FROM pg_indexes
WHERE tablename = 'index_demo_orders'
ORDER BY indexname;
~~~

You should see the primary-key index and the new customer index. The exact schema name is generated for the temporary relation, so this example filters by table name.

The catalog reports definitions. It does not display every physical leaf entry in a human-readable list.

### Step 5: measure their storage

~~~sql
SELECT
    pg_size_pretty(
        pg_relation_size('index_demo_orders'::regclass)
    ) AS heap_size,
    pg_size_pretty(
        pg_relation_size('index_demo_orders_customer_id_idx'::regclass)
    ) AS index_size;
~~~

The table and index both occupy storage. The displayed sizes depend on page layout, row contents, PostgreSQL version and the number of entries. Do not memorise the size you see as a fixed number.

The total size of a table together with its associated indexes can also be inspected:

~~~sql
SELECT
    pg_size_pretty(
        pg_total_relation_size('index_demo_orders'::regclass)
    ) AS table_and_related_storage;
~~~

This is a useful reminder that adding an index has a physical storage cost even when it makes a search more efficient.

### Step 6: inspect a query plan

~~~sql
EXPLAIN
SELECT order_id, ordered_on, total
FROM index_demo_orders
WHERE customer_id = 42;
~~~

Then run:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, total
FROM index_demo_orders
WHERE customer_id = 42;
~~~

The planner may choose an index scan or another plan. If it chooses an index scan, you should see the index used to find the matching rows, followed by heap access to retrieve the requested columns.

Do not be surprised if the exact plan differs from an example. The table is small, and PostgreSQL's cost estimates may favour a different path depending on the environment. The lesson is to connect the index to the physical work shown by the plan, not to force the index to appear.

### Step 7: clean up the temporary objects

When you finish, close the session or drop the temporary table:

~~~sql
DROP TABLE index_demo_orders;
~~~

The primary-key and customer indexes belong to the temporary table, so dropping the table also removes those indexes.

## What an index does not guarantee

An index gives the database another way to access rows. It does not promise that every query becomes faster.

- If a query needs almost every row, reading the heap sequentially may be cheaper than visiting many index entries and heap locations.
- If many rows share the same key, an index lookup may still lead to a large amount of heap work.
- If the query asks for columns that are not stored in the index, PostgreSQL may need to visit the heap for those values.
- If statistics suggest a different path is cheaper, the planner may ignore the index.
- Every index uses storage and has to be maintained as table data changes.

In a later lesson, you will learn why an index-only scan can sometimes answer a query from index entries without reading heap tuples for every row. That is a special case with requirements, not the behaviour of every ordinary index scan.

The goal is not to create as many indexes as possible. The goal is to provide the right access structures for the queries that matter.

## Common mistakes

- **Thinking an index is the same thing as a table sorted by a column.** The index is a separate structure; the heap is not automatically reordered.
- **Thinking an index contains a full copy of every row.** An ordinary index stores key data and references to table row versions, although included columns can store additional payload.
- **Confusing a TID with a primary key.** A TID points to a physical row version, not a permanent business identity.
- **Using `ctid` in application code.** Physical locations can change. Use a stable primary key.
- **Assuming every index points to exactly one row.** Duplicate key values can correspond to many table rows.
- **Assuming an index lookup always avoids heap access.** An ordinary index scan usually needs the heap for row values and visibility checks.
- **Assuming that creating an index forces PostgreSQL to use it.** The planner compares possible paths and estimated costs.
- **Assuming an index has no cost because it is not part of the table definition.** It occupies pages and needs maintenance.
- **Calling the B-tree a binary tree.** PostgreSQL's B-tree is a multi-way balanced tree with many keys per page.
- **Believing that `ORDER BY` in a query describes physical row order.** It describes result order, not the heap's permanent layout.
- **Treating the sample page numbers and TIDs as fixed.** Physical locations vary from database to database and can change over time.
- **Expecting the `pg_indexes` view to show every leaf entry.** It describes index definitions, not a decoded copy of the internal index pages.

## Practical Exercise: explain the route to a row

Use your temporary table and customer index.

1. Run the `ctid` query and record three rows for the same customer.
2. Write down each row's `order_id` and `ctid`.
3. Explain which part of the TID identifies a heap block and which part identifies an item on that block.
4. Run `EXPLAIN` for the customer lookup and record the plan node.
5. Identify the index name if the plan uses the index.
6. Explain why PostgreSQL may still need heap access after it has found an index entry.
7. Compare the reported heap size and index size.
8. Explain why your table is not guaranteed to be physically ordered by `customer_id`.

### Answer Guidance

- The first component of `ctid` is the heap block number; the second is the item number within the block.
- Three rows for one customer may have TIDs pointing to the same heap page or different heap pages. The actual placement depends on physical storage.
- The plan may show an Index Scan using `index_demo_orders_customer_id_idx`, but a different plan is valid if the planner estimates it to be cheaper.
- The index provides key values and TIDs. The requested `ordered_on` and `total` columns are stored in the heap, so an ordinary index scan may fetch the referenced heap rows.
- The index has its own size because it is stored separately from the heap.
- The table heap is not automatically sorted by the index key. The B-tree stores its own ordered representation.
- `ctid` is a physical identifier for a row version, not a value to store as the order's permanent identity.

## Knowledge Assessment

1. What is a database index?
2. Why is an index described as a separate physical structure in PostgreSQL?
3. What does the word heap mean when describing PostgreSQL table storage?
4. What is an index key?
5. What is a tuple identifier (TID)?
6. What are the two parts of a PostgreSQL TID?
7. Why should an application not use `ctid` as a permanent primary key?
8. What is the difference between the job of a table heap and the job of an index?
9. What happens after an index entry identifies a matching TID?
10. Why can an ordinary index scan still need to read heap pages?
11. Does creating a B-tree index physically sort the table's heap rows? Explain.
12. What are the broad roles of internal and leaf pages in a B-tree?
13. Why does an index require additional storage?
14. Why might PostgreSQL choose a sequential scan even when a useful index exists?
15. How is an index different from a full copy of the table?

## Further Reading

1. PostgreSQL Documentation — Indexes: https://www.postgresql.org/docs/current/indexes.html
2. PostgreSQL Documentation — B-Tree Indexes and B-Tree Structure: https://www.postgresql.org/docs/current/btree.html
3. PostgreSQL Documentation — Database Page Layout: https://www.postgresql.org/docs/current/storage-page-layout.html
4. PostgreSQL Documentation — CREATE INDEX: https://www.postgresql.org/docs/current/sql-createindex.html
5. PostgreSQL Documentation — Index-Only Scans and Covering Indexes: https://www.postgresql.org/docs/current/indexes-index-only-scans.html
6. Silberschatz, Korth and Sudarshan — Database System Concepts, index structures and file organisation.

## Summary

A PostgreSQL table stores row versions in heap pages. An index is a separate physical structure that organises selected key values and points to matching row versions using tuple identifiers (TIDs).

When PostgreSQL uses an ordinary index scan, it searches the index, obtains TIDs and visits the heap to retrieve the required row data and check visibility. The index and the heap therefore have different pages and different jobs.

A B-tree index stores an ordered, multi-level structure. Its upper pages guide the search; its leaf entries point to rows. Creating the index does not automatically sort the table's heap. Both the table and the index occupy storage, and the index must be maintained as data changes.

You now know what an index is physically. In the next lesson, **B-Trees, the Workhorse**, you will follow the search through its pages and understand how a balanced multi-way tree handles lookups, insertions, splits and deletions.
