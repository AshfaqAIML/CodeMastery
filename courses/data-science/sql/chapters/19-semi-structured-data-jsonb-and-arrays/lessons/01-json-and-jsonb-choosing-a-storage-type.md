---
lesson_id: SQL-CH19-L01
chapter_id: SQL-CH19
course_id: SQL
title: "JSON and JSONB: Choosing a Storage Type"
status: completed
difficulty: intermediate
estimated_minutes: 100
order: 1
tags: [sql, postgresql, json, jsonb, data-modelling]
---

# JSON and JSONB: Choosing a Storage Type

![01 json vs jsonb storage](../assets/01-json-vs-jsonb-storage.svg)

![02 hybrid relational document model](../assets/02-hybrid-relational-document-model.svg)

![03 sql null json null missing key](../assets/03-sql-null-json-null-missing-key.svg)

![04 jsonb type check](../assets/04-jsonb-type-check.svg)

## Why This Lesson Matters

Applications often receive data whose shape varies between records. A delivery provider may return different tracking fields for different carriers. An event payload may include optional attributes. A product catalogue may contain category-specific properties. PostgreSQL supports JSON so these documents can be stored and queried alongside relational data.

The important design question is not simply whether JSON is supported. It is which information should remain relational, which information belongs in a document, and whether the application needs to preserve the original JSON text or query the document efficiently. PostgreSQL provides two main types: json and jsonb. They both validate JSON input, but they store it differently and have different operational properties.

This lesson develops a practical decision framework. JSONB is often the better default for queryable document data, but a JSON column or ordinary relational columns may be more appropriate in other cases.

## Learning Objectives

By the end, you should be able to:

- Explain the storage difference between json and jsonb.
- Identify why jsonb is generally better for repeated querying.
- Recognise when preserving original JSON text matters.
- Distinguish JSON null, SQL NULL, missing keys, and text values.
- Design a hybrid relational/document table.
- Explain why frequently queried or constrained attributes may belong in ordinary columns.
- Avoid using JSON as an excuse to remove useful relational structure.

## JSON and JSONB at a Glance

The json type stores an exact copy of the input text supplied to PostgreSQL. The jsonb type stores a decomposed binary representation. JSONB therefore requires some additional input processing, but it avoids reparsing the original text for every operation and supports indexing. JSONB does not preserve insignificant whitespace, object key order, or duplicate object keys in the same way as the original input text.

| Characteristic | json | jsonb |
|---|---|---|
| Stored representation | Original JSON text | Decomposed binary representation |
| Input conversion | Preserves supplied text | Parses and converts on input |
| Object key order | Preserved in text | Not preserved as an ordering contract |
| Duplicate object keys | Text representation retains them | Only the last value for a duplicate key is retained |
| Query operators | Extraction operators | Extraction plus containment, existence, and JSONPath operators |
| Indexing | No native JSON document GIN indexing | GIN indexes supported |
| Common use | Preserve received JSON text | Query and index JSON documents |

For most application workloads that repeatedly inspect document fields, jsonb is the practical choice. If exact lexical preservation is a requirement—for example, retaining the exact payload as received for an audit or signature workflow—store the original bytes or text separately. A json column is not a substitute for a complete evidence-retention strategy if encoding, transport headers, or byte-level identity matter.

## Create a Hybrid Table

Suppose an application stores webhook deliveries. The event ID, provider, and received timestamp are stable attributes that benefit from ordinary columns. The provider-specific payload can vary, so it is stored as jsonb.

~~~sql
CREATE TEMP TABLE webhook_event (
    event_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    provider text NOT NULL,
    received_at timestamptz NOT NULL DEFAULT now(),
    payload jsonb NOT NULL
);

INSERT INTO webhook_event (provider, payload) VALUES
('parcel_a', '{"tracking_id":"PA-100","status":"shipped","weight_kg":2.4}'),
('parcel_b', '{"tracking_id":"PB-200","status":"in_transit","estimated_delivery":"2026-12-31"}'),
('parcel_a', '{"tracking_id":"PA-101","status":"delivered","signature_required":false}');
~~~

The table makes several deliberate choices. event_id is the row identity. provider is a relational attribute that can be constrained, indexed, grouped, and joined easily. received_at supports operational reporting. payload contains the variable document.

A common mistake is to put provider and received_at inside the JSON document and then repeatedly extract them. That makes common filters harder to express and makes constraints less direct. A hybrid design keeps stable, frequently used attributes relational and uses JSONB for the variable remainder.

## JSON Validity and SQL Constraints

Both json and jsonb reject invalid JSON syntax. A JSON object uses quoted property names and valid JSON values. It does not permit SQL expressions, comments, or trailing commas.

A NOT NULL constraint on payload ensures that the SQL column is not NULL. It does not guarantee that the document is an object rather than a scalar or array. If the application expects an object, make that rule explicit.

~~~sql
CREATE TEMP TABLE api_record (
    record_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    document jsonb NOT NULL CHECK (jsonb_typeof(document) = 'object')
);
~~~

