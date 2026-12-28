---
lesson_id: DBMS-CH05-L02
title: "The Operators That Do the Work"
chapter_id: DBMS-CH05
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 80
order: 2
tags: [dbms, query-plans, sequential-scan, index-scan, bitmap-scan, nested-loop-join, hash-join, merge-join, sort, aggregate, postgresql]
---

# The Operators That Do the Work

## Why this matters

In the previous lesson, you followed a SQL query through the database. You learned that the planner chooses an execution plan and the executor carries it out.

Now we need to look inside that plan.

Imagine a parcel delivery centre. Parcels arrive at a building, are checked, grouped by destination, placed into delivery routes and sent out. The building does not use one worker to do every job. It uses different work steps, each designed for a particular task.

A database uses **plan operators** in a similar way. One operator reads rows from a table. Another combines rows from two tables. Another sorts rows, removes unwanted rows or calculates a total.

An **operator** is a processing step in a query plan. In PostgreSQL's EXPLAIN output, operators appear as plan nodes.

The most important families you will meet are:

- **Scans:** obtain rows from tables or indexes.
- **Filters:** keep rows that satisfy a condition.
- **Joins:** match and combine rows from different sources.
- **Sorts:** arrange rows in a required order.
- **Aggregates:** calculate values such as counts, sums and averages, often for groups.

The planner can choose different operators for the same SQL statement. Your job in this lesson is not to memorise one perfect plan. It is to understand what each operator does and why one method may suit a particular amount or pattern of data.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a plan operator and recognise a plan tree.
- Distinguish sequential, index, index-only and bitmap scans.
- Explain the difference between an index condition and a filter.
- Describe nested-loop, hash and merge joins.
- Explain when the database may need a sort and when an index can provide ordering.
- Distinguish a simple aggregate, a hash aggregate and a grouped aggregate.
- Read a simplified execution plan from its scan nodes towards its final result.
- Explain why an operator name alone does not tell you whether a query is fast or slow.
- Use EXPLAIN to inspect five common query patterns.

## Prerequisites

You should understand SELECT, WHERE, JOIN, GROUP BY, HAVING, ORDER BY and LIMIT, as well as primary keys, foreign keys and indexes at a basic level. You should also remember the query-processing stages from Lesson 1 and know that EXPLAIN displays a plan selected by the PostgreSQL planner.

You do not need to know every detail of EXPLAIN output yet. Lesson 3, **Reading Query Plans**, will teach you how to interpret the plan tree, estimates, actual rows, loops, buffers and timing in a more systematic way.

## What is a plan operator?

An operator is one task in the database's execution route.

For example, a query might require the database to:

1. Read order rows.
2. Keep only orders marked as paid.
3. Find the customer for each remaining order.
4. Combine the matching rows.
5. Calculate totals.
6. Sort the totals from highest to lowest.

The plan might use a scan, a join, an aggregate and a sort. Another plan might use a different scan or join algorithm and still return exactly the same correct rows.

PostgreSQL represents the plan as a **tree**:

- The nodes near the bottom usually obtain the starting rows. These are often scan nodes.
- Higher nodes perform work on the rows returned by their child nodes.
- The top node produces the final output required by the query.

You can think of the bottom nodes as the starting ingredients and the higher nodes as the workstations that prepare them.

The display is written from the top of the plan downwards, but the data needed by a parent node comes from its child nodes. For learning purposes, imagine the rows travelling from the lower scan nodes upwards through the tree.

![A plan-operator overview showing scan nodes at the bottom, filters and join algorithms in the middle, and sort or aggregate nodes above them. The final output is at the top of the plan tree.](./02-query-plan-operators.svg)

## Scans: how rows are found

A **scan** is a plan operation that obtains rows from a table or an index. The scan is often the first major step in a plan.

Different scans suit different situations. An index is not automatically faster than reading a table, and a sequential scan is not automatically a sign of poor performance.

### Sequential scan: read the table

A **Sequential Scan**, often shown as §Seq Scan§, reads the table's rows in the table's storage order.

Imagine looking for a word in a notebook that has no index at the back. You turn through the pages and inspect each entry. That is similar to a sequential scan.

It is useful when:

- The query needs most of the table's rows.
- The table is small.
- No suitable index exists.
- Reading the table in order is cheaper than jumping to many separate locations.

