---
lesson_id: SQL-CH16-L02
title: "EXISTS and NOT EXISTS for Relationship Tests"
chapter_id: SQL-CH16
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 105
order: 2
tags: "sql,postgresql,exists,not-exists,semi-join,anti-join,correlated-subquery"
---

# EXISTS and NOT EXISTS for Relationship Tests

## Why This Lesson Matters

A shop owner may ask: "Which customers have placed an order?" Another manager may ask the opposite: "Which customers have never placed an order?" These questions are about relationships between rows. They do not necessarily require the details of every matching order; they require a yes-or-no answer about whether a related row exists.

EXISTS and NOT EXISTS express these relationship tests directly. They are especially useful when a join could multiply rows, when missing relationships must be found, or when the question is naturally about presence or absence. Earlier in the course, you met a basic correlated EXISTS query. This lesson develops that idea into a practical pattern for reliable relationship checks and data reconciliation.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain EXISTS as a test for whether a subquery returns rows.
- Use a correlated EXISTS predicate to retain outer rows with matching records.
- Use NOT EXISTS to find missing relationships.
- Explain the difference between a relationship test and a join that returns related details.
- Avoid duplicate outer rows when several related rows match.
- Use multiple EXISTS predicates to test separate requirements.
- Compare NOT EXISTS with LEFT JOIN anti-join patterns.
- Explain why NOT IN can behave unexpectedly when its subquery includes NULL.
- Read the intended relationship from the correlation condition.

## Prerequisites and Practice Dataset

You should know subqueries and joins from Chapters 3 and 5. The following inline dataset represents customers, orders, and support tickets. Every row is defined here, so the examples do not rely on hidden tables.

~~~sql
WITH customers(customer_id, customer_name) AS (
    VALUES
        (1, 'Amina'),
        (2, 'Bilal'),
        (3, 'Sara'),
        (4, 'Zoya')
),
orders(order_id, customer_id, order_total) AS (
    VALUES
        (101, 1, 250::numeric),
        (102, 1, 900::numeric),
        (103, 2, 500::numeric)
)
SELECT *
FROM customers;
~~~

Customer Amina has two orders, Bilal has one, and Sara and Zoya have none. That difference lets us see why a relationship test is not the same as returning joined rows.

## EXISTS: Does at Least One Related Row Exist?

EXISTS takes a subquery and returns TRUE when that subquery returns at least one row. It returns FALSE when no row is returned. The values selected inside the subquery are not normally important; the existence of a row is what matters.

~~~sql
WITH customers(customer_id, customer_name) AS (
    VALUES (1, 'Amina'), (2, 'Bilal'), (3, 'Sara'), (4, 'Zoya')
),
orders(order_id, customer_id, order_total) AS (
    VALUES
        (101, 1, 250::numeric),
        (102, 1, 900::numeric),
        (103, 2, 500::numeric)
)
SELECT
    c.customer_id,
    c.customer_name
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.customer_id
)
ORDER BY c.customer_id;
~~~

The inner query refers to c.customer_id from the outer query. This is the correlation: each customer is tested against the order rows for that customer's ID. The result contains Amina and Bilal.

The expression uses SELECT 1 because the selected value is not the purpose of the test. SELECT order_id would also work. EXISTS does not return the order rows or count them; it returns a Boolean decision for the outer row.

![EXISTS relationship test](../assets/06-exists-relationship-test.svg)

## EXISTS Prevents Duplicate Outer Rows

A normal inner join returns one result row for every matching pair. Because Amina has two orders, joining customers to orders produces Amina twice:

~~~sql
WITH customers(customer_id, customer_name) AS (
    VALUES (1, 'Amina'), (2, 'Bilal'), (3, 'Sara')
),
orders(order_id, customer_id) AS (
    VALUES (101, 1), (102, 1), (103, 2)
)
SELECT c.customer_id, c.customer_name
FROM customers AS c
JOIN orders AS o
  ON o.customer_id = c.customer_id
ORDER BY c.customer_id;
~~~

That is correct if the question is to return each customer-order pair. It is not the desired shape if the question is only "Which customers have orders?"

EXISTS keeps one outer customer row when at least one match is found, regardless of how many related rows exist. This is often called a semi-join pattern: the related table filters the outer rows without contributing repeated output rows.

