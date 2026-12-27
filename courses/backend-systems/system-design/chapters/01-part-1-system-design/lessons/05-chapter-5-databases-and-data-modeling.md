---
lesson_id: SYSTEM-DESIGN-CH01-L05
title: "Chapter 5 — Databases and Data Modeling"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 67
order: 5
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-5-databases-and-data-modeling"
---

**Summary.** Imagine TaskTracker stores tasks in a simple text file: Buy milk Study system design Call friend For one user on one laptop, that may be fine.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what data storage is,
- why files are often not enough,
- what a database is,
- what a database management system is,
- what persistence means,
- what a schema is,
- what relational databases are,
- what tables, rows, and columns are,
- what primary keys are,
- what foreign keys are,
- what unique constraints are,

---

# Chapter 5 — Databases and Data Modeling

In Chapter 4, you learned how clients communicate with a backend through APIs.

An API defines operations such as:

```text
POST /v1/tasks
GET  /v1/tasks
PATCH /v1/tasks/{task_id}
DELETE /v1/tasks/{task_id}

```

But those operations must do something real.

When a user creates a task, the system must remember it.

When a user lists tasks, the system must retrieve them.

When a user updates a task, the system must change stored data safely.

When a user deletes a task, the system must remove or mark it as deleted.

That means the system needs a place to store data.

This chapter teaches you how backend systems store, organize, retrieve, protect, and model data.

You will learn what databases are, why they exist, how relational databases work, how NoSQL databases differ, how to design data models, and how database choices affect the rest of the system.

This is one of the most important chapters in the course.

Why?

Because many system design problems are actually data problems.

If your data model is weak, your API becomes awkward, your queries become slow, your scaling becomes difficult, and your consistency guarantees become fragile.

If your data model is strong, many architectural decisions become clearer.

## Why This Matters

Imagine TaskTracker stores tasks in a simple text file:

- Buy milk

- Study system design

- Call friend

For one user on one laptop, that may be fine.

But now suppose:

- many users use the system,

- tasks have owners, statuses, priorities, due dates, comments, and attachments,

- users update tasks concurrently,

- the server restarts,

- the file becomes corrupted,

- one user tries to read while another writes,

- you need to search by status, due date, assignee, and project,

- you need to guarantee that a task is not lost after the system says “saved.”

A plain file becomes dangerous.

You need a database.

A database helps with:

- durable storage,

- structured querying,

- concurrency control,

- data integrity,

- transactions,

- indexing,

- backup and recovery,

- access control.

But a database is not a magic box.

It has limits.

It has trade-offs.

It must be designed around how the system actually uses data.

This chapter teaches you how to make those decisions.

## Prerequisites

Before this chapter, you should understand:

- what a client is,

- what a server is,

- what an API is,

- what a request and response are,

- what functional and non-functional requirements are,

- basic traffic estimation,

- basic HTTP methods.

No prior database knowledge is required.

# Start With a Real-World Problem

Suppose you build TaskTracker.

At first, you store tasks in memory:

`tasks = []`

When a user creates a task, you append it:

`tasks.append({"title": "Buy milk"})`

This works until the server restarts.

Then all tasks disappear.

So you move tasks to a file:

`tasks.json`

Now data survives restarts.

But new problems appear.

## Problem 1: Concurrent Writes

Two users update the file at the same time.

User A reads the file.

User B reads the file.

User A writes changes.

User B writes changes.

User B may overwrite User A’s changes.

This is called a lost update.

A database helps manage concurrent access.

## Problem 2: Efficient Querying

You want to answer questions like:

Give me all open tasks for user Alice, sorted by due date.

With a file, you may need to read the whole file and filter manually.

That is slow.

A database can use indexes to find matching rows quickly.

## Problem 3: Data Integrity

You want to ensure:

- every task has a valid owner,

- task IDs are unique,

- email addresses are unique,

- status is one of allowed values,

- a comment belongs to an existing task.

With files, these rules are easy to violate accidentally.

A database can enforce constraints.

## Problem 4: Partial Failures

Suppose creating a task also creates an activity log entry.

What if the task is saved but the log fails?

Should the whole operation be undone?

A database transaction can make multiple operations succeed together or fail together.

## Problem 5: Recovery

If the server crashes in the middle of writing data, can the database recover?

Can it avoid corrupting files?

Can it restore from backups?

Databases are designed for these problems.

## Problem 6: Scale

If the system grows from 100 users to 1 million users, the database may become the bottleneck.

You will need to think about:

- indexes,

- query efficiency,

- connection limits,

- replication,

- partitioning,

- caching,

- data model choices.

This chapter focuses on modeling and choosing data stores.

Later, you will learn how to scale them.

# Intuition

A database is like a highly organized warehouse for data.

Imagine a warehouse with:

- shelves,

- labeled bins,

- inventory records,

- rules for where items can be placed,

- a system for finding items quickly,

- a process for recording changes safely,

- guards preventing unauthorized access.

A file is like throwing items into a cardboard box.

It may work when there are only a few items.

But when there are many items, many people, and many operations, you need structure.

A database provides structure.

A useful beginner mental model:

```text
Application needs data
   ↓
Database stores data
   ↓
Database provides safe ways to read/write data

```

But there is an important distinction:

A database is not just storage.

A database is storage plus rules plus query ability plus concurrency control plus recovery mechanisms.

# Core Concept

Let us build database understanding step by step.

## 1. What Is Data?

### Simple explanation

Data is facts the system needs to remember.

### Examples

For TaskTracker:

- user email,

- task title,

- task status,

- due date,

- comment text,

- project name.

For a blog:

- post title,

- post body,

- author,

- published date,

- comments.

For a chat app:

- sender,

- receiver,

- message body,

- timestamp,

- delivery status.

### Practical use

System design asks:

What data must the system store?

How is that data used?

Who can access it?

How often is it read?

How often is it written?

What shape does it have?

What consistency does it need?

Data shape and access patterns drive database choice.

## 2. What Is Persistence?

### Simple explanation

Persistence means data survives after the program stops.

### Formal term

Persistence.

### Example

If a task is stored only in memory, it disappears when the server restarts.

If it is stored in a database, it remains.

### Practical use

Backend systems usually need persistence for important data.

Examples of persistent data:

- user accounts,

- orders,

- payments,

- messages,

- tasks,

- blog posts.

Examples of possibly non-persistent data:

- temporary cache entries,

- short-lived session tokens,

- in-progress UI state,

- some analytics buffers.

Not all data needs the same durability.

## 3. What Is a Database?

### Simple explanation

A database is a system for storing and retrieving data reliably.

### Formal term

Database.

### Example

A TaskTracker database may store:

- users

- tasks

- comments

- projects

### Practical use

A database helps with:

- persistence,

- querying,

- indexing,

- constraints,

- transactions,

- concurrency control,

- recovery.

Important beginner distinction:

A database is not just a file on disk.

It is software plus data plus rules plus operational mechanisms.

## 4. What Is a DBMS?

### Simple explanation

A DBMS is the software that manages a database.

### Formal term

Database Management System.

### Examples

Conceptual examples:

- PostgreSQL,

- MySQL,

- SQLite,

- MongoDB,

- Redis,

- Cassandra,

- DynamoDB.

### Practical use

When people say “database,” they often mean the DBMS plus the stored data.

In system design, you usually care about:

- what kind of DBMS,

- what data model,

- what consistency model,

- what access patterns,

- what operational constraints.

## 5. What Is a Schema?

### Simple explanation

A schema is the structure of the data.

It defines what tables exist, what columns exist, and what rules apply.

### Formal term

Schema.

### Example

A tasks table schema may be:

- tasks

- -----

- task_id

- user_id

- title

- status

- priority

- due_at

- created_at

- updated_at

Rules may include:

- task_id is unique,

- user_id must refer to an existing user,

- title cannot be empty,

- status must be one of: open, done, archived.

### Practical use

Schemas can be:

- strict, as in many relational databases,

- flexible, as in many document databases,

- absent or dynamic, in some key-value stores.

A strict schema helps enforce data quality.

A flexible schema can make changes easier.

Both have trade-offs.

# Relational Databases

Relational databases are the most common starting point for backend systems.

They store data in tables.

They are called “relational” because tables can relate to each other.

Examples conceptually include:

- PostgreSQL,

- MySQL,

- SQLite,

- MariaDB.

You do not need to memorize product differences yet.

Learn the model.

## 6. What Is a Table?

### Simple explanation

A table is a collection of similar records.

### Formal term

Table, relation.

### Example

A `users` table stores user records.

| user_id | email | password_hash | created_at |
| --- | --- | --- | --- |
| 1 | alice@example.com | $2b$10$abc... | 2026-01-01 |
| 2 | bob@example.com | $2b$10$xyz... | 2026-01-02 |

A `tasks` table stores task records.

