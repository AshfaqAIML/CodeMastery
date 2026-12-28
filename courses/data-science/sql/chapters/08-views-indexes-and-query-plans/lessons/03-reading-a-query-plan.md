---
lesson_id: SQL-CH08-L03
title: "Reading a Query Plan"
chapter_id: SQL-CH08
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 3
tags: "sql,postgresql,explain,explain-analyze,query-plan,performance"
---

# Reading a Query Plan

## Why This Lesson Matters

Two SQL statements can return the same rows but require very different amounts of work. One query may read a whole table, sort the result, and discard most of it. Another may use an index to find a small set of matching rows. Looking only at the SQL text does not tell you which work PostgreSQL will perform.

A **query plan** is PostgreSQL's description of the operations it intends to use to execute a statement. Think of a delivery route: the request says where the parcel must go, while the route plan shows the stops and roads chosen to get it there.

The EXPLAIN command lets you inspect that plan. EXPLAIN ANALYZE goes further: it actually runs the statement and reports measured information. Understanding the difference is essential before using it safely.

## Learning Objectives

By the end of this lesson, you should be able to:

- Use EXPLAIN to inspect a PostgreSQL query plan without executing the statement.
- Use EXPLAIN ANALYZE safely to compare estimates with measured execution.
- Read plan nodes, estimated rows, width, cost, actual time, loops, and buffer information.
- Recognise common scan, sort, and join nodes.
- Identify large estimate errors and investigate the underlying cause.
- Use a repeatable process to diagnose a slow query.

## Prerequisites

You should understand SELECT, WHERE, JOIN, ORDER BY, indexes, and ANALYZE. You do not need to understand PostgreSQL's internal algorithms in depth; this lesson focuses on practical plan reading.

## EXPLAIN Shows the Planned Work

A **plan node** is one operation in the execution plan. Common examples include a table scan, index scan, sort, or join. PostgreSQL combines these operations into a tree.

Start with a simple query:

~~~sql
EXPLAIN
SELECT person_id, email
FROM index_people_lab
WHERE email = 'person-145678@example.test';
~~~

This command displays the selected plan without running the SELECT to produce its result rows. PostgreSQL still has to plan the statement, but EXPLAIN without ANALYZE does not execute the query itself.

You might see a node like:

~~~text
Index Scan using index_people_lab_email_idx on index_people_lab
  (cost=0.42..8.44 rows=1 width=...)
  Index Cond: (email = 'person-145678@example.test')
~~~

The exact values and plan node may differ. PostgreSQL version, table size, statistics, configuration, and data distribution all influence planning. Treat the output from your database as the evidence.

## Understand the Plan Tree

Read a plan from the bottom upward. The lower nodes provide rows to the nodes above them. The top node is the final operation that returns the statement's result.

![A query-plan tree showing a scan feeding a filter, then a sort, then the final result. Read child operations from the bottom toward the root.](../assets/query-plan-tree.svg)

For example, a plan might contain:

~~~text
Limit
  -> Sort
       Sort Key: created_at DESC
       -> Seq Scan on support_tickets_view_lab
            Filter: (status = 'open')
~~~

The sequential scan reads candidate table rows. The filter keeps the rows that match the condition. The sort arranges the surviving rows. The Limit returns only the requested number.

The arrows indicate that the parent operation consumes the output of its child. The plan is not a list of SQL clauses in the exact order you wrote them. PostgreSQL can reorganise operations while preserving the query's required result.

## Estimated Cost, Rows, and Width

A plan node commonly displays information like:

~~~text
(cost=0.42..8.44 rows=1 width=64)
~~~

Read it as four pieces:

| Field | Meaning |
|---|---|
| First cost value | Estimated startup cost before the node can return its first row |
| Second cost value | Estimated total cost to complete the node |
| rows | Estimated number of rows the node will emit |
| width | Estimated average size of each emitted row, in bytes |

