---
lesson_id: SQL-CH08-L04
title: "When Indexes Hurt"
chapter_id: SQL-CH08
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 55
order: 4
tags: "sql,postgresql,index-design,index-maintenance,partial-indexes,write-performance"
---

# When Indexes Hurt

## Why This Lesson Matters

An index can help a query find rows quickly, but every index has a cost. When a row is inserted, PostgreSQL may need to add entries to several indexes. When an indexed value changes, the affected index entries must be maintained. Every index also uses disk space and contributes to database maintenance.

Think of an index like a second catalogue in a library. It helps readers locate books, but staff must update the catalogue every time a book is added, removed, or moved. A library with too many catalogues can spend more time maintaining lists than helping people find books.

The previous lessons showed how views, indexes, and query plans work. This lesson brings them together: keep indexes that support real workload needs, measure the result, and remove unnecessary complexity carefully.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the read, write, storage, and maintenance costs of indexes.
- Recognise workloads where sequential scans may be cheaper.
- Identify redundant or poorly ordered indexes.
- Use composite, partial, and expression indexes when query patterns justify them.
- Inspect index definitions and usage statistics cautiously.
- Follow a measured process before adding or removing an index.

## Prerequisites

You should understand B-tree indexes, views, EXPLAIN, EXPLAIN ANALYZE, and basic SELECT, INSERT, UPDATE, and DELETE statements.

## Indexes Improve Some Reads, Not All Reads

An index can be useful when a query needs a small portion of a table:

~~~sql
SELECT person_id, email
FROM index_people_lab
WHERE email = 'person-145678@example.test';
~~~

A matching index may let PostgreSQL locate one row without examining the whole table.

Now consider a query that returns most rows:

~~~sql
SELECT person_id, email
FROM index_people_lab
WHERE is_active = TRUE;
~~~

If almost every person is active, an index on is_active may not help. PostgreSQL could spend time reading index entries and then fetching a large number of table rows. A sequential scan can be simpler and cheaper.

The important phrase is **selectivity**: how much of the table matches a condition. A condition that returns one row from a million is highly selective. A condition that returns 900,000 rows from a million is not. Low selectivity does not mean an index can never help, but it makes an ordinary index less likely to provide an advantage by itself.

The planner may also use a bitmap strategy or combine information from multiple indexes. Do not decide from the column name alone. Check the actual query and its plan.

## Every Index Has a Write Cost

Suppose a products table has separate indexes on name, SKU, category, price, creation time, and active status. The SELECT workload might benefit from some of them, but inserting one product requires PostgreSQL to maintain all applicable indexes.

Updates can be more expensive too. When an indexed column changes, index entries may need to be updated. Deletes also affect index entries. More indexes can increase write latency, storage use, backup size, and maintenance work.

A large number of indexes may also make schema changes and operational troubleshooting harder. Indexes are useful structures, but they are not free.

Use indexes as a targeted investment:
- Identify a real query that matters.
- Check whether it is slow enough to justify investigation.
- Inspect its plan and row distribution.
- Test one candidate index.
- Measure the read improvement and consider the write impact.
- Keep the index only when the overall trade-off is worthwhile.

## Avoid Duplicate and Redundant Indexes

A primary key and a UNIQUE constraint are normally backed by unique indexes created by PostgreSQL. Do not create another plain index on exactly the same column set without a demonstrated reason.

For example:

~~~sql
CREATE TABLE index_inventory_lab (
    inventory_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sku TEXT NOT NULL UNIQUE,
    product_name TEXT NOT NULL,
    category TEXT NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL
);
~~~

The database already has indexes to enforce the primary key and unique SKU. An additional index with the same key columns would usually duplicate work and storage.

Overlapping indexes can also be wasteful. If you have an index on (customer_id, ordered_at), a separate index on customer_id alone may be unnecessary for some workloads because the multicolumn B-tree can support conditions on its leading column. But this is not a universal deletion rule: index size, ordering, included columns, partial predicates, and the exact query workload matter.

Use PostgreSQL's catalog view to inspect the definitions:

~~~sql
SELECT
    schemaname,
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
ORDER BY schemaname, tablename, indexname;
~~~