| task_id | user_id | title | status | created_at |
| --- | --- | --- | --- | --- |
| 10 | 1 | Buy milk | open | 2026-10-05 |
| 11 | 1 | Study system design | open | 2026-10-05 |

### Practical use

Tables are good for structured data with consistent fields.

Examples:

- users,

- orders,

- products,

- invoices,

- tasks,

- blog posts.

## 7. What Is a Row?

### Simple explanation

A row is one record.

### Formal term

Row, tuple, record.

### Example

One row in the `tasks` table represents one task.

- task_id = 10

- user_id = 1

- title = Buy milk

- status = open

### Practical use

Rows usually represent entities:

- one user,

- one task,

- one order,

- one comment.

## 8. What Is a Column?

### Simple explanation

A column is one field or attribute of a record.

### Formal term

Column, attribute, field.

### Example

In the `tasks` table:

- task_id

- user_id

- title

- status

- priority

- due_at

- created_at

- updated_at

### Practical use

Columns define what information is stored about each entity.

Choosing columns carefully is part of data modeling.

## 9. What Is a Primary Key?

### Simple explanation

A primary key is a value that uniquely identifies one row in a table.

### Formal term

Primary key.

### Example

In `tasks`, `task_id` may be the primary key.

| task_id | title |
| --- | --- |
| 10 | Buy milk |
| 11 | Study system design |

No two rows can have the same `task_id`.

### Requirements for a good primary key

A primary key should be:

- unique,

- stable,

- non-null,

- simple to index,

- hard to guess if security matters.

### Common primary key choices

| Choice | Example | Pros | Cons |
| --- | --- | --- | --- |
| Auto-increment integer | 1, 2, 3 | compact, ordered, easy | predictable, may leak count |
| UUID | 9f8b7c6d-... | globally unique, hard to guess | larger, less ordered |
| ULID | 01H... | sortable, unique | less common |
| Short code | abc123 | compact, user-friendly | collision handling |
| Composite key | (user_id, project_code) | natural uniqueness | more complex |

For beginner system design, auto-increment integers are common.

For distributed systems or public APIs, UUIDs or opaque IDs may be better.

There is no universal winner.

## 10. What Is a Foreign Key?

### Simple explanation

A foreign key is a column that points to a row in another table.

### Formal term

Foreign key.

### Example

In the `tasks` table:

`user_id`

refers to:

`users.user_id`

This means:

Every task must belong to a valid user.

`tasks.user_id → users.user_id`

### Practical use

Foreign keys help enforce relationships and data integrity.

If you try to insert a task with `user_id = 999` and no such user exists, the database can reject it.

This prevents orphan records.

## 11. What Is a Unique Constraint?

### Simple explanation

A unique constraint prevents duplicate values in a column or set of columns.

### Formal term

Unique constraint.

### Example

A `users` table may require unique email:

`email UNIQUE`

So two users cannot have the same email.

Another example:

`UNIQUE (user_id, project_id, task_number)`

could ensure each project has unique task numbers per user.

### Practical use

Unique constraints are essential for correctness.

They prevent accidental duplicates at the database level.

For example:

- one account per email,

- one username per user,

- one active subscription per user,

- one order item per product per order.

## 12. What Is NOT NULL?

### Simple explanation

A NOT NULL constraint requires a column to have a value.

### Formal term

NOT NULL constraint.

### Example:

`title NOT NULL`

means a task must have a title.

### Practical use

Use NOT NULL for fields that must always exist.

Be careful with optional fields.

Sometimes NULL is acceptable.

Sometimes an empty string or explicit status value is better.

This depends on your application logic.

# Relationships

Relationships are one of the most important parts of data modeling.

You must understand how entities relate.

Common relationship types:

- one-to-one,

- one-to-many,

- many-to-one,

- many-to-many.

## 13. One-to-One Relationship

### Simple explanation

One row in table A relates to exactly one row in table B.

### Example

A user may have one profile.

- User has one Profile

- Profile belongs to one User

Tables:

- users

- -----

- user_id

- email

- user_profiles

- -------------

- user_id

- bio

- avatar_url

Here `user_profiles.user_id` is both a foreign key and a unique constraint.

### Practical use

One-to-one relationships are often used to separate rarely accessed or optional data.

Example:

- user account data,

- user detailed profile data.

But do not over-split tables without reason.

Sometimes one table is simpler.

## 14. One-to-Many Relationship

### Simple explanation

One row in table A relates to many rows in table B.

### Example

A user can have many tasks.

- User has many Tasks

- Task belongs to one User

Tables:

- users

- -----

- user_id

- email

- tasks

- -----

- task_id

- user_id

- title

- status

The `tasks.user_id` column points to `users.user_id`.

### Practical use

This is the most common relationship.

Examples:

- one user has many orders,

- one blog post has many comments,

- one project has many tasks,

- one conversation has many messages.

## 15. Many-to-One Relationship

Many-to-one is just one-to-many viewed from the other side.

Example:

`Many tasks belong to one user.`

In the `tasks` table, each task row has one `user_id`.

## 16. Many-to-Many Relationship

### Simple explanation

Many rows in table A relate to many rows in table B.

### Example

A student can enroll in many courses.

A course can have many students.

`Student many-to-many Course`

Relational databases cannot directly store many-to-many relationships in one column.

You need a join table.

Tables:

- students

- --------

- student_id

- name

- courses

- -------

- course_id

- title

- enrollments

- -----------

- student_id

- course_id

- enrolled_at

The `enrollments` table connects students and courses.

### Practical use

Many-to-many relationships appear often.

Examples:

- users and groups,

- posts and tags,

- tasks and labels,

- products and categories,

- drivers and vehicles,

- orders and coupons.

### Important modeling lesson

Do not store many-to-many data as a comma-separated list.

Bad:

- posts

- -----

- post_id

- title

- tag_ids "1,2,3,4"

Why bad?

- hard to query,

- hard to enforce validity,

- hard to update,

- hard to index,

- prone to corruption.

Better:

- post_tags

- ---------

- post_id

- tag_id

# Example Data Model: TaskTracker

Let us model TaskTracker properly.

## Entities

Likely entities:

- User,

- Project,

- Task,

- Comment,

- Label,

- Assignment.

## Relationships

Possible relationships:

- User has many Projects

- Project has many Tasks

- Task belongs to Project

- Task belongs to User as owner

- Task can have many Comments

- Comment belongs to Task

- Comment belongs to User as author

- Task can have many Labels

- Label can belong to many Tasks

- Task can be assigned to many Users

- User can be assigned to many Tasks

## Simplified Tables

### users

| column | type idea | constraint |
| --- | --- | --- |
| user_id | integer/UUID | primary key |
| email | string | unique, not null |
| password_hash | string | not null |
| created_at | timestamp | not null |

### projects

| column | type idea | constraint |
| --- | --- | --- |
| project_id | integer/UUID | primary key |
| owner_user_id | integer/UUID | foreign key to users |
| name | string | not null |
| created_at | timestamp | not null |

### tasks

| column | type idea | constraint |
| --- | --- | --- |
| task_id | integer/UUID | primary key |
| project_id | integer/UUID | foreign key to projects |
| owner_user_id | integer/UUID | foreign key to users |
| title | string | not null |
| description | text | nullable |
| status | enum/string | not null |
| priority | enum/string | nullable |
| due_at | timestamp | nullable |
| created_at | timestamp | not null |
| updated_at | timestamp | not null |

### comments

| column | type idea | constraint |
| --- | --- | --- |
| comment_id | integer/UUID | primary key |
| task_id | integer/UUID | foreign key to tasks |
| user_id | integer/UUID | foreign key to users |
| body | text | not null |
| created_at | timestamp | not null |

### labels

| column | type idea | constraint |
| --- | --- | --- |
| label_id | integer/UUID | primary key |
| name | string | not null |
| color | string | nullable |

### task_labels

| column | type idea | constraint |
| --- | --- | --- |
| task_id | integer/UUID | foreign key |
| label_id | integer/UUID | foreign key |
| added_at | timestamp | not null |

Primary key could be composite:

`PRIMARY KEY (task_id, label_id)`

### assignments

| column | type idea | constraint |
| --- | --- | --- |
| task_id | integer/UUID | foreign key |
| user_id | integer/UUID | foreign key |
| assigned_at | timestamp | not null |
| assigned_by | integer/UUID | foreign key |

This is still simplified, but it shows how relationships become tables.

# Entity Relationship Diagram

A simple conceptual diagram:

- [users]

- |

- | 1

- |

- | many

- v

- [projects]

- |

- | 1

- |

- | many

- v

- [tasks]

- |

- | 1

- |

- | many

- v

- [comments]

And many-to-many:

- [tasks] many-to-many [labels]

- via task_labels

- [tasks] many-to-many [users]

- via assignments

In ASCII:

- users

- |

- | owns

- v

- projects

- |

- | contains

- v

- tasks

- | \

- |  \

- |   \-- task_labels --> labels

