---
lesson_id: DBMS-CH05-L01
title: "How a Query Gets Executed"
chapter_id: DBMS-CH05
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 70
order: 1
tags: [dbms, query-processing, query-parser, query-planner, query-optimizer, query-execution, postgresql, explain]
---

# How a Query Gets Executed

## Why this matters

You have learned how to design tables and protect the relationships between their rows. You can now write SQL to add, change and retrieve information. But one important question remains:

**What happens inside the database after you press Run?**

Imagine that you ask a restaurant for a meal. You tell the waiter what you want, but you do not tell the kitchen which shelf to use, which cook should prepare each part, or in what order the work should happen. The restaurant turns your request into a practical sequence of tasks.

A database works in a similar way. You write a SQL statement describing the result you need. The database checks the request, decides how to get the data, carries out the chosen work and sends the result back.

This process is called **query processing**.

A database does not normally execute a SELECT statement by reading the SQL text from left to right as though it were a simple list of programming instructions. SQL is a declarative language: you describe *what* data you want, while the database engine decides *how* to retrieve it.

In this lesson, we will follow a query through the stages used by PostgreSQL:

1. The application connects and sends the SQL statement.
2. The parser checks the statement's structure and builds an internal representation.
3. The rewrite system applies applicable rules, including expanding ordinary views.
4. The planner or optimizer chooses an execution plan.
5. The executor carries out that plan, uses the storage system and returns rows to the application.

Other database products have their own internal architectures and terminology. The exact stages can differ, but parsing, planning and executing are useful ideas for understanding relational database systems.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain query processing in plain language.
- Distinguish declarative SQL from the physical steps used to execute it.
- Describe the roles of the parser, rewrite system, planner/optimizer and executor.
- Explain why the same SQL query can have different execution plans.
- Distinguish an execution plan from the query's final result.
- Identify where syntax errors, name/type errors and execution problems can occur.
- Use PostgreSQL EXPLAIN to request an execution plan.
- Explain the difference between EXPLAIN and EXPLAIN ANALYZE.

## Prerequisites

You should already know:

- What tables, rows and columns are.
- How SELECT, WHERE, JOIN, GROUP BY and ORDER BY are used.
- What primary keys and foreign keys do.
- Why indexes can help some searches.
- The difference between a normalised source table and a materialized summary.

You do not need to know how to write an execution plan yet. The next lessons will introduce scans, joins, sorts and the way to read plan output.

## The big idea: SQL describes the result, not the route

Consider this request:

~~~sql
SELECT customer_name
FROM customers
WHERE city = 'Srinagar';
~~~

You are asking the database to return the names of customers whose city is Srinagar.

You have not told the database:

- Whether to read every row in the table.
- Whether to use an index.
- Which physical page to read first.
- Whether the rows are already in a useful order.
- How many rows it should expect to find.

The database chooses a method based on the available information, such as the table structure, indexes and statistics about the data.

This is a central difference between SQL and a step-by-step programming language.

| Declarative SQL | Step-by-step program |
|---|---|
| Describes the result that is required. | Describes the instructions to perform. |
| The database chooses a suitable execution strategy. | The programmer generally writes the control flow. |
| The same query can use different plans on different data or systems. | The written instructions usually remain the same unless the program changes. |

The database's chosen route is called an **execution plan** or **query plan**. It is the set of operations the engine intends to perform to produce the requested result.

A useful analogy is a map application. You enter a destination. The application decides which roads to use based on road layout, traffic information and its routing rules. You asked for the destination, not a particular sequence of turns. A database planner makes a similar choice for retrieving rows.

## The stages of query processing

The following diagram shows the PostgreSQL query path from a client request to the returned rows.

![A PostgreSQL query execution pipeline showing the client sending SQL to the server, followed by parser, rewrite system, planner and executor, which accesses data and returns rows to the client.](./01-query-execution-pipeline.svg)

### Connection and request

First, an application needs a connection to the database server. The application might be:

- A web application.
- A desktop database tool.
- A Python script.
- A reporting system.
- A command-line SQL client.

The application sends the SQL statement to the server and waits for the response.

For example, when you run a query in a database client, the client sends the request over its database connection. The server processes it and sends back the result or an error.