Read the definitions before adding another index. The index name alone does not tell you whether two indexes overlap.

## Composite Indexes: Put the Most Useful Leading Columns First

A **composite index** contains more than one key column. In a B-tree index, leading-column order affects how the index can be used.

Suppose an application often runs:

~~~sql
SELECT order_id, ordered_at
FROM normalised_orders
WHERE customer_id = 42
ORDER BY ordered_at DESC;
~~~

A candidate index is:

~~~sql
CREATE INDEX normalised_orders_customer_date_idx
ON normalised_orders (customer_id, ordered_at DESC);
~~~

This index starts with customer_id, then orders the matching customer's entries by ordered_at. It can support the filter and may also help avoid a separate sort.

An index on (ordered_at, customer_id) is a different structure. It may help a different query pattern, such as a date-range search across all customers. Choose the key order from the filters, joins, and sort requirements that actually occur.

Do not make every index five or six columns wide. Larger indexes need more storage and write maintenance. Include only columns that have a demonstrated role in the intended query.

## Partial Indexes: Index Only the Rows You Need

A **partial index** contains entries only for rows that satisfy a condition. It is like keeping a short list of only the active tasks rather than copying every completed task into the same list.

Suppose a ticket system has millions of closed tickets but only a small number of open tickets. The application repeatedly asks for the current open work:

~~~sql
SELECT ticket_id, created_at
FROM support_tickets_view_lab
WHERE status IN ('open', 'in_progress')
ORDER BY created_at;
~~~

A partial index may be appropriate:

~~~sql
CREATE INDEX support_open_tickets_created_idx
ON support_tickets_view_lab (created_at)
WHERE status IN ('open', 'in_progress');
~~~

This index stores entries only for rows that satisfy the predicate. It may be smaller than an index covering every ticket.

The query condition must be compatible with the partial-index predicate so PostgreSQL can prove that the index contains every row the query needs. Keep the predicate clear and test the actual plan. A logically similar expression is not always recognised as equivalent by the planner.

A partial index is not useful for queries that need rows outside its predicate. It should represent a deliberate and recurring access pattern, not a guess.

## Expression Indexes: Index the Value You Search

Sometimes an application searches using a transformation:

~~~sql
SELECT customer_id, full_name
FROM customers_key_practice
WHERE lower(full_name) = lower('Ayesha Khan');
~~~

An ordinary index on full_name may not support this exact expression as effectively as an index that stores the expression result:

~~~sql
CREATE INDEX customers_lower_name_idx
ON customers_key_practice (lower(full_name));
~~~

PostgreSQL can consider this expression index for a query using the same expression. It adds maintenance work when the underlying name changes, so create it only for a demonstrated search pattern.

Expression indexes are also useful for normalised codes or calculated search keys. Avoid applying functions to columns in every query and then assuming a simple index on the original column will always be used.

## Index Types Have Different Jobs

B-tree is the default and is suitable for many equality, range, and ordering needs. Other index types support different data structures and operators.

| Index type | Common high-level use |
|---|---|
| B-tree | Equality, ranges, and ordered values |
| GIN | Multiple component values, such as arrays, JSONB containment, and full-text search |
| GiST | Extensible search strategies, including geometric and range-related operations |
| BRIN | Very large tables where values correlate with physical row order, such as time-ordered data |
| Hash | Equality comparisons |

This is an orientation, not a full index-design manual. The column's data type and query operators must be supported by the index type. Creating a GIN or BRIN index simply because a table is large does not guarantee a benefit. Check the PostgreSQL documentation and the query plan for the particular use case.

## Primary Keys and Foreign Keys Need Different Thinking

A primary key needs a unique index so PostgreSQL can enforce uniqueness. A UNIQUE constraint also requires an index to enforce its rule. These are not optional performance decorations; they enforce data integrity.

A foreign key is different. PostgreSQL ensures that the referenced parent key is backed by a suitable unique key, but it does not automatically create an index on the referencing child column. An index on the child column may be useful for joins or when a parent row is updated or deleted and PostgreSQL must check referencing rows.

For example:

~~~sql
CREATE INDEX normalised_orders_customer_idx
ON normalised_orders (customer_id);
~~~

