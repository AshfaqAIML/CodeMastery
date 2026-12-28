---
lesson_id: DBMS-CH06-L03
title: "Composite and Covering Indexes"
chapter_id: DBMS-CH06
course_id: DBMS
status: completed
order: 3
---

# Composite and Covering Indexes

## Lesson Overview

In Lesson 2, you learned how a B-tree searches an ordered set of keys by moving from its root through lower pages to a leaf page. You also learned that a B-tree can keep more than one kind of value in a predictable order.

Now consider a practical application query. It filters on two columns, sorts by a third requirement, and returns several values. A single-column index may help with only part of that work.

A **composite index**, also called a **multicolumn index**, stores a combined key made from more than one column. The order of those columns matters because the index is sorted by the first key, then by the second key within equal first-key values, then by the third key, and so on.

A **covering index** is designed to contain all the values a frequently used query needs. PostgreSQL can sometimes answer such a query with an **index-only scan**, which can avoid fetching the matching table rows from the heap.

Imagine a filing cabinet arranged first by department, then by employee surname. You can quickly find a surname inside one department. You cannot expect the same cabinet to be equally convenient for a search that asks for a surname across every department. A second design question is whether the folder itself contains every detail the visitor needs, or whether they must still walk to the employee's full personnel file.

This lesson teaches you how to make those design choices deliberately.

**Scope:** The practical examples use PostgreSQL B-tree indexes. PostgreSQL 18 introduced skip scan for multicolumn B-trees; this lesson references PostgreSQL 19 documentation for current behaviour. Earlier versions do not have that skip-scan optimisation, and plan choices can still differ; always check your installed version.

## Learning Objectives

By the end of this lesson, you should be able to:

1. Explain a composite index as one ordered structure built from multiple key columns.
2. Describe why the leftmost column and the order of key columns matter.
3. Choose a column order for a stated filter, range, sort and limit pattern.
4. Distinguish index key columns from included payload columns.
5. Explain how a covering index can make an index-only scan physically possible.
6. Explain why PostgreSQL may still visit the table heap because of MVCC visibility checks.
7. Read EXPLAIN (ANALYZE, BUFFERS) output to identify an index-only scan and its heap fetches.
8. Design and test a composite or covering index without assuming it will always be selected.

## Begin with one query and two conditions

Suppose an online shop stores orders in a table:

~~~sql
CREATE TABLE orders (
    order_id    bigint PRIMARY KEY,
    customer_id bigint NOT NULL,
    ordered_on  date NOT NULL,
    status      text NOT NULL,
    total       numeric(10, 2) NOT NULL
);
~~~

A customer opens their account page. The page needs the ten most recent orders for that customer.

~~~sql
SELECT order_id, ordered_on, status, total
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC
LIMIT 10;
~~~

The query has several requirements:

- It needs only one customer's orders.
- It wants the newest orders first.
- It stops after ten rows.
- It returns the order number, date, status and total.

An index on customer_id can help PostgreSQL find that customer's orders, but the matching orders may still need to be sorted by date. An index on ordered_on can help with date order, but it does not first isolate the one customer.

A composite index can combine those needs:

~~~sql
CREATE INDEX orders_customer_date_idx
ON orders (customer_id, ordered_on DESC);
~~~

The index is ordered by customer_id first. Within each customer, it is ordered by ordered_on from newest to oldest.

PostgreSQL can navigate to customer 42, then read that customer's index entries in the requested date order. It may be able to stop after ten matching entries.

This is the central idea of a composite index: **one index can support a recurring combination of conditions when its key order matches the way the query searches and sorts.**

## What a composite index physically means

A composite index does not create one independent index for every column. It creates one ordered index structure whose key contains several values.

Consider this definition:

~~~sql
CREATE INDEX orders_customer_date_idx
ON orders (customer_id, ordered_on DESC);
~~~

Each index key is conceptually a pair:

~~~text
(customer_id, ordered_on)
~~~

The B-tree sorts the pairs in this order:

1. Compare customer_id.
2. If two entries have the same customer, compare ordered_on.
3. Apply the specified descending direction to the date key.

A simplified index order might look like this:

| First key: customer_id | Second key: ordered_on |
|---:|---|
| 17 | 2026-04-12 |
| 17 | 2026-03-29 |
| 17 | 2026-02-03 |
| 42 | 2026-04-18 |
| 42 | 2026-04-07 |
| 42 | 2026-03-21 |
| 58 | 2026-04-10 |
| 58 | 2026-01-19 |

The customer values form the main groups. Dates are ordered inside each customer group.

This is similar to sorting a spreadsheet first by department and then by employee name. Sorting by the second field only has meaning within the first field's groups.

