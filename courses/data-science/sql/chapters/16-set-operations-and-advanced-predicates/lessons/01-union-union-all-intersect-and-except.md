---
lesson_id: SQL-CH16-L01
title: "UNION, UNION ALL, INTERSECT, and EXCEPT"
chapter_id: SQL-CH16
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 105
order: 1
tags: "sql,postgresql,set-operations,union,intersect,except,result-sets"
---

# UNION, UNION ALL, INTERSECT, and EXCEPT

## Why This Lesson Matters

A business database sometimes stores related information in separate places. This year’s transactions may be in an active table while older transactions are archived. A company may receive a customer list from two branches and need one combined list. A data-quality report may need to identify IDs that appear in both files or are missing from one source.

SQL set operations combine the results of SELECT statements. They answer questions such as: put these result sets together, show only the rows they share, or show rows that exist in one result but not the other. These operations work on query results rather than joining related columns from tables.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the difference between combining result sets and joining tables.
- Use UNION and UNION ALL to append query results.
- Use INTERSECT to find rows common to two results.
- Use EXCEPT to find rows in the first result that are absent from the second.
- Explain duplicate handling and the ALL variants.
- Check column count, position, and compatible data types.
- Apply ORDER BY to the combined result.
- Use parentheses when an input query needs its own LIMIT or ordering.
- Predict set-operation precedence and use parentheses to make intent clear.

## Prerequisites

You should be comfortable with SELECT, filtering, aliases, data types, and the idea of a result set. Chapter 3 introduced joins; the key difference here is that set operations combine rows with the same output shape rather than matching columns between tables.

## Set Operations Are Not Joins

A join combines columns from related rows. A set operation combines rows from two SELECT results. Think of two printed lists with the same fields: a set operation can append the lists, find what is present in both, or subtract one list from another.

![Two queries flow into a set operation](../assets/01-set-operation-overview.svg)

Imagine two branches each exporting customer email addresses. Both queries return one column of text values. You can combine those results without needing a customer ID relationship between the sources.

## The Compatibility Rule

The SELECT statements on both sides of a set operation must return the same number of columns. Corresponding columns must have compatible data types. Column names do not have to be the same because matching is positional.

~~~sql
SELECT customer_id, email
FROM branch_a_customers

UNION

SELECT customer_id, email_address
FROM branch_b_customers;
~~~

The first output column is combined with the first output column; the second is combined with the second. The final result uses output column names from the first SELECT. Do not rely on different column names to make SQL match the data by meaning. You must put the intended columns in the same order.

If one source returns an integer ID and another returns an incompatible text value, use an explicit conversion only when the values genuinely represent the same kind of information. A product code such as '00125' should not automatically be cast to integer because leading zeros may be meaningful.

![Set operation column compatibility](../assets/02-set-operation-compatibility.svg)

## UNION: Combine and Remove Duplicate Rows

UNION appends the rows from the second query to the rows from the first query and removes duplicate result rows:

~~~sql
WITH branch_a(email) AS (
    VALUES
        ('amina@example.test'),
        ('bilal@example.test'),
        ('sara@example.test')
),
branch_b(email) AS (
    VALUES
        ('bilal@example.test'),
        ('zoya@example.test')
)
SELECT email FROM branch_a
UNION
SELECT email FROM branch_b
ORDER BY email;
~~~

The final output contains four distinct email values. Bilal appears in both source lists but only once in the UNION result.

Duplicate removal applies to the entire output row. If two rows have the same email but different branch labels, they are not duplicates as complete rows:

~~~sql
SELECT 'amina@example.test' AS email, 'North' AS branch
UNION
SELECT 'amina@example.test', 'South';
~~~

Both rows remain because their branch values differ.

UNION does not promise that results will appear in the order of either input. Use ORDER BY on the final combined query when a predictable order is required.

## UNION ALL: Preserve Every Row

UNION ALL appends both results without removing duplicates:

~~~sql
WITH branch_a(email) AS (
    VALUES ('amina@example.test'), ('bilal@example.test')
),
branch_b(email) AS (
    VALUES ('bilal@example.test'), ('zoya@example.test')
)
SELECT email FROM branch_a
UNION ALL
SELECT email FROM branch_b;
~~~

