---
lesson_id: SQL-CH09-L04
title: "Funnel Queries"
chapter_id: SQL-CH09
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 65
order: 4
tags: "sql,postgresql,funnel-analysis,conversion,events,retention,window-functions"
---

# Funnel Queries

## Why This Lesson Matters

A product team may want to know how many visitors create an account, view a product, add it to a basket, and complete a purchase. Counting each event separately is not enough. A user might view a product without creating an account, add an item before the account event is recorded, or make a purchase before adding the item to a basket.

A **funnel** is a sequence of steps that a person or session is expected to complete. Think of a shop checkout: a customer starts at the entrance, chooses an item, reaches the payment counter, and completes the purchase. A funnel report counts how many people progress from one required step to the next.

This lesson turns an event table into a sequential funnel report. It focuses on event order, a defined conversion window, distinct users, drop-off, and the difference between a useful metric and a misleading count.

## Learning Objectives

By the end of this lesson, you should be able to:

- Define a funnel using ordered, measurable steps.
- Identify users who completed each step in sequence.
- Use timestamps to ensure later steps occur after earlier steps.
- Apply a time window to funnel completion.
- Calculate stage counts, step-to-step conversion, and overall conversion.
- Recognise why event counts differ from user or session counts.
- Diagnose common funnel errors such as duplicate events and out-of-order steps.

## Prerequisites

You should understand event tables, joins, CTEs, date/time filtering, aggregation, and window functions. The examples use PostgreSQL.

## Define the Funnel Before Writing SQL

For this lesson, a shop's signup-to-purchase funnel contains four steps:

| Step | Event name | Meaning |
|---|---|---|
| 1 | account_created | User creates an account |
| 2 | product_viewed | User views a product |
| 3 | added_to_cart | User adds a product to the basket |
| 4 | purchased | User completes a purchase |

The required order is important. A user counts at step 3 only if they first completed steps 1 and 2. A purchase that happened before the qualifying cart event does not complete step 4.

We will use a seven-day completion window. The user must complete the later steps within seven days of the account-created event. The funnel's unit is one user, not one event and not one session. If a business wants to measure checkout attempts instead, it should use a session or funnel-attempt identifier.

The metric definition should state:
- The user or session population included.
- The starting event and reporting period.
- The exact event name for each step.
- The required step order.
- The maximum time allowed to complete the funnel.
- The event time zone and reporting cutoff.
- Whether repeated attempts count once or separately.

Without these rules, two analysts can write valid SQL and still report different numbers.

## Create a Practice Event Table

An **event** is a recorded action at a point in time. Event tables commonly contain an event identifier, user or session identifier, event name, and timestamp.

~~~sql
CREATE TABLE funnel_events_lab (
    event_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL,
    event_name TEXT NOT NULL,
    occurred_at TIMESTAMPTZ NOT NULL
);

