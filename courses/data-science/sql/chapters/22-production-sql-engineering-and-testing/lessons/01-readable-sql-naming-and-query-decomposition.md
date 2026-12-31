---
lesson_id: SQL-CH22-L01
chapter_id: SQL-CH22
course_id: SQL
title: "Readable SQL, Naming, and Query Decomposition"
status: completed
difficulty: intermediate
estimated_minutes: 90
order: 1
tags: [sql, postgresql, readability, naming, cte, query-design]
---

# Readable SQL, Naming, and Query Decomposition

## Lesson purpose

Production SQL must be understandable by someone other than the person who wrote it. A query can return the correct rows today and still be difficult to maintain, review, test, or safely change tomorrow. This lesson establishes practical conventions for naming database objects, formatting SQL, decomposing complex queries, and communicating intent without changing query behaviour.

The examples use PostgreSQL. The principles apply broadly, but exact syntax and catalogue behaviour can differ between database systems.

## Learning Objectives

By the end of this lesson, you should be able to:

- Apply consistent naming conventions to tables, columns, constraints, indexes, and aliases.
- Format SQL so that its logical structure is visible.
- Replace unclear expressions and positional references with explicit, reviewable SQL.
- Decompose a complex query into meaningful stages using CTEs and well-chosen subqueries.
- Recognise when decomposition improves clarity and when it adds unnecessary complexity.
- Review a query for correctness, maintainability, and operational risk.

## Prerequisites

Learners should be comfortable writing SELECT queries, joining related tables, grouping rows, and reading simple CTEs. Earlier lessons on views and query plans provide useful context.

## Why readability is an engineering requirement

SQL is declarative: it describes the result that should be produced, while the database chooses an execution strategy. This makes it tempting to compress a query into a few lines. But compactness is not the same as quality.

Consider:

```sql
SELECT c.id, c.n, SUM(o.t)
FROM c
JOIN o ON o.cid = c.id
WHERE o.s = 'paid'
GROUP BY c.id, c.n
HAVING SUM(o.t) > 1000;
```

The query may be valid, but a reviewer has to infer what `c`, `n`, `o`, `t`, and `s` mean. A more explicit version communicates the business question:

```sql
SELECT
    customer.customer_id,
    customer.customer_name,
    SUM(sales_order.total_amount) AS paid_order_total
FROM customer
JOIN sales_order
    ON sales_order.customer_id = customer.customer_id
WHERE sales_order.status = 'paid'
GROUP BY
    customer.customer_id,
    customer.customer_name
HAVING SUM(sales_order.total_amount) > 1000;
```

The second query is longer, but its entities and relationships are visible. It is easier to inspect for a wrong join, a missing filter, or an incorrect aggregate.

**Engineering principle:** optimise for clear intent first. Optimise performance using evidence, not by making SQL cryptic.\n\n![SQL readability before and after](../assets/01-sql-readability-before-and-after.svg)

## Naming conventions that scale

A naming convention is useful only when it is consistent and predictable. Agree on a convention for a project and apply it across schema objects.

### Tables and columns

A practical PostgreSQL convention is lowercase `snake_case`:

- Tables: `customer`, `sales_order`, `order_item`
- Columns: `customer_id`, `created_at`, `total_amount`
- Boolean columns: names that read as questions, such as `is_active`, `has_paid`, or `can_receive_email`
- Timestamps: use names that make the time meaning clear, such as `created_at`, `updated_at`, or `paid_at`

Prefer names that express business meaning. `amount` may be ambiguous; `invoice_total_amount` is clearer when several kinds of amounts exist. Avoid embedding temporary implementation details in durable names.

Use singular or plural table names consistently. Either can work; inconsistency is the problem. The examples in this course use singular table names.

### Keys and constraints

Use predictable names for constraints. PostgreSQL-generated names are functional, but deliberate names improve diagnostics and migration reviews.

```sql
CREATE TABLE customer (
    customer_id bigint GENERATED ALWAYS AS IDENTITY,
    email_address text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),

    CONSTRAINT customer_pk PRIMARY KEY (customer_id),
    CONSTRAINT customer_email_address_uq UNIQUE (email_address)
);
```

For foreign keys, include the child table and referenced concept:

```sql
CONSTRAINT sales_order_customer_fk
    FOREIGN KEY (customer_id)
    REFERENCES customer (customer_id)
```

For checks, name the rule rather than merely repeating the column:

```sql
CONSTRAINT sales_order_total_nonnegative_ck
    CHECK (total_amount >= 0)
```

A useful naming scheme communicates object type and purpose without becoming excessively long. Establish the exact abbreviations in a project guide.

### Index names

Index names should identify the table and indexed columns or purpose:

```sql
CREATE INDEX sales_order_customer_created_idx
    ON sales_order (customer_id, created_at);
```

Do not create indexes just because a name looks useful. Index selection must follow query patterns, selectivity, write costs, and measured plans.

![Consistent database object naming](../assets/02-schema-naming-convention.svg)

## Formatting SQL for review

