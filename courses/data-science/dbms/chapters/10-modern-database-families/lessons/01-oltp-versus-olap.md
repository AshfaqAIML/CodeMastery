---
lesson_id: DBMS-CH10-L01
title: "OLTP versus OLAP"
chapter_id: DBMS-CH10
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 1
---

# OLTP versus OLAP

## Why this lesson matters

An online shop has two very different jobs.

First, it must accept an order, reserve stock, record payment status and respond to the customer without losing or duplicating important changes. Hundreds or thousands of customers may be doing this at the same time.

Second, the business may ask questions such as: Which products generated the most revenue last year? Which regions are growing? How does this December compare with the previous five Decembers? Answering these questions may require reading and summarising millions of rows.

Both jobs use data, but they place different demands on a database. **OLTP** is designed around reliable day-to-day transactions. **OLAP** is designed around analysis across many records, often across long periods. Understanding the difference helps you choose a suitable architecture instead of forcing every task through one workload pattern.

## Learning objectives

By the end of this lesson, you should be able to:

- Describe common OLTP and OLAP access patterns.
- Compare transaction size, concurrency, latency, scan volume and write behaviour.
- Explain why analytical systems commonly use a separate copy of operational data.
- Describe batch loading, change data capture and data freshness at a high level.
- Classify a workload and justify a platform choice using measurable evidence.

## Prerequisites and terminology

You should understand tables, primary keys, SQL queries and transactions from earlier chapters.

| Term | Meaning |
|---|---|
| OLTP | Online Transaction Processing: handling individual business operations such as placing an order or transferring money. |
| OLAP | Online Analytical Processing: answering questions by scanning, grouping and summarising data. |
| Workload | The mix of reads, writes, users, query sizes and response-time expectations a system must handle. |
| Transaction | A logical unit of database work that succeeds or fails as one unit. |
| Aggregation | Combining many values into a summary, for example calculating total sales by region. |
| Data warehouse | A system organised for analysis across data collected from one or more operational sources. |
| ETL / ELT | Processes that extract data, then transform it before loading (ETL) or after loading (ELT) into an analytical system. |
| Change data capture (CDC) | A method of identifying and sending changes made in a source database to another system. |
| Data freshness / lag | How far the analytical copy is behind the source data. |

## OLTP: keeping business operations moving

OLTP systems support the repeated operations that make an organisation function. Examples include:

- Creating an order and its order lines.
- Checking and updating available stock.
- Recording a bank transfer.
- Updating a customer's delivery address.
- Registering a student for a course.
- Recording a ticket sale.

Most individual operations touch a relatively small number of records. The system must handle many users at once, preserve rules and relationships, and respond quickly.

A typical OLTP workload has these characteristics:

**Short transactions.** A transaction should complete a focused task and release its locks and resources promptly. A long-running business process should not keep a database transaction open while a person fills out a form or waits for an external service.

**High concurrency.** Many clients may read or change data at the same time. The database must coordinate conflicting operations safely.

**Selective reads and writes.** A request often locates a record through a key or index, then reads or changes a small result set. It is not normally necessary to scan years of orders to update one order's status.

**Current data and correctness.** A checkout must not sell the last unit twice because two customers attempted to buy it concurrently. Transactions, constraints and appropriate locking help preserve the required rules.

**Predictable response time.** A checkout operation that takes several seconds may cause customer frustration or abandoned orders. Teams therefore watch latency percentiles, not just average response time.

### A small transactional example

Assume an inventory table contains one row for each product:

```sql
CREATE TABLE inventory (
    product_id       bigint PRIMARY KEY,
    available_units  integer NOT NULL CHECK (available_units >= 0)
);

CREATE TABLE orders (
    order_id     bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id  bigint NOT NULL,
    created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE order_line (
    order_id    bigint NOT NULL REFERENCES orders(order_id),
    product_id  bigint NOT NULL REFERENCES inventory(product_id),
    quantity    integer NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, product_id)
);
```

