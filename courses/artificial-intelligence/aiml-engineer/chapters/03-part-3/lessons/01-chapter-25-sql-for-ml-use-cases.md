---
lesson_id: AIML-ENGINEER-CH03-L01
title: "SQL for ML Use Cases"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 36
order: 1
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-25-sql-for-ml-use-cases"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# SQL for ML Use Cases

### Learning Objectives

By the end of this chapter you will be able to:

- Engineer features directly in SQL before data ever reaches Python

- Profile datasets and detect data quality issues using SQL

- Build cohort analyses to understand user behavior over time

- Write funnel analysis queries to track conversion pipelines

- Analyze A/B test results statistically inside SQL

- Write time series queries for ML feature generation

- Solve the real SQL interview questions asked at top ML-focused companies

- Build a complete e-commerce analytics project that covers every concept

### Introduction

Most ML engineers think of SQL as something you use to pull data before the real work begins in Python. That mental model leaves enormous value on the table.

The truth is that a significant portion of feature engineering, data profiling, cohort analysis, and experiment analysis can be done entirely in SQL — often more efficiently than in Python, because the computation happens close to the data without network transfer. Companies like Airbnb, DoorDash, and Spotify do the majority of their feature engineering in SQL before features ever land in a training pipeline.

This chapter teaches you to think like an ML engineer who commands SQL, not just queries it. Every pattern here maps directly to something you will encounter in your first job.

### Feature Engineering in SQL

Feature engineering is the process of transforming raw data into inputs that make ML models more effective. SQL is often the first and best tool for this, especially when working with relational databases.

### Aggregation Features

The most common SQL features are aggregations over a historical window — behavioral statistics per user, product, or entity.

```py
-- User behavioral features for a churn prediction model
-- Everything computed as of a reference date to avoid data leakage
WITH user_features AS (
    SELECT
        u.user_id,
        u.subscription_tier,
        u.joined_at::DATE AS join_date,

        -- Recency features
        MAX(e.event_date) AS last_active_date,
        NOW()::DATE - MAX(e.event_date)::DATE AS days_since_last_active,

        -- Frequency features
        COUNT(DISTINCT e.event_date) AS active_days_total,
        COUNT(DISTINCT CASE
            WHEN e.event_date >= NOW() - INTERVAL '30 days'
            THEN e.event_date
        END) AS active_days_last_30,
        COUNT(DISTINCT CASE
            WHEN e.event_date >= NOW() - INTERVAL '7 days'
            THEN e.event_date
        END) AS active_days_last_7,

        -- Volume features
        COUNT(*) AS total_events,
        COUNT(CASE WHEN e.event_type = 'ai_feature_used' THEN 1 END) AS ai_feature_uses,
        COUNT(CASE WHEN e.event_type = 'export' THEN 1 END) AS exports,
        COUNT(CASE WHEN e.event_type = 'share' THEN 1 END) AS shares,

        -- Trend features
        COUNT(CASE WHEN e.event_date >= NOW() - INTERVAL '30 days' THEN 1 END) AS events_last_30d,
        COUNT(CASE WHEN e.event_date BETWEEN NOW() - INTERVAL '60 days'
                                         AND NOW() - INTERVAL '30 days' THEN 1 END)
            AS events_prev_30d,

        -- Monetization features
        SUM(p.amount_usd) AS total_spend_usd,
        COUNT(DISTINCT p.payment_id) AS num_payments,
        MAX(p.payment_date) AS last_payment_date

    FROM users u
    LEFT JOIN events e ON u.user_id = e.user_id
    LEFT JOIN payments p ON u.user_id = p.user_id
    WHERE u.joined_at < NOW() - INTERVAL '30 days'  -- Only users with 30+ days of history
    GROUP BY u.user_id, u.subscription_tier, u.joined_at
),
derived_features AS (
    SELECT
        *,
        -- Derived ratio features
        CASE
            WHEN total_events > 0
            THEN ROUND(ai_feature_uses::NUMERIC / total_events, 4)
            ELSE 0
        END AS ai_feature_ratio,

        -- Trend: are they using it more or less recently?
        CASE
            WHEN events_prev_30d > 0
            THEN ROUND((events_last_30d - events_prev_30d)::NUMERIC / events_prev_30d, 4)
            ELSE NULL
        END AS event_growth_rate,

        -- Tenure in days
        NOW()::DATE - join_date AS tenure_days,

        -- Average events per active day
        CASE
            WHEN active_days_total > 0
            THEN ROUND(total_events::NUMERIC / active_days_total, 2)
            ELSE 0
        END AS avg_events_per_active_day
    FROM user_features
)
SELECT
    user_id,
    subscription_tier,
    tenure_days,
    days_since_last_active,
    active_days_last_30,
    active_days_last_7,
    ai_feature_ratio,
    event_growth_rate,
    avg_events_per_active_day,
    total_spend_usd,
    num_payments
FROM derived_features
ORDER BY user_id;
```

### Time-Based Features

Time-based features are especially important for fraud detection, recommendation systems, and demand forecasting.

```py
-- Product purchase features for a recommendation model
-- Rolling windows at multiple time horizons
SELECT
    p.product_id,
    p.category,

    -- Purchase velocity at multiple horizons
    COUNT(CASE WHEN o.order_date >= NOW() - INTERVAL '7 days'  THEN 1 END) AS purchases_7d,
    COUNT(CASE WHEN o.order_date >= NOW() - INTERVAL '30 days' THEN 1 END) AS purchases_30d,
    COUNT(CASE WHEN o.order_date >= NOW() - INTERVAL '90 days' THEN 1 END) AS purchases_90d,

    -- Revenue features
    SUM(CASE WHEN o.order_date >= NOW() - INTERVAL '30 days'
        THEN oi.unit_price * oi.quantity ELSE 0 END) AS revenue_30d,

    -- Average order value
    AVG(oi.unit_price * oi.quantity) AS avg_order_value,

    -- Repeat purchase rate: users who bought more than once
    COUNT(DISTINCT o.user_id) AS unique_buyers,
    COUNT(CASE WHEN buyer_counts.purchase_count > 1 THEN 1 END) AS repeat_buyers,

    -- Time since last sale
    NOW()::DATE - MAX(o.order_date)::DATE AS days_since_last_sale,

    -- Day-of-week popularity (which day sells most)
    MODE() WITHIN GROUP (ORDER BY EXTRACT(DOW FROM o.order_date)) AS peak_day_of_week

FROM products p
LEFT JOIN order_items oi ON p.product_id = oi.product_id
LEFT JOIN orders o ON oi.order_id = o.order_id
LEFT JOIN (
    SELECT oi2.product_id, o2.user_id, COUNT(*) AS purchase_count
    FROM order_items oi2
    JOIN orders o2 ON oi2.order_id = o2.order_id
    GROUP BY oi2.product_id, o2.user_id
) buyer_counts ON p.product_id = buyer_counts.product_id
    AND buyer_counts.purchase_count > 1  -- Join only for repeat buyers
GROUP BY p.product_id, p.category;
```