The cost is an internal planner estimate in arbitrary units, not a number of milliseconds. It helps PostgreSQL compare possible plans using its cost settings. The total cost shown by a parent node includes the costs of its child operations, so do not add every displayed cost together as if each were independent.

The rows value is the estimated number of rows emitted by that node. It is not necessarily the number of rows scanned. A scan may examine many rows and emit only the few that pass a filter.

Width is an estimate of the average row size at that point in the plan. It can influence memory and data-transfer estimates.

A lower estimated cost is not a promise that a query will be faster in every real environment. Use it to understand the planner's comparison, then measure safely when needed.

## EXPLAIN ANALYZE Measures Actual Execution

Add ANALYZE to execute the statement and report measured information:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT person_id, email
FROM index_people_lab
WHERE email = 'person-145678@example.test';
~~~

The output may include:

~~~text
Index Scan using index_people_lab_email_idx on index_people_lab
  (cost=... rows=1 width=...)
  (actual time=... rows=1 loops=1)
  Index Cond: (email = 'person-145678@example.test')
  Buffers: shared hit=... read=...
Planning Time: ... ms
Execution Time: ... ms
~~~

Important fields include:

| Field | Meaning |
|---|---|
| actual time | Measured time to produce the first row and to finish the node, in milliseconds |
| actual rows | Number of rows emitted by the node during a loop |
| loops | Number of times the node executed |
| Buffers | Information about shared/local/temp blocks accessed by the operation |
| Planning Time | Time spent planning the statement |
| Execution Time | Measured executor time for the statement |

When a node runs more than once, actual rows are reported per loop. Multiply by loops when you want an approximate total number of rows emitted across all executions of that node. Be careful when comparing nested-loop inner nodes: they may run repeatedly for different outer rows.

A buffer hit means PostgreSQL found a needed block in shared buffers. A read means the block had to be brought into shared buffers from the storage system. A reported read does not always mean a physical disk read from cold storage, because operating-system caching can also be involved. Buffer counts are useful evidence, not a complete hardware-level measurement.

## EXPLAIN ANALYZE Really Executes the Statement

This distinction is important:

- EXPLAIN SELECT ... plans the SELECT but does not run it to return rows.
- EXPLAIN ANALYZE SELECT ... runs the SELECT and reports its measured execution.
- EXPLAIN ANALYZE UPDATE ... executes the UPDATE.
- EXPLAIN ANALYZE DELETE ... executes the DELETE.

Do not add ANALYZE to a destructive statement just because you want to see its plan. It can really modify or remove data.

For a controlled test, use a disposable table or a transaction that you explicitly roll back after the measurement:

~~~sql
BEGIN;

EXPLAIN (ANALYZE, BUFFERS)
UPDATE index_people_lab
SET city = 'Test City'
WHERE person_id = 10;

ROLLBACK;
~~~

The example performs the UPDATE inside the transaction and then rolls it back. This is suitable for a learning database. Do not assume rollback removes every possible side effect of a statement: external actions performed by functions, sequence advancement, or effects outside the transaction may not be reversed in the way you expect. For high-risk work, use a disposable environment.

## Read Scan Nodes

You already met the main scan types in the index lesson:

| Node | What it does | A question to ask |
|---|---|---|
| Seq Scan | Reads table rows and tests them | Is a large table being scanned unnecessarily? |
| Index Scan | Uses an index and fetches matching table rows | Does the condition locate a small set efficiently? |
| Index Only Scan | Uses index values when visibility permits | Are required columns available in the index? |
| Bitmap Index Scan | Finds matching row locations in an index | Is it collecting candidates for a bitmap heap scan? |
| Bitmap Heap Scan | Visits table pages identified by a bitmap | How many table pages are actually needed? |

A sequential scan is not automatically a defect. For a small table or a query that needs most rows, it can be the right plan. The goal is to understand why PostgreSQL chose it.

## Read Sort and Join Nodes

