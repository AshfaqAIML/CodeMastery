---
lesson_id: SQL-CH19-L02
chapter_id: SQL-CH19
course_id: SQL
title: "Extracting and Filtering JSON Fields"
status: completed
difficulty: intermediate
estimated_minutes: 110
order: 2
tags: [sql, postgresql, jsonb, operators, jsonpath]
---

# Extracting and Filtering JSON Fields

![05 json extraction operators](../assets/05-json-extraction-operators.svg)

![06 jsonb key existence](../assets/06-jsonb-key-existence.svg)

![07 jsonb containment](../assets/07-jsonb-containment.svg)

![08 expand json array lateral](../assets/08-expand-json-array-lateral.svg)

![09 jsonpath filtering](../assets/09-jsonpath-filtering.svg)

![10 gin index jsonb](../assets/10-gin-index-jsonb.svg)

## Why This Lesson Matters

Storing a JSONB document is only useful when you can retrieve the values that matter. PostgreSQL provides extraction operators, existence and containment tests, functions that expand arrays and objects into rows, and SQL/JSON path expressions. These tools allow relational queries to combine document fields with ordinary columns.

The central skill is choosing the correct operation for the question. Do you need a nested object, a scalar as text, a key-presence test, a containment condition, or a set of rows generated from a JSON array? Confusing these operations can lead to incorrect comparisons, missing rows, or inefficient filters.

This lesson uses a support-ticket payload with optional customer and metadata fields.

## Learning Objectives

- Extract JSON objects and scalar text values.
- Navigate nested paths with arrow and path operators.
- Filter with key-existence and containment operators.
- Expand JSON arrays into relational rows.
- Use JSONPath for more expressive document predicates.
- Handle absent keys and unexpected structures safely.
- Choose predicates that can use an appropriate GIN index.

## Sample Data

~~~sql
CREATE TEMP TABLE support_ticket (
    ticket_id integer PRIMARY KEY,
    customer_name text NOT NULL,
    details jsonb NOT NULL
);

INSERT INTO support_ticket VALUES
(1, 'Amina', '{"priority":"high","channel":"email","device":{"type":"mobile","os":"Android"},"tags":["billing","urgent"]}'),
(2, 'Bilal', '{"priority":"low","channel":"web","device":{"type":"desktop","os":"Linux"},"tags":["account"]}'),
(3, 'Sara', '{"channel":"email","device":{"type":"mobile","os":"iOS"},"tags":["technical","urgent"]}'),
(4, 'Hamza', '{"priority":null,"channel":"phone","tags":[]}');
~~~

Notice that ticket 3 has no priority key, while ticket 4 has a priority key whose JSON value is null. The query must account for that difference if the business rule cares about field presence.

## The Arrow Operators

The -> operator returns JSON or JSONB. The ->> operator returns text. Use -> when you want to continue navigating a nested document or compare a JSON value as JSON. Use ->> when you want a scalar text value for display or text comparison.

~~~sql
SELECT
  ticket_id,
  details -> 'device' AS device_document,
  details -> 'priority' AS priority_json,
  details ->> 'priority' AS priority_text
FROM support_ticket
ORDER BY ticket_id;
~~~

The device column returns a JSON object. priority_json retains JSON type, while priority_text returns text. Both a missing priority and a JSON null extraction can appear as SQL NULL through ->>; use the existence operator to distinguish them.

Nested extraction can chain operators:

~~~sql
SELECT ticket_id,
       details -> 'device' ->> 'os' AS operating_system
FROM support_ticket
WHERE details -> 'device' ->> 'type' = 'mobile';
~~~

For a path with several steps, #> returns JSONB and #>> returns text:

~~~sql
SELECT details #>> '{device,os}' AS operating_system
FROM support_ticket;
~~~

JSON array indexes are zero-based. A JSON document's first array element is at index 0, unlike PostgreSQL arrays whose default lower bound is commonly 1. Do not mix those indexing conventions.

## Key Existence

The ? operator checks whether a top-level object key exists. For a JSON array, it can also test whether a string element exists at the top level.

~~~sql
SELECT ticket_id
FROM support_ticket
WHERE details ? 'priority';
~~~

This returns tickets 1, 2, and 4. It includes ticket 4 because the key is present even though its value is JSON null. To find rows with a non-null JSON value, combine existence with a value test:

~~~sql
SELECT ticket_id
FROM support_ticket
WHERE details ? 'priority'
  AND details -> 'priority' <> 'null'::jsonb;
~~~

For several candidate keys, ?| means any supplied key exists, while ?& means all supplied keys exist.

~~~sql
SELECT ticket_id
FROM support_ticket
WHERE details ?| ARRAY['priority', 'channel'];
~~~

These operators test top-level keys. They do not search every nested object recursively.

## Containment

The @> operator asks whether the left JSONB value contains the right JSONB structure. It is useful for matching known key/value fragments.

~~~sql
SELECT ticket_id
FROM support_ticket
WHERE details @> '{"priority":"high"}'::jsonb;
~~~

Nested containment can match a nested object:

~~~sql
SELECT ticket_id
FROM support_ticket
WHERE details @> '{"device":{"type":"mobile"}}'::jsonb;
~~~

Array containment can find a document whose tags include a value:

~~~sql
SELECT ticket_id
FROM support_ticket
WHERE details @> '{"tags":["urgent"]}'::jsonb;
~~~

Containment is structural. It does not mean arbitrary substring matching. If the question is “does the channel text contain the letters ema?”, extract the text and use a text predicate. Use containment when the desired JSON fragment is known.

## Expanding JSON Arrays

A document array can be converted into rows with jsonb_array_elements or jsonb_array_elements_text. This is useful when tags or line items need to be joined, filtered, or aggregated.

~~~sql
SELECT t.ticket_id, tag.value AS tag
FROM support_ticket AS t
CROSS JOIN LATERAL jsonb_array_elements_text(t.details -> 'tags') AS tag(value)
ORDER BY t.ticket_id, tag.value;
~~~

CROSS JOIN LATERAL evaluates the set-returning function for each ticket. Tickets with an empty array produce no tag rows. If the field may be missing or may not be an array, validate the document shape or normalise the expression before expansion. A robust ingestion process should reject unexpected types rather than silently assume every document follows the same shape.

To retain tickets even when they have no tags, use LEFT JOIN LATERAL:

~~~sql
SELECT t.ticket_id, tag.value
FROM support_ticket AS t
LEFT JOIN LATERAL jsonb_array_elements_text(t.details -> 'tags') AS tag(value)
  ON true
ORDER BY t.ticket_id, tag.value;
~~~

## JSONPath

PostgreSQL supports SQL/JSON path expressions. The @? operator tests whether a JSONPath expression returns any item. The @@ operator evaluates a predicate check expression. JSONPath can express conditions over nested arrays without manually expanding them.

~~~sql
SELECT ticket_id
FROM support_ticket
WHERE details @? '$.tags[*] ? (@ == "urgent")';
~~~

A numeric comparison inside an array can be written in JSONPath as well. For example, a payload containing item objects with quantity values could be tested using an expression over items. JSONPath expressions are strings, so construct them carefully and do not concatenate untrusted input into a path expression.

Extraction operators return SQL NULL when a requested field or array position does not exist or does not match the document structure. That is often safer than raising an error, but it can also hide malformed records. Use jsonb_typeof, existence checks, and ingestion validation when structure matters.

## Indexing JSONB Queries

A GIN index can accelerate supported JSONB predicates. A default GIN index supports key-existence operators, containment, and JSONPath matching. A jsonb_path_ops index supports a narrower set of operators, primarily containment and JSONPath, with different storage and performance characteristics.

~~~sql
CREATE INDEX support_ticket_details_gin
ON support_ticket USING GIN (details);
~~~

A targeted expression index can be smaller when the application repeatedly filters on one known field:

~~~sql
CREATE INDEX support_ticket_priority_idx
ON support_ticket ((details ->> 'priority'));
~~~

The query must use a compatible expression for the planner to use the expression index. Indexes have write and storage costs. Check EXPLAIN (ANALYZE, BUFFERS) with representative data instead of assuming that an index is automatically beneficial.

## Common Mistakes

- Using ->> when the next operation needs a JSON object or array.
- Treating JSON array indexes as one-based.
- Assuming ? searches nested keys.
- Using @> for arbitrary text substring matching.
- Expanding a field that may be missing or not an array.
- Confusing JSON null with a missing property.
- Creating a GIN index without checking the actual query operators.

## Practice Exercises

1. Return tickets whose device OS is Android.
2. Find tickets containing the urgent tag.
3. Return all tag rows, preserving tickets with empty tag arrays.
4. Explain the difference between -> and ->>.
5. Create a GIN index for details and an expression index for priority.

## Worked Answers

1. Filter with details -> 'device' ->> 'os' = 'Android'.
2. Use details @> '{"tags":["urgent"]}'::jsonb.
3. Use LEFT JOIN LATERAL jsonb_array_elements_text(details -> 'tags') ON true.
4. -> returns JSONB; ->> returns text.
5. Use CREATE INDEX ... USING GIN (details) and CREATE INDEX ... ON support_ticket ((details ->> 'priority')).

## Summary

JSONB extraction operators return either JSONB or text. Existence predicates test top-level keys, containment matches JSON structure, and LATERAL functions expand arrays into rows. JSONPath provides expressive document predicates. GIN and expression indexes can help, but the correct index depends on the operators and expressions used by real queries.

## Key Terminology

- **Extraction operator:** An operator that retrieves a field, element, or path from JSON.
- **Containment:** A structural test that one JSONB value contains another.
- **LATERAL:** A FROM item that can reference preceding FROM items.
- **JSONPath:** A language for navigating and testing JSON values.
- **GIN:** An inverted index method suited to composite values and element searches.
- **Expression index:** An index built from a computed expression.

## Knowledge Check

1. Which operator returns extracted JSONB?
2. Which operator returns text?
3. Does ? search nested keys?
4. What does @> test?
5. Why should GIN index choice follow workload analysis?

**Answers:** 1. ->. 2. ->>. 3. No, it checks top-level keys or array strings. 4. Structural containment. 5. Different operator classes support different predicates and impose different costs.

## Further Reading

- PostgreSQL: JSON Functions and Operators.
- PostgreSQL: JSON Types and JSONB Indexing.
- PostgreSQL: GIN Indexes.
