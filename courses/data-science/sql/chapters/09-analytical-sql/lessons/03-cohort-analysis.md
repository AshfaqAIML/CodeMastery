---
lesson_id: SQL-CH09-L03
title: "Cohort Analysis"
chapter_id: SQL-CH09
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 65
order: 3
tags: "sql,postgresql,cohort-analysis,retention,activation,monthly-reporting"
---

# Cohort Analysis

## Why This Lesson Matters

A shop owner may ask, "Of the customers who first signed up in January, how many came back in February, March, and April?" A simple monthly customer count cannot answer this question because it mixes customers who joined at different times.

A **cohort** is a group of people or records that share a starting event during the same period. Think of students who begin a course in January: you can follow that intake group over the following months and ask how many remain active. Cohort analysis makes that comparison possible.

In this lesson, you will build a monthly retention report using PostgreSQL. The important work is not just writing a COUNT. You must define the starting event, the activity that counts as a return, the cohort-size denominator, the reporting time zone, and the months that have actually had time to occur.

## Learning Objectives

By the end of this lesson, you should be able to:

- Define a cohort using a user's first qualifying event or signup period.
- Assign each user to a cohort month.
- Calculate cohort size and distinct active users by month.
- Build a cohort retention matrix with missing periods represented clearly.
- Calculate retention percentages using a consistent denominator.
- Avoid common errors caused by duplicate events, time zones, and immature cohorts.
- Explain the limits of a retention table.

## Prerequisites

You should understand GROUP BY, COUNT DISTINCT, CTEs, date/time functions, and the difference between calendar months and exact durations.

## What Is a Cohort?

A cohort groups entities according to a shared starting point. Common examples include:

- Users who registered in the same month.
- Customers who made their first purchase in the same week.
- Accounts activated in the same campaign.
- Patients who began a programme in the same period.

The group should be based on a clearly defined event. A signup cohort asks when a user registered. A first-purchase cohort asks when the user first bought something. They answer different questions.

For this lesson, the cohort-start event is account signup. The activity that counts as retention is a meaningful return event recorded after signup. In a real product, exclude background events such as automatic notifications if they do not represent user activity.

## The Cohort Retention Table

A cohort report usually has these parts:

| Field | Meaning |
|---|---|
| cohort_month | Month in which users joined the cohort |
| cohort_size | Number of distinct users in that cohort |
| month_number | Number of calendar months after the cohort month |
| active_users | Distinct cohort users active in that period |
| retention_rate | Active users divided by the original cohort size |

Month 0 is the cohort's starting month. Month 1 is the following calendar month, month 2 is two months later, and so on.

A retention rate of 40% in month 2 means that 40% of the cohort's original users had at least one qualifying activity during the second calendar month after joining. It does not mean they were active every day or remained continuously active.

## Create a Small Practice Dataset

Create one table for users and one for activity. This keeps the signup fact separate from the events that happen later.

