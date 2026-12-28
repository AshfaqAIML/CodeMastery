---
lesson_id: DBMS-CH09-L01
title: "Users, Roles and Grants"
chapter_id: DBMS-CH09
course_id: DBMS
status: completed
order: 1
difficulty: intermediate
estimated_time: "100–130 minutes"
---

# Lesson 1 — Users, Roles and Grants

## Lesson Overview

A database is rarely used by just one person. A business may have an application that records orders, analysts who read reports, support staff who look up customer details, and administrators who maintain the database. These people and applications should not all have the same power.

PostgreSQL controls database access through **roles** and **privileges**. A role represents an identity or a group of identities. A privilege describes an action that a role is allowed to perform on a database object.

This lesson builds on the previous chapter. You learned how a database protects data through WAL, backups, restore procedures and replication. Now we ask a different reliability question:

> When several people and applications use the same database, how do we decide who is allowed to do what?

You will learn how PostgreSQL roles work, why a login role is not the same thing as a group role, how role membership works, how object ownership differs from privileges, and how to use GRANT and REVOKE. You will build a small three-team access model and inspect the permissions it creates.

The goal is not to configure a production security system in one lesson. The next lesson, **Least Privilege in Practice**, will take the first role model further by narrowing permissions, testing access boundaries and reviewing common security mistakes.

## Why This Lesson Matters

Imagine a school with a principal, teachers, office staff and students. The principal does not give every student the key to the examination cupboard. Teachers may need the attendance register, office staff may need fee records, and students may need to see their own results.

A database needs a similar arrangement. If every application connects using one powerful administrator account, then a software bug, stolen password or mistaken command can affect far more data than necessary. If everyone is given the same permissions, the database cannot reliably separate one job from another.

Access control gives each identity a defined set of abilities. It helps answer four practical questions:

1. **Who is connecting?** This is the identity or login role.
2. **What job is the connection performing?** This can be represented by one or more group-style roles.
3. **Which database object is being accessed?** For example, a database, schema, table, sequence or function.
4. **Which action is allowed?** For example, reading rows, inserting rows or executing a function.

A good design makes these decisions explicit. It does not rely on the hope that every application will behave correctly.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the difference between authentication, authorization, a role, a login role, a group-style role and a privilege.
- Explain why PostgreSQL uses roles for both users and groups.
- Create login roles and non-login roles with appropriate basic attributes.
- Explain the difference between a role attribute, role membership, object privilege and object ownership.
- Grant and revoke membership in roles.
- Explain the INHERIT, SET and ADMIN membership options in modern PostgreSQL.
- Grant basic database, schema and table privileges.
- Explain the meaning of PUBLIC, ALL PRIVILEGES and WITH GRANT OPTION.
- Inspect roles and access privileges using psql commands, system views and privilege-checking functions.
- Design a first role model for an application with separate readers, operators and object ownership.

## Prerequisites

You should already understand:

- What a database, schema and table are.
- Basic SQL statements such as CREATE, INSERT and SELECT.
- The idea of connecting to a PostgreSQL server using psql or a database client.
- The reliability topics from Chapter 8, especially the difference between a database server and an application using it.

You do not need to know Linux user administration. PostgreSQL roles are database identities; they are not the same thing as Windows or Linux accounts.

---

## Start With Two Different Questions: Authentication and Authorization

Before creating roles, separate two ideas that are often mixed together.

### Authentication: prove who you are

**Authentication** is the process of checking an identity. It is similar to showing a badge at the entrance of an office. The guard checks whether the badge is acceptable before allowing you to enter.

In PostgreSQL, a client connects using a role name. If password authentication is being used, the client must provide a password that satisfies the configured authentication rule. Other authentication methods are also possible.

### Authorization: decide what you may do

**Authorization** is the decision about what an authenticated identity is allowed to do. It is similar to the permissions written on the back of an office badge. One badge may allow entry to the building but not to the finance room.

In PostgreSQL, role attributes, role memberships and object privileges all contribute to authorization.

A role may be able to log in but still be unable to read a particular table. Another role may have permission to read a table but may not be able to connect to the database from a particular network location.

### A successful login does not mean full database access

A connection can fail or a query can fail for different reasons.

| Situation | What it means |
|---|---|
| The password or authentication method is rejected | Authentication failed. |
| The role does not have LOGIN | The role cannot be used as the initial login identity. |
| The database does not permit the role to CONNECT | The role is not authorized to connect to that database. |
| The role lacks USAGE on a schema | It cannot use objects through that schema. |
| The role lacks SELECT on a table | It cannot read that table's rows. |
| The role lacks INSERT on a table | It cannot insert rows into that table. |

The server's client-authentication configuration, commonly stored in pg_hba.conf, helps decide which connection attempts are allowed and which authentication method is used. Role attributes and SQL privileges do not replace that configuration.

Think of it this way:

- Authentication checks the badge.
- Database CONNECT permission allows entry to the building.
- Schema USAGE allows access to a corridor.
- Table privileges allow particular actions in a room.

All of these layers matter.

## PostgreSQL Has Roles, Not Separate User and Group Objects

A **role** is a named identity in PostgreSQL. It can own database objects, receive privileges and become a member of other roles.

PostgreSQL uses the same role system for both individual users and groups. The difference is how the role is configured and used.

### A login role

A role with the LOGIN attribute can be used as the initial identity for a database connection.

For example:

~~~sql
CREATE ROLE analyst LOGIN;
~~~

This creates a role called analyst that is allowed to log in, subject to the server's authentication configuration and the permissions needed for the requested database and objects.

PostgreSQL also provides CREATE USER:

~~~sql
CREATE USER analyst;
~~~

CREATE USER is a convenient form of CREATE ROLE that includes LOGIN by default. CREATE ROLE does not enable LOGIN unless you request it.

Therefore these two statements have the same practical login purpose:

~~~sql
CREATE ROLE analyst LOGIN;
CREATE USER analyst;
~~~

For this course, we will normally use CREATE ROLE so that the LOGIN or NOLOGIN decision is visible in the statement.

### A group-style role

A group-style role is usually created without LOGIN:

~~~sql
CREATE ROLE reporting_readers NOLOGIN;
~~~

This role is not intended to be a person or application that connects directly. It represents a set of permissions that several login roles may need.

You can grant table-reading privileges to reporting_readers, then make several login roles members of it. The permissions are managed in one place.