![EXISTS versus join row counts](../assets/07-exists-versus-join.svg)

Do not use EXISTS when you need columns from the matching order. In that case, use a JOIN or a separate subquery that returns the required values.

## NOT EXISTS: Find Rows Without a Match

NOT EXISTS is TRUE when the correlated subquery returns no rows. It expresses the missing-relationship question:

~~~sql
WITH customers(customer_id, customer_name) AS (
    VALUES (1, 'Amina'), (2, 'Bilal'), (3, 'Sara'), (4, 'Zoya')
),
orders(order_id, customer_id) AS (
    VALUES (101, 1), (102, 1), (103, 2)
)
SELECT
    c.customer_id,
    c.customer_name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.customer_id
)
ORDER BY c.customer_id;
~~~

The result contains Sara and Zoya. No order row matches either customer's ID.

This is an anti-join pattern: it finds rows on one side for which no related row exists on the other side. It is useful for finding customers without orders, products without sales, employees without assigned shifts, and imported records without a matching master record.

![NOT EXISTS anti-join](../assets/08-not-exists-anti-join.svg)

## Add Conditions Inside the Relationship Test

The relationship may need more than a simple ID match. Suppose the question is "Which customers have at least one paid order worth more than 500?"

~~~sql
WITH customers(customer_id, customer_name) AS (
    VALUES (1, 'Amina'), (2, 'Bilal'), (3, 'Sara')
),
orders(order_id, customer_id, status, order_total) AS (
    VALUES
        (101, 1, 'paid', 250::numeric),
        (102, 1, 'paid', 900::numeric),
        (103, 2, 'pending', 750::numeric),
        (104, 3, 'paid', 600::numeric)
)
SELECT c.customer_id, c.customer_name
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.customer_id
      AND o.status = 'paid'
      AND o.order_total > 500
);
~~~

Amina and Sara qualify. Bilal has an order worth more than 500, but it is pending and therefore does not satisfy the full relationship condition.

Put every requirement that defines the related match inside the subquery. Conditions outside EXISTS filter the outer rows after the relationship test and may answer a different question.

## Multiple Relationship Requirements

Some questions require two independent relationships. For example: "Show customers who have at least one order and at least one support ticket."

~~~sql
WITH customers(customer_id, customer_name) AS (
    VALUES (1, 'Amina'), (2, 'Bilal'), (3, 'Sara')
),
orders(order_id, customer_id) AS (
    VALUES (101, 1), (102, 2)
),
tickets(ticket_id, customer_id) AS (
    VALUES (501, 1), (502, 3)
)
SELECT c.customer_id, c.customer_name
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.customer_id
)
AND EXISTS (
    SELECT 1
    FROM tickets AS t
    WHERE t.customer_id = c.customer_id
);
~~~

Only Amina meets both requirements. This structure is often clearer than joining both related tables, which could multiply rows when a customer has several orders and several tickets.

You can also express an OR requirement by combining EXISTS predicates with OR, as long as the business question really means either relationship is sufficient.

## NOT EXISTS Versus LEFT JOIN ... IS NULL

Chapter 3 introduced the outer-join form:

~~~sql
SELECT c.customer_id, c.customer_name
FROM customers AS c
LEFT JOIN orders AS o
  ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;
~~~

This works when order_id is guaranteed non-NULL for every real order row, such as a primary key. The LEFT JOIN preserves customers with no matching order, and the NULL check identifies those unmatched rows.

NOT EXISTS often makes the intent more direct:

~~~sql
SELECT c.customer_id, c.customer_name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.customer_id
);
~~~

Both are valid relationship tests. Choose the version that best communicates the query and verify performance with EXPLAIN when the tables are large. Do not assume that one syntax is always faster; PostgreSQL's planner can transform equivalent forms.

## Why NOT IN Can Be Dangerous with NULL

A common alternative is:

~~~sql
WHERE customer_id NOT IN (
    SELECT customer_id
    FROM orders
)
~~~

This can behave unexpectedly if the subquery returns a NULL customer_id. When no equal value is found but the set contains NULL, the NOT IN result may be UNKNOWN rather than TRUE. Because WHERE keeps only TRUE, a row you expected to appear may be filtered out.

NOT EXISTS avoids this particular NULL trap because it asks whether a matching row exists under the explicit correlation condition. The relationship column should still have a deliberate NULL policy, but the query does not turn a single unrelated NULL into an unknown comparison against every outer ID.

