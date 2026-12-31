---
lesson_id: SQL-CH14-L02
title: "CASE Expressions for Business Rules"
chapter_id: SQL-CH14
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 100
order: 2
tags: "sql,postgresql,case,conditional-logic,business-rules,conditional-aggregation"
---

# CASE Expressions for Business Rules

## Why This Lesson Matters

Business data rarely arrives with every decision already made. An order may need to be labelled as small, medium, or large. A product may be marked as low stock when its quantity falls below a threshold. A customer may be placed into a service group based on spending history.

A SQL query can calculate these labels from existing values. The `CASE` expression is SQL's way of expressing conditional logic: check a condition, return one result when it matches, and choose another result otherwise. It is similar to an if/else decision in a programming language, but it is part of a SQL expression and can appear directly in a query.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why CASE is an expression rather than a separate query.
- Write searched CASE and simple CASE expressions.
- Order conditions so more specific business rules are checked first.
- Use ELSE to define an explicit fallback.
- Use CASE in SELECT, ORDER BY, and aggregate calculations.
- Check that CASE result branches have compatible data types.
- Test boundary values so classifications are consistent.

## Prerequisites

You should be comfortable with SELECT, WHERE, numeric comparisons, aliases, and the expression concepts taught in Lesson 1. You should also understand that SQL comparisons involving NULL may return UNKNOWN.

## What CASE Does

A CASE expression evaluates conditions in order. When a condition is true, SQL returns the result associated with that WHEN branch. If none of the conditions is true, it returns the ELSE result. If ELSE is omitted, the result is NULL when no branch matches.

The general searched CASE pattern is:

~~~sql
CASE
    WHEN condition_1 THEN result_1
    WHEN condition_2 THEN result_2
    ELSE fallback_result
END
~~~

The first matching WHEN branch wins. Later branches are not used for that row. This makes the order of the rules important.

![CASE decision path](../assets/04-case-decision-path.svg)

## Searched CASE: Check Conditions

A searched CASE checks Boolean conditions. It is usually the most flexible form for business rules.

Imagine that a shop wants to classify order lines by their total value:

~~~sql
SELECT
    order_id,
    quantity * unit_price AS line_total,
    CASE
        WHEN quantity * unit_price >= 5000 THEN 'Large'
        WHEN quantity * unit_price >= 1000 THEN 'Medium'
        WHEN quantity * unit_price > 0 THEN 'Small'
        ELSE 'No value'
    END AS order_line_band
FROM shop_ops.order_lines;
~~~

Read the conditions from top to bottom. A line worth 6,000 matches the first condition and receives Large. A line worth 2,000 fails the first check, then matches the second and receives Medium. A line worth 300 reaches the third rule. A zero or negative amount reaches ELSE.

The thresholds are business decisions, not universal truths. A different shop may use different bands. The important lesson is that each range is explicit and that the conditions are ordered deliberately.

### Boundary values deserve special attention

Suppose the rule says that an amount of exactly 1,000 is Medium. The condition `>= 1000` includes the boundary. If you wrote `> 1000` instead, the value 1,000 would fall into another branch. Test values at, below, and above each threshold.

A simple boundary checklist for the example is:

| Amount | Expected label |
|---:|---|
| 0 | No value |
| 1 | Small |
| 999.99 | Small |
| 1,000 | Medium |
| 4,999.99 | Medium |
| 5,000 | Large |

## Why Rule Order Matters

A common mistake is putting a broad rule before a more specific one. Consider this incorrect version:

~~~sql
CASE
    WHEN quantity * unit_price > 0 THEN 'Positive'
    WHEN quantity * unit_price >= 5000 THEN 'Large'
    ELSE 'No value'
END
~~~

Every positive amount is labelled Positive. A value of 8,000 never reaches the Large condition because the first WHEN already matched. Put the more specific rule first, then the broader fallback.

![Business-rule priority](../assets/05-business-rule-priority.svg)

This idea applies to many decisions: urgent orders before ordinary orders, overdue invoices before open invoices, and premium customers before general customers. Write the rules in the same order that a person would use to make the decision, then test each boundary.

