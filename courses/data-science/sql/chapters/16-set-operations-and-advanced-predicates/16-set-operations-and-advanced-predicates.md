---
chapter_id: SQL-CH16
chapter_number: 16
title: "Set Operations and Advanced Predicates"
course_id: SQL
status: completed
difficulty: "intermediate"
order: 16
---

# Chapter 16 — Set Operations and Advanced Predicates

## Chapter Overview

SQL queries do not always need to be combined through joins or evaluated against one fixed list of values. Sometimes an analyst needs to append result sets, find rows common to two results, identify missing records, test whether a related row exists, compare one value with a whole set, or search text using a flexible pattern.

This chapter develops those capabilities in four lessons. Learners begin with UNION, UNION ALL, INTERSECT, and EXCEPT. They then use EXISTS and NOT EXISTS to test relationships without multiplying outer rows. The third lesson introduces IN, ANY, SOME, and ALL, including empty-set and NULL behaviour. The final lesson compares LIKE, ILIKE, SIMILAR TO, and PostgreSQL regular-expression operators.

The examples use PostgreSQL and include inline practice datasets. PostgreSQL-specific features are labelled so learners can distinguish them from portable SQL constructs.

## Why This Chapter Matters

Data reconciliation often involves comparing two exports or source systems. Customer and order reports need to identify relationships that exist or are missing. Price checks compare one value with multiple competitor quotes. Search interfaces need a clear pattern language that can be used safely and predictably.

A query can be syntactically correct but still answer the wrong question. UNION can remove legitimate repeated events. NOT IN can become UNKNOWN when a subquery contains NULL. ANY and ALL express different requirements. A pattern search can accidentally interpret a user's underscore as a wildcard. This chapter teaches the meaning behind these operators so that the query's logic matches the business requirement.

## Prerequisites

Learners should understand SELECT, WHERE, data types, NULL, joins, and subqueries from Chapters 2–5. The earlier correlated-subquery lesson introduced basic EXISTS; this chapter expands it into relationship reconciliation and safe anti-join patterns.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Combine query results using UNION and UNION ALL.
- Find overlapping rows with INTERSECT and missing rows with EXCEPT.
- Check query compatibility and reason about duplicate multiplicity.
- Use correlated EXISTS and NOT EXISTS for relationship tests.
- Prevent duplicate outer rows when multiple related rows exist.
- Explain the NULL risks of NOT IN.
- Use IN, ANY, SOME, and ALL to express membership and quantified comparisons.
- Predict empty-set and NULL outcomes in quantified predicates.
- Distinguish subquery ANY from PostgreSQL array ANY.
- Use LIKE, ILIKE, SIMILAR TO, and POSIX regular-expression operators.
- Escape literal wildcard characters and anchor regular expressions.
- Design parameterised and resource-conscious pattern searches.

## Lessons

1. [UNION, UNION ALL, INTERSECT, and EXCEPT](./lessons/01-union-union-all-intersect-and-except.md) — completed
2. [EXISTS and NOT EXISTS for Relationship Tests](./lessons/02-exists-and-not-exists-for-relationship-tests.md) — completed
3. [IN, ANY, ALL, and Quantified Comparisons](./lessons/03-in-any-all-and-quantified-comparisons.md) — completed
4. [Advanced Text Matching and Pattern Search](./lessons/04-advanced-text-matching-and-pattern-search.md) — completed

## SVG Visual Asset Index

The following original diagrams are linked from the lessons where the concepts are taught.

