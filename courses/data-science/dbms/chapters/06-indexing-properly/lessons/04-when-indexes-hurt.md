---
lesson_id: DBMS-CH06-L04
title: "When Indexes Hurt"
chapter_id: DBMS-CH06
course_id: DBMS
status: completed
order: 4
---

# When Indexes Hurt

## Lesson Overview

You have learned what an index stores, how a PostgreSQL B-tree finds entries, and how composite and covering indexes can serve real query patterns.

Now consider the final design question:

**Should a database have an index for every column that someone might search?**

No. An index can make a read faster, but it is not free. Every index needs storage. PostgreSQL must maintain it when relevant rows are inserted, deleted or updated. Extra indexes also compete for memory and make routine maintenance more expensive.

Imagine a shop that keeps a separate notebook for every way a customer might ask for information: one notebook by customer, one by date, one by status, one by amount, one by customer and date, and several more. Finding one entry may become easier, but every new sale must also be written into all the notebooks that apply. Some notebooks may hardly ever be opened.

A database index works in the same way. It is an extra access path. It is valuable when it saves enough important read work to justify the storage and write work it creates.

This lesson brings Chapter 6 together. You will measure index size, compare write work, inspect usage statistics, recognise overlapping designs, understand routine maintenance, and follow a safe process before removing an index.

**Scope:** The hands-on examples use PostgreSQL 19. Most concepts also apply to earlier supported PostgreSQL versions, but catalog columns and planner behaviour can vary. Check the documentation for the server you run.

## Learning Objectives

By the end of this lesson, you should be able to:

1. Explain why indexes add storage and maintenance costs.
2. Describe how indexes affect INSERT, UPDATE and DELETE operations.
3. Explain how index definitions can reduce opportunities for HOT updates.
4. Measure table and index sizes with PostgreSQL functions.
5. Inspect index activity with pg_stat_user_indexes and related views.
6. Explain why a low or zero idx_scan count is not, by itself, proof that an index is unnecessary.
7. Identify duplicate and overlapping indexes for careful workload review.
8. Distinguish routine VACUUM work from rebuilding an index with REINDEX.
9. Use concurrent index removal and rebuilding carefully.
10. Apply a measure-first process for keeping, changing or removing an index.

## The benefit has a price

An index is a separate structure that helps PostgreSQL find rows without reading the entire table. A B-tree index, for example, stores ordered key entries and references to table row versions.

In previous lessons, you saw how an index can reduce work for a selective lookup or provide rows in a useful order. That saved work is the **read benefit**.

The database must also maintain the index. That ongoing work is the **write cost**.

Consider a table with 5 million orders and six secondary indexes. A new order may need a new entry in the primary-key index and in each secondary index whose definition applies to the row. An update may change one or more indexed values and require the index entries to be maintained. A delete makes index entries obsolete when the row version is no longer visible to any transaction.

The database does this work automatically. You do not have to update indexes manually, but you pay for the work through CPU, memory, storage and write activity.

## The main costs of extra indexes

### Storage: each index takes space

A table's heap is not the only object occupying disk space. Every index has its own storage.

A single-column index may be compact. A multicolumn index or a covering index with several included values may be much larger. Long text values, wide payload columns and many distinct entries can increase the amount of storage required.

The cost is not limited to disk. Index pages can also use shared buffers and the operating system's file cache. If a database has many large indexes, frequently used pages from one index can compete with useful pages from another index or from the table itself.

This does not mean every index must remain in memory. PostgreSQL reads pages as needed and uses its caching systems. The point is that more indexes create more data that may need to be stored and cached.

### INSERT: every applicable index needs new entries

When a new row is inserted, PostgreSQL checks the table's constraints and adds entries to the indexes that apply.

If a table has:

- a primary-key index on order_id;
- an index on customer_id;
- an index on ordered_on;
- an index on (customer_id, ordered_on);
- a covering index that includes status and total;

then one inserted order can require work in several different index structures.

The indexes do not all perform the same job, but each one consumes time and storage.

### UPDATE: changing indexed values can be expensive

PostgreSQL uses MVCC, or **Multi-Version Concurrency Control**, to allow transactions to see consistent row versions. An update normally creates a new row version rather than overwriting the old version in place.

If the update changes a column referenced by an index, PostgreSQL may need new index entries for the new row version. The old entries cannot simply disappear while another transaction might still need the old row version.

An index can therefore make updates more expensive even if the index is useful for reads.

The word **referenced** matters. It includes columns used as index keys, included columns, expression inputs and partial-index predicates. An update to a column that participates in an index can affect index maintenance even when the application never searches on that column directly.

### DELETE: old entries need cleanup

A delete marks a row version as deleted for transaction visibility purposes. The old heap version and related index entries can remain until they are safe to remove.

PostgreSQL's vacuuming process helps remove dead row versions and clean up index entries. Frequent updates and deletes can therefore create additional maintenance work.

### Write-ahead logging and I/O

PostgreSQL records changes in its write-ahead log (WAL) so that it can recover after a crash and support other database features.

Changes to indexes are database changes too. Extra index maintenance can increase WAL generation and page writes. The precise amount depends on the index method, page layout, workload and settings.