### Lag Features for Time Series

```py
-- Lag features for a demand forecasting model
-- Creates features representing past values at multiple lags
WITH daily_sales AS (
    SELECT
        product_id,
        order_date::DATE AS sale_date,
        SUM(quantity) AS units_sold,
        SUM(quantity * unit_price) AS revenue
    FROM order_items oi
    JOIN orders o ON oi.order_id = o.order_id
    GROUP BY product_id, order_date::DATE
),
lagged_features AS (
    SELECT
        product_id,
        sale_date,
        units_sold,

        -- Lag features (past sales)
        LAG(units_sold, 1)  OVER (PARTITION BY product_id ORDER BY sale_date) AS sales_lag_1d,
        LAG(units_sold, 7)  OVER (PARTITION BY product_id ORDER BY sale_date) AS sales_lag_7d,
        LAG(units_sold, 14) OVER (PARTITION BY product_id ORDER BY sale_date) AS sales_lag_14d,
        LAG(units_sold, 28) OVER (PARTITION BY product_id ORDER BY sale_date) AS sales_lag_28d,

        -- Rolling average features
        AVG(units_sold) OVER (
            PARTITION BY product_id ORDER BY sale_date
            ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
        ) AS sales_ma7,
        AVG(units_sold) OVER (
            PARTITION BY product_id ORDER BY sale_date
            ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
        ) AS sales_ma30,

        -- Rolling standard deviation (volatility feature)
        STDDEV(units_sold) OVER (
            PARTITION BY product_id ORDER BY sale_date
            ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
        ) AS sales_std7,

        -- Day-of-week and month features (cyclical patterns)
        EXTRACT(DOW   FROM sale_date) AS day_of_week,
        EXTRACT(MONTH FROM sale_date) AS month,
        EXTRACT(YEAR  FROM sale_date) AS year,

        -- Is it a weekend?
        CASE WHEN EXTRACT(DOW FROM sale_date) IN (0, 6) THEN 1 ELSE 0 END AS is_weekend

    FROM daily_sales
)
SELECT *
FROM lagged_features
WHERE
    sales_lag_1d IS NOT NULL AND   -- Remove rows with insufficient history
    sales_lag_28d IS NOT NULL
ORDER BY product_id, sale_date;
```

### Encoding Categorical Variables in SQL

```py
-- Label encoding for ordinal categories
SELECT
    user_id,
    subscription_tier,
    CASE subscription_tier
        WHEN 'free'       THEN 0
        WHEN 'basic'      THEN 1
        WHEN 'pro'        THEN 2
        WHEN 'enterprise' THEN 3
        ELSE -1
    END AS tier_encoded,

    -- One-hot encoding for nominal categories
    CASE WHEN subscription_tier = 'free'       THEN 1 ELSE 0 END AS is_free,
    CASE WHEN subscription_tier = 'basic'      THEN 1 ELSE 0 END AS is_basic,
    CASE WHEN subscription_tier = 'pro'        THEN 1 ELSE 0 END AS is_pro,
    CASE WHEN subscription_tier = 'enterprise' THEN 1 ELSE 0 END AS is_enterprise,

    -- Target encoding (mean of target variable per category)
    -- Embed average churn rate per tier directly as a feature
    AVG(churned::INT) OVER (PARTITION BY subscription_tier) AS tier_churn_rate

FROM users;
```

### Data Profiling with SQL

Before building any ML model, you need to understand your data. SQL can produce a complete data quality report before Python is ever opened.

### Column-Level Profile

```py
-- Comprehensive data profile for a single table
-- Run this on any dataset to understand it instantly
WITH stats AS (
    SELECT
        COUNT(*) AS total_rows,
        COUNT(DISTINCT user_id) AS unique_users,

        -- Nulls and completeness
        COUNT(*) - COUNT(age) AS age_nulls,
        ROUND(100.0 * (COUNT(*) - COUNT(age)) / COUNT(*), 2) AS age_null_pct,

        COUNT(*) - COUNT(income) AS income_nulls,
        ROUND(100.0 * (COUNT(*) - COUNT(income)) / COUNT(*), 2) AS income_null_pct,

        COUNT(*) - COUNT(subscription_tier) AS tier_nulls,
        ROUND(100.0 * (COUNT(*) - COUNT(subscription_tier)) / COUNT(*), 2) AS tier_null_pct,

        -- Numeric distributions
        ROUND(AVG(age)::NUMERIC, 2) AS age_mean,
        ROUND(STDDEV(age)::NUMERIC, 2) AS age_stddev,
        MIN(age) AS age_min,
        MAX(age) AS age_max,
        PERCENTILE_CONT(0.25) WITHIN GROUP (ORDER BY age) AS age_p25,
        PERCENTILE_CONT(0.50) WITHIN GROUP (ORDER BY age) AS age_median,
        PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY age) AS age_p75,

        ROUND(AVG(income)::NUMERIC, 2) AS income_mean,
        PERCENTILE_CONT(0.50) WITHIN GROUP (ORDER BY income) AS income_median,
        MIN(income) AS income_min,
        MAX(income) AS income_max

    FROM users
)
SELECT * FROM stats;
```

### Detecting Outliers in SQL

```py
-- IQR-based outlier detection
WITH quartiles AS (
    SELECT
        product_id,
        price,
        PERCENTILE_CONT(0.25) WITHIN GROUP (ORDER BY price) OVER () AS q1,
        PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY price) OVER () AS q3
    FROM products
),
bounds AS (
    SELECT
        *,
        q1 - 1.5 * (q3 - q1) AS lower_fence,
        q3 + 1.5 * (q3 - q1) AS upper_fence
    FROM quartiles
)
SELECT
    product_id,
    price,
    lower_fence,
    upper_fence,
    CASE
        WHEN price < lower_fence THEN 'Low outlier'
        WHEN price > upper_fence THEN 'High outlier'
        ELSE 'Normal'
    END AS outlier_status
FROM bounds
WHERE price < lower_fence OR price > upper_fence
ORDER BY price DESC;
```

### Duplicate Detection

```py
-- Find exact duplicates
SELECT
    email,
    first_name,
    last_name,
    COUNT(*) AS duplicate_count
FROM users
GROUP BY email, first_name, last_name
HAVING COUNT(*) > 1
ORDER BY duplicate_count DESC;

-- Find near-duplicates (same email, different names — possible data entry errors)
SELECT
    a.user_id AS user_a,
    b.user_id AS user_b,
    a.email,
    a.first_name AS name_a,
    b.first_name AS name_b
FROM users a
JOIN users b ON a.email = b.email
           AND a.user_id < b.user_id  -- Prevent duplicate pairs
           AND a.first_name <> b.first_name;
```

### Data Freshness and Completeness Report

