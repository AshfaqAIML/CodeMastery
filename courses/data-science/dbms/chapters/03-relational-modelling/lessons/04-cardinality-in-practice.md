---
lesson_id: DBMS-CH03-L04
title: "Cardinality in Practice"
chapter_id: DBMS-CH03
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 60
order: 4
tags: [dbms, relational-modelling, cardinality, optionality, one-to-one, one-to-many, many-to-many, junction-table]
---

# Cardinality in Practice

## Why this matters

Imagine a training centre with learners, courses and enrolments. You already know how to identify those entities, choose keys, and draw them in an ER diagram.

But a diagram that only says "Learner is related to Course" leaves important questions unanswered:

- Can one learner join several courses?
- Can one course have several learners?
- Must every learner be enrolled in a course immediately?
- Can a course exist before anyone joins it?

These are not small details. They determine how the database should be structured.

**Cardinality** describes how many instances of one entity can be related to an instance of another entity. **Optionality** describes whether that relationship is allowed to be absent or is required.

Think of a family event invitation. One person may receive several invitations. Each invitation is addressed to one person. A person may have no invitations yet, but every invitation must name a recipient. The relationship has a maximum and a minimum at each end.

In the previous lesson, you learned to draw ER diagrams. Now you will decide what the relationship lines should mean and how to implement those rules with primary keys, foreign keys, unique constraints and junction tables.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain cardinality and optionality in plain language.
- Distinguish maximum cardinality from minimum participation.
- Read a relationship in both directions.
- Identify one-to-one, one-to-many and many-to-many relationships.
- Translate business rules into minimum-and-maximum pairs.
- Implement one-to-one relationships using a unique foreign key.
- Implement one-to-many relationships using a foreign key on the many side.
- Implement many-to-many relationships using a junction or associative table.
- Decide when a junction table needs its own identifier or a composite key.
- Recognise what ordinary SQL constraints can and cannot enforce about participation.
- Review a relationship design against real business rules.

## Prerequisites

You should understand:

- Entities and relationships from Lesson 1.
- Primary keys, foreign keys and unique constraints from Lesson 2.
- ER diagrams and Crow's Foot notation from Lesson 3.

This lesson uses PostgreSQL for its SQL examples. The underlying relational design ideas also apply to other relational database systems, although exact SQL syntax can vary.

## Cardinality and optionality: two different questions

A relationship has two important dimensions at each end.

### Maximum cardinality: how many at most?

The maximum tells you how many related instances are permitted.

For the relationship between CUSTOMER and ORDER:

- One customer may place many orders.
- Each order belongs to one customer.

The maximum at the customer end is many orders. The maximum at the order end is one customer.

### Minimum participation: must the relationship exist?

The minimum tells you whether a related instance is required.

For the same relationship:

- A customer may exist before placing an order. The minimum number of orders for a customer is zero.
- An order cannot be saved as a valid business order without a customer. The minimum number of customers for an order is one.

The relationship can therefore be described as:

- A customer has zero or many orders.
- Each order belongs to exactly one customer.

Both statements are important. If you only say "one-to-many", you have not yet explained whether a customer is allowed to have no orders or whether an order may exist without a customer.

## The minimum-and-maximum method

A useful way to write a relationship is as a pair:

**minimum .. maximum**

For an introductory relational model, the common pairs are:

| Pair | Meaning | Everyday wording |
|---|---|---|
| 0..1 | Zero or one | May have one, but does not have to. |
| 1..1 | Exactly one | Must have one and cannot have more. |
| 0..\* | Zero or many | May have none, one or many. |
| 1..\* | One or many | Must have at least one; more are allowed. |

The asterisk means "many". Some diagram tools use a Crow's Foot symbol instead.

Examples:

- An account may have zero or one profile: 0..1.
- Every profile must belong to exactly one account: 1..1.
- A customer may place zero or many orders: 0..\*.
- Every order must belong to exactly one customer: 1..1.
- An order must contain one or many order lines: 1..\*.
- A product may appear in zero or many order lines: 0..\*.

