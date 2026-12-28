---
lesson_id: SQL-CH02-L03
title: "ORDER BY and LIMIT"
chapter_id: SQL-CH02
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 30
order: 3
tags: "order-by,sorting,asc,desc,limit,offset,pagination"
---

# ORDER BY and LIMIT

## Why This Lesson Matters

A query can return the correct rows and still be difficult to use if they arrive in an unhelpful order. A shop owner may need the most expensive orders first, a list of customers in alphabetical order, or only the latest few records. ORDER BY controls the order of a result, while LIMIT controls how many rows are returned.

In Lesson 2, WHERE selected rows that met conditions. Now we will decide how to arrange those rows and how many to show.

## SQL Does Not Promise an Order by Default

A relational table represents a set of rows, not a numbered page in a notebook. A database may store, retrieve, or display rows in an order that appears stable during one test, but that is not a promise.

This query does not request an order:

~~~sql
SELECT id, name, email
FROM users;
~~~

Do not assume that it returns users by id, insertion time, or name. If the order matters to the task, state it with ORDER BY.

## Sort with ORDER BY

ORDER BY is followed by one or more sort expressions:

~~~sql
SELECT id, name
FROM users
ORDER BY name;
~~~

PostgreSQL sorts in ascending order by default. For text, that means the database's collation rules determine the order. For numbers, smaller values come before larger values.

It is clearer to write ASC when ascending order is intended:

~~~sql
SELECT id, name
FROM users
ORDER BY name ASC;
~~~

Use DESC for descending order:

~~~sql
SELECT id, user_id, total
FROM orders
ORDER BY total DESC;
~~~

This puts the largest order total first.

ASC and DESC apply to one sort expression at a time. If several columns are listed, each can have its own direction.

## Sort by More Than One Column

Suppose a report should group orders by customer and show the largest order first within each customer. Use a primary sort key followed by a tie-breaker:

~~~sql
SELECT id, user_id, total
FROM orders
ORDER BY user_id ASC, total DESC, id ASC;
~~~

PostgreSQL first sorts by user_id. When two rows have the same user_id, it compares total in descending order. If both user_id and total are equal, it uses id in ascending order.

The final id provides a stable tie-breaker because id is unique in the orders table. This matters when the result must be repeatable.

### Why a Tie-Breaker Matters

Imagine two orders both have a total of 500.00. If the query sorts only by total, the database is free to return either order first. To make the order predictable, add a unique column:

~~~sql
SELECT id, total
FROM orders
ORDER BY total DESC, id ASC;
~~~

For many reports, the combination of sort expressions should uniquely determine the row order. A primary key is often a useful final tie-breaker.

## Sort Using an Expression or an Alias

ORDER BY can use an expression:

~~~sql
SELECT id, total
FROM orders
ORDER BY total * 1.10 DESC;
~~~

It can also use an output alias defined in the SELECT list:

~~~sql
SELECT
    id,
    total * 1.10 AS amount_with_charge
FROM orders
ORDER BY amount_with_charge DESC, id ASC;
~~~

Using a meaningful alias can make the intention clearer. Avoid ordering by a numeric column position such as ORDER BY 2. Although it is accepted by PostgreSQL, it becomes harder to understand when the SELECT list changes.

## Limit the Number of Rows

LIMIT asks PostgreSQL to return at most a certain number of rows:

~~~sql
SELECT id, user_id, total
FROM orders
ORDER BY total DESC, id ASC
LIMIT 5;
~~~

This asks for the five highest-value orders, with id used to break ties. If the query matches only three rows, it returns three. LIMIT does not create additional rows.

Always think about LIMIT together with ORDER BY. This query:

~~~sql
SELECT id, total
FROM orders
LIMIT 5;
~~~

returns five rows when at least five are available, but it does not specify which five. It is not a reliable way to get the five newest, largest, or earliest records. Add an ORDER BY expression that defines what “top five” means.

## Skip Rows with OFFSET

OFFSET tells PostgreSQL how many rows to skip before returning the limited result:

~~~sql
SELECT id, user_id, total
FROM orders
ORDER BY id ASC
LIMIT 10 OFFSET 20;
~~~

This skips the first 20 rows in the requested order and returns up to the next 10. It is often used for page-based results.

Think of a book with ten lines on each page. To show page three, the application skips the first twenty lines and returns the next ten. The important difference is that a database needs a defined order before a page has a dependable meaning.

### Pagination Needs a Stable Order

For pagination, always use an ORDER BY clause with a unique tie-breaker. Without it, the same row might appear on more than one page or be missed when the result order changes.

Even with a stable order, OFFSET pagination can become expensive for very deep pages because the database still has to find and pass over the skipped rows. The SQL application chapter later introduces keyset pagination as an alternative for larger data sets.

Also remember that rows can be inserted or deleted between separate page requests. When the underlying data changes, page boundaries may shift. This is a data-consistency question, not just a syntax issue.