```py
-- Full data quality summary for a model training dataset
SELECT
    'users'           AS table_name,
    COUNT(*)          AS total_rows,
    COUNT(DISTINCT user_id) AS unique_keys,
    MIN(created_at)   AS earliest_record,
    MAX(created_at)   AS latest_record,
    NOW() - MAX(created_at) AS data_freshness,
    ROUND(100.0 * COUNT(CASE WHEN email IS NULL THEN 1 END) / COUNT(*), 2)
        AS email_null_pct,
    ROUND(100.0 * COUNT(CASE WHEN age IS NULL THEN 1 END) / COUNT(*), 2)
        AS age_null_pct,
    ROUND(100.0 * COUNT(CASE WHEN income IS NULL THEN 1 END) / COUNT(*), 2)
        AS income_null_pct
FROM users

UNION ALL

SELECT
    'orders',
    COUNT(*),
    COUNT(DISTINCT order_id),
    MIN(order_date),
    MAX(order_date),
    NOW() - MAX(order_date),
    ROUND(100.0 * COUNT(CASE WHEN user_id IS NULL THEN 1 END) / COUNT(*), 2),
    ROUND(100.0 * COUNT(CASE WHEN amount IS NULL THEN 1 END) / COUNT(*), 2),
    0
FROM orders;
```

### Cohort Analysis

Cohort analysis groups users by a shared characteristic — usually the time period when they first performed some action — and tracks their behavior over time. It is the gold standard for understanding retention and the long-term impact of product changes.

```py
-- Classic retention cohort analysis
-- Groups users by the week they signed up and tracks weekly retention

WITH cohort_users AS (
    -- Step 1: Assign each user to their sign-up cohort (week)
    SELECT
        user_id,
        DATE_TRUNC('week', created_at)::DATE AS cohort_week
    FROM users
    WHERE created_at >= '2025-01-01'
),
user_activity AS (
    -- Step 2: Get all weeks a user was active
    SELECT DISTINCT
        user_id,
        DATE_TRUNC('week', event_date)::DATE AS activity_week
    FROM events
),
cohort_activity AS (
    -- Step 3: Join to calculate which week number each activity falls in
    SELECT
        cu.user_id,
        cu.cohort_week,
        ua.activity_week,
        (ua.activity_week - cu.cohort_week) / 7 AS week_number
    FROM cohort_users cu
    JOIN user_activity ua ON cu.user_id = ua.user_id
    WHERE ua.activity_week >= cu.cohort_week
),
cohort_sizes AS (
    -- Step 4: Count users in each cohort
    SELECT cohort_week, COUNT(DISTINCT user_id) AS cohort_size
    FROM cohort_users
    GROUP BY cohort_week
),
retention_counts AS (
    -- Step 5: Count active users per cohort per week
    SELECT
        cohort_week,
        week_number,
        COUNT(DISTINCT user_id) AS retained_users
    FROM cohort_activity
    GROUP BY cohort_week, week_number
)
-- Step 6: Calculate retention rate
SELECT
    rc.cohort_week,
    cs.cohort_size,
    rc.week_number,
    rc.retained_users,
    ROUND(100.0 * rc.retained_users / cs.cohort_size, 1) AS retention_rate_pct
FROM retention_counts rc
JOIN cohort_sizes cs ON rc.cohort_week = cs.cohort_week
ORDER BY rc.cohort_week, rc.week_number;
```

The output looks like a retention table:

cohort_week | cohort_size | week_0 | week_1 | week_2 | week_3 | week_4
------------|-------------|--------|--------|--------|--------|-------
2025-01-06  | 1240        | 100%   | 42%    | 31%    | 27%    | 24%
2025-01-13  | 1180        | 100%   | 44%    | 33%    | 28%    | 25%
2025-01-20  | 1310        | 100%   | 39%    | 29%    | 25%    | 22%

### Pivot the Cohort Table

```py
-- Pivot cohort retention into a readable matrix
SELECT
    cohort_week,
    cohort_size,
    MAX(CASE WHEN week_number = 0 THEN retention_rate_pct END) AS week_0,
    MAX(CASE WHEN week_number = 1 THEN retention_rate_pct END) AS week_1,
    MAX(CASE WHEN week_number = 2 THEN retention_rate_pct END) AS week_2,
    MAX(CASE WHEN week_number = 3 THEN retention_rate_pct END) AS week_3,
    MAX(CASE WHEN week_number = 4 THEN retention_rate_pct END) AS week_4,
    MAX(CASE WHEN week_number = 8 THEN retention_rate_pct END) AS week_8,
    MAX(CASE WHEN week_number = 12 THEN retention_rate_pct END) AS week_12
FROM (
    -- Paste the full retention query here as a subquery
    SELECT rc.cohort_week, cs.cohort_size, rc.week_number,
           ROUND(100.0 * rc.retained_users / cs.cohort_size, 1) AS retention_rate_pct
    FROM retention_counts rc
    JOIN cohort_sizes cs ON rc.cohort_week = cs.cohort_week
) AS retention_data
GROUP BY cohort_week, cohort_size
ORDER BY cohort_week;
```

### Funnel Analysis

A funnel tracks how users move through a sequence of steps — and where they drop off. Critical for understanding product conversion, ML model interaction, and onboarding flows.

```py
-- SaaS product funnel: signup → trial → paid → active
WITH funnel_events AS (
    SELECT
        user_id,
        -- Flag whether the user completed each funnel step
        MAX(CASE WHEN event_type = 'signed_up'         THEN 1 ELSE 0 END) AS did_signup,
        MAX(CASE WHEN event_type = 'started_trial'     THEN 1 ELSE 0 END) AS did_trial,
        MAX(CASE WHEN event_type = 'upgraded_to_paid'  THEN 1 ELSE 0 END) AS did_paid,
        MAX(CASE WHEN event_type = 'used_core_feature' THEN 1 ELSE 0 END) AS did_activate,

        -- Timestamps of each event
        MIN(CASE WHEN event_type = 'signed_up'        THEN event_date END) AS signup_date,
        MIN(CASE WHEN event_type = 'started_trial'    THEN event_date END) AS trial_date,
        MIN(CASE WHEN event_type = 'upgraded_to_paid' THEN event_date END) AS paid_date,
        MIN(CASE WHEN event_type = 'used_core_feature'THEN event_date END) AS activation_date
    FROM events
    WHERE event_date >= '2025-01-01'
    GROUP BY user_id
)
SELECT
    COUNT(*)                          AS total_users,

    -- Step counts
    SUM(did_signup)                   AS step_1_signups,
    SUM(did_trial)                    AS step_2_trials,
    SUM(did_paid)                     AS step_3_paid,
    SUM(did_activate)                 AS step_4_activated,

    -- Conversion rates (step to step)
    ROUND(100.0 * SUM(did_trial)    / NULLIF(SUM(did_signup),   0), 2) AS signup_to_trial_pct,
    ROUND(100.0 * SUM(did_paid)     / NULLIF(SUM(did_trial),    0), 2) AS trial_to_paid_pct,
    ROUND(100.0 * SUM(did_activate) / NULLIF(SUM(did_paid),     0), 2) AS paid_to_active_pct,

    -- Overall conversion
    ROUND(100.0 * SUM(did_paid)     / NULLIF(SUM(did_signup),   0), 2) AS overall_conversion_pct,

    -- Time-to-convert metrics
    ROUND(AVG(trial_date  - signup_date)::NUMERIC, 1)     AS avg_days_to_trial,
    ROUND(AVG(paid_date   - trial_date)::NUMERIC, 1)      AS avg_days_trial_to_paid,
    ROUND(AVG(activation_date - paid_date)::NUMERIC, 1)   AS avg_days_to_activation

FROM funnel_events;
```

