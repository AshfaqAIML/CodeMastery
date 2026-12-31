---
lesson_id: MACHINE-LEARNING-EXP05-L06
title: "Engineer Useful Features"
chapter_id: MACHINE-LEARNING-EXP05
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 45
order: 6
tags: "feature-engineering,date-features,ratios,interactions,time-series,leakage"
---

# Engineer Useful Features

## Why this matters

A delivery record may contain a timestamp, a distance and a customer identifier. Those raw columns do not always express the pattern a model needs. A weekday may matter more than the full timestamp. Distance per planned stop may be more informative than distance alone. A customer's previous order count may describe experience better than a permanent identifier.

**Feature engineering** creates useful model inputs from information that is already available. It is not permission to invent data or to use information from the future.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a derived feature may be more useful than a raw column.
- Create calendar and time-of-day features from timestamps.
- Represent cyclical values such as hour of day with sine and cosine.
- Create meaningful ratios, counts and interactions.
- Distinguish historical features from information that occurs after the prediction.
- Document formulas, units, source columns and availability time.

## Start with a domain question

Before calculating a new column, ask what pattern you expect it to express.

Examples:

| Raw information | Candidate feature | Question it may help answer |
|---|---|---|
| Dispatch timestamp | Hour of day | Do delays differ by dispatch time? |
| Dispatch timestamp | Weekday / weekend | Does delivery performance vary by day? |
| Distance and planned stops | Distance per planned stop | Is the route workload spread across many stops? |
| Customer history before order | Previous order count | Does experience relate to the outcome? |
| Order value and item count | Average value per item | Is basket composition relevant? |

A good feature has a clear definition and a reason to exist. Do not generate hundreds of arbitrary combinations and keep only those that happen to correlate with the target on the same dataset.

## Calendar and time features

A timestamp combines many pieces of information. Depending on the prediction task, hour, weekday, month, weekend or season may be more useful.

~~~python
import pandas as pd

orders = pd.DataFrame({
    "dispatch_time": [
        "2026-01-05 08:30:00",
        "2026-01-06 17:15:00",
        "2026-01-10 12:00:00"
    ]
})

orders["dispatch_time"] = pd.to_datetime(orders["dispatch_time"])
orders["dispatch_hour"] = orders["dispatch_time"].dt.hour
orders["dispatch_weekday"] = orders["dispatch_time"].dt.dayofweek
orders["is_weekend"] = (orders["dispatch_weekday"] >= 5).astype(int)

print(orders)
~~~

The day-of-week mapping uses Monday as 0 and Sunday as 6. Explain that convention in the feature documentation so the value is not misinterpreted later.

### Cyclical features

Time of day is cyclical. 23:00 and 00:00 are one hour apart, but their ordinary integer values differ by 23. A model using numerical distance may interpret them as far apart.

A sine/cosine pair can represent the cycle:

`hour_sin = sin(2π × hour / 24)`

`hour_cos = cos(2π × hour / 24)`

~~~python
import numpy as np
import pandas as pd

hours = pd.Series([0, 6, 12, 18, 23])

radians = 2 * np.pi * hours / 24
hour_features = pd.DataFrame({
    "hour": hours,
    "hour_sin": np.sin(radians),
    "hour_cos": np.cos(radians)
})

print(hour_features.round(3))
~~~

The pair places times on a circle so values near midnight remain close in the representation. The period must match the feature: 24 for hour of day, 7 for day of week, or 12 for month of year.

![Cyclical encoding places 23:00 and 00:00 next to each other on a circle.](./06-cyclical-time-encoding.svg)

## Ratios and rates

A ratio can express a relationship more directly than its component values.

For example:

- Average item value = order value / item count.
- Distance per planned stop = route distance / planned stops.
- On-time rate = historical on-time deliveries / historical deliveries.

Always define what happens when the denominator is zero or missing. A division-by-zero result is not a meaningful rate.

~~~python
import numpy as np
import pandas as pd

routes = pd.DataFrame({
    "distance_km": [18.0, 42.0, 30.0],
    "planned_stops": [6, 7, 0]
})

routes["distance_per_stop"] = np.divide(
    routes["distance_km"],
    routes["planned_stops"],
    out=np.full(len(routes), np.nan),
    where=routes["planned_stops"].to_numpy() != 0
)

print(routes)
~~~

A missing ratio should be handled explicitly. It does not automatically mean zero distance per stop.

