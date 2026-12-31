---
lesson_id: SQL-CH15-L03
title: "Date and Time Functions for Reporting Periods"
chapter_id: SQL-CH15
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 110
order: 3
tags: "sql,postgresql,date-time,interval,date-trunc,extract,time-zones,reporting"
---

# Date and Time Functions for Reporting Periods

## Why This Lesson Matters

Many business questions are really time questions. How many orders arrived today? Which month had the highest sales? How long did a customer wait between placing and completing an order? How many days passed between two events?

A database can store dates and timestamps, but reports need to group, compare, extract, and format them. PostgreSQL provides date/time functions and operators for these tasks. Incorrect time-zone assumptions or date boundaries can quietly move events into the wrong reporting day or month. This lesson focuses on reliable reporting periods, not just memorising function names.

## Learning Objectives

By the end of this lesson, you should be able to:

- Distinguish DATE, TIMESTAMP, and TIMESTAMPTZ.
- Use CURRENT_DATE and CURRENT_TIMESTAMP appropriately.
- Add and subtract dates, timestamps, and intervals.
- Extract date/time parts with EXTRACT.
- Group timestamps into periods with DATE_TRUNC.
- Format dates and timestamps for display with TO_CHAR.
- Convert between time zones deliberately.
- Filter reporting periods using inclusive start and exclusive end boundaries.
- Explain why time-zone and daylight-saving rules matter to reporting.

## Prerequisites

You should understand basic data types, comparisons, arithmetic, grouping, and aggregate functions. Chapters 9 and 14 introduced time-based reporting and expression building.

## DATE, TIMESTAMP, and TIMESTAMPTZ

A DATE stores a calendar date without a time of day. A TIMESTAMP stores a date and time without a time-zone designation. A TIMESTAMPTZ stores an instant in time with time-zone-aware input/output behaviour.

PostgreSQL normalises TIMESTAMPTZ values internally to an absolute instant and displays them using the session time zone. It does not preserve the original named time zone entered by the user. If an application must remember the customer's chosen zone, store that zone name separately.

| Type | What it represents | Example |
|---|---|---|
| DATE | Calendar day | 2026-12-31 |
| TIMESTAMP | Date and clock time without zone | 2026-12-31 14:30:00 |
| TIMESTAMPTZ | An instant interpreted with time-zone rules | 2026-12-31 14:30:00+05:30 |

![Date and timestamp types](../assets/07-date-timestamp-types.svg)

Choose the type according to the meaning of the information. A birthday is normally a DATE. A machine schedule may be a local TIMESTAMP if its zone is part of the schedule context. An order event that must be compared across regions is usually stored as TIMESTAMPTZ.

## Current Date and Time

PostgreSQL provides SQL-standard expressions for the current date and time:

~~~sql
SELECT
    CURRENT_DATE AS today,
    CURRENT_TIME AS local_time_now,
    CURRENT_TIMESTAMP AS current_instant;
~~~

CURRENT_TIMESTAMP and NOW() represent the start time of the current transaction. They remain constant throughout that transaction. This is useful when a group of changes should share one consistent timestamp.

STATEMENT_TIMESTAMP() returns the start time of the current statement. CLOCK_TIMESTAMP() returns the actual wall-clock time when it is called and can change during one statement. Use the one that matches the meaning you need; a timestamp for transaction consistency is not the same as a continuously changing clock.

Avoid storing the text literal 'now' in a long-lived view or prepared expression. PostgreSQL warns that special date/time input strings can be converted to a fixed value when the expression is defined. Use CURRENT_TIMESTAMP or an appropriate current-time function when the value must be evaluated at execution time.

## Date Arithmetic and INTERVAL

Dates and timestamps can be combined with intervals. An INTERVAL represents a length of time such as 3 days or 2 hours:

~~~sql
SELECT
    DATE '2026-12-31' + 7 AS one_week_later,
    DATE '2026-12-31' - 10 AS ten_days_earlier,
    TIMESTAMP '2026-12-31 09:00:00'
        + INTERVAL '2 hours 30 minutes' AS later_time;
~~~

Subtracting one date from another returns the number of days between them:

~~~sql
SELECT
    DATE '2026-12-31' - DATE '2026-12-01' AS days_between;
~~~

You can also subtract timestamps to obtain an interval:

~~~sql
SELECT
    TIMESTAMP '2026-12-31 12:00'
      - TIMESTAMP '2026-12-31 09:30' AS elapsed_time;
~~~

Month intervals need care. A month does not have a fixed number of days. Adding one month to a date near the end of a month can produce a result adjusted to the final valid day of the target month. Do not replace calendar-month rules with a fixed 30-day assumption.

## EXTRACT: Read a Date or Time Part

EXTRACT returns one field from a date, timestamp, time, or interval:

~~~sql
SELECT
    EXTRACT(YEAR FROM TIMESTAMP '2026-12-31 14:25:00') AS year_number,
    EXTRACT(MONTH FROM TIMESTAMP '2026-12-31 14:25:00') AS month_number,
    EXTRACT(DOW FROM DATE '2026-12-31') AS weekday_sunday_zero,
    EXTRACT(ISODOW FROM DATE '2026-12-31') AS weekday_monday_one;
~~~

Useful fields include YEAR, QUARTER, MONTH, DAY, HOUR, MINUTE, SECOND, DOW, and ISODOW. DOW numbers Sunday as 0 through Saturday as 6. ISODOW numbers Monday as 1 through Sunday as 7. Choose deliberately when creating weekday reports.

EXTRACT returns a numeric value. It is useful for filters and group labels, but extracting only a month number loses the year. January 2025 and January 2026 would both have month number 1. Include the year or group by a full period value when time spans multiple years.

## DATE_TRUNC: Group by a Reporting Period

DATE_TRUNC rounds a timestamp down to the beginning of a chosen period. It can return the start of a second, hour, day, week, month, quarter, or year:

~~~sql
SELECT
    DATE_TRUNC('month', TIMESTAMP '2026-12-31 14:25:00')
        AS month_start,
    DATE_TRUNC('quarter', TIMESTAMP '2026-12-31 14:25:00')
        AS quarter_start;
~~~

For a report, use DATE_TRUNC to create a stable grouping key. When the source is TIMESTAMPTZ, pass the business reporting zone explicitly if it differs from the session TimeZone:

~~~sql
SELECT
    DATE_TRUNC(
        'month',
        TIMESTAMPTZ '2026-12-31 20:00:00+00',
        'Asia/Kolkata'
    ) AS kolkata_month_start;
~~~

The instant is after midnight on January 1 in Kolkata, so this returns the start of the January reporting month in that zone.

~~~sql
WITH sample_orders(created_at, order_total) AS (
    VALUES
        (TIMESTAMP '2026-11-02 09:15', 1200::numeric),
        (TIMESTAMP '2026-11-18 15:10', 850::numeric),
        (TIMESTAMP '2026-12-03 12:05', 2100::numeric)
)
SELECT
    DATE_TRUNC('month', created_at) AS month_start,
    SUM(order_total) AS monthly_revenue
FROM sample_orders
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month_start;
~~~

This groups records into months rather than returning one row per order. If the source is TIMESTAMPTZ, the time zone used to determine the period boundary matters. PostgreSQL supports an explicit time-zone argument to DATE_TRUNC for timestamptz input in current versions. Use the reporting zone rather than assuming the database server's session zone is always correct.

![Date truncation into reporting periods](../assets/08-date-trunc-periods.svg)

## TO_CHAR: Format a Value for Display

TO_CHAR converts a date, timestamp, or number into formatted text. For example:

~~~sql
SELECT
    TO_CHAR(
        TIMESTAMP '2026-12-31 14:25:00',
        'DD Mon YYYY'
    ) AS display_date,
    TO_CHAR(
        TIMESTAMP '2026-12-31 14:25:00',
        'HH12:MI AM'
    ) AS display_time;
~~~

TO_CHAR is useful for presentation. It returns text, not a date or timestamp. Avoid using formatted date strings as the primary value for sorting or date arithmetic. Keep the typed date/time value for calculations and format it only when the result is intended for display.

## Time Zones and Local Reporting Days

A global application may record orders from several regions. A timestamp close to midnight UTC can belong to the previous or next calendar day in a local reporting zone.

The AT TIME ZONE operator converts values between local clock representations and time-zone-aware instants. For example, if created_at is TIMESTAMPTZ, this expression displays the local clock time in a chosen zone:

~~~sql
SELECT
    created_at,
    created_at AT TIME ZONE 'Asia/Kolkata' AS kolkata_local_time
FROM (
    VALUES (TIMESTAMPTZ '2026-12-31 20:00:00+00')
) AS events(created_at);
~~~

When converting a local timestamp to a TIMESTAMPTZ, PostgreSQL interprets that local wall-clock value using the named time zone. Time-zone conversions around daylight-saving transitions can be ambiguous or non-existent in some regions. For operational systems, store a clear instant and define the business time zone used for reporting.

![Time-zone conversion](../assets/09-time-zone-reporting.svg)

## Filter a Reporting Period Safely

A common report needs all orders in one calendar month. Avoid building a condition that casts the timestamp column to a date for every row. Instead, use a start boundary and an exclusive end boundary:

~~~sql
SELECT
    order_id,
    order_created_at,
    customer_name
FROM shop_ops.orders
WHERE order_created_at >= TIMESTAMPTZ '2026-12-01 00:00:00+05:30'
  AND order_created_at <  TIMESTAMPTZ '2027-01-01 00:00:00+05:30'
ORDER BY order_created_at;
~~~