INSERT INTO funnel_events_lab (user_id, event_name, occurred_at)
VALUES
    -- User 1 completes all four steps.
    (1, 'account_created', TIMESTAMPTZ '2026-01-05 09:00:00+05:30'),
    (1, 'product_viewed',  TIMESTAMPTZ '2026-01-05 09:10:00+05:30'),
    (1, 'added_to_cart',   TIMESTAMPTZ '2026-01-05 09:20:00+05:30'),
    (1, 'purchased',       TIMESTAMPTZ '2026-01-06 10:00:00+05:30'),

    -- User 2 reaches the cart but does not purchase.
    (2, 'account_created', TIMESTAMPTZ '2026-01-06 10:00:00+05:30'),
    (2, 'product_viewed',  TIMESTAMPTZ '2026-01-07 11:00:00+05:30'),
    (2, 'added_to_cart',   TIMESTAMPTZ '2026-01-08 12:00:00+05:30'),

    -- User 3 views a product but does not add it to the cart.
    (3, 'account_created', TIMESTAMPTZ '2026-01-07 08:00:00+05:30'),
    (3, 'product_viewed',  TIMESTAMPTZ '2026-01-08 08:30:00+05:30'),

    -- User 4 creates an account but does not view a product.
    (4, 'account_created', TIMESTAMPTZ '2026-01-08 14:00:00+05:30'),

    -- User 5 purchases before the cart event; this is not a valid sequence.
    (5, 'account_created', TIMESTAMPTZ '2026-01-09 09:00:00+05:30'),
    (5, 'product_viewed',  TIMESTAMPTZ '2026-01-09 09:30:00+05:30'),
    (5, 'purchased',       TIMESTAMPTZ '2026-01-09 10:00:00+05:30'),
    (5, 'added_to_cart',   TIMESTAMPTZ '2026-01-09 10:20:00+05:30'),

    -- User 6 views a product, but too late for the seven-day window.
    (6, 'account_created', TIMESTAMPTZ '2026-01-10 10:00:00+05:30'),
    (6, 'product_viewed',  TIMESTAMPTZ '2026-01-20 10:00:00+05:30'),

    -- User 7 completes all steps and has a repeated view event.
    (7, 'account_created', TIMESTAMPTZ '2026-01-11 09:00:00+05:30'),
    (7, 'product_viewed',  TIMESTAMPTZ '2026-01-11 09:15:00+05:30'),
    (7, 'product_viewed',  TIMESTAMPTZ '2026-01-11 09:18:00+05:30'),
    (7, 'added_to_cart',   TIMESTAMPTZ '2026-01-11 09:25:00+05:30'),
    (7, 'purchased',       TIMESTAMPTZ '2026-01-11 09:40:00+05:30');
~~~

The sample contains seven signup users. Users 1 and 7 finish the sequence. User 5 has a purchase event, but it occurs before the cart event. User 6 views a product outside the seven-day window. These examples help test the meaning of a sequential funnel rather than simply counting event names.

Inspect the raw events:

~~~sql
SELECT
    user_id,
    event_name,
    occurred_at
FROM funnel_events_lab
ORDER BY user_id, occurred_at, event_id;
~~~

The event_id can be used as a tie-breaker when two recorded events have the same timestamp. This lesson's sequence uses strictly increasing timestamps to keep the rule easy to read.

## Step 1: Select the Signup Population

The first CTE identifies each user's first qualifying account-created event in the reporting period.

The reporting period is January 2026. A reporting cutoff is also provided so that only users with a fully observed seven-day conversion window are included.

~~~sql
WITH parameters AS (
    SELECT
        TIMESTAMPTZ '2026-01-01 00:00:00+05:30' AS start_at,
        TIMESTAMPTZ '2026-02-01 00:00:00+05:30' AS end_at,
        TIMESTAMPTZ '2026-03-01 00:00:00+05:30' AS observed_through,
        INTERVAL '7 days' AS conversion_window
),
signup_candidates AS (
    SELECT
        e.user_id,
        MIN(e.occurred_at) AS signup_at,
        p.conversion_window,
        p.observed_through
    FROM funnel_events_lab AS e
    CROSS JOIN parameters AS p
    WHERE e.event_name = 'account_created'
      AND e.occurred_at >= p.start_at
      AND e.occurred_at < p.end_at
    GROUP BY
        e.user_id,
        p.conversion_window,
        p.observed_through
),
signup_cohort AS (
    SELECT
        user_id,
        signup_at,
        conversion_window
    FROM signup_candidates
    WHERE signup_at + conversion_window <= observed_through
)
SELECT *
FROM signup_cohort
ORDER BY signup_at, user_id;
~~~

The first CTE finds the first signup event within January for each user. The next CTE keeps only signups whose entire seven-day window ends by the reporting cutoff. This prevents a signup near the end of the reporting period from being treated as a failed conversion before the user has had a full chance to complete it.

