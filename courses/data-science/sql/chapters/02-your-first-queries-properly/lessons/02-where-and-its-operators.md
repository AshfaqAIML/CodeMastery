---
lesson_id: SQL-CH02-L02
title: "WHERE and Its Operators"
chapter_id: SQL-CH02
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 2
tags: "where,comparison,between,in,like,and,or,not,filtering"
---

# WHERE and Its Operators

## Why This Lesson Matters

A shop owner rarely wants every order in the database. They may want only orders above a certain amount, orders placed by a particular customer, or customers whose names begin with a certain letter. The WHERE clause lets you describe which rows qualify.

In Lesson 1, SELECT chose the columns to display. WHERE decides which source rows should be included. Think of looking through a filing cabinet: SELECT chooses which details to copy from each folder, while WHERE decides which folders to take.

## The Basic Pattern

A condition is a statement that can be evaluated for a row. WHERE keeps rows whose condition is TRUE.

~~~sql
SELECT id, user_id, total
FROM orders
WHERE total >= 500;
~~~

PostgreSQL checks the condition for each order. An order with a total of 499.00 does not qualify; an order with a total of 500.00 does qualify because the comparison is greater than or equal to 500.

The WHERE clause belongs after FROM and any JOIN clauses, and before GROUP BY, HAVING, ORDER BY, and LIMIT:

~~~sql
SELECT ...
FROM ...
WHERE ...
ORDER BY ...;
~~~

The clause order is part of SQL syntax. Do not place WHERE before FROM.

## Comparison Operators

Comparison operators compare values of compatible types.

| Operator | Meaning |
|---|---|
| = | Equal to |
| <> | Not equal to |
| != | Not equal to; accepted by PostgreSQL as an alternative to <> |
| > | Greater than |
| < | Less than |
| >= | Greater than or equal to |
| <= | Less than or equal to |

Examples using the shop database:

~~~sql
SELECT id, total
FROM orders
WHERE total = 499.00;

SELECT id, total
FROM orders
WHERE total <> 499.00;

SELECT id, total
FROM orders
WHERE total < 1000.00;
~~~

For text values, comparisons depend on the database's collation and comparison rules. A beginner-friendly way to remember the equal comparison is to put text values in single quotes:

~~~sql
SELECT id, name
FROM users
WHERE name = 'Amina';
~~~

Text values need quotes. Column names do not. Numeric values are normally written without quotes. Do not compare numbers as if they were text: the values '100' and '20' are strings, not the same kind of values as the numbers 100 and 20.

## Combine Conditions with AND, OR, and NOT

Use AND when every condition must be true:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE total >= 500
  AND user_id = 1;
~~~

The order must belong to user 1 and have a total of at least 500.

Use OR when either condition may be true:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE user_id = 1
   OR user_id = 2;
~~~

Use NOT to reverse a condition:

~~~sql
SELECT id, total
FROM orders
WHERE NOT (total < 500);
~~~

This returns rows for which total is not less than 500, subject to the rules for missing values covered in Lesson 4.

### Parentheses Make Your Intention Clear

AND is evaluated before OR in SQL. This can surprise beginners:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE user_id = 1
   OR user_id = 2
  AND total >= 500;
~~~

This is interpreted as user_id = 1 OR (user_id = 2 AND total >= 500). If your intention is to find either user 1 or user 2 and require both to have orders of at least 500, write:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE (user_id = 1 OR user_id = 2)
  AND total >= 500;
~~~

Parentheses are not just decoration. They show the intended logic to the database and to the person reading your query.

## Filter a Range with BETWEEN

BETWEEN checks whether a value is inside a range, including both endpoints:

~~~sql
SELECT id, total
FROM orders
WHERE total BETWEEN 250 AND 1000;
~~~

This is equivalent to:

~~~sql
SELECT id, total
FROM orders
WHERE total >= 250
  AND total <= 1000;
~~~

An amount exactly equal to 250 or 1000 is included. This is called an **inclusive range**.

For dates, the same idea applies, but be careful when the column contains a timestamp with a time of day. A date boundary such as the last day of a month may not include every time on that day if you compare it to a timestamp using an endpoint at midnight. We will practise date and time handling in Chapter 9.

## Match Any Value in a List with IN

IN checks whether a value matches one of the values in a list:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE user_id IN (1, 2, 5);
~~~

This is usually clearer than writing several OR comparisons:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE user_id = 1
   OR user_id = 2
   OR user_id = 5;
~~~

NOT IN means the value must not match any member of the list:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE user_id NOT IN (4, 6);
~~~

A warning for later: NULL values inside a NOT IN list can make the condition UNKNOWN and unexpectedly remove rows. Lesson 4 explains why. For now, avoid putting NULL into an IN or NOT IN list unless you deliberately handle its logic.

## Search Text Patterns with LIKE

LIKE checks whether a text value matches a pattern. It supports two special characters:

- Percent sign (%) matches any sequence of zero or more characters.
- Underscore (_) matches exactly one character.

Find users whose names begin with A:

~~~sql
SELECT id, name
FROM users
WHERE name LIKE 'A%';
~~~

Find email addresses ending with example.test:

~~~sql
SELECT id, email
FROM users
WHERE email LIKE '%@example.test';
~~~

Find names with exactly four characters, where the second character is a:

~~~sql
SELECT name
FROM users
WHERE name LIKE '_a__';
~~~

