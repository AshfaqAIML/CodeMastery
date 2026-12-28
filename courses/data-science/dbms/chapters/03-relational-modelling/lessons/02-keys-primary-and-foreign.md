---
lesson_id: DBMS-CH03-L02
title: "Keys: Primary and Foreign"
chapter_id: DBMS-CH03
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 50
order: 2
tags: [dbms, relational-modelling, primary-key, foreign-key, constraints, referential-integrity]
---

# Keys: Primary and Foreign

## Why this matters

In the previous lesson, you identified the main things a training centre needs to remember: learners, courses, instructors and enrolments. You also saw that an enrolment is a particular event: one learner joining one course on a particular occasion.

Now imagine that the centre has 800 learners. Two learners may both be named Amina Khan. One learner may change their phone number. A course may be renamed. How can the database tell exactly which learner or course a row represents, even when descriptive details change or are shared?

A database needs dependable identifiers. It also needs a safe way to connect a row in one table to the correct row in another. These jobs are performed by **keys**.

Think of a library. A book title is not a dependable way to identify one physical copy: the library may own several copies of the same title. A unique barcode identifies one copy. A borrowing slip can record that barcode together with the member number. The barcode identifies the copy; the member number connects the slip to the member's record.

In a relational database, a **primary key** identifies a row in its own table. A **foreign key** connects a row to a key in another table. Together, they help the database keep related information accurate.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a key does and why a table needs a dependable row identifier.
- Identify candidate keys and choose a suitable primary key.
- Distinguish natural keys from surrogate keys.
- Explain primary-key rules: uniqueness and no missing values.
- Use a foreign key to connect a child table to a parent table.
- Explain referential integrity and the purpose of foreign-key constraints.
- Recognise composite primary keys and composite foreign keys.
- Choose an appropriate response when a referenced row is updated or deleted.
- Write and read SQL table definitions containing primary and foreign keys.

## Prerequisites

You should understand the previous lesson's ideas of entities, attributes and relationships. You should also be able to read a basic table and recognise a column and a row.

You do not need to know how to draw a formal entity-relationship diagram yet. That is the next lesson.

## What is a key?

A **key** is one or more columns whose values help identify a row or connect it to another row.

Imagine a classroom register. If you use only a student's first name, you may find several students called Amina. Add a surname and you may still find two people with the same full name. A school-issued student number is a more reliable identifier.

The important question is not, "Which value looks like a name?" It is, "Which value, or combination of values, identifies the exact row under the rules of this organisation?"

A key can be one column or a group of columns. A key made from more than one column is called a **composite key**.

## Candidate keys: possible identifiers

Before choosing a primary key, a designer may identify one or more **candidate keys**. A candidate key is a minimal column, or minimal group of columns, that can identify each row uniquely.

For example, imagine a learner table:

| learner_id | registration_no | email | full_name |
|---:|---|---|---|
| 101 | TR-2026-001 | amina@example.test | Amina Khan |
| 102 | TR-2026-002 | bilal@example.test | Amina Khan |
| 103 | TR-2026-003 | hina@example.test | Hina Shah |

Suppose the centre's rules say that every learner receives a unique registration number and each learner must use a unique email address. Then learner_id, registration_no and email could each identify a learner. They are possible candidate keys, subject to the centre actually enforcing those rules.

The full name is not a candidate key because two learners can have the same name.

A candidate key should be:

- **Unique:** no two rows can have the same key value or key combination.
- **Minimal:** it contains no unnecessary column. If registration_no alone is unique, registration_no plus full_name is not a minimal candidate key.
- **Stable enough for the purpose:** the organisation should not expect it to change frequently.

The designer chooses one candidate key as the table's primary key. Other candidate keys can still be protected with UNIQUE constraints.

## The primary key

A **primary key (PK)** is the selected key that identifies each row in a table.

Think of it as the official reference number printed on a document. The document may also contain a person's name, address and phone number, but the reference number gives staff a dependable way to point to one particular record.

A primary key has two essential rules:

1. **Unique:** each row must have a different primary-key value.
2. **Not null:** every row must have a primary-key value. It cannot be missing.

A table can have only one primary-key constraint. However, that one key may contain multiple columns. A table can also have other unique constraints.

