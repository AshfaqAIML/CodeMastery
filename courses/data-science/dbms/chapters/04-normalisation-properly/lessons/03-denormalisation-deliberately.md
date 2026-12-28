---
lesson_id: DBMS-CH04-L03
title: "Denormalisation, Deliberately"
chapter_id: DBMS-CH04
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 70
order: 3
tags: [dbms, normalisation, denormalisation, query-performance, materialized-views, data-integrity, postgres]
---

# Denormalisation, Deliberately

## Why this matters

In the previous lesson, you took a wide enrolment table and organised it into related tables: LEARNERS, COURSES, INSTRUCTORS, COURSE_RUNS and ENROLMENTS. Each table became responsible for a clear set of facts. That reduced harmful repetition and made updates easier to control.

But a practical question remains.

Imagine that a shop's dashboard shows the total sales for every day. To answer the same question, the database may need to join orders to order lines, multiply quantities by sale prices and add the results together. If thousands of managers request that report throughout the day, repeating the same calculation may become expensive.

Could the database store the calculated daily total so that the dashboard can read it directly?

Yes. This is one reason teams sometimes choose **denormalisation**.

Denormalisation means deliberately storing selected duplicate or pre-calculated information so that a common read can be answered more simply or quickly. It reverses part of the normalisation process, but it should be done for a measured reason, not because a table has many joins.

Think of a library. The catalogue is the authoritative record of each book and its location. A busy library might also keep a frequently refreshed list of the most-borrowed books near the front desk. The list is convenient, but someone must rebuild it when borrowing records change. If the list is not refreshed, it can be out of date.

That is the central trade-off:

- Normalised tables make facts easier to maintain consistently.
- A denormalised copy or summary can make frequent reads simpler.
- Every extra copy creates a responsibility: keep it correct, explain how fresh it is, and repair it if it becomes wrong.

Do not think of denormalisation as permission to ignore data integrity. A sound design keeps an authoritative source, defines how copies are updated, and measures whether the read benefit is worth the extra work.

## Learning objectives

By the end of this lesson, you should be able to:

- Define denormalisation and explain why it may improve selected read workloads.
- Distinguish a deliberately maintained copy from accidental redundancy.
- Distinguish denormalised current data from a legitimate historical snapshot.
- Compare the benefits and costs of copied attributes, stored aggregates and materialized views.
- Use a normalised order schema as the authoritative source for a read-optimised summary.
- Explain refresh schedules, stale data and consistency requirements.
- Use query plans and measurements before deciding to denormalise.
- Write down a maintenance and rollback plan for any denormalised structure.

## Prerequisites

You should understand:

- The purpose of 1NF, 2NF and 3NF.
- Primary keys and foreign keys.
- Basic SQL joins and aggregate functions such as SUM and COUNT.
- The difference between a normal view and a materialized view.

A **view** is a named query. A regular view stores the query definition and runs that query when it is read; it does not normally store a separate copy of the result rows.

A **materialized view** stores the result of a query in a table-like form. It can make repeated reads faster, but its contents must be refreshed to reflect changes to its source data.

## What is denormalisation?

Denormalisation is the intentional introduction of selected redundancy or pre-computed results into a data design to serve a known workload.

There are several ways to do it:

| Technique | What is stored | Example |
|---|---|---|
| Duplicate a descriptive attribute | A copy of a value from another table | Store customer_name in a reporting table beside order_id |
| Store a calculated value | A result that could be calculated from other columns | Store order_total rather than summing every order line for each read |
| Store an aggregate | A grouped result for repeated reporting | Daily sales by date and shop |
| Materialize a query | The result of a saved query | A PostgreSQL materialized view for order summaries |
| Flatten related data | Frequently read attributes in fewer rows or structures | A product catalogue document containing selected category labels |

Denormalisation does not mean that every column should be copied. A useful design duplicates only the information that a known query needs.

### Accidental redundancy versus deliberate redundancy

Compare these two situations.

**Accidental redundancy**

An order table stores the current customer name on every order row. A customer changes their name, but only some order rows are updated. The database now contains different current names for the same customer.

**Deliberate redundancy**

A reporting structure stores an order total calculated from the order's line items. The source rows remain authoritative. A refresh process recalculates the summary, and the report is allowed to be up to fifteen minutes behind the latest order.

Both designs contain repeated or calculated information. The difference is that the second design has an explicit purpose, source of truth, update process and freshness promise.

