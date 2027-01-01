---
lesson_id: SYSTEM-DESIGN-CH05-L01
title: "Resources, Endpoints and API Boundaries"
chapter_id: SYSTEM-DESIGN-CH05
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 40
order: 1
tags: "system-design,api,contracts,backend"
---

# Resources, Endpoints and API Boundaries

## Lesson Summary

An API is a boundary through which one software component asks another to perform work or provide information. A good contract makes that boundary understandable without requiring the caller to know the server's internal classes, database tables or deployment topology. This lesson turns a team-task product into a small, consistent HTTP API.

## Why This Lesson Matters

The API is a promise to clients. Mobile apps, browser applications, partner integrations and other services may depend on it for years. If the contract leaks implementation details or behaves inconsistently, every client inherits that complexity. A stable interface lets the server change its internals while callers continue to work.

## Prerequisites

- Chapter 2: request/response lifecycle, URI, HTTP request and response.
- Chapter 3: functional requirements, user workflows and business rules.
- Chapter 4: request volume and latency as constraints on interface design.

## Learning Objectives

By the end, you should be able to:
- identify resources from business concepts and name collection and item paths;
- distinguish collection operations from item operations;
- specify request fields, response fields, validation and authorization expectations;
- explain what belongs inside and outside an API boundary;
- write a small contract that a client and server team can implement independently.

## Resource Thinking: Model the Business, Not the Database

A resource is a concept the API exposes and identifies. In a task-management product, useful resources might be users, projects and tasks. The resource is not necessarily a database row. It is a stable business-facing representation with a lifecycle and rules.

A path such as `/tasks` names a collection. A path such as `/tasks/task_82` identifies one task. Prefer nouns over action names: `GET /getAllTasks` mixes the operation into the path, while `GET /tasks` lets the HTTP method express retrieval. Nested paths can express a meaningful relationship, for example `/projects/prj_7/tasks`, but excessive nesting can make resources difficult to address independently.

A practical path design:

| Intent | Method and path | Meaning |
|---|---|---|
| List tasks | `GET /v1/tasks` | Retrieve a bounded task collection |
| Read one task | `GET /v1/tasks/{taskId}` | Retrieve a specific task |
| Create task | `POST /v1/tasks` | Ask the service to create a task |
| Replace task | `PUT /v1/tasks/{taskId}` | Replace the task representation |
| Partially update | `PATCH /v1/tasks/{taskId}` | Apply a defined partial change |
| Delete task | `DELETE /v1/tasks/{taskId}` | Remove or deactivate the task according to the contract |

The table is a design proposal, not a claim that every API must use precisely these paths. The important point is consistency and explicit semantics.

## Collection and Item Operations

A collection endpoint addresses a group; an item endpoint addresses one member. Collection reads must be bounded. A collection create operation commonly accepts a representation and returns the created resource or a reference to it. An item read should return one resource or a clear not-found response. Item updates must define whether omitted fields are preserved, cleared or rejected. Deletion must specify whether the resource disappears immediately, is soft-deleted, or enters a retention workflow.

Avoid ambiguous behavior. If `PATCH /tasks/task_82` receives only `{"completed":true}`, the contract should say whether other fields remain unchanged. If a caller sends an unknown field, decide whether validation rejects it or ignores it. Silent acceptance can conceal client bugs.

## Request and Response Schemas

A schema defines the shape and meaning of data crossing the boundary. It should specify:
- field name, type, required/optional status and meaning;
- constraints such as maximum length, allowed values and numeric range;
- nullability and default behavior;
- identifiers, timestamps and units;
- response status and body for success and failure;
- authorization requirements and sensitive-field handling.

Example create request:

```json
{
  "projectId": "prj_7",
  "title": "Prepare release checklist",
  "description": "Review the deployment plan",
  "dueAt": "2027-01-15T12:00:00Z"
}
```

Example response:

```json
{
  "id": "task_82",
  "projectId": "prj_7",
  "title": "Prepare release checklist",
  "description": "Review the deployment plan",
  "status": "open",
  "dueAt": "2027-01-15T12:00:00Z",
  "createdAt": "2027-01-01T02:30:00Z"
}
```

The server, not the client, assigns the authoritative task ID and creation timestamp. The response may contain fields the client did not send, such as computed status or ownership metadata. Do not return internal database IDs, password hashes, internal risk scores or fields that callers have no reason to see.

Use a consistent timestamp format and timezone convention. ISO 8601 timestamps with an explicit UTC offset or `Z` avoid ambiguous local times. For money, define currency and precision rather than relying on an unqualified floating-point number. For large integer identifiers or counters, consider JSON number precision in JavaScript clients.

## The API Boundary: A Promise, Not a Database Mirror