This is one reason to compare a write workload with and without extra indexes rather than measuring only a SELECT query.

## A practical example: the shop's order table

Suppose an application has this table:

~~~sql
CREATE TABLE orders (
    order_id    bigint PRIMARY KEY,
    customer_id bigint NOT NULL,
    ordered_on  date NOT NULL,
    status      text NOT NULL,
    total       numeric(10, 2) NOT NULL
);
~~~

The team initially creates indexes whenever a new report asks for one:

~~~sql
CREATE INDEX orders_customer_idx
ON orders (customer_id);

CREATE INDEX orders_date_idx
ON orders (ordered_on);

CREATE INDEX orders_status_idx
ON orders (status);

CREATE INDEX orders_customer_date_idx
ON orders (customer_id, ordered_on DESC);

CREATE INDEX orders_customer_status_cover_idx
ON orders (customer_id, status)
INCLUDE (ordered_on, total);
~~~

These indexes are not automatically wrong. Each may serve a real query pattern.

But they are not free. A new order must be considered for all of them. An update to status or total may require index maintenance because those values appear in index definitions. The indexes also occupy storage.

Before adding another index, ask:

1. What exact query needs it?
2. How frequently does that query run?
3. Is the query important enough to justify the extra write cost?
4. Does an existing index already support the same query pattern?
5. Could a different key order or a partial index serve the query more efficiently?
6. What evidence will show that the new index helped?

The goal is not to minimise the number of indexes at all costs. The goal is to keep the smallest sensible set of indexes that supports the actual workload and required integrity rules.

## Measure the storage cost

PostgreSQL provides functions that report the size of relations.

A **relation** is PostgreSQL's internal term for a stored object such as a table or index. You can use these functions to measure the table heap, its indexes, and their combined size.

### Measure the heap

~~~sql
SELECT
    pg_size_pretty(
        pg_relation_size('orders'::regclass)
    ) AS heap_size;
~~~

pg_relation_size reports the size of the specified relation. For a table, this is the main table storage, not the total of its indexes.

### Measure all indexes on a table

~~~sql
SELECT
    pg_size_pretty(
        pg_indexes_size('orders'::regclass)
    ) AS all_indexes_size;
~~~

pg_indexes_size reports the total size of indexes attached to the table.

### Measure the total relation footprint

~~~sql
SELECT
    pg_size_pretty(
        pg_total_relation_size('orders'::regclass)
    ) AS total_size;
~~~

pg_total_relation_size includes the table, its indexes and associated TOAST data where applicable. TOAST is PostgreSQL's mechanism for storing sufficiently large field values outside the main table row.

### Compare each index separately

~~~sql
SELECT
    schemaname,
    tablename,
    indexname,
    pg_size_pretty(
        pg_relation_size(
            format('%I.%I', schemaname, indexname)::regclass
        )
    ) AS index_size,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename = 'orders'
ORDER BY pg_relation_size(
    format('%I.%I', schemaname, indexname)::regclass
) DESC;
~~~

This query shows each index definition and its size. Replace public and orders with the schema and table you are investigating.

A large index is not automatically wasteful. A large index may support a critical workload or enforce an important uniqueness rule. Size is evidence to consider, not a verdict.

## Measure index usage

PostgreSQL records statistics about table and index activity.

The view pg_stat_user_indexes contains one row for each user-table index in the current database. It includes several useful counters:

| Column | Meaning |
|---|---|
| idx_scan | Number of index scans initiated on this index |
| last_idx_scan | Time of the most recent recorded scan |
| idx_tup_read | Number of index entries returned by scans |
| idx_tup_fetch | Number of live table rows fetched by simple index scans using this index |
| stats_reset | Time when these statistics were last reset |

Start with:

~~~sql
SELECT
    schemaname,
    relname AS table_name,
    indexrelname AS index_name,
    idx_scan,
    last_idx_scan,
    idx_tup_read,
    idx_tup_fetch,
    stats_reset
FROM pg_stat_user_indexes
WHERE schemaname = 'public'
ORDER BY idx_scan ASC, indexrelname;
~~~

This sorts indexes with low scan counts toward the top. It is a review list, not an automatic index-removal report.

### What does a zero scan count mean?

Suppose an index has:

~~~text
idx_scan = 0
~~~

It means PostgreSQL has recorded no index scans for that index during the current statistics collection period.

It does not prove the index is useless.

There are several reasons:

- Statistics may have been reset recently.
- The application may have a seasonal or monthly workload.
- A rarely executed report may depend on the index.
- The index may enforce a primary-key, unique or exclusion constraint.
- The index may support a foreign-key-related operation even if ordinary application reads rarely scan it.
- Another index may currently be preferred, but the workload may change.
- A standby, maintenance process or another database may have a different access pattern.

Check the stats_reset and last_idx_scan values. Compare them with the period during which the application has actually been operating under a representative workload.

### Understand what the counters do not tell you

idx_scan counts index searches. A single executor node can perform multiple searches, and some query forms can cause repeated repositioning. The count is not simply the number of SQL statements that used the index.