A design is not safe merely because someone calls it a cache or summary. The maintenance rules must actually work.

The decision sequence is summarised in this diagram. It begins with measurement and ends with an explicit maintenance and verification plan.

![A decision flow for denormalisation: start with normalised source tables, measure the actual query, improve the existing design when there is no measured bottleneck, and only create a narrow read structure when the benefit and freshness requirements are clear. The flow ends with refresh, reconciliation and rollback responsibilities.](./03-denormalisation-decision-flow.svg)

## Why a team might denormalise

Denormalisation may be useful when all of these ideas are true:

- A particular query or report is used frequently.
- Measurements show that this query is an important performance problem.
- The same joins or calculations are repeated many times.
- A stored copy or pre-computed result can avoid enough work to matter.
- The organisation can maintain the copy and accept its freshness rules.

For example, a sales dashboard may calculate the total amount for every order. Each order has several order lines. A normalised design stores orders and order lines separately because they represent different facts. A read-optimised summary can store one row per order with its current calculated total.

The summary may reduce repeated aggregation for the dashboard. It also adds work when an order line is inserted, changed or deleted.

### What it can improve

- **Read latency:** the report may need fewer joins or less repeated calculation.
- **Predictability:** a known dashboard query can read a simple, stable structure.
- **Aggregation cost:** totals and counts can be calculated before users request them.
- **Application simplicity:** an API can read a purpose-built reporting shape.
- **Analytical throughput:** common reporting queries may avoid repeatedly scanning large source tables.

These are possibilities, not guarantees. The database engine may already execute the normalised query efficiently. You must measure the real query and the denormalised alternative using realistic data.

## The costs and risks

Denormalisation moves some work from reading to writing and maintaining data.

| Cost or risk | What can happen |
|---|---|
| Extra storage | The same description or calculated result is stored more than once. |
| More complicated writes | An insert, update or delete may require several related copies to be changed. |
| Stale data | A report may show an older value until a refresh or update happens. |
| Inconsistent copies | One copy is updated and another is missed. |
| Harder debugging | Developers must discover which copy is wrong and how it was produced. |
| More complex recovery | A damaged or incorrect summary must be rebuilt from authoritative data. |
| Longer maintenance | Backfills, schema changes and new business rules must be reflected in the copied structure. |
| Higher write contention | Many transactions may compete to update the same summary row or aggregate. |

Suppose a customer's current name is stored in five million order-line rows. A name correction could require millions of updates. A single customer record in a normalised CUSTOMERS table is easier to maintain.

Suppose instead that a daily sales summary is rebuilt once each night, and the organisation only needs yesterday's completed sales. That may be a reasonable trade if the dashboard is much faster and the one-day freshness limit is acceptable.

### Denormalisation does not automatically mean integrity is lost

The phrase “trade integrity for speed” is a useful warning, but it is too simple as a technical definition.

A denormalised design can preserve strong integrity when it is maintained transactionally, constrained properly and tested. The cost is that the design has more moving parts. Some approaches, such as a materialized view, make the source query explicit and provide a standard refresh operation. Other approaches, such as manually copied columns, need carefully designed application or database logic.

The important question is not “Are duplicates present?” It is “Who maintains each duplicate, when is it updated, and how do we verify it?”

## A safe decision process: measure before you copy

Do not denormalise because someone says that joins are always slow. Modern relational database systems have query planners and several join strategies. A join across a small or appropriately indexed set of tables may be entirely reasonable.

Use this process:

1. **Describe the workload.** Which query is slow? How often is it executed? How many users run it at the same time?
2. **Measure the current design.** Use realistic data and inspect the execution plan.
3. **Try lower-risk improvements.** Check indexes, filters, joins, returned columns, statistics and avoidable repeated work.
4. **Choose a narrow denormalisation.** Store only the values or aggregates needed by the identified query.
5. **Define the maintenance contract.** State the authoritative source, update method, freshness target, validation check and rebuild procedure.
6. **Measure again.** Compare correctness, read performance, write performance, storage and operational complexity.
7. **Keep a rollback path.** Make it possible to return to the normalised query if the denormalised design causes trouble.

### Inspect a query plan

PostgreSQL's EXPLAIN command shows the execution plan selected by the query planner. With ANALYZE, the statement is actually executed and the plan includes observed timing and row-count information. For a read-only SELECT, it is a useful way to measure the current query.