A connection is not the same thing as a query plan. A connection provides the communication path; the database still has to understand and execute each statement.

### Parsing: is the SQL written correctly?

The **parser** is the part of the database that checks the structure of the submitted SQL and builds an internal representation.

Think of a parser as a language examiner. It checks whether the words and sentence structure follow the language's grammar.

Consider this statement:

~~~sql
SELECT customer_name
FROM customers
WHERE city = 'Srinagar';
~~~

The parser recognises pieces of the statement, such as:

- SELECT
- customer_name
- FROM
- customers
- WHERE
- city
- =
- 'Srinagar'

These pieces are called **tokens**. The parser checks how the tokens fit together according to SQL grammar and builds a structured representation, often described as a parse tree or query tree.

The parser is not searching the customer table for Srinagar. It is first working with the structure of the SQL statement.

A syntax error can stop processing here. For example:

~~~sql
SELEC customer_name
FROM customers;
~~~

The keyword SELECT has been misspelled. PostgreSQL cannot parse the statement as valid SQL.

A useful distinction:

- Syntax asks: “Is this statement written in a valid structure?”
- Meaning asks: “Do the objects and expressions in this statement make sense in this database?”

The next analysis and transformation work resolves names and types against the database's metadata. PostgreSQL documentation describes the parser stage and its transformation process as part of this early processing.

### Semantic analysis: do the names and types make sense?

A statement can be grammatically valid but still refer to something that does not exist.

For example:

~~~sql
SELECT customer_nam
FROM customers;
~~~

This follows the general shape of a SELECT statement. But suppose the column is named customer_name, not customer_nam. The database cannot resolve the requested column.

During analysis and transformation, PostgreSQL uses information about database objects to resolve table and column names, expressions and data types. It constructs a more meaningful internal query representation.

Other problems that may be discovered include:

- A table name that does not exist in the current search path.
- A column that is not part of the referenced table.
- An expression whose data types cannot be combined as requested.
- A function name or function call that cannot be resolved.

The exact point at which different checks occur depends on the statement and the database engine. For example, permissions and data-dependent constraint checks are not the same as checking SQL grammar.

| Check | Example question |
|---|---|
| Syntax | Did you write SELECT and FROM in a valid form? |
| Name resolution | Does the requested table and column exist? |
| Type resolution | Can the values and operators be used together? |

### Rewrite: transform the query where rules apply

After the parser has produced an internal query representation, PostgreSQL's **rewrite system** checks whether applicable rewrite rules should transform it.

Think of this as a form being redirected to the correct department. The request still represents the same intended task, but the database may expand or transform it according to stored rules.

One important example is an ordinary **view**.

A view is a saved query that behaves like a virtual table. Its definition stores the query, not a separate physical copy of all the result rows.

Suppose the database has a view:

~~~sql
CREATE VIEW paid_orders AS
SELECT order_id, customer_id, placed_on
FROM orders
WHERE status = 'paid';
~~~

An application can query the view as if it were a table:

~~~sql
SELECT order_id, customer_id
FROM paid_orders;
~~~

PostgreSQL's rewrite system expands the view reference using the view's defining query. The planner can then build a plan for the resulting query over the underlying table.

This is why a normal view does not automatically make a query faster: the view is normally a saved query definition. It does not, by itself, store a pre-computed result. A materialized view is different; it stores the result and must be refreshed.

Not every statement needs a visible rewrite. If no applicable rewrite rule changes a statement, the query proceeds without a meaningful transformation at this stage.

### Planning and optimisation: choose a route

The **planner**, also called the **optimizer**, decides how the database should carry out the query.

This is one of the most important stages for performance.

The planner considers possible legal ways to retrieve and combine the required rows. Depending on the query, its choices may include:

- Reading a table from beginning to end with a sequential scan.
- Using an index to find selected rows.
- Choosing which table to read first in a multi-table join.
- Choosing a join algorithm.
- Deciding whether and how to sort rows.
- Choosing how to perform grouping or aggregation.

You will study these operators in detail in the next lesson. For now, remember that they are possible building blocks in the route the planner selects.

#### The planner uses estimates

The planner does not normally run every possible plan to discover the actual fastest one. It estimates the work using information such as:

- Table and index size.
- Statistics about the distribution of column values.
- Estimated number of matching rows.
- Available indexes.
- Estimated work for scans, joins, sorts and other operations.
- Configuration and other planning conditions.

For example, if a table contains only a small number of rows, reading the whole table can be cheaper than looking up an index and then fetching the matching rows. If a table is very large and a condition selects only a few rows, an index may be a better option.

The cheapest plan according to the planner's cost model is not a guarantee that it will be the fastest plan in every real situation. Costs are estimates, not stopwatch measurements.

This distinction matters:

- **Estimated cost:** the planner's prediction using its cost model.
- **Actual execution time:** the time observed when the query runs.

An old or inaccurate statistics picture can lead the planner to make a poor estimate. PostgreSQL maintains table statistics to help planning; its documentation explains that those statistics should be up to date for the planner to make informed decisions.

#### Why the same query can use another plan

The SQL text can stay exactly the same while the selected plan changes.

That can happen when:

- The table grows from hundreds of rows to millions.
- The distribution of values changes.
- An index is created or removed.
- Statistics are refreshed.
- The database version or configuration changes.
- A parameter value changes the expected number of matching rows.

The query describes the required result. The plan is the engine's current strategy for producing it.

### Execution: carry out the chosen plan

Once planning is complete, the **executor** carries out the selected plan.

Think of the planner as drawing the route and the executor as following it.

The executor works through the plan's operations. It may:

- Ask the storage system to read table or index data.
- Retrieve pages through the database's buffer-management system.
- Apply filters.
- Combine rows from different tables.
- Sort rows.
- Calculate aggregates.
- Produce the requested output columns.

The storage system and buffer manager help the executor access data. The executor does not simply fetch one entire table into application memory before doing anything else. It uses the operations and data-access methods represented in the plan.

The next lesson explains the main operators, including scans, joins and sorts. In this lesson, you only need to understand that the executor carries out the plan the planner selected.

When rows are produced, PostgreSQL sends the results back through the client/server connection. The application or SQL client displays them, processes them or passes them to another part of the program.

## Follow one complete query

Now let us see the stages working together in a small shop database.

The database contains:

- CUSTOMERS: who placed an order.
- ORDERS: the order header and its date/status.
- ORDER_LINES: the products and quantities included in each order.

The following script creates a small practice dataset. Run it in a fresh PostgreSQL practice database.

~~~sql
CREATE TABLE customers (
    customer_id   bigint PRIMARY KEY,
    customer_name text NOT NULL
);

CREATE TABLE orders (
    order_id    bigint PRIMARY KEY,
    customer_id bigint NOT NULL REFERENCES customers(customer_id),
    placed_on   date NOT NULL,
    status      text NOT NULL
        CHECK (status IN ('pending', 'paid', 'cancelled'))
);

CREATE TABLE order_lines (
    order_id   bigint NOT NULL REFERENCES orders(order_id),
    line_no    integer NOT NULL,
    item_name  text NOT NULL,
    quantity   integer NOT NULL CHECK (quantity > 0),
    unit_price numeric(10, 2) NOT NULL CHECK (unit_price >= 0),
    PRIMARY KEY (order_id, line_no)
);

INSERT INTO customers VALUES
    (1, 'Amina Khan'),
    (2, 'Bilal Ahmad');

INSERT INTO orders VALUES
    (1001, 1, DATE '2026-01-10', 'paid'),
    (1002, 2, DATE '2026-01-11', 'pending'),
    (1003, 2, DATE '2026-01-15', 'paid');

INSERT INTO order_lines VALUES
    (1001, 1, 'Keyboard', 1, 2400.00),
    (1001, 2, 'Mouse', 1, 650.00),
    (1002, 1, 'Laptop stand', 1, 900.00),
    (1003, 1, 'Mouse', 2, 600.00);
~~~

The shop wants a report showing each paid order, the customer and the total order value.

~~~sql
SELECT
    c.customer_name,
    o.order_id,
    o.placed_on,
    SUM(ol.quantity * ol.unit_price) AS order_total
FROM orders AS o
JOIN customers AS c
    ON c.customer_id = o.customer_id
