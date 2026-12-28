---
lesson_id: SQL-CH09-L02
title: "Dates and Times without Fear"
chapter_id: SQL-CH09
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 2
tags: "sql,postgresql,date,time,timestamp,timestamptz,interval,time-zone"
---

# Dates and Times without Fear

## Why This Lesson Matters

A report may ask for orders placed yesterday, sales per month, the time between two events, or the number of customers who returned within 30 days. These sound like simple questions, but date and time mistakes can put records in the wrong day, count an extra midnight, or shift an event when it is displayed in another time zone.

A date is like a calendar square: it tells you which day, but not the exact moment. A timestamp is like a clock reading attached to a date. A time zone tells you how a local clock relates to a shared global timeline.

This lesson builds on the data types introduced earlier and teaches the practical date and time operations used in analytical SQL.

## Learning Objectives

By the end of this lesson, you should be able to:

- Distinguish DATE, TIME, TIMESTAMP, TIMESTAMPTZ, and INTERVAL.
- Filter timestamp ranges using safe inclusive-start and exclusive-end boundaries.
- Extract parts of dates and group timestamps into reporting periods.
- Add and subtract dates, timestamps, and intervals correctly.
- Convert between local clock time and a time-zone-aware instant.
- Explain why a calendar day is not always exactly 24 hours.
- Build a month calendar using generate_series.

## Prerequisites

You should understand SELECT, WHERE, GROUP BY, data types, and basic window functions. The examples use PostgreSQL.

## The Main Date and Time Types

PostgreSQL has different types because a calendar date, a time on a clock, and a moment on a global timeline are not interchangeable.

| Type | What it represents | Example |
|---|---|---|
| DATE | Calendar day only | 2026-12-28 |
| TIME | Clock time without a date | 14:30:00 |
| TIMESTAMP | Date and clock time without a time zone | 2026-12-28 14:30:00 |
| TIMESTAMPTZ | A moment in time, stored internally as an instant and displayed using a time zone | 2026-12-28 14:30:00+05:30 |
| INTERVAL | A length of time or calendar period | 7 days 02:00:00 |

Use DATE for a birthday or invoice date when the time of day is not part of the fact. Use TIMESTAMPTZ for an event that happened at a particular instant, such as a payment, order, login, or sensor reading.

TIMESTAMPTZ does not preserve the original time-zone name a user entered. PostgreSQL stores the instant and displays it using the session's TimeZone setting. If an application must remember the location's named time zone—for example, a future appointment scheduled in a city—store that name separately.

## Use Typed Literals

Typed literals make examples clear and prevent the database from having to guess the intended type:

~~~sql
SELECT
    DATE '2026-12-28' AS calendar_day,
    TIME '14:30:00' AS local_clock_time,
    TIMESTAMP '2026-12-28 14:30:00' AS local_timestamp,
    TIMESTAMPTZ '2026-12-28 14:30:00+05:30' AS exact_instant,
    INTERVAL '7 days 2 hours' AS duration;
~~~

A value such as TIMESTAMP '2026-12-28 14:30:00' has no time-zone information. A value such as TIMESTAMPTZ '2026-12-28 14:30:00+05:30' identifies an instant using the supplied offset.

Do not append a time-zone offset to a TIMESTAMP WITHOUT TIME ZONE and assume PostgreSQL will preserve it as part of that type. Choose the type that reflects the fact being recorded.

## Filter a Day Using a Half-Open Range

A common reporting request is: "Show every order placed on 28 December in Srinagar local time."

A tempting filter is:

~~~sql
WHERE ordered_at::date = DATE '2026-12-28'
~~~

When ordered_at is TIMESTAMPTZ, casting it to DATE uses the session time zone. The result can change when the database session's TimeZone setting changes. The cast can also make it harder to use a normal index on the timestamp column.

A more explicit and reliable pattern is a **half-open interval**: include the start and exclude the end.

~~~sql
SELECT
    order_id,
    customer_id,
    ordered_at
FROM normalised_orders
WHERE ordered_at >= (
        TIMESTAMP '2026-12-28 00:00:00'
        AT TIME ZONE 'Asia/Kolkata'
    )
  AND ordered_at < (
        TIMESTAMP '2026-12-29 00:00:00'
        AT TIME ZONE 'Asia/Kolkata'
    )