A **Sort** node arranges rows by the requested sort keys. Sorting a large number of rows can require memory and may write temporary data when it exceeds available working memory. The plan can report sort method and memory or disk usage.

Common join nodes include:

| Join node | High-level idea |
|---|---|
| Nested Loop | For each row from one input, search the other input for matches |
| Hash Join | Build a hash structure from one input and probe it with the other |
| Merge Join | Read inputs in compatible sorted order and match their keys |

Do not decide that one join node is always better. A nested loop can be excellent when the outer input is small and the inner lookup is indexed. A hash join can be effective for larger unsorted inputs. A merge join can suit inputs already available in useful order. Data size, available indexes, join conditions, and estimates determine the choice.

## Compare Estimated and Actual Rows

One of the most useful checks is the gap between estimated and actual rows.

Suppose a node estimates 10 rows but emits 50,000. PostgreSQL planned on a very different data shape from the one it encountered. That can lead to an unsuitable join method, memory expectation, or operation order.

A large mismatch can have several causes:

- Statistics are old or do not describe the current data distribution.
- Values are skewed: one city has far more people than another.
- Two filtered columns are correlated.
- A query expression makes selectivity difficult to estimate.
- The table has changed substantially since the last analysis.

First, update ordinary statistics:

~~~sql
ANALYZE index_people_lab;
~~~

Then compare again. PostgreSQL can also collect extended statistics for certain relationships between columns, but that is a later tuning topic. Do not add advanced statistics without evidence that a recurring estimate problem exists.

## A Practical Diagnosis Walkthrough

Suppose a dashboard query takes longer than expected:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT person_id, email
FROM index_people_lab
WHERE city = 'Srinagar'
  AND is_active = TRUE
ORDER BY person_id DESC
LIMIT 50;
~~~

Work through the output in this order:

1. Start at the top node and understand what the query finally returns.
2. Follow the child nodes downward to see where candidate rows come from.
3. Find the scan node and inspect its estimated and actual rows.
4. Look for a Sort node and consider how many rows it sorts.
5. Compare buffer activity to understand whether many pages are touched.
6. Check whether a filter removes most rows after a large scan.
7. Compare estimates and actual output. A severe mismatch may be more important than the name of the scan node.
8. Form one testable improvement, such as a useful index or fresher statistics.
9. Repeat the measurement with the same query and comparable conditions.

Do not start by creating three indexes at once. If several changes are made together, it becomes difficult to know which one helped or harmed the plan.

## Read Buffers and Repeated Work

The BUFFERS option adds information about page access. For example:

~~~text
Buffers: shared hit=120 read=15
~~~

This means the operation recorded 120 shared-buffer hits and 15 shared-buffer reads. It does not directly report the number of physical disk operations or bytes transferred from storage.

A nested-loop inner node may show a high loops value. That is not automatically bad, but repeated work deserves attention. For example, a lookup that is cheap once may become expensive when executed hundreds of thousands of times. Check the outer row count, inner node, and available index together.

When looking at a plan, ask "how many times is this operation repeated?" as well as "how expensive is one execution?"

## Common Mistakes

| Mistake | Why it is misleading | Better habit |
|---|---|---|
| Reading the plan from top to bottom only | It hides where input rows are produced | Follow child nodes from the bottom upward |
| Treating cost as milliseconds | Cost is an arbitrary planner estimate | Use actual time for measured runtime |
| Treating rows as rows scanned | rows describes output from the node | Compare filters and scan behaviour |
| Ignoring loops | A node may execute many times | Consider actual rows together with loops |
| Assuming Seq Scan is always bad | It can be optimal for small or broad queries | Evaluate selectivity and total work |
| Running EXPLAIN ANALYZE on DELETE in production | The DELETE really executes | Use a safe test or controlled transaction |
| Comparing one timing as a guarantee | Cache and system activity affect the result | Repeat measurements and compare buffers too |
| Fixing the first visible node without understanding its inputs | The root cause may be below it | Inspect the plan tree and row estimates |
| Assuming buffer reads equal physical disk reads | OS caching can affect storage access | Interpret buffer data as PostgreSQL-level evidence |

