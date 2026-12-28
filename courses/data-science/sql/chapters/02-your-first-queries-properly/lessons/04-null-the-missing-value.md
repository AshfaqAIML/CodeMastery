---
lesson_id: SQL-CH02-L04
title: "NULL: The Missing Value"
chapter_id: SQL-CH02
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 4
tags: "null,unknown,three-valued-logic,is-null,is-not-null,coalesce"
---

# NULL: The Missing Value

## Why This Lesson Matters

Imagine a customer record with no email address. Does that mean the customer has no email, that the address has not been collected yet, or that the address is not relevant? A database may store NULL when a value is missing or unknown. That missing value changes how comparisons and filters behave.

Many SQL mistakes come from treating NULL as if it were zero, an empty string, or an ordinary value. This lesson explains the difference and shows how to write conditions that handle missing information correctly.

## What NULL Means

NULL is a special marker used when a value is missing, unknown, or not applicable. The exact business meaning depends on the column and the application's rules.

For example, an email column might contain:

| id | name | email |
|---:|---|---|
| 1 | Amina | amina@example.test |
| 2 | Bilal | NULL |
| 3 | Sana | sana@example.test |

Bilal's email is not stored. The database does not know from this row whether he has no email address or whether nobody entered it. NULL alone does not tell us why the value is missing.

NULL is not the same as:

- **Zero**: a known numeric value.
- **An empty string**: a known text value containing no characters.
- **A blank space**: a text value containing a space.
- **The word 'NULL'**: ordinary text containing four characters.

These are different values with different meanings. Do not replace missing information with zero unless zero genuinely means the same thing for that column.

## Why = NULL Does Not Work

You might try to find users whose email is missing with this query:

~~~sql
SELECT id, name
FROM users
WHERE email = NULL;
~~~

This is not the correct test. In SQL, a comparison with NULL usually produces UNKNOWN, not TRUE or FALSE. The database cannot say that an unknown value is equal to another unknown value.

Use IS NULL:

~~~sql
SELECT id, name
FROM users
WHERE email IS NULL;
~~~

To find rows where an email is present, use IS NOT NULL:

~~~sql
SELECT id, name, email
FROM users
WHERE email IS NOT NULL;
~~~

IS NULL and IS NOT NULL are the correct tests for missing values in a WHERE clause.

## SQL Uses Three-Valued Logic

In ordinary everyday logic, we often think of a condition as true or false. SQL comparisons can produce a third result: **UNKNOWN**.

For example, if email is NULL, the comparison email = 'amina@example.test' is UNKNOWN. The database cannot confirm that the unknown email matches the address, and it cannot confirm that it does not match.

The three possible results are:

| Result | Meaning |
|---|---|
| TRUE | The condition is satisfied |
| FALSE | The condition is not satisfied |
| UNKNOWN | The condition cannot be determined because information is missing |

This affects AND, OR, and NOT. The key rules are:

| Condition | Result |
|---|---|
| TRUE AND UNKNOWN | UNKNOWN |
| FALSE AND UNKNOWN | FALSE |
| TRUE OR UNKNOWN | TRUE |
| FALSE OR UNKNOWN | UNKNOWN |
| NOT UNKNOWN | UNKNOWN |

![Truth tables for SQL AND and OR with TRUE, FALSE, and UNKNOWN values.](../assets/three-valued-null-logic.svg)

A useful way to remember the rules is to ask whether the outcome is already decided:

- FALSE AND anything is FALSE. Both sides must be true, and one side is already false.
- TRUE OR anything is TRUE. Only one side needs to be true, and one side already is.
- TRUE AND UNKNOWN stays UNKNOWN because the unknown side could change the result.
- FALSE OR UNKNOWN stays UNKNOWN because the unknown side could make the overall result true.
- NOT UNKNOWN remains UNKNOWN because reversing an unknown answer does not reveal the missing fact.

## WHERE Keeps Only TRUE

This is the most important practical rule: a WHERE clause keeps rows for which the condition is TRUE. Rows for which the condition is FALSE or UNKNOWN are not included.

Suppose a users table has three rows and the second user's email is NULL:

~~~sql
SELECT id, name
FROM users
WHERE email <> 'amina@example.test';
~~~

For Amina, the condition is FALSE. For Sana, it may be TRUE. For Bilal, it is UNKNOWN because email is NULL. The result contains only rows where the condition is TRUE. Bilal is not returned.

If the task is “show every user whose email is either different from Amina's or missing,” write the missing case explicitly:

~~~sql
SELECT id, name, email
FROM users
WHERE email <> 'amina@example.test'
   OR email IS NULL;
~~~

The OR condition includes the row with a missing email because email IS NULL is TRUE for that row.

## The NOT IN Trap

A common source of unexpected empty results is NOT IN when its list contains NULL.

Consider:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE user_id NOT IN (1, NULL);
~~~

If an order belongs to user 1, the first comparison is true for membership, so NOT IN is false. If an order belongs to user 2, it does not match 1, but the list also contains NULL. SQL cannot determine whether the unknown list value matches user 2, so the result is UNKNOWN. WHERE removes that row too.

The query may return no rows even when you expect users other than 1 to appear.

When you want to exclude one known value, use a list without NULL:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE user_id NOT IN (1);
~~~

When the exclusion set comes from another query, think carefully about whether that query can return NULL. For more complex cases, NOT EXISTS is often a safer pattern; it will be covered when subqueries are taught.

## Check for Missing Values Before Replacing Them

Sometimes a report needs a display value when information is missing. PostgreSQL provides COALESCE, which returns the first argument that is not NULL:

~~~sql
SELECT
    name,
    COALESCE(email, 'Email not supplied') AS email_display
FROM users;
~~~