### Funnel by Segment

```py
-- Break down the funnel by acquisition channel
-- Critical for understanding which traffic source converts best
SELECT
    u.acquisition_channel,
    COUNT(DISTINCT fe.user_id) AS total_users,
    SUM(fe.did_trial) AS trials,
    SUM(fe.did_paid) AS paid,
    ROUND(100.0 * SUM(fe.did_trial) / NULLIF(COUNT(DISTINCT fe.user_id), 0), 2)
        AS trial_conversion_pct,
    ROUND(100.0 * SUM(fe.did_paid) / NULLIF(COUNT(DISTINCT fe.user_id), 0), 2)
        AS paid_conversion_pct
FROM funnel_events fe
JOIN users u ON fe.user_id = u.user_id
GROUP BY u.acquisition_channel
ORDER BY paid_conversion_pct DESC;
```

### A/B Test Analysis in SQL

A/B testing is how companies validate ML model improvements, product changes, and feature launches. SQL is where most A/B test analysis begins.

```py
-- A/B test results table
-- experiment_id | user_id | variant | converted | revenue | enrolled_at

-- Step 1: Sanity check — is the split balanced?
SELECT
    variant,
    COUNT(*)                          AS num_users,
    ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 2) AS pct_of_total,
    MIN(enrolled_at) AS first_enrollment,
    MAX(enrolled_at) AS last_enrollment
FROM ab_test_results
WHERE experiment_id = 'exp_2026_q1_llm_feature'
GROUP BY variant;
 -- Step 2: Core metrics comparison
WITH experiment_data AS (
    SELECT
        variant,
        COUNT(*) AS users,
        SUM(converted::INT) AS conversions,
        ROUND(AVG(converted::FLOAT) * 100, 3) AS conversion_rate_pct,
        ROUND(AVG(revenue)::NUMERIC, 4) AS avg_revenue_per_user,
        ROUND(SUM(revenue)::NUMERIC, 2) AS total_revenue,
        ROUND(STDDEV(revenue)::NUMERIC, 4) AS revenue_stddev
    FROM ab_test_results
    WHERE experiment_id = 'exp_2026_q1_llm_feature'
    GROUP BY variant
),
-- Step 3: Relative lift calculation
control AS (
    SELECT conversion_rate_pct AS ctrl_rate, avg_revenue_per_user AS ctrl_rev
    FROM experiment_data
    WHERE variant = 'control'
)
SELECT
    ed.variant,
    ed.users,
    ed.conversions,
    ed.conversion_rate_pct,
    ed.avg_revenue_per_user,
    ed.total_revenue,
    -- Lift over control
    ROUND(ed.conversion_rate_pct - c.ctrl_rate, 3) AS absolute_lift_pct,
    ROUND(100.0 * (ed.conversion_rate_pct - c.ctrl_rate) / NULLIF(c.ctrl_rate, 0), 2)
        AS relative_lift_pct,
    ROUND(ed.avg_revenue_per_user - c.ctrl_rev, 4) AS revenue_lift_per_user
FROM experiment_data ed, control c
ORDER BY ed.variant;
 -- Step 4: Statistical significance using Z-test approximation
-- Two-proportion Z-test for conversion rate difference
WITH variants AS (
    SELECT
        variant,
        COUNT(*) AS n,
        SUM(converted::INT) AS conversions,
        AVG(converted::FLOAT) AS p
    FROM ab_test_results
    WHERE experiment_id = 'exp_2026_q1_llm_feature'
    GROUP BY variant
),
control AS (
    SELECT n AS n_ctrl, conversions AS conv_ctrl, p AS p_ctrl
    FROM variants WHERE variant = 'control'
),
treatment AS (
    SELECT n AS n_treat, conversions AS conv_treat, p AS p_treat
    FROM variants WHERE variant = 'treatment'
),
pooled AS (
    SELECT
        (conv_ctrl + conv_treat)::FLOAT / (n_ctrl + n_treat) AS p_pool,
        n_ctrl,
        n_treat,
        p_ctrl,
        p_treat
    FROM control, treatment
)
SELECT
    p_ctrl AS control_rate,
    p_treat AS treatment_rate,
    p_treat - p_ctrl AS absolute_difference,
    p_pool,
    -- Z-score
    ROUND(
        (p_treat - p_ctrl) /
        NULLIF(SQRT(p_pool * (1 - p_pool) * (1.0/n_ctrl + 1.0/n_treat)), 0)
    ::NUMERIC, 4) AS z_score,
    -- Interpretation: |z| > 1.96 means p < 0.05 (statistically significant)
    CASE
        WHEN ABS(
            (p_treat - p_ctrl) /
            NULLIF(SQRT(p_pool * (1 - p_pool) * (1.0/n_ctrl + 1.0/n_treat)), 0)
        ) > 2.576 THEN 'Significant at 99% confidence'
        WHEN ABS(
            (p_treat - p_ctrl) /
            NULLIF(SQRT(p_pool * (1 - p_pool) * (1.0/n_ctrl + 1.0/n_treat)), 0)
        ) > 1.960 THEN 'Significant at 95% confidence'
        WHEN ABS(
            (p_treat - p_ctrl) /
            NULLIF(SQRT(p_pool * (1 - p_pool) * (1.0/n_ctrl + 1.0/n_treat)), 0)
        ) > 1.645 THEN 'Significant at 90% confidence'
        ELSE 'Not statistically significant'
    END AS significance
FROM pooled, control, treatment;
```

### Time Series Queries

Time series SQL is used in forecasting pipelines, anomaly detection, and model monitoring dashboards.

### Filling Gaps in Time Series

Real-world time series data has missing dates — days with no sales, hours with no events. ML models need complete series.

```py
-- Generate a complete date series and left join to fill gaps with zero
WITH date_spine AS (
    -- Generate every date in a range
    SELECT generate_series(
        '2026-01-01'::DATE,
        '2026-06-28'::DATE,
        '1 day'::INTERVAL
    )::DATE AS sale_date
),
daily_sales AS (
    SELECT
        order_date::DATE AS sale_date,
        SUM(quantity * unit_price) AS daily_revenue,
        COUNT(*) AS num_orders
    FROM orders
    WHERE order_date BETWEEN '2026-01-01' AND '2026-06-28'
    GROUP BY order_date::DATE
)
SELECT
    ds.sale_date,
    COALESCE(s.daily_revenue, 0) AS daily_revenue,
    COALESCE(s.num_orders, 0) AS num_orders,
    EXTRACT(DOW FROM ds.sale_date) AS day_of_week,
    EXTRACT(MONTH FROM ds.sale_date) AS month,
    CASE WHEN EXTRACT(DOW FROM ds.sale_date) IN (0, 6) THEN 1 ELSE 0 END AS is_weekend
FROM date_spine ds
LEFT JOIN daily_sales s ON ds.sale_date = s.sale_date
ORDER BY ds.sale_date;
```

