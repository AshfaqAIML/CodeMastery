---
lesson_id: DBMS-CH05-L03
title: "Reading Query Plans"
chapter_id: DBMS-CH05
course_id: DBMS
status: completed
order: 3
---

# Reading Query Plans

## Lesson Overview

In the previous lesson, you learned the jobs performed by scan, join, sort and aggregate operators. This lesson teaches you to read the evidence PostgreSQL attaches to those operators.

A query plan is not just a list of technical names. It is a report about the work PostgreSQL expects to perform and, when you run `EXPLAIN ANALYZE`, what happened during that particular execution.

You will learn to answer practical questions:

- Did PostgreSQL estimate the number of rows accurately?
- Which operation read or produced many rows?
- Is a plan node being executed repeatedly?
- Is the query doing substantial buffer work?
- Is a sort or hash operation using temporary storage?
- What should you investigate before changing indexes or rewriting SQL?

We will use PostgreSQL and the shop database from Lesson 2: 1,000 customers, 10,000 orders and 20,000 order-line rows. Reuse that database if you still have it. Do not run the Lesson 2 table-creation script again in the same database.

**Important:** Plan output and timings in this lesson are teaching examples, not benchmark measurements from your computer. Your PostgreSQL version, data, statistics, cache state, settings and hardware can produce different plans and numbers. Run the examples locally and interpret your own output.

## Learning Objectives

By the end of this lesson, you should be able to:

1. Read the plan tree from its scan nodes through its upper operations.
2. Explain startup cost, total cost, estimated rows and row width.
3. Compare estimated rows with actual rows from `EXPLAIN ANALYZE`.
4. Interpret actual time and `loops` without multiplying or adding values incorrectly.
5. Read shared, local and temporary buffer information.
6. Recognise filtering, sorting, hashing and estimate problems that deserve investigation.
7. Use a repeatable checklist to explain a query plan before attempting to tune it.

## Start with the shape of the plan

Think of a query plan as a set of workers passing completed work to the next worker. A scan finds rows. A join combines rows. An aggregate calculates summaries. A sort arranges the result. A limit stops the output after enough rows have been produced.

PostgreSQL displays this work as a tree. A node is one operation in that tree. A child node supplies rows to its parent. The top node produces the final result of the plan.

Consider this simplified plan:

~~~text
Limit
  -> Sort
       -> HashAggregate
            -> Hash Join
                 -> Seq Scan on orders
                 -> Hash
                      -> Seq Scan on order_lines
~~~

Read it in two ways:

- **Follow the data upward:** the table scans obtain rows; the Hash node prepares one input; the Hash Join combines matching rows; HashAggregate calculates groups; Sort orders the groups; Limit returns only the requested number.
- **Inspect the tree from the top:** start with the result the query needs, then follow each child to discover where its input comes from.

The indentation matters. A line indented under another line is a child of that node. A node with two children can consume rows from both inputs. The top node is not necessarily the most expensive individual operation: parent costs and buffer totals include work from their children.

The following diagram annotates the most common fields you will meet.

![An annotated PostgreSQL query-plan tree showing node hierarchy, estimates, actual rows, time, loops and buffers](./03-reading-query-plans.svg)

## Understand the numbers in ordinary EXPLAIN

Start with a plan that has estimates but does not execute the query:

~~~sql
EXPLAIN
SELECT order_id, ordered_on, status
FROM orders
WHERE order_id = 5001;
~~~

You might see output shaped like this:

~~~text
Index Scan using orders_pkey on orders
  (cost=0.29..8.30 rows=1 width=18)
  Index Cond: (order_id = 5001)
~~~

This is illustrative. The precise index name, costs, width and plan choice can differ.

The values in the parentheses have specific meanings.

### Startup cost and total cost

The expression `cost=0.29..8.30` contains two planner cost estimates:

- **Startup cost:** the estimated work before this node can return its first row.
- **Total cost:** the estimated work if the node runs to completion and returns all its available rows.

The values are in planner cost units, not milliseconds. They are not a stopwatch reading and should not be described as seconds. PostgreSQL uses cost parameters and estimates about pages and processing to compare alternative plans.

