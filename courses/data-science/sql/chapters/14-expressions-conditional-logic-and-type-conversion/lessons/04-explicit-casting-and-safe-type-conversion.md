---
lesson_id: SQL-CH14-L04
title: "Explicit Casting and Safe Type Conversion"
chapter_id: SQL-CH14
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 105
order: 4
tags: "sql,postgresql,casting,type-conversion,validation,numeric,dates,import"
---

# Explicit Casting and Safe Type Conversion

## Why This Lesson Matters

Data does not always arrive in the type your query needs. A spreadsheet may contain a quantity as text. An application may send a date as a string. A reporting query may need to divide a numeric value by another numeric value even though one source column is stored as an integer.

A **type conversion** changes a value from one data type to another. SQL can sometimes perform a conversion automatically, but relying on implicit behaviour can make a query hard to understand or cause an error when the input changes. Explicit casting makes the intended type visible. Safe conversion also requires checking whether the source value can be converted before asking the database to do it.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why SQL expressions have data types.
- Write casts using CAST(expression AS type) and PostgreSQL's :: syntax.
- Distinguish explicit casts from implicit or assignment conversions.
- Convert text values to numeric and date types with appropriate validation.
- Recognise conversions that may lose precision or reject invalid input.
- Use CASE to protect row-level conversions after validation.
- Explain why CASE and COALESCE branches need compatible result types.
- Inspect converted output before using it in production reports or updates.

## Prerequisites

You should understand the common numeric, text, date, and Boolean types from Chapter 7, expressions from Lesson 1, CASE from Lesson 2, and NULL handling from Lesson 3.

## Why Data Types Matter

A data type defines what kind of value a column or expression represents and which operations make sense for it. A quantity stored as an integer can be multiplied by a price. A date can be compared with another date. A text value can contain letters and leading zeros.

The characters `'00125'` may look numeric, but they can represent a product code. Converting that value to integer 125 would remove the leading zeros and change its identity. Before casting, ask what the value means—not just what characters it contains.

A database can also reject invalid conversions. The text value `'twelve'` cannot be converted to an integer through a normal cast. A batch query containing malformed values may therefore fail. Safe conversion starts with profiling and validation.

## Explicit Cast Syntax

PostgreSQL supports two common forms:

~~~sql
SELECT
    CAST('125' AS integer) AS standard_cast,
    '125'::integer AS postgres_cast;
~~~

Both expressions convert a text literal into an integer. The CAST form is standard SQL and is easier to use when portability matters. The `::` form is a PostgreSQL shorthand and appears frequently in PostgreSQL code.

You can also convert numeric expressions:

~~~sql
SELECT
    12::numeric AS amount_as_numeric,
    CAST(12 AS numeric) AS amount_as_numeric_standard,
    CAST('2026-12-31' AS date) AS report_date;
~~~

The source value must be acceptable for the target type and a suitable conversion must exist. A cast is not a universal cleaning tool: it does not automatically repair misspelled dates, remove currency symbols, or decide how malformed numbers should be interpreted.

![Type-conversion pipeline](../assets/10-type-conversion-pipeline.svg)

## Explicit and Implicit Conversion

An **explicit conversion** is written in the query. It tells a reader exactly which type is intended:

~~~sql
SELECT
    CAST(revenue AS numeric) / NULLIF(order_count, 0)
        AS average_revenue_per_order
FROM shop_ops.daily_summary;
~~~

An **implicit conversion** is applied automatically when PostgreSQL can resolve an expression or assignment using its type-conversion rules. This can be convenient, but it is not a reason to leave important assumptions hidden.

For example, a text literal may be assigned a type from context. A typed text column is different: converting a column value at runtime requires a suitable conversion. If a query depends on a specific result type, write the cast and make the intent clear.

A cast does not always preserve every detail. Converting a decimal value into an integer can change the value. Converting a text identifier to a number can discard leading zeros. Converting a timestamp to a date removes the time-of-day component. These are semantic changes, not merely syntax changes.