A common mistake is to assume LIKE searches for a pattern anywhere automatically. The percent sign is what allows other characters before or after the pattern. LIKE 'A' matches only the exact text A; LIKE 'A%' matches text that begins with A.

PostgreSQL also provides ILIKE for case-insensitive pattern matching:

~~~sql
SELECT name
FROM users
WHERE name ILIKE 'a%';
~~~

ILIKE is a PostgreSQL extension, not portable SQL across every database system. In a cross-database application, check the behaviour supported by your target DBMS.

## A Complete Filtering Example

The shop owner asks: “Show orders for users 1 or 2, but only where the order amount is between 250 and 1500. Display the largest amount first.”

The filtering part is:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE user_id IN (1, 2)
  AND total BETWEEN 250 AND 1500;
~~~

The query uses IN to choose the customer IDs and BETWEEN to set the inclusive amount range. Lesson 3 will add the requested ordering.

Before running a query, translate the request into conditions. Ask: which rows qualify? Then write each condition and combine them with parentheses when needed.

## Common Beginner Mistakes

- **Forgetting quotes around text values.** Write name = 'Amina', not name = Amina.
- **Using = for a range.** Use BETWEEN or comparison operators for ranges.
- **Forgetting the endpoints are included.** BETWEEN includes both boundary values.
- **Mixing AND and OR without parentheses.** Make the intended grouping explicit.
- **Expecting LIKE to search anywhere without wildcards.** Use % and _ deliberately.
- **Using NOT IN with a NULL in its list.** This can make the result UNKNOWN; learn the three-valued logic in Lesson 4.
- **Using a SELECT alias in WHERE.** WHERE is evaluated before the SELECT output is formed, so an alias defined in SELECT is generally unavailable in WHERE. Repeat the expression or use a subquery when needed.

## Practical Exercise

Use the users and orders tables from Chapter 1.

1. Find orders with a total greater than 500.
2. Find orders with a total equal to 499.
3. Find orders between 250 and 1300, including both endpoints.
4. Find orders belonging to user 1 or user 2 using IN.
5. Find users whose names begin with B.
6. Find users whose email ends with example.test.
7. Write a query that selects orders for user 1 or user 2 and requires a total above 300. Use parentheses.
8. Rewrite question 4 using OR instead of IN.
9. Explain what the pattern '_a%' matches.
10. Explain why WHERE total >= 500 AND user_id = 1 differs from WHERE total >= 500 OR user_id = 1.

### Answer Guidance

~~~sql
SELECT id, total FROM orders WHERE total > 500;
SELECT id, total FROM orders WHERE total = 499;
SELECT id, total FROM orders WHERE total BETWEEN 250 AND 1300;
SELECT id, user_id, total FROM orders WHERE user_id IN (1, 2);
SELECT id, name FROM users WHERE name LIKE 'B%';
SELECT id, email FROM users WHERE email LIKE '%@example.test';

SELECT id, user_id, total
FROM orders
WHERE (user_id = 1 OR user_id = 2)
  AND total > 300;

SELECT id, user_id, total
FROM orders
WHERE user_id = 1 OR user_id = 2;
~~~

The pattern '_a%' means the second character must be a, while the first character can be any single character and any number of characters may follow. AND requires both conditions to hold; OR accepts a row when at least one condition holds.

## Knowledge Check

1. What question does WHERE answer?
2. What is the difference between > and >=?
3. Does BETWEEN include its endpoints?
4. When is IN clearer than a chain of OR comparisons?
5. What do % and _ mean in LIKE?
6. What is the purpose of parentheses in a condition?
7. Why can an alias from SELECT not normally be used in WHERE?
8. Why should NULL be treated carefully in NOT IN lists?

### Check Your Understanding

1. It decides which source rows qualify for the query.
2. > excludes equality; >= includes it.
3. Yes, both endpoints are included.
4. When checking whether a value belongs to a known set of values.
5. % matches zero or more characters; _ matches one character.
6. They explicitly group conditions and prevent ambiguity.
7. WHERE is evaluated before the SELECT output aliases are created.
8. Comparisons involving NULL can evaluate to UNKNOWN rather than TRUE or FALSE.

## Summary

WHERE filters rows by conditions. Comparison operators test values; AND, OR, and NOT combine conditions; BETWEEN checks an inclusive range; IN checks a list; and LIKE matches text patterns. Parentheses make complex conditions understandable. Missing values need special treatment, which is the focus of Lesson 4.

## Key Terminology

| Term | Meaning |
|---|---|
| Condition | A logical test applied to a row |
| WHERE | The clause that filters source rows |
| Comparison operator | A symbol such as =, <, or >= used to compare values |
| AND | Requires both connected conditions to be true |
| OR | Requires at least one connected condition to be true |
| NOT | Reverses a condition |
| BETWEEN | Checks whether a value lies within an inclusive range |
| IN | Checks whether a value matches any item in a list |
| LIKE | Matches a text value against a pattern |
| Wildcard | A special pattern character such as % or _ |
| ILIKE | PostgreSQL's case-insensitive LIKE operator |

## Further Reading

- [PostgreSQL: Comparison Functions and Operators](https://www.postgresql.org/docs/current/functions-comparison.html)
- [PostgreSQL: Pattern Matching](https://www.postgresql.org/docs/current/functions-matching.html)
- [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html)
