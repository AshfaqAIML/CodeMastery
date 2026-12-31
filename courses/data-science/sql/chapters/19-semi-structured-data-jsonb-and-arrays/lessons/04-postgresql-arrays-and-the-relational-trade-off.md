---
lesson_id: SQL-CH19-L04
chapter_id: SQL-CH19
course_id: SQL
title: "PostgreSQL Arrays and the Relational Trade-Off"
status: completed
difficulty: intermediate
estimated_minutes: 110
order: 4
tags: [sql, postgresql, arrays, unnest, gin, relational-modelling]
---

# PostgreSQL Arrays and the Relational Trade-Off

![15 postgresql array operations](../assets/15-postgresql-array-operations.svg)

![16 array or child table decision](../assets/16-array-or-child-table-decision.svg)

## Why This Lesson Matters

PostgreSQL arrays let one column contain multiple values of the same element type. They can be useful for compact attributes such as a short list of labels, fixed-dimensional measurements, or values naturally processed together. PostgreSQL provides array constructors, subscripting, containment and overlap operators, unnest, and GIN indexing.

However, an array is not automatically a good replacement for a child table. If each element needs its own identity, foreign key, attributes, permissions, or independent updates, a normalised relation is usually clearer and safer. This lesson compares the two designs and gives a practical selection rule.

## Learning Objectives

- Create and query PostgreSQL arrays.
- Understand array subscripts and lower bounds.
- Use containment, overlap, and equality predicates.
- Expand arrays into rows with unnest.
- Index suitable array queries with GIN.
- Compare array storage with a child relation.
- Choose an appropriate model for multivalued attributes.

## Create an Array Column

~~~sql
CREATE TEMP TABLE article (
    article_id integer PRIMARY KEY,
    title text NOT NULL,
    tags text[] NOT NULL DEFAULT '{}'
);

INSERT INTO article VALUES
(1, 'SQL Basics', ARRAY['sql','database']),
(2, 'PostgreSQL JSONB', ARRAY['sql','postgresql','json']),
(3, 'Data Modelling', ARRAY['database','design']);
~~~

The declared element type is text. PostgreSQL checks that each array element can be represented as text. Arrays can also be multidimensional, but dimensions and lower bounds deserve care; they are not simply interchangeable with a JSON array.

## Construct, Access, and Update Values

Use ARRAY[...] or an array literal to construct an array. PostgreSQL's default array subscripts start at 1.

~~~sql
SELECT
  ARRAY['red','green','blue'] AS colours,
  (ARRAY['red','green','blue'])[1] AS first_colour,
  cardinality(ARRAY['red','green','blue']) AS number_of_colours;
~~~

Array subscripting uses square brackets. An array can be sliced, concatenated, or updated at a particular position. For example:

~~~sql
SELECT array_append(ARRAY['sql','python'], 'java') AS skills;
SELECT array_remove(ARRAY['sql','sql','python'], 'sql') AS skills;
~~~

Array assignment can replace an element, but assigning beyond the current upper bound can create intervening NULL elements. This may be surprising if the application expects a dense list. Treat arrays as typed values, not as an automatically constrained collection abstraction.

## Containment and Overlap

The @> operator checks whether the left array contains all elements in the right array. The <@ operator checks the reverse relationship. The && operator tests whether the arrays have any elements in common.

~~~sql
SELECT article_id, title
FROM article
WHERE tags @> ARRAY['sql'];
~~~

Find articles tagged with either database or design:

~~~sql
SELECT article_id, title
FROM article
WHERE tags && ARRAY['database','design'];
~~~

Containment is not a multiset comparison. Duplicate occurrences do not make an array behave like a relational bag with independent child rows. If duplicates have business meaning, model that meaning explicitly and test the operator semantics rather than assuming each repeated item is counted.

## Expand an Array into Rows

unnest converts array elements into a set of rows:

~~~sql
SELECT a.article_id, a.title, tag
FROM article AS a
CROSS JOIN LATERAL unnest(a.tags) AS tag
ORDER BY a.article_id, tag;
~~~

This is useful for reports and joins. If an article has an empty array, CROSS JOIN LATERAL produces no output row for it. Use LEFT JOIN LATERAL when the parent row must remain visible:

~~~sql
SELECT a.article_id, a.title, tag
FROM article AS a
LEFT JOIN LATERAL unnest(a.tags) AS tag ON true
ORDER BY a.article_id, tag;
~~~

The expanded array values can be grouped or counted. Remember that the original array remains one column value; unnest is a query-time expansion, not a persistent normalisation step.

## GIN Indexes for Arrays