![A composite B-tree index sorts customer_id first and ordered_on second, while included columns order_id, status and total are stored as payload rather than search keys](./03-composite-and-covering-indexes.svg)

The diagram is conceptual. Real PostgreSQL index pages contain page headers, tuple metadata and implementation details that are not shown here.

## The leftmost-column rule

The most important design rule for a multicolumn B-tree is that its leading, or leftmost, key columns have a special role.

For an index on:

~~~sql
CREATE INDEX orders_customer_date_idx
ON orders (customer_id, ordered_on);
~~~

the most direct query patterns are:

~~~sql
-- Leading column only
WHERE customer_id = 42

-- Leading column plus the next column
WHERE customer_id = 42
  AND ordered_on = DATE '2026-04-18'

-- Equality on the leading column, then a range on the next
WHERE customer_id = 42
  AND ordered_on >= DATE '2026-04-01'
~~~

These conditions identify a useful continuous portion of the ordered index.

Now consider a query that filters only on the second column:

~~~sql
SELECT order_id, customer_id, ordered_on
FROM orders
WHERE ordered_on >= DATE '2026-04-01';
~~~

The index is grouped by customer_id before it is sorted by date. All dates for one customer are together, but the dates for all customers are not arranged as one uninterrupted global date range.

That means this index is not normally the natural first choice for a date-only report. A separate index beginning with ordered_on may be a better fit:

~~~sql
CREATE INDEX orders_date_idx
ON orders (ordered_on);
~~~

### A useful way to think about key order

For a B-tree index, the most consistently useful search boundary is formed by:

1. Equality conditions on the leading key columns.
2. Then a range condition on the first key column that does not have an equality condition.

Conditions on columns further to the right can still be checked using index entries. They may reduce the rows that must be fetched from the heap, even when they do not reduce the main portion of the index that must be scanned.

This distinction matters. A condition being present in an index is not the same as that condition narrowing the scanned range in the most efficient way.

### PostgreSQL 18 and later: skip scan

PostgreSQL 18 introduced a B-tree optimisation called **skip scan**, which is also documented in PostgreSQL 19.

Suppose the index is:

~~~sql
CREATE INDEX orders_customer_date_idx
ON orders (customer_id, ordered_on);
~~~

and the query uses only:

~~~sql
WHERE ordered_on = DATE '2026-04-18'
~~~

The leading customer_id column is not constrained by the query. In some circumstances, PostgreSQL can internally try repeated searches for the later date key, one for each distinct customer value. This can skip large parts of the index when there are relatively few distinct leading values.

This is not a promise that every query on a later column will use the index. Skip scan is attractive only when the planner estimates that repeated searches will be cheaper than scanning most of the index or choosing another plan. A leading column with many distinct values may make skip scan unattractive.

The practical rule remains:

**Design the leading columns for the query patterns you actually need. Treat skip scan as a possible optimisation, not as a substitute for sensible column order.**

Check the PostgreSQL version running your own database with:

~~~sql
SELECT version();
~~~

Do not assume that a plan produced by PostgreSQL 18 or 19 will be identical on PostgreSQL 17 or earlier.

## Choosing the order of composite key columns

There is no universal rule that says "put the most selective column first" for every composite index.

The right order depends on the workload: the queries the application repeatedly executes, their equality filters, range conditions, ordering requirements and the other query patterns that must be supported.

Use this practical sequence.

### Start from a real query

Suppose the application frequently runs:

~~~sql
SELECT order_id, ordered_on, total
FROM orders
WHERE customer_id = 42
  AND status = 'paid'
  AND ordered_on >= DATE '2026-04-01'
ORDER BY ordered_on DESC
LIMIT 20;
~~~

The requirements are:

- customer_id is an equality condition.
- status is an equality condition.
- ordered_on is a range condition and the requested sort order.

A reasonable candidate is:

~~~sql
CREATE INDEX orders_customer_status_date_idx
ON orders (customer_id, status, ordered_on DESC);
~~~

The equality conditions occupy the leading key positions, and the date range follows them.

If another important query searches all paid orders across every customer, this index may not be the best first choice for that query because customer_id is still the leading key. You should not change the index order just to satisfy one query while ignoring the rest of the workload.

### Equality columns and range columns

A common starting pattern is:

~~~sql
CREATE INDEX example_idx
ON example_table (equality_column, range_column);
~~~

For example:

~~~sql
CREATE INDEX orders_customer_date_idx
ON orders (customer_id, ordered_on);
~~~

This fits:

~~~sql
WHERE customer_id = 42
  AND ordered_on >= DATE '2026-04-01'
  AND ordered_on < DATE '2026-05-01'
