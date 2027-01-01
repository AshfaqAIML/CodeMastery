---
lesson_id: DBMS-CH11-L02
title: "Keys and Integrity in the Relational Model"
chapter_id: DBMS-CH11
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 2
---

# Keys and Integrity in the Relational Model

## Lesson Overview

A relation is useful only when its rows represent valid facts. Keys identify rows without ambiguity; integrity constraints prevent the database from accepting contradictory or disconnected data. This lesson develops the relational meaning of keys, then connects those rules to PostgreSQL constraints.

## Why This Lesson Matters

Imagine a training centre storing learners, courses and enrolments. If two learners receive the same identifier, staff cannot reliably tell whose record they are viewing. If an enrolment refers to a learner who does not exist, reports become misleading and updates become unsafe. Keys and integrity constraints turn these business expectations into rules the database checks consistently.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Distinguish superkeys, candidate keys, primary keys, alternate keys, composite keys and foreign keys.
- Test whether a set of attributes uniquely and minimally identifies a tuple.
- Explain entity integrity and referential integrity.
- Design and test primary-key, unique, not-null and foreign-key constraints in PostgreSQL.
- Explain how nullable foreign keys and referential actions affect valid data.

## Prerequisites

You should understand relation schemas, attributes, domains and tuples from Lesson 11.1. A relation is treated mathematically as a set of tuples; SQL tables can have additional implementation behaviour.

## Keys: How Do We Identify One Tuple?

A **key** is an attribute or set of attributes used to identify a tuple. The important question is not whether a value looks distinctive in today's sample rows. It is whether the database rule guarantees uniqueness for every valid future relation instance.

Consider:

| LearnerID | Name | Email |
|---:|---|---|
| 101 | Amina | amina@example.test |
| 102 | Bilal | bilal@example.test |
| 103 | Zoya | zoya@example.test |

If LearnerID is guaranteed unique, it identifies one learner. A name may not: two learners can share the same name.

### Superkey

A **superkey** is any set of attributes that uniquely identifies each tuple in a relation.

If LearnerID is unique, each of these is a superkey:

- {LearnerID}
- {LearnerID, Name}
- {LearnerID, Email}

The second and third sets contain extra attributes, but they still identify each row because LearnerID already does the work.

### Candidate key

A **candidate key** is a superkey that is minimal: remove any attribute from it and it no longer uniquely identifies every tuple.

Therefore, {LearnerID} is a candidate key in the example. {LearnerID, Name} is not a candidate key because Name can be removed while uniqueness remains.

Minimal means “no unnecessary attribute”, not “fewest characters” or “smallest-looking value”.

### Primary key and alternate keys

A relation can have more than one candidate key. The designer selects one as the **primary key**. The remaining candidate keys are **alternate keys**.

For example, if both LearnerID and Email are guaranteed unique and mandatory:

- LearnerID may be selected as the primary key.
- Email becomes an alternate key.
- Both must remain unique under the stated rules.

A primary key is a chosen candidate key, not a different kind of uniqueness.

### Composite key

A **composite key** contains more than one attribute. The combination identifies the tuple even though neither attribute is unique alone.

For example, in Enrolment(LearnerID, CourseID, EnrolledAt), a learner may join many courses and a course may contain many learners. If each learner can enrol in a particular course only once, the pair (LearnerID, CourseID) identifies an enrolment.

### Natural and surrogate keys

A **natural key** comes from the real-world domain, such as a carefully governed email address or official code. A **surrogate key** is an identifier introduced by the system, such as a generated learner_id.

Natural keys can be meaningful but may change or have privacy implications. Surrogate keys are usually stable and compact, but they do not remove the need for business uniqueness rules. A table may use learner_id as its primary key and still enforce UNIQUE(email).

## Worked Example: Choosing the Enrolment Key

Suppose the relation is:

~~~text
Enrolment(LearnerID, CourseID, EnrolledAt)
~~~

Assumptions:

1. A learner may enrol in several courses.
2. A course may contain many learners.
3. A learner may enrol in a particular course only once.
4. EnrolledAt records the time of enrolment but is not guaranteed unique.

Test the proposed keys:

| Attribute set | Unique? | Minimal? | Conclusion |
|---|---|---|---|
| {LearnerID} | No | — | Not a superkey: one learner can take several courses. |
| {CourseID} | No | — | Not a superkey: many learners can take one course. |
| {EnrolledAt} | Not guaranteed | — | Not a superkey. |
| {LearnerID, CourseID} | Yes, by assumption | Yes | Candidate key. |
| {LearnerID, CourseID, EnrolledAt} | Yes | No | Superkey, but not candidate; EnrolledAt is unnecessary. |

The pair is a candidate key only because the business rule says one enrolment per learner-course pair. If re-enrolment is allowed, the same pair may occur more than once. The schema then needs another distinguishing attribute, such as AttemptNumber or TermID, or a generated EnrolmentID. Never declare a key based only on a small sample that happens not to contain duplicates.

## Functional Dependency: A Useful Intuition

A functional dependency X → Y means that whenever two tuples agree on attributes X, they must also agree on attributes Y. In plain language, X determines Y.

A key determines every attribute in its relation. If LearnerID is a key, then LearnerID → Name, Email, and every other learner attribute.

This is an intuition for why keys matter. A later lesson will study functional dependencies formally and use them in normalisation.

## Integrity: Rules That Keep Relation Instances Valid

An **integrity constraint** is a condition every valid database state must satisfy. Constraints are checked when data is inserted or changed, and sometimes when referenced data is deleted or updated.

### Entity integrity

Entity integrity says that a primary-key value must uniquely identify a row and cannot be NULL. A row with a NULL primary key would have no complete identity; duplicate primary keys would make identity ambiguous.

### Referential integrity

A **foreign key** is an attribute or attribute set in a child relation whose values must match an eligible key in a referenced parent relation.

For example:

- Learner( LearnerID, Name ) owns learner identities.
- Course( CourseID, Title ) owns course identities.
- Enrolment( LearnerID, CourseID, EnrolledAt ) refers to both parent relations.

Every non-NULL Enrolment.LearnerID must match an existing Learner.LearnerID, and every non-NULL CourseID must match an existing Course.CourseID. The foreign key prevents orphan enrolments.

A foreign key may reference a primary key or another eligible unique key. The referenced columns and referencing columns must correspond in number and compatible types.

### Other useful constraints

- UNIQUE prevents duplicate values or duplicate combinations in the constrained columns.
- NOT NULL requires a value to be present.
- CHECK requires a row-level Boolean condition to hold, such as credits > 0.
- PRIMARY KEY combines uniqueness and non-null identity for the chosen key.
- FOREIGN KEY checks references to the parent relation.

These constraints express different rules. UNIQUE does not automatically mean NOT NULL; in PostgreSQL, a UNIQUE constraint normally permits multiple NULL values because NULLs are treated as distinct for this purpose. Use NOT NULL when a value is mandatory.

## Visual Explanation

![Learner and Course parent keys are referenced by the composite key in Enrolment; duplicate pairs and missing parent references are rejected.](../assets/svg/02-relational-integrity-links.svg)

**Figure:** Parent keys establish valid identities. The Enrolment relation uses both parent identifiers as a composite primary key and foreign keys. A repeated pair violates uniqueness; an unknown parent identifier violates referential integrity.

Read the diagram from the parent relations towards Enrolment. The parent keys exist independently. Each child reference must resolve to a parent row, while the combined pair must be unique within Enrolment.

## PostgreSQL Implementation

The following script creates a small schema with explicit key and integrity rules.

~~~sql
CREATE TABLE learner (
    learner_id integer PRIMARY KEY,
    full_name  text NOT NULL,
    email      text NOT NULL UNIQUE
);

CREATE TABLE course (
    course_id integer PRIMARY KEY,
    title     text NOT NULL
);

CREATE TABLE enrolment (
    learner_id integer NOT NULL,
    course_id  integer NOT NULL,
    enrolled_at date NOT NULL DEFAULT CURRENT_DATE,
    PRIMARY KEY (learner_id, course_id),
    FOREIGN KEY (learner_id)
        REFERENCES learner (learner_id)
        ON DELETE RESTRICT,
    FOREIGN KEY (course_id)
        REFERENCES course (course_id)
        ON DELETE RESTRICT
);
~~~

Insert parent rows first, then child rows:

~~~sql
INSERT INTO learner (learner_id, full_name, email) VALUES
    (101, 'Amina', 'amina@example.test'),
    (102, 'Bilal', 'bilal@example.test');

INSERT INTO course (course_id, title) VALUES
    (501, 'Database Systems'),
    (502, 'Python Foundations');

INSERT INTO enrolment (learner_id, course_id) VALUES
    (101, 501),
    (101, 502),
    (102, 501);
~~~

Learner 101 can appear more than once because the primary key of Enrolment is the pair, not LearnerID alone.

### Observe constraint failures

Each of these statements should fail when run separately after the successful inserts:

~~~sql
-- Duplicate composite primary key:
INSERT INTO enrolment (learner_id, course_id)
VALUES (101, 501);

-- Missing learner parent:
INSERT INTO enrolment (learner_id, course_id)
VALUES (999, 501);

-- Missing course parent:
INSERT INTO enrolment (learner_id, course_id)
VALUES (101, 999);

-- NULL in a primary-key component:
INSERT INTO enrolment (learner_id, course_id)
VALUES (NULL, 501);

-- Duplicate unique email:
INSERT INTO learner (learner_id, full_name, email)
VALUES (103, 'Zoya', 'amina@example.test');
~~~

The database rejects the duplicate pair because it already identifies an enrolment. It rejects unknown learner/course IDs because the parent rows do not exist. It rejects NULL because both components of the primary key are non-null. It rejects the duplicate email because Email has a UNIQUE constraint.

### What happens when a parent row is deleted?

The example uses ON DELETE RESTRICT. A learner with enrolments cannot be deleted until the dependent enrolments are handled.

Other common actions include:

- CASCADE: deleting a parent automatically deletes matching child rows. Use only when child rows have no independent lifecycle.
- SET NULL: clears the child reference when a parent is deleted. The foreign-key column must allow NULL, and the resulting meaning must be acceptable.
- SET DEFAULT: sets the child column to its default; that default must still satisfy the foreign key.
- NO ACTION: checks the constraint at the normal constraint-checking point; in PostgreSQL it can be deferred when the constraint is declared deferrable.

Do not choose CASCADE merely to make an error disappear. It can remove more data than the user expects.

### Nullable foreign keys

A foreign key column can be nullable when a relationship is optional. A NULL value means “no reference supplied”, not “reference to a parent whose key is NULL”. If the relationship is mandatory, declare the foreign-key column NOT NULL.

For a composite foreign key, PostgreSQL's default MATCH SIMPLE permits a row to avoid the reference check when at least one referencing component is NULL. If all components must be present together, declare the columns NOT NULL or consider MATCH FULL where its all-null-or-all-non-null rule fits the design.

## Practical Exercise: Classify Eight Candidate Rows

Assume the parent tables contain Learner IDs 101 and 102 and Course IDs 501 and 502. The Enrolment primary key is (LearnerID, CourseID), and both foreign keys are NOT NULL.

The current Enrolment relation contains (101, 501) and (102, 501). Classify each proposed insert:

| No. | Proposed pair | Valid? | Reason |
|---:|---|---|---|
| 1 | (101, 502) | Yes | Both parents exist and the pair is new. |
| 2 | (101, 501) | No | Duplicate composite primary key. |
| 3 | (999, 501) | No | Learner 999 does not exist. |
| 4 | (101, 999) | No | Course 999 does not exist. |
| 5 | (102, 502) | Yes | Both parents exist and the pair is new. |
| 6 | (101, 501) with a later date | No | Changing EnrolledAt does not change the duplicate key pair. |
| 7 | (NULL, 502) | No | LearnerID is part of a non-null primary key. |
| 8 | Delete Learner 101 while its enrolments remain | No | ON DELETE RESTRICT blocks deletion while child references exist. |

### Suggested Answers and Reasoning

Rows 1 and 5 are valid. The pair is new, and both parent identifiers resolve. Rows 2 and 6 duplicate the same key pair; a different date does not make the pair unique. Rows 3 and 4 contain missing parent identifiers. Row 7 violates entity integrity. Row 8 is a parent deletion operation rather than an insert, but it is rejected by the chosen referential action.

## Common Mistakes and Misconceptions

- **“A superkey and candidate key are the same.”** Every candidate key is a superkey, but a superkey may contain unnecessary attributes.
- **“The primary key is the only candidate key.”** A relation can have several candidate keys; one is selected as primary.
- **“A foreign key must be unique.”** Not usually. Many enrolment rows can refer to the same learner or course.
- **“A foreign key automatically creates a primary key.”** It does not. It checks a reference; uniqueness is a separate rule.
- **“A key is valid because the current sample has no duplicates.”** Key constraints are design guarantees, not observations about a tiny sample.
- **“Changing a non-key column avoids a duplicate key.”** A duplicate is determined by the key columns only.
- **“NULL means a missing parent row.”** NULL represents no supplied value; a non-NULL foreign key must resolve to an eligible parent key.
- **“CASCADE is always convenient.”** It may delete dependent data. Select referential actions according to lifecycle and business meaning.

## Knowledge Check

1. What makes a superkey different from a candidate key?
2. Why is {LearnerID, Name} not minimal if LearnerID is already unique?
3. What is an alternate key?
4. Why is (LearnerID, CourseID) a plausible candidate key for Enrolment under the stated one-enrolment rule?
5. What changes if a learner may enrol in the same course more than once?
6. What two properties does a primary key enforce?
7. Can many child rows refer to the same parent row?
8. What is the difference between UNIQUE and NOT NULL?
9. What does ON DELETE RESTRICT protect?
10. Why should a designer avoid choosing ON DELETE CASCADE without checking the data lifecycle?

### Answer Guide

1. A superkey is unique; a candidate key is a minimal superkey.
2. Removing Name leaves LearnerID, which still uniquely identifies the tuple.
3. A candidate key not selected as the primary key.
4. Neither component alone is unique, but the pair is unique under the business rule.
5. The pair is no longer sufficient; add a distinguishing attribute or use a separate enrolment identifier.
6. Uniqueness and non-nullness.
7. Yes. A foreign key normally does not require uniqueness in the child table.
8. UNIQUE restricts duplicates; NOT NULL requires a value.
9. It prevents deleting a referenced parent while dependent child rows remain.
10. CASCADE may automatically delete child rows, potentially causing unintended data loss.

## Further Reading

- PostgreSQL Documentation — Constraints: https://www.postgresql.org/docs/current/ddl-constraints.html
- PostgreSQL Documentation — CREATE TABLE: https://www.postgresql.org/docs/current/sql-createtable.html
- C. J. Date, An Introduction to Database Systems, relational model and integrity chapters.
- R. Elmasri and S. B. Navathe, Fundamentals of Database Systems, relational model and constraints.

## Lesson Summary

A superkey uniquely identifies tuples; a candidate key is a minimal superkey; and a primary key is the selected candidate key. Foreign keys connect child tuples to valid parent keys. Entity integrity protects row identity, while referential integrity prevents invalid references. In SQL, express these rules explicitly with PRIMARY KEY, UNIQUE, NOT NULL, CHECK and FOREIGN KEY constraints, and choose referential actions deliberately.