JOIN order_lines AS ol
    ON ol.order_id = o.order_id
WHERE o.status = 'paid'
  AND o.placed_on >= DATE '2026-01-01'
GROUP BY
    c.customer_id,
    c.customer_name,
    o.order_id,
    o.placed_on
ORDER BY order_total DESC;
~~~

The expected result for this sample is:

| customer_name | order_id | placed_on | order_total |
|---|---:|---|---:|
| Amina Khan | 1001 | 2026-01-10 | 3050.00 |
| Bilal Ahmad | 1003 | 2026-01-15 | 1200.00 |

The pending order 1002 is excluded by the WHERE condition.

### What happens to the query?

**Connection and request**

The SQL client sends the statement to PostgreSQL and waits for a result.

**Parser**

The parser checks the SQL structure and builds an internal representation. It recognises SELECT, the two JOIN clauses, WHERE, GROUP BY and ORDER BY.

**Analysis and name resolution**

The database resolves the names orders, customers, order_lines, customer_name, order_id, placed_on, quantity and unit_price. It checks that the expressions and types are suitable for the requested operations.

**Rewrite**

There are no views or special rewrite rules in this example, so there may be no important transformation at this stage.

**Planner/optimizer**

The planner considers how to read the three tables and combine their rows. It estimates how many rows will match the paid/date filter, selects join strategies and plans the grouping and ordering operations.

**Executor**

The executor carries out the selected operations. It reads the relevant records, combines the matching order and customer rows with order-line rows, excludes pending orders, calculates each order total, and orders the output.

**Return**

The result rows are sent back to the SQL client, which displays the two rows shown above.

Notice what happened: you wrote one statement describing the report. PostgreSQL chose the actual operations used to produce it.

## A query is not the same as its execution plan

These terms are related, but they mean different things:

| Term | Meaning |
|---|---|
| SQL query | The statement written by the user or application. |
| Parse tree/query representation | An internal structure created as the statement is understood. |
| Rewritten query | The query representation after applicable rewrite rules have been applied. |
| Execution plan | The operations selected by the planner to produce the result. |
| Execution | The act of carrying out the plan. |
| Query result | The rows or command status returned to the client. |

A single SQL statement can have several possible execution plans. The planner chooses one based on estimates and current database conditions.

Do not confuse the order of SQL clauses in the text with the physical order of operations. The order in which you write SELECT, FROM, WHERE, GROUP BY and ORDER BY is part of SQL syntax. The chosen plan is a separate internal representation of how the work will be performed.

## See the plan with EXPLAIN

PostgreSQL provides a command called **EXPLAIN**. It asks the planner to show the execution plan selected for a statement.

Try this with the shop query:

~~~sql
EXPLAIN
SELECT
    c.customer_name,
    o.order_id,
    o.placed_on,
    SUM(ol.quantity * ol.unit_price) AS order_total
FROM orders AS o
JOIN customers AS c
    ON c.customer_id = o.customer_id
JOIN order_lines AS ol
    ON ol.order_id = o.order_id
WHERE o.status = 'paid'
  AND o.placed_on >= DATE '2026-01-01'
GROUP BY
    c.customer_id,
    c.customer_name,
    o.order_id,
    o.placed_on
ORDER BY order_total DESC;
~~~

The output is a plan tree. Depending on the data, indexes, statistics, PostgreSQL version and configuration, the exact plan can vary.

You may see operation names such as:

- Seq Scan — read a table sequentially.
- Index Scan — use an index to locate rows and fetch table data.
- Nested Loop — combine rows by repeatedly looking for matching rows.
- Hash Join — use a hash table to match rows from two inputs.
- HashAggregate — calculate grouped results using a hash-based structure.
- Sort — arrange rows in the required order.

These are examples of plan-node names, not a promise that every plan will contain them. The next lesson explains the main operators and why the planner chooses them.

### EXPLAIN versus EXPLAIN ANALYZE

There is an important difference:

- EXPLAIN displays the plan selected by the planner. It does not normally execute the SELECT statement.
- EXPLAIN ANALYZE actually runs the statement and adds observed execution statistics, such as actual row counts and timing.

For example:

~~~sql
EXPLAIN ANALYZE
SELECT *
FROM orders
WHERE status = 'paid';
~~~