idx_tup_read counts entries returned from the index. idx_tup_fetch counts live heap rows fetched by simple index scans. The numbers can differ because of dead or invisible entries, index-only scans, and bitmap scans.

A bitmap scan may combine entries from multiple indexes before fetching heap rows. In that case, the index statistics are updated differently: index entries read are attributed to the indexes, while heap row fetches are counted at the table level rather than assigned to one index's idx_tup_fetch.

Use these counters as clues. Do not treat one counter as a complete picture of performance.

## Include table activity in the investigation

Index usage is only one side of the workload. You should also understand whether the table is read-heavy or write-heavy.

The view pg_stat_user_tables gives table-level activity, including sequential scans, index-scan fetches, and update counts.

~~~sql
SELECT
    schemaname,
    relname AS table_name,
    seq_scan,
    idx_scan,
    n_tup_ins,
    n_tup_upd,
    n_tup_del,
    n_tup_hot_upd,
    n_live_tup,
    n_dead_tup
FROM pg_stat_user_tables
WHERE schemaname = 'public'
  AND relname = 'orders';
~~~

Useful columns include:

- n_tup_ins: rows inserted.
- n_tup_upd: rows updated.
- n_tup_del: rows deleted.
- n_tup_hot_upd: updates completed using the HOT optimisation.
- n_dead_tup: estimated dead row versions.

These counters help you understand the table's workload. They are statistics, not an exact real-time ledger of every tuple, and they are affected by collection and reset periods.

## A closer look at HOT updates

A **Heap-Only Tuple (HOT) update** is a PostgreSQL optimisation that can avoid creating new index entries for an updated row.

Think of a table page like a filing tray. If the changed version of a record can fit in the same tray, and the change does not alter values referenced by ordinary indexes, PostgreSQL can link the new row version to the old one without adding new entries to every index.

Two important conditions are required:

1. The update does not change columns referenced by the table's indexes, except for summarising indexes such as BRIN.
2. There is enough free space on the same heap page for the new row version.

For example, imagine an orders table with an index on customer_id and ordered_on. If an update changes only an unindexed internal_note column, a HOT update may be possible when sufficient page space exists.

But if the application updates status, and status is part of an index key, included payload or a partial-index condition, the update cannot use HOT under that index definition.

This means an index can make one kind of SELECT faster while making some UPDATE operations more expensive.

You can inspect the ratio of HOT updates:

~~~sql
SELECT
    relname AS table_name,
    n_tup_upd,
    n_tup_hot_upd,
    ROUND(
        100.0 * n_tup_hot_upd
        / NULLIF(n_tup_upd, 0),
        1
    ) AS hot_update_percent
FROM pg_stat_user_tables
WHERE schemaname = 'public'
  AND relname = 'orders';
~~~

A lower HOT percentage does not prove that too many indexes exist. Page free space, row size, update patterns and other conditions also matter. Treat it as one diagnostic signal.

## The problem of duplicate and overlapping indexes

Two indexes can look different by name but perform very similar work.

For example:

~~~sql
CREATE INDEX orders_customer_idx
ON orders (customer_id);

CREATE INDEX orders_customer_date_idx
ON orders (customer_id, ordered_on DESC);
~~~

Both begin with customer_id. The composite index can support searches on the leading customer_id key, so the single-column index may overlap with it.

But that does not automatically mean the single-column index should be removed.

It may be:

- noticeably smaller and cheaper for customer-only lookups;
- used for a different ordering or operator class;
- part of a partial or expression-based access pattern;
- required by a constraint;
- more useful for a workload not represented in the current sample.

A composite index is not a universal replacement for every index whose first key matches its leading column.

### Exact duplicates

The strongest candidate for investigation is an exact duplicate: two ordinary indexes with the same table, key columns, ordering, operator classes, collation, predicate and included payload.

Even then, verify whether one index backs a constraint or has a special operational purpose before removing anything.

### Partial indexes are not necessarily duplicates

A **partial index** stores entries only for rows that satisfy a condition.

For example:

~~~sql
CREATE INDEX orders_open_customer_idx
ON orders (customer_id)
WHERE status = 'open';
~~~

This index is smaller than a full index on customer_id when only a small portion of orders are open. A full index and a partial index can have different purposes even if they use the same key column.

### Unique indexes are not ordinary optional indexes

PostgreSQL automatically creates a unique B-tree index for a primary key or unique constraint. That index enforces data integrity.

Do not remove a primary-key or unique-constraint index just because its scan count is low. The index may be enforcing a rule rather than serving ordinary SELECT statements.

Also remember that PostgreSQL does not automatically create an index on the referencing side of every foreign key. An index on the child table's foreign-key column can be important for checking references when a parent key is updated or deleted, even if normal application queries rarely use it.

## A safe way to inspect index roles

The catalog view pg_index describes important properties of each index. You can combine it with pg_constraint to see whether an index supports a declared constraint.

~~~sql
SELECT
    idx.indexrelid::regclass AS index_name,
    idx.indrelid::regclass AS table_name,
    idx.indisprimary AS is_primary,
    idx.indisunique AS is_unique,
    idx.indisexclusion AS is_exclusion,
    idx.indisvalid AS is_valid,
    EXISTS (
        SELECT 1
        FROM pg_constraint AS con
        WHERE con.conindid = idx.indexrelid
    ) AS backs_constraint