Example:

~~~sql
EXPLAIN
SELECT order_id, ordered_on
FROM orders;
~~~

There is no WHERE condition. The query asks for every order, so PostgreSQL may choose a sequential scan.

A sequential scan does not mean that the query is badly written. If nearly every row is required, reading the table once can be more efficient than looking up thousands of individual rows through an index.

A filter can also be applied during a sequential scan:

~~~sql
EXPLAIN
SELECT order_id, ordered_on
FROM orders
WHERE status = 'paid';
~~~

The scan can visit the rows and test the status condition. It outputs only rows that pass the condition.

If the condition matches a large proportion of the table, a sequential scan may still be the cheapest option.

### Index scan: use a lookup structure

An **Index Scan** uses an index to locate candidate table rows.

Think of an index like the alphabetical index at the back of a textbook. Instead of checking every page, you look up a topic and follow the reference to the relevant page.

For example, if §order_id§ is the primary key of ORDERS, PostgreSQL creates a unique index to enforce that key. A query for one order can use that index:

~~~sql
EXPLAIN
SELECT order_id, ordered_on
FROM orders
WHERE order_id = 5001;
~~~

An index scan follows the index to find the matching row location and then retrieves the requested table data as needed.

An index scan is often useful when the query needs only a small fraction of the rows. But if a query needs a large portion of a table, visiting many scattered rows through an index can cost more than reading the table sequentially.

This is why the planner chooses between possible scan methods using its estimates. You should not create an index simply because a query has a WHERE clause.

### Index-only scan: get the requested values from the index

An **Index Only Scan** can return the columns needed by a query from the index itself, without having to fetch each matching table row in the usual way.

For example, suppose an index contains both §order_id§ and §ordered_on§. A query that requests only those columns and filters by an indexed key may be eligible for an index-only scan.

~~~sql
EXPLAIN
SELECT order_id, ordered_on
FROM orders
WHERE order_id = 5001;
~~~

Whether PostgreSQL actually chooses an Index Only Scan depends on the available index, the query, the planner's estimates and the table's visibility information.

PostgreSQL uses a visibility map to help determine whether the index entries are sufficient to establish that the corresponding table rows are visible to the current transaction. If the required visibility information is not available, the plan may still need heap fetches.

The important point is that the phrase “index-only” does not guarantee that the database will never visit the table. In EXPLAIN ANALYZE output, look for §Heap Fetches§ when examining an Index Only Scan.

### Bitmap scan: collect locations before fetching rows

A **Bitmap Index Scan** uses an index to collect the locations of matching rows. A **Bitmap Heap Scan** then visits the table pages containing those rows.

Imagine collecting a list of shelf locations before walking through a warehouse. Instead of jumping back and forth for every item, you group the locations and visit the relevant shelves in a more organised order.

PostgreSQL can use a bitmap scan when an index finds several matching rows and it is helpful to collect their locations before reading the table pages.

A simplified plan shape looks like this:

~~~text
Bitmap Heap Scan on orders
  Recheck Cond: (status = 'pending')
  -> Bitmap Index Scan on orders_status_idx
       Index Cond: (status = 'pending')
~~~

This is a teaching shape. The exact plan text and conditions depend on the actual query and database.

Bitmap scans can also combine information from more than one index. For example, a plan may contain §BitmapAnd§ or §BitmapOr§ when the planner decides to combine candidate row locations from separate index scans.

Do not assume that a bitmap scan is always better than a sequential scan. It is another option the planner evaluates.

### Compare the scan methods

| Scan | Basic idea | Often useful when |
|---|---|---|
| Seq Scan | Read the table's rows. | Many rows are needed, or the table is small. |
| Index Scan | Use an index to locate rows, then fetch table data as required. | A relatively small set of rows is needed. |
| Index Only Scan | Return requested values from the index when visibility information permits. | The index contains the requested columns and heap visits can be avoided. |
| Bitmap Index + Heap Scan | Collect row locations from an index, then fetch relevant table pages. | Several matching rows or combined index conditions make this worthwhile. |

These are general patterns, not fixed rules. A query that is selective on one database may match many rows on another. The planner's choice depends on the data and the available access paths.

## Filters: keep the rows that qualify

A **filter** checks a condition and removes rows that do not satisfy it.