## Historical counts and rolling summaries

A customer's previous-order count, average basket value or recent late-delivery rate can be useful. However, these features require time-aware construction.

Suppose an order is placed on 10 March. A historical count for that order may include records before 10 March, but it must not include orders placed on 11 March or later. If the feature is computed from the full table and then joined back, future records can leak into the past.

A reliable historical feature needs:

- A clear entity key, such as customer ID.
- An event timestamp.
- A strict rule for which prior events are included.
- A cutoff at the prediction time.
- A test that verifies no event after the cutoff contributes.

For time-based projects, construct historical features with a chronological or point-in-time-aware process. A random split alone does not make an incorrectly joined historical feature safe.

## Interactions

An **interaction feature** combines two inputs so a model can represent a relationship that depends on both.

For example, distance may have a different relationship with delay during peak hours. A simple interaction might multiply a numeric distance feature by a peak-hour indicator.

~~~python
import pandas as pd

orders = pd.DataFrame({
    "distance_km": [4.0, 12.0, 25.0],
    "is_peak_hour": [0, 1, 1]
})

orders["distance_peak_interaction"] = (
    orders["distance_km"] * orders["is_peak_hour"]
)

print(orders)
~~~

This feature is zero outside peak hours and equals distance during peak hours. It gives some model families a direct way to represent the combined pattern.

Interactions should be driven by a plausible mechanism or explored through a disciplined validation process. Creating many interactions increases complexity and the chance of overfitting.

## Identifiers are not automatically useful features

An order ID uniquely identifies an order. It may contain an accidental sequence pattern, but it is not usually a meaningful predictor that generalises. A customer ID may encode repeat behaviour, but a model can memorise existing customers and fail for new ones.

Use identifiers for joins, grouping or split control when appropriate. Do not include them as ordinary predictive inputs without a clear reason and an evaluation design that matches the real deployment question.

## Point-in-time feature audit

For every derived feature, record:

| Field | What to document |
|---|---|
| Feature name | Stable, descriptive name |
| Formula | Exact calculation or transformation |
| Source columns | Fields used to construct it |
| Unit | Unit of measure or category meaning |
| Availability time | When all source information is available |
| Missing/zero rule | Behaviour for missing values and invalid denominators |
| Rationale | Why the feature may help |
| Leakage check | Why no target or future information enters the calculation |

![Feature engineering source columns flow through formulas into features, then pass an availability-time check.](./06-feature-engineering-lineage.svg)

## Practical exercise — design five delivery features

A dataset has these columns: `dispatch_time`, `distance_km`, `planned_stops`, `customer_id`, `previous_orders_before_dispatch`, `actual_arrival_time`, and `late_target`.

Design five candidate features. At least one must be a time feature, one a ratio and one an interaction. For each, state its formula and whether all source information is available at dispatch.

**Answer guidance:** Dispatch hour and weekday are available from the timestamp. Distance per planned stop is possible when planned stops is known and is non-zero. A distance-by-peak-hour interaction can combine distance with a peak indicator. Previous-order count may be used if it is computed strictly from events before dispatch. Actual arrival time is future information and must be excluded. `late_target` is the answer, not an input.

## Knowledge check

1. Why might hour-of-day be more useful than a raw timestamp?
2. What problem does sine/cosine encoding address for cyclical features?
3. Why must a historical customer count use only prior events?
4. What should happen when a ratio's denominator is zero?
5. Why is an order ID usually not a reliable predictive feature?

## Summary

Feature engineering expresses domain knowledge as reproducible calculations. Useful derived features may describe time, rates, history or interactions, but every source must exist at prediction time. Record each formula, unit and availability rule, and test that historical calculations do not include future events.

## Glossary

- **Feature engineering:** creating model inputs from source information.
- **Cyclical encoding:** representing a repeating variable so values near the cycle boundary remain close.
- **Interaction:** a feature that represents the combined effect of two or more inputs.
- **Historical feature:** a feature calculated from events before a specified prediction time.
- **Point-in-time feature:** a feature built only from information available at the prediction moment.
- **Feature lineage:** documentation of the sources and transformations used to create a feature.

## Further reading

- pandas — time series and date functionality: https://pandas.pydata.org/docs/user_guide/timeseries.html
- scikit-learn — feature engineering and preprocessing: https://scikit-learn.org/stable/modules/preprocessing.html
