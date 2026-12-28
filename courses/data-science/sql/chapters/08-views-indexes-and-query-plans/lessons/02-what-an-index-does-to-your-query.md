---
lesson_id: SQL-CH08-L02
title: "What an Index Does to Your Query"
chapter_id: SQL-CH08
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 55
order: 2
tags: "sql,postgresql,indexes,btree,index-scan,query-performance"
---

# What an Index Does to Your Query

## Why This Lesson Matters

Imagine a library with 100,000 books. If every book is stored in one long unsorted pile, finding a particular title may require checking many books. A catalogue that points you towards the right shelf can make the search much quicker.

A database **index** is an additional data structure that helps PostgreSQL find rows without always inspecting every row in a table. It is similar to a book's index or catalogue: it stores searchable information and a way to locate the underlying record.

Indexes can reduce the work required by some SELECT queries. They also use storage and must be maintained when data changes. The goal is not to add an index to every column. The goal is to create indexes that support real query patterns.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what an index stores and how it helps locate table rows.
- Create and remove a basic PostgreSQL B-tree index.
- Compare a query plan before and after adding an index.
- Recognise sequential, index, and bitmap scans at a high level.
- Understand why the planner may ignore an available index.
- Choose index columns from real WHERE, JOIN, and ORDER BY patterns.

## Prerequisites

You should understand SELECT, WHERE, ORDER BY, JOIN, and the idea of a table's primary key. You should also know how to read a basic table definition.

## The Basic Idea: A Separate Search Structure

A table stores the actual row data. An index stores selected column values in a structure organised to support particular operations, along with references that help PostgreSQL find the corresponding table rows.

In PostgreSQL, an ordinary index is stored separately from the table's main row storage. It is not a magical label attached to a column and it is not a second complete copy of the table.

When no useful index is available, PostgreSQL may choose a **sequential scan**. It reads the table's pages and checks rows against the condition. For a small table, this can be perfectly efficient.

When a useful index is available, PostgreSQL may choose an **index scan**. It follows the index to find candidate rows and retrieves the corresponding table data. For some queries it may use a **bitmap scan**, which gathers matching row locations and visits table pages in a more organised way.

These are alternative execution strategies. The database chooses based on its cost estimates and the query's requirements.

## Create a Practice Table with Enough Rows

A table containing only ten rows may be faster to scan than to search through an index. Use a larger repeatable sample to understand why indexes can help:

~~~sql
CREATE TABLE index_people_lab (
    person_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email TEXT NOT NULL,
    city TEXT NOT NULL,
    is_active BOOLEAN NOT NULL
);

INSERT INTO index_people_lab (email, city, is_active)
SELECT
    'person-' || n || '@example.test',
    CASE
        WHEN n % 5 = 0 THEN 'Srinagar'
        WHEN n % 5 = 1 THEN 'Baramulla'
        WHEN n % 5 = 2 THEN 'Anantnag'
        WHEN n % 5 = 3 THEN 'Ganderbal'
        ELSE 'Pulwama'
    END,
    (n % 10 <> 0)
FROM generate_series(1, 200000) AS n;

ANALYZE index_people_lab;
~~~

The table now contains 200,000 generated rows. ANALYZE collects statistics that help the query planner estimate how many rows match different conditions.

Choose one exact email value:

~~~sql
SELECT *
FROM index_people_lab
WHERE email = 'person-145678@example.test';
~~~

Before creating an index, inspect the plan:

~~~sql
EXPLAIN
SELECT *
FROM index_people_lab
WHERE email = 'person-145678@example.test';
~~~

For a large table and a highly selective email equality condition, a sequential scan is a plausible plan before the index exists. The exact output depends on the PostgreSQL version, configuration, statistics, and hardware. Read the plan returned by your own database rather than memorising a promised output.

## Create a B-Tree Index

A **B-tree** is a balanced search-tree structure that keeps indexed values in sorted order. PostgreSQL uses B-tree as the default index type. It supports common equality and range comparisons, and can also help with ordered output.

Create an index on email:

~~~sql
CREATE INDEX index_people_lab_email_idx
ON index_people_lab (email);

ANALYZE index_people_lab;
~~~

Run the same plan again:

~~~sql
EXPLAIN
SELECT *
FROM index_people_lab
WHERE email = 'person-145678@example.test';
~~~

PostgreSQL may now choose an Index Scan because the condition is expected to match very few rows. The index directs the database to the matching entry instead of checking all table rows.

Do not expect a guaranteed Index Scan for every table or every machine. The planner compares possible plans. If a table is tiny or a query returns a large fraction of its rows, reading the table sequentially may cost less than locating many rows through the index.

The correct learning outcome is not "an index always makes this query fast." It is "an index gives the planner another access path that may be cheaper for a suitable query."

