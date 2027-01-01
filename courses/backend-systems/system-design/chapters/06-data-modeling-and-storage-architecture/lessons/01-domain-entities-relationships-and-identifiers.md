---
lesson_id: SYSTEM-DESIGN-CH06-L01
title: "Domain Entities, Relationships and Identifiers"
chapter_id: SYSTEM-DESIGN-CH06
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 40
order: 1
tags: "system-design,data-modeling,entities,relationships"
---

# Domain Entities, Relationships and Identifiers

## Lesson Summary

A reliable data model begins with the meaning of the business, not with a list of columns. This lesson turns a team-work application into entities, value objects, relationships and identifiers. It then uses keys and normalization to avoid ambiguous identity and duplicated facts.

## Why This Lesson Matters

Most business systems need to remember facts about people, organizations, activities and events. If those facts are modeled poorly, the same information gets copied into multiple places, relationships become difficult to enforce, and ordinary changes create inconsistent records. A useful model gives each important fact a clear owner and a reliable way to identify it.

## Prerequisites

- Chapter 3: requirements, workflows, business rules and stakeholder needs.
- Chapter 5: API resource names and stable external identifiers.
- Basic familiarity with tables, rows and columns is helpful, but concepts are introduced here.

## Learning Objectives

By the end, you should be able to:
- distinguish an entity from a value object;
- identify primary keys, foreign keys and candidate keys;
- model one-to-one, one-to-many and many-to-many relationships;
- explain normalization and when deliberate duplication may be justified;
- assign stable identifiers and ownership to business facts.

## Begin With Domain Questions

Before drawing tables, ask what the system needs to remember and what users do with those facts. For a team task product, requirements tell us that people join teams, teams own projects, projects contain tasks, and tasks can carry labels. Those statements reveal candidate concepts and relationships.

Do not assume every noun becomes a table. "Dashboard" may be a screen, not a persistent entity. "Urgent" may be a value of task priority, not a separate object. A concept deserves its own entity when it has identity or lifecycle, is referenced independently, or needs its own rules and history.

## Entities and Value Objects

An **entity** is a domain object whose identity persists through changes to its attributes. A user remains the same user when their display name or email changes. A task remains the same task when its title, due date or status changes.

A **value object** is described by its values rather than by a separately managed identity. Examples include a postal address, a money amount with a currency, or a date range. Two value objects with the same defined values may be considered equivalent. A value object is often embedded within an entity or stored as columns; it does not always need its own table.

A useful test is: "When two objects have identical fields today, must the system still distinguish them tomorrow?" If yes, you probably need entity identity. Two appointments at the same time for the same clinician are still distinct appointments. A pair of identical date ranges may simply be equal values.

## Identifiers: Primary, Candidate and Foreign Keys

A **primary key** uniquely identifies a row in a table. It must be unique and not null. A **candidate key** is any minimal set of attributes that could uniquely identify a row. An email address may be unique at a particular moment, but it can change, be recycled or have verification issues. It is usually safer to assign a stable internal identifier and enforce email uniqueness separately where the product requires it.

A **foreign key** expresses a relationship by requiring a value in one table to match a referenced key in another table. It helps prevent orphan rows. A task's `project_id` can reference an existing project. The database then rejects a task that points to a project that does not exist, subject to the configured constraint behavior.

Surrogate keys such as UUIDs or generated integers are common. Natural keys such as an ISBN or a government-issued reference can be meaningful, but they can have formatting, privacy, mutability or jurisdiction concerns. A natural key can be protected with a unique constraint even when the row uses a surrogate primary key.

A simplified relational design:

```sql
CREATE TABLE users (
  user_id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL
);

CREATE TABLE teams (
  team_id UUID PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE memberships (
  team_id UUID NOT NULL REFERENCES teams(team_id),
  user_id UUID NOT NULL REFERENCES users(user_id),
  role TEXT NOT NULL,
  joined_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (team_id, user_id)
);

CREATE TABLE projects (
  project_id UUID PRIMARY KEY,
  team_id UUID NOT NULL REFERENCES teams(team_id),
  name TEXT NOT NULL
);

CREATE TABLE tasks (
  task_id UUID PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES projects(project_id),
  title TEXT NOT NULL,
  status TEXT NOT NULL,
  due_at TIMESTAMPTZ
);
```

The `memberships` table has a composite primary key: the same user cannot be added to the same team twice. A separate membership ID could be useful if memberships are referenced by other records or have an independent lifecycle, but it is not required for every join table.

## Relationship Cardinality

**Cardinality** describes how many instances can participate in a relationship.

- **One-to-one:** one user has one profile record, and each profile belongs to one user.
- **One-to-many:** one project has many tasks; each task belongs to one project.
- **Many-to-many:** a user can join many teams, and a team can contain many users. The membership table resolves this relationship into two one-to-many relationships.

A common mistake is storing many-to-many values as a comma-separated string such as `"user_1,user_2,user_3"`. The database cannot reliably enforce each member's existence, filter individual membership efficiently or attach role and joined-date attributes to each relationship. A join table makes the relationship explicit.

Relationship rules should come from the domain. A task may have one current assignee, but a task's history may contain many assignees over time. If the product needs that history, model assignment events or a task-assignment history table rather than overwriting the only assignee field.

## Normalization and Update Anomalies

**Normalization** organizes relational data to reduce unnecessary duplication and prevent inconsistent updates. In an unnormalized task table, storing the team name on every task means renaming a team requires many updates. If one row is missed, the system presents conflicting names.