The chosen reporting cutoff is illustrative. In a live report, set it to the latest point through which event collection is known to be complete.

## Step 2: Find the First Product View After Signup

For each signup user, find the earliest product-viewed event after signup and before the conversion window ends:

~~~sql
view_step AS (
    SELECT
        s.user_id,
        s.signup_at,
        s.conversion_window,
        MIN(e.occurred_at) AS viewed_at
    FROM signup_cohort AS s
    LEFT JOIN funnel_events_lab AS e
        ON e.user_id = s.user_id
       AND e.event_name = 'product_viewed'
       AND e.occurred_at > s.signup_at
       AND e.occurred_at < s.signup_at + s.conversion_window
    GROUP BY
        s.user_id,
        s.signup_at,
        s.conversion_window
)
~~~

This is a CTE fragment; it belongs after signup_cohort in the same WITH statement. The LEFT JOIN keeps users who never viewed a product. For those users, MIN returns NULL. The strict greater-than condition means the view must occur after signup, not at the same timestamp.

Using MIN ensures that duplicate product-view events do not create multiple user rows. The user either reached this stage or did not.

## Step 3: Require the Cart Event to Follow the View

The next stage finds the first cart event after the qualifying view. If viewed_at is NULL, the comparison cannot match, so the user cannot advance.

~~~sql
cart_step AS (
    SELECT
        v.user_id,
        v.signup_at,
        v.conversion_window,
        v.viewed_at,
        MIN(e.occurred_at) AS cart_at
    FROM view_step AS v
    LEFT JOIN funnel_events_lab AS e
        ON e.user_id = v.user_id
       AND e.event_name = 'added_to_cart'
       AND e.occurred_at > v.viewed_at
       AND e.occurred_at < v.signup_at + v.conversion_window
    GROUP BY
        v.user_id,
        v.signup_at,
        v.conversion_window,
        v.viewed_at
)
~~~

The cart must happen after the selected view and before the signup-based seven-day deadline. It is not enough that the user has both event names somewhere in their history.

## Step 4: Require the Purchase to Follow the Cart

The purchase step follows the same pattern:

~~~sql
purchase_step AS (
    SELECT
        c.user_id,
        c.signup_at,
        c.viewed_at,
        c.cart_at,
        MIN(e.occurred_at) AS purchased_at
    FROM cart_step AS c
    LEFT JOIN funnel_events_lab AS e
        ON e.user_id = c.user_id
       AND e.event_name = 'purchased'
       AND e.occurred_at > c.cart_at
       AND e.occurred_at < c.signup_at + c.conversion_window
    GROUP BY
        c.user_id,
        c.signup_at,
        c.viewed_at,
        c.cart_at
)
~~~

A user only reaches purchased_at when a purchase occurs after the valid cart step. User 5 does not qualify because their purchase happened before the cart. User 6 does not qualify for the product-view step because the view occurred outside the seven-day window.

## Step 5: Calculate Counts and Conversion Rates

The four CTE fragments can be combined into a complete query. First count users who reached each stage, then turn the counts into rows and use LAG and FIRST_VALUE to calculate conversion percentages.