~~~

The equality condition identifies the customer group. The date range narrows the part of that group that is relevant.

If the query instead filters by a date range across all customers, the reverse order may be more appropriate:

~~~sql
CREATE INDEX orders_date_customer_idx
ON orders (ordered_on, customer_id);
~~~

Neither index is automatically better. Each represents a different ordering and supports different access patterns.

### Consider the sort and the limit

A composite index may also provide rows in the order requested by the query.

For this query:

~~~sql
SELECT order_id, ordered_on
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC
LIMIT 10;
~~~

an index on (customer_id, ordered_on DESC) can navigate to the customer group and read entries in descending date order. That may avoid a separate sort and allow the executor to stop once ten rows have been found.

The LIMIT matters because the database may not need to process every order belonging to the customer.

The ordering must match the query's requirements. A B-tree can be scanned forward or backward, but mixed ordering across multiple columns can require explicit direction choices. For example, if a query needs ORDER BY ordered_on DESC, order_id ASC, and the customer is fixed, the index key directions should be designed to provide that same ordering if avoiding a sort is important.

Always verify the actual plan rather than inferring it from the index definition alone.

## Composite indexes are not automatically replacements for single-column indexes

Suppose you already have these two indexes:

~~~sql
CREATE INDEX orders_customer_idx
ON orders (customer_id);

CREATE INDEX orders_date_idx
ON orders (ordered_on);
~~~

You might consider replacing them with:

~~~sql
CREATE INDEX orders_customer_date_idx
ON orders (customer_id, ordered_on);
~~~

The composite index can support queries that use customer_id alone and queries that use both customer and date. It is not a general replacement for a date-only index because ordered_on is not the leading key.

PostgreSQL may sometimes combine separate indexes using a bitmap plan, and it may use skip scan in suitable cases. Those are planner choices, not reasons to assume every combination is equivalent.

Before dropping an existing index, check all important query patterns and the application's workload. Lesson 4 will examine when indexes become unnecessary or harmful.

## The second idea: covering indexes

A composite index is about the order of search keys. A covering index is about whether the index contains all the values a query needs.

Return to the customer order-history query:

~~~sql
SELECT order_id, ordered_on, status, total
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC
LIMIT 10;
~~~

A composite index on (customer_id, ordered_on DESC) contains the two search and ordering values. It does not contain status or total.

With an ordinary index scan, PostgreSQL can use the index to locate the matching rows, then visit the table heap to retrieve the missing columns.

A **covering index** is an index designed to hold the additional values needed by a particular query. In PostgreSQL, you can add payload columns using INCLUDE:

~~~sql
CREATE INDEX orders_customer_date_cover_idx
ON orders (customer_id, ordered_on DESC)
INCLUDE (order_id, status, total);
~~~

The definition has two kinds of columns:

| Part | Columns | Purpose |
|---|---|---|
| Key columns | customer_id, ordered_on | Search, range and ordering |
| Included columns | order_id, status, total | Supply extra values returned by the query |

The INCLUDE columns are stored in the index entries, but they are not part of the B-tree search key. They do not change the order of the index and are not used as index search qualifications. In PostgreSQL B-tree indexes, included values are stored in leaf entries; they are not copied into the upper-level pages that guide tree navigation.

Think of it as a filing cabinet with a label and a summary card. The key columns are the label that tells you which drawer and folder to open. The included columns are extra details printed on the card so you may not need to open the full file.

## What is an index-only scan?

An **index-only scan** is a plan in which PostgreSQL can obtain the required values from the index instead of fetching the matching table rows for their column data.

For an index-only scan to be physically possible:

1. The index access method must support index-only scans.
2. Every column required by the query must be available from the index, either as a key column or as an included column (with some special cases for expressions and partial indexes).

PostgreSQL B-tree indexes support index-only scans.

For example, the covering index:

~~~sql
CREATE INDEX orders_customer_date_cover_idx
ON orders (customer_id, ordered_on DESC)
INCLUDE (order_id, status, total);
~~~

contains every column referenced by this query:

~~~sql
SELECT order_id, ordered_on, status, total
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC
LIMIT 10;
~~~

The executor may therefore be able to return the result using an index-only scan.

However, **all required column values being present in the index is not enough to guarantee that PostgreSQL can skip the heap.**

## Why PostgreSQL may still visit the heap

PostgreSQL uses MVCC (Multi-Version Concurrency Control) to manage visibility of row versions. Different transactions can see different valid versions of a row.

The index stores key and payload values, but it does not store the complete visibility information needed to prove that every referenced row version is visible to the current query.