Think of a ticket inspector checking every person in a queue. People who meet the rule continue; those who do not are left out.

For example:

~~~sql
SELECT order_id, status
FROM orders
WHERE status = 'paid';
~~~

A plan might display:

~~~text
Seq Scan on orders
  Filter: (status = 'paid')
~~~

The scan obtains rows and the filter keeps only those whose status is paid.

### Index Condition versus Filter

These two plan details are related but not identical.

- **Index Cond** is a condition used by the index access operation to locate candidate rows.
- **Filter** is a condition checked against rows produced by a plan node. Rows that fail it are not passed upwards.

For example, assume the primary-key index can find the order with ID 5001:

~~~sql
EXPLAIN
SELECT order_id, status
FROM orders
WHERE order_id = 5001
  AND status = 'paid';
~~~

A possible plan shape is:

~~~text
Index Scan using orders_pkey on orders
  Index Cond: (order_id = 5001)
  Filter: (status = 'paid')
~~~

The index condition locates the order by its key. The filter checks whether that order is paid.

The planner might choose a different plan on another dataset, but the distinction is important when you read an actual plan.

With EXPLAIN ANALYZE, PostgreSQL may show §Rows Removed by Filter§. This tells you how many candidate rows were rejected by that filter at the plan node. It can help you understand whether a node is reading or producing more rows than expected.

Filters can appear on scan nodes and other plan nodes. A join may have a join filter, and an upper node may filter or limit rows after lower operations have produced them.

## Joins: combine matching rows

A **join** combines rows from two input sources according to a matching condition.

Imagine two lists at a training centre:

- A list of learners with their learner IDs.
- A list of enrolments with learner IDs and course-run IDs.

To produce a report, the database matches the learner ID in one list with the learner ID in the other. The result contains information from both.

PostgreSQL can choose different join algorithms. The three common join plan types are:

- Nested Loop.
- Hash Join.
- Merge Join.

They all aim to produce the required matching result, but they use different methods.

### Nested Loop Join: compare one row with another input

A **Nested Loop Join** takes a row from one input and looks for matching rows in the other input. It repeats this process for the rows from the first input.

Imagine a receptionist who takes one learner's ID card, searches the enrolment list for that learner, then moves to the next learner and repeats.

A simplified plan shape:

~~~text
Nested Loop
  -> Scan on customers
  -> Index Scan on orders
       Index Cond: (customer_id = customers.customer_id)
~~~

The first input is often called the **outer** input. The second is the **inner** input.

The inner operation is run for each row obtained from the outer input. If the outer input contains very few rows and the inner input can be searched efficiently, this can be a good method.

For example, retrieving the orders for one customer may work well with a nested loop and an index on the orders' customer_id.

A nested loop can become expensive when the outer input contains many rows and the inner operation has to perform a large amount of work repeatedly.

### Hash Join: build a lookup table in memory

A **Hash Join** builds a hash table from one input using the join key. It then reads the other input and looks up matching keys in that hash table.

Imagine placing one list of learner IDs into labelled boxes. Then take each enrolment record and quickly look for its learner ID in the prepared boxes.

A simplified plan shape:

~~~text
Hash Join
  Hash Cond: (orders.customer_id = customers.customer_id)
  -> Seq Scan on orders
  -> Hash
       -> Seq Scan on customers
~~~

The input below the Hash node is used to build the hash table. The other input is scanned and matched against it.

Hash joins are commonly useful for equality joins when the inputs contain enough rows that repeatedly searching one input would be expensive.

The hash table uses memory. If it does not fit comfortably into the available memory for the operation, PostgreSQL may process it in multiple batches, which can involve temporary-file work. This is one reason the size and number of rows matter.

A hash join is not automatically the best join for every large table. The planner considers estimated sizes, available memory, join conditions and other costs.

### Merge Join: walk two sorted inputs together

A **Merge Join** combines two inputs that are ordered on the join keys.

Imagine that two people each have a list of names sorted alphabetically. They can move through both lists together: when the names match, they record the match; when one name comes earlier, they move forward on that side.

A simplified plan shape:

~~~text
Merge Join
  Merge Cond: (orders.customer_id = customers.customer_id)
  -> Sort
       Sort Key: orders.customer_id
       -> Seq Scan on orders
  -> Sort
       Sort Key: customers.customer_id
       -> Seq Scan on customers
