---
lesson_id: SYSTEM-DESIGN-CH05-L03
title: "Pagination, Filtering, Versioning and Contract Evolution"
chapter_id: SYSTEM-DESIGN-CH05
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 40
order: 3
tags: "system-design,api,pagination,compatibility"
---

# Pagination, Filtering, Versioning and Contract Evolution

## Lesson Summary

Collection endpoints can become expensive and unreliable when they return everything or when their ordering changes between requests. This lesson designs bounded list APIs and a safe evolution path for clients that upgrade at different times.

## Why This Lesson Matters

A mobile application may remain installed for months. A partner may deploy only quarterly. Meanwhile, the service continues to add data and features. API design must assume that clients do not all move in lockstep. Pagination and compatibility are operational requirements, not optional polish.

## Prerequisites

- Chapter 2: URI query parameters and HTTP requests.
- Chapter 3: workload size and user journeys.
- Lesson 5.1: collection and item resources.
- Lesson 5.2: status codes and error responses.

## Learning Objectives

By the end, you should be able to:
- compare offset and cursor pagination;
- explain why stable ordering is essential;
- design continuation tokens and bounded page sizes;
- specify filters and sorting without allowing unbounded queries;
- distinguish additive compatible changes from breaking changes;
- plan deprecation and migration with evidence.

## Why Collections Need Boundaries

Imagine a project with 2 million tasks. Returning every task in one response creates large payloads, long query times, high memory use and poor mobile performance. It also makes a caller's failure expensive: a single retry may transfer the same huge response again.

A list contract should define:
- default page size and maximum page size;
- stable ordering and tie-breaker;
- continuation mechanism;
- supported filters and sort fields;
- behavior when no results exist;
- whether totals are exact, approximate or omitted;
- how a caller detects the end of the collection.

A reasonable request might be:

```http
GET /v1/tasks?projectId=prj_7&status=open&pageSize=50
```

The server should enforce a maximum even if the client asks for 100,000 records. A limit protects both service and client.

## Offset Pagination

Offset pagination uses a starting position and a page size:

```http
GET /v1/tasks?limit=50&offset=100
```

It is easy to understand and useful for small, relatively stable collections. The server skips the first 100 matching records and returns the next 50.

Its weakness appears when the collection changes between page requests. Suppose the first page returns items 1–50. A new item is inserted at the beginning. The second request with offset 50 may return item 50 again. Deletions can cause records to be skipped. Large offsets can also become expensive because the database may still need to walk past many rows.

Offset pagination is not inherently wrong. It is a trade-off. It can be suitable for administrative tables with stable datasets and modest sizes, especially when page numbers are a product requirement.

## Cursor Pagination and Stable Ordering

Cursor pagination continues from a position in an ordered result set rather than counting from the beginning. A response might contain:

```json
{
  "items": [
    {"id":"task_82","createdAt":"2027-01-01T10:00:00Z"},
    {"id":"task_81","createdAt":"2027-01-01T09:59:00Z"}
  ],
  "nextPageToken": "opaque-token-value"
}
```

The client sends the token back:

```http
GET /v1/tasks?projectId=prj_7&pageSize=50&pageToken=opaque-token-value
```

The token represents continuation state. It may encode a sort key and unique tie-breaker, or reference server-side state. Treat it as opaque: clients should not parse or construct it. It is not an authorization credential. The server must still authenticate and authorize every page request.

Ordering must be deterministic. Sorting only by `createdAt` is insufficient if multiple tasks share the same timestamp. Add a unique tie-breaker such as task ID. For descending order, a conceptual cursor predicate could be:

`createdAt < lastCreatedAt OR (createdAt = lastCreatedAt AND id < lastId)`

The exact query depends on database and sort direction. The important property is that each record has a deterministic position.

Cursor pagination reduces some offset anomalies, but it does not automatically provide a frozen snapshot. New records may appear or disappear depending on the cursor rule and consistency model. If the product needs a snapshot, define that explicitly; do not imply it merely because a cursor exists.

## Filters, Sorting and Page-Size Limits

Expose filters that map to supported, indexed or otherwise controlled query patterns. For example:
- `status=open`
- `assigneeId=user_12`
- `createdAfter=2026-12-01T00:00:00Z`

Validate filter values, combine them with authorization scope, and define how multiple filters interact. Do not let a caller filter across projects they cannot access. Allow-list sort fields such as `createdAt` and `priority`; do not concatenate arbitrary user input into SQL. A page-size limit protects memory, response size and query cost. The maximum should be selected from measured workload and client needs, not copied blindly.

Avoid expensive exact totals if they require scanning a huge collection on every request. If the product needs counts, consider cached, approximate or separately requested totals and document their freshness.

## Versioning and Compatibility

