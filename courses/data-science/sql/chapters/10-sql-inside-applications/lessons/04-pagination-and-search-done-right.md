---
lesson_id: SQL-CH10-L04
title: "Pagination and Search, Done Right"
chapter_id: SQL-CH10
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 65
order: 4
tags: "sql,postgresql,pagination,keyset-pagination,offset,prefix-search,like,indexes"
---

# Pagination and Search, Done Right

## Why This Lesson Matters

A product catalogue may contain thousands of records. A web page should not download every product at once. It should show a manageable page, then let the user move forward or search for a particular item.

**Pagination** divides a large result into smaller pages. Think of a long book split into numbered pages: the reader sees one section at a time instead of carrying the whole book around. A database needs a reliable way to decide where one page ends and the next begins.

This lesson compares OFFSET pagination with keyset pagination, then builds prefix search safely. You will learn why the sort order must be stable, why a cursor needs a unique tie-breaker, and how indexes can support a well-designed page query.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why applications paginate large result sets.
- Use ORDER BY and LIMIT with OFFSET for simple page navigation.
- Explain why large OFFSET values can become expensive and unstable.
- Implement keyset pagination using a stable, unique ordering.
- Return and validate a cursor for the next page.
- Write a parameterised prefix search using LIKE.
- Escape LIKE wildcard characters when the search should be literal.
- Identify indexes that may support pagination and prefix search.

## Prerequisites

You should understand SELECT, WHERE, ORDER BY, LIMIT, indexes, Psycopg parameter binding, and basic Python functions.

## Why a Database Should Not Send Every Row

Imagine a table with one million orders. A page showing 25 orders should not fetch all one million rows and discard almost all of them in Python.

A paginated query asks PostgreSQL to return only the requested slice. This reduces the amount of data transferred and the amount of work the application must do for one page.

Pagination needs two decisions:
1. What order should the rows appear in?
2. How does the next page identify where the previous page stopped?

The order must be deterministic. A database table has no guaranteed natural row order. Always specify ORDER BY for a paginated result.

## OFFSET Pagination: Simple and Familiar

PostgreSQL supports LIMIT and OFFSET:

~~~sql
SELECT order_id, created_at, customer_name, order_total
FROM application_order_feed_lab
ORDER BY created_at DESC, order_id DESC
LIMIT 25 OFFSET 0;
~~~

The first page begins at offset 0. The second page skips the first 25 rows:

~~~sql
SELECT order_id, created_at, customer_name, order_total
FROM application_order_feed_lab
ORDER BY created_at DESC, order_id DESC
LIMIT 25 OFFSET 25;
~~~

The third page uses OFFSET 50, and so on.

The query orders by created_at and then order_id. The second column is a unique tie-breaker. If two orders have the same timestamp, order_id gives PostgreSQL a defined order between them.

Without a unique ordering, rows with equal sort values may appear in different positions between requests. OFFSET pagination is not reliable unless the ordering is deterministic.

## The Cost of a Large OFFSET

Suppose a user asks for page 4,000 with 25 rows per page. PostgreSQL may need to find and step over roughly 99,975 preceding rows before returning the next 25. The exact work depends on the plan and indexes, but a large offset can require substantial scanning.

The application also has a consistency problem. Between page requests, another user may insert or delete a row near the beginning of the sort order. The offset positions shift:
- A row that appeared on page 1 can move the starting position of page 2.
- A user may see a repeated row or miss a row while moving between pages.
- Updating a sort key can move an existing record across page boundaries.

For a small administration table, OFFSET may be perfectly adequate. For a large, frequently changing feed, consider keyset pagination.

## Keyset Pagination: Continue After the Last Row

**Keyset pagination** uses the values from the last row of the current page to find the next page. Think of placing a bookmark at the last line you read: the next visit starts after that bookmark, rather than counting every page from the beginning.

Suppose the order feed is sorted by:
1. created_at descending.
2. order_id descending.

The pair is unique because order_id is unique. The first page is:

~~~sql
SELECT order_id, created_at, customer_name, order_total
FROM application_order_feed_lab
ORDER BY created_at DESC, order_id DESC
LIMIT 25;
~~~

Assume the final row of that returned page has:

- created_at = 2026-12-28 09:30:00+05:30
- order_id = 1500

The next page asks for rows with a smaller timestamp, or the same timestamp and a smaller order ID. PostgreSQL row comparison expresses this lexicographically:

~~~sql
SELECT order_id, created_at, customer_name, order_total
FROM application_order_feed_lab
WHERE (created_at, order_id) <
      (TIMESTAMPTZ '2026-12-28 09:30:00+05:30', 1500)
ORDER BY created_at DESC, order_id DESC
LIMIT 25;
~~~