- |

- \------ assignments --> users

- |

- v

- comments

You do not need perfect diagramming skill.

You need to understand relationships.

# Indexes

## 17. What Is an Index?

### Simple explanation

An index is a data structure that helps the database find rows quickly.

### Formal term

Index.

### Analogy

Imagine a book.

Without an index, to find all mentions of “distributed systems,” you may read every page.

With an index, you jump directly to the relevant pages.

A database index works similarly.

### Example

Suppose users frequently run:

```text
SELECT *
FROM tasks
WHERE user_id = 42
  AND status = 'open'
ORDER BY created_at DESC
LIMIT 20;

```

Without an index, the database may scan many rows.

With an index on:

`(user_id, status, created_at)`

the database can find matching tasks much faster.

## 18. How Indexes Work Conceptually

Most relational databases use index structures similar to balanced trees, often B-trees.

You do not need to implement one.

The important idea:

An index stores values in an ordered way and points to the rows containing those values.

For example, an index on `email` may conceptually look like:

```text
 → row 1
   → row 2
 → row 3

```

When you search by email, the database can jump directly to the row.

## 19. Composite Indexes

A composite index contains multiple columns.

Example:

`INDEX (user_id, status, created_at)`

This helps queries that filter or sort using those columns in a compatible order.

Example good query:

- WHERE user_id = 42

- AND status = 'open'

- ORDER BY created_at DESC

Example maybe less effective query:

- WHERE status = 'open'

- ORDER BY created_at DESC

because it does not start with `user_id`.

Different databases handle this differently, but the beginner lesson is:

Index column order matters.

## 20. Index Trade-Offs

Indexes are not free.

### Advantages

- faster reads,

- faster filtering,

- faster sorting,

- faster uniqueness checks,

- better scalability for query-heavy systems.

### Disadvantages

- slower writes,

- more storage,

- more maintenance,

- possible index bloat,

- more complexity in query planning.

Every time you insert, update, or delete a row, the database may also update all relevant indexes.

So too many indexes can hurt write performance.

### Rule of thumb

Create indexes based on real access patterns.

Do not index every column blindly.

Ask:

Which queries run frequently?

Which columns are filtered, joined, sorted, or required to be unique?

# SQL Conceptually

SQL is the standard language used by many relational databases.

You do not need to master SQL for system design, but you should understand common operations.

## 21. SELECT

SELECT reads data.

Example:

```text
SELECT task_id, title, status
FROM tasks
WHERE user_id = 42
  AND status = 'open'
ORDER BY created_at DESC
LIMIT 20;

```

Meaning:

Give me up to 20 open tasks for user 42, newest first.

## 22. INSERT

INSERT creates data.

Example:

```text
INSERT INTO tasks (
  user_id,
  title,
  status,
  created_at,
  updated_at
) VALUES (
  42,
  'Study system design',
  'open',
  NOW(),
  NOW()
);

```

Meaning:

Create a new task.

## 23. UPDATE

UPDATE changes data.

Example:

```text
UPDATE tasks
SET status = 'done',
    updated_at = NOW()
WHERE task_id = 123;

```

Meaning:

Mark task 123 as done.

Important:

Always be careful with UPDATE.

Without WHERE, you may update all rows.

## 24. DELETE

DELETE removes data.

Example:

- DELETE FROM tasks

- WHERE task_id = 123;

In many systems, you may prefer soft delete:

```text
UPDATE tasks
SET deleted_at = NOW()
WHERE task_id = 123;

```

Then queries usually include:

`WHERE deleted_at IS NULL`

Soft delete has trade-offs, discussed later.

## 25. JOIN

JOIN combines rows from related tables.

Example:

```text
SELECT tasks.title, users.email
FROM tasks
JOIN users ON tasks.user_id = users.user_id
WHERE tasks.status = 'open';

```

Meaning:

Get open tasks along with owner email.

Joins are powerful but can become expensive if not indexed properly.

# Transactions

## 26. What Is a Transaction?

### Simple explanation

A transaction is a group of database operations that are treated as one all-or-nothing unit.

### Formal term

Transaction.

### Example

Suppose transferring money involves:

- 1. Deduct $100 from Alice.

- 2. Add $100 to Bob.

If step 1 succeeds but step 2 fails, money disappears.

That is unacceptable.

A transaction ensures both happen or neither happens.

## 27. ACID

ACID describes properties of reliable transactions.

| Letter | Meaning | Simple explanation |
| --- | --- | --- |
| A | Atomicity | All operations happen, or none happen |
| C | Consistency | Database moves from valid state to valid state |
| I | Isolation | Concurrent transactions do not interfere incorrectly |
| D | Durability | Once committed, data survives failures |

Let us explain each simply.

### Atomicity

Atomicity means:

All or nothing.

Example:

- BEGIN TRANSACTION

- INSERT order

- INSERT order_items

- UPDATE inventory

- COMMIT

If any step fails:

`ROLLBACK`

The database undoes the partial work.

### Consistency

Consistency means:

The database should not end up in an invalid state.

Example:

- order total matches items,

- inventory does not go negative,

- foreign keys remain valid,

- unique constraints remain satisfied.

Consistency is enforced by constraints, application rules, and transactions.

### Isolation

Isolation means:

Transactions running at the same time should not see each other’s incomplete changes in confusing ways.

Example:

Two users try to buy the last concert ticket.

Without proper isolation/locking, both may think they succeeded.

The database helps prevent this.

Different isolation levels provide different guarantees and performance trade-offs.

Beginner intuition:

Stronger isolation is safer but may reduce concurrency.

### Durability

Durability means:

Once the database says the transaction committed, the data should survive crashes.

Databases use techniques such as write-ahead logs, checkpoints, and replication to provide durability.

You do not need implementation details yet.

Just remember:

Durability is why committed data should not disappear after ordinary failures.

## 28. Transaction Example: Creating an Order

Suppose an e-commerce system creates an order.

Operations:

- 1. Check inventory.

- 2. Reserve inventory.

- 3. Create order row.

- 4. Create order item rows.

- 5. Create payment intent.

These should happen atomically.

Conceptual transaction:

```text
BEGIN

SELECT stock FROM products WHERE product_id = 77 FOR UPDATE;

IF stock >= 1 THEN
    UPDATE products SET stock = stock - 1 WHERE product_id = 77;
    INSERT INTO orders (...);
    INSERT INTO order_items (...);
    COMMIT;
ELSE
    ROLLBACK;
    RETURN "out_of_stock";
END IF;

```

The exact syntax is less important than the idea:

Either the whole order succeeds, or nothing partially happens.

# Concurrency and Locks

## 29. Why Concurrency Matters

Real systems have many users acting at the same time.

Suppose two users update the same task.

User A sets status to `done`.

User B sets priority to `high`.

If the system is not careful, one update may overwrite the other.

Databases provide concurrency control.

## 30. Pessimistic Locking

### Simple explanation

Lock the row while you work on it.

Others must wait.

Example:

```text
SELECT *
FROM tasks
WHERE task_id = 123
FOR UPDATE;

```

Then update.

This prevents conflicting changes.

### Advantages

- strong protection against conflicts,

- simpler reasoning in some cases.

### Disadvantages

- reduces concurrency,

- can cause waiting,

- can cause deadlocks if not careful.

Use when conflicts are common or correctness is critical.

## 31. Optimistic Concurrency Control

### Simple explanation

Do not lock. Instead, check whether the row changed since you read it.

Common method: version column.

- tasks

- -----

- task_id

- title

- status

- version

User A reads task with version 5.

User B reads task with version 5.

User A updates:

```text
UPDATE tasks
SET status = 'done',
    version = 6
WHERE task_id = 123
  AND version = 5;

```

This succeeds.

User B tries:

```text
UPDATE tasks
SET priority = 'high',
    version = 6
WHERE task_id = 123
  AND version = 5;

```

This fails because version is now 6.

The application can reload and retry or tell the user:

Someone else changed this task. Please review and try again.

### Advantages

- better concurrency,

- no long locks,

- good for collaborative systems.

### Disadvantages

- conflicts must be handled by application,

- retries may be needed.

### Practical use

Optimistic concurrency is common for user-edited documents, profiles, tasks, and CMS content.

# NoSQL Databases

NoSQL does not mean “no SQL.”

It usually means “not primarily relational.”

NoSQL databases are designed for specific data shapes, scale patterns, or access patterns.

Important rule:

NoSQL is not automatically better or worse.

It is a different set of trade-offs.

## 32. Key-Value Stores

### Simple explanation

A key-value store maps keys to values.

You ask for a value by providing its key.

### Example

- session:abc123 → { user_id: 42, expires_at: ... }

- user_profile:42 → { name: "Alice", avatar: "..." }

### Operations

Typical operations:

- GET key

- SET key value

- DELETE key

### Advantages

- very simple,

- fast lookups,

- easy to scale,

