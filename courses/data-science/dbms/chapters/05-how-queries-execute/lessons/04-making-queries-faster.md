---
lesson_id: DBMS-CH05-L04
title: "Making Queries Faster"
chapter_id: DBMS-CH05
course_id: DBMS
status: completed
order: 4
---

# Making Queries Faster

## Lesson Overview

In Lesson 3, you learned to read a plan as evidence: estimated rows, actual rows, loops, buffers, filters, sorts and execution time. Now you will use that evidence to improve a query.

Imagine a shop where customers wait at the counter. Buying a faster scanner may help, but it will not solve a queue caused by a badly organised process, unnecessary checks or staff doing the same work twice. Database tuning is similar. An index can help a query find rows, but the best improvement may instead be to ask for fewer rows, read fewer columns, avoid a needless sort, fix a poor estimate or remove repeated work.

The central rule of this lesson is:

**Measure first. Change one thing. Measure again. Keep only improvements that are real and worth their cost.**

We will use the PostgreSQL shop database from Lesson 2: 1,000 customers, 10,000 orders and 20,000 order-line rows. Reuse that database if it is still available. If it is not, recreate it by following the Lesson 2 setup instructions in a fresh practice database.

Plan shapes and timings vary with PostgreSQL version, data, statistics, cache state, hardware and settings. The sample plans in this lesson are illustrative. They are not measurements made on your machine, and the lesson does not promise a particular index will always be selected.

## Learning Objectives

By the end of this lesson, you should be able to:

1. Use a repeatable method to identify and test a query-performance problem.
2. Reduce unnecessary rows and columns before the database performs expensive work.
3. Write search-friendly conditions that can use available indexes.
4. Design a candidate multicolumn index for a real filter-and-sort pattern.
5. Understand when ordering indexes, partial indexes and covering indexes may help.
6. Recognise when an index is unlikely to help and explain its write and storage costs.
7. Compare before-and-after plans without being misled by one timing.
8. Produce a short, evidence-based tuning report.

## What does it mean to tune a query?

A database query asks PostgreSQL to find, combine, group, calculate or sort information. The database creates a plan: a sequence of operations that carries out that request.

Tuning means changing the query, its supporting indexes or the database conditions so that the same required result can be produced with less total work.

Think of a library. A catalogue helps the librarian locate a book without checking every shelf. But if a visitor asks for every book, walking directly through the shelves may be simpler than consulting the catalogue for each one. An index is like that catalogue: helpful for targeted searches, not automatically faster for every task.

A good tuning decision must preserve the meaning of the query. A query that returns fewer rows because a condition was accidentally removed is not an optimisation. It is a bug.

## The tuning loop

Use the same sequence every time:

1. **Describe the requirement.** What result must the application receive? How many rows and which columns are genuinely needed?
2. **Capture a baseline.** Run the unchanged query with `EXPLAIN (ANALYZE, BUFFERS)` in a safe test environment. Save its plan.
3. **Find the evidence.** Look for excessive rows, repeated loops, large buffer work, a sort that processes many rows, a poor estimate or an access path that does unnecessary work.
4. **Form one hypothesis.** State what change might reduce the specific work you observed.
5. **Make one change.** Rewrite one part of the query or create one candidate index. Do not change five settings at once.
6. **Measure again.** Run the same query with the same options and comparable conditions. Compare actual results, plan shape, row counts, buffers and elapsed time.
7. **Check the trade-off.** Consider index storage, write overhead, maintenance and the rest of the application's workload.
8. **Keep or revert.** Keep a change only when it improves the required workload without unacceptable side effects.

This process is shown in the diagram below.

![A measured query-tuning loop: define the result, capture a baseline, inspect the plan, form one hypothesis, make one change, measure again and keep or revert](./04-query-tuning-loop.svg)

## Start with the query, not with an index

An index is not the first answer to every slow query. First ask whether the query is doing work that it does not need to do.

### Return only the columns you need

Suppose a customer history screen needs an order number, date and status. This query asks for every column:

~~~sql
SELECT *
FROM orders
WHERE customer_id = 42;
~~~

The application only displays three values, so request those values directly:

~~~sql
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42;
~~~