The cursor values are illustrative. Your application should use the timestamp and ID from the final row it actually returned.

The less-than comparison works here because both sort columns are descending and neither is NULL. The next page contains rows after the cursor in that descending order.

For mixed directions, nullable sort columns, or more complex ordering rules, build the cursor condition to match the exact ORDER BY semantics. Do not assume one tuple comparison is correct for every sort order.

## Create the Feed Table and Supporting Index

Use a disposable table for a reproducible exercise:

~~~sql
CREATE TABLE application_order_feed_lab (
    order_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL,
    customer_name TEXT NOT NULL,
    order_total NUMERIC(10, 2) NOT NULL
        CHECK (order_total >= 0)
);

INSERT INTO application_order_feed_lab
    (created_at, customer_name, order_total)
SELECT
    TIMESTAMPTZ '2026-01-01 00:00:00+05:30'
        + (n || ' minutes')::interval,
    'Customer ' || (n % 500),
    (10 + (n % 200))::numeric(10, 2)
FROM generate_series(1, 100000) AS n;

CREATE INDEX application_order_feed_page_idx
ON application_order_feed_lab (created_at DESC, order_id DESC);

ANALYZE application_order_feed_lab;
~~~

The index begins with the same columns and directions as the feed's ordering. It gives PostgreSQL a possible access path for quickly finding rows in the required sequence. It does not guarantee a particular plan or runtime; verify with EXPLAIN and real measurements as the previous chapter taught.

## Pass a Cursor from Python

The application receives the first page, remembers the sort values of its last row, and sends those values with the next-page request.

A simple Psycopg example:

~~~python
import os

import psycopg
from psycopg.rows import dict_row


def fetch_first_page(page_size: int = 25) -> list[dict[str, object]]:
    database_url = os.environ["DATABASE_URL"]
    size = max(1, min(page_size, 100))

    with psycopg.connect(database_url, row_factory=dict_row) as connection:
        cursor = connection.execute(
            """
            SELECT order_id, created_at, customer_name, order_total
            FROM application_order_feed_lab
            ORDER BY created_at DESC, order_id DESC
            LIMIT %s
            """,
            (size,),
        )
        return cursor.fetchall()


def fetch_next_page(
    cursor_created_at,
    cursor_order_id: int,
    page_size: int = 25,
) -> list[dict[str, object]]:
    database_url = os.environ["DATABASE_URL"]
    size = max(1, min(page_size, 100))

    with psycopg.connect(database_url, row_factory=dict_row) as connection:
        cursor = connection.execute(
            """
            SELECT order_id, created_at, customer_name, order_total
            FROM application_order_feed_lab
            WHERE (created_at, order_id) < (%s, %s)
            ORDER BY created_at DESC, order_id DESC
            LIMIT %s
            """,
            (cursor_created_at, cursor_order_id, size),
        )
        return cursor.fetchall()
~~~

The page size is clamped to a permitted range before being sent to PostgreSQL. The cursor values are bound parameters, not pasted into the SQL statement.

If the first page returns no rows, there is no next cursor. Otherwise, use the created_at and order_id values from the final row. Do not use the first row or an unrelated row from the page.

## Design a Cursor Token

An application programming interface (API) usually returns a cursor token rather than asking the client to send two database values as separate fields. The token can represent the last row's ordering values and any fixed filter context.

A cursor might encode:
- The last created_at value.
- The last order_id value.
- A version number for the cursor format.
- The active filter or tenant context when needed.

An encoded token is not automatically secure. Base64 only changes the representation; it does not prevent a client from reading or modifying the values. If a cursor must not be altered, use a signed token or store the cursor state server-side. Validate its structure and make sure it belongs to the current user and query.

Never trust a cursor as proof of permission to view a record. Apply normal authorisation rules to every page request.

## Keyset Pagination Is Not a Snapshot

Keyset pagination avoids repeatedly skipping a growing number of rows and is less sensitive to insertions before the cursor. However, it does not automatically give the user one frozen view of the database across several HTTP requests.

Rows can still be inserted, deleted, or updated between page requests. If a row's ordering value changes, it may move across the cursor boundary. For a stable feed, prefer immutable ordering keys such as a creation timestamp and primary key, and consider a first-page cutoff value to exclude later inserts.

For example, the first request can capture an as_of timestamp and include it in each later query:

~~~sql
SELECT order_id, created_at, customer_name, order_total
FROM application_order_feed_lab
WHERE created_at <= %s
  AND (created_at, order_id) < (%s, %s)
ORDER BY created_at DESC, order_id DESC
LIMIT %s;
~~~

The as_of value should be captured for the first page and reused. This prevents later-created rows from entering the same feed, but it is not a full database snapshot: deletions and updates can still change what a later request sees. Long-lived transactions across user browsing are usually not a suitable way to freeze an entire web session.