### Sessionization

Sessionization groups user events into sessions based on inactivity gaps — a key preprocessing step for clickstream ML models.

```py
-- Group user events into sessions (30-minute inactivity threshold)
WITH event_gaps AS (
    SELECT
        user_id,
        event_type,
        event_timestamp,
        LAG(event_timestamp) OVER (
            PARTITION BY user_id
            ORDER BY event_timestamp
        ) AS prev_event_timestamp,
        -- If gap from previous event > 30 min, this starts a new session
        CASE
            WHEN event_timestamp - LAG(event_timestamp) OVER (
                PARTITION BY user_id ORDER BY event_timestamp
            ) > INTERVAL '30 minutes'
            OR LAG(event_timestamp) OVER (
                PARTITION BY user_id ORDER BY event_timestamp
            ) IS NULL
            THEN 1
            ELSE 0
        END AS is_session_start
    FROM user_events
),
sessions_numbered AS (
    SELECT
        *,
        SUM(is_session_start) OVER (
            PARTITION BY user_id
            ORDER BY event_timestamp
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ) AS session_number
    FROM event_gaps
)
SELECT
    user_id,
    session_number,
    MIN(event_timestamp) AS session_start,
    MAX(event_timestamp) AS session_end,
    COUNT(*) AS events_in_session,
    MAX(event_timestamp) - MIN(event_timestamp) AS session_duration,
    STRING_AGG(event_type, ' → ' ORDER BY event_timestamp) AS event_sequence
FROM sessions_numbered
GROUP BY user_id, session_number
ORDER BY user_id, session_number;
```

### Anomaly Detection in SQL

```py
-- Detect days where order volume is anomalously high or low
-- Using mean + 2 standard deviations rule
WITH daily_orders AS (
    SELECT
        order_date::DATE AS order_date,
        COUNT(*) AS num_orders
    FROM orders
    GROUP BY order_date::DATE
),
stats AS (
    SELECT
        order_date,
        num_orders,
        AVG(num_orders) OVER (
            ORDER BY order_date
            ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
        ) AS rolling_mean_30d,
        STDDEV(num_orders) OVER (
            ORDER BY order_date
            ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
        ) AS rolling_std_30d
    FROM daily_orders
)
SELECT
    order_date,
    num_orders,
    ROUND(rolling_mean_30d::NUMERIC, 1) AS rolling_mean,
    ROUND(rolling_std_30d::NUMERIC, 1) AS rolling_std,
    ROUND(
        (num_orders - rolling_mean_30d) /
        NULLIF(rolling_std_30d, 0)
    ::NUMERIC, 2) AS z_score,
    CASE
        WHEN ABS((num_orders - rolling_mean_30d) / NULLIF(rolling_std_30d, 0)) > 2
        THEN 'Anomaly'
        ELSE 'Normal'
    END AS status
FROM stats
WHERE rolling_std_30d IS NOT NULL
ORDER BY ABS((num_orders - rolling_mean_30d) / NULLIF(rolling_std_30d, 0)) DESC
LIMIT 20;
```

### Real Company Interview Questions

These are actual questions asked at companies like Airbnb, Meta, Stripe, DoorDash, and similar ML-driven companies.

Question 1 (Airbnb-style): Find listings that are booked every weekend but available every weekday in the past 90 days

```py
WITH booking_pattern AS (
    SELECT
        listing_id,
        SUM(CASE WHEN EXTRACT(DOW FROM booking_date) IN (0, 6) THEN 1 ELSE 0 END)
            AS weekend_bookings,
        SUM(CASE WHEN EXTRACT(DOW FROM booking_date) NOT IN (0, 6) THEN 1 ELSE 0 END)
            AS weekday_bookings,
        COUNT(DISTINCT CASE
            WHEN EXTRACT(DOW FROM booking_date) IN (0, 6)
            THEN DATE_TRUNC('week', booking_date)
        END) AS unique_weekends_booked
    FROM bookings
    WHERE booking_date >= NOW() - INTERVAL '90 days'
    GROUP BY listing_id
)
SELECT listing_id
FROM booking_pattern
WHERE weekday_bookings = 0
  AND weekend_bookings > 0;
```

Question 2 (Meta-style): For each user, find the first product they purchased in each category

```py
WITH ranked_purchases AS (
    SELECT
        o.user_id,
        p.category,
        p.product_name,
        o.order_date,
        ROW_NUMBER() OVER (
            PARTITION BY o.user_id, p.category
            ORDER BY o.order_date
        ) AS purchase_rank
    FROM orders o
    JOIN order_items oi ON o.order_id = oi.order_id
    JOIN products p ON oi.product_id = p.product_id
)
SELECT user_id, category, product_name, order_date AS first_purchase_date
FROM ranked_purchases
WHERE purchase_rank = 1
ORDER BY user_id, category;
```

Question 3 (Stripe-style): Identify users whose monthly spend increased for three consecutive months

```py
WITH monthly_spend AS (
    SELECT
        user_id,
        DATE_TRUNC('month', payment_date) AS month,
        SUM(amount_usd) AS monthly_total
    FROM payments
    GROUP BY user_id, DATE_TRUNC('month', payment_date)
),
with_lags AS (
    SELECT
        user_id,
        month,
        monthly_total,
        LAG(monthly_total, 1) OVER (PARTITION BY user_id ORDER BY month) AS prev_month,
        LAG(monthly_total, 2) OVER (PARTITION BY user_id ORDER BY month) AS two_months_ago
    FROM monthly_spend
)
SELECT DISTINCT user_id
FROM with_lags
WHERE
    monthly_total > prev_month
    AND prev_month > two_months_ago
    AND two_months_ago IS NOT NULL;
```

Question 4 (DoorDash-style): Calculate the average delivery time by restaurant, only for orders where the delivery was made within the promised time window

```py
SELECT
    r.restaurant_name,
    COUNT(*) AS on_time_deliveries,
    ROUND(AVG(
        EXTRACT(EPOCH FROM (d.delivered_at - o.placed_at)) / 60.0
    )::NUMERIC, 1) AS avg_delivery_minutes,
    ROUND(AVG(
        EXTRACT(EPOCH FROM (d.delivered_at - o.placed_at)) / 60.0
    ) / NULLIF(o.promised_delivery_minutes, 0) * 100::NUMERIC, 1) AS pct_of_promised_time
FROM orders o
JOIN deliveries d ON o.order_id = d.order_id
JOIN restaurants r ON o.restaurant_id = r.id
WHERE
    d.delivered_at <= o.placed_at + (o.promised_delivery_minutes || ' minutes')::INTERVAL
GROUP BY r.restaurant_name
HAVING COUNT(*) >= 10
ORDER BY avg_delivery_minutes;
```