Why can that help?

- Fewer values may need to be read from table pages.
- Less data may travel from the database to the application.
- The query may become eligible for an index-only path if a suitable index contains every required value and PostgreSQL can establish row visibility without visiting the table.

Do not remove a column that the application actually needs. The goal is not to return the smallest possible result; it is to return the required result without unnecessary data.

### Filter rows as early as the requirement allows

Imagine a monthly report that only needs orders from a particular year. Fetching every order into an application and discarding old rows there wastes database, network and application work.

Use a condition in SQL:

~~~sql
SELECT order_id, customer_id, ordered_on
FROM orders
WHERE ordered_on >= DATE '2026-01-01'
  AND ordered_on <  DATE '2027-01-01';
~~~

This is a date range. The start is included and the next year's start is excluded, which avoids boundary problems when the data type later changes to a timestamp.

The table in our practice dataset contains only dates from 2026, so this example is intentionally broad. In a real table with several years of data, the same pattern limits the search to the requested year.

### Keep conditions friendly to indexes

A condition is often easier for a normal index to use when it compares the stored column directly with a value or range.

For example:

~~~sql
-- Direct range condition
SELECT order_id, ordered_on
FROM orders
WHERE ordered_on >= DATE '2026-06-01'
  AND ordered_on <  DATE '2026-07-01';
~~~

Compare it with:

~~~sql
-- Applies a function to the stored column
SELECT order_id, ordered_on
FROM orders
WHERE EXTRACT(YEAR FROM ordered_on) = 2026
  AND EXTRACT(MONTH FROM ordered_on) = 6;
~~~

The second query asks PostgreSQL to calculate a month value from each date for the comparison. A plain index on `ordered_on` may not support that expression in the same direct way as the range condition. PostgreSQL can use an expression index when a workload justifies it, but the direct range form is usually the simpler starting point.

This is sometimes called a *search-friendly* or *sargable* condition: the database can use an index to narrow the search rather than calculating a transformation for every candidate row.

Other practices that help include comparing values of compatible data types and avoiding unnecessary casts or calculations around an indexed column. There are exceptions, so check the actual plan rather than relying on a slogan.

## Design an index for a query pattern

In Lesson 2, the shop database received two secondary indexes:

~~~sql
CREATE INDEX orders_customer_id_idx
    ON orders (customer_id);

CREATE INDEX orders_status_ordered_on_idx
    ON orders (status, ordered_on);
~~~

The first index helps locate orders by customer. The second can help when the query filters by status and date.

Now imagine a customer opens their order-history page. The page shows the five most recent orders for one customer, newest first.

~~~sql
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC, order_id DESC
LIMIT 5;
~~~

This query has three important requirements:

- Find rows for one customer.
- Return them in descending date and order-number order.
- Stop after five rows.

The existing single-column customer index can find the customer's orders, but PostgreSQL may need an additional sort to order them. A sequential scan is also possible on a small table.

A candidate index can combine the filter and ordering pattern:

~~~sql
CREATE INDEX orders_customer_recent_idx
ON orders (
    customer_id,
    ordered_on DESC,
    order_id DESC
)
INCLUDE (status);
~~~

The index keys are ordered to match the query:

- `customer_id` comes first because the query uses an equality condition on it.
- `ordered_on DESC` and `order_id DESC` provide the requested order.
- `status` is included so the query may be able to return all its selected columns from the index.

The `INCLUDE` column is stored with the index entries but is not used as an ordering key. A B-tree index can support an index-only scan only when all columns needed by the query are available from the index, and PostgreSQL's visibility information must also allow it to avoid visiting the table for each row. An index-only scan is therefore possible, not guaranteed.

After creating the candidate index, refresh statistics and inspect the same query again:

~~~sql
ANALYZE orders;

EXPLAIN (ANALYZE, BUFFERS, TIMING OFF)
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC, order_id DESC
LIMIT 5;
~~~

The table is deliberately small: there are only ten orders per customer in this practice dataset. PostgreSQL may decide that a sequential scan or the older index plus a sort is already cheaper. That is not a failure. It is a reminder that an index must justify its cost for the data and workload that actually exist.

