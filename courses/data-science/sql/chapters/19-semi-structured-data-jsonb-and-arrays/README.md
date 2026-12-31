# Chapter 19 — Semi-Structured Data with JSONB and Arrays

**Status:** completed — four learner-facing manuscripts and sixteen original SVG diagrams.

**Purpose:** Store, query, construct, and update semi-structured PostgreSQL data while making deliberate choices between JSONB, typed arrays, and relational tables.

## Learning Outcomes

Learners can explain json versus jsonb, distinguish SQL NULL from JSON null and missing keys, extract and filter JSONB values, expand nested arrays into rows, use JSONPath and suitable indexes, construct and update JSON documents, and decide when a relational child table is stronger than an array.

## Lesson Index

| Lesson | Title | Manuscript |
|---|---|---|
| 1 | JSON and JSONB: Choosing a Storage Type | [Read lesson](lessons/01-json-and-jsonb-choosing-a-storage-type.md) |
| 2 | Extracting and Filtering JSON Fields | [Read lesson](lessons/02-extracting-and-filtering-json-fields.md) |
| 3 | Building and Updating JSON Documents | [Read lesson](lessons/03-building-and-updating-json-documents.md) |
| 4 | PostgreSQL Arrays and the Relational Trade-Off | [Read lesson](lessons/04-postgresql-arrays-and-the-relational-trade-off.md) |

## Visual Asset Index

- [01 — JSON versus JSONB storage](assets/01-json-vs-jsonb-storage.svg)
- [02 — Hybrid relational/document model](assets/02-hybrid-relational-document-model.svg)
- [03 — SQL NULL, JSON null, and missing key](assets/03-sql-null-json-null-missing-key.svg)
- [04 — JSONB type validation](assets/04-jsonb-type-check.svg)
- [05 — JSON extraction operators](assets/05-json-extraction-operators.svg)
- [06 — JSONB key existence](assets/06-jsonb-key-existence.svg)
- [07 — JSONB containment](assets/07-jsonb-containment.svg)
- [08 — Expand JSON arrays with LATERAL](assets/08-expand-json-array-lateral.svg)
- [09 — JSONPath filtering](assets/09-jsonpath-filtering.svg)
- [10 — GIN index for JSONB](assets/10-gin-index-jsonb.svg)
- [11 — Build JSON objects and arrays](assets/11-build-json-object-array.svg)
- [12 — Aggregate relational rows into JSONB](assets/12-jsonb-aggregate-relational.svg)
- [13 — Update a JSONB path](assets/13-jsonb-set-path-update.svg)
- [14 — JSONB shallow merge and delete](assets/14-jsonb-shallow-merge-delete.svg)
- [15 — PostgreSQL array operations](assets/15-postgresql-array-operations.svg)
- [16 — Array versus child table](assets/16-array-or-child-table-decision.svg)

## Practical Lab

Build a webhook-event table with stable relational columns and a JSONB payload. Query nested fields, distinguish missing properties from explicit JSON null, expand a JSON array using LATERAL, and add an index for a representative filter. Construct an API response from relational order and line tables. Finally, model user skills once as an array and once as a junction table, then compare integrity guarantees and query complexity.

## Design Principle

Use relational columns for identity, relationships, constraints, and stable high-value attributes. Use JSONB for variable nested documents. Use typed arrays for compact homogeneous values that do not require independent identity or foreign keys. A valid JSON document is not automatically a good relational model.

## Dependencies

Chapters 7 and 14 — constraints, data types, expressions, and built-in functions.

## References

- [PostgreSQL — JSON Types](https://www.postgresql.org/docs/current/datatype-json.html)
- [PostgreSQL — JSON Functions and Operators](https://www.postgresql.org/docs/current/functions-json.html)
- [PostgreSQL — Arrays](https://www.postgresql.org/docs/current/arrays.html)
- [PostgreSQL — Array Functions and Operators](https://www.postgresql.org/docs/current/functions-array.html)
- [PostgreSQL — GIN Indexes](https://www.postgresql.org/docs/current/gin.html)