ORDER BY ordered_at;
~~~

The lower boundary is midnight at the start of 28 December in Asia/Kolkata. The upper boundary is midnight at the start of the next local date. Both boundaries are converted to TIMESTAMPTZ instants before comparing with ordered_at.

Why not use BETWEEN? BETWEEN includes both endpoints. If the end were 23:59:59, it could miss fractional seconds after that value. If the end were midnight on the next day, it could include an unwanted row at that exact next midnight. The half-open pattern handles any timestamp precision cleanly.

It is also useful for months:

~~~sql
WHERE ordered_at >= TIMESTAMPTZ '2026-12-01 00:00:00+05:30'
  AND ordered_at <  TIMESTAMPTZ '2027-01-01 00:00:00+05:30'
~~~

Use explicit boundaries in the required reporting time zone. Avoid relying on an implicit session setting for business-critical date boundaries.

## Convert Between Time Zones

The **time zone** is the set of rules that maps local clock readings to instants. A fixed UTC offset such as +05:30 is not always enough for places that observe daylight-saving changes. A named zone such as Asia/Kolkata or America/New_York carries the region's rules.

PostgreSQL's AT TIME ZONE operator works in two directions:

- TIMESTAMP without time zone AT TIME ZONE 'Zone' interprets the clock reading in that zone and returns a TIMESTAMPTZ instant.
- TIMESTAMPTZ AT TIME ZONE 'Zone' converts the instant to the local clock reading in that zone and returns a TIMESTAMP without time zone.

Examples:

~~~sql
-- Interpret 9:00 AM as a local clock reading in Srinagar.
SELECT
    TIMESTAMP '2026-12-28 09:00:00'
    AT TIME ZONE 'Asia/Kolkata' AS event_instant;

-- Display an instant as the local clock reading in Kolkata.
SELECT
    TIMESTAMPTZ '2026-12-28 03:30:00+00'
    AT TIME ZONE 'Asia/Kolkata' AS kolkata_clock_time;
~~~

The first query attaches the named zone's rules to a local timestamp. The second query converts a global instant into a local timestamp for display. The second result no longer carries a time-zone value; it is simply the wall-clock representation in that zone.

When working with users in different regions, store actual event instants in TIMESTAMPTZ. Convert for reporting and display at the application boundary or use an explicit zone in the query. Do not assume every database session has the correct TimeZone setting.

## Extract Parts of a Date or Timestamp

EXTRACT reads one component of a date, time, timestamp, or interval:

~~~sql
SELECT
    EXTRACT(YEAR FROM DATE '2026-12-28') AS calendar_year,
    EXTRACT(MONTH FROM DATE '2026-12-28') AS calendar_month,
    EXTRACT(DOW FROM DATE '2026-12-28') AS day_of_week,
    EXTRACT(HOUR FROM TIME '14:30:00') AS hour_of_day;
~~~

For a TIMESTAMPTZ, remember that the displayed calendar components depend on the time zone in which the value is interpreted. If a business report uses a named local zone, convert to that local clock representation before extracting the month or date.

For example, count orders by local calendar month in India:

~~~sql
SELECT
    date_trunc(
        'month',
        ordered_at AT TIME ZONE 'Asia/Kolkata'
    )::date AS india_month,
    COUNT(*) AS order_count
FROM normalised_orders
GROUP BY 1
ORDER BY 1;
~~~

The AT TIME ZONE conversion produces the local timestamp in Asia/Kolkata. DATE_TRUNC moves it to the beginning of that local month, and the cast to DATE gives a simple month label.

## DATE_TRUNC: Group by a Calendar Period

DATE_TRUNC rounds a date/time value down to a chosen calendar boundary. It is like putting each event into the calendar folder for its month, day, or hour.

Common fields include:
- minute
- hour
- day
- week
- month
- quarter
- year

Example monthly order report:

~~~sql
SELECT
    date_trunc(
        'month',
        o.ordered_at AT TIME ZONE 'Asia/Kolkata'
    )::date AS order_month,
    COUNT(DISTINCT o.order_id) AS orders,
    SUM(oi.quantity * oi.unit_price_at_sale) AS sales_total