For example:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT
    o.order_id,
    c.customer_name,
    SUM(ol.quantity * ol.unit_price_at_sale) AS order_total
FROM orders AS o
JOIN customers AS c
    ON c.customer_id = o.customer_id
JOIN order_lines AS ol
    ON ol.order_id = o.order_id
WHERE o.ordered_at >= DATE '2026-01-01'
GROUP BY o.order_id, c.customer_name;
~~~

Read the plan to understand which scans, joins and aggregate operations were used. Look at actual rows and times as well as the estimated plan. A large estimate-versus-actual difference may indicate that the planner's statistics do not describe the data well.

Important: EXPLAIN ANALYZE executes the statement. Use it carefully for data-changing statements. A transaction followed by ROLLBACK can protect some test operations, but it does not undo every possible external side effect. In this lesson, the example is a SELECT.

Do not draw a conclusion from a table containing only three sample orders. A meaningful benchmark needs a realistic volume, representative values, realistic filters and a repeatable workload. Compare the same query and result requirements before and after the change.

## Worked example: a shop's order dashboard

A shop wants a dashboard that shows each order, the customer, the number of product lines and the total value.

### Step 1: start with a normalised design

The authoritative data is divided into four tables:

- CUSTOMERS stores customer details.
- PRODUCTS stores current product details.
- ORDERS stores the order itself.
- ORDER_LINES stores the products, quantities and agreed prices included in each order.

The agreed price is stored in ORDER_LINES because it records the amount accepted for that particular sale. It is not simply the product's current catalogue price.

The example below is a teaching script for a fresh PostgreSQL practice database. Run it in order. It assumes that each product appears at most once in an order's ORDER_LINES table. If a shop needs multiple separate lines for the same product, the key must include a line number or use a separate order_line_id.

~~~sql
CREATE TABLE customers (
    customer_id   bigint PRIMARY KEY,
    customer_name text NOT NULL
);

CREATE TABLE products (
    product_id      bigint PRIMARY KEY,
    product_name    text NOT NULL,
    current_price   numeric(10, 2) NOT NULL
        CHECK (current_price >= 0)
);

CREATE TABLE orders (
    order_id    bigint PRIMARY KEY,
    customer_id bigint NOT NULL REFERENCES customers(customer_id),
    ordered_at  date NOT NULL
);

CREATE TABLE order_lines (
    order_id           bigint NOT NULL REFERENCES orders(order_id),
    product_id         bigint NOT NULL REFERENCES products(product_id),
    quantity           integer NOT NULL CHECK (quantity > 0),
    unit_price_at_sale numeric(10, 2) NOT NULL
        CHECK (unit_price_at_sale >= 0),
    PRIMARY KEY (order_id, product_id)
);

INSERT INTO customers VALUES
    (301, 'Amina Khan'),
    (302, 'Bilal Ahmad');

INSERT INTO products VALUES
    (71, 'Keyboard', 2500.00),
    (72, 'Mouse', 700.00),
    (73, 'Laptop Stand', 950.00);

INSERT INTO orders VALUES
    (9001, 301, DATE '2026-02-10'),
    (9002, 302, DATE '2026-02-12');

INSERT INTO order_lines VALUES
    (9001, 71, 1, 2400.00),
    (9001, 72, 2, 650.00),
    (9002, 71, 1, 2500.00);
~~~

Notice the difference between products.current_price and order_lines.unit_price_at_sale.

- current_price tells the shop today's catalogue price.
- unit_price_at_sale records what the customer agreed to pay for that order line.

If a keyboard's current price changes from 2,500 to 2,700, an older invoice must normally preserve the agreed sale price. That old price is a historical fact, not a stale copy of today's product price.

### Step 2: write the normalised report query

The database can calculate the summary whenever the dashboard requests it:

~~~sql
SELECT
    o.order_id,
    o.ordered_at,
    c.customer_name,
    COUNT(ol.product_id)::integer AS line_count,
    COALESCE(
        SUM(ol.quantity * ol.unit_price_at_sale),
        0
    )::numeric(12, 2) AS order_total
FROM orders AS o
JOIN customers AS c
    ON c.customer_id = o.customer_id
LEFT JOIN order_lines AS ol
    ON ol.order_id = o.order_id
GROUP BY
    o.order_id,
    o.ordered_at,
    c.customer_name