### One identity can have both purposes

The word "group" is a useful description, not a separate PostgreSQL object type. A role without LOGIN can receive membership and privileges. A role with LOGIN can also be a member of other roles. PostgreSQL does not create a separate user table and group table for these concepts.

The important distinction is:

- A login role is used as the initial connection identity.
- A non-login role is often used to collect permissions.
- Membership connects a login role to the permissions held by another role.

### Roles are shared across a database cluster

A PostgreSQL **database cluster** is the group of databases managed by one PostgreSQL server instance and its data directory. It is not necessarily a group of multiple physical servers.

Roles are defined at the cluster level. That means a role name is shared across the databases in the same cluster. A role named analyst is not separately created in database A and database B.

However, having a role in the cluster does not mean it can access every database. Access to each database and its objects is still controlled by privileges.

This is an important distinction:

- The role identity is cluster-wide.
- Most table, schema and database privileges relate to specific objects in a particular database.

---

## Role Attributes: What the Role Itself Can Do

A **role attribute** is a setting attached to the role that gives it a broader ability or changes how it behaves.

Think of a staff badge with special markings. A badge might permit the holder to log in, create new departments, or administer other badges. These are not the same as permission to open one particular file cabinet.

PostgreSQL offers several role attributes. The ones below are worth recognizing.

| Attribute | Meaning |
|---|---|
| LOGIN | The role may be used as the initial identity for a connection. |
| NOLOGIN | The role cannot be used as the initial identity for a connection. |
| CREATEDB | The role may create databases. |
| CREATEROLE | The role may manage certain other roles, within PostgreSQL's rules. |
| SUPERUSER | The role bypasses normal permission checks. |
| REPLICATION | The role may initiate replication connections and perform related replication operations. |
| BYPASSRLS | The role bypasses row-level security policies. |
| CONNECTION LIMIT | A limit on the number of normal concurrent connections for the role. |

A role can also have a password and a password-validity time. A password matters only when the configured authentication method requires one. Database passwords are separate from Windows or Linux account passwords.

### Why SUPERUSER is different

A **superuser** is not simply a normal user with many table permissions. A superuser bypasses normal permission checks. This is similar to a master key that can open almost every door, not a badge that opens a few named rooms.

Creating another superuser should be rare and deliberate:

~~~sql
CREATE ROLE emergency_admin LOGIN SUPERUSER;
~~~

This is shown only to explain the attribute. Do not run it in the practical lab. In normal application design, the application should not connect as a superuser.

A superuser can create other superusers. A role with CREATEROLE does not automatically have permission to create superusers. CREATEROLE is still a powerful administrative ability and should not be given to ordinary application accounts.

### Start with fewer special attributes

A normal application login usually needs LOGIN, not SUPERUSER, CREATEDB, CREATEROLE, REPLICATION or BYPASSRLS.

For example:

~~~sql
CREATE ROLE orders_api LOGIN;
CREATE ROLE sales_report_reader LOGIN;
CREATE ROLE orders_owner NOLOGIN;
CREATE ROLE orders_readers NOLOGIN;
CREATE ROLE orders_editors NOLOGIN;
~~~

These examples create roles with no extra administrative attributes. The first two can be login identities. The other three are non-login roles that can be used to organize permissions or own objects.

### Inspect role attributes

In psql, use:

~~~sql
\du
~~~

For a more detailed display:

~~~sql
\du+
~~~

You can also query the publicly readable pg_roles view:

~~~sql
SELECT
    rolname,
    rolcanlogin,
    rolsuper,
    rolcreatedb,
    rolcreaterole,
    rolreplication,
    rolbypassrls,
    rolconnlimit
FROM pg_roles
ORDER BY rolname;
~~~

The pg_roles view shows role information without exposing stored password data. Do not query protected password catalogs or try to retrieve user passwords.

---

## Role Membership: Give a Person a Job-Based Set of Permissions

Imagine a hospital. Instead of giving every employee a separate copy of every key, the hospital creates job groups such as reception, nursing and pharmacy. Employees are assigned to the groups that match their work.

PostgreSQL uses role membership for a similar purpose.

First, create a role that represents a job:

~~~sql
CREATE ROLE orders_readers NOLOGIN;
~~~

Then grant membership in that role to a login identity:

~~~sql
CREATE ROLE analyst_mira LOGIN;
GRANT orders_readers TO analyst_mira;
~~~

The analyst_mira role is now a member of orders_readers. If orders_readers has been given privileges on database objects, the member can use those privileges according to the membership options.

### Membership and object privileges are different

These two statements do different jobs:

~~~sql
GRANT SELECT ON TABLE sales.orders TO orders_readers;
GRANT orders_readers TO analyst_mira;
~~~

The first statement gives a table privilege to a role. The second statement gives one role membership in another role.

Read them in this order:

1. orders_readers receives permission to read sales.orders.
2. analyst_mira becomes a member of orders_readers.
3. analyst_mira can use the permissions provided through that membership, subject to its membership options.

This is the foundation of role-based access design.

### The INHERIT membership option

In modern PostgreSQL, role membership can include an INHERIT option.

When a membership has INHERIT TRUE, the member automatically has use of the granted role's privileges. The member does not have to run SET ROLE first.

Example:

~~~sql
GRANT orders_readers TO analyst_mira
WITH INHERIT TRUE;
~~~

A role can have direct privileges of its own and inherit privileges through one or more memberships. The membership chain matters: a membership granted with INHERIT FALSE stops that automatic inheritance along that path.

### The SET membership option

A membership can also include SET TRUE. This allows the member to run SET ROLE and temporarily use the granted role as its current role.

~~~sql
SET ROLE orders_readers;
~~~

After this statement, permission checks are performed as though the session had selected orders_readers as its current role. The original authenticated identity remains available through SESSION_USER, while CURRENT_USER reflects the active role.

You can inspect both:

~~~sql
SELECT
    SESSION_USER AS connected_as,
    CURRENT_USER AS acting_as;
~~~

Return to the normal session role with:

~~~sql
RESET ROLE;
~~~

INHERIT and SET solve different problems:

- INHERIT lets the member use the granted role's privileges automatically.
- SET lets the member deliberately change its active role for the session.

### The ADMIN membership option

The ADMIN option controls who can grant or revoke membership in a role.

For example:

~~~sql
GRANT orders_readers TO team_access_manager
WITH ADMIN TRUE;
~~~

This allows team_access_manager to grant membership in orders_readers to other roles and revoke that membership, subject to the other PostgreSQL rules.

It does not mean the role is automatically a superuser. However, it is still an administrative ability: someone who can grant membership in a powerful role can potentially give that role's permissions to other identities.

For ordinary application users, ADMIN should normally be FALSE.

### A clearer modern membership statement

PostgreSQL 16 and later support membership options that make the intended behaviour explicit. For a typical login role that should inherit reader privileges and be allowed to SET ROLE, you can write:

~~~sql
GRANT orders_readers TO analyst_mira
WITH INHERIT TRUE, SET TRUE, ADMIN FALSE;
~~~

This reads as:

- The analyst inherits the group's privileges.
- The analyst may deliberately SET ROLE to the group.
- The analyst cannot grant this group membership to other roles.

The default for membership options is not a substitute for understanding the design. Explicit options make important decisions visible in administrative scripts.

**Version note:** PostgreSQL 16 introduced per-membership INHERIT and SET options. Older releases used different role-level inheritance behaviour. When managing an older server, check the documentation for that exact major version before reusing a membership command.

---

## Object Ownership Is Not the Same as a GRANT

A **database object** is something stored or managed inside PostgreSQL, such as a database, schema, table, sequence, view or function.

When an object is created, PostgreSQL assigns it an owner. Normally, the role that created the object becomes its owner.

Think of ownership like owning a building. The owner has rights that are not simply another key on a permission list. The owner can generally change or remove the object. Other roles may receive permission to use it without becoming its owner.

For example:

~~~sql
CREATE ROLE sales_data_owner NOLOGIN;
CREATE ROLE sales_report_readers NOLOGIN;
~~~

A migration or administration process can create objects while acting as sales_data_owner. Applications can then receive selected privileges through sales_report_readers.

A table owner can grant SELECT to another role:

~~~sql
GRANT SELECT ON TABLE sales.orders TO sales_report_readers;
~~~

But SELECT does not make the reader the owner. It does not grant the ability to alter or drop the table.

An object's ownership can be transferred using an appropriate ALTER command, for example:

~~~sql
ALTER TABLE sales.orders OWNER TO sales_data_owner;
~~~

Ownership should be assigned intentionally. A common design is to use a NOLOGIN owner role for application objects and separate LOGIN roles for people and services.

This prevents an application login from being the permanent owner of every object it uses.

### Why owners and application logins are often separate

Suppose an application connects as orders_api and creates every table itself. The application now owns those objects. If the application account is compromised, the attacker may have the rights of the owner, including the ability to alter or drop those objects.

A separate owner role reduces this direct coupling:

- A deployment or migration process can act as the owner when it needs to change the schema.
- The running application can use a smaller set of normal data privileges.
- Read-only users can be given reading rights without becoming owners.

This lesson introduces the pattern. Chapter 9 Lesson 2 will examine how to narrow the permissions even further.

---

## Object Privileges: Give Access to the Correct Object

A **privilege** is permission to perform a particular action on a particular object. It is like a key that opens one room for one purpose.

PostgreSQL has different privileges for different kinds of objects. Do not assume that a privilege name has the same meaning for every object type.

### Common table privileges

| Privilege | General meaning |
|---|---|
| SELECT | Read rows or selected columns. |
| INSERT | Add rows. |
| UPDATE | Change rows or selected columns. |
| DELETE | Remove rows. |
| TRUNCATE | Empty a table using TRUNCATE. |
| REFERENCES | Create a foreign key that refers to the table or specified columns. |
| TRIGGER | Create triggers on the table. |

For example:

~~~sql
GRANT SELECT ON TABLE sales.orders TO sales_report_readers;
~~~

This grants the ability to read the named table. It does not grant every possible table operation.

A broader grant is possible:

~~~sql
GRANT SELECT, INSERT, UPDATE
ON TABLE sales.orders
TO orders_editors;
~~~

This is more permission than a reader needs. It is used here to illustrate that privileges are listed explicitly. Later in this chapter, you will learn to make such choices more carefully.

### Database privileges

A database can have privileges such as CONNECT, CREATE and TEMPORARY.

For example:

~~~sql
GRANT CONNECT ON DATABASE companydb TO analyst_mira;
~~~

CONNECT permits the role to connect to that database, subject to authentication and server configuration. It does not automatically give permission to read tables.

### Schema privileges

A **schema** is a named container inside a database. It organizes objects such as tables, views and functions.

Two important schema privileges are:

- USAGE: allows the role to access objects in the schema, provided the necessary object privileges are also available.
- CREATE: allows the role to create new objects in the schema.

For example:

~~~sql
GRANT USAGE ON SCHEMA sales TO sales_report_readers;
~~~

This allows use of the schema. It does not by itself grant SELECT on every table inside it.

To let the role read a table, it also needs the table privilege:

~~~sql
GRANT SELECT ON TABLE sales.orders TO sales_report_readers;
~~~

The database, schema and table are separate layers. The complete path may need all of the relevant permissions.

### Sequences and other objects

A sequence generates values, often for identifiers. Sequence privileges are separate from table privileges.

The sequence privileges include USAGE, SELECT and UPDATE. A role that inserts into a table using a sequence may need the appropriate sequence privilege as well as INSERT on the table.

Functions and procedures use EXECUTE. Types may use USAGE. The exact privilege depends on the object.

The main lesson is simple: grant the privilege that matches the object and action. A table grant does not automatically grant every privilege on the schema, database, sequences or functions.

---

## The GRANT Command Has Two Main Jobs

GRANT is used in two related but different ways.

### Granting a privilege on an object

~~~sql
GRANT SELECT
ON TABLE sales.orders
TO sales_report_readers;
~~~

This gives the role a specific ability on an object.

### Granting membership in another role

~~~sql
GRANT sales_report_readers
TO analyst_mira;
~~~

This makes analyst_mira a member of sales_report_readers.

The syntax looks similar, but the object of the GRANT command is different. In the first statement, the target is a table privilege. In the second, the target is a role membership.

### Grant option for object privileges

Sometimes a role should be allowed to grant a privilege to other roles. PostgreSQL supports WITH GRANT OPTION for object privileges:

~~~sql
GRANT SELECT
ON TABLE sales.orders
TO reporting_coordinator
WITH GRANT OPTION;
~~~

