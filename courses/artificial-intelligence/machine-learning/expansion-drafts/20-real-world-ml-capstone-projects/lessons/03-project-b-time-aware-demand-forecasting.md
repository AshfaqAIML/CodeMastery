---
lesson_id: MACHINE-LEARNING-EXP20-L03
title: "Project B: Time-Aware Demand Forecasting"
chapter_id: MACHINE-LEARNING-EXP20
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 80
order: 3
tags: "forecasting-capstone,time-series,rolling-origin,seasonal-naive,forecast-error"
---

# Project B: Time-Aware Demand Forecasting

## Why this matters

A demand forecast is useful only if it predicts the future using information that would genuinely be available at the time. A random train/test split can place later dates in training and earlier dates in testing, making the evaluation unrealistic. Lag features can also leak future observations if their meaning is not checked carefully.

This capstone creates a one-day-ahead demand forecast for a fictional store. It compares a model with a seasonal-naive baseline and evaluates the final chronological period using an expanding history. The exercise is deliberately limited to one-day-ahead forecasts: the previous day's observed demand is assumed to be available before the next day's forecast is produced.

## Learning objectives

- Define a forecast unit, horizon and prediction origin.
- Build lag and calendar features using only past information.
- Compare a candidate model with a seasonal-naive baseline.
- Evaluate the model chronologically with a rolling one-step-ahead process.
- Calculate overall and segment-level forecast errors.
- Explain the difference between one-step and multi-step forecasts.

## Prerequisites

You should understand regression, pandas time indexes, lagged features, MAE and basic time-series plots. Earlier forecasting lessons introduce trend and seasonality; this lesson applies them in a project setting.

## Project brief

A store team needs a forecast for tomorrow's unit demand. The forecast is generated after today's sales are finalised. The prediction unit is one store-day; the target is the number of units sold on the next day; the forecast horizon is one day.

The team wants to use the forecast to inform inventory planning. It is not a guarantee of sales and it does not directly place orders. A human planner considers supplier lead times, current stock, promotions and other information that is not part of this minimal model.

![Project B forecast process: observed demand history is converted into a one-day-ahead feature row and forecast.](./03-demand-forecasting-project.svg)

## Generate a daily demand series

The example creates a daily demand series with a trend, weekly seasonality and random noise. The generator is synthetic and designed to make the temporal workflow reproducible.

~~~bash
python -m pip install numpy pandas scikit-learn
~~~

~~~python
import numpy as np
import pandas as pd

rng = np.random.default_rng(2031)
n_days = 730
dates = pd.date_range("2024-01-01", periods=n_days, freq="D")
day = np.arange(n_days)
weekly_pattern = np.array([3.0, 1.0, 0.0, 1.5, 4.0, 8.0, 6.0])
weekly = weekly_pattern[day % 7]
annual_slow = 5.0 * np.sin(2 * np.pi * day / 365.25)
trend = 0.015 * day
noise = rng.normal(0, 2.2, n_days)
demand = np.maximum(0, 35 + weekly + annual_slow + trend + noise)

series = pd.DataFrame({
    "date": dates,
    "demand": demand,
})
print(series.head())
~~~

## Create one-day-ahead features

For a forecast made before day (t)'s demand is observed, a lag of one day is yesterday's actual demand. A lag of seven days is the demand on the same weekday one week earlier. A rolling average must be shifted so it does not include the target day.

The example builds features from past observations only:

~~~python
def make_forecast_features(frame: pd.DataFrame) -> pd.DataFrame:
    result = frame.copy()
    result["lag_1"] = result["demand"].shift(1)
    result["lag_7"] = result["demand"].shift(7)
    result["lag_14"] = result["demand"].shift(14)
    result["mean_7"] = result["demand"].shift(1).rolling(7).mean()
    result["weekday"] = result["date"].dt.dayofweek
    result["month"] = result["date"].dt.month
    return result.dropna().reset_index(drop=True)

features = make_forecast_features(series)
FEATURES = ["lag_1", "lag_7", "lag_14", "mean_7", "weekday", "month"]
print(features[FEATURES].head())
~~~

![Lag and rolling features for day t use observations dated strictly before day t.](./03-forecast-feature-timeline.svg)