## What Does the Plan Name Mean?

You will meet several scan types:

| Plan node | Plain meaning |
|---|---|
| Seq Scan | Read the table and test rows |
| Index Scan | Use an index to locate rows, then fetch table data as needed |
| Index Only Scan | Answer from index entries where visibility information allows it |
| Bitmap Index Scan | Find matching row locations in an index and build a bitmap |
| Bitmap Heap Scan | Visit the table pages identified by the bitmap |

A plan node is an operation in the work PostgreSQL intends to perform. The next lesson will explore the full plan tree, estimated versus actual rows, and the safest way to measure execution.

## A Range Query

B-tree indexes can also help with ranges:

~~~sql
EXPLAIN
SELECT person_id, email
FROM index_people_lab
WHERE person_id BETWEEN 145000 AND 145100;
~~~

The primary key created an index for person_id. PostgreSQL may use it for this range. This is one reason primary-key constraints are not merely labels: PostgreSQL creates the supporting unique index that enforces the key.

A B-tree index may also help with ordering. For example:

~~~sql
SELECT person_id, email
FROM index_people_lab
ORDER BY person_id
LIMIT 20;
~~~

The planner may use the index to retrieve rows in a useful order. It may still choose a different plan based on the table size and the amount of data being returned.

## Indexes for JOINs

Indexes are often useful on columns used to find related rows, especially when a query repeatedly looks up child rows for a parent.

Consider an order table and a query that lists all orders for a given customer:

~~~sql
SELECT order_id, ordered_at
FROM normalised_orders
WHERE customer_id = 42
ORDER BY ordered_at DESC;
~~~

If the table contains many orders, an index beginning with customer_id may help:

~~~sql
CREATE INDEX normalised_orders_customer_idx
ON normalised_orders (customer_id);
~~~

A foreign key does not automatically create an index on the referencing column in PostgreSQL. The parent key has a unique index, but you may need to add a separate index to the child table when queries or delete/update checks make it useful. Do not create it without considering how the table is used.

The query's filters, joins, sorting, result size, and write activity should guide the design. The next lesson and the final lesson will provide a more systematic method.

## A Composite Index

A **composite index** stores more than one key column in a single index. Suppose the common query filters by customer and sorts that customer's orders by date:

~~~sql
SELECT order_id, ordered_at
FROM normalised_orders
WHERE customer_id = 42
ORDER BY ordered_at DESC;
~~~

An index may support both the filter and ordering:

~~~sql
CREATE INDEX normalised_orders_customer_date_idx
ON normalised_orders (customer_id, ordered_at DESC);
~~~

For a B-tree composite index, the order of the columns matters. It is often most useful when the query constrains the leading (leftmost) column or columns. An index on (customer_id, ordered_at) is not interchangeable with an index on (ordered_at, customer_id). Choose the order from the real query patterns and test it.

An index with many columns is not automatically better. It may use more storage and increase write cost. The final lesson covers this trade-off.

## Indexes and Unique Rules

A UNIQUE constraint and a PRIMARY KEY require PostgreSQL to enforce uniqueness. PostgreSQL normally creates a unique index to support that enforcement.

For example:

~~~sql
CREATE TABLE product_codes_index_lab (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sku TEXT NOT NULL UNIQUE,
    product_name TEXT NOT NULL
);
~~~

The primary key and unique SKU rule already have supporting indexes. Creating another ordinary index on product_id or sku just to repeat the same lookup path is usually redundant.

Do not confuse a constraint with a manually created index. A unique index can enforce uniqueness, but a UNIQUE constraint also records the business rule in the table's constraint metadata. Prefer the constraint when the purpose is to declare that values must be unique.

## Remove an Index

If you created an index for an experiment, remove it with:

~~~sql
DROP INDEX index_people_lab_email_idx;
~~~

Dropping an index does not delete table rows. It removes the additional search structure. Avoid dropping an index in production without checking constraints and query workload; a constraint-backed index may be required to enforce a key.

## A More Realistic Comparison Workflow

Use this sequence when testing a candidate index:

1. Select a representative query from the actual workload.
2. Run EXPLAIN before creating the index.
3. Create the candidate index.
4. Run ANALYZE so the planner has up-to-date statistics.
5. Run EXPLAIN again.
6. When it is safe, use EXPLAIN (ANALYZE, BUFFERS) to measure actual execution.
7. Compare plan shape, estimated and actual rows, buffer activity, and elapsed time.
8. Test other important queries to ensure the new index has not created unnecessary costs.

EXPLAIN ANALYZE executes the query. For SELECT, that means it really reads the data. For UPDATE or DELETE, it really performs the modification. Do not run it on a destructive statement merely to inspect a plan. Use a safe test database or a controlled transaction that you explicitly roll back when appropriate.