For a larger production workload with many orders per customer, this composite index pattern may be more attractive. Always compare the plans and the workload rather than assuming the index must be used.

### Why column order matters

For a multicolumn B-tree index, equality conditions on leading (leftmost) columns are especially useful for narrowing the part of the index that must be scanned. The remaining key columns can then support ranges or the required order.

For an index on `(customer_id, ordered_on, order_id)`:

- A condition on `customer_id` can use the leading part.
- A condition on `customer_id` and a date range can use the customer key followed by the date range.
- A query that only filters on `ordered_on` does not normally get the same direct benefit from this index because it does not constrain the leading customer key. PostgreSQL has additional planning techniques in some cases, but do not design a general workload around an accidental plan.

The correct column order comes from the queries you need to support. Do not simply put the most frequently mentioned column first without considering equality conditions, ranges, ordering and the workload as a whole.

## Use ordering and LIMIT together

A query often needs the newest or highest-ranking few records:

~~~sql
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC, order_id DESC
LIMIT 5;
~~~

Without a matching ordering path, PostgreSQL may need to find the qualifying rows and sort them before returning the first five. With a suitable B-tree index, it may be able to read the first five matching entries in the required order and stop early.

This is one reason an index can be particularly useful with `ORDER BY` and `LIMIT`. The effect depends on the number of matching rows and the index's ordering. The planner still decides whether that path is cheaper.

### Avoid deep OFFSET pagination when the dataset is large

A simple page-number query might use:

~~~sql
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC, order_id DESC
LIMIT 20 OFFSET 10000;
~~~

To return that page, the database generally has to walk past the earlier rows before returning the requested page. The deeper the offset, the more rows may need to be skipped.

For a feed or history that supports a "load more" button, keyset pagination can use the last row from the previous page as a cursor:

~~~sql
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
  AND (ordered_on, order_id) < (DATE '2026-06-01', 5001)
ORDER BY ordered_on DESC, order_id DESC
LIMIT 20;
~~~

The cursor condition says: continue with rows older than the last date/order-number pair received. The pair gives a stable order even when multiple orders share the same date. The same composite index pattern can support this search.

Use the actual last row from the previous page, not a hard-coded date and number. Keyset pagination changes how the application requests later pages, so it is not a drop-in replacement for every page-number interface.

## Consider partial indexes only for a real subset

A partial index stores entries only for rows that satisfy a fixed predicate. It can be useful when the application repeatedly targets a smaller, meaningful portion of a table.

For example, imagine a shop with a very large orders table where staff frequently review pending orders:

~~~sql
CREATE INDEX orders_pending_recent_idx
ON orders (ordered_on DESC, order_id DESC)
WHERE status = 'pending';
~~~

A matching query is:

~~~sql
SELECT order_id, customer_id, ordered_on
FROM orders
WHERE status = 'pending'
ORDER BY ordered_on DESC, order_id DESC
LIMIT 20;
~~~

The index contains only pending rows rather than all orders. PostgreSQL can consider it when the query condition implies the partial-index predicate.

This is not a universal improvement. If pending orders become most of the table, the index may no longer offer much advantage. The query must also express a condition PostgreSQL can recognise as implying the index predicate. Partial indexes need a stable, understood workload and should be measured.

Our practice table's status distribution is artificial, and the existing status/date index already supports related queries. Treat this as a design example, not an instruction to add both indexes to every database.

## Make joins do less work

A join combines related rows from two or more tables. When a query joins large inputs but needs only a small subset, check whether it can filter the relevant rows before combining them.

For example, a customer screen needs the latest five orders for customer 42. This query asks for all order rows first and then filters them in a derived result:

~~~sql
SELECT customer_id, order_id, ordered_on, status
FROM (
    SELECT customer_id, order_id, ordered_on, status
    FROM orders
) AS all_orders
WHERE customer_id = 42
ORDER BY ordered_on DESC, order_id DESC
LIMIT 5;
~~~

The derived table here does not add useful work or meaning. A direct query communicates the requirement more simply:

~~~sql
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC, order_id DESC
LIMIT 5;
~~~

The planner can often simplify harmless subqueries, so do not claim that the first form must be slower. The practical point is to avoid application-side filtering and unnecessary query layers, and to make the intended filter and result clear.

