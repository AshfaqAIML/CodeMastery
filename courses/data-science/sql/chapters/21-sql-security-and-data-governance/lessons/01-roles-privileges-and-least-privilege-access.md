---
lesson_id: SQL-CH21-L01
chapter_id: SQL-CH21
course_id: SQL
title: "Roles, Privileges, and Least-Privilege Access"
status: completed
difficulty: intermediate
estimated_minutes: 100
order: 1
tags: [sql, postgresql, security, roles, privileges, least-privilege]
---

# Roles, Privileges, and Least-Privilege Access

![Database identity and permission layers](../assets/01-identity-and-permission-layers.svg)

## Learning Objectives

By the end of this lesson, learners should be able to distinguish login roles from group roles, grant and revoke privileges at the correct scope, use default privileges deliberately, and apply least-privilege access to everyday database work.

## Prerequisites

Learners should understand tables, schemas, basic SELECT statements, and the idea that a database can have multiple users. The earlier SQL lessons provide the required relational foundations.

## Why database security starts with identity

A database can contain customer details, payment records, employee information, operational data, and confidential business rules. Protecting that information requires more than a password on the database server. The database must know **who is connecting**, **what that identity is allowed to do**, and **which objects or rows the identity may access**.

PostgreSQL uses a role-based security model. A role can represent an individual login, an application service, a reporting user, or a group of users who share a permission set. Roles are the foundation of authentication and authorization:

- **Authentication** establishes the identity attempting to connect.
- **Authorization** decides which operations that identity may perform.
- **Privileges** are permissions granted on database objects or at database scope.
- **Role membership** allows one role to inherit or assume permissions associated with another role, subject to configuration.

A successful login does not imply permission to read every table. Likewise, a role that can connect to a database does not automatically have permission to create tables or modify records.

## Login roles and group roles

PostgreSQL roles are cluster-wide objects. A role with the `LOGIN` attribute can authenticate to the server. A role without `LOGIN` is commonly used as a group role that collects privileges.

A practical design separates human or service identities from reusable permission groups:

![Login identities and group roles](../assets/02-login-and-group-roles.svg)

For example, an application may use a login role named `app_runtime`, while a group role named `orders_reader` owns the read permissions. The application login receives membership in the group role. A separate `orders_writer` group can hold carefully selected write permissions.

Create roles using an administrator account:

```sql
-- A service identity that can connect.
CREATE ROLE app_runtime
    LOGIN
    PASSWORD 'replace-with-a-secret-from-a-secret-manager';

-- A reusable group role with no direct login.
CREATE ROLE orders_reader NOLOGIN;

-- A second permission group for controlled writes.
CREATE ROLE orders_writer NOLOGIN;
```

Do not put production passwords in source control, migration files, notebooks, screenshots, or chat messages. Use a secret manager or a deployment system that injects credentials securely. The password shown above is a placeholder, not a recommended literal password.

A role can be granted membership in another role:

```sql
GRANT orders_reader TO app_runtime;
```

Role membership and the ability to inherit or assume privileges have configuration details that matter in modern PostgreSQL. By default, membership commonly allows inherited privileges, but the `INHERIT`, `SET`, and `ADMIN` options control different aspects of membership. Do not assume that membership automatically means every privilege can be exercised in every context. Review the role attributes and membership options for the PostgreSQL version you operate.

## Understanding privileges

Privileges are granted on specific objects. Common examples include:

| Object | Example privileges |
|---|---|
| Database | `CONNECT`, `CREATE`, `TEMPORARY` |
| Schema | `USAGE`, `CREATE` |
| Table | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`, `REFERENCES`, `TRIGGER` |
| Sequence | `USAGE`, `SELECT`, `UPDATE` |
| Function or procedure | `EXECUTE` |

A user often needs more than one privilege to perform an operation. For example, reading a table in a schema normally requires both schema `USAGE` and table `SELECT`. Granting table access without schema access may therefore be insufficient.

![Privilege layers from database to table](../assets/03-privilege-scope.svg)

Suppose the application stores orders in a schema named `sales`:

```sql
GRANT CONNECT ON DATABASE shopdb TO app_runtime;

GRANT USAGE ON SCHEMA sales TO orders_reader;

GRANT SELECT ON TABLE sales.orders TO orders_reader;
```

The first grant permits a connection to the database. The second permits the role to resolve objects in the schema. The third permits reading the named table. These grants do not permit updates, deletes, or creation of new objects.

For a writer, grant only the operations that the application actually needs:

```sql
GRANT USAGE ON SCHEMA sales TO orders_writer;

GRANT INSERT (customer_id, order_total, status)
    ON TABLE sales.orders TO orders_writer;

GRANT UPDATE (status)
    ON TABLE sales.orders TO orders_writer;