Do not invent a speed improvement from one run. Caching, background activity, data distribution, and hardware all influence measured time. Repeat tests and compare meaningful evidence.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Assuming every index is used | PostgreSQL may estimate a sequential scan is cheaper | Read the actual plan |
| Assuming sequential scans are bad | They are often best for small tables or broad results | Compare expected work |
| Indexing every column | Indexes consume space and add write work | Index demonstrated query needs |
| Treating an index as a full table copy | It stores indexed keys and row references in a separate structure | Understand it as an access path |
| Forgetting ANALYZE after a large load | Statistics may not represent the new data | Refresh statistics before performance comparisons |
| Reversing composite-index columns without checking | B-tree leading-column order affects usefulness | Design from filter and sort patterns |
| Creating an index already supplied by a key constraint | It can duplicate storage and maintenance | Inspect existing indexes first |
| Believing a foreign key automatically indexes the child column | PostgreSQL does not automatically create that referencing-column index | Evaluate child-side query patterns |
| Claiming a guaranteed speed-up | Plans and measurements depend on data and workload | Measure before and after honestly |

## Practical Exercise

Use index_people_lab.

1. Run EXPLAIN for an exact email lookup before creating an email index.
2. Create a B-tree index on email and run ANALYZE.
3. Run the same EXPLAIN statement again.
4. Run an equality query that returns many city rows and inspect the plan.
5. Compare an exact lookup with a broad query that returns a large share of the table.
6. Explain why the planner may use the index for one and a sequential scan for the other.
7. Drop the experimental email index and confirm that the table's rows remain unchanged.

### Answer Guidance

A selective email lookup can make an index attractive because only a small number of rows are expected. A city query may match many rows, so reading the table sequentially can be cheaper than repeatedly fetching many scattered table rows through an index. Your exact plan may differ by machine and statistics. The explanation should refer to the plan you actually saw, not a fixed sample output.

## Knowledge Check

1. What is an index?
2. What is a sequential scan?
3. What is the default PostgreSQL index type?
4. Why might PostgreSQL ignore an available index?
5. What is the difference between an Index Scan and an Index Only Scan?
6. Why can an index help a selective WHERE condition?
7. Does a foreign key automatically create an index on its referencing column?
8. Why does column order matter in a multicolumn B-tree index?
9. What does ANALYZE update?
10. What must you remember about EXPLAIN ANALYZE?

### Check Your Understanding

1. An additional data structure that helps locate rows using selected columns.
2. A scan that reads the table's rows and checks the condition.
3. B-tree.
4. A sequential scan may be cheaper for a small table or a query returning many rows.
5. An Index Scan may fetch table rows; an Index Only Scan can answer from index data when visibility conditions allow it.
6. It narrows the search to a small set of matching rows.
7. No. PostgreSQL does not automatically index the referencing side of a foreign key.
8. The B-tree is organised by its leading columns, so the leftmost keys influence which query conditions can use it efficiently.
9. It collects or refreshes planner statistics about table data.
10. It executes the statement; a modifying statement can really change data.

## Summary

An index is an extra search structure that can help PostgreSQL locate rows without scanning the whole table. B-tree is the default and supports common equality, range, and ordering operations. Indexes can support joins and composite filter patterns, but the planner may choose a sequential scan when that is cheaper. Compare real plans before and after, keep statistics current, and remember that indexes consume space and must be maintained when rows change.

## Key Terminology

| Term | Meaning |
|---|---|
| Index | Additional data structure that supports faster access paths to table rows |
| B-tree | Balanced ordered tree used by PostgreSQL as the default index type |
| Sequential scan | Reading table rows and testing them |
| Index scan | Using an index to find rows and then retrieving table data as needed |
| Index-only scan | Reading required values from the index when visibility permits |
| Bitmap scan | Using a bitmap of matching row locations to visit table pages |
| Selectivity | How small or large the matching portion of a table is |
| Composite index | Index containing multiple key columns |
| Leading column | Leftmost key column in a multicolumn index |
| Planner | PostgreSQL component that selects an execution plan |
| ANALYZE | Command that collects statistics used by the query planner |
| Heap | PostgreSQL's main table row storage |

## Further Reading

- [PostgreSQL Documentation: Introduction to Indexes](https://www.postgresql.org/docs/current/indexes-intro.html)
- [PostgreSQL Documentation: Index Types](https://www.postgresql.org/docs/current/indexes-types.html)
- [PostgreSQL Documentation: Multicolumn Indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
- [PostgreSQL Documentation: Index-Only Scans and Covering Indexes](https://www.postgresql.org/docs/current/indexes-index-only-scans.html)
- [PostgreSQL Documentation: ANALYZE](https://www.postgresql.org/docs/current/sql-analyze.html)