## Converting Imported Text Safely

Imagine a staging table receives product quantities and prices as text. Create a disposable temporary table so the example can run without relying on a table from another application:

~~~sql
CREATE TEMP TABLE product_staging (
    raw_quantity TEXT,
    raw_price TEXT
);

INSERT INTO product_staging (raw_quantity, raw_price)
VALUES
    ('12', '49.90'),
    ('4', '125.00'),
    ('unknown', '80.00'),
    ('7', '');
~~~

| raw_quantity | raw_price |
|---|---|
| '12' | '49.90' |
| '4' | '125.00' |
| 'unknown' | '80.00' |
| '7' | '' |

The first two rows contain values that look numeric. The third row has a word instead of a number. The fourth has an empty price. A direct cast over every row can fail because not every value is valid.

Begin by inspecting the raw values:

~~~sql
SELECT
    raw_quantity,
    raw_price,
    COUNT(*) AS rows_in_group
FROM product_staging
GROUP BY raw_quantity, raw_price
ORDER BY raw_quantity, raw_price;
~~~

Then define the format your import expects. For a simple whole-number quantity that may include an optional sign, a validation expression could be:

~~~sql
TRIM(raw_quantity) ~ '^[+-]?[0-9]+$'
~~~

This regular expression checks for an optional plus or minus sign followed by one or more digits. It intentionally rejects decimals and values containing commas. If the source system uses a different format, design the validation to match that format rather than copying this pattern blindly.

A row-level CASE can then cast only values that match the accepted format:

~~~sql
SELECT
    raw_quantity,
    CASE
        WHEN TRIM(raw_quantity) ~ '^[+-]?[0-9]+
~~~

![Validated text conversion](../assets/11-validated-text-conversion.svg)

This query returns NULL for invalid quantity or price text, allowing the import report to identify rows needing review. The price pattern accepts a whole-number amount or up to two decimal places. It intentionally rejects commas, currency symbols, and more than two decimal places; a different source format needs a different validation rule. It does not decide that an invalid value should be zero. That decision belongs to a documented data-quality rule.

The example assumes the values are within the range of PostgreSQL integer. A value can contain only digits and still be too large for the target type. Production imports should also check range, record rejected rows, and avoid silently dropping data.

PostgreSQL's CASE normally avoids evaluating result expressions from branches that are not needed to determine the result. There are planning-time caveats for constant expressions, so do not treat CASE as a universal error-suppression mechanism. Validate the actual input data and test conversion logic with realistic batches.

## Convert Dates Deliberately

Text dates are especially easy to misinterpret. A string such as `03/04/2026` may mean 3 April or March 4 depending on the format convention. Prefer an unambiguous input format such as year-month-day when importing dates:

~~~sql
SELECT CAST('2026-12-31' AS date) AS report_date;
~~~

Do not assume that every regional date format will be interpreted the same way across environments. If the source uses a locale-specific representation, parse it according to the documented source format and validate the result.

A timestamp and a date are not interchangeable. Casting a timestamp to date removes the time component. That may be appropriate for a daily report, but it may be wrong for an audit record where the time is important.

## Precision, Scale, and Rounding

PostgreSQL's numeric type can be declared with a precision and scale. Precision is the maximum total number of significant digits; scale is the number of digits allowed after the decimal point.

For example, `numeric(8, 2)` supports up to eight total digits, with two after the decimal point. This is useful for monetary amounts when the business rule requires two decimal places.

~~~sql
SELECT
    CAST(123.4567 AS numeric(8, 2)) AS two_decimal_places;
~~~

The displayed value is limited to two decimal places. That conversion changes the represented precision. Decide where rounding should happen: during input validation, in a calculation, or only when formatting a final report. Do not round every intermediate amount without a business reason.