~~~sql
WITH parameters AS (
    SELECT
        TIMESTAMPTZ '2026-01-01 00:00:00+05:30' AS start_at,
        TIMESTAMPTZ '2026-02-01 00:00:00+05:30' AS end_at,
        TIMESTAMPTZ '2026-03-01 00:00:00+05:30' AS observed_through,
        INTERVAL '7 days' AS conversion_window
),
signup_candidates AS (
    SELECT
        e.user_id,
        MIN(e.occurred_at) AS signup_at,
        p.conversion_window,
        p.observed_through
    FROM funnel_events_lab AS e
    CROSS JOIN parameters AS p
    WHERE e.event_name = 'account_created'
      AND e.occurred_at >= p.start_at
      AND e.occurred_at < p.end_at
    GROUP BY
        e.user_id,
        p.conversion_window,
        p.observed_through
),
signup_cohort AS (
    SELECT
        user_id,
        signup_at,
        conversion_window
    FROM signup_candidates
    WHERE signup_at + conversion_window <= observed_through
),
view_step AS (
    SELECT
        s.user_id,
        s.signup_at,
        s.conversion_window,
        MIN(e.occurred_at) AS viewed_at
    FROM signup_cohort AS s
    LEFT JOIN funnel_events_lab AS e
        ON e.user_id = s.user_id
       AND e.event_name = 'product_viewed'
       AND e.occurred_at > s.signup_at
       AND e.occurred_at < s.signup_at + s.conversion_window
    GROUP BY
        s.user_id,
        s.signup_at,
        s.conversion_window
),
cart_step AS (
    SELECT
        v.user_id,
        v.signup_at,
        v.conversion_window,
        v.viewed_at,
        MIN(e.occurred_at) AS cart_at
    FROM view_step AS v
    LEFT JOIN funnel_events_lab AS e
        ON e.user_id = v.user_id
       AND e.event_name = 'added_to_cart'
       AND e.occurred_at > v.viewed_at
       AND e.occurred_at < v.signup_at + v.conversion_window
    GROUP BY
        v.user_id,
        v.signup_at,
        v.conversion_window,
        v.viewed_at
),
purchase_step AS (
    SELECT
        c.user_id,
        c.signup_at,
        c.viewed_at,
        c.cart_at,
        MIN(e.occurred_at) AS purchased_at
    FROM cart_step AS c
    LEFT JOIN funnel_events_lab AS e
        ON e.user_id = c.user_id
       AND e.event_name = 'purchased'
       AND e.occurred_at > c.cart_at
       AND e.occurred_at < c.signup_at + c.conversion_window
    GROUP BY
        c.user_id,
        c.signup_at,
        c.viewed_at,
        c.cart_at
),
stage_counts AS (
    SELECT
        COUNT(*) AS signups,
        COUNT(viewed_at) AS product_views,
        COUNT(cart_at) AS cart_additions,
        COUNT(purchased_at) AS purchases
    FROM purchase_step
),
stage_rows AS (
    SELECT 1 AS step_no, 'Account created' AS stage, signups AS users
    FROM stage_counts
    UNION ALL
    SELECT 2, 'Product viewed', product_views
    FROM stage_counts
    UNION ALL
    SELECT 3, 'Added to cart', cart_additions
    FROM stage_counts
    UNION ALL
    SELECT 4, 'Purchased', purchases
    FROM stage_counts
),
stage_comparison AS (
    SELECT
        step_no,
        stage,
        users,
        LAG(users) OVER (ORDER BY step_no) AS previous_stage_users,
        FIRST_VALUE(users) OVER (
            ORDER BY step_no
            ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
        ) AS starting_users
    FROM stage_rows
)
SELECT
    step_no,
    stage,
    users,
    previous_stage_users - users AS users_lost_from_previous_stage,
    ROUND(
        100.0 * users / NULLIF(previous_stage_users, 0),
        1
    ) AS conversion_from_previous_percent,
    ROUND(
        100.0 * users / NULLIF(starting_users, 0),
        1
    ) AS conversion_from_start_percent
FROM stage_comparison
ORDER BY step_no;
~~~

The output includes:
- Users at each stage.
- Number lost since the previous stage.
- Percentage converting from the previous stage.
- Percentage converting from the original signup population.

For the first stage, there is no previous stage, so the previous-stage conversion is NULL. That is intentional.

The sample data should produce 7 signups, 5 product viewers, 4 cart additions, and 2 purchases. The exact counts are a useful check that the sequential conditions are working as intended.

## Understand the Conversion Rates

Suppose 100 users sign up, 70 view a product, 40 add a product to the cart, and 20 purchase.

