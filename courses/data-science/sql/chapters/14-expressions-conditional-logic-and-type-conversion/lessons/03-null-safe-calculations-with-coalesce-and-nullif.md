---
lesson_id: SQL-CH14-L03
title: "NULL-Safe Calculations with COALESCE and NULLIF"
chapter_id: SQL-CH14
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 100
order: 3
tags: "sql,postgresql,null,coalesce,nullif,missing-data,conditional-expressions"
---

# NULL-Safe Calculations with COALESCE and NULLIF

## Why This Lesson Matters

A database often contains information that is not available for every row. A customer may not have supplied a phone number. A new product may not have a recorded supplier cost. An order may exist before its payment is confirmed. SQL represents many such missing or unknown values with NULL.

NULL requires careful handling. It is not the number zero, it is not an empty string, and it does not mean that a value is unimportant. If a report treats missing data as a real zero, a calculation can become misleading. If a division uses a zero denominator, the query can fail. PostgreSQL provides expressions such as COALESCE and NULLIF to handle these situations deliberately.

## Learning Objectives

By the end of this lesson, you should be able to:

- Distinguish NULL from zero and empty text.
- Explain why comparisons with NULL can produce UNKNOWN.
- Use COALESCE to select the first non-NULL value.
- Use NULLIF to return NULL when two expressions are equal.
- Guard a denominator against zero with NULLIF.
- Decide when substituting a display fallback is appropriate.
- Explain why replacing NULL with zero can distort aggregates.
- Use NULL-aware comparison predicates when values may be missing.

## Prerequisites

You should understand WHERE, Boolean conditions, arithmetic expressions, and CASE. The examples build on the earlier lesson about NULL and the expression skills introduced in Lessons 1 and 2.

## NULL Is Not a Regular Value

Think of a delivery form with three possible phone-number entries:

- NULL: no phone number was provided or recorded.
- Empty text (`''`): the field contains a text value with zero characters.
- A real number or phone string: the contact information is present.

Zero is another ordinary numeric value. A stock count of zero means the stock was checked and none is available. NULL stock count means the quantity is unknown or not recorded. Confusing these meanings can cause incorrect decisions.

![NULL, zero, and empty text](../assets/07-null-zero-empty.svg)

SQL uses three-valued logic in expressions involving NULL. A normal comparison such as `phone_number = '123'` cannot be TRUE or FALSE when phone_number is NULL; the result is UNKNOWN. A WHERE clause keeps rows when its condition is TRUE. FALSE and UNKNOWN do not pass the filter.

Use the correct test:

~~~sql
WITH customers(customer_id, phone_number) AS (
    VALUES (1, '01900-123456'), (2, NULL), (3, NULL)
)
SELECT customer_id, phone_number
FROM customers
WHERE phone_number IS NULL;
~~~

Do not write `phone_number = NULL`. That comparison does not test for missing values.

### NULL-aware comparison

PostgreSQL also supports `IS DISTINCT FROM` and `IS NOT DISTINCT FROM`. These operators treat NULL as a comparable state, rather than allowing the comparison to become UNKNOWN.

~~~sql
SELECT
    NULL IS DISTINCT FROM NULL AS same_missing_state,
    NULL IS DISTINCT FROM 0 AS missing_differs_from_zero,
    5 IS NOT DISTINCT FROM 5 AS same_value;
~~~

The results are FALSE, TRUE, and TRUE. These predicates are helpful when comparing old and new values, including cases where one or both may be NULL.

## COALESCE: Choose the First Available Value

COALESCE accepts two or more expressions and returns the first one that is not NULL. It checks the arguments from left to right.

~~~sql
WITH customers(customer_id, phone_number, email) AS (
    VALUES
        (1, '01900-123456', 'amina@example.test'),
        (2, NULL, 'bilal@example.test'),
        (3, NULL, NULL)
)
SELECT
    customer_id,
    COALESCE(phone_number, email, 'No contact provided')
        AS preferred_contact
FROM customers;
~~~

For a customer with a phone number, that number is returned. If the phone is NULL, the email is returned when available. If both are NULL, the fallback text is returned.

![COALESCE fallback chain](../assets/08-coalesce-fallback-chain.svg)

All COALESCE arguments must be convertible to a common data type. In the example, phone_number and email should both be text, and the fallback is also text. Mixing a numeric value and unrelated text may require an explicit cast or a different expression.

### A fallback is a presentation choice