FROM pg_index AS idx
WHERE idx.indrelid = 'public.orders'::regclass
ORDER BY idx.indexrelid::regclass::text;
~~~

This is a review aid. It does not tell you whether an index is safe to drop. You still need to inspect its definition, workload role, foreign keys, constraints and dependencies.

## Routine maintenance: VACUUM is not REINDEX

Indexes need maintenance, but two PostgreSQL commands are often confused.

### VACUUM: clean up dead row versions

An ordinary VACUUM helps reclaim space occupied by dead row versions so the space can be reused. It also maintains visibility information and supports routine database health.

~~~sql
VACUUM (ANALYZE) orders;
~~~

ANALYZE collects statistics for the query planner. The VACUUM part handles routine cleanup.

PostgreSQL's autovacuum daemon normally performs routine maintenance automatically. You should not disable autovacuum or schedule manual vacuuming blindly. Monitor the database and tune maintenance based on the workload.

A normal VACUUM usually makes space reusable inside the table and its indexes; it does not generally shrink the relation file and return all freed space to the operating system.

### REINDEX: rebuild an index

REINDEX builds a fresh copy of an index. It can be useful when an index is corrupted or has accumulated inefficiently used pages under certain workloads.

~~~sql
REINDEX INDEX orders_customer_date_idx;
~~~

Reindexing is not a routine cure for every large index. A large index may simply reflect a large table or wide keys. First investigate whether there is evidence of inefficient space use or a specific maintenance need.

A normal REINDEX takes a lock that blocks writes to the table while the rebuild occurs. PostgreSQL also offers a concurrent option:

~~~sql
REINDEX INDEX CONCURRENTLY orders_customer_date_idx;
~~~

REINDEX CONCURRENTLY allows ordinary inserts, updates and deletes to continue while the index is rebuilt, but it requires more work, performs multiple table scans and can still add substantial CPU and I/O load. It cannot be run inside a transaction block. Check the PostgreSQL documentation and schedule it with care on production systems.

## Dropping an index safely

Removing an index changes the access paths available to the query planner. It can make an important query slower even though the table's data remains unchanged.

Before dropping an index, complete this review:

1. Confirm what queries, constraints and foreign-key operations it may support.
2. Check its definition, including key order, included columns, expressions and partial predicate.
3. Check index usage over a representative period, including stats_reset.
4. Review table write activity and whether the table is write-heavy.
5. Compare its size with the benefit it provides.
6. Test the effect in a staging environment or a safe workload replay.
7. Remove only one candidate at a time.
8. Monitor important query plans and application latency after the change.

For an ordinary index on a live, non-partitioned table, PostgreSQL supports:

~~~sql
DROP INDEX CONCURRENTLY public.orders_customer_date_idx;
~~~

This avoids blocking ordinary selects, inserts, updates and deletes for the duration of the drop. It waits for conflicting transactions to finish.

However, DROP INDEX CONCURRENTLY has important restrictions:

- Only one index may be named in a command.
- It cannot be used inside a transaction block.
- It cannot drop an index that supports a primary-key or unique constraint.
- It cannot be used for an index on a partitioned table.
- It does not support CASCADE.

Do not use CASCADE to make an unexplained dependency error disappear. Understand the dependency first.

For a candidate index that you may need to restore, keep its exact definition in your change record:

~~~sql
CREATE INDEX CONCURRENTLY orders_customer_date_idx
ON public.orders (customer_id, ordered_on DESC);
~~~

The restore command is shown as a reference only. Rebuilding an index consumes resources and may take time; it should be part of a deliberate rollback plan.

## A complete index review workflow

Use the same sequence when reviewing one index or a whole table.

![A safe index-review workflow showing workload measurement, read and write costs, constraint and usage checks, and the decision to keep, refine or cautiously remove an index](./04-index-review-workflow.svg)

The side panels distinguish routine VACUUM cleanup from an evidence-based REINDEX operation. The central path is a decision process, not an instruction to remove any index with a low scan count.

### Step 1: identify the workload

Collect representative queries. Include:

- high-frequency application lookups;
- reports that run weekly or monthly;
- dashboard queries with ORDER BY and LIMIT;
- joins and foreign-key checks;
- bulk inserts and updates;
- maintenance tasks.

Do not optimise only the query that happened to be slowest during one afternoon.

### Step 2: measure read performance

Capture the existing plan:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status, total
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC
LIMIT 20;
~~~

Record the chosen scan, actual rows, buffer activity and execution time. Repeat under comparable conditions. Do not compare a cold-cache first run with a warm-cache later run as if the difference came only from the index.

### Step 3: measure the index cost

Inspect index sizes and usage counters:

~~~sql
SELECT
    s.schemaname,
    s.relname AS table_name,
    s.indexrelname AS index_name,
    pg_size_pretty(pg_relation_size(s.indexrelid)) AS index_size,
    s.idx_scan,
    s.idx_tup_read,
    s.idx_tup_fetch,
    s.stats_reset
FROM pg_stat_user_indexes AS s
WHERE s.schemaname = 'public'
  AND s.relname = 'orders'