This allows reporting_coordinator to grant the SELECT privilege on that table to other roles.

Do not confuse it with ADMIN TRUE on a role membership:

- WITH GRANT OPTION applies to a privilege on an object.
- ADMIN TRUE applies to membership in a role.

They delegate different kinds of authority.

### ALL PRIVILEGES is not the same as ownership

You may see:

~~~sql
GRANT ALL PRIVILEGES
ON TABLE sales.orders
TO orders_editors;
~~~

ALL PRIVILEGES grants the privileges available for that object type. It does not transfer ownership and does not grant owner-only rights such as altering or dropping the object.

For a beginner, the safest habit is to list the actions you intend to permit instead of using ALL PRIVILEGES automatically.

---

## REVOKE: Remove a Direct Grant or Membership

The opposite of GRANT is REVOKE.

To remove a table privilege:

~~~sql
REVOKE SELECT
ON TABLE sales.orders
FROM sales_report_readers;
~~~

To remove membership in a role:

~~~sql
REVOKE sales_report_readers
FROM analyst_mira;
~~~

These are different operations. One removes an object privilege. The other removes a role membership.

### A privilege may come from more than one path

Suppose a person can read a table because:
- SELECT was granted directly to the person's login role;
- SELECT was granted to a role of which the person is a member; and
- SELECT was granted to PUBLIC.

Revoking one grant does not necessarily remove the other paths.

This is why checking a single GRANT or REVOKE statement is not enough to understand effective access. You must inspect the complete role membership and privilege picture.

### What does PUBLIC mean?

PUBLIC is a special implicit group that includes every role, including roles created in the future.

For example:

~~~sql
GRANT SELECT
ON TABLE public.news
TO PUBLIC;
~~~

This gives every role the SELECT privilege on that table, subject to the other access checks.

A grant to PUBLIC can be convenient for genuinely public data, but it can also make a database more open than intended. Do not use PUBLIC simply because it saves creating a role.

### Revocation and dependent grants

When a role has passed a privilege on to another role using WITH GRANT OPTION, revoking the original grant may involve dependent grants. PostgreSQL provides CASCADE and RESTRICT behaviours for these cases.

For this lesson, remember two rules:
- A REVOKE removes only the paths that it actually controls.
- Review the resulting access rather than assuming that the user has no other route to the same privilege.

A complete access review is part of the next lesson.

---

## A Complete Worked Example — A Small Company

Now put the ideas together.

Imagine a company database with three teams:

1. **Reporting:** analysts read order and customer information.
2. **Operations:** staff create and update orders.
3. **Application service:** a service account connects to the database and works with orders.

The database should also have a dedicated owner role. That role owns the tables but is not used as a normal application login.

### Step 1 — Create the roles

An administrator creates the owner and group-style roles:

~~~sql
CREATE ROLE company_data_owner NOLOGIN;
CREATE ROLE company_order_readers NOLOGIN;
CREATE ROLE company_order_editors NOLOGIN;
~~~

Then the administrator creates the login roles:

~~~sql
CREATE ROLE analyst_mira LOGIN;
CREATE ROLE order_operator LOGIN;
CREATE ROLE orders_api LOGIN;
~~~

No application account is created as a superuser.

### Step 2 — Give the owner role ownership of the objects

The database is created with company_data_owner as its owner:

~~~sql
CREATE DATABASE companydb
OWNER company_data_owner;
~~~

Inside companydb, an administrator can act as the owner role and create a schema and table:

~~~sql
SET ROLE company_data_owner;

CREATE SCHEMA sales
AUTHORIZATION company_data_owner;

CREATE TABLE sales.orders (
    order_id integer PRIMARY KEY,
    customer_name text NOT NULL,
    status text NOT NULL,
    total_amount numeric(10, 2) NOT NULL
);

RESET ROLE;
~~~

The SET ROLE command requires appropriate membership, or superuser authority. The example assumes the administrator is a superuser or has been granted the required membership. In a controlled deployment process, the owner role is used to create and maintain application objects.

### Step 3 — Grant access to the schema and table

The administrator grants the reader group access to the schema and table:

~~~sql
GRANT USAGE ON SCHEMA sales
TO company_order_readers;

GRANT SELECT ON TABLE sales.orders
TO company_order_readers;
~~~

The editor group receives the ability to read, insert and update:

~~~sql
GRANT USAGE ON SCHEMA sales
TO company_order_editors;

GRANT SELECT, INSERT, UPDATE
ON TABLE sales.orders
TO company_order_editors;
~~~

Notice that the editor role does not receive DELETE or TRUNCATE in this example.

### Step 4 — Grant database connection permission

The login identities need CONNECT on the database:

~~~sql
GRANT CONNECT ON DATABASE companydb
TO analyst_mira, order_operator, orders_api;
~~~

The application service should receive only the group role that matches its job. For this example, suppose it writes orders:

~~~sql
GRANT company_order_editors
TO orders_api
WITH INHERIT TRUE, SET TRUE, ADMIN FALSE;
~~~

A reporting analyst receives the reader role:

~~~sql
GRANT company_order_readers
TO analyst_mira
WITH INHERIT TRUE, SET TRUE, ADMIN FALSE;
~~~

The operator also receives the editor role:

~~~sql
GRANT company_order_editors
TO order_operator
WITH INHERIT TRUE, SET TRUE, ADMIN FALSE;
~~~

The result is a manageable model. A new analyst can be given reader membership without repeating every table grant. A staff member who changes teams can have the old membership revoked and the new membership granted.

### Step 5 — Understand what the design does not mean

The example does not mean:
- every role can connect to every database;
- every role can read every schema;
- a table reader owns the table;
- an editor can drop or alter the table;
- membership in a group makes a login role a superuser;
- the application can safely use any password or connect from any network.

Each layer has its own meaning and should be checked.

---

## Worked Example B — A Role Can Connect but Still Cannot Read a Table

Consider a login role called visitor_user.

~~~sql
CREATE ROLE visitor_user LOGIN;
~~~

The role may be able to authenticate, but that alone does not prove that it can read a table.

Assume an administrator grants database access:

~~~sql
GRANT CONNECT ON DATABASE librarydb TO visitor_user;
~~~

The administrator next grants access to the schema:

~~~sql
GRANT USAGE ON SCHEMA library TO visitor_user;
~~~