![Precision and rounding](../assets/12-precision-and-rounding.svg)

Floating-point types such as real and double precision approximate many decimal fractions. They are useful for scientific calculations, but exact decimal currency values are generally better represented with numeric and an explicit precision policy.

## Type Resolution in CASE and COALESCE

A CASE expression and a COALESCE expression must produce one result type. PostgreSQL determines a common type for their result expressions.

This is sensible because both branches are text:

~~~sql
CASE
    WHEN stock_quantity > 0 THEN 'Available'
    ELSE 'Out of stock'
END
~~~

This expression has a clear text result. If one branch returns an integer and another returns unrelated text, PostgreSQL may reject the expression because it cannot determine a suitable common type.

![CASE result type resolution](../assets/13-case-result-type-resolution.svg)

When a numeric result is required, cast branches deliberately:

~~~sql
CASE
    WHEN discount_amount IS NULL THEN 0::numeric
    ELSE discount_amount
END
~~~

The cast makes the intended numeric result visible. Before using a conversion, ask whether the values have the same meaning and whether converting one branch is legitimate.

## Which Cast Syntax Should You Use?

Use CAST when portability and readability across database products are important:

~~~sql
SELECT CAST('42' AS integer);
~~~

Use `::` when writing PostgreSQL-specific SQL and the shorthand is clear:

~~~sql
SELECT '42'::integer;
~~~

The two forms are equivalent in PostgreSQL for ordinary casts. The CAST form conforms to the SQL standard; the double-colon form is historical PostgreSQL syntax.

![CAST syntax comparison](../assets/14-cast-syntax-comparison.svg)

## A Safe Conversion Checklist

Before converting a column or imported dataset:

1. Confirm what the source value means. Do not convert identifiers merely because they contain digits.
2. Inspect distinct values, blanks, NULLs, and unusual formats.
3. Define the accepted input format and the target type.
4. Validate each source value before conversion.
5. Check range, precision, and scale limitations.
6. Keep invalid rows available for correction; do not silently turn every error into zero.
7. Compare row counts and sample converted results before updating permanent tables.
8. Record the conversion rule so a later import uses the same definition.

## Common Mistakes

- **Casting a product code to an integer.** Leading zeros may be meaningful and disappear.
- **Assuming a cast cleans the data.** Invalid text remains invalid and can make a query fail.
- **Using locale-dependent date strings without a format rule.** Ambiguous dates can be interpreted incorrectly.
- **Ignoring range limits.** A digit-only string may still be too large for integer.
- **Losing decimal precision.** A cast to a narrower numeric type can round or reject values.
- **Confusing date and timestamp.** Casting to date discards the time component.
- **Mixing incompatible CASE branches.** All result branches need a common type.
- **Treating CASE as a universal TRY_CAST substitute.** PostgreSQL does not provide a general built-in TRY_CAST; validate and test the input format before conversion.

## Practice Exercises

### Exercise A — Convert numeric text

Convert the text value `'275'` to integer and `'19.95'` to numeric. Write both the CAST and PostgreSQL :: forms.

### Exercise B — Validate quantities

A staging table contains raw_quantity as text. Write a SELECT expression that converts whole-number strings to integer and returns NULL for other strings.

### Exercise C — Preserve a product code

A product code is stored as text and can contain leading zeros. Explain why it should remain text even though every character is a digit.

### Exercise D — Inspect precision

Convert 123.4567 to numeric(8, 2). Explain why the result should not be treated as an exact copy of the input.

## Worked Answers

**Exercise A**

~~~sql
SELECT
    CAST('275' AS integer) AS quantity_standard,
    '275'::integer AS quantity_postgresql,
    CAST('19.95' AS numeric) AS price_standard,
    '19.95'::numeric AS price_postgresql;
~~~

**Exercise B**

