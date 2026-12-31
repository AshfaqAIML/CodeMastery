---
lesson_id: SQL-CH21-L03
chapter_id: SQL-CH21
course_id: SQL
title: "Privacy, Masking, Retention, and Auditability"
status: completed
difficulty: intermediate
order: 3
difficulty: intermediate
estimated_minutes: 105
tags: [sql, postgresql, privacy, masking, retention, auditing]
---

# Privacy, Masking, Retention, and Auditability

A secure database must do more than reject unauthorised connections. It must limit the personal information it stores, expose only what each task requires, retain records for a justified period, and provide trustworthy evidence of important activity.

This lesson develops four connected practices: data minimisation and classification, masking and de-identification, retention and deletion, and auditability. PostgreSQL examples are used throughout. Exact capabilities and configuration can vary by PostgreSQL version, hosting provider, and installed extensions.

## Learning Objectives

By the end, you should be able to:

- Classify data and reduce unnecessary collection and exposure.
- Distinguish masking, pseudonymisation, anonymisation, and tokenisation.
- Design a retention lifecycle that accounts for backups and replicas.
- Explain what an audit event should record and how to protect audit evidence.
- Identify common privacy mistakes in SQL queries, logs, and test environments.

## Prerequisites

Learners should understand table design, roles, views, and row-level security. The previous lessons in this chapter explain the access controls that support privacy-aware database design.

## Privacy starts with data minimisation

![Data classification and minimisation](../assets/10-data-classification-and-minimisation.svg)

Data minimisation means collecting and retaining only the information needed for a defined purpose. It is usually safer not to store a sensitive attribute than to store it and rely on access controls forever.

Consider a customer-support application. A support agent may need a customer identifier, name, contact channel, and order status. The agent may not need a full payment-card number, authentication secret, or complete identity document.

A practical classification scheme:

| Classification | Example | Typical handling |
|---|---|---|
| Public | Published product name | Ordinary access |
| Internal | Operational reference number | Authenticated staff |
| Confidential | Customer email, address | Role-limited access |
| Restricted | Password hash, identity document, payment secrets | Strongly restricted; minimise or avoid storing |

Classification should be attached to data fields and datasets, not just whole tables. A table can contain both ordinary and highly sensitive columns.

<figure>
<img src="../assets/10-data-classification-and-minimisation.svg" alt="Data classification and minimisation flow" />
<figcaption>Figure 10. Classify each field, establish purpose, and minimise what is collected and exposed.</figcaption>
</figure>

Before adding a column, ask: What purpose requires it? Could a less sensitive value serve? Which roles need it? How long is it required? Does it appear in exports, logs, analytics, or backups? How will it be deleted or de-identified?

A database schema is a privacy decision. Adding a column creates downstream copies and obligations: replicas, exports, reporting tables, backups, and development fixtures may all inherit it.

## Masking, pseudonymisation, anonymisation, and tokenisation

![Masking, pseudonymisation, and tokenisation](../assets/11-masking-pseudonymisation-tokenisation.svg)

These terms are related but not interchangeable.

- **Masking** hides or transforms selected values in a particular view or dataset. It may be reversible or merely cosmetic.
- **Pseudonymisation** replaces direct identifiers with a substitute while keeping additional information that can reconnect the record to a person. That additional information must be protected separately.
- **Anonymisation** aims to make identification no longer reasonably possible, including through linkage with other data. It is difficult to guarantee, especially for rich datasets.
- **Tokenisation** substitutes a value with a token; a protected token vault or mapping may allow recovery.

Masking is not automatically anonymisation. Replacing a name with “Customer 104” does not prevent identification if the dataset still contains a unique address, rare diagnosis, or precise timestamp.

<figure>
<img src="../assets/11-masking-pseudonymisation-tokenisation.svg" alt="Comparison of masking, pseudonymisation, anonymisation and tokenisation" />
<figcaption>Figure 11. Different transformations provide different privacy properties and recovery options.</figcaption>
</figure>

### Controlled exposure with SQL views

A view can expose only the columns required by a role:

    CREATE VIEW support_customer_directory AS
    SELECT
        customer_id,
        display_name,
        left(email, 1) || '***@' || split_part(email, '@', 2)
            AS masked_email
    FROM customers
    WHERE deleted_at IS NULL;

This is presentation masking, not a complete privacy guarantee. The underlying table remains sensitive, and a user with direct table privileges can bypass the view. Grant access to the view and withhold unnecessary base-table privileges.

    REVOKE ALL ON customers FROM support_agent;
    GRANT SELECT ON support_customer_directory TO support_agent;