![NOT IN NULL trap](../assets/09-not-in-null-trap.svg)

## Indexes and Query Plans

Relationship checks often compare a foreign key in the inner query with a key from the outer query. An index on the related table's lookup column may help, but whether it is useful depends on table size, row distribution, conditions, and the chosen execution plan.

Do not assume that EXISTS literally executes the inner query once for every outer row. A correlated subquery describes the logical relationship. PostgreSQL may transform it into a semi-join or anti-join plan. Use EXPLAIN (and EXPLAIN ANALYZE in a safe environment) to inspect what the database actually chooses.

## Common Mistakes

- **Selecting inner columns as though EXISTS returns them.** EXISTS returns a Boolean test; use a join for related details.
- **Using a join when only existence is required.** Multiple matches can duplicate outer rows.
- **Forgetting the correlation condition.** Without it, EXISTS may test the same unrelated rows for every outer record.
- **Putting a filter in the wrong query level.** A condition inside EXISTS defines the match; a condition outside filters outer rows.
- **Using NOT IN without a NULL policy.** A NULL in the subquery can make the predicate UNKNOWN.
- **Checking a nullable column after a LEFT JOIN.** Use a non-nullable key to identify an unmatched row.
- **Assuming a fixed physical execution strategy.** Inspect the plan rather than assuming one execution per outer row.
- **Assuming EXISTS counts matches.** It only tests whether at least one row exists.

## Practice Exercises

### Exercise A — Customers with orders

Use EXISTS to return each customer who has at least one order.

### Exercise B — Customers without paid orders

Use NOT EXISTS to return customers for whom no paid order exists.

### Exercise C — Two relationships

Return customers who have at least one order and at least one support ticket.

### Exercise D — Explain the NULL trap

Explain why NOT IN can stop returning expected rows when its subquery includes NULL, and rewrite the relationship test with NOT EXISTS.

## Worked Answers

**Exercise A**

~~~sql
SELECT c.customer_id, c.customer_name
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.customer_id
);
~~~

**Exercise B**

~~~sql
SELECT c.customer_id, c.customer_name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.customer_id
      AND o.status = 'paid'
);
~~~

**Exercise C**

Use two separate EXISTS expressions joined with AND, as shown in the multiple-relationship example.

**Exercise D**

A NULL in the NOT IN set can make a non-match comparison UNKNOWN. Use NOT EXISTS with a matching predicate to test the relationship directly.

## Summary

EXISTS asks whether a related query returns at least one row; NOT EXISTS asks whether it returns none. These predicates are useful when the question is about a relationship, not about returning matching detail rows. They avoid duplicate outer rows that can arise from joining one-to-many relationships. NOT EXISTS is also a clear way to express anti-join requirements and avoids the common NOT IN trap involving NULL. Read the correlation condition carefully and inspect actual query plans for performance decisions.

## Key Terminology

- **Correlated subquery:** A subquery that refers to a value from an outer query.
- **EXISTS:** A predicate that is TRUE when its subquery returns at least one row.
- **NOT EXISTS:** A predicate that is TRUE when its subquery returns no rows.
- **Semi-join:** A relationship test that retains left-side rows when a match exists without returning all matching right-side rows.
- **Anti-join:** A relationship test that retains left-side rows when no match exists.
- **Correlation condition:** The predicate connecting the inner query to the current outer row.
- **NULL trap:** An unexpected UNKNOWN result caused by NULL participating in a comparison.

## Knowledge Check

1. What does EXISTS test?
2. Why is SELECT 1 commonly used inside EXISTS?
3. How does EXISTS differ from an inner join when several related rows match?
4. What kind of rows does NOT EXISTS return?
5. What is an anti-join pattern?
6. When is LEFT JOIN ... IS NULL a valid alternative?
7. Why can NOT IN fail to return expected rows when its subquery contains NULL?
8. How do you test two separate relationships at the same time?
9. Does a correlated subquery guarantee one literal inner execution per outer row?
10. When should you use a JOIN rather than EXISTS?

## Further Reading

- [PostgreSQL Subquery Expressions](https://www.postgresql.org/docs/current/functions-subquery.html)
- [PostgreSQL SELECT and Join Expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html)
- [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html)