The total cost of an upper node includes the estimated cost of its child nodes. Do not add the costs of every line in the plan and call that the query's total cost. The top node's total cost is the plan-level estimate PostgreSQL is trying to minimise, subject to what the parent query needs.

Startup cost can matter when a parent stops early. For example, a query using `LIMIT 10` may not need a child node to produce every possible row. A plan that can return its first rows quickly can be attractive even if its full-completion cost is higher.

### Estimated rows

`rows=1` means the planner estimates that this node will emit one row when it runs to completion.

It does **not** necessarily mean that the node examines only one row. A sequential scan can inspect thousands of rows and output just a few after applying a filter. The `rows` figure describes output from the node, not the number of rows it read.

At the top of the plan, estimated rows should approximately represent the number of rows the query is expected to return. For intermediate nodes, the estimate helps the planner choose later joins, sorts and aggregates.

### Estimated width

`width=18` is the estimated average size, in bytes, of each row emitted by that node. Wider rows can require more memory and data movement. A query that selects only the columns it needs can reduce the amount of data carried through a plan.

Do not interpret width as the exact size of every individual row. It is an estimate.

## Compare estimated rows with actual rows

To find out what happened during execution, use `EXPLAIN ANALYZE`:

~~~sql
EXPLAIN ANALYZE
SELECT order_id, ordered_on, status
FROM orders
WHERE order_id = 5001;
~~~

For a read-only SELECT, this executes the query and adds actual row and timing information. A simplified illustrative line might look like this:

~~~text
Index Scan using orders_pkey on orders
  (cost=0.29..8.30 rows=1 width=18)
  (actual time=0.012..0.014 rows=1.00 loops=1)
  Index Cond: (order_id = 5001)
~~~

The estimate and actual values answer different questions:

- `rows=1` is what the planner expected.
- `actual ... rows=1.00` is the average number of rows this node emitted per execution.
- `actual time=0.012..0.014` gives the measured time in milliseconds from node startup to completion for that execution pattern.
- `loops=1` means the node ran once.

The values are not expected to match perfectly. The planner works from statistics and cost assumptions. The executor works with the actual data and conditions encountered during that run.

A close estimate is useful because the planner can make sensible decisions when it has a reasonable picture of the number of rows flowing through each step. A large difference can lead it to choose an unsuitable join method, memory size or access path.

### Estimate errors: what should catch your eye?

Compare estimates and actuals at important nodes, especially before and after joins and filters.

For example, suppose an illustrative node says:

~~~text
Index Scan on orders
  (cost=0.29..12.40 rows=1 width=24)
  (actual time=0.020..0.080 rows=10.00 loops=1)
~~~

The node emitted ten rows when one was estimated. That is a tenfold difference. It is not proof by itself that the query is slow, but it is a reason to ask why the estimate was wrong and whether the difference affects a later operation.

Large estimate errors can come from:

- Statistics that are stale after a large data change.
- Strongly uneven values, where a few values occur much more often than others.
- Correlation between columns that the planner has not described well enough.
- A query parameter whose value is unusually common or unusually rare.
- Expressions or conditions for which the available statistics are not informative.

PostgreSQL gathers table statistics with `ANALYZE`. For example:

~~~sql
ANALYZE orders;
~~~

This refreshes planner statistics for the table. It does not guarantee that every estimate becomes exact. Statistics are approximate, and a fresh analysis cannot eliminate every problem caused by skew or relationships between columns.

For a first diagnosis, ask whether the data changed substantially and whether statistics are current. Later, in tuning work, you will learn how to test other explanations rather than blindly adding indexes.

## Understand actual time and loops

The `loops` value is particularly important when a node is called repeatedly.

A nested-loop join can run its inner scan once for each row produced by its outer input. Imagine the outer side emits 1,000 customers and the inner index scan finds that customer's orders.

A simplified illustrative plan might show:

~~~text
Nested Loop
  (actual time=0.050..18.000 rows=10000.00 loops=1)
  -> Seq Scan on customers
       (actual time=0.010..0.700 rows=1000.00 loops=1)
  -> Index Scan using orders_customer_id_idx on orders
       (actual time=0.004..0.010 rows=10.00 loops=1000)
       Index Cond: (customer_id = customers.customer_id)
~~~

The inner scan's `rows=10.00` is the average rows returned per loop. Since it ran 1,000 times, it returned about:

`10 rows per loop × 1,000 loops = 10,000 rows`

The same per-loop averaging rule applies to its actual time. If the inner node reports an average of 0.010 milliseconds per loop, multiplying by 1,000 gives approximately 10 milliseconds of cumulative time spent across those executions.

Do not confuse this cumulative node time with the total wall-clock duration of the query. Parallel execution can run work at the same time, and plan nodes are nested. The overall statement's `Execution Time` is the measurement to use for the query's elapsed execution time in that run.

Also do not add the actual time of every node to calculate the query total. Parent and child timings describe overlapping parts of the execution tree; adding them double-counts work.

**A useful habit:** whenever `loops` is greater than one, read `actual rows` and `actual time` as per-loop averages first. Multiply by loops only when you need an approximate total for that node's repeated executions.

## Read buffer information

Buffers are PostgreSQL's accounting of data blocks accessed while planning and executing a query. Ask PostgreSQL to include them explicitly:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status
FROM orders
WHERE order_id = 5001;
~~~

When `ANALYZE` is used, buffer information is included by default in current PostgreSQL versions, but writing `BUFFERS` makes the intention clear to anyone reading the query.

The most common labels are:

- **shared hit:** a requested shared block was already in PostgreSQL's shared buffer cache, so PostgreSQL did not need to read that block into the cache again.
- **shared read:** PostgreSQL had to read the block into shared buffers. This does not prove that a physical storage device was accessed; the operating system may satisfy the read from its own cache.
- **shared dirtied:** the query modified a shared block that was not already marked dirty.
- **shared written:** a dirty shared block was written out by the backend during query processing.
- **local hit/read:** access to blocks belonging to temporary tables and their indexes.
- **temp read/written:** blocks read from or written to temporary work files, which can be used by operations such as sorts, hashes and materialisation.

A line such as `Buffers: shared hit=30 read=4` means the node and its child operations accessed shared blocks, with 30 hits and 4 reads recorded. These are block counts, not row counts.

Two cautions matter:

1. Buffer information on a parent node includes the work of its children. Do not add the buffer totals from the parent and every child as if each were a separate set of blocks.
2. A high shared-hit count is not automatically bad. It may mean the query reused cached data. Compare buffer work with the query's purpose, output size and elapsed time.

A high number of shared reads may be worth investigating, but interpret it with the cache state and the rest of the plan. A shared read is not a guaranteed physical disk read.

## Look for work hidden in filters, sorts and hashes

The main operator name is only part of the story. Read the extra details attached to it.

### Rows removed by a filter

A scan may visit many rows but emit only a small number. The plan can show:

~~~text
Seq Scan on orders
  (actual time=0.020..3.100 rows=200.00 loops=1)
  Filter: (status = 'cancelled')
  Rows Removed by Filter: 9800
~~~

This illustrative output says the scan returned 200 rows and rejected 9,800 rows through its filter. It may be correct for a query that needs to examine a large part of the table. It may also lead you to ask whether a selective index path would help. Lesson 4 will cover how to evaluate that possibility.

For an index access node, distinguish the predicate used to locate candidates (`Index Cond`) from a later `Filter`. An index can narrow the search while a filter rejects some of the rows it finds.

### Sort details

A Sort node can report information such as:

~~~text
Sort
  Sort Key: ordered_on DESC
  Sort Method: quicksort  Memory: 120kB
~~~

An in-memory sort is not automatically a problem. Look for the method and whether temporary blocks were read or written. A sort that uses an external method and temporary storage may be spilling work beyond memory. That is a clue to investigate the number and width of rows being sorted, whether ordering can come from an index, and whether the query truly needs all those rows sorted.