Check ownership and view security semantics carefully. PostgreSQL view access behaviour depends on the view definition and options such as security_invoker; do not assume that a view alone enforces every underlying row policy. Test with the actual application role.

### Pseudonymised analytical data

A common design separates identity mapping from operational or analytical records:

    CREATE TABLE customer_identity_map (
        customer_id bigint PRIMARY KEY,
        subject_code uuid NOT NULL UNIQUE
    );

    CREATE TABLE order_analytics (
        subject_code uuid NOT NULL,
        order_month date NOT NULL,
        order_total numeric(12, 2) NOT NULL
    );

Analysts receive access to order_analytics, not the identity map. The mapping table needs stricter privileges, monitoring, and a documented purpose. A UUID is not magic anonymisation: if it can be joined back to a person, the data remains pseudonymised.

### Safe development and testing data

Do not copy production data into a developer laptop or test environment simply because it is convenient. Prefer generated fixtures with realistic shapes and distributions. If production-derived data is necessary, apply a reviewed de-identification process before transfer, remove unnecessary fields, and control the resulting dataset.

Avoid simplistic transformations such as changing only the first name. Combinations of postcode, birth date, job title, and timestamps can identify individuals. Preserve referential integrity when transforming related tables, and validate that transformed values cannot accidentally send messages or trigger real payments.

## Retention and deletion are lifecycle controls

![Retention lifecycle and deletion](../assets/12-retention-lifecycle-and-deletion.svg)

Retention defines how long a record is kept and what happens at the end of that period. “Keep everything forever” increases exposure and makes access, discovery, and incident response harder.

A retention policy should specify the purpose and record category; the event that starts the retention clock; the duration and legal or contractual basis; who can approve exceptions or legal holds; the deletion or de-identification method; how replicas, exports, archives, and backups are handled; and evidence that the process ran.

<figure>
<img src="../assets/12-retention-lifecycle-and-deletion.svg" alt="Retention lifecycle from collection through expiry and deletion" />
<figcaption>Figure 12. Retention is a lifecycle with controlled exceptions and evidence, not just a DELETE statement.</figcaption>
</figure>

### A simple expiry workflow

Suppose a system stores temporary verification requests. An expiry timestamp can make the policy explicit:

    CREATE TABLE verification_requests (
        request_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        subject_id bigint NOT NULL,
        token_hash text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        expires_at timestamptz NOT NULL,
        consumed_at timestamptz
    );

A scheduled, privileged maintenance job could remove expired, consumed requests:

    DELETE FROM verification_requests
    WHERE expires_at < now()
      AND consumed_at IS NOT NULL;

The predicate is only an example; a real policy must also decide what to do with expired, unconsumed requests. The job should run under a dedicated role with only the required privileges, use bounded batches for large tables, and record its outcome without logging tokens or other secrets.

For large datasets, deletion can create substantial write-ahead log (WAL) volume and table bloat. Consider batching, partitioning by retention period, and monitoring vacuum behaviour. Partition dropping can make expiry efficient, but only if partition boundaries and legal holds are correctly designed.

### Deletion is more than removing a row

A successful DELETE from the primary table does not instantly erase every copy. Data may remain in replicas that have not yet replayed changes; backups and snapshots until expiry or rotation; WAL archives retained for recovery; exports, caches, analytics stores, and downstream systems; and logs or support attachments that copied the value.

A deletion policy must define propagation and backup expiry. If a legal hold applies, deletion may need to be suspended for the affected records, with the exception authorised and documented. Do not claim a record has been fully erased until the relevant lifecycle has been addressed.

## Auditability: evidence of important activity

![Anatomy of an audit event](../assets/13-audit-event-record.svg)

An audit trail helps answer: who performed an action, what happened, when it happened, where or through which application it occurred, and whether it succeeded. Auditability supports investigation and accountability; it does not automatically prove that an action was legitimate.

A useful audit event commonly includes an event identifier and timestamp; authenticated actor or service identity; action and target record or resource; outcome, such as success or denial; application, session, or request correlation identifier; and relevant context that is safe and proportionate to retain.

<figure>
<img src="../assets/13-audit-event-record.svg" alt="Anatomy of an audit event record" />
<figcaption>Figure 13. An audit record captures actor, action, target, time, outcome, and correlation context.</figcaption>
</figure>

### Application-level audit table

