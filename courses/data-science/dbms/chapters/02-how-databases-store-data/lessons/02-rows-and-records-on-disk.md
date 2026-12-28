---
lesson_id: DBMS-CH02-L02
title: "Rows and Records on Disk"
chapter_id: DBMS-CH02
course_id: DBMS
status: completed
difficulty: beginner
estimated_minutes: 45
order: 2
tags: [dbms, storage, records, rows, null-bitmap, variable-length, row-layout]
---

# Rows and Records on Disk

## Why this matters

In the previous lesson, you learned that a database stores information in pages. A page is a container that can hold several records. Now imagine opening one of those pages. What does a single record look like inside it?

At the SQL level, a row looks simple:

~~~sql
CREATE TABLE customers (
    customer_id INTEGER,
    full_name VARCHAR(80),
    email VARCHAR(120),
    discount INTEGER
);
~~~

| customer_id | full_name | email | discount |
|---:|---|---|---:|
| 301 | Amina Khan | amina@example.com | 10 |

You see four columns and four values. The database needs more information than this neat table shows. It must know where the record begins, how to interpret its values, which fields are missing, and how long variable-sized values are.

A stored record is therefore not necessarily just the values placed one after another. It can include a **record header**, indicators for `NULL` values, information about field lengths, and other details required by the storage engine.

Understanding this layout helps explain why two rows with the same number of columns can take different amounts of space. It also explains why optional fields and long text can affect how many records fit on a page.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between a logical row and its physical record representation.
- Identify the purpose of a record header and other internal metadata.
- Explain how a DBMS can represent `NULL` values without treating them as ordinary values.
- Compare fixed-length and variable-length fields.
- Explain why variable-length values need length or location information.
- Recognise alignment padding and understand why stored size is not always the simple sum of visible values.
- Explain, at a high level, how databases handle very large field values.
- Calculate an illustrative record size using stated assumptions, without treating the result as a universal storage formula.

## Prerequisites

You should understand tables, rows, columns and database pages. You do not need to know binary arithmetic or a programming language.

## A row and its stored record are related, but not identical

A **row** is the logical set of column values that belongs to one item in a table. In a Customers table, one row might describe one customer.

A **record** is the way the database's storage engine represents that row in its storage structures. Some database documentation uses words such as *tuple*, *record* and *row* in closely related ways. For this lesson, use this helpful distinction:

- **Row:** the data as you think about it in a table.
- **Record:** the stored representation that the database engine has to interpret.

The distinction is similar to a parcel. A person may say, “This parcel contains a book.” The parcel also has a label, a tracking number and packaging. Those extra parts are not the book itself, but the delivery service needs them to handle the parcel correctly.

A database record can likewise contain the column values plus information that helps the engine find, interpret and manage them.

### The table definition is not repeated as column names in every record

The database already knows the table's column definitions from its schema metadata. A stored record normally does not need to write the words `customer_id`, `full_name`, `email` and `discount` beside every value.

Think about a printed form. The form's headings tell you that the first box is “Customer ID” and the second is “Full Name”. Each completed form can then contain the values in the expected positions without printing the headings again and again.

The database uses its table definition and storage metadata to interpret the record. The exact mechanism depends on the product and storage engine.

## The pieces that can make up a record

A useful beginner-level model has several parts. Real database products arrange these parts differently, and some parts may be absent or encoded in another way.

| Part | What it helps the database do |
|---|---|
| Record header | Track information about the record and how it should be interpreted |
| `NULL` information | Identify columns that have no value |
| Field-length or field-location information | Find the beginning and end of variable-sized values |
| Column data | Store the actual values, such as an ID, name or email |
| Padding, when needed | Place some values at suitable memory or storage boundaries |

The header is a little like the label on a parcel. The field-length information is like a set of measurements showing where one item ends and the next begins. The column data is the actual parcel contents.

![A simplified record layout showing a record header, null indicator, variable-length metadata and column data.](./02-record-layout.svg)

### Record headers

A **record header** is a small area of metadata stored with a record. Metadata means information that describes or helps manage other information.

