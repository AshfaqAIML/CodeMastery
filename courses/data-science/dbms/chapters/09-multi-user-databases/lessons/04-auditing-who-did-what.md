---
lesson_id: DBMS-CH09-L04
title: "Auditing: Who Did What"
chapter_id: DBMS-CH09
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 55
order: 4
---

# Auditing: Who Did What

## Why this lesson matters

Imagine that an employee exports a customer report, changes an order total, or disables an account. A week later, a manager asks: who performed the action, which record was affected, when did it happen, and did it succeed?

A normal application log may say that a request failed. A database error log may record a constraint violation. Neither necessarily provides a reliable account of the business action and the person or service responsible.

**Auditing** is the deliberate recording of important actions so that an organisation can investigate events, demonstrate accountability, and detect misuse. An audit trail is not simply “more logging”. It is evidence designed around questions that someone may need to answer later.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish diagnostic logs, application events and audit records.
- Design an audit event that identifies the actor, action, object, time and outcome.
- Explain how application and database audit sources complement one another.
- Correlate application requests with database activity without exposing secrets.
- Apply redaction, access control, integrity and retention rules.
- Build and query a small audit trail in PostgreSQL.

## Prerequisites and vocabulary

You should understand database users and roles, table privileges, transactions and connection handling from the earlier lessons in this chapter.

| Term | Plain meaning |
|---|---|
| Actor | The person, service or database role responsible for an action. |
| Audit event | A structured record of an action that matters for accountability. |
| Object | The thing affected, such as an order, account or report. |
| Correlation ID | An identifier used to connect records from different systems to one request. |
| Redaction | Removing or masking sensitive information before it is stored or displayed. |
| Retention | How long records are kept before controlled deletion or archival. |
| Tamper evidence | A mechanism that helps reveal unauthorised changes to records. |

## Diagnostic logging is not the same as auditing

These record types overlap, but they answer different questions.

| Record type | Main question | Example |
|---|---|---|
| Diagnostic log | Why did the software behave this way? | A query timed out after waiting for a lock. |
| Operational metric | How much work or resource is being used? | Connection-pool usage reached 95%. |
| Application audit event | Who attempted a business action, and what happened? | Staff member 42 exported report 18; result: allowed. |
| Database audit record | Which database identity performed which database operation? | Role `reporting_reader` executed a SELECT on a protected table. |

A database log can show that a statement ran, but it may not know the real human user behind a shared application connection. An application event can identify the signed-in user and business meaning, but it may not prove which SQL operation reached the database. For important systems, combine the two sources.

Do not record every event merely because it is technically possible. Select events based on risk, legal obligations, operational value and the cost of storing and reviewing them.

## The five questions an audit event should answer

A useful starting point is:

1. **Who?** Identify the authenticated human or service. Keep the application actor distinct from the database login.
2. **What action?** Use a clear verb such as `order.refund`, `user.role_changed` or `report.export`.
3. **Which object?** Identify the affected record or resource, using a stable identifier where possible.
4. **When?** Record a timestamp with timezone context. Prefer a consistent server-generated time.
5. **What result?** Record success, denial, failure or pending status, and a safe reason code where useful.

Additional fields often include a request/correlation ID, source service, tenant, database role, and a small set of non-sensitive change details. Record only fields that have a defined investigative purpose.

A timestamp alone does not prove the event order across distributed systems. Clock differences and delayed delivery can occur. Keep the source timestamp and, when useful, an ingestion timestamp; use request IDs and transaction context to connect events.

## Worked example: recording a report export

Suppose a finance employee requests a monthly report. The application authenticates the employee, checks permission, generates the export and records whether the action succeeded. The audit event should capture the attempt and outcome, but it should not copy the report contents, passwords, session cookies, access tokens or payment details into the log.

An illustrative event might contain:

| Field | Example |
|---|---|
| event_id | 8f3a... (unique identifier) |
| occurred_at | 2027-01-01T09:30:00Z |
| actor_type | user |
| actor_id | user-204 |
| action | report.export |
| object_type | monthly_finance_report |
| object_id | report-2026-12 |
| outcome | allowed |
| request_id | req-71c9 |
| source_service | finance-api |
| reason_code | permission_granted |

The event tells an investigator what happened without storing the exported report itself. If a denied attempt occurs, record the attempt and a safe reason code such as `permission_denied`. Do not return internal policy details to an unauthorised caller just because the event stores them for authorised review.

## Designing an audit table in PostgreSQL

The following is a teaching example for a small application. A production design may use a dedicated audit service, append-only storage, partitioning, restricted database ownership and an external log platform.