~~~sql
CREATE TABLE cohort_users_lab (
    user_id BIGINT PRIMARY KEY,
    signed_up_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE cohort_activity_lab (
    activity_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL
        REFERENCES cohort_users_lab (user_id),
    activity_name TEXT NOT NULL,
    occurred_at TIMESTAMPTZ NOT NULL
);

INSERT INTO cohort_users_lab (user_id, signed_up_at)
VALUES
    (1, TIMESTAMPTZ '2026-01-05 09:00:00+05:30'),
    (2, TIMESTAMPTZ '2026-01-20 14:00:00+05:30'),
    (3, TIMESTAMPTZ '2026-02-02 10:00:00+05:30'),
    (4, TIMESTAMPTZ '2026-02-15 11:30:00+05:30'),
    (5, TIMESTAMPTZ '2026-03-01 08:30:00+05:30');

INSERT INTO cohort_activity_lab (user_id, activity_name, occurred_at)
VALUES
    (1, 'account_opened', TIMESTAMPTZ '2026-01-05 09:05:00+05:30'),
    (1, 'product_used',   TIMESTAMPTZ '2026-01-18 12:00:00+05:30'),
    (1, 'product_used',   TIMESTAMPTZ '2026-02-07 10:00:00+05:30'),
    (1, 'product_used',   TIMESTAMPTZ '2026-03-08 10:00:00+05:30'),
    (2, 'account_opened', TIMESTAMPTZ '2026-01-20 14:05:00+05:30'),
    (2, 'product_used',   TIMESTAMPTZ '2026-02-03 15:00:00+05:30'),
    (3, 'account_opened', TIMESTAMPTZ '2026-02-02 10:05:00+05:30'),
    (3, 'product_used',   TIMESTAMPTZ '2026-02-25 16:00:00+05:30'),
    (3, 'product_used',   TIMESTAMPTZ '2026-03-02 17:00:00+05:30'),
    (4, 'account_opened', TIMESTAMPTZ '2026-02-15 11:35:00+05:30'),
    (5, 'account_opened', TIMESTAMPTZ '2026-03-01 08:35:00+05:30'),
    (5, 'product_used',   TIMESTAMPTZ '2026-03-23 13:00:00+05:30');
~~~

All dates are illustrative. The dataset contains five users who signed up in three cohorts. The account_opened event makes each signup month observable as activity month 0. User 1 returns in February and March; user 2 returns in February; user 3 returns in March; users 4 and 5 have no later-month activity in the sample.

## Step 1: Assign Every User to a Cohort Month

Use DATE_TRUNC to convert each signup instant to the first day of its local month. The examples use Asia/Kolkata so the business calendar is explicit:

~~~sql
WITH user_cohorts AS (
    SELECT
        user_id,
        date_trunc(
            'month',
            signed_up_at AT TIME ZONE 'Asia/Kolkata'
        )::date AS cohort_month
    FROM cohort_users_lab
)
SELECT *
FROM user_cohorts
ORDER BY cohort_month, user_id;
~~~

Each user should appear once. That is important: the cohort assignment table is at the grain of one row per user.

If a business asks for first-purchase cohorts rather than signup cohorts, derive the first qualifying purchase timestamp per user and use that as the starting event. Do not label a signup cohort as a first-purchase cohort.

## Step 2: Calculate the Original Cohort Size

The **cohort size** is the number of distinct users assigned to a cohort month:

~~~sql
WITH user_cohorts AS (
    SELECT
        user_id,
        date_trunc(
            'month',
            signed_up_at AT TIME ZONE 'Asia/Kolkata'
        )::date AS cohort_month
    FROM cohort_users_lab
)
SELECT
    cohort_month,
    COUNT(*) AS cohort_size
FROM user_cohorts
GROUP BY cohort_month
ORDER BY cohort_month;
~~~

Because user_cohorts contains one row per user, COUNT(*) is appropriate here. If your cohort assignment query joins to events and creates several rows per user, use COUNT(DISTINCT user_id) or fix the query grain before calculating the cohort size.

## Step 3: Find Each User's Active Months

The next step is to determine which calendar months contain qualifying activity for each user. A user may perform many events in one month, but should count only once for that month.

~~~sql
WITH user_cohorts AS (
    SELECT
        user_id,
        signed_up_at,
        date_trunc(
            'month',
            signed_up_at AT TIME ZONE 'Asia/Kolkata'
        )::date AS cohort_month
    FROM cohort_users_lab
),
user_activity_months AS (
    SELECT DISTINCT
        u.user_id,
        u.cohort_month,
        date_trunc(
            'month',
            a.occurred_at AT TIME ZONE 'Asia/Kolkata'
        )::date AS activity_month
    FROM user_cohorts AS u
    JOIN cohort_activity_lab AS a
        ON a.user_id = u.user_id
       AND a.occurred_at >= u.signed_up_at
    WHERE a.activity_name IN ('account_opened', 'product_used')
)
SELECT *
FROM user_activity_months
ORDER BY cohort_month, user_id, activity_month;
~~~

DISTINCT is important. User 1 has two qualifying events in January, but remains one active user for January's retention count. The condition that activity must happen at or after signup prevents events before the cohort-start event from being counted.

The event filter is a business definition. If account_opened should not count as activity, remove it and accept that month 0 can be below 100%. What matters is that the rule is documented and used consistently.

## Step 4: Calculate Months Since Signup

Subtracting month numbers is safer than dividing a number of days by 30. Calendar months have different lengths.

For each user activity month, calculate:

~~~sql
(
    (EXTRACT(YEAR FROM activity_month)
       - EXTRACT(YEAR FROM cohort_month)) * 12
    + EXTRACT(MONTH FROM activity_month)
       - EXTRACT(MONTH FROM cohort_month)
)::integer AS month_number
~~~

For a January cohort:
- January is month 0.
- February is month 1.
- March is month 2.
- April is month 3.

A February cohort has its own month 0 in February. This is why comparing all users against one global calendar month without recording the cohort month can produce misleading retention results.

## Step 5: Count Active Users in Each Cohort Period

Combine the assignments and activity months, then count distinct users by cohort and month number:

~~~sql
WITH user_cohorts AS (
    SELECT
        user_id,
        signed_up_at,
        date_trunc(
            'month',
            signed_up_at AT TIME ZONE 'Asia/Kolkata'
        )::date AS cohort_month
    FROM cohort_users_lab
),
user_activity_months AS (
    SELECT DISTINCT
        u.user_id,
        u.cohort_month,
        date_trunc(
            'month',
            a.occurred_at AT TIME ZONE 'Asia/Kolkata'
        )::date AS activity_month
    FROM user_cohorts AS u
    JOIN cohort_activity_lab AS a
        ON a.user_id = u.user_id
       AND a.occurred_at >= u.signed_up_at
    WHERE a.activity_name IN ('account_opened', 'product_used')
),
cohort_activity AS (
    SELECT
        cohort_month,
        (
            (EXTRACT(YEAR FROM activity_month)
                - EXTRACT(YEAR FROM cohort_month)) * 12
            + EXTRACT(MONTH FROM activity_month)
                - EXTRACT(MONTH FROM cohort_month)
        )::integer AS month_number,
        COUNT(DISTINCT user_id) AS active_users
    FROM user_activity_months
    GROUP BY cohort_month, month_number
)
SELECT *
FROM cohort_activity
ORDER BY cohort_month, month_number;
~~~

Each output row represents one cohort and one period after signup. A user who returns five times in February still contributes one to the February active-user count for their cohort.

## Step 6: Build a Retention Matrix with Zero-Activity Months

A report should show a period even when no one returned. If you only group existing activity rows, a month with no matching activity disappears. It can be mistaken for a missing report rather than zero retention.

Generate the expected periods and LEFT JOIN the observed activity:

~~~sql
WITH user_cohorts AS (
    SELECT
        user_id,
        signed_up_at,
        date_trunc(
            'month',
            signed_up_at AT TIME ZONE 'Asia/Kolkata'
        )::date AS cohort_month
    FROM cohort_users_lab
),
cohort_sizes AS (
    SELECT
        cohort_month,
        COUNT(*) AS cohort_size
    FROM user_cohorts
    GROUP BY cohort_month
),
user_activity_months AS (
    SELECT DISTINCT
        u.user_id,
        u.cohort_month,
        date_trunc(
            'month',
            a.occurred_at AT TIME ZONE 'Asia/Kolkata'
        )::date AS activity_month
    FROM user_cohorts AS u
    JOIN cohort_activity_lab AS a
        ON a.user_id = u.user_id
       AND a.occurred_at >= u.signed_up_at
    WHERE a.activity_name IN ('account_opened', 'product_used')
),
cohort_activity AS (
    SELECT
        cohort_month,
        (
            (EXTRACT(YEAR FROM activity_month)
                - EXTRACT(YEAR FROM cohort_month)) * 12
            + EXTRACT(MONTH FROM activity_month)
                - EXTRACT(MONTH FROM cohort_month)
        )::integer AS month_number,
        COUNT(DISTINCT user_id) AS active_users
    FROM user_activity_months
    GROUP BY cohort_month, month_number
),
cohort_periods AS (
    SELECT
        cs.cohort_month,
        cs.cohort_size,
        p.month_number,
        (
            cs.cohort_month
            + make_interval(months => p.month_number)
        )::date AS activity_month
    FROM cohort_sizes AS cs
    CROSS JOIN generate_series(0, 3) AS p(month_number)
    WHERE (
        cs.cohort_month
        + make_interval(months => p.month_number)
    )::date < DATE '2026-05-01'
)
SELECT
    cp.cohort_month,
    cp.month_number,
    cp.activity_month,
    cp.cohort_size,
    COALESCE(ca.active_users, 0) AS active_users,
    ROUND(
        100.0 * COALESCE(ca.active_users, 0)
        / NULLIF(cp.cohort_size, 0),
        1
    ) AS retention_percent
FROM cohort_periods AS cp
LEFT JOIN cohort_activity AS ca
    ON ca.cohort_month = cp.cohort_month
   AND ca.month_number = cp.month_number
ORDER BY cp.cohort_month, cp.month_number;
~~~

The reporting cutoff is the first day of May 2026. Periods at or after that date are excluded because they have not fully occurred within this illustrative reporting window. The query therefore does not display future periods as if they had zero retention.

The CROSS JOIN creates each cohort's expected month numbers. The LEFT JOIN adds observed active-user counts when they exist. COALESCE converts a missing activity count to zero, and NULLIF protects the percentage calculation from a zero denominator.

This gives a long-format retention table. A spreadsheet or BI tool can pivot month_number into columns to create a traditional cohort heatmap.

## Understand the Denominator

The retention formula is:

~~~text
Retention percentage =
    active users in a cohort period
    divided by original cohort size
    multiplied by 100
~~~

The denominator normally stays fixed for that cohort. Do not divide by the number of users active in the previous month unless the metric is specifically a month-over-month continuation rate. Those two measures answer different questions.

For example, a cohort of 100 users with 40 active users in month 2 has 40% month-2 retention. If only 50 were active in month 1, then 40 out of those 50 is an 80% month-2 continuation rate. Both can be useful, but they must not be labelled as the same metric.

## Cohort Design Decisions That Change the Answer

Before building a retention report, document these choices:

1. **Cohort event:** signup, first purchase, first session, or another starting event?
2. **Cohort period:** day, week, month, or quarter?
3. **Activity definition:** which events count as a meaningful return?
4. **Identity rule:** how are duplicate accounts, merged identities, or anonymous users handled?
5. **Time zone:** which local calendar defines each day or month?
6. **Window:** how many months after the cohort start are being reported?
7. **Maturity:** which cohorts have had enough time to complete the periods shown?

If these definitions change between reports, the numbers may be different even if the SQL is correct. Metric definitions are part of the analysis, not an afterthought.

## Common Mistakes

| Mistake | Why it is a problem | Better habit |
|---|---|---|
| Counting events instead of users | One busy user can be counted many times | Count DISTINCT user_id per period |
| Using the signup date as every activity date | Return behaviour is hidden | Store and group qualifying activity events |
| Mixing signup and first-purchase cohorts | The starting event changes the cohort membership | Name the cohort definition clearly |
| Dividing by last month's active users | It changes the denominator | Use original cohort size for standard retention |
| Treating missing activity periods as missing data | Zero-activity periods disappear from grouped results | Generate periods and LEFT JOIN |
| Reporting incomplete future months as zero | Recent cohorts have not had time to return | Apply an observation cutoff |
| Dividing days by 30 to find month number | Calendar months vary in length | Compare year and month components |
| Ignoring time zones | Users near midnight may enter the wrong cohort month | Convert to the business's reporting zone |
| Counting automated or meaningless events | The activity metric can be inflated | Define qualifying activity with stakeholders |
| Assuming month 0 must always equal 100% | Some definitions do not count the signup event as activity | State whether the starting event counts |

## Practical Exercise

Use cohort_users_lab and cohort_activity_lab.

1. Assign each user to a signup cohort month in Asia/Kolkata.
2. Calculate the original size of each cohort.
3. Count distinct active users by cohort month and activity month.
4. Convert activity months to month numbers relative to the cohort.
5. Build a retention matrix for months 0 through 3.
6. Set a reporting cutoff and exclude future or incomplete periods.
7. Change the activity definition so account_opened does not count.
8. Compare the new month-0 retention with the original result.
9. Explain why the denominator remains the original cohort size.

### Answer Guidance

There should be one cohort assignment per user. Count distinct user IDs within each cohort period to prevent repeated events from inflating activity. Use the same cohort-size denominator for each period. Generate expected month numbers, LEFT JOIN activity, and apply a cutoff so incomplete future periods are not reported as zero. When account_opened is excluded, month 0 can fall below 100% because the metric now measures meaningful product use rather than signup itself.

## Knowledge Check

1. What is a cohort?
2. Why must the cohort-start event be stated?
3. What does cohort size measure?
4. Why should activity counts usually use COUNT(DISTINCT user_id)?
5. How is month_number calculated?
6. What is the denominator in standard cohort retention?
7. Why generate periods that have no activity rows?
8. Why should future or incomplete periods be excluded?
9. How can time zones change cohort assignment?
10. How does a continuation rate differ from standard retention?

### Check Your Understanding

1. A group of users or records that share a starting event during the same period.
2. Signup, first purchase, and first session produce different membership groups.
3. The number of distinct users assigned to the cohort.
4. A user can generate many events in one period but should count once as an active user.
5. It is the number of calendar-month boundaries between the cohort month and activity month.
6. The original size of the cohort.
7. To show zero-activity periods instead of letting them disappear.
8. The users have not had enough observation time for those periods to occur.
9. An event close to midnight can belong to a different local calendar month in another zone.
10. Continuation divides by the previous period's active users; standard retention divides by the original cohort size.

## Summary

Cohort analysis follows groups that share a starting event, such as signup in the same month. Assign one cohort month to each user, count qualifying active users by relative month, and divide by the cohort's original size. Use DISTINCT to avoid counting multiple events from one person, a consistent time zone to assign months, and generated periods to show zero activity. Exclude incomplete future periods and document the cohort event, activity definition, and observation window before comparing retention numbers.

## Key Terminology

| Term | Meaning |
|---|---|
| Cohort | Group sharing a defined starting event during a period |
| Cohort event | Event that determines membership in a cohort |
| Cohort month | Calendar month in which the cohort-start event occurred |
| Cohort size | Number of distinct members in the cohort |
| Activity event | Defined event that counts as meaningful activity |
| Active user | User who performed at least one qualifying activity in a period |
| Month number | Number of calendar months after the cohort month |
| Retention rate | Active cohort users divided by the original cohort size |
| Continuation rate | Users active in the current period divided by users active in the previous period |
| Retention matrix | Table of cohort periods and their retention measures |
| Observation cutoff | Latest date through which activity is considered complete |
| Cohort maturity | Whether a cohort has had enough time to complete a measured period |

## Further Reading

- [PostgreSQL Documentation: Date/Time Functions and Operators](https://www.postgresql.org/docs/current/functions-datetime.html)
- [PostgreSQL Documentation: Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL Documentation: Set-Returning Functions](https://www.postgresql.org/docs/current/functions-srf.html)
- [PostgreSQL Documentation: WITH Queries](https://www.postgresql.org/docs/current/queries-with.html)