These pairs are read from the perspective of one instance at the opposite end. Write the rule in words before drawing the symbols.

## Read every relationship in both directions

This is the most useful habit in cardinality work.

Suppose a written requirement says:

> Each delivery is prepared by one employee.

That statement tells us how many employees are associated with one delivery. It does not tell us how many deliveries one employee may prepare.

Ask the reverse question:

> Can one employee prepare several deliveries?

If yes, the relationship is one-to-many from Employee to Delivery, not one-to-one.

Use this four-step check:

1. Pick one instance from the first entity.
2. Ask how many instances of the second entity may be linked to it.
3. Reverse the question: pick one instance from the second entity.
4. Ask how many instances of the first entity may be linked to it.

Then ask whether zero is allowed or whether at least one is required at each end.

The Edinburgh Napier University modelling notes use this two-direction check to show why a relationship that appears one-to-one in one sentence can actually be one-to-many when the reverse direction is considered. [1]

## One-to-one relationships (1:1)

A **one-to-one relationship** means that one instance of Entity A can be associated with at most one instance of Entity B, and one instance of Entity B can be associated with at most one instance of Entity A.

Think of an employee and a staff access card in a system where each active employee has at most one current card and each card is assigned to at most one employee.

A second example is an account and its optional settings profile:

- An account may have zero or one settings profile.
- Each settings profile belongs to exactly one account.

The relationship is one-to-one at the maximum. Its minimums are different at the two ends: the account's profile is optional, while a profile must belong to an account.

### How to implement one-to-one

A foreign key by itself does not make a relationship one-to-one. Without a uniqueness rule, many child rows could refer to the same parent.

For the optional Account-to-AccountProfile example, define the account identifier as both the primary key and a foreign key in AccountProfile:

~~~sql
CREATE TABLE accounts (
    account_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    account_name text NOT NULL
);

CREATE TABLE account_profiles (
    account_id bigint PRIMARY KEY
        REFERENCES accounts(account_id),
    display_name text,
    preferred_language text
);
~~~

Why does this work?

- AccountProfile.account_id is a primary key, so it cannot repeat.
- The same column is a foreign key, so it must refer to an existing account.
- Because the column is the primary key, it cannot be NULL.
- An account can have no profile row, or one profile row. It cannot have two profile rows.

This design enforces **zero or one profile per account**, and **exactly one account per profile**.

A separate profile_id could also be used as the primary key, but account_id would still need a UNIQUE constraint to prevent two profiles from pointing to the same account.

### Important limitation

The SQL above does not force every account to have a profile. A foreign key on the child table ensures that every profile refers to an account. It does not force a profile row to exist for every account.

If the business rule says that every new account must always have a profile, the application or a carefully designed database process must make account and profile creation happen together. Another option is to place the profile columns directly in the account table when they truly belong to the same lifecycle.

Do not claim that a foreign key alone enforces mandatory participation from the parent side.

## One-to-many relationships (1:M)

A **one-to-many relationship** means that one instance of Entity A may be linked to many instances of Entity B, while each instance of Entity B is linked to at most one instance of Entity A.

Think of a library branch and its physical book copies:

- One branch may store many book copies.
- Each book copy belongs to one branch at a time.

A training-centre example is Customer and Order:

- One customer may place zero or many orders.
- Each order must belong to exactly one customer.

### How to implement one-to-many

The foreign key goes in the table on the **many side**.

For Customer and Order, Order stores customer_id:

~~~sql
CREATE TABLE customers (
    customer_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name text NOT NULL
);

CREATE TABLE orders (
    order_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id bigint NOT NULL
        REFERENCES customers(customer_id),
    ordered_on date NOT NULL,
    order_status text NOT NULL
);
~~~

The customer_id value can appear in many rows in Orders. That is allowed and expected. A foreign key does not require its values to be unique in the child table.

