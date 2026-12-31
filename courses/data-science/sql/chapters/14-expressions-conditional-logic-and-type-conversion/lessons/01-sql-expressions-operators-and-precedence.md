---
lesson_id: SQL-CH14-L01
title: "SQL Expressions, Operators, and Precedence"
chapter_id: SQL-CH14
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 95
order: 1
tags: "sql,postgresql,expressions,operators,precedence,arithmetic,calculated-columns"
---

# SQL Expressions, Operators, and Precedence

## Why This Lesson Matters

A report often needs an answer that is not stored in any single column. A shop database may store a product's price and the quantity sold, but the line total is calculated from those two values. A staff report may need to combine a basic salary with an allowance. An inventory query may need to show how many units remain after reservations.

SQL expressions let the database perform these calculations as it reads rows. They reduce duplicated calculation logic and make it possible to filter, sort, group, and report on calculated values. However, an expression is only useful when you understand the type and meaning of the value it produces.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what an expression is and identify its operands and operators.
- Write arithmetic, comparison, text, and logical expressions.
- Use calculated expressions in a SELECT list.
- Predict arithmetic operator precedence and use parentheses.
- Explain integer division and choose a suitable numeric type.
- Recognise how NULL can affect an expression's result.

## Prerequisites

You should understand SELECT, WHERE, aliases, numeric data types, and the basic meaning of NULL from earlier chapters. You do not need to know programming language expression rules; SQL has its own documented precedence rules.

## What Is an Expression?

An **expression** is a piece of SQL that produces a value. It may be a single column, a literal value, a calculation, a comparison, or a combination of these parts.

For example:

~~~sql
SELECT
    125.00 AS unit_price,
    3 AS quantity,
    125.00 * 3 AS line_total;
~~~

The first two expressions are literal values. The third multiplies them. PostgreSQL returns one row with a calculated value of 375.00. No table is required because the query is using fixed examples.

A column can also be part of an expression:

~~~sql
SELECT
    product_name,
    unit_price,
    stock_quantity,
    unit_price * stock_quantity AS stock_value
FROM shop_ops.products;
~~~

Here, the database calculates a stock value for each product row. The expression does not create a new stored column. It creates a result in the query output.

![Expression building blocks](../assets/01-expression-building-blocks.svg)

### The parts of an expression

Consider `unit_price * quantity`. The two column references are **operands**: the values being used. The multiplication symbol is an **operator**: the instruction that combines them. The result is another value that has a data type.

A query can contain several different expression families:

| Family | Example | What it produces |
|---|---|---|
| Arithmetic | `price * quantity` | A numeric value |
| Comparison | `stock_quantity < 5` | A Boolean result |
| Text | `first_name || ' ' || last_name` | A text value |
| Logical | `is_active AND stock_quantity > 0` | A Boolean result |
| Date/time | `created_at + INTERVAL '7 days'` | A date/time value |

The exact operators available depend on the operand types. Adding two numbers is meaningful. Adding two customer names with the numeric plus sign is not. Use an operator that matches the types and meaning of the data.

## Arithmetic Operators

The common arithmetic operators are:

| Operator | Meaning | Example |
|---|---|---|
| `+` | Addition | `price + tax` |
| `-` | Subtraction | `stock - reserved` |
| `*` | Multiplication | `price * quantity` |
| `/` | Division | `revenue / order_count` |
| `%` | Remainder (modulo) | `17 % 5` gives 2 |

A business example:

~~~sql
SELECT
    order_id,
    quantity,
    unit_price,
    quantity * unit_price AS gross_amount
FROM shop_ops.order_lines;
~~~

The expression multiplies the quantity by the unit price for each row. The alias `gross_amount` gives the output column a useful name. It does not change the underlying table.

### Integer division can surprise you

A common mistake is to assume division always returns a fractional result. In PostgreSQL, dividing two integer values produces an integer result, with the fractional part discarded:

~~~sql
SELECT 5 / 2 AS integer_result;
~~~

The result is `2`, not `2.5`. To retain the fraction, make at least one operand a suitable non-integer numeric type:

~~~sql
SELECT
    5::numeric / 2 AS numeric_result,
    5 / 2.0 AS decimal_result;
~~~

Both expressions produce a fractional result. For financial calculations, use an intentional `numeric` precision rather than relying on floating-point approximations. The type and precision of the input values influence the type and precision of the result.

### Division by zero

A denominator of zero is not a meaningful divisor. A query such as `revenue / units_sold` can fail when a row has zero units. You will learn the NULLIF guard in Lesson 3. For now, remember to inspect denominators before writing a division expression.

## Text and Comparison Expressions

PostgreSQL uses `||` to join text expressions:

~~~sql
WITH customers(first_name, last_name) AS (
    VALUES ('Amina', 'Khan'), ('Bilal', 'Ahmed')
)
SELECT
    first_name || ' ' || last_name AS full_name
FROM customers;
~~~

If one part is NULL, the concatenation result can also be NULL. Lesson 3 explains how to handle that deliberately.

Comparison operators such as `=`, `<>`, `<`, `<=`, `>`, and `>=` compare values. A comparison usually produces TRUE or FALSE, but if a required value is NULL the result may be UNKNOWN. Use `IS NULL` to test for missing values rather than writing `column = NULL`.

Logical operators combine Boolean conditions:

~~~sql
SELECT
    product_name,
    unit_price,
    stock_quantity
FROM shop_ops.products
WHERE unit_price < 100
  AND stock_quantity > 0;
~~~

The filter keeps rows for which both conditions are true. `AND`, `OR`, and `NOT` follow defined precedence rules too; parentheses make multi-part filters easier to inspect.

## Operator Precedence: Which Operation Happens First?

Operator precedence is the rule that determines how an expression is grouped when it contains more than one operator. In ordinary arithmetic, multiplication happens before addition. SQL follows precedence rules, but a database query should still make complicated intent visible through parentheses.

Compare these expressions:

~~~sql
SELECT
    100 + 20 * 0.10 AS discount_on_twenty,
    (100 + 20) * 0.10 AS ten_percent_of_total;
~~~

The first expression multiplies 20 by 0.10 and then adds 100. Its result is 102. The second adds 100 and 20 first, then multiplies the total by 0.10. Its result is 12. The same numbers produce different answers because the grouping differs.

![Operator precedence](../assets/02-operator-precedence.svg)

PostgreSQL evaluates multiplication, division, and modulo before addition and subtraction. Comparison operators are evaluated after arithmetic. Logical NOT is evaluated before AND, and AND before OR. The complete precedence table includes additional operators, so consult the documentation when using less familiar syntax.

The safe habit is simple: when an expression contains different operator families or a business rule that could be read more than one way, add parentheses to show the intended grouping.

For example, calculate the discounted amount like this:

~~~sql
WITH sample_lines AS (
    SELECT
        order_id,
        quantity,
        unit_price,
        0.10::numeric AS discount_rate
    FROM shop_ops.order_lines
)
SELECT
    order_id,
    unit_price,
    quantity,
    discount_rate,
    (unit_price * quantity)
      - ((unit_price * quantity) * discount_rate)
        AS net_amount
FROM sample_lines;
~~~

The formula is longer than a single line, but each stage is visible. You can also split the calculation into named steps with a common table expression when that improves readability.

## Expressions in a Real Query

The SELECT list is the most obvious place for a calculated expression, but expressions also appear in WHERE, ORDER BY, GROUP BY, and HAVING.

~~~sql
SELECT
    order_id,
    quantity * unit_price AS line_total
FROM shop_ops.order_lines
WHERE quantity * unit_price >= 500
ORDER BY line_total DESC;
~~~

This query calculates each line total, filters to lines worth at least 500, and sorts the result from the largest amount to the smallest. Do not assume that a SELECT alias is available in every clause. SQL name-resolution rules differ by clause, so repeat the expression or use a subquery/CTE when that makes the query clearer.

![Calculated-column workflow](../assets/03-calculated-column-workflow.svg)

### Keep the meaning of the calculation visible