- good for caches and sessions.

### Disadvantages

- limited querying,

- no rich relationships,

- hard to answer “find all tasks for user” unless key design supports it.

### Good uses

- caching,

- session storage,

- simple lookup tables,

- feature flags,

- counters,

- temporary tokens.

Conceptual examples:

- Redis,

- Memcached,

- DynamoDB,

- RocksDB.

## 33. Document Databases

### Simple explanation

A document database stores semi-structured documents, often JSON-like.

Each document can have its own fields.

### Example

An order document:

```text
{
  "order_id": "ord_123",
  "user_id": "usr_42",
  "status": "paid",
  "items": [
    {
      "product_id": "prod_77",
      "quantity": 2,
      "price_cents": 1500
    },
    {
      "product_id": "prod_88",
      "quantity": 1,
      "price_cents": 900
    }
  ],
  "shipping_address": {
    "line1": "123 Main St",
    "city": "Springfield"
  },
  "created_at": "2026-10-05T10:30:00Z"
}


```
### Advantages

- flexible schema,

- natural fit for JSON APIs,

- can embed related data,

- good for hierarchical objects.

### Disadvantages

- duplication can occur,

- updating embedded data can be complex,

- relationships are not as natural as in relational databases,

- transactions may be weaker or more complex depending on system.

### Good uses

- catalogs,

- content management,

- user profiles,

- event payloads,

- documents with variable fields.

Conceptual examples:

- MongoDB,

- Couchbase,

- Firestore,

- DynamoDB with document-like usage.

## 34. Column-Family / Wide-Column Stores

### Simple explanation

These stores organize data by columns rather than rows.

They are often good for massive write throughput and time-series-like access.

### Example

Sensor readings:

- user_id = 42

- timestamp = 2026-10-05T10:00:00Z

- temperature = 22.5

- humidity = 48

Data may be partitioned by user and time.

### Advantages

- good for large-scale writes,

- efficient for certain analytical access patterns,

- can compress well.

### Disadvantages

- not ideal for ad hoc relational queries,

- data modeling must match access patterns very carefully,

- operational complexity can be high.

### Good uses

- logs,

- metrics,

- IoT data,

- event streams,

- analytical workloads.

Conceptual examples:

- Cassandra,

- HBase,

- Bigtable-like systems.

## 35. Graph Databases

### Simple explanation

Graph databases store entities as nodes and relationships as edges.

They are good when relationships are the main thing you query.

### Example

Social network:

- Alice --follows--> Bob

- Bob --follows--> Carol

- Carol --likes--> Post123

Query:

Find friends of friends of Alice who liked posts about system design.

### Advantages

- natural for highly connected data,

- efficient traversal of relationships,

- good for recommendation, fraud detection, social graphs.

### Disadvantages

- not always best for simple tabular data,

- can be operationally specialized,

- queries may become complex.

### Good uses

- social networks,

- knowledge graphs,

- fraud detection,

- recommendation engines,

- network topology.

Conceptual examples:

- Neo4j,

- Amazon Neptune,

- JanusGraph.

# Other Important Data Stores

A backend system often uses more than one kind of data store.

This is called polyglot persistence.

Simple meaning:

Use different stores for different kinds of data.

## 36. Object Storage

### Simple explanation

Object storage stores files as objects.

Each object has data, metadata, and a unique key.

### Examples

- photos,

- videos,

- backups,

- uploaded documents,

- static assets.

### Why not database?

Large binary files can bloat databases.

Object storage is designed for:

- large files,

- high durability,

- HTTP access,

- metadata,

- versioning,

- lifecycle policies.

Conceptual examples:

- AWS S3,

- Google Cloud Storage,

- Azure Blob Storage,

- MinIO.

Important architectural pattern:

- Metadata in database

- File bytes in object storage

Example:

- photos table

- ------------

- photo_id

- user_id

- caption

- storage_key

- created_at

The database stores `storage_key`, not the whole image.

## 37. Search Indexes

### Simple explanation

Search indexes are optimized for text search and relevance ranking.

### Example

Users search:

`"system design caching"`

A relational database can do simple text matching, but full-text search at scale often needs a dedicated search engine.

### Good uses

- site search,

- product search,

- log search,

- document search.

Conceptual examples:

- Elasticsearch,

- OpenSearch,

- Solr,

- Meilisearch,

- Typesense.

Pattern:

- Primary database stores authoritative data

- Search index stores searchable copies

- Events update search index

## 38. Time-Series Databases

### Simple explanation

Time-series databases store measurements over time.

### Examples

- metrics,

- sensor readings,

- server stats,

- application events.

### Good uses

- monitoring,

- analytics,

- IoT.

Conceptual examples:

- Prometheus,

- InfluxDB,

- TimescaleDB.

## 39. Caches as Data Stores

A cache can act like a data store for temporary data.

Examples:

- session data,

- frequently accessed objects,

- computed results,

- rate limit counters.

But caches are usually not the primary source of truth.

Important distinction:

- Cache = speed

- Database = authority

If the cache loses data, the system should recover from the database.

If the database loses data, that may be a disaster.

# Choosing SQL vs NoSQL

This is one of the most common beginner confusion points.

People ask:

Is SQL better than NoSQL?

The correct answer is:

It depends.

More precisely:

Choose the data model based on access patterns, consistency requirements, schema stability, relationships, scale, operational constraints, and team familiarity.

## 40. When Relational Databases Are Often Good

Use a relational database when you need:

- strong relationships,

- transactions,

- ad hoc querying,

- data integrity constraints,

- structured schema,

- reporting,

- joins,

- uniqueness rules,

- mature operational tooling.

Examples:

- user accounts,

- orders,

- payments,

- invoices,

- inventory,

- task management,

- CRM systems.

A relational database is often a safe default for business applications.

## 41. When NoSQL May Be Good

Use NoSQL when:

- access patterns are simple and predictable,

- you need very high scale for specific operations,

- data is naturally document-like,

- schema varies a lot,

- you need low-latency key lookups,

- you are storing large numbers of events,

- relationships are graph-like and central,

- operational requirements favor a specialized store.

Examples:

- sessions in key-value store,

- product catalog documents,

- IoT events in wide-column store,

- social graph in graph database,

- cache in Redis-like store.

## 42. Decision Table

| Need | Often Better Fit |
| --- | --- |
| Strong transactions | Relational database |
| Complex relationships | Relational or graph, depending query pattern |
| Simple key lookup | Key-value store |
| Flexible JSON documents | Document database |
| Massive time-series writes | Column-family or time-series store |
| Social graph traversal | Graph database |
| Large file storage | Object storage |
| Full-text search | Search index |
| Temporary fast reads | Cache |
| Ad hoc reporting | Relational data warehouse or OLAP system |

Do not memorize this as law.

Use it as a starting point.

# Data Modeling Process

Now let us build a repeatable method.

Data modeling is not just “make tables.”

It is designing how the system remembers reality.

## Step 1: Identify Entities

Ask:

What important things does the system track?

For TaskTracker:

- User,

- Project,

- Task,

- Comment,

- Label.

For a ride booking system:

- Rider,

- Driver,

- Vehicle,

- Trip,

- LocationUpdate,

- Payment,

- Rating.

For a chat system:

- User,

- Conversation,

- Message,

- Participant,

- ReadReceipt.

## Step 2: Identify Attributes

Ask:

What information do we need about each entity?

For Task:

- task_id

- project_id

- owner_user_id

- title

- description

- status

- priority

- due_at

- created_at

- updated_at

- deleted_at

Do not add fields “just in case.”

Each field has storage, validation, and maintenance cost.

But also do not omit fields required by access patterns.

## Step 3: Identify Relationships

Ask:

How do entities relate?

Examples:

- User has many Tasks

- Task belongs to Project

- Task has many Comments

- Task many-to-many Labels

- Task many-to-many Assignees

Define cardinality:

| Cardinality | Meaning |
| --- | --- |
| One-to-one | One row relates to one row |
| One-to-many | One row relates to many rows |
| Many-to-many | Many rows relate to many rows |

## Step 4: Identify Access Patterns

This is crucial.

Ask:

How will the system query this data?

Examples for TaskTracker:

- Get all open tasks for a user, sorted by due date.

- Get all tasks in a project.

- Get comments for a task.

- Search tasks by title.

- Get tasks assigned to me.

- Get overdue tasks.

Each access pattern may imply indexes or denormalization.

Example:

`WHERE user_id = ? AND status = ? ORDER BY due_at`

suggests index:

`(user_id, status, due_at)`

Example:

`WHERE assigned_user_id = ?`

may require an assignment table indexed by user.

## Step 5: Define Constraints

Ask:

What must always be true?

Examples:

- email unique,

- task title not empty,

- task status in allowed set,

- comment body not empty,

- assignment must reference existing task and user,

- only one active username change per day,

- order total must match items.

Constraints protect data quality.

Do not rely only on application code.

