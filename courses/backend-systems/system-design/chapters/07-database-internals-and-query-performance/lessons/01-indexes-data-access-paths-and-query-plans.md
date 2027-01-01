---
lesson_id: SYSTEM-DESIGN-CH07-L01
title: "Indexes, Data Access Paths and Query Plans"
chapter_id: SYSTEM-DESIGN-CH07
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 1
tags: "system-design,database,indexes,query-plans"
---

# Indexes, Data Access Paths and Query Plans

## Lesson Summary

A query can be logically simple and still require a large amount of database work. Indexes create alternate paths to rows, while the query planner chooses among scans, joins and sorting operations. This lesson explains B-tree and hash indexes, selectivity, composite indexes, table scans and execution plans through a tenant-scoped order query.

## Why This Lesson Matters

Slow queries are often a consequence of reading far more data than a request needs. Adding servers or splitting a database will not necessarily correct a poor access path. A useful system designer understands what work the database is performing, why its chosen plan makes sense, and what trade-off an index introduces for writes and storage.

## Prerequisites

- Chapter 6: relational tables, primary/foreign keys and access patterns.
- Chapter 4: latency, throughput and capacity estimates.
- Basic SQL: SELECT, WHERE, ORDER BY, LIMIT and CREATE INDEX.

## Learning Objectives

By the end, you should be able to:
- explain how B-tree and hash indexes organize lookup paths;
- describe selectivity and choose a useful composite-index column order;
- distinguish sequential, index and bitmap scans;
- read the main parts of a query plan and compare estimated with actual work;
- propose indexes while accounting for storage, write cost and workload mix.

## What an Index Does

An **index** is a separate data structure that helps a database locate rows without examining every row in a table. A book index helps a reader jump to a topic rather than scanning every page. A database index performs a similar role, but it must also stay synchronized as rows are inserted, updated and deleted.

In a table with one million orders, a query for one known order ID should not normally need to compare that ID against every row. An index can guide the engine to a small set of candidate row locations. The database still has to verify conditions and retrieve any required columns that are not already available from the index.

An index is not a free copy of a table. It consumes disk and memory, can increase cache pressure, and adds work to writes. The right question is not "Can this column be indexed?" but "Does this index make a frequent or important query cheaper enough to justify its lifecycle cost?"

## B-tree and Hash Concepts

A **B-tree index** keeps keys in a balanced, ordered tree. The tree is structured so that the database can move from a root page through internal pages to the relevant leaf entries without walking every table row. A B-tree supports equality lookups and range operations, such as:

```sql
WHERE order_id = 'ord_91'
WHERE created_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
WHERE total_amount BETWEEN 1000 AND 5000
ORDER BY created_at DESC
```

Because its entries are ordered, a B-tree can also support compatible sorting and range traversal. It is the usual starting point for scalar equality, range and ordered queries in PostgreSQL.

A **hash index** organizes lookup using a hash derived from the indexed value. It is designed for equality comparisons, not range ordering. A hash index cannot answer "greater than this timestamp" by walking values in sorted order. It may be appropriate for a narrow equality workload, but B-tree is more versatile for common scalar lookups.

Other index families exist for specialized data and operators. PostgreSQL documents GiST, SP-GiST, GIN and BRIN as well as B-tree and hash. The practical lesson is to choose an index method that supports the operators and data shape used by the query, not simply the type that sounds fastest.

## Selectivity: How Much of the Table Matches?

**Selectivity** describes how restrictive a predicate is. A predicate that matches 5 rows out of 1,000,000 is highly selective. A predicate that matches 800,000 rows is not very selective.

Suppose a table has one million orders:
- `status = 'cancelled'` matches 40% of rows.
- `customer_id = 'cus_17'` matches 0.02% of rows.
- `tenant_id = 'tenant_4'` matches 18% of rows.
- `tenant_id = 'tenant_4' AND customer_id = 'cus_17'` matches 0.001% of rows.

These percentages are illustrative. Actual selectivity depends on the data distribution and may vary by tenant. A low-selectivity index can still be useful if it supports ordering, avoids a large sort, or participates in a combined plan. An index is not automatically worthwhile merely because a column appears in WHERE.

The planner uses statistics to estimate how many rows predicates will match. If statistics are stale or tenant sizes are very uneven, estimates can be wrong. A plan selected using an inaccurate row estimate may use an inefficient join order or scan method.

