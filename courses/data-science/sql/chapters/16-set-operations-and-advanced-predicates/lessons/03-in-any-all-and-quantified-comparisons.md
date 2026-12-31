---
lesson_id: SQL-CH16-L03
title: "IN, ANY, ALL, and Quantified Comparisons"
chapter_id: SQL-CH16
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 110
order: 3
tags: "sql,postgresql,in,not-in,any,all,some,quantified-comparisons"
---

# IN, ANY, ALL, and Quantified Comparisons

## Why This Lesson Matters

A manager may ask for products supplied by any one of several selected vendors. Another may ask for products that cost more than every competitor's quoted price. A data analyst may need customers whose order total is greater than at least one order in a comparison group.

These questions compare one value with a set of values. SQL provides IN, ANY, SOME, and ALL to express them. The operators look similar, but they mean different things. A wrong choice can return too many rows, too few rows, or unexpected results when NULL appears in the set.

## Learning Objectives

By the end of this lesson, you should be able to:

- Use IN with a list of values or a single-column subquery.
- Explain the equivalence between IN and = ANY for subqueries.
- Use ANY (or SOME) when at least one comparison must be true.
- Use ALL when every comparison must be true.
- Explain the results when a subquery returns no rows.
- Understand how NULL affects IN, NOT IN, ANY, and ALL.
- Rewrite unsafe NOT IN relationship tests with NOT EXISTS.
- Distinguish subquery-based ANY/ALL from PostgreSQL's array-comparison form.
- Choose quantified comparisons that express the business question precisely.

## Prerequisites

You should understand subqueries from Chapter 5, Boolean expressions and NULL from Chapters 2 and 14, and relationship predicates from Lesson 2 of this chapter.

## IN: Is the Value in This Set?

IN checks whether an expression equals one of the listed values:

~~~sql
SELECT
    42 IN (10, 25, 42, 80) AS is_in_set,
    42 IN (10, 25, 80) AS is_not_in_set;
~~~

The first result is TRUE because 42 equals one value in the list. The second is FALSE because no value matches.

The list can also come from a subquery. The subquery must return exactly one column:

~~~sql
WITH products(product_id, sku) AS (
    VALUES
        (1, 'BOOK-01'),
        (2, 'PEN-02'),
        (3, 'MUG-03'),
        (4, 'BAG-04')
),
featured_products(sku) AS (
    VALUES ('PEN-02'), ('BAG-04')
)
SELECT product_id, sku
FROM products
WHERE sku IN (
    SELECT sku
    FROM featured_products
)
ORDER BY product_id;
~~~

The result contains the products whose SKU appears in featured_products. The IN predicate is convenient when a known list or one-column query describes acceptable values.

![IN set membership](../assets/10-in-set-membership.svg)

## IN and = ANY

For a subquery, IN is equivalent to the equality comparison with ANY:

~~~sql
WHERE sku IN (SELECT sku FROM featured_products)
~~~

is equivalent to:

~~~sql
WHERE sku = ANY (SELECT sku FROM featured_products)
~~~

ANY means that at least one comparison must evaluate to TRUE. With equality as the comparison operator, this is the same membership test as IN.

SOME is a synonym for ANY:

~~~sql
SELECT 42 = SOME (SELECT value FROM (VALUES (10), (42), (80)) AS v(value));
~~~

Most SQL authors use ANY because it is more familiar, but you may encounter SOME in code or documentation.

## ANY: At Least One Comparison Is True

ANY can use comparison operators beyond equals. Suppose a product must be more expensive than at least one competitor quote:

~~~sql
WITH our_products(sku, unit_price) AS (
    VALUES
        ('A-10', 120::numeric),
        ('B-20', 250::numeric),
        ('C-30', 400::numeric)
),
competitor_quotes(quoted_price) AS (
    VALUES (150::numeric), (225::numeric), (300::numeric)
)
SELECT sku, unit_price
FROM our_products
WHERE unit_price > ANY (
    SELECT quoted_price
    FROM competitor_quotes
)
ORDER BY sku;
~~~

For each product, PostgreSQL compares its price with the quoted prices. The predicate is TRUE if one or more comparisons are TRUE. A price of 250 is greater than 150 and 225, so it qualifies even though it is not greater than 300.