ORDER BY pg_relation_size(s.indexrelid) DESC;
~~~

Then inspect write activity and HOT updates in pg_stat_user_tables.

### Step 4: check overlapping definitions

Review the exact index definitions:

~~~sql
SELECT
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename = 'orders'
ORDER BY indexname;
~~~

Compare the key order, sort direction, uniqueness, included columns, expression and predicate. Review constraint dependencies separately.

### Step 5: form one hypothesis

A useful hypothesis is specific:

> The two customer-leading indexes overlap. The smaller single-column index has not been used during the representative reporting period. No constraint depends on it, and the production workload has been checked for customer-only lookups. Removing it should reduce write and storage work without materially affecting measured reads.

A weak hypothesis is:

> The index has zero scans, so it is useless.

The first statement can be tested. The second ignores too much evidence.

### Step 6: make one controlled change

Remove one candidate index in a test environment or approved maintenance window. Repeat the same read and write workload.

Compare:

- important query plans;
- query latency and buffer use;
- insert/update/delete throughput;
- index storage;
- write-ahead log volume where measured;
- application-level behaviour.

If a critical query becomes slower, restore the index using its recorded definition and investigate a better alternative.

### Step 7: document the decision

For each index change, record:

- the index name and original definition;
- the query or constraint it supported;
- evidence collected and its time window;
- the reason for the change;
- the deployment and rollback commands;
- the results observed after the change.

Index design is part of database operations. A written decision is easier to review than an unexplained list of indexes.

## Practical PostgreSQL workshop: measure write and storage overhead

This experiment compares two ordinary, logged tables. Both have the same primary-key index. One table receives three additional secondary indexes.

We use ordinary tables rather than temporary or unlogged tables because temporary and unlogged relations do not generate ordinary table/index WAL records. The experiment creates a dedicated disposable schema named `index_cost_lab`. Run it only if that schema does not already contain data you need.

### Step 1: create the isolated lab schema and two tables

~~~sql
CREATE SCHEMA index_cost_lab;

CREATE TABLE index_cost_lab.write_plain (
    order_id    bigint PRIMARY KEY,
    customer_id integer NOT NULL,
    status      text NOT NULL,
    ordered_on  date NOT NULL,
    total       numeric(10, 2) NOT NULL
);

CREATE TABLE index_cost_lab.write_extra (
    order_id    bigint PRIMARY KEY,
    customer_id integer NOT NULL,
    status      text NOT NULL,
    ordered_on  date NOT NULL,
    total       numeric(10, 2) NOT NULL
);
~~~

Both tables have the same columns and primary-key rule. The schema keeps the exercise separate from your application tables.

### Step 2: add secondary indexes to only one table

~~~sql
CREATE INDEX write_extra_customer_idx
ON index_cost_lab.write_extra (customer_id);

CREATE INDEX write_extra_status_idx
ON index_cost_lab.write_extra (status);

CREATE INDEX write_extra_customer_date_idx
ON index_cost_lab.write_extra (customer_id, ordered_on DESC);
~~~

The first table still has only its primary-key index. The second has its primary-key index plus three secondary indexes.

### Step 3: measure the plain-table insert and roll it back

~~~sql
BEGIN;

EXPLAIN (ANALYZE, BUFFERS, WAL)
INSERT INTO index_cost_lab.write_plain (
    order_id,
    customer_id,
    status,
    ordered_on,
    total
)
SELECT
    g,
    ((g - 1) % 1000) + 1,
    CASE (g % 4)
        WHEN 0 THEN 'paid'
        WHEN 1 THEN 'pending'
        WHEN 2 THEN 'shipped'
        ELSE 'cancelled'
    END,
    DATE '2025-01-01' + (g % 730),
    (100 + (g % 900))::numeric(10, 2)
FROM generate_series(1, 60000) AS series(g);

ROLLBACK;
~~~

The INSERT runs so EXPLAIN ANALYZE can measure it. ROLLBACK then undoes the inserted rows. The WAL information printed by EXPLAIN describes the measured statement; the rollback itself is a separate transaction action.

### Step 4: measure the indexed-table insert and roll it back

~~~sql
BEGIN;

EXPLAIN (ANALYZE, BUFFERS, WAL)
INSERT INTO index_cost_lab.write_extra (
    order_id,
    customer_id,
    status,
    ordered_on,
    total
)
SELECT
    g,
    ((g - 1) % 1000) + 1,
    CASE (g % 4)
        WHEN 0 THEN 'paid'
        WHEN 1 THEN 'pending'
        WHEN 2 THEN 'shipped'
        ELSE 'cancelled'
    END,
    DATE '2025-01-01' + (g % 730),
    (100 + (g % 900))::numeric(10, 2)
FROM generate_series(1, 60000) AS series(g);

ROLLBACK;
~~~

The rows are generated using the same expression as the plain-table test. The difference is the three additional indexes.

Record for both statements:

- Execution time.
- Shared buffer activity.
- WAL records and WAL bytes, if shown.
- Whether the indexed version required more work.

The result on your machine is the evidence. Do not copy expected timings from another computer.