## Composite Indexes and Column Order

A **composite index** stores entries using more than one key column. Consider a multi-tenant order service. Its query is:

```sql
SELECT order_id, created_at, total_amount, status
FROM orders
WHERE tenant_id = 'tenant_4'
  AND customer_id = 'cus_17'
  AND created_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
ORDER BY created_at DESC
LIMIT 50;
```

A candidate index is:

```sql
CREATE INDEX orders_tenant_customer_created_idx
ON orders (tenant_id, customer_id, created_at DESC);
```

The leading columns match equality conditions, and the later timestamp column supports a range and ordering pattern. The database can seek to one tenant/customer range and read rows in the requested time order until it finds enough qualifying rows.

Column order matters. For a B-tree, a multicolumn index is generally most effective when predicates constrain the leading columns. An index on `(tenant_id, customer_id, created_at)` can support the query above. An index on `(created_at, tenant_id, customer_id)` may be less suitable for the same tenant/customer lookup because it begins with a broad time range rather than the equality scope.

Do not turn that into a universal formula. The best order depends on equality/range predicates, ordering, data distribution, other queries and the database's index implementation. A different query that filters only by `tenant_id` may use the leftmost part of this index, while a query filtering only by `customer_id` may not benefit in the same way.

Sometimes an index can include extra columns to support an **index-only scan**. In PostgreSQL, an INCLUDE column is stored as non-key data in the index. It can help return projected values without fetching the heap row when visibility information allows it. Covering every possible response field can make the index large, so measure before using INCLUDE broadly.

## Table Scans and Index Scans

The database has several ways to find rows:

- **Sequential scan:** read table pages and test rows. This can be the best option when a large fraction of the table is needed, the table is small, or index lookups would cause many scattered reads.
- **Index scan:** traverse an index to identify candidate rows, then fetch table rows when needed. It is effective when the predicate narrows the result sufficiently.
- **Bitmap index/heap scan:** collect matching row locations from one or more indexes, organize them into a bitmap and visit table pages more efficiently. This can help when multiple conditions are combined or a moderate number of rows match.

A sequential scan is not a database failure. If a report reads 70% of a small table, using an index to visit rows one by one may cost more than scanning pages in sequence. The planner chooses an access path based on estimates and cost settings; the goal is not to force an index scan, but to reduce total work for the actual request.

## The Query Planner and Execution Plan

The **query planner** converts a SQL statement into a strategy for retrieving and transforming rows. It considers access paths, join order, join algorithms, sorting, grouping and estimated cost. The executor then runs the selected plan.

PostgreSQL's `EXPLAIN` displays the planned operations:

```sql
EXPLAIN
SELECT order_id, created_at, total_amount
FROM orders
WHERE tenant_id = 'tenant_4'
  AND customer_id = 'cus_17'
ORDER BY created_at DESC
LIMIT 50;
```

A plan is a tree. Lower nodes produce rows; higher nodes combine, filter, sort or limit them. Read from the bottom up to understand where the rows originate and how they flow. Common nodes include Seq Scan, Index Scan, Bitmap Heap Scan, Nested Loop, Hash Join, Merge Join, Sort and Limit.

Estimated cost is expressed in planner cost units, not milliseconds. It is a comparative estimate used by the planner. Do not read a cost of 100 as 100 ms. Estimated rows and actual rows are especially useful when checking whether the planner understood the data distribution.

For a controlled diagnostic, use:

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, created_at, total_amount
FROM orders
WHERE tenant_id = 'tenant_4'
  AND customer_id = 'cus_17'
