---
lesson_id: MACHINE-LEARNING-CH10-L03
title: "Forecasting Numbers"
chapter_id: MACHINE-LEARNING-CH10
course_id: MACHINE-LEARNING
status: completed
order: 3
---

# Forecasting Numbers

## Lesson Overview

A shop needs to estimate tomorrow's sales. A power company needs to estimate electricity demand next week. A school wants to plan how many students may attend a programme next month.

These are forecasting tasks. **Forecasting** means using information available now and from the past to estimate what may happen in the future. The order of time matters: a forecast must not use information that would only become available after the forecast is made.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what a time series is and identify its time order.
- Describe trend, seasonality, noise and lagged features.
- Build a simple forecasting baseline.
- Create lagged features and a rolling average without looking into the future.
- Evaluate a forecasting model with chronological splits.
- Explain why random train/test splitting can create misleading results.
- Describe the limits of a forecast and the need for monitoring.

## What Is a Time Series?

A **time series** is a set of observations recorded in time order. Examples include daily sales, hourly temperatures, monthly electricity usage and weekly website visits.

Imagine checking the same shop's sales every evening. The values are not an unordered collection. Yesterday's sales happened before today's, and today's sales happen before tomorrow's. A forecasting system uses that sequence.

Time-series data may contain several patterns:

- **Trend:** A long-term increase or decrease.
- **Seasonality:** A pattern that repeats at a known interval, such as each weekday or each year.
- **Noise:** Random variation that is difficult to predict.
- **Special events:** Holidays, promotions, closures or disruptions that can change the normal pattern.

![A time series with trend, weekly seasonality and a chronological forecasting evaluation split](./03-forecasting-timeline.svg)

## Start with a Simple Baseline

Before building a model, choose a simple forecast.

For a series with no obvious weekly pattern, a **naive forecast** predicts that the next value will equal the latest observed value.

For daily sales with a weekly pattern, a **seasonal naive forecast** may use the value from the same weekday one week earlier. For example, a Monday forecast may start with last Monday's sales.

A baseline is important because a complicated model should improve on something sensible. If sales have a strong weekly pattern, compare the model with the same-weekday baseline rather than only with a constant average.

## Create Lagged Features

A **lagged feature** stores an earlier value of the time series. If today's sales are the target, yesterday's sales may be lag 1 and sales from seven days ago may be lag 7.

A **rolling average** summarises a recent window of past values. For example, a seven-day rolling average can smooth noisy daily values.

There is a crucial detail: the rolling average must end before the target time. If the row predicts tomorrow, today's value may be included; tomorrow's value may not.

For a one-step-ahead forecast, a feature table could contain:

| Feature | Meaning |
|---|---|
| lag 1 | Most recently observed value |
| lag 2 | Value from two days earlier |
| lag 7 | Value from the same weekday last week |
| lag 14 | Value from two weeks earlier |
| rolling mean 7 | Average of the previous seven observed values |

## Build a Complete One-Day-Ahead Example

The following example creates an artificial daily sales series with an upward trend, a weekly pattern and random noise. It compares a random-forest regressor with a seasonal naive baseline.

The target is the next day's value. This is a rolling one-day-ahead setting: when the real value for a day becomes available, it can be used to predict the next day. It is not a single forecast made 56 days in advance.

Install the packages:

~~~bash
python -m pip install numpy pandas scikit-learn
~~~

Run the example:

~~~python
import numpy as np
import pandas as pd

from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.model_selection import TimeSeriesSplit, cross_val_score

# Create 900 days of fictional sales observations.
rng = np.random.default_rng(42)
number_of_days = 900

day_number = np.arange(number_of_days)
dates = pd.date_range(
    start="2022-01-01",
    periods=number_of_days,
    freq="D"
)

trend = 100 + 0.04 * day_number
weekly_pattern = 18 * np.sin(2 * np.pi * day_number / 7)
noise = rng.normal(0, 6, number_of_days)

sales = trend + weekly_pattern + noise
series = pd.Series(sales, index=dates, name="sales")

# Construct features using past values only.
data = pd.DataFrame({"target": series})

for lag in [1, 2, 7, 14, 28]:
    data[f"lag_{lag}"] = data["target"].shift(lag)

# Shift first so the rolling mean does not include the target day's value.
data["rolling_mean_7"] = (
    data["target"].shift(1).rolling(window=7).mean()
)

data = data.dropna()

X = data.drop(columns="target")
y = data["target"]

# Keep the latest 56 days for a final chronological test.
test_horizon = 56

X_train = X.iloc[:-test_horizon]
X_test = X.iloc[-test_horizon:]
y_train = y.iloc[:-test_horizon]
y_test = y.iloc[-test_horizon:]

# Expanding-window chronological cross-validation.
time_cv = TimeSeriesSplit(
    n_splits=5,
    test_size=28
)

model = RandomForestRegressor(
    n_estimators=200,
    min_samples_leaf=3,
    random_state=42,
    n_jobs=-1
)

cv_mae = -cross_val_score(
    model,
    X_train,
    y_train,
    cv=time_cv,
    scoring="neg_mean_absolute_error"
)

print("Cross-validation MAE by fold:", np.round(cv_mae, 2))
print("Mean cross-validation MAE:", round(cv_mae.mean(), 2))

# Fit on all development history and evaluate on the later test period.
model.fit(X_train, y_train)
predictions = model.predict(X_test)

# Seasonal naive forecast: use the value from seven days earlier.
seasonal_naive = X_test["lag_7"].to_numpy()

model_mae = mean_absolute_error(y_test, predictions)
baseline_mae = mean_absolute_error(y_test, seasonal_naive)
model_rmse = np.sqrt(mean_squared_error(y_test, predictions))

