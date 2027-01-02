---
lesson_id: SYSTEM-DESIGN-CH22-L03
title: "Capstone: Design a Complete Multi-Tenant Product"
chapter_id: SYSTEM-DESIGN-CH22
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 90
order: 3
tags: "system-design,architecture,capstone,multi-tenancy,security,capacity,observability"
---

# Capstone: Design a Complete Multi-Tenant Product

## Lesson Summary

This capstone turns a product brief into a reviewable end-to-end architecture. The worked product is a multi-tenant collaboration workspace in which organisations manage members, workspaces, projects, tasks, comments and files. The design lets organisations share application infrastructure without allowing data, permissions, resource use or operational mistakes to cross tenant boundaries.

The lesson moves from requirements and invariants to tenancy strategy, capacity estimates, APIs and data ownership, logical architecture, critical request paths, failure handling, security, observability, service-level objectives, cost and Architecture Decision Records (ADRs). It compares pooled, schema-per-tenant, database-per-tenant and hybrid isolation instead of treating one model as universally correct.

The final deliverable is not merely a diagram. It is a coherent design pack containing assumptions, requirements, architecture views, a data model, API contracts, request sequences, capacity estimates, a threat model, SLOs, ADRs, a risk register and a validation plan.

## Why This Lesson Matters

A multi-tenant product makes a specific promise: many customer organisations use one product, while each organisation experiences the product as its own trusted workspace. The product may share application servers, database clusters, queues, caches and deployment pipelines. Sharing can reduce operating cost and simplify product evolution. It also means that a missing tenant filter, an incorrectly keyed cache, a background job with lost tenant context or a noisy customer can affect other customers.

The difficult part is not adding a tenant identifier column. The difficult part is carrying a trustworthy tenant boundary through every path that can read, write, cache, search, export, process, back up or delete tenant data.

A correct design must answer: How does the system know which organisation the user is acting for? Can a user belong to several organisations with different roles? Where is tenant context established and checked? What protects queries, cache lookups, file downloads and background workers? How are large tenants prevented from exhausting shared capacity? What happens during suspension, export, deletion, restore and migration?

The architecture must be judged against these questions, not against the number of services or the sophistication of the diagram.

## Learning Objectives

By the end of the lesson, learners should be able to:

- translate a multi-tenant product brief into functional requirements, quality targets, assumptions and invariants;
- distinguish authentication, user authorisation and tenant isolation;
- compare pooled, schema-per-tenant, database-per-tenant and hybrid tenancy models;
- propagate tenant context through HTTP, database transactions, caches, object storage, queues, search and observability;
- model tenant-scoped entities and enforce same-tenant relationships;
- define APIs that check membership, enforce object permissions and support safe retries;
- estimate request load, concurrency, data growth and workload skew;
- choose service boundaries without splitting a small product into unnecessary microservices;
- trace read, write, asynchronous, invitation and export workflows;
- identify cross-tenant leakage, privilege escalation, noisy-neighbour and lifecycle risks;
- define SLOs, operational signals, cost drivers and validation plans;
- compare alternatives in ADRs and defend a design decision.

## Prerequisites and Vocabulary

A **tenant** is the customer boundary used to group an organisation's users, data and product configuration. In this example, one tenant represents one organisation. **Authentication** establishes who a person or service is. **Authorisation** decides what that identity is allowed to do. **Tenant isolation** ensures that the identity can reach only resources belonging to the tenant context in which the action is performed. These controls are related, but not interchangeable.

A **tenant context** is trusted, request-scoped identity for the active tenant, together with relevant membership and policy information. A **pooled model** stores several tenants' records in shared infrastructure, usually separated by tenant identifiers and access policies. A **silo model** gives a tenant dedicated infrastructure or storage. A **bridge model** combines shared and dedicated elements.

A **noisy neighbour** is a tenant whose traffic, data volume or expensive operations consume enough shared resources to degrade service for other tenants. **Row-Level Security (RLS)** is a database feature that applies policies to individual rows. An **invariant** is a condition that must remain true, such as “a task and its parent project always belong to the same tenant”. An **outbox** is a database table written in the same transaction as a business change; a publisher later delivers the corresponding event to a message broker.

## The Product Brief and Design Boundary

Imagine a company building a collaboration product for small and medium-sized organisations. Each organisation can invite employees and external collaborators, create workspaces, organise projects, assign tasks, comment, attach files and receive notifications. An organisation administrator manages membership and roles. A user may belong to more than one organisation and must be able to switch between them.

The first release targets a pooled service in one primary region. The product expects to add enterprise customers later, some of whom may demand dedicated data stores, customer-managed keys or a specific data residency region. The first design should avoid the full operational cost of dedicated infrastructure for every small customer, but leave a credible migration path.

### Scope and functional requirements

The capstone includes tenant creation and lifecycle state; user identity and tenant membership; workspaces, projects, tasks and comments; private file attachments; asynchronous notifications and activity events; security audit records; tenant-level usage limits; and tenant export, suspension and deletion workflows.

The first release does not design a full billing ledger, a global enterprise identity federation product, a collaborative real-time editor or a recommendation engine. Mention their future integration boundaries, but do not let them distract from the core problem.

| ID | Requirement | Observable acceptance condition |
|---|---|---|
| FR-1 | Create a tenant | It receives a stable identifier and lifecycle state. |
| FR-2 | Manage membership | An authorised administrator can invite, accept, suspend and remove members. |
| FR-3 | Support multiple memberships | One user identity can hold memberships in several tenants. |
| FR-4 | Manage workspaces/projects | Members access only resources in an authorised tenant. |
| FR-5 | Manage tasks/comments | Writes preserve tenant ownership and parent relationships. |
| FR-6 | Attach files | Metadata and downloads are authorised against tenant and resource. |
| FR-7 | Notify users | Notifications are asynchronous and do not determine task-write success. |
| FR-8 | Audit privileged changes | Role, export, suspension and deletion actions identify actor and outcome. |
| FR-9 | Export tenant data | An authorised administrator can request a tenant-scoped export. |
| FR-10 | Suspend/delete tenant | Access is blocked and data follows an explicit lifecycle policy. |

### Quality requirements and invariants

Targets are design inputs, not promises until validated under representative traffic.