PostgreSQL therefore uses a structure called the **visibility map**. It records whether all rows on a particular heap page are known to be visible to all current and future transactions.

When an index-only scan finds a candidate entry:

- If the corresponding heap page is marked all-visible in the visibility map, PostgreSQL can return the indexed values without fetching the heap row.
- If the page is not marked all-visible, PostgreSQL must visit the heap to check visibility.

The visibility map is much smaller than the heap and is usually inexpensive to consult. But recent inserts, updates or deletes can mean that some pages still require heap visits until vacuuming makes the visibility information current.

This is why an index-only scan is not always completely heap-free.

### Read the Heap Fetches line

When you run:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status, total
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC
LIMIT 10;
~~~

an index-only plan can include a line like:

~~~text
Index Only Scan using orders_customer_date_cover_idx on orders
  Index Cond: (customer_id = 42)
  Heap Fetches: 0
~~~

This is an illustrative shape, not guaranteed output.

- Index Only Scan tells you PostgreSQL selected an index-only plan node.
- Index Cond shows a condition used by the index access path.
- Heap Fetches: 0 means no heap visits were needed for visibility checks in that execution.

If the plan reports a non-zero Heap Fetches value, the index-only scan still needed to visit some heap tuples. It may still be useful, but it did not avoid every heap access.

For tables that change frequently, the visibility map may prevent the expected benefit. For relatively stable tables, many heap pages may be all-visible, making index-only scans more attractive.

## Key columns and included columns are not interchangeable

A common mistake is to add every query column as an ordinary key column.

Compare these definitions:

~~~sql
-- All three columns are key columns
CREATE INDEX orders_customer_date_status_key_idx
ON orders (customer_id, ordered_on, status);

-- Status is payload, not a search key
CREATE INDEX orders_customer_date_status_cover_idx
ON orders (customer_id, ordered_on)
INCLUDE (status);
~~~

The first index sorts by customer, then date, then status. That may be useful if a query actually filters or orders by status within those leading groups.

The second index keeps the search order based on customer and date. It stores status so a covered query may return it without reading the heap.

The differences are important:

| Behaviour | Key column | Included column |
|---|---|---|
| Helps navigate the B-tree | Yes | No |
| Can be used in an index search condition | Yes | No |
| Can provide a value for an index-only scan | Yes | Yes |
| Affects the B-tree key order | Yes | No |
| Participates in a unique index's uniqueness test | Yes | No |

### Uniqueness applies to key columns

Consider:

~~~sql
CREATE UNIQUE INDEX customers_email_cover_idx
ON customers (email)
INCLUDE (display_name);
~~~

This index enforces uniqueness on email only. display_name is payload. Two rows cannot have the same email just because their display names differ; the included column does not change the unique key.

This is a useful reason to prefer INCLUDE over adding payload as an ordinary key column when the goal is coverage rather than search order.

## Design a covering index step by step

Do not start by asking, "Which columns can I add to this index?" Start with the query.

Use this process for a frequently executed application query.

### Step 1: write the exact query

~~~sql
SELECT order_id, ordered_on, status, total
FROM orders
WHERE customer_id = 42
  AND ordered_on >= DATE '2026-04-01'
  AND ordered_on < DATE '2026-05-01'
ORDER BY ordered_on DESC
LIMIT 20;
~~~

### Step 2: identify the search and ordering columns

- customer_id is an equality condition.
- ordered_on is the range condition.
- ordered_on DESC is the requested order.

A sensible key is:

~~~sql
(customer_id, ordered_on DESC)
~~~

### Step 3: identify values returned by the query

The selected columns are order_id, ordered_on, status and total.

The date is already a key column. The remaining values can be considered as payload columns.

### Step 4: write the candidate index

~~~sql
CREATE INDEX orders_customer_date_cover_idx
ON orders (customer_id, ordered_on DESC)
INCLUDE (order_id, status, total);
~~~

### Step 5: check whether PostgreSQL uses it

Run the same query with:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
~~~

Inspect:

- The chosen scan type.
- Whether the index conditions match the filter.
- Whether a separate sort remains.
- Actual rows and loops.
- Buffer activity.
- Heap fetches if the node is an index-only scan.
- Execution time, measured more than once under comparable conditions.

### Step 6: check whether the design is worth keeping

The covering index duplicates order_id, status and total in the index. That uses more space and adds work when those values change.

A wider index is not automatically a better index. It should serve a repeated query pattern well enough to justify its storage, cache and maintenance costs.

The next lesson, **When Indexes Hurt**, will examine those costs in detail.

## A second worked example: support tickets

Imagine a support application with this table:

~~~sql
CREATE TABLE tickets (
    ticket_id    bigint PRIMARY KEY,
    team_id      integer NOT NULL,
    state        text NOT NULL,
    created_at   timestamptz NOT NULL,
    subject      text NOT NULL,
    assignee_id  bigint,
    priority     integer NOT NULL
);
~~~

The team dashboard shows the newest open tickets for one team:

~~~sql
SELECT ticket_id, created_at, subject, assignee_id, priority
FROM tickets
WHERE team_id = 7
  AND state = 'open'
ORDER BY created_at DESC
LIMIT 25;
~~~

A candidate key design is:

~~~sql
CREATE INDEX tickets_team_state_created_idx
ON tickets (team_id, state, created_at DESC);
~~~

Why?

- The first key isolates one team.
- The second key isolates open tickets within that team.
- The third key orders those tickets newest first.

To cover the selected values, you could consider:

~~~sql
CREATE INDEX tickets_team_state_created_cover_idx
ON tickets (team_id, state, created_at DESC)
INCLUDE (ticket_id, subject, assignee_id, priority);
~~~

This is a candidate to test, not a command to apply blindly. If subject contains large text or changes frequently, including it may make the index substantially wider. If the team dashboard is not a frequent or expensive workload, the additional index may not be worth it.

Another query might ask for all open tickets across every team, ordered by newest first. The proposed index begins with team_id, so it may not be ideal for that report. The query workload can require a different ordering or a different access path.

The example shows why index design begins with the query shape and the workload, not with an abstract list of table columns.

## Practical PostgreSQL demonstration

You will now compare three stages:

1. A query without a supporting composite index.
2. A query with a composite index that does not cover every selected column.
3. The same query with a covering index using INCLUDE.

The exercise uses a temporary table. It does not modify the course's main shop tables.

### Step 1: check your PostgreSQL version

~~~sql
SELECT version();
~~~

This lesson uses PostgreSQL 19 documentation for skip-scan details. The core composite-index and INCLUDE concepts are available in supported PostgreSQL releases, but the exact plan may vary by version.

### Step 2: create a temporary orders table

~~~sql
CREATE TEMP TABLE customer_order_lab (
    order_id    bigint PRIMARY KEY,
    customer_id integer NOT NULL,
    ordered_on  date NOT NULL,
    status      text NOT NULL,
    total       numeric(10, 2) NOT NULL
);
~~~

### Step 3: load sample data

~~~sql
INSERT INTO customer_order_lab (
    order_id,
    customer_id,
    ordered_on,
    status,
    total
)
SELECT
    g,
    ((g - 1) % 600) + 1,
    DATE '2025-01-01' + (g % 730),
    CASE (g % 4)
        WHEN 0 THEN 'paid'
        WHEN 1 THEN 'pending'
        WHEN 2 THEN 'shipped'
        ELSE 'cancelled'
    END,
    (50 + (g % 950))::numeric(10, 2)
FROM generate_series(1, 120000) AS series(g);

ANALYZE customer_order_lab;
~~~

The table contains:

- 120,000 orders.
- 600 customer IDs.
- 200 orders for each customer.
- Dates spread over a two-year teaching range.
- Four example statuses.

Your data is generated for practice. Real applications have different distributions.

### Step 4: run the query before creating the composite index

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status, total
FROM customer_order_lab
WHERE customer_id = 42
  AND ordered_on >= DATE '2026-01-01'
  AND ordered_on < DATE '2026-04-01'
ORDER BY ordered_on DESC
LIMIT 12;
~~~

Save the plan.

Look for:

- The scan type.
- Any sort operation.
- Actual rows.
- Shared buffer hits and reads.
- Execution time.

Do not copy someone else's plan or timings. Use the output from your own database.

### Step 5: create a composite index

~~~sql
CREATE INDEX customer_order_lab_customer_date_idx
ON customer_order_lab (customer_id, ordered_on DESC);

ANALYZE customer_order_lab;
~~~

Run the exact same query again:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status, total
FROM customer_order_lab
WHERE customer_id = 42
  AND ordered_on >= DATE '2026-01-01'
  AND ordered_on < DATE '2026-04-01'
ORDER BY ordered_on DESC
LIMIT 12;
~~~

The index can help PostgreSQL find customer 42's date range and read it in descending date order. But the index does not contain status or total, so an ordinary index scan still needs the heap to retrieve those values.

PostgreSQL may still choose another plan if its cost estimates favour it. Record what actually happened.

### Step 6: replace it with a covering index

First remove the candidate composite index from this isolated temporary exercise:

~~~sql
DROP INDEX customer_order_lab_customer_date_idx;
~~~