~~~

A merge join needs both inputs to be ordered by their join keys. That ordering may already be available through an index, or PostgreSQL may add sort operations.

Merge joins can be useful when the inputs are already sorted or when the cost of sorting them is worthwhile. Sorting large inputs has its own cost, so the planner compares the alternatives.

### Compare the join algorithms

| Join | How it works | A situation where it may suit |
|---|---|---|
| Nested Loop | For each outer row, search the inner input for matches. | A small outer input and an efficient inner lookup. |
| Hash Join | Build a hash table from one input and probe it with the other. | Equality joins across larger inputs where hashing is cost-effective. |
| Merge Join | Walk two inputs ordered by the join key. | Inputs already ordered, or where sorting is worthwhile. |

There is no rule that says nested loop is always slow, hash join is always fast, or merge join is always best. The right choice depends on the amount and distribution of data, available indexes, required ordering, memory and planner estimates.

A different join algorithm should not change the correct result of a query. It changes the way the database finds the matching rows.

## Sorts: arrange rows in order

A **Sort** operator arranges rows according to one or more sort keys.

Think of a teacher arranging exam papers from highest mark to lowest mark. The papers already exist; the sort step changes their order.

For example:

~~~sql
SELECT order_id, ordered_on
FROM orders
ORDER BY ordered_on DESC;
~~~

If the input is not already in the required order, PostgreSQL may add a Sort node.

~~~text
Sort
  Sort Key: ordered_on DESC
  -> Seq Scan on orders
~~~

A sort may be needed for:

- ORDER BY.
- A merge join that requires ordered inputs.
- A grouped operation that uses sorted input.
- Other plan operations that benefit from an ordered stream.

### Can an index remove the need for a sort?

Sometimes. An index can provide rows in an order that matches the query's requested order.

For example, an index on ordered_on may allow the database to retrieve rows in an order that supports an ORDER BY on that column.

But an index does not guarantee that a separate Sort node will disappear. The planner considers which columns are needed, how many rows are expected, the direction and combination of sort keys, and the overall cost.

### Sorting and memory

A sort uses working memory. If the data to be sorted is larger than the memory available for that operation, PostgreSQL may use temporary files to complete the sort.

With EXPLAIN ANALYZE, you may see details such as:

- §Sort Method§.
- Memory used.
- Disk space used when an external sort is required.

A sort that uses disk is not automatically a bug, but it is a useful clue when investigating a large or slow query.

### LIMIT can change the work

Suppose a page displays only the ten newest orders:

~~~sql
SELECT order_id, ordered_on
FROM orders
ORDER BY ordered_on DESC
LIMIT 10;
~~~

The database only needs the first ten rows in the required order. If a suitable ordered path exists, it may avoid sorting every row. Otherwise, it may use a bounded sort strategy that keeps track of the best candidates.

The planner considers the LIMIT when choosing a plan. This is one reason the same query with and without LIMIT may use different operators.

## Aggregates: calculate totals and groups

An **aggregate** calculates a summary from one or more rows.

Everyday examples include:

- COUNT: how many records?
- SUM: what is the total?
- AVG: what is the average?
- MIN: what is the smallest value?
- MAX: what is the largest value?

Consider a shop that wants the number of orders in each status:

~~~sql
SELECT
    status,
    COUNT(*) AS order_count
FROM orders
GROUP BY status;
~~~

The database groups the rows that share a status and calculates a count for each group.

There are different ways to perform aggregation.

### Aggregate without GROUP BY

A query without GROUP BY can calculate one result for the whole input:

~~~sql
SELECT COUNT(*) AS total_orders
FROM orders;
~~~

A plan may show a node named §Aggregate§. The node calculates a result such as a total count or sum.

### HashAggregate: group using a hash table

A **HashAggregate** builds a hash-based structure for the group keys and keeps the aggregate values for each group.

Imagine putting every order into a labelled box according to its status. Each box keeps a running count. When all rows have been processed, the database returns one result for each box.

A simplified plan:

~~~text
HashAggregate
  Group Key: status
  -> Seq Scan on orders
~~~

Hash aggregation can be effective when the number and size of groups can be handled within the memory available for the operation. If the hash state becomes too large, PostgreSQL may use multiple batches and temporary storage.