```sql
CREATE SCHEMA IF NOT EXISTS audit;

CREATE TABLE audit.event (
    event_id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    occurred_at    timestamptz NOT NULL DEFAULT clock_timestamp(),
    actor_type     text NOT NULL
        CHECK (actor_type IN ('user', 'service', 'database_role')),
    actor_id       text NOT NULL,
    action         text NOT NULL,
    object_type    text NOT NULL,
    object_id      text,
    outcome        text NOT NULL
        CHECK (outcome IN ('allowed', 'denied', 'failed')),
    request_id     text,
    source_service text NOT NULL,
    reason_code    text,
    details        jsonb NOT NULL DEFAULT '{}'::jsonb
);
```

The `jsonb` field allows small structured details, but it is not permission to dump arbitrary request bodies into the audit table. Define an allow-list of safe keys. Never place credentials, tokens, full payment numbers, private message bodies or unnecessary personal data in `details`.

Create an index for common investigation questions:

```sql
CREATE INDEX audit_event_time_idx
    ON audit.event (occurred_at DESC);

CREATE INDEX audit_event_actor_time_idx
    ON audit.event (actor_id, occurred_at DESC);

CREATE INDEX audit_event_object_time_idx
    ON audit.event (object_type, object_id, occurred_at DESC);

CREATE INDEX audit_event_request_idx
    ON audit.event (request_id)
    WHERE request_id IS NOT NULL;
```

An example event insertion:

```sql
INSERT INTO audit.event (
    actor_type, actor_id, action,
    object_type, object_id, outcome,
    request_id, source_service, reason_code, details
)
VALUES (
    'user', 'user-204', 'report.export',
    'monthly_finance_report', 'report-2026-12', 'allowed',
    'req-71c9', 'finance-api', 'permission_granted',
    '{"format":"csv","period":"2026-12"}'::jsonb
);
```

Find the latest events for an actor:

```sql
SELECT occurred_at, action, object_type, object_id, outcome, request_id
FROM audit.event
WHERE actor_id = 'user-204'
ORDER BY occurred_at DESC
LIMIT 50;
```

Find all events associated with a request:

```sql
SELECT occurred_at, actor_id, action, object_type, object_id, outcome
FROM audit.event
WHERE request_id = 'req-71c9'
ORDER BY occurred_at;
```

The table above does not become tamper-proof merely because it is named `audit`. A sufficiently privileged database owner can modify or delete rows. That limitation must be addressed by the operating design.

## Application events and database-level evidence

Application-level auditing is best placed where the system knows the authenticated user and business intent. It can record that a particular user attempted to approve an invoice, even if the application uses a shared database role.

Database-level auditing is useful for capturing SQL activity, access to sensitive objects, role changes and actions that bypass the application. PostgreSQL provides server logging facilities, and the PostgreSQL Audit Extension (pgAudit) can produce detailed session and object audit logs when installed and configured.

Use the right source for the question:

- Business action and human identity: application audit event.
- Database role and SQL/object activity: database logging or an audit extension.
- Request path across services: distributed tracing and correlation IDs.
- Availability and performance: metrics and diagnostic logs.

Database audit output can be high-volume and may include sensitive query text. Carefully select what to log, who can read it, and where it is shipped. Configuration and available event classes depend on the database version and installed extensions.

## Correlating an application request with database activity

A correlation ID is a shared identifier attached to records generated by one request. For example, the API records `req-71c9` when a report export begins. The application can include that ID in structured logs and, where supported, set a transaction-local database setting for diagnostic correlation.

For PostgreSQL, an application can set a transaction-local value:

```sql
BEGIN;
SELECT set_config('app.request_id', 'req-71c9', true);
-- Perform the application's database work here.
COMMIT;
```

The third argument `true` makes the setting local to the current transaction. It resets at transaction end. This is useful only when the application and logging configuration actually capture the value; setting it does not automatically create an audit record. Do not treat a client-supplied request ID as proof of identity. Authenticate the actor separately and validate or generate correlation IDs at a trusted boundary.

## Protecting the audit trail

An audit system is only useful if people can trust and retrieve its records. Apply several layers:

**Restrict write and read access.** Application roles should normally insert events through a narrow interface but should not update or delete historical records. Investigators should receive read access only to the records they need. Separate audit administration from ordinary application administration.

**Separate storage and administration.** Export or stream events to a separately controlled logging platform or storage account. If the same compromised application role can rewrite both business data and its audit evidence, the evidence is weak.

**Make changes detectable.** Use append-only permissions, immutable or write-once storage where appropriate, signed batches or hash chaining, and independent monitoring. A hash chain can make alteration detectable if the chain anchors are protected elsewhere; a hash stored beside mutable rows is not enough.

**Protect confidentiality.** Redact secrets before event creation. Restrict access to personal information, encrypt data in transit and at rest, and avoid exposing audit records to ordinary users.