| Concern | Initial target or invariant | Why it matters |
|---|---|---|
| Isolation | No user or service reads or mutates a resource outside its authorised tenant context. | A cross-tenant leak is a security incident. |
| Read latency | P95 of common workspace/task reads below 300 ms at the assumed workload. | Core interactions should feel responsive. |
| Write latency | P95 of ordinary task/comment writes below 500 ms, excluding file transfer. | Core actions should complete predictably. |
| Availability | 99.9% monthly availability for the core API, measured from eligible requests. | Guides redundancy and recovery decisions. |
| Async completion | 99% of ordinary notifications begin processing within two minutes. | Side effects should not appear lost. |
| Durability | A write is not acknowledged before its database transaction commits. | Success must represent committed primary state. |
| Fairness | One tenant cannot consume all shared worker/API capacity without controls triggering. | Other tenants need predictable service. |
| Auditability | Privileged actions record actor, tenant, action, time and outcome. | Operators need trustworthy evidence. |
| Recovery | Backup and restore are tested; RPO and RTO are assigned before launch. | Backup existence alone does not prove recovery readiness. |

Over a 30-day month, 99.9% availability allows about 43.2 minutes of unavailability for the measured service. The exact result depends on the measurement window, exclusions and request eligibility. Do not translate the percentage into a guarantee for each tenant without defining tenant-specific measurement.

### Assumptions register

| Assumption | Initial value | How to validate |
|---|---:|---|
| Active tenants | 2,000 | Forecast and customer pipeline |
| Members per tenant | 40 average | Customer interviews and usage |
| Provisioned members | 80,000 | Tenant count × average membership |
| Daily active members | 20,000 (25%) | Pilot analytics |
| Requests per daily active member | 100/day | Product analytics and sampled traces |
| Daily API volume | 2,000,000 requests | DAU × requests per active member |
| Peak-to-average factor | 8× | Hourly traffic profile |
| Read/write split | 85% / 15% | Endpoint-level measurement |
| Logical write payload | 2 KB (2,000 bytes, decimal) average | Production-like records |

These assumptions are explicit planning inputs, not industry benchmarks. Real usage may be highly uneven: one enterprise tenant can generate a large share of traffic.

## Tenant Identity, Membership and Isolation

### Keep identity, tenant and membership separate

The system has three concepts:

1. A **user identity** identifies a person, potentially through an external identity provider.
2. A **tenant** identifies an organisation and its lifecycle.
3. A **membership** connects a user to a tenant and assigns an organisation-specific role or policy.

A user may be an administrator in one organisation, a standard member in another and a read-only collaborator in a third. Do not store one global role on the user record and assume it applies everywhere.

    User 7
      ├── Tenant A: owner
      ├── Tenant B: member
      └── Tenant C: viewer

The active tenant is selected for a request, but selection is not proof of access. The server verifies that the authenticated identity has a valid membership and that the membership permits the requested action.

### Establish tenant context on the server

A safe request flow is:

1. Validate the credential and establish the user identity.
2. Read the requested tenant identifier from a route, subdomain or selected workspace.
3. Look up the user's membership in that tenant and verify its state.
4. Evaluate the action against tenant role and resource-level policy.
5. Create a request-scoped tenant context from verified server-side data.
6. Pass that context to data-access and downstream components.
7. Record the decision and correlation identifiers without logging secrets or sensitive content.

A client may send a tenant identifier because the product needs to know which organisation the user intends to open. It must not be accepted as proof of membership. A request header such as X-Tenant-ID can be a routing hint, but is not an authorisation credential by itself.

The same principle applies to service-to-service calls. A worker receives tenant identity from a trusted event, verifies message authenticity and schema, and applies tenant-scoped access rules. It must not accept an arbitrary tenant identifier from an untrusted payload and use it to widen privileges.

### Compare isolation models

| Model | How it works | Strengths | Costs and risks | Suitable conditions |
|---|---|---|---|---|
| Pooled | Tenants share database objects; rows carry tenant keys and policies scope access. | Efficient resources and simpler fleet operations. | Strong dependence on context, policy, query discipline and noisy-neighbour controls. | Many small/medium tenants with compatible requirements. |
| Schema per tenant | Tenants share a DB instance but use separate schemas. | More visible logical separation and some tenant-specific operations. | Schema count, migrations, connections and reporting become harder. | Moderate tenant counts needing stronger logical grouping. |
| Database per tenant | Each tenant has dedicated database infrastructure. | Stronger data/resource boundaries; independent backup, restore and tuning. | Higher cost; provisioning, patching, monitoring and migrations become operationally expensive. | Regulated, high-value or unusually large tenants. |
| Hybrid / bridge | Shared application with selected dedicated stores, keys, queues or compute. | Matches isolation to customer risk and workload. | Routing, lifecycle and support operations become more complex. | Products with varied enterprise requirements. |

For the initial profile, choose pooled storage with explicit enforcement and a documented path to move selected tenants to dedicated data stores. Some resources can be isolated earlier—for example, encryption keys or export workers—without duplicating the whole application.

Do not choose a silo only because it sounds more secure. A dedicated database with weak application authorisation can still expose data. A pooled design can be appropriate when every access path is correctly scoped and independently tested. The decision depends on risk, compliance, performance, recovery and operating cost.

### Enforce the boundary at multiple layers

- **Application:** Every repository method for tenant-owned resources requires verified tenant context. Do not silently fall back to unscoped queries.
- **Database:** Use tenant-aware keys, constraints and row policies where suitable. The runtime role must not bypass intended controls.
- **Cache:** Include tenant identity in keys and verify permission before returning cached objects.
- **Object storage:** Use private tenant-scoped objects. A guessed key must not grant access.
- **Search:** Apply server-side tenant filtering before results are returned.
- **Queues:** Carry tenant context explicitly. Validate message origin, schema and tenant state.
- **Operations:** Restrict support access, record privileged actions and avoid broad production credentials.

A tenant filter in SQL does not protect a file-download endpoint that authorises only an opaque file ID. A secure HTTP handler does not protect a worker that later processes a cross-tenant object reference.

## Data Model and Ownership

### Model the tenant-owned graph