## Practical Exercise

Use index_people_lab and write a query that finds active people in Srinagar, sorts by person_id descending, and returns the first 50 rows.

1. Run EXPLAIN and sketch the plan tree.
2. Run EXPLAIN (ANALYZE, BUFFERS) in the practice database.
3. Identify the scan, filter, sort, and limit operations, if present.
4. Record estimated rows and actual rows for the main scan node.
5. Record loops and buffer information.
6. Run ANALYZE on the table and compare the plan again.
7. Explain whether a sequential scan is necessarily wrong for this query.
8. Describe one change you could test and how you would verify its effect.

### Answer Guidance

There is no single required plan shape. The table size, existing indexes, statistics, and machine can change the planner's choice. A good answer identifies the actual nodes returned by the database, explains how rows flow between them, distinguishes estimated cost from elapsed time, and proposes one measurable experiment. Do not claim the query is faster unless you have measured comparable runs.

## Knowledge Check

1. What does EXPLAIN show?
2. What additional action does EXPLAIN ANALYZE perform?
3. What do the two cost values represent?
4. Does rows mean the number of rows scanned?
5. What does width estimate?
6. How should you read the parent-child structure of a plan?
7. What does actual rows mean when loops is greater than one?
8. What does a buffer hit represent?
9. Why can a large estimated-versus-actual row difference matter?
10. Why should EXPLAIN ANALYZE be used carefully on UPDATE and DELETE?

### Check Your Understanding

1. The plan PostgreSQL selected for executing the statement.
2. It executes the statement and reports measured data.
3. Estimated startup and total cost in planner cost units, not milliseconds.
4. No. It is the estimated number of rows emitted by that node.
5. Average output-row size in bytes.
6. Child nodes produce inputs for their parent; read from the leaves upward to the root.
7. Actual rows are reported per loop; multiply by loops to estimate total emissions across executions.
8. PostgreSQL found a block in shared buffers.
9. The planner may choose an unsuitable strategy because its assumptions about the data differ from reality.
10. They really execute and can change or delete data.

## Summary

EXPLAIN reveals PostgreSQL's chosen plan without executing the query. EXPLAIN ANALYZE executes it and reports measured rows and time. Read the tree from its leaf operations upward. Understand estimated cost, emitted rows, width, actual time, loops, and buffer activity. Compare estimates with actual results, but do not assume a scan or join name is automatically good or bad. A careful diagnosis starts with evidence from the real query and changes one thing at a time.

## Key Terminology

| Term | Meaning |
|---|---|
| Query plan | Operations PostgreSQL chooses to execute a statement |
| Plan node | One operation in a query plan |
| EXPLAIN | Command that displays a plan without executing the statement |
| EXPLAIN ANALYZE | Runs the statement and reports measured execution information |
| Startup cost | Estimated cost before a node can return its first row |
| Total cost | Estimated cost to complete a plan node |
| Estimated rows | Number of rows the planner expects a node to emit |
| Actual rows | Number of rows a node emitted during execution |
| Width | Estimated average output row size in bytes |
| Loops | Number of executions of a plan node |
| Buffer hit | A requested block found in PostgreSQL shared buffers |
| Seq Scan | Sequential table scan |
| Nested Loop | Join method that repeatedly searches one input for matches |
| Hash Join | Join method using a hash structure for matching |
| Merge Join | Join method that matches ordered inputs |
| ANALYZE | Command that collects table statistics for the planner |

## Further Reading

- [PostgreSQL Documentation: Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [PostgreSQL Documentation: EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html)
- [PostgreSQL Documentation: ANALYZE](https://www.postgresql.org/docs/current/sql-analyze.html)
- [PostgreSQL Documentation: Planner Statistics](https://www.postgresql.org/docs/current/planner-stats.html)