Use EXPLAIN ANALYZE carefully. It executes the statement. For a SELECT, it runs the read query. For an INSERT, UPDATE, DELETE or another statement with side effects, the changes happen unless you protect the test.

PostgreSQL documents a transaction-and-rollback approach for testing modifying statements:

~~~sql
BEGIN;

EXPLAIN ANALYZE
UPDATE orders
SET status = 'pending'
WHERE order_id = 1001;

ROLLBACK;
~~~

A rollback reverses the transactional database changes in this example, but it should not be treated as a universal undo button for external side effects such as actions performed by external programs or non-transactional operations.

For now, use EXPLAIN on the shop SELECT to see the plan without executing the query for analysis. Later in this chapter you will learn how to read the plan and compare its estimates with actual execution.

## Where can a query fail?

Different problems can be detected at different points.

| Problem | Example | What it tells you |
|---|---|---|
| Syntax error | SELEC instead of SELECT | The statement does not follow SQL grammar. |
| Name-resolution error | Requesting a column that does not exist | The statement refers to an unknown object or name. |
| Type or expression error | Comparing incompatible values | The requested expression cannot be resolved as written. |
| Permission error | The connected user cannot read a table | The user is not allowed to perform the requested operation. |
| Execution-time problem | A constraint violation or unavailable resource | The statement reached execution but could not complete successfully. |

Not every error belongs to one universal stage across all database products. The table is a learning guide, not a complete specification of PostgreSQL's internal error-handling code.

## Important points to remember

- SQL is declarative: it describes the required result, not a physical route.
- The parser checks structure and builds an internal representation.
- Early analysis resolves database names and expression types.
- PostgreSQL's rewrite system can expand views and apply applicable rules.
- The planner/optimizer chooses a plan using estimates and available information.
- The executor carries out the plan and uses the storage system to retrieve and process rows.
- The result is returned to the application through the connection.
- EXPLAIN shows a plan; EXPLAIN ANALYZE executes the statement and reports observed statistics.

The key idea is simple: **you write the request; the database works out the route.**

## Practical exercise: trace a query

Use the shop database from the worked example.

Consider this query:

~~~sql
SELECT
    customer_id,
    COUNT(*) AS paid_order_count
FROM orders
WHERE status = 'paid'
GROUP BY customer_id;
~~~

Complete these tasks before reading the answer guidance:

1. Explain in one sentence what result the query requests.
2. Identify three tokens or SQL keywords that the parser recognises.
3. Name the table and columns that must be resolved.
4. Explain whether an ordinary view rewrite is required by this statement.
5. Give two possible ways the planner might read the orders table.
6. Explain why the planner might choose a different plan if the orders table grows considerably.
7. Describe what the executor must do to produce the result.
8. State what the client receives.
9. Write the EXPLAIN statement that asks PostgreSQL to show the plan without running the SELECT for analysis.
10. Explain why EXPLAIN ANALYZE is different.

### Answer guidance

1. The query returns one row per customer ID represented among paid orders, with the count of that customer's paid orders.
2. Examples include SELECT, FROM, WHERE, GROUP BY and COUNT.
3. The database must resolve the orders table and its customer_id and status columns, as well as the COUNT aggregate.
4. No view is referenced, so the example does not need a view expansion.
5. It might use a sequential scan or an index scan, depending on available indexes and estimates.
6. The relative costs can change as the table size and data distribution change. A scan that was suitable for a tiny table may not be suitable for a very large table.
7. The executor reads rows using the chosen plan, filters for paid orders, groups by customer_id and calculates the count.
8. The client receives the resulting rows or an error if the statement cannot be completed.
9. EXPLAIN SELECT customer_id, COUNT(*) AS paid_order_count FROM orders WHERE status = 'paid' GROUP BY customer_id;
10. EXPLAIN ANALYZE executes the statement and reports actual execution information; EXPLAIN alone asks for the selected plan without running the SELECT for analysis.

## Common mistakes

