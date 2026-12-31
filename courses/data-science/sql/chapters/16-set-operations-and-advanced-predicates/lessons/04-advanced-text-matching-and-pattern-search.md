---
lesson_id: SQL-CH16-L04
title: "Advanced Text Matching and Pattern Search"
chapter_id: SQL-CH16
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 110
order: 4
tags: "sql,postgresql,like,ilike,similar-to,regex,pattern-matching,search"
---

# Advanced Text Matching and Pattern Search

## Why This Lesson Matters

A user may search for products whose names begin with "wireless", customers whose email address ends in a particular domain, or order references that follow a fixed pattern. Exact equality is not enough for every search. SQL supports pattern matching so a query can find text based on a rule rather than a complete value.

PostgreSQL offers several pattern languages. LIKE is the familiar SQL pattern operator. ILIKE is a PostgreSQL case-insensitive variation. SIMILAR TO uses SQL-style regular-expression notation, while POSIX regular-expression operators provide more advanced matching. The patterns look related, but they do not behave identically. Choosing the simplest pattern that solves the task makes queries easier to understand and safer to expose to user input.

## Learning Objectives

By the end of this lesson, you should be able to:

- Use LIKE and NOT LIKE with percent and underscore wildcards.
- Use ILIKE for PostgreSQL case-insensitive matching.
- Escape literal wildcard characters with an ESCAPE clause.
- Explain how SIMILAR TO differs from LIKE and POSIX regular expressions.
- Use the PostgreSQL regular-expression operators ~, ~*, !~, and !~*.
- Anchor regular expressions to the start or end of a string.
- Choose a pattern language appropriate to the matching requirement.
- Parameterise user-supplied search values in applications.
- Recognise performance and resource risks associated with complex patterns.

## Prerequisites

You should understand text values, WHERE conditions, string functions from Chapter 15, and basic query parameterisation from Chapter 10. This lesson focuses on pattern operators rather than on text-cleaning functions.

## LIKE: Match a Text Pattern

LIKE tests whether a string matches a pattern. It uses two main wildcard characters:

- Percent sign (%) matches any sequence of zero or more characters.
- Underscore (_) matches exactly one character.

The pattern must match the entire string, not merely a substring within it. A percent wildcard can be placed at the beginning or end when a partial match is required.

~~~sql
SELECT
    'Wireless Mouse' LIKE 'Wireless%' AS starts_with_wireless,
    'Wireless Mouse' LIKE '%Mouse' AS ends_with_mouse,
    'A-104' LIKE 'A-___' AS one_letter_then_three_chars;
~~~

The first result is TRUE because the text begins with Wireless. The second is TRUE because it ends with Mouse. The third is TRUE because the pattern after A- has three underscores and therefore expects exactly three characters.

![LIKE wildcard matching](../assets/15-like-wildcards.svg)

Examples against a dataset:

~~~sql
WITH products(sku, product_name) AS (
    VALUES
        ('A-104', 'Wireless Mouse'),
        ('A-105', 'Wireless Keyboard'),
        ('B-201', 'USB-C Hub'),
        ('C-300', 'Mouse Pad')
)
SELECT sku, product_name
FROM products
WHERE product_name LIKE '%Mouse%'
ORDER BY sku;
~~~

This query finds product names that contain Mouse anywhere. The leading and trailing percent signs allow any text before and after the word.

## ILIKE: Case-Insensitive Matching in PostgreSQL

PostgreSQL provides ILIKE as a case-insensitive pattern matching operator:

~~~sql
SELECT
    'Wireless Mouse' ILIKE 'wireless%' AS matches_lowercase_pattern,
    'WIRELESS MOUSE' ILIKE 'Wireless%' AS matches_mixed_case_pattern;
~~~

Both results are TRUE. ILIKE is a PostgreSQL extension, so use LIKE for portable SQL when case-sensitive behaviour is appropriate or when the target database has its own case-insensitive collation or matching feature.

Case-insensitive behaviour can depend on collation and locale details. Test it with the language and text that your application actually stores.

## NOT LIKE and NULL

NOT LIKE returns the opposite Boolean result of LIKE when the comparison is determinate. If the source text is NULL, the comparison is UNKNOWN, not TRUE. Thus a condition such as product_name NOT LIKE '%Mouse%' does not automatically include rows with missing product names.

If missing values should be included, state that rule:

~~~sql
WHERE product_name IS NULL
   OR product_name NOT LIKE '%Mouse%'
~~~