The role still needs a table privilege:

~~~sql
GRANT SELECT ON TABLE library.books TO visitor_user;
~~~

Only after these required permissions are in place can the role read the table, assuming the host authentication configuration also permits its connection.

This example explains why a permission error should be diagnosed at the correct layer. A failed SELECT does not automatically mean the password is wrong.

---

## Diagram — How a Login Role Gets Access

![Diagram showing login roles becoming members of non-login capability roles, which receive privileges on database objects while a separate owner role owns the data objects.](./01-users-roles-grants.svg)

Read the diagram from left to right:

1. A person or application connects using a LOGIN role.
2. That role is made a member of a non-login capability role.
3. The capability role receives selected privileges on database objects.
4. A separate NOLOGIN owner role owns and maintains the objects.

The separation makes access easier to manage. You can change a person's role membership without rewriting every table grant.

---

## Common Misunderstandings

### "A PostgreSQL user and a role are two different things."

In current PostgreSQL, users and groups are both represented by roles. CREATE USER is a convenient way to create a role with LOGIN.

### "LOGIN means the person can read every table."

LOGIN only allows the role to be used as the initial identity for a connection. Database, schema and table access are controlled separately.

### "A group role must be created with a special GROUP command."

A group-style role is just a role, commonly created with NOLOGIN. Membership is granted using GRANT and removed using REVOKE.

### "If I grant SELECT on a table, I have granted access to the whole database."

No. CONNECT on the database, USAGE on the schema and SELECT on the table are different permissions.

### "A member always uses every privilege of the role it belongs to."

Membership options matter. INHERIT controls automatic use of privileges, while SET controls the ability to switch to the granted role. ADMIN controls who may pass on membership.

### "GRANT ALL PRIVILEGES makes the grantee the owner."

It does not. Ownership includes rights such as changing or dropping the object. Ordinary object privileges do not transfer ownership.

### "REVOKE always removes all access."

A role may still receive the same privilege through another direct grant, a role membership or PUBLIC. Inspect effective privileges.

### "Every application should connect as postgres."

The built-in or initial superuser account is for administration and bootstrap tasks. A normal application should use a dedicated login role with the permissions required for its work.

### "A password is the whole authentication system."

A password is only one possible authentication factor. Server rules in pg_hba.conf also determine which connection attempts are accepted and which method is used.

### "A role name belongs to only one database."

Roles are cluster-wide. The same role identity can be considered when connecting to multiple databases in the cluster, but its privileges can differ from one database to another.

---

## Practical Lab — Build and Inspect a Small Role Model

This lab creates a disposable practice database and a small set of roles. It demonstrates role creation, object ownership, group membership and table access.

**Safety first**

- Use a local training PostgreSQL installation or another disposable environment.
- Connect as a PostgreSQL administrator only for the setup steps.
- Do not run these commands on a production server.
- Do not reuse a production role name.
- Do not put a real password inside a SQL file, lesson, Git repository or command history.
- The lab does not change pg_hba.conf or any production authentication rule.

The commands use the prefix role_lab_ so they are easy to identify.

### Part A — Create roles

Connect to a disposable server as an administrator, then run:

~~~sql
CREATE ROLE role_lab_owner NOLOGIN;
CREATE ROLE role_lab_readers NOLOGIN;
CREATE ROLE role_lab_editors NOLOGIN;

CREATE ROLE role_lab_analyst LOGIN;
CREATE ROLE role_lab_operator LOGIN;
~~~

The first three roles collect object ownership or permissions. The last two are login identities.

Set passwords interactively with the psql command:

~~~text
\password role_lab_analyst
\password role_lab_operator
~~~

The psql command prompts for the password instead of requiring you to place a clear-text password in the SQL script. Password authentication still depends on the server's authentication configuration.

### Part B — Create a separate practice database

Run the following as an administrator:

~~~sql
CREATE DATABASE role_lab
OWNER role_lab_owner;
~~~

Connect to the new database using psql:

~~~text
\connect role_lab
~~~

### Part C — Create the schema and table as the owner role

The administrator can temporarily act as the non-login owner role:

~~~sql
SET ROLE role_lab_owner;

CREATE SCHEMA operations
AUTHORIZATION role_lab_owner;

CREATE TABLE operations.orders (
    order_id integer PRIMARY KEY,
    customer_name text NOT NULL,
    status text NOT NULL,
    total_amount numeric(10, 2) NOT NULL
);

INSERT INTO operations.orders
    (order_id, customer_name, status, total_amount)
VALUES
    (101, 'Amina', 'Pending', 750.00),
    (102, 'Bilal', 'Packed', 1250.00),
    (103, 'Sara', 'Delivered', 400.00);

RESET ROLE;
~~~

The table belongs to role_lab_owner. The login roles have not been made owners.

### Part D — Grant database access

For this isolated exercise, remove the default CONNECT grant to PUBLIC and grant CONNECT to the two named test accounts:

~~~sql
REVOKE CONNECT ON DATABASE role_lab FROM PUBLIC;

GRANT CONNECT ON DATABASE role_lab
TO role_lab_analyst, role_lab_operator;
~~~

This change is for the disposable database only. Do not copy the revocation to another environment without checking how existing applications connect.

### Part E — Grant schema and table privileges to the capability roles

~~~sql
GRANT USAGE ON SCHEMA operations
TO role_lab_readers, role_lab_editors;

GRANT SELECT ON TABLE operations.orders
TO role_lab_readers;

GRANT SELECT, INSERT, UPDATE
ON TABLE operations.orders
TO role_lab_editors;
~~~

The reader role can read the table. The editor role can read, insert and update. Neither capability role has been made the table owner.

### Part F — Add login roles to the capability roles

~~~sql
GRANT role_lab_readers TO role_lab_analyst
WITH INHERIT TRUE, SET TRUE, ADMIN FALSE;

GRANT role_lab_editors TO role_lab_operator
WITH INHERIT TRUE, SET TRUE, ADMIN FALSE;
~~~

The analyst automatically inherits reader permissions and can also use SET ROLE. The operator automatically inherits editor permissions and can also use SET ROLE. Neither login can grant membership in these capability roles to another identity.

### Part G — Inspect the roles and permissions

In psql, run:

~~~text
\du+
\dn+
\dp operations.orders
~~~

Then inspect role attributes:

~~~sql
SELECT
    rolname,
    rolcanlogin,
    rolsuper,
    rolcreatedb,
    rolcreaterole
FROM pg_roles
WHERE rolname LIKE 'role_lab_%'
ORDER BY rolname;
~~~

Check the effective privileges for each test role:

~~~sql
SELECT
    has_database_privilege(
        'role_lab_analyst', 'role_lab', 'CONNECT'
    ) AS analyst_can_connect,
    has_schema_privilege(
        'role_lab_analyst', 'operations', 'USAGE'
    ) AS analyst_can_use_schema,
    has_table_privilege(
        'role_lab_analyst', 'operations.orders', 'SELECT'
    ) AS analyst_can_read,
    has_table_privilege(
        'role_lab_analyst', 'operations.orders', 'INSERT'
    ) AS analyst_can_insert;
~~~

Expected result for the analyst:

| Check | Expected |
|---|---|
| CONNECT to role_lab | true |
| USAGE on operations | true |
| SELECT on operations.orders | true |
| INSERT on operations.orders | false |

Run the corresponding checks for role_lab_operator. The operator should have CONNECT, schema USAGE, SELECT and INSERT.

### Part H — Test the analyst login

Open a new psql connection as the analyst. For example, from a terminal:

~~~text
psql -h localhost -U role_lab_analyst -d role_lab
~~~

Use the password you set interactively.

Run:

~~~sql
SELECT * FROM operations.orders;
~~~

The query should return the three sample rows.

Now try an insert:

~~~sql
INSERT INTO operations.orders
    (order_id, customer_name, status, total_amount)
VALUES
    (104, 'Test Customer', 'Pending', 200.00);
~~~

The statement should fail with a permission error because the analyst has no INSERT privilege.

This is an expected result. A useful access test checks both what a user should be able to do and what the user should not be able to do.

### Part I — Observe SET ROLE

While connected as role_lab_analyst, run:

~~~sql
SELECT SESSION_USER, CURRENT_USER;

SET ROLE role_lab_readers;

SELECT SESSION_USER, CURRENT_USER;

RESET ROLE;

SELECT SESSION_USER, CURRENT_USER;
~~~

The initial login remains role_lab_analyst in SESSION_USER. When SET ROLE is active, CURRENT_USER becomes role_lab_readers. RESET ROLE returns the session to its normal role context.

### Part J — Test the operator login

Open a second psql connection as role_lab_operator:

~~~text
psql -h localhost -U role_lab_operator -d role_lab
~~~

Try inserting a row:

~~~sql
INSERT INTO operations.orders
    (order_id, customer_name, status, total_amount)
VALUES
    (104, 'Test Customer', 'Pending', 200.00);
~~~

This should succeed because the operator is a member of role_lab_editors, and the editor role has INSERT privilege on the table.

Try reading the new row:

~~~sql
SELECT *
FROM operations.orders
WHERE order_id = 104;
~~~

This should also succeed because the editor role has SELECT privilege.

The editor has not been granted DELETE or TRUNCATE, so do not expect it to be able to remove rows or empty the table.

### Lab Reflection

Write down the answers:

1. Which role owns the orders table?
2. Which roles have LOGIN?
3. Which roles are intended to collect permissions?
4. Why does the analyst succeed with SELECT but fail with INSERT?
5. Why can the operator insert a row?
6. What changed when the analyst used SET ROLE?
7. Why did we grant CONNECT separately from schema and table privileges?

Do not use DROP ROLE or DROP DATABASE as a casual cleanup step. Before deleting a role in a real environment, an administrator must check whether it owns objects, has privileges, or is referenced by other configuration. Role cleanup is a separate administrative task.

---

## Practice Exercises

Complete these exercises before reading the answer guidance.

### Exercise 1 — Classify the role

For each role below, state whether it is designed as a login identity or as a non-login capability/owner role.

~~~sql
CREATE ROLE app_service LOGIN;
CREATE ROLE app_readers NOLOGIN;
CREATE ROLE reporting_staff LOGIN;
CREATE ROLE schema_owner NOLOGIN;
~~~

### Exercise 2 — Separate the two GRANT statements

Explain the difference between:

~~~sql
GRANT SELECT ON TABLE sales.orders TO sales_readers;
GRANT sales_readers TO analyst_mira;
~~~

### Exercise 3 — Identify the missing layer

A user can authenticate and connect to the database but receives an error when reading a table in the finance schema. List the remaining permission layers you would inspect.

### Exercise 4 — Design a basic role model

A company has analysts who only read invoices and operators who read and update invoices. Both teams need to connect to a database called billingdb. Propose:
- two group-style roles;
- one login role for each team;
- the required database, schema and table grants;
- the two membership grants.

### Exercise 5 — Explain membership options

In one or two sentences each, explain INHERIT, SET and ADMIN for a role membership.

### Exercise 6 — Ownership or privilege?

A role has SELECT, INSERT, UPDATE and DELETE on a table. Does that make it the owner? Name two powers that still normally belong to the owner rather than an ordinary grantee.

### Exercise 7 — Investigate PUBLIC

An administrator discovers that PUBLIC has SELECT on a table containing sensitive internal notes. Explain why the grant affects more than one named user and how an administrator should approach removing it safely.

### Exercise 8 — Understand REVOKE

A user still has SELECT after the administrator runs REVOKE SELECT ON TABLE sales.orders FROM analyst_mira. Give at least two possible explanations.

### Exercise 9 — Role attributes

Why is CREATEROLE not an ordinary application permission? Why should SUPERUSER and BYPASSRLS be treated as especially sensitive attributes?

### Exercise 10 — Practical reflection

Create a simple diagram or table for a system you understand (a school, shop, clinic or library). Identify:
- at least three job types;
- the login identity for each job;
- the group-style role for each job;
- which objects each group may read or change;
- the role that owns the objects.

Do not grant every role every privilege. Explain why each grant is needed.

---

## Answer Guidance

### Exercise 1

- app_service — login identity.
- app_readers — non-login capability role.
- reporting_staff — login identity.
- schema_owner — non-login owner role.

A role with LOGIN can be used as the initial identity for a connection. A NOLOGIN role is often used to hold privileges or ownership without being used directly by an application.

### Exercise 2

The first statement grants SELECT on a table to the role sales_readers. The second statement makes analyst_mira a member of sales_readers. The first is an object privilege; the second is a membership grant.