### GroupAggregate: process rows in group order

A **GroupAggregate** processes rows that are already arranged by the grouping keys. It can finish one group and move to the next as it reads the ordered input.

A simplified plan:

~~~text
GroupAggregate
  Group Key: status
  -> Sort
       Sort Key: status
       -> Seq Scan on orders
~~~

If the input is already ordered appropriately, a separate Sort may not be needed.

The planner chooses between possible aggregation strategies using estimated work and available paths. Do not assume that GROUP BY always produces HashAggregate or always produces GroupAggregate.

### WHERE and HAVING do different jobs

A WHERE condition filters input rows before grouping. A HAVING condition filters groups after aggregation.

For example, show customers with at least five paid orders:

~~~sql
SELECT
    customer_id,
    COUNT(*) AS paid_order_count
FROM orders
WHERE status = 'paid'
GROUP BY customer_id
HAVING COUNT(*) >= 5;
~~~

The WHERE clause removes orders that are not paid before the grouping operation. The HAVING clause keeps only the groups whose count reaches five.

The plan may show a Filter above an aggregate node for the HAVING condition, while a WHERE condition may be applied during a scan or another earlier plan operation.

## Other plan nodes you may meet

The main families above cover a lot of everyday query work. You may also see other nodes:

- **Limit:** stops producing rows after the requested number has been reached.
- **Materialize:** stores an intermediate result so it can be read again without repeating the child operation.
- **Append:** combines rows from multiple child sources, such as partitions.
- **Gather:** collects rows produced by parallel workers.
- **Unique:** removes duplicate rows from an ordered input in certain plans.

Do not try to memorise every possible plan node in this lesson. The important habit is to ask what rows a node receives, what work it performs and what it sends to its parent node.

## Prepare a practice database

The following PostgreSQL script creates a shop dataset large enough to make the scan and join examples more meaningful than a table with only two rows.

Run it in a fresh practice database. If you already created tables called customers, orders or order_lines for Lesson 1, use a separate database or rename the tables before running this script.

~~~sql
CREATE TABLE customers (
    customer_id   bigint PRIMARY KEY,
    customer_name text NOT NULL
);

CREATE TABLE orders (
    order_id    bigint PRIMARY KEY,
    customer_id bigint NOT NULL REFERENCES customers(customer_id),
    ordered_on  date NOT NULL,
    status      text NOT NULL
        CHECK (status IN ('paid', 'pending', 'cancelled'))
);

CREATE TABLE order_lines (
    order_id   bigint NOT NULL REFERENCES orders(order_id),
    line_no    integer NOT NULL,
    item_name  text NOT NULL,
    quantity   integer NOT NULL CHECK (quantity > 0),
    unit_price numeric(10, 2) NOT NULL CHECK (unit_price >= 0),
    PRIMARY KEY (order_id, line_no)
);

INSERT INTO customers (customer_id, customer_name)
SELECT g, 'Customer ' || g
FROM generate_series(1, 1000) AS g;

INSERT INTO orders (order_id, customer_id, ordered_on, status)
SELECT
    g,
    ((g - 1) % 1000) + 1,
    DATE '2026-01-01' + ((g - 1) % 365),
    CASE
        WHEN g % 20 = 0 THEN 'cancelled'
        WHEN g % 4 = 0 THEN 'pending'
        ELSE 'paid'
    END
FROM generate_series(1, 10000) AS g;

INSERT INTO order_lines
    (order_id, line_no, item_name, quantity, unit_price)
SELECT
    o.order_id,
    v.line_no,
    v.item_name,
    v.quantity,
    v.unit_price
FROM orders AS o
CROSS JOIN (
    VALUES
        (1, 'Keyboard', 1, 2400.00::numeric),
        (2, 'Mouse', 2, 650.00::numeric)
) AS v(line_no, item_name, quantity, unit_price);

CREATE INDEX orders_customer_id_idx
    ON orders (customer_id);

CREATE INDEX orders_status_ordered_on_idx
    ON orders (status, ordered_on);

CREATE INDEX order_lines_order_id_idx
    ON order_lines (order_id);

ANALYZE customers;
ANALYZE orders;
ANALYZE order_lines;
~~~

The script creates:

- 1,000 customers.
- 10,000 orders.
- Two order-line records for each order.
- A primary-key index for each table's primary key.
- Additional indexes for the customer, status/date and order-line lookup patterns.
- Updated planner statistics using ANALYZE.

The data is illustrative, not a benchmark. Real query plans depend on the actual database, version, configuration, statistics and data distribution.

## Five EXPLAIN investigations

For each query below, first predict which operators might appear. Then run EXPLAIN in your PostgreSQL practice database and compare your prediction with the plan that PostgreSQL actually chooses.

Do not expect every learner to receive exactly the same plan. The point is to explain the chosen operators, not to force a particular answer.

### Investigation 1: read all orders

~~~sql
EXPLAIN
SELECT order_id, ordered_on
FROM orders;
~~~

Before running it, ask:

- Is there a WHERE condition?
- Does the query need every order?
- Would an index lookup for every order be useful?

A sequential scan is a reasonable choice because the query requests all orders. The planner may choose another path under different conditions, but the key idea is that scanning a whole table can be efficient when most of the table is needed.

### Investigation 2: find one order

~~~sql
EXPLAIN
SELECT order_id, ordered_on, status
FROM orders
WHERE order_id = 5001;
~~~

Predict whether the primary-key index could help.

For one matching order, an Index Scan is plausible. A small table, unusual statistics or different costs can still lead the planner to another strategy.

Now compare it with:

~~~sql
EXPLAIN
SELECT order_id
FROM orders
WHERE order_id = 5001;
~~~

The second query needs fewer columns. Depending on the index and visibility information, PostgreSQL may be able to use an Index Only Scan.

### Investigation 3: filter by status and date

~~~sql
EXPLAIN
SELECT order_id, ordered_on
FROM orders
WHERE status = 'cancelled'
  AND ordered_on >= DATE '2026-06-01';
~~~

The table has an index on (status, ordered_on). Predict whether the database may use that index.

It may choose an Index Scan or a Bitmap Scan. It may also choose a sequential scan if its estimated cost is lower. The presence of an index is not a command to use it.

Look for the difference between Index Cond and Filter if both appear.

### Investigation 4: join orders to customers and order lines

~~~sql
EXPLAIN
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

This query asks for a very small part of the dataset: one order, its customer and its lines.

A nested-loop plan with index lookups is a plausible choice. The planner can identify one order, look up its customer, and find the order's line items.

Now consider a report that requests order information for a large part of the database. A Hash Join or Merge Join may be more attractive, depending on the data and available ordering.

The join algorithm is selected by the planner; the JOIN keyword does not instruct PostgreSQL to use a particular algorithm.

### Investigation 5: group and sort order totals

~~~sql
EXPLAIN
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

Predict the major tasks:

1. Find paid orders.
2. Match each order with its order lines.
3. Calculate each line's contribution.
4. Group the contributions by customer.
5. Sort the totals from highest to lowest.
6. Return only the first ten groups.

The plan may include a scan, a join, a HashAggregate or GroupAggregate, a Sort and a Limit. The planner may choose other combinations depending on the database.

The Sort is based on the calculated total. An index on the original table cannot necessarily provide the order of a value that is calculated by summing several rows.

## Read a plan as a sequence of jobs

Suppose a plan contains:

~~~text
Limit
  -> Sort
       Sort Key: customer_total DESC
       -> HashAggregate
            Group Key: customer_id
            -> Hash Join
                 Hash Cond: (order_lines.order_id = orders.order_id)
                 -> Seq Scan on order_lines
                 -> Hash
                      -> Seq Scan on orders
                           Filter: (status = 'paid')
~~~

This is an illustrative teaching plan, not promised output from the practice database.

Read it by asking what each node does:

- The lower scans obtain orders and order-line rows.
- The Filter keeps paid orders.
- The Hash node prepares one input for matching.
- The Hash Join combines matching order and order-line rows.
- The HashAggregate groups the combined rows by customer and calculates totals.
- The Sort arranges those totals in descending order.
- The Limit returns only the first ten rows.

The top of the tree shows the final operation. Its children provide the rows it needs.

In Lesson 3, you will learn to interpret the plan's estimated rows, costs, actual rows, loops and buffer details. For now, concentrate on identifying the operator and explaining its job.

## What should you not conclude from an operator name?

An operator name is a clue, not a performance verdict.