ORDER BY o.order_id;
~~~

The LEFT JOIN is deliberate. It allows an order with no product lines to appear with line_count zero and order_total zero. The COALESCE function supplies zero when SUM has no matching line values.

This is a clear, normalised source design. If the report is already fast enough, stop here. There is no reason to add another structure just to say that the database has been denormalised.

### Step 3: materialize the repeated calculation

Now assume measurement shows that this exact order summary is a frequent reporting bottleneck. The dashboard can accept a short delay before new order-line changes appear.

PostgreSQL supports a **materialized view**. It stores the result of a query in a table-like form. The saved query can later be run again to refresh those results.

Create one:

~~~sql
CREATE MATERIALIZED VIEW order_summary AS
SELECT
    o.order_id,
    o.ordered_at,
    c.customer_name,
    COUNT(ol.product_id)::integer AS line_count,
    COALESCE(
        SUM(ol.quantity * ol.unit_price_at_sale),
        0
    )::numeric(12, 2) AS order_total
FROM orders AS o
JOIN customers AS c
    ON c.customer_id = o.customer_id
LEFT JOIN order_lines AS ol
    ON ol.order_id = o.order_id
GROUP BY
    o.order_id,
    o.ordered_at,
    c.customer_name;
~~~

Now the dashboard can read the pre-computed result:

~~~sql
SELECT
    order_id,
    ordered_at,
    customer_name,
    line_count,
    order_total
FROM order_summary
ORDER BY order_id;
~~~

The reporting query no longer needs to repeat the joins and aggregation every time it reads the summary. The materialized view has already stored that result.

This does not make the source tables unnecessary. They remain the authoritative records. The materialized view is a derived copy for a particular read workload.

### Step 4: understand refresh and stale data

A materialized view is not automatically kept current after each insert or update to its source tables.

Add another product line to order 9001:

~~~sql
INSERT INTO order_lines
    (order_id, product_id, quantity, unit_price_at_sale)
VALUES
    (9001, 73, 1, 900.00);
~~~

The original tables now contain a new line. But the materialized view still contains the result from its last refresh.

To rebuild the stored result:

~~~sql
REFRESH MATERIALIZED VIEW order_summary;
~~~

Read the view again. Order 9001 now includes the additional line in its total.

This example demonstrates a freshness contract. The order lines are current immediately after the insert commits, but the materialized summary remains older until it is refreshed.

How often should it refresh? That depends on the business requirement:

| Requirement | Possible refresh approach |
|---|---|
| Yesterday's sales only | Once after the business day closes |
| Dashboard can be 10–15 minutes behind | Periodic scheduled refresh |
| Near-real-time operational screen | A carefully maintained transactional summary or a different design may be needed |
| Exact total required for payment | Read and calculate from authoritative records in the payment transaction |

A materialized view is often a good fit for reports where some delay is acceptable. It is not automatically suitable for a payment amount, stock reservation or other decision that requires the latest committed value.

### Step 5: allow reads while refreshing

PostgreSQL supports a CONCURRENTLY option for refreshing a populated materialized view. It allows concurrent SELECT statements to continue reading the view during the refresh.

For this option, the materialized view needs at least one qualifying UNIQUE index that uses only column names and includes all rows. In our example, order_id uniquely identifies each summary row.

Create the index:

~~~sql
CREATE UNIQUE INDEX order_summary_order_id_uq
    ON order_summary (order_id);
~~~

Then a later refresh can use:

~~~sql
REFRESH MATERIALIZED VIEW CONCURRENTLY order_summary;
~~~

This option has requirements and operational costs. It does not mean that several refreshes can run at the same time for one materialized view. Check the PostgreSQL documentation for the version you operate before choosing the refresh strategy.

### Step 6: compare the same read workload

Compare the original SELECT with a SELECT from the materialized view:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT
    o.order_id,
    o.ordered_at,
    c.customer_name,
    COUNT(ol.product_id)::integer AS line_count,
    COALESCE(
        SUM(ol.quantity * ol.unit_price_at_sale),
        0
    )::numeric(12, 2) AS order_total
FROM orders AS o
JOIN customers AS c
    ON c.customer_id = o.customer_id
LEFT JOIN order_lines AS ol
    ON ol.order_id = o.order_id
GROUP BY
    o.order_id,
    o.ordered_at,
    c.customer_name;

