---
chapter_id: SQL-CH14
chapter_number: 14
title: "Expressions, Conditional Logic, and Type Conversion"
course_id: SQL
status: completed
difficulty: "intermediate"
order: 14
---

# Chapter 14 — Expressions, Conditional Logic, and Type Conversion

## Chapter Overview

SQL does more than retrieve stored values. It can calculate totals, compare values, classify records, handle missing information, and convert values into the types required by a calculation. These abilities make queries useful for reports and business decisions without forcing every calculation into application code.

This chapter builds those skills in a careful order. Learners first combine values into expressions and understand how operators are evaluated. They then use `CASE` to express business rules, apply `COALESCE` and `NULLIF` to handle missing or exceptional values, and finish by converting values explicitly and validating data before conversion.

The examples use a small shop database with product prices, order quantities, customer details, and imported text values. The syntax is demonstrated in PostgreSQL. Standard SQL forms are preferred where available; PostgreSQL-specific features are clearly identified.

## Why This Chapter Matters

A sales report may need to calculate the value of each order line, apply a discount, label an order by size, and display a useful fallback when a customer has no phone number. A data-import query may need to turn a text value such as `'125.50'` into a numeric value. Each task depends on understanding what an expression returns and what happens when one of its inputs is missing or has a different type.

Small expression mistakes can produce convincing but incorrect reports. A percentage may be truncated by integer division. A broad condition may capture rows intended for a more specific rule. Replacing missing values with zero may lower an average. A cast may fail halfway through a batch because one imported value is malformed. This chapter teaches how to predict and test each result.

## Prerequisites

Learners should have completed Chapters 2 and 7: SELECT expressions and filtering, NULL basics, numeric and character data types, and table design. Chapter 13's work with PostgreSQL schemas and metadata is useful but not required for every example.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Build arithmetic, comparison, text, and logical expressions in SELECT statements.
- Predict operator precedence and use parentheses to make intent explicit.
- Explain the result of integer division and choose a suitable numeric type for calculations.
- Write searched and simple CASE expressions for ordered business rules.
- Use COALESCE and NULLIF without confusing missing values with zero or empty text.
- Explain why NULL comparisons produce unknown results and use NULL-aware predicates.
- Convert values with CAST and PostgreSQL's :: syntax.
- Validate imported text before attempting a conversion that can fail.
- Recognise conversions that may lose precision or change meaning.
- Review the output type of calculated expressions before using them in a report.

## Lessons

1. [SQL Expressions, Operators, and Precedence](./lessons/01-sql-expressions-operators-and-precedence.md) — completed
2. [CASE Expressions for Business Rules](./lessons/02-case-expressions-for-business-rules.md) — completed
3. [NULL-Safe Calculations with COALESCE and NULLIF](./lessons/03-null-safe-calculations-with-coalesce-and-nullif.md) — completed
4. [Explicit Casting and Safe Type Conversion](./lessons/04-explicit-casting-and-safe-type-conversion.md) — completed

## SVG Visual Asset Index

The following original diagrams are linked from the lessons where the corresponding concepts are introduced.