The NOT NULL rule says every order must contain a customer_id. The foreign key says that the value must refer to an existing customer.

If customer_id were allowed to be NULL, an order row could exist without a customer reference. That may be appropriate for a temporary draft or an anonymous purchase, but it would not match the stated business rule that every order must belong to a customer.

### What the foreign key does not do

The database allows a customer row with no order rows. That matches the rule "a customer may have zero or many orders".

The database also allows a customer to have many orders because customer_id is not unique in Orders.

If a different business requirement said "every customer must have at least one order", the foreign key alone would not enforce that minimum. You would need an additional business process, such as creating the customer and first order together, or a carefully designed database mechanism.

## Many-to-many relationships (M:N)

A **many-to-many relationship** means that one instance of Entity A may be linked to many instances of Entity B, and one instance of Entity B may be linked to many instances of Entity A.

Think of learners and course offerings:

- One learner can enrol in several course offerings.
- One course offering can have several learners.

The relationship is many-to-many.

A second familiar example is Orders and Products:

- One order may contain several products.
- One product may appear in several orders.

A normal foreign key placed directly in one of these two tables cannot represent all those combinations without repeating or overwriting information. A relational design therefore introduces a third table between them.

This table is called a **junction table**, **bridge table** or **associative table**.

### Why the junction table is needed

Imagine these three learners and two courses:

| Learner | Courses |
|---|---|
| Amina | SQL, Python |
| Bilal | SQL |
| Hina | SQL, Python |

If the Learner table had only one course_id column, Amina could not be recorded in both courses without adding repeated course columns or repeating the learner row. If Course stored only one learner_id, the course could not contain many learners.

Instead, create a row for every learner-course connection:

| learner_id | course_run_id | enrolled_on | status |
|---:|---:|---|---|
| 101 | 501 | 2026-01-10 | enrolled |
| 101 | 502 | 2026-01-12 | enrolled |
| 102 | 501 | 2026-01-11 | enrolled |
| 103 | 501 | 2026-01-14 | enrolled |
| 103 | 502 | 2026-01-15 | enrolled |

Each row represents one enrolment. The junction table stores the two foreign keys and any facts that describe that particular relationship, such as enrolled_on and status.

The many-to-many relationship has now been represented as two one-to-many relationships:

- One Learner can have many Enrolments.
- One CourseRun can have many Enrolments.
- Each Enrolment belongs to one Learner and one CourseRun.

This is the standard relational pattern for implementing many-to-many relationships. PostgreSQL's official documentation demonstrates the same idea with an order_items table containing foreign keys to orders and products. [2]

### How to choose the junction table's primary key

There is more than one valid choice.

**Option A: composite primary key**

If a learner may enrol in a particular course run only once, the combination of learner_id and course_run_id can be the primary key.

~~~sql
PRIMARY KEY (learner_id, course_run_id)
~~~

This prevents duplicate links between the same learner and course run.

**Option B: generated identifier plus a unique rule**

If the enrolment event needs a separate stable identifier, use enrolment_id as the primary key and add a unique constraint on the pair:

~~~sql
enrolment_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
UNIQUE (learner_id, course_run_id)
~~~

The unique constraint still prevents duplicate enrolments for the same learner and course run.

**What if repeat attempts are allowed?**

The business rule may allow a learner to enrol in the same course run more than once, perhaps after withdrawing or retaking an assessment. Then the pair is no longer unique for the whole history.

You could include an attempt number:

~~~sql
UNIQUE (learner_id, course_run_id, attempt_no)
~~~

Or use enrolment_id as the main identifier and define a different uniqueness rule based on what the organisation means by a distinct attempt.

The key lesson is simple: do not choose the junction table's key before asking whether the same pair can occur more than once.

## A complete worked example: learners and course offerings

We will now build a small PostgreSQL schema that represents a many-to-many relationship.

The training centre has these rules:

- A learner can enrol in several course offerings.
- A course offering can have many learners.
- Every enrolment must refer to one learner and one course offering.
- A learner can have no enrolments yet.
- A course offering can exist before its first learner enrols.
- The centre permits only one enrolment per learner in a particular course offering.

### Step 1: Create the parent tables

~~~sql
CREATE TABLE learners (
    learner_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name text NOT NULL
);

CREATE TABLE course_runs (
    course_run_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_title text NOT NULL,
    term_code text NOT NULL
);
~~~

These are the two entity tables at the ends of the many-to-many relationship.

### Step 2: Create the junction table

~~~sql
CREATE TABLE enrolments (
    enrolment_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    learner_id bigint NOT NULL
        REFERENCES learners(learner_id),
    course_run_id bigint NOT NULL
        REFERENCES course_runs(course_run_id),
    enrolled_on date NOT NULL,
    status text NOT NULL
        CHECK (status IN ('enrolled', 'completed', 'withdrawn')),

    CONSTRAINT uq_learner_course_run
        UNIQUE (learner_id, course_run_id)
);
~~~

What do the constraints mean?

- enrolment_id identifies each enrolment row.
- learner_id must refer to an existing learner.
- course_run_id must refer to an existing course offering.
- Both references are required because each enrolment must identify a learner and course offering.
- The UNIQUE rule prevents the same learner-course offering pair from being inserted twice.
- The CHECK rule restricts status to the allowed values in this example.

PostgreSQL supports foreign keys over one or more columns and unique constraints over groups of columns. The unique constraint is what prevents duplicate pairs here; the foreign keys alone would not do so. [2]

### Step 3: Insert sample data

~~~sql
INSERT INTO learners (full_name)
VALUES
    ('Amina Khan'),
    ('Bilal Ahmad'),
    ('Hina Shah');

INSERT INTO course_runs (course_title, term_code)
VALUES
    ('SQL Foundations', '2026-A'),
    ('Python Basics', '2026-A');

INSERT INTO enrolments
    (learner_id, course_run_id, enrolled_on, status)
VALUES
    (1, 1, DATE '2026-01-10', 'enrolled'),
    (1, 2, DATE '2026-01-12', 'enrolled'),
    (2, 1, DATE '2026-01-11', 'enrolled'),
    (3, 1, DATE '2026-01-14', 'enrolled'),
    (3, 2, DATE '2026-01-15', 'enrolled');
~~~

The generated identifiers in a fresh practice database will normally begin at 1, but do not rely on those exact numbers in an existing database. In real applications, retrieve generated identifiers from the database and pass them to the next operation.

### Step 4: Read the enrolments

~~~sql
SELECT
    l.full_name,
    r.course_title,
    r.term_code,
    e.enrolled_on,
    e.status
FROM enrolments AS e
JOIN learners AS l
    ON l.learner_id = e.learner_id
JOIN course_runs AS r
    ON r.course_run_id = e.course_run_id
ORDER BY l.full_name, r.course_title;
~~~

The query follows the two foreign keys in Enrolments to retrieve the corresponding learner and course offering.

Amina appears twice because she is enrolled in two course offerings. SQL does not need repeated course columns in the Learners table.

### Step 5: See what the constraints protect

The following insert should fail because learner_id 999 does not exist:

~~~sql
-- Expected to fail: there is no learner with ID 999.
INSERT INTO enrolments
    (learner_id, course_run_id, enrolled_on, status)
VALUES
    (999, 1, DATE '2026-01-20', 'enrolled');
~~~

The following insert should fail because Amina is already enrolled in course run 1:

~~~sql
-- Expected to fail: the learner/course_run pair already exists.
INSERT INTO enrolments
    (learner_id, course_run_id, enrolled_on, status)
VALUES
    (1, 1, DATE '2026-01-21', 'enrolled');
~~~

The first failure is caused by the foreign key. The second is caused by the UNIQUE constraint.

