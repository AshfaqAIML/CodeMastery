---
lesson_id: DBMS-CH01-L01
title: "What a DBMS Is, and Why It Isn't Just a File"
chapter_id: DBMS-CH01
course_id: DBMS
status: completed
difficulty: "beginner"
estimated_minutes: 30
order: 1
tags: "dbms,database,files,concurrency,recovery,integrity"
---

# What a DBMS Is, and Why It Isn't Just a File

## Why this matters

Imagine that you run a small shop. You keep a file named \`inventory.csv\` with each product's name, price and quantity. At first, this works well. You have ten products, you are the only person updating the file, and you make a backup every evening.

Now imagine that the shop grows. A cashier sells an item, the website accepts another order, and the shop manager changes a product's details at the same time. What happens when two people update the same quantity? What happens if a laptop loses power halfway through saving? How do you stop someone from entering a negative quantity or changing a price without permission?

A file stores information. A **database management system (DBMS)** is software that manages stored information and coordinates the work of applications and people who use it. A DBMS is designed to provide shared rules for reading, changing, protecting and recovering data.

This is the central idea of the course: a database is not merely a place where information is kept. It is a system that helps many users work with the same information without quietly damaging it.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between data, a database and a DBMS.
- Describe why a shared CSV file becomes difficult to manage as users and applications increase.
- Identify the main services a DBMS provides.
- Explain the lost-update problem using a small example.
- Write a simple PostgreSQL table definition with a primary key and a check constraint.
- Explain why a DBMS is useful without claiming that ordinary files can never be made safe.

## Prerequisites

None. You only need to understand that a computer can store information in files and that more than one person can use an application.

## Data, database and DBMS: three different ideas

These terms are related, but they do not mean the same thing.

- **Data** is recorded information. A product name, a student's date of birth, an order total and a temperature reading are all data.
- A **database** is an organised collection of related data. A shop database might contain products, customers, orders and payments.
- A **database management system (DBMS)** is the software that creates, stores, retrieves, changes, protects and manages that database.

Think about a library. The books and their catalogue records are the information. The organised catalogue is the collection of records. The library management system provides the rules and tools for finding books, registering members, recording loans and preventing two librarians from accidentally overwriting each other's work.

The DBMS is therefore the manager of the data, not the data itself.

### Is SQL a DBMS?

No. **SQL (Structured Query Language)** is a language used to describe many operations on relational databases. A DBMS such as PostgreSQL understands SQL statements and performs the requested work.

A useful comparison is:

| Term | Meaning | Example |
|---|---|---|
| Data | Individual recorded facts | Product price: 499 |
| Database | Organised related information | A shop's product and order records |
| DBMS | Software managing the database | PostgreSQL, MySQL, SQLite |
| SQL | Language for communicating with a relational DBMS | \`SELECT\`, \`INSERT\`, \`UPDATE\` |

A **relational DBMS (RDBMS)** is a DBMS that organises data primarily into related tables. PostgreSQL, MySQL, SQLite, Microsoft SQL Server and Oracle Database are examples. This course uses PostgreSQL for practical demonstrations, while the main ideas apply more widely.

## Why not use one file for everything?

Files are useful. CSV files are easy to create, send and open in spreadsheet software. JSON files are convenient for exchanging structured information. A simple file can be exactly the right tool for a small task.

The difficulty appears when several applications must safely share and change the same information.

Consider this inventory file:

| product_id | product_name | quantity |
|---:|---|---:|
| 101 | Keyboard | 10 |
| 102 | Mouse | 15 |

The quantity of the keyboard is 10. Two customers place orders close together:

- Customer A buys 3 keyboards.
- Customer B buys 4 keyboards.

The correct remaining quantity is:

\[
10 - 3 - 4 = 3
\]

But a simple application that reads the file, changes a value in memory and writes the whole file can lose an update.

## Worked example: the lost-update problem

Suppose both applications read the original quantity before either one saves its result.

| Step | Customer A's application | Customer B's application | File quantity |
|---|---|---|---:|
| 1 | Reads 10 | — | 10 |
| 2 | — | Reads 10 | 10 |
| 3 | Calculates 10 − 3 = 7 | — | 10 |
| 4 | — | Calculates 10 − 4 = 6 | 10 |
| 5 | Saves 7 | — | 7 |
| 6 | — | Saves 6, based on its old copy | 6 |

The final value is 6, even though 7 keyboards were sold. Customer A's change has been overwritten. This is called a **lost update**.

The problem is not that CSV files are always bad or that files can never be protected. A file-based application could add file locks, carefully designed update rules, validation and recovery procedures. The problem is that the application team must build and maintain all those facilities itself. As more programs and users are added, coordinating them becomes difficult.

A DBMS provides a shared mechanism for coordinating access and applying changes.

![A file-based application makes each program responsible for coordinating updates, while a DBMS provides shared concurrency and recovery services.](./01-file-versus-dbms.svg)

## What services does a DBMS provide?

A DBMS combines several important services. Different products implement them in different ways, but the main responsibilities are widely shared.

### Controlled storage and retrieval

A DBMS stores data in a format it can manage and provides ways to find it. In a relational database, information is commonly organised into tables containing rows and columns.

You do not need to know which physical disk location contains a particular row. You ask for the data you need, and the DBMS decides how to locate it. Later chapters explain how records, pages, memory buffers and indexes make this possible.

### Data integrity

**Data integrity** means keeping information correct and consistent according to defined rules.

For example, a shop may require:

- Every product to have a unique identifier.
- Every quantity to be zero or greater.
- Every order to refer to a real customer.
- A product price to be a valid non-negative amount.

A DBMS can enforce many such rules with constraints. A **constraint** is a rule that a value or relationship must obey before the database accepts a change.

Here is a small PostgreSQL example:

~~~sql
CREATE TABLE inventory (
    product_id   INTEGER PRIMARY KEY,
    product_name TEXT NOT NULL,
    quantity     INTEGER NOT NULL CHECK (quantity >= 0)
);
~~~

Read it slowly:

- \`CREATE TABLE inventory\` creates a table named \`inventory\`.
- \`product_id\` stores an integer and is the table's primary key.
- \`PRIMARY KEY\` requires each product identifier to be unique and not null.
- \`product_name\` cannot be null because of \`NOT NULL\`.
- \`quantity\` also cannot be null and must pass the check \`quantity >= 0\`.

The database, not just the form on a website, checks these rules. That matters because another application or a direct SQL session could also try to change the same table.

### Concurrent access

**Concurrency** means that multiple tasks are active during overlapping periods. A DBMS coordinates concurrent operations so that users do not have to manage every collision themselves.

For example, a database can coordinate two transactions trying to change the same inventory row. The exact behaviour depends on the DBMS, the transaction isolation level and the statements being used. Concurrency control does not automatically make every application operation correct: the application must still express the intended update properly.

A safer inventory change is to ask the database to subtract from the current value, rather than writing back a value calculated from an old file copy:

~~~sql
UPDATE inventory
SET quantity = quantity - 3
WHERE product_id = 101
  AND quantity >= 3
RETURNING quantity;
~~~

In PostgreSQL, this statement changes the row only when the product exists and enough stock remains. The \`RETURNING\` clause reports the new quantity. If no row is returned, the product was missing or the available quantity was too small.

When two sessions execute updates against the same row, PostgreSQL coordinates the conflicting writes. Under its default Read Committed isolation level, an update that waits for another update rechecks its condition against the updated row before applying its own change. We will study transactions and isolation in detail later; for now, remember that safe concurrent work requires both correct statements and database coordination.

### Transactions

A **transaction** groups one or more database operations into one logical unit of work. It is similar to a sealed envelope: the work is treated as one unit rather than as unrelated edits.

For a bank transfer, subtracting money from one account without adding it to the other would be unacceptable. The two changes should succeed together or be rolled back together.

A transaction is commonly started with \`BEGIN\`, completed with \`COMMIT\`, or cancelled with \`ROLLBACK\`:

~~~sql
BEGIN;

UPDATE accounts
SET balance = balance - 500
WHERE account_id = 1;

UPDATE accounts
SET balance = balance + 500
WHERE account_id = 2;

COMMIT;
~~~

This is only an introduction. The next published lesson, **ACID and Transactions**, introduces the four transaction properties: Atomicity, Consistency, Isolation and Durability. Later chapters explain isolation levels, locks and recovery more deeply.

### Recovery after failure

A computer can lose power, an application can crash, or a storage device can stop responding. **Recovery** is the process of bringing the database back to a valid state after a failure.

A DBMS uses mechanisms such as transaction logs, checkpoints and backups to support recovery. A log records information the system needs to recover changes; a backup is a separate copy used to restore data after loss or damage.

These mechanisms do not remove the need for a backup plan. Administrators still need to decide how often backups are taken, how long they are retained and how often restoration is tested. A backup that has never been restored is not yet proven to be useful.

### Security and access control

A DBMS can require users to authenticate and can control which operations each account is allowed to perform.

For example:

- A cashier may be allowed to create orders.
- A stock manager may be allowed to update inventory.
- A reporting account may be allowed to read sales totals but not change them.

The principle of **least privilege** means giving an account only the permissions needed for its job. It limits the damage caused by mistakes or compromised accounts. This topic is covered in Chapter 9.

### Query processing and indexes

A user can request data using a query. The DBMS interprets that request and chooses a way to retrieve the required rows. It may scan a table or use an **index**, which is an additional structure designed to find rows more efficiently for particular searches.

Indexes can speed up reads, but they also occupy storage and must be maintained when data changes. The published lesson **Indexing** gives an introduction; Chapter 6 studies index structures and trade-offs properly.

## A simple view of a DBMS

A typical application sends a request to a database server. The DBMS checks access, understands the request, chooses how to execute it, coordinates transactions and reads or writes stored data.

Not every DBMS uses the same internal architecture. Some systems run as a separate server, while embedded systems such as SQLite run inside the application process. The drawing below shows a common client/server arrangement, not a rule that every database must follow.

![A simplified path from an application through DBMS services to stored data.](./02-dbms-request-path.svg)

## DBMS does not mean one specific product

A **database server** is a process or service that accepts database requests from client applications. PostgreSQL commonly runs this way. **SQLite** is different: it is an embedded database engine that an application uses directly, usually with a database file.

Both are DBMS software, but they are deployed differently. We will compare database families in Lesson 5 and study storage internals in Chapter 2.

## Practical lab: create a small inventory table

This activity uses PostgreSQL. If PostgreSQL is not installed, read the SQL and trace the expected result; do not install a production database just for this first lesson.

Run the following in a test database:

~~~sql
CREATE TABLE inventory (
    product_id   INTEGER PRIMARY KEY,
    product_name TEXT NOT NULL,
    quantity     INTEGER NOT NULL CHECK (quantity >= 0)
);

INSERT INTO inventory (product_id, product_name, quantity)
VALUES
    (101, 'Keyboard', 10),
    (102, 'Mouse', 15);

SELECT product_id, product_name, quantity
FROM inventory
ORDER BY product_id;
~~~

Expected result:

| product_id | product_name | quantity |
|---:|---|---:|
| 101 | Keyboard | 10 |
| 102 | Mouse | 15 |

Now try this statement:

~~~sql
INSERT INTO inventory (product_id, product_name, quantity)
VALUES (103, 'Monitor', -2);
~~~

The database should reject the row because the quantity violates the check constraint. This demonstrates that a database can enforce a rule even when a change does not come through a website form.

Clean up your test table when you have finished:

~~~sql
DROP TABLE inventory;
~~~

Only run \`DROP TABLE\` in your own practice database. It removes the table and its data.

## Practical exercise: file or database?

A school currently stores student details in a spreadsheet. It now wants teachers to record attendance at the same time, the accounts team to record fees, and administrators to prepare reports.

Answer these questions:

1. Name two problems that may appear if all teams edit the same file without coordination.
2. Give two integrity rules that the school should enforce.
3. Identify one operation that should be a transaction.
4. Explain why a read-only reporting account is useful.
5. Give one situation in which a simple CSV file would still be appropriate.

### Answer guidance

1. Updates can overwrite each other, and different teams may enter inconsistent student identifiers or values.
2. A student identifier should be unique; an attendance record should refer to an existing student. A fee amount could also be constrained to a non-negative value.
3. Recording a fee payment and updating the student's outstanding balance should succeed or fail together.
4. It allows reporting without giving the account permission to alter student or financial records.
5. A one-time export for analysis, a small personal list or a file exchanged between systems can be appropriate when shared concurrent editing and database guarantees are not required.

## Common mistakes

- Calling the database itself the DBMS. The database is the organised information; the DBMS manages it.
- Saying SQL is a database. SQL is a language used to communicate with many relational DBMS products.
- Assuming files are always unsafe. Files can be protected with locks and careful code; a DBMS packages many shared-data services together.
- Assuming a DBMS automatically fixes incorrect business logic. Constraints and transactions help, but applications must still issue correct operations.
- Thinking a backup and a transaction log are the same thing. They support different parts of recovery.
- Believing an index makes every query faster. Indexes have storage and write costs and help only when they fit the query.

## Summary

A file stores information, a database organises related information, and a DBMS manages that database. A DBMS provides shared facilities for storing and retrieving data, enforcing rules, coordinating concurrent work, grouping operations into transactions, recovering after failures, controlling permissions and executing queries. Files remain useful for simple tasks, but applications that share important data benefit from a system designed to manage those responsibilities.

## Key terminology

- **Data:** Recorded facts or values.
- **Database:** An organised collection of related data.
- **DBMS:** Software that manages a database.
- **RDBMS:** A DBMS that organises data primarily in related tables.
- **SQL:** A language used to request operations from relational database systems.
- **Constraint:** A rule that database values or relationships must satisfy.
- **Concurrency:** Multiple tasks active during overlapping periods.
- **Transaction:** A group of operations treated as one logical unit.
- **Commit:** Confirm a transaction's changes.
- **Rollback:** Cancel a transaction's uncommitted changes.
- **Recovery:** Restore a database to a valid state after a failure.
- **Index:** An additional structure that helps locate rows for certain searches.
- **Least privilege:** Giving an account only the permissions required for its role.

## Knowledge assessment

1. Explain the difference between data, a database and a DBMS.
2. Why can two applications overwrite each other's changes when both edit a shared file?
3. What is a lost update?
4. Name four services commonly provided by a DBMS.
5. What does a database constraint protect?
6. What is the purpose of a transaction?
7. What is the difference between committing and rolling back?
8. Why should an application not rely only on its website form to validate important data?
9. Explain one difference between PostgreSQL and SQLite deployment.
10. Give one example where a file is still a sensible choice.

## Further reading

- PostgreSQL documentation — introduction: https://www.postgresql.org/docs/current/tutorial-intro.html
- PostgreSQL documentation — transactions: https://www.postgresql.org/docs/current/tutorial-transactions.html
- SQLite documentation — about SQLite: https://www.sqlite.org/about.html
- Database System Concepts, Abraham Silberschatz, Henry Korth and S. Sudarshan.
