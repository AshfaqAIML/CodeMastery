---
lesson_id: DBMS-CH03-L01
title: "Entities and Relationships"
chapter_id: DBMS-CH03
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 45
order: 1
tags: [dbms, relational-modelling, entities, relationships, attributes, requirements]
---

# Entities and Relationships

## Why this matters

Imagine that you are asked to build a database for a small training centre. The owner tells you:

> We register learners, offer courses, assign instructors, and record which learner joins which course. We need each learner's contact details, each course's title and fee, each instructor's name and expertise, and the date and status of every enrolment.

You could immediately open a database tool and start creating tables. But that would be like buying wood and starting to build a house before deciding how many rooms it needs. You might create the wrong tables, miss an important piece of information, or discover later that the design cannot represent the way the centre works.

Database design should begin with understanding the real-world information that the organisation needs to keep.

In Chapter 2, you learned how a DBMS stores tables and records. In this chapter, you move one step earlier: deciding what the tables should represent and how those things connect.

The first two ideas are **entities** and **relationships**:

- An entity is a thing, person, place, event or concept about which the organisation needs to store information.
- A relationship describes how two or more entities are connected.

The goal of this lesson is to read a business description and identify the main things and connections before writing SQL.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what an entity is and distinguish an entity type from one individual instance.
- Identify candidate entities in a short business requirement.
- Distinguish an entity from one of its attributes.
- Explain what a relationship represents and describe it using a clear verb phrase.
- Identify useful facts that describe a relationship itself.
- Avoid common modelling mistakes such as turning every noun into a table.
- Produce a first-pass list of entities, attributes and relationships from a written brief.

## Prerequisites

You should know what a database, table, row and column are. You should also understand that a relational database stores related information in tables. No prior database-design experience is needed.

## Begin with the real-world situation

A database is built to support some real activity. A school records learners and classes. A clinic records patients and appointments. A shop records products, orders and payments.

Before creating tables, ask:

1. What does the organisation need to remember?
2. Which things can appear many times as separate occurrences?
3. What facts must be stored about each thing?
4. How are these things connected during the organisation's work?

The answers form the foundation of a data model.

A **data model** is a structured description of the information a system needs and the way the information is related. Think of it as a map of the data before the database is built. A map does not contain the actual roads or buildings; it describes how they are arranged so people can plan correctly.

An early, high-level description is called a **conceptual model**. It focuses on the meaning of the information and the business rules, not on SQL data types, file locations or page layouts.

## What is an entity?

An **entity** is a distinct thing that the organisation wants to keep information about. It can be physical, such as a person or vehicle, or conceptual, such as a course, appointment or membership.

Examples:

| Organisation | Possible entities |
|---|---|
| Training centre | Learner, Course, Instructor, Enrolment |
| Clinic | Patient, Doctor, Appointment, Prescription |
| Shop | Customer, Product, Order, Payment |
| Library | Book, Borrower, Loan, Branch |
| Transport company | Vehicle, Driver, Trip, Delivery |

An entity is not simply any word that appears in a paragraph. It should represent information worth managing as a distinct subject in the system.

### Entity type and entity instance

A useful distinction is between a category and one particular member of that category.

An **entity type** describes a category of similar things. Learner is an entity type.

An **entity instance** is one particular occurrence of that type. A learner named Amina Khan is one instance of the Learner type. Bilal Shah is another instance.

Think about a school register. The heading “Learner” describes the type; each learner written below it is an individual instance.

| Entity type | Example instances |
|---|---|
| Learner | Amina Khan, Bilal Shah, Hina Mir |
| Course | Python Basics, SQL Foundations |
| Instructor | Imran Ahmad, Sara Bhat |

In a relational database, an entity type will often become a table, and each instance will often become a row. The later lessons explain how identifiers and table relationships are designed.

### Entities do not have to be physical objects

A learner and an instructor are people. A course is more abstract, but the training centre still needs to store a title, fee, duration and other facts about it.