## Prefix Search with LIKE

A product search box may let a user type the start of a product name. A **prefix search** finds values that begin with the entered text.

SQL LIKE supports pattern matching. The percent sign means "any sequence of characters":

~~~sql
SELECT product_id, sku, product_name
FROM application_products_lab
WHERE product_name LIKE 'Note%'
ORDER BY product_name;
~~~

This finds names that begin with Note. The pattern can be supplied as a parameter from Python:

~~~python
prefix = "Note"

cursor.execute(
    """
    SELECT product_id, sku, product_name
    FROM application_products_lab
    WHERE product_name LIKE %s
    ORDER BY product_name
    """,
    (prefix + "%",),
)
~~~

The query is parameterised, so prefix does not become SQL syntax. However, LIKE has its own special characters. If a user types a percent sign or underscore and the product requirement says those characters should be treated literally, escape them before adding the final wildcard.

## Escape LIKE Wildcards When the Prefix Is Literal

In a LIKE pattern:
- Percent sign (%) matches any number of characters.
- Underscore (_) matches exactly one character.
- The chosen escape character represents those symbols literally.

The following function uses an exclamation mark as the escape character:

~~~python
def make_literal_prefix_pattern(prefix: str) -> str:
    escaped = (
        prefix
        .replace("!", "!!")
        .replace("%", "!%")
        .replace("_", "!_")
    )
    return escaped + "%"
~~~

Use it with a query that declares the same escape character:

~~~python
pattern = make_literal_prefix_pattern(user_prefix)

cursor.execute(
    """
    SELECT product_id, sku, product_name
    FROM application_products_lab
    WHERE product_name LIKE %s ESCAPE '!'
    ORDER BY product_name
    """,
    (pattern,),
)
~~~

A normal prefix such as Note becomes Note%. A prefix containing the percent sign is escaped so it matches a literal percent sign in the product name rather than acting as a wildcard.

The parameter is still bound separately. Escaping LIKE metacharacters controls pattern meaning; parameter binding protects the SQL statement structure. They solve different problems.

For case-insensitive matching, PostgreSQL offers ILIKE. Use it only when its case behaviour matches the product requirement and test the plan with representative data.

## Prefix Search and Indexes

A B-tree index can support some prefix LIKE searches, but whether PostgreSQL can use it depends on factors such as the collation, operator class, pattern, and query shape. Do not assume that every LIKE expression automatically uses an ordinary index.

For an application that frequently searches names by prefix, test the query with EXPLAIN. In some database configurations, a pattern operator class may be useful:

~~~sql
CREATE INDEX application_products_name_prefix_idx
ON application_products_lab (product_name text_pattern_ops);
~~~

This is an option to evaluate, not a universal index recipe. Confirm the relevant collation and compare the actual plan before keeping it.

A search for a substring anywhere in the text, such as %note%, is a different workload from a prefix search such as note%. Ordinary B-tree indexes are generally not the right tool for arbitrary substring search. PostgreSQL's trigram extension is one option for that use case, but it introduces its own storage and maintenance costs.

## Validate Search and Pagination Inputs

Even when values are parameterised, an application should apply sensible limits:

- Reject an empty prefix if an unbounded result would be expensive.
- Put a maximum length on search text.
- Clamp the page size to an allowed range.
- Validate cursor format and timestamps.
- Keep filtering rules tied to the signed-in user's permissions.
- Apply timeouts or other workload controls where appropriate.

A parameterised query can still be abused by a caller who asks for a very broad search or an excessively large page. Security and performance both require sensible product rules.

## Common Mistakes

| Mistake | Why it causes trouble | Better habit |
|---|---|---|
| Paginating without ORDER BY | Row order is not guaranteed | Use an explicit deterministic order |
| Sorting only by a non-unique timestamp | Rows tied on that value have no stable order | Add a unique tie-breaker |
| Using huge OFFSET values for a large feed | PostgreSQL may need to step over many preceding rows | Consider keyset pagination |
| Using a cursor from the first row rather than last row | The next page can overlap or skip data | Use the final row returned |
| Using a keyset comparison that does not match ORDER BY | Rows can be skipped or repeated | Match directions and NULL behaviour carefully |
| Assuming keyset pagination freezes the whole result set | Changes and deletions can still occur | Use immutable keys and a cutoff where needed |
| Trusting a cursor token as authorisation | A cursor is navigation state, not permission | Enforce access control on every request |
| Treating user % and _ as ordinary prefix characters | LIKE interprets them as pattern wildcards | Escape them when literal matching is required |
| Building the LIKE pattern with SQL concatenation | It reintroduces injection risk | Bind the finished pattern as a value |
| Assuming LIKE always uses a B-tree | Collation and expression details affect index use | Inspect EXPLAIN |
| Allowing unlimited page sizes or searches | Requests can overload the database | Validate and cap inputs |