Application code can have bugs.

Database constraints can catch invalid states.

## Step 6: Choose Storage Model

Ask:

Which store fits the data shape and access pattern?

Examples:

- Users, tasks, orders: relational database.

- Sessions: key-value store.

- Product catalog with variable attributes: document database.

- Friend graph: graph database.

- Photos: object storage plus metadata database.

- Logs: time-series or column store.

- Search: search index.

## Step 7: Design Schema

Now define tables, columns, keys, and relationships.

Example:

- tasks

- -----

- task_id PK

- project_id FK

- owner_user_id FK

- title NOT NULL

- status NOT NULL

- priority

- due_at

- created_at NOT NULL

- updated_at NOT NULL

- deleted_at

Indexes:

- idx_tasks_owner_status_due

- ON tasks (owner_user_id, status, due_at)

- idx_tasks_project

- ON tasks (project_id)

## Step 8: Consider Growth and Evolution

Ask:

- How much data will this create per day?

- How long must we retain it?

- Will schema change often?

- Will queries change?

- Will traffic become read-heavy or write-heavy?

- Do we need archival?

- Do we need soft deletes?

- Do we need audit history?

Data modeling is not only for today.

It should not overpredict the future, but it should avoid obvious traps.

# Normalization and Denormalization

## 43. What Is Normalization?

### Simple explanation

Normalization is organizing data to reduce duplication and dependency.

### Example

Instead of storing user email inside every task row, store user once in `users` and refer to `user_id`.

Bad:

- tasks

- -----

- task_id

- user_email

- title

Better:

- users

- -----

- user_id

- email

- tasks

- -----

- task_id

- user_id

- title

### Advantages

- less duplication,

- easier updates,

- better consistency,

- smaller storage in many cases.

### Disadvantages

- queries may need joins,

- read performance may suffer if not indexed,

- can be more complex for some access patterns.

## 44. What Is Denormalization?

### Simple explanation

Denormalization means intentionally duplicating data to improve read performance.

### Example

A task list page often needs:

- task title,

- owner name,

- project name.

Normalized:

- tasks

- users

- projects

Query requires joins.

Denormalized:

- tasks

- -----

- task_id

- title

- owner_name

- project_name

- owner_user_id

- project_id

Now the task list can be read faster.

### Advantages

- faster reads,

- fewer joins,

- simpler query for some endpoints.

### Disadvantages

- data can become inconsistent,

- updates must touch multiple places,

- more storage,

- more complex write logic.

### When denormalization may be useful

- read-heavy workloads,

- expensive joins,

- stable derived fields,

- reporting/dashboards,

- feeds and timelines.

### Important warning

Do not denormalize without a plan for keeping copies consistent.

# Soft Deletes, Audit Fields, and Versioning

## 45. Soft Deletes

### Simple explanation

Instead of removing a row, mark it as deleted.

Example:

`deleted_at timestamp NULL`

Query normally:

```text
SELECT *
FROM tasks
WHERE deleted_at IS NULL;


```
### Advantages

- recovery possible,

- audit history preserved,

- foreign key relationships easier to keep,

- useful for user-facing “trash” features.

### Disadvantages

- queries must remember filter,

- unique constraints become tricky,

- storage grows,

- “deleted” data may raise privacy/compliance concerns.

### Hard delete

Actually remove the row.

Use when:

- privacy requires deletion,

- data is temporary,

- storage matters,

- relationships can be safely removed.

Many systems use a combination:

- soft delete for user recoverability,

- hard delete after retention period,

- anonymization for compliance.

## 46. Audit Fields

Common fields:

- created_at

- updated_at

- created_by

- updated_by

- deleted_at

- version

They help answer:

- When was this created?

- Who changed it?

- When was it last updated?

- Is this stale?

- Can we detect concurrent edits?

## 47. Version Columns

A version column supports optimistic concurrency.

Example:

- tasks

- -----

- task_id

- title

- status

- version

Each update increments version.

This helps prevent lost updates.

# Data Types and Practical Choices

You do not need to master every database type, but some choices matter.

## 48. Strings

Use appropriate length limits.

Examples:

- email: maybe 254 characters,

- username: 3–30 characters,

- title: 200 characters,

- body: text type.

Validate length in API and database.

## 49. Money

Do not store money as floating-point numbers if precision matters.

Bad:

`amount = 19.99`

Floating point can cause rounding errors.

Better:

- amount_cents = 1999

- currency = USD

Store integer cents plus currency code.

For accounting systems, consider decimal types with proper scale.

## 50. Timestamps

Store timestamps in UTC.

Example:

`2026-10-05T10:30:00Z`

Convert to user timezone only in presentation.

Avoid storing local time with ambiguous offsets unless you know why you need it.

## 51. Booleans and Enums

Status fields are often better as enums or controlled strings.

Example:

`status: open | in_progress | done | archived`

Do not allow arbitrary client-supplied status values.

Validate against allowed set.

## 52. JSON Columns

Many relational databases support JSON columns.

Example:

- tasks

- -----

- task_id

- title

- metadata JSON

This can be useful for flexible attributes.

But be careful:

- querying JSON can be harder,

- indexing JSON may be limited,

- schema drift can become messy,

- validation may move to application code.

Use JSON columns intentionally, not as an excuse to avoid modeling.

# Request Flow: Reading and Writing Data

Let us connect databases to APIs.

## Flow 1: Create Task

API:

`POST /v1/tasks`

User action:

`User clicks Save.`

Request:

```text
{
  "title": "Study system design",
  "project_id": "42"
}

```

Flow:

```text
Client
  ↓
API Server
  ↓
Authenticate user
  ↓
Validate input
  ↓
Check project ownership/access
  ↓
INSERT INTO tasks (...)
  ↓
Database commits row
  ↓
Return task JSON

```

Database operation:

```text
INSERT INTO tasks (
  project_id,
  owner_user_id,
  title,
  status,
  created_at,
  updated_at
) VALUES (
  42,
  1,
  'Study system design',
  'open',
  NOW(),
  NOW()
);

```

Failure cases:

- invalid project ID,

- user not allowed,

- database constraint violation,

- database timeout,

- transaction rollback.

## Flow 2: List Open Tasks

API:

`GET /v1/tasks?status=open&limit=20`

Flow:

```text
Client
  ↓
API Server
  ↓
Authenticate user
  ↓
Build query
  ↓
SELECT tasks
  ↓
Database uses index
  ↓
Return paginated results

```

Database query:

```text
SELECT task_id, title, status, due_at, created_at
FROM tasks
WHERE owner_user_id = 1
  AND status = 'open'
  AND deleted_at IS NULL
ORDER BY created_at DESC
LIMIT 21;

```

Why `LIMIT 21` if page size is 20?

To know whether there is a next page.

If 21 rows return, there is more data.

Return only 20 items and a cursor.

## Flow 3: Update Task

API:

`PATCH /v1/tasks/123`

Request:

```text
{
  "status": "done"
}

```

Flow:

```text
Client
  ↓
API Server
  ↓
Authenticate
  ↓
Load task or check version
  ↓
Authorize owner/editor
  ↓
UPDATE tasks
  ↓
Return updated task

```

With optimistic concurrency:

```text
UPDATE tasks
SET status = 'done',
    updated_at = NOW(),
    version = version + 1
WHERE task_id = 123
  AND version = 5;

```

If zero rows updated, someone else changed it.

Return conflict or reload.

# Simple Example: Blog Data Model

Let us model a blog.

## Entities

- User,

- Post,

- Comment,

- Tag.

## Relationships

- User has many Posts

- Post has many Comments

- Post many-to-many Tags

## Tables

### users

- user_id

- email

- password_hash

- created_at

### posts

- post_id

- author_user_id

- title

- slug

- body

- status

- published_at

- created_at

- updated_at

### comments

- comment_id

- post_id

- user_id

- body

- created_at

### tags

- tag_id

- name

### post_tags

- post_id

- tag_id

## Useful Indexes

For viewing published posts:

`INDEX (status, published_at)`

For author posts:

`INDEX (author_user_id, published_at)`

For comments:

`INDEX (post_id, created_at)`

For slug lookup:

`UNIQUE INDEX (slug)`

# Practical Example: Chat Data Model

Chat systems have different access patterns.

Users often need:

- conversations list,

- messages in a conversation,

- unread counts,

- last message preview.

## Entities

- User,

- Conversation,

- Participant,

- Message,

- ReadState.

## Tables

### users

- user_id

- display_name

- created_at

### conversations

- conversation_id

- type

- created_at

- last_message_at

Type may be `direct` or `group`.

### participants

- conversation_id

- user_id

- joined_at

- role

Primary key:

`(conversation_id, user_id)`

### messages

- message_id

- conversation_id

- sender_user_id

- body

- created_at

Index:

`INDEX (conversation_id, created_at)`

### read_states

- conversation_id

- user_id

- last_read_message_id

