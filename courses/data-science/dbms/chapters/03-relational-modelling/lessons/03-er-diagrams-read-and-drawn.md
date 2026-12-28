 | Exactly one. |

The symbols at an endpoint describe the number of instances at that end for one instance at the opposite end. This is easy to misread at first, so always read the relationship as a sentence in both directions.

For example:

- One Learner may have zero or many Enrolment records.
- Each Enrolment must refer to exactly one Learner.

A simple text version is:

~~~text
LEARNER  ||────────o{  ENROLMENT
          one       zero or many
~~~

Read from the Learner end: one learner can be associated with zero or many enrolments.

Read from the Enrolment end: each enrolment refers to exactly one learner.

The symbols show the relationship rule. They do not by themselves explain every business detail, so label the relationship with a clear phrase where possible.

Different software tools may position or draw endpoint symbols slightly differently. Learn the meaning of the symbols in the notation legend used by your diagram. The Aalto OpenCS database course provides a useful introduction to reading and drawing ER diagrams with compact notation. [1]

## A complete worked example: the training centre

We will build a logical ER diagram from the same training-centre requirements used in the previous lessons.

The manager explains:

> We register learners and store their registration number, name, email and phone. We offer courses with a course code and title. Each course can be offered in different academic terms. For each offering, we record the assigned instructor. A learner can enrol in an offering, and each enrolment records the date and its current status.

We will turn this paragraph into a diagram in stages.

### Step 1: Identify the entities

The main things to manage are:

- Learner
- Course
- CourseRun
- Enrolment

Why is CourseRun separate from Course? The course is the reusable subject being offered. A course run is one particular offering in one term. If SQL Foundations runs in Term A and again in Term B, the centre needs to distinguish those two offerings.

Why is Enrolment separate? It records one learner joining one course run. It also has its own facts, such as enrolled_on and status. Those facts belong to the enrolment event, not to the learner or course in general.

### Step 2: Select identifiers

Use the key decisions from Lesson 2:

| Entity | Primary key |
|---|---|
| Learner | learner_id |
| Course | course_id |
| CourseRun | course_id + term_code |
| Enrolment | enrolment_id |

CourseRun uses a composite primary key in this example. The same course can run in more than one term, so course_id alone is not unique in COURSE_RUN. The combination of course_id and term_code identifies one offering, assuming the centre guarantees one offering of a course in each term.

Enrolment has its own enrolment_id because the centre wants to identify and preserve each enrolment event. It also contains foreign keys that point to the learner and course run.

### Step 3: List the most useful attributes

| Entity | Attributes |
|---|---|
| LEARNER | PK learner_id, registration_no, full_name, email, phone |
| COURSE | PK course_id, course_code, title |
| COURSE_RUN | PK/FK course_id, PK term_code, instructor_name |
| ENROLMENT | PK enrolment_id, FK learner_id, FK course_id, FK term_code, enrolled_on, status |

The COURSE_RUN entity contains a composite primary key: course_id and term_code. The course_id column is also a foreign key to COURSE.

The ENROLMENT entity references both LEARNER and COURSE_RUN. Its course_id and term_code columns together form a composite foreign key to COURSE_RUN.

### Step 4: Name the relationships

Use business verbs to describe each connection:

- A Learner **has** Enrolments.
- A Course **is offered as** CourseRuns.
- An Enrolment **belongs to** a CourseRun.

These labels communicate the meaning of the connectors. They are not SQL commands.

### Step 5: Read the relationship rules at a high level

The requirements imply:

- A learner may have no enrolments yet, or may have several.
- Every recorded enrolment belongs to one learner.
- A course may not have been offered yet, or may have several course runs.
- Every course run belongs to one course.
- A course run may have no learners enrolled yet, or may have many enrolments.
- Every enrolment belongs to one course run.

This is an introductory interpretation of the endpoints. The next lesson examines how minimum and maximum participation rules are determined and checked.

### Step 6: Read the completed diagram

![Logical Crow's Foot ER diagram of a training centre. It shows Learner and Course as parent entities, CourseRun as an offering of a Course, and Enrolment as an event referencing both Learner and CourseRun. Primary and foreign keys are labelled.](./03-training-centre-erd.svg)

Read the diagram in ordinary language:

1. Start with LEARNER. Its learner_id primary key identifies a learner.
2. Follow the connector to ENROLMENT. The enrolment table stores learner_id as a foreign key.
3. Look at COURSE. Its course_id primary key identifies a course.
4. Follow the connector to COURSE_RUN. The course run stores course_id as a foreign key and combines it with term_code to identify an offering.
5. Follow the connector from COURSE_RUN to ENROLMENT. The enrolment stores course_id and term_code together to reference the exact offering.

The diagram is useful because it shows the structure without requiring you to read the full SQL script. It also provides a shared plan for the person who will implement or review the database.

## From an ER diagram to relational tables

A logical ER diagram can be translated into table definitions. The translation is not always a completely automatic exercise, but the basic patterns are useful.

| ER diagram idea | Common relational implementation |
|---|---|
| Entity | Table |
| Simple attribute | Column |
| Primary-key attribute | PRIMARY KEY constraint |
| Relationship represented by a reference | Foreign key in the appropriate table |
| Relationship with its own facts | Often an associative entity or separate table |
| Composite primary key | PRIMARY KEY over multiple columns |

For our training-centre example:

- LEARNER becomes a learners table.
- COURSE becomes a courses table.
- COURSE_RUN becomes a course_runs table.
- ENROLMENT becomes an enrolments table.

A small SQL fragment shows the correspondence:

~~~sql
CREATE TABLE learners (
    learner_id bigint PRIMARY KEY,
    full_name text NOT NULL,
    email text NOT NULL
);

CREATE TABLE courses (
    course_id bigint PRIMARY KEY,
    course_code text NOT NULL,
    title text NOT NULL
);

CREATE TABLE course_runs (
    course_id bigint NOT NULL REFERENCES courses(course_id),
    term_code text NOT NULL,
    instructor_name text NOT NULL,
    PRIMARY KEY (course_id, term_code)
);

CREATE TABLE enrolments (
    enrolment_id bigint PRIMARY KEY,
    learner_id bigint NOT NULL REFERENCES learners(learner_id),
    course_id bigint NOT NULL,
    term_code text NOT NULL,
    enrolled_on date NOT NULL,
    status text NOT NULL,
    FOREIGN KEY (course_id, term_code)
        REFERENCES course_runs(course_id, term_code)
);
~~~

This is a compact illustration of the same model, not a complete production schema. It omits some business constraints, such as allowed enrolment statuses and uniqueness rules. The important point is that the primary and foreign keys in the SQL match the keys shown in the diagram.

A diagram does not enforce integrity by itself. The actual database must have the appropriate constraints. PostgreSQL's documentation describes how primary keys identify rows and how foreign keys maintain references between tables. [3]

## A second worked example: a small clinic

Now use the same process in a different setting.

A clinic says:

> We register patients and doctors. Patients book appointments with doctors. Each appointment has a date, time and status. We store a phone number for each patient and a speciality for each doctor.

A reasonable first-pass model is:

| Entity | Attributes |
|---|---|
| PATIENT | PK patient_id, full_name, phone |
| DOCTOR | PK doctor_id, full_name, speciality |
| APPOINTMENT | PK appointment_id, FK patient_id, FK doctor_id, appointment_date, appointment_time, status |

The APPOINTMENT entity records a particular appointment. It has its own date, time and status. It refers to one patient and one doctor.

Read the model as sentences:

- A patient may have no appointments or several appointments.
- Each appointment is for one patient.
- A doctor may have no appointments or several appointments.
- Each appointment is assigned to one doctor.

The exact diagram should reflect clinic rules. For example, can an appointment be created before a doctor is assigned? Can a patient book two appointments at the same time? Those requirements must be clarified before finalising the design.

Notice that the same modelling approach works for a training centre and a clinic. You are not memorising a fixed diagram. You are learning how to translate requirements into a representation that can be reviewed.

## How to draw an ER diagram from a written requirement

Use this repeatable method when you receive a new business brief.

### Prepare the requirement

Read the full description once without drawing. Try to understand the organisation's work before selecting shapes or software.

Then read it again and mark:

- Nouns and noun phrases as possible entities or attributes.
- Verbs and verb phrases as possible relationships.
- Dates, statuses, amounts and quantities that may belong to an event or relationship.
- Rules that describe what must or may happen.

Do not treat every noun as an entity. Use the judgement from Lesson 1.

### Build the entity list

Write the entity names in a simple table before drawing.

| Candidate entity | Why it may be needed |
|---|---|
| Learner | The centre stores each learner's information. |
| Course | The centre manages reusable course definitions. |
| CourseRun | The centre needs to distinguish offerings by term. |
| Enrolment | The centre records each joining event. |

If you cannot explain what a proposed entity represents, do not add it to the diagram yet.

### Add keys and important attributes

Use the key decisions from Lesson 2. Mark primary keys, and mark foreign keys once the references are clear.

For each entity, include the attributes needed to explain its purpose. Do not clutter an early diagram with every optional field or implementation detail.

### Connect the entities

Use meaningful connectors and label relationships with verbs or short phrases.

A useful connector should answer: which two entities are connected, and what does the connection mean?

Do not connect every pair of entities just because a connection seems possible. The requirement must support the relationship.

### Add relationship endpoints

Choose a notation and make the endpoint meanings clear. In Crow's Foot diagrams, use the circle, bar and crow's-foot combinations to show optional and mandatory participation and whether there may be one or many related instances.

Do not guess. If the requirement does not say whether a learner may enrol before paying, write down the question. A diagram can show known rules and identify unresolved questions; it should not hide uncertainty.

The next lesson explores the rules of minimum and maximum participation in more depth.

### Review the whole diagram

Read the diagram aloud from left to right and then in reverse. Check that every relationship makes sense in both directions. Confirm that each foreign key has a corresponding referenced key and that every event's facts are attached to the correct entity.

Finally, show it to someone who understands the business. Ask whether the drawing matches what actually happens.

## A practical exercise: draw a community-library ERD

A community library provides the following description:

> The library registers members and stores their names, phone numbers and joining dates. It keeps a catalogue of book titles with titles and publication years. It has physical copies of each title. Every physical copy belongs to one branch. Members borrow physical copies. Each borrowing records the borrowed date, due date and returned date. The library keeps the names and addresses of its branches.

Complete the tasks before reading the answer guidance:

1. List the entities you would include.
2. Give each entity a suitable primary key.
3. Add the most important attributes.
4. Identify the foreign keys needed to connect the entities.
5. Name each relationship with a clear verb phrase.
6. Choose either Chen or Crow's Foot notation and write a small legend.
7. Draw the model on paper or in a diagram editor.
8. Read each relationship as a sentence in both directions.
9. Identify one rule that the library manager must confirm before the model is final.
10. Explain why a borrowing should be represented as an entity rather than only as a line between Member and BookCopy.

### Extension: a delivery company

A delivery company stores customers, parcels and drivers. Each parcel is created by a customer. A parcel may be handled by different drivers during its journey. Each handover records its time, location and condition.

Extend your ERD to show how the handover event can be represented. Explain which attributes belong to Parcel and which belong to Handover.

## Answer guidance

One reasonable first-pass design is:

| Entity | Possible attributes |
|---|---|
| MEMBER | PK member_id, full_name, phone, joined_on |
| BOOK_TITLE | PK book_title_id, title, publication_year |
| BRANCH | PK branch_id, branch_name, address |
| BOOK_COPY | PK copy_id, FK book_title_id, FK branch_id, shelf_label |
| BORROWING | PK borrowing_id, FK member_id, FK copy_id, borrowed_on, due_on, returned_on |

Possible relationship phrases:

- A MEMBER **makes** BORROWING records.
- A BORROWING **is for** a BOOK_COPY.
- A BOOK_TITLE **has** BOOK_COPY records.
- A BRANCH **stores** BOOK_COPY records.

Why is BOOK_COPY separate from BOOK_TITLE? A catalogue title may have several physical copies. Each copy has its own branch and shelf location. The title describes the publication; the copy describes one physical item owned by the library.

Why is BORROWING separate? A member may borrow the same physical copy on different occasions over time. The library must preserve each borrowing date, due date and return date. Those facts belong to each borrowing event.

A reasonable first-pass endpoint interpretation is:

- One member may have zero or many borrowing records; each borrowing refers to one member.
- One physical copy may appear in zero or many historical borrowing records; each borrowing refers to one physical copy.
- One book title may have zero or many physical copies; each copy refers to one title.
- One branch may store zero or many physical copies; each copy belongs to one branch under the stated requirement.

The library manager should confirm whether a physical copy can be transferred between branches and whether the system must preserve previous branch locations. If history matters, a separate transfer event may be needed rather than simply replacing branch_id.

For the delivery extension, use CUSTOMER, PARCEL, DRIVER and HANDOVER. A parcel can have several handovers, and a driver can handle several handovers. Handover stores facts that describe one particular event: time, location and condition. Parcel keeps facts about the parcel itself, such as its tracking code and current delivery status. The full relationship design should be checked against the delivery company's rules.

Other models may be valid. The important thing is that every entity and connector is justified by a requirement and that the drawing can answer the business questions.

## Common mistakes

- **Using a diagram without a legend.** Readers may not know which notation or symbols are being used.
- **Mixing notations without explanation.** Choose one style for a diagram or clearly explain any intentional combination.
- **Drawing nouns as entities without checking them.** Some nouns are attributes, reports or generated documents rather than independently managed entities.
- **Leaving relationships unnamed.** A connector should communicate the business meaning, not merely show that two boxes touch.
- **Putting event details on the wrong entity.** Borrowed_on belongs to a borrowing event, not permanently to a member or book title.
- **Omitting primary keys.** A logical diagram should make row identity visible.
- **Drawing a foreign key that points to the wrong entity.** Follow the relationship and verify the referenced primary or candidate key.
- **Treating the connector as proof that the database enforces a rule.** The implemented database still needs the matching constraints.
- **Guessing optionality or relationship counts.** Record unclear business rules and ask the system owner.
- **Adding too many attributes too early.** A diagram should explain the model, not become an unreadable data dictionary.
- **Using crossing lines unnecessarily.** Move the entities and group related parts so that the diagram can be followed.
- **Drawing a workflow instead of a data model.** ERDs show information and its relationships; process flowcharts show the sequence of activities.

## A short ER diagram review checklist

Before sharing your model, ask:

- Does every entity represent a real information need?
- Are entity names clear and consistent?
- Are the key attributes marked?
- Are foreign-key references clear?
- Does every connector have a meaningful relationship name or an obvious meaning in the chosen notation?
- Have I stated the diagram notation in a legend?
- Are event-specific facts stored with the event?
- Have I marked uncertain business rules rather than silently guessing?
- Can another person read the diagram and explain the system correctly?
- Does the proposed SQL design preserve the rules shown in the diagram?

A diagram that passes this checklist is ready for a more detailed review. It is not necessarily a final production design; later lessons and testing may reveal additional requirements.

## Summary

An ER diagram is a visual model of the information a system needs and the relationships among that information. It makes a database design easier to discuss, explain and review before or during implementation.

Entities represent the main subjects the organisation manages. Attributes describe those entities. Keys identify rows or connect them to other rows. Relationships show meaningful connections, and endpoint symbols can communicate how many instances may or must participate.

Chen notation commonly uses rectangles for entities, ovals for attributes and diamonds for relationships. Crow's Foot notation commonly places attributes inside entity boxes and uses connector endpoints to show participation and multiplicity. Always state the notation you use.

To draw an ERD, read the requirements, identify entities and events, choose keys, add relevant attributes, connect related entities, label the relationships and review the model with the business owner. Do not guess when a rule is unclear.

In the next lesson, you will study cardinality in practice: how to decide whether relationships are one-to-one, one-to-many or many-to-many, and how to check minimum and maximum participation.

## Key terminology

- **ER diagram (ERD):** A visual representation of entities, attributes and relationships in a data model.
- **Entity:** A person, place, object, event or concept about which information is stored.
- **Attribute:** A fact or property that describes an entity.
- **Relationship:** A meaningful connection between two or more entities.
- **Chen notation:** An ER diagram style that commonly uses rectangles for entities, ovals for attributes and diamonds for relationships.
- **Crow's Foot notation:** An ER diagram style that uses entity boxes, relationship connectors and endpoint symbols to communicate participation and multiplicity.
- **Endpoint:** The end of a relationship connector where symbols indicate how many instances may or must participate.
- **Conceptual model:** A high-level view of business information and its relationships.
- **Logical model:** A structured view of entities, attributes, keys and relationships, independent of a specific DBMS.
- **Physical design:** The implementation details for a selected database product.
- **Associative entity:** An entity used to represent a relationship, often when the relationship has its own attributes or needs its own records.
- **Legend:** A note that explains the symbols and notation used in a diagram.
- **Business rule:** A statement that describes how the organisation operates or what the system must enforce.

## Knowledge assessment

1. What is the purpose of an ER diagram?
2. Name the five kinds of information a logical ERD may communicate.
3. In Chen notation, what do rectangles, ovals and diamonds commonly represent?
4. How does Crow's Foot notation show relationships differently from Chen notation?
5. What is the difference between a conceptual model and a logical ERD?
6. Why is CourseRun a separate entity in the training-centre example?
7. Why is Enrolment represented as an entity rather than only a direct line between Learner and Course?
8. What does a foreign-key label communicate in a logical ERD?
9. Why should a diagram include a legend?
10. Explain how you would translate a written requirement into an ER diagram.
11. Why must unclear business rules be recorded as questions rather than guessed?
12. What is the difference between an ER diagram and a workflow diagram?
13. Give two checks you would perform before sharing an ER diagram with a developer.
14. Why does the actual database still need constraints even when an ERD shows primary and foreign keys?

## Further reading

1. Aalto OpenCS — Entity-Relationship Diagrams: https://opencs.aalto.fi/en/courses/databases/part-5/7-entity-relationship-diagrams
2. IBM — What is an Entity Relationship Diagram?: https://www.ibm.com/think/topics/entity-relationship-diagram
3. PostgreSQL Documentation — Constraints, including primary and foreign keys: https://www.postgresql.org/docs/current/ddl-constraints.html
4. Silberschatz, Korth and Sudarshan, *Database System Concepts* — Entity-Relationship Model and relational design.