In PostgreSQL, declaring a primary key automatically creates a unique B-tree index for its column or columns and makes those columns NOT NULL. The index helps the database find rows efficiently; the constraint also protects correctness. [1]

### A primary key is not necessarily a person's name

Look at these possible identifiers:

| Possible identifier | Suitable as a primary key? | Reason |
|---|---|---|
| Full name | Usually no | Different people can share it. |
| Phone number | Usually no | It can change or be shared. |
| Email address | Sometimes a candidate key | It may be unique today, but people can change email addresses or share an address. |
| Registration number | Often suitable | It can be unique and stable if the organisation guarantees that rule. |
| Generated learner ID | Often suitable | It is designed to identify one learner and does not depend on personal details. |

The final choice depends on the system's real rules. Do not assume an email address or phone number is unique just because a small example contains no duplicates.

## Natural keys and surrogate keys

There are two common ways to create identifiers.

A **natural key** uses a value that already has meaning in the real world or the organisation. Examples include an official registration code, an ISBN for a book edition, or a country code. It is meaningful outside the database.

A **surrogate key** is an identifier created mainly for the database. It has no business meaning. Examples include a generated integer such as 101 or a UUID.

| Natural key | Surrogate key |
|---|---|
| Comes from a business or real-world rule. | Created to identify a database record. |
| Can be meaningful to staff or users. | Usually has no meaning beyond identification. |
| May change when the real-world value changes. | Can remain stable when descriptive details change. |
| Must still be unique and dependable. | Must still be unique and protected by a constraint. |

For the training-centre database, a generated learner_id is a sensible example of a surrogate key. A registration number can remain a separate UNIQUE column so the centre can still search by it.

A surrogate key does not automatically make a bad design good. The database still needs the actual business rules. For example, adding learner_id does not make it acceptable to register the same person twice when the centre's rules prohibit duplicate registrations.

### Generating identifiers

Many DBMS products can generate identifiers automatically. The following PostgreSQL column uses an identity definition:

~~~sql
learner_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY
~~~

The DBMS supplies the value when a row is inserted. You do not have to manually invent the next number.

A UUID is another option. It is a longer identifier designed to be generated with a very low chance of collision, including across separate systems. UUIDs can be useful when records are created in several places before they are combined. They are not automatically better than generated integers; choose based on the application's needs.

## The foreign key

A **foreign key (FK)** is a column, or group of columns, in one table whose values must match an allowed key in a related table.

Imagine a borrowing slip that contains a member number. The slip does not repeat the member's complete name, address and phone number. It stores the member number so the library can refer to the member's main record.

In database language:

- The table being referred to is commonly called the **parent table**.
- The table holding the reference is commonly called the **child table**.
- The foreign-key constraint is declared on the child table.
- The referenced columns in the parent table must form an eligible referenced key, normally a primary key or a unique key.

A foreign key helps prevent a child row from pointing to a parent row that does not exist. This protection is called **referential integrity**: references between related tables remain valid.

### A small example

Suppose a training centre has these two tables:

**Learners**

| learner_id (PK) | full_name |
|---:|---|
| 101 | Amina Khan |
| 102 | Bilal Ahmad |

**Enrolments**

| enrolment_id (PK) | learner_id (FK) | course |
|---:|---:|---|
| 5001 | 101 | SQL Foundations |
| 5002 | 102 | Python Basics |
| 5003 | 101 | Python Basics |

The learner_id value in Enrolments refers to learner_id in Learners.

Notice that learner 101 appears more than once in Enrolments. That is correct: one learner can have several enrolment records. A foreign key does not mean that a parent value can appear only once in the child table.

Now suppose someone attempts to insert an enrolment with learner_id 999. If no learner with ID 999 exists, the foreign-key constraint rejects the row. The database does not silently create a learner or guess which person was intended.

![Primary keys identify rows in their own tables; foreign keys in the child table point to the referenced parent keys. The course offering example also shows a composite key and matching composite foreign key.](./02-primary-foreign-keys.svg)

## Work through the training-centre model

Return to the requirements from Lesson 1:

- The centre stores learners and their contact information.
- It stores courses and their details.
- It runs courses in particular terms.
- It records each learner's enrolment, including the date and status.

We will choose keys one table at a time.

### Step 1: Give each learner a dependable identifier

A learner's name is descriptive information, not a reliable unique key. A phone number can change. We will use a generated learner_id as the primary key.