The domain has global identities and tenant-owned resources. A simplified relational model is:

    CREATE TABLE tenants (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        lifecycle_state TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL
    );

    CREATE TABLE users (
        id UUID PRIMARY KEY,
        identity_subject TEXT UNIQUE NOT NULL,
        email TEXT NOT NULL
    );

    CREATE TABLE tenant_memberships (
        tenant_id UUID NOT NULL REFERENCES tenants(id),
        user_id UUID NOT NULL REFERENCES users(id),
        role TEXT NOT NULL,
        membership_state TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL,
        PRIMARY KEY (tenant_id, user_id)
    );

    CREATE TABLE workspaces (
        tenant_id UUID NOT NULL REFERENCES tenants(id),
        id UUID NOT NULL,
        name TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL,
        PRIMARY KEY (tenant_id, id)
    );

    CREATE TABLE projects (
        tenant_id UUID NOT NULL,
        id UUID NOT NULL,
        workspace_id UUID NOT NULL,
        name TEXT NOT NULL,
        PRIMARY KEY (tenant_id, id),
        FOREIGN KEY (tenant_id, workspace_id)
            REFERENCES workspaces (tenant_id, id)
    );

    CREATE TABLE tasks (
        tenant_id UUID NOT NULL,
        id UUID NOT NULL,
        project_id UUID NOT NULL,
        title TEXT NOT NULL,
        status TEXT NOT NULL,
        version BIGINT NOT NULL DEFAULT 1,
        created_at TIMESTAMPTZ NOT NULL,
        PRIMARY KEY (tenant_id, id),
        FOREIGN KEY (tenant_id, project_id)
            REFERENCES projects (tenant_id, id)
    );

A composite key includes more than one column. Making tenant ID part of the relationship lets the database reject a task that points to a project in another tenant, even if application code makes a mistake.

The model is abbreviated. Production tables also need indexes, checks, timestamps, archival/deletion semantics, invitations, audit records, file metadata and migration conventions.

### Protect same-tenant relationships

Suppose an API handler accepts both tenant ID and project ID from the caller. It checks that the caller belongs to the supplied tenant but does not verify that the project belongs to that tenant. A user may attach a task to another tenant's project.

A tenant-scoped repository query and composite foreign key provide separate protection:

    SELECT id, project_id, title, status
    FROM tasks
    WHERE tenant_id = :verified_tenant_id
      AND id = :task_id;

The tenant value is server-verified, not copied from caller-supplied task data. The composite constraint then protects relationships when a write reaches the database.

A tenant-first index may fit common access patterns:

    CREATE INDEX tasks_tenant_project_created_idx
    ON tasks (tenant_id, project_id, created_at DESC);

Indexes must follow real query patterns. Adding tenant ID to every index mechanically can increase storage and write cost without improving every query.

### Use row security as defence in depth

PostgreSQL supports row-level security policies. When enabled, policies can control which rows are visible or modifiable for a database role. A simplified example is:

    ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

    CREATE POLICY tasks_tenant_policy ON tasks
    USING (
        tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
    )
    WITH CHECK (
        tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid
    );

The application starts a transaction, sets tenant context for that transaction using a safe database operation, and runs tenant-scoped queries through a role subject to the policy. A transaction-local setting is useful with connection pools because the context should not leak into a later request that reuses the connection. The policy uses `NULLIF(..., '')` as well as `missing_ok = true`: a setting that is absent or has reverted to an empty placeholder after a transaction-local setting is not cast to UUID. It becomes NULL, and the row-policy expression is not TRUE, so access is denied rather than producing a cast error.

For example, with PostgreSQL's parameterised function call, the application can bind the verified tenant ID as a parameter:

~~~sql
BEGIN;
SELECT set_config('app.tenant_id', $1, true);
-- $1 is the tenant ID verified by the application.
-- Run tenant-scoped statements in this same transaction.
SELECT id, project_id, title
FROM tasks
WHERE tenant_id = $1
ORDER BY created_at DESC
LIMIT 50;
COMMIT;
~~~

The third argument to `set_config` is `true`, which makes the setting local to the current transaction. Bind the value; do not concatenate a client-supplied tenant string into SQL. If the setting is absent, `current_setting('app.tenant_id', true)` returns NULL; the equality predicate is not TRUE, so the row policy denies the row. A malformed UUID causes the cast to fail rather than widening access. Always establish context for each transaction and commit or roll back before returning the connection to the pool. A custom setting is still session context, not an unforgeable identity credential: the application must prevent arbitrary SQL execution, use bound parameters and a least-privileged request role. RLS reduces the risk of accidental unscoped queries; it does not replace authentication, authorisation or SQL-injection prevention.

This is a teaching pattern, not a complete production policy. The application role should not own protected tables or have a role attribute that bypasses row security. Understand table-owner, superuser, BYPASSRLS, maintenance and migration behavior. Apply policies to every tenant-owned table, including join tables and worker tables. Test permitted and forbidden access using the exact runtime role. Ensure context is established for every transaction. Use WITH CHECK so writes cannot move rows into an unauthorised scope.

Keep application-level resource authorisation. RLS does not decide whether a member may delete a project or invite another administrator. A privileged reporting or migration role may intentionally bypass policies; those paths need narrow access, review and audit.

### Protect files, caches and search

Files should be private by default. Store attachment metadata in the relational database with tenant and parent-resource ownership. Keep binary content in object storage under a generated key that is not treated as an access credential.

An upload flow is: verify membership and attach permission; create a pending metadata record; issue a short-lived upload capability limited to one key and expected constraints; upload; verify size/type/content; mark the attachment available. A download rechecks membership and resource access before issuing a short-lived capability.

Do not create a permanent public URL for a private attachment. A difficult-to-guess key is not authorisation.

A cache key should encode security scope. For example:

    tenant:{tenant_id}:project:{project_id}:task-list:{filter_hash}

A key such as project:123:tasks is unsafe when identifiers are not globally unique or when the cache is shared without separate namespaces. Even with UUIDs, explicit tenant scope reduces dependence on identifier secrecy. Search indexes, analytics stores and materialised views need equivalent isolation. Apply tenant filters before returning results, preserve tenant context in indexing jobs, and make deletion paths tenant-aware.

## Capacity and Workload Design

### Convert assumptions into request rates