### Hash details

A Hash node can report:

~~~text
Hash
  Buckets: 2048  Batches: 1  Memory Usage: 96kB
~~~

A single batch is a simple case. More than one batch can indicate that the hash operation divided its work into batches, potentially using temporary storage. Check the buffer and temporary I/O information before concluding that it is a bottleneck.

The exact fields shown depend on the operation and PostgreSQL version.

## Planning time and execution time

At the end of an analysed plan, PostgreSQL can display summary lines such as:

~~~text
Planning Time: 0.250 ms
Execution Time: 2.400 ms
~~~

- **Planning Time** is the time used to build and optimise the plan from the parsed query. It does not include parsing or rewriting.
- **Execution Time** includes executor startup and shutdown and the work performed by the plan, including relevant trigger execution. It does not include parsing, rewriting or planning.

These numbers belong to one measured run. Repeating a query can produce different elapsed times because of caching, system activity, concurrency and other conditions. Do not treat a single very small timing difference as proof that one query rewrite is better.

The measured execution time also does not necessarily include all the work a user experiences. Output conversion and network transmission can matter. Newer PostgreSQL versions provide additional EXPLAIN options, including serialization measurement; consult the documentation for the version you use.

## Five plan-reading investigations

Use the shop database from Lesson 2. For each query, predict the plan shape, run the command, and record what your own database reports.

### Investigation 1: a single order

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on, status
FROM orders
WHERE order_id = 5001;
~~~

Look for:

- The scan method used for the primary-key lookup.
- Estimated rows compared with actual rows.
- Whether the node ran once or several times.
- Shared buffer hits and reads.

A one-row estimate and one-row result would be plausible for this query. Do not expect the teaching example's cost or time values.

### Investigation 2: status and date filtering

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_on
FROM orders
WHERE status = 'cancelled'
  AND ordered_on >= DATE '2026-06-01';
~~~

Look for:

- Whether PostgreSQL uses the composite status/date index, a bitmap path or a sequential scan.
- Estimated rows versus actual rows.
- Whether both predicates appear in an index condition or whether a filter remains.
- The amount of table and index buffer work.

A sequential scan is not automatically a mistake. The planner may estimate that it is cheaper to read a large part of a small table than to visit index entries and fetch table rows.

### Investigation 3: orders for every customer

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT
    c.customer_id,
    o.order_id,
    o.status
FROM customers AS c
JOIN orders AS o
    ON o.customer_id = c.customer_id;
~~~

The practice data assigns ten orders to each of the 1,000 customers. Look for a join node and inspect the number of rows produced by its children.

If a nested-loop plan uses an inner index scan, inspect its `loops` value. The inner scan may run once for every outer customer row. Multiply its average rows per loop by the loop count to estimate the total rows it emitted.

A hash join or another plan is also possible. Explain the plan PostgreSQL selected rather than trying to force the plan shown in this lesson.

### Investigation 4: a grouped sales report

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT
    o.customer_id,
    SUM(ol.quantity * ol.unit_price) AS customer_total
FROM orders AS o
JOIN order_lines AS ol
    ON ol.order_id = o.order_id
WHERE o.status = 'paid'
GROUP BY o.customer_id
ORDER BY customer_total DESC
LIMIT 10;
~~~

Follow the data through filtering, joining, aggregation, sorting and limiting. Inspect:

- Which operation produces the input to the aggregate?
- How many rows reach the aggregate?
- Is a HashAggregate or GroupAggregate chosen?
- Does a Sort node appear?
- Does the sort use memory or temporary storage?
- Are many buffers accessed before only ten final rows are returned?

The top ten result does not mean PostgreSQL only needed to examine ten source rows. It may need to process and aggregate a much larger set before it can identify the ten largest totals.

### Investigation 5: identify an estimate problem

Use the same report or one of the earlier queries. Compare the estimated and actual rows at each important node.

Record any node where the actual count is much larger or smaller than the estimate. Then ask:

