---
lesson_id: SQL-CH15-L01
title: "String Functions for Text Cleaning"
chapter_id: SQL-CH15
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 100
order: 1
tags: "sql,postgresql,string-functions,text-cleaning,trim,substring,regexp-replace"
---

# String Functions for Text Cleaning

## Why This Lesson Matters

Real text data is rarely as neat as a form makes it look. A customer may enter a name with extra spaces, write an email address in capital letters, or provide a phone number with brackets and dashes. A product description may contain an old spelling that needs to be replaced. When these small differences are left untreated, searches can miss records, duplicate detection becomes harder, and reports can display inconsistent labels.

SQL provides built-in string functions that transform text as part of a query. You can remove unwanted spaces, change letter case, extract a section, replace text, and split a value into parts. These functions are useful for preparing data for reports and for checking imported records. The key is to understand what each function changes—and what it does not.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what a string function does and why text may need cleaning.
- Remove leading and trailing whitespace with TRIM or BTRIM.
- Change text case using LOWER, UPPER, and INITCAP.
- Measure text using LENGTH and OCTET_LENGTH.
- Extract and split text with SUBSTRING and SPLIT_PART.
- Replace literal text and use REGEXP_REPLACE for pattern-based cleaning.
- Join text values with concatenation, CONCAT, and CONCAT_WS.
- Recognise how NULL and empty strings affect text expressions.
- Keep raw imported data available while testing a cleaned result.

## Prerequisites

You should understand SELECT, aliases, WHERE, NULL, and basic text data types such as TEXT and VARCHAR. Chapter 14 introduced expressions and the difference between NULL and an empty string.

## Start with Messy Data

The following inline sample represents three records received from a customer form. It can be run without creating a permanent table:

~~~sql
WITH raw_customers(customer_id, first_name, last_name, email, phone) AS (
    VALUES
        (1, '  Amina ', 'KHAN  ', ' AMINA@EXAMPLE.COM ', '+91 (987) 654-3210'),
        (2, 'bilal', 'ahmed', 'bilal@example.com', '98765-43210'),
        (3, '  sara', NULL, 'SARA@EXAMPLE.COM  ', NULL)
)
SELECT *
FROM raw_customers;
~~~

The source has extra spaces, inconsistent letter case, and missing optional values. The first rule of cleaning is to preserve the original value while testing the transformation. A SELECT query is a safe way to preview the result.

![Raw text to clean text](../assets/01-text-cleaning-pipeline.svg)

## TRIM and BTRIM: Remove Unwanted Edge Characters

TRIM removes characters from the beginning, end, or both ends of a string. With no direction specified, it removes ordinary spaces from both ends:

~~~sql
SELECT
    TRIM('  SQL course  ') AS cleaned_text,
    LTRIM('  SQL course  ') AS left_cleaned,
    RTRIM('  SQL course  ') AS right_cleaned;
~~~

PostgreSQL also provides BTRIM, which removes the longest sequence of characters drawn from a supplied set from both ends:

~~~sql
SELECT
    BTRIM('---SQL---', '-') AS without_dashes,
    BTRIM('xyxreportyxx', 'xy') AS without_edge_characters;
~~~

BTRIM does not remove every character that appears inside the string. It only works at the edges. It is useful for stripping known separators, but be careful not to remove meaningful characters from identifiers or codes.

To clean the imported sample, apply TRIM to the relevant columns:

~~~sql
WITH raw_customers(customer_id, first_name, last_name, email) AS (
    VALUES
        (1, '  Amina ', 'KHAN  ', ' AMINA@EXAMPLE.COM '),
        (2, 'bilal', 'ahmed', 'bilal@example.com'),
        (3, '  sara', NULL, 'SARA@EXAMPLE.COM  ')
)
SELECT
    customer_id,
    TRIM(first_name) AS first_name_clean,
    TRIM(last_name) AS last_name_clean,
    TRIM(email) AS email_clean
FROM raw_customers;
~~~

TRIM does not change the source table. It returns a transformed expression in the query result.

## LOWER, UPPER, and INITCAP

These functions change letter case:

| Function | Purpose | Example |
|---|---|---|
| LOWER(text) | Converts letters to lowercase | LOWER('SQL') → 'sql' |
| UPPER(text) | Converts letters to uppercase | UPPER('sql') → 'SQL' |
| INITCAP(text) | Capitalises the first letter of words | INITCAP('amina khan') → 'Amina Khan' |

Email addresses are commonly normalised to lowercase for consistent comparison:

~~~sql
SELECT
    LOWER(TRIM(' AMINA@EXAMPLE.COM ')) AS email_normalised;
