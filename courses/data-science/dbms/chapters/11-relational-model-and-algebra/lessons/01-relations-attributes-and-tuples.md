---
lesson_id: DBMS-CH11-L01
title: "Relations, Attributes and Tuples"
chapter_id: DBMS-CH11
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 55
order: 1
---

# Relations, Attributes and Tuples

## Lesson Overview

The relational model describes data using relations. A relation has named attributes, each attribute draws values from a defined domain, and each tuple associates one value with every attribute. A relation schema describes the structure; a relation instance is the set of tuples currently satisfying that structure.

This lesson develops the vocabulary precisely and connects it to familiar SQL tables. It also explains an important distinction: the mathematical relational model is set-based and unordered, while SQL query results commonly behave as bags (multisets) and have no guaranteed order unless an ORDER BY clause is used.

## Why This Lesson Matters

Database tables look simple, but precise terminology helps you reason about valid data, keys, constraints and query results. If you confuse a table's structure with its current rows, or assume that SQL follows every mathematical rule of the relational model, you can make incorrect assumptions about duplicates, ordering and missing values.

The relational model gives a foundation for later topics in this chapter: keys, integrity constraints, relational algebra and joins. Understanding what a relation is makes those operations easier to reason about.

## Learning Objectives

By the end of this lesson, you should be able to:

- Define relation, relation schema, relation instance, attribute, tuple and domain.
- Read a relation schema and identify its attributes and their intended domains.
- Explain why a mathematical relation is unordered and set-based.
- Distinguish mathematical relations from SQL tables and query results.
- Explain the role and limitations of NULL in SQL.
- Apply the vocabulary to a learner/course database and identify invalid assumptions.

## Prerequisites

You should know what a database table, column, row and data type are. You should also recognise primary keys from earlier database lessons. This lesson introduces the formal relational terms behind those familiar ideas.

## Core Vocabulary

| Formal term | Plain-language meaning | Familiar table analogy |
|---|---|---|
| Relation | A set of tuples that share the same attributes. | A table considered under the mathematical relational model. |
| Relation schema | The definition of a relation: its name, attributes and their domains. | The table design: column names and allowed value types. |
| Relation instance | The set of tuples that currently belong to the relation. | The current collection of rows. |
| Attribute | A named component of a tuple. | A column, such as LearnerID or Name. |
| Tuple | One mapping of attribute names to values. | A row or record. |
| Domain | The set of permitted values for an attribute. | The intended type and value range for a column. |
| Degree | The number of attributes in a relation. | The number of columns. |
| Cardinality | The number of tuples in a relation instance. | The number of rows at a particular moment. |

These analogies are useful, but not exact in every SQL detail. A SQL table can allow duplicate rows unless constraints prevent them, and a SQL query result has no guaranteed row order without an explicit ordering request.

## Relation Schema: The Structure

Consider a learner relation:

**Learner(LearnerID, Name, JoinDate)**

This notation describes a relation named Learner with three attributes:

- LearnerID: an identifier assigned to a learner.
- Name: the learner's name.
- JoinDate: the date the learner joined.

The schema tells us which attributes exist. A more explicit design also specifies domains and constraints:

| Attribute | Example domain | Additional rule |
|---|---|---|
| LearnerID | Positive whole numbers | Must uniquely identify a learner. |
| Name | Character strings | Must not be blank in this example. |
| JoinDate | Calendar dates | Must be a valid date. |

A domain is more than a label. It defines the values that make sense for an attribute. For example, a date attribute should not contain an arbitrary paragraph, and a learner identifier should not be treated as a fee amount.

The schema is relatively stable compared with the data. Adding a new learner normally changes the relation instance, not the schema. Adding a new attribute changes the schema.

### Degree and cardinality

For Learner(LearnerID, Name, JoinDate):

- The degree is 3 because the relation has three attributes.
- If there are 120 learner tuples, the current cardinality is 120.

Cardinality can change as tuples are inserted or deleted. Degree changes when the relation's structure changes.

## Tuple: One Complete Set of Attribute Values

A tuple associates one value with each attribute in the relation schema. For example:

**(LearnerID: 104, Name: "Amina", JoinDate: 2026-09-12)**

This is one learner tuple. It is not the whole relation; it is one member of the current relation instance.

The values must be compatible with the domains of their attributes. A text string in a date attribute is not a valid tuple value under the intended schema.

In formal relational theory, a tuple has one value for each attribute. SQL's NULL marker complicates the practical picture because NULL represents missing, unknown or inapplicable information rather than an ordinary value in the same way as a date or number.

## Worked Example: Read a Relation from Its Schema

Suppose a training centre stores learners in this relation:

**Schema:** Learner(LearnerID, Name, JoinDate)

**Current relation instance:**

| LearnerID | Name | JoinDate |
|---:|---|---|
| 104 | Amina | 2026-09-12 |
| 108 | Bilal | 2026-09-15 |
| 115 | Sana | 2026-10-02 |

Read it carefully:

- The relation name is Learner.
- The attributes are LearnerID, Name and JoinDate.
- The degree is 3.
- The current cardinality is 3.
- Each displayed row is one tuple.
- Each column has an intended domain: identifier, text and date.

If a fourth learner joins, the schema remains the same and the relation instance gains another tuple. If the database adds an Email attribute, the schema changes and the relation's tuples must now be represented using that additional attribute.

## The Mathematical Relation Is Unordered

A mathematical relation is a set of tuples. A set has no first, second or last element. Therefore, changing the display order of tuples does not create a different mathematical relation.

These two displays represent the same relation instance:

| LearnerID | Name |
|---:|---|
| 104 | Amina |
| 108 | Bilal |

and:

| LearnerID | Name |
|---:|---|
| 108 | Bilal |
| 104 | Amina |

The rows appear in a different order, but the same tuples are present.

SQL does not promise an order unless the query requests one. A database may return rows in a different order after an index change, a different query plan, parallel execution or a data update.

~~~sql
-- No ordering is guaranteed by this query.
SELECT learner_id, name
FROM learner;

-- Request a defined display order.
SELECT learner_id, name
FROM learner
ORDER BY learner_id;
~~~

Use ORDER BY whenever application behaviour or a report depends on row order.

## Sets, Bags and Duplicate Rows

In classical relational theory, a relation is a set, so the same tuple cannot occur twice. SQL query results, however, commonly use **bag semantics** (also called multiset semantics): a result can contain repeated rows.

For example:

~~~sql
SELECT city
FROM learner;
~~~

If five learners live in Srinagar, this query may return Srinagar five times. To request distinct city values:

~~~sql
SELECT DISTINCT city
FROM learner;
~~~

This is an important difference between the mathematical model and everyday SQL. A SQL table may also permit duplicate rows unless a primary key, unique constraint or other rule prevents them. Do not assume that every SQL table automatically behaves like a mathematical set.

A primary key is a common way to ensure each stored row can be uniquely identified. Keys are covered in the next lesson.

## Attributes and Domains in SQL

A simplified PostgreSQL table can express some schema decisions directly:

~~~sql
CREATE TABLE learner (
    learner_id INTEGER PRIMARY KEY,
    name       TEXT NOT NULL,
    join_date  DATE NOT NULL
);

INSERT INTO learner (learner_id, name, join_date)
VALUES
    (104, 'Amina', DATE '2026-09-12'),
    (108, 'Bilal', DATE '2026-09-15'),
    (115, 'Sana',  DATE '2026-10-02');

SELECT learner_id, name, join_date
FROM learner
ORDER BY learner_id;
~~~

What the definition expresses:

- INTEGER, TEXT and DATE specify data types.
- PRIMARY KEY identifies the key attribute and prevents duplicate key values.
- NOT NULL disallows a NULL value in the specified attributes.

A SQL type is an implementation-level way to restrict values, but it may not capture every business rule. For example, INTEGER alone does not mean a learner ID must be positive. A CHECK constraint could express that additional condition.

~~~sql
ALTER TABLE learner
ADD CONSTRAINT learner_id_positive
CHECK (learner_id > 0);
~~~

## NULL: A Special SQL Complication

NULL is not the same as zero, an empty string or the word "unknown". It is a marker used when a value is missing, unknown or not applicable. SQL uses three-valued logic in many comparisons: TRUE, FALSE and UNKNOWN.

For example:

~~~sql
SELECT *
FROM learner
WHERE email = NULL;
~~~

This is not the correct way to find rows with a NULL email. Use:

~~~sql
SELECT *
FROM learner
WHERE email IS NULL;
~~~

A comparison such as email = 'a@example.com' is UNKNOWN when email is NULL, rather than TRUE or FALSE. This affects filtering and expressions and deserves careful treatment in later SQL topics.

The formal relational model is usually introduced without NULL as an ordinary domain value. SQL's NULL behaviour is one reason practical SQL tables do not perfectly match the pure mathematical model.

## Relation Schema Versus Relation Instance

| Question | Schema | Instance |
|---|---|---|
| What does it describe? | Structure and allowed attributes. | Tuples currently present. |
| Does inserting a learner change it? | No. | Yes. |
| Does adding an attribute change it? | Yes. | The stored representation must change too. |
| Example | Learner(LearnerID, Name, JoinDate) | The three learner tuples shown above. |

A useful mental model is a form template versus the completed forms. The template defines which fields exist; the completed forms contain particular values. The relation schema is the template, and the relation instance is the current collection of completed records.

## Practical Exercise

A training centre needs two relations:

- Course(CourseID, Title, DurationWeeks)
- Enrolment(LearnerID, CourseID, EnrolledOn)