The capstone assumes 20,000 daily active members and 100 API requests per active member per day.

    20,000 × 100 = 2,000,000 requests/day

    2,000,000 / 86,400 ≈ 23.1 requests/second average

    23.1 × 8 ≈ 185 requests/second at an illustrative peak

Replace the peak factor with an hourly traffic profile once a pilot exists. A global factor can hide sharp bursts at the start of the workday or after a notification campaign.

At an assumed 85% read and 15% write split, peak load is approximately 157 reads/second and 28 writes/second. This suggests query efficiency, cache design and pagination matter. It does not mean every read should be cached: permission checks and changing task state may require authoritative reads or carefully invalidated entries.

### Estimate stored data and concurrency

Assume 300,000 task/comment writes per day with a 2 KB (2,000-byte decimal) average logical payload:

    300,000 × 2 KB = 600,000 KB/day
    Approximately 0.6 GB/day, or 219 GB/year before indexes,
    row overhead, replicas, backups and storage-engine amplification.

This excludes attachments, which may dominate storage and egress. Measure upload count, object size, retention, retrieval frequency and preview generation separately.

Little's Law relates throughput, average time in the system and average concurrency:

    L = λ × W

At 185 requests/second and 250 ms average time in the measured system boundary:

    L = 185 × 0.25 ≈ 46 concurrent requests

This is not a full connection-pool calculation. Requests may wait on a database, call another service or remain open as WebSockets. Measure queueing and each boundary separately.

### Model skew and fairness

An average of 40 members per tenant does not mean every tenant has 40. A few customers may have thousands. One tenant might run a bulk import while another has only a handful of active users.

Plan global and tenant-level controls:

- per-tenant API rate limits and burst policies;
- weighted quotas for expensive endpoints;
- bounded concurrent exports and imports;
- worker concurrency limits by tenant or workload class;
- fair queue scheduling so one tenant cannot fill all worker slots;
- database query timeouts and statement budgets;
- maximum page sizes and bounded filters;
- alerts for disproportionate storage, egress or job consumption.

A cheap metadata read and a full tenant export have different costs. Use endpoint classes, weighted units and customer-plan limits rather than one arbitrary request count. Document the response and retry guidance when a limit is reached.

Do not introduce sharding simply because the product is multi-tenant. First measure query plans, index health, write contention, connection pressure, lock waits and noisy-neighbour symptoms. Partitioning or moving large tenants to separate databases should be triggered by evidence, not fashion.

## API Contracts and Data Semantics

### Define the contract around a verified tenant

| Method and path | Purpose | Important checks |
|---|---|---|
| GET /v1/tenants/{tenantId}/workspaces | List workspaces | Verify membership; filter by tenant; cursor pagination. |
| POST /v1/tenants/{tenantId}/workspaces | Create workspace | Check permission; derive tenant from verified context. |
| GET /v1/tenants/{tenantId}/projects/{projectId}/tasks | List tasks | Verify project belongs to tenant; bounded page size. |
| POST /v1/tenants/{tenantId}/projects/{projectId}/tasks | Create task | Check project/write permission; task and outbox commit atomically. |
| PATCH /v1/tenants/{tenantId}/tasks/{taskId} | Update task | Verify tenant/object permission; optimistic concurrency. |
| POST /v1/tenants/{tenantId}/exports | Request export | Elevated role; auditable asynchronous job. |

The tenant appears in the route to make context explicit. The server still verifies membership and that the named resource belongs to the same tenant. An identifier is a locator, not permission.

### Handle retries and concurrent edits

A client may retry after a timeout even when the server completed the original write. For operations that create externally visible resources or side effects, support an idempotency key. Scope the stored key by tenant and authenticated actor/client, associate it with a request fingerprint and return the original result for a safe replay. Reject reuse with a different request.

For task edits, use a version or HTTP ETag with a conditional update. This prevents silent overwrites unless last-write-wins is an explicit product rule.

    UPDATE tasks
    SET title = :new_title,
        version = version + 1
    WHERE tenant_id = :verified_tenant_id
      AND id = :task_id
      AND version = :expected_version;

If no row is updated, return a conflict or not-found response according to the API's disclosure policy. Do not reveal whether another tenant owns the identifier. For asynchronous work, return a job ID and status resource instead of holding an HTTP request open during a large export.

## Service Architecture and Critical Paths

### Start with modules, not a forced microservice count

The first release can be a **modular monolith**: one deployable application with explicit internal modules and ownership boundaries. It is not one undifferentiated codebase. Modules expose controlled interfaces and avoid arbitrary cross-module writes.

    Web / Mobile Clients
             |
         HTTPS Edge
     TLS, limits, routing
             |
      Application API
    Authentication + Tenant Context
       /      |       \
      /       |        \
 Membership Workspace  File Capability
     |      Project       |
     |       Task         v
     |       Audit    Private Object
     |                 Storage
     v
  Relational Database
  Tenant-scoped rows + policies
  Business data + transactional outbox
             |
       Outbox publisher
             |
        Message broker
          /       \
   Export worker  Notification worker
         |              |
    Search/audit     External provider

    Cross-cutting: identity, tenant policy, secrets, telemetry,
    configuration, quotas, backup and recovery.

The diagram groups domain modules inside one application deployment. Each box does not need to be a separate network service. Extract a module only for a concrete reason such as independent scaling, distinct availability, separate team ownership, a security boundary or a specialised runtime.

The workspace domain owns workspace, project and task state. The membership domain owns user-to-tenant relationships and roles. The file subsystem owns attachment lifecycle. The notification subsystem owns delivery attempts and provider integration. Audit records are append-oriented evidence. A task module should not update membership roles by writing membership tables directly; it should use an interface owned by the membership module.

### Read a task list

1. Client requests a tenant's project task list.
2. Edge applies connection, payload and request-rate controls.
3. API validates the user credential.
4. Membership module verifies active tenant membership.
5. Policy layer checks permission to view the project.
6. Task repository runs a tenant-scoped query; database policy adds another boundary.
7. API applies cursor pagination and returns permitted fields.
8. Service emits latency and outcome telemetry with trace context and a safe tenant dimension.

A cache may improve reads, but access must be checked before returning a cached representation. A cache hit is not a reason to skip authorisation.