| Stage | Users | Conversion from prior step | Conversion from signup |
|---|---:|---:|---:|
| Account created | 100 | — | 100% |
| Product viewed | 70 | 70% | 70% |
| Added to cart | 40 | 57.1% | 40% |
| Purchased | 20 | 50% | 20% |

A 50% conversion from cart to purchase does not mean 50% of all signups purchased. It means half of those who reached the cart stage completed the final step. The overall signup-to-purchase conversion is 20%.

Always label the denominator. A percentage without its denominator is easy to misinterpret.

## Why the Event Order Matters

A simpler query may count users with each event name:

~~~sql
SELECT
    COUNT(DISTINCT user_id) FILTER (
        WHERE event_name = 'account_created'
    ) AS signups,
    COUNT(DISTINCT user_id) FILTER (
        WHERE event_name = 'product_viewed'
    ) AS viewers,
    COUNT(DISTINCT user_id) FILTER (
        WHERE event_name = 'added_to_cart'
    ) AS cart_users,
    COUNT(DISTINCT user_id) FILTER (
        WHERE event_name = 'purchased'
    ) AS buyers
FROM funnel_events_lab;
~~~

This is a valid event summary, but it is not a sequential funnel. It does not prove that a viewer had signed up first, that the cart followed the view, or that the purchase followed the cart. It may also include events outside the selected time window.

Use this simpler pattern only when the question is about users who ever performed each event, regardless of order. Use a sequential method when the business process requires progression.

## Users, Sessions, and Attempts Are Different Units

The example counts each user once. That is appropriate for a question such as "What percentage of new users complete a purchase within seven days?"

A repeated funnel attempt can require a different key. Suppose a customer abandons one checkout and starts another. If the metric is checkout completion, each checkout session should be a separate funnel instance. Use session_id, checkout_id, or another attempt identifier and group the steps within that instance.

Do not count events when the question asks for users. Do not count users when the question asks for sessions. Choose the unit before writing the query.

If users can complete more than one funnel attempt, decide whether the report counts:
- The first attempt per user.
- Every eligible attempt.
- The most recent attempt.
- One selected attempt, such as the one tied to a specific campaign.

Those definitions can produce very different results.

## Event Quality and Late Arriving Data

Funnel reports depend on the quality of event tracking. Events may be duplicated, arrive late, have incorrect timestamps, or use inconsistent event names.

A robust event pipeline should define:
- A stable user or session identifier.
- A consistent event naming convention.
- An event timestamp with time-zone meaning.
- A unique event identifier for deduplication.
- Rules for bot traffic, test accounts, and internal activity.
- A known event collection cutoff.

The lesson's MIN(timestamp) pattern handles repeated event names by selecting the first qualifying timestamp for a user and step. It does not repair incorrect source timestamps or identify duplicated records with different event IDs. Those problems belong in data-quality checks and event-pipeline design.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Counting all event names independently | It does not enforce the funnel order | Require each step after the previous one |
| Counting events instead of users | Repeated events inflate the stage count | Count one qualifying row per analysis unit |
| Accepting a purchase before cart | The sequence is invalid | Compare purchase time with the qualifying cart time |
| Forgetting the conversion window | Old events may be credited to a new funnel | Define a window and enforce it at every step |
| Including immature signup cohorts | They have not had a full chance to convert | Apply an observed-through cutoff |
| Using INNER JOIN for every step | Users who drop out disappear from the funnel table | Use LEFT JOIN to preserve earlier-stage users |
| Dividing every stage by the previous one without a label | The resulting percentages are misinterpreted | Show both prior-step and start-to-stage conversion |
| Counting users when the unit should be sessions | Repeated attempts are collapsed | Use the correct user, session, or attempt key |
| Treating simultaneous timestamps as ordered events | Equal timestamps do not prove which action happened first | Define a tie-breaking rule or require strict order |
| Ignoring event quality | Wrong or duplicate events distort conversion | Define tracking and data-quality rules |

## Practical Exercise