## Practical Exercise

Use application_order_feed_lab and application_products_lab.

1. Fetch the first 25 orders using OFFSET pagination.
2. Fetch the next page with OFFSET 25.
3. Write the matching keyset query using created_at and order_id from the last row of page one.
4. Compare the two methods and explain why keyset pagination avoids scanning through an ever-growing offset.
5. Add a row with the same timestamp as another order and prove that order_id gives a stable tie-breaker.
6. Build a Psycopg function that returns the first page and a separate function that accepts the last-row cursor.
7. Search products using a parameterised LIKE prefix.
8. Modify the prefix function to escape percent signs, underscores, and the escape character.
9. Run EXPLAIN for the pagination and prefix queries and inspect whether PostgreSQL uses the intended index.
10. Explain why a cursor token does not replace authorisation.

### Answer Guidance

The keyset query should order by created_at DESC and order_id DESC and filter with a less-than comparison against the final row's pair of values. Both fields should be non-null for the simple tuple comparison shown. The prefix query should pass a pattern as a separate parameter. The literal-prefix function should escape !, %, and _ in the correct order before adding the trailing wildcard. Check the actual plan rather than promising a particular index scan.

## Knowledge Check

1. What is pagination?
2. Why must paginated results use a deterministic ORDER BY?
3. What does OFFSET do?
4. Why can a large OFFSET become expensive?
5. What is keyset pagination?
6. Why does a keyset cursor need a unique tie-breaker?
7. What values should the next-page cursor contain?
8. Does keyset pagination guarantee a frozen snapshot across requests?
9. What do % and _ mean in a LIKE pattern?
10. Why must literal LIKE wildcards be escaped separately from SQL parameter binding?

### Check Your Understanding

1. Splitting a large query result into smaller sets of rows.
2. A table has no guaranteed natural order; the database needs a defined order for page boundaries.
3. It skips a requested number of rows before returning the limited result.
4. The database may need to locate and step over many rows that will not be returned.
5. A method that uses the last returned row's ordering values to find the next page.
6. It defines a stable order when the main sort values tie.
7. The ordering values from the last row of the previous page, such as created_at and order_id.
8. No. Concurrent updates and deletions can still change later pages.
9. Percent matches any sequence of characters; underscore matches one character.
10. Parameter binding protects SQL syntax, while LIKE wildcard escaping controls how the pattern is interpreted.

## Summary

Pagination should be deterministic and should return only the rows an application needs. OFFSET is simple, but large offsets can require increasing amounts of work and can shift when data changes. Keyset pagination continues from the last row's ordering values and works best with a stable, unique, non-null ordering and a matching index. Prefix search uses LIKE with a bound pattern; escape percent and underscore when they should be literal characters. Validate page sizes, cursor state, and access rights, and inspect query plans before claiming that an index improves the workload.

## Key Terminology

| Term | Meaning |
|---|---|
| Pagination | Dividing a large result into smaller pages |
| OFFSET | Number of rows skipped before returning a result |
| Keyset pagination | Pagination that continues using the last row's ordering values |
| Cursor | Navigation state that identifies where the next page should continue |
| Tie-breaker | Unique or additional ordering value that resolves ties |
| Deterministic ordering | An order that gives every row a predictable position |
| Prefix search | Search for values that begin with a supplied text |
| LIKE | SQL pattern-matching operator |
| Wildcard | Pattern symbol that can match one or more characters |
| Escape character | Character used to treat a pattern symbol literally |
| ILIKE | PostgreSQL case-insensitive pattern-matching operator |
| text_pattern_ops | PostgreSQL B-tree operator class used for supported pattern operations |
| Trigram | Three-character sequence used by PostgreSQL's trigram search extension |
| Observation cutoff | Time boundary used to keep a result window consistent with a chosen reporting period |

## Further Reading

- [PostgreSQL Documentation: LIMIT and OFFSET](https://www.postgresql.org/docs/current/queries-limit.html)
- [PostgreSQL Documentation: Row and Array Comparisons](https://www.postgresql.org/docs/current/functions-comparisons.html#ROW-WISE-COMPARISON)
- [PostgreSQL Documentation: Pattern Matching](https://www.postgresql.org/docs/current/functions-matching.html)
- [PostgreSQL Documentation: Index Types and Operator Classes](https://www.postgresql.org/docs/current/indexes-opclass.html)
- [PostgreSQL Documentation: pg_trgm](https://www.postgresql.org/docs/current/pgtrgm.html)
- [Psycopg 3 Documentation: Passing Parameters to SQL Queries](https://www.psycopg.org/psycopg3/docs/basic/params.html)