For a fairer experiment, repeat with fresh tables and reverse the measurement order. Cache state, background activity, table creation and the first write to a page can affect timings. The rollback itself also creates database work, but that work is not part of the EXPLAIN measurement shown for the INSERT.

### Step 5: populate both tables for a storage comparison

The earlier inserts were rolled back so the measurement did not leave rows behind. Now load the same sample rows normally so you can compare the resulting relation sizes:

~~~sql
INSERT INTO index_cost_lab.write_plain (
    order_id, customer_id, status, ordered_on, total
)
SELECT
    g,
    ((g - 1) % 1000) + 1,
    CASE (g % 4)
        WHEN 0 THEN 'paid'
        WHEN 1 THEN 'pending'
        WHEN 2 THEN 'shipped'
        ELSE 'cancelled'
    END,
    DATE '2025-01-01' + (g % 730),
    (100 + (g % 900))::numeric(10, 2)
FROM generate_series(1, 60000) AS series(g);

INSERT INTO index_cost_lab.write_extra (
    order_id, customer_id, status, ordered_on, total
)
SELECT
    g,
    ((g - 1) % 1000) + 1,
    CASE (g % 4)
        WHEN 0 THEN 'paid'
        WHEN 1 THEN 'pending'
        WHEN 2 THEN 'shipped'
        ELSE 'cancelled'
    END,
    DATE '2025-01-01' + (g % 730),
    (100 + (g % 900))::numeric(10, 2)
FROM generate_series(1, 60000) AS series(g);

ANALYZE index_cost_lab.write_plain;
ANALYZE index_cost_lab.write_extra;
~~~

### Step 6: compare storage

~~~sql
SELECT
    'plain' AS table_version,
    pg_size_pretty(
        pg_relation_size('index_cost_lab.write_plain'::regclass)
    ) AS heap_size,
    pg_size_pretty(
        pg_indexes_size('index_cost_lab.write_plain'::regclass)
    ) AS index_size,
    pg_size_pretty(
        pg_total_relation_size('index_cost_lab.write_plain'::regclass)
    ) AS total_size
UNION ALL
SELECT
    'extra indexes',
    pg_size_pretty(
        pg_relation_size('index_cost_lab.write_extra'::regclass)
    ),
    pg_size_pretty(
        pg_indexes_size('index_cost_lab.write_extra'::regclass)
    ),
    pg_size_pretty(
        pg_total_relation_size('index_cost_lab.write_extra'::regclass)
    );
~~~

The table heaps should be broadly comparable because they contain the same rows and columns. The second table should use more index storage because it has three additional secondary indexes.

Exact values can vary with page layout, PostgreSQL version and build.

### Step 7: remove only the lab schema

After checking that the schema contains only the objects created for this exercise, remove it:

~~~sql
DROP SCHEMA index_cost_lab CASCADE;
~~~

This removes the two lab tables and their indexes. Do not run this command against a schema that contains other data.

This is a teaching experiment, not a production benchmark. Do not use its result as a universal percentage for how much an index slows down writes.

## Practical exercises

Attempt these before reading the answer guidance.

### Exercise 1: describe the trade-off

A table has one primary-key index and five secondary indexes. It receives 80,000 inserts and 20,000 updates every day, but only a few reports use the secondary indexes.

List four costs that the secondary indexes may add. Explain why the primary-key index is a different kind of decision.

### Exercise 2: interpret index statistics

A report shows:

| Index | idx_scan | stats_reset |
|---|---:|---|
| orders_customer_idx | 24,000 | six months ago |
| orders_old_report_idx | 0 | yesterday |
| orders_email_key | 0 | six months ago |

What can you conclude about each index? What additional information would you collect before recommending a change?

### Exercise 3: review overlapping indexes

A table has:

~~~sql
CREATE INDEX orders_customer_idx
ON orders (customer_id);

CREATE INDEX orders_customer_date_idx
ON orders (customer_id, ordered_on DESC);
~~~

A colleague says the first index is redundant because the second starts with the same column.

Is that conclusion justified? Give two reasons the smaller index might still have a useful role and one reason it might be removable after investigation.

### Exercise 4: identify a HOT update opportunity

A table has indexes on customer_id and ordered_on. An application updates only the unindexed internal_note column.

1. Could PostgreSQL perform a HOT update?
2. What additional storage condition must be satisfied?
3. Would adding internal_note as an INCLUDE column change the answer?

### Exercise 5: choose the maintenance command

For each situation, choose the more relevant operation and explain why:

1. Dead row versions remain after frequent updates.
2. A B-tree index has evidence of inefficiently used pages and needs rebuilding.
3. The query planner has outdated data-distribution statistics.
4. A live production index needs rebuilding while ordinary writes should continue.

### Exercise 6: review a low-use index

An index has idx_scan = 0, is 8 GB in size and is not listed in pg_constraint.

Write a checklist of at least five questions you would ask before dropping it. Include the reporting period, application workload, foreign-key use and exact index definition.

### Exercise 7: read the write experiment

Run the workshop and compare the plain table with the table carrying three extra indexes.

Record:

- the two insert execution times;
- buffer and WAL information;
- heap size and index size;
- whether the extra indexes changed the write work;
- one reason the experiment might produce different results on a different run.