1. Did the table receive a large insert, update or delete since statistics were collected?
2. Are some values much more common than others?
3. Are multiple filter columns related to each other?
4. Does a repeated inner scan amplify a small estimate error?
5. Does the error change the amount of work performed by a join, sort or aggregate?

If the table has recently changed substantially, run:

~~~sql
ANALYZE orders;
ANALYZE order_lines;
ANALYZE customers;
~~~

Then repeat the plan and compare the estimates. Keep the before-and-after output. A change in estimated rows is evidence that refreshed statistics influenced the planner; it is not, by itself, proof that the query became faster.

## A repeatable plan-reading checklist

Use this sequence whenever you inspect a query:

1. **State the query's purpose.** How many rows should it return? Which columns are needed?
2. **Find the root node.** Identify the final operation that supplies the result.
3. **Trace the children.** Follow the tree down to the scans and then back up through joins, filters, aggregates, sorts and limits.
4. **Compare estimated and actual rows.** Focus on the nodes that feed important joins and memory-intensive operations.
5. **Check loops.** Convert per-loop averages into approximate totals when the node runs repeatedly.
6. **Read the timing correctly.** Distinguish planner cost units, per-node actual time, Planning Time and Execution Time.
7. **Inspect buffers and temporary work.** Remember that parent-node buffer totals include child activity.
8. **Find row reduction.** Review Index Cond, Filter and Rows Removed details.
9. **Write a hypothesis.** Name the operation and the evidence that makes it worth investigating.
10. **Test one change at a time.** Re-run the same query with comparable conditions and record the result.

A good diagnosis is specific. "The query needs an index" is a guess. "The plan estimates one row for the inner lookup but returns an average of ten on each of 1,000 loops, so the nested operation emits about 10,000 rows" is an evidence-based observation. The next lesson will teach you how to test possible improvements.

## Safety and measurement notes

`EXPLAIN ANALYZE` really executes the statement. It is safe to inspect a read-only SELECT in the practice database, but an analysed `INSERT`, `UPDATE`, `DELETE` or other statement with side effects actually performs those effects.

For a transactional data change that you want to measure without keeping its changes, use a transaction and roll it back:

~~~sql
BEGIN;

EXPLAIN ANALYZE
UPDATE orders
SET status = 'pending'
WHERE order_id = 5001;

ROLLBACK;
~~~

This is not a universal safety shield. Sequence advancement and external side effects performed by functions or triggers may not be undone by a rollback. Do not run a destructive or production statement just to see its plan. For ordinary planning inspection without execution, use `EXPLAIN` without `ANALYZE`.

When a query takes very little time, per-node timing itself can add measurement overhead. PostgreSQL supports `TIMING OFF` with `ANALYZE` to avoid repeated node-level clock readings while preserving actual row counts and overall execution timing. Use it when the extra detail is not needed.

## Common mistakes

- **Reading planner cost as milliseconds.** Cost units are estimates for comparing plans, not elapsed time.
- **Adding the cost of every node.** Parent cost includes child costs.
- **Treating estimated rows as rows scanned.** They represent rows emitted by the node.
- **Ignoring width.** Wider rows can increase memory use and data movement.
- **Comparing actual rows without checking loops.** Actual rows are per-loop averages when a node runs repeatedly.
- **Multiplying parallel worker time and calling it wall-clock time.** Work can happen concurrently; total worker time is not elapsed query time.
- **Adding every node's actual time.** Nested nodes overlap; use the statement's Execution Time for elapsed execution.
- **Adding buffer counts from the whole tree.** Parent buffer totals already include child activity.
- **Calling every shared read a physical disk read.** The operating system may satisfy it from its cache.
- **Treating shared hits as free.** Cached blocks still require processing and can be part of a large workload.
- **Calling every sequential scan a problem.** It can be the sensible choice when much of a table is needed.
- **Ignoring rows removed by filter.** A large rejected-row count can explain how much work a scan performs.
- **Assuming a high estimate error always means stale statistics.** Skew, correlations, parameters and expressions can matter.
- **Treating one run as a benchmark.** Cache state and concurrent activity affect time.
- **Running EXPLAIN ANALYZE on a data-changing statement without understanding its side effects.** It executes the statement.
- **Forcing a plan node before understanding the cause.** Diagnose first; test a targeted change later.