FROM normalised_orders AS o
JOIN normalised_order_items AS oi
    ON oi.order_id = o.order_id
WHERE o.ordered_at >= (
        TIMESTAMP '2026-01-01 00:00:00'
        AT TIME ZONE 'Asia/Kolkata'
    )
  AND o.ordered_at < (
        TIMESTAMP '2026-07-01 00:00:00'
        AT TIME ZONE 'Asia/Kolkata'
    )
GROUP BY 1
ORDER BY order_month;
~~~

This example assumes order_reporting_source exposes ordered_at and order_total. If ordered_at is TIMESTAMPTZ and the report must use a particular local month, convert it using AT TIME ZONE first, as shown in the India example. Do not group timestamps by their displayed local appearance without choosing the intended reporting zone.

## Date and Time Arithmetic

PostgreSQL supports adding and subtracting intervals:

~~~sql
SELECT
    DATE '2026-12-28' + 7 AS one_week_later,
    TIMESTAMP '2026-12-28 09:00:00' + INTERVAL '2 hours' AS later_clock_time,
    TIMESTAMPTZ '2026-12-28 03:30:00+00' + INTERVAL '1 day' AS next_calendar_day;
~~~

Subtracting two DATE values produces a number of days. Subtracting two timestamps produces an interval:

~~~sql
SELECT
    DATE '2026-12-28' - DATE '2026-12-21' AS days_between,
    TIMESTAMP '2026-12-28 12:00:00'
      - TIMESTAMP '2026-12-28 09:30:00' AS elapsed_interval,
    EXTRACT(EPOCH FROM (
        TIMESTAMPTZ '2026-12-28 12:00:00+05:30'
        - TIMESTAMPTZ '2026-12-28 06:30:00+00'
    )) AS elapsed_seconds;
~~~

The two timestamps in the last expression identify the same instant, so the elapsed seconds are zero. This illustrates why an explicit offset matters when comparing global instants.

INTERVAL can contain calendar months and days as well as time units. A month is not a fixed number of seconds. Adding one month to 31 January can produce a date at the end of February rather than a fixed 30-day offset. Use calendar arithmetic for calendar questions and elapsed seconds for elapsed-time questions.

## A Calendar Day Is Not Always 24 Hours

In places that observe daylight-saving time, local clocks can move forward or backward. A local calendar day can therefore contain 23 or 25 elapsed hours.

PostgreSQL distinguishes adding INTERVAL '1 day' from INTERVAL '24 hours' to a TIMESTAMPTZ in a time zone with daylight-saving rules. The first is calendar-oriented; the second represents 24 elapsed hours.

This example uses a zone that observes daylight-saving changes:

~~~sql
SET TIME ZONE 'America/New_York';

SELECT
    TIMESTAMPTZ '2026-03-07 12:00:00-05' + INTERVAL '1 day'
        AS same_local_clock_tomorrow,
    TIMESTAMPTZ '2026-03-07 12:00:00-05' + INTERVAL '24 hours'
        AS exactly_24_hours_later;

SET TIME ZONE 'UTC';
~~~

The local clock moves forward in that region during the example's date range. The results differ because a calendar day and 24 elapsed hours answer different questions. The session TimeZone setting controls how the TIMESTAMPTZ values are displayed and affects calendar-day arithmetic.

Do not apply this distinction mechanically to a zone that does not change its clock. The correct rule is to use calendar intervals when the business question is about local calendar days, and elapsed-time units when it is about exact duration.

## AGE and EXTRACT: Human Periods versus Elapsed Time

AGE calculates a symbolic interval expressed in years, months, and days:

~~~sql
SELECT AGE(
    DATE '2026-12-28',
    DATE '2000-05-10'
) AS age_in_calendar_units;
~~~

It is useful for calendar-oriented questions but is not simply a count of elapsed seconds. Months have different lengths, so a period with a month component is not a fixed duration.

For elapsed time between timestamps, subtract the values or use EXTRACT(EPOCH FROM interval):

~~~sql
SELECT EXTRACT(
    EPOCH FROM (
        TIMESTAMPTZ '2026-12-28 12:00:00+00'
        - TIMESTAMPTZ '2026-12-28 10:30:00+00'
    )
) / 60 AS elapsed_minutes;
~~~

