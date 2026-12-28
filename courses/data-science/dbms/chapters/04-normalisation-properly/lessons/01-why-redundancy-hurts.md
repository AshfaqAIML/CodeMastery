---
lesson_id: DBMS-CH04-L01
title: "Why Redundancy Hurts"
chapter_id: DBMS-CH04
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 55
order: 1
tags: [dbms, normalisation, redundancy, insertion-anomaly, update-anomaly, deletion-anomaly, data-integrity]
---

# Why Redundancy Hurts

## Why this matters

Imagine that a training centre keeps every learner, course, instructor and enrolment detail in one large spreadsheet. When Amina joins two courses, her name, email and phone number are copied into two rows. When three learners join the same course, the course title and instructor details appear in three rows.

At first, this seems convenient. Staff can see a learner, course and instructor in one place. But what happens when the instructor changes their email address? Does someone remember to change every copy? What happens when a new course is ready but no learner has enrolled yet? What happens when the last learner withdraws and the row is deleted?

The problem is not that the spreadsheet has many rows. The problem is that one row is trying to describe several different things at once: a learner, a course offering, an instructor and an enrolment.

In database design, **redundancy** means storing the same fact more times than the design needs to. When the same fact is copied across rows, the database may become difficult to insert into, update or delete safely.

These problems are called **data anomalies**. The three classic types are:

- **Insertion anomaly:** a fact cannot be stored without adding another fact that should not be required.
- **Update anomaly:** the same fact must be changed in several places, and some copies may be missed.
- **Deletion anomaly:** removing one record unintentionally removes another fact that should have been kept.

This lesson shows these problems in a small training-centre example. You will reproduce them, understand why they happen and see how separating information into tables reduces the risk. The next lesson will introduce the formal normal-form rules used to guide that separation.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain data redundancy in everyday language.
- Distinguish unnecessary duplication from repeated records that represent different real-world events.
- Identify insertion, update and deletion anomalies.
- Reproduce each anomaly using a deliberately poorly designed table.
- Explain why a table that mixes facts about several entities becomes difficult to maintain.
- Recognise how keys and relationships help place facts in the right tables.
- Compare a combined table with a more carefully separated relational design.
- Explain why normalisation improves data integrity without assuming that every repeated value is wrong.
- Identify when a repeated value may be a deliberate historical snapshot rather than harmful redundancy.

## Prerequisites

You should already understand:

- Entities, attributes and relationships from Chapter 3.
- Primary keys and foreign keys.
- One-to-many and many-to-many relationships.
- Basic SQL commands such as CREATE TABLE, INSERT, SELECT, UPDATE and DELETE.

The examples use PostgreSQL-style SQL. The design ideas apply to relational databases generally, although data types and some syntax may differ between products.

## What is data redundancy?

**Data redundancy** is the unnecessary repetition of the same fact in multiple places.

Think about a contact list shared by five people. If every person saves a separate copy of the same office phone number, the copies may start to disagree when the number changes. A database can suffer from the same problem.

Suppose an instructor's email address is stored once in the INSTRUCTORS table. Every course run can refer to that instructor by instructor_id. The email address has one natural home.

Now suppose the email address is copied into every enrolment row. When the instructor's address changes, the database must update every row that contains it. If one row is missed, the records disagree about the same instructor's current email address.

The repeated fact is the instructor's email. The fact does not become a new instructor email just because another learner enrolled in the course.

### Redundancy is about repeated facts, not simply repeated values

This distinction matters.

Consider these rows:

| learner_id | course_run_id | status |
|---:|---:|---|
| 101 | 501 | enrolled |
| 102 | 501 | enrolled |
| 103 | 501 | enrolled |

The course_run_id value repeats. That repetition is expected because three different learners have three different enrolment records for the same course run. Each row represents a separate relationship event.

Now consider:

| course_run_id | course_title | instructor_email | learner_id |
|---:|---|---|---:|
| 501 | SQL Foundations | sara@example.test | 101 |
| 501 | SQL Foundations | sara@example.test | 102 |
| 501 | SQL Foundations | sara@example.test | 103 |

Here the same course title and instructor email are copied into every enrolment row. Those facts describe the course run and instructor, not the individual enrolment. Storing them repeatedly creates the possibility of inconsistent copies.

A repeated foreign-key value is often necessary to connect records. Repeating descriptive facts about the referenced entity is where the design needs closer attention.