### Create a task and notify collaborators

Persist the task and outbox event together:

    Client
      | POST task
      v
    API: authenticate and establish tenant context
      | verify membership and project permission
      v
    Database transaction
      |-- insert task with tenant_id
      |-- insert audit/domain event if required
      |-- insert outbox event
      v
    Commit
      +---- API returns created task
      +---- Outbox publisher -> broker -> notification worker
                                         | validate event/context
                                         | deduplicate using stable event ID
                                         v
                                    deliver notification

This avoids the dual-write failure where a task commits but the process crashes before publishing a notification, or a broker accepts an event while the database transaction rolls back.

The publisher may deliver more than once. The worker must be idempotent and use a stable event identifier. Notifications are not part of the task's synchronous success condition. If the provider is down, the task remains created and the worker retries under a bounded policy. A dead-letter queue requires inspection and replay procedures, not merely a queue name.

### Invite a member

An administrator requests an invitation. The server checks permission to invite the requested role, creates a one-time expiring token and stores a safe verifier or hash, then sends the invitation asynchronously. On acceptance, the server verifies token, recipient, expiry, tenant lifecycle and policy before creating membership. The action is audited.

Do not allow an invitation link to grant membership merely because a user knows the tenant identifier. Bind it to tenant, intended recipient, role scope, expiry and single-use state. Role escalation requires an authorised administrator action.

## Failure, Security and Operational Design

### Failure scenarios

| Scenario | Risk | Expected behavior |
|---|---|---|
| Tenant context missing | Unscoped query may expose broad data. | Fail closed; no default tenant. |
| User changes tenant ID in URL | Cross-tenant access / IDOR. | Recheck membership and resource ownership; use non-disclosing response. |
| Database is slow/unavailable | Queues grow; latency rises. | Bound timeouts, pool sizes and retries; shed nonessential work. |
| Notification provider unavailable | Side effects are delayed. | Preserve committed task; retry asynchronously and idempotently. |
| Tenant imports a large dataset | Shared capacity consumed. | Per-tenant quotas, batches, worker limits and fair scheduling. |
| Cache key omits tenant scope | Other tenant's cached response returned. | Tenant-scoped keys and isolation tests. |
| Forged/malformed worker event | Untrusted context used for access. | Authenticate producer, validate schema and fail closed. |
| Tenant suspended during export | Data may be delivered after suspension. | Define cancellation/completion policy; recheck lifecycle before delivery. |
| Tenant-specific restore from shared backup | Other tenants may be rolled back. | Test tenant-level recovery separately from whole-store restore. |

Infinite retries amplify outages. Use bounded attempts, backoff with jitter where appropriate, timeouts, load shedding and visible terminal states for work requiring operator attention.

### Threat model

| Asset or boundary | Example threat | Controls | Evidence |
|---|---|---|---|
| Tenant records | User manipulates IDs to read another project's data. | Verified context, object permission, scoped repositories, DB policy. | Cross-tenant negative tests. |
| Membership/roles | Member grants self administrator role. | Narrow role-change commands, policy and audit. | Authorisation tests and role audit. |
| Cache | Key collision returns another tenant's data. | Tenant-scoped keys, safe invalidation. | Cache isolation tests. |
| Files | Guessed object key or reused signed URL. | Private storage, short-lived capability, fresh authorisation. | Access and expiry tests. |
| Queue/worker | Forged event causes cross-tenant processing. | Authenticated producers, schema validation, least privilege. | Producer identity and negative tests. |
| Search | Query returns documents without tenant filter. | Server-side filter and ownership metadata. | Search isolation tests. |
| Support tools | Operator accesses customer data without reason. | Just-in-time access, least privilege, audit and expiry. | Access reviews. |
| Backups/exports | Shared archive or download exposed. | Encryption, access restrictions, manifests and retention. | Restore drills and access records. |

The attacker may be an external person, a legitimate user switching tenants, a support operator or a faulty internal worker. Design against accidental and malicious boundary crossing.

### Tenant lifecycle and recovery

A tenant is not merely a row created at signup. Define its state transitions:

    provisioning -> active -> suspended -> export / retention -> deletion

Determine what is provisioned before activation; which requests are allowed while suspended; whether jobs are cancelled; how export is authorised; how retention and legal holds affect deletion; and how object storage, search, caches, backups and analytics are handled.

Deletion is difficult in shared infrastructure. Primary rows may be removed while replicas, snapshots, backups, search indexes, object versions, exports and analytics copies remain. Define the promise precisely: immediate access revocation, asynchronous purge from primary systems, backup expiry under the retention policy and any documented exceptions. Do not promise instant erasure from immutable backups unless the system can provide it.

A whole-database restore may bring all tenants to an earlier point. Restoring one tenant alone may require replay, extracting rows from a restored copy or rebuilding into a temporary isolated store. Identify related records, object keys, search documents and asynchronous effects; preserve other tenants; avoid overwriting newer changes; and verify the result.

- **RPO (Recovery Point Objective):** maximum acceptable data loss measured in time.
- **RTO (Recovery Time Objective):** target time to restore service after a disruption.

The product owner has not supplied numeric RPO/RTO values, so the capstone does not invent them. Assign values in the ADR and operational review, then test backup frequency, replication and restore time against them.

### Observability, SLOs and alerting

Instrument request rate, latency and errors by endpoint; database query latency, connections and lock waits; queue age, backlog, retries and dead letters; upload and export outcomes; tenant quotas; onboarding, suspension and deletion; and permission denials.

Propagate trace context across services and workers so task creation can be connected to outbox publication and notification processing. OpenTelemetry context propagation explains how traces, metrics and logs can be correlated across processes.

Keep diagnostic context separate from security authority. A trace ID or OpenTelemetry baggage item is not proof of tenant membership and must never authorise a data access. Carry tenant scope separately in trusted, integrity-protected service metadata or an outbox event written by an authorised producer; the receiving worker must re-establish the tenant context and re-check the target resource and current tenant lifecycle. Do not place credentials, personal data or raw tenant identifiers in baggage by default: baggage can cross service boundaries and may be logged or sent to downstream systems. Add only the minimum approved diagnostic attributes, with access, retention and cardinality controls.