Formatting is not cosmetic when it exposes the structure of a query.

Recommended habits:

1. Put major clauses on separate lines.
2. Put selected expressions on separate lines when there are several.
3. Indent join conditions and nested expressions consistently.
4. Use explicit column lists instead of `SELECT *` in durable application queries.
5. Put each complex predicate on a readable line.
6. Use aliases only when they improve clarity; choose meaningful aliases.
7. Keep one logical operation per statement where practical.

Example:

```sql
SELECT
    sales_order.order_id,
    sales_order.customer_id,
    sales_order.created_at,
    sales_order.total_amount
FROM sales_order
WHERE sales_order.status = 'paid'
  AND sales_order.created_at >= DATE '2026-01-01'
  AND sales_order.created_at < DATE '2027-01-01'
ORDER BY
    sales_order.created_at DESC,
    sales_order.order_id DESC;
```

The half-open date interval includes the start and excludes the next year's start. It works correctly when `created_at` is a timestamp and avoids relying on a fabricated final instant of the year.

### Avoid fragile positional references

This is legal in PostgreSQL:

```sql
SELECT customer_id, SUM(total_amount)
FROM sales_order
GROUP BY 1;
```

But `GROUP BY 1` depends on the first select-list position. If the select list changes, the meaning can change or the query can become invalid. Prefer:

```sql
SELECT
    customer_id,
    SUM(total_amount) AS total_sales
FROM sales_order
GROUP BY customer_id;
```

Similarly, avoid `ORDER BY 1` in long-lived SQL when a named expression is clearer.

## Decomposing a query into meaningful stages

A complex report often performs several conceptual operations:

1. Select the relevant source rows.
2. Calculate a metric at a defined grain.
3. Combine the metric with descriptive data.
4. Filter or rank the result.
5. Present the final columns in a stable order.

A common mistake is to combine all stages into one dense query. Common table expressions (CTEs) can make the stages explicit.

Suppose the business question is: “Which customers spent more than 1,000 across paid orders during 2026?”

```sql
WITH paid_orders_2026 AS (
    SELECT
        order_id,
        customer_id,
        total_amount
    FROM sales_order
    WHERE status = 'paid'
      AND created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
      AND created_at < TIMESTAMPTZ '2027-01-01 00:00:00+00'
),
customer_spend AS (
    SELECT
        customer_id,
        COUNT(*) AS paid_order_count,
        SUM(total_amount) AS total_spend
    FROM paid_orders_2026
    GROUP BY customer_id
)
SELECT
    customer.customer_id,
    customer.customer_name,
    customer_spend.paid_order_count,
    customer_spend.total_spend
FROM customer_spend
JOIN customer
    ON customer.customer_id = customer_spend.customer_id
WHERE customer_spend.total_spend > 1000
ORDER BY
    customer_spend.total_spend DESC,
    customer.customer_id;
```

The first CTE defines the qualifying orders. The second aggregates them to one row per customer. The final query adds customer names and applies the business threshold.\n\n![Query decomposition and grain](../assets/03-query-decomposition-and-grain.svg)

### State the grain of each stage

The grain is what one row represents. It is one of the most important concepts in query review.

| Stage | Grain |
|---|---|
| `paid_orders_2026` | One row per qualifying order |
| `customer_spend` | One row per customer with qualifying orders |
| Final result | One row per qualifying customer |

If the grain is unclear, joins can multiply rows and inflate totals. Before joining two relations, ask what one row represents on each side and whether the join key is unique at the expected level.

### CTEs are not automatically faster

A CTE is primarily a tool for expressing a logical stage. In modern PostgreSQL, eligible non-recursive CTEs may be folded into the surrounding query; materialisation behaviour depends on query shape and directives such as `MATERIALIZED` and `NOT MATERIALIZED`.

Do not assume that every CTE creates a temporary table or that every CTE improves performance. Use `EXPLAIN` and, where appropriate, `EXPLAIN (ANALYZE, BUFFERS)` to investigate actual execution. Remember that `ANALYZE` executes the statement, so use care with statements that modify data.

## Choosing between CTEs, subqueries, and views

Use a CTE when a named intermediate stage makes one statement easier to understand. Use a subquery when the intermediate result is small in conceptual scope and does not need a separate name. Use a view when a stable, reusable query interface is useful across multiple statements or consumers.

Do not split every expression into a separate CTE. Excessive decomposition can make readers jump between many tiny stages. Each stage should represent a meaningful operation or business concept.\n\n![Choosing between CTEs, subqueries, and views](../assets/04-cte-subquery-view-choice.svg)

A correlated subquery can be clear when the question is naturally existential:

```sql
SELECT
    customer.customer_id,
    customer.customer_name
FROM customer
WHERE EXISTS (
    SELECT 1
    FROM sales_order
    WHERE sales_order.customer_id = customer.customer_id
      AND sales_order.status = 'paid'
);
```

This asks whether at least one paid order exists. It avoids joining order rows and then needing `DISTINCT` to remove duplicates. The best formulation still depends on the complete query and data model.