This returns 90.0 minutes. Choose AGE for human calendar periods and epoch arithmetic for elapsed-duration measurements.

## Generate a Calendar Series

GENERATE_SERIES returns a sequence of values. Think of it as asking PostgreSQL to lay out each calendar page before filling it with totals.

~~~sql
SELECT month_start::date
FROM generate_series(
    TIMESTAMP '2026-01-01',
    TIMESTAMP '2026-06-01',
    INTERVAL '1 month'
) AS months(month_start)
ORDER BY month_start;
~~~

To combine the calendar with monthly sales, generate the months first and LEFT JOIN the aggregated result:

~~~sql
WITH months AS (
    SELECT month_start::date AS month_start
    FROM generate_series(
        TIMESTAMP '2026-01-01',
        TIMESTAMP '2026-06-01',
        INTERVAL '1 month'
    ) AS calendar(month_start)
),
monthly_sales AS (
    SELECT
        date_trunc(
            'month',
            o.ordered_at AT TIME ZONE 'Asia/Kolkata'
        )::date AS month_start,
        SUM(oi.quantity * oi.unit_price_at_sale) AS sales_total
    FROM normalised_orders AS o
    JOIN normalised_order_items AS oi
        ON oi.order_id = o.order_id
    WHERE o.ordered_at >= (
            TIMESTAMP '2026-01-01 00:00:00'
            AT TIME ZONE 'Asia/Kolkata'
        )
      AND o.ordered_at < (
            TIMESTAMP '2026-07-01 00:00:00'
            AT TIME ZONE 'Asia/Kolkata'
        )
    GROUP BY 1
)
SELECT
    m.month_start,
    COALESCE(s.sales_total, 0) AS sales_total
FROM months AS m
LEFT JOIN monthly_sales AS s
    ON s.month_start = m.month_start
ORDER BY m.month_start;
~~~

This example assumes order_reporting_source. It uses timestamps without time zone for simplicity. For a real TIMESTAMPTZ source, define the reporting zone and construct the half-open boundaries in that zone. COALESCE turns a missing monthly total into zero for display; it does not mean the source table contained a known zero sale.

## Common Mistakes

| Mistake | Why it is a problem | Better habit |
|---|---|---|
| Using TIMESTAMP for a global event instant | It contains no zone information | Store an event instant in TIMESTAMPTZ |
| Assuming TIMESTAMPTZ stores the original zone name | It stores the instant, not the supplied named zone | Store the business time-zone name separately when needed |
| Casting a TIMESTAMPTZ to DATE without considering the session zone | Rows can fall on different local dates in different sessions | Use explicit local-time boundaries |
| Filtering with an inclusive BETWEEN end date/time | It can include the next boundary or miss fractional seconds | Use start-inclusive, end-exclusive ranges |
| Using fixed UTC offsets for every region | Daylight-saving rules can change the offset | Use named time zones |
| Treating a month as 30 days | Calendar months have different lengths | Use calendar intervals or month boundaries |
| Assuming every local day has 24 elapsed hours | Daylight-saving transitions can change the day length | Distinguish calendar days from elapsed hours |
| Grouping TIMESTAMPTZ by session-local month accidentally | Reports may use the wrong business calendar | Convert to the required zone before DATE_TRUNC |
| Treating AGE as exact seconds | AGE is a symbolic calendar interval | Use timestamp subtraction and epoch for elapsed time |

## Practical Exercise

Use a disposable table:

~~~sql
CREATE TABLE timestamp_events_lab (
    event_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    event_name TEXT NOT NULL,
    occurred_at TIMESTAMPTZ NOT NULL
);

INSERT INTO timestamp_events_lab (event_name, occurred_at)
VALUES
    ('morning order', TIMESTAMPTZ '2026-12-28 03:15:00+00'),
    ('midday order', TIMESTAMPTZ '2026-12-28 08:45:00+00'),
    ('evening order', TIMESTAMPTZ '2026-12-28 16:10:00+00');
~~~

Complete these tasks:

1. Display each event in UTC and Asia/Kolkata local time.
2. Filter events that occurred on the local date 28 December 2026 in Asia/Kolkata using a half-open range.
3. Group the events by their India-local day.
4. Calculate the elapsed interval between the earliest and latest event.
5. Generate a series of months from January through June 2026.
6. Explain why filtering occurred_at::date can depend on the session TimeZone.
7. Explain why a local day in a daylight-saving region might not equal 24 elapsed hours.

### Answer Guidance

Use occurred_at AT TIME ZONE 'UTC' and occurred_at AT TIME ZONE 'Asia/Kolkata' for local clock representations. Build the local day range by converting both local midnights with AT TIME ZONE 'Asia/Kolkata' and comparing the original TIMESTAMPTZ column using >= and <. For elapsed time, subtract MIN(occurred_at) from MAX(occurred_at). Use GENERATE_SERIES with timestamp values and a one-month interval to create calendar months.

## Knowledge Check

1. What is the difference between DATE and TIMESTAMPTZ?
2. Does TIMESTAMPTZ remember the original named zone?
3. What does AT TIME ZONE do for a timestamp without a time zone?
4. What does AT TIME ZONE do for a timestamp with a time zone?
5. Why is a half-open range useful for filtering a day?
6. What does DATE_TRUNC do?
7. How is EXTRACT different from DATE_TRUNC?
8. Why is INTERVAL '1 day' not always the same as INTERVAL '24 hours'?
9. When is AGE useful, and when should timestamp subtraction be used?
10. What does GENERATE_SERIES help create?

### Check Your Understanding

1. DATE stores a calendar day; TIMESTAMPTZ represents a moment on the global timeline.
2. No. It stores the instant; the original zone name must be stored separately if needed.
3. It interprets the local clock reading in the named zone and returns a TIMESTAMPTZ instant.
4. It displays the instant as a local clock reading in the named zone and returns a timestamp without time zone.
5. It includes all values from the start and excludes the next period boundary, without relying on an assumed timestamp precision.
6. It moves a date/time value down to the start of a chosen unit such as month or day.
7. EXTRACT reads a component such as year or hour; DATE_TRUNC groups a value at a chosen boundary.
8. A local calendar day can cross a daylight-saving change and contain a different number of elapsed hours.
9. AGE is for symbolic calendar periods; timestamp subtraction and epoch extraction are for elapsed duration.
10. A sequence of numeric or date/time values, such as a calendar of months.

## Summary

Choose date/time types according to what the value means. Use DATE for a calendar day and TIMESTAMPTZ for an instant. Use half-open timestamp ranges for reliable filters, convert explicitly to the reporting time zone, and use DATE_TRUNC for calendar grouping. INTERVAL, AGE, and timestamp subtraction serve different kinds of time calculations. Generate a calendar series when reports must show empty periods. Most date errors begin when a query does not state which calendar or time zone defines the business question.

## Key Terminology

| Term | Meaning |
|---|---|
| DATE | Calendar day without a time of day |
| TIME | Clock time without a date |
| TIMESTAMP | Date and clock time without time-zone information |
| TIMESTAMPTZ | Time-zone-aware representation of a moment in time |
| Time zone | Rules mapping local clock readings to instants |
| UTC offset | Difference between a local clock and UTC at a particular time |
| INTERVAL | Length of time or calendar period |
| Half-open range | Range that includes its start and excludes its end |
| AT TIME ZONE | Operator that interprets or displays a timestamp in a named time zone |
| DATE_TRUNC | Function that truncates a date/time value to a calendar boundary |
| EXTRACT | Function that reads one component from a date/time or interval |
| AGE | Function that calculates a symbolic calendar interval |
| GENERATE_SERIES | Function that returns a sequence of values |
| Daylight saving time | Clock-rule change that can make local days shorter or longer |

## Further Reading

- [PostgreSQL Documentation: Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html)
- [PostgreSQL Documentation: Date/Time Functions and Operators](https://www.postgresql.org/docs/current/functions-datetime.html)
- [PostgreSQL Documentation: Series Generating Functions](https://www.postgresql.org/docs/current/functions-srf.html)
- [PostgreSQL Documentation: Time Zones](https://www.postgresql.org/docs/current/datatype-datetime.html#DATATYPE-TIMEZONES)