## NULL Values in Sorting

A sort column can contain NULL. PostgreSQL places NULL values last in ascending order by default and first in descending order by default. Other database systems may use different defaults.

You can make the choice explicit:

~~~sql
SELECT id, name, email
FROM users
ORDER BY email ASC NULLS LAST;
~~~

Or:

~~~sql
SELECT id, name, email
FROM users
ORDER BY email DESC NULLS LAST;
~~~

Explicit NULLS FIRST or NULLS LAST makes reports easier to read and reduces dependence on default behaviour.

## Worked Example: The Shop's Top Orders

The owner asks for the five largest orders. If two orders have the same total, the smaller order ID should appear first.

Translate the request into a sort order and a row limit:

~~~sql
SELECT
    id AS order_id,
    user_id AS customer_id,
    total AS order_amount
FROM orders
ORDER BY total DESC, id ASC
LIMIT 5;
~~~

Before running it, predict:

- The output contains at most five rows.
- The largest total appears first.
- Equal totals are ordered by the smaller id first.
- The stored orders table is not changed.

If only three orders exist, all three are returned in the requested order.

## Common Beginner Mistakes

- **Assuming table rows are already sorted.** A query needs ORDER BY to guarantee its requested order.
- **Using LIMIT without ORDER BY.** It limits the result but does not define which rows are chosen.
- **Forgetting a tie-breaker.** Equal sort values can appear in either order.
- **Reversing ASC and DESC.** ASC is ascending; DESC is descending.
- **Using OFFSET without a stable order.** Page boundaries become unreliable.
- **Believing LIMIT changes stored data.** LIMIT affects only the result returned by the query.
- **Ignoring NULL sort placement.** State NULLS FIRST or NULLS LAST when it matters.

## Practical Exercise

Use the orders and users tables from Chapter 1.

1. Display users sorted by name in ascending order.
2. Display orders from highest total to lowest total.
3. Display orders for user_id in ascending order, with the highest total first within each user.
4. Sort orders by total descending and id ascending.
5. Return only the three highest-value orders.
6. Return the second page of two orders using ORDER BY id, LIMIT 2, and OFFSET 2.
7. Explain why LIMIT 3 without ORDER BY does not necessarily return the three largest orders.
8. If email can be NULL, write a query that sorts email alphabetically and places missing emails last.
9. Explain why a unique tie-breaker is useful when several orders have the same total.

### Answer Guidance

~~~sql
SELECT id, name
FROM users
ORDER BY name ASC;

SELECT id, user_id, total
FROM orders
ORDER BY total DESC;

SELECT id, user_id, total
FROM orders
ORDER BY user_id ASC, total DESC, id ASC;

SELECT id, total
FROM orders
ORDER BY total DESC, id ASC;

SELECT id, total
FROM orders
ORDER BY total DESC, id ASC
LIMIT 3;

SELECT id, user_id, total
FROM orders
ORDER BY id ASC
LIMIT 2 OFFSET 2;

SELECT id, name, email
FROM users
ORDER BY email ASC NULLS LAST;
~~~

LIMIT only chooses a number of rows from the result. ORDER BY defines which rows come first. A unique tie-breaker provides a predictable order when earlier sort values are equal.

## Knowledge Check

1. What does ORDER BY do?
2. What is the default sort direction in PostgreSQL?
3. What does DESC mean?
4. Why should a multi-column sort often end with a unique key?
5. What does LIMIT 5 mean?
6. What does OFFSET 10 do?
7. Why is LIMIT without ORDER BY not a reliable “top ten” query?
8. How can you make NULL placement explicit in PostgreSQL?

### Check Your Understanding

1. It arranges result rows according to one or more sort expressions.
2. Ascending order.
3. Descending order.
4. It makes the order deterministic when earlier sort values are equal.
5. It returns at most five result rows.
6. It skips the first ten rows in the ordered result.
7. It limits the count but does not define which rows are selected.
8. Use NULLS FIRST or NULLS LAST in the ORDER BY expression.

## Summary

ORDER BY controls result order. ASC sorts in ascending order and DESC sorts in descending order. Add a second or third sort expression to break ties. LIMIT caps the number of returned rows, while OFFSET skips rows for page-based results. For reliable reports and pagination, use a stable order with a unique tie-breaker.

## Key Terminology

| Term | Meaning |
|---|---|
| ORDER BY | The clause that sorts query result rows |
| ASC | Ascending sort direction |
| DESC | Descending sort direction |
| Tie-breaker | An additional sort expression used when earlier sort values are equal |
| LIMIT | The maximum number of rows returned |
| OFFSET | The number of ordered rows skipped before returning results |
| Pagination | Dividing a result into smaller pages |
| NULLS FIRST / NULLS LAST | Explicit instructions for where missing values appear in a sort |

## Further Reading

- [PostgreSQL: Sorting Rows](https://www.postgresql.org/docs/current/queries-order.html)
- [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