Create the covering version:

~~~sql
CREATE INDEX customer_order_lab_customer_date_cover_idx
ON customer_order_lab (customer_id, ordered_on DESC)
INCLUDE (order_id, status, total);
~~~

Now run vacuum and analyse the temporary table. Run this as a standalone command, not inside an explicit transaction block:

~~~sql
VACUUM (ANALYZE) customer_order_lab;
~~~

Vacuum can update visibility-map information for pages whose row versions are all-visible.

### Step 7: run the same query a third time

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status, total
FROM customer_order_lab
WHERE customer_id = 42
  AND ordered_on >= DATE '2026-01-01'
  AND ordered_on < DATE '2026-04-01'
ORDER BY ordered_on DESC
LIMIT 12;
~~~

Inspect whether PostgreSQL chooses an Index Only Scan.

If it does, check Heap Fetches. A value of zero means the executor did not need heap tuple visits for visibility checks during that run. A non-zero value means some heap checks were necessary.

Your actual plan may differ because of PostgreSQL version, planner cost estimates, cache state, table statistics and other activity. The aim is to understand the plan, not to force a particular node name.

### Step 8: inspect the index definition and size

~~~sql
SELECT
    indexname,
    indexdef
FROM pg_indexes
WHERE tablename = 'customer_order_lab'
ORDER BY indexname;
~~~

Then inspect the heap and covering-index sizes:

~~~sql
SELECT
    pg_size_pretty(
        pg_relation_size('customer_order_lab'::regclass)
    ) AS heap_size,
    pg_size_pretty(
        pg_relation_size('customer_order_lab_customer_date_cover_idx'::regclass)
    ) AS covering_index_size;
~~~

The covering index is larger than the two-key-only design would usually be because it stores additional payload values. Your exact measurements depend on the data and the server build.

### Step 9: clean up

~~~sql
DROP TABLE customer_order_lab;
~~~

The table is temporary and will also disappear when the session ends.

## Practical exercises

Attempt these before reading the answer guidance.

### Exercise 1: choose the key order

An application frequently executes:

~~~sql
SELECT order_id, ordered_on
FROM orders
WHERE customer_id = 25
  AND ordered_on >= DATE '2026-03-01'
ORDER BY ordered_on DESC;
~~~

Choose between:

- (customer_id, ordered_on DESC)
- (ordered_on DESC, customer_id)

Explain why your choice matches the query.

### Exercise 2: understand the leftmost column

An index is defined on:

~~~sql
CREATE INDEX orders_customer_status_idx
ON orders (customer_id, status);
~~~

For each query, say whether it matches the leading key pattern well:

1. WHERE customer_id = 25
2. WHERE customer_id = 25 AND status = 'paid'
3. WHERE status = 'paid'
4. WHERE customer_id = 25 AND status >= 'pending'

Explain the difference between a condition being checked in the index and a condition narrowing the scanned range.

### Exercise 3: design for a range query

An analytics page needs all orders across every customer from one date range, sorted by date.

Would (customer_id, ordered_on) or (ordered_on, customer_id) be the more natural candidate? Explain why.

### Exercise 4: identify key and payload columns

A query is:

~~~sql
SELECT ticket_id, subject, assignee_id
FROM tickets
WHERE team_id = 7
  AND state = 'open'
ORDER BY created_at DESC
LIMIT 20;
~~~

Propose:

1. The key columns and their order.
2. The included columns.
3. One reason you might choose not to include subject.

### Exercise 5: understand index-only conditions

A B-tree index contains (customer_id, ordered_on) and includes (status, total).

Which of these queries can be physically eligible for an index-only scan?

1. SELECT status, total FROM orders WHERE customer_id = 42
2. SELECT status, total, notes FROM orders WHERE customer_id = 42
3. SELECT ordered_on FROM orders WHERE customer_id = 42 AND total > 100
4. SELECT customer_id, ordered_on, status FROM orders WHERE customer_id = 42

Explain your answers, assuming the query's conditions and data types are supported by the index.

### Exercise 6: interpret heap fetches

An EXPLAIN (ANALYZE, BUFFERS) plan shows:

~~~text
Index Only Scan using orders_customer_date_cover_idx on orders
  Heap Fetches: 275
~~~

1. Does the scan node qualify as an index-only scan?
2. Did it avoid all heap visits?
3. Give one reason why heap fetches may still occur.
4. What database maintenance mechanism helps update visibility-map information?

### Exercise 7: inspect a real query pattern

Choose one query from a project or practice database that filters by at least two columns or returns several columns after a lookup.

Write down:

- The exact query.
- Its equality conditions.
- Its range conditions, if any.
- Its required output columns.
- Its requested ordering and limit.
- A candidate composite index.
- Any payload columns that could be included.

Use EXPLAIN (ANALYZE, BUFFERS) before and after the candidate index. Do not keep the index unless the measured improvement and workload justify it.

## Answer guidance

### Exercise 1

(customer_id, ordered_on DESC) is the natural candidate. The query first identifies one customer, then asks for that customer's orders in descending date order. The leading equality condition narrows the customer group; the date key supports the range and ordering within that group.

### Exercise 2

1. **Good leading-key match.** The query constrains the first column.
2. **Good composite match.** Both leading columns are constrained by equality.
3. **Not the natural access pattern.** The query skips the first key and searches only the second. PostgreSQL may consider skip scan in suitable versions and data distributions, but it is not a guaranteed replacement for an index starting with status.
4. **Good leading-key match.** The equality condition on the first column identifies the customer range; the second-column condition narrows or filters within it. Its exact effect depends on whether the condition is a range that can bound the scan.

A condition on a later index column can still be checked using the index entry, but it does not always reduce the portion of the index PostgreSQL must scan.

### Exercise 3

(ordered_on, customer_id) is the more natural candidate because the report filters and orders by date across all customers. The date is the leading key, so the requested date range is directly represented in the index order. A customer-first index groups dates separately under each customer.

### Exercise 4

A reasonable key order is:

~~~sql
(team_id, state, created_at DESC)
~~~

The included columns are:

~~~sql
INCLUDE (ticket_id, subject, assignee_id)
~~~

subject may be large and may change. Including it duplicates its value in the index and can make the index wider. If the query is not important enough to justify that extra storage and maintenance, fetch subject from the heap instead.

### Exercise 5

1. **Eligible.** Both selected columns are included, and the filter column is a key.
2. **Not eligible with this index.** notes is not stored in the index.
3. **Physically eligible, but the condition is not an index search boundary.** total is stored as an included value, so the executor can evaluate the predicate from the index entry without needing that column from the heap. However, an included column is not a B-tree search key: the predicate cannot narrow the index range the way a key condition can.
4. **Eligible.** All selected and filtered columns are available in the index.

Physical eligibility does not guarantee an index-only plan. Visibility-map coverage and planner cost still matter.

### Exercise 6

1. **Yes.** The node is an Index Only Scan.
2. **No.** The 275 heap fetches mean some heap tuple visits were required.
3. The heap pages may not be marked all-visible, perhaps because rows on those pages changed recently.
4. VACUUM maintains visibility-map information. It can mark a page all-visible when its tuples meet PostgreSQL's visibility requirements.

### Exercise 7

Answers vary. A good investigation records the exact query and candidate index, compares plan nodes and buffer activity, checks whether a sort remains, and records heap fetches when an index-only scan appears. The report should state what happened on the learner's own database rather than claiming that every composite or covering index is faster.

## Common mistakes to avoid

- **Assuming a composite index is several single-column indexes bundled together.** It is one ordered structure with a specific key order.
- **Ignoring the leftmost column.** The first key often determines the most useful search boundary.
- **Putting a range column before a required equality column without checking the workload.** That may prevent the index from narrowing the intended query range efficiently.
- **Believing the most selective column must always come first.** Selectivity is one consideration, but equality filters, range conditions, ordering, prefix queries and workload coverage also matter.
- **Assuming a later-column condition is useless.** It may still be checked in the index, and modern PostgreSQL may use skip scan when the data distribution makes it worthwhile.
- **Assuming skip scan will always rescue a poor key order.** It is a cost-based optimisation and may not be chosen.
- **Treating INCLUDE columns as search keys.** Included columns supply payload values; they do not provide B-tree search order or index search qualifications.
- **Assuming a covering index guarantees zero heap fetches.** PostgreSQL still has to establish row visibility.
- **Including every selected column automatically.** Wide or frequently modified payload can make the index expensive.
- **Assuming a composite index can replace every single-column index.** It usually does not provide the same leading-key behaviour for a query that searches only a later column.
- **Keeping an index because one test query looked faster.** Test repeated runs and consider the other queries and writes that use the table.

## Lesson Summary

Composite and covering indexes solve two related but different problems.

A composite index combines multiple key columns into one ordered structure. The leftmost key matters because the B-tree is sorted by the first column, then by later columns within the earlier values. Equality conditions on leading columns followed by a range condition often make a useful access pattern. The requested sort order and the broader workload also influence the key order.

A covering index stores the extra values that a frequently used query needs. PostgreSQL's INCLUDE clause adds payload columns that can be returned by an index-only scan without changing the B-tree search order or uniqueness key.

