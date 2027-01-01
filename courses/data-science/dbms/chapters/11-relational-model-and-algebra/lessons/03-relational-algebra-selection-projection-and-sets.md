---
lesson_id: DBMS-CH11-L03
title: "Relational Algebra: Selection, Projection and Sets"
chapter_id: DBMS-CH11
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 65
order: 3
---

# Relational Algebra: Selection, Projection and Sets

## Lesson Overview

Relational algebra is a formal language for describing how to retrieve and transform data represented as relations. It supplies a small collection of operators that take one or more relations as input and produce another relation as output. This lesson develops selection, projection, rename and the core set operators, then connects them to SQL.

## Why This Lesson Matters

A database query is not merely a list of commands. It expresses a result that must be derived from stored relations. Relational algebra gives us a precise way to reason about that result: filter rows, choose columns, combine compatible result sets and build larger expressions from smaller ones.

It is useful for understanding query meaning, checking whether two query plans are equivalent, and seeing why some operations can be reordered while others cannot. Database optimisers use related algebraic reasoning when they transform queries into execution plans.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain relational algebra and its role in relational query processing.
- Distinguish selection, projection, rename, union, intersection, difference and Cartesian product.
- Evaluate an expression step by step and show the intermediate relation after each operator.
- Check union compatibility before combining relations.
- Translate basic relational-algebra expressions into SQL and recognise differences caused by SQL bag semantics and NULL.
- Explain why operator order can change the result or affect efficiency.

## Prerequisites

You should understand relations, attributes, domains and tuples from Lesson 11.1, and keys and integrity constraints from Lesson 11.2. A relation has a schema (its attribute names and domains) and an instance (the tuples currently in it).

## Relational Algebra: The Core Idea

An **operator** takes one or more input relations and produces a result relation. In classical relational algebra, the result is itself a relation. This property is called **closure**: the output of an operation can be used as the input to another operation.

A **relational-algebra expression** combines operators into a sequence or tree. Parentheses make the intended order explicit.

For example:

~~~text
π LearnerID, CourseID ( σ CourseID = 501 (Enrolment) )
~~~

Read from the inside out:

1. Start with Enrolment.
2. Select only tuples whose CourseID is 501.
3. Project the LearnerID and CourseID attributes from those selected tuples.

The expression describes a result; it does not prescribe a particular physical algorithm or storage order.

## A Small Example Database

Assume these relations:

**Enrolment**

| LearnerID | CourseID | Status |
|---:|---:|---|
| 101 | 501 | active |
| 102 | 501 | active |
| 101 | 502 | active |
| 103 | 501 | completed |
| 102 | 503 | active |

**Learner**

| LearnerID | Name |
|---:|---|
| 101 | Amina |
| 102 | Bilal |
| 103 | Zoya |

**RequiredCourse**

| CourseID |
|---:|
| 501 |
| 502 |

Unless otherwise stated, use classical set semantics: a relation contains no duplicate tuples, and tuple order is irrelevant.

## Selection: Choose Tuples That Satisfy a Condition

**Selection**, written with the Greek letter sigma (σ), filters rows using a predicate. A predicate is a condition that is either true or false for a tuple under the classical model.

General form:

~~~text
σ condition (Relation)
~~~

Examples:

~~~text
σ CourseID = 501 (Enrolment)
σ Status = 'active' (Enrolment)
σ CourseID = 501 AND Status = 'active' (Enrolment)
~~~

The first expression returns every enrolment for course 501. It does not remove columns; all attributes remain in the result.

| LearnerID | CourseID | Status |
|---:|---:|---|
| 101 | 501 | active |
| 102 | 501 | active |
| 103 | 501 | completed |

Selection is sometimes described as horizontal filtering because it reduces the set of tuples while preserving the input schema.

### Selection with comparisons and logic

A selection predicate may use comparisons such as =, ≠, <, ≤, > and ≥, combined with AND, OR and NOT. Parentheses should be used when the intended logic could otherwise be unclear.

~~~text
σ (CourseID = 501) AND (Status = 'active') (Enrolment)
~~~

This returns the first two tuples in the example. The completed enrolment is excluded.

### SQL equivalent

~~~sql
SELECT learner_id, course_id, status
FROM enrolment
WHERE course_id = 501;
~~~

The SQL WHERE clause performs the filtering. SQL's treatment of NULL is more nuanced than the classical two-valued predicate model: comparisons involving NULL normally produce UNKNOWN, and WHERE keeps only rows for which the condition is TRUE.

## Projection: Choose Attributes

**Projection**, written with the Greek letter pi (π), keeps selected columns and removes the others.

General form:

~~~text
π attribute1, attribute2 (Relation)
~~~

Example:

~~~text
π LearnerID, CourseID (Enrolment)
~~~

The result contains only LearnerID and CourseID:

| LearnerID | CourseID |
|---:|---:|
| 101 | 501 |
| 102 | 501 |
| 101 | 502 |
| 103 | 501 |
| 102 | 503 |

Projection can remove duplicate tuples under classical relational set semantics. For example:

~~~text
π CourseID (Enrolment)
~~~

returns:

| CourseID |
|---:|
| 501 |
| 502 |
| 503 |

Although CourseID 501 appears in three input tuples, it appears once in the projected relation. Projection is sometimes called vertical selection because it chooses attributes rather than filtering tuples.

### SQL equivalent and an important difference

~~~sql
-- SQL keeps duplicates by default:
SELECT course_id
FROM enrolment;

-- DISTINCT requests set-like duplicate elimination:
SELECT DISTINCT course_id
FROM enrolment;
~~~

Classical projection removes duplicates. SQL SELECT without DISTINCT generally uses **bag semantics** (also called multiset semantics), where duplicate result rows may remain. Do not assume SQL projection automatically behaves exactly like mathematical projection.

## Combining Selection and Projection

Operators can be composed. The inner operation is evaluated first, and its result becomes the input to the outer operation.

Expression:

~~~text
π LearnerID, CourseID ( σ CourseID = 501 (Enrolment) )
~~~

Step 1 — selection:

| LearnerID | CourseID | Status |
|---:|---:|---|
| 101 | 501 | active |
| 102 | 501 | active |
| 103 | 501 | completed |

Step 2 — projection:

| LearnerID | CourseID |
|---:|---:|
| 101 | 501 |
| 102 | 501 |
| 103 | 501 |

SQL equivalent:

~~~sql
SELECT DISTINCT learner_id, course_id
FROM enrolment
WHERE course_id = 501;
~~~

DISTINCT is included to match classical set projection. If the projected combination is already guaranteed unique by a key, duplicate elimination may not change the result.

## Rename: Give a Relation or Attribute a New Name

The **rename** operator, written with rho (ρ), changes the name of a relation or one or more attributes. It is useful when the same relation appears more than once in an expression or when a clearer name is needed.

Examples:

~~~text
ρ E (Enrolment)
ρ E(LearnerID, CourseID, State) (Enrolment)
~~~

Rename does not filter tuples or change their values. It changes names in the result schema.

In SQL, table and column aliases provide a related facility:

~~~sql
SELECT e.learner_id, e.course_id
FROM enrolment AS e;
~~~

## Set Operations: Combine Compatible Relations

Classical relational algebra includes union, intersection and difference. These are **set operations**: they compare or combine whole tuples.

Before union, intersection or difference can be applied, the input relations must be **union-compatible**:

- They have the same number of attributes (same degree).
- Corresponding attributes have compatible domains.
- Their attributes represent corresponding positions in the operation.

The attributes need not have identical names in every formal presentation, but their positions and meanings must correspond. In practical SQL, explicitly select columns in matching order and cast types when needed.

### Union (∪)

Union returns tuples that occur in either input relation or both. Duplicates are removed under set semantics.

~~~text
ActiveLearners ∪ ScholarshipLearners
~~~

Suppose:

**ActiveLearners**

| LearnerID |
|---:|
| 101 |
| 102 |

**ScholarshipLearners**

| LearnerID |
|---:|
| 102 |
| 103 |

Then:

| LearnerID |
|---:|
| 101 |
| 102 |
| 103 |

The shared value 102 appears once.

SQL equivalent:

~~~sql
SELECT learner_id FROM active_learners
UNION
SELECT learner_id FROM scholarship_learners;
~~~

SQL UNION removes duplicates. UNION ALL retains them and therefore does not implement classical set union when duplicates are present.

### Intersection (∩)

Intersection returns tuples that appear in both relations.

~~~text
ActiveLearners ∩ ScholarshipLearners
~~~

For the example above:

| LearnerID |
|---:|
| 102 |

SQL equivalent:

~~~sql
SELECT learner_id FROM active_learners
INTERSECT
SELECT learner_id FROM scholarship_learners;
~~~

### Difference (−)

Difference returns tuples in the left input that do not appear in the right input. It is directional: A − B is not generally the same as B − A.

~~~text
ActiveLearners − ScholarshipLearners
~~~

Result:

| LearnerID |
|---:|
| 101 |

SQL equivalent:

~~~sql
SELECT learner_id FROM active_learners
EXCEPT
SELECT learner_id FROM scholarship_learners;
~~~

The order of the two inputs matters. Reversing them would return 103.

## Cartesian Product (×)

The **Cartesian product** pairs every tuple in one relation with every tuple in another relation.

If relation A contains m tuples and relation B contains n tuples, A × B contains m × n tuple combinations. Its degree is the sum of the two input degrees, assuming distinct attribute names or an appropriate rename to avoid ambiguity.

For example:

**Learner**

| LearnerID |
|---:|
| 101 |
| 102 |

**Course**

| CourseID |
|---:|
| 501 |
| 502 |
| 503 |

Learner × Course produces six pairs:

| LearnerID | CourseID |
|---:|---:|
| 101 | 501 |
| 101 | 502 |
| 101 | 503 |
| 102 | 501 |
| 102 | 502 |
| 102 | 503 |

SQL equivalent:

~~~sql
SELECT l.learner_id, c.course_id
FROM learner AS l
CROSS JOIN course AS c;
~~~

A Cartesian product can be useful as a conceptual building block for joins, but it can also create a very large intermediate result. Two relations with 10,000 tuples each produce 100 million pairs. Avoid an accidental cross join when you intended to match related rows.

## Worked Example: Evaluate an Expression

Evaluate:

~~~text
π LearnerID, CourseID ( σ CourseID = 501 (Enrolment) )
~~~

**Starting relation:** Enrolment has five tuples and three attributes.

**Step 1 — selection:** σ CourseID = 501 (Enrolment)

Keep only tuples where CourseID equals 501. Three tuples remain: (101, 501, active), (102, 501, active) and (103, 501, completed).

**Step 2 — projection:** π LearnerID, CourseID (result)

Remove Status. The result has two attributes and three tuples.

| LearnerID | CourseID |
|---:|---:|
| 101 | 501 |
| 102 | 501 |
| 103 | 501 |

**Interpretation:** The result lists the learners enrolled in course 501. It does not include their status because Status was not requested.

## Operator Order and Equivalence

Relational algebra expressions can sometimes be transformed without changing their result. This is important for query optimisation, but a rewrite must preserve semantics.

For a selection predicate that uses only attributes retained by a projection, these two expressions can be equivalent:

~~~text
π LearnerID, CourseID ( σ CourseID = 501 (Enrolment) )
σ CourseID = 501 ( π LearnerID, CourseID (Enrolment) )
~~~

The selection can be performed before or after projection because CourseID remains available. But this rewrite would not be valid if projection removed CourseID before the selection needed it.

Selection operations can often be combined:

~~~text
σ CourseID = 501 AND Status = 'active' (Enrolment)
~~~

is equivalent to applying the two selections in sequence:

~~~text
σ Status = 'active' ( σ CourseID = 501 (Enrolment) )
~~~

The optimiser may choose a different physical order based on indexes, statistics and estimated cost. The algebraic expression describes the logical result, not the exact physical execution sequence.

## SQL Practice Schema

The following complete example can be run in PostgreSQL. It creates the relations used in the exercise.

~~~sql
DROP TABLE IF EXISTS enrolment;
DROP TABLE IF EXISTS course;
DROP TABLE IF EXISTS learner;

CREATE TABLE learner (
    learner_id integer PRIMARY KEY,
    full_name text NOT NULL
);

CREATE TABLE course (
    course_id integer PRIMARY KEY,
    title text NOT NULL
);

CREATE TABLE enrolment (
    learner_id integer NOT NULL REFERENCES learner(learner_id),
    course_id integer NOT NULL REFERENCES course(course_id),
    status text NOT NULL CHECK (status IN ('active', 'completed')),
    PRIMARY KEY (learner_id, course_id)
);

INSERT INTO learner VALUES
    (101, 'Amina'),
    (102, 'Bilal'),
    (103, 'Zoya');

INSERT INTO course VALUES
    (501, 'DBMS'),
    (502, 'Python'),
    (503, 'Statistics');

INSERT INTO enrolment VALUES
    (101, 501, 'active'),
    (102, 501, 'active'),
    (101, 502, 'active'),
    (103, 501, 'completed'),
    (102, 503, 'active');
~~~

Try these SQL translations:

~~~sql
-- Selection: active enrolments
SELECT *
FROM enrolment
WHERE status = 'active';