- A Seq Scan may be exactly right when most rows are required.
- An Index Scan may be costly if it fetches many scattered rows.
- A Nested Loop may be excellent for a small outer input and a fast inner lookup.
- A Hash Join may use substantial memory when its build input is large.
- A Merge Join may pay for sorting both inputs if they are not already ordered.
- A Sort may be small and harmless, or it may use temporary disk space.
- A HashAggregate may use more memory than expected if the number of groups is underestimated.

You must consider the number of rows entering a node, the number leaving it, the work performed and the rest of the plan.

A slow query may also be slow because it returns a very large result to the application, waits for locks, or performs work outside the part of the plan you are examining. Plan operators are important, but they are not the entire story of application response time.

## Practical exercise: predict before you inspect

Use the five EXPLAIN investigations from the practice database.

For each one:

1. Write down the scan method you expect.
2. Predict whether a filter will be applied.
3. Identify whether the query requires a join.
4. Predict the possible join algorithm.
5. Decide whether a sort or aggregate is required.
6. Run EXPLAIN and record the actual plan node names.
7. Explain why the chosen plan is reasonable for this query and dataset.
8. Record one reason the plan might change if the table grows or the data distribution changes.

Then answer these questions without reading the guidance:

9. Why is a sequential scan not automatically bad?
10. What is the difference between an Index Cond and a Filter?
11. When might a nested-loop join be a good choice?
12. What does a hash join build before probing for matches?
13. Why does a merge join need ordered inputs?
14. How can an index sometimes remove the need for an explicit Sort?
15. What is the difference between HashAggregate and GroupAggregate?

### Answer guidance

1. The first query requests every order, so a Seq Scan is a sensible prediction.
2. The second query searches for one primary-key value. An Index Scan is plausible. The version returning only order_id might be eligible for an Index Only Scan.
3. The third query has two conditions on the indexed status/date columns. An index or bitmap-based plan may be chosen, but a sequential scan is still possible if its estimated cost is lower.
4. The fourth query returns one order and a small set of related rows. A Nested Loop with index lookups is plausible.
5. The fifth query needs a join, grouping, calculated totals, descending ordering and a limit. It may use scans, a join, an aggregate, a sort and a limit.
6. Record the node names from your own EXPLAIN result; plan details are database-dependent.
7. Explain whether the selected scan and join methods fit the expected amount of data and the available indexes.
8. Table size, data distribution, statistics, indexes, configuration and PostgreSQL version can all affect plan choice.
9. A sequential scan can be efficient when the query needs many rows or when the table is small.
10. Index Cond is used by the index operation to locate candidate rows. Filter checks rows produced by a node and rejects those that do not qualify.
11. A nested loop can be effective when the outer input is small and the inner side can find matches efficiently.
12. It builds an in-memory hash table using one input and probes it with rows from the other input.
13. It compares two ordered streams using their join keys.
14. If the index provides the ordering required by the query, PostgreSQL may use that path without adding a separate Sort node.
15. HashAggregate groups using a hash-based structure; GroupAggregate processes rows in grouping-key order.

There may be more than one reasonable prediction. The explanation matters more than guessing a node name perfectly.

## Common mistakes

- **Calling every Seq Scan slow.** It may be the cheapest way to read most of a table.
- **Assuming an index must be used because it exists.** The planner compares the estimated cost of available paths.
- **Thinking an index scan always avoids table access.** A normal Index Scan may fetch table rows; only an eligible Index Only Scan may avoid many heap visits.
- **Confusing Bitmap Index Scan and Bitmap Heap Scan.** One finds candidate row locations; the other fetches the relevant table pages.
- **Treating Filter and Index Cond as identical.** They operate at different parts of the row-access process.
- **Believing Nested Loop is always inefficient.** It can be a good choice with a small outer input and efficient inner lookups.
- **Believing Hash Join always wins on large tables.** Memory use, row counts, join conditions and alternatives matter.
- **Forgetting that Merge Join needs sorted inputs.** Sorting can add cost unless useful ordering already exists.
- **Assuming ORDER BY always creates a Sort node.** An index or earlier plan node may already provide the required order.
- **Assuming GROUP BY always uses HashAggregate.** PostgreSQL can choose a sorted aggregation strategy as well.
- **Confusing WHERE with HAVING.** WHERE filters input rows; HAVING filters groups after aggregation.
- **Assuming an operator name alone identifies the slowest part.** You need row counts, estimates, loops, buffers and timing.
- **Expecting your EXPLAIN output to exactly match a textbook.** Plans change with data, statistics, configuration and software versions.
- **Forcing a plan type as the first tuning step.** Understand why the planner chose a plan before changing planner settings.