If repeat enrolments were allowed by the business, the second rule would need to change. Do not remove a constraint merely to make an insert work; first confirm the real business requirement.

## Relationship patterns at a glance

| Relationship | Example | Maximum at each end | Common relational implementation |
|---|---|---|---|
| One-to-one | Account and optional profile | One profile per account; one account per profile | Foreign key with UNIQUE, or shared PK |
| One-to-many | Customer and Orders | Many orders per customer; one customer per order | Foreign key in Orders |
| Many-to-many | Learners and CourseRuns | Many course runs per learner; many learners per course run | Junction table with two foreign keys |

The maximum cardinality tells you the broad relationship type. The minimum participation tells you whether an instance can exist without a related instance.

The diagram below shows all three patterns and how the many-to-many relationship becomes two one-to-many relationships in a relational schema.

![Cardinality patterns: one-to-one, one-to-many and many-to-many. The many-to-many Learner/CourseRun relationship is implemented with an Enrolment junction table and becomes two one-to-many relationships.](./04-cardinality-and-junction-table.svg)

## A second example: orders and products

An online shop records customer orders. An order may contain several products, and a product may appear in many different orders.

The two main entities are ORDER and PRODUCT. Their relationship is many-to-many.

The shop needs more information about each product's appearance in one order:

- quantity ordered
- price per unit at the time of purchase
- perhaps a discount applied to that line

Those facts belong to the particular order line, not to the product in general and not to the order header in general.

A possible relational model is:

| Entity | Example attributes |
|---|---|
| ORDER | PK order_id, customer_id, ordered_on |
| PRODUCT | PK product_id, product_name, current_price |
| ORDER_LINE | PK order_line_id, FK order_id, FK product_id, line_number, quantity, unit_price_at_order |

ORDER_LINE is an associative entity. It represents one product line on one order and stores attributes specific to that connection.

Why store unit_price_at_order? A product's current catalogue price may change tomorrow. The shop still needs the historic price used for yesterday's order.

There may be several design choices for the key:

- A composite primary key of order_id and line_number identifies a line within one order.
- A generated order_line_id is another option, with a UNIQUE constraint on order_id and line_number.
- If a business rule guarantees that a product can appear only once on an order, UNIQUE(order_id, product_id) may be appropriate.
- If the same product can appear on separate lines, do not use order_id plus product_id as a unique pair.

The model should express the shop's actual rules, not a convenient assumption.

## A practical exercise: model a clinic

A clinic provides these requirements:

> Each patient has a patient record. A patient may book many appointments over time. Each appointment is for one patient and is assigned to one doctor. A doctor may attend many appointments. The clinic stores the date, start time and status for each appointment. A patient can have no appointments yet, and a doctor can have no appointments yet.

Complete these tasks before reading the answer guidance:

1. Identify the entities.
2. Write the relationship between Patient and Appointment in both directions.
3. Write the relationship between Doctor and Appointment in both directions.
4. State the minimum and maximum at each end.
5. Identify the relationship type for Patient and Appointment.
6. Identify the relationship type for Doctor and Appointment.
7. Decide which tables should contain foreign keys.
8. Explain why an appointment should not store the patient's name as its only reference.
9. Write a short SQL outline with the necessary primary keys and foreign keys.
10. Explain what would change if a clinic appointment could be created before a doctor was assigned.

### Extension: a community sports club

A sports club has Members and Teams. A member may play for different teams over time, and a team has several members. The club records the date a member joins a team, the date they leave, and the shirt number they use on that team.

Decide whether Member and Team are one-to-many or many-to-many. Identify the junction entity and its attributes. What extra rule would you need to ask the club manager about shirt numbers?

## Answer guidance

A reasonable clinic model is:

| Entity | Attributes |
|---|---|
| PATIENT | PK patient_id, full_name, phone |
| DOCTOR | PK doctor_id, full_name, speciality |
| APPOINTMENT | PK appointment_id, FK patient_id, FK doctor_id, appointment_date, start_time, status |