![ANY comparison](../assets/11-any-comparison.svg)

ANY does not mean "greater than the average" or "greater than the first value". It means that at least one comparison succeeds. Be precise about the operator used before ANY.

## ALL: Every Comparison Must Be True

ALL requires every comparison to be TRUE:

~~~sql
WITH our_products(sku, unit_price) AS (
    VALUES
        ('A-10', 120::numeric),
        ('B-20', 250::numeric),
        ('C-30', 400::numeric)
),
competitor_quotes(quoted_price) AS (
    VALUES (150::numeric), (225::numeric), (300::numeric)
)
SELECT sku, unit_price
FROM our_products
WHERE unit_price > ALL (
    SELECT quoted_price
    FROM competitor_quotes
)
ORDER BY sku;
~~~

Only C-30 qualifies because 400 is greater than 150, 225, and 300. A-10 fails all comparisons, and B-20 is not greater than 300.

A useful way to remember the difference:

- value > ANY(set): greater than at least one member.
- value > ALL(set): greater than every member.

![ALL comparison](../assets/12-all-comparison.svg)

## What Happens When the Set Is Empty?

An empty subquery produces an important logical result:

- ANY over an empty set is FALSE because no comparison can be TRUE.
- ALL over an empty set is TRUE because there is no counterexample to the requirement that every row be TRUE.

This may seem surprising, but it follows the logic of "at least one" and "every". If no competitor quotes exist, a product is not greater than at least one quote. But the statement "it is greater than every quote" is true when there are no quotes to contradict it.

Always ask whether an empty comparison set is possible in the data and whether that behaviour matches the business rule.

## NULL Changes the Result

SQL uses three-valued logic. A comparison with NULL may become UNKNOWN. IN, ANY, and ALL follow those rules.

For example:

~~~sql
SELECT
    42 IN (10, NULL) AS membership_unknown,
    42 = ANY (SELECT value FROM (VALUES (10), (NULL)) AS v(value))
        AS any_unknown,
    42 = ANY (SELECT value FROM (VALUES (42), (NULL)) AS v(value))
        AS any_true;
~~~

The first two results are NULL, not FALSE, because there is no equal value but a NULL comparison leaves the answer unknown. The last result is TRUE because one comparison is definitely true. A known TRUE result is sufficient for ANY even if another comparison is unknown.

For ALL, one definite FALSE is sufficient to make the result FALSE. If no comparison is false and at least one is unknown, the final result is UNKNOWN.

![Quantified comparison and NULL logic](../assets/13-quantifier-null-logic.svg)

## The NOT IN Trap

NOT IN is often used to find values that do not appear in a list:

~~~sql
SELECT 42 NOT IN (10, 25, 80);
~~~

This returns TRUE. But if the list contains NULL, the answer can become UNKNOWN:

~~~sql
SELECT 42 NOT IN (10, 25, NULL);
~~~

There is no equality match for 42, but it is impossible to prove that it differs from the unknown value. The result is NULL, and a WHERE clause will not keep the row.

For relationship checks involving nullable values, NOT EXISTS is often safer and clearer:

~~~sql
SELECT p.product_id, p.sku
FROM products AS p
WHERE NOT EXISTS (
    SELECT 1
    FROM blocked_products AS b
    WHERE b.product_id = p.product_id
);
~~~

This asks whether a matching blocked row exists, using a direct correlation condition. It avoids the "one NULL poisons all non-matches" behaviour of NOT IN. The columns should still have clear NULL rules, but the relationship test is explicit.

![NOT IN NULL trap](../assets/14-not-in-null-trap.svg)

## Subquery ANY Versus Array ANY in PostgreSQL

The syntax ANY can also compare a value with elements of a PostgreSQL array:

~~~sql
SELECT 42 = ANY (ARRAY[10, 25, 42, 80]);
~~~

This is a PostgreSQL array comparison, not a subquery. The array form is a useful extension when an application already has an array value. The subquery form works with a one-column query result. Learn to recognise which form you are reading, and do not assume that array operators have the same portability as the SQL subquery form.

## A Decision Guide