An appointment is an event. A membership is a business concept. An order is an event that the business needs to remember.

If the organisation needs to identify and manage separate occurrences of something, that thing may deserve to be modelled as an entity.

## What is an attribute?

An **attribute** is a fact or property that describes an entity. Imagine a form for registering a learner. It might contain spaces for the learner's name, phone number, date of birth and address. These are attributes of a learner.

For the training centre:

| Entity type | Possible attributes |
|---|---|
| Learner | Full name, phone, email, date joined |
| Course | Title, course code, fee, duration |
| Instructor | Full name, expertise area, phone |
| Enrolment | Enrolment date, status, final score |

An attribute answers a question about an entity. It is generally stored as a column when the entity is later represented as a relational table.

### Entity or attribute? Ask what the organisation needs to manage

Consider the word City. Should a training centre create a separate City entity, or store city as an attribute of a learner?

There is no universal answer. It depends on the system's requirements.

If the centre only needs to display a learner's city, city may be a simple attribute.

If it needs to manage each city independently—for example, maintain city codes, regions, service availability and a list of centres in each city—then a separate City entity may be useful.

Use these questions when deciding:

- Does this item have its own information that needs to be stored?
- Can several separate instances of it exist?
- Does it need to be connected to several other things?
- Will the organisation search for, update or manage it independently?
- Would keeping it as an attribute make the design confusing or repetitive?

Do not create a separate entity just because a value has a name. Create one when the business needs to manage it as a distinct subject.

### A second example: address

A person's address is often an attribute. But a delivery company may need to manage many addresses for the same customer, label them as home or office, validate them, and connect them to individual deliveries. In that system, an address may deserve its own entity.

The same real-world word can be an attribute in one database and an entity in another. The purpose of the system determines the model.

## What is a relationship?

A **relationship** is a meaningful connection between entities. In everyday language, relationships are often described using verbs.

For example:

- A learner **enrols in** a course.
- An instructor **teaches** a course.
- A customer **places** an order.
- A doctor **treats** a patient.
- A borrower **borrows** a book.

The nouns usually point to candidate entity types. The verbs help identify the relationships.

A relationship is more than a line drawn between two boxes. It represents a real business fact that the system needs to remember.

For the training centre, the statement:

> A learner enrols in a course.

contains two candidate entities—Learner and Course—and a relationship—enrols in.

The phrase can be read in both directions:

- A learner enrols in a course.
- A course has learners enrolled in it.

The relationship name should make sense to the people who understand the business. Clear verbs are much better than labels such as Link 1 or Relation A.

A conceptual model is useful because it gives designers and business users a shared vocabulary before implementation. Entity-relationship modelling is commonly used for this high-level description. [1][2]

![A training-centre conceptual model showing Learner, Course and Instructor entities, their attributes, and the enrols in and teaches relationships.](./01-training-centre-entities.svg)

## Work through a written requirement step by step

Return to the training-centre description:

> We register learners, offer courses, assign instructors, and record which learner joins which course. We need each learner's contact details, each course's title and fee, each instructor's name and expertise, and the date and status of every enrolment.

We will turn this paragraph into a first-pass model.

### Step 1: Find the important nouns

Read the paragraph and underline nouns or noun phrases:

- Learners
- Courses
- Instructors
- Contact details
- Title
- Fee
- Name
- Expertise
- Enrolment
- Date
- Status

This is only a starting list. Some nouns describe separate things; others are properties of those things.

### Step 2: Decide which nouns represent entities

Ask which things the centre needs to manage as separate subjects.

- **Learner** is an entity because the centre stores information about each learner.
- **Course** is an entity because the centre offers and manages different courses.
- **Instructor** is an entity because the centre stores information about each instructor.
- **Enrolment** represents a particular learner joining a particular course. The centre needs to remember the date and status of each such occurrence.

The first-pass entity list is therefore:

1. Learner
2. Course
3. Instructor
4. Enrolment

Why include Enrolment? Because it is not just the fact that learners and courses are connected. Each joining event has its own facts, such as the date and status. The centre needs to record separate enrolment occurrences.

This is an important modelling habit: a business event may need its own identity and information, even when it describes a connection between two other things. Later lessons explain how such a structure can be implemented with keys and relationship tables.

### Step 3: Assign the descriptive facts

Now place each descriptive fact with the thing it describes:

| Entity | Attributes from the requirement |
|---|---|
| Learner | Full name, phone, email |
| Course | Title, fee |
| Instructor | Full name, expertise |
| Enrolment | Date, status |

Do not worry about primary keys yet. The next lesson is dedicated to choosing identifiers and connecting tables with primary and foreign keys.

### Step 4: Find the verbs that describe connections

Look again at the business actions:

- Learner **enrols in** Course.
- Instructor **teaches** Course.

These are the two main relationships in the initial model.

The Enrolment record represents a particular occurrence of the first relationship and carries details about it. This makes the relationship's history possible to record.

### Step 5: Check that the model answers the business questions

A first-pass model is useful only if it can support the information the business asked to keep.

| Business question | What the model needs |
|---|---|
| What contact details belong to Amina? | Learner attributes |
| What is the fee for SQL Foundations? | Course attributes |
| Which instructor teaches Python Basics? | Instructor–Course relationship |
| When did Bilal join SQL Foundations? | Enrolment date |
| What is the current status of Hina's enrolment? | Enrolment status |

If an important question cannot be answered from your model, return to the requirements and identify what is missing.

## A different example: a small clinic

The same method works outside education.

Suppose a clinic says:

> We keep details about patients and doctors. Patients book appointments with doctors. Each appointment has a date, time and status. A doctor has a speciality, and a patient has a phone number.

A reasonable first-pass model is:

| Candidate entity | Possible attributes |
|---|---|
| Patient | Name, phone |
| Doctor | Name, speciality |
| Appointment | Date, time, status |

Relationships:

- Patient **books** Appointment.
- Doctor **attends** Appointment.

The appointment is an entity because the clinic needs to remember each occurrence, including its date, time and status. If the clinic kept only a simple line saying “patient books doctor,” it would not be enough to record many separate visits over time.

Notice that the model has changed because the real-world requirements have changed. We did not copy the training-centre tables blindly.

## Not every noun should become an entity

A common beginner mistake is to turn every noun into a table.

Consider this requirement:

> A learner pays a fee for a course and receives a printed receipt.

Possible nouns include Learner, Fee, Course and Receipt.

Some of these may be entities, but the decision depends on what the system must do.

- **Learner** and **Course** are likely entities.
- **Fee** may be an attribute of a course, a payment amount, or a separate financial concept depending on the business rules.
- **Receipt** may be a document generated from a payment. If the system must store, number, retrieve or track receipts independently, it may deserve its own entity. Otherwise, it could be a generated output.

The same word can play a different role in different systems. Always return to the question: **What information does the organisation need to store and manage?**

### Common signs that something is probably an attribute

It may be an attribute rather than a separate entity when:

- It simply describes one parent object.
- It has no separate lifecycle or identity in the system.
- The organisation does not need to find or manage it independently.
- It is a single simple fact, such as a learner's date of birth.

### Common signs that something may deserve to be an entity

It may be an entity when:

- The organisation stores several facts about it.
- Many separate occurrences can exist.
- It participates in multiple relationships.
- It has its own status, history or lifecycle.
- The business needs to search for, update or report on it separately.

These are guidelines, not automatic rules. Real database modelling requires judgement and discussion with the people who understand the organisation.

## Relationships can have their own descriptive facts

Sometimes the connection itself has information worth recording.

Suppose an instructor teaches a course. The relationship might have a start date or a teaching role.

Suppose a learner enrols in a course. The date of enrolment, current status and final score describe that particular enrolment, not the learner in general and not the course in general.