- **Thinking SQL runs from top to bottom exactly as written.** The query is declarative; the engine chooses a physical plan.
- **Confusing syntax with meaning.** A statement can be grammatically valid but use an unknown column.
- **Thinking the parser chooses an index.** The planner chooses access paths and other plan operations.
- **Thinking the rewrite system is the same as the optimizer.** Rewriting applies applicable query transformations; planning chooses how to execute the transformed query.
- **Assuming every query is rewritten.** Some queries pass through without a meaningful rewrite.
- **Assuming the planner measures every possible plan by running it.** It uses estimates and a cost model to choose a plan.
- **Treating estimated cost as milliseconds.** PostgreSQL cost values are model units, not wall-clock time.
- **Assuming the same SQL must always use the same plan.** Data size, statistics, indexes and settings can change the selected plan.
- **Thinking the executor decides the business meaning of the query.** It carries out the plan selected for the already-understood statement.
- **Assuming a normal view stores its result rows.** A normal view is a saved query definition; a materialized view stores a result.
- **Using EXPLAIN ANALYZE on a data-changing statement without considering side effects.** It executes the statement.
- **Assuming a plan is the result.** A plan describes the route; execution produces the returned rows.

## Summary

Query processing is the work a database performs after an application sends a SQL statement.

In PostgreSQL, a connection delivers the request to the server. The parser checks the statement and builds an internal representation. Analysis resolves names and types. The rewrite system applies applicable rules, such as expanding an ordinary view. The planner or optimizer selects an execution plan using information and cost estimates. The executor carries out that plan, uses the storage system and returns the result to the client.

SQL describes the required result, not the physical route. This is why the same statement can use different plans when the data, statistics, indexes or configuration change.

You have now followed one query through the engine. In the next lesson, **The Operators That Do the Work**, you will learn the building blocks that appear in execution plans: scans, joins, filters, sorts and aggregates.

## Key terminology

- **Query processing:** The stages a database follows to understand, plan and execute a query.
- **Declarative language:** A language in which you describe the result or condition you want rather than specifying every physical step.
- **Parser:** The component that checks SQL grammar and builds an internal representation.
- **Token:** A meaningful unit of SQL text, such as a keyword, identifier, operator or literal.
- **Parse tree / query tree:** A structured internal representation of a SQL statement.
- **Semantic analysis:** Resolving database names, expressions and data types so the statement has meaning in the current database.
- **Rewrite system:** A component that applies applicable rules to transform an internal query representation.
- **View:** A named query definition that behaves like a virtual table.
- **Planner / optimizer:** The component that evaluates possible strategies and chooses an execution plan using estimates.
- **Execution plan:** The operations selected to produce the requested result.
- **Cost estimate:** A model-based estimate used by the planner to compare possible plans.
- **Executor:** The component that carries out the selected plan.
- **Plan node:** One operation in an execution plan, such as a scan, join, sort or aggregate.
- **EXPLAIN:** A PostgreSQL command that displays the selected execution plan.
- **EXPLAIN ANALYZE:** A PostgreSQL command that executes the statement and reports observed execution information in addition to the plan.

## Knowledge assessment

1. What is query processing?
2. Why is SQL described as a declarative language?
3. What is the main job of the parser?
4. What is a token? Give two examples from SQL.
5. How is a syntax error different from a name-resolution error?
6. What happens during semantic analysis and transformation?
7. What is the role of PostgreSQL's rewrite system?
8. How can querying an ordinary view involve query rewriting?
9. What is the planner or optimizer responsible for?
10. Name four kinds of information that can influence a plan choice.
11. Why is estimated cost not the same as actual runtime?
12. What is the executor's responsibility?
13. Why can the same SQL statement receive a different execution plan at another time?
14. What does EXPLAIN show?
15. Why should EXPLAIN ANALYZE be used carefully with data-changing statements?

## Further reading

1. PostgreSQL Documentation — The Path of a Query: https://www.postgresql.org/docs/current/query-path.html
2. PostgreSQL Documentation — Overview of PostgreSQL Internals: https://www.postgresql.org/docs/current/overview.html
3. PostgreSQL Documentation — EXPLAIN: https://www.postgresql.org/docs/current/sql-explain.html
4. PostgreSQL Documentation — Planner Statistics: https://www.postgresql.org/docs/current/planner-stats.html
5. Silberschatz, Korth and Sudarshan — Database System Concepts, query processing and query optimisation.