When joining tables, make sure the join condition matches the data model and uses compatible key types. Inspect the chosen join method and the estimated/actual row counts on both inputs. If one side is very selective, a useful index on the other side's join key may help. If most rows are needed, a hash or merge strategy with scans may be cheaper than many individual lookups.

Do not force a particular join algorithm because it looks familiar. As you learned in Lesson 2, nested-loop, hash and merge joins serve different patterns.

## Understand the cost of an index

An index can reduce search or ordering work, but it is not free.

Every additional index:

- Uses disk space.
- Must be maintained when relevant table rows are inserted, updated or deleted.
- Adds work to writes and can increase storage and cache pressure.
- Takes time to create, analyse and maintain.
- Adds another structure for developers and database administrators to understand.

An index that helps one report but slows a high-volume write workload may be a poor overall trade.

Before creating an index, write down the query pattern it is meant to support. After creating it, check whether it is used by real queries and whether those queries improve. Also check whether it duplicates an existing index or supports another workload you have not considered.

Do not remove an index just because one test query does not use it. Another application query, constraint or operational task may depend on it. Review usage over a representative period and coordinate schema changes carefully.

## Keep planner statistics useful

PostgreSQL estimates how many rows a condition will return using statistics collected from table data. Those estimates affect index choice, join order, join method, aggregation and sorting decisions.

After a large data load or a major change in the data distribution, refresh the table's statistics:

~~~sql
ANALYZE orders;
ANALYZE order_lines;
ANALYZE customers;
~~~

For routine maintenance, PostgreSQL's autovacuum system normally handles automatic statistics collection and vacuuming according to its configuration. Do not run manual maintenance commands blindly in production; understand the workload, table and maintenance policy.

If estimated and actual rows differ greatly, Lesson 3's diagnosis checklist helps you find where the estimate first becomes inaccurate. A refreshed statistic may help, but it will not automatically solve every issue involving skew or relationships between columns.

## A complete before-and-after workshop

This exercise uses the composite-index example. Run it in your practice database, not on a production system.

### Step 1: inspect the existing plan

~~~sql
EXPLAIN (ANALYZE, BUFFERS, TIMING OFF)
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC, order_id DESC
LIMIT 5;
~~~

Save the complete output. Record the scan method, sort node (if present), estimated and actual rows, buffers and execution time.

### Step 2: make one targeted change

~~~sql
CREATE INDEX orders_customer_recent_idx
ON orders (
    customer_id,
    ordered_on DESC,
    order_id DESC
)
INCLUDE (status);
~~~

This index is a hypothesis: it may help the query find one customer's orders in the order requested. It is not proof of an improvement.

### Step 3: collect current statistics

~~~sql
ANALYZE orders;
~~~

### Step 4: run exactly the same query again

~~~sql
EXPLAIN (ANALYZE, BUFFERS, TIMING OFF)
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC, order_id DESC
LIMIT 5;
~~~

### Step 5: compare evidence

Use this table to record the actual results from your own machine:

| Measure | Before | After |
|---|---|---|
| Chosen scan | | |
| Sort node present? | | |
| Estimated rows | | |
| Actual rows | | |
| Shared buffer hits/reads | | |
| Heap fetches, if shown | | |
| Execution Time | | |
| Index size and write cost considered? | | |

Do not fill the table with the illustrative values from a book or an online article. Use the output your database produced.

The small training dataset may not show a dramatic improvement, or the planner may decide not to use the new index. If so, explain why. You can still learn whether the index matches the query pattern and what evidence would be needed before adopting it in a larger workload.

### Step 6: decide whether to keep the index

Keep the index only if it improves an important workload enough to justify its write, storage and maintenance costs. If it does not help, remove the test index from the practice database:

~~~sql
DROP INDEX IF EXISTS orders_customer_recent_idx;
~~~

Dropping this index is appropriate for the isolated practice experiment when you decide not to keep it. Never copy a DROP INDEX command into production without checking dependencies, workload impact and change controls.

## Five tuning investigations

Complete these investigations using the same shop database. For every query, predict the work, capture a baseline, make a justified change only when the evidence supports one, and compare the result.