Depending on the DBMS, the header may help the engine determine facts such as:

- How the record is structured.
- How many attributes or columns it contains.
- Whether any columns are `NULL`.
- Where the user data begins.
- Transaction or row-version information used by the storage engine.

You do not need to memorise the internal header fields of a database product. The important idea is that the engine may need a little extra information before it can safely interpret the values.

For example, PostgreSQL's heap-table row layout includes a fixed-size tuple header on most machines, followed by optional null information and then user data. Its header includes transaction-related fields used by PostgreSQL's storage and visibility rules. This is a PostgreSQL implementation detail, not a universal record format.

MySQL's InnoDB engine uses its own record structures. Its documented `COMPACT` row format, for example, has a record header and may include a variable-length header that stores a null bit vector and lengths for variable-sized columns.

## Fixed-length and variable-length fields

One reason records need metadata is that not every column value takes the same amount of space.

A **fixed-length field** uses a predetermined amount of space for its stored representation under the relevant data type and storage rules. Think of a form with a box that is always the same size, even when the answer is short.

A **variable-length field** can use different amounts of space depending on the value stored. Think of a form that lets you attach a short note or a long explanation. A short note uses less room than a long one.

Examples often include:

| Column definition | Typical storage idea |
|---|---|
| `INTEGER` | A fixed-size numeric value in common database implementations |
| `DATE` | A product-defined date representation |
| `CHAR(10)` | A fixed-width character type in many contexts, subject to product and encoding rules |
| `VARCHAR(100)` | Text whose stored length can vary with its actual value |
| `TEXT` | Text with a potentially large variable length |
| `BLOB` / binary large object | Binary data whose size can vary |

The table is illustrative. SQL data types describe values at the logical level; the exact physical representation is chosen by the DBMS. Even types that look fixed at the SQL level can have storage details affected by character encoding, alignment or the database product.

### A declared maximum is not necessarily the space used by every value

Suppose a column is declared `VARCHAR(100)`. The number 100 is a limit on the value's allowed length according to that database's rules. It does not mean every record must reserve 100 characters for that column.

A value such as `Ali` is much shorter than `Amina Khan`. A storage engine can store the actual value and the metadata needed to interpret its length.

This is one reason variable-length fields can make storage more efficient than reserving the maximum space for every record. There is still some overhead for tracking lengths or positions.

### Why does the DBMS need length information?

Imagine that the stored value area contains:

~~~text
AminaKhanamina@example.com
~~~

Without separators or length information, the engine cannot reliably tell where the name ends and the email begins. It needs a way to identify boundaries.

Different engines can use different methods, such as:

- A length value before a variable-length field.
- A directory of offsets that point to field boundaries.
- A format that combines length markers, offsets and other metadata.

An **offset** is a position measured from a known starting point. Think of a book index saying, “The next topic begins on page 42.” The engine can use an offset to locate where a field begins within a record or page.

The database does not have to store a visible separator between fields. It can use compact metadata that tells it where the data belongs.

## What does `NULL` mean inside a record?

A SQL `NULL` means that a value is missing, unknown or not supplied. It is not the same as zero, an empty string or the word `NULL` typed as ordinary text.

Consider a customer table:

| customer_id | full_name | email | discount |
|---:|---|---|---:|
| 301 | Amina Khan | amina@example.com | 10 |
| 302 | Bilal Shah | *(missing)* | 0 |
| 303 | Hina Mir | hina@example.com | *(missing)* |

For customer 302, the email is not available. For customer 303, the discount is unknown or not recorded. These are not the same as an empty email address or a discount of zero.

A DBMS needs a way to distinguish these cases.

One common technique is a **null bitmap**. A bitmap is a row of bits, where each bit is a tiny on/off indicator. The database can use one bit for each nullable column, or a related compact representation, to mark whether the column contains a value or is `NULL`.

For a simplified example with four columns:

| Column | `customer_id` | `full_name` | `email` | `discount` |
|---|---:|---:|---:|---:|
| Has a value? | Yes | Yes | No | Yes |
| Example flag | 1 | 1 | 0 | 1 |