A checkout needs to reserve one unit and create an order. The following is a simplified transaction outline:

```sql
BEGIN;

WITH stock_reserved AS (
    UPDATE inventory
    SET available_units = available_units - 1
    WHERE product_id = 42
      AND available_units >= 1
    RETURNING product_id
),
new_order AS (
    INSERT INTO orders (customer_id)
    SELECT 204
    WHERE EXISTS (SELECT 1 FROM stock_reserved)
    RETURNING order_id
)
INSERT INTO order_line (order_id, product_id, quantity)
SELECT new_order.order_id, stock_reserved.product_id, 1
FROM new_order
CROSS JOIN stock_reserved
RETURNING order_id, product_id, quantity;

-- The application checks the returned row count.
-- Zero rows means no stock was reserved: ROLLBACK.
-- One row means the reservation and order were created: COMMIT.

COMMIT;
```

The application must check that the inventory update changed exactly one row before it creates the order line and commits. If zero rows were updated, the product was missing or there was no stock; the application should roll back and report the appropriate result. A real checkout also needs to coordinate payment, retries and idempotency carefully, but those details are outside this introductory example.

This transaction illustrates the kind of small, correctness-sensitive unit associated with OLTP. The database does not need to calculate five years of sales to reserve one item.

## OLAP: understanding what happened across many records

OLAP workloads answer questions that involve many records, dimensions and periods. A business analyst may ask:

- What was monthly revenue by region and product category?
- How many customers placed a second order within 90 days?
- Which branches had the greatest change in sales this quarter?
- How has delivery time changed over the past year?

These questions often read many rows, calculate summaries and compare groups. The result might contain only a few dozen rows even though the query examined millions.

A typical OLAP workload has these characteristics:

**Large scans.** A query may read a large part of a fact table rather than locate one row by its primary key.

**Aggregations and grouping.** Queries use operations such as `SUM`, `COUNT`, `AVG`, `GROUP BY` and joins to build summaries.

**Historical analysis.** Analysts often compare days, months, years, products, regions or customer groups.

**Fewer direct writes from ordinary users.** Analytical data is commonly loaded from operational systems by scheduled or streaming pipelines, then read by analysts and reporting tools. This is a common pattern, not a rule that analytical systems can never accept writes.

**Different response-time expectations.** A report may be allowed several seconds or minutes, depending on its purpose. An interactive dashboard has tighter expectations than an overnight financial reconciliation.

### A small analytical example

For this separate reporting example, create a small analytical source table and load sample orders. It contains the dimensions and measure needed by the report:

```sql
CREATE TABLE sales_order (
    order_id      bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at    timestamptz NOT NULL,
    region        text NOT NULL,
    category      text NOT NULL,
    status        text NOT NULL,
    total_amount  numeric(12, 2) NOT NULL CHECK (total_amount >= 0)
);

INSERT INTO sales_order (created_at, region, category, status, total_amount)
VALUES
    ('2026-01-10 10:00:00+00', 'North', 'Books', 'completed', 120.00),
    ('2026-01-18 12:00:00+00', 'South', 'Games', 'completed', 250.00),
    ('2026-02-02 09:00:00+00', 'North', 'Games', 'completed', 180.00),
    ('2026-02-14 15:30:00+00', 'South', 'Books', 'cancelled', 90.00),
    ('2026-02-20 11:15:00+00', 'North', 'Books', 'completed', 75.00);
```

The aggregation below returns a month-level summary. In this example, order value means the total of completed order amounts; a real business must define how refunds, discounts, tax and currency conversion are treated.

```sql
SELECT
    date_trunc('month', created_at) AS order_month,
    COUNT(*) AS order_count,
    SUM(total_amount) AS order_value
FROM sales_order
WHERE status = 'completed'
  AND created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
  AND created_at <  TIMESTAMPTZ '2027-01-01 00:00:00+00'
GROUP BY date_trunc('month', created_at)
ORDER BY order_month;
```

