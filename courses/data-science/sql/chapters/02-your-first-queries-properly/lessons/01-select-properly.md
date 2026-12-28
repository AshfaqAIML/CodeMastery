---
lesson_id: SQL-CH02-L01
title: "SELECT, Properly"
chapter_id: SQL-CH02
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 30
order: 1
tags: "select,projection,columns,aliases,distinct,expressions"
---

# SELECT, Properly

## Why This Lesson Matters

Imagine opening a spreadsheet with hundreds of columns when you only need a customer's name and email address. Finding the useful information becomes slow and confusing. A SQL query should be just as deliberate: ask for the columns you need, give calculated results clear names, and return only the information that answers the question.

In Chapter 1 you saw the basic shape of a query. This lesson turns that first preview into a skill you can use deliberately.

## What SELECT Does

A relational table stores rows. Each row is a record, and each column stores one kind of value. The SELECT clause chooses which columns or expressions should appear in the result. This is called **projection**: choosing the information you want to see.

Start with the shop database from Chapter 1. Its users table has id, name, and email columns. To display names only, write:

~~~sql
SELECT name
FROM users;
~~~

Read the query as: “Show me the name column from the users table.” The SELECT clause names the output. The FROM clause tells PostgreSQL where the data comes from.

To request more than one column, separate the column names with commas:

~~~sql
SELECT id, name, email
FROM users;
~~~

The order of columns in the SELECT list is the order in which they appear in the result. This does not change the stored table. It changes only the result produced by this query.

## Avoid Using SELECT * as a Habit

An asterisk means “all columns”:

~~~sql
SELECT *
FROM users;
~~~

This is useful when you are exploring an unfamiliar table and want to inspect its structure. It is usually a poor choice for a query that will become part of an application, report, or saved analysis.

There are several reasons:

- You may retrieve private or unnecessary columns by accident.
- The result becomes harder to read when the table gains new columns.
- A query may move more data than the task needs.
- The result's shape is less obvious to someone reviewing your SQL.

Prefer an explicit list when you know what you need:

~~~sql
SELECT name, email
FROM users;
~~~

A practical habit is to explore with SELECT * briefly, inspect the table, and then replace the asterisk with the exact columns the task needs.

## Give Results Clear Names with Aliases

Sometimes the name of a stored column is not the best label for a report. An **alias** is a temporary name given to a result column or table within a query. It does not rename the stored column.

Use AS to make an output label clear:

~~~sql
SELECT
    name AS customer_name,
    email AS contact_email
FROM users;
~~~

The result headings become customer_name and contact_email. The table remains unchanged.

Aliases are especially useful for expressions:

~~~sql
SELECT
    total,
    total * 0.10 AS estimated_tax,
    total * 1.10 AS total_with_tax
FROM orders;
~~~

The query calculates two values for each order. The values are calculated when the query runs; they are not saved back into the orders table.

In PostgreSQL, AS is optional for many aliases, but writing it makes the intention easy to see. Prefer simple, unquoted lowercase aliases such as order_count. Quoted aliases preserve exact letter case and may need to be quoted again when referenced, so avoid quoted output names unless there is a good reason.

## Expressions in the SELECT List

A SELECT list can contain more than stored columns. It can also contain **expressions**: calculations or combinations that produce a value.

For example, calculate a ten-percent service charge:

~~~sql
SELECT
    id,
    total,
    total * 0.10 AS service_charge,
    total + (total * 0.10) AS amount_with_charge
FROM orders;
~~~

A query expression does not alter the stored total. If an order total is 500.00, the result shows a service charge of 50.00 and an amount with charge of 550.00. The stored value remains 500.00.

PostgreSQL also supports combining text with the concatenation operator:

~~~sql
SELECT
    name,
    email,
    name || ' <' || email || '>' AS contact_line
FROM users;
~~~

The operator || joins text values into one output. If one part is NULL, the resulting expression can also become NULL; this is another reason to understand missing values in Lesson 4.

Expressions should answer a clear question. Do not add calculations only because SQL allows them. Make the result easier to understand.

## Removing Duplicate Result Rows with DISTINCT

Sometimes a table contains many rows with the same value in a column. If you want the unique values rather than every occurrence, use DISTINCT:

~~~sql
SELECT DISTINCT user_id
FROM orders;
~~~

If one user has placed several orders, their user_id appears once in this result.

DISTINCT applies to the complete set of expressions in the SELECT list. Compare:

~~~sql
SELECT DISTINCT user_id
FROM orders;

SELECT DISTINCT user_id, total
FROM orders;
~~~

The first query returns each user_id once. The second returns each distinct user_id-and-total combination. A user can appear more than once in the second result if their orders have different totals.