The registration number can be protected with a UNIQUE constraint because the centre's rule says it must not be reused.

### Step 2: Give each course a dependable identifier

A course title can change, and two courses may have similar titles. We will use course_id as the primary key. The centre's course_code will be unique as a separate business identifier.

### Step 3: Decide what identifies a course offering

A course can run in more than one term. The same course may be offered in 2026-A and again in 2026-B.

For this example, a course offering is identified by the combination of course_id and term_code. Neither column alone is enough: the same course can run in many terms, and a term contains many courses.

Therefore, the two columns together form a composite primary key for CourseRuns.

### Step 4: Connect each enrolment to the correct learner and course offering

An enrolment is its own event and may need a separate history. We will give it an enrolment_id primary key.

It also stores:
- learner_id, which references Learners.
- course_id and term_code together, which reference the exact CourseRuns record.

The two columns in the second reference must be used together because they identify one specific course offering. This is a **composite foreign key**.

### Step 5: Add the rules in SQL

The following example is written for PostgreSQL. Run it in a new practice database or schema. It creates four tables and inserts sample data.

~~~sql
CREATE TABLE learners (
    learner_id bigint GENERATED ALWAYS AS IDENTITY,
    registration_no text NOT NULL,
    full_name text NOT NULL,
    email text NOT NULL,

    CONSTRAINT pk_learners PRIMARY KEY (learner_id),
    CONSTRAINT uq_learners_registration UNIQUE (registration_no),
    CONSTRAINT uq_learners_email UNIQUE (email)
);

CREATE TABLE courses (
    course_id bigint GENERATED ALWAYS AS IDENTITY,
    course_code text NOT NULL,
    title text NOT NULL,

    CONSTRAINT pk_courses PRIMARY KEY (course_id),
    CONSTRAINT uq_courses_code UNIQUE (course_code)
);

CREATE TABLE course_runs (
    course_id bigint NOT NULL,
    term_code text NOT NULL,
    instructor_name text NOT NULL,

    CONSTRAINT pk_course_runs
        PRIMARY KEY (course_id, term_code),

    CONSTRAINT fk_course_runs_course
        FOREIGN KEY (course_id)
        REFERENCES courses (course_id)
        ON DELETE RESTRICT
);