For selected business actions, an application can write structured events:

    CREATE TABLE audit_events (
        event_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        occurred_at timestamptz NOT NULL DEFAULT clock_timestamp(),
        actor_id text NOT NULL,
        action text NOT NULL,
        target_type text NOT NULL,
        target_id text,
        outcome text NOT NULL,
        request_id text
    );

Example:

    INSERT INTO audit_events
        (actor_id, action, target_type, target_id, outcome, request_id)
    VALUES
        ('staff:482', 'CUSTOMER_EMAIL_VIEWED',
         'customer', 'customer:913', 'success', 'req-7f29');

Avoid placing full sensitive values, passwords, access tokens, or unnecessary personal data in audit rows. Often the fact that a field was accessed is more useful and safer than copying the field value into the audit log.

An application-written audit table has limitations: a sufficiently privileged database user may alter or delete it, and a transaction rollback may also roll back an audit insert made in the same transaction. For higher assurance, send events to a separately controlled logging system or use database auditing facilities appropriate to the environment.

### PostgreSQL logging and auditing

PostgreSQL provides server logging configuration that can capture connection, disconnection, errors, and selected statement activity. Configuration choices such as log_statement, log_connections, and log_disconnections have operational and privacy implications. Logging every statement can expose sensitive literals and generate large volumes of data.

The pgAudit extension can provide more detailed session and object audit logging when installed and configured for a compatible PostgreSQL environment. It is not automatically available on every managed service, and installation/configuration requirements vary. Consult the documentation for the exact PostgreSQL version and hosting platform.

Database logs should have restricted read access, controlled retention, integrity protections, monitored export, and time synchronisation. Do not treat ordinary application logs as a safe place for secrets.

<figure>
<img src="../assets/14-audit-data-flow-and-controls.svg" alt="Audit event flow to protected central storage and review" />
<figcaption>Figure 14. Audit evidence should flow to storage with separate access and retention controls.</figcaption>
</figure>

## Make audit evidence trustworthy

![Audit data flow and controls](../assets/14-audit-data-flow-and-controls.svg)

Consider these controls:

1. **Separate duties:** application operators should not automatically have unrestricted rights to rewrite audit evidence.
2. **Restrict access:** only authorised investigators and services should read detailed logs.
3. **Protect integrity:** use append-oriented storage, restricted deletion, immutable or write-once retention where appropriate, and integrity monitoring.
4. **Synchronise time:** consistent timestamps make cross-system investigation possible.
5. **Monitor the monitor:** alert when logging stops, storage fills, or unusual deletion occurs.
6. **Minimise logged content:** record event metadata rather than copying sensitive payloads.
7. **Test coverage:** verify that successful, failed, and denied actions produce the intended evidence.

No single SQL feature guarantees regulatory compliance. Compliance depends on the applicable rules, organisational processes, system architecture, access governance, and evidence that controls operate as designed.

## Practical exercise: design a privacy-aware customer support dataset

Given a customer table with name, email, phone, address, password hash, and order history:

1. Classify every field.
2. Identify which fields a support agent actually needs.
3. Design a view that exposes a masked email and no password hash.
4. Propose a separate pseudonymous dataset for monthly order analysis.
5. Define a retention rule for abandoned support requests.
6. Specify an audit event for viewing a customer's contact details.
7. Explain how backups and exports are covered by the deletion policy.

Write down assumptions. In particular, do not invent a retention duration without a business, contractual, and legal basis.

## Knowledge check

1. Why is masking an email address not necessarily anonymisation?
2. What makes pseudonymised data different from anonymous data?
3. Why does deleting a row not prove that every copy has been erased?
4. Name four useful fields in an audit event.
5. Why should audit logs avoid storing secrets and full sensitive payloads?
6. What is one limitation of an audit table written by the same application transaction?
7. Why must logging configuration be reviewed for privacy and storage impact?

## Key takeaways

- The safest sensitive field is often the one the system never needed to collect.
- Masking, pseudonymisation, anonymisation, and tokenisation provide different properties.
- Views reduce exposure only when underlying privileges and security semantics are correctly configured.
- Retention policies must cover replicas, backups, archives, exports, and legal holds.
- Audit records should be useful, minimal, access-controlled, and protected against tampering.
- Database features support privacy and governance, but do not independently establish compliance.

## Further practice

Review a database you know. Select one sensitive table and produce a one-page data inventory: field classification, purpose, permitted roles, retention rule, downstream copies, and audit requirements. Then test the design using a non-owner application role rather than your administrator account.