| Figure | Lesson | Asset | Visual purpose |
|---|---|---|---|
| 16.1 | Lesson 1 | [Set operation overview](./assets/01-set-operation-overview.svg) | Shows two query results being combined or compared. |
| 16.2 | Lesson 1 | [Set operation compatibility](./assets/02-set-operation-compatibility.svg) | Explains matching column counts, positions, and types. |
| 16.3 | Lesson 1 | [UNION and UNION ALL](./assets/03-union-duplicate-handling.svg) | Compares duplicate elimination and preservation. |
| 16.4 | Lesson 1 | [INTERSECT overlap](./assets/04-intersect-overlap.svg) | Shows rows shared by both result sets. |
| 16.5 | Lesson 1 | [EXCEPT difference](./assets/05-except-difference.svg) | Shows the left result after removing rows found on the right. |
| 16.6 | Lesson 2 | [EXISTS relationship test](./assets/06-exists-relationship-test.svg) | Shows a correlated existence check for each outer row. |
| 16.7 | Lesson 2 | [EXISTS versus join](./assets/07-exists-versus-join.svg) | Compares one output row per outer record with join row multiplication. |
| 16.8 | Lesson 2 | [NOT EXISTS anti-join](./assets/08-not-exists-anti-join.svg) | Shows how to find outer records with no related match. |
| 16.9 | Lessons 2–3 | [NOT IN NULL trap](./assets/09-not-in-null-trap.svg) | Explains why NULL can make a non-match unknown. |
| 16.10 | Lesson 3 | [IN membership](./assets/10-in-set-membership.svg) | Shows membership of one value in a returned set. |
| 16.11 | Lesson 3 | [ANY comparison](./assets/11-any-comparison.svg) | Shows the at-least-one rule. |
| 16.12 | Lesson 3 | [ALL comparison](./assets/12-all-comparison.svg) | Shows the every-value rule. |
| 16.13 | Lesson 3 | [Quantifier NULL logic](./assets/13-quantifier-null-logic.svg) | Shows TRUE, FALSE, and UNKNOWN effects in quantified comparisons. |
| 16.14 | Lesson 4 | [Pattern language comparison](./assets/14-pattern-language-comparison.svg) | Compares LIKE, SIMILAR TO, and POSIX regular expressions. |
| 16.15 | Lesson 4 | [LIKE wildcards](./assets/15-like-wildcards.svg) | Explains percent and underscore wildcards. |
| 16.16 | Lesson 4 | [LIKE escape](./assets/16-like-escape-character.svg) | Shows how to match literal wildcard characters. |
| 16.17 | Lesson 4 | [Regex anchors](./assets/17-regex-anchors.svg) | Explains start and end anchors. |
| 16.18 | Lesson 4 | [Safe pattern search](./assets/18-safe-pattern-search.svg) | Shows parameter binding and safeguards around complex patterns. |

## Practical Chapter Work

Build a data-reconciliation report using two customer exports, an order table, competitor price quotes, and a product catalogue.

First, combine the two customer exports with UNION ALL and compare the result with UNION to see which repeated rows are removed. Use INTERSECT to find overlapping customer IDs and EXCEPT to identify IDs missing from the destination export. Then use EXISTS and NOT EXISTS to identify customers with orders, customers without orders, and customers who meet more than one relationship condition.

Use IN to test membership in a selected category list, ANY to test whether a price exceeds at least one quote, and ALL to test whether it exceeds every quote. Add test cases containing NULL and an empty comparison set. Finally, build product searches with LIKE, ILIKE, ESCAPE, and a regular expression. Document which patterns are allowed as user input and how the application will bind them.

## Knowledge Check

1. What is the difference between a join and a set operation?
2. Why do set-operation inputs need the same number of columns?
3. How does UNION ALL differ from UNION?
4. What does EXCEPT return, and why does input order matter?
5. How does EXISTS prevent duplicate outer rows when there are multiple matches?
6. Why can NOT IN behave unexpectedly when the subquery includes NULL?
7. What is the difference between ANY and ALL?
8. What do ANY and ALL return for an empty subquery?
9. Why can IN return UNKNOWN rather than FALSE?
10. How does SIMILAR TO differ from POSIX regular-expression operators?
11. What do % and _ mean in LIKE patterns?
12. What does the ESCAPE clause do?
13. Why are regular-expression patterns from untrusted users a resource concern?
14. How should user-supplied search values be passed to an application query?

## Key Terminology

- **Set operation:** An operation that combines or compares query results.
- **UNION compatibility:** Matching output-column counts and compatible corresponding types.
- **Multiplicity:** The number of times a result row occurs.
- **INTERSECT:** The rows shared by two query results.
- **EXCEPT:** Rows in the first result that are absent from the second.
- **EXISTS:** A predicate that tests whether a subquery returns at least one row.
- **NOT EXISTS:** A predicate that tests whether a subquery returns no rows.
- **Semi-join:** A relationship test that keeps matching outer rows without returning all matching inner rows.
- **Anti-join:** A relationship test that keeps outer rows without a matching inner row.
- **Quantified comparison:** A comparison evaluated against a set of values.
- **ANY / SOME:** TRUE when at least one comparison is TRUE.
- **ALL:** TRUE when every comparison is TRUE.
- **Pattern matching:** Comparing text against a rule rather than a complete literal value.
- **Wildcard:** A pattern symbol that represents one or more characters.
- **Regular expression:** A formal pattern language for matching text.
- **Anchor:** A pattern token that constrains a match to the beginning or end of a string.

## Further Reading

- [PostgreSQL Combining Queries](https://www.postgresql.org/docs/current/queries-union.html)
- [PostgreSQL SELECT and Set Operations](https://www.postgresql.org/docs/current/sql-select.html)
- [PostgreSQL Subquery Expressions](https://www.postgresql.org/docs/current/functions-subquery.html)
- [PostgreSQL Row and Array Comparisons](https://www.postgresql.org/docs/current/functions-comparisons.html)
- [PostgreSQL Pattern Matching](https://www.postgresql.org/docs/current/functions-matching.html)
- [PostgreSQL Type Resolution for UNION and CASE](https://www.postgresql.org/docs/current/typeconv-union-case.html)