Think of a ticket reservation. A passenger and a flight are two separate things. The seat number and booking status describe the passenger's reservation on that flight. They do not simply describe the passenger or the flight in every situation.

A relationship with its own facts often needs special treatment when it is translated into relational tables. In the training-centre example, Enrolment is the business concept used to represent that occurrence. The detailed key design is covered next, and the ER-diagram notation comes later.

## A practical modelling checklist

When you receive a business brief, use this checklist:

1. Read the full requirement before drawing anything.
2. Circle nouns and noun phrases as candidate entities or attributes.
3. Underline verbs and verb phrases as candidate relationships.
4. Ask which things need their own information and can appear as separate occurrences.
5. Separate descriptive facts from the things they describe.
6. Check whether a relationship has its own facts, such as date, status, quantity or score.
7. Read the model back to a non-technical person and confirm that it matches the business.
8. Write down any uncertain rules instead of silently guessing.

The last step matters. If the brief does not say whether one course can have several instructors, do not invent that rule. Record the question and ask the person who owns the requirement. The next lesson will introduce keys; later, the chapter will examine relationship counts and participation rules.

## Practical exercise: model a community library

A community library provides the following description:

> The library registers members and stores their names, phone numbers and joining dates. It keeps a catalogue of books with titles and publication years. Members borrow books. For each borrowing, the library records the date borrowed, the due date and the date returned. The library also keeps details of its branches and their addresses. Every book copy belongs to one branch.

Complete the tasks before reading the answer guidance.

1. List the candidate entity types.
2. List at least two attributes for each candidate entity.
3. Underline the verbs that describe relationships.
4. Explain why Borrowing may need to be represented separately rather than only drawing a line between Member and Book.
5. Decide whether Branch should be an entity or whether the branch name should simply be a book attribute. Explain your decision.
6. Identify one question you would ask the library manager before finalising the model.
7. Write three business questions that your model should be able to answer.

### Extension: a delivery service

A delivery business stores customers and parcels. A customer sends parcels, and each parcel has a tracking status and delivery address. A parcel may be handled by several drivers during its journey.

Identify the main entities, attributes and relationship phrases. Which facts describe the parcel itself, and which facts might describe a particular handover between a parcel and a driver?

## Answer guidance

One reasonable first-pass library model is:

| Entity type | Possible attributes |
|---|---|
| Member | Name, phone number, joining date |
| Book | Title, publication year |
| BookCopy | Copy condition, acquisition date, shelf code |
| Branch | Branch name, address |
| Borrowing | Date borrowed, due date, date returned |

Relationships include:

- Member **makes** Borrowing.
- Borrowing **is for** BookCopy.
- BookCopy **belongs to** Branch.

Why use BookCopy rather than only Book? A catalogue title can have several physical copies. Each copy may be in a different branch or may be borrowed by a different member. The brief says each book copy belongs to one branch, so the model should distinguish a catalogue title from each physical copy.

Why use Borrowing? The borrowing date, due date and return date belong to one particular borrowing event. A member may borrow the same book again later, so the history must be represented as separate occurrences.

A useful question for the library manager is: can a member borrow multiple copies at once, and can a copy be reserved before it is borrowed? Another good question is whether a book title can have multiple editions or formats.

Possible business questions:

- Which books are currently borrowed by a member?
- Which branch owns a particular physical copy?
- Which borrowings are overdue?

The extension might use Customer, Parcel, Driver and a Handover or delivery-event entity. The current tracking status and delivery address may describe the parcel; the time, location and condition at handover describe a particular parcel–driver event. The exact model depends on what the business needs to record.

There can be more than one valid model. A good model is one that accurately answers the stated business questions and makes its assumptions visible.

## Common mistakes