ORDER BY created_at DESC
LIMIT 50;
```

In PostgreSQL, ANALYZE actually executes the statement. It reports observed timing and row counts. BUFFERS reports buffer activity. Use it carefully on production systems, especially for queries that modify data or are expensive. For a modifying statement, a deliberate transaction followed by ROLLBACK can prevent the test change from being committed, but side effects outside that database transaction need separate care.

## Worked Example: Tenant-Scoped Order Query

Assume a multi-tenant application stores 30 million orders. Most tenants have fewer than 50,000 records, but a few large tenants contain several million. A customer page needs the latest 50 orders for one customer within the authenticated tenant.

Start by checking the data access pattern. The tenant predicate is a security boundary as well as a filter: a query must never omit it merely because customer IDs appear unique in today's dataset. The customer predicate is selective within a tenant, and the timestamp supports a recent-first page.

Compare three candidate designs:

| Candidate | Likely benefit | Cost or limitation |
|---|---|---|
| No index on filters | Simple writes | May scan many rows and sort |
| Index on `created_at` only | Can help date ordering | May walk many tenants/customers |
| Index on `(tenant_id, customer_id, created_at DESC)` | Matches scope, customer and order | Additional storage and write maintenance |

Test with representative data. A plan that looks good for a small tenant may behave differently for a very large tenant. Inspect estimated and actual row counts, buffers and sort behavior. If estimates are far apart, refresh or improve statistics before assuming a new index is the answer.

## Practical Activity

Propose indexes for these queries and explain the write/storage cost:

1. Latest orders for one tenant and customer, ordered by creation time.
2. All open orders for one tenant, ordered by priority and due date.
3. An order lookup by a globally unique external reference.

For each, write the query, the candidate index, which predicates use leading keys, what data it might cover, and one reason the planner might still choose a sequential scan. Consider a partial index for the open-order query only if the predicate is common and the status distribution makes it valuable.

**Expected artefact:** an index proposal table and three EXPLAIN plan interpretations. State which measurements would make you keep or remove each index.

## Common Mistakes and Misconceptions

- **Index every column:** each index occupies storage and must be maintained on relevant writes. Start from observed query patterns.
- **Assume an index guarantees speed:** low selectivity, stale statistics, random heap access or a small table can make a scan cheaper.
- **Ignore column order:** composite indexes are not interchangeable permutations. Match the index to the filter and ordering shape.
- **Optimize only a toy dataset:** skewed tenants and production-sized tables can change planner decisions.
- **Treat plan cost as milliseconds:** it is a relative estimate in planner cost units.
- **Run EXPLAIN ANALYZE without considering side effects:** ANALYZE executes the statement.

## Knowledge Check

1. Why can a low-selectivity index be ignored by a planner?
2. Why is `(tenant_id, customer_id, created_at)` a reasonable candidate for the worked query?
3. When can a sequential scan be the best plan?
4. What does a large difference between estimated and actual rows suggest?
5. Why can adding indexes slow write-heavy workloads?

**Answer guidance:** An index that matches many rows may cost more than scanning. The composite index begins with equality scope and customer, then supports the time range/order. Sequential scans are often efficient for small tables or broad reads. Estimate/actual gaps suggest stale or insufficient statistics or skew. Indexes add maintenance and storage on inserts, updates and deletes.

## Assessment and Expected Learning Outcome

You should be able to start from the query workload, propose an index with a reasoned column order, inspect the execution plan and explain why the planner may choose a different access path. Your final decision must include read improvement and write/storage cost.

## Glossary

- **Index:** A separate data structure that provides an alternate path to rows.
- **B-tree:** An ordered balanced tree commonly used for equality and range access.
- **Hash index:** An index using hash values for equality access.
- **Selectivity:** How narrowly a predicate restricts matching rows.
- **Composite index:** An index with multiple key columns.
- **Sequential scan:** Reading table pages in sequence and testing rows.
- **Index scan:** Locating rows through an index.
- **Bitmap scan:** Combining row locations before visiting table pages.
- **Query planner:** The component that chooses an execution strategy.
- **Execution plan:** The tree of operations used to execute a query.

## Further Reading

- PostgreSQL — Index Types: https://www.postgresql.org/docs/current/indexes-types.html
- PostgreSQL — Multicolumn Indexes: https://www.postgresql.org/docs/current/indexes-multicolumn.html
- PostgreSQL — Using EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html
- PostgreSQL — ANALYZE: https://www.postgresql.org/docs/current/sql-analyze.html
- PostgreSQL — Index-Only Scans and Covering Indexes: https://www.postgresql.org/docs/current/indexes-index-only-scans.html

## Topic-Specific Visual

![Indexes, Data Access Paths and Query Plans: query predicates enter a planner which compares sequential and composite-index access paths before returning a bounded result.](../assets/svg/01-indexes-data-access-paths-and-query-plans.svg)

**Figure 7.1:** A query plan chooses between different paths; a well-matched composite index can narrow work but does not guarantee the fastest plan.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