**Monitor the monitoring system.** Alert on audit pipeline failures, unexpected drops in event volume, privileged changes to audit configuration, and gaps in ingestion. A missing event can be as important as a suspicious event.

## Retention, privacy and responsible collection

Keeping everything forever is not a safe default. More data creates storage cost, access risk and privacy exposure. Define a retention period for each event category based on the purpose, applicable rules, business needs and investigation requirements. Some records may need shorter retention; others may need longer retention or a legal hold. The exact period is organisation- and jurisdiction-specific.

A practical policy should answer:

- Which event types are collected, and why?
- Which fields are essential, and which must be excluded or redacted?
- Who may search, export or administer the records?
- How long are records retained in hot storage and archives?
- How are deletion, legal holds and backup expiry handled?
- How is access to the audit system itself audited?

Do not use audit data as an excuse for indiscriminate employee surveillance. Inform stakeholders as required, collect proportionately, and have legal or compliance specialists review retention and access rules for the relevant jurisdiction.

## Common mistakes

- **Logging only successful actions:** denied attempts and failures can reveal attacks or policy problems.
- **Recording only the database login:** a shared service account hides the human actor unless the application identity is captured separately.
- **Storing full request payloads:** this can leak credentials and personal or financial information.
- **Assuming a table is immutable:** owners and administrators may still alter it.
- **Using untrusted timestamps or IDs as identity proof:** correlation is not authentication.
- **Keeping records forever:** retention must be deliberate and documented.
- **Confusing audit logs with metrics:** a high connection count does not tell you which user changed an order.

## Practical exercise: audit an order system

Design an audit trail for an online order system. Include these actions: order created, address changed, refund attempted, refund denied, and administrator role changed.

Complete the following tasks:

1. Define an event schema with actor, action, object, time, outcome and request ID.
2. Write five sample events. Use fictional IDs and do not include real personal data.
3. Identify which details should be redacted or excluded.
4. Define which roles may insert, read, export and administer events.
5. Propose a retention policy and explain how legal holds would work.
6. Describe how you would detect a gap in the audit pipeline.
7. Explain how a reviewer could connect an application event to database-level evidence.

### Exercise review guide

A strong submission records both allowed and denied actions, distinguishes human identity from database role, uses consistent timestamps and correlation IDs, avoids sensitive payloads, and gives read-only investigation access to a limited role. It also explains that append-only controls and external storage are needed because ordinary table permissions alone do not provide absolute immutability.

## Knowledge check

1. What is the main difference between a diagnostic log and an audit event?
2. Name five core questions a useful audit event should answer.
3. Why might a database log fail to identify the human user behind a query?
4. What does a correlation ID help an investigator connect?
5. Why is storing an entire HTTP request body in an audit record dangerous?
6. Does denying UPDATE and DELETE to the application role make an audit table impossible to tamper with? Explain.
7. A report export is denied. Should the attempt be audited? Why?
8. A system records only successful refunds. Give one risk created by this design.

### Answers and reasoning

1. Diagnostic logs help explain software behaviour; audit events establish accountability for important actions.
2. Who acted, what action occurred, which object was affected, when it happened, and what the result was.
3. Many applications connect through a shared service account, so the database sees that role rather than the signed-in person.
4. It links related records across application services, database diagnostics and other systems for one request.
5. It may contain passwords, tokens, payment information or personal data that investigators do not need.
6. No. Owners, administrators, compromised privileged accounts or external storage operators may still alter evidence. Separate controls and tamper detection are required.
7. Yes. Denied attempts can reveal misuse, attacks or broken permissions and are important evidence.
8. Repeated denied or failed attempts become invisible, weakening investigations and security monitoring.

## Lesson summary

An audit trail is a deliberately designed evidence record, not a copy of every log line. Capture the actor, action, object, time and outcome; connect related systems with correlation IDs; and record only information needed for accountability. Combine application-level business events with database-level evidence where appropriate. Protect records through restricted access, separate storage, tamper detection, monitoring, redaction and a documented retention policy.

## Key terminology recap

- **Audit event:** structured evidence of an important action.
- **Actor:** the person, service or database identity responsible.
- **Correlation ID:** a value connecting records from one request.
- **Redaction:** removing or masking sensitive fields.
- **Retention:** the approved period for keeping records.
- **Tamper evidence:** controls that reveal unauthorised alteration.

## Further reading

- PostgreSQL documentation — Server Log Configuration: https://www.postgresql.org/docs/current/runtime-config-logging.html
- PostgreSQL documentation — SQL Configuration Functions: https://www.postgresql.org/docs/current/functions-admin.html
- pgAudit project documentation: https://www.pgaudit.org/
- NIST SP 800-92, Guide to Computer Security Log Management: https://csrc.nist.gov/pubs/sp/800/92/final