The API boundary translates client intent into domain operations. The client should not need to know whether the server uses PostgreSQL, a document database, a queue or several internal services. It should not depend on table names or internal service URLs.

A useful boundary has four layers:
1. **Caller contract:** paths, methods, schemas, status codes and authentication expectations.
2. **Validation and policy:** shape checks, permissions, rate limits and business-rule checks.
3. **Domain operation:** create a task, verify project membership, update state.
4. **Implementation:** persistence, cache, events and internal service calls.

The boundary is where trust changes. Treat every client-supplied field as untrusted. Authentication answers who the caller is; authorization answers what that caller may do. A valid task ID is not proof that the caller may read the task.

## Worked Example: A Team Task API

Assume a team application supports creating tasks inside projects, listing a user's accessible tasks, updating status and deleting tasks. We choose these operations:

- `POST /v1/tasks` creates a task after checking project membership.
- `GET /v1/tasks?projectId=prj_7` lists only tasks visible to the authenticated caller.
- `GET /v1/tasks/task_82` returns one task if the caller has access.
- `PATCH /v1/tasks/task_82` updates explicitly supplied mutable fields.
- `DELETE /v1/tasks/task_82` archives the task according to retention policy.

The request body must not contain a trusted `createdBy` field. The server derives the actor from the authenticated identity. A client may request an assignee, but the server must check that the assignee belongs to the project. This is a concrete example of keeping authority at the boundary.

A counterexample is exposing `POST /database/tasks/insert` with raw table columns. It couples clients to storage layout and invites callers to set internal fields. A schema migration could then become a public breaking change.

## OpenAPI as a Contract Artifact

OpenAPI is a language-independent description format for HTTP APIs. An OpenAPI document can describe paths, operations, parameters, request bodies, response schemas and security schemes. Tooling can use it to generate documentation, client code, server stubs and contract tests. It does not implement authorization or guarantee that a running service matches its description; the team must test conformance.

A design-first workflow is useful: agree on the contract, review examples with client developers, validate the description, then implement both sides. Treat the specification as a maintained artifact, not a screenshot of the code.

## Practical Activity

Write a compact contract for create, list, read, update and delete task operations. Include:
- method and path;
- authentication and project-membership rule;
- request and response JSON examples;
- required fields and validation constraints;
- success and error outcomes;
- one field that must never be accepted from the client.

**Expected artefact:** an API contract table plus request/response examples. Review it by asking whether a mobile client could implement against it without inspecting server code.

## Common Mistakes and Misconceptions

- **Exposing internal fields:** tempting because the database model already exists. It leaks implementation details and creates accidental public dependencies. Define a public representation instead.
- **Combining unrelated capabilities:** a single endpoint that creates a task, sends email and changes billing makes partial failure and retries hard to reason about. Keep the contract focused and model distinct resources or explicit commands.
- **Treating authentication as authorization:** a logged-in user may still lack access to a project. Check ownership and membership for every protected operation.
- **Returning unbounded collections:** a convenient first implementation can overload storage and network later. Add pagination and limits in the contract.
- **Leaving omission and null undefined:** clients cannot know whether a field should be retained, cleared or defaulted. Document each behavior.

## Knowledge Check

1. What makes an endpoint stable when the database schema changes?
2. What is the difference between a collection path and an item path?
3. Why should the server derive `createdBy` from the authenticated identity?
4. What must an API contract say about an optional field that is explicitly set to `null`?

**Answer guidance:** Stability comes from exposing business concepts rather than internal storage. Collections address groups; item paths address one identified member. The server derives the actor because client input is untrusted. Null and omission must have documented, distinct or explicitly equivalent meanings.

## Assessment and Expected Learning Outcome

You should be able to review a proposed API and identify unclear resource names, leaked internal fields, missing validation, missing authorization and unbounded operations. A good contract is specific enough to implement and restrained enough to preserve implementation freedom.

## Glossary

- **API:** A defined interface through which software components interact.
- **Resource:** A business-facing entity or collection identified by a URI.
- **Endpoint:** A network address and operation exposed by an API.
- **Schema:** A description of allowed data structure and constraints.
- **Contract:** The agreed request, response, behavior and compatibility rules.
- **Authentication:** Establishing the identity of a caller.
- **Authorization:** Deciding what an identified caller may do.
- **OpenAPI:** A standard description format for HTTP APIs.

## Further Reading

- OpenAPI Specification: https://spec.openapis.org/oas/latest.html
- Google Cloud API Design Guide: https://cloud.google.com/apis/design
- RFC 9110 — HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110.html

## Topic-Specific Visual

![Resources, Endpoints and API Boundaries: contract boundary separates client-facing resources and schemas from internal domain and storage implementation.](../assets/svg/01-resources-endpoints-and-api-boundaries.svg)

**Figure 5.1:** A stable public contract shields callers from internal implementation changes.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