### Investigation 1: select fewer columns

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT *
FROM orders
WHERE order_id = 5001;

EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status
FROM orders
WHERE order_id = 5001;
~~~

The primary key already supports the lookup. Compare row width and output requirements. Do not expect a large speed difference for one row; the lesson is to avoid returning data the caller does not use.

### Investigation 2: make the date condition direct

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on
FROM orders
WHERE EXTRACT(YEAR FROM ordered_on) = 2026
  AND EXTRACT(MONTH FROM ordered_on) = 6;

EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on
FROM orders
WHERE ordered_on >= DATE '2026-06-01'
  AND ordered_on <  DATE '2026-07-01';
~~~

Compare the row counts and plan nodes. The direct range can match a normal date index more naturally, if an appropriate index exists. The current dataset's existing indexes do not include a date-only leading key, so this lab is about query shape rather than promising an index scan.

### Investigation 3: filter and order for one customer

Use the before-and-after index workshop above. Explain how the composite key follows the query's equality filter and ordering requirements.

### Investigation 4: return a limited page

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
ORDER BY ordered_on DESC, order_id DESC
LIMIT 5 OFFSET 0;

EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status
FROM orders
WHERE customer_id = 42
  AND (ordered_on, order_id) < (DATE '2026-06-01', 5001)
ORDER BY ordered_on DESC, order_id DESC
LIMIT 5;
~~~

The second query illustrates a cursor-based later page. In a real application, use the last row from the preceding page as the cursor. Our dataset is too small to demonstrate the cost of a very deep offset, so reason about the difference rather than inventing a timing.

### Investigation 5: inspect a join report

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT
    o.order_id,
    c.customer_name,
    ol.item_name,
    ol.quantity
FROM orders AS o
JOIN customers AS c
    ON c.customer_id = o.customer_id
JOIN order_lines AS ol
    ON ol.order_id = o.order_id
WHERE o.order_id = 5001;
~~~

The primary-key lookup on one order should keep the result small. Inspect how the plan finds the matching customer and order lines. Explain why a nested-loop plan with useful index lookups may fit a tiny result, while a report across most of the database may choose a different join strategy.

## Common mistakes

- **Adding an index before reading the plan.** You may solve a problem the query does not have.
- **Assuming an index is always faster than a sequential scan.** If a query needs much of a table, a sequential scan may be cheaper.
- **Creating an index on every filtered column.** Indexes increase write and storage costs; design for a measured workload.
- **Ignoring the leftmost columns in a multicolumn index.** Key order must match the query's filter and ordering pattern.
- **Expecting an index-only scan to avoid every heap visit.** PostgreSQL must still establish row visibility; check Heap Fetches.
- **Assuming INCLUDE columns are search keys.** They can store returned values but do not provide the same filtering and ordering role as index key columns.
- **Expecting CREATE INDEX to force the planner to use it.** The planner chooses from available paths.
- **Treating one quick test as proof.** Cache state, concurrency, table size and background work can change timings.
- **Changing query text, indexes and memory settings simultaneously.** You will not know which change mattered.
- **Comparing different result sets.** An optimisation must preserve query semantics and return the same required information.
- **Using OFFSET for very deep pages without considering the rows skipped.** Cursor-based pagination can be more appropriate for feeds and histories.
- **Wrapping an indexed column in a function without checking the plan.** A normal index may not match the transformed expression.
- **Raising a global memory setting to fix one sort.** Understand the operation, concurrency and memory scope before changing resource settings.
- **Disabling sequential scans to force an index.** Diagnose the planner's decision rather than hiding alternatives.
- **Removing an index because one query does not use it.** Other queries and constraints may rely on it.
- **Forgetting the write workload.** Read speed is only one side of database performance.

## Practical exercise: write a tuning report

Choose one investigation and complete the following report.

| Question | Your answer |
|---|---|
| What does the application need? | |
| What is the baseline plan? | |
| Which evidence suggests unnecessary work? | |
| What single change do you propose? | |
| Why should that change help this query? | |
| Did the result remain correct? | |
| What changed in the plan? | |
| What changed in actual rows and buffers? | |
| What changed in execution time across repeated runs? | |
| What write, storage or maintenance cost was introduced? | |
| Would you keep, revise or revert the change? Why? | |