~~~sql
SELECT
    raw_quantity,
    CASE
        WHEN TRIM(raw_quantity) ~ '^[+-]?[0-9]+$'
        THEN TRIM(raw_quantity)::integer
        ELSE NULL
    END AS parsed_quantity
FROM product_staging;
~~~

A production pipeline should also check integer range and retain rejected rows for review.

**Exercise C:** The code is an identifier, not a quantity. The leading zeros may be part of the official code. Numeric conversion would change the identifier and could prevent matching it against other systems.

**Exercise D**

~~~sql
SELECT CAST(123.4567 AS numeric(8, 2));
~~~

The target type allows two digits after the decimal point, so the converted value has less fractional precision than the input.

## Summary

Types control which operations make sense and what an expression returns. PostgreSQL supports the standard CAST syntax and the PostgreSQL-specific :: shorthand. Explicit casts make intent clear, but they do not clean invalid data. Profile and validate imported values, check range and precision, and preserve rejected values for review. Be especially careful when converting identifiers, dates, timestamps, and monetary values.

## Key Terminology

- **Data type:** The category and rules governing a value.
- **Cast:** An explicit conversion from one type to another.
- **Implicit conversion:** A conversion performed automatically by the database when its rules allow it.
- **Validation:** Checking that a source value follows an expected format or rule.
- **Staging table:** A temporary or intermediate table used while importing and checking data.
- **Precision:** The maximum total number of significant numeric digits.
- **Scale:** The number of numeric digits after the decimal point.
- **Lossy conversion:** A conversion that changes or discards information.
- **Type resolution:** The process of determining the result type of an expression.

## Knowledge Check

1. What does a cast do?
2. Which cast syntax conforms to the SQL standard?
3. Which cast syntax is commonly used in PostgreSQL?
4. Why can a cast from text to integer fail?
5. Why should product codes with leading zeros usually remain text?
6. What is the difference between numeric precision and scale?
7. Why is an ambiguous date string risky to import?
8. What should happen to rows that fail validation?
9. Why do CASE branches need compatible result types?
10. Why is a cast not the same thing as data cleaning?

## Further Reading