- **Treating every noun as an entity.** Some nouns describe an attribute, a report or a generated document. Ask whether the organisation needs to manage it independently.
- **Treating every entity as a physical object.** Courses, appointments, enrolments and memberships can also be entities.
- **Confusing an entity type with an individual instance.** Learner is a type; Amina Khan is one instance.
- **Using a person's name as the entity type.** The entity type is Learner, not Amina.
- **Confusing an attribute with a relationship.** A phone number describes a learner; “learner enrols in course” connects two business concepts.
- **Using vague relationship names.** Prefer clear verbs such as enrols in, teaches, places and borrows.
- **Putting event details on the wrong entity.** An enrolment date belongs to a particular enrolment, not to the learner for every course.
- **Inventing business rules.** If the brief does not specify a rule, record the uncertainty and ask for clarification instead of guessing.
- **Starting with SQL before understanding the requirements.** A table definition cannot repair a misunderstood business process.

## Summary

Relational modelling begins by understanding the organisation's information needs. An entity is a distinct thing the organisation needs to keep information about. An entity type describes a category, while an instance is one particular occurrence of that category. Attributes are the facts that describe entities.

A relationship describes a meaningful connection between entities and is often expressed as a verb phrase. Some relationships have facts of their own, such as a date, status, quantity or score. Those facts must be attached to the correct occurrence of the relationship.

The best way to begin is to read the business requirement, identify candidate nouns and verbs, separate entities from attributes, and check that the model can answer real business questions. Do not turn every noun into a table, and do not guess when a business rule is unclear.

In the next lesson, you will learn how to choose identifiers for rows and connect related tables using primary keys and foreign keys.

## Key terminology

- **Data model:** A structured description of the information a system needs and how the information is connected.
- **Conceptual model:** A high-level model of business information that focuses on meaning rather than physical storage.
- **Entity:** A distinct person, place, thing, event or concept that the organisation needs to keep information about.
- **Entity type:** A category describing similar entities, such as Learner or Course.
- **Entity instance:** One particular occurrence of an entity type, such as one specific learner.
- **Attribute:** A fact or property that describes an entity.
- **Relationship:** A meaningful connection between two or more entities.
- **Relationship phrase:** A verb or verb phrase used to describe a connection, such as “enrols in” or “teaches”.
- **Business requirement:** A statement of the information or behaviour an organisation needs from a system.
- **Business rule:** A condition or policy that describes how the organisation operates.
- **Enrolment:** A particular occurrence of a learner joining a course; it can have its own date and status.
- **Candidate entity:** A possible entity identified during the first review of requirements; it still needs to be checked against the business needs.

## Knowledge assessment

1. What is an entity?
2. Explain the difference between an entity type and an entity instance.
3. What is an attribute? Give three examples from a training-centre database.
4. What is a relationship? Give two examples using verb phrases.
5. Why is it a mistake to turn every noun in a business paragraph into a table?
6. When might City be an attribute, and when might it deserve to be a separate entity?
7. Why can Enrolment be a useful entity in a training-centre model?
8. Give an example of a fact that describes a relationship rather than either connected entity by itself.
9. Why should a database designer ask a business owner about unclear requirements?
10. Explain how you would identify entities, attributes and relationships from a short written requirement.

## Further reading

1. MariaDB documentation — Database Design Phase 2: Conceptual Design: https://mariadb.com/docs/general-resources/database-theory/database-design/database-design-phase-2-conceptual-design
2. University of British Columbia — Database Design, Entity-Relationship Model: https://blogs.ubc.ca/coetoolbox/databases/dbdesign/
3. Database Design, 2nd Edition, Adrienne Watt — Chapter 8: The Entity Relationship Data Model: https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/
4. Oracle SQL Developer Data Modeler — Data Modeler Concepts and Usage: https://docs.oracle.com/en/database/oracle/sql-developer-data-modeler/20.3/dmdug/data-modeler-concepts-usage.html
5. Silberschatz, Korth and Sudarshan, *Database System Concepts* — introductory sections on the entity-relationship model.