Remember these points:

- Design the index around real queries, not just the table's list of columns.
- Put the key columns in an order that matches the query's equality filters, range and ordering needs.
- A condition on a later column may still be checked in the index, but it may not narrow the scanned range.
- PostgreSQL may use skip scan in some multicolumn B-tree cases, but this is not guaranteed.
- Use INCLUDE for payload columns that a frequent query needs but does not use for searching or ordering.
- An index-only scan requires the query's values to be present in the index and the access method to support it.
- PostgreSQL still checks visibility. The visibility map determines whether heap visits can be skipped.
- A covering index costs storage and maintenance. Measure its benefit before keeping it.

The central design question is:

**Can one carefully ordered index help PostgreSQL find the right rows, return them in the needed order, and supply the values the query needs without unnecessary heap visits?**

You are now ready for **Lesson 4 — When Indexes Hurt**, where you will measure the storage and write costs of indexes, identify redundant designs and decide when to remove an index.

## Key Terminology

| Term | Meaning |
|---|---|
| Composite index | One index whose search key contains more than one column |
| Multicolumn index | Another name for a composite index |
| Key column | A column used to order and search the index |
| Leading column | The leftmost key column in a multicolumn index |
| Leftmost prefix | The initial part of a composite key, beginning with its first column |
| Equality condition | A condition that looks for a specific value, such as customer_id = 42 |
| Range condition | A condition that selects values within a boundary, such as ordered_on >= DATE '2026-04-01' |
| Skip scan | A B-tree optimisation that may use repeated searches when a leading key column is not constrained |
| Covering index | An index designed to contain all values required by a particular query |
| Included column | A non-key payload column stored using INCLUDE |
| Payload | Extra values stored in an index to support covered retrieval |
| Index-only scan | A plan node that can return indexed values without fetching heap tuples when visibility checks allow |
| Visibility map | A small PostgreSQL structure that records whether heap pages are all-visible |
| Heap fetch | A visit to the table heap to retrieve or check a row version |
| Index condition | A query condition applied by the index access method |

## Knowledge Assessment

Answer these without looking back at the lesson.

1. What is a composite index?
2. How does PostgreSQL order entries in an index on (customer_id, ordered_on)?
3. Why does the leftmost key column matter?
4. Which index order is the more natural candidate for a query that filters by customer_id and then applies a date range: (customer_id, ordered_on) or (ordered_on, customer_id)?
5. Why is an index on (customer_id, ordered_on) not normally the best direct index for a report filtering only by ordered_on?
6. What is the difference between a condition being checked in the index and a condition narrowing the scanned range?
7. What is skip scan, and why should you not rely on it for every query?
8. How can a composite index help a query using ORDER BY and LIMIT?
9. What is a covering index?
10. In PostgreSQL, what does the INCLUDE clause do?
11. How is an included column different from a key column?
12. If a unique index is defined on (email) INCLUDE (display_name), which value or values must be unique?
13. What two conditions make an index-only scan physically possible?
14. Why can an index-only scan still perform heap fetches?
15. What does Heap Fetches: 0 tell you about one measured index-only scan?

## Expected Learning Outcome

After this lesson, you should be able to read a query's filters, ranges, ordering and selected columns; propose a composite index with a defensible key order; distinguish key columns from INCLUDE payload; and verify whether PostgreSQL can use an index-only scan with few or no heap fetches.

You are ready for **Chapter 6, Lesson 4 — When Indexes Hurt**, the final lesson in this chapter.

## References

- PostgreSQL 18 Documentation, [Multicolumn Indexes](https://www.postgresql.org/docs/18/indexes-multicolumn.html) — skip scan, introduced in PostgreSQL 18.
- PostgreSQL 19 Documentation, [Multicolumn Indexes](https://www.postgresql.org/docs/19/indexes-multicolumn.html) — key-column order, leading-column constraints, range conditions and skip scan.
- PostgreSQL 19 Documentation, [Index-Only Scans and Covering Indexes](https://www.postgresql.org/docs/19/indexes-index-only-scans.html) — index-only eligibility, the visibility map and INCLUDE.
- PostgreSQL 19 Documentation, [CREATE INDEX](https://www.postgresql.org/docs/19/sql-createindex.html) — key columns, included columns, uniqueness and index-definition syntax.
- PostgreSQL 19 Documentation, [Routine Vacuuming](https://www.postgresql.org/docs/19/routine-vacuuming.html) — how vacuum maintains visibility information.
- Silberschatz, Korth and Sudarshan, *Database System Concepts* — index structures and index selection.