Patient to Appointment:

- One patient may have zero or many appointments.
- Every appointment must belong to exactly one patient.

Doctor to Appointment:

- One doctor may have zero or many appointments.
- Every appointment must be assigned to exactly one doctor.

Both relationships are one-to-many. The foreign keys patient_id and doctor_id belong in APPOINTMENT, the table on the many side.

A simplified PostgreSQL definition is:

~~~sql
CREATE TABLE patients (
    patient_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name text NOT NULL,
    phone text
);

CREATE TABLE doctors (
    doctor_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name text NOT NULL,
    speciality text NOT NULL
);

CREATE TABLE appointments (
    appointment_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    patient_id bigint NOT NULL REFERENCES patients(patient_id),
    doctor_id bigint NOT NULL REFERENCES doctors(doctor_id),
    appointment_date date NOT NULL,
    start_time time NOT NULL,
    status text NOT NULL
);
~~~

If an appointment can be created before a doctor is assigned, doctor_id might be allowed to be NULL temporarily. The application should then define which statuses permit an unassigned doctor. A more complete design could use a CHECK constraint or a workflow that requires the doctor before confirming the appointment.

The sports club model is many-to-many:

- One member may have several team membership periods.
- One team may have several members.
- The relationship needs a separate entity, such as TEAM_MEMBERSHIP.
- TEAM_MEMBERSHIP can hold member_id, team_id, joined_on, left_on and shirt_number.

The club must clarify whether a member can return to the same team after leaving, whether shirt numbers can be reused, and whether a team can have only one current member per shirt number. Those details affect the key and uniqueness rules. If history must be preserved, one row per membership period is often more suitable than a single permanent member-team pair.

## Common mistakes

- **Reading a relationship in only one direction.** Always ask what one A can be linked to and what one B can be linked to.
- **Confusing maximum with minimum.** "One-to-many" does not tell you whether zero is allowed.
- **Assuming every customer must have an order.** A customer may exist before making a purchase.
- **Assuming a foreign key creates a one-to-one relationship.** The referenced value may appear in several child rows unless uniqueness is enforced.
- **Putting a one-to-many foreign key on the wrong side.** The foreign key normally belongs in the table on the many side.
- **Trying to store many IDs in one column.** A list such as "1, 4, 7" in a single product_ids field is not a proper relational junction table.
- **Forgetting the junction table.** A many-to-many relationship needs a structure to store each individual connection.
- **Choosing a pair as unique without checking the business rule.** A learner may retake a course, and an order may contain the same product on more than one line.
- **Putting relationship facts on the wrong entity.** Quantity belongs to an order line, not permanently to a product.
- **Thinking NOT NULL requires the parent to have children.** It requires the child row to contain a reference; it does not require every parent to be referenced.
- **Assuming a foreign key enforces "at least one child".** Ordinary foreign-key constraints do not enforce that parent-side minimum.
- **Treating an ER diagram as proof that SQL is correct.** Check the implemented foreign keys, unique constraints and nullability.

## A relationship review checklist

Before finalising a relationship, ask:

1. What does one instance of the first entity connect to?
2. What does one instance of the second entity connect to?
3. What is the maximum at each end: one or many?
4. What is the minimum at each end: zero or one (or another stated number)?
5. What exact sentence in the business requirement supports each answer?
6. Does the relational implementation match the maximums?
7. Are foreign-key columns nullable only when the relationship is optional?
8. Does a one-to-one relationship have a uniqueness rule?
9. Does a many-to-many relationship have a junction table?
10. Does the junction table preserve the facts of each relationship occurrence?
11. Are there repeated attempts, historical records or duplicate line cases that affect the key?
12. Which rules need application logic or a more specialised database constraint?

If any answer is unclear, record the open question and ask the person who owns the business process. Do not hide uncertainty inside a diagram.

## Summary