Question 5 (ML Engineer-style): Given a predictions table and a ground truth table, compute precision, recall, and F1 score entirely in SQL

```py
WITH evaluation AS (
    SELECT
        p.prediction_id,
        p.predicted_label,
        g.true_label,
        CASE
            WHEN p.predicted_label = 1 AND g.true_label = 1 THEN 'TP'
            WHEN p.predicted_label = 1 AND g.true_label = 0 THEN 'FP'
            WHEN p.predicted_label = 0 AND g.true_label = 1 THEN 'FN'
            WHEN p.predicted_label = 0 AND g.true_label = 0 THEN 'TN'
        END AS result_type
    FROM predictions p
    JOIN ground_truth g ON p.prediction_id = g.prediction_id
),
counts AS (
    SELECT
        COUNT(CASE WHEN result_type = 'TP' THEN 1 END) AS tp,
        COUNT(CASE WHEN result_type = 'FP' THEN 1 END) AS fp,
        COUNT(CASE WHEN result_type = 'FN' THEN 1 END) AS fn,
        COUNT(CASE WHEN result_type = 'TN' THEN 1 END) AS tn,
        COUNT(*) AS total
    FROM evaluation
)
SELECT
    tp, fp, fn, tn,
    ROUND(100.0 * (tp + tn) / NULLIF(total, 0), 2) AS accuracy_pct,
    ROUND(tp::NUMERIC / NULLIF(tp + fp, 0), 4) AS precision,
    ROUND(tp::NUMERIC / NULLIF(tp + fn, 0), 4) AS recall,
    ROUND(
        2.0 * (tp::NUMERIC / NULLIF(tp + fp, 0)) * (tp::NUMERIC / NULLIF(tp + fn, 0))
        / NULLIF(
            (tp::NUMERIC / NULLIF(tp + fp, 0)) + (tp::NUMERIC / NULLIF(tp + fn, 0)),
            0
        ),
    4) AS f1_score
FROM counts;
```

### Common Mistakes

Using WHERE to filter after an aggregate instead of HAVING

```py
-- WRONG
SELECT user_id, COUNT(*) AS num_orders
FROM orders
GROUP BY user_id
WHERE COUNT(*) > 5;  -- Error: WHERE cannot use aggregates

-- CORRECT
SELECT user_id, COUNT(*) AS num_orders
FROM orders
GROUP BY user_id
HAVING COUNT(*) > 5;
```

Forgetting to handle zero denominators in conversion rates

```py
-- WRONG: crashes on weeks with zero trials
SELECT SUM(paid) / SUM(trials) AS conversion_rate FROM funnel;

-- CORRECT: returns NULL instead of error
SELECT SUM(paid) / NULLIF(SUM(trials), 0) AS conversion_rate FROM funnel;
```

Data leakage in feature engineering

```py
-- WRONG: uses future data (info after the label date) as a feature
SELECT user_id, COUNT(*) AS total_events
FROM events
GROUP BY user_id;
-- If the label is "churned within 30 days of date X", events after date X
-- cannot be used as features — the model would look into the future at inference time

-- CORRECT: always apply a cutoff date
SELECT user_id, COUNT(*) AS total_events
FROM events
WHERE event_date < '2026-01-01'  -- The label calculation date
GROUP BY user_id;
```

Not accounting for multiple assignment in A/B tests

-- Always verify a user only appears in ONE variant
SELECT user_id, COUNT(DISTINCT variant) AS variant_count
FROM ab_test_results
GROUP BY user_id
HAVING COUNT(DISTINCT variant) > 1;
-- Any result here indicates a contaminated experiment

### Interview Questions

### Beginner Level

What is the difference between a fact table and a dimension table?

A fact table contains measurable, quantitative data about business events — orders, clicks, payments, events. It typically has many rows and foreign keys to dimension tables. A dimension table contains descriptive attributes — users, products, dates, locations. Star schema design (fact in center, dimensions around it) is the standard for analytical databases that power ML feature pipelines.

What does COALESCE do and when is it used in ML feature engineering?

COALESCE(a, b, c) returns the first non-NULL value from its arguments. In feature engineering it is used to fill missing values with defaults — for example, COALESCE(last_purchase_days, 999) replaces NULL (never purchased) with 999 to signal absence rather than passing NULL to a model.

What is data leakage in the context of SQL feature engineering?

Data leakage occurs when features include information that would not be available at prediction time. The most common SQL mistake is using events or outcomes that occurred after the label date as training features. Always apply a strict temporal cutoff when building features: no data from after the date at which the label was assigned.

### Intermediate Level

How do you calculate a 28-day rolling average that properly handles the edges of a series?

Use ROWS BETWEEN 27 PRECEDING AND CURRENT ROW in the window frame. The COUNT(*) window function with the same frame tells you how many rows actually contributed to each average — values at the start of the series will have fewer than 28 rows. You can filter out rows where the count is below a minimum threshold to avoid biased early-period averages.

What is sessionization and how do you implement it in SQL?

Sessionization groups a user's events into discrete sessions based on inactivity gaps. In SQL, this is done by calculating the time delta between consecutive events using LAG, flagging any event where the gap exceeds the threshold as a new session start, then using a cumulative SUM of those flags as a session number. This session number can then be used as a GROUP BY key to aggregate session-level features.

How would you detect if an A/B test was run correctly before analyzing results?

Check four things in SQL: (1) sample ratio mismatch — verify the split is close to the intended ratio, large deviations indicate assignment bugs; (2) pre-experiment equivalence — compare metrics from before the experiment to verify control and treatment groups had similar baselines; (3) no user overlap — confirm each user appears in only one variant; (4) novelty effect — plot conversion rate by day to check if the treatment effect degrades over time, which indicates a novelty effect rather than a true improvement.

### Advanced Level

Explain how you would build a training dataset for a churn model entirely in SQL, including how you handle temporal consistency

First define the label: a user is churned if they have no activity for 30 days after a label date. For each user in the training set, choose a label date from their history. Then compute all features using only data strictly before the label date — apply a WHERE event_date < label_date filter on every feature join. Join the features to the labels on user ID. Finally split into train and test sets by time — all users with a label date before a cutoff go to train, after go to test. Never split randomly when time is a factor, as this creates leakage.

### Practical Exercises

Exercise 1: Write a SQL query that engineers five features for a product recommendation model: total purchases per user, unique categories purchased, average days between purchases, most frequently purchased category, and revenue percentile rank of the user.

Exercise 2: Build a three-step acquisition funnel (visited landing page → signed up → activated) broken down by device type (mobile vs desktop). Show both absolute counts and step-to-step conversion rates.

Exercise 3: Write a cohort retention query that tracks 30-day, 60-day, and 90-day retention rates for users who signed up in each calendar month of 2025.