- last_read_at

Primary key:

`(conversation_id, user_id)`

## Access Pattern

Get messages:

```text
SELECT message_id, sender_user_id, body, created_at
FROM messages
WHERE conversation_id = 77
  AND created_at < 'cursor_time'
ORDER BY created_at DESC
LIMIT 50;

```

This suggests index:

`(conversation_id, created_at)`

## Design Insight

Chat systems can become write-heavy.

Message storage may need partitioning by conversation or time.

You will study scaling later.

For now, notice how access patterns shape indexes and tables.

# Practical Example: E-Commerce Order Data Model

Orders require strong consistency.

## Entities

- User,

- Product,

- Order,

- OrderItem,

- Payment,

- ShippingAddress.

## Tables

### users

- user_id

- email

### products

- product_id

- name

- price_cents

- currency

- stock_quantity

- version

### orders

- order_id

- user_id

- status

- total_cents

- currency

- created_at

- updated_at

### order_items

- order_id

- product_id

- quantity

- unit_price_cents

Primary key:

`(order_id, product_id)`

### payments

- payment_id

- order_id

- amount_cents

- currency

- status

- provider_payment_id

- created_at

## Transaction Example

Create order:

- BEGIN

- Lock/check product stock.

- If enough stock:

- UPDATE products SET stock_quantity = stock_quantity - ?, version = version + 1

- WHERE product_id = ? AND stock_quantity >= ?;

- INSERT INTO orders ...

- INSERT INTO order_items ...

- COMMIT

- ELSE:

- ROLLBACK

Important:

The exact implementation depends on database capabilities and scale.

But the architectural idea is:

Order creation must avoid overselling inventory.

# Choosing Primary Keys in System Design

Primary key choice affects storage, indexing, distribution, and security.

## Auto-Increment Integer

Example:

`task_id = 123`

Advantages:

- small,

- fast,

- naturally ordered,

- good for local indexes.

Disadvantages:

- predictable,

- hard to generate across distributed systems without coordination,

- may expose business volume.

Use when:

- single database,

- internal IDs,

- ordering is useful,

- enumeration risk is low.

## UUID

Example:

`9f8b7c6d-5e4f-4a3b-8c9d-0e1f2a3b4c5d`

Advantages:

- globally unique,

- can be generated by clients/services,

- harder to guess than sequential IDs.

Disadvantages:

- larger,

- random UUIDs can hurt index locality,

- less human-friendly.

Use when:

- distributed generation,

- public IDs,

- merge across systems.

Variants like UUIDv7 or ULID can provide time-sortable properties.

## Short Codes

Example:

Advantages:

- compact,

- user-friendly.

Disadvantages:

- collision handling,

- limited namespace,

- may need alphabet choices,

- abuse/enumeration considerations.

Use when:

- URLs,

- invite codes,

- coupon codes.

# Common Beginner Mistakes

## Mistake 1: Storing Everything in One Giant JSON Blob

Example:

- users

- -----

- user_id

- everything JSON

Why bad?

- hard to query,

- hard to index,

- hard to enforce constraints,

- hard to update parts safely,

- easy to create inconsistent data.

Sometimes JSON is useful.

But do not use it to avoid modeling.

## Mistake 2: No Indexes for Frequent Queries

If every request runs:

`WHERE user_id = ? AND status = ?`

and there is no index, the database may scan too much data.

Symptoms:

- slow API,

- high CPU,

- high I/O,

- timeouts under load.

Lesson:

Data model must match access patterns.

## Mistake 3: Indexing Everything

Too many indexes hurt writes.

Every insert/update/delete may update multiple indexes.

Lesson:

Index based on real query needs.

## Mistake 4: Ignoring Relationships

Beginners may store:

`task.owner_email`

instead of:

`task.owner_user_id`

Then if email changes, many rows must update.

Also, you cannot enforce that the email belongs to a real user.

Lesson:

Use keys and relationships.

## Mistake 5: Storing Large Files in Database Rows

Putting images or videos directly in database columns may cause:

- bloated database,

- slow backups,

- memory pressure,

- poor scalability.

Better:

- metadata in database

- file bytes in object storage

## Mistake 6: Using Database as Cache

A database should usually be the source of truth.

A cache is for speed.

If you store only temporary cache-like data in the primary database, you may waste capacity and create cleanup problems.

Conversely, if you treat cache as source of truth, data loss becomes likely.

## Mistake 7: No Constraints

If the database allows:

- duplicate emails,

- invalid statuses,

- orphan comments,

- negative quantities,

then bugs will eventually create bad data.

Use constraints where appropriate.

## Mistake 8: SELECT * in Application Code

`SELECT *` may fetch unnecessary columns.

Problems:

- more bandwidth,

- more memory,

- schema changes may break assumptions,

- harder to optimize.

Select needed fields.

## Mistake 9: Ignoring Concurrency

Two users edit the same document.

Without versioning or locking, one update may overwrite another.

Lesson:

Decide concurrency strategy early.

## Mistake 10: Overnormalizing Without Access Pattern Thought

Fully normalized schemas are elegant but may require many joins for common reads.

If the system is read-heavy, some denormalization or materialized views may help.

Do not normalize purely for theory.

Model for real queries.

## Mistake 11: Undernormalizing Causing Update Anomalies

Storing user name in every task row means changing a user name requires updating many rows.

If one update fails, data becomes inconsistent.

Lesson:

Avoid unnecessary duplication unless you have a consistency plan.

## Mistake 12: No Plan for Deletion and Retention

Data accumulates.

Ask:

- Do we keep deleted records?

- For how long?

- Can users request deletion?

- Do logs expire?

- Do old analytics move to cheaper storage?

Without retention policy, storage and compliance become problems.

## Mistake 13: Copying Schema from Another System

A chat schema may not fit a task tracker.

A social graph schema may not fit an order system.

Access patterns differ.

Lesson:

Model from your requirements.

# Deep Dive

Now we go deeper into important database design ideas.

## Deep Dive 1: Cardinality and Participation

Cardinality describes how many rows can relate.

Examples:

- One user can have many tasks.

- One task belongs to one user.

This is one-to-many.

- One post can have many tags.

- One tag can belong to many posts.

This is many-to-many.

Participation asks:

Is the relationship required?

Example:

- A task must have an owner: required participation.

- A task may have a due date: optional.

This affects NOT NULL constraints.

## Deep Dive 2: Surrogate Keys vs Natural Keys

### Surrogate key

An artificial ID with no business meaning.

Example:

`user_id = 987654`

Advantages:

- stable,

- simple,

- independent of business data.

Disadvantages:

- extra column,

- may be less meaningful to humans.

### Natural key

A real-world identifier.

Example:

- username

- email

- national_id

- sku

Advantages:

- meaningful,

- can enforce uniqueness naturally.

Disadvantages:

- may change,

- may be sensitive,

- may vary by country/system.

Common pattern:

- Use surrogate primary key.

- Enforce natural key uniqueness with unique constraint.

Example:

- users

- -----

- user_id PK

- email UNIQUE

## Deep Dive 3: Composite Primary Keys

A composite primary key uses multiple columns.

Example:

- enrollments

- -----------

- student_id

- course_id

- enrolled_at

- PRIMARY KEY (student_id, course_id)

This prevents duplicate enrollment.

Advantages:

- expresses natural uniqueness,

- can reduce need for extra ID.

Disadvantages:

- foreign keys become more complex,

- joining can be harder,

- some ORMs/tools handle composite keys less smoothly.

Use when natural composite uniqueness is clear.

## Deep Dive 4: Junction / Bridge Tables

Many-to-many relationships require a bridge table.

Example:

- post_tags

- ---------

- post_id

- tag_id

- created_at

- PRIMARY KEY (post_id, tag_id)

- INDEX (tag_id, post_id)

Why index both directions?

Because queries may be:

`WHERE post_id = ?`

and:

`WHERE tag_id = ?`

Different access patterns need different indexes.

## Deep Dive 5: Materialized Views and Precomputation

Sometimes it is useful to store computed results.

Example:

- user_task_counts

- ----------------

- user_id

- open_count

- done_count

- updated_at

Instead of counting tasks every time, update counts periodically or on events.

Advantages:

- faster reads,

- reduced database load.

Disadvantages:

- extra consistency complexity,

- stale data possible,

- update logic required.

Use when read patterns justify it.

## Deep Dive 6: Event Sourcing, Introduced Lightly

Normal database model:

`Store current state.`

Event sourcing:

- Store sequence of events.

- Reconstruct state by replaying events.

Example:

- TaskCreated

- TaskTitleUpdated

- TaskCompleted

- TaskAssigned

Advantages:

- audit trail,

- replayability,

- temporal queries.

Disadvantages:

- complexity,

- snapshots needed,

- harder ad hoc querying,

- event schema evolution.

Do not adopt event sourcing just because it sounds advanced.