Tenant IDs can create very high metric cardinality if every tenant becomes a time series. Use aggregate dimensions for general dashboards and sampled, access-controlled tenant drill-down for support. Do not log access tokens, invitation tokens, private file URLs or unnecessary message content.

A service-level indicator (SLI) measures behavior that matters to users. A service-level objective (SLO) is a target for that measurement over a defined window. An external agreement may add contractual consequences; do not confuse an internal SLO with a service-level agreement.

| SLI | Illustrative initial SLO | Measurement boundary |
|---|---|---|
| Core API availability | 99.9% per 30-day window | Eligible authenticated API requests |
| Workspace/task read latency | 95% below 300 ms | Defined server-side read endpoints |
| Ordinary write latency | 95% below 500 ms | Database-committed task/comment writes |
| Notification start time | 99% within 2 minutes | Outbox commit to first worker attempt |
| Export completion | Separately agreed percentile | Valid jobs within defined size limits |

These are design examples, not externally validated commitments. Define endpoint inclusion, client-error handling, synthetic checks, tenant-specific failures and the response when the error budget is consumed. A useful alert connects service behavior to user impact; pair global SLOs with tenant fairness views so global averages do not hide one customer's severe degradation.

## Cost and Evolution

### Build a cost model around drivers

| Cost area | Main driver | Design lever |
|---|---|---|
| API compute | Requests, CPU, memory and concurrency | Efficient handlers, bounded work and safe autoscaling |
| Database | Bytes, queries, IOPS, connections, replicas and backups | Query/index tuning, retention and pooling |
| Cache | Memory footprint and request volume | Eviction, TTL, key design |
| Queue/workers | Events, retries and processing time | Batching, idempotency, backoff and fairness |
| Object storage | File count, bytes, versions and retrieval | Lifecycle, compression and retention |
| Egress | Downloads, exports and region transfer | CDN where suitable and bounded exports |
| Search/analytics | Indexed bytes and query volume | Limit indexed fields and retention |
| Observability | Log volume, traces and metric cardinality | Sampling, structured events and retention |
| Operations | On-call, support and migrations | Automation and standard runbooks |

Cost per active tenant or active seat is useful but incomplete. A large tenant may be efficient per seat, or may generate unusually expensive exports and storage. Track workload class and tenant cohort while protecting customer data and limiting metric cardinality.

Move a tenant to a dedicated database when contractual isolation, data residency, noisy-neighbour behavior or recovery needs justify it. Add partitioning when measured query/storage patterns show a bottleneck. Split a module into a service when independent scaling, ownership or failure isolation is worth the complexity. Add regional deployment when residency, latency or disaster-recovery requirements demand it.

Every migration needs routing, consistency, cutover, backfill, verification, rollback and support plans. A database copy alone does not move caches, queues, object storage, search, exports and audit history.

## Worked Example — The Collaboration Workspace

### Selected design

The first release uses a pooled relational database with tenant-scoped rows, composite keys and foreign keys, database row policies, and a modular API with membership, workspace, project, task, file and audit modules. It uses private object storage, transactional outbox and broker for notifications/exports, tenant-aware cache/search interfaces, central telemetry and tenant-level quota/fairness controls.

This is a decision for the stated initial profile, not a universal recommendation. A regulated customer requiring dedicated infrastructure may need a silo or bridge model.

### Trace a normal request

A member opens a project task list. The server authenticates the person, confirms active membership, checks project permission and creates a request-scoped tenant context. The repository queries tasks with that tenant. Database policy provides a second boundary. The response uses cursor pagination and returns permitted fields.

If cached, the key includes tenant and project. The cache is not an authorisation source. The service verifies membership and project permission before returning the cached representation.

### Trace a write and its asynchronous effect

The API checks write permission, validates that the project belongs to the tenant, and writes the task and outbox event in one transaction. After commit, the API returns the task. A publisher sends the event to the broker. A worker validates schema and tenant context, checks tenant lifecycle, and records an idempotent delivery attempt.

If the notification provider is down, the task remains created. The worker retries under bounded policy and reports queue age and failure. The UI can show task state immediately while notification delivery is pending.

### Introduce a large tenant

An enterprise customer imports 50,000 tasks and attachments. Without controls, the import could occupy database connections, fill the queue and degrade interactive work. Limit concurrent imports per tenant, use bounded batches, separate bulk-import worker capacity from interactive notification capacity and apply tenant-aware quota accounting. Record progress and allow safe resume. Consider a dedicated database only when sustained demand or contractual isolation justifies it.

### Introduce an isolation defect

A new endpoint reads tasks by task ID only. A user who obtains another tenant's identifier may reach the endpoint. The negative test creates two tenants, creates a task in each, authenticates as tenant A and requests tenant B's task through every relevant route. The endpoint must not return it. A database policy should also prevent a query under tenant A's context from seeing tenant B's rows. Incident response must inspect caches, search, exports, logs and workers—not only the endpoint where the defect was found.

## Architecture Decision Records

An ADR captures context, constraints, options, choice, consequences and validation.

### ADR-001 — Start with pooled tenant-scoped relational storage

**Status:** Proposed for the first release.

**Context:** The product expects about 2,000 tenants and 80,000 provisioned members. Most tenants are small. The team needs efficient onboarding and manageable operations while preventing cross-tenant access and preserving an enterprise migration path.

**Decision drivers:** isolation must fail closed and be testable; initial operating complexity should remain manageable; tenant export, deletion and recovery must be designed; a large tenant must not monopolise shared capacity; future dedicated tenancy should not require rewriting every domain API.

**Options:** shared tables with tenant key and RLS; schema per tenant; database per tenant; or a hybrid model. Shared tables are efficient but increase reliance on consistent policy and tenant context. Schemas improve logical separation but complicate fleet migrations. Dedicated databases improve data and resource boundaries but raise cost and operational overhead. Hybrid matches isolation to customer needs but increases routing and lifecycle complexity.

**Decision:** Use pooled relational storage for the first release. Tenant-owned rows include tenant identifiers. Composite constraints enforce same-tenant relationships. Database policies and application authorisation provide layered isolation. Define an interface for selected tenants to move to dedicated storage.