Here, `1` means a value is present and `0` means `NULL`. The exact bit convention is product-specific. PostgreSQL's documented heap tuple null bitmap uses a bit to distinguish null and non-null attributes; other engines may use different layouts.

The important point is that the DBMS can record that a field is absent without storing the same bytes it would use for an ordinary value.

### `NULL`, empty text and zero are different

| Stored value | Meaning |
|---|---|
| `NULL` | No value is recorded or known |
| `''` | A text value containing zero characters |
| `0` | A numeric value equal to zero |
| `'0'` | A text value containing the character zero |

This difference matters in both query results and storage. For example, a missing discount is not automatically the same as a discount of zero. Your application or business rules must decide what each case means.

## Alignment and padding

Computers sometimes access values more efficiently when they begin at particular byte boundaries. A storage engine may therefore place a small amount of unused space between fields or before a value.

This is called **alignment**. The unused bytes are called **padding**.

Imagine placing books into a shelf with dividers. The books do not all start at arbitrary positions; the shelf's layout may reserve a little room so that each book fits into its assigned section. Padding is similar: it is space used to keep the physical layout suitable for the system.

For example, a simplified record might place a one-byte flag and then a four-byte integer. The engine may insert unused bytes before the integer so that it begins at an appropriate boundary. Whether padding is needed depends on the product, data types and platform rules.

This means that adding visible column sizes is not always enough to calculate the exact physical size of a row. Header bytes, null indicators, length information and alignment can all contribute.

## Worked example: estimate a simple record's size

We will now calculate an example using invented storage rules. These numbers are only for learning; they are not PostgreSQL or MySQL's official record format.

Imagine one customer record with these values:

| Field | Example value | Assumed data size |
|---|---|---:|
| `customer_id` | `301` | 4 bytes |
| `active` | `true` | 1 byte |
| `full_name` | `Amina Khan` | 10 bytes |
| `email` | `amina@example.com` | 17 bytes |
| `discount` | `10` | 2 bytes |

Assume the simplified record uses:

- 8 bytes for a record header.
- 1 byte for the null bitmap.
- 1 byte of length information for the name.
- 1 byte of length information for the email.
- No padding in this first calculation.

Add the pieces:

\[
8 + 1 + 4 + 1 + 1 + 10 + 1 + 17 + 2 = 45\text{ bytes}
\]

The record is approximately 44 bytes in this teaching model.

Notice what happened: the five visible column values used 34 bytes, but the stored record needed extra information to describe and manage them.

### Now make the email much longer

Suppose the email field is replaced by a 70-byte value. Under the same simplified assumptions, the record becomes:

\[
8 + 1 + 4 + 1 + 1 + 10 + 1 + 70 + 2 = 98\text{ bytes}
\]

The record has grown by 53 bytes because the variable-length email value grew by 53 bytes.

If many records contain longer values, fewer of them may fit on a page. The exact capacity depends on the page layout, record overhead, free space and the database's storage rules studied in the previous lesson.

### Now make the discount `NULL`

Suppose the discount is unknown rather than equal to 10. In our simplified example, we mark the discount as `NULL` in the bitmap and do not store its two-byte numeric payload.

The record size becomes approximately:

\[
45 - 2 = 43\text{ bytes}
\]

This is a simplifying assumption. Actual engines may reserve or arrange space for null fields differently, particularly for fixed-length values. Do not use this exercise to predict the exact bytes of a real database record.

## What happens when a field is very large?

A table might contain a customer profile photo, a long document or a large description. Storing every large value directly inside the main record could make records very wide and reduce how many useful records fit on a page.

Some database engines can store large values separately from the main record. The main record keeps a reference or another representation that allows the DBMS to find the rest of the value when needed. This is often called **out-of-line storage**. It is similar to a library catalogue storing a location reference rather than attaching an entire book to the catalogue entry.

The approach varies between database products:

- **PostgreSQL:** Its TOAST mechanism can compress certain large values and/or move them into associated storage, leaving a smaller representation in the main row. PostgreSQL heap tuples do not span multiple pages, so TOAST is one way to handle values that would otherwise make a tuple too large.
- **MySQL InnoDB:** Its row format influences how variable-length columns are stored. Some large values can be stored on separate overflow pages, with a prefix or pointer arrangement in the main record depending on the row format and value.

These examples show why it is dangerous to memorise one physical layout and assume it applies to every DBMS. The shared principle is that engines need to balance record size, page capacity, memory use and the cost of fetching large values.

Do not worry about TOAST settings, InnoDB row-format configuration or overflow-page internals yet. They are implementation details. At this stage, remember that a logical row can refer to data that is not all kept together in the main record.

## Why record layout affects performance

The physical size and shape of records can influence several database costs.

### How many records fit on a page?

If records are smaller, more of them may fit on a page. A scan may then need to visit fewer pages for the same number of rows. This can reduce storage work, although actual performance also depends on indexes, caching, compression and the query.

### How much data must be moved?

A query that needs only an ID and a status may not need a large description or document. Some engines and query plans can avoid retrieving large values until they are needed. Other behaviours depend on the engine and the query.

### How much work is needed to interpret fields?

Length metadata, null information and alignment help the database find each value correctly. These structures consume space and require some processing, but they allow records to be stored flexibly.

### What happens when records change?

When a variable-length value grows, the updated record may need more space. If the page does not have enough free room, the database may need to move the record or use another internal strategy. The details vary by engine. Later lessons will connect table storage and memory management to these physical operations.

The design lesson is not “avoid every long field.” It is to understand the shape of your data and how your chosen database stores it. Store the values your application actually needs, choose suitable data types, and measure real workloads before making optimisation decisions.

## Practical exercise: read and compare two record designs

A training centre stores this learner information:

| Field | Type | Example |
|---|---|---|
| `learner_id` | `INTEGER` | `501` |
| `learner_name` | `VARCHAR(60)` | `Sara Ali` |
| `phone` | `VARCHAR(20)` | `NULL` |
| `active` | `BOOLEAN` | `true` |
| `notes` | `TEXT` | `Needs evening classes` |

Use these simplified assumptions:

- Record header: 8 bytes.
- Null bitmap: 1 byte.
- `learner_id`: 4 bytes.
- `active`: 1 byte.
- `learner_name`: 1 byte of length metadata plus 8 bytes of text.
- `phone`: `NULL`, so no phone payload is stored in this simplified model.
- `notes`: 1 byte of length metadata plus 20 bytes of text.
- No alignment padding.

Answer these questions before reading the guidance:

1. Which two fields are variable-length in this example?
2. Why does the record need information about the length of `learner_name` and `notes`?
3. Which field is marked as `NULL`?
4. Why is `phone = NULL` different from `phone = ''`?
5. Calculate the simplified record size.
6. If `notes` grows from 20 bytes to 60 bytes, how much larger does the record become under these assumptions?
7. Explain one reason why a page containing longer records may hold fewer records.

### Extension: design a more compact record

A second table stores a short status value that can only be `active`, `inactive` or `pending`. Discuss whether that status needs a very long text field. Suggest a data type or representation that might be more suitable, and explain why you would verify the choice against your DBMS documentation.

## Answer guidance

1. `learner_name` and `notes` are variable-length fields.
2. The DBMS needs to know where each variable-sized value ends so it can locate the next field correctly.
3. `phone` is `NULL`.
4. `NULL` means no phone value is present; `''` is a present text value containing zero characters.
5. The total is:

   \[
   8 + 1 + 4 + 1 + 1 + 8 + 1 + 20 = 44\text{ bytes}
   \]

   The terms are the header, bitmap, ID, active flag, name length and text, notes length and text. The phone contributes no payload in this simplified example.
6. The record grows by \(60 - 20 = 40\) bytes, from 44 to 84 bytes.
7. Longer records use more of the page's available space, leaving room for fewer records.

The extension has no single answer for every DBMS. A short controlled set of states may suit a small integer or another constrained representation, but readability, constraints and application needs matter. The best design is one that expresses the domain clearly and is verified in the chosen database.

## Common mistakes