This example assumes that `sales_order` contains one row per order and that `total_amount` represents the value to be reported. A real revenue definition must state how refunds, discounts, tax, cancellations and currency conversion are treated. SQL cannot decide the business meaning of “revenue” for you.

Unlike a point lookup, the query may examine a large share of the year's orders. Its job is to produce a useful summary, not to update one customer's checkout.

## OLTP and OLAP compared

| Dimension | OLTP pattern | OLAP pattern |
|---|---|---|
| Main purpose | Run daily operations | Analyse performance and trends |
| Typical unit of work | Small transaction | Large query or analytical job |
| Data touched per request | Often a small set of rows | Often many rows or partitions |
| Main operations | INSERT, UPDATE, DELETE, selective SELECT | Large SELECT, JOIN, GROUP BY and aggregation |
| Concurrency | Many concurrent short transactions | Concurrent reports, dashboards and analytical jobs |
| Response goal | Consistently low latency | Useful analytical results within the reporting deadline |
| Data perspective | Current operational state | Historical, combined or summarised view |
| Data changes | Frequent business writes | Often loaded in batches or change streams |
| Typical users | Customers, staff and application services | Analysts, managers, data scientists and reporting tools |
| Common design emphasis | Integrity, transaction handling and selective access | Scan efficiency, aggregation and historical organisation |

These are dominant patterns, not strict definitions. An OLTP application also runs reports, and an analytical platform may accept updates. Do not classify a system from one SQL statement alone; look at the workload over time.

## Why not run every report on the operational database?

A large report can compete with checkout traffic for CPU, memory, disk bandwidth and database connections. It may scan a large amount of data while thousands of short transactions are trying to complete.

The result can be slower customer operations, unpredictable response times and pressure on the same storage and compute resources. Running reports on the operational system may be perfectly reasonable when the dataset is small and the workload is controlled. The point is to measure the effect rather than assume that separation is always necessary.

A common architecture separates the workloads:

1. The operational database accepts and protects business transactions.
2. A data pipeline copies or streams selected changes to an analytical store.
3. The analytical store organises data for reporting and large-scale queries.
4. Dashboards and analytical tools query that copy rather than placing every heavy report on the checkout database.

The analytical store may be a data warehouse or another platform suitable for the expected query and data patterns. This architecture adds components and operational work, so it should be introduced when its benefits justify its cost.

## How operational data reaches an analytical copy

There are several common approaches.

### Batch loading

A batch job copies data on a schedule, such as every hour or every night. It is comparatively simple, but the analytical system is behind the source until the next successful run. A failed job can increase the lag further.

### ETL and ELT

Both approaches move data from source systems to a destination and prepare it for analysis.

- In ETL, data is extracted, transformed and then loaded.
- In ELT, data is extracted and loaded first, then transformed inside the destination platform.

Transformation can include cleaning values, standardising formats, joining sources and calculating derived fields. The correct choice depends on the tools, data volume, governance and processing needs.

### Change data capture

CDC identifies changes in the source database and sends them to downstream systems. Depending on the implementation, it may read a transaction log or use another supported change mechanism. CDC can reduce the delay between an operational change and its appearance in an analytical destination, but it introduces delivery, ordering, schema-change and recovery considerations.

CDC does not automatically make the destination identical to the source at every instant. Events may be delayed, retried or processed asynchronously. Downstream consumers must handle duplicates and preserve the required ordering or idempotency rules.

## Data freshness: how far behind is the report?

Suppose a customer places an order at 10:00. The operational database commits the order immediately. A batch pipeline runs at 10:30 and the warehouse finishes loading it at 10:34.

A dashboard reading from the warehouse at 10:20 will not show that order. Its data is stale relative to the source, even though the dashboard query itself may be perfectly correct.

A simple freshness measure is:

[
	ext{Data lag} = 	ext{Current time} - 	ext{Time of latest successfully ingested source change}
]

