---
chapter_id: SQL-CH21
chapter_number: 21
title: "SQL Security and Data Governance"
course_id: SQL
status: completed
difficulty: intermediate
order: 21
---

# Chapter 21 — SQL Security and Data Governance

## Chapter overview

A database may contain customer details, financial records, employee information, and other data that should not be visible to every user. Professional SQL work therefore includes deciding who can connect, what each role can do, which rows and columns a user may see, how sensitive data is handled throughout its lifecycle, and how privileged operations are exposed safely.

This chapter teaches practical PostgreSQL controls for database access and data governance. Learners build from roles and privileges to views and row-level security, then examine privacy, retention, auditing, and secure dynamic SQL.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Distinguish login roles from group roles and apply least-privilege access.
- Grant and revoke privileges at database, schema, table, sequence, and function scope.
- Use default privileges deliberately for future objects.
- Create views as controlled data interfaces and explain owner versus invoker behaviour.
- Configure and test row-level security policies using `USING` and `WITH CHECK`.
- Explain permissive and restrictive policy combination.
- Classify sensitive data and distinguish masking, pseudonymisation, anonymisation, and tokenisation.
- Design retention and deletion practices that account for backups and downstream copies.
- Create useful audit evidence and understand its limitations.
- Build safe dynamic SQL by separating values from identifiers and using allowlists.
- Protect `SECURITY DEFINER` routines with careful ownership, privileges, and `search_path` handling.

## Prerequisites

Learners should understand relational tables, basic queries, joins, schemas, constraints, and transactions. Chapters 10 and 20 provide relevant application-SQL and transaction foundations.

## Lessons

1. [Roles, Privileges, and Least-Privilege Access](./lessons/01-roles-privileges-and-least-privilege-access.md) — completed
2. [Views and Row-Level Security](./lessons/02-views-and-row-level-security.md) — completed
3. [Privacy, Masking, Retention, and Auditability](./lessons/03-privacy-masking-retention-and-auditability.md) — completed
4. [Secure Dynamic SQL and Privileged Routines](./lessons/04-secure-dynamic-sql-and-privileged-routines.md) — completed

## Visual Asset Index

| Figure | Asset | Visual purpose |
|---|---|---|
| 21.1 | [Identity and permission layers](./assets/01-identity-and-permission-layers.svg) | Shows database identity and the layers at which permissions apply. |
| 21.2 | [Login and group roles](./assets/02-login-and-group-roles.svg) | Distinguishes connection roles from reusable privilege groups. |
| 21.3 | [Privilege scope](./assets/03-privilege-scope.svg) | Shows how access is granted across database objects. |
| 21.4 | [Least-privilege boundary](./assets/04-least-privilege-boundary.svg) | Illustrates the minimum access required for an application role. |
| 21.5 | [View as controlled interface](./assets/05-view-as-controlled-interface.svg) | Shows a view exposing a deliberate subset of a table. |
| 21.6 | [View column projection](./assets/06-view-column-projection.svg) | Demonstrates how a view limits visible columns. |
| 21.7 | [RLS policy gate](./assets/07-rls-policy-gate.svg) | Illustrates row filtering through a row-level security policy. |
| 21.8 | [USING and WITH CHECK](./assets/08-using-vs-with-check.svg) | Contrasts row visibility with rows permitted by a write. |
| 21.9 | [Policy combination](./assets/09-policy-combination.svg) | Shows how permissive and restrictive policies combine. |
| 21.10 | [Data classification and minimisation](./assets/10-data-classification-and-minimisation.svg) | Maps data sensitivity to collection and access decisions. |
| 21.11 | [Masking, pseudonymisation, and tokenisation](./assets/11-masking-pseudonymisation-tokenisation.svg) | Compares common ways to reduce exposure of sensitive values. |
| 21.12 | [Retention lifecycle and deletion](./assets/12-retention-lifecycle-and-deletion.svg) | Shows retention, deletion, and downstream-copy considerations. |
| 21.13 | [Audit event record](./assets/13-audit-event-record.svg) | Identifies information needed for a useful audit event. |
| 21.14 | [Audit data flow and controls](./assets/14-audit-data-flow-and-controls.svg) | Shows how audit information is produced, protected, and reviewed. |
| 21.15 | [Static, parameterised, and dynamic SQL](./assets/15-static-parameterised-and-dynamic-sql.svg) | Contrasts fixed SQL, bound values, and runtime-built statements. |
| 21.16 | [Values, identifiers, and allowlists](./assets/16-values-identifiers-and-allowlists.svg) | Separates bindable values from identifiers that require validation. |
| 21.17 | [Format placeholder safety](./assets/17-format-placeholder-safety.svg) | Explains safe use of PostgreSQL `format()` placeholders. |
| 21.18 | [SECURITY DEFINER trust boundary](./assets/18-security-definer-trust-boundary.svg) | Shows additional trust controls for privileged routines. |

## Practical Work

Learners create least-privilege roles, expose an appropriate view, implement a tenant or regional row-level security policy, and test allowed and denied operations. They then design a privacy-aware customer-support dataset, document retention and audit requirements, and secure a dynamic search routine.

## Assessment

The chapter knowledge check verifies role membership and grants, view behaviour, row-level security, data lifecycle controls, audit evidence, SQL injection prevention, and privileged-routine configuration.

## Expected Competencies

Can you explain who may connect to the database, what data each role may access, how sensitive data is governed throughout its lifecycle, and how a privileged SQL operation can be exposed without granting broad direct access?

## Safety and implementation note

Database permissions are only one part of a security programme. Application identity, deployment configuration, logs, backups, exports, and operational processes must also be controlled. Test policies using the same role context that the application will use; a successful test as a table owner or superuser does not prove that an ordinary application role is restricted correctly.