- [PostgreSQL Value Expressions — Type Casts](https://www.postgresql.org/docs/current/sql-expressions.html#SQL-SYNTAX-TYPE-CASTS)
- [PostgreSQL Type Conversion](https://www.postgresql.org/docs/current/typeconv.html)
- [PostgreSQL Numeric Types](https://www.postgresql.org/docs/current/datatype-numeric.html)
- [PostgreSQL Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html)
- [PostgreSQL Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html)

        THEN TRIM(raw_quantity)::integer
        ELSE NULL
    END AS parsed_quantity,
    raw_price,
    CASE
        WHEN TRIM(raw_price) ~ '^[+-]?[0-9]+([.][0-9]{1,2})?
~~~

![Validated text conversion](../assets/11-validated-text-conversion.svg)

This query returns NULL for invalid quantity text, allowing the import report to identify rows needing review. It does not decide that an invalid value should be zero. That decision belongs to a documented data-quality rule.

The example assumes the values are within the range of PostgreSQL integer. A value can contain only digits and still be too large for the target type. Production imports should also check range, record rejected rows, and avoid silently dropping data.

PostgreSQL's CASE normally avoids evaluating result expressions from branches that are not needed to determine the result. There are planning-time caveats for constant expressions, so do not treat CASE as a universal error-suppression mechanism. Validate the actual input data and test conversion logic with realistic batches.

## Convert Dates Deliberately

Text dates are especially easy to misinterpret. A string such as `03/04/2026` may mean 3 April or March 4 depending on the format convention. Prefer an unambiguous input format such as year-month-day when importing dates:

~~~sql
SELECT CAST('2026-12-31' AS date) AS report_date;
~~~

Do not assume that every regional date format will be interpreted the same way across environments. If the source uses a locale-specific representation, parse it according to the documented source format and validate the result.

A timestamp and a date are not interchangeable. Casting a timestamp to date removes the time component. That may be appropriate for a daily report, but it may be wrong for an audit record where the time is important.

## Precision, Scale, and Rounding

PostgreSQL's numeric type can be declared with a precision and scale. Precision is the maximum total number of significant digits; scale is the number of digits allowed after the decimal point.

For example, `numeric(8, 2)` supports up to eight total digits, with two after the decimal point. This is useful for monetary amounts when the business rule requires two decimal places.

~~~sql
SELECT
    CAST(123.4567 AS numeric(8, 2)) AS two_decimal_places;
~~~

The displayed value is limited to two decimal places. That conversion changes the represented precision. Decide where rounding should happen: during input validation, in a calculation, or only when formatting a final report. Do not round every intermediate amount without a business reason.

![Precision and rounding](../assets/12-precision-and-rounding.svg)

Floating-point types such as real and double precision approximate many decimal fractions. They are useful for scientific calculations, but exact decimal currency values are generally better represented with numeric and an explicit precision policy.

## Type Resolution in CASE and COALESCE

A CASE expression and a COALESCE expression must produce one result type. PostgreSQL determines a common type for their result expressions.

This is sensible because both branches are text:

~~~sql
CASE
    WHEN stock_quantity > 0 THEN 'Available'
    ELSE 'Out of stock'
END
~~~

This expression has a clear text result. If one branch returns an integer and another returns unrelated text, PostgreSQL may reject the expression because it cannot determine a suitable common type.

![CASE result type resolution](../assets/13-case-result-type-resolution.svg)

When a numeric result is required, cast branches deliberately:

~~~sql
CASE
    WHEN discount_amount IS NULL THEN 0::numeric
    ELSE discount_amount
END
~~~

The cast makes the intended numeric result visible. Before using a conversion, ask whether the values have the same meaning and whether converting one branch is legitimate.

## Which Cast Syntax Should You Use?

Use CAST when portability and readability across database products are important:

~~~sql
SELECT CAST('42' AS integer);
~~~

Use `::` when writing PostgreSQL-specific SQL and the shorthand is clear:

~~~sql
SELECT '42'::integer;
~~~

The two forms are equivalent in PostgreSQL for ordinary casts. The CAST form conforms to the SQL standard; the double-colon form is historical PostgreSQL syntax.

![CAST syntax comparison](../assets/14-cast-syntax-comparison.svg)

## A Safe Conversion Checklist

Before converting a column or imported dataset:

1. Confirm what the source value means. Do not convert identifiers merely because they contain digits.
2. Inspect distinct values, blanks, NULLs, and unusual formats.
3. Define the accepted input format and the target type.
4. Validate each source value before conversion.
5. Check range, precision, and scale limitations.
6. Keep invalid rows available for correction; do not silently turn every error into zero.
7. Compare row counts and sample converted results before updating permanent tables.
8. Record the conversion rule so a later import uses the same definition.

## Common Mistakes

- **Casting a product code to an integer.** Leading zeros may be meaningful and disappear.
- **Assuming a cast cleans the data.** Invalid text remains invalid and can make a query fail.
- **Using locale-dependent date strings without a format rule.** Ambiguous dates can be interpreted incorrectly.
- **Ignoring range limits.** A digit-only string may still be too large for integer.
- **Losing decimal precision.** A cast to a narrower numeric type can round or reject values.
- **Confusing date and timestamp.** Casting to date discards the time component.
- **Mixing incompatible CASE branches.** All result branches need a common type.
- **Treating CASE as a universal TRY_CAST substitute.** PostgreSQL does not provide a general built-in TRY_CAST; validate and test the input format before conversion.

## Practice Exercises

### Exercise A — Convert numeric text

Convert the text value `'275'` to integer and `'19.95'` to numeric. Write both the CAST and PostgreSQL :: forms.

### Exercise B — Validate quantities

A staging table contains raw_quantity as text. Write a SELECT expression that converts whole-number strings to integer and returns NULL for other strings.

### Exercise C — Preserve a product code

A product code is stored as text and can contain leading zeros. Explain why it should remain text even though every character is a digit.

### Exercise D — Inspect precision

Convert 123.4567 to numeric(8, 2). Explain why the result should not be treated as an exact copy of the input.

## Worked Answers

**Exercise A**

~~~sql
SELECT
    CAST('275' AS integer) AS quantity_standard,
    '275'::integer AS quantity_postgresql,
    CAST('19.95' AS numeric) AS price_standard,
    '19.95'::numeric AS price_postgresql;
~~~

**Exercise B**

~~~sql
SELECT
    raw_quantity,
    CASE
        WHEN TRIM(raw_quantity) ~ '^[+-]?[0-9]+$'
        THEN TRIM(raw_quantity)::integer
        ELSE NULL
    END AS parsed_quantity
FROM product_staging;
~~~

A production pipeline should also check integer range and retain rejected rows for review.

**Exercise C:** The code is an identifier, not a quantity. The leading zeros may be part of the official code. Numeric conversion would change the identifier and could prevent matching it against other systems.

**Exercise D**

~~~sql
SELECT CAST(123.4567 AS numeric(8, 2));
~~~

The target type allows two digits after the decimal point, so the converted value has less fractional precision than the input.

## Summary

Types control which operations make sense and what an expression returns. PostgreSQL supports the standard CAST syntax and the PostgreSQL-specific :: shorthand. Explicit casts make intent clear, but they do not clean invalid data. Profile and validate imported values, check range and precision, and preserve rejected values for review. Be especially careful when converting identifiers, dates, timestamps, and monetary values.

## Key Terminology

- **Data type:** The category and rules governing a value.
- **Cast:** An explicit conversion from one type to another.
- **Implicit conversion:** A conversion performed automatically by the database when its rules allow it.
- **Validation:** Checking that a source value follows an expected format or rule.
- **Staging table:** A temporary or intermediate table used while importing and checking data.
- **Precision:** The maximum total number of significant numeric digits.
- **Scale:** The number of numeric digits after the decimal point.
- **Lossy conversion:** A conversion that changes or discards information.
- **Type resolution:** The process of determining the result type of an expression.

## Knowledge Check

1. What does a cast do?
2. Which cast syntax conforms to the SQL standard?
3. Which cast syntax is commonly used in PostgreSQL?
4. Why can a cast from text to integer fail?
5. Why should product codes with leading zeros usually remain text?
6. What is the difference between numeric precision and scale?
7. Why is an ambiguous date string risky to import?
8. What should happen to rows that fail validation?
9. Why do CASE branches need compatible result types?
10. Why is a cast not the same thing as data cleaning?

## Further Reading

- [PostgreSQL Value Expressions — Type Casts](https://www.postgresql.org/docs/current/sql-expressions.html#SQL-SYNTAX-TYPE-CASTS)
- [PostgreSQL Type Conversion](https://www.postgresql.org/docs/current/typeconv.html)
- [PostgreSQL Numeric Types](https://www.postgresql.org/docs/current/datatype-numeric.html)
- [PostgreSQL Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html)
- [PostgreSQL Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html)

        THEN TRIM(raw_price)::numeric(10, 2)
        ELSE NULL
    END AS parsed_price
FROM product_staging;
~~~

![Validated text conversion](../assets/11-validated-text-conversion.svg)

This query returns NULL for invalid quantity text, allowing the import report to identify rows needing review. It does not decide that an invalid value should be zero. That decision belongs to a documented data-quality rule.

The example assumes the values are within the range of PostgreSQL integer. A value can contain only digits and still be too large for the target type. Production imports should also check range, record rejected rows, and avoid silently dropping data.

PostgreSQL's CASE normally avoids evaluating result expressions from branches that are not needed to determine the result. There are planning-time caveats for constant expressions, so do not treat CASE as a universal error-suppression mechanism. Validate the actual input data and test conversion logic with realistic batches.

## Convert Dates Deliberately

Text dates are especially easy to misinterpret. A string such as `03/04/2026` may mean 3 April or March 4 depending on the format convention. Prefer an unambiguous input format such as year-month-day when importing dates:

~~~sql
SELECT CAST('2026-12-31' AS date) AS report_date;
~~~

Do not assume that every regional date format will be interpreted the same way across environments. If the source uses a locale-specific representation, parse it according to the documented source format and validate the result.

A timestamp and a date are not interchangeable. Casting a timestamp to date removes the time component. That may be appropriate for a daily report, but it may be wrong for an audit record where the time is important.

## Precision, Scale, and Rounding

PostgreSQL's numeric type can be declared with a precision and scale. Precision is the maximum total number of significant digits; scale is the number of digits allowed after the decimal point.

For example, `numeric(8, 2)` supports up to eight total digits, with two after the decimal point. This is useful for monetary amounts when the business rule requires two decimal places.

~~~sql
SELECT
    CAST(123.4567 AS numeric(8, 2)) AS two_decimal_places;
~~~

The displayed value is limited to two decimal places. That conversion changes the represented precision. Decide where rounding should happen: during input validation, in a calculation, or only when formatting a final report. Do not round every intermediate amount without a business reason.

![Precision and rounding](../assets/12-precision-and-rounding.svg)

Floating-point types such as real and double precision approximate many decimal fractions. They are useful for scientific calculations, but exact decimal currency values are generally better represented with numeric and an explicit precision policy.

## Type Resolution in CASE and COALESCE

A CASE expression and a COALESCE expression must produce one result type. PostgreSQL determines a common type for their result expressions.

This is sensible because both branches are text:

~~~sql
CASE
    WHEN stock_quantity > 0 THEN 'Available'
    ELSE 'Out of stock'
END
~~~

This expression has a clear text result. If one branch returns an integer and another returns unrelated text, PostgreSQL may reject the expression because it cannot determine a suitable common type.

![CASE result type resolution](../assets/13-case-result-type-resolution.svg)

When a numeric result is required, cast branches deliberately:

~~~sql
CASE
    WHEN discount_amount IS NULL THEN 0::numeric
    ELSE discount_amount
END
~~~

The cast makes the intended numeric result visible. Before using a conversion, ask whether the values have the same meaning and whether converting one branch is legitimate.

## Which Cast Syntax Should You Use?

Use CAST when portability and readability across database products are important:

~~~sql
SELECT CAST('42' AS integer);
~~~

Use `::` when writing PostgreSQL-specific SQL and the shorthand is clear:

~~~sql
SELECT '42'::integer;
~~~

The two forms are equivalent in PostgreSQL for ordinary casts. The CAST form conforms to the SQL standard; the double-colon form is historical PostgreSQL syntax.

![CAST syntax comparison](../assets/14-cast-syntax-comparison.svg)

## A Safe Conversion Checklist

Before converting a column or imported dataset:

1. Confirm what the source value means. Do not convert identifiers merely because they contain digits.
2. Inspect distinct values, blanks, NULLs, and unusual formats.
3. Define the accepted input format and the target type.
4. Validate each source value before conversion.
5. Check range, precision, and scale limitations.
6. Keep invalid rows available for correction; do not silently turn every error into zero.
7. Compare row counts and sample converted results before updating permanent tables.
8. Record the conversion rule so a later import uses the same definition.

## Common Mistakes

- **Casting a product code to an integer.** Leading zeros may be meaningful and disappear.
- **Assuming a cast cleans the data.** Invalid text remains invalid and can make a query fail.
- **Using locale-dependent date strings without a format rule.** Ambiguous dates can be interpreted incorrectly.
- **Ignoring range limits.** A digit-only string may still be too large for integer.
- **Losing decimal precision.** A cast to a narrower numeric type can round or reject values.
- **Confusing date and timestamp.** Casting to date discards the time component.
- **Mixing incompatible CASE branches.** All result branches need a common type.
- **Treating CASE as a universal TRY_CAST substitute.** PostgreSQL does not provide a general built-in TRY_CAST; validate and test the input format before conversion.

## Practice Exercises

### Exercise A — Convert numeric text

Convert the text value `'275'` to integer and `'19.95'` to numeric. Write both the CAST and PostgreSQL :: forms.

### Exercise B — Validate quantities

A staging table contains raw_quantity as text. Write a SELECT expression that converts whole-number strings to integer and returns NULL for other strings.

### Exercise C — Preserve a product code

A product code is stored as text and can contain leading zeros. Explain why it should remain text even though every character is a digit.

### Exercise D — Inspect precision

Convert 123.4567 to numeric(8, 2). Explain why the result should not be treated as an exact copy of the input.

## Worked Answers

**Exercise A**

~~~sql
SELECT
    CAST('275' AS integer) AS quantity_standard,
    '275'::integer AS quantity_postgresql,
    CAST('19.95' AS numeric) AS price_standard,
    '19.95'::numeric AS price_postgresql;
~~~

**Exercise B**

~~~sql
SELECT
    raw_quantity,
    CASE
        WHEN TRIM(raw_quantity) ~ '^[+-]?[0-9]+$'
        THEN TRIM(raw_quantity)::integer
        ELSE NULL
    END AS parsed_quantity
FROM product_staging;
~~~

A production pipeline should also check integer range and retain rejected rows for review.

**Exercise C:** The code is an identifier, not a quantity. The leading zeros may be part of the official code. Numeric conversion would change the identifier and could prevent matching it against other systems.

**Exercise D**

~~~sql
SELECT CAST(123.4567 AS numeric(8, 2));
~~~

The target type allows two digits after the decimal point, so the converted value has less fractional precision than the input.

## Summary

Types control which operations make sense and what an expression returns. PostgreSQL supports the standard CAST syntax and the PostgreSQL-specific :: shorthand. Explicit casts make intent clear, but they do not clean invalid data. Profile and validate imported values, check range and precision, and preserve rejected values for review. Be especially careful when converting identifiers, dates, timestamps, and monetary values.

## Key Terminology

- **Data type:** The category and rules governing a value.
- **Cast:** An explicit conversion from one type to another.
- **Implicit conversion:** A conversion performed automatically by the database when its rules allow it.
- **Validation:** Checking that a source value follows an expected format or rule.
- **Staging table:** A temporary or intermediate table used while importing and checking data.
- **Precision:** The maximum total number of significant numeric digits.
- **Scale:** The number of numeric digits after the decimal point.
- **Lossy conversion:** A conversion that changes or discards information.
- **Type resolution:** The process of determining the result type of an expression.

## Knowledge Check

1. What does a cast do?
2. Which cast syntax conforms to the SQL standard?
3. Which cast syntax is commonly used in PostgreSQL?
4. Why can a cast from text to integer fail?
5. Why should product codes with leading zeros usually remain text?
6. What is the difference between numeric precision and scale?
7. Why is an ambiguous date string risky to import?
8. What should happen to rows that fail validation?
9. Why do CASE branches need compatible result types?
10. Why is a cast not the same thing as data cleaning?

## Further Reading

- [PostgreSQL Value Expressions — Type Casts](https://www.postgresql.org/docs/current/sql-expressions.html#SQL-SYNTAX-TYPE-CASTS)
- [PostgreSQL Type Conversion](https://www.postgresql.org/docs/current/typeconv.html)
- [PostgreSQL Numeric Types](https://www.postgresql.org/docs/current/datatype-numeric.html)
- [PostgreSQL Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html)
- [PostgreSQL Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html)