The exact measurement should account for the pipeline design and clocks. Teams should define a freshness target, such as “new orders normally appear in the dashboard within five minutes”, and alert when that target is missed.

Choose freshness based on the business question:

- A yearly management report may be acceptable with daily data.
- A store inventory screen may need very current data and should normally use the operational source.
- A fraud-monitoring system may need near-real-time signals, but it still needs a clear strategy for delayed or missing events.
- A historical trend report may favour a consistent daily snapshot over constantly changing values.

Near-real-time data is not the same as perfectly current data. Every asynchronous pipeline has a delay and failure modes that should be understood.

## Measuring a workload before choosing a system

Do not choose a database because a vendor calls it “fast” or because a technology is fashionable. Collect evidence about the actual workload.

| Measure | What it tells you |
|---|---|
| Transactions or queries per second | How much work arrives over time |
| Concurrent sessions or requests | How many operations overlap |
| p95 / p99 latency | How slow the slower portion of requests becomes |
| Rows or bytes scanned | How much data analytical queries examine |
| Read-to-write ratio | Whether the workload is mostly reading or changing data |
| Transaction duration | Whether work is short and focused or long-running |
| Data volume and growth | How large the data is and how quickly it increases |
| Freshness target | How far behind a copy may be and still be useful |
| Availability and recovery target | How much downtime or data loss the business can tolerate |

The p95 latency is the value below which 95% of measured requests complete. It helps reveal slow experiences that an average can hide. For example, an average of 80 ms could conceal a small but important group of requests taking several seconds.

## Worked platform decision: an online shop

The shop has these requirements:

- Customers place orders at all hours.
- Stock must not become negative when two customers buy the final unit.
- Staff need to find an individual order quickly.
- Managers need monthly revenue by region and category for the last three years.
- The dashboard should show recent sales within ten minutes.

A sensible first design is:

**Operational path:** use a transactional database for orders, inventory, customer references and payment status. Keep checkout transactions short and enforce the inventory rule in the database.

**Analytical path:** copy required order and product data to an analytical store. Prepare regional and category summaries there so reports do not repeatedly scan the operational workload.

**Freshness rule:** monitor the time between an operational commit and successful availability in the analytical store. Alert when the ten-minute target is exceeded.

**Data governance:** copy only the fields required for analysis. Do not replicate payment secrets or personal details without a clear purpose and suitable controls.

This is a reasoned starting architecture, not a universal rule. A small shop with a modest dataset may run reports on the same database safely. Measure first; separate the workloads when contention, scale, governance or reporting requirements justify it.

## When workloads are mixed

Some applications need both transaction processing and analysis over recent data. The term **HTAP** (Hybrid Transactional and Analytical Processing) is sometimes used for systems designed to support both patterns.

A mixed-workload platform may reduce copying and freshness delays, but it does not remove every trade-off. Large scans can still compete with short transactions, and maintaining analytical structures can add overhead. Evaluate the actual concurrency, latency, isolation and query requirements. Do not assume one system can serve both workloads equally well simply because it advertises HTAP support.

## Common mistakes and misconceptions

- **“OLTP means small databases.”** OLTP describes the workload, not the total size of the database. A large business can have a very large transactional database.
- **“OLAP is only for old data.”** Analytical queries can include recent data; the issue is how current the analytical copy is and what freshness is required.
- **“A warehouse is always necessary.”** A small system may run reports on its operational database without meaningful contention.
- **“A separate warehouse is always faster.”** Data movement, modelling, storage and operations add cost and can introduce lag.
- **“More concurrent report users always means OLTP.”** Classify by the work performed, not merely the number of users.
- **“The dashboard is wrong because the query is wrong.”** The query may be correct while its source copy is stale or its business metric is defined incorrectly.
- **“A low average latency proves a good user experience.”** Percentiles such as p95 and p99 can reveal slow requests hidden by the average.

## Practical exercise: classify four workload briefs

For each scenario, identify the dominant workload, the key performance concern and whether a separate analytical copy is justified.