This example defines December using the +05:30 offset. The start is included; the first instant of the next month is excluded. This avoids guessing the last representable time of the month and works regardless of timestamp fractional precision.

For another reporting zone, calculate the correct start and next-period boundary in that zone. Keep the original timestamp column unwrapped in the comparison so an ordinary index on that column can remain useful.

![Half-open reporting period](../assets/10-half-open-date-range.svg)

## Common Mistakes

- **Using TIMESTAMP when the event is a global instant.** Choose TIMESTAMPTZ where cross-zone comparison is required.
- **Assuming TIMESTAMPTZ remembers the original named zone.** Store the zone name separately if it is a business attribute.
- **Assuming CURRENT_TIMESTAMP changes during a transaction.** It represents the transaction start time.
- **Grouping only by month number.** Include year or a complete period key.
- **Formatting before calculations.** TO_CHAR returns text; keep typed values for sorting and arithmetic.
- **Using an inclusive end such as 23:59:59.** Use a half-open period with an exclusive next-period boundary.
- **Ignoring the reporting time zone.** Local dates and day boundaries depend on the zone.
- **Assuming every month contains 30 days.** Use calendar intervals and explicit month boundaries.

## Practice Exercises

### Exercise A — Extract a reporting year and month

Use EXTRACT to return year and month from a timestamp.

### Exercise B — Group dates by month

Use DATE_TRUNC to group three inline order events into monthly totals.

### Exercise C — Format a timestamp

Use TO_CHAR to display a timestamp as day, abbreviated month, year, and 12-hour time.

### Exercise D — Define a local monthly report

Write a half-open filter for December 2026 in the Asia/Kolkata time zone.

## Worked Answers

**Exercise A**

~~~sql
SELECT
    EXTRACT(YEAR FROM TIMESTAMP '2026-12-31 14:25') AS year_number,
    EXTRACT(MONTH FROM TIMESTAMP '2026-12-31 14:25') AS month_number;
~~~

**Exercise B**

~~~sql
WITH orders(created_at, order_total) AS (
    VALUES
        (TIMESTAMP '2026-11-02 09:00', 100::numeric),
        (TIMESTAMP '2026-11-20 11:00', 200::numeric),
        (TIMESTAMP '2026-12-01 12:00', 300::numeric)
)
SELECT DATE_TRUNC('month', created_at) AS month_start,
       SUM(order_total) AS total
FROM orders
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month_start;
~~~

**Exercise C**

~~~sql
SELECT TO_CHAR(
    TIMESTAMP '2026-12-31 14:25',
    'DD Mon YYYY, HH12:MI AM'
);
~~~

**Exercise D**

~~~sql
WHERE order_created_at >= TIMESTAMPTZ '2026-12-01 00:00:00+05:30'
  AND order_created_at <  TIMESTAMPTZ '2027-01-01 00:00:00+05:30'
~~~

## Summary

Date and time functions turn stored timestamps into useful reporting periods. Use DATE for a calendar day, TIMESTAMP for a zone-free clock value, and TIMESTAMPTZ for an instant that must be compared across time zones. EXTRACT reads parts, DATE_TRUNC creates period keys, INTERVAL performs time arithmetic, and TO_CHAR formats values for display. Define the reporting time zone and prefer inclusive-start, exclusive-end filters.

## Key Terminology

- **DATE:** A calendar date without a time.
- **TIMESTAMP:** A date and time without an attached time zone.
- **TIMESTAMPTZ:** A timestamp representing an instant interpreted with time-zone rules.
- **INTERVAL:** A length of time such as 3 days or 2 hours.
- **Reporting period:** A defined time window used for grouping or filtering data.
- **DATE_TRUNC:** A function that moves a timestamp to the start of a chosen period.
- **Half-open interval:** A range that includes its start and excludes its end.
- **Time zone:** A regional rule set that maps local clock values to instants, including daylight-saving rules where applicable.

## Knowledge Check

1. What is the difference between DATE and TIMESTAMP?
2. What does TIMESTAMPTZ represent, and does it store the original named zone?
3. Why does CURRENT_TIMESTAMP remain constant during a transaction?
4. What does EXTRACT(ISODOW ...) return for Monday?
5. Why can grouping only by EXTRACT(MONTH ...) combine different years?
6. What does DATE_TRUNC('month', value) return?
7. Why should TO_CHAR generally be used for display rather than filtering?
8. What is the advantage of a half-open date range?
9. Why does a local reporting day depend on the reporting time zone?
10. What must be decided when a timestamp is converted to a local time zone?

## Further Reading

- [PostgreSQL Date/Time Functions and Operators](https://www.postgresql.org/docs/current/functions-datetime.html)
- [PostgreSQL Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html)
- [PostgreSQL Formatting Functions](https://www.postgresql.org/docs/current/functions-formatting.html)