Use when audit/replay is genuinely important.

## Deep Dive 7: CQRS, Introduced Lightly

CQRS means Command Query Responsibility Segregation.

Simple idea:

Separate write model and read model.

Writes update authoritative data.

Reads use optimized views/indexes.

Example:

```text
Command side:
CreateOrder → Orders DB

Query side:
OrderSummaryView → Search index / read DB

```

Advantages:

- optimize reads and writes separately,

- scale read-heavy systems.

Disadvantages:

- eventual consistency,

- more components,

- more complexity.

Again, not automatic. Use when needs justify it.

## Deep Dive 8: Data Ownership and Source of Truth

A critical system design question:

Which store is authoritative?

Example:

- User email:

- - Auth service DB may be source of truth.

- - Search index has copy.

- - Cache has copy.

- - Analytics warehouse has copy.

If copies disagree, which one wins?

Usually the source of truth wins.

Other stores must be updated from events or sync jobs.

Lesson:

Every copied datum needs a freshness and reconciliation strategy.

## Deep Dive 9: Schema Migrations

Real systems change.

You may need to:

- add column,

- rename column,

- backfill data,

- add index,

- split table,

- remove column.

Migrations should be safe.

Common pattern:

- Add new column as nullable.

- Backfill old rows gradually.

- Write to both old and new fields.

- Read from new field.

- Remove old field later.

This avoids downtime and large locks.

You will encounter this more in operations and scaling chapters.

For now, understand:

Database evolution is a system design concern, not just a coding detail.

## Deep Dive 10: Privacy and Data Minimization

Databases store personal data.

Ask:

- Do we need this field?

- How long do we keep it?

- Who can access it?

- Is it encrypted?

- Can users delete it?

- Is it logged accidentally?

Example:

Do not store full credit card numbers unless you have a very strong reason and compliance capability.

Store tokens from payment provider instead.

Lesson:

Less sensitive data stored means less risk.

# Active Learning Checks

Pause and think before reading answers.

## Think About It

Question:

Why is storing tasks in a JSON file risky for a multi-user backend?

Answer direction:

Because concurrent writes can overwrite each other, queries can be inefficient, constraints are hard to enforce, transactions are difficult, corruption is easier, and recovery is harder.

## Predict

Question:

A system has a `tasks` table with 100 million rows.

Users frequently query:

`WHERE user_id = 42 AND status = 'open'`

There is no index on `user_id` or `status`.

What happens as traffic grows?

Answer direction:

The database may scan many rows for each query.

Latency increases.

CPU and disk I/O increase.

Under load, queries may time out.

The database becomes a bottleneck.

## Find the Bottleneck

Question:

An API endpoint:

`GET /v1/tasks`

returns all tasks for a user.

Some users have 50,000 tasks.

What is likely to break?

Answer direction:

- database returns huge result set,

- server memory grows during serialization,

- response payload becomes large,

- network bandwidth increases,

- client rendering slows.

Fix with pagination and selective columns.

## Find the Failure

Question:

A transaction inserts an order and updates inventory.

The order insert succeeds, but inventory update fails.

What should happen?

Answer direction:

The transaction should roll back.

Neither partial order nor partial inventory change should remain.

## Compare

Question:

Which storage is better for session data?

Option A:

`Relational database table sessions`

Option B:

`Key-value store with TTL`

Answer direction:

Option B is often better for sessions because:

- lookup by session ID is simple,

- expiration/TTL is natural,

- high read/write rate,

- less need for joins or complex queries.

But Option A may be acceptable for small systems or if sessions need relational integrity.

## Design This

Question:

Model a simple forum.

Entities:

- User,

- Thread,

- Post,

- Category.

Relationships:

- Category has many Threads.

- Thread has many Posts.

- User writes many Posts.

- User starts many Threads.

What tables and keys would you create?

Answer direction:

- users

- -----

- user_id PK

- username

- email

- password_hash

- created_at

- categories

- ----------

- category_id PK

- name

- slug

- threads

- -------

- thread_id PK

- category_id FK

- author_user_id FK

- title

- created_at

- last_post_at

- posts

- -----

- post_id PK

- thread_id FK

- author_user_id FK

- body

- created_at

- updated_at

Indexes:

- threads(category_id, last_post_at)

- posts(thread_id, created_at)

- users(email UNIQUE)

- categories(slug UNIQUE)

# Architecture Exercise

## Weak Design

A beginner builds a task app with one table:

- tasks

- -----

- id

- data JSON

Every task is stored as a JSON blob:

```text
{
  "title": "Buy milk",
  "user_email": "",
  "status": "open",
  "comments": [
    {"author": "", "text": "Done?"}
  ]
}

```

Queries filter JSON fields.

No foreign keys.

No separate users table.

No indexes except primary key.

## Your Task

Identify problems.

Ask:

- Can we enforce valid user?

- Can we update comments efficiently?

- Can we query by user and status?

- Can we avoid duplicating user email?

- Can we enforce unique task IDs?

- Can we handle concurrent updates?

- Can we index common fields?

- What happens if JSON schema changes?

## Hint 1 — Requirements Hint

Ask:

What are the real access patterns?

Likely:

- list tasks by user,

- filter by status,

- add comments,

- update task fields,

- enforce user identity.

## Hint 2 — Architecture Hint

Separate entities:

- users,

- tasks,

- comments.

Use relational tables for structured data.

Use foreign keys.

## Hint 3 — Scaling Hint

Add indexes for frequent filters and sorts.

Avoid fetching entire JSON if only some fields are needed.

## Hint 4 — Reliability Hint

Use constraints to prevent invalid data.

Use transactions for multi-row operations.

## Improved Design Direction

- users

- -----

- user_id PK

- email UNIQUE

- password_hash

- created_at

- tasks

- -----

- task_id PK

- owner_user_id FK

- title NOT NULL

- status NOT NULL

- created_at

- updated_at

- deleted_at

- comments

- --------

- comment_id PK

- task_id FK

- author_user_id FK

- body NOT NULL

- created_at

Indexes:

- tasks(owner_user_id, status, created_at)

- comments(task_id, created_at)

This is easier to query, safer, and more scalable.

# Design Exercise: Pastebin Data Model

Design the data model for a simple Pastebin-like system.

Users can:

- create a paste,

- retrieve a paste by ID,

- set expiration,

- optionally delete paste.

Assume:

- anonymous users can create pastes,

- paste body can be up to 100 KB,

- pastes expire after 30 days by default,

- reads are much more frequent than writes,

- no user accounts yet.

## Step 1: Clarify Requirements

Questions:

- Are pastes public?

- Do we need password protection?

- Do we need syntax highlighting metadata?

- Do we need view counts?

- Do we need edit history?

- How long do we retain deleted pastes?

Assume:

- public pastes,

- no password,

- optional language field,

- no view counts initially,

- no edit history,

- hard delete after expiry.

## Step 2: Identify Entities

- Paste.

Maybe later:

- User,

- Folder,

- Revision.

But keep simple.

## Step 3: Attributes

Paste:

- paste_id

- body

- language

- expires_at

- created_at

Maybe:

- size_bytes

- checksum

## Step 4: Access Patterns

Create:

`INSERT paste`

Read:

`SELECT paste WHERE paste_id = ?`

Expiration cleanup:

- SELECT pastes WHERE expires_at < NOW()

- DELETE expired pastes

## Step 5: Storage Choice Options

Option A: Relational database.

Good if:

- paste size is moderate,

- you want simple transactions,

- you may add users later.

Option B: Key-value store.

Good if:

- access is mainly by paste_id,

- expiration/TTL is native,

- high read volume.

Option C: Object storage plus metadata DB.

Probably overkill for 100 KB text pastes.

Better for large files.

## Step 6: Simple Relational Schema

- pastes

- ------

- paste_id PK

- body TEXT NOT NULL

- language VARCHAR(50)

- expires_at TIMESTAMP NOT NULL

- created_at TIMESTAMP NOT NULL

Index:

`INDEX (expires_at)`

for cleanup.

Primary key may be short code or UUID.

If public URL uses short code:

- pastes

- ------

- short_code PK

- body

- language

- expires_at

- created_at

Unique short code generation is an architectural concern.

## Step 7: Simple Key-Value Design

Key:

`paste:{short_code}`

Value:

```text
{
  "body": "...",
  "language": "python",
  "expires_at": "2026-11-04T10:30:00Z",
  "created_at": "2026-10-05T10:30:00Z"
}

```

TTL:

`30 days`

Advantages:

- fast reads,

- natural expiration.

Disadvantages:

- harder to query by language or creation date,

- less relational flexibility.

For this access pattern, key-value may be excellent.

## Hint System

If you want to try before reading solution:

### Hint 1 — Requirements Hint

Ask:

- What is the main read pattern?

- Is expiration important?

- Do we need search?

### Hint 2 — Architecture Hint

If access is mostly by ID, key-value is attractive.

