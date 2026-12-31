---
lesson_id: SQL-CH15-L02
title: "Numeric Functions, Rounding, and Measures"
chapter_id: SQL-CH15
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 100
order: 2
tags: "sql,postgresql,numeric-functions,rounding,measures,abs,floor,ceil"
---

# Numeric Functions, Rounding, and Measures

## Why This Lesson Matters

Business reports frequently need more than addition and multiplication. A shop may calculate discounts, compare profit margins, round tax amounts, or group products into value bands. A finance report may need to show an absolute difference between two amounts. A stock report may need to calculate how many complete boxes can be packed from available units.

SQL's numeric functions perform these transformations inside a query. They are useful, but the choice of function affects the meaning of the result. ROUND, TRUNC, FLOOR, and CEIL do not all do the same thing. Numeric and floating-point values also have different precision behaviour. This lesson teaches you to choose a function based on the business rule rather than on how a result happens to look.

## Learning Objectives

By the end of this lesson, you should be able to:

- Use ABS to calculate a magnitude without its sign.
- Apply ROUND and TRUNC with an intentional number of decimal places.
- Explain the difference between FLOOR and CEIL, including for negative values.
- Use MOD, POWER, SQRT, and SIGN in simple calculations.
- Distinguish a stored numeric scale from formatting a displayed result.
- Choose numeric precision deliberately for monetary values.
- Explain why rounding at the row level can differ from rounding after aggregation.
- Build calculated measures with clear units and documented assumptions.

## Prerequisites

You should understand integer and numeric types, expressions, division, aliases, and aggregates such as SUM and AVG. Chapter 14 explained explicit type conversion and calculated expressions.

## ABS: Magnitude Without the Sign

ABS returns the absolute value: the distance from zero without regard to whether the original number was positive or negative.

~~~sql
SELECT
    ABS(-42) AS positive_magnitude,
    ABS(42) AS already_positive;
~~~

Both results are 42. This is useful for measuring the size of a difference, but it removes direction. If you are analysing whether revenue increased or decreased, retain the signed difference as well as its absolute magnitude.

~~~sql
WITH price_changes(old_price, new_price) AS (
    VALUES
        (100::numeric, 120::numeric),
        (150::numeric, 135::numeric),
        (80::numeric, 80::numeric)
)
SELECT
    old_price,
    new_price,
    new_price - old_price AS signed_change,
    ABS(new_price - old_price) AS change_magnitude
FROM price_changes;
~~~

The signed result tells you whether the price rose or fell. The absolute result tells you how large the change was.

## ROUND: Control Decimal Places

ROUND rounds a value to the nearest whole number or to a requested number of decimal places:

~~~sql
SELECT
    ROUND(42.4382::numeric) AS whole_number,
    ROUND(42.4382::numeric, 2) AS two_places,
    ROUND(1234.56::numeric, -1) AS nearest_ten;
~~~

The second argument is the number of decimal places. A positive value keeps digits after the decimal point. Zero rounds to a whole number. A negative value rounds to positions to the left of the decimal point.

In PostgreSQL, for the numeric type, ties are rounded away from zero. Thus 2.5 becomes 3 and -2.5 becomes -3. The tie behaviour for double precision can vary by platform; when an exact decimal rule matters, use numeric and verify the intended policy. This is especially important for financial work.

![Rounding scale](../assets/05-rounding-scale.svg)

### Rounding a monetary measure

Suppose an order line has quantity, unit price, and a discount rate. Calculate the gross and net values:

~~~sql
WITH order_lines(quantity, unit_price, discount_rate) AS (
    VALUES
        (2, 1299.50::numeric, 0.10::numeric),
        (3, 49.99::numeric, 0.05::numeric)
)
SELECT
    quantity * unit_price AS gross_amount,
    ROUND(
        quantity * unit_price * (1 - discount_rate),
        2
    ) AS net_amount
FROM order_lines;
~~~

This applies rounding to the final line amount. Whether tax and discounts should be rounded per line or only after aggregation is a business policy. Different choices can produce different totals when many small values are combined.

## TRUNC: Remove Fractional Digits Without Rounding

TRUNC removes digits after a chosen decimal position. It does not round to the nearest value.

~~~sql
SELECT
    TRUNC(42.4382::numeric, 2) AS truncated_positive,
    TRUNC(-42.4382::numeric, 2) AS truncated_negative;
~~~