Exercise 4: Given a model prediction log with columns model_version, predicted_score, true_label, and logged_at, write a query that computes AUC approximation by comparing the ranking of positive and negative samples.

Exercise 5: Detect sessions in a clickstream table where a user visited a pricing page within 10 minutes of visiting an AI features demo page. These users are high-intent leads for a sales team.

### Mini Project: E-Commerce Analytics Suite

Build a complete SQL analytics suite for an e-commerce ML team.

-- ================================================================
-- SCHEMA
-- ================================================================
-- users:       user_id, name, email, country, acquisition_channel,
--              subscription_tier, created_at
-- products:    product_id, name, category, subcategory, price, cost
-- orders:      order_id, user_id, order_date, status, total_amount
-- order_items: item_id, order_id, product_id, quantity, unit_price
-- events:      event_id, user_id, event_type, event_date, metadata

-- ================================================================
-- ANALYSIS 1: Customer Lifetime Value (CLV) Segmentation
-- ================================================================
WITH user_clv AS (
  SELECT
        u.user_id,
        u.country,
        u.acquisition_channel,
        u.subscription_tier,
        COUNT(DISTINCT o.order_id) AS total_orders,
        SUM(o.total_amount) AS total_revenue,
        MIN(o.order_date) AS first_order,
        MAX(o.order_date) AS last_order,
        MAX(o.order_date) - MIN(o.order_date) AS customer_tenure_days,
        AVG(o.total_amount) AS avg_order_value,
        SUM(o.total_amount) / NULLIF(
            EXTRACT(MONTH FROM NOW()) -
            EXTRACT(MONTH FROM MIN(o.order_date)), 0
        ) AS monthly_revenue_rate
    FROM users u
    LEFT JOIN orders o ON u.user_id = o.user_id
    WHERE o.status = 'completed'
    GROUP BY u.user_id, u.country, u.acquisition_channel, u.subscription_tier
),
clv_with_segments AS (
    SELECT
        *,
        NTILE(4) OVER (ORDER BY total_revenue) AS revenue_quartile,
        NTILE(4) OVER (ORDER BY total_orders) AS frequency_quartile,
        NTILE(4) OVER (
            ORDER BY MAX(last_order) OVER (PARTITION BY (SELECT 1))
                   - last_order
        ) AS recency_quartile
    FROM user_clv
)
SELECT
    user_id,
    country,
    acquisition_channel,
    subscription_tier,
    total_orders,
    ROUND(total_revenue::NUMERIC, 2) AS total_revenue,
    ROUND(avg_order_value::NUMERIC, 2) AS avg_order_value,
    revenue_quartile,
    CASE
        WHEN revenue_quartile = 4 AND frequency_quartile = 4 THEN 'Champions'
        WHEN revenue_quartile >= 3 AND frequency_quartile >= 3 THEN 'Loyal'
        WHEN recency_quartile = 4                              THEN 'At Risk'
        WHEN revenue_quartile >= 3                             THEN 'Big Spenders'
        WHEN recency_quartile <= 2 AND frequency_quartile <= 2 THEN 'Hibernating'
        ELSE 'Regular'
    END AS customer_segment
FROM clv_with_segments
ORDER BY total_revenue DESC;

-- ================================================================
-- ANALYSIS 2: Product Affinity (Market Basket) — pairs that sell together
-- ================================================================
WITH order_product_pairs AS (
    SELECT
        a.order_id,
        a.product_id AS product_a,
        b.product_id AS product_b
    FROM order_items a
    JOIN order_items b ON a.order_id = b.order_id
                      AND a.product_id < b.product_id  -- Prevent duplicates
),
pair_counts AS (
    SELECT
        product_a,
        product_b,
        COUNT(DISTINCT order_id) AS orders_together,
        COUNT(DISTINCT order_id)::FLOAT / (
            SELECT COUNT(DISTINCT order_id) FROM orders
        ) AS support
    FROM order_product_pairs
    GROUP BY product_a, product_b
),
individual_counts AS (
    SELECT product_id, COUNT(DISTINCT order_id) AS product_orders
    FROM order_items
    GROUP BY product_id
)
SELECT
    pa.name AS product_a_name,
    pb.name AS product_b_name,
    pc.orders_together,
    ROUND((pc.support * 100)::NUMERIC, 3) AS support_pct,
    -- Confidence: given A, how often B also purchased
    ROUND(
        pc.orders_together::NUMERIC / NULLIF(ia.product_orders, 0),
    4) AS confidence_a_to_b,
    -- Lift: how much more likely than random
    ROUND(
        (pc.orders_together::NUMERIC / NULLIF(ia.product_orders, 0)) /
        (ib.product_orders::NUMERIC / (SELECT COUNT(DISTINCT order_id) FROM orders))
    , 2) AS lift
FROM pair_counts pc
JOIN products pa ON pc.product_a = pa.product_id
JOIN products pb ON pc.product_b = pb.product_id
JOIN individual_counts ia ON pc.product_a = ia.product_id
JOIN individual_counts ib ON pc.product_b = ib.product_id
WHERE pc.orders_together >= 10
ORDER BY lift DESC
LIMIT 20;

-- ================================================================
-- ANALYSIS 3: Full ML Training Feature Store Query
-- ================================================================
-- Produces a flat feature table ready to export for churn model training
WITH feature_cutoff AS (
    -- Use 2026-01-01 as the label date for all users
    SELECT '2026-01-01'::DATE AS cutoff_date
),
activity_features AS (
    SELECT
        e.user_id,
        COUNT(*) AS total_events_pre_cutoff,
        COUNT(DISTINCT e.event_date::DATE) AS active_days,
        MAX(e.event_date)::DATE AS last_event_date,
        (SELECT cutoff_date FROM feature_cutoff) - MAX(e.event_date)::DATE
            AS days_since_last_event,
        COUNT(CASE WHEN e.event_date >= (SELECT cutoff_date FROM feature_cutoff)
                                       - INTERVAL '30 days'
              THEN 1 END) AS events_last_30d,
        COUNT(CASE WHEN e.event_type = 'ai_feature_used' THEN 1 END) AS ai_uses,
        COUNT(CASE WHEN e.event_type = 'export' THEN 1 END) AS exports
    FROM events e
    WHERE e.event_date < (SELECT cutoff_date FROM feature_cutoff)
    GROUP BY e.user_id
),
purchase_features AS (
    SELECT
        o.user_id,
        COUNT(DISTINCT o.order_id) AS num_orders,
        SUM(o.total_amount) AS total_spend,
        AVG(o.total_amount) AS avg_order_value,
        (SELECT cutoff_date FROM feature_cutoff) - MAX(o.order_date)::DATE
            AS days_since_last_order,
        COUNT(DISTINCT DATE_TRUNC('month', o.order_date)) AS months_with_purchase
    FROM orders o
    WHERE o.order_date < (SELECT cutoff_date FROM feature_cutoff)
    AND o.status = 'completed'
    GROUP BY o.user_id
),
labels AS (
    -- Label: churned if no activity in 30 days after cutoff
    SELECT
        u.user_id,
        CASE
            WHEN MAX(e.event_date) < (SELECT cutoff_date FROM feature_cutoff)
                                    + INTERVAL '30 days'
            OR MAX(e.event_date) IS NULL
            THEN 1
            ELSE 0
        END AS churned
    FROM users u
    LEFT JOIN events e ON u.user_id = e.user_id
    GROUP BY u.user_id
)
SELECT
    u.user_id,
    u.subscription_tier,
    u.country,
    u.acquisition_channel,
    DATE_PART('day', (SELECT cutoff_date FROM feature_cutoff) - u.created_at::DATE)
        AS account_age_days,
    COALESCE(af.total_events_pre_cutoff, 0) AS total_events,
    COALESCE(af.active_days, 0) AS active_days,
    COALESCE(af.days_since_last_event, 999) AS days_since_last_event,
    COALESCE(af.events_last_30d, 0) AS events_last_30d,
    COALESCE(af.ai_uses, 0) AS ai_uses,
    COALESCE(af.exports, 0) AS exports,
    COALESCE(pf.num_orders, 0) AS num_orders,
    COALESCE(pf.total_spend, 0) AS total_spend,
    COALESCE(pf.avg_order_value, 0) AS avg_order_value,
    COALESCE(pf.days_since_last_order, 999) AS days_since_last_order,
    l.churned AS label