### Exercise 3

Inspect whether the role has USAGE on the finance schema and the necessary privilege on the table, such as SELECT. Also check whether access is expected through a role membership and whether that membership allows inheritance. The role may have authenticated successfully and connected to the database while still lacking the table access path.

### Exercise 4

One possible design:

~~~sql
CREATE ROLE invoice_readers NOLOGIN;
CREATE ROLE invoice_editors NOLOGIN;

CREATE ROLE billing_analyst LOGIN;
CREATE ROLE billing_operator LOGIN;

GRANT CONNECT ON DATABASE billingdb
TO billing_analyst, billing_operator;

GRANT USAGE ON SCHEMA billing
TO invoice_readers, invoice_editors;

GRANT SELECT ON TABLE billing.invoices
TO invoice_readers;

GRANT SELECT, INSERT, UPDATE
ON TABLE billing.invoices
TO invoice_editors;

GRANT invoice_readers TO billing_analyst
WITH INHERIT TRUE, SET TRUE, ADMIN FALSE;

GRANT invoice_editors TO billing_operator
WITH INHERIT TRUE, SET TRUE, ADMIN FALSE;
~~~

The exact object names depend on the real application. The important idea is to grant to job roles and assign login roles through membership.

### Exercise 5

- **INHERIT:** the member automatically uses the privileges of the granted role when that membership allows inheritance.
- **SET:** the member may use SET ROLE to make the granted role its active role in the session.
- **ADMIN:** the member may grant or revoke membership in the granted role for other roles.

### Exercise 6

No. Ordinary table privileges do not transfer ownership. The owner normally retains the right to alter or drop the table and can transfer ownership using an appropriate ALTER command.

### Exercise 7

PUBLIC is an implicit group containing every role, including roles created in the future. A grant to PUBLIC can therefore expose the table to many identities. An administrator should inspect the grant and the application's dependency on it, then revoke it only after deciding which named or job-based roles should receive the required access instead.

### Exercise 8

Possible explanations include:
- SELECT is also granted to a role that the user belongs to.
- SELECT is granted to PUBLIC.
- The user has another direct or indirect membership path that supplies the privilege.
- The revocation was issued by a role that did not control the grant being revoked.

A complete review checks all sources of effective privilege.

### Exercise 9

CREATEROLE allows a role to administer certain roles and membership assignments; it is an administrative capability, not a normal application task. SUPERUSER bypasses normal permission checks. BYPASSRLS can bypass row-level security rules. All of these can expose data or change access beyond a routine application's needs.

### Exercise 10

Answers will differ. A strong response separates login identities, capability roles and object ownership. It grants only the actions needed by each job and explains how a team member who changes jobs can have role membership changed without rewriting every object grant.

---

## Knowledge Assessment

Choose the best answer for each question. The answer key follows the questions.

**1. In modern PostgreSQL, what is a role?**

A. Only a person who can log in.

B. A named database identity that can own objects, receive privileges and be a member of other roles.

C. A schema that stores passwords.

D. A Windows user account.

**2. What does CREATE USER do compared with CREATE ROLE?**

A. CREATE USER creates a separate operating-system account.

B. CREATE USER creates a role with LOGIN by default.

C. CREATE USER always creates a superuser.

D. There is no relationship between the commands.

**3. Which role is usually appropriate for collecting permissions for many employees?**

A. A non-login role.

B. A superuser role.

C. A role with BYPASSRLS.

D. A role with CREATEDB.

**4. Which statement about role scope is correct?**

A. A role exists in only one schema.

B. A role is created separately in every database.

C. Roles are shared across a PostgreSQL database cluster.

D. Roles are stored only in an application's source code.

**5. What does LOGIN allow?**

A. Read every table.

B. Become a superuser.

C. Be used as the initial role identity for a database connection.

D. Create new databases automatically.

**6. What is authentication?**

A. Deciding which table a role may update.

B. Checking the identity presented by a client.

C. Transferring ownership of a table.

D. Creating a schema.

**7. What does GRANT SELECT ON TABLE do?**

A. Makes the grantee the table owner.

B. Lets the grantee read the named table, subject to other access checks.

C. Allows the grantee to drop the database.

D. Gives the grantee CREATEROLE.

**8. Which privilege typically allows a role to use objects in a schema?**

A. LOGIN.

B. CREATEDB.

C. USAGE.

D. SUPERUSER.

**9. Which privilege is normally needed to connect to a database?**

A. CONNECT.

B. TRIGGER.

C. REFERENCES.

D. UPDATE.

**10. What does GRANT readers TO analyst do?**

A. Gives analyst ownership of every table.

B. Makes analyst a member of readers.

C. Gives every user access to readers.

D. Gives analyst SUPERUSER.

**11. What does INHERIT TRUE on a membership allow?**

A. The member automatically uses the granted role's privileges through that membership.

B. The member can create databases.

C. The member can drop every role.

D. The member becomes a superuser.

**12. What does SET TRUE on a membership allow?**

A. It automatically grants every table privilege.

B. It permits the member to use SET ROLE to switch to the granted role.

C. It makes the granted role a database owner.

D. It removes the member's login password.

**13. What does ADMIN TRUE on a membership allow?**

A. It grants SELECT on every table.

B. It allows the member to grant or revoke membership in the granted role.

C. It allows the member to bypass all permission checks.

D. It grants ownership of the database.

**14. What does WITH GRANT OPTION do for an object privilege?**

A. Allows the recipient to grant that privilege to others.

B. Transfers ownership of the object.

C. Allows the recipient to create superusers.

D. Automatically grants ADMIN on all roles.

**15. What is PUBLIC in PostgreSQL privilege statements?**

A. A special role that includes all database roles.

B. The default database owner.

C. A synonym for LOGIN.

D. A synonym for the public schema in every SQL command.

**16. Does ALL PRIVILEGES make a role the owner of a table?**

A. Yes, always.

B. Only when the table is empty.

C. No. It grants the privileges available for the object type, not ownership itself.

D. Only when the grantee has LOGIN.

**17. A role has LOGIN and CONNECT but cannot read a table in a schema. What should be checked next?**

A. Whether it has schema USAGE and the required table privilege.

B. Whether it has SUPERUSER.

C. Whether the operating-system account has the same name.

D. Whether the table has a primary key.

**18. Which catalog view is useful for inspecting role attributes without revealing stored password values?**