The results are 42.43 and -42.43. TRUNC moves towards zero. This differs from FLOOR for negative values, as you will see next.

Use TRUNC only when discarding fractional precision is part of the rule. It is not a safer or more accurate version of ROUND.

## FLOOR and CEIL: Move to a Whole-Number Boundary

FLOOR returns the greatest integer less than or equal to the value. CEIL (also written CEILING) returns the smallest integer greater than or equal to the value.

~~~sql
SELECT
    FLOOR(12.8) AS floor_positive,
    CEIL(12.2) AS ceil_positive,
    FLOOR(-12.2) AS floor_negative,
    CEIL(-12.8) AS ceil_negative;
~~~

The results are 12, 13, -13, and -12. Notice that FLOOR moves towards negative infinity, not towards zero. CEIL moves towards positive infinity.

Imagine that a warehouse receives 25 bottles and packs them in boxes of 12. FLOOR(25 / 12.0) returns 2 full boxes. CEIL(25 / 12.0) returns 3 boxes needed when every bottle must be packed:

~~~sql
SELECT
    FLOOR(25 / 12.0) AS full_boxes,
    CEIL(25 / 12.0) AS boxes_required;
~~~

![Floor and ceiling comparison](../assets/06-floor-ceil-boundaries.svg)

The correct function depends on the question. "How many complete boxes can be filled?" is different from "How many boxes must be prepared?"

## MOD: Find a Remainder

MOD returns the remainder after division:

~~~sql
SELECT
    MOD(17, 5) AS remainder,
    17 % 5 AS same_remainder;
~~~

Both expressions return 2. A warehouse can use this to identify the loose units remaining after full boxes are packed:

~~~sql
SELECT
    FLOOR(25 / 12.0) AS full_boxes,
    MOD(25, 12) AS loose_units;
~~~

Do not assume that modulo is only for even/odd checks. It can identify recurring patterns, batch positions, and remaining units.

## POWER, SQRT, and SIGN

POWER(a, b) raises a to the power b. SQRT returns the square root of a non-negative value. SIGN returns -1 for a negative value, 0 for zero, and 1 for a positive value.

~~~sql
SELECT
    POWER(3, 2) AS square_of_three,
    SQRT(81::numeric) AS square_root,
    SIGN(-19) AS direction;
~~~

These functions are useful in mathematical and statistical expressions, but the output type and numeric range still matter. For example, square root is not defined as a real-valued numeric result for a negative input.

## Numeric Precision and Measures

A numeric measure should make its units and precision clear. A price of 125.50 is not the same kind of measure as a quantity of 125 units. Choose a type that matches the meaning of the data.

For exact decimal amounts, PostgreSQL's NUMERIC type is commonly appropriate. A declaration such as NUMERIC(10, 2) allows up to ten total digits, including two digits after the decimal point. A value converted to a restricted scale may be rounded to fit that scale.

Rounding a query result does not update the stored column. It only changes the value returned by the expression. A write statement is needed to modify the stored data, and such a change should be deliberate and tested.

### Row rounding versus total rounding

Consider three small line amounts. Rounding each line first and then adding can differ from adding all precise values and rounding the final total:

~~~sql
WITH amounts(value) AS (
    VALUES
        (1.005::numeric),
        (1.005::numeric),
        (1.005::numeric)
)
SELECT
    SUM(ROUND(value, 2)) AS sum_of_rounded_lines,
    ROUND(SUM(value), 2) AS rounded_grand_total
FROM amounts;
~~~

Under PostgreSQL numeric rounding, the first result is 3.03 and the second is 3.02. Neither method is automatically correct for every organisation. The invoice, tax, and accounting rules determine where rounding belongs. The SQL query must implement that rule consistently.

![Rounding each row or total](../assets/07-row-vs-total-rounding.svg)

## Build a Business Measure

A measure is a numeric result that has a business meaning, such as line revenue, gross margin, discount amount, or stock value. Define its formula before writing SQL.

~~~sql
WITH sales(product, units_sold, unit_price, unit_cost) AS (
    VALUES
        ('Notebook', 10, 45.00::numeric, 28.00::numeric),
        ('Pen', 30, 12.00::numeric, 5.50::numeric)
)
SELECT
    product,
    units_sold * unit_price AS revenue,
    units_sold * unit_cost AS cost,
    units_sold * (unit_price - unit_cost) AS gross_profit,
    ROUND(
        100 * (unit_price - unit_cost) / NULLIF(unit_price, 0),
        2
    ) AS gross_margin_percent