```py
FROM users u
LEFT JOIN activity_features af ON u.user_id = af.user_id
LEFT JOIN purchase_features pf ON u.user_id = pf.user_id
JOIN labels l ON u.user_id = l.user_id
WHERE u.created_at < (SELECT cutoff_date FROM feature_cutoff) - INTERVAL '30 days'
ORDER BY u.user_id;
```

### Chapter Summary

- SQL is a first-class feature engineering tool — aggregations, ratios, lag features, and rolling windows can all be computed before data reaches Python

- Aggregation features (recency, frequency, monetary value) are the foundation of most behavioral ML models

- Data profiling in SQL catches quality issues early — null rates, outliers, duplicates, and distribution statistics can all be computed with a single query

- Cohort analysis groups users by acquisition time and tracks retention — the output is a percentage matrix indexed by cohort and week number

- Funnel analysis measures step-to-step conversion and time between steps — breakdowns by segment reveal which channels and user types convert best

- A/B test analysis in SQL covers sample balance checks, metric comparison, lift calculation, and Z-test significance estimation

- Time series SQL fills gaps with a date spine, creates sessionization using LAG and cumulative SUM, and detects anomalies with rolling Z-scores

- Temporal consistency in feature engineering is non-negotiable — always filter features to data before the label date to prevent leakage

- The e-commerce mini project demonstrates CLV segmentation, product affinity (market basket), and a complete ML training dataset built entirely in SQL

### Cheat Sheet

-- Aggregation feature template
SELECT entity_id,
    COUNT(*) AS total_events,
    COUNT(DISTINCT date_col) AS active_days,
    MAX(date_col) AS last_active,
    SUM(amount) AS total_spend,
    AVG(amount) AS avg_value
FROM events
WHERE date_col < :label_date     -- Temporal cutoff!
GROUP BY entity_id;

-- Cohort retention pattern
DATE_TRUNC('week', created_at) AS cohort_week
(activity_week - cohort_week) / 7 AS week_number
100.0 * COUNT(DISTINCT user_id) / cohort_size AS retention_pct

-- Funnel pattern
MAX(CASE WHEN event_type = 'step_1' THEN 1 ELSE 0 END) AS did_step_1
SUM(did_step_2) / NULLIF(SUM(did_step_1), 0) AS step_conversion

-- A/B test lift
(treatment_rate - control_rate) / control_rate AS relative_lift
z_score = (p_treat - p_ctrl) / SQRT(p_pool * (1-p_pool) * (1/n1 + 1/n2))

-- Fill time series gaps
generate_series(start, end, '1 day'::INTERVAL) AS date_spine
COALESCE(actual_value, 0)

-- Sessionization
LAG(ts) OVER (PARTITION BY user ORDER BY ts) AS prev_ts
CASE WHEN ts - prev_ts > INTERVAL '30 min' THEN 1 ELSE 0 END AS new_session
SUM(new_session) OVER (PARTITION BY user ORDER BY ts) AS session_id

-- Precision / Recall in SQL
tp / NULLIF(tp + fp, 0) AS precision
tp / NULLIF(tp + fn, 0) AS recall
2 * precision * recall / NULLIF(precision + recall, 0) AS f1

### Revision Notes

- Always apply a temporal cutoff in feature engineering queries — no data after the label date

- Use COALESCE(value, default) to handle NULLs from LEFT JOINs in feature tables

- NULLIF(denominator, 0) prevents division-by-zero in all rate calculations

- Cohort analysis = DATE_TRUNC for grouping + week number calculation + HAVING COUNT >= minimum

- Funnel = MAX(CASE WHEN event = step THEN 1 END) per user, then aggregate those flags

- A/B tests need four sanity checks before analysis: split ratio, no overlap, pre-experiment equivalence, novelty effect

- Date spine (generate_series) + LEFT JOIN + COALESCE = the standard pattern for complete time series

- Sessionization = LAG for gap → flag new sessions → SUM the flags as session ID

- STRING_AGG(event ORDER BY ts) gives you the event sequence within a session — useful for sequence models

### Further Reading

- Designing Data-Intensive Applications — Chapter 3 (Storage and Retrieval): foundational for understanding why SQL features work at scale

- SQL for Data Analysis by Cathy Tanimura (O'Reilly)

- Airbnb Engineering Blog — Experimentation at Airbnb: https://medium.com/airbnb-engineering

- dbt (Data Build Tool): https://docs.getdbt.com — the professional tool for managing SQL feature pipelines

- Mode Analytics SQL Tutorial: https://mode.com/sql-tutorial/

### Assignment

You are an ML engineer at a food delivery company. Build a complete SQL feature pipeline for a delivery time prediction model.

Tables available:

orders:     order_id, restaurant_id, user_id, placed_at, delivered_at, 
            order_total, item_count, distance_km, weather_condition
restaurants: restaurant_id, name, cuisine_type, avg_prep_time_mins, city
users:       user_id, name, city, account_created_at

Build these five feature groups in SQL:

- Restaurant features: average historical prep time, average delivery time, delivery time standard deviation, number of orders completed, on-time delivery rate (delivered within promised 45 minutes)

- User features: number of previous orders, average order value, most ordered cuisine type, days since last order

- Time features: hour of day, day of week, is weekend, is lunch hour (11am–2pm), is dinner hour (6pm–9pm)

- Context features: weather condition encoded as a numeric severity score (clear=0, cloudy=1, rain=2, storm=3), distance bucket (short/medium/long)

- Interaction features: restaurant average prep time multiplied by current item count as a proxy for expected prep time, distance divided by a reference average distance as a relative distance feature

Produce a final feature table with no NULLs, ready to be exported directly to a Python training script.

