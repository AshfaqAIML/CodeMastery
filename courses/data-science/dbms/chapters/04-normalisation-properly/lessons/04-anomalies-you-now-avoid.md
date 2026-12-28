---
lesson_id: DBMS-CH04-L04
title: "Anomalies You Now Avoid"
chapter_id: DBMS-CH04
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 75
order: 4
tags: [dbms, normalisation, data-anomalies, schema-review, data-integrity, postgres, database-design]
---

# Anomalies You Now Avoid

## Why this matters

You have now learned why poorly designed tables create insertion, update and deletion problems. You have practised the normal forms from 1NF to 3NF, and you have seen why a team might deliberately keep a derived summary for a frequently used report.

It is time to bring those ideas together.

Imagine that a training centre gives you an existing database and asks a simple question:

**“Can staff safely add learners, create courses, change instructor details, record enrolments and remove old enrolments without losing unrelated information?”**

You cannot answer by looking at a table name or by counting the number of tables. You need to understand what each row represents, which columns determine other columns, which rules protect the relationships and what happens during normal work.

This is a **schema audit**: a structured review of database tables, keys, dependencies, constraints and everyday data changes.

Think of it like checking a building before people move in. You do not only inspect the paint. You check the foundations, doors, wiring and safety rules. In a database, the equivalents are row meaning, keys, dependencies, constraints and the operations users perform.

This final lesson in Chapter 4 gives you a repeatable review method. You will examine a deliberately messy training-centre export, identify its anomalies, design a safer relational structure and test whether the new structure supports normal operations.

The goal is not to promise that a database can never contain an error. The goal is to make common errors harder to introduce, easier to detect and less likely to destroy unrelated facts.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain insertion, update and deletion anomalies using a real database example.
- Identify the row meaning, candidate keys and important functional dependencies in a table.
- Apply a practical 1NF-to-3NF review checklist.
- Distinguish schema design problems from data-quality problems in existing records.
- Use SQL queries to find duplicate relationships and inconsistent repeated values.
- Use primary keys, foreign keys, UNIQUE, NOT NULL and CHECK constraints to enforce suitable rules.
- Explain why constraints complement normalisation rather than replace it.
- Review a deliberate denormalised summary without confusing it with the source of truth.
- Complete a database design review and record the decisions that still require business confirmation.

## Prerequisites

You should know the ideas from the previous lessons:

| Lesson | What you should remember |
|---|---|
| Why Redundancy Hurts | Redundancy can create insertion, update and deletion anomalies. |
| First to Third Normal Form | Use functional dependencies, candidate keys and 1NF, 2NF and 3NF to organise facts. |
| Denormalisation, Deliberately | A derived copy can serve a measured workload if its source, refresh and freshness rules are explicit. |

You should also be comfortable reading basic SQL statements using SELECT, INSERT, UPDATE, DELETE, GROUP BY, HAVING and JOIN.

## The three anomalies: a final review

An **anomaly** is an unwanted problem that appears when data is organised in a way that makes ordinary changes unsafe or awkward. The classic design anomalies are insertion, update and deletion anomalies.

### Insertion anomaly

An insertion anomaly occurs when a fact cannot be recorded without also supplying an unrelated fact.

Example: a training centre has approved a new course called Data Engineering, but no learner has enrolled yet. If the only table stores one row per learner-course enrolment, staff may have nowhere to store the new course until a learner joins it.

**Question to ask:** Can the organisation record a learner, course, instructor or course run independently when its business rules say it should be possible?

### Update anomaly

An update anomaly occurs when the same current fact is repeated in several rows and must be changed in all of them. If one copy is missed, the database disagrees with itself.

Example: instructor 9001's email address appears in 120 enrolment records. An administrator corrects 119 rows but misses one. The same instructor ID now appears with two email addresses.

**Question to ask:** If one fact changes, how many rows must someone edit? Can one missed update create conflicting answers?

### Deletion anomaly

A deletion anomaly occurs when deleting one record unintentionally removes a different fact that should have been kept.

Example: a training centre has one learner in a newly opened course run. If the only table stores both the learner's enrolment and the course's descriptive information, deleting the learner's last enrolment might also remove the only stored record of that course or its instructor.

**Question to ask:** Can removing an enrolment, order line or visit accidentally erase the only record of a learner, course, product or other independent entity?

### Compare the three

| Anomaly | What goes wrong? | Training-centre example |
|---|---|---|
| Insertion | One fact cannot be stored on its own. | A new course cannot be recorded before its first enrolment. |
| Update | Several copies must be changed and may disagree. | One instructor email is corrected in some rows but not all. |
| Deletion | Removing one fact removes another fact as well. | Removing the last enrolment also removes the only course description. |

A useful memory aid:

- **Insert:** Can I add this fact when the related event has not happened?
- **Update:** Where else must this same fact be changed?
- **Delete:** What information disappears when I remove this row?

These questions are about the design and business rules. A deletion anomaly is not simply any deletion, and repeated values are not automatically wrong.

## Start an audit with the meaning of one row

Before checking normal forms, write down what one row represents.

This is sometimes called the **grain** of the table. The grain is the level of detail represented by a single record.

For example:

- One LEARNER row represents one learner.
- One COURSE row represents one course.
- One COURSE_RUN row represents one scheduled delivery of a course.
- One ENROLMENT row represents one learner joining one course run.

If a table called TRAINING_RECORDS tries to represent all four things in one row, the grain becomes harder to explain.

Consider this export:

| learner_id | learner_name | run_id | course_id | course_title | instructor_id | instructor_name | instructor_email | grade |
|---:|---|---:|---:|---|---:|---|---|---:|
| 101 | Amina Khan | 501 | 10 | SQL Foundations | 9001 | Ms. Rahman | rahman@example.test | 88 |
| 101 | Amina Khan | 502 | 20 | Python Basics | 9002 | Mr. Wani | wani@example.test | 92 |
| 102 | Bilal Ahmad | 501 | 10 | SQL Foundations | 9001 | Ms. Rahman | rahman@example.test | 76 |
| 103 | Hina Shah | 503 | 30 | Data Cleaning | 9003 | Dr. Dar | dar@example.test | 89 |

Suppose the centre confirms these rules:

1. A learner has one learner ID and one current name and email in the operational system.
2. A course ID identifies one current course title and code.
3. An instructor ID identifies one current instructor name and email.
4. Each run is a scheduled delivery of one course in one term and section.
5. Each run has one assigned instructor.
6. A learner may enrol in a given run at most once.
7. A grade belongs to one learner's enrolment in one run.
8. A course can exist before it has a scheduled run.
9. A run can exist before any learner enrols.
10. Course codes are unique.
11. In this example, each current learner email and each current instructor email is unique.

These rules are more important than the sample rows. A sample dataset might happen to contain only one learner per course or one run per instructor, but that does not prove the relationship is one-to-one. Ask the business owners what must always be true.

For the export above, the likely candidate key is:

    (learner_id, run_id)

The pair identifies one learner's enrolment in one run, based on rule 6. The key does not say that learner_id alone identifies a row: one learner can join several runs. Nor does run_id alone identify a row: a run can have several learners.

The table combines facts about learners, courses, instructors, runs and enrolments. This is a warning that it may be vulnerable to the three anomalies.

## The practical schema-audit checklist

Use the following sequence when reviewing a design. Do not jump straight to adding indexes or splitting tables.

### Check the row meaning

Write one sentence that explains exactly what a row represents.

For example:

    One row represents one learner's enrolment in one course run.

Then verify that each column describes either that row's subject or a clearly identified related fact.

Warning signs:

- The table mixes people, products, orders and payments.
- A column name such as item_1, item_2 or phone_3 appears.
- One field stores a comma-separated list of independent values.
- Many columns are empty because they describe optional unrelated entities.
- Developers cannot explain what makes two rows different.

### Check the keys

Ask:

- What uniquely identifies a row?
- Is the proposed primary key minimal and stable enough for this purpose?
- Are there alternate candidate keys?
- Does a relationship table have the correct composite key or a suitable unique constraint?
- Can two rows accidentally represent the same business event?

For ENROLMENTS, if one learner can enrol in a course run only once, the pair (learner_id, run_id) is a natural candidate key.

If the centre permits repeat attempts, that pair is not enough. The key may need attempt_number or a separate enrolment_id. Never add a uniqueness rule that contradicts the real business process.

### Check the dependencies

Write down the important functional dependencies. A functional dependency X → Y means that the organisation's rules guarantee one Y value for a given X value.

For the training-centre example:

    learner_id → learner_name, learner_email
    course_id → course_title
    instructor_id → instructor_name, instructor_email
    run_id → course_id, term_code, section_code, instructor_id
    (learner_id, run_id) → enrolled_on, grade

These dependencies tell you which facts belong together.

Now ask:

- Does any non-prime attribute depend on only part of a composite candidate key? That is a 2NF warning.
- Does one non-key determinant decide another non-key fact? That can indicate a transitive dependency and a 3NF warning.
- Have all candidate keys been considered, rather than only the selected primary key?
- Are these real business rules, or did someone guess them from a small sample?

Remember the precise 3NF test from Lesson 2: for each non-trivial functional dependency X → A, X must be a superkey or A must be a prime attribute. The common phrase “remove transitive dependencies” is a helpful guide for ordinary designs, but not the full formal definition.

### Check 1NF

- Is there a single value from the intended domain in each row-column position?
- Are repeating groups represented as separate rows rather than numbered columns?
- Are independent lists stored in a related table instead of as a comma-separated string?
- Does one row represent one clear record or event?

### Check 2NF

- Is the relation already in 1NF?
- Does it have a composite candidate key?
- Does any non-prime attribute depend on only one part of that candidate key?
- Have all candidate keys been tested?

If every candidate key in a relation is a single column, partial dependency on a proper subset of that key cannot occur. The relation is automatically in 2NF once it is in 1NF, but it can still have a 3NF problem.

### Check 3NF

- Is the relation already in 2NF?
- Does a non-key determinant decide a non-key fact?
- Can a description be stored with the entity it describes?
- Does every non-trivial functional dependency meet the formal 3NF condition?

### Check the anomaly scenarios

Use the three questions against actual business operations:

| Operation | Test |
|---|---|
| Create | Can you add a learner, course or instructor without inventing an unrelated enrolment? |
| Change | Can you correct a current name or email in one authoritative place? |
| Remove | Can you remove one enrolment without deleting a course or instructor? |

Also test the relationship rules:

- Can an enrolment refer to a learner that does not exist?
- Can a course run refer to a course that does not exist?
- Can the same learner join the same run twice when the business rule prohibits it?
- Can a grade fall outside the centre's permitted range?
- Can a required date or identifier be missing?

### Check deliberate denormalisation

If the database includes duplicated or pre-computed data, ask:

- Which normalised table or event is authoritative?
- Why does the copy exist?
- Which query or workload benefits?
- How is the copy updated or refreshed?
- How old is it allowed to be?
- How do you detect a missing or incorrect refresh?
- Can it be rebuilt from the source?
- Is it a current-value cache or a historical snapshot?

A stored invoice price may be a valid fact about a past sale. A cached current product name may be a duplicate that must be refreshed when the product changes. Do not confuse the two.

![A database schema review flow showing row meaning, keys and dependencies, normal-form checks, anomaly tests, constraints and a deliberate-denormalisation review before approval.](./04-schema-audit-checklist.svg)

## Find warning signs in a legacy table with SQL

A schema audit often begins with data that already exists. Before changing a table, inspect it. The queries below assume a staging table has been created from an old export.

The first step is to create that staging table. A staging table is a temporary landing place for imported data that needs to be checked before it becomes trusted operational data.

~~~sql
CREATE TABLE legacy_training_export (
    learner_id        bigint,
    learner_name      text,
    learner_email     text,
    run_id            bigint,
    course_id         bigint,
    course_title      text,
    term_code         text,
    section_code      text,
    instructor_id     bigint,
    instructor_name   text,
    instructor_email  text,
    enrolled_on       date,
    grade             numeric(5, 2)
);

INSERT INTO legacy_training_export VALUES
(101, 'Amina Khan', 'amina@example.test',
 501, 10, 'SQL Foundations', '2026-T1', 'A', 9001, 'Ms. Rahman',
 'rahman@example.test', DATE '2026-01-12', 88),

(101, 'Amina Khan', 'amina@example.test',
 502, 20, 'Python Basics', '2026-T1', 'A', 9002, 'Mr. Wani',
 'wani@example.test', DATE '2026-01-15', 92),

(102, 'Bilal Ahmad', 'bilal@example.test',
 501, 10, 'SQL Foundations', '2026-T1', 'A', 9001, 'Ms. Rahman',
 'srahman@example.test', DATE '2026-01-13', 76),

(103, 'Hina Shah', 'hina@example.test',
 503, 30, 'Data Cleaning', '2026-T1', 'A', 9003, 'Dr. Dar',
 'dar@example.test', DATE '2026-01-17', 89);
~~~

Notice the inconsistent email for instructor 9001. The example deliberately contains two different email values for the same instructor ID so that we can demonstrate a data-quality check.

### Find repeated facts that disagree

Check whether one learner ID appears with more than one name or email:

~~~sql
SELECT
    learner_id,
    COUNT(DISTINCT learner_name) AS different_names,
    COUNT(DISTINCT learner_email) AS different_emails
FROM legacy_training_export
GROUP BY learner_id
HAVING COUNT(DISTINCT learner_name) > 1
    OR COUNT(DISTINCT learner_email) > 1;
~~~

Check the course title for each course ID:

~~~sql
SELECT
    course_id,
    COUNT(DISTINCT course_title) AS different_titles
FROM legacy_training_export
GROUP BY course_id
HAVING COUNT(DISTINCT course_title) > 1;
~~~

Check instructor details:

~~~sql
SELECT
    instructor_id,
    COUNT(DISTINCT instructor_name) AS different_names,
    COUNT(DISTINCT instructor_email) AS different_emails
FROM legacy_training_export
GROUP BY instructor_id
HAVING COUNT(DISTINCT instructor_name) > 1
    OR COUNT(DISTINCT instructor_email) > 1;
~~~

The last query identifies instructor 9001 because two email values appear for that ID.

These checks identify conflicting copies in the imported rows. They do not automatically tell you which email is correct. The centre must confirm the authoritative value before the records are repaired.

Also remember that COUNT(DISTINCT column) ignores NULL values. A complete audit should check missing required values separately.

### Find duplicate enrolment relationships

If the business rule says one learner may enrol in a given run only once, find repeated pairs:

~~~sql
SELECT
    learner_id,
    run_id,
    COUNT(*) AS duplicate_rows
FROM legacy_training_export
GROUP BY learner_id, run_id
HAVING COUNT(*) > 1;
~~~

If this query returns rows, do not delete duplicates blindly. Investigate whether the rows are accidental copies or represent repeat attempts that the original key failed to model.

### Find missing required values

A staging table may have been created without NOT NULL constraints so that incomplete imports can be inspected. Check required identifiers and descriptions:

~~~sql
SELECT *
FROM legacy_training_export
WHERE learner_id IS NULL
   OR learner_name IS NULL
   OR run_id IS NULL
   OR course_id IS NULL
   OR instructor_id IS NULL;
~~~

Check grade values against the training centre's assumed scale of zero to one hundred:

~~~sql
SELECT *
FROM legacy_training_export
WHERE grade IS NOT NULL
  AND (grade < 0 OR grade > 100);
~~~

The scale is a business rule for this example. Another organisation may use a different grading system. Never assume a numeric range without confirming the rule.

### Check relationships against reference tables

After the data has been separated into staging reference tables, use anti-join checks to find missing parent records.

For example, if `staging_enrolments` and `staging_learners` have already been loaded:

~~~sql
SELECT e.*
FROM staging_enrolments AS e
LEFT JOIN staging_learners AS l
    ON l.learner_id = e.learner_id
WHERE l.learner_id IS NULL;
~~~

This finds enrolments with no matching learner record.

Repeat the same approach for course runs and courses, and for course runs and instructors. An unmatched row is sometimes called an **orphan record**.

Once a foreign key is enforced and existing data has been validated, the database prevents new non-NULL references that have no matching parent key. A query like this remains useful for auditing legacy imports, disabled constraints or data moved from systems that did not enforce referential integrity.

### What these queries cannot prove

A successful audit query does not prove that the table is in 3NF.

Why not?

- The current data may happen to contain no contradictory values even though the design allows them.
- A small dataset may not show every possible combination.
- Functional dependencies come from business rules, not just from the values observed today.
- The absence of duplicate rows does not prove that a table has the correct grain or candidate keys.
- SQL cannot infer whether a repeated value is a deliberate historical snapshot or an accidental current-value copy.

Use SQL checks as evidence. Use business rules and schema analysis to decide the design.

## Build a safer training-centre schema

The revised structure gives each fact a natural home. It uses primary keys to identify rows and foreign keys to connect related records.

The following PostgreSQL script creates a separate practice set of tables with the prefix `audit_`, so it does not conflict with the earlier lesson examples.

~~~sql
CREATE TABLE audit_learners (
    learner_id    bigint PRIMARY KEY,
    learner_name  text NOT NULL,
    learner_email text NOT NULL UNIQUE
);

CREATE TABLE audit_courses (
    course_id    bigint PRIMARY KEY,
    course_code  text NOT NULL UNIQUE,
    course_title text NOT NULL
);

CREATE TABLE audit_instructors (
    instructor_id    bigint PRIMARY KEY,
    instructor_name  text NOT NULL,
    instructor_email text NOT NULL UNIQUE
);

CREATE TABLE audit_course_runs (
    run_id        bigint PRIMARY KEY,
    course_id     bigint NOT NULL
        REFERENCES audit_courses(course_id),
    term_code     text NOT NULL,
    section_code  text NOT NULL,
    instructor_id bigint NOT NULL
        REFERENCES audit_instructors(instructor_id),
    UNIQUE (course_id, term_code, section_code)
);

CREATE TABLE audit_enrolments (
    learner_id bigint NOT NULL
        REFERENCES audit_learners(learner_id),
    run_id     bigint NOT NULL
        REFERENCES audit_course_runs(run_id),
    enrolled_on date NOT NULL,
    grade       numeric(5, 2)
        CHECK (grade IS NULL OR grade BETWEEN 0 AND 100),
    PRIMARY KEY (learner_id, run_id)
);
~~~

The structure expresses these facts:

| Table | What one row represents | Key rule |
|---|---|---|
| audit_learners | One learner | learner_id is primary key |
| audit_courses | One course | course_id is primary key; course_code is unique |
| audit_instructors | One instructor | instructor_id is primary key; instructor_email is unique |
| audit_course_runs | One course delivery in one term and section | run_id is primary key; the course/term/section combination is unique |
| audit_enrolments | One learner joining one run | learner_id + run_id is composite primary key |

The foreign keys preserve the connections:

- A course run must reference an existing course.
- A course run must reference an existing instructor.
- An enrolment must reference an existing learner.
- An enrolment must reference an existing course run.

The composite primary key on audit_enrolments prevents a duplicate learner-run pair. The CHECK rule prevents a non-NULL grade outside the assumed range. The UNIQUE constraints protect business identifiers that should not repeat.

### Add clean example records

~~~sql
INSERT INTO audit_learners VALUES
    (101, 'Amina Khan', 'amina@example.test'),
    (102, 'Bilal Ahmad', 'bilal@example.test'),
    (103, 'Hina Shah', 'hina@example.test');

INSERT INTO audit_courses VALUES
    (10, 'SQL101', 'SQL Foundations'),
    (20, 'PY101', 'Python Basics'),
    (30, 'DA101', 'Data Cleaning');

INSERT INTO audit_instructors VALUES
    (9001, 'Ms. Rahman', 'rahman@example.test'),
    (9002, 'Mr. Wani', 'wani@example.test'),
    (9003, 'Dr. Dar', 'dar@example.test');

INSERT INTO audit_course_runs VALUES
    (501, 10, '2026-T1', 'A', 9001),
    (502, 20, '2026-T1', 'A', 9002),
    (503, 30, '2026-T1', 'A', 9003);

INSERT INTO audit_enrolments VALUES
    (101, 501, DATE '2026-01-12', 88),
    (101, 502, DATE '2026-01-15', 92),
    (102, 501, DATE '2026-01-13', 76),
    (103, 503, DATE '2026-01-17', 89);
~~~

### Test the insertion scenario

A course can be created before it has a run or an enrolment:

~~~sql
BEGIN;

INSERT INTO audit_courses
    (course_id, course_code, course_title)
VALUES
    (40, 'DE101', 'Data Engineering');

SELECT *
FROM audit_courses
WHERE course_id = 40;

ROLLBACK;
~~~

The insert is possible because course identity is stored in its own table. The transaction is rolled back so the example does not leave the practice database changed.

The same principle applies to a new learner or instructor: they can be stored without inventing an unrelated enrolment or course run.

### Test the update scenario

The instructor email is stored in one authoritative row:

~~~sql
BEGIN;

UPDATE audit_instructors
SET instructor_email = 'sara.rahman@example.test'
WHERE instructor_id = 9001;

SELECT
    instructor_id,
    instructor_name,
    instructor_email
FROM audit_instructors
WHERE instructor_id = 9001;

ROLLBACK;
~~~

The change happens in one place. Course runs refer to instructor 9001 through a foreign key; they do not hold another copy of the instructor's current email.

If an old system has several copies of the same email, the team must identify the correct one and reconcile the imported data before migration. Normalisation cannot decide which conflicting value is true.

### Test the deletion scenario

Deleting one enrolment should not delete the course, instructor or course run:

~~~sql
BEGIN;

DELETE FROM audit_enrolments
WHERE learner_id = 103
  AND run_id = 503;

SELECT *
FROM audit_courses
WHERE course_id = 30;

SELECT *
FROM audit_instructors
WHERE instructor_id = 9003;

SELECT *
FROM audit_course_runs
WHERE run_id = 503;

ROLLBACK;
~~~

The three independent records remain available. The transaction is rolled back after the demonstration.

This illustrates why the tables are separated: the enrolment is a relationship between a learner and a run, not the only place where course or instructor identity exists.

### Test that constraints reject invalid relationships

A foreign key rejects a reference to a learner that does not exist. A primary key or UNIQUE constraint rejects duplicate identifiers. The CHECK constraint rejects a grade outside the agreed range.

Use a disposable practice database for the following examples. In PostgreSQL, a statement that violates a constraint raises an error. If an error occurs inside a transaction, the transaction enters a failed state and must be rolled back before continuing.

The following statements are examples of invalid operations; run each separately in a disposable practice transaction or test database:

~~~sql
-- Invalid: learner 999 is not in audit_learners.
INSERT INTO audit_enrolments
    (learner_id, run_id, enrolled_on, grade)
VALUES
    (999, 501, CURRENT_DATE, 80);

-- Invalid: this learner-run pair already exists.
INSERT INTO audit_enrolments
    (learner_id, run_id, enrolled_on, grade)
VALUES
    (101, 501, CURRENT_DATE, 80);

-- Invalid: grade is outside the defined zero-to-one-hundred range.
INSERT INTO audit_enrolments
    (learner_id, run_id, enrolled_on, grade)
VALUES
    (102, 502, CURRENT_DATE, 125);
~~~

These constraints protect important facts at the database boundary, even when data arrives from different application screens or services.

## Constraints complement normalisation

A normalised design and its constraints solve related but different problems.

| Tool | What it protects |
|---|---|
| Primary key | A row has a unique, non-NULL identifier. |
| UNIQUE | A value or combination that should not repeat stays unique. In PostgreSQL, a UNIQUE constraint alone still permits multiple NULL values by default; combine it with NOT NULL when the value is required. |
| NOT NULL | A required value cannot be omitted. |
| Foreign key | A reference must match a key in the related table. |
| CHECK | A row value must satisfy a defined condition. |
| Normalisation | Related facts are structured to reduce harmful dependency and repetition patterns. |

For example, a foreign key prevents an enrolment from referencing a missing learner. But a foreign key does not decide whether learner_name belongs in the enrolment table or the learner table. That is a data-modelling and dependency question.

Likewise, a CHECK constraint can enforce `grade BETWEEN 0 AND 100` for an individual row. It is not a general mechanism for comparing arbitrary values in other rows or tables. PostgreSQL's documentation specifically warns against using CHECK expressions as cross-row or cross-table consistency rules. Use suitable foreign keys, unique constraints, exclusion constraints or other deliberate mechanisms for those rules.

The strongest design uses sensible table structure together with constraints that match the real business rules.

## Review the deliberate denormalisation

The previous lesson introduced a materialized view called `order_summary`. It stores a calculated view of the authoritative ORDERS and ORDER_LINES data for reporting.

That structure is allowed to repeat or pre-calculate information, but it still needs an audit.

Ask:

1. Does the summary have a clear purpose and a measured read benefit?
2. Are ORDERS and ORDER_LINES still the source of truth?
3. Is the materialized view's defining query documented?
4. Is its refresh method and schedule documented?
5. Does the dashboard show or otherwise expose the last successful refresh time?
6. Can the summary be rebuilt from the source tables?
7. Is the freshness delay acceptable for the reports that use it?
8. Are payments and other exact-current-value decisions kept on authoritative transactional data?

A materialized summary is not an anomaly simply because it stores repeated calculations. It becomes dangerous when people mistake it for current authoritative data, or when nobody is responsible for refreshing and checking it.

The same audit applies to manually copied columns and cache tables. A deliberate duplicate must have an owner, update method, freshness rule and recovery plan.

## Second practice case: audit a school results table

A school has a table with these columns:

| student_id | student_name | class_id | class_name | teacher_id | teacher_name | subject_id | subject_name | exam_date | marks |
|---:|---|---:|---|---:|---|---:|---|---|---:|
| 11 | Amina Khan | 4 | Class 10-A | 71 | Mr. Wani | 201 | Mathematics | 2026-03-10 | 88 |
| 11 | Amina Khan | 4 | Class 10-A | 71 | Mr. Wani | 202 | English | 2026-03-12 | 91 |
| 12 | Bilal Ahmad | 4 | Class 10-A | 71 | Mr. Wani | 201 | Mathematics | 2026-03-10 | 76 |
| 13 | Hina Shah | 5 | Class 10-B | 72 | Ms. Bhat | 201 | Mathematics | 2026-03-10 | 95 |

Assume that the school confirms:

- student_id identifies one student.
- class_id identifies one current class name.
- teacher_id identifies one current teacher name.
- subject_id identifies one subject name.
- Each result is one student's mark in one scheduled subject exam.
- A class can exist before any student enrols.
- A teacher can exist before being assigned to a class.
- Marks must be between zero and one hundred.

Complete these tasks before reading the answer guidance:

1. State what one row should represent.
2. Propose a candidate key using the rules provided. Explain whether exam_date is enough to identify an exam.
3. Identify the columns that describe a student.
4. Identify the columns that describe a class and a teacher.
5. Identify the partial dependencies if the candidate key is composite.
6. Identify any transitive dependencies.
7. Suggest a 3NF set of tables.
8. State the foreign keys that connect the tables.
9. Identify an insertion anomaly involving a new class.
10. Identify an update anomaly involving a teacher's name.
11. Identify a deletion anomaly involving the only student in a class.
12. Explain why a mark must remain attached to a particular assessment event.
13. Suggest the constraints needed to protect the design.
14. Decide whether a historical teacher name should be stored on a past report. State the business rule you would confirm.
15. Identify any assumptions that the supplied table does not answer.

### Answer guidance

A sensible row meaning is:

    One row represents one student's result in one scheduled subject exam.

The candidate key might be (student_id, exam_id), where exam_id identifies a particular exam event. The supplied table does not contain exam_id, so a proposed design should add one rather than assume that subject_id and exam_date always uniquely identify an exam. Two exam sessions might occur for the same subject on the same date.

A possible first-pass decomposition is:

- STUDENTS(student_id PK, student_name)
- CLASSES(class_id PK, class_name)
- TEACHERS(teacher_id PK, teacher_name)
- SUBJECTS(subject_id PK, subject_name)
- CLASS_ASSIGNMENTS(class_id FK, teacher_id FK, term_code, assignment details)
- EXAMS(exam_id PK, class_id FK, subject_id FK, exam_date, teacher assignment reference if required)
- EXAM_RESULTS(student_id FK, exam_id FK, marks, composite PK or result_id)

The final structure depends on whether teachers are assigned to a class, a subject, an exam session or some combination. It also depends on whether students can take a make-up exam or repeat an assessment. Those business rules determine the keys and relationships.

Possible anomalies:

- **Insertion:** a new class with no students cannot be represented naturally if every row must include a student result.
- **Update:** a teacher's name is repeated; one missed correction can leave different spellings.
- **Deletion:** deleting the only student's only result may remove the only stored description of the class.
- **Historical snapshot:** an exam report may need to preserve the teacher assigned at the time. The school must decide whether reports show the historic assignment or the current assignment.

Marks must remain connected to the right student and exam. A mark does not permanently describe the student; it describes a result event.

There can be several valid schemas. The important skill is to explain the business rule, row meaning, key and dependencies behind each table.

## Final database-design review sheet

Before approving a relational design, record the answers to this review.

| Review item | Evidence to record |
|---|---|
| Row meaning | One sentence describing what each row represents. |
| Candidate keys | Every candidate key, including composite keys. |
| Functional dependencies | The important X → Y rules and their business source. |
| 1NF review | Repeating groups and multi-value fields removed or modelled explicitly. |
| 2NF review | No partial dependency of non-prime attributes on part of a candidate key. |
| 3NF review | Every non-trivial dependency satisfies the superkey-or-prime-attribute test. |
| Relationship integrity | Foreign keys and cardinality/optionality rules. |
| Entity integrity | Primary keys, unique identifiers and required columns. |
| Domain integrity | Appropriate types and CHECK rules. |
| Insertion test | Independent facts can be stored when the business allows them. |
| Update test | Current facts have one authoritative home. |
| Deletion test | Removing a relationship does not erase an independent fact. |
| History | Historical facts are preserved according to explicit business rules. |
| Denormalisation | Copies have a source, purpose, maintenance method and freshness target. |
| Migration | Conflicting and incomplete legacy data is reconciled before constraints are relied upon. |
| Operational ownership | Someone owns backups, monitoring, refresh failures and repair procedures. |

A design review is not complete just because every box has a tick. Record any unresolved assumptions, exceptions and accepted trade-offs. A reviewer should be able to understand why each table and constraint exists.

## Common mistakes

- **Reviewing only the table names.** A table called COURSES can still contain learner and instructor facts that do not belong there.
- **Skipping the row meaning.** Without a clear grain, keys and dependencies are difficult to evaluate.
- **Guessing functional dependencies from a sample.** Ask the business what must always be true.
- **Assuming no duplicate data today means no update anomaly is possible.** A poor design can permit conflicting values tomorrow.
- **Assuming constraints alone create a normalised design.** Constraints protect values and relationships; normalisation organises the facts.
- **Using CHECK to compare unrelated rows.** PostgreSQL CHECK is designed to validate a row's condition, not arbitrary cross-table rules.
- **Deleting duplicate rows before investigating.** Some apparent duplicates may represent repeat attempts, multiple sections or separate events.
- **Adding uniqueness that contradicts the real workflow.** A learner may be allowed to repeat an exam or enrol in a later course run.
- **Using CASCADE without considering what will be deleted.** Referential actions must match the business meaning of the relationship.
- **Treating all repeated values as errors.** Foreign keys repeat by design, and historical snapshots may be required.
- **Believing normalisation guarantees every possible integrity rule.** It does not replace permissions, validation, transactions, backups or operational controls.
- **Forgetting to reconcile imported data.** A new constraint cannot fix historical contradictions by itself.
- **Keeping an undocumented denormalised copy.** A cache or summary needs an owner and a recovery process.
- **Claiming an audit passed because the sample rows look correct.** Review the schema, business rules and realistic test operations.