~~~

INITCAP can make names look consistent in a report, but it is not a universal name-correction tool. Names such as McDonald, O'Neill, and names with cultural or language-specific capitalisation rules may need individual handling. Do not overwrite a person's preferred spelling simply because INITCAP produces a neat-looking result.

PostgreSQL's case conversion follows database locale rules. It is a useful normalisation step, not a guarantee that two visually similar strings are identical in every language or Unicode representation.

![Case normalisation](../assets/02-case-normalisation.svg)

## LENGTH and OCTET_LENGTH: Characters and Bytes

LENGTH returns the number of characters in a text value. OCTET_LENGTH returns the number of bytes used to represent it in the database encoding.

~~~sql
SELECT
    LENGTH('Database') AS character_count,
    OCTET_LENGTH('Database') AS byte_count,
    LENGTH('café') AS accented_character_count,
    OCTET_LENGTH('café') AS accented_byte_count;
~~~

For plain ASCII text in UTF-8, character count and byte count are the same. In UTF-8, the example value 'café' contains four characters but uses five bytes because 'é' is encoded with more than one byte. The exact byte count depends on the database encoding. This distinction matters when validating field limits or investigating storage and import behaviour.

Do not confuse character count with the number of visible symbols in every possible language. Some displayed symbols can be made from multiple Unicode code points. LENGTH is a database text-length function, not a full visual grapheme counter.

## SUBSTRING and SPLIT_PART

SUBSTRING extracts a portion of text. PostgreSQL's common form uses a starting position and an optional length:

~~~sql
SELECT
    SUBSTRING('SQL-CH15-L01' FROM 1 FOR 3) AS prefix,
    SUBSTRING('SQL-CH15-L01' FROM 5) AS chapter_part;
~~~

SPLIT_PART separates text around a delimiter and returns a selected field. Its field position starts at 1:

~~~sql
SELECT
    SPLIT_PART('SKU-2026-0042', '-', 1) AS prefix,
    SPLIT_PART('SKU-2026-0042', '-', 2) AS year_part,
    SPLIT_PART('SKU-2026-0042', '-', 3) AS item_number;
~~~

This works well when the source follows a stable delimiter-based format. If a product code can contain a variable number of parts or escaped delimiters, use a more structured parsing rule rather than assuming every string has the same shape.

## REPLACE and REGEXP_REPLACE

REPLACE performs a literal replacement:

~~~sql
SELECT
    REPLACE('wireless mouse - black', ' - ', ': ')
        AS revised_description;
~~~

REGEXP_REPLACE uses a regular expression to identify a pattern. In PostgreSQL, the optional 'g' flag replaces every match rather than only the first:

~~~sql
SELECT
    REGEXP_REPLACE(
        '+91 (987) 654-3210',
        '[^0-9]',
        '',
        'g'
    ) AS digits_only_phone;
~~~

The pattern [^0-9] means any character that is not a digit. The global flag removes every such character. The result is a digit-only string.

This example is a formatting transformation, not proof that the resulting number is a valid phone number. Validation may also need a country code, permitted length, and a business rule. Never mistake removal of punctuation for validation of the underlying value.

![Pattern-based text cleaning](../assets/03-literal-and-pattern-replacement.svg)

## Concatenation: Build a Display Value

PostgreSQL offers the concatenation operator ||, plus CONCAT and CONCAT_WS functions.

~~~sql
SELECT
    'SQL' || ' ' || 'Course' AS operator_result,
    CONCAT('SQL', ' ', 'Course') AS concat_result,
    CONCAT_WS(' ', 'SQL', 'Course', 'Chapter 15')
        AS concat_with_separator;
~~~

CONCAT_WS means concatenate with separator. It skips NULL arguments after the separator, which makes it useful when optional name parts are missing:

~~~sql
WITH people(first_name, middle_name, last_name) AS (
    VALUES
        ('Amina', NULL, 'Khan'),
        ('Bilal', 'Rashid', 'Ahmed')
)
SELECT
    CONCAT_WS(' ', first_name, middle_name, last_name) AS display_name
FROM people;
~~~

The || operator returns NULL when a required text operand is NULL. CONCAT and CONCAT_WS have different NULL handling. Empty text is not NULL, so it may still produce extra spaces. Use NULLIF(TRIM(value), '') when an empty or whitespace-only field should be treated as missing.

## A Practical Cleaning Query

Combine several functions to create a consistent view of imported customer details:

~~~sql
WITH raw_customers(customer_id, first_name, last_name, email, phone) AS (
    VALUES
        (1, '  Amina ', 'KHAN  ', ' AMINA@EXAMPLE.COM ', '+91 (987) 654-3210'),
        (2, 'bilal', 'ahmed', 'bilal@example.com', '98765-43210'),
        (3, '  sara', NULL, 'SARA@EXAMPLE.COM  ', NULL)
)
SELECT
    customer_id,
    INITCAP(TRIM(first_name)) AS display_first_name,
    INITCAP(NULLIF(TRIM(last_name), '')) AS display_last_name,
    LOWER(NULLIF(TRIM(email), '')) AS email_key,
    REGEXP_REPLACE(phone, '[^0-9]', '', 'g') AS phone_digits
FROM raw_customers;
~~~

The query creates a cleaned projection. It does not decide whether names are legally or culturally correct, whether an email is deliverable, or whether a phone number is valid. Those checks require their own rules.

## Common Mistakes

- **Expecting TRIM to remove text inside a string.** It works at the edges.
- **Assuming INITCAP corrects every name.** It applies a general capitalisation rule, not personal knowledge.
- **Treating LOWER as complete email validation.** It changes case but does not check address structure or ownership.
- **Confusing LENGTH and OCTET_LENGTH.** One counts characters; the other counts bytes.
- **Using SPLIT_PART when the format is not stable.** A delimiter-based parser depends on the input structure.
- **Forgetting the global regular-expression flag.** Without 'g', REGEXP_REPLACE replaces only the first match.
- **Treating punctuation removal as validation.** A cleaned phone string can still be invalid.
- **Mixing NULL and empty text.** Use NULLIF deliberately when whitespace-only content represents missing information.

## Practice Exercises

### Exercise A — Normalise an email

Write a query that trims a supplied email and converts it to lowercase.

### Exercise B — Extract a product code

Given 'SKU-2026-0042', extract the year and item number with SPLIT_PART.

### Exercise C — Clean a phone number

Remove spaces, brackets, plus signs, and dashes from a phone string using REGEXP_REPLACE.

### Exercise D — Build a display name

Use CONCAT_WS to combine first name, middle name, and last name while skipping a NULL middle name.

## Worked Answers

**Exercise A**

~~~sql
SELECT LOWER(TRIM('  Amina@Example.com  ')) AS email_key;
~~~

**Exercise B**

~~~sql
SELECT
    SPLIT_PART('SKU-2026-0042', '-', 2) AS year_part,
    SPLIT_PART('SKU-2026-0042', '-', 3) AS item_number;
~~~

**Exercise C**

~~~sql
SELECT REGEXP_REPLACE('+91 (987) 654-3210', '[^0-9]', '', 'g');
~~~

**Exercise D**

~~~sql
SELECT CONCAT_WS(' ', 'Amina', NULL, 'Khan') AS display_name;
~~~

## Summary

String functions help prepare text for comparison, display, and analysis. TRIM removes edge whitespace, case functions standardise letter case, LENGTH measures characters, SUBSTRING and SPLIT_PART extract portions, and REPLACE or REGEXP_REPLACE change text. CONCAT_WS builds readable labels while skipping NULL arguments. Keep raw values available, document the transformation rule, and remember that formatting is not the same as validation.

## Key Terminology

- **String:** A sequence of text characters.
- **Trimming:** Removing selected characters from the beginning or end of a string.
- **Normalisation:** Converting values into a consistent representation for a defined purpose.
- **Delimiter:** A character or text sequence that separates fields.
- **Regular expression:** A pattern used to identify text that matches a rule.
- **NULLIF:** An expression that turns a value into NULL when it matches another value.
- **Projection:** A set of output expressions returned by a query.

## Knowledge Check

1. What is the difference between TRIM and REPLACE?
2. Which function converts a string to lowercase?
3. How does INITCAP behave, and why is it not a universal name-correction function?
4. What is the difference between LENGTH and OCTET_LENGTH?
5. Which SPLIT_PART argument chooses the returned field?
6. What does the 'g' flag do in REGEXP_REPLACE?
7. Why does removing punctuation from a phone number not validate it?
8. What is the difference between || and CONCAT_WS when an argument is NULL?
9. Why might NULLIF(TRIM(value), '') be useful?
10. Why should raw imported text be retained during a cleaning process?

## Further Reading

- [PostgreSQL String Functions and Operators](https://www.postgresql.org/docs/current/functions-string.html)
- [PostgreSQL Pattern Matching](https://www.postgresql.org/docs/current/functions-matching.html)
- [PostgreSQL Collation Support](https://www.postgresql.org/docs/current/collation.html)