## Summary

A query plan is built from operators that each perform a particular task.

Scan nodes obtain rows through sequential, index, index-only or bitmap access. Filters remove rows that do not satisfy a condition. Join nodes combine related rows using nested loops, hashing or sorted inputs. Sort nodes arrange rows when a required order is not already available. Aggregate nodes calculate totals and group results.

The planner chooses among these operators based on the query, data, statistics, indexes and estimated costs. No operator name is automatically good or bad.

The five EXPLAIN investigations showed how one query can need only a scan, another can use a lookup, a join can combine related tables, and an aggregate report can need several operators working together.

You now know the basic jobs performed by the main plan operators. In the next lesson, **Reading Query Plans**, you will learn how to read the tree carefully, compare estimated and actual row counts, interpret cost, loops and buffers, and spot the parts of a plan that deserve attention.

## Key terminology

- **Plan operator / plan node:** A step in an execution plan that performs a particular task.
- **Scan:** A plan operation that obtains rows from a table or index.
- **Sequential Scan:** Reads rows through the table's storage structure.
- **Index Scan:** Uses an index to locate rows and retrieves table data as required.
- **Index Only Scan:** Returns requested values from an index when the index and visibility information allow it.
- **Bitmap Index Scan:** Collects candidate row locations using an index.
- **Bitmap Heap Scan:** Fetches table pages containing rows selected by a bitmap.
- **Filter:** A condition that removes rows that do not qualify.
- **Index Cond:** A condition applied by an index access operation to find candidate rows.
- **Join:** An operation that combines rows from two inputs according to a match condition.
- **Nested Loop Join:** Repeatedly searches the inner input for matches to rows from the outer input.
- **Hash Join:** Builds a hash table from one input and probes it with rows from the other input.
- **Merge Join:** Combines inputs ordered by the join keys.
- **Sort:** An operation that arranges rows by one or more sort keys.
- **Aggregate:** An operation that calculates a summary such as COUNT or SUM.
- **HashAggregate:** Groups rows using a hash-based structure.
- **GroupAggregate:** Processes input rows arranged by grouping keys.
- **Limit:** Stops output after the requested number of rows has been produced.
- **Plan tree:** The hierarchy of plan nodes whose child outputs feed higher-level nodes.
- **Outer input:** The first input of a nested-loop join.
- **Inner input:** The input searched or processed for each outer row in a nested-loop join.

## Knowledge assessment

1. What is a plan operator?
2. Why are scan nodes usually found near the bottom of a plan tree?
3. What is the purpose of a sequential scan?
4. How does an Index Scan locate a row?
5. What extra condition helps an Index Only Scan avoid ordinary heap fetches?
6. What is the difference between Bitmap Index Scan and Bitmap Heap Scan?
7. What does a Filter do?
8. What does Index Cond tell you?
9. Explain how a Nested Loop Join works.
10. What is built during the build phase of a Hash Join?
11. Why must a Merge Join receive ordered inputs?
12. How can an index sometimes satisfy ORDER BY without a Sort node?
13. What is the difference between HashAggregate and GroupAggregate?
14. What is the difference between WHERE and HAVING?
15. Why is it incorrect to call every Index Scan good and every Seq Scan bad?

## Further reading

1. PostgreSQL Documentation — Using EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html
2. PostgreSQL Documentation — EXPLAIN command and plan information: https://www.postgresql.org/docs/current/sql-explain.html
3. PostgreSQL Documentation — Query Planning configuration: https://www.postgresql.org/docs/current/runtime-config-query.html
4. PostgreSQL Documentation — Indexes and ORDER BY: https://www.postgresql.org/docs/current/indexes-ordering.html
5. PostgreSQL Documentation — Index-only scans: https://www.postgresql.org/docs/current/indexes-index-only-scans.html
6. Silberschatz, Korth and Sudarshan — Database System Concepts, query processing and query optimisation.