- **Assuming a stored record contains only visible column values.** The engine may also store headers, length information, null indicators and internal metadata.
- **Assuming column names are repeated inside every row.** The table definition usually supplies the schema information needed to interpret record fields.
- **Assuming `VARCHAR(100)` reserves 100 characters for every record.** The declared maximum is not automatically the stored length of every value.
- **Treating `NULL`, an empty string and zero as equivalent.** They have different meanings.
- **Assuming all DBMS products use the same record header or null bitmap.** PostgreSQL and MySQL InnoDB already demonstrate different physical layouts.
- **Calculating exact row size by adding only the visible values.** Header bytes, field-length metadata, null information and padding can add space.
- **Assuming a large text or binary field must always sit directly inside the main record.** Some engines store large values separately or use a combination of inline and out-of-line data.
- **Treating a simplified diagram as a literal byte-for-byte specification.** It is a learning model, not an implementation manual.

## Summary

A logical row is the set of values you work with in a table. A stored record is the database engine's physical representation of that row. It can contain column data plus a header and other metadata.

Fixed-length fields have a predictable stored size under their data type and engine rules. Variable-length fields use space according to their actual values, but the database needs length or location information to find their boundaries. A null bitmap or another compact mechanism can tell the engine which values are `NULL`. Alignment padding may also use space.

Large variable-length values may be compressed or stored outside the main record, depending on the DBMS. PostgreSQL TOAST and MySQL InnoDB overflow-page handling are two product-specific examples.

The exact format is not universal. The lasting concept is that a record is structured storage, not merely a row of visible text. In the next lesson, you will connect these records to tables and the storage areas or files a database creates.

## Key terminology

- **Row:** A logical set of column values describing one item in a table.
- **Record:** The stored representation of a row as managed by a database engine.
- **Tuple:** A term many database systems use for a row or record.
- **Metadata:** Information that describes or helps manage other information.
- **Record header:** Metadata stored with a record to help the engine interpret or manage it.
- **Fixed-length field:** A field whose stored representation uses a predetermined amount of space under the relevant storage rules.
- **Variable-length field:** A field whose stored size depends on the value stored.
- **Length metadata:** Information that tells the engine how long a variable-sized value is.
- **Offset:** A position measured from a known starting point.
- **`NULL`:** A marker meaning that a value is missing, unknown or not supplied.
- **Null bitmap:** A compact collection of bits used to record which fields are `NULL` or non-`NULL`.
- **Alignment:** Placing data at boundaries suitable for the computer or storage engine.
- **Padding:** Unused bytes inserted to satisfy layout or alignment requirements.
- **Out-of-line storage:** Keeping a large value separately from the main record and using a reference or related representation to retrieve it.
- **TOAST:** PostgreSQL's mechanism for compressing and/or storing certain large field values outside the main row.

## Knowledge assessment

1. What is the difference between a logical row and a stored record?
2. Give two examples of information a record header may contain or help the DBMS locate.
3. Why does a DBMS need length information for a variable-length field?
4. Does `VARCHAR(100)` necessarily mean every row reserves space for 100 characters? Explain.
5. What is a null bitmap used for?
6. Explain the difference between `NULL`, an empty string and numeric zero.
7. What is alignment padding, and why might it be present?
8. Why can the exact stored size of a record be greater than the sum of its visible column values?
9. What problem do out-of-line storage techniques help solve?
10. Why should you not apply PostgreSQL's row layout rules directly to MySQL InnoDB?

## Further reading

- PostgreSQL documentation — Database Page Layout, including table row layout and tuple headers: https://www.postgresql.org/docs/current/storage-page-layout.html
- PostgreSQL documentation — TOAST, including compression and out-of-line storage: https://www.postgresql.org/docs/current/storage-toast.html
- MySQL 8.4 Reference Manual — InnoDB Row Formats, including headers, null information, variable-length fields and overflow pages: https://dev.mysql.com/doc/refman/8.4/en/innodb-row-format.html
- Silberschatz, Korth and Sudarshan, *Database System Concepts* — sections on record storage and file organisation.