| Question | Preferred expression |
|---|---|
| Equal to one of several literal values | IN (value, value, ...) |
| Equal to one of the values from a subquery | IN (subquery) or = ANY (subquery) |
| A comparison must succeed for at least one result | operator ANY (subquery) |
| A comparison must succeed for every result | operator ALL (subquery) |
| No related row must match | NOT EXISTS |
| PostgreSQL array contains a matching element | = ANY (array) |

## Common Mistakes

- **Using ANY when every comparison must pass.** Use ALL for the "every" requirement.
- **Using ALL when one match is enough.** Use ANY for "at least one".
- **Assuming IN returns FALSE when NULL is present.** It can return UNKNOWN.
- **Ignoring an empty subquery.** ANY returns FALSE; ALL returns TRUE.
- **Using NOT IN on a nullable subquery without checking its NULL behaviour.** Consider NOT EXISTS.
- **Returning more than one column from an IN subquery.** Scalar membership subqueries must return one column.
- **Confusing subquery ANY with array ANY.** The array form is a PostgreSQL extension.
- **Writing an ambiguous business rule.** Decide whether the value must match one, some, or all comparison values.

## Practice Exercises

### Exercise A — Membership

Use IN to return products whose category appears in an inline list of selected categories.

### Exercise B — At least one

Return products whose price is higher than at least one competitor quote.

### Exercise C — Every competitor

Return products whose price is higher than all competitor quotes.

### Exercise D — NULL behaviour

Predict the result of 5 NOT IN (1, 2, NULL) and explain why it is not TRUE.

## Worked Answers

**Exercise A**

~~~sql
SELECT sku, category
FROM (
    VALUES
        ('A-10', 'Books'),
        ('B-20', 'Stationery'),
        ('C-30', 'Furniture')
) AS products(sku, category)
WHERE category IN ('Books', 'Furniture');
~~~

**Exercise B**

~~~sql
SELECT sku, price
FROM (
    VALUES
        ('A-10', 120::numeric),
        ('B-20', 250::numeric),
        ('C-30', 400::numeric)
) AS products(sku, price)
WHERE price > ANY (
    SELECT quote
    FROM (VALUES (150::numeric), (225::numeric), (300::numeric)) AS q(quote)
);
~~~

**Exercise C**

Use the same inline dataset and replace ANY with ALL.

**Exercise D:** The result is NULL because 5 is not equal to 1 or 2, but the comparison against NULL is unknown. NOT IN negates the combined membership result, which remains unknown.

## Summary

IN tests set membership. ANY requires at least one comparison to be true, while ALL requires every comparison to be true. IN is equivalent to = ANY for a subquery, and SOME is a synonym for ANY. Empty subqueries and NULL values have important truth-table behaviour. Use NOT EXISTS when testing the absence of a relationship over data that may contain NULL.

## Key Terminology

- **Membership test:** Checking whether a value appears in a set.
- **Quantified comparison:** A comparison repeated against values returned by a subquery or supplied in an array.
- **ANY:** TRUE when at least one comparison is TRUE.
- **SOME:** A synonym for ANY.
- **ALL:** TRUE when every comparison is TRUE, including the empty-set case.
- **UNKNOWN:** The third SQL truth value produced by certain comparisons involving NULL.
- **Array comparison:** A PostgreSQL expression that compares a value with elements of an array.
- **NULL trap:** An unexpected UNKNOWN result caused by a NULL in a comparison set.

## Knowledge Check

1. How does IN test membership?
2. How is IN related to = ANY?
3. What does ANY require?
4. What does ALL require?
5. Why is SOME equivalent to ANY?
6. What does ANY return for an empty subquery?
7. What does ALL return for an empty subquery?
8. How can a NULL in the right-hand set affect IN?
9. Why can NOT IN with NULL return UNKNOWN?
10. What is the difference between subquery ANY and array ANY in PostgreSQL?

## Further Reading

- [PostgreSQL Subquery Expressions](https://www.postgresql.org/docs/current/functions-subquery.html)
- [PostgreSQL Row and Array Comparisons](https://www.postgresql.org/docs/current/functions-comparisons.html)
- [PostgreSQL Value Expressions](https://www.postgresql.org/docs/current/sql-expressions.html)