This can help queries that find orders for one customer. But if the table is tiny or the workload never filters or joins by customer_id, the index may not be worth its cost. The key relationship remains protected by the foreign-key constraint either way.

## Inspect Index Usage Carefully

PostgreSQL exposes usage statistics for indexes:

~~~sql
SELECT
    s.schemaname,
    s.relname AS table_name,
    s.indexrelname AS index_name,
    s.idx_scan,
    s.idx_tup_read,
    s.idx_tup_fetch
FROM pg_stat_user_indexes AS s
ORDER BY s.idx_scan ASC, s.schemaname, s.relname;
~~~

The counters help you ask which indexes have been used during the statistics collection period. They are not a final verdict.

An index with a low scan count may support a monthly report, a rarely used emergency query, or a constraint. Statistics may have been reset, or the server may have restarted. A high scan count does not automatically prove that the index is efficient; it only shows usage activity.

Check the monitoring period, application workload, index definition, constraints, and query plans before dropping anything. Do not remove an index solely because idx_scan is zero in one snapshot.

## Drop an Unneeded Index Deliberately

For an experimental index that has no constraint dependency:

~~~sql
DROP INDEX customers_lower_name_idx;
~~~

Do not attempt to drop an index that backs a primary key or UNIQUE constraint as though it were an ordinary standalone index. Change the constraint deliberately using an appropriate migration.

On a busy production system, index creation and removal need operational planning. CREATE INDEX CONCURRENTLY can reduce the write blocking associated with a standard index build, but it has additional work and restrictions; it cannot be run inside a transaction block. It is not a command to add casually to every migration. Understand the database version and deployment process first.

## Views Do Not Replace Index Design

A normal view saves the query definition; it does not store the result. When a query through a view is slow, inspect the underlying plan and consider whether the base tables need a suitable index.

A materialized view stores its result and can have indexes of its own. That can make certain reporting reads efficient, but refreshes consume resources and the contents may be stale until refreshed. You are choosing between recomputing from source tables and maintaining a stored summary.

A useful design question is not simply "Can I add an index?" Ask instead:
- Is this a query over base tables or a materialized result?
- How fresh must the data be?
- How often does the query run?
- How many rows does it return?
- What is the cost of maintaining the index or refreshing the summary?

## A Safe Index-Tuning Workflow

Use this process before keeping a new index:

1. Identify the query and the user-facing problem it causes.
2. Confirm that the query returns the correct rows before tuning it.
3. Run EXPLAIN and, in a safe environment, EXPLAIN (ANALYZE, BUFFERS).
4. Inspect table size, matching-row count, filters, join keys, and sort order.
5. Check whether a suitable or overlapping index already exists.
6. Propose one candidate index that matches the query pattern.
7. Create it in a test environment and refresh planner statistics when appropriate.
8. Compare plan, actual rows, buffer activity, and repeated execution measurements.
9. Consider the cost of inserts, updates, deletes, storage, and maintenance.
10. Keep, modify, or remove the index based on evidence and the workload as a whole.

This is how index design becomes engineering rather than guesswork.

## Common Mistakes

| Mistake | Why it causes trouble | Better habit |
|---|---|---|
| Indexing every column | Writes and storage become more expensive | Index measured query patterns |
| Adding an index to a low-selectivity flag without evidence | A sequential scan may be cheaper | Inspect the row distribution and plan |
| Duplicating a primary-key or UNIQUE index | Adds redundant storage and maintenance | Inspect constraint-backed indexes first |
| Ignoring composite-index order | The leading column affects B-tree usefulness | Match the order to filters and sorting |
| Dropping an index because one counter is zero | The observation period may not include rare workloads | Check the full workload and constraints |
| Treating a partial index as a universal index | It excludes rows outside its predicate | Verify that the query implies the predicate |
| Adding an expression index without matching query expressions | The planner may not use it | Keep the query expression compatible |
| Treating a foreign key as proof that its child column is indexed | PostgreSQL does not automatically index the referencing side | Evaluate joins and parent-change checks |
| Forgetting write overhead | Every relevant data change can require index maintenance | Measure reads and writes together |
| Assuming every index type supports every operator | Index access methods have different capabilities | Match type, operator, and data type |

## Practical Exercise