EXPLAIN (ANALYZE, BUFFERS)
SELECT
    order_id,
    ordered_at,
    customer_name,
    line_count,
    order_total
FROM order_summary;
~~~

The sample database is tiny, so it cannot prove a meaningful speed improvement. On realistic data, compare:

- Actual execution time and relevant plan operations.
- Rows read and returned.
- Buffer activity.
- The number of times the query runs.
- The time and resource cost of refreshing the materialized view.
- The additional storage used by the materialized result.
- The age of the result when the dashboard reads it.

A denormalised design is useful only when the whole workload improves. A fast dashboard that makes writes too slow or shows dangerously old totals may be the wrong solution.

## Another example: a daily sales summary

Imagine a chain of shops has millions of order lines. A manager frequently asks for daily revenue by branch.

The normalised source might contain:

- ORDERS(order_id, branch_id, ordered_at)
- ORDER_LINES(order_id, product_id, quantity, unit_price_at_sale)

A report can group the orders and lines by branch and date. If the same dashboard runs repeatedly, the system might store:

- DAILY_BRANCH_SALES(branch_id, sales_date, order_count, revenue_total)

This is an aggregate summary. It does not replace the original orders. It is a read-optimised representation of those transactions.

The business must define what revenue means. Does it include refunds? Discounts? Tax? Cancelled orders? Which date matters: order creation, payment capture or dispatch? The summary is only trustworthy when its calculation matches a written business rule.

A common mistake is to store a number such as daily_revenue without documenting the definition. Different teams may calculate a different total and both call it revenue.

## When should you denormalise?

Use this practical decision table:

| Situation | Initial decision |
|---|---|
| A report is already fast enough | Keep the normalised design |
| A slow query has a missing or unsuitable index | Fix and measure the index first |
| A query returns far more rows than it needs | Improve the filter and projection |
| A repeated aggregate is expensive and can be slightly stale | Consider a materialized view or summary |
| A label is duplicated across millions of frequently updated rows | Avoid copying it without a strong reason |
| A historical invoice must preserve the agreed price | Store the snapshot as part of the invoice facts |
| Exact current stock or payment values are required | Read or update the authoritative transactional records |
| A report runs once a month | The maintenance cost may exceed the benefit |

There are good cases for denormalisation, especially in analytical or read-heavy systems. There are also workloads where frequent changes make duplicated copies difficult to keep in sync. The correct decision depends on the access pattern and the freshness requirement.

## The denormalisation contract

Before a denormalised structure is approved, write down the following information:

| Contract item | Question to answer |
|---|---|
| Purpose | Which measured query or business task will improve? |
| Source of truth | Which normalised tables or event records are authoritative? |
| Copied facts | Exactly which columns or calculations will be stored again? |
| Update method | Transaction, trigger, scheduled refresh, stream or batch rebuild? |
| Freshness target | Must the copy be immediate, within seconds, within minutes or once per day? |
| Failure handling | What happens if the update or refresh fails? |
| Reconciliation | How will the team compare the copy with source data? |
| Ownership | Which team or service is responsible for maintenance? |
| Rollback | How can the system return to the normalised query or rebuild the copy? |

For an order summary, an example contract might say:

- Source of truth: ORDERS and ORDER_LINES.
- Derived data: one row per order with the customer name, line count and total.
- Update: PostgreSQL materialized-view refresh every ten minutes.
- Freshness: dashboard results can be up to ten minutes old.
- Reconciliation: compare sampled summary totals with totals calculated from source lines.
- Failure handling: alert if the refresh is late; dashboard shows its last-refresh time.
- Rollback: use the original join-and-aggregate query.

This small document prevents a future developer from mistaking a cached result for a live transactional record.

## Common mistakes

- **Denormalising before measuring.** First find the slow query and inspect its actual execution plan.
- **Assuming joins are always slow.** The database planner chooses join strategies; inspect the real plan and data.
- **Copying every column.** Duplicate only information required by a known workload.
- **Having no source of truth.** Decide which records are authoritative before creating copies.
- **Ignoring stale data.** State exactly how old a denormalised result is allowed to be.
- **Refreshing too rarely or too often.** A refresh schedule must match business needs and system capacity.
- **Treating a materialized view as automatically current.** PostgreSQL materialized views need to be refreshed.
- **Using a cached total for a payment without a freshness guarantee.** Critical transactional decisions should use authoritative current data.
- **Updating only some copies.** A duplicated field needs a complete update strategy for inserts, updates and deletes.
- **Confusing a historical snapshot with a stale cache.** A sale price records what happened; a cached current price is expected to match today's product price.
- **Failing to validate summaries.** Reconcile copied totals against the source records.
- **Keeping a denormalised structure after its benefit disappears.** Review it as the workload and database engine change.