**Consequences:** Enforce tenant context in every repository, cache, search and background job. Test negative cross-tenant cases. Treat database roles and RLS configuration as security-critical. Document tenant-level restore and deletion.

**Validation:** Cross-tenant read/write tests using the production application role; inspect RLS bypass conditions; test pooled connection context reset; load-test uneven tenant distributions; run export/restore exercise; demonstrate a staging tenant migration.

### ADR-002 — Keep the first release modular rather than splitting every domain into a service

**Status:** Proposed for the first release.

**Context:** The team is small and domain boundaries are evolving. Notifications and exports have different execution patterns from interactive requests, but separate deployments for every domain would add network and operational overhead.

**Decision:** Use a modular API deployment with explicit domain ownership. Keep asynchronous workers separate where resource profiles and retry behavior differ. Reassess service extraction when measured scaling, security or team ownership needs justify it.

**Consequences:** Enforce module boundaries in code review. Shared process failures can affect multiple modules. Worker and API capacity can scale separately. Later extraction requires stable contracts and data ownership.

**Validation:** Add module dependency checks; measure API/worker resource profiles; test queue backlog isolation; review boundaries after the first production usage period.

## Topic-Specific Visual

![Capstone: Design a Complete Multi-Tenant Product: Tenant-aware request path from identity and membership through scoped application modules, storage, asynchronous processing and operational controls.](../assets/svg/03-capstone-design-a-complete-multi-tenant-product.svg)

**Figure 22.3:** Tenant-aware architecture from request boundary to data and asynchronous work. Authenticate the user and verify membership before creating the request-scoped tenant context. Enforce that scope in application and data layers. The task write commits with an outbox event. The worker uses trusted tenant identity rather than inferring a tenant from an object name or untrusted message field. Rate limits, audit, telemetry, backup and recovery apply across the design.

## Common Mistakes and Misconceptions

### Treating a tenant identifier as proof of permission

The ID tells the application which organisation is requested. It does not prove that the caller belongs to it. Verify identity, membership and resource permission.

### Assuming unique resource IDs remove the need for tenant checks

An opaque or UUID is a locator, not an access control. A caller may obtain it through a link, log or another feature. Check tenant and permission at the resource boundary.

### Adding a tenant column but not enforcing same-tenant relationships

A task could carry tenant A while referencing a project in tenant B. Use tenant-aware foreign keys or equivalent integrity constraints and test the negative case.

### Trusting the UI to filter data

A hidden button does not protect an API. Apply permission and tenant rules on the server and, where suitable, the database.

### Forgetting caches, files and workers

A secure HTTP handler does not guarantee a safe object download, search query, queue consumer or cache. Inventory every path that can store or return tenant-owned information.

### Treating pooled storage as automatically safe or unsafe

Pooled storage can be economical and appropriately isolated, but only when boundaries are enforced and verified. Dedicated storage can strengthen separation but cannot fix weak authentication, authorisation or operational access controls.

### Designing only for an average tenant

Averages hide large customers, bulk imports and bursts. Model skew, define fair-use controls and monitor consumption by tenant cohort.

### Splitting into too many microservices

A service adds deployment, network, security, observability and consistency responsibilities. Extract only when an explicit need justifies the operational cost.

### Calling a notification provider inside the task transaction

External calls can time out after the task commits or hold database connections open. Persist task and outbox atomically, then deliver asynchronously with idempotency.

### Promising deletion without following derived copies

Primary row deletion may leave object versions, exports, backups, search documents and event payloads. Define retention and erasure across all systems.

### Treating a global SLO as proof every tenant is healthy

Healthy tenants can hide one tenant's severe degradation. Track aggregate service behavior and controlled tenant-level diagnosis without leaking sensitive content.

## Knowledge Check

### Why are authentication, authorisation and tenant isolation separate controls?

**Answer guidance:** Authentication identifies the user. Authorisation determines allowed actions. Tenant isolation restricts accessible resources within the selected context. A correctly authenticated user may belong to one tenant and attempt to access another. Verify membership and resource ownership.

### A user belongs to two tenants. Where should the active tenant role be stored?

**Answer guidance:** In the membership relationship, not as one global user role. The same person may be administrator in one tenant and viewer in another. Load the role for the verified active tenant.

### Why use a composite foreign key containing tenant ID?

**Answer guidance:** It enforces that child and parent belong to the same tenant. Application checks remain necessary, but the database rejects cross-tenant relationships.

### Is row-level security enough to secure the product?

**Answer guidance:** No. It is one layer. Table owners, superusers and bypass roles may behave differently; policies may be incomplete; caches, search, object storage and workers are outside a table policy. Test with the runtime role and protect every data path.

### Why write an outbox row with the task in one transaction?

**Answer guidance:** It records the intent to publish as part of the same durable commit as the task. A publisher can retry. Consumers still need idempotency because delivery can repeat.

### What is the biggest risk in the capacity estimate?

**Answer guidance:** The assumptions may be wrong, peak factors may hide bursts and tenant traffic can be skewed. Measure endpoint mix, query cost, concurrency, attachments and large-tenant behavior.

### Why is tenant-specific restore harder in pooled storage?

**Answer guidance:** Tenant records are interleaved and related copies exist in object storage, caches, search and asynchronous systems. Whole-database restore may roll back unrelated tenants. A tenant restore needs tested extraction or replay.

### Additional reasoning questions

1. Which requests should fail immediately when a tenant is suspended, and which background actions may finish?
2. How should the architecture change for a dedicated database and data-residency requirement?
3. What evidence would justify moving from pooled to bridge or silo isolation?
4. Which metrics reveal a noisy neighbour before other tenants complain?
5. Which data copies and event payloads must be included in deletion?

## Practical Activity — Produce the Capstone Design Pack

### Scenario

Design a collaboration workspace for 2,000 expected tenants and 80,000 provisioned members. It supports membership, workspaces, projects, tasks, comments, private attachments, notifications, audit, tenant export and lifecycle operations. Use the assumptions in this lesson as a baseline, and list every change.

### Required deliverables