CREATE TABLE enrolments (
    enrolment_id bigint GENERATED ALWAYS AS IDENTITY,
    learner_id bigint NOT NULL,
    course_id bigint NOT NULL,
    term_code text NOT NULL,
    enrolled_on date NOT NULL,
    status text NOT NULL,

    CONSTRAINT pk_enrolments PRIMARY KEY (enrolment_id),

    CONSTRAINT fk_enrolments_learner
        FOREIGN KEY (learner_id)
        REFERENCES learners (learner_id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_enrolments_course_run
        FOREIGN KEY (course_id, term_code)
        REFERENCES course_runs (course_id, term_code)
        ON DELETE RESTRICT,

    CONSTRAINT ck_enrolments_status
        CHECK (status IN ('enrolled', 'completed', 'withdrawn'))
);

INSERT INTO learners (registration_no, full_name, email)
VALUES
    ('TR-2026-001', 'Amina Khan', 'amina@example.test'),
    ('TR-2026-002', 'Bilal Ahmad', 'bilal@example.test');

INSERT INTO courses (course_code, title)
VALUES
    ('SQL-101', 'SQL Foundations'),
    ('PY-101', 'Python Basics');

INSERT INTO course_runs (course_id, term_code, instructor_name)
VALUES
    (1, '2026-A', 'Ms. Sara'),
    (2, '2026-A', 'Mr. Imran'),
    (1, '2026-B', 'Ms. Sara');

INSERT INTO enrolments
    (learner_id, course_id, term_code, enrolled_on, status)
VALUES
    (1, 1, '2026-A', DATE '2026-01-10', 'enrolled'),
    (2, 2, '2026-A', DATE '2026-01-11', 'enrolled'),
    (1, 2, '2026-A', DATE '2026-01-12', 'enrolled'),
    (1, 1, '2026-B', DATE '2026-06-08', 'enrolled');

SELECT
    e.enrolment_id,
    l.full_name,
    c.title,
    r.term_code,
    e.enrolled_on,
    e.status
FROM enrolments AS e
JOIN learners AS l
    ON l.learner_id = e.learner_id
JOIN course_runs AS r
    ON r.course_id = e.course_id
   AND r.term_code = e.term_code
JOIN courses AS c
    ON c.course_id = r.course_id
ORDER BY e.enrolment_id;
~~~

The result contains four enrolments. Amina appears three times because she has three enrolment events. The keys let the database connect each event to the correct learner and course offering.

The example deliberately uses RESTRICT for deletion. This means that a learner or course offering cannot be deleted while enrolment rows still refer to it. A real training centre may need to preserve enrolment and payment history, so automatically deleting those records would be dangerous.

The sample uses identity values that PostgreSQL will normally generate as 1, 2 and so on in a fresh database. In a database that already contains rows, do not assume the next generated value will be a particular number. In real work, obtain generated IDs from the database rather than hard-coding them.

## What happens when a referenced row changes or is deleted?

A foreign key does more than check inserts. It also protects references when someone tries to update or delete a parent row.

Imagine a learner has enrolment records. What should happen if an administrator tries to delete that learner?

The answer depends on the business rule. SQL provides referential actions to express the intended behaviour.

| Action | Meaning | Possible use |
|---|---|---|
| RESTRICT | Reject the parent change while dependent child rows exist. | Preserve important enrolment or order history. |
| NO ACTION | Require the foreign-key rule to be satisfied when the constraint is checked. It is the default in PostgreSQL. | Keep the ordinary protection unless a carefully designed transaction resolves the reference. |
| CASCADE | Propagate the parent deletion or key update to matching child rows. | Remove dependent rows that have no independent meaning, such as temporary detail rows. |
| SET NULL | Keep the child row but clear its foreign-key value. | A relationship is optional and the child row remains meaningful without it. |

The child foreign-key column must allow NULL for SET NULL to work. If the relationship is mandatory and the column is declared NOT NULL, SET NULL is not an appropriate action.

PostgreSQL distinguishes RESTRICT from NO ACTION when checking can be deferred: RESTRICT prevents the operation immediately, while NO ACTION checks that the constraint is satisfied at its check time. For a beginner, the safe habit is to choose deliberately and test the behaviour rather than treating the words as interchangeable. [1]

Do not select CASCADE merely because it makes a failed DELETE succeed. Deleting a learner should not automatically erase financial or academic records unless the business explicitly requires that outcome. Cascading deletion can remove many rows, so it deserves careful review.

MySQL's InnoDB engine supports RESTRICT, CASCADE, SET NULL and NO ACTION; in InnoDB, NO ACTION is treated as RESTRICT. SET DEFAULT is not supported by InnoDB. Product details differ, so check the documentation for the database you use. [2]

## Composite keys and composite foreign keys

A **composite primary key** uses more than one column to identify one row.

Think about a timetable. A room number alone does not identify one class session, because the room is used repeatedly. A date alone does not identify one session either. The combination of room number and session start time may identify a scheduled session, assuming the business rules guarantee that pair is unique.

The CourseRuns table used this idea:

| course_id | term_code | instructor_name |
|---:|---|---|
| 1 | 2026-A | Ms. Sara |
| 1 | 2026-B | Ms. Sara |
| 2 | 2026-A | Mr. Imran |

The primary key is (course_id, term_code). The course can repeat across terms, so course_id alone is not unique in this table.

A **composite foreign key** is a group of child columns that points to a matching group of parent columns. In our Enrolments table, (course_id, term_code) must match both columns of one CourseRuns primary key.

Important rules:

- The number of columns in the child reference must match the number of columns in the referenced key.
- The columns must be listed in the corresponding order.
- Their data types must be compatible.
- The referenced combination must be protected by a suitable key constraint, such as a primary key or unique constraint in PostgreSQL.
- If the relationship is mandatory, mark all its required foreign-key columns NOT NULL.

A composite key is not automatically better or worse than a single-column key. Use it when the combination represents the real uniqueness rule. Use a surrogate identifier when a separate stable row identity is useful, while keeping the business uniqueness rule in a UNIQUE constraint.

## Primary key versus UNIQUE constraint

These rules are related, but they have different purposes.

| Primary key | UNIQUE constraint |
|---|---|
| Names the table's main row identifier. | Protects another value or combination from duplicates. |
| Cannot contain NULL values. | NULL handling depends on the DBMS and the constraint definition. |
| Only one primary-key constraint per table. | A table can have multiple unique constraints. |
| Common default target for foreign keys. | Can also be referenced by a foreign key when the DBMS permits it and it qualifies as the referenced key. |

In our example, learner_id is the primary key. registration_no and email are additional unique values. They help prevent duplicate registrations or shared email values under the centre's stated rules, but learner_id remains the main row identifier.

Do not confuse a UNIQUE constraint with a foreign key. UNIQUE prevents repeated values in the constrained table. A foreign key checks that a reference matches an allowed key in another table.

## Can a foreign key contain NULL?

It can, unless the column is declared NOT NULL. A NULL foreign-key value represents the absence of a reference, not a reference to a row whose identifier is zero or whose name is blank.

For example, if a learner may be registered before being assigned a course, the course reference might be optional for a short period. The column could allow NULL and later receive a valid course identifier.

If every enrolment must belong to a learner and a course offering, the relevant foreign-key columns should be NOT NULL, as they are in our example.

Do not use zero, an empty string or a made-up identifier to mean "not yet known". Use NULL for missing optional information and define the business rule clearly.

## A second example: an online order

An online shop might have:

- Customers, each identified by customer_id.
- Products, each identified by product_id.
- Orders, each identified by order_id.
- OrderItems, containing the products and quantities included in each order.

Orders can contain a customer_id foreign key. OrderItems can contain an order_id foreign key and a product_id foreign key. The exact table design depends on whether the shop must preserve product descriptions and prices as they were at the time of purchase.

This example reinforces a key idea: foreign keys connect records; they do not mean that every detail from the parent table should be copied into the child table. The child stores the reference and its own facts.

## Practical exercise: keys for a community library

Use the library model from Lesson 1:

- Members have names, phone numbers and joining dates.
- Book titles have titles and publication years.
- Each physical book copy belongs to one branch.
- Members borrow copies.
- Each borrowing has a borrowed date, due date and returned date.

Before reading the answer guidance, complete these tasks:

1. Propose a primary key for Members and explain why the member's name is not a good choice.
2. Propose a primary key for BookTitles.
3. Explain why a physical copy needs an identifier separate from the title's identifier.
4. Identify which table should store a foreign key to Members and which table should store a reference to a physical copy.
5. Suggest a key for a BookCopies table if the library uses a generated copy_id.
6. Give one example of a composite key that could make sense in this model.
7. Choose a sensible deletion action for a member who has old borrowing records. Explain your choice.
8. Write one sentence explaining referential integrity to the library manager.

### Extension

A library's branches each have a branch_code. Every physical copy has a shelf label that is unique only within its branch. What combination could identify a copy if the library does not use a generated copy_id? What would happen if the copy moved to another branch?

## Answer guidance

One reasonable design is:

| Table | Possible primary key | Example foreign keys |
|---|---|---|
| Members | member_id | None required for this simplified model |
| BookTitles | book_title_id | None required for this simplified model |
| Branches | branch_id | None required for this simplified model |
| BookCopies | copy_id | book_title_id, branch_id |
| Borrowings | borrowing_id | member_id, copy_id |

The member's name is not a suitable primary key because two members can share the same name, and a member's name can change.

A physical copy needs its own identity because a library can own several copies of one title. Each copy may be stored in a different branch or borrowed at a different time.

Borrowings should contain member_id and copy_id foreign keys because each borrowing event belongs to a member and concerns a particular physical copy. The borrowing dates belong to the borrowing event itself.

A composite primary key for a branch-local shelf label could be (branch_id, shelf_label), provided the library guarantees that each shelf label is unique within one branch. If a book copy moves to another branch, branch_id changes. A generated copy_id can be more stable because it identifies the physical copy even when its location changes.

For old borrowing records, RESTRICT or a soft-delete/archive policy is generally safer than CASCADE. A library usually needs its history for overdue checks, disputes and reporting. The exact policy belongs to the organisation.

A beginner-friendly explanation of referential integrity is: "The database checks that every borrowing points to a member and a real copy that the library knows about."

Other designs may also be valid. State the business rule that makes your chosen key unique.

## Common mistakes

- **Using a name as a primary key.** Names are descriptive facts and may be duplicated or changed.
- **Assuming email or phone is always unique.** Enforce the rule only when the organisation can guarantee it.
- **Thinking a foreign key must be unique in the child table.** Many enrolments can refer to the same learner.
- **Creating a foreign key without a referenced key.** The parent columns must have a suitable key constraint.
- **Mixing up the parent and child.** The foreign key is stored on the table that holds the reference.
- **Using only part of a composite key.** If the parent row is identified by two columns, the reference must include both.
- **Forgetting NOT NULL.** A foreign key can be optional unless the child column is explicitly required.
- **Choosing CASCADE without considering history.** Cascading actions can delete important dependent records.
- **Thinking a generated ID replaces business rules.** A surrogate key does not prevent duplicate registrations unless an additional constraint expresses that rule.
- **Assuming an ID will always be 1, 2, 3 without gaps.** Generated identifiers are not a promise of gap-free numbering.
- **Changing primary keys casually.** Stable identifiers reduce the work and risk involved in maintaining references.

## Summary

A key identifies a row or connects it to another row. A candidate key is a minimal, unique identifier that could be selected for a table. The primary key is the chosen main identifier. It must be unique and cannot be NULL.

A natural key comes from a real-world or business rule. A surrogate key is created mainly to identify a database record. Both can be useful, and either must be protected by constraints.

A foreign key is stored in a child table and points to an eligible key in a parent table. It helps maintain referential integrity by preventing invalid references. A key may use one column or several columns; when several columns work together, the key is composite.

Delete and update actions such as RESTRICT, NO ACTION, CASCADE and SET NULL express what should happen when a referenced row changes. These are business-design decisions, not buttons to choose without thought.

In the next lesson, you will learn how to read and draw entity-relationship diagrams so that other people can understand the entities, keys and connections in a proposed design.

## Key terminology

- **Key:** One or more columns used to identify a row or connect it to another row.
- **Candidate key:** A minimal set of columns that can uniquely identify a row.
- **Primary key (PK):** The selected main identifier for rows in a table.
- **Foreign key (FK):** A column or group of columns that references a key in another table.
- **Natural key:** An identifier that comes from a business or real-world rule.
- **Surrogate key:** An identifier created mainly for use within the database.
- **Composite key:** A key made from more than one column.
- **Composite foreign key:** A group of foreign-key columns that references a matching group of columns in another table.
- **Parent table:** The table containing the referenced key.
- **Child table:** The table containing the foreign-key reference.
- **Referential integrity:** The correctness of references between related tables.
- **Constraint:** A rule that the DBMS checks when data is inserted or changed.
- **UNIQUE constraint:** A rule that prevents duplicate values or duplicate combinations in the constrained columns.
- **NOT NULL:** A rule that prevents a column from being left without a value.
- **Identity column:** A column whose value is generated by the database according to its identity rules.
- **Referential action:** The behaviour chosen for a referenced row when it is updated or deleted.

## Knowledge assessment

1. What problem does a primary key solve?
2. State the two essential rules a primary key must satisfy.
3. Why is a learner's full name usually a poor primary key?
4. What is the difference between a natural key and a surrogate key?
5. What is a candidate key? Why should it be minimal?
6. What does a foreign-key constraint protect?
7. Which table normally contains a foreign key: the parent table or the child table?
8. Can several child rows refer to the same parent row? Explain with the training-centre example.
9. What is a composite primary key? Give an example from this lesson.
10. What is a composite foreign key, and why does it need all columns of the referenced key?
11. What is the difference between a primary key and a UNIQUE constraint?
12. Why might RESTRICT be safer than CASCADE for enrolment or borrowing history?
13. When is SET NULL appropriate, and what must be true of the foreign-key column?
14. Explain referential integrity to someone who has never used a database.

## Further reading

1. PostgreSQL Documentation — Constraints, including NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY and referential actions: https://www.postgresql.org/docs/current/ddl-constraints.html
2. MySQL 8.4 Reference Manual — Foreign Key Constraints: https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html
3. MySQL 8.4 Reference Manual — CREATE TABLE and primary-key behaviour: https://dev.mysql.com/doc/refman/8.4/en/create-table.html
4. Silberschatz, Korth and Sudarshan, *Database System Concepts* — relational model and integrity constraints.
