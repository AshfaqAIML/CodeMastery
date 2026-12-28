---
lesson_id: SQL-CH05-L04
title: "Subqueries versus Joins"
chapter_id: SQL-CH05
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 4
tags: "sql,subqueries,joins,exists,query-design,postgresql"
---

# Subqueries versus Joins

## Why This Lesson Matters

You now know how to use subqueries, correlated subqueries, and CTEs. You also know how to join tables. A practical question remains: when should you choose one form instead of another?

A query may be written in several valid ways. One version may use a JOIN, another may use EXISTS, and a third may define a CTE first. The correct choice depends on the meaning of the question, the shape of the result, and how easily another person can understand the SQL.

Think of taking a journey. You can reach the same place using different roads, but the best route depends on where you start, what you need to visit, and whether you want the simplest path. SQL offers different query structures too. Choose the form that expresses the requirement clearly, then check its performance when necessary.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain when a JOIN, EXISTS, scalar subquery, or CTE is appropriate.
- Distinguish "show related rows" from "test whether a related row exists".
- Predict how one-to-many joins can multiply result rows.
- Recognise when DISTINCT is correcting the requested result and when it is hiding a faulty join.
- Avoid the NOT IN and NULL trap when checking for missing relationships.
- Make a reasoned query choice without assuming one form is always faster.

## Start with the Question, Not the Syntax

Before choosing a query structure, translate the business request into a sentence about one result row.

Ask:

1. Do I need columns from both tables?
2. Do I need one output row for every matching pair?
3. Do I only need to know whether a related row exists?
4. Do I need one value, such as an average or maximum, from another query?
5. Would naming an intermediate calculation make the statement easier to follow?

Those answers usually point to a sensible structure.

## When a JOIN Is the Clear Choice

Use a JOIN when the output needs columns from related rows.

Question: "Show every order beside the name of the customer who placed it."

~~~sql
SELECT
    o.id AS order_id,
    u.name AS customer_name,
    o.total
FROM orders AS o
JOIN users AS u
    ON u.id = o.user_id
ORDER BY o.id;
~~~

The query needs order details and the matching customer name. A JOIN makes that relationship visible and returns one row for each matching order.

A join is also natural when you need a row for every matching pair. In a one-to-many relationship, the parent row repeats once for each matching child row. That is correct when one output row represents one order, one item, or one related pair.

## When EXISTS Is the Clear Choice

Use EXISTS when the question asks only whether at least one related row exists.

Question: "Show every customer who has placed at least one order."

~~~sql
SELECT
    u.id,
    u.name
FROM users AS u
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.user_id = u.id
)
ORDER BY u.id;
~~~

The output needs customer columns only. It does not need order details. EXISTS keeps each qualifying user once, even if that user has many orders.

Compare it with the JOIN version:

~~~sql
SELECT
    u.id,
    u.name
FROM users AS u
JOIN orders AS o
    ON o.user_id = u.id
ORDER BY u.id;
~~~

A customer with several orders appears several times. That is not a bug in JOIN; the query returns one row per matching user-order pair. It is simply a different result shape from the original question.

You could add DISTINCT to the JOIN query to return each customer once:

~~~sql
SELECT DISTINCT
    u.id,
    u.name
FROM users AS u
JOIN orders AS o
    ON o.user_id = u.id
ORDER BY u.id;
~~~

That is valid, but EXISTS communicates the existence question more directly. Do not add DISTINCT automatically just because a join repeats a parent row. First decide whether the repeated rows represent meaningful pairs.

## When a Scalar Subquery Is the Clear Choice

Use a scalar subquery when one value from another query is needed.

Question: "Show orders whose total is greater than the average order total."

~~~sql
SELECT
    id,
    total
FROM orders
WHERE total > (
    SELECT AVG(total)
    FROM orders
)
ORDER BY total DESC;
~~~

The average is one value. A scalar subquery fits the comparison naturally.

You could also calculate the average in a CTE and join the one-row result to orders. That can be useful when the named value is used in several places or when it makes the query easier to read. For one short comparison, the scalar subquery is often more direct.

## When a CTE Helps

Use a CTE when a query has a meaningful intermediate step that deserves a name.