Complete the following tasks:

1. List the attributes in each schema and suggest a sensible domain for each.
2. State the degree of each relation.
3. Give two example tuples for Course and three for Enrolment.
4. Explain why changing the order in which the tuples are displayed does not change the mathematical relation.
5. Explain why a SQL query may show the same course title several times.
6. Write a query that returns each distinct course title.
7. Write a query that returns enrolment rows in ascending order of EnrolledOn.
8. Explain why WHERE EnrolledOn = NULL is not the correct test for missing dates.

### Suggested Answers

1. CourseID and LearnerID can use integer or suitable identifier domains; Title can use text; DurationWeeks can use a positive integer; EnrolledOn can use a date.
2. Course has degree 3. Enrolment has degree 3.
3. Example Course tuples: (10, 'DBMS', 12), (20, 'Python', 8). Example Enrolment tuples: (104, 10, 2026-09-12), (108, 10, 2026-09-15), (104, 20, 2026-09-18).
4. A mathematical relation is a set of tuples, and sets do not have a display order.
5. Several learners may be enrolled in the same course, so the query can return repeated course titles. SQL uses bag semantics unless duplicates are removed.
6. SELECT DISTINCT title FROM course;
7. SELECT learner_id, course_id, enrolled_on FROM enrolment ORDER BY enrolled_on;
8. SQL uses IS NULL to test for NULL. A comparison with NULL evaluates to UNKNOWN, not TRUE.

## Common Mistakes and Misconceptions

- **Calling every row a relation.** A row is a tuple; the relation is the set of tuples sharing one schema.
- **Calling the schema the current data.** The schema defines structure; the instance contains the current tuples.
- **Assuming a relation has a natural row order.** The mathematical relation is unordered, and SQL needs ORDER BY for a guaranteed order.
- **Assuming SQL always removes duplicates.** SQL commonly uses bag semantics; use DISTINCT when unique result rows are required.
- **Treating NULL as zero or an empty string.** NULL is a special marker and needs IS NULL / IS NOT NULL tests.
- **Confusing degree and cardinality.** Degree counts attributes; cardinality counts tuples.
- **Assuming a data type expresses every business rule.** Additional constraints may be needed to define valid values.

## Knowledge Check

1. Define a relation schema and a relation instance in your own words.
2. In Course(CourseID, Title, DurationWeeks), identify the relation name and attributes.
3. What are the degree and cardinality of a relation with four attributes and 250 tuples?
4. Is a tuple the same thing as a relation? Explain.
5. Two query executions return the same tuples in different orders. Have they returned different mathematical relations?
6. Why can a SQL query return duplicate values even though the relational model is set-based?
7. Which SQL clause requests a defined row order?
8. Why is WHERE email = NULL not a valid NULL test?
9. A new column is added to a table but no learner is inserted or deleted. Which changes: schema, instance, or both?
10. A query returns 12 rows, but only 4 distinct course titles. Explain the difference between result row count and distinct title count.

### Answer Guide

1. A schema defines the relation's name, attributes and domains; an instance is the set of tuples currently belonging to it.
2. Relation name: Course. Attributes: CourseID, Title and DurationWeeks.
3. Degree is 4; cardinality is 250.
4. No. A tuple is one mapping of attribute values; a relation is a set of tuples.
5. No. They contain the same tuples; only the display order differs.
6. SQL commonly uses bag semantics, so repeated rows can remain in a result unless DISTINCT is requested.
7. ORDER BY.
8. A comparison with NULL evaluates to UNKNOWN; use IS NULL.
9. The schema changes. The relation's structure and representation change, even though no learner row was inserted or deleted.
10. The query returned 12 rows, with repeated course titles; there are only 4 distinct title values.

## Expected Learning Outcome

You can read a relation schema, identify its attributes, domains, tuples, degree and cardinality, and explain the differences between the mathematical relational model and SQL table/query behaviour.

## Key Takeaways

- A relation is a set of tuples sharing a common schema.
- A schema defines attributes and their domains; an instance contains current tuples.
- An attribute corresponds roughly to a column; a tuple corresponds roughly to a row.
- Degree counts attributes; cardinality counts tuples.
- Mathematical relations are unordered and set-based.
- SQL commonly permits duplicate rows and does not guarantee order without ORDER BY.
- NULL is a special marker and must be tested with IS NULL or IS NOT NULL.

## References

- E. F. Codd, “A Relational Model of Data for Large Shared Data Banks,” Communications of the ACM, 1970.
- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL Documentation, “The SQL Language”: https://www.postgresql.org/docs/current/sql.html
- PostgreSQL Documentation, “Constraints”: https://www.postgresql.org/docs/current/ddl-constraints.html
- PostgreSQL Documentation, “Sorting Rows”: https://www.postgresql.org/docs/current/queries-order.html