| Figure | Lesson | Asset | Visual purpose |
|---|---|---|---|
| 14.1 | Lesson 1 | [Expression building blocks](./assets/01-expression-building-blocks.svg) | Shows values, columns, operators, and the resulting expression. |
| 14.2 | Lesson 1 | [Operator precedence](./assets/02-operator-precedence.svg) | Explains why multiplication is evaluated before addition and why parentheses matter. |
| 14.3 | Lesson 1 | [Calculated-column workflow](./assets/03-calculated-column-workflow.svg) | Follows source columns through a calculation into a named result. |
| 14.4 | Lesson 2 | [CASE decision path](./assets/04-case-decision-path.svg) | Shows ordered WHEN checks and the ELSE outcome. |
| 14.5 | Lesson 2 | [Business-rule priority](./assets/05-business-rule-priority.svg) | Shows why specific conditions should be tested before broad ones. |
| 14.6 | Lesson 2 | [Conditional aggregation](./assets/06-conditional-aggregation.svg) | Shows CASE inside an aggregate to count a selected group. |
| 14.7 | Lesson 3 | [NULL, zero, and empty text](./assets/07-null-zero-empty.svg) | Separates three values that are often confused. |
| 14.8 | Lesson 3 | [COALESCE fallback chain](./assets/08-coalesce-fallback-chain.svg) | Shows how the first non-NULL expression is selected. |
| 14.9 | Lesson 3 | [NULLIF division guard](./assets/09-nullif-division-guard.svg) | Shows how NULLIF turns a zero denominator into NULL. |
| 14.10 | Lesson 4 | [Type-conversion pipeline](./assets/10-type-conversion-pipeline.svg) | Shows inspection, validation, casting, and verification. |
| 14.11 | Lesson 4 | [Validated text conversion](./assets/11-validated-text-conversion.svg) | Separates valid numeric text from invalid imported values. |
| 14.12 | Lesson 4 | [Precision and rounding](./assets/12-precision-and-rounding.svg) | Shows how target numeric types affect stored precision. |
| 14.13 | Lesson 4 | [CASE result type resolution](./assets/13-case-result-type-resolution.svg) | Shows why result branches must resolve to a compatible type. |
| 14.14 | Lesson 4 | [CAST and :: syntax](./assets/14-cast-syntax-comparison.svg) | Compares standard CAST syntax with PostgreSQL shorthand. |

## Practical Chapter Work

Create a disposable reporting query for a shop. For each order line, calculate the gross line amount, calculate a discount, and show the net amount. Use CASE to classify orders as small, medium, or large according to clearly stated thresholds. Use COALESCE to display a customer contact fallback, but preserve the original NULL in the source column. Use NULLIF to guard a percentage calculation from division by zero. Finally, import a small staging table whose quantity and price values are text, profile the values, validate them, and convert valid rows into numeric columns.

For every calculated column, write down its inputs, output type, and expected behaviour for NULL input. Test normal values, boundary values, zero, missing values, and malformed text. Save the SQL statements and a short explanation of any assumptions.

## Knowledge Check

1. What is the difference between a stored column and a calculated expression in a SELECT list?
2. Why can `100 + 20 * 0.10` produce a different result from `(100 + 20) * 0.10`?
3. What does PostgreSQL return for integer division `5 / 2`, and how can you request a fractional result?
4. Why should a specific CASE condition usually appear before a broader condition?
5. What does CASE return when no WHEN condition matches and ELSE is omitted?
6. How does COALESCE choose a result?
7. What is the difference between NULL, zero, and an empty string?
8. Why can `revenue / units` fail when units is zero, and how does NULLIF help?
9. What are the two common PostgreSQL cast syntaxes?
10. Why should imported text be checked before it is cast to an integer?

## Key Terminology

- **Expression:** A combination of values, columns, operators, and functions that produces a value.
- **Operator precedence:** The rules that determine which operations are grouped first.
- **Operand:** A value or expression used by an operator.
- **Calculated column:** A named result produced by an expression in a query.
- **Searched CASE:** A CASE expression that checks Boolean conditions.
- **Simple CASE:** A CASE expression that compares one expression with a sequence of values.
- **NULL:** A marker for missing or unknown information; it is not the same as zero or empty text.
- **COALESCE:** An expression that returns the first non-NULL argument.
- **NULLIF:** An expression that returns NULL when two values compare equal.
- **Cast:** A conversion from one data type to another.
- **Precision and scale:** For numeric values, the total number of significant decimal digits and the number of digits after the decimal point.

## Further Reading

- [PostgreSQL Value Expressions](https://www.postgresql.org/docs/current/sql-expressions.html)
- [PostgreSQL Operator Precedence](https://www.postgresql.org/docs/current/sql-syntax-lexical.html#SQL-PRECEDENCE)
- [PostgreSQL Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html)
- [PostgreSQL Type Conversion](https://www.postgresql.org/docs/current/typeconv.html)
- [PostgreSQL Numeric Types](https://www.postgresql.org/docs/current/datatype-numeric.html)
- [PostgreSQL Pattern Matching](https://www.postgresql.org/docs/current/functions-matching.html)