A professional tuning report does not merely say "the query became faster". It records the conditions, evidence, change and trade-off so another person can repeat the test.

## Answer guidance

- Returning only needed columns can reduce row width and network transfer, although a single-row lookup may show little timing difference.
- A direct date range usually provides a clearer path for a normal index on the date column than applying a function to each stored date. The appropriate index must still exist and be selective enough to help.
- A composite index beginning with customer_id can support equality filtering by customer. Following it with the sort keys can provide the requested order. INCLUDE columns can make an index-only path physically possible when visibility permits.
- A query may not use the new index on this small sample because the table is inexpensive to scan or there are only a few matching rows.
- LIMIT reduces how many result rows are returned; it does not always reduce how much input must be scanned or sorted. A matching ordered index can allow the executor to stop earlier.
- Keyset pagination uses a stable cursor condition and avoids skipping a large offset. The cursor must contain the complete ordering key, including a tie-breaker.
- The single-order join report can use a small lookup path. A report over many orders may sensibly use a hash join, merge join or sequential scans.
- A valid comparison uses the same query, database, parameters, EXPLAIN options and comparable cache/load conditions. Repeated measurements are more useful than a single observation.
- An index should be kept only when its benefit to important reads justifies its ongoing maintenance cost. Check for overlap and for other queries that might use it before removing anything.

## Knowledge Assessment

1. What is query tuning, and why must the result remain logically correct?
2. Why should you capture a baseline before changing a query or index?
3. Why can selecting fewer columns reduce work?
4. What does it mean for a condition to be search-friendly or sargable?
5. Why can applying a function to an indexed column make an ordinary index less useful?
6. What is the leftmost-column principle for a multicolumn B-tree index?
7. How can an index help a query that combines ORDER BY and LIMIT?
8. What does INCLUDE do in a PostgreSQL index?
9. Why is an index-only scan possible but not guaranteed?
10. What is a partial index, and when might it be useful?
11. Why can a sequential scan be the right plan even when an index exists?
12. What is keyset pagination, and how does it differ from a deep OFFSET?
13. Why must you consider write and storage costs when adding indexes?
14. Why should you change one thing at a time during a tuning experiment?
15. What evidence belongs in a useful before-and-after tuning report?

## Further Reading

1. PostgreSQL Documentation — Using EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html
2. PostgreSQL Documentation — Indexes: https://www.postgresql.org/docs/current/indexes.html
3. PostgreSQL Documentation — Multicolumn Indexes: https://www.postgresql.org/docs/current/indexes-multicolumn.html
4. PostgreSQL Documentation — Indexes and ORDER BY: https://www.postgresql.org/docs/current/indexes-ordering.html
5. PostgreSQL Documentation — Partial Indexes: https://www.postgresql.org/docs/current/indexes-partial.html
6. PostgreSQL Documentation — Index-Only Scans and Covering Indexes: https://www.postgresql.org/docs/current/indexes-index-only-scans.html
7. PostgreSQL Documentation — Planner Statistics: https://www.postgresql.org/docs/current/planner-stats.html
8. Use The Index, Luke — SQL Indexing and Tuning: https://use-the-index-luke.com/

## Chapter 5 Summary

A database query can often be improved by removing work before adding more structures. Ask for the columns you need, filter for the rows you need, use conditions that match available indexes, and avoid sorting or skipping more rows than the application requires.

Indexes can support selective searches, combined filters, ordering and early stopping. Their column order must match the query pattern. Partial and covering indexes are useful in particular situations, but none should be added without evidence. Indexes consume storage and make writes more expensive, so tune the workload rather than one query in isolation.

The safest method is repeatable: define the required result, record a baseline, inspect the plan, form one hypothesis, make one change, measure again, then keep or revert it based on evidence and trade-offs.

You have now completed Chapter 5 — **How Queries Execute**. You can follow a query through the engine, recognise its main operators, interpret its execution plan and test targeted improvements. The next chapter, **Indexing, Properly**, will explore index structures and design in much greater depth.