Use index_people_lab and the practice tables from the earlier lessons.

1. Create an index on is_active.
2. Run EXPLAIN for a query that returns active people, and note whether the index is used.
3. Compare the result with a query that returns one exact email value.
4. Explain why a sequential scan may remain sensible for the active-people query.
5. Inspect pg_indexes for existing indexes on the table.
6. Inspect pg_stat_user_indexes and explain what its counters can and cannot prove.
7. Design a partial index for a table where the application frequently selects open tickets.
8. Explain why an index on every text column would be an irresponsible default.
9. Drop any purely experimental index that is not required by a constraint.
10. Write a short recommendation describing the query evidence, expected read benefit, and write/storage costs.

### Answer Guidance

A Boolean column such as is_active may match a large share of the table, so the planner may choose a sequential scan. The exact email lookup is much more selective and is a stronger candidate for a B-tree index. A partial index on open-ticket rows may be smaller when closed rows dominate, but the query condition must imply the index predicate. Usage counters are helpful observations, not proof that an index can safely be removed. A good recommendation compares the actual workload and explains both read benefit and maintenance cost.

## Knowledge Check

1. Why does every index have a cost?
2. What is selectivity?
3. Why might a sequential scan beat an index scan?
4. What makes a composite B-tree index sensitive to column order?
5. What is a partial index?
6. What must be true for a query to benefit from a partial index?
7. When could an expression index help?
8. Does PostgreSQL automatically create an index on a foreign-key referencing column?
9. Why is an index usage counter not enough to justify dropping an index?
10. What should be measured before and after an index change?

### Check Your Understanding

1. It uses storage and must be maintained when relevant rows or indexed values change.
2. The proportion of table rows that match a condition.
3. When many rows are needed, table access through an index may be more expensive than reading the table.
4. B-tree search is organised around leading columns, so a different column order supports different access patterns.
5. An index that includes only rows satisfying a specified predicate.
6. The query condition must imply the partial-index predicate so PostgreSQL can safely use the subset.
7. When queries repeatedly search using a transformation such as lower(name).
8. No. It ensures the parent reference is valid but does not automatically index the child column.
9. The counters depend on the statistics period and may omit rare or critical workload needs and constraint dependencies.
10. Actual execution, buffers, plan shape, row estimates, query frequency, and the write and storage impact.

## Summary

Indexes improve selected access patterns, not every query. They add storage and maintenance work to inserts, updates, and deletes. A sequential scan is often sensible when a query returns much of a table. Avoid duplicate indexes, order composite keys around real filters and sorting, and use partial or expression indexes only when the workload justifies them. Inspect usage counters as evidence, not as an automatic removal rule. Tune one change at a time and evaluate the whole read/write workload.

## Key Terminology

| Term | Meaning |
|---|---|
| Selectivity | Fraction of rows that match a query condition |
| Write overhead | Extra work required to maintain indexes during data changes |
| Composite index | Index containing more than one key column |
| Partial index | Index containing only rows that satisfy a predicate |
| Expression index | Index built from an expression applied to one or more columns |
| Redundant index | Index that duplicates another index's role without a useful additional purpose |
| Index maintenance | Work required to keep index entries consistent with table changes |
| GIN | Index type commonly used for multi-component values such as arrays and JSONB |
| GiST | Generalised search-tree index method for supported search strategies |
| BRIN | Block-range index suited to certain very large, physically correlated tables |
| Statistics view | PostgreSQL system view that reports accumulated activity counters |
| CREATE INDEX CONCURRENTLY | Index build mode designed to reduce blocking of concurrent writes, with operational restrictions |

## Further Reading

- [PostgreSQL Documentation: Indexes](https://www.postgresql.org/docs/current/indexes.html)
- [PostgreSQL Documentation: Multicolumn Indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
- [PostgreSQL Documentation: Partial Indexes](https://www.postgresql.org/docs/current/indexes-partial.html)
- [PostgreSQL Documentation: Index Types](https://www.postgresql.org/docs/current/indexes-types.html)
- [PostgreSQL Documentation: Index Statistics](https://www.postgresql.org/docs/current/monitoring-stats.html)
- [PostgreSQL Documentation: CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html)