The output has four rows, including Bilal twice. This can be important when every row represents a transaction, event, or source record. Two equal-looking event rows may be two genuine events, not accidental duplicates.

UNION ALL is usually preferable when duplicate elimination is not part of the requirement. Removing duplicates requires additional work and may be more expensive. Do not use UNION merely because it seems safer; decide what a duplicate means in the business question.

![UNION and UNION ALL comparison](../assets/03-union-duplicate-handling.svg)

## INTERSECT: Keep Rows Shared by Both Results

INTERSECT returns rows that occur in both query results. Duplicate rows are eliminated by default:

~~~sql
WITH current_customers(customer_id) AS (
    VALUES (1), (2), (3), (4)
),
newsletter_members(customer_id) AS (
    VALUES (2), (3), (5)
)
SELECT customer_id FROM current_customers
INTERSECT
SELECT customer_id FROM newsletter_members
ORDER BY customer_id;
~~~

The result contains IDs 2 and 3. These IDs occur in both input sets.

Use INTERSECT for overlap checks, such as finding products that appear in two catalogues or users who belong to two selected groups. If you need details from the matching records, you can use the result as a subquery or join it back to the relevant source tables.

INTERSECT ALL preserves repeated occurrences according to the number of matching duplicates in each input. If one side has three copies of a row and the other has two, the row appears twice in an INTERSECT ALL result. The ordinary INTERSECT returns it once.

![Intersection of two result sets](../assets/04-intersect-overlap.svg)

## EXCEPT: Find Rows in the First Result Only

EXCEPT returns rows from the left-hand query that do not appear in the right-hand query:

~~~sql
WITH registered_customers(customer_id) AS (
    VALUES (1), (2), (3), (4)
),
active_customers(customer_id) AS (
    VALUES (2), (4)
)
SELECT customer_id FROM registered_customers
EXCEPT
SELECT customer_id FROM active_customers
ORDER BY customer_id;
~~~

The result contains 1 and 3: customers in the registered list who are absent from the active list.

The order is important. Reversing the inputs changes the question:

~~~sql
SELECT customer_id FROM active_customers
EXCEPT
SELECT customer_id FROM registered_customers;
~~~

This result is empty because both active IDs are registered. EXCEPT is directional; it is not a symmetric difference.

EXCEPT ALL preserves the unmatched multiplicities. If a row appears three times on the left and once on the right, EXCEPT ALL returns two copies.

![EXCEPT difference](../assets/05-except-difference.svg)

## Choosing the Correct Operation

| Question | Operation |
|---|---|
| Append rows and remove duplicate complete rows | UNION |
| Append every input row | UNION ALL |
| Keep rows present in both results | INTERSECT |
| Keep rows from the first result that are absent from the second | EXCEPT |

Before choosing, ask what one result row represents and whether duplicate occurrences carry meaning. If the question concerns related columns from the same entity, a JOIN may be more appropriate.

## ORDER BY, LIMIT, and Parentheses

ORDER BY normally belongs after the complete set operation:

~~~sql
SELECT sku FROM north_catalog
UNION
SELECT sku FROM south_catalog
ORDER BY sku;
~~~

That sorts the combined result. If you want to limit each input before combining them, enclose the input query in parentheses:

~~~sql
(
    SELECT sku
    FROM north_catalog
    ORDER BY sku
    LIMIT 10
)
UNION ALL
(
    SELECT sku
    FROM south_catalog
    ORDER BY sku
    LIMIT 10
);
~~~

Without the parentheses, a trailing LIMIT would apply to the combined result, not independently to each source. Use explicit parentheses when query structure could be misunderstood.

## Set-Operation Precedence

PostgreSQL evaluates INTERSECT more tightly than UNION and EXCEPT. UNION and EXCEPT associate from left to right. Parentheses should be used when a combined expression has more than one operation:

~~~sql
SELECT id FROM group_a
UNION
(
    SELECT id FROM group_b
    INTERSECT
    SELECT id FROM group_c
);
~~~