Do not claim that the result applies to all PostgreSQL databases.

## Answer guidance

### Exercise 1

Possible costs include extra disk space, more index page writes, extra WAL generation, more CPU time for index maintenance, more cache competition, and additional vacuum/reindex work.

The primary-key index enforces entity identity and referential integrity. It is not merely a performance option. Removing it would change the data model's integrity guarantees.

### Exercise 2

- orders_customer_idx has recorded substantial use during the six-month statistics period. It is likely serving some workload, but the count alone does not tell you whether the queries are important or fast enough.
- orders_old_report_idx has no recorded scans since yesterday's reset. The observation period is too short to conclude that the index is unused, especially if the report runs weekly or monthly.
- orders_email_key has no recorded scans, but the name suggests it may support a unique rule. Check pg_constraint and the actual index flags. If it backs a unique or primary-key constraint, it protects integrity even without ordinary SELECT scans.

Collect exact definitions, constraints, foreign keys, query logs or representative workload information, index size and table write activity before making a recommendation.

### Exercise 3

The conclusion is not automatically justified.

The smaller index might use less memory and disk for customer-only lookups, or its workload may differ in operator class, ordering, partial predicate or other details. It may also be used by a critical query that the current statistics period does not cover.

It may be removable if the composite index serves all required customer-leading queries just as well, the smaller index has no independent constraint role, and a representative test shows no unacceptable regression after removal.

### Exercise 4

1. Yes, a HOT update may be possible because the update does not change either indexed column.
2. The new row version must fit on the same heap page as the old version.
3. If internal_note is added as an included index column, it becomes referenced by an index. Updating it then prevents this HOT optimisation for that update.

Other conditions and index types can affect HOT eligibility; this is the central rule for the ordinary B-tree example.

### Exercise 5

1. **VACUUM.** It removes or makes reusable space from dead row versions and cleans associated index entries when safe.
2. **REINDEX.** It rebuilds the selected index. First confirm that the evidence supports rebuilding.
3. **ANALYZE.** It collects planner statistics. VACUUM (ANALYZE) combines routine vacuuming and analysis.
4. **REINDEX CONCURRENTLY.** It allows ordinary writes to continue during the rebuild, at the cost of additional work, extra I/O and restrictions.

### Exercise 6

A good review asks:

- When were index statistics last reset?
- Does the application run monthly, quarterly or seasonal reports?
- Does a scheduled job or administrative process use the index?
- Is it involved in primary-key, unique or exclusion constraints?
- Does it support a foreign-key check or a delete/update operation on a referenced table?
- Is it a partial, expression, covering or multicolumn index whose role is not obvious from its name?
- Does another index truly provide equivalent key order and behaviour?
- Has the candidate been tested with a representative workload?
- Is there a recorded definition and rollback plan?

Only after these questions are answered should a controlled removal be considered.

### Exercise 7

Answers depend on the learner's own PostgreSQL environment. A strong report shows the measured plans and sizes, explains the extra index maintenance, and identifies cache state, storage hardware, PostgreSQL version, background activity and page layout as possible sources of variation.

## Common mistakes to avoid

- **Assuming every index makes a database faster.** Indexes improve particular access paths; they also add write and storage costs.
- **Counting indexes without examining their purpose.** A primary key, a partial index and a covering index serve different roles.
- **Dropping an index because idx_scan is zero.** Check the statistics reset time, seasonal workload and integrity dependencies.
- **Treating idx_tup_read and idx_tup_fetch as the same number.** They measure different work and behave differently for bitmap and index-only scans.
- **Assuming a composite index always replaces its leading single-column index.** It may, but query cost, size and workload must be compared.
- **Assuming an unused-looking index is harmless.** It still occupies storage and may be maintained on writes.
- **Assuming a large index is bloated.** A large index may be the correct size for its table and workload.
- **Running REINDEX as routine maintenance without evidence.** Rebuilding consumes resources and can affect availability.
- **Confusing VACUUM with REINDEX.** They perform different maintenance jobs.
- **Using DROP INDEX CONCURRENTLY on a constraint-backed index.** PostgreSQL does not permit this; understand and deliberately change the constraint if its rule is no longer needed.
- **Dropping many indexes at once.** Change one candidate, test it, and monitor the effect.
- **Calling a micro-benchmark a production result.** Test with representative data and workload, and record the conditions.

## Lesson Summary

Indexes are useful because they provide extra ways to locate and order data. But every index has a cost.

- Indexes use disk space and can compete for cache.
- INSERT, DELETE and relevant UPDATE operations must maintain applicable index entries.
- Indexes can increase CPU, WAL and I/O work.
- Extra index definitions can reduce the chance of HOT updates when frequently changed columns are referenced by indexes.
- pg_relation_size, pg_indexes_size and pg_total_relation_size help measure storage.
- pg_stat_user_indexes helps inspect recorded index activity, but a zero scan count is not sufficient evidence for removal.
- Unique and primary-key indexes protect data integrity; foreign-key operations also need to be considered.
- VACUUM cleans up dead row versions and supports routine maintenance.
- ANALYZE refreshes planner statistics.
- REINDEX rebuilds an index when evidence supports doing so.
- DROP INDEX CONCURRENTLY can remove a suitable ordinary index with less blocking, but it has important restrictions.
- A good index review uses representative reads, writes, statistics, constraints, index definitions and a rollback plan.