Cardinality describes how many related instances may be connected. Optionality describes whether a relationship may be absent or is required. To understand a relationship correctly, read it in both directions and state its minimum and maximum at each end.

A one-to-one relationship has a maximum of one on both ends. It is commonly implemented with a foreign key protected by a UNIQUE constraint or with a shared primary key. A one-to-many relationship places the foreign key on the many side. A many-to-many relationship is implemented with a junction or associative table containing foreign keys to both parent entities.

The junction table may use a composite primary key or its own generated identifier. The right choice depends on whether the same pair of entities can be related more than once and whether the relationship represents a historical event.

Constraints must match the rules. A foreign key ensures that a non-null reference points to an existing parent. NOT NULL makes a child reference mandatory. UNIQUE limits the number of child rows that may refer to the same parent. But ordinary child-side foreign keys do not force every parent to have a child.

You have now completed the four lessons in Chapter 3. You can identify entities and relationships, choose keys, draw ER diagrams and determine how relationships should be represented in relational tables.

## Key terminology

- **Cardinality:** The maximum number of instances of one entity that may be related to an instance of another entity.
- **Optionality:** Whether participation in a relationship is optional or required.
- **Multiplicity:** The combined minimum and maximum number of related instances.
- **Minimum participation:** The smallest number of related instances allowed or required.
- **Maximum cardinality:** The largest number of related instances allowed.
- **One-to-one (1:1):** A relationship with a maximum of one instance at both ends.
- **One-to-many (1:M):** A relationship where one instance at one end can be related to many at the other end, while each instance on the many side refers to at most one on the one side.
- **Many-to-many (M:N):** A relationship where instances at both ends can be related to many instances at the opposite end.
- **Junction table:** A table that stores individual links between two entities in a many-to-many relationship.
- **Bridge table:** Another name for a junction table.
- **Associative entity:** An entity that represents a relationship and may store facts about each occurrence of that relationship.
- **Unique constraint:** A database rule that prevents duplicate values or duplicate combinations in specified columns.
- **Foreign key:** A column or group of columns that references an eligible key in another table.
- **Participation constraint:** A rule stating whether an entity instance must or may participate in a relationship.
- **Business rule:** A statement that describes how an organisation operates and what its data must represent.

## Knowledge assessment

1. What is cardinality?
2. What is optionality, and how is it different from maximum cardinality?
3. Explain the meaning of 0..1, 1..1, 0..* and 1..*.
4. Why should every relationship be read in both directions?
5. Give an example of a one-to-one relationship and explain its minimum and maximum values.
6. Why does a foreign key alone not enforce one-to-one?
7. Where is the foreign key normally placed in a one-to-many relationship?
8. Why may one customer_id appear in many rows of an Orders table?
9. What is a many-to-many relationship? Give an example.
10. Why is a junction table used to implement a many-to-many relationship?
11. What kinds of attributes belong in a junction table?
12. When might a composite primary key be suitable for a junction table?
13. When might a generated junction-table identifier be preferable?
14. What does UNIQUE(learner_id, course_run_id) enforce in the worked example?
15. Does NOT NULL on a child foreign key guarantee that every parent has a child? Explain.
16. Which constraints are needed to ensure each appointment has an existing patient and doctor?
17. What extra business rules might affect a club's Member-Team junction table?
18. Give one example of a rule that cannot be inferred safely from a relationship name alone.

## Further reading

1. Edinburgh Napier University — ER Modelling: defining relationships and describing multiplicities in both directions: https://bdavison.napier.ac.uk/db/Notes/Model/er_modelling/
2. PostgreSQL Documentation — Constraints: primary keys, foreign keys, unique constraints and many-to-many junction-table example: https://www.postgresql.org/docs/current/ddl-constraints.html
3. IBM — What is an Entity Relationship Diagram?: https://www.ibm.com/think/topics/entity-relationship-diagram
4. Silberschatz, Korth and Sudarshan, *Database System Concepts* — Entity-Relationship Model and relational database design.