```

Column-level privileges can narrow access further. In this example, the writer can insert into the listed columns and update only the `status` column. It cannot update every column merely because it can update one.

If the table uses a sequence-backed identity or serial column, the insert path may also require appropriate sequence privileges depending on the column definition and PostgreSQL behaviour. Diagnose permission errors rather than broadly granting every privilege.

## The principle of least privilege

The principle of least privilege says that an identity should receive only the permissions needed for its task, for only as long as those permissions are needed.

![Least privilege permission boundary](../assets/04-least-privilege-boundary.svg)

A reporting process that runs SELECT queries should not connect using a database owner or superuser account. A web application that changes order status should not have permission to drop tables. A developer who needs to inspect production data should not automatically receive unrestricted access to sensitive columns.

A useful role design starts with tasks, not job titles:

1. List the operations each application component or person must perform.
2. Map each operation to the required database object and privilege.
3. Create non-login group roles for reusable permission sets.
4. Grant those roles to dedicated login identities.
5. Test both permitted and forbidden operations.
6. Review membership and grants periodically, removing obsolete access.

A role hierarchy might look like this:

```text
app_runtime
  ├── orders_reader
  └── orders_writer

analytics_service
  └── reporting_reader

migration_operator
  └── schema_migrator
```

This is an illustrative structure, not a universal template. Avoid making every application login a member of a powerful shared role. Keep schema migration privileges separate from ordinary runtime privileges.

## Default privileges and future objects

A frequent operational mistake is granting access to existing tables but forgetting tables created later. PostgreSQL's `ALTER DEFAULT PRIVILEGES` changes the privileges applied to future objects created by a particular role.

For example:

```sql
ALTER DEFAULT PRIVILEGES
    FOR ROLE app_owner
    IN SCHEMA sales
    GRANT SELECT ON TABLES TO orders_reader;
```

This applies to future tables created by `app_owner` in the `sales` schema. It does not retroactively change existing tables, and it does not automatically cover objects created by a different owner. Default privileges are scoped to the role that creates the objects, so migration and ownership conventions must be consistent.

Existing objects can be handled explicitly:

```sql
GRANT SELECT ON ALL TABLES IN SCHEMA sales TO orders_reader;
```

The two mechanisms solve different problems: `GRANT ... ON ALL TABLES` affects current objects, while default privileges affect future objects created by the specified role.

## Revoking access safely

When access is no longer required, revoke it:

```sql
REVOKE UPDATE ON TABLE sales.orders FROM orders_writer;
REVOKE orders_reader FROM app_runtime;
```

A revoke may not remove access if the role receives the same privilege through another membership or grant path. PostgreSQL privileges can come from ownership, direct grants, inherited role memberships, or broader privileges such as `PUBLIC`. Security reviews must examine the effective permission paths, not just one grant statement.

The special role `PUBLIC` represents all roles. A privilege granted to `PUBLIC` is therefore available to every role, subject to other requirements. Review public grants carefully, particularly on schemas and functions.

## Inspecting roles and privileges

Useful catalogue views and commands include:

```sql
-- List roles and role attributes in psql.
\du

-- Inspect table privileges.
\dp sales.orders

-- Inspect schema privileges.
SELECT
    grantee,
    privilege_type
FROM information_schema.schema_privileges
WHERE schema_name = 'sales'
ORDER BY grantee, privilege_type;
```

The exact visibility of metadata depends on the connected role. For detailed audits, inspect PostgreSQL system catalogues such as `pg_roles`, `pg_auth_members`, and `information_schema` privilege views. Treat catalogue output as evidence to review, not as a substitute for testing effective access.

## Common mistakes

- **Using a superuser for applications:** a compromised application then gains cluster-level power.
- **Granting all privileges for convenience:** this hides the actual requirements and expands the impact of mistakes.
- **Confusing database CONNECT with table access:** connection permission does not grant schema or table privileges.
- **Forgetting schema USAGE:** object privileges alone may not be enough to access an object through its schema.
- **Ignoring ownership:** owners have inherent control that ordinary grants do not fully describe.
- **Forgetting future objects:** current table grants do not automatically cover later tables.
- **Assuming REVOKE removes every access path:** membership and PUBLIC grants may still provide access.
- **Sharing one login among people:** individual accountability and targeted revocation become difficult.

## Practical exercise

You are designing access for a small order-management application. It has three components:

- The checkout service inserts new orders and updates the order status.
- The reporting service reads orders but must not change them.
- The migration process creates and alters database objects during controlled releases.

Create a role plan with separate login identities and group roles. Grant the minimum permissions needed. Include schema access, table access, and any sequence permissions required by your chosen identity-column design.

Then test the security boundary. Confirm that the reporting role can read but cannot insert or update. Confirm that the checkout role cannot drop the table or change unrelated customer fields. Confirm that the migration identity is not used by the running web application.

## Knowledge check

1. What is the difference between authentication and authorization?
2. Why are non-login group roles useful?
3. Why might a role need both schema USAGE and table SELECT?
4. What is the difference between granting privileges on all current tables and setting default privileges?
5. Why is a superuser account inappropriate for a routine application connection?
6. Why should you inspect role membership when reviewing effective access?

## Key takeaways

- PostgreSQL roles represent identities and reusable permission groups.
- Login capability and object privileges are separate concerns.
- Privileges should be granted at the narrowest useful scope, including individual columns where appropriate.
- Schema access, table access, sequence access, and database connection rights are distinct.
- Default privileges affect future objects created by a specified owner role.
- Least privilege reduces the damage caused by compromised credentials and application defects.
- Security reviews must consider ownership, membership, PUBLIC grants, and all effective access paths.