-- Projection: distinct course identifiers
SELECT DISTINCT course_id
FROM enrolment;

-- Union: learners in either source
SELECT learner_id FROM active_learners
UNION
SELECT learner_id FROM scholarship_learners;

-- Difference: active learners not in the scholarship relation
SELECT learner_id FROM active_learners
EXCEPT
SELECT learner_id FROM scholarship_learners;

-- Cartesian product
SELECT l.learner_id, c.course_id
FROM learner AS l
CROSS JOIN course AS c;
~~~

The UNION and EXCEPT examples assume that the two named one-column relations or views have already been created. The first two and final examples use the practice schema above directly.

## Practical Exercise: Six Expressions

Use the Enrolment relation from the practice schema.

1. Write a selection expression for all enrolments with Status = 'active'. Show the resulting tuples.
2. Project CourseID from Enrolment. Show the result under classical set semantics and explain why CourseID 501 appears once.
3. Select CourseID = 501, then project LearnerID. Show each intermediate relation.
4. Let A = π LearnerID(σ Status = 'active'(Enrolment)) and B = π LearnerID(σ Status = 'completed'(Enrolment)). Evaluate A ∪ B.
5. Using the same A and B, evaluate A − B and B − A. Explain why difference is directional.
6. Form Learner × Course. How many tuples are produced? What is the degree of the result?

### Suggested Answers

1. Selection returns (101,501,active), (102,501,active), (101,502,active) and (102,503,active).
2. The set is {501, 502, 503}. CourseID 501 is repeated in the source, but classical projection eliminates duplicate tuples.
3. Selection returns (101,501,active), (102,501,active), (103,501,completed). Projection returns LearnerID values {101,102,103}.
4. A = {101,102}; B = {103}; therefore A ∪ B = {101,102,103}.
5. A − B = {101,102}; B − A = {103}. The left input defines what is being removed from.
6. Learner has 3 tuples and Course has 3 tuples, so the product contains 9 tuples. Its degree is 2 because each input has one attribute.

## Common Mistakes and Misconceptions

- **Confusing selection and projection.** Selection filters tuples; projection chooses attributes.
- **Assuming projection preserves duplicates.** Classical relational algebra uses set semantics; SQL usually requires DISTINCT for duplicate elimination.
- **Applying union to incompatible schemas.** Check degree and corresponding domains before union, intersection or difference.
- **Reversing difference.** A − B and B − A generally return different results.
- **Treating Cartesian product as a join.** Product creates every pair; a join adds a matching condition.
- **Assuming row order is meaningful.** Relations are unordered. Use ORDER BY in SQL when presentation order matters.
- **Treating algebra as a physical execution plan.** Logical operators describe the result; the DBMS chooses a physical strategy.
- **Ignoring NULL differences.** Classical predicates and SQL's three-valued logic are not identical.

## Knowledge Check

1. What does closure mean in relational algebra?
2. Which operator filters tuples, and which chooses attributes?
3. Why can projection reduce the number of tuples?
4. What condition must be satisfied before two relations can be unioned?
5. What is the difference between UNION and UNION ALL in SQL?
6. Why is A − B not generally equal to B − A?
7. If one relation has 4 tuples and another has 7, how many tuples are in their Cartesian product?
8. When is it safe to move a selection before a projection?
9. Why does a relational-algebra expression not specify the exact physical execution plan?
10. A learner writes SELECT course_id FROM enrolment and expects one row per course. What assumption is incorrect, and how should the query be changed?

### Answer Guide

1. Every operator produces a relation that can be used by another operator.
2. Selection filters tuples; projection chooses attributes.
3. Different input tuples may become identical after unneeded attributes are removed; set projection keeps one copy.
4. The relations must have the same degree and compatible corresponding domains.
5. UNION removes duplicates; UNION ALL preserves duplicate rows.
6. Difference removes right-side tuples from the left-side set, so reversing the inputs changes the operation.
7. 4 × 7 = 28 tuples.
8. When the projection retains every attribute required by the selection predicate.
9. It defines logical meaning; the optimiser selects physical operators and access paths.
10. SQL uses bag semantics by default. Add DISTINCT: SELECT DISTINCT course_id FROM enrolment.

## Lesson Summary

Relational algebra provides a formal, composable way to express operations over relations. Selection filters tuples; projection chooses attributes and removes duplicates under set semantics; rename changes names; union, intersection and difference combine compatible relations; and Cartesian product forms every pair of tuples. SQL implements related operations, but its default bag semantics and NULL behaviour mean that some translations need explicit care.