## Summary

Denormalisation deliberately stores selected repeated or pre-computed information to serve a known read workload. It can reduce repeated joins and calculations, but it adds storage, write work, refresh requirements and risks of inconsistent or stale copies.

A safe decision starts with measurement. Inspect the current query plan, try indexes and query improvements, then consider a narrow denormalised structure only if the evidence supports it.

In the shop example, CUSTOMERS, PRODUCTS, ORDERS and ORDER_LINES remained the authoritative records. A PostgreSQL materialized view stored an order summary for the dashboard. The summary became stale after a new order line was inserted and was made current again by REFRESH MATERIALIZED VIEW.

The most important habit is to define a denormalisation contract: purpose, authoritative source, copied data, maintenance method, freshness target, failure handling, reconciliation, ownership and rollback.

Do not denormalise by instinct. Denormalise deliberately, measure the result, and keep the data trustworthy.

In the next lesson, **Anomalies You Now Avoid**, you will revisit insertion, update and deletion anomalies and use a checklist to audit a design after normalisation decisions have been made.

## Key terminology

- **Denormalisation:** Deliberately storing selected duplicate or pre-computed information to serve a known workload.
- **Source of truth:** The authoritative record from which other copies or summaries are derived.
- **Materialized view:** A stored result of a query that can be refreshed from its defining query.
- **Stale data:** Data that does not yet reflect the latest changes to its source.
- **Freshness target:** The maximum age or delay that a business process accepts for a derived copy.
- **Aggregate:** A calculated result such as SUM, COUNT, MIN or MAX over a set of rows.
- **Summary table:** A stored, often grouped result designed for reporting.
- **Query plan:** The database engine's chosen steps for executing a SQL statement.
- **EXPLAIN:** A command that displays the query plan.
- **EXPLAIN ANALYZE:** A form of EXPLAIN that runs the statement and reports observed execution information.
- **Reconciliation:** Comparing a derived copy with authoritative records to identify differences.
- **Historical snapshot:** A value preserved because it records what was true at a specific event or time.
- **Read workload:** The pattern of queries that retrieve information from the database.
- **Write workload:** The pattern of inserts, updates and deletes that change database information.
- **Denormalisation contract:** A documented plan for why, how and by whom duplicated or pre-computed data is maintained.

## Knowledge assessment

1. Define denormalisation in your own words.
2. Why should denormalisation be based on a measured workload?
3. Name two read-performance benefits that a denormalised structure may provide.
4. Name four costs or risks that denormalisation can introduce.
5. What is the source of truth in the shop example?
6. Why is the unit_price_at_sale column not simply a stale copy of products.current_price?
7. What is the difference between a regular view and a materialized view?
8. Why can a materialized view become stale after an order line is inserted?
9. Which PostgreSQL command refreshes a materialized view?
10. Why does REFRESH MATERIALIZED VIEW CONCURRENTLY require a qualifying unique index?
11. Why is a denormalised order total risky as the only value used for a payment?
12. What does EXPLAIN ANALYZE add to a query plan?
13. Why should a performance comparison use realistic data rather than three sample rows?
14. What should a denormalisation contract document?
15. Give one situation where a team should keep the normalised design instead of denormalising.

## Further reading

1. PostgreSQL Documentation — Materialized Views: https://www.postgresql.org/docs/current/rules-materializedviews.html
2. PostgreSQL Documentation — REFRESH MATERIALIZED VIEW: https://www.postgresql.org/docs/current/sql-refreshmaterializedview.html
3. PostgreSQL Documentation — EXPLAIN: https://www.postgresql.org/docs/current/sql-explain.html
4. ClickHouse Documentation — Denormalizing Data: https://clickhouse.com/docs/guides/clickhouse/data-modelling/denormalization
5. MariaDB Documentation — Understanding Denormalization: https://mariadb.com/docs/general-resources/database-theory/database-normalization/understanding-denormalization
6. Silberschatz, Korth and Sudarshan — Database System Concepts, relational design and performance.
