---
lesson_id: SQL-CH08-L01
title: "Views: Named, Saved Queries"
chapter_id: SQL-CH08
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 50
order: 1
tags: "sql,postgresql,views,materialized-views,reusable-queries"
---

# Views: Named, Saved Queries

## Why This Lesson Matters

A report query can become long. It may join four tables, calculate totals, rename columns, and filter out cancelled orders. If five reports need the same logic, copying the SQL into five places creates a maintenance problem. When the business rule changes, every copy must be found and updated.

A **view** is a named database object that stores a query definition. Think of it as a saved window into the underlying tables: instead of writing the full query every time, you give that query a name and select from it like a table.

A view helps make database logic reusable and easier to understand. It does not automatically store the result or make the underlying query faster. You will learn that distinction carefully in this lesson.

## Learning Objectives

By the end of this lesson, you should be able to:

- Create, query, replace, and remove a PostgreSQL view.
- Explain how an ordinary view differs from a table and a materialized view.
- Use a view to centralise shared joins and calculations.
- Recognise when a view is automatically updatable and when it is read-only.
- Use a filtered view with CHECK OPTION where appropriate.
- Apply sensible naming, permissions, and maintenance habits.

## Prerequisites

You should understand SELECT, JOIN, WHERE, GROUP BY, and the normalised shop-order schema from Chapter 7. This lesson uses PostgreSQL.

## The Problem: Repeating the Same Query

Suppose a shop wants a report showing each order, its customer, the date, and the order total. The total is calculated from order lines.

A query might look like this:

~~~sql
SELECT
    o.order_id,
    o.ordered_at,
    c.full_name AS customer_name,
    SUM(oi.quantity * oi.unit_price_at_sale) AS order_total
FROM normalised_orders AS o
JOIN normalised_customers AS c
    ON c.customer_id = o.customer_id
JOIN normalised_order_items AS oi
    ON oi.order_id = o.order_id
GROUP BY o.order_id, o.ordered_at, c.full_name;
~~~

If several dashboards need this same definition, copying it everywhere creates different versions of the truth. Someone may accidentally remove a join or calculate a total differently.

A view gives the query a shared name.

## Create a View

The general PostgreSQL pattern is:

~~~sql
CREATE VIEW view_name AS
SELECT ...;
~~~

For a complete practice example, use the Chapter 7 normalised tables if you created them. The following view has an explicit column list and calculates one total per order:

~~~sql
CREATE VIEW normalised_order_totals AS
SELECT
    o.order_id,
    o.ordered_at,
    c.customer_id,
    c.full_name AS customer_name,
    SUM(oi.quantity * oi.unit_price_at_sale) AS order_total
FROM normalised_orders AS o
JOIN normalised_customers AS c
    ON c.customer_id = o.customer_id
JOIN normalised_order_items AS oi
    ON oi.order_id = o.order_id
GROUP BY
    o.order_id,
    o.ordered_at,
    c.customer_id,
    c.full_name;
~~~

Now query it just like a table:

~~~sql
SELECT
    order_id,
    customer_name,
    order_total
FROM normalised_order_totals
ORDER BY ordered_at DESC;
~~~

The view definition stores the SQL, not a frozen copy of the result. When the view is referenced, PostgreSQL runs the underlying query against the current base-table data. If a new order is inserted, a later query of the view can include it without a separate refresh.

A view can be used as part of a larger query:

~~~sql
SELECT
    customer_name,
    SUM(order_total) AS lifetime_order_value
FROM normalised_order_totals
GROUP BY customer_name
ORDER BY lifetime_order_value DESC;
~~~

The application can ask for a clear business concept—order totals—without repeating the joins and calculation.

## A View Is Not a Table

A table stores rows. An ordinary view stores a query definition. This difference affects performance, freshness, and what happens when the underlying tables change.

| Object | What it stores | What happens when queried |
|---|---|---|
| Table | Stored rows | Reads the stored rows |
| Ordinary view | A query definition | Runs the defining query against its sources |
| Materialized view | Stored query results and the defining query | Reads stored results until they are refreshed |

An ordinary view is therefore not a cache. It can improve maintainability and consistency, but a complicated view can still require an expensive query. A view that selects from another view can also build layers of logic; keep those layers understandable.

## Create a Filtered View

A view can present only a useful subset of a table. Consider a support-ticket table:

~~~sql
CREATE TABLE support_tickets_view_lab (
    ticket_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    subject TEXT NOT NULL,
    status TEXT NOT NULL
        CHECK (status IN ('open', 'in_progress', 'closed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
~~~

Add a few tickets:

~~~sql
INSERT INTO support_tickets_view_lab (subject, status)
VALUES
    ('Cannot sign in', 'open'),
    ('Update billing address', 'in_progress'),
    ('Old password question', 'closed');
~~~

Create a view for the support team's open work:

~~~sql
CREATE VIEW open_support_tickets AS
SELECT
    ticket_id,
    subject,
    status,
    created_at
FROM support_tickets_view_lab
WHERE status IN ('open', 'in_progress');
~~~

The team can now use:

~~~sql
SELECT *
FROM open_support_tickets
ORDER BY created_at;
~~~

The view does not remove closed tickets from the base table. It simply presents the rows matching its definition.

## Can You Write Through a View?

Some PostgreSQL views are automatically updatable. A simple view based on one table, without grouping, aggregates, DISTINCT, or other disqualifying features, can often accept INSERT, UPDATE, or DELETE statements that PostgreSQL can map to the underlying table.

For example, the filtered view above is based on one table and has no aggregation:

~~~sql
UPDATE open_support_tickets
SET status = 'closed'
WHERE ticket_id = 1;
~~~

This changes the corresponding base-table row. The fact that the view is a named query does not mean it is an independent copy of the data.

A view containing a join, GROUP BY, or SUM is not generally automatically updatable in the same way. PostgreSQL can support special cases through rules or INSTEAD OF triggers, but those are advanced mechanisms. For this course, treat reporting views as read-only unless you have deliberately designed and tested write behaviour.

### CHECK OPTION on a Filtered View

Suppose an application should only create or update rows that remain visible through a filtered view. PostgreSQL supports CHECK OPTION for suitable automatically updatable views:

~~~sql
CREATE VIEW open_tickets_for_entry AS
SELECT
    ticket_id,
    subject,
    status,
    created_at
FROM support_tickets_view_lab
WHERE status IN ('open', 'in_progress')
WITH LOCAL CHECK OPTION;
~~~

Now an update through the view that changes status to 'closed' is rejected because the updated row would no longer satisfy the view condition:

~~~sql
-- Ticket 2 is still 'in_progress' and visible in this view.
-- This should fail because the update would make the row disappear from the view.
UPDATE open_tickets_for_entry
SET status = 'closed'
WHERE ticket_id = 2;
~~~

CHECK OPTION applies to changes made through the view. It does not stop another query from updating the base table directly. It is not a substitute for the table's own constraints or application permissions.

## Replace a View Carefully

Use CREATE OR REPLACE VIEW to change a definition while retaining the view object:

~~~sql
CREATE OR REPLACE VIEW open_support_tickets AS
SELECT
    ticket_id,
    subject,
    status,
    created_at
FROM support_tickets_view_lab
WHERE status = 'open';
~~~

PostgreSQL requires the existing output columns to remain compatible: the replacement must preserve their names, order, and data types, although extra columns can be added at the end. This is one reason to name output columns deliberately and avoid SELECT * in long-lived views. Adding or renaming a column can affect applications that depend on the view.

When a change requires removing or renaming existing output columns, plan the migration instead of assuming CREATE OR REPLACE will accept every change.

## Remove a View

If the view is no longer needed:

~~~sql
DROP VIEW open_support_tickets;
~~~

PostgreSQL rejects the drop if dependent objects require the view, unless you deliberately choose CASCADE. CASCADE can remove dependent objects too, so do not add it casually. Inspect dependencies and plan changes before removing shared database objects.

A view does not normally own the underlying rows. Dropping the view removes its query object; it does not delete the base tables' records.

## Materialized Views: Stored Results

A **materialized view** stores the result of a query, rather than running its defining query from scratch every time it is referenced. Think of a printed daily report: it is quick to read, but it can become out of date after new transactions arrive.

Create one for a summary that is expensive to calculate but does not need to reflect every change immediately:

~~~sql
CREATE MATERIALIZED VIEW daily_order_totals AS
SELECT
    ordered_at::date AS order_day,
    COUNT(*) AS order_count,
    SUM(order_total) AS sales_total
FROM normalised_order_totals
GROUP BY ordered_at::date;
~~~

Query it like a table:

~~~sql
SELECT *
FROM daily_order_totals
ORDER BY order_day DESC;
~~~

When the source data changes, the materialized view does not automatically update. Refresh it:

~~~sql
REFRESH MATERIALIZED VIEW daily_order_totals;
~~~

PostgreSQL also supports REFRESH MATERIALIZED VIEW CONCURRENTLY under specific conditions: the materialized view must already be populated and have a qualifying UNIQUE index that covers all rows. That option allows concurrent reads while refresh runs, but it has requirements and trade-offs. It is not needed for the introductory exercise.

A materialized view is useful for cached summaries, but it creates a freshness decision: how old may the report be, who refreshes it, and how will you notice a failed refresh?

## Views and Permissions

A view can present only selected columns or rows to a user. For example, a reporting view might expose order number, date, and total without exposing a customer's phone number.

However, a view is not automatically a complete security boundary. Correct access depends on ownership, privileges, PostgreSQL view security options, and the rights used to access underlying objects. Grant only the permissions the application needs, and verify them with the intended database role. Do not place passwords or secrets inside a view definition.

A simple privilege example:

~~~sql
GRANT SELECT ON normalised_order_totals TO reporting_role;
~~~

This assumes a role named reporting_role exists and the view owner and underlying object permissions have been configured appropriately. Run permission tests while connected as the role that will actually use the view.

## Common Mistakes

| Mistake | Why it causes trouble | Better habit |
|---|---|---|
| Expecting an ordinary view to store results | It runs its defining query when referenced | Use a materialized view when stored results are needed |
| Expecting a view to make a slow query fast | A view mainly packages SQL logic | Examine the query plan and tune the real workload |
| Treating a materialized view as automatically fresh | Its stored result can become stale | Define and monitor a refresh schedule |
| Using SELECT * in a long-lived view | Source-table changes can make the output unstable | Name required columns explicitly |
| Assuming every view can be updated | Aggregates and joins are not generally automatically updatable | Treat reporting views as read-only unless designed otherwise |
| Using CASCADE to drop a view without checking | Dependent objects may also be removed | Inspect dependencies and plan migrations |
| Treating a view as automatic security | Permissions and ownership still matter | Test the intended role and grant least privilege |
| Forgetting that CHECK OPTION applies to writes through the view | Direct base-table writes can bypass the view condition | Enforce essential rules on the base table too |

## Practical Exercise

Use the Chapter 7 shop-order schema if it is available.

1. Create a view that returns order ID, date, customer name, and total value.
2. Query the view with an ORDER BY clause.
3. Query the view to find orders above a chosen total.
4. Create a filtered view of open support tickets using the supplied ticket table.
5. Try changing a ticket through the view with and without CHECK OPTION.
6. Create a materialized view for daily order totals.
7. Insert another order and compare the materialized result before and after REFRESH MATERIALIZED VIEW.
8. Explain why the ordinary view and materialized view behave differently.

### Answer Guidance

The ordinary view should contain the reusable SELECT statement and should reflect base-table changes when queried. A filtered single-table view may be automatically updatable; CHECK OPTION can reject a change made through that view if the new row would no longer meet its WHERE condition. The materialized view stores results from the time it was created or last refreshed. After inserting new source rows, refresh it to include them. Do not claim that a materialized view is always the best option: its refresh cost and acceptable staleness must be considered.

## Knowledge Check

1. What does an ordinary view store?
2. Does an ordinary view normally store a separate copy of its result rows?
3. What is the difference between an ordinary and materialized view?
4. What does REFRESH MATERIALIZED VIEW do?
5. Why can an ordinary view still be slow?
6. Which types of views are commonly automatically updatable?
7. What does CHECK OPTION prevent?
8. Why should SELECT * be avoided in a stable view definition?
9. What is the risk of DROP VIEW ... CASCADE?
10. Why is a view not automatically a complete security boundary?

### Check Your Understanding

1. The query definition.
2. No. Its defining query is run when the view is referenced.
3. A materialized view stores query results until refresh; an ordinary view runs the query against its sources.
4. Recomputes the stored results of the materialized view.
5. The underlying query may still perform expensive joins, filters, or aggregations.
6. Simple views based on one table without grouping, aggregation, or other disqualifying operations.
7. It rejects writes through a suitable view when the resulting row would not satisfy the view condition.
8. A source-table change may alter the view's output unexpectedly.
9. Dependent objects may also be removed.
10. Ownership, underlying privileges, and view security settings must still be configured and tested.

## Summary

A view gives a query a reusable name. It helps centralise joins, filters, calculations, and reporting definitions, but an ordinary view does not store results and does not automatically improve performance. Simple single-table views may be updatable; complex reporting views are usually treated as read-only. CHECK OPTION can protect a filtered view from writes that make rows disappear from it. A materialized view stores results and must be refreshed, so freshness becomes part of the design. Use clear output columns, cautious migrations, and carefully tested permissions.

## Key Terminology

| Term | Meaning |
|---|---|
| View | Named database object that stores a query definition |
| Base table | Table or other data source used by a view |
| Ordinary view | View whose defining query is run when referenced |
| Materialized view | Database object that stores the result of a query |
| Refresh | Recompute the stored result of a materialized view |
| Updatable view | View through which supported INSERT, UPDATE, or DELETE operations can affect base data |
| CHECK OPTION | Rule that requires writes through a view to remain visible through its condition |
| Dependency | Object or application that relies on another database object |
| Least privilege | Give a role only the permissions needed for its task |
| Stale data | Data that no longer reflects the latest source changes |

## Further Reading

- [PostgreSQL Documentation: CREATE VIEW](https://www.postgresql.org/docs/current/sql-createview.html)
- [PostgreSQL Documentation: Updatable Views](https://www.postgresql.org/docs/current/sql-createview.html)
- [PostgreSQL Documentation: CREATE MATERIALIZED VIEW](https://www.postgresql.org/docs/current/sql-creatematerializedview.html)
- [PostgreSQL Documentation: REFRESH MATERIALIZED VIEW](https://www.postgresql.org/docs/current/sql-refreshmaterializedview.html)