Do not forget the difference between "does not match this pattern" and "the value is unknown".

## Escape Wildcards When They Are Literal

Sometimes the user wants to search for an actual percent sign or underscore, not use it as a wildcard. The ESCAPE clause chooses a character that makes the next pattern character literal.

~~~sql
SELECT
    'SKU_2026' LIKE 'SKU!_%' ESCAPE '!' AS underscore_is_literal,
    'Discount 20%' LIKE '%20!%%' ESCAPE '!' AS percent_is_literal;
~~~

The exclamation mark is the escape character. The sequence !_ means a literal underscore; !% means a literal percent sign. The remaining % is still a wildcard.

![Escaping literal wildcard characters](../assets/16-like-escape-character.svg)

Use an escape rule when search text can contain wildcard characters and the user expects them to be matched literally. Otherwise a search for "A_1" could unexpectedly match "AB1" or other values because underscore means any one character.

## SIMILAR TO: SQL-Style Pattern Matching

SIMILAR TO supports a more expressive pattern language based on SQL's regular-expression notation. It combines the familiar % and _ wildcards with operators such as |, *, +, and parentheses.

~~~sql
SELECT
    'AB-1234' SIMILAR TO '(AB|CD)-[0-9]{4}' AS valid_reference_shape,
    'AB-123' SIMILAR TO '(AB|CD)-[0-9]{4}' AS wrong_length;
~~~

SIMILAR TO must match the entire string, just like LIKE. This is important: a pattern can appear to describe a substring but still fail because the whole input does not fit the pattern.

For simple prefix or suffix searches, LIKE is usually easier to read. Use SIMILAR TO only when its pattern features make the rule clearer.

## POSIX Regular-Expression Operators

PostgreSQL provides regular-expression matching operators:

| Operator | Meaning |
|---|---|
| ~ | Matches a regular expression, case-sensitive |
| ~* | Matches a regular expression, case-insensitive |
| !~ | Does not match a regular expression, case-sensitive |
| !~* | Does not match a regular expression, case-insensitive |

Unlike LIKE and SIMILAR TO, PostgreSQL's POSIX regular-expression operators can match a substring anywhere in the input unless the pattern is anchored.

~~~sql
SELECT
    'Order AB-1234 received' ~ '[A-Z]{2}-[0-9]{4}'
        AS contains_reference,
    'order ab-1234 received' ~* '[A-Z]{2}-[0-9]{4}'
        AS contains_reference_case_insensitive;
~~~

The first expression is TRUE because the uppercase reference appears inside the longer text. The second is TRUE because ~* ignores letter case for the match.

![Three pattern languages](../assets/14-pattern-language-comparison.svg)

## Anchor the Pattern

Two important regular-expression anchors are:

- ^ matches the start of the string.
- $ matches the end of the string.

~~~sql
SELECT
    'AB-1234' ~ '^[A-Z]{2}-[0-9]{4}$' AS exact_reference,
    'Order AB-1234 received' ~ '^[A-Z]{2}-[0-9]{4}$'
        AS entire_string_match;
~~~

The first result is TRUE. The second is FALSE because the entire string contains additional words. Without the anchors, the same regular expression can match the reference inside the longer text.

Anchors are important for validation-like checks. But a pattern match only verifies the shape described by the pattern; it does not prove that a product reference exists or that a phone number belongs to a person.

![Regular expression anchors](../assets/17-regex-anchors.svg)

## Choose the Simplest Suitable Pattern

| Requirement | Suitable operator |
|---|---|
| Begins with a known prefix | LIKE 'prefix%' |
| Contains a word anywhere | LIKE '%word%' |
| Case-insensitive PostgreSQL search | ILIKE |
| Exact number of characters in a position | LIKE with _ |
| SQL-style pattern alternatives and repetition | SIMILAR TO |
| Advanced pattern or substring detection | POSIX regex ~ or ~* |
| Literal % or _ in a LIKE search | LIKE with ESCAPE |

A simpler pattern is usually easier for other developers to review. Do not write a complicated regular expression to solve a simple prefix search.

## Search Input, Parameterisation, and Safety

When a user enters a search value in an application, pass it as a bound parameter rather than concatenating it into SQL text. Parameterisation protects the query structure from SQL injection. It does not automatically make a user-supplied pattern behave literally: wildcard characters can still act as pattern syntax.

If the application wants literal substring search, it must escape pattern metacharacters according to the chosen pattern language and then bind the escaped value. If the application intentionally offers pattern search, clearly describe which wildcard rules users can supply.