1. Requirements, quality targets, user journeys, assumptions and invariants.
2. User/tenant/membership model, isolation choice and tenant-context flow.
3. Context, container/module and detailed request/data-path diagrams.
4. Tenant-aware data model, keys, relationships, constraints and access patterns.
5. API contract with at least five endpoints, authorisation, pagination, idempotency and concurrency.
6. Sequence flows for task/outbox, private file access and export or invitation.
7. Capacity estimates for average/peak traffic, read/write mix, concurrency, growth and tenant skew.
8. Threat model covering assets, trust boundaries, abuse cases, controls and residual risks.
9. Reliability plan with SLOs, queue policy, backup, restore, RPO/RTO decisions and runbooks.
10. Cost-driver model and triggers for a new isolation tier.
11. At least two ADRs on tenancy and service/module boundaries.
12. Validation plan for cross-tenant negatives, load, migration, failure injection and recovery.

### Evaluation rubric

| Dimension | Weight | Strong evidence |
|---|---:|---|
| Requirements and invariants | 10% | Clear scope, testable targets, business rules |
| Tenant identity and isolation | 20% | Verified context, membership, object checks, layered controls |
| Data/API correctness | 15% | Tenant-aware relationships, idempotency, concurrency, safe errors |
| Capacity and fairness | 10% | Reproducible calculations, uncertainty and skew controls |
| Architecture and paths | 10% | Coherent ownership and sync/async paths |
| Security and lifecycle | 15% | Data, cache, files, workers, support, export and deletion |
| Reliability and observability | 10% | SLOs, actionable signals and tested recovery |
| Trade-offs and communication | 10% | Alternatives, ADRs, residual risk and decision triggers |

A polished diagram that permits cross-tenant access cannot pass. Isolation and correctness are gating criteria, not points compensated by visual quality.

### Minimum validation checklist

- [ ] A user with no membership cannot access tenant resources.
- [ ] A tenant A user cannot read or mutate tenant B workspace, project, task, file, search result or export.
- [ ] A task cannot reference a project in another tenant.
- [ ] A pooled connection does not retain tenant context across transactions.
- [ ] RLS tests use the production-equivalent runtime role.
- [ ] Cache keys and invalidation preserve tenant scope.
- [ ] Workers reject malformed, unauthenticated or out-of-scope events.
- [ ] Duplicate delivery does not duplicate user-visible side effects.
- [ ] One large tenant cannot consume all interactive worker capacity.
- [ ] Suspension, export, deletion and restore have documented procedures.
- [ ] Dashboards support safe diagnosis without leaking content.
- [ ] Load and recovery tests use realistic tenant skew.

## Self-Assessment

Rate each statement from 1 (not yet confident) to 5 (can explain and defend independently).

| Statement | Rating |
|---|---:|
| I can distinguish identity, membership, authorisation and isolation. | |
| I can compare pooled, schema, silo and hybrid models. | |
| I can trace tenant context from HTTP to database and worker. | |
| I can model same-tenant relationships and explain RLS limits. | |
| I can estimate request load, storage and concurrency. | |
| I can explain task/outbox/worker behavior under retry and failure. | |
| I can identify risks in caches, files, search, queues and support tools. | |
| I can write SLOs, ADRs and validation steps. | |

A low score is a prompt for targeted practice, not proof of unsuitability. Rework the weakest deliverable and ask another engineer to challenge its assumptions.

## Glossary

- **ADR:** Architecture Decision Record; a durable explanation of a significant design choice.
- **Authentication:** Establishing the identity of a person or service.
- **Authorisation:** Determining whether an identity may perform an action on a resource.
- **Composite key:** A key made from two or more columns.
- **Idempotency:** Repeating an operation without creating additional unintended effects.
- **Invariant:** A condition that must remain true for the system to be correct.
- **Noisy neighbour:** A tenant whose resource consumption degrades service for other tenants.
- **Outbox:** A durable event record written in the same transaction as its business change.
- **RLS:** Row-Level Security; database policies controlling row access.
- **RPO:** Recovery Point Objective; maximum acceptable data loss measured in time.
- **RTO:** Recovery Time Objective; target time to restore service.
- **Silo model:** A tenancy design using dedicated resources for a tenant.
- **SLI:** Service-Level Indicator; a measurement of service behavior.
- **SLO:** Service-Level Objective; a target for an SLI over a defined window.
- **Tenant:** A customer organisation or isolated customer boundary.
- **Tenant context:** Trusted request-scoped identity and policy context for the active tenant.
- **Transactional outbox:** An outbox where business data and event intent commit together.

## Further Study and References

These primary references deepen the design. Vendor-specific mechanisms are examples, not mandatory technology choices.

- AWS, *SaaS Architecture Fundamentals — Tenant Isolation*: https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/tenant-isolation.html
- AWS Well-Architected Framework, *SaaS Lens — Tenant Isolation*: https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tenant-isolation.html
- AWS, *SaaS Architecture Fundamentals — Data Partitioning*: https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/data-partitioning.html
- PostgreSQL Documentation, *Row Security Policies*: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
- PostgreSQL Documentation, *SET*: https://www.postgresql.org/docs/current/sql-set.html
- OWASP Cheat Sheet Series, *Multi-Tenant Application Security Cheat Sheet*: https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html
- OpenTelemetry Documentation, *Context Propagation*: https://opentelemetry.io/docs/concepts/context-propagation/
- Google SRE Book, *Service Level Objectives*: https://sre.google/sre-book/service-level-objectives/

Verify that cited behavior matches the deployed database version, cloud service, identity provider and application role. A security feature's existence does not prove that it is enabled or configured correctly.

## Status

- Specification: converted into a learner-facing manuscript.
- Manuscript: drafted; first-pass technical/editorial review completed on 2027-01-02; status remains in-progress.
- Technical additions: explicit parameterised transaction-local set_config example; RLS predicate now uses NULLIF(current_setting(..., true), '') to fail closed for both missing and empty custom context; clarified that GUC scope is not an unforgeable credential and RLS does not replace SQL-injection prevention or application authorisation; decimal storage units made explicit.
- Diagram: revised two-column mobile-friendly SVG; XML parsing and desktop/mobile render inspection completed.
- Publication: not published.
- Remaining: independent subject-matter review, Chapter 22.4 SVG validation, exhaustive course-wide relative-link checks, repository tests/build and preview integration.
- No website integration, seed generation or deployment is claimed by this manuscript update.