The parentheses show that the intersection is calculated before its result is unioned with group_a.

Do not depend on remembered precedence for complicated expressions. Parentheses make the intended grouping visible to reviewers and future maintainers.

## Common Mistakes

- **Using different column counts.** Every direct input must return the same number of columns.
- **Assuming columns match by name.** They match by position, so order them deliberately.
- **Combining incompatible types.** Cast only when the values genuinely share a meaning.
- **Choosing UNION when duplicate events matter.** Use UNION ALL to preserve every occurrence.
- **Assuming UNION sorts rows.** Add a final ORDER BY.
- **Reversing EXCEPT inputs.** The left side is the set being reduced.
- **Forgetting parentheses around a limited input.** A LIMIT at the end normally applies to the combined result.
- **Treating set operations as joins.** Set operations append or compare rows; joins relate columns across rows.

## Practice Exercises

### Exercise A — Merge branch lists

Create two inline lists of product SKUs. Use UNION to return distinct SKUs, then UNION ALL to preserve both source lists.

### Exercise B — Find shared IDs

Given one list of event attendees and one list of registered members, use INTERSECT to identify people in both lists.

### Exercise C — Reconcile two exports

Use EXCEPT to find account IDs present in the source export but missing from the destination export.

### Exercise D — Limit each source

Write a UNION ALL query that takes the first two rows from each source after an ORDER BY.

## Worked Answers

**Exercise A**

~~~sql
WITH north(sku) AS (VALUES ('A-10'), ('B-20')),
     south(sku) AS (VALUES ('B-20'), ('C-30'))
SELECT sku FROM north
UNION
SELECT sku FROM south
ORDER BY sku;
~~~

Replace UNION with UNION ALL to keep the repeated B-20 row.

**Exercise B**

~~~sql
SELECT person_id FROM event_attendees
INTERSECT
SELECT person_id FROM registered_members;
~~~

**Exercise C**

~~~sql
SELECT account_id FROM source_export
EXCEPT
SELECT account_id FROM destination_export;
~~~

**Exercise D**

~~~sql
(
    SELECT sku FROM north_catalog ORDER BY sku LIMIT 2
)
UNION ALL
(
    SELECT sku FROM south_catalog ORDER BY sku LIMIT 2
);
~~~

The parentheses ensure that each source is limited separately.

## Summary

Set operations combine SELECT results with compatible output shapes. UNION removes duplicate complete rows; UNION ALL preserves every occurrence; INTERSECT keeps shared rows; EXCEPT keeps rows found on the left but not the right. Column matching is positional, and data types must be compatible. Ordering and limits should be attached to the intended level of the query, using parentheses when needed.

## Key Terminology

- **Result set:** The rows returned by a query.
- **Set operation:** An operation that combines or compares query results.
- **Union compatibility:** The requirement for matching column counts and compatible corresponding types.
- **Duplicate elimination:** Removing repeated complete rows from a result.
- **Intersection:** Rows common to two results.
- **Difference:** Rows in one result that are absent from another.
- **Multiplicity:** The number of times a row occurs in a result.
- **Set precedence:** The rules that determine how multiple set operations are grouped.

## Knowledge Check

1. What is the difference between UNION and UNION ALL?
2. Does UNION match corresponding columns by name or by position?
3. What must be true about the number of columns in each input query?
4. What does INTERSECT return?
5. Why is EXCEPT directional?
6. How does INTERSECT ALL handle duplicate occurrences?
7. Does a set operation guarantee output order?
8. Where should ORDER BY appear when sorting a combined result?
9. Why are parentheses needed when limiting each input separately?
10. Which operation should be used to preserve duplicate transaction rows?

## Further Reading

- [PostgreSQL — Combining Queries](https://www.postgresql.org/docs/current/queries-union.html)
- [PostgreSQL SELECT — Set Operations](https://www.postgresql.org/docs/current/sql-select.html)
- [PostgreSQL Type Resolution for UNION](https://www.postgresql.org/docs/current/typeconv-union-case.html)