COALESCE is often useful in reports and screen labels. It can make a result easier to read without changing the stored source data. But a fallback should not claim that missing data is known.

For example, this query is reasonable for a display:

~~~sql
SELECT
    COALESCE(NULL::text, 'Description not supplied')
        AS report_description;
~~~

This does not update the description column. It only changes the value shown in this query result.

A more dangerous use is:

~~~sql
-- Be careful: this changes the meaning of the average.
SELECT
    AVG(supplier_cost) AS average_known_cost,
    AVG(COALESCE(supplier_cost, 0)) AS average_if_missing_means_zero
FROM (
    VALUES (10::numeric), (NULL::numeric), (15::numeric)
) AS sample_costs(supplier_cost);
~~~

If supplier_cost is NULL because no supplier quote has been received, replacing it with zero says that the product costs nothing. The average is then pulled down. A normal AVG(supplier_cost) ignores NULL inputs. Decide what missing means before replacing it.

## NULLIF: Turn a Particular Value into NULL

NULLIF takes two expressions. It returns NULL when the expressions are equal; otherwise it returns the first expression.

~~~sql
SELECT
    NULLIF(0, 0) AS becomes_null,
    NULLIF(5, 0) AS stays_five,
    NULLIF('', '') AS empty_text_becomes_null;
~~~

This can be useful when imported data uses a placeholder that should be treated as missing. For example, if a source system stores an empty text value to mean no phone number, NULLIF can convert that empty value in a query:

~~~sql
WITH imported_customers(customer_id, phone_number) AS (
    VALUES
        (1, '01900-123456'),
        (2, ''),
        (3, NULL)
)
SELECT
    customer_id,
    NULLIF(phone_number, '') AS cleaned_phone
FROM imported_customers;
~~~

This expression does not alter the original column. It produces a cleaned view of the value.

## Preventing Division by Zero

Suppose a report calculates the average value per unit:

~~~sql
WITH daily_sales(revenue, units_sold) AS (
    VALUES
        (120::numeric, 4),
        (0::numeric, 0),
        (75::numeric, 3)
)
SELECT
    revenue,
    units_sold,
    revenue / NULLIF(units_sold, 0) AS revenue_per_unit
FROM daily_sales;
~~~

When units_sold is zero, the division has no valid result. You can turn zero into NULL with NULLIF:

~~~sql
WITH daily_sales(revenue, units_sold) AS (
    VALUES
        (120::numeric, 4),
        (0::numeric, 0),
        (75::numeric, 3)
)
SELECT
    revenue,
    units_sold,
    revenue / NULLIF(units_sold, 0) AS revenue_per_unit
FROM daily_sales;
~~~

If units_sold is zero, NULLIF returns NULL and the division result becomes NULL rather than raising a division-by-zero error. If units_sold is non-zero, NULLIF returns that number and the calculation proceeds.

![NULLIF division guard](../assets/09-nullif-division-guard.svg)

If both revenue and units_sold are integers, integer division still applies. To retain decimals, cast one operand:

~~~sql
WITH daily_sales(revenue, units_sold) AS (
    VALUES
        (120::numeric, 4),
        (0::numeric, 0),
        (75::numeric, 3)
)
SELECT
    revenue::numeric
      / NULLIF(units_sold, 0) AS revenue_per_unit
FROM daily_sales;
~~~

NULL output needs a clear interpretation. It may mean there were no units, the revenue was unknown, or a required input was missing. A dashboard should label this situation appropriately rather than silently displaying it as zero.

## Combine COALESCE and NULLIF Deliberately

These expressions can be combined, but every layer should have a clear purpose.

~~~sql
WITH customers(phone_number, email) AS (
    VALUES
        (' 01900-123456 ', 'amina@example.test'),
        ('   ', 'bilal@example.test'),
        (NULL, NULL)
)
SELECT
    COALESCE(
        NULLIF(TRIM(phone_number), ''),
        email,
        'No contact provided'
    ) AS preferred_contact
FROM customers;
~~~

TRIM removes leading and trailing spaces. NULLIF turns the resulting empty text into NULL. COALESCE then chooses the email or a final label. This can be useful when imported data contains blank strings and whitespace-only values.

Do not use this pattern without understanding the data. It assumes a phone field containing only spaces should be treated as missing. That is usually reasonable, but it is still a data-cleaning rule that should be documented.

## GREATEST and LEAST in PostgreSQL

PostgreSQL provides GREATEST and LEAST to choose the largest or smallest value from a list:

~~~sql
SELECT
    GREATEST(10, 25, 17) AS largest_value,
    LEAST(10, 25, 17) AS smallest_value;
~~~

In PostgreSQL, NULL arguments are ignored by these expressions; the result is NULL only when all arguments are NULL. This differs from the behaviour some learners may expect from other systems, so do not assume identical NULL rules across database products.

## Common Mistakes

- **Using equals to test NULL.** Write IS NULL or IS NOT NULL.
- **Treating NULL as zero.** Zero is known; NULL represents missing or unknown information.
- **Replacing every NULL with zero.** This can distort averages, totals, and business decisions.
- **Using COALESCE with incompatible types.** The arguments need a common result type.
- **Using NULLIF without checking the business meaning.** It changes a matching value into NULL in the expression result.
- **Assuming NULLIF changes stored data.** It only returns an expression value unless used in a write statement.
- **Forgetting integer division.** Use numeric when a fractional result is required.
- **Displaying NULL as zero without explanation.** A report should preserve the meaning of the underlying data.

## Practice Exercises

### Exercise A — Preferred customer contact

Return each customer with a preferred contact value. Use phone_number first, email second, and 'No contact provided' last. Treat an empty phone string as missing.

### Exercise B — Safe percentage

A table has completed_orders and total_orders. Write a percentage expression that avoids division by zero and returns a decimal result.

### Exercise C — Compare two optional values

Write a SELECT expression that returns TRUE when old_email and new_email are different, treating two NULL values as not different.

## Worked Answers

**Exercise A**

~~~sql
WITH customers(customer_id, phone_number, email) AS (
    VALUES
        (1, '01900-123456', 'amina@example.test'),
        (2, NULL, 'bilal@example.test'),
        (3, NULL, NULL)
)
SELECT
    customer_id,
    COALESCE(
        NULLIF(TRIM(phone_number), ''),
        email,
        'No contact provided'
    ) AS preferred_contact
FROM customers;
~~~

**Exercise B**

~~~sql
WITH order_summary(completed_orders, total_orders) AS (
    VALUES (8, 10), (2, 0), (NULL::integer, 5)
)
SELECT
    100.0 * completed_orders
      / NULLIF(total_orders, 0) AS completion_percent
FROM order_summary;
~~~

The decimal literal 100.0 ensures the calculation is not restricted to integer division, and NULLIF prevents division by zero.

**Exercise C**

~~~sql
WITH customer_email_review(old_email, new_email) AS (
    VALUES
        ('old@example.test', 'new@example.test'),
        (NULL, NULL),
        ('same@example.test', 'same@example.test')
)
SELECT
    old_email IS DISTINCT FROM new_email AS email_changed
FROM customer_email_review;
~~~

Two NULL values are treated as not distinct, while NULL and a real email are distinct.

## Summary

NULL represents missing or unknown information and is not interchangeable with zero or empty text. Normal comparisons involving NULL may return UNKNOWN, so use IS NULL or NULL-aware comparison predicates. COALESCE chooses the first non-NULL value; NULLIF turns a matching value into NULL. Together they can build useful fallbacks and protect calculations, but the business meaning of missing data must remain clear.

## Key Terminology

- **NULL:** A marker for missing or unknown information.
- **Three-valued logic:** SQL's TRUE, FALSE, and UNKNOWN outcomes for logical expressions.
- **COALESCE:** Returns the first argument that is not NULL.
- **NULLIF:** Returns NULL when its two arguments are equal.
- **IS DISTINCT FROM:** Compares two values while treating NULL as a comparable state.
- **Fallback:** A substitute result used when a preferred value is unavailable.
- **Division guard:** A check that prevents invalid denominator values such as zero from causing a calculation failure.

## Knowledge Check

1. How does NULL differ from zero?
2. Why does WHERE column = NULL fail to find missing values?
3. What does COALESCE return when its first argument is not NULL?
4. What must be true about the data types of COALESCE arguments?
5. What does NULLIF(0, 0) return?
6. How can NULLIF protect a division expression?
7. Why might COALESCE(cost, 0) distort an average?
8. What does IS DISTINCT FROM do differently from the equals operator?
9. Why might an empty string need to be converted to NULL during import?
10. In PostgreSQL, how do GREATEST and LEAST treat a mixture of NULL and non-NULL arguments?

## Further Reading

- [PostgreSQL Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html)
- [PostgreSQL Comparison Functions and Operators](https://www.postgresql.org/docs/current/functions-comparison.html)
- [PostgreSQL Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