This design is a one-day-ahead forecast. When the forecast horizon is seven days, the actual demand for intermediate days is not known at the forecast origin. A seven-day forecast must therefore use a direct multi-horizon strategy or recursively feed earlier predictions into later steps. It must not use the true future demand values during evaluation.

## Chronological split and baseline

Reserve the final 20% of feature rows as the test period. The seasonal-naive forecast uses the same weekday from the previous week. The candidate model uses a ridge regression pipeline.

~~~python
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

split = int(len(features) * 0.80)
train = features.iloc[:split].copy()
test = features.iloc[split:].copy()

X_train = train[FEATURES]
y_train = train["demand"]
X_test = test[FEATURES]
y_test = test["demand"]

baseline = test["lag_7"].to_numpy()

model = make_pipeline(
    StandardScaler(),
    Ridge(alpha=2.0),
)
model.fit(X_train, y_train)
prediction = model.predict(X_test)

print("Seasonal-naive MAE:", round(mean_absolute_error(y_test, baseline), 3))
print("Ridge forecast MAE:", round(mean_absolute_error(y_test, prediction), 3))
~~~

Because the test features for each day use the actual previous day's demand, the evaluation represents repeated one-day-ahead operation where yesterday's outcome has arrived before today's forecast. It does not represent a single forecast made seven or thirty days in advance.

## Inspect errors by weekday

An overall mean absolute error can hide a forecast that works well on weekdays but poorly at weekends. Report error by meaningful segments, while keeping sample counts visible.

~~~python
evaluation = test[["date", "demand"]].copy()
evaluation["baseline_prediction"] = baseline
evaluation["model_prediction"] = prediction
evaluation["weekday"] = evaluation["date"].dt.day_name()
evaluation["absolute_error"] = (
    evaluation["demand"] - evaluation["model_prediction"]
).abs()

weekday_report = (
    evaluation.groupby("weekday", observed=True)
    .agg(
        rows=("absolute_error", "size"),
        mae=("absolute_error", "mean"),
    )
    .sort_values("mae", ascending=False)
)
print(weekday_report.round(2))
~~~

Also inspect residuals over time. A consistent positive error may indicate that demand is being under-forecast. Large errors around promotions, holidays or supply interruptions may expose missing explanatory variables rather than a problem that a more complicated estimator can solve.

## What changes for multi-step forecasts?

For a multi-day forecast, the prediction origin is fixed. If you forecast the next seven days on Monday, you cannot use Tuesday's actual demand to construct Wednesday's lag feature. You must use only information known on Monday plus earlier model predictions or direct horizon-specific features.

A real project should state whether it is:
- One-step-ahead and refreshed as new observations arrive.
- Multi-step direct, with a model per forecast horizon.
- Multi-step recursive, feeding earlier predictions into later feature rows.
- A probabilistic forecast with prediction intervals or quantiles.

These are different tasks with different error behaviour.

## Common mistakes

- Randomly splitting dates for a future forecasting task.
- Creating rolling features without shifting them first.
- Using actual intermediate test values in a fixed multi-day forecast.
- Comparing a model with no meaningful seasonal baseline.
- Reporting only aggregate MAE and hiding time segments.
- Treating a synthetic trend as a realistic demand process.
- Describing a forecast as a purchase order or guaranteed outcome.

## Practical exercise

Change the test period to the final 30% and compare the model and seasonal-naive MAE. Add a promotion indicator that is known in advance, then explain how it should be encoded. Finally, define a seven-day forecast origin and sketch how you would create direct or recursive multi-step predictions without using future actual demand.

## Knowledge check

1. Why must the forecast origin be defined?
2. Why is the rolling average shifted by one day?
3. What makes the previous-week baseline useful?
4. Why can one-step rolling evaluation use yesterday's actual demand?
5. Why is that same approach invalid for a fixed seven-day forecast made today?

## Summary

Project B forecasts one day ahead using features derived only from past observations. It compares a ridge model with a seasonal-naive baseline and evaluates the final chronological period. The forecast horizon and prediction origin determine which lag features are valid, so multi-step forecasting requires a different evaluation design.

## Further reading

- scikit-learn documentation — time-related feature engineering and regression metrics.
- Machine Learning Chapter 10 — forecasting and validation concepts.
- Hyndman and Athanasopoulos, Forecasting: Principles and Practice.