Regular expressions and SIMILAR TO can express patterns that consume excessive time or memory. PostgreSQL warns against accepting hostile patterns without safeguards. Prefer LIKE when its simpler pattern model is sufficient, restrict who can submit complex patterns, and consider a suitable statement timeout for exposed search endpoints.

![Safe pattern search flow](../assets/18-safe-pattern-search.svg)

## Common Mistakes

- **Using LIKE as a substring matcher without wildcards.** LIKE must match the whole string.
- **Confusing % and _.** One matches any sequence; the other matches one character.
- **Assuming ILIKE is standard SQL.** It is a PostgreSQL extension.
- **Forgetting to escape a literal wildcard.** Use ESCAPE when % or _ is data, not a pattern instruction.
- **Thinking SIMILAR TO searches anywhere.** It matches the entire string.
- **Thinking POSIX regex always matches the whole input.** It can match a substring unless anchored.
- **Using a pattern as proof that a value is valid.** Pattern shape is only one validation rule.
- **Concatenating user input into SQL.** Bind values and define the intended wildcard behaviour.
- **Accepting unrestricted complex regex patterns.** They can consume significant processing resources.

## Practice Exercises

### Exercise A — Prefix and suffix

Use LIKE to find product codes beginning with 'SKU-' and email addresses ending in 'example.test'.

### Exercise B — Literal underscore

Write a LIKE pattern that matches a code beginning with 'SKU_' where the underscore is literal.

### Exercise C — Exact reference format

Use a POSIX regular expression to match exactly two uppercase letters, a dash, and four digits.

### Exercise D — Choose a pattern language

Explain which operator you would use for a case-insensitive prefix search, a complete SQL-style pattern, and an advanced substring regular expression.

## Worked Answers

**Exercise A**

~~~sql
SELECT sku
FROM products
WHERE sku LIKE 'SKU-%';

SELECT email
FROM customers
WHERE email LIKE '%example.test';
~~~

**Exercise B**

~~~sql
SELECT sku
FROM products
WHERE sku LIKE 'SKU!_%' ESCAPE '!';
~~~

**Exercise C**

~~~sql
SELECT reference_code
FROM imported_references
WHERE reference_code ~ '^[A-Z]{2}-[0-9]{4}$';
~~~

**Exercise D:** Use ILIKE for a case-insensitive prefix in PostgreSQL, SIMILAR TO for a whole-string SQL-style pattern, and ~ or ~* for an advanced POSIX regular expression.

## Summary

LIKE and NOT LIKE use % and _ wildcards and match the entire string. PostgreSQL's ILIKE adds case-insensitive matching. ESCAPE makes a wildcard literal. SIMILAR TO offers SQL-style pattern syntax and also matches the entire string. POSIX regular-expression operators can match substrings unless anchored. Parameterise user input, choose the simplest pattern that works, and protect applications that accept complex patterns from excessive resource use.

## Key Terminology

- **Pattern matching:** Testing text against a rule rather than an exact value.
- **Wildcard:** A pattern character that can represent one or many characters.
- **LIKE:** SQL pattern matching using % and _.
- **ILIKE:** PostgreSQL's case-insensitive LIKE operator.
- **ESCAPE:** A clause that defines a character for treating wildcard symbols literally.
- **SIMILAR TO:** SQL-style regular-expression pattern matching.
- **POSIX regular expression:** A pattern language supported by PostgreSQL's regex operators.
- **Anchor:** A pattern symbol that constrains a match to the beginning or end of text.
- **Parameterisation:** Supplying values separately from SQL command text.

## Knowledge Check

1. What does % match in a LIKE pattern?
2. How is _ different from %?
3. Does LIKE match only a substring by default?
4. What does ILIKE add in PostgreSQL?
5. Why might a search need an ESCAPE clause?
6. How does SIMILAR TO differ from POSIX regex matching?
7. What do ~ and ~* do?
8. Why are ^ and $ useful in a validation pattern?
9. Why is a matching pattern not proof that a record is valid?
10. What safety issue can arise from unrestricted regular-expression input?

## Further Reading

- [PostgreSQL Pattern Matching](https://www.postgresql.org/docs/current/functions-matching.html)
- [PostgreSQL String Functions and Operators](https://www.postgresql.org/docs/current/functions-string.html)
- [PostgreSQL Parameterised Queries and Prepared Statements](https://www.postgresql.org/docs/current/sql-prepare.html)