## Practical exercise: write a plan diagnosis

Choose one of the five investigations and save the complete output of `EXPLAIN (ANALYZE, BUFFERS)`.

Write a short report using the template:

| Question | Your observation |
|---|---|
| What result does the query need? | |
| What is the top plan node? | |
| Which scan nodes are used? | |
| Which join or aggregate nodes appear? | |
| Where are the largest estimate differences? | |
| Which nodes have loops greater than one? | |
| What are the most relevant buffer details? | |
| Is there a sort or hash operation using temporary space? | |
| What is the statement Execution Time? | |
| What is your evidence-based hypothesis? | |

Do not write "the index is missing" unless the plan and the query's access pattern support that conclusion. Explain the observation first, then state what you would test next.

## Answer guidance

Use these points to check your report:

- A single order lookup will often use a primary-key access path, but the exact plan depends on estimates and settings.
- A status/date query may use the composite index or a sequential/bitmap path. The amount of data requested matters.
- A join across every customer and order can produce 10,000 joined rows. If the inner side is a repeated lookup, rows and time must be interpreted with loops.
- The grouped sales report must process input rows before it can rank customer totals. Returning ten rows does not imply that only ten source rows were examined.
- Large estimate differences should be checked at the earliest node where the divergence appears. A wrong estimate early in the tree can affect later choices.
- Buffer counts should be read as cumulative for the subtree rooted at the reported node.
- A temporary read/write count or a multi-batch hash is a reason to inspect memory-intensive work; it is not enough by itself to identify the best fix.
- A plan diagnosis should connect the query, row counts, loops, time and buffer evidence. It should finish with a testable hypothesis, not a premature prescription.

## Knowledge assessment

1. What does a query-plan node represent?
2. What is the difference between startup cost and total cost?
3. Why are planner costs not milliseconds?
4. What does the estimated rows value describe?
5. What does width estimate?
6. What does EXPLAIN ANALYZE add to a plan?
7. What is the meaning of loops?
8. A node reports actual rows=4 and loops=250. Approximately how many rows did it emit in total?
9. Why should you not add the actual time values of all plan nodes?
10. What does shared hit mean?
11. Why does shared read not prove that the physical disk was accessed?
12. Why must you avoid adding parent and child buffer counts?
13. What can a large Rows Removed by Filter count tell you?
14. What can multiple hash batches or temporary blocks suggest?
15. Why must EXPLAIN ANALYZE be used carefully with data-changing statements?

## Further reading

1. PostgreSQL Documentation — Using EXPLAIN: https://www.postgresql.org/docs/current/using-explain.htm
2. PostgreSQL Documentation — EXPLAIN command and its options: https://www.postgresql.org/docs/current/sql-explain.html
3. PostgreSQL Documentation — Planner Statistics: https://www.postgresql.org/docs/current/planner-stats.html
4. PostgreSQL Documentation — ANALYZE: https://www.postgresql.org/docs/current/sql-analyze.html
5. Silberschatz, Korth and Sudarshan — Database System Concepts, query processing and query optimisation.

## Summary

A query plan is a tree of operations. Scan nodes produce rows, and higher nodes transform or combine them. Read the plan's indentation to understand which inputs feed each operation.

Planner costs are relative estimates, not milliseconds. Estimated rows describe output rows, not necessarily rows scanned. EXPLAIN ANALYZE adds actual rows, times and loop counts for a real execution. When a node runs repeatedly, its actual rows and time are averages per loop, so the loop count matters.

Buffers help explain data access. Shared hits, shared reads, temporary blocks and rows removed by filters provide evidence about the work performed. Parent buffer totals include child activity, and nested node times must not be added together as if they were separate elapsed periods.

The most useful skill is not memorising a plan-node name. It is connecting the query's goal with row estimates, actual work, loops, buffers and overall execution time. In the next lesson, **Making Queries Faster**, you will turn those observations into careful, measurable improvements.