Question: "Calculate spending per user, then show the customers whose spending is at least 500."

~~~sql
WITH customer_totals AS (
    SELECT
        user_id,
        SUM(total) AS total_spent
    FROM orders
    GROUP BY user_id
)
SELECT
    u.name,
    customer_totals.total_spent
FROM customer_totals
JOIN users AS u
    ON u.id = customer_totals.user_id
WHERE customer_totals.total_spent >= 500
ORDER BY customer_totals.total_spent DESC;
~~~

The CTE names the customer-level calculation. The main query then reads that intermediate result and joins it to the customer table.

A CTE is especially helpful when the same calculated result is used in several steps, or when a deeply nested statement becomes difficult to follow. Do not create a CTE for every small expression. A good query is clear, not merely divided into many blocks.

## Compare the Result Shapes

The same two tables can produce different numbers of rows depending on the question.

| Form | Main purpose | Typical result shape |
|---|---|---|
| INNER JOIN | Return matching row combinations | One row per matching pair |
| LEFT JOIN | Preserve every left row and attach matches | One row per left row or matching pair |
| EXISTS | Check whether at least one related row exists | Outer rows that have a match |
| NOT EXISTS | Check that no related row exists | Outer rows without a match |
| Scalar subquery | Supply one value to an expression | The outer query's result, using that value |
| CTE | Name an intermediate query result | Depends on the main query that uses it |

The typical result shape matters more than the number of SQL lines. Choose the structure that naturally returns the rows you mean to describe.

## Avoid NOT IN When NULL Can Appear

A common mistake is using NOT IN to find users with no orders:

~~~sql
SELECT id, name
FROM users
WHERE id NOT IN (
    SELECT user_id
    FROM orders
);
~~~

This may work if every value returned by the inner query is non-NULL. But if the list contains NULL, SQL's three-valued logic can cause non-matching comparisons to become UNKNOWN. WHERE keeps only TRUE rows, so the query may return no rows even though some users have no orders.

The safer absence test is often NOT EXISTS:

~~~sql
SELECT
    u.id,
    u.name
FROM users AS u
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.user_id = u.id
);
~~~

The inner query checks for an order that matches the current user. NOT EXISTS keeps the user when no matching row is found. It does not rely on a list whose NULL values change the result of NOT IN.

You can also use LEFT JOIN with a NULL check, as taught in Chapter 3:

~~~sql
SELECT
    u.id,
    u.name
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
WHERE o.id IS NULL;
~~~

All three patterns can be appropriate, but NOT EXISTS is a clear default for many "no related row exists" questions.

## Performance: Do Not Guess from the Syntax

It is tempting to memorise rules such as "joins are always faster than subqueries" or "CTEs are always slower". These blanket statements are unreliable.

PostgreSQL can transform different SQL forms into similar plans. Performance depends on table sizes, indexes, data distribution, filters, database statistics, and the plan selected by the optimizer. A query that reads well is a strong starting point, but important performance questions should be measured.

Chapter 8 will teach you to use EXPLAIN and compare execution plans. Until then:

- Prefer EXISTS when you need existence rather than related columns.
- Prefer JOIN when you need columns from matching rows.
- Prefer a scalar subquery when one calculated value is required.
- Prefer a CTE when a named intermediate result makes the steps clearer.
- Verify the result before comparing speed.

## A Practical Decision Checklist

Use this sequence before writing a query:

1. State what one output row should represent.
2. Identify which tables contain the required facts.
3. If you need columns from matching rows, use a JOIN.
4. If you only need to test for a match, use EXISTS.
5. If you need to test for no match, use NOT EXISTS or a carefully written LEFT JOIN anti-join.
6. If you need one value, use a scalar subquery.
7. If a calculation should be named and reused in a larger statement, consider a CTE.
8. Predict row counts and test edge cases, including duplicates and NULLs.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Choosing syntax before understanding the required output | Different forms can return different row shapes | Describe one output row first |
| Using JOIN when only existence is needed | A one-to-many join may repeat outer rows | Consider EXISTS |
| Using EXISTS when related columns are required | EXISTS does not attach inner query columns to the output | Use JOIN |
| Assuming DISTINCT always fixes a join | It may hide incorrect relationships or remove meaningful distinctions | Verify cardinality and result grain |
| Using NOT IN with a nullable inner result | NULL may cause UNKNOWN comparisons | Prefer NOT EXISTS for absence checks |
| Believing joins are always faster | The optimizer may choose equivalent strategies | Compare plans when performance matters |
| Creating many unnecessary CTEs | Extra layers can obscure simple logic | Name only meaningful steps |