## Simple CASE: Compare One Value

SQL also supports a simple CASE expression. It evaluates one expression and compares it to listed values:

~~~sql
SELECT
    payment_method,
    CASE payment_method
        WHEN 'cash' THEN 'Paid at counter'
        WHEN 'card' THEN 'Electronic payment'
        WHEN 'bank' THEN 'Bank transfer'
        ELSE 'Other or not recorded'
    END AS payment_description
FROM (
    VALUES ('cash'), ('card'), ('bank'), ('wallet')
) AS sample_payments(payment_method);
~~~

This form is useful when one column is being matched to a set of exact alternatives. It is less suitable for ranges such as "greater than 5,000" because each WHEN value is compared for equality.

The searched and simple forms are both CASE expressions. Choose the one that communicates the rule most clearly.

## CASE Can Appear in Different Parts of a Query

Because CASE returns a value, it can be used wherever an expression is accepted.

### In the SELECT list

This is the common reporting pattern: calculate a category or display label beside the source data.

~~~sql
SELECT
    product_name,
    stock_quantity,
    CASE
        WHEN stock_quantity = 0 THEN 'Out of stock'
        WHEN stock_quantity < 5 THEN 'Reorder soon'
        ELSE 'Available'
    END AS stock_status
FROM shop_ops.products;
~~~

### In ORDER BY

A report may need custom sorting. For example, put urgent stock statuses first, followed by low stock, then available products:

~~~sql
SELECT product_name, stock_quantity
FROM shop_ops.products
ORDER BY
    CASE
        WHEN stock_quantity = 0 THEN 1
        WHEN stock_quantity < 5 THEN 2
        ELSE 3
    END,
    product_name;
~~~

The CASE expression returns a numeric sort key. The displayed output still contains the original columns.

### Inside an aggregate

CASE can also decide which rows contribute a value to an aggregate:

~~~sql
SELECT
    COUNT(*) AS total_products,
    COUNT(
        CASE WHEN stock_quantity < 5 THEN 1 END
    ) AS products_needing_attention
FROM shop_ops.products;
~~~

For each row, the CASE returns 1 when stock is below five and NULL otherwise. COUNT(expression) counts non-NULL results, so the second output counts the matching products.

![Conditional aggregation](../assets/06-conditional-aggregation.svg)

Another common pattern is conditional SUM:

~~~sql
SELECT
    COUNT(*) AS total_order_lines,
    COUNT(
        CASE WHEN quantity * unit_price >= 1000 THEN 1 END
    ) AS high_value_lines,
    SUM(
        CASE WHEN quantity * unit_price >= 1000
             THEN quantity * unit_price
             ELSE 0::numeric
        END
    ) AS high_value_line_amount
FROM shop_ops.order_lines;
~~~

This counts and totals order lines whose calculated value is at least 1,000. It uses the order_lines table created in Chapter 13, so the example can be run after completing the preceding schema lesson. The ELSE value is numeric to keep the aggregate expression's result type deliberate.

## CASE Result Types

All result expressions in a CASE expression must be convertible to a common output type. This is why the following is sensible:

~~~sql
CASE
    WHEN is_active THEN 'Active'
    ELSE 'Inactive'
END
~~~

Both branches return text. But mixing a numeric result and unrelated text may cause a type-resolution error:

~~~sql
-- Do not mix unrelated result types.
CASE
    WHEN stock_quantity > 0 THEN 1
    ELSE 'Unavailable'
END
~~~

Choose a consistent output. If the report requires a label, return text from every branch. If it requires a numeric flag, return a numeric value from every branch and document what that number means.

ELSE should normally be explicit. It makes unmatched cases visible and helps a report avoid silently hiding a new or unexpected status.

## NULL Conditions and CASE

A WHEN branch runs only when its condition is TRUE. FALSE and UNKNOWN both fail to match. To identify missing values, write an explicit test:

~~~sql
CASE
    WHEN phone_number IS NULL THEN 'No phone recorded'
    WHEN phone_number = '' THEN 'Empty phone value'
    ELSE 'Phone recorded'
END
~~~

This separates NULL from an empty string. They are not the same value, and treating them as the same can hide a data-entry problem.

## Common Mistakes

- **Putting broad rules first.** A general WHEN may capture rows before a specific rule is reached.
- **Forgetting boundary values.** Test exactly 0, each threshold, and values immediately above and below it.
- **Omitting ELSE without thinking.** Unmatched rows become NULL, which may be hard to spot in a report.
- **Mixing result types.** Return compatible values from all result branches.
- **Using simple CASE for ranges.** Use searched CASE when the rule contains comparisons.
- **Treating UNKNOWN as FALSE in every context.** A WHEN branch requires TRUE; use IS NULL when missing data matters.
- **Using a label as if it were a stored fact.** A CASE label is calculated from the current rule and source values.

## Practice Exercises

### Exercise A — Stock classification

Write a query that labels products as Out of stock when quantity is zero, Low stock when quantity is between one and four, and Available otherwise.

### Exercise B — Payment descriptions

Use simple CASE to translate payment codes 'cash', 'card', and 'bank' into readable labels. Include an ELSE branch.

### Exercise C — Count products that need attention

Write a query that returns the total number of products and the number with fewer than five units in stock.

## Worked Answers

**Exercise A**

~~~sql
SELECT
    product_name,
    stock_quantity,
    CASE
        WHEN stock_quantity = 0 THEN 'Out of stock'
        WHEN stock_quantity BETWEEN 1 AND 4 THEN 'Low stock'
        ELSE 'Available'
    END AS stock_status
FROM shop_ops.products;
~~~

**Exercise B**

~~~sql
SELECT
    payment_method,
    CASE payment_method
        WHEN 'cash' THEN 'Paid at counter'
        WHEN 'card' THEN 'Electronic payment'
        WHEN 'bank' THEN 'Bank transfer'
        ELSE 'Other or unknown'
    END AS payment_description
FROM (
    VALUES ('cash'), ('card'), ('bank'), ('wallet')
) AS sample_payments(payment_method);
~~~

**Exercise C**

~~~sql
SELECT
    COUNT(*) AS total_products,
    COUNT(CASE WHEN stock_quantity < 5 THEN 1 END)
        AS products_needing_attention
FROM shop_ops.products;
~~~

The second COUNT counts only the non-NULL values returned by CASE.

## Summary

CASE turns conditions into values. Searched CASE is best for ranges and combinations of conditions; simple CASE is convenient for equality comparisons against one expression. Conditions are checked in order, so put specific rules first and use explicit ELSE fallbacks. CASE can calculate labels, custom sort keys, and conditional aggregate inputs. Keep result types compatible and test boundary values before relying on a classification.

## Key Terminology

- **CASE expression:** A value-producing expression that selects a result based on conditions.
- **Searched CASE:** CASE with one or more Boolean WHEN conditions.
- **Simple CASE:** CASE that compares one expression with listed values.
- **Branch:** One WHEN and its corresponding THEN result.
- **ELSE:** The fallback result when no WHEN condition matches.
- **Conditional aggregation:** An aggregate that includes values only when a condition is met.
- **Boundary value:** A value at or immediately around a rule threshold.

## Knowledge Check

1. What happens when a searched CASE condition is TRUE?
2. What happens if no WHEN branch matches and ELSE is absent?
3. When is simple CASE more readable than searched CASE?
4. Why should a specific threshold usually appear before a broad threshold?
5. What is the difference between `= NULL` and `IS NULL`?
6. Why should all CASE result branches use compatible types?
7. How can CASE create a custom sort order?
8. How does COUNT(CASE WHEN ... THEN 1 END) count selected rows?
9. Why should you test values exactly at each threshold?
10. Does a CASE label permanently update the source table?

## Further Reading

- [PostgreSQL Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html)
- [PostgreSQL Value Expressions](https://www.postgresql.org/docs/current/sql-expressions.html)
- [PostgreSQL Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