print("\nFinal test comparison")
print("Random forest MAE:", round(model_mae, 2))
print("Seasonal naive MAE:", round(baseline_mae, 2))
print("Random forest RMSE:", round(model_rmse, 2))
~~~

With the fixed artificial series and scikit-learn 1.8.0, the mean cross-validation MAE is approximately 5.63. On the final 56 days, the random forest MAE is about 5.17 and the seasonal naive MAE is about 6.09. These are demonstration results for generated data, not an expectation for real sales.

## Why the Split Must Follow Time

A random split can place future observations in the training set and earlier observations in the test set. The model may then learn from a period that would not have been available when an earlier forecast was made.

For a time series, sort observations by timestamp, create features only from the past and evaluate on later observations. Scikit-learn's TimeSeriesSplit provides expanding chronological splits. For equally spaced samples, its test folds can cover comparable time intervals.

A gap may be appropriate when the prediction horizon or overlapping feature windows could otherwise allow information to cross the boundary. The correct gap depends on the data frequency, target horizon and how features are built.

## Avoid a Common Forecasting Leak

Suppose you want to predict tomorrow's sales. You create a seven-day rolling average using today's value and the next six days. The feature now contains information from after the prediction time. The model may score well because it has been given part of the answer.

Use shift before rolling, as shown in the code:

~~~python
past_seven_day_mean = series.shift(1).rolling(7).mean()
~~~

This means that the value on a date uses only observations before that date. Always write down when a forecast is made and which observations would have been known at that moment.

## What Changes for Longer Forecast Horizons?

The example predicts one day ahead repeatedly. A different task is to predict the next 30 days from one fixed date.

For a longer horizon, actual values from the early forecast days are not yet known. You cannot use them as lagged inputs for later forecast days. Common approaches include:

- **Direct forecasting:** Train a model for each forecast horizon or target horizon.
- **Recursive forecasting:** Predict the next step, then use that predicted value to help predict the following step.
- **Multi-output forecasting:** Predict several future values together.

Each approach has limitations. Recursive forecasts can accumulate errors. A direct model may need more data for each horizon. The evaluation must imitate the way forecasts will be used.

## Other Real-World Difficulties

Forecasts can fail when:

- A public holiday or promotion changes normal behaviour.
- A new store opens or a product disappears.
- The data collection system changes.
- A supply shortage limits sales even when customer demand is high.
- Weather or transport disruption changes the pattern.
- A sudden event is unlike anything in the training data.

Add relevant calendar or context features only when those values are known at forecast time. Keep a record of special events and monitor errors after deployment.

## Common Mistakes

- **Shuffling a time series randomly:** The model may learn from future observations.
- **Using the target day's value in a lag or rolling feature:** This leaks the answer.
- **Comparing only with a constant average:** A seasonal baseline may be more appropriate.
- **Using MAPE without checking zero or near-zero targets:** Percentage errors can become undefined or extreme.
- **Treating a one-day-ahead model as a 30-day forecast model:** The information available at each prediction time is different.
- **Ignoring missing timestamps:** Gaps can change the meaning of lag features.
- **Reporting only one test period:** Performance may change across seasons and unusual events.

## Practical Exercise

Use a daily temperature, electricity or sales dataset.

1. Sort records by timestamp.
2. Plot the series and identify any visible trend or repeating pattern.
3. Create a naive or seasonal naive baseline.
4. Construct at least three lagged features.
5. Create a shifted rolling average.
6. Use a chronological split and TimeSeriesSplit for development.
7. Compare the candidate model with the baseline using MAE.
8. Explain what your forecast would do during a holiday or an unexpected disruption.

### Answer Guidance

State the forecast time and horizon first. Ensure every feature uses information available at that moment. Keep the latest period separate for the final evaluation. A useful report shows the baseline MAE, model MAE, the dates covered by the test period and at least one example where the model's error was large.

## Knowledge Check

1. What is a time series?
2. What is the difference between trend and seasonality?
3. What does a lagged feature represent?
4. Why must a rolling average be shifted before use as a predictor?
5. Why can a random split mislead a time-series evaluation?
6. What does TimeSeriesSplit do?
7. What is a seasonal naive forecast?
8. Why is a repeated one-day-ahead forecast different from a 30-day forecast made once?

## Summary

Forecasting uses past information to estimate future values. Time order must be preserved. Begin with a suitable naive baseline, create lagged and rolling features using only past observations, and evaluate on later periods. The prediction horizon defines what information is available. Trends, seasonality, holidays and sudden changes all affect how reliable a forecast will be.

## Key Terminology

- **Forecasting:** Estimating future values using information available at the forecast time.
- **Time series:** Observations recorded in time order.
- **Trend:** A long-term increase or decrease in a series.
- **Seasonality:** A pattern that repeats at a known interval.
- **Noise:** Variation that is not easily explained by the model.
- **Lagged feature:** A feature made from an earlier observation.
- **Rolling average:** An average over a moving window of past observations.
- **Naive forecast:** A simple forecast that uses a recent value as the prediction.
- **Seasonal naive forecast:** A forecast that uses the value from the same seasonal position in an earlier cycle.
- **Forecast horizon:** How far into the future a prediction is made.
- **TimeSeriesSplit:** A chronological cross-validation splitter for time-ordered samples.
- **Data leakage:** The use of information that would not be available at the prediction time.

## Further Reading

- [Scikit-learn: TimeSeriesSplit API](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html).
- [Scikit-learn: Lagged features for time-series forecasting](https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html).
- [An Introduction to Statistical Learning](https://www.statlearning.com/).