DISTINCT is not a substitute for understanding the data. Before using it, ask why duplicates appear. They may be meaningful records, such as several orders from the same customer. Removing them may hide information you actually need.

## A Query Has No Guaranteed Order Yet

The result of a SELECT statement is not guaranteed to arrive in a particular order unless the query includes ORDER BY. Even if the rows appear in the same order several times during testing, the database is free to return them differently.

For now, remember:

~~~sql
SELECT name
FROM users;
~~~

asks for names, but does not promise alphabetical order. Lesson 3 will teach how to request a deliberate order.

## Worked Example: A Small Shop Report

Suppose the shop owner asks for an order report that shows the order identifier, the customer identifier, and the order amount. They also want to see an estimated five-percent handling charge and the amount including that charge.

Start by identifying the stored columns: id, user_id, and total. Then add two expressions:

~~~sql
SELECT
    id AS order_id,
    user_id AS customer_id,
    total AS order_amount,
    total * 0.05 AS handling_charge,
    total * 1.05 AS amount_with_charge
FROM orders;
~~~

Read the query from the FROM clause: each source row is an order. The SELECT list chooses three stored values and calculates two additional values. Aliases give the output columns report-friendly labels.

Before running it, predict the shape of the result. If orders contains three rows, this query returns three rows and five columns. It does not create new orders or update the stored totals.

## Common Beginner Mistakes

- **Selecting everything by default.** Use explicit columns for stable, readable queries.
- **Treating an alias as a permanent rename.** An alias labels a query result; it does not change the table definition.
- **Forgetting commas.** Each item in the SELECT list must be separated by a comma.
- **Assuming calculations are saved.** Expressions are computed in the query result unless you use a separate data-changing statement.
- **Using DISTINCT without a reason.** It can hide meaningful repeated records.
- **Assuming a natural row order.** Use ORDER BY when order matters.

## Practical Exercise

Use the sql_course database created in Chapter 1.

1. Display the name column from users.
2. Display id, name, and email in that order.
3. Display each order's id and total, labelling them order_id and order_amount.
4. Add an expression that calculates a ten-percent service charge.
5. Add another expression that calculates total plus that service charge.
6. Display each distinct user_id found in orders.
7. Compare the result of SELECT DISTINCT user_id with SELECT DISTINCT user_id, total.
8. Explain why SELECT * is helpful during exploration but should not be the default for a saved report.

### Answer Guidance

~~~sql
SELECT name
FROM users;

SELECT id, name, email
FROM users;

SELECT
    id AS order_id,
    total AS order_amount,
    total * 0.10 AS service_charge,
    total * 1.10 AS total_with_charge
FROM orders;

SELECT DISTINCT user_id
FROM orders;

SELECT DISTINCT user_id, total
FROM orders;
~~~

The distinct user list contains one row per user who has an order. The user-and-total list contains one row for each unique combination, so a user with orders of different values may appear more than once.

## Knowledge Check

1. What does the SELECT clause choose?
2. What is projection?
3. Why is SELECT * often unsuitable for a production report?
4. Does AS rename a stored column?
5. What happens when an arithmetic expression appears in the SELECT list?
6. What does DISTINCT remove?
7. Does DISTINCT apply only to the first selected column?
8. Does SELECT guarantee a row order if ORDER BY is absent?

### Check Your Understanding

1. It chooses the columns and expressions shown in the query result.
2. Projection means selecting the information or columns needed from a table.
3. It may retrieve unnecessary data, expose unneeded columns, and make the result shape unstable.
4. No. It gives a temporary output label within the query.
5. The expression is calculated for each relevant row in the result; it does not update the stored row.
6. It removes duplicate result rows.
7. No. It applies to the complete set of selected expressions.
8. No. ORDER BY is required when the order matters.

## Summary

SELECT chooses the values that appear in a query result. List the columns you need, use aliases to label outputs clearly, and use expressions for useful calculations. DISTINCT removes duplicate result rows, but it should be used only when that is the intended meaning. A SELECT query does not promise row order unless it includes ORDER BY.

## Key Terminology

| Term | Meaning |
|---|---|
| SELECT | The clause that chooses result columns and expressions |
| Projection | Selecting the information needed from a table |
| SELECT list | The comma-separated columns and expressions after SELECT |
| Alias | A temporary name for a result column or table in a query |
| Expression | A calculation or combination that produces a value |
| DISTINCT | A keyword that removes duplicate result rows |
| Result set | The rows and columns returned by a query |

## Further Reading

- [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
- [PostgreSQL: Lists of SELECT output expressions](https://www.postgresql.org/docs/current/queries-select-lists.html)