A GIN index can support array operators such as overlap, containment, and contained-by. It is appropriate when queries search for elements within many array values.

~~~sql
CREATE INDEX article_tags_gin
ON article USING GIN (tags);
~~~

An index does not make every array operation faster. A query that retrieves most rows may be cheaper as a sequential scan. Test with realistic data volume and EXPLAIN (ANALYZE, BUFFERS). Also account for index maintenance when tags are frequently changed.

## When an Array Is Appropriate

An array can be reasonable when:
- The values are simple and homogeneous.
- The collection is small and usually read or updated as a whole.
- Elements do not need their own foreign keys or metadata.
- Duplicate and ordering semantics are understood.
- Queries mainly ask whether a value is present or whether collections overlap.

Examples include a short set of feature flags, a compact list of labels, or a fixed vector of measurements. Even then, decide whether the collection should permit NULL elements and whether empty arrays differ from SQL NULL.

## When a Child Table Is Better

Suppose a user can have many skills. If skills are controlled vocabulary records, each association may need a proficiency level, verification date, or source. A relational model makes these requirements explicit:

~~~sql
CREATE TEMP TABLE skill (
    skill_id integer PRIMARY KEY,
    skill_name text UNIQUE NOT NULL
);
CREATE TEMP TABLE user_skill (
    user_id integer NOT NULL,
    skill_id integer NOT NULL REFERENCES skill(skill_id),
    proficiency text NOT NULL,
    verified_at date,
    PRIMARY KEY (user_id, skill_id)
);
~~~

This design supports foreign keys, uniqueness, per-association attributes, and joins. A text array containing skill names cannot enforce that every name refers to a valid skill row. It also makes it harder to update one association with its own metadata.

The relational design is usually preferable when elements are entities or relationships. An array is usually preferable when values are simple attributes of one row and are naturally handled together.

## Arrays Versus JSONB Arrays

PostgreSQL arrays are typed: text[] contains text elements, integer[] contains integers, and so on. JSONB arrays can contain mixed JSON values and nested objects. This flexibility comes with weaker element-level type enforcement. Choose PostgreSQL arrays for homogeneous typed values. Choose JSONB when the document structure itself is variable or nested. Choose child tables when each element is a relational entity.

## Common Mistakes

- Assuming array indexes start at zero.
- Using arrays for entities that need foreign keys.
- Forgetting that unnest removes parents with empty arrays under CROSS JOIN.
- Treating array containment as duplicate-sensitive multiset logic.
- Assuming a GIN index speeds up every query.
- Ignoring NULL elements, empty arrays, and SQL NULL distinctions.
- Using JSONB arrays where a typed SQL array would be clearer—or vice versa.

## Practice Exercises

1. Return articles containing the tag postgres.
2. Find articles whose tags overlap with sql and design.
3. Expand tags into one row per tag while retaining articles with no tags.
4. Design a relational alternative for a product's many suppliers, including supplier-specific price.
5. Explain when an array is better than a child table.

## Worked Answers

1. Use tags @> ARRAY['postgres'].
2. Use tags && ARRAY['sql','design'].
3. Use LEFT JOIN LATERAL unnest(tags) AS tag ON true.
4. Use product and supplier tables with a product_supplier junction table containing product_id, supplier_id, and unit_price.
5. Arrays are suitable for small homogeneous values that have no independent identity, foreign keys, or per-element attributes.

## Summary

PostgreSQL arrays provide typed collections with subscripting, containment, overlap, unnest, and GIN indexing. They are useful for compact homogeneous values, but they do not replace relational child tables when elements need identity, references, constraints, or independent attributes. Select arrays, JSONB arrays, or normalised relations according to the structure and integrity requirements of the data.

## Key Terminology

- **Array:** A typed collection of values stored in one SQL column.
- **Subscript:** The index used to access an array element.
- **unnest:** A set-returning function that expands array elements into rows.
- **Containment:** A test that an array includes the requested elements.
- **Overlap:** A test that two arrays share at least one element.
- **GIN:** An inverted index method supporting element-oriented search.
- **Junction table:** A relation that represents a many-to-many relationship.

## Knowledge Check

1. What is the default first subscript for a PostgreSQL array?
2. Which operator tests overlap?
3. What does unnest return?
4. Why is an array weak for storing references to controlled entities?
5. When is a child table the better choice?

**Answers:** 1. 1. 2. &&. 3. One row per array element. 4. It cannot provide ordinary foreign-key enforcement per element. 5. When elements need identity, metadata, constraints, or independent updates.

## Further Reading

- PostgreSQL: Arrays.
- PostgreSQL: Array Functions and Operators.
- PostgreSQL: GIN Indexes.