## Practical Exercise

Use users and orders.

1. Write a JOIN query that displays each order with the customer name.
2. Write an EXISTS query that returns users who have at least one order.
3. Compare how many times Amina appears in each result and explain why.
4. Write a NOT EXISTS query that returns users with no orders.
5. Write a scalar subquery to find orders above the overall average.
6. Rewrite the average query using a CTE.
7. Explain when a CTE makes a query easier to understand.
8. Explain why "joins are always faster" is not a reliable rule.
9. Describe the risk of NOT IN when the inner result may contain NULL.

### Answer Guidance

A JOIN that shows order details and a customer name is:

~~~sql
SELECT o.id AS order_id, u.name, o.total
FROM orders AS o
JOIN users AS u
    ON u.id = o.user_id;
~~~

An EXISTS query that returns each customer once is:

~~~sql
SELECT u.id, u.name
FROM users AS u
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.user_id = u.id
);
~~~

The JOIN returns one row per matching order, so Amina appears once for each of her orders. EXISTS tests whether at least one order exists, so Amina appears once.

A scalar query uses AVG inside a comparison. A CTE version can name the average before the main query uses it. These forms are equivalent in intent; choose the one that best explains the task and compare plans when performance matters.

## Knowledge Check

1. When is JOIN the clearest choice?
2. When is EXISTS the clearest choice?
3. Why might a JOIN repeat a customer row?
4. What does a scalar subquery provide?
5. When is a CTE useful?
6. Why can NOT IN behave unexpectedly when the inner query returns NULL?
7. What alternative often expresses "there is no related row" clearly?
8. Are joins always faster than subqueries?
9. What should you decide before choosing the SQL structure?

### Check Your Understanding

1. When output columns from related rows are required.
2. When the question asks only whether a related row exists.
3. Because one customer can match several orders, producing one row per pair.
4. One value, such as an average or maximum, for use in an expression.
5. When a meaningful intermediate result should be named and used in a larger statement.
6. NULL can make a comparison UNKNOWN, and WHERE removes UNKNOWN rows.
7. NOT EXISTS, or a LEFT JOIN with a NULL check on a non-nullable key.
8. No. The plan and data determine performance; measure when needed.
9. What one output row should represent and which facts the result must contain.

## Summary

JOIN, EXISTS, scalar subqueries, and CTEs solve related but different problems. JOIN is natural when you need columns from matching rows. EXISTS tests whether a match exists without multiplying the outer result. A scalar subquery supplies one value, while a CTE names an intermediate query result. Avoid NOT IN when NULL may appear in its list unless you handle NULL deliberately. There is no universal speed rule: choose clear, correct SQL first, then measure important performance questions.

## Key Terminology

| Term | Meaning |
|---|---|
| Result shape | The columns and rows returned by a query |
| Result grain | The real-world meaning of one output row |
| JOIN | Combines related rows from tables |
| EXISTS | Tests whether a subquery returns at least one row |
| NOT EXISTS | Tests whether a subquery returns no rows |
| Scalar subquery | A subquery that returns one value |
| CTE | A named query result available within one statement |
| Fan-out | Row multiplication caused when one row matches several related rows |
| Query plan | The database's chosen strategy for executing a query |
| Optimizer | The database component that chooses an execution plan |

## Further Reading

- [PostgreSQL Documentation: Table Expressions and Joins](https://www.postgresql.org/docs/current/queries-table-expressions.html)
- [PostgreSQL Documentation: Subquery Expressions](https://www.postgresql.org/docs/current/functions-subquery.html)
- [PostgreSQL Documentation: WITH Queries](https://www.postgresql.org/docs/current/queries-with.html)
- [PostgreSQL Documentation: EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