FROM sales;
~~~

The margin calculation uses NULLIF to protect the denominator. It also expresses the result as a percentage. Document whether a margin is based on revenue, cost, or another definition; a percentage without a clear denominator can mislead.

## Common Mistakes

- **Using ABS and losing direction.** Keep the signed difference when increase/decrease matters.
- **Confusing ROUND and TRUNC.** One rounds; the other removes digits toward zero.
- **Assuming FLOOR moves towards zero.** Negative values show why this is wrong.
- **Using CEIL for full boxes.** CEIL gives the number of boxes required, not the number completely filled.
- **Rounding too early.** Decide whether the business rule applies to each row or to the final total.
- **Using floating-point for exact currency rules.** Use NUMERIC where exact decimal behaviour is required.
- **Ignoring units.** A number without a unit or definition is an ambiguous measure.
- **Assuming ROUND updates the table.** A SELECT expression only returns a calculated value.

## Practice Exercises

### Exercise A — Compare rounding functions

Write a query that shows ROUND, TRUNC, FLOOR, and CEIL for 18.76 and -18.76.

### Exercise B — Pack items

A warehouse has 53 items and each carton holds 12. Calculate full cartons, cartons required, and loose items.

### Exercise C — Calculate a margin

Given selling price 250 and unit cost 175, calculate gross profit and gross margin percentage to two decimal places.

### Exercise D — Rounding policy

Explain why rounding each transaction line and then summing may differ from summing exact amounts and rounding once.

## Worked Answers

**Exercise A**

~~~sql
SELECT
    ROUND(18.76::numeric) AS round_positive,
    TRUNC(18.76::numeric) AS trunc_positive,
    FLOOR(18.76) AS floor_positive,
    CEIL(18.76) AS ceil_positive,
    ROUND(-18.76::numeric) AS round_negative,
    TRUNC(-18.76::numeric) AS trunc_negative,
    FLOOR(-18.76) AS floor_negative,
    CEIL(-18.76) AS ceil_negative;
~~~

**Exercise B**

~~~sql
SELECT
    FLOOR(53 / 12.0) AS full_cartons,
    CEIL(53 / 12.0) AS cartons_required,
    MOD(53, 12) AS loose_items;
~~~

**Exercise C**

~~~sql
SELECT
    250::numeric - 175 AS gross_profit,
    ROUND(100 * (250 - 175)::numeric / 250, 2)
        AS gross_margin_percent;
~~~

**Exercise D:** Each row may be rounded before aggregation, while the alternative preserves precision until the final sum. Small differences can accumulate. The correct rule depends on the business's accounting policy.

## Summary

Numeric functions help build meaningful measures. ABS returns magnitude, ROUND applies a rounding rule, TRUNC removes fractional digits towards zero, FLOOR and CEIL choose whole-number boundaries, and MOD returns a remainder. POWER, SQRT, and SIGN support additional calculations. For financial measures, use an intentional numeric type and a documented rounding policy. Always state the unit and denominator behind a calculated measure.

## Key Terminology

- **Magnitude:** The size of a value without its positive or negative direction.
- **Rounding:** Adjusting a value to a specified precision using a rounding rule.
- **Truncation:** Removing digits beyond a selected position without rounding.
- **Floor:** The greatest integer less than or equal to a value.
- **Ceiling:** The smallest integer greater than or equal to a value.
- **Remainder:** The amount left after division.
- **Measure:** A numeric expression with a defined business meaning.
- **Precision and scale:** The total numeric digits and the fractional digits allowed by a numeric type.

## Knowledge Check

1. What does ABS remove from a number?
2. How does TRUNC differ from ROUND?
3. Why does FLOOR(-12.2) return -13?
4. When would CEIL be more useful than FLOOR in a packing calculation?
5. What does MOD(17, 5) return?
6. What does SIGN(-8) return?
7. Why is NUMERIC useful for exact decimal currency values?
8. How can rounding each row differ from rounding a grand total?
9. Does ROUND in a SELECT statement change the stored value?
10. Why should a business measure define its unit and denominator?

## Further Reading

- [PostgreSQL Mathematical Functions and Operators](https://www.postgresql.org/docs/current/functions-math.html)
- [PostgreSQL Numeric Types](https://www.postgresql.org/docs/current/datatype-numeric.html)
- [PostgreSQL Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html)