For a row with an email address, the address is shown. For a row with NULL, the fallback text appears.

COALESCE changes the query result; it does not fill the missing value in the table. It is useful for display, but it should not hide missing data when the analysis needs to count or investigate it.

Avoid using COALESCE(email, '') automatically. An empty string may look cleaner, but it makes missing information appear like a known empty value. Choose a fallback that preserves the meaning of the report.

## A Note About Counting Missing Values

SQL's COUNT behaviour is important for data quality. COUNT(*) counts rows. COUNT(column_name) counts non-NULL values in that column.

For example:

~~~sql
SELECT COUNT(*) AS all_users
FROM users;

SELECT COUNT(email) AS users_with_email
FROM users;
~~~

If there are three users and one email is NULL, COUNT(*) returns 3 and COUNT(email) returns 2. You will study aggregate functions in detail in Chapter 4; remember this difference because it helps identify missing data.

## Worked Example: Find Customers Who Need Follow-Up

The shop owner wants a list of customers whose email address has not been recorded so the team can contact them through another channel.

The correct query is:

~~~sql
SELECT id, name
FROM users
WHERE email IS NULL;
~~~

Do not use email = NULL. That comparison is UNKNOWN. IS NULL directly asks whether the email column is missing.

If the owner instead asks to show every customer and display a label for missing email values, use:

~~~sql
SELECT
    id,
    name,
    COALESCE(email, 'Email not supplied') AS contact_email
FROM users;
~~~

The first query filters the rows. The second returns all rows but changes how missing values appear in the result. They answer different questions.

## Common Beginner Mistakes

- **Comparing with = NULL.** Use IS NULL.
- **Using <> NULL to find present values.** Use IS NOT NULL.
- **Treating NULL as zero or an empty string.** They are different values.
- **Assuming WHERE keeps UNKNOWN rows.** WHERE keeps only TRUE.
- **Using NOT IN with a NULL in its list.** The result can become UNKNOWN for every non-matching value.
- **Using COALESCE to hide data quality problems.** A display fallback should not erase the fact that the source value was missing.
- **Assuming COUNT(*) and COUNT(column) are identical.** COUNT(column) ignores NULL values.

## Practical Exercise

Use the users table from Chapter 1. If the sample has no missing email, create one test row or update a disposable local practice row before completing the exercise. Do not change a production database for this exercise.

1. Find users whose email is missing.
2. Find users whose email is present.
3. Explain why email = NULL does not find missing values.
4. Write a query that returns users whose email is different from 'amina@example.test' or is missing.
5. Use COALESCE to display 'Email not supplied' when email is NULL.
6. Explain the difference between zero and NULL for an order total.
7. Predict the result of TRUE AND UNKNOWN.
8. Predict the result of FALSE OR UNKNOWN.
9. Explain why user_id NOT IN (1, NULL) can return no rows for non-matching IDs.
10. Explain the difference between COUNT(*) and COUNT(email).

### Answer Guidance

~~~sql
SELECT id, name
FROM users
WHERE email IS NULL;

SELECT id, name, email
FROM users
WHERE email IS NOT NULL;

SELECT id, name, email
FROM users
WHERE email <> 'amina@example.test'
   OR email IS NULL;

SELECT
    id,
    name,
    COALESCE(email, 'Email not supplied') AS email_display
FROM users;
~~~

TRUE AND UNKNOWN is UNKNOWN. FALSE OR UNKNOWN is UNKNOWN. COUNT(*) counts all rows; COUNT(email) counts only rows whose email value is not NULL.

## Knowledge Check

1. What does NULL represent?
2. Why is NULL different from zero and an empty string?
3. Which condition finds missing values?
4. What does a comparison with NULL normally return?
5. Which rows does WHERE keep?
6. What is UNKNOWN in SQL?
7. Why can NOT IN with NULL behave unexpectedly?
8. What does COALESCE return?
9. Does COALESCE update the original table?
10. What is the difference between COUNT(*) and COUNT(column)?

### Check Your Understanding

1. A value that is missing, unknown, or not applicable.
2. Zero and an empty string are known values; NULL marks missing or unknown information.
3. IS NULL.
4. UNKNOWN.
5. Rows for which the condition is TRUE.
6. A third logical result used when the condition cannot be determined.
7. Because a non-match against a list containing NULL can evaluate to UNKNOWN.
8. The first argument in its list that is not NULL, or NULL if all are NULL.
9. No. It changes the query output only.
10. COUNT(*) counts rows; COUNT(column) counts non-NULL values in that column.

## Summary

NULL represents missing or unknown information, not zero or an empty string. Comparisons with NULL evaluate to UNKNOWN. WHERE keeps only TRUE rows, so use IS NULL and IS NOT NULL to test for missing values. Be careful with NOT IN lists containing NULL, use COALESCE deliberately for display, and remember that COUNT(column) ignores NULL.

## Key Terminology

| Term | Meaning |
|---|---|
| NULL | A marker for missing, unknown, or not applicable data |
| UNKNOWN | The third logical result produced when a condition cannot be determined |
| Three-valued logic | SQL logic with TRUE, FALSE, and UNKNOWN |
| IS NULL | Tests whether a value is missing |
| IS NOT NULL | Tests whether a value is present |
| COALESCE | Returns the first non-NULL argument |
| COUNT(*) | Counts all result rows |
| COUNT(column) | Counts rows where the selected column is not NULL |

## Further Reading

- [PostgreSQL: Comparison Functions and Operators](https://www.postgresql.org/docs/current/functions-comparison.html)
- [PostgreSQL: Conditional Expressions — COALESCE](https://www.postgresql.org/docs/current/functions-conditional.html)
- [PostgreSQL: Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