### Is repeated information always bad?

No. Some repeated values are legitimate or intentional.

For example, a shop may store unit_price_at_order on an order line. The product's current catalogue price may change next month, but the shop needs to preserve the price actually agreed when the order was placed. That historical value is a fact about the order line, not a duplicate of the product's current price.

Similarly, an invoice may store the customer's billing name and address as they appeared when the invoice was issued. The customer may later move house. The invoice still needs an accurate historical snapshot.

The design question is not simply, "Does this value appear more than once?" Ask instead:

- Does every copy describe a different real-world event or time?
- Is this value meant to be a current fact about one entity?
- If it changes, should all copies change together?
- Is the repeated value a deliberate historical snapshot?
- Can the database identify one authoritative place for the current fact?

The aim is to prevent uncontrolled duplication of the same fact, not to erase information that has a valid historical meaning. IBM distinguishes unintentional redundancy from intentional repeated data used for historical or operational purposes. [3]

## A deliberately poor table

We will use a training-centre database. The centre stores learners, course runs, instructors and enrolments.

A course run is one offering of a course in a particular term. An enrolment records one learner joining one course run. You studied these entities and relationships in Chapter 3.

The centre creates this combined table:

| learner_id | learner_name | learner_email | course_run_id | course_code | course_title | term_code | instructor_id | instructor_name | instructor_email |
|---:|---|---|---:|---|---|---|---:|---|---|
| 101 | Amina Khan | amina@example.test | 501 | SQL-101 | SQL Foundations | 2026-A | 701 | Sara Iqbal | sara@example.test |
| 101 | Amina Khan | amina@example.test | 502 | PY-101 | Python Basics | 2026-A | 702 | Imran Shah | imran@example.test |
| 102 | Bilal Ahmad | bilal@example.test | 501 | SQL-101 | SQL Foundations | 2026-A | 701 | Sara Iqbal | sara@example.test |
| 103 | Hina Shah | hina@example.test | 501 | SQL-101 | SQL Foundations | 2026-A | 701 | Sara Iqbal | sara@example.test |
| 103 | Hina Shah | hina@example.test | 502 | PY-101 | Python Basics | 2026-A | 702 | Imran Shah | imran@example.test |

Each row represents one enrolment. In this example, the pair learner_id and course_run_id identifies an enrolment record, so a possible primary key is the combination of those two columns.

But notice what the table is also storing:

- learner_name and learner_email describe a learner.
- course_code and course_title describe a course.
- term_code and instructor details describe a course run and its assigned instructor.
- the learner and course_run combination describes an enrolment.

The table mixes several kinds of facts. When an instructor teaches one course run with three learners, their details are stored three times. When a learner joins two course runs, their details are stored twice.

This is a useful demonstration table, not a recommended production design.

### Create and inspect the example in SQL

The following SQL creates a deliberately combined table and inserts the five sample rows. The primary key prevents the same learner-course-run pair from being inserted twice in this simplified example.

~~~sql
CREATE TABLE flat_enrolments (
    learner_id bigint NOT NULL,
    learner_name text NOT NULL,
    learner_email text NOT NULL,

    course_run_id bigint NOT NULL,
    course_code text NOT NULL,
    course_title text NOT NULL,
    term_code text NOT NULL,

    instructor_id bigint NOT NULL,
    instructor_name text NOT NULL,
    instructor_email text NOT NULL,

    CONSTRAINT pk_flat_enrolments
        PRIMARY KEY (learner_id, course_run_id)
);

INSERT INTO flat_enrolments (
    learner_id,
    learner_name,
    learner_email,
    course_run_id,
    course_code,
    course_title,
    term_code,
    instructor_id,
    instructor_name,
    instructor_email
)
VALUES
    (101, 'Amina Khan', 'amina@example.test',
     501, 'SQL-101', 'SQL Foundations', '2026-A',
     701, 'Sara Iqbal', 'sara@example.test'),

    (101, 'Amina Khan', 'amina@example.test',
     502, 'PY-101', 'Python Basics', '2026-A',
     702, 'Imran Shah', 'imran@example.test'),

    (102, 'Bilal Ahmad', 'bilal@example.test',
     501, 'SQL-101', 'SQL Foundations', '2026-A',
     701, 'Sara Iqbal', 'sara@example.test'),

    (103, 'Hina Shah', 'hina@example.test',
     501, 'SQL-101', 'SQL Foundations', '2026-A',
     701, 'Sara Iqbal', 'sara@example.test'),

    (103, 'Hina Shah', 'hina@example.test',
     502, 'PY-101', 'Python Basics', '2026-A',
     702, 'Imran Shah', 'imran@example.test');

SELECT *
FROM flat_enrolments
ORDER BY learner_id, course_run_id;
~~~

Look at the result. Amina's name and email appear twice. Sara's instructor details appear three times. SQL Foundations appears three times, once for every learner enrolled in that course run.

The issue is not that the query returns repeated values. The issue is that the table has to keep multiple copies of facts that describe the same learner, course or instructor.

## The update anomaly

An **update anomaly** occurs when one fact is stored in several rows and a change must be applied to every copy. If one copy is missed, the database becomes inconsistent.

Imagine that Sara Iqbal changes her email address from sara@example.test to sara.new@example.test.

In the flat table, Sara's old address appears on three enrolment rows. A staff member must change all three copies.

### Reproduce the update anomaly

Suppose a developer accidentally updates only Amina's row:

~~~sql
UPDATE flat_enrolments
SET instructor_email = 'sara.new@example.test'
WHERE learner_id = 101
  AND course_run_id = 501;

SELECT
    learner_name,
    course_title,
    instructor_name,
    instructor_email
FROM flat_enrolments
WHERE instructor_id = 701
ORDER BY learner_id;
~~~

The result now contains two versions of Sara's email address:

| learner_name | course_title | instructor_name | instructor_email |
|---|---|---|---|
| Amina Khan | SQL Foundations | Sara Iqbal | sara.new@example.test |
| Bilal Ahmad | SQL Foundations | Sara Iqbal | sara@example.test |
| Hina Shah | SQL Foundations | Sara Iqbal | sara@example.test |

Which address is correct?

The database cannot determine that one row is newer or more truthful. A query might return either value depending on which row it reads.

The correct update in this poorly designed table would require changing all three copies:

~~~sql
UPDATE flat_enrolments
SET instructor_email = 'sara.new@example.test'
WHERE instructor_id = 701;
~~~

That may repair the current rows, but the design still requires every future row for Sara to contain the same current address. The risk returns whenever a new enrolment is added or a later update is incomplete.

### Why this is an anomaly

The instructor's email address is one fact about one instructor. It should not need to be edited separately for every learner who happens to be enrolled in a course run taught by that instructor.

The table makes the same fact depend on the presence of several unrelated enrolment rows. This is the core problem behind an update anomaly. [1][2]

## The insertion anomaly

An **insertion anomaly** occurs when a fact cannot be added without also supplying another fact that should not be necessary.

Imagine that the centre has scheduled a new course run called Database Design for the next term. No learner has enrolled yet, but the centre wants to publish the course offering and assign its instructor.

The flat table is designed to store enrolments. Every row requires both a learner_id and a course_run_id, because the pair is the primary key.

There is no honest row to insert for a course run that has no learner.

### Why the new course run cannot be inserted naturally

Try to insert the course-run details without a learner:

~~~sql
-- Expected to fail: learner_id is part of the primary key
-- and cannot be NULL.
INSERT INTO flat_enrolments (
    learner_id,
    learner_name,
    learner_email,
    course_run_id,
    course_code,
    course_title,
    term_code,
    instructor_id,
    instructor_name,
    instructor_email
)
VALUES (
    NULL,
    NULL,
    NULL,
    503,
    'DB-101',
    'Database Design',
    '2026-B',
    703,
    'Nadia Ali',
    'nadia@example.test'
);
~~~

PostgreSQL rejects the row because a primary-key column cannot be NULL.

The staff member could invent a fake learner such as "Not enrolled yet". But that would not represent a real learner. It would create misleading data and may later leak into reports.

The real issue is that the table has no independent place to store a course run. It can only store a course run as part of an enrolment row.

A similar problem can affect learners. If a new learner registers today but has not selected a course yet, the combined table has no natural row in which to store that learner without also inventing a course run.

### Why this is an anomaly

The centre needs to store two independent facts:

- a course run has been scheduled;
- a learner has enrolled in a course run.

The first fact should not depend on the second. A course offering can exist before the first enrolment, just as a learner can exist before joining a course.

A schema that forces both facts into one row makes valid business activity awkward or impossible to represent. [1][2]

## The deletion anomaly

A **deletion anomaly** occurs when removing one row unintentionally removes another fact that the organisation still needs.

In the sample data, only Amina and Hina are enrolled in course run 502, Python Basics. Suppose Hina withdraws and Amina's enrolment is also cancelled. The centre deletes the final enrolment row for that course run.

If the flat table is the only place where course-run details are stored, deleting the last row also removes the only remaining copy of information about that offering and its assigned instructor.

### Reproduce the deletion anomaly

In the sample data, course run 502 has two rows. First remove Amina's enrolment:

~~~sql
DELETE FROM flat_enrolments
WHERE learner_id = 101
  AND course_run_id = 502;
~~~

Now remove Hina's enrolment:

~~~sql
DELETE FROM flat_enrolments
WHERE learner_id = 103
  AND course_run_id = 502;
~~~

Check whether the course run is still represented:

~~~sql
SELECT DISTINCT
    course_run_id,
    course_code,
    course_title,
    term_code,
    instructor_id,
    instructor_name
FROM flat_enrolments
WHERE course_run_id = 502;
~~~

The query returns no rows. Python Basics in Term 2026-A and the assignment to instructor Imran Shah are no longer represented in this table.

The centre only intended to delete enrolment records. It did not necessarily intend to erase the fact that the course run had existed or who had been assigned to teach it.

### Why this is an anomaly

The table stores course-run facts only inside enrolment rows. When the last enrolment row is deleted, the course-run facts disappear with it.

This is a design problem, not a claim that deleting an enrolment should always preserve the course forever. The correct retention policy depends on the business. The anomaly occurs when deleting one kind of fact unintentionally destroys a separate fact that should have an independent record. [1][3]

## Compare the three anomalies

| Anomaly | What goes wrong? | Training-centre example |
|---|---|---|
| Update | Several copies of one fact must be changed; copies may disagree. | Sara's email appears on several enrolment rows. |
| Insertion | One fact cannot be added without inventing or supplying an unrelated fact. | A course run cannot be recorded until a learner enrols. |
| Deletion | Removing one fact also removes another fact that should remain. | Deleting the final enrolment removes the last course-run details. |

A useful memory aid:

- **Update:** the same fact has several copies.
- **Insert:** a valid fact has nowhere independent to go.
- **Delete:** removing one fact takes another fact with it.

The three anomalies are connected. They often appear together when a table mixes facts about multiple entities and stores the same descriptive information repeatedly.

## What is the underlying design problem?

Return to the table's columns:

- learner_id, learner_name and learner_email describe a learner.
- course_run_id, course_code, course_title and term_code describe a course offering and its course.
- instructor_id, instructor_name and instructor_email describe an instructor.
- the learner-course_run pair describes an enrolment.

These are different kinds of facts. They have different lifecycles:

- A learner can exist before enrolling.
- A course can exist before being scheduled.
- A course run can exist before any learner joins.
- An instructor can exist before being assigned to a course run.
- An enrolment exists only when a learner joins a course run.

The flat table does not respect those separate lifecycles. It stores the details together because an enrolment row happens to mention all of them.

Database design should give each fact a sensible home. The goal is not to create as many tables as possible. The goal is to make the structure match the real things and events the organisation must manage.

## A better direction: give each fact a natural home

A more sensible design separates the information into related tables:

| Table | Facts it owns |
|---|---|
| LEARNERS | Learner identity, name and email |
| COURSES | Course code and title |
| INSTRUCTORS | Instructor identity, name and email |
| COURSE_RUNS | A course offered in a term and the assigned instructor |
| ENROLMENTS | A learner joining a course run, including enrolment date and status |

The relationships are made with keys:

- COURSE_RUNS refers to COURSES and INSTRUCTORS.
- ENROLMENTS refers to LEARNERS and COURSE_RUNS.

This is not a complete lesson on first, second or third normal form. Those rules are covered next. For now, notice what becomes possible:

- A new learner can be stored without a course enrolment.
- A new course can be stored without being offered in a term.
- A new course run can be stored before any learner enrols.
- An instructor's email can be updated in one instructor row.
- Removing one enrolment does not remove the course run or the instructor's details.

![The left side shows a combined enrolment table repeating learner, course and instructor facts. The right side separates those facts into learner, course, instructor, course run and enrolment tables connected by keys.](./01-redundancy-anomalies.svg)

### A first look at the separated schema

The following PostgreSQL example illustrates the improved structure. Each table stores one main kind of fact, and foreign keys connect the related records.

~~~sql
CREATE TABLE learners (
    learner_id bigint PRIMARY KEY,
    learner_name text NOT NULL,
    learner_email text NOT NULL UNIQUE
);

CREATE TABLE courses (
    course_id bigint PRIMARY KEY,
    course_code text NOT NULL UNIQUE,
    course_title text NOT NULL
);

CREATE TABLE instructors (
    instructor_id bigint PRIMARY KEY,
    instructor_name text NOT NULL,
    instructor_email text NOT NULL UNIQUE
);

CREATE TABLE course_runs (
    course_run_id bigint PRIMARY KEY,
    course_id bigint NOT NULL REFERENCES courses(course_id),
    term_code text NOT NULL,
    instructor_id bigint NOT NULL
        REFERENCES instructors(instructor_id),
    UNIQUE (course_id, term_code)
);

CREATE TABLE enrolments (
    learner_id bigint NOT NULL REFERENCES learners(learner_id),
    course_run_id bigint NOT NULL
        REFERENCES course_runs(course_run_id),
    enrolled_on date NOT NULL,
    status text NOT NULL,
    PRIMARY KEY (learner_id, course_run_id)
);
~~~

The example assumes that a course can have only one run in a particular term, and that a learner can enrol in a particular course run only once. If the centre permits multiple sections or repeat attempts, the keys and uniqueness rules must reflect those business rules instead.

The separation prevents the three problems demonstrated earlier:

- **Update:** Sara's email is stored in INSTRUCTORS. Change it once.
- **Insertion:** a course run can be stored in COURSE_RUNS before an enrolment exists.
- **Deletion:** deleting an ENROLMENTS row does not delete COURSE_RUNS or INSTRUCTORS.

### See the same information with a query

Separating tables does not mean that users can no longer see everything together. A query can combine the related records when a report needs a combined view.

~~~sql
SELECT
    l.learner_name,
    l.learner_email,
    c.course_code,
    c.course_title,
    r.term_code,
    i.instructor_name,
    i.instructor_email,
    e.enrolled_on,
    e.status
FROM enrolments AS e
JOIN learners AS l
    ON l.learner_id = e.learner_id
JOIN course_runs AS r
    ON r.course_run_id = e.course_run_id
JOIN courses AS c
    ON c.course_id = r.course_id
JOIN instructors AS i
    ON i.instructor_id = r.instructor_id
ORDER BY l.learner_name, c.course_code;
~~~

The query brings the facts together for display, but the stored design keeps their ownership separate.

This is an important idea: a well-designed database may use several related tables while still allowing applications to retrieve a combined result when needed.

## How to recognise harmful redundancy in a table

When reviewing an unfamiliar table, do not immediately split it apart. Ask questions first:

1. What real-world thing or event does one row represent?
2. Are columns describing different entities mixed together?
3. Does the same descriptive fact appear in many rows?
4. If that fact changes, how many rows must be updated?
5. Can a learner, customer, product, course or employee be stored before a related event exists?
6. If the last event row is deleted, will an independent fact disappear?
7. Is a repeated value a deliberate snapshot of history or just another copy of a current fact?
8. Does the table's key identify the event represented by the row?

These questions help identify where design problems may exist. The next lesson will introduce formal rules to examine the relationships between keys and non-key attributes more precisely.

## A second example: a shop's order records

Imagine a shop stores one row for every product included in an order:

| order_id | order_date | customer_id | customer_name | product_id | product_name | quantity |
|---:|---|---:|---|---:|---|---:|
| 9001 | 2026-02-10 | 301 | Amina Khan | 71 | Keyboard | 1 |
| 9001 | 2026-02-10 | 301 | Amina Khan | 72 | Mouse | 2 |
| 9002 | 2026-02-12 | 302 | Bilal Ahmad | 71 | Keyboard | 1 |

What gets repeated?

- Order date and customer details repeat for every product line in the same order.
- The product name repeats every time that product appears on an order.
- Quantity belongs to the order line itself and is not simply a copy of the product's current quantity.

Potential anomalies:

**Update:** If Amina changes her name or the shop corrects her customer name, every order row containing that customer name may need an update.

**Insertion:** If the design requires an order line to exist before a product can be recorded, the shop may have difficulty storing a draft order with no products. A separate ORDERS table can represent the order header before the first line is added.

**Deletion:** If order 9002 is the only row that stores product 71 and the shop deletes that line, it may also lose the only record of the product's name in this combined table.

A more suitable design usually has separate CUSTOMERS, ORDERS, PRODUCTS and ORDER_LINES tables. The order line stores order_id, product_id, quantity and any facts about that purchase line, such as the agreed unit price.

Notice the important distinction: quantity is a real fact about a particular order line. It should remain with that line. It is not harmful redundancy just because a product appears on several orders.

## Practical exercise: diagnose a school results table

A small school stores exam results in this table:

| student_id | student_name | student_email | class_id | class_name | teacher_name | subject | exam_date | marks |
|---:|---|---|---|---|---|---|---|---:|
| 11 | Amina Khan | amina@example.test | 4 | Class 10-A | Mr. Wani | Mathematics | 2026-03-10 | 88 |
| 11 | Amina Khan | amina@example.test | 4 | Class 10-A | Mr. Wani | English | 2026-03-12 | 91 |
| 12 | Bilal Ahmad | bilal@example.test | 4 | Class 10-A | Mr. Wani | Mathematics | 2026-03-10 | 76 |
| 13 | Hina Shah | hina@example.test | 5 | Class 10-B | Ms. Bhat | Mathematics | 2026-03-10 | 95 |

Complete these tasks before reading the answer guidance:

1. Identify which columns describe a student.
2. Identify which columns describe a class.
3. Identify which columns describe an examination or result event.
4. Find at least two facts that are repeated across rows.
5. Describe an update anomaly if Mr. Wani's name is corrected.
6. Describe an insertion anomaly if a new class is created but no student has joined it yet.
7. Describe a deletion anomaly if the only student in Class 10-B is removed from the table.
8. Suggest a set of tables that would store the facts more independently.
9. Identify one repeated value that is legitimate because it represents a different result event.
10. Explain why marks should remain linked to the correct student and subject/exam event.

### Extension: historical results

Suppose a teacher's name changes because of a spelling correction. Should the school update every historical result? What if a teacher is replaced next year? Should old results show the teacher who taught the class at the time, or only the teacher assigned today?

Write down the rule you would ask the school to confirm. A historical snapshot may be necessary when a past record must preserve what was true at the time.

## Answer guidance

A sensible first-pass separation might be:

| Table | Example columns |
|---|---|
| STUDENTS | student_id, student_name, student_email |
| CLASSES | class_id, class_name |
| TEACHERS | teacher_id, teacher_name |
| SUBJECTS | subject_id, subject_name |
| CLASS_SUBJECTS | class_id, subject_id, teacher_id |
| EXAM_RESULTS | student_id, class_id, subject_id, exam_date, marks |

This is only a first-pass idea. The exact design depends on whether teachers are assigned to subjects, classes or individual exam sessions, and whether there are several exams for the same subject. The keys and relationships must be defined from the school's real rules.

Possible anomalies:

- **Update:** Mr. Wani's name appears in several rows. If only one row is corrected, different rows report different spellings.
- **Insertion:** a class with no students cannot be represented naturally if every row needs student and result information.
- **Deletion:** removing Hina's only result could also remove the only stored description of Class 10-B and its teacher.
- **Legitimate repetition:** student_id 11 appears in both Mathematics and English results because these are two different result events. The repeated student identifier links those events to the same student; it is not itself a design error.

Marks must remain connected to the correct student and assessment event. A mark is not a permanent attribute of a student: the same learner can receive different marks in different subjects or exams.

For the historical extension, the school must decide whether reports should show the teacher who was assigned at the time or the current teacher. If historical accountability matters, store the assignment history or a snapshot associated with the relevant exam/class period rather than overwriting history blindly.

There may be several valid designs. Explain the business rule behind each table and key rather than copying a table structure without understanding it.

## Common mistakes

- **Assuming every repeated value is harmful.** Repeated foreign keys and repeated event facts may be necessary. Ask whether the same fact or a different event is being represented.
- **Treating all redundancy as storage waste only.** The more serious risk is that repeated copies can disagree after a change.
- **Thinking an update anomaly means SQL UPDATE is broken.** The issue is the table design that stores one fact in several rows.
- **Assuming insertion anomalies only happen when NULL is prohibited.** The deeper problem is that the table has no independent place for a fact that should exist on its own.
- **Calling every deletion a deletion anomaly.** The anomaly occurs when deleting one record accidentally removes a different fact that should remain.
- **Removing useful historical snapshots.** A past invoice price or historical assignment may need to remain even when the current value changes.
- **Splitting a table without understanding the relationships.** New tables need meaningful primary keys and foreign keys.
- **Believing more tables automatically means better design.** The structure should match the facts and business rules, not a target number of tables.
- **Trying to solve every issue with application code.** Good application logic matters, but a well-designed schema and appropriate constraints provide important protection too.
- **Assuming the first redesigned schema is automatically in a normal form.** The next lesson introduces formal tests that must be applied before making that claim.

## Summary

Data redundancy is the unnecessary repetition of the same fact in several places. It can create data anomalies when the table design mixes information about different entities or events.

An update anomaly occurs when the same fact must be changed in several rows and some copies may be missed. An insertion anomaly occurs when a fact cannot be stored independently because the table requires an unrelated fact. A deletion anomaly occurs when removing one record also removes a different fact that should have been preserved.

The training-centre example showed how learner, course, instructor and enrolment facts become tangled in one wide table. Separating those facts into related tables gives each one a natural home and lets keys connect the records.

Not every repeated value is harmful. A foreign key may appear many times because many events refer to the same entity. A historical price or assignment may be repeated intentionally to preserve what was true at the time. The important question is whether the repetition represents different facts or several uncontrolled copies of the same fact.

You have now seen why redundancy matters. In the next lesson, you will study First, Second and Third Normal Form and learn how to test a table systematically.

## Key terminology

- **Data redundancy:** Unnecessary repetition of the same fact in several places.
- **Data anomaly:** A problem with inserting, updating or deleting data that arises from an unsuitable table design.
- **Update anomaly:** A problem that occurs when the same fact must be changed in multiple rows and some copies may not be updated.
- **Insertion anomaly:** A problem that occurs when one fact cannot be recorded without also recording another, unrelated fact.
- **Deletion anomaly:** A problem that occurs when deleting one record unintentionally removes another fact that should remain.
- **Data integrity:** The accuracy, validity and consistency of stored information.
- **Entity:** A person, place, object, event or concept about which the organisation stores information.
- **Event record:** A row representing something that happened, such as an enrolment, order or exam result.
- **Foreign key:** A column or group of columns that references a key in another table.
- **Historical snapshot:** A stored value that intentionally preserves what was true at a particular time.
- **Normalisation:** A structured approach to organising relational tables to reduce harmful redundancy and prevent design anomalies.
- **Normal form:** A set of formal conditions used to evaluate the structure of a relational table.
- **Anomaly checklist:** A set of questions used to test whether a design creates insertion, update or deletion problems.

## Knowledge assessment

1. Define data redundancy in your own words.
2. Why is an instructor's email repeated in several enrolment rows a possible design problem?
3. What is an update anomaly? Give a training-centre example.
4. What is an insertion anomaly? Why might a new course run be impossible to store in the flat table?
5. What is a deletion anomaly? How could deleting the final enrolment remove course information?
6. Why is a repeated foreign-key value not automatically harmful redundancy?
7. Give an example of a historical snapshot that should not be overwritten when a current value changes.
8. Which facts in the flat enrolment table describe learners?
9. Which facts describe course runs and instructors?
10. Why should an enrolment be represented separately from the course and learner entities?
11. What happens if one copy of a repeated fact is updated and the others are not?
12. Name five tables that could replace the combined training-centre table.
13. Does separating data into tables mean a report can no longer show all details together? Explain.
14. Why should a designer understand business rules before removing repeated values?
15. What is the purpose of the normal-form rules introduced in the next lesson?

## Further reading

1. Aalto OpenCS — Normalization: From Anomalies to Normal Forms: https://opencs.aalto.fi/en/courses/databases/part-8/4-normalization
2. Adrienne Watt — Database Design, 2nd Edition, Chapter 12: Normalization: https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/
3. IBM — What is Database Normalization? https://www.ibm.com/think/topics/database-normalization
4. Silberschatz, Korth and Sudarshan, *Database System Concepts* — relational design, redundancy and normalization.