## Summary

The three classic anomalies describe problems with ordinary database changes:

- Insertion anomaly: a fact cannot be recorded independently.
- Update anomaly: several copies of one fact must be changed and may disagree.
- Deletion anomaly: removing one record unintentionally removes a different fact.

A reliable schema review begins by defining what one row means. It then identifies candidate keys and functional dependencies, checks 1NF, 2NF and 3NF, reviews relationships and constraints, and tests realistic create, change and remove operations.

The training-centre design separated learners, courses, instructors, course runs and enrolments. SQL checks helped find conflicting and repeated facts in a legacy export. Primary keys, unique constraints, foreign keys, NOT NULL and CHECK rules then protected the revised structure.

Finally, deliberate denormalisation must remain visible in the audit. A summary may be useful, but its source, maintenance process, freshness target, reconciliation and rollback must be explicit.

You now have a practical method for reviewing a relational schema rather than relying on a vague instruction to “normalise the database”.

**Chapter 4 is complete at manuscript level.** The next chapter begins a new topic: **How Queries Execute**. You will follow an SQL statement through parsing, planning and execution, and learn how to inspect what the database engine actually does.

## Key terminology

- **Anomaly:** An unwanted problem caused by how data is structured or maintained.
- **Insertion anomaly:** A fact cannot be stored without an unrelated fact being present.
- **Update anomaly:** Repeated copies of a fact must be updated together or may disagree.
- **Deletion anomaly:** Removing one record also removes another fact that should remain.
- **Schema audit:** A structured review of table design, keys, dependencies, constraints and operations.
- **Grain:** The level of detail represented by one row in a table.
- **Candidate key:** A minimal set of columns that uniquely identifies a row.
- **Functional dependency:** A business rule stating that one set of attributes determines another.
- **Orphan record:** A row that refers to a missing related record.
- **Staging table:** A temporary or intermediate table used to inspect imported data before loading it into trusted operational tables.
- **Referential integrity:** The rule that references between related tables must point to valid rows.
- **Domain integrity:** The rule that a value must belong to its permitted type or range.
- **Constraint:** A database rule that rejects values or relationships that do not meet a requirement.
- **Historical snapshot:** A value stored to preserve what was true at a particular event or time.
- **Reconciliation:** Comparing imported, copied or derived data with an authoritative source to find differences.
- **Denormalisation contract:** The documented purpose, source, maintenance, freshness and recovery plan for a duplicated or pre-computed structure.

## Knowledge assessment

1. Define an insertion anomaly and give one training-centre example.
2. Define an update anomaly and explain why repeated current email addresses can cause it.
3. Define a deletion anomaly and explain why deleting the last enrolment should not delete a course.
4. What does the grain of a table describe?
5. Why should you write down the meaning of one row before choosing its key?
6. In the training-centre example, why is (learner_id, run_id) a candidate key under the stated rules?
7. What is a functional dependency?
8. Why can a sample dataset fail to reveal a design problem?
9. Which SQL query pattern can reveal duplicate learner-run pairs?
10. What does an anti-join help you find when auditing relationships?
11. What does a primary key protect?
12. What does a foreign key protect?
13. Why does a CHECK constraint not replace a foreign key?
14. What must be documented before approving a denormalised summary?
15. What is the difference between a historical sale price and a stale copy of a current product price?

## Further reading

1. PostgreSQL Documentation — Constraints: https://www.postgresql.org/docs/current/ddl-constraints.html
2. PostgreSQL Documentation — The Information Schema: https://www.postgresql.org/docs/current/information-schema.html
3. University of Cape Town — Data Normalisation: https://www.cs.uct.ac.za/mit_notes/database/htmls/chp08.html
4. OpenTextBC — Database Design, Chapter 12: Normalization: https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/
5. Aalto University OpenCS — Normalization: From Anomalies to Normal Forms: https://opencs.aalto.fi/en/courses/databases/part-8/4-normalization
6. Silberschatz, Korth and Sudarshan — Database System Concepts, relational database design and functional dependencies.