A query can return a mathematically correct number and still answer the wrong business question. A product's current price multiplied by current stock gives an estimate of stock value at today's price; it does not necessarily give historical inventory value. A discount rate of 0.15 means fifteen percent only if the data convention says rates are stored as fractions. Always state the units and assumptions behind a calculation.

For money, use a deliberate decimal type and rounding policy. Do not round every intermediate step unless the business rule requires it. Premature rounding can accumulate errors across many rows.

## Common Mistakes

- **Expecting integer division to keep decimals.** Cast an operand to numeric when fractional precision is required.
- **Trusting mental precedence.** Use parentheses to document the exact formula.
- **Mixing incompatible types.** Check whether operands can be combined and whether the result type is appropriate.
- **Treating a calculated alias as a stored column.** The alias labels one query result; it does not alter the table.
- **Ignoring NULL inputs.** An arithmetic result may become NULL when one input is missing.
- **Using floating-point values for exact money calculations.** Prefer an intentional numeric type for decimal currency amounts.

## Practice Exercises

### Exercise A — Calculate an order line

The table `shop_ops.order_lines` contains `quantity` and `unit_price`. Write a query that returns `order_id`, quantity, unit price, and a calculated `gross_amount`.

### Exercise B — Read the expression

Predict the result of each expression before running it:

~~~sql
SELECT
    10 + 4 * 3 AS first_result,
    (10 + 4) * 3 AS second_result,
    9 / 2 AS third_result,
    9::numeric / 2 AS fourth_result;
~~~

### Exercise C — Make a filter readable

Write a filter that selects products with stock available and either fewer than five units in stock or a unit price above 1,000. Use parentheses so the OR condition is clear.

## Worked Answers

**Exercise A**

~~~sql
SELECT
    order_id,
    quantity,
    unit_price,
    quantity * unit_price AS gross_amount
FROM shop_ops.order_lines;
~~~

**Exercise B:** The four results are 22, 42, 4, and 4.5. Integer division produces 4 in the third expression; the numeric cast preserves the fractional result in the fourth.

**Exercise C**

~~~sql
SELECT product_name, stock_quantity, unit_price
FROM shop_ops.products
WHERE stock_quantity > 0
  AND (stock_quantity < 5 OR unit_price > 1000);
~~~

The parentheses state that either product condition is sufficient, but the product must also be active.

## Summary

An expression produces a value from literals, columns, operators, and functions. Arithmetic expressions calculate numeric results; comparison and logical expressions build filters; text operators combine text. Precedence determines grouping, but parentheses should be used whenever they make a business calculation clearer. Data types matter: integer division discards a fractional part, NULL can affect results, and money calculations need an intentional numeric type.

## Key Terminology

- **Expression:** SQL that produces a value.
- **Operand:** A value used by an operator.
- **Operator:** A symbol or keyword that performs an operation.
- **Precedence:** The order in which operators are grouped.
- **Alias:** A temporary output name for a selected expression.
- **Integer division:** Division whose result is an integer, discarding the fractional part.
- **Modulo:** The remainder after division.

## Knowledge Check

1. What does a SQL expression produce?
2. In `12 + 4 * 2`, which operation is performed first?
3. What is the purpose of parentheses in a long calculation?
4. Why does `5 / 2` not return 2.5 when both values are integers?
5. What can happen to an arithmetic expression when one operand is NULL?
6. Does an alias in a SELECT list create a permanent table column?
7. Which PostgreSQL operator concatenates text values?
8. Why should a money calculation use a deliberate numeric type?
9. What is the difference between a comparison expression and a logical expression?
10. Name two query clauses, other than SELECT, where expressions can be used.

## Further Reading

- [PostgreSQL Value Expressions](https://www.postgresql.org/docs/current/sql-expressions.html)
- [PostgreSQL Operator Precedence](https://www.postgresql.org/docs/current/sql-syntax-lexical.html#SQL-PRECEDENCE)
- [PostgreSQL Numeric Types](https://www.postgresql.org/docs/current/datatype-numeric.html)