A normalized design stores the team name once in the teams table and refers to the team by key. The task stores its project reference; the project stores its team reference. This reduces update anomalies and gives one authoritative place to change the name.

At a beginner level, the useful intuition behind first, second and third normal forms is:
- store atomic values rather than repeating lists inside a field;
- make each row represent one kind of fact and avoid partial dependency on part of a composite key;
- avoid storing non-key facts that depend on another non-key fact in the same table.

Normalization is not a contest to create the maximum number of tables. Excessive fragmentation can make common reads complex. A design may deliberately duplicate a small, immutable or historical display value to preserve an event snapshot or improve a measured read path. The key is to name the copy as a snapshot or derived value, identify its owner, and define how it can become stale.

## Data Ownership

Ownership answers which component is allowed to make authoritative changes to a fact. In the example, the team service or domain module may own membership and role rules; the task domain owns task status. A task should not independently redefine whether a user is a member of a team.

Ownership is a logical rule even in a modular monolith where all tables share one database. When services are separated later, clear ownership prevents multiple services from writing the same record and overwriting one another. Other components can read through an interface or maintain derived copies, but only the owner changes the authoritative fact.

## Worked Example: Model Users, Teams, Memberships, Tasks and Labels

Suppose a user can join multiple teams, a team can own multiple projects, each project contains tasks, and tasks can have several labels. The model contains users, teams, memberships, projects, tasks, labels and task-label links.

The many-to-many task-label relation uses a join table:

```sql
CREATE TABLE labels (
  label_id UUID PRIMARY KEY,
  team_id UUID NOT NULL REFERENCES teams(team_id),
  name TEXT NOT NULL,
  UNIQUE (team_id, name)
);

CREATE TABLE task_labels (
  task_id UUID NOT NULL REFERENCES tasks(task_id),
  label_id UUID NOT NULL REFERENCES labels(label_id),
  PRIMARY KEY (task_id, label_id)
);
```

The unique constraint prevents duplicate label names inside one team while allowing two teams to use the same name. The join table prevents a task-label pair from being repeated. If labels are team-scoped, the application must also ensure a task cannot attach a label from a different team; this can be enforced with composite foreign keys or a carefully designed domain transaction. A simple pair of foreign keys alone does not prove that both referenced rows belong to the same team.

## Practical Activity: Clinic Appointment ER Model

Draw an entity-relationship diagram for a clinic appointment system. Include patients, clinicians, clinics and appointments. For every relationship, mark its cardinality and optionality. Propose primary keys and foreign keys. Decide whether a patient email is an identifier or a unique contact attribute. Add a rule that prevents two active appointments from occupying the same clinician and time slot, then explain whether a simple uniqueness rule is enough when appointment status changes.

**Expected artefact:** an ER diagram, a key dictionary and 5–8 integrity rules. Include one rejected alternative and explain the anomaly it would create.

## Common Mistakes and Misconceptions

- **Using email as permanent identity:** addresses change and may be reassigned. Use a stable internal key and treat email as a mutable, separately constrained attribute.
- **Storing lists in comma-separated text:** individual relationships cannot be reliably constrained or queried. Use a join table or an appropriate collection model.
- **Making every noun a table:** some nouns are values, statuses or UI concepts. Model independent identity and lifecycle rather than vocabulary alone.
- **Duplicating a mutable fact everywhere:** the same fact can drift. Normalize it or label the copy as a controlled snapshot.
- **Normalizing without considering reads:** a theoretically elegant schema can require expensive query composition. Start with correctness, then optimize measured access patterns transparently.

## Knowledge Check

1. Why does a user remain the same entity after an email change?
2. How does a join table represent many-to-many membership?
3. What problem does a foreign key prevent?
4. Why can storing a team name on every task cause an update anomaly?
5. When might a deliberate duplicate be acceptable?

**Answer guidance:** Entity identity persists across attribute changes. A join table stores one row for each relationship pair. A foreign key prevents a reference to a missing parent. Duplicated mutable facts can disagree after partial updates. A duplicate can be justified as a documented snapshot or derived representation with an explicit owner and update strategy.

## Assessment and Expected Learning Outcome

A successful model has stable identifiers, explicit cardinality, enforceable relationships and clear ownership. You should be able to explain why each entity exists, identify value objects, justify the chosen keys and point out at least one anomaly in an alternative design.

## Glossary

- **Entity:** A domain object with identity that persists through attribute changes.
- **Value object:** A concept defined by its values rather than separate identity.
- **Primary key:** A unique, non-null identifier for a row.
- **Foreign key:** A constraint linking a row to a referenced key.
- **Cardinality:** The number of instances that can participate in a relationship.
- **Join table:** A table that represents a relationship, often many-to-many.
- **Normalization:** Organizing relational facts to reduce redundancy and anomalies.
- **Data ownership:** The authority responsible for changing an important fact.

## Further Reading

- PostgreSQL — Constraints: https://www.postgresql.org/docs/current/ddl-constraints.html
- MongoDB — Data Modeling: https://www.mongodb.com/docs/manual/data-modeling/
- MongoDB — Map Schema Relationships: https://www.mongodb.com/docs/manual/data-modeling/schema-design-process/map-relationships/

## Topic-Specific Visual

![Domain Entities, Relationships and Identifiers: users and teams connect through memberships while projects contain tasks and tasks connect to labels through a join table.](../assets/svg/01-domain-entities-relationships-and-identifiers.svg)

**Figure 6.1:** Entities, keys and relationship tables make the domain structure explicit.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