## Aliases: useful, but not cryptic

Aliases reduce repetition in multi-table queries. Use names that preserve meaning:

```sql
SELECT
    customer.customer_name,
    SUM(order_item.quantity * order_item.unit_price) AS item_revenue
FROM customer
JOIN sales_order
    ON sales_order.customer_id = customer.customer_id
JOIN order_item
    ON order_item.order_id = sales_order.order_id
GROUP BY
    customer.customer_id,
    customer.customer_name;
```

For a very long query, aliases such as `c`, `so`, and `oi` can be acceptable if they are introduced consistently and remain easy to map. Avoid aliases like `a`, `b`, and `x` in a query with many joins.

## Common maintainability failures

| Failure | Why it causes trouble | Better practice |
|---|---|---|
| `SELECT *` in application contracts | Schema changes can silently alter returned columns | List required columns |
| Inconsistent naming | Reviewers must repeatedly infer meaning | Publish and follow conventions |
| One-line complex SQL | Hides joins, filters, and grouping | Format by logical clause |
| Cryptic aliases | Makes relationships harder to trace | Use meaningful aliases |
| Unclear aggregation grain | Can produce duplicated totals | State row grain for each stage |
| Too many tiny CTEs | Fragments the logic | Decompose by meaningful business steps |
| Positional grouping and ordering | Fragile when select lists change | Name columns and expressions |
| Formatting used as a substitute for tests | Readability does not prove correctness | Test results and edge cases |

## Practical lab: refactor an opaque report

Assume these tables:

- `customer(customer_id, customer_name)`
- `sales_order(order_id, customer_id, status, created_at, total_amount)`

The task is to produce each customer's paid-order count and paid-order total for 2026, showing only customers with at least three paid orders.

### Starting query

```sql
select c.customer_id,c.customer_name,count(o.order_id),sum(o.total_amount)
from customer c join sales_order o on c.customer_id=o.customer_id
where o.status='paid' and o.created_at>='2026-01-01' and o.created_at<'2027-01-01'
group by 1,2 having count(o.order_id)>=3 order by 4 desc;
```

### Refactored query

```sql
WITH paid_orders_2026 AS (
    SELECT
        order_id,
        customer_id,
        total_amount
    FROM sales_order
    WHERE status = 'paid'
      AND created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
      AND created_at < TIMESTAMPTZ '2027-01-01 00:00:00+00'
),
customer_summary AS (
    SELECT
        customer_id,
        COUNT(order_id) AS paid_order_count,
        SUM(total_amount) AS paid_order_total
    FROM paid_orders_2026
    GROUP BY customer_id
)
SELECT
    customer.customer_id,
    customer.customer_name,
    customer_summary.paid_order_count,
    customer_summary.paid_order_total
FROM customer_summary
JOIN customer
    ON customer.customer_id = customer_summary.customer_id
WHERE customer_summary.paid_order_count >= 3
ORDER BY
    customer_summary.paid_order_total DESC,
    customer.customer_id;
```

The explicit time-zone boundaries make the reporting time zone clear. If the business defines a local reporting calendar, convert or construct boundaries using that agreed time zone instead of assuming UTC. The query's aggregation grain is one row per customer.

### Lab tasks

1. Identify the row grain of the source tables and each CTE.
2. Explain why the date predicate uses a half-open interval.
3. Replace the explicit table names with meaningful aliases, then decide whether readability improved.
4. Add a tie-breaker to the ordering and explain why stable ordering matters for reports and pagination.
5. Inspect the query with `EXPLAIN`. Do not claim a performance improvement unless measured evidence supports it.
6. Write down the naming rules your team would apply to a new table, its primary key, a foreign key, a check constraint, and an index.

## Knowledge check

**1. Why is explicit naming usually preferable to cryptic aliases?**

It makes the query's entities and business meaning easier to understand and review.

**2. What does query grain describe?**

What one row represents at a particular stage of a query.

**3. Does a CTE always materialise its result in PostgreSQL?**

No. Eligible CTEs may be inlined; materialisation depends on query shape and explicit directives.

**4. Why avoid positional `GROUP BY 1` in maintainable SQL?**

It relies on select-list position and is less clear when the query changes.

**5. When is a view more appropriate than a CTE?**

When a stable, reusable query interface is needed across multiple statements or consumers.

## Lesson takeaways

- Consistent names make schemas easier to navigate and errors easier to diagnose.
- Formatting should reveal query structure and relationships.
- Explicit columns and named grouping expressions reduce fragility.
- Decompose queries around meaningful business stages and state the grain of each stage.
- CTEs improve expression of intent but are not a guaranteed performance optimisation.
- Validate correctness with tests and performance with execution plans; readability supports engineering quality but does not replace evidence.
\n\n## Further reading\n\n- [PostgreSQL table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) — joins, grouping, and table expressions.\n- [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html) — query structure and grouping syntax.\n- [PostgreSQL CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html) — index definitions and operational considerations.\n