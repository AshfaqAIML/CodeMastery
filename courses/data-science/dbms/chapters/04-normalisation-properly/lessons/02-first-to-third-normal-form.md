---
lesson_id: DBMS-CH04-L02
title: "First to Third Normal Form"
chapter_id: DBMS-CH04
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 75
order: 2
tags: [dbms, normalisation, 1nf, 2nf, 3nf, functional-dependency, candidate-key, relational-design]
---

# First to Third Normal Form

## Why this matters

In the previous lesson, you saw what can go wrong when one table stores learner, course, instructor and enrolment facts together. The same instructor email may be copied into many rows. A course may be impossible to record before anyone enrols. Deleting the final enrolment may accidentally remove the only copy of a course detail.

Those are **data anomalies**: unwanted side effects caused by a table design that mixes facts that should be managed separately.

This lesson gives you a systematic way to find and reduce those problems. You will learn three levels of relational table design:

- **First Normal Form (1NF):** remove repeating groups and place one value from the intended domain in each row-column position.
- **Second Normal Form (2NF):** remove partial dependencies on part of a candidate key.
- **Third Normal Form (3NF):** remove inappropriate dependencies where non-key facts depend on other non-key facts, using the formal 3NF test.

Think of normalisation as organising a filing cabinet. First, put each individual record on its own form. Next, make sure a fact about a person is not copied onto every form for every activity that person performs. Finally, make sure a fact about a department is stored with the department rather than copied into every employee record.

Normalisation is not a competition to create the largest number of tables. It is a way to give each fact a clear home and represent the relationships between facts deliberately.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a functional dependency and identify its determinant.
- Distinguish full, partial and transitive dependencies.
- Test a relation for 1NF, 2NF and 3NF.
- Explain why a composite candidate key matters when testing 2NF.
- Decompose a wide enrolment table into related tables.
- Explain how joins bring separated facts together for a report.
- Recognise when a repeated value is a legitimate historical snapshot rather than harmful redundancy.

## Prerequisites

You should understand rows, columns, tables, primary and foreign keys, composite keys and one-to-many relationships. You should also understand the insertion, update and deletion anomalies from Lesson 1.

A **candidate key** is a minimal set of column(s) that uniquely identifies a row. A table can have more than one candidate key. One candidate key is selected as the primary key; the others are alternate keys.

A **superkey** is any set of columns that uniquely identifies a row. A candidate key is a minimal superkey: removing any column from it would make it stop being unique.

## Functional dependencies: how facts rely on keys

Before applying normal forms, learn one important idea: the **functional dependency**.

A functional dependency describes a rule between columns. If X determines Y, we write:

    X → Y

Read this as: “if two rows have the same X value, they must also have the same Y value”.

For example, if every learner has exactly one learner ID and one current name:

    learner_id → learner_name

The learner ID determines the learner name. Whenever two records have the same learner ID, the learner name should be the same.

The left side, X, is called the **determinant**. It is the column or group of columns that determines another value.

A functional dependency is a statement about the organisation's rules, not a claim that one value physically causes another. A learner ID does not cause a person's name. The organisation's rule says that the ID identifies one learner, and that learner has one current name in this table.

### A small example

| learner_id | learner_name | course_run_id | grade |
|---:|---|---:|---:|
| 101 | Amina Khan | 501 | 88 |
| 101 | Amina Khan | 502 | 92 |
| 102 | Bilal Ahmad | 501 | 76 |

From the business rules in this example:

- learner_id → learner_name
- course_run_id does not determine learner_id, because many learners can join the same course run.
- learner_id does not determine course_run_id, because one learner can join several course runs.
- (learner_id, course_run_id) → grade, because the grade belongs to one learner's enrolment in one course run.

The pair is a **composite key**: two columns working together to identify one enrolment.

The example assumes that a learner can enrol in a particular course run only once. If repeat attempts are allowed, the key must include another column, such as attempt_number, or use a separate enrolment ID. Keys must follow the organisation's real rules.

### Full, partial and transitive dependencies

These three dependency patterns help explain the normal forms.

**Full functional dependency**

An attribute is fully dependent on a composite key when it needs the whole key to be identified.

In the enrolment example:

    (learner_id, course_run_id) → grade

Neither learner_id alone nor course_run_id alone identifies a particular learner's grade. Both values are required.

**Partial dependency**

A partial dependency occurs when a non-prime attribute depends on only a proper part of a candidate key, rather than the whole candidate key.

For example:

    (learner_id, course_run_id) → learner_name
    learner_id → learner_name

The second rule shows that learner_name depends on only learner_id, which is part of the composite key. It does not need course_run_id.

The same issue can occur with course information:

    course_run_id → course_title

If course_run_id is one part of the composite enrolment key, course_title depends on only that part.

A **prime attribute** is a column that appears in at least one candidate key. A **non-prime attribute** does not appear in any candidate key. This vocabulary matters when using the precise definitions of 2NF and 3NF.

**Transitive dependency**

A transitive dependency occurs when a key determines one attribute, and that attribute determines another attribute.

For example:

    course_run_id → instructor_id
    instructor_id → instructor_name

Therefore, course_run_id also determines instructor_name indirectly:

    course_run_id → instructor_id → instructor_name

The instructor's name is a fact about the instructor, not a fact that should be copied into every course-run row.

| Dependency | Everyday question |
|---|---|
| Full | Does this fact need the whole key? |
| Partial | Is part of a composite key enough to determine this fact? |
| Transitive | Does the key reach this fact through another non-key fact? |

Do not guess dependencies from column names alone. Ask what the real-world rules guarantee. For example, a course title is determined by course_id only if the organisation treats each course ID as one course with one current title. If titles are versioned or historical, the model needs to represent that rule.

## First Normal Form (1NF)

A relation is in **First Normal Form** when each row-column position contains one value from the column's intended domain and the table does not use repeating groups.

A repeating group is a repeated set of columns used to store several similar values in one row.

### What is wrong with this design?

Imagine a learner spreadsheet with columns like these:

| learner_id | learner_name | course_1 | grade_1 | course_2 | grade_2 |
|---:|---|---|---:|---|---:|
| 101 | Amina Khan | SQL Foundations | 88 | Python Basics | 92 |
| 102 | Bilal Ahmad | SQL Foundations | 76 | NULL | NULL |

The row has a repeating pattern: course_1 and grade_1, then course_2 and grade_2. What happens when a learner joins a third course? Someone must add course_3 and grade_3 columns. What happens when a learner has no course? The design may need empty columns or placeholder values.

The table also makes it harder to ask “show every learner enrolled in SQL Foundations” because course information is spread across numbered column pairs.

### Put one enrolment on each row

A better first step is to give each learner-course-run enrolment its own row:

| learner_id | learner_name | course_run_id | course_title | grade |
|---:|---|---:|---|---:|
| 101 | Amina Khan | 501 | SQL Foundations | 88 |
| 101 | Amina Khan | 502 | Python Basics | 92 |
| 102 | Bilal Ahmad | 501 | SQL Foundations | 76 |

Each row now describes one enrolment. Each cell contains one value for its intended column. A learner who joins another course gets another row, not another pair of columns.

The table is now in 1NF, assuming the stated business rule that learner and course run identify one enrolment. However, the learner's name is repeated. The course title is repeated. 1NF does not promise to remove every kind of redundancy.

### Does atomic mean that text cannot contain spaces?

No. Atomicity is considered in relation to the meaning and intended use of the column.

A full_name value such as “Amina Khan” may be treated as one value if the application always uses it as a single label. If the organisation needs to sort by family name, address people by given name, or store name parts separately, the design may use given_name and family_name.

The important issue is not whether a string contains a space or punctuation. The question is whether the column is being used to hide a repeating collection or several independent values that the system must manage separately.

Similarly, storing several course IDs as a comma-separated string is not a good way to represent a learner's enrolments. Each enrolment should be represented as a row in a related table.

### 1NF checklist

- Does one row represent one clear record or event?
- Is there one value in each row-column position?
- Are there numbered repeating columns such as phone_1, phone_2 and phone_3?
- Are lists of independent values being stored in one field?
- Can each row be uniquely identified by a candidate key?

1NF organises the rows. It does not yet solve partial or transitive dependencies.

## Second Normal Form (2NF)

A relation is in **Second Normal Form** when:

1. It is already in 1NF; and
2. Every non-prime attribute is fully functionally dependent on every candidate key. In other words, no non-prime attribute depends on only a proper subset of a candidate key.

This definition applies to all candidate keys, not merely the primary key selected by the designer.

The practical point is straightforward: if a row is identified by two columns, a fact about only one of those columns usually belongs in a separate table.

### Why composite keys need attention

Return to the enrolment table:

| learner_id | learner_name | learner_email | course_run_id | course_id | course_title | instructor_id | instructor_name | grade |
|---:|---|---|---:|---:|---|---:|---|---:|
| 101 | Amina Khan | amina@example.test | 501 | 10 | SQL Foundations | 9001 | Ms. Rahman | 88 |
| 101 | Amina Khan | amina@example.test | 502 | 20 | Python Basics | 9002 | Mr. Wani | 92 |
| 102 | Bilal Ahmad | bilal@example.test | 501 | 10 | SQL Foundations | 9001 | Ms. Rahman | 76 |

Assume the candidate key is:

    (learner_id, course_run_id)

Now inspect the facts:

| Attribute | What determines it? | Depends on the whole enrolment key? |
|---|---|---|
| learner_name | learner_id | No |
| learner_email | learner_id | No |
| course_id | course_run_id | No |
| course_title | course_run_id in this table | No |
| instructor_id | course_run_id | No |
| instructor_name | course_run_id in this table | No |
| grade | learner_id + course_run_id | Yes |

The learner's name and email depend only on learner_id. The course-run details depend only on course_run_id. These are partial dependencies on parts of the composite key.

Grade is different. It belongs to the particular learner's enrolment in the particular run. Both parts of the key are needed.

### Decompose the table

**Decomposition** means splitting one relation into smaller relations while retaining the relationships needed to represent the same facts.

Create a LEARNERS table for learner facts:

| learner_id (PK) | learner_name | learner_email |
|---:|---|---|
| 101 | Amina Khan | amina@example.test |
| 102 | Bilal Ahmad | bilal@example.test |

Create a COURSE_RUNS_2NF table for course-run facts:

| course_run_id (PK) | course_id | course_title | instructor_id | instructor_name |
|---:|---:|---|---:|---|
| 501 | 10 | SQL Foundations | 9001 | Ms. Rahman |
| 502 | 20 | Python Basics | 9002 | Mr. Wani |

Create an ENROLMENTS table for facts about the relationship:

| learner_id (PK, FK) | course_run_id (PK, FK) | grade |
|---:|---:|---:|
| 101 | 501 | 88 |
| 101 | 502 | 92 |
| 102 | 501 | 76 |

The learner's name is stored once in LEARNERS. The grade remains in ENROLMENTS because it depends on the full learner-course-run key.

The COURSE_RUNS_2NF table has a single-column key, course_run_id. A relation whose candidate keys are all single-column keys cannot have a partial dependency on a proper subset of one of those keys. It can still have a transitive dependency, which is why 2NF is not the end of the process.

### A key 2NF rule

If a relation is in 1NF and every candidate key contains only one attribute, it is automatically in 2NF.

The interesting 2NF test is therefore a relation with a composite candidate key. Do not conclude that a whole database is in 2NF just because its primary keys are single columns: check each relation and every candidate key.

## Third Normal Form (3NF)

A relation is in **Third Normal Form** when it is in 2NF and satisfies this formal rule:

For every non-trivial functional dependency X → A, at least one of these conditions must be true:

- X is a superkey; or
- A is a prime attribute, meaning A belongs to at least one candidate key.

A **non-trivial dependency** is one where the attribute on the right is not already included in the determinant on the left.

For most beginner examples, the practical warning sign is a non-key fact being determined by another non-key fact. That is the common transitive-dependency pattern. The formal prime-attribute condition is important, though: the shortcut “every non-key column must depend directly on the primary key” is useful for ordinary designs, but it is not the complete mathematical definition of 3NF.

### Find the transitive dependencies

Look again at COURSE_RUNS_2NF:

| course_run_id | course_id | course_title | instructor_id | instructor_name | instructor_email |
|---:|---:|---|---:|---|---|
| 501 | 10 | SQL Foundations | 9001 | Ms. Rahman | rahman@example.test |
| 502 | 20 | Python Basics | 9002 | Mr. Wani | wani@example.test |

The business rules say:

    course_run_id → course_id
    course_id → course_title

So course title depends on the course run through course_id. The course title really describes a course, not an individual course run.

There is another chain:

    course_run_id → instructor_id
    instructor_id → instructor_name, instructor_email

The instructor's name and email describe an instructor. They should be stored with the instructor record, not copied into every course run.

### Move each fact to its natural home

The 3NF design uses five related tables:

**LEARNERS** stores a learner's identity.

| learner_id (PK) | learner_name | learner_email |
|---:|---|---|
| 101 | Amina Khan | amina@example.test |
| 102 | Bilal Ahmad | bilal@example.test |

**COURSES** stores each course's identity and description.

| course_id (PK) | course_code | course_title |
|---:|---|---|
| 10 | SQL101 | SQL Foundations |
| 20 | PY101 | Python Basics |

**INSTRUCTORS** stores each instructor's details.

| instructor_id (PK) | instructor_name | instructor_email |
|---:|---|---|
| 9001 | Ms. Rahman | rahman@example.test |
| 9002 | Mr. Wani | wani@example.test |

**COURSE_RUNS** records a particular delivery of a course. It references the course and assigned instructor.

| course_run_id (PK) | course_id (FK) | term_code | instructor_id (FK) |
|---:|---:|---|---:|
| 501 | 10 | 2026-T1 | 9001 |
| 502 | 20 | 2026-T1 | 9002 |

**ENROLMENTS** records which learner joined which run and the result of that relationship.

| learner_id (PK, FK) | course_run_id (PK, FK) | grade |
|---:|---:|---:|
| 101 | 501 | 88 |
| 101 | 502 | 92 |
| 102 | 501 | 76 |

Now the dependencies have clear homes:

- learner_id → learner_name, learner_email belongs in LEARNERS.
- course_id → course_code, course_title belongs in COURSES.
- instructor_id → instructor_name, instructor_email belongs in INSTRUCTORS.
- course_run_id → course_id, term_code, instructor_id belongs in COURSE_RUNS.
- (learner_id, course_run_id) → grade belongs in ENROLMENTS.

The foreign keys keep the tables connected. Separating facts does not mean losing the ability to see them together.

![A step-by-step diagram showing a repeating-group learner record converted to 1NF enrolment rows, then a 2NF split into learner, course-run and enrolment tables, and finally a 3NF split into learners, courses, instructors, course runs and enrolments.](./02-normal-forms-decomposition.svg)

### Why this reduces anomalies

Suppose Ms. Rahman changes her email address.

- In the 1NF wide table, the email may appear in every enrolment row for one of her runs.
- In the 2NF design, it may still appear in each course-run row that refers to her.
- In the 3NF design, the email is stored in INSTRUCTORS and changed in one instructor record.

Suppose the centre creates a new course before scheduling a run. The course can be inserted into COURSES without inventing a course run or enrolment.

Suppose the last learner withdraws from a course run. Removing the ENROLMENTS row does not delete the course, instructor or course-run record.

The schema does not automatically make every application correct. You still need suitable primary keys, foreign keys, UNIQUE constraints, NOT NULL rules, checks and application validation. Normalisation gives those rules a clearer structure.

## See the design in PostgreSQL

The following example uses PostgreSQL syntax. It is a teaching script for a fresh practice database. Run the sections in order. The example assumes:

- A learner can enrol in a particular course run only once.
- Each course run is for one course in one term.
- Each course run has one assigned instructor.
- A learner's grade is recorded for that enrolment.
- A course ID and instructor ID identify one current course and instructor record.
- Course codes are unique across courses, and instructor email addresses are unique across instructors.

### Step 1: create a 1NF table

Each row represents one learner's enrolment in one course run. The composite primary key prevents duplicate enrolment rows for the same learner and run.

~~~sql
CREATE TABLE enrolment_flat_1nf (
    learner_id       bigint NOT NULL,
    learner_name     text NOT NULL,
    learner_email    text NOT NULL,
    course_run_id    bigint NOT NULL,
    course_id        bigint NOT NULL,
    course_code      text NOT NULL,
    course_title     text NOT NULL,
    term_code        text NOT NULL,
    instructor_id    bigint NOT NULL,
    instructor_name  text NOT NULL,
    instructor_email text NOT NULL,
    enrolled_on      date NOT NULL,
    grade            numeric(5, 2),
    PRIMARY KEY (learner_id, course_run_id)
);

INSERT INTO enrolment_flat_1nf VALUES
(101, 'Amina Khan', 'amina@example.test',
 501, 10, 'SQL101', 'SQL Foundations', '2026-T1',
 9001, 'Ms. Rahman', 'rahman@example.test',
 DATE '2026-01-12', 88.00),

(101, 'Amina Khan', 'amina@example.test',
 502, 20, 'PY101', 'Python Basics', '2026-T1',
 9002, 'Mr. Wani', 'wani@example.test',
 DATE '2026-01-15', 92.00),

(102, 'Bilal Ahmad', 'bilal@example.test',
 501, 10, 'SQL101', 'SQL Foundations', '2026-T1',
 9001, 'Ms. Rahman', 'rahman@example.test',
 DATE '2026-01-13', 76.00);
~~~

The table is in 1NF: there are no repeating course columns and each row represents one enrolment. But learner, course and instructor descriptions are still repeated.

### Step 2: remove partial dependencies for 2NF

Move learner facts to their own table. Move facts determined by course_run_id into a course-run table. Keep grade and enrolment date in the relationship table.

~~~sql
CREATE TABLE learners_2nf (
    learner_id    bigint PRIMARY KEY,
    learner_name  text NOT NULL,
    learner_email text NOT NULL
);

CREATE TABLE course_runs_2nf (
    course_run_id    bigint PRIMARY KEY,
    course_id        bigint NOT NULL,
    course_code      text NOT NULL,
    course_title     text NOT NULL,
    term_code        text NOT NULL,
    instructor_id    bigint NOT NULL,
    instructor_name  text NOT NULL,
    instructor_email text NOT NULL
);

CREATE TABLE enrolments_2nf (
    learner_id    bigint NOT NULL
        REFERENCES learners_2nf(learner_id),
    course_run_id bigint NOT NULL
        REFERENCES course_runs_2nf(course_run_id),
    enrolled_on   date NOT NULL,
    grade         numeric(5, 2),
    PRIMARY KEY (learner_id, course_run_id),
    CHECK (grade IS NULL OR grade BETWEEN 0 AND 100)
);

INSERT INTO learners_2nf
    (learner_id, learner_name, learner_email)
SELECT DISTINCT learner_id, learner_name, learner_email
FROM enrolment_flat_1nf;

INSERT INTO course_runs_2nf
    (course_run_id, course_id, course_code, course_title,
     term_code, instructor_id, instructor_name, instructor_email)
SELECT DISTINCT course_run_id, course_id, course_code, course_title,
       term_code, instructor_id, instructor_name, instructor_email
FROM enrolment_flat_1nf;

INSERT INTO enrolments_2nf
    (learner_id, course_run_id, enrolled_on, grade)
SELECT learner_id, course_run_id, enrolled_on, grade
FROM enrolment_flat_1nf;
~~~

ENROLMENTS_2NF keeps the composite key because the grade belongs to a learner's particular course-run enrolment. LEARNERS_2NF and COURSE_RUNS_2NF each have a single-column candidate key.

However, COURSE_RUNS_2NF still contains instructor details and course descriptions. Those facts depend on instructor_id and course_id, rather than directly on course_run_id. The design still needs the 3NF step.

### Step 3: remove transitive dependencies for 3NF

Create separate COURSE and INSTRUCTOR tables. COURSE_RUNS keeps their IDs as foreign keys.

~~~sql
CREATE TABLE learners (
    learner_id    bigint PRIMARY KEY,
    learner_name  text NOT NULL,
    learner_email text NOT NULL
);

CREATE TABLE courses (
    course_id    bigint PRIMARY KEY,
    course_code  text NOT NULL UNIQUE,
    course_title text NOT NULL
);

CREATE TABLE instructors (
    instructor_id    bigint PRIMARY KEY,
    instructor_name  text NOT NULL,
    instructor_email text NOT NULL UNIQUE
);

CREATE TABLE course_runs (
    course_run_id bigint PRIMARY KEY,
    course_id     bigint NOT NULL REFERENCES courses(course_id),
    term_code     text NOT NULL,
    instructor_id bigint NOT NULL
        REFERENCES instructors(instructor_id)
);

CREATE TABLE enrolments (
    learner_id    bigint NOT NULL REFERENCES learners(learner_id),
    course_run_id bigint NOT NULL REFERENCES course_runs(course_run_id),
    enrolled_on   date NOT NULL,
    grade         numeric(5, 2),
    PRIMARY KEY (learner_id, course_run_id),
    CHECK (grade IS NULL OR grade BETWEEN 0 AND 100)
);

INSERT INTO learners
SELECT learner_id, learner_name, learner_email
FROM learners_2nf;

INSERT INTO courses
    (course_id, course_code, course_title)
SELECT DISTINCT course_id, course_code, course_title
FROM course_runs_2nf;

INSERT INTO instructors
    (instructor_id, instructor_name, instructor_email)
SELECT DISTINCT instructor_id, instructor_name, instructor_email
FROM course_runs_2nf;

INSERT INTO course_runs
    (course_run_id, course_id, term_code, instructor_id)
SELECT DISTINCT course_run_id, course_id, term_code, instructor_id
FROM course_runs_2nf;

INSERT INTO enrolments
SELECT learner_id, course_run_id, enrolled_on, grade
FROM enrolments_2nf;
~~~

The final query combines the facts for a report:

~~~sql
SELECT
    l.learner_name,
    c.course_code,
    c.course_title,
    r.term_code,
    i.instructor_name,
    e.enrolled_on,
    e.grade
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

This query recreates a useful combined view without storing every description in every enrolment row.

The decomposition in this example is designed around the functional dependencies stated above. In database theory, a decomposition should be checked for a **lossless join**: joining the new tables should reconstruct the original valid facts without losing rows or inventing combinations. The shared key columns and stated dependencies make the joins meaningful here. Arbitrarily splitting a table without checking its keys can create missing or duplicated combinations.

## A second example: shop orders

Imagine a shop stores one row for each product in an order:

| order_id | product_id | order_date | customer_id | customer_name | product_name | quantity | agreed_unit_price |
|---:|---:|---|---:|---|---|---:|---:|
| 9001 | 71 | 2026-02-10 | 301 | Amina Khan | Keyboard | 1 | 2400 |
| 9001 | 72 | 2026-02-10 | 301 | Amina Khan | Mouse | 2 | 650 |
| 9002 | 71 | 2026-02-12 | 302 | Bilal Ahmad | Keyboard | 1 | 2400 |

Assume one product appears at most once in an order, so the key is (order_id, product_id).

Functional dependencies include:

- order_id → order_date, customer_id, customer_name
- product_id → product_name
- (order_id, product_id) → quantity, agreed_unit_price
- customer_id → customer_name

The order date and customer ID depend on only part of the composite key: order_id. Product name depends on only product_id. These are partial dependencies and the table is not in 2NF.

A better design separates:

- CUSTOMERS(customer_id, customer_name)
- ORDERS(order_id, order_date, customer_id)
- PRODUCTS(product_id, product_name)
- ORDER_LINES(order_id, product_id, quantity, agreed_unit_price)

This design also removes the transitive dependency from order_id through customer_id to customer_name.

Notice that **agreed_unit_price** remains in ORDER_LINES. It records the price accepted for that particular purchase. If the shop changes the current product price next month, an old invoice should normally keep its original agreed price. This is an intentional historical snapshot, not an accidental duplicate to remove.

The lesson is not “never repeat values”. The lesson is “store each fact according to what it describes and preserve history when the business requires it”.

## Practical exercise: normalise a training-centre table

A training centre has the following table:

| learner_id | learner_name | run_id | course_id | course_title | instructor_id | instructor_name | grade |
|---:|---|---:|---:|---|---:|---|---:|
| 11 | Amina Khan | 701 | 40 | Data Analysis | 910 | Ms. Bhat | 84 |
| 11 | Amina Khan | 702 | 41 | Python | 911 | Mr. Wani | 91 |
| 12 | Bilal Ahmad | 701 | 40 | Data Analysis | 910 | Ms. Bhat | 73 |
| 13 | Hina Shah | 703 | 40 | Data Analysis | 912 | Dr. Dar | 89 |

Assume the following rules:

- Each run is for exactly one course.
- Each run has exactly one instructor.
- A learner can enrol in each run at most once.
- A course ID identifies one current course title.
- An instructor ID identifies one current instructor name.
- Grade belongs to one learner's enrolment in one run.

Complete these tasks before reading the guidance:

1. Identify the candidate key for the table.
2. Write down the functional dependency from learner_id to learner_name.
3. Write down the functional dependencies from run_id to course_id and instructor_id.
4. Identify the partial dependencies that violate 2NF.
5. Explain why grade depends on the full composite key.
6. Identify the transitive dependencies that remain after the 2NF split.
7. Propose the tables required for a 3NF design.
8. Mark each primary key and foreign key.
9. Explain which table should store a course title and why.
10. Explain why the grade should stay in the enrolment table.

### Answer guidance

The candidate key is (learner_id, run_id), based on the assumptions.

The partial dependencies include:

- learner_id → learner_name
- run_id → course_id, course_title, instructor_id, instructor_name

The grade depends on the whole pair because a learner alone or a run alone does not identify the grade for a particular enrolment.

A 2NF decomposition can begin with:

- LEARNERS(learner_id, learner_name)
- RUNS_2NF(run_id, course_id, course_title, instructor_id, instructor_name)
- ENROLMENTS(learner_id, run_id, grade)

The remaining transitive dependencies are:

- run_id → course_id → course_title
- run_id → instructor_id → instructor_name

The final 3NF tables are:

- LEARNERS(learner_id PK, learner_name)
- COURSES(course_id PK, course_title)
- INSTRUCTORS(instructor_id PK, instructor_name)
- RUNS(run_id PK, course_id FK, instructor_id FK)
- ENROLMENTS(learner_id PK/FK, run_id PK/FK, grade)

This is one valid design for the rules given. If a run can have several instructors, if learners can repeat an enrolment, or if course titles need historical versions, the keys and tables must change to represent those requirements.

## Common mistakes

- **Thinking 1NF removes all redundancy.** 1NF removes repeating groups and organises values; it does not remove all partial or transitive dependencies.
- **Treating every text value with spaces as non-atomic.** Atomicity depends on the intended meaning and use of the attribute, not on punctuation alone.
- **Believing every table must have a composite key to need normalisation.** A single-key table can still contain transitive dependencies and violate 3NF.
- **Testing 2NF against only the chosen primary key.** The formal definition considers every candidate key.
- **Moving grade into LEARNERS.** A learner can receive different grades in different course runs. Grade describes the enrolment, not the learner alone.
- **Moving course title into ENROLMENTS.** A title describes a course, not a particular learner's enrolment.
- **Assuming the word “transitive” means any two columns are connected.** Use actual functional dependencies and business rules to identify the chain.
- **Using the beginner shorthand as the complete 3NF definition.** The formal test includes the prime-attribute condition.
- **Splitting tables without keys or foreign keys.** The new tables must still represent the original relationships.
- **Deleting historical values that should be preserved.** An invoice's agreed unit price may intentionally differ from today's product price.
- **Assuming normalisation alone guarantees data quality.** Constraints, validation and correct application behaviour are still required.
- **Assuming more tables always means a better database.** Design tables from the facts, keys and business rules.

## Summary

Normalisation provides formal tests for relational table design.