**Scenario A — Ticket booking:** Thousands of people search for seats and attempt to reserve them. A seat must not be sold twice. The system records each reservation and payment status.

**Scenario B — Annual performance report:** A manager groups five years of sales by region, product category and month. The report reads millions of order records but changes none of them.

**Scenario C — Support lookup:** An agent opens one customer's latest order and updates a support note. The operation must be quick and preserve the order history.

**Scenario D — Near-real-time sales dashboard:** Managers view sales totals by region, refreshed every few minutes. The operational order database must remain responsive during peak checkout hours.

### Exercise answers and reasoning

- **A — OLTP.** It needs short concurrent transactions, correct seat reservation and safe conflict handling. A separate analytical copy is not required for the reservation path.
- **B — OLAP.** It scans and groups historical data. A warehouse or analytical copy is often appropriate, especially if the report competes with operational traffic.
- **C — OLTP.** It performs selective reads and a small update. A point lookup and a short transaction suit the workload.
- **D — Primarily OLAP with a freshness requirement.** The dashboard performs aggregations, but the data must arrive frequently. A CDC or frequent-batch pipeline to an analytical store may protect checkout performance. Its lag must be monitored.

Other designs may be valid. A good answer explains the measured workload, business constraints and costs of the rejected alternative.

## Knowledge check

1. What do the letters OLTP and OLAP stand for?
2. Why does a checkout operation usually need a short transaction?
3. Which workload is more likely to scan and aggregate several years of records?
4. Why can a correct dashboard query still omit a recently placed order?
5. Name three measures you would collect before separating operational and analytical workloads.
6. A small business has 200 orders per day and one monthly report. Must it build a separate warehouse? Explain.
7. A report causes checkout latency to rise sharply. Give two possible architecture or workload responses.
8. Explain one trade-off introduced by copying operational data into an analytical store.

### Answers and reasoning

1. Online Transaction Processing and Online Analytical Processing.
2. Short transactions release locks and resources promptly, reduce the time other operations wait, and make concurrency easier to manage.
3. OLAP, because it commonly examines many records to calculate historical summaries.
4. The analytical copy may be updated asynchronously, so the source commit has not yet reached the destination.
5. Suitable measures include p95/p99 latency, concurrency, transactions per second, rows or bytes scanned, read/write ratio, transaction duration, data growth and freshness lag.
6. No. A separate warehouse is not automatically justified. The business should measure report duration and its effect on operational requests, then compare that cost with the complexity of a second system.
7. Move the report to an analytical copy; schedule or limit heavy queries; optimise the report and access paths; or isolate workloads using suitable resources. The right choice depends on evidence.
8. It introduces storage and pipeline complexity, possible data lag, schema-mapping work, monitoring needs and additional governance responsibilities.

## Lesson summary

OLTP and OLAP describe different dominant workload patterns. OLTP supports short, concurrent and correctness-sensitive business transactions. OLAP supports broad reads, aggregations and historical analysis. A separate analytical copy can protect operational responsiveness and make large reports easier to manage, but it adds data movement, cost and freshness lag. Measure the workload, state the freshness requirement and choose an architecture that meets the actual business need.

## Key terminology recap

- **OLTP:** short, concurrent business transactions.
- **OLAP:** large-scale analysis and aggregation.
- **Warehouse:** data platform organised for analytical queries.
- **ETL / ELT:** approaches for moving and preparing data.
- **CDC:** captures source changes for downstream consumers.
- **Data lag:** delay between a source change and its availability in a destination.
- **p95 latency:** response time at or below which 95% of observations fall.

## Further reading

- PostgreSQL documentation — Transactions: https://www.postgresql.org/docs/current/tutorial-transactions.html
- PostgreSQL documentation — EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html
- PostgreSQL documentation — Monitoring Database Activity: https://www.postgresql.org/docs/current/monitoring.html
- Kimball and Ross, *The Data Warehouse Toolkit* — dimensional modelling and analytical warehouse design.