A. pg_roles.

B. pg_stat_activity only.

C. pg_tables only.

D. information_schema.columns.

**19. A user still has SELECT after one direct grant is revoked. What is a likely explanation?**

A. PostgreSQL ignores every REVOKE statement.

B. The user may still receive SELECT through PUBLIC or another role membership.

C. SELECT can never be revoked.

D. The user must be a superuser.

**20. Which design is usually better for a normal application?**

A. Connect as a superuser so permissions never cause errors.

B. Use one login for every employee and service.

C. Use dedicated login roles, non-login capability roles and a separate owner role.

D. Grant every privilege to PUBLIC.

### Knowledge Assessment — Answer Key

| Question | Answer | Explanation |
|---|---|---|
| 1 | B | A role is PostgreSQL's common identity model for users and groups. |
| 2 | B | CREATE USER is a convenient form of CREATE ROLE with LOGIN enabled by default. |
| 3 | A | A NOLOGIN role is commonly used to collect permissions for a job or team. |
| 4 | C | Role identities are shared across the databases managed by the same PostgreSQL cluster. |
| 5 | C | LOGIN allows the role to be the initial identity for a connection; it does not grant table access by itself. |
| 6 | B | Authentication checks who the client is. Authorization decides what that identity may do. |
| 7 | B | SELECT permits reading the table, provided the other necessary access layers are satisfied. |
| 8 | C | Schema USAGE allows access through the schema, while CREATE permits creating objects there. |
| 9 | A | CONNECT is the database privilege used for connection access. |
| 10 | B | This is a role-membership grant, not a table privilege grant. |
| 11 | A | INHERIT makes privileges available automatically through the membership. |
| 12 | B | SET TRUE allows the member to use SET ROLE to activate the granted role. |
| 13 | B | ADMIN delegates the ability to grant or revoke membership in that role. |
| 14 | A | GRANT OPTION delegates an object privilege; it does not transfer ownership. |
| 15 | A | PUBLIC includes every role, including future roles. |
| 16 | C | Ownership includes rights that are not ordinary grantable privileges, such as altering or dropping the object. |
| 17 | A | Database connection, schema access and table access are separate layers. |
| 18 | A | pg_roles is a readable view that hides stored password values. |
| 19 | B | Effective access may still come from another direct or inherited grant, or PUBLIC. |
| 20 | C | Separating login identities, capability roles and object ownership makes permissions easier to understand and manage. |

---

## Lesson Summary

PostgreSQL uses roles to represent both users and groups. A role with LOGIN can be used as the initial identity for a connection. A non-login role is often used to collect privileges for a particular job.

Authentication checks the identity presented by a client. Authorization determines what that identity can do. LOGIN, CONNECT, schema USAGE and table privileges are separate decisions.

Role membership connects login identities to capability roles. In modern PostgreSQL, INHERIT controls whether privileges are available automatically, SET controls whether a member can switch to the granted role, and ADMIN controls whether the member can grant or revoke membership in that role.

Privileges are actions on objects. SELECT, INSERT, UPDATE and DELETE apply to tables; CONNECT applies to databases; USAGE and CREATE apply to schemas; other object types have their own privileges.

Ownership is stronger than an ordinary GRANT. A reader can read a table without owning it. A table owner normally retains the right to alter or drop that table.

GRANT gives privileges or membership. REVOKE removes a direct grant or membership, but the same access might still be available through another grant, a group role or PUBLIC.

A useful first design separates login identities, non-login capability roles and a non-login owner role. This structure makes access easier to inspect and changes easier to manage.

## Key Terminology

| Term | Plain-language meaning |
|---|---|
| Role | A named PostgreSQL identity that can own objects, receive privileges or be a member of another role. |
| Login role | A role with LOGIN that can be used as the initial connection identity. |
| Group-style role | A role, usually NOLOGIN, that collects permissions for a job or team. |
| Authentication | Checking the identity presented by a client. |
| Authorization | Deciding what an authenticated identity is allowed to do. |
| Role attribute | A setting such as LOGIN, CREATEDB or SUPERUSER attached to a role. |
| Role membership | The relationship that makes one role a member of another role. |
| INHERIT | A membership option that permits automatic use of the granted role's privileges. |
| SET | A membership option that permits SET ROLE to activate the granted role. |
| ADMIN | A membership option that permits granting or revoking membership in the granted role. |
| Privilege | Permission to perform an action on a database object. |
| Object owner | The role that owns an object and has owner-specific rights over it. |
| GRANT | A command that gives an object privilege or role membership. |
| REVOKE | A command that removes an object privilege or role membership. |
| PUBLIC | An implicit group containing all roles. |
| WITH GRANT OPTION | A setting that lets a grantee pass an object privilege to other roles. |
| Database cluster | The PostgreSQL server installation managing a set of databases and shared role identities. |
| pg_hba.conf | The server configuration file that controls client authentication rules. |

## What Comes Next

The next lesson, **Least Privilege in Practice**, will take the first role model and make it safer. You will restrict table and column operations, account for sequences and future objects, test permissions with separate logins, and learn how to review access without relying on assumptions.

## Further Reading

All PostgreSQL-specific examples in this lesson are written against the PostgreSQL 19 documentation. Check the documentation for the exact major version installed on your own server before applying administration commands.

- PostgreSQL 19 — Database Roles: https://www.postgresql.org/docs/19/user-manag.html
- PostgreSQL 19 — Role Attributes: https://www.postgresql.org/docs/19/role-attributes.html
- PostgreSQL 19 — Role Membership: https://www.postgresql.org/docs/19/role-membership.html
- PostgreSQL 19 — CREATE ROLE: https://www.postgresql.org/docs/19/sql-createrole.html
- PostgreSQL 19 — GRANT: https://www.postgresql.org/docs/19/sql-grant.html
- PostgreSQL 19 — REVOKE: https://www.postgresql.org/docs/19/sql-revoke.html
- PostgreSQL 19 — Privileges: https://www.postgresql.org/docs/19/ddl-priv.html
- PostgreSQL 19 — Schemas and Privileges: https://www.postgresql.org/docs/19/ddl-schemas.html
- PostgreSQL 19 — Client Authentication: https://www.postgresql.org/docs/19/client-authentication.html
- PostgreSQL 19 — Password Authentication: https://www.postgresql.org/docs/19/auth-password.html