Use funnel_events_lab.

1. Identify the January signup population.
2. Apply a seven-day completion window.
3. Find the first product view after signup.
4. Find the first cart event after that view.
5. Find the first purchase after the cart event.
6. Count users at each stage.
7. Calculate previous-step and overall conversion rates.
8. Explain why user 5 does not qualify as a purchaser in the sequential funnel.
9. Explain why user 6 does not qualify as a product viewer in the seven-day funnel.
10. Rewrite the funnel to count checkout sessions instead of users, stating what additional identifier the event table would need.

### Answer Guidance

The sample counts should be 7, 5, 4, and 2. User 5's purchase occurs before the cart event, so it cannot complete the sequence. User 6's view occurs more than seven days after signup, so it is outside the allowed window. The stage CTEs should retain one row per signup user using LEFT JOIN and MIN for the earliest qualifying timestamp. A session-based funnel needs a session or checkout-attempt identifier and must group events within that identifier rather than only user_id.

## Knowledge Check

1. What is a funnel?
2. Why must the order of steps be defined?
3. What is the difference between an event count and a user count?
4. Why use MIN for the first qualifying event?
5. Why does a sequential step compare its timestamp with the prior step?
6. What is the purpose of a conversion window?
7. Why should incomplete windows be excluded?
8. What does LEFT JOIN preserve in a funnel query?
9. What is the difference between conversion from the previous stage and conversion from the start?
10. When should a funnel use session_id rather than user_id?

### Check Your Understanding

1. A defined sequence of events through which users or sessions progress.
2. A later event should not count if the required earlier step did not occur first.
3. An event count counts actions; a user count counts distinct people who performed at least one qualifying action.
4. It selects the earliest event that satisfies the step condition and avoids multiple rows for repeated events.
5. To prove that the later step happened after the event that qualified the earlier step.
6. It limits how long a user has to complete the funnel after the starting event.
7. The user has not yet had the full allowed time to complete the sequence.
8. It keeps users who reached an earlier step even when they did not reach the next step.
9. Previous-stage conversion divides by the prior stage count; start conversion divides by the original funnel population.
10. When each checkout or session attempt must be counted separately, rather than collapsing all attempts for one person.

## Summary

A useful funnel is defined before it is queried. Choose the analysis unit, event sequence, reporting population, time window, and data cutoff. Use one row per user or session, then find the first qualifying event after each previous step. LEFT JOIN preserves drop-offs, while stage counts and window functions calculate step-to-step and overall conversion. Simple event counts are not a sequential funnel, and a purchase that occurred before the cart cannot be treated as successful progression.

## Key Terminology

| Term | Meaning |
|---|---|
| Funnel | Ordered sequence of steps that users or sessions may complete |
| Funnel stage | One required event in the sequence |
| Event | Recorded action with an identifier and timestamp |
| Conversion | Progression from one defined stage to another |
| Drop-off | User or session that does not reach the next required stage |
| Conversion window | Maximum time allowed for completing the funnel |
| Sequential funnel | Funnel that requires each event to occur after the previous one |
| Analysis unit | Entity counted by the report, such as user, session, or attempt |
| Stage conversion | Percentage reaching a stage divided by the previous stage count |
| Overall conversion | Percentage reaching a stage divided by the starting population |
| Mature cohort | Population whose full observation or conversion window has elapsed |
| Event deduplication | Process of identifying and removing repeated event records |
| Late-arriving event | Event received after the time at which it actually occurred |

## Further Reading

- [PostgreSQL Documentation: Aggregate Functions and FILTER](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL Documentation: Window Functions](https://www.postgresql.org/docs/current/functions-window.html)
- [PostgreSQL Documentation: Date/Time Functions and Operators](https://www.postgresql.org/docs/current/functions-datetime.html)
- [PostgreSQL Documentation: WITH Queries](https://www.postgresql.org/docs/current/queries-with.html)