The main principle is:

**Keep an index when its measured read or integrity benefit justifies its storage and maintenance cost. Remove or redesign it only after checking the whole workload.**

You have now completed all four lessons in **Chapter 6 — Indexing, Properly**. The next chapter is **Chapter 7 — Transactions and Isolation**, which begins with **Transactions, Properly**.

## Key Terminology

| Term | Meaning |
|---|---|
| Write overhead | Additional work required to maintain database structures while data changes |
| Index maintenance | Updating index entries as table rows are inserted, changed or deleted |
| WAL | Write-ahead log: the record of changes PostgreSQL uses for recovery and related features |
| HOT update | A heap-only tuple update that can avoid creating new index entries when the required conditions are met |
| Dead tuple | An old row version that is no longer visible to any active transaction |
| Autovacuum | PostgreSQL's background process for routine vacuum and analyze work |
| Index usage statistics | Counters that record scans and tuple activity for indexes |
| idx_scan | Number of index searches initiated during the statistics period |
| Overlapping indexes | Indexes whose key definitions support some of the same query patterns |
| Partial index | An index containing only rows that satisfy a specified condition |
| Unique index | An index that enforces uniqueness for its indexed key values |
| Foreign key | A rule that requires a value to reference a valid key in another table |
| Index bloat | Inefficiently used index space, such as pages that remain allocated but contain very few useful entries |
| VACUUM | Maintenance that makes dead-tuple space reusable and updates visibility information |
| ANALYZE | Command that collects statistics for the query planner |
| REINDEX | Command that builds a fresh index from its table's data |
| Concurrent operation | An operation designed to reduce blocking of ordinary reads or writes while it runs |
| Rollback plan | The documented steps for restoring a previous safe state after a change |

## Knowledge Assessment

Answer these without looking back.

1. Why does an index improve some reads but add work to writes?
2. Name four costs that an additional index can introduce.
3. Why can updating an indexed column require extra index maintenance?
4. What is a HOT update?
5. What two main conditions allow an ordinary HOT update?
6. Which PostgreSQL view helps you inspect index scan activity?
7. What does idx_scan = 0 mean, and why does it not prove an index is unnecessary?
8. What is the difference between idx_tup_read and idx_tup_fetch?
9. Why can a bitmap scan make per-index heap-fetch counters difficult to interpret?
10. How can you measure the size of one index?
11. What is the difference between VACUUM and REINDEX?
12. Why should a large index not automatically be called bloated?
13. Why must a unique or primary-key index be treated differently from an ordinary secondary index?
14. What are the main restrictions of DROP INDEX CONCURRENTLY?
15. Describe a safe, evidence-based process for deciding whether to keep, redesign or remove an index.

## Expected Learning Outcome

After this lesson, you should be able to explain the read-versus-write trade-off of indexing, measure index size and usage, identify possible redundancy without making unsafe assumptions, understand HOT updates and routine maintenance, and document a safe index-removal decision.

You have completed **Chapter 6 — Indexing, Properly** at manuscript level. You are ready to begin **Chapter 7 — Transactions and Isolation**.

## References

- PostgreSQL 19 Documentation, [Indexes](https://www.postgresql.org/docs/19/indexes.html) — index types, query use and index costs.
- PostgreSQL 19 Documentation, [Cumulative Statistics System](https://www.postgresql.org/docs/19/monitoring-stats.html) — pg_stat_user_indexes, table activity and statistics caveats.
- PostgreSQL 19 Documentation, [Heap-Only Tuples (HOT)](https://www.postgresql.org/docs/19/storage-hot.html) — when updates can avoid new index entries.
- PostgreSQL 19 Documentation, [Routine Vacuuming](https://www.postgresql.org/docs/19/routine-vacuuming.html) — dead-tuple cleanup, planner statistics, visibility map and autovacuum.
- PostgreSQL 19 Documentation, [VACUUM](https://www.postgresql.org/docs/19/sql-vacuum.html) — vacuum behaviour and command options.
- PostgreSQL 19 Documentation, [Routine Reindexing](https://www.postgresql.org/docs/19/routine-reindex.html) — when rebuilding indexes may be worthwhile.
- PostgreSQL 19 Documentation, [REINDEX](https://www.postgresql.org/docs/19/sql-reindex.html) — ordinary and concurrent index rebuilding.
- PostgreSQL 19 Documentation, [DROP INDEX](https://www.postgresql.org/docs/19/sql-dropindex.html) — concurrent drop and its restrictions.
- PostgreSQL 19 Documentation, [Unique Indexes](https://www.postgresql.org/docs/19/indexes-unique.html) — how indexes enforce uniqueness and constraints.
- PostgreSQL 19 Documentation, [CREATE TABLE](https://www.postgresql.org/docs/19/sql-createtable.html) — primary-key and unique-constraint index creation.
- Silberschatz, Korth and Sudarshan, *Database System Concepts* — physical database design and index selection.