A CHECK constraint can enforce basic document shape. It is not a replacement for comprehensive schema validation. If the application requires a mandatory string field, a numeric range, and cross-field conditions, decide whether those rules belong in relational columns, constraints, application validation, or a controlled database function. Critical invariants should not depend on every client remembering to validate them.

## Missing Keys, JSON Null, and SQL NULL

These values are not interchangeable:

- A missing key means the document has no property with that name.
- JSON null means the property exists and its JSON value is null.
- SQL NULL means the SQL column or SQL expression has no value.
- The text value "null" is a JSON string containing four characters.

For example:

~~~sql
SELECT
  '{"status":"ready"}'::jsonb ? 'status' AS has_status,
  '{"status":null}'::jsonb ? 'status' AS has_null_status,
  '{"status":null}'::jsonb -> 'status' AS json_value,
  '{"status":null}'::jsonb ->> 'status' AS text_value,
  NULL::jsonb AS sql_null;
~~~

The existence operator can distinguish a present key whose value is JSON null from a missing key. Extraction operators return SQL NULL when the requested path does not match the document structure. This behaviour is convenient for variable documents, but it means a query must not assume that every row has the same fields.

## When Relational Modelling Is Better

Use ordinary columns when an attribute is central to the application's data model. Good candidates include:
- Primary and foreign keys.
- Attributes used in joins and referential integrity.
- Values that require uniqueness or range constraints.
- High-volume filters and sorts with predictable access patterns.
- Fields that are mandatory and stable across records.

Use JSONB for optional, provider-specific, nested, or evolving attributes when the document is naturally consumed as a unit. If a JSON array contains a large number of independently addressable child entities, a child table may be a better model. If multiple records need to reference the same entity, use a foreign key rather than copying its details into JSON.

## A Decision Checklist

Before choosing JSONB, ask:
1. Does the shape genuinely vary between records?
2. Is the document received or exchanged as a natural unit?
3. Which attributes are queried frequently?
4. Which values need foreign keys, uniqueness, or strong constraints?
5. Will a document update usually replace the whole object or only one field?
6. Does the application need to preserve original input text?
7. Can the expected query workload be supported by appropriate indexes?

The answer is often hybrid. A relational envelope with a JSONB payload gives a clear identity and stable query surface while preserving flexibility where it is justified.

## Common Mistakes

- **Choosing JSONB for every column.** This weakens types, constraints, and joins without providing useful flexibility.
- **Assuming JSONB preserves the original text.** It does not preserve whitespace, key order, or duplicate keys as original text.
- **Confusing missing keys with JSON null.** Use existence checks when presence matters.
- **Putting foreign-key relationships inside documents.** Referential integrity becomes harder to enforce.
- **Using a document field as an unindexed hot filter.** Measure query plans and add a suitable index or promote the field to a relational column.
- **Treating a CHECK constraint as full schema validation.** Enforce the actual invariants required by the application.

## Practice Exercises

1. Create a table with a relational event type and a JSONB payload.
2. Add a CHECK constraint requiring the document to be an object.
3. Explain when json is preferable to jsonb.
4. Describe the difference between a missing key and a key whose value is JSON null.
5. Identify three attributes from a customer-order system that should probably remain relational.

## Worked Answers

1. Use a text event_type column and a jsonb NOT NULL payload.
2. Add CHECK (jsonb_typeof(payload) = 'object').
3. Use json when retaining the supplied JSON text representation is important and repeated document querying/indexing is not the primary workload.
4. The existence operator returns true for a present key even if its value is JSON null; a missing key is absent.
5. Typical candidates are customer_id, order_id, and order_total because they need joins, constraints, and reliable numeric semantics.

## Summary

PostgreSQL json stores the original JSON text, while jsonb stores a decomposed representation suited to repeated processing and indexing. JSONB is a strong default for queryable documents, but relational columns remain better for stable identifiers, joins, constraints, and common filters. The strongest design is often hybrid: a relational structure for core facts and JSONB for genuinely variable attributes.

## Key Terminology

- **JSON:** A text-oriented PostgreSQL type that stores valid JSON input text.
- **JSONB:** A decomposed binary representation of JSON values.
- **Document:** A JSON object or value stored as one logical payload.
- **Hybrid model:** Relational columns combined with a document column.
- **SQL NULL:** Absence of a SQL value.
- **JSON null:** A JSON value representing null inside a document.

## Knowledge Check

1. Which type supports GIN indexing for document queries?
2. Does jsonb preserve input key order as a contract?
3. Is a missing key the same as JSON null?
4. Why keep foreign keys relational?
5. What does CHECK (jsonb_typeof(payload) = 'object') enforce?

**Answers:** 1. jsonb. 2. No. 3. No. 4. To retain declarative referential integrity. 5. It restricts the stored JSONB top-level value to an object.

## Further Reading

- PostgreSQL: JSON Types.
- PostgreSQL: JSON Functions and Operators.
- PostgreSQL: Constraints.