A change is compatible when existing clients can continue to behave correctly without modification. Adding an optional response field is often compatible if clients ignore unknown fields. Removing a field, changing its type, changing meaning, tightening validation or changing ordering can break consumers.

Request compatibility needs care too. If a server begins requiring a field that older clients do not send, an apparently small change can break every old app version. Unknown request fields should have documented behavior. Clients should be tolerant of additive response fields where practical, while servers should validate requests deliberately.

Versioning strategies include:
- **URI major version:** `/v1/tasks`, `/v2/tasks`. Easy to see and route, but may duplicate API surfaces.
- **Header or media-type versioning:** keeps the resource URI stable but can be less visible and harder to test manually.
- **No new major version for compatible evolution:** add optional fields or new operations while preserving existing behavior.

Version numbers should express compatibility boundaries, not every deployment. A service release number and an API contract version solve different problems.

## Deprecation Is a Process

A responsible deprecation plan identifies affected clients, communicates the change, offers a migration path, measures usage, sets a support window and removes the old contract only after agreed criteria are met. Useful signals include requests by client version, API key or integration identity, error rate and migration completion. Avoid collecting more personal data than needed for this operational purpose.

A migration sequence:
1. Announce the new contract and explain the change.
2. Publish examples and migration guidance.
3. Add the new behavior while preserving old behavior.
4. Instrument old-version usage and client failures.
5. Contact remaining high-volume consumers.
6. Set a clear retirement date and support policy.
7. Remove the old surface after usage and risk criteria are satisfied.

## Worked Example: A Feed With New Posts Arriving

A task feed is sorted by `createdAt DESC, id DESC`. The first request returns 50 records and a continuation token holding the last record's sort position. While the user reads, new tasks arrive. The next page uses the previous cursor, so it continues after the last seen position rather than skipping 50 rows from a now-shifted list.

This avoids the common duplicate caused by inserting a new item before an offset. It still does not promise a historical snapshot: a task can be deleted or updated while the user pages. If snapshot consistency is a requirement, add a snapshot boundary or query version and state its cost.

## Practical Activity

Plan a feed contract and an API field migration. Define default/max page size, sort order, cursor semantics, filters, empty response, and how the caller knows there is no next page. Then add an optional `priorityLabel` response field and later propose a breaking change to rename `status`. Explain which change is compatible and how you would migrate clients for the breaking one.

**Expected artefact:** a paginated response example and a short deprecation plan.

## Common Mistakes and Misconceptions

- **Returning an unbounded collection:** causes payload and resource growth. Enforce server-side limits.
- **Sorting on a non-unique field:** can duplicate or skip records across pages. Add a unique tie-breaker.
- **Treating a cursor as authorization:** tokens do not replace identity and access checks.
- **Assuming cursor pagination freezes the dataset:** cursor continuation and snapshot isolation are different guarantees.
- **Removing a field immediately:** old clients may still depend on it. Measure usage and offer a migration window.
- **Versioning every release:** creates needless parallel APIs. Version breaking contract changes, not ordinary deployments.

## Knowledge Check

1. Why can an insert at the start of a list cause an offset page to repeat a record?
2. Why should cursor tokens be opaque?
3. What property does a unique tie-breaker add to ordering?
4. Is adding an optional response field always safe?
5. What evidence should be gathered before retiring an API version?

**Answer guidance:** Offset positions shift as rows are inserted or deleted. Opaque tokens let the server change cursor representation. A unique tie-breaker makes ordering deterministic. Optional response additions are usually compatible only if consumers tolerate unknown fields and the field does not change existing semantics. Deprecation should use client-usage and failure telemetry, consumer communication and a migration window.

## Assessment and Expected Learning Outcome

You should be able to choose pagination based on workload and user experience, design deterministic continuation, constrain filters and page sizes, and explain how an API can evolve without surprising existing clients.

## Glossary

- **Pagination:** Dividing a collection into bounded result sets.
- **Offset:** A count of matching records to skip before returning a page.
- **Cursor:** A continuation position in an ordered result set.
- **Continuation token:** An opaque value used to request the next page.
- **Stable ordering:** Deterministic ordering with a tie-breaker.
- **Backward compatibility:** New server behavior remains usable by existing clients.
- **Deprecation:** Formal notice and migration period before removing a contract.

## Further Reading

- Google API Design Guide — pagination: https://cloud.google.com/apis/design
- Google AIP-185 — API Versioning: https://google.aip.dev/185
- OpenAPI Specification: https://spec.openapis.org/oas/latest.html

## Topic-Specific Visual

![Pagination, Filtering, Versioning and Contract Evolution: stable cursor pages and additive change move clients through a compatibility migration.](../assets/svg/03-pagination-filtering-versioning-and-contract-evolution.svg)

**Figure 5.3:** Stable continuation and deliberate contract evolution protect clients from moving data and breaking changes.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