1NF removes repeating groups and puts one value from the intended domain in each row-column position. 2NF requires 1NF and removes partial dependencies of non-prime attributes on a proper subset of any candidate key. It matters most when a candidate key is composite. 3NF requires 2NF and, for each non-trivial functional dependency, requires the determinant to be a superkey or the dependent attribute to be prime.

In the training-centre example, learner facts belong in LEARNERS, course descriptions in COURSES, instructor details in INSTRUCTORS, delivery information in COURSE_RUNS and enrolment facts in ENROLMENTS. Primary and foreign keys preserve the connections between these tables. A query can join them when a report needs the combined information.

Remember the three dependency patterns:

- Full dependency: the whole candidate key is needed.
- Partial dependency: part of a composite candidate key determines a non-prime attribute.
- Transitive dependency: a key determines another fact through a separate non-key determinant.

Finally, do not remove every repeated value blindly. Repeated foreign keys connect related records, and historical snapshots such as an agreed invoice price may need to remain unchanged.

In the next lesson, you will examine **Denormalisation, Deliberately**: when a team may choose to duplicate or pre-compute data for performance, and how to record the trade-offs safely.

## Key terminology

- **Atomic value:** One value from the intended domain in a row-column position.
- **Candidate key:** A minimal set of attributes that uniquely identifies a row.
- **Superkey:** Any set of attributes that uniquely identifies a row.
- **Prime attribute:** An attribute that belongs to at least one candidate key.
- **Non-prime attribute:** An attribute that belongs to no candidate key.
- **Functional dependency:** A rule stating that one set of attributes determines another set.
- **Determinant:** The left side of a functional dependency.
- **Full functional dependency:** A dependency on the whole candidate key, not just part of it.
- **Partial dependency:** A dependency of a non-prime attribute on a proper subset of a candidate key.
- **Transitive dependency:** An indirect dependency in which a key determines an attribute that determines another attribute.
- **First Normal Form (1NF):** A relation has no repeating groups and one value from the intended domain at each row-column position.
- **Second Normal Form (2NF):** A relation is in 1NF and every non-prime attribute is fully dependent on every candidate key.
- **Third Normal Form (3NF):** A relation is in 2NF and every non-trivial functional dependency has a superkey determinant or a prime attribute on the right.
- **Decomposition:** Splitting a relation into smaller relations while preserving the required information and relationships.
- **Lossless join:** A decomposition whose valid relations can be joined to reconstruct the original information without losing or inventing rows.
- **Historical snapshot:** A value deliberately stored to preserve what was true at a particular time.

## Knowledge assessment

1. What problem does normalisation help solve?
2. What does the notation X → Y mean?
3. What is a determinant?
4. What is the difference between a candidate key and a superkey?
5. Define a prime attribute.
6. What is a repeating group? Give one example.
7. Why is a learner row with course_1, course_2 and course_3 columns a poor way to represent enrolments?
8. Explain why a full name containing a space is not automatically non-atomic.
9. State the two requirements for 2NF.
10. Why is a relation with only single-attribute candidate keys automatically in 2NF if it is already in 1NF?
11. In an enrolment table with key (learner_id, course_run_id), why does learner_name create a partial dependency?
12. Why does grade remain in the ENROLMENTS table?
13. Explain the transitive dependency course_run_id → instructor_id → instructor_name.
14. State the formal 3NF condition for a non-trivial functional dependency.
15. Why might an agreed order-line price be preserved even when the current product price changes?

## Further reading

1. Aalto University OpenCS — Normalization: From Anomalies to Normal Forms: https://opencs.aalto.fi/en/courses/databases/part-8/4-normalization
2. Ontario Tech University — Third Normal Form, Database Systems: https://csci3030u.science.ontariotechu.ca/chapter_3/chapter_3_section_5.html
3. Rensselaer Polytechnic Institute — Database Systems normalization notes: https://www.cs.rpi.edu/~sibel/csci4380/fall2023/course_notes/normalization.html
4. University of Cape Town — Data Normalisation: https://www.cs.uct.ac.za/mit_notes/database/htmls/chp08.html
5. Adrienne Watt — Database Design, Chapter 12: Normalization: https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/
6. Garcia-Molina, Ullman and Widom — Database Systems: The Complete Book, section on third normal form.