If you need relationships later, relational may be better.

### Hint 3 — Scaling Hint

Read-heavy systems may benefit from caching.

But source of truth should still be durable.

### Hint 4 — Reliability Hint

Pastes should not disappear before expiry unless deleted.

Use durable storage and backups if product requires it.

## Final Solution Direction

For a simple Pastebin:

`Key-value store with TTL`

is often a good fit.

Conceptual architecture:

- [Client]

- |

- v

- [API Server]

- |

- v

- [Key-Value Store]

Create:

- SET paste:abc123 → JSON body, language, created_at

- EXPIRE paste:abc123 30 days

Read:

`GET paste:abc123`

If you later add users, search, permissions, and analytics, you may introduce:

- [Metadata Database]

- [Object/Document Store]

- [Search Index]

Start simple.

Evolve when requirements demand.

# Practice Questions

Try answering without rereading.

## Conceptual Questions

- What is persistence?

- What is a database?

- What is a schema?

- What is a table?

- What is a row?

- What is a column?

- What is a primary key?

- What is a foreign key?

- What is a unique constraint?

- What is an index?

- What is a transaction?

- What does ACID mean?

- What is a one-to-many relationship?

- What is a many-to-many relationship?

- What is a join table?

- What is normalization?

- What is denormalization?

- What is a key-value store?

- What is a document database?

- What is object storage?

- Why might you store files outside the database?

- What is soft delete?

- What is optimistic concurrency control?

- What is a composite key?

- Why do access patterns matter in data modeling?

## Modeling Questions

### Question 1

Model a blog with users, posts, comments, and tags.

Expected entities:

- users

- posts

- comments

- tags

- post_tags

Relationships:

- User has many Posts

- Post has many Comments

- Post many-to-many Tags

### Question 2

Model a system where a user can belong to many teams, and a team can have many users.

Expected:

- users

- teams

- team_members

`team_members` is a join table.

### Question 3

Model an order system where an order has many items and each item refers to a product.

Expected:

- orders

- order_items

- products

Relationships:

- Order has many OrderItems

- OrderItem references Product

### Question 4

A task can have many labels, and a label can belong to many tasks.

What table do you need?

Answer:

`task_labels`

join table.

## Index Questions

### Question 1

Query:

```text
SELECT *
FROM tasks
WHERE user_id = ?
  AND status = ?
ORDER BY created_at DESC
LIMIT 20;

```

What index might help?

Answer:

`(user_id, status, created_at)`

### Question 2

Why can too many indexes hurt performance?

Answer direction:

Because writes must update indexes, increasing latency and storage.

### Question 3

You often query by email.

What constraint/index is useful?

Answer:

`UNIQUE INDEX on email`

## Transaction Questions

### Question 1

Why use a transaction for transferring money?

Answer direction:

To ensure both debit and credit happen together, preventing lost money.

### Question 2

What does rollback mean?

Answer direction:

Undo operations in the transaction so database returns to prior valid state.

### Question 3

Two users try to buy the last ticket.

How can the database prevent overselling?

Answer direction:

Use transaction with locking or conditional update:

```text
UPDATE tickets
SET remaining = remaining - 1
WHERE event_id = 42
  AND remaining > 0;

```

If zero rows updated, ticket is gone.

# Interview Questions

These are common beginner-to-intermediate system design interview questions.

## Question 1

Interviewer: Why do we need a database instead of storing data in files?

Good answer direction:

Databases provide durable storage, structured querying, indexing, constraints, transactions, concurrency control, and recovery. Files can work for simple cases, but multi-user systems need stronger guarantees and efficient access patterns.

## Question 2

Interviewer: What is the difference between SQL and NoSQL?

Good answer direction:

SQL databases are usually relational, schema-oriented, and strong in transactions and joins. NoSQL databases include key-value, document, column-family, and graph stores, often optimized for specific access patterns, scale, or flexibility. The choice depends on data shape, queries, consistency needs, and operational constraints.

## Question 3

Interviewer: When would you choose a relational database?

Good answer direction:

When data has relationships, requires transactions, needs strong consistency, has a relatively stable schema, and benefits from ad hoc querying and constraints. Examples: users, orders, payments, invoices.

## Question 4

Interviewer: When would you choose a key-value store?

Good answer direction:

When access is mostly by key, queries are simple, latency matters, and data does not need complex relationships. Examples: sessions, caches, feature flags, simple lookup tables.

## Question 5

Interviewer: What is an index and what is its trade-off?

Good answer direction:

An index speeds up reads by providing an ordered structure to locate rows. The trade-off is slower writes and extra storage because indexes must be maintained on insert/update/delete.

## Question 6

Interviewer: How would you model a many-to-many relationship?

Good answer direction:

Use a join/bridge table with foreign keys to both entities. For example, `post_tags(post_id, tag_id)` for posts and tags. Add indexes for both query directions.

## Question 7

Interviewer: What is a transaction?

Good answer direction:

A transaction groups operations so they either all commit or all rollback. It provides atomicity and helps maintain consistency, especially for operations like order creation or money transfer.

## Question 8

Interviewer: What is ACID?

Good answer direction:

Atomicity: all or nothing. Consistency: valid state to valid state. Isolation: concurrent transactions do not interfere incorrectly. Durability: committed data survives failures.

## Question 9

Interviewer: Would you store images in a database?

Good answer direction:

Usually not for large images. Store image bytes in object storage and metadata in the database. This keeps the database lighter and lets file storage scale independently.

## Question 10

Interviewer: How do you handle two users editing the same record?

Good answer direction:

Use locking or optimistic concurrency. Pessimistic locking prevents concurrent edits but reduces throughput. Optimistic concurrency uses version numbers and detects conflicts. Choice depends on conflict frequency and user experience.

## Question 11

Interviewer: What is denormalization and when is it useful?

Good answer direction:

Denormalization duplicates data to speed up reads. It is useful in read-heavy systems where joins are expensive. The cost is more complex updates and possible inconsistency, so it needs a synchronization strategy.

## Question 12

Interviewer: How do access patterns influence database design?

Good answer direction:

Frequent filters, sorts, joins, and lookups determine indexes, table structure, and whether denormalization or separate stores are needed. A good data model is shaped by how data is read and written, not only by what entities exist.

# Self-Check

Ask yourself honestly:

- Can I explain why a database is needed instead of files?

- Can I define table, row, column, schema, primary key, and foreign key?

- Can I model one-to-many and many-to-many relationships?

- Can I explain what an index does and its trade-off?

- Can I explain what a transaction is?

- Can I explain ACID in simple words?

- Can I describe key-value, document, column-family, and graph stores?

- Can I explain when to use object storage instead of database rows?

- Can I choose between SQL and NoSQL based on access patterns?

- Can I identify problems in a weak data model?

- Can I design a simple schema for TaskTracker, blog, chat, or Pastebin?

- Can I explain why concurrency matters?

- Can I explain normalization and denormalization trade-offs?

If you can answer most of these, you have a strong foundation.

If not, review:

- relationships,

- indexes,

- transactions,

- NoSQL categories,

- and the data modeling process.

# DSA/Backend/Coding Connection

Database concepts connect strongly to data structures and algorithms.

| Programming Concept | Database/System Design Connection |
| --- | --- |
| Hash map | Key-value store, fast lookup by key |
| Array/list | Ordered rows, pagination |
| Tree/B-tree | Database indexes |
| Graph | Graph databases, social networks, dependencies |
| Queue | Background jobs, event pipelines |
| Set | Unique constraints, tags, memberships |
| Struct/class | Table row/entity |
| Foreign key | Pointer/reference to another object |
| Transaction | Atomic multi-step state change |
| Lock | Mutex/concurrency control |
| Serialization | Storing objects as JSON/documents |
| Big-O complexity | Query cost, index effectiveness, scan vs lookup |

For example:

- A hash map gives fast lookup by key.

A key-value store does the same at system scale.

- A tree index speeds search.

A database index does the same for rows.

- A graph traverses relationships.

A graph database is optimized for that.

- A lock protects shared state.

Database transactions and concurrency control protect shared data.

System design often feels new, but many ideas are data structures and algorithms applied across machines, networks, and persistent storage.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what data storage is,
- why files are often not enough,
- what a database is,
- what a database management system is,
- what persistence means,
- what a schema is,
- what relational databases are,
- what tables, rows, and columns are,
- what primary keys are,
- what foreign keys are,
- what unique constraints are,

## Key Takeaways (recorded)

- This chapter taught you how backend systems store and organize data.
- You learned:
- databases provide persistence, querying, constraints, transactions, and recovery,
- relational databases store data in tables with rows and columns,
- primary keys uniquely identify rows,
- foreign keys express relationships,
- indexes speed up reads but cost writes and storage,
- transactions make groups of operations all-or-nothing,
- ACID describes reliable transactional behavior,
- concurrency control prevents lost updates and race conditions,

