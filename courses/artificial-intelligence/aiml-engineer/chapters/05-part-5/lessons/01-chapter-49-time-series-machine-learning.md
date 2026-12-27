---
lesson_id: AIML-ENGINEER-CH05-L01
title: "Time Series Machine Learning"
chapter_id: AIML-ENGINEER-CH05
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 26
order: 1
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-49-time-series-machine-learning"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Time Series Machine Learning

### Learning Objectives

By the end of this chapter you will be able to:

- Identify and decompose the core components of time series data: trend, seasonality, and stationarity

- Implement and understand ARIMA and SARIMA models

- Apply Exponential Smoothing methods for forecasting

- Use Facebook's Prophet library for practical business forecasting

- Engineer features from time series data for use with standard ML models

- Understand where LSTM fits into the time series toolkit (previewed, full depth in Chapter 56)

- Answer time series interview questions with statistical and practical depth

### Introduction

Time series data is everywhere in production AI systems: stock prices, sensor readings, website traffic, sales figures, server metrics, and model performance over time. Unlike the i.i.d. (independent and identically distributed) assumption that underlies most standard ML algorithms, time series data has an inherent temporal dependency — today's value is influenced by yesterday's, last week's, and last year's.

This chapter covers the classical statistical toolkit (ARIMA, SARIMA, Exponential Smoothing) that has powered forecasting for decades, modern practical tools (Prophet), and the ML feature-engineering approach that lets you apply standard regression/classification models to temporal data. Deep learning approaches (LSTM, GRU, Transformers for time series) are previewed here and covered in full in Part 8.

### Time Series Concepts

### Core Components

Every time series can conceptually be decomposed into:

Trend — the long-term increase or decrease in the data (e.g., steadily growing user base).

Seasonality — regular, periodic fluctuations tied to a fixed calendar cycle (daily, weekly, yearly — e.g., retail sales spiking every December).

Cyclic patterns — fluctuations that are not of fixed period, often tied to economic or business cycles (longer and less regular than seasonality).

Noise / Residual — the irregular, unpredictable component left after removing trend and seasonality.

Observed = Trend + Seasonality + Residual   (additive decomposition)
Observed = Trend × Seasonality × Residual   (multiplicative decomposition)

Use additive decomposition when seasonal fluctuations are roughly constant in magnitude regardless of the trend level. Use multiplicative decomposition when seasonal fluctuations grow proportionally with the trend (e.g., sales seasonality that grows as the overall business grows).

### Decomposition in Practice

```py
import numpy as np
import pandas as pd
from statsmodels.tsa.seasonal import seasonal_decompose

# Simulate a realistic business metric: daily active users over 3 years
np.random.seed(42)
dates = pd.date_range(start="2023-01-01", periods=1095, freq="D")

t = np.arange(len(dates))
trend = 1000 + t * 2.5                                   # steady growth
seasonality = 200 * np.sin(2 * np.pi * t / 365.25)        # yearly cycle
weekly_pattern = 50 * np.sin(2 * np.pi * t / 7)            # weekly cycle
noise = np.random.normal(0, 30, len(dates))

dau = trend + seasonality + weekly_pattern + noise
series = pd.Series(dau, index=dates)

decomposition = seasonal_decompose(series, model="additive", period=365)

print("Decomposition components (first 5 values):")
print(f"Trend:    {decomposition.trend.dropna().head().values}")
print(f"Seasonal: {decomposition.seasonal.head().values}")
print(f"Residual: {decomposition.resid.dropna().head().values}")

# In a notebook: decomposition.plot() shows all four panels
```

### Stationarity

A time series is stationary if its statistical properties — mean, variance, and autocorrelation — do not change over time. Most classical forecasting models (ARIMA in particular) assume or require stationarity.

Why it matters: A non-stationary series (e.g., one with a strong upward trend) has a changing mean over time, which breaks the mathematical assumptions behind autoregressive modeling. You typically must transform a series to be stationary before modeling it with ARIMA.

### Testing for Stationarity: Augmented Dickey-Fuller (ADF) Test

The ADF test checks the null hypothesis that a unit root is present (i.e., the series is non-stationary).

```py
from statsmodels.tsa.stattools import adfuller

def check_stationarity(series, name="Series"):
    """
    Runs the Augmented Dickey-Fuller test.
    Null hypothesis: the series is non-stationary.
    A small p-value (< 0.05) allows us to reject the null,
    meaning the series is likely stationary.
    """
    result = adfuller(series.dropna())

    print(f"\n--- ADF Test: {name} ---")
    print(f"ADF Statistic: {result[0]:.4f}")
    print(f"p-value:       {result[1]:.4f}")
    print(f"Critical Values:")
    for key, value in result[4].items():
        print(f"  {key}: {value:.4f}")

    if result[1] < 0.05:
        print("→ Series is likely STATIONARY (reject null hypothesis)")
    else:
        print("→ Series is likely NON-STATIONARY (fail to reject null hypothesis)")

    return result[1] < 0.05

check_stationarity(series, name="Raw DAU series")

# Making a series stationary via differencing
differenced = series.diff().dropna()
check_stationarity(differenced, name="First-order differenced DAU")
```

### Differencing

Differencing transforms a series by subtracting the previous value from the current value, which removes trend (and, with seasonal differencing, seasonality too).

First difference:    y'_t = y_t - y_(t-1)
Seasonal difference: y'_t = y_t - y_(t-s)     where s = season length
 # First-order differencing removes linear trend
first_diff = series.diff().dropna()

# Seasonal differencing removes yearly seasonality (s=365)
seasonal_diff = series.diff(365).dropna()

# Sometimes both are needed together
combined_diff = series.diff().diff(365).dropna()

### Autocorrelation (ACF) and Partial Autocorrelation (PACF)

ACF measures the correlation between a series and its own lagged values. PACF measures the correlation between a series and a lag, after removing the effects of shorter lags. These plots are the primary tool for choosing ARIMA's p and q parameters.

from statsmodels.graphics.tsaplots import plot_acf, plot_pacf

# In a notebook:
# plot_acf(differenced, lags=40)
# plot_pacf(differenced, lags=40)

# ACF: helps identify the Moving Average (q) order
#   - sharp cutoff after lag q suggests an MA(q) process
# PACF: helps identify the AutoRegressive (p) order
#   - sharp cutoff after lag p suggests an AR(p) process

### ARIMA and SARIMA

### ARIMA: AutoRegressive Integrated Moving Average

ARIMA combines three components, denoted ARIMA(p, d, q):

AR(p) — AutoRegressive: the current value is a linear combination of the p previous values.

y_t = c + φ₁y_(t-1) + φ₂y_(t-2) + ... + φ_p·y_(t-p) + ε_t

I(d) — Integrated: the number of times the series must be differenced to become stationary.

MA(q) — Moving Average: the current value is a linear combination of the past q forecast errors.

y_t = c + ε_t + θ₁ε_(t-1) + θ₂ε_(t-2) + ... + θ_q·ε_(t-q)

Combined, ARIMA(p,d,q) models the differenced series as a combination of both autoregressive and moving-average terms.

### Choosing p, d, q

d: determined by how many times differencing is needed to achieve stationarity (via ADF test)
p: determined by PACF plot — where it cuts off sharply
q: determined by ACF plot — where it cuts off sharply

In practice, engineers commonly use automated search (e.g., auto_arima from the pmdarima library) rather than manually reading ACF/PACF plots, especially in production settings.

### Implementation

```py
import pandas as pd
import numpy as np
from statsmodels.tsa.arima.model import ARIMA
from sklearn.metrics import mean_absolute_error, mean_squared_error

# Simulate a simpler, trend-only series suited to ARIMA demonstration
np.random.seed(42)
n = 200
trend_series = np.cumsum(np.random.normal(0.5, 1, n)) + 100
dates = pd.date_range(start="2024-01-01", periods=n, freq="D")
ts = pd.Series(trend_series, index=dates)

train = ts[:-20]
test = ts[-20:]

# Fit ARIMA(p=2, d=1, q=2)
model = ARIMA(train, order=(2, 1, 2))
fitted_model = model.fit()

print(fitted_model.summary())

# Forecast
forecast = fitted_model.forecast(steps=len(test))

mae = mean_absolute_error(test, forecast)
rmse = np.sqrt(mean_squared_error(test, forecast))

print(f"\nMAE:  {mae:.4f}")
print(f"RMSE: {rmse:.4f}")
```

### SARIMA: Seasonal ARIMA

SARIMA extends ARIMA with an additional seasonal component, denoted SARIMA(p,d,q)(P,D,Q,s), where the uppercase letters are the seasonal counterparts of the lowercase ones, and s is the length of the seasonal cycle (e.g., 12 for monthly data with yearly seasonality, 7 for daily data with weekly seasonality).

```py
from statsmodels.tsa.statespace.sarimax import SARIMAX

# Simulate monthly sales data with yearly seasonality
np.random.seed(42)
n_months = 60
t = np.arange(n_months)
monthly_trend = 500 + t * 3
monthly_seasonality = 100 * np.sin(2 * np.pi * t / 12)
monthly_noise = np.random.normal(0, 15, n_months)
monthly_sales = monthly_trend + monthly_seasonality + monthly_noise

dates = pd.date_range(start="2021-01-01", periods=n_months, freq="MS")
sales_series = pd.Series(monthly_sales, index=dates)

train = sales_series[:-12]
test = sales_series[-12:]

# SARIMA(1,1,1)(1,1,1,12) — order=(p,d,q), seasonal_order=(P,D,Q,s)
sarima_model = SARIMAX(
    train,
    order=(1, 1, 1),
    seasonal_order=(1, 1, 1, 12),
    enforce_stationarity=False,
    enforce_invertibility=False
)
sarima_fitted = sarima_model.fit(disp=False)

forecast = sarima_fitted.forecast(steps=12)

mae = mean_absolute_error(test, forecast)
print(f"SARIMA MAE: {mae:.4f}")

# Confidence intervals for the forecast
forecast_result = sarima_fitted.get_forecast(steps=12)
conf_int = forecast_result.conf_int()
print("\n95% Confidence Intervals for forecast:")
print(conf_int)
```

### Using auto_arima for Automated Order Selection

# pip install pmdarima
from pmdarima import auto_arima

auto_model = auto_arima(
    train,
    seasonal=True,
    m=12,                  # seasonal period
    stepwise=True,          # faster search strategy
    suppress_warnings=True,
    trace=True              # prints search progress
)

print(auto_model.summary())
forecast = auto_model.predict(n_periods=12)

### Exponential Smoothing

Exponential smoothing methods forecast future values as weighted averages of past observations, with weights decaying exponentially as observations get older — more recent data matters more.

### Simple Exponential Smoothing (SES)

For data with no trend or seasonality:

ŷ_(t+1) = α·y_t + (1-α)·ŷ_t

α (alpha) is the smoothing parameter between 0 and 1 — higher values weight recent observations more heavily.

### Holt's Linear Trend Method

Extends SES to handle a trend component using two smoothing parameters: α for the level and β for the trend.

### Holt-Winters (Triple Exponential Smoothing)

Extends Holt's method further to handle seasonality, using a third smoothing parameter γ for the seasonal component. This is the most commonly used exponential smoothing method in practice.

```py
from statsmodels.tsa.holtwinters import ExponentialSmoothing

# Using the same monthly sales data with trend + seasonality
train = sales_series[:-12]
test = sales_series[-12:]

hw_model = ExponentialSmoothing(
    train,
    trend="add",           # additive trend
    seasonal="add",        # additive seasonality
    seasonal_periods=12
)
hw_fitted = hw_model.fit()

forecast = hw_fitted.forecast(12)

mae = mean_absolute_error(test, forecast)
rmse = np.sqrt(mean_squared_error(test, forecast))
print(f"Holt-Winters MAE:  {mae:.4f}")
print(f"Holt-Winters RMSE: {rmse:.4f}")

# Inspect fitted smoothing parameters
print(f"\nAlpha (level):   {hw_fitted.params['smoothing_level']:.4f}")
print(f"Beta (trend):    {hw_fitted.params['smoothing_trend']:.4f}")
print(f"Gamma (seasonal):{hw_fitted.params['smoothing_seasonal']:.4f}")
```

When to use Exponential Smoothing over ARIMA: Holt-Winters is often simpler to fit, more robust with limited data, and a strong practical baseline. ARIMA/SARIMA can capture more complex autocorrelation structures but requires more careful stationarity analysis and parameter tuning.

### Prophet

Prophet, developed by Meta (Facebook), is designed to be a robust, easy-to-use forecasting tool for business time series with strong seasonal effects and multiple seasons of historical data, including support for holiday effects.

### Why Prophet Is Popular in Industry

- Handles missing data and outliers gracefully

- Automatically detects trend changepoints

- Easily incorporates holiday effects

- Requires minimal manual tuning to get a reasonable baseline forecast

- Designed for business analysts as much as for engineers — interpretable by non-experts

### Implementation

```py
# pip install prophet
from prophet import Prophet
import pandas as pd

# Prophet requires columns named exactly 'ds' (date) and 'y' (value)
prophet_df = pd.DataFrame({
    "ds": sales_series.index,
    "y": sales_series.values
})

train_df = prophet_df[:-12]
test_df = prophet_df[-12:]

model = Prophet(
    yearly_seasonality=True,
    weekly_seasonality=False,
    daily_seasonality=False,
    changepoint_prior_scale=0.05   # controls trend flexibility
)

# Add holiday effects (example: US holidays)
# from prophet.make_holidays import make_holidays_df
# holidays = make_holidays_df(year_list=[2021,2022,2023,2024], country='US')
# model.add_country_holidays(country_name='US')

model.fit(train_df)

# Create future dataframe and forecast
future = model.make_future_dataframe(periods=12, freq="MS")
forecast = model.predict(future)

# forecast contains: yhat (prediction), yhat_lower, yhat_upper (confidence interval)
forecast_test_period = forecast.tail(12)

mae = mean_absolute_error(test_df["y"].values, forecast_test_period["yhat"].values)
print(f"Prophet MAE: {mae:.4f}")

print(forecast_test_period[["ds", "yhat", "yhat_lower", "yhat_upper"]])

# model.plot(forecast)               # forecast plot with confidence intervals
# model.plot_components(forecast)    # trend, yearly, weekly component plots
```

### ML for Time Series (Feature Engineering Approach)

Rather than using specialized time series models, a very common and often highly effective approach is to convert the time series forecasting problem into a standard supervised ML regression problem through feature engineering.

### Lag Features

```py
import pandas as pd
import numpy as np

def create_lag_features(series: pd.Series, lags: list) -> pd.DataFrame:
    """
    Creates lag features: the value at t-1, t-2, etc.
    This is the most fundamental time series feature engineering technique.
    """
    df = pd.DataFrame({"y": series})
    for lag in lags:
        df[f"lag_{lag}"] = series.shift(lag)
    return df

lag_df = create_lag_features(sales_series, lags=[1, 2, 3, 12])
print(lag_df.head(15))
```

### Rolling Window Features

```py
def create_rolling_features(series: pd.Series, windows: list) -> pd.DataFrame:
    """
    Creates rolling statistics: moving average, std, min, max.
    Captures local trend and volatility.
    """
    df = pd.DataFrame({"y": series})
    for window in windows:
        df[f"rolling_mean_{window}"] = series.shift(1).rolling(window).mean()
        df[f"rolling_std_{window}"] = series.shift(1).rolling(window).std()
        df[f"rolling_min_{window}"] = series.shift(1).rolling(window).min()
        df[f"rolling_max_{window}"] = series.shift(1).rolling(window).max()
    return df

rolling_df = create_rolling_features(sales_series, windows=[3, 6, 12])
print(rolling_df.tail(10))
```

Critical detail — always shift before rolling. series.shift(1).rolling(window) ensures the rolling statistic only uses past data relative to the row it's describing. Forgetting the shift causes data leakage — the model would see information from the future (including the current target value) during training, producing unrealistically good validation scores that collapse in production.

### Calendar / Date Features

```py
def create_calendar_features(df: pd.DataFrame, date_col: str) -> pd.DataFrame:
    """Extracts calendar-based features from a datetime index/column"""
    dt = df[date_col]
    df["month"] = dt.dt.month
    df["day_of_week"] = dt.dt.dayofweek
    df["day_of_year"] = dt.dt.dayofyear
    df["quarter"] = dt.dt.quarter
    df["is_month_start"] = dt.dt.is_month_start.astype(int)
    df["is_month_end"] = dt.dt.is_month_end.astype(int)
    df["is_weekend"] = (dt.dt.dayofweek >= 5).astype(int)

    # Cyclical encoding — critical for capturing periodicity
    # (month 12 and month 1 are "close" in reality but far apart numerically)
    df["month_sin"] = np.sin(2 * np.pi * df["month"] / 12)
    df["month_cos"] = np.cos(2 * np.pi * df["month"] / 12)

    return df
```

### Full Feature Engineering + ML Pipeline

```py
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error

def build_time_series_ml_dataset(series: pd.Series) -> pd.DataFrame:
    df = pd.DataFrame({"y": series})
    df["date"] = series.index

    # Lag features
    for lag in [1, 2, 3, 12]:
        df[f"lag_{lag}"] = series.shift(lag)

    # Rolling features (always shift(1) first to avoid leakage)
    df["rolling_mean_3"] = series.shift(1).rolling(3).mean()
    df["rolling_std_3"] = series.shift(1).rolling(3).std()

    # Calendar features
    df["month"] = df["date"].dt.month
    df["month_sin"] = np.sin(2 * np.pi * df["month"] / 12)
    df["month_cos"] = np.cos(2 * np.pi * df["month"] / 12)

    df = df.drop(columns=["date"]).dropna()
    return df

ml_df = build_time_series_ml_dataset(sales_series)

# CRITICAL: time series train/test splits must be chronological — NEVER random shuffle
split_point = int(len(ml_df) * 0.85)
train_df = ml_df.iloc[:split_point]
test_df = ml_df.iloc[split_point:]

X_train = train_df.drop(columns=["y"])
y_train = train_df["y"]
X_test = test_df.drop(columns=["y"])
y_test = test_df["y"]

rf_model = RandomForestRegressor(n_estimators=200, random_state=42)
rf_model.fit(X_train, y_train)

predictions = rf_model.predict(X_test)
mae = mean_absolute_error(y_test, predictions)
print(f"Random Forest (feature-engineered) MAE: {mae:.4f}")

# Feature importance reveals which lags/features matter most
importances = pd.Series(rf_model.feature_importances_, index=X_train.columns)
print("\nFeature Importances:")
print(importances.sort_values(ascending=False))
```

Why this approach is powerful: It lets you use the entire standard ML toolkit — Random Forest, XGBoost, LightGBM (Chapter 45) — including their strengths in handling nonlinearity, feature interactions, and mixed data types (combining time series lags with external features like promotions, weather, or economic indicators).

### LSTM for Time Series (Preview)

Long Short-Term Memory networks (full depth in Chapter 56) are a deep learning approach well-suited to sequential data. Unlike ARIMA, which is fundamentally linear, or feature-engineered ML, which requires manual lag/window design, LSTMs can automatically learn complex temporal dependencies directly from raw sequences.

### When LSTMs Make Sense for Time Series

- Large amounts of historical data are available (deep learning needs data volume to outperform classical methods)

- Complex, nonlinear temporal patterns exist that are hard to hand-engineer as features

- Multiple related time series can be modeled jointly (e.g., forecasting demand across thousands of products using a single shared model)

- Multivariate time series with complex cross-variable dependencies

### When Classical Methods Still Win

For many business forecasting problems with limited history (a few years of monthly data), ARIMA, Holt-Winters, or Prophet often match or beat LSTMs while being far faster to train, easier to interpret, and requiring less data and tuning. A common industry rule of thumb: start with classical methods and feature-engineered ML as strong baselines; reach for deep learning only when you have the data volume and complexity to justify it.

Conceptual LSTM architecture for time series (full implementation in Chapter 56):

Input sequence [y_(t-n), ..., y_(t-1)]
        ↓
   LSTM layer(s) — learns temporal dependencies
        ↓
   Dense output layer
        ↓
   Prediction ŷ_t

### Common Mistakes

Using random train/test splits on time series data. This causes severe data leakage — the model trains on future data to predict the past. Always split chronologically.

Forgetting to shift before computing rolling window features. rolling() without a preceding shift(1) includes the current row's target value in its own feature, leaking the answer into the input.

Ignoring stationarity requirements for ARIMA. Fitting ARIMA on a strongly trending, non-stationary series without appropriate differencing (d) produces unreliable forecasts and unstable parameter estimates.

Evaluating forecasts with a single train/test split. Time series performance should ideally be validated with rolling-origin (walk-forward) cross-validation — repeatedly training on an expanding window and testing on the next period — rather than a single static split, to get a robust estimate of real-world performance.

Not accounting for multiple seasonalities. Retail and web traffic data often has both weekly AND yearly seasonality simultaneously. A model that only captures one will systematically miss patterns.

Treating time series forecasting as if if it has no uncertainty. Point forecasts alone are often insufficient for business decisions — always report confidence/prediction intervals when possible (SARIMA, Prophet, and quantile regression variants of ML models all support this).

### Interview Questions

### Beginner Level

What is stationarity in a time series, and why does it matter?

A stationary time series has statistical properties — mean, variance, autocorrelation structure — that do not change over time. It matters because many classical forecasting models, particularly ARIMA, assume stationarity in their mathematical formulation. A series with a strong trend or changing variance violates this assumption, leading to unreliable parameter estimates and forecasts unless the series is transformed (e.g., via differencing) first.

What are trend, seasonality, and residual in time series decomposition?

Trend is the long-term increase or decrease in the series. Seasonality is a regular, fixed-period pattern (daily, weekly, yearly). Residual is what remains after removing trend and seasonality — ideally close to random noise if the decomposition captured the meaningful structure well.

Why can't you randomly shuffle time series data before a train/test split?

Random shuffling would let the model train on data points that occur chronologically after the test set, meaning it could "see the future" during training — a form of data leakage. Time series splits must respect chronological order: train on earlier data, test on later data.

### Intermediate Level

Explain the three components of an ARIMA(p,d,q) model.

p is the autoregressive order — the number of past values (lags) used to predict the current value. d is the degree of differencing needed to make the series stationary — how many times consecutive differencing is applied to remove trend. q is the moving average order — the number of past forecast errors used in the prediction. ACF plots help identify q, PACF plots help identify p, and the ADF test/differencing process determines d.

How does SARIMA differ from ARIMA?

SARIMA extends ARIMA with a seasonal component (P,D,Q,s) in addition to the regular (p,d,q) component, where s is the length of the seasonal cycle. This allows SARIMA to explicitly model recurring seasonal patterns (e.g., yearly retail cycles) in addition to the non-seasonal autocorrelation structure that plain ARIMA captures.

Why is it important to shift before computing rolling window features in a feature-engineered ML approach to time series?

If you compute a rolling mean without shifting first, the window for a given row includes that row's own value — meaning the feature used to predict y_t partially contains y_t itself. This is data leakage: it inflates validation performance during development but fails in production, where the true future value is obviously unavailable at prediction time. series.shift(1).rolling(window) ensures the feature only uses strictly past information.

### Advanced Level

When would you prefer a feature-engineered ML approach (e.g., XGBoost with lag features) over classical statistical models like ARIMA or Prophet for time series forecasting?

Feature-engineered ML approaches are preferable when: you have external/exogenous features beyond just the time series' own history (promotions, weather, pricing, macroeconomic indicators) that classical univariate models can't naturally incorporate; you need to forecast many related series simultaneously and want a single shared model that can generalize across them (e.g., thousands of SKUs); the relationships are highly nonlinear and involve complex feature interactions that tree-based models capture well; or you want to leverage existing ML infrastructure/tooling (cross-validation, hyperparameter tuning, feature importance) rather than specialized time series tooling. Classical models remain preferable for smaller datasets, when interpretable trend/seasonality decomposition itself is a deliverable, or when robust uncertainty quantification (confidence intervals) is a priority and well-supported out of the box.

What is walk-forward (rolling-origin) validation, and why is it preferred over a single train/test split for time series?

Walk-forward validation repeatedly trains a model on an expanding (or sliding) window of historical data and evaluates it on the next chunk of unseen future data, then moves the window forward and repeats. This produces multiple performance estimates across different time periods rather than relying on a single arbitrary split point, giving a more robust and realistic estimate of how the model would perform if deployed and retrained periodically in production. It also reveals whether model performance is stable over time or degrades in certain periods (e.g., during regime changes), which a single static split would hide.

Explain why cyclical encoding (sin/cos transformation) is used for calendar features like month or day-of-week instead of using the raw integer value.

Raw integer encoding (month=1 through month=12) implies a false linear ordering and a discontinuity — December (12) and January (1) are numerically far apart despite being temporally adjacent. This can mislead models, especially linear ones and even tree-based models to a lesser extent, into not recognizing the cyclical adjacency. Cyclical encoding maps the value onto a circle using sin(2π·x/period) and cos(2π·x/period) pairs, so that the numeric distance between December and January becomes small, correctly reflecting their true temporal proximity, while still preserving the ability to distinguish all values in the cycle uniquely (the sin/cos pair together is needed since sin or cos alone is not injective over a full cycle).

### Practical Exercises

Exercise 1: Given a monthly time series, run the ADF test on the raw series, then on its first difference, and then on its seasonally-differenced version (diff(12)). Report which transformation achieves stationarity.

Exercise 2: Fit both an ARIMA and a Holt-Winters model on the same synthetic seasonal dataset from this chapter, compare their MAE and RMSE on a held-out test set, and discuss which performed better and why.

Exercise 3: Implement walk_forward_validation(series, model_fn, initial_train_size, horizon) — a function that performs rolling-origin cross-validation, returning an array of error metrics for each fold.

Exercise 4: Build a lag + rolling feature dataset from a time series of your choice (or the synthetic ones in this chapter), and train both a Linear Regression and a Random Forest on it. Compare their MAE and discuss which lag/rolling features had the highest feature importance in the Random Forest.

Exercise 5: Using Prophet, add a custom seasonality (e.g., a made-up "promotional cycle" every 45 days) to a synthetic dataset and observe how it affects the forecast decomposition components.

### Mini Project: Sales Forecasting Comparison Dashboard

```py
# sales_forecast_comparison.py
# Compares ARIMA, Holt-Winters, and a feature-engineered Random Forest
# on the same forecasting task — a realistic model-selection workflow.

import numpy as np
import pandas as pd
from statsmodels.tsa.arima.model import ARIMA
from statsmodels.tsa.holtwinters import ExponentialSmoothing
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_absolute_percentage_error
import time


def generate_sales_data(n_months=72, seed=42):
    """Generate realistic synthetic monthly sales with trend + seasonality"""
    rng = np.random.default_rng(seed)
    t = np.arange(n_months)
    trend = 800 + t * 4
    seasonality = 150 * np.sin(2 * np.pi * t / 12)
    noise = rng.normal(0, 25, n_months)
    sales = trend + seasonality + noise

    dates = pd.date_range(start="2019-01-01", periods=n_months, freq="MS")
    return pd.Series(sales, index=dates)


def build_ml_features(series):
    """Feature-engineered dataset for the ML approach"""
    df = pd.DataFrame({"y": series})
    df["date"] = series.index

    for lag in [1, 2, 3, 12]:
        df[f"lag_{lag}"] = series.shift(lag)

    df["rolling_mean_3"] = series.shift(1).rolling(3).mean()
    df["rolling_mean_6"] = series.shift(1).rolling(6).mean()

    df["month"] = df["date"].dt.month
    df["month_sin"] = np.sin(2 * np.pi * df["month"] / 12)
    df["month_cos"] = np.cos(2 * np.pi * df["month"] / 12)

    return df.drop(columns=["date"]).dropna()


def evaluate_arima(train, test):
    start = time.time()
    model = ARIMA(train, order=(2, 1, 2))
    fitted = model.fit()
    forecast = fitted.forecast(steps=len(test))
    elapsed = time.time() - start
    return forecast.values, elapsed


def evaluate_holt_winters(train, test):
    start = time.time()
    model = ExponentialSmoothing(
        train, trend="add", seasonal="add", seasonal_periods=12
    )
    fitted = model.fit()
    forecast = fitted.forecast(len(test))
    elapsed = time.time() - start
    return forecast.values, elapsed


def evaluate_random_forest(series, test_size):
    start = time.time()
    ml_df = build_ml_features(series)

    train_df = ml_df.iloc[:-test_size]
    test_df = ml_df.iloc[-test_size:]

    X_train, y_train = train_df.drop(columns=["y"]), train_df["y"]
    X_test, y_test = test_df.drop(columns=["y"]), test_df["y"]

    model = RandomForestRegressor(n_estimators=200, random_state=42)
    model.fit(X_train, y_train)
    forecast = model.predict(X_test)
    elapsed = time.time() - start
    return forecast, elapsed, y_test.values


def main():
    series = generate_sales_data(n_months=72)
    test_size = 12

    train = series[:-test_size]
    test = series[-test_size:]

    print("=" * 65)
    print("  SALES FORECASTING MODEL COMPARISON")
    print("=" * 65)
    print(f"Training samples: {len(train)} | Test samples: {len(test)}\n")

    results = {}

    # ARIMA
    arima_forecast, arima_time = evaluate_arima(train, test)
    results["ARIMA(2,1,2)"] = {
        "forecast": arima_forecast,
        "actual": test.values,
        "time": arima_time
    }

    # Holt-Winters
    hw_forecast, hw_time = evaluate_holt_winters(train, test)
    results["Holt-Winters"] = {
        "forecast": hw_forecast,
        "actual": test.values,
        "time": hw_time
    }

    # Random Forest (feature-engineered)
    rf_forecast, rf_time, rf_actual = evaluate_random_forest(series, test_size)
    results["Random Forest (ML)"] = {
        "forecast": rf_forecast,
        "actual": rf_actual,
        "time": rf_time
    }

    print(f"{'Model':<22} {'MAE':<10} {'MAPE':<10} {'Fit Time'}")
    print("-" * 55)

    for name, res in results.items():
        mae = mean_absolute_error(res["actual"], res["forecast"])
        mape = mean_absolute_percentage_error(res["actual"], res["forecast"])
        print(f"{name:<22} {mae:<10.2f} {mape:<10.2%} {res['time']:.3f}s")

    best_model = min(results.items(),
                      key=lambda kv: mean_absolute_error(kv[1]["actual"], kv[1]["forecast"]))
    print(f"\n✓ Best performing model: {best_model[0]}")


if __name__ == "__main__":
    main()
```

What this project teaches:

- Direct, fair comparison of classical statistical models vs a feature-engineered ML approach on the same task

- Proper time-based (non-shuffled) train/test splitting across all three approaches

- Practical use of MAPE alongside MAE — MAPE is often more interpretable to business stakeholders as a percentage error

- The realistic engineering workflow of trying multiple forecasting approaches before committing to one for production

### Chapter Summary

- Time series data has core components: trend, seasonality, cyclic patterns, and residual noise

- Stationarity — constant statistical properties over time — is required by ARIMA and tested via the ADF test; differencing is the standard tool to achieve it

- ARIMA(p,d,q) combines autoregression, differencing, and moving average; SARIMA extends it with a seasonal (P,D,Q,s) component

- Exponential Smoothing (especially Holt-Winters) is a robust, simpler alternative that handles trend and seasonality with fewer assumptions

- Prophet is an industry-favorite for business forecasting due to its ease of use, holiday support, and automatic changepoint detection

- Time series can be reframed as a standard ML regression problem via lag features, rolling window statistics, and calendar features — always shift before computing rolling stats to avoid leakage

- LSTMs offer powerful nonlinear temporal modeling but require substantial data; classical methods remain strong, fast baselines for most business forecasting problems

- Train/test splits for time series must always be chronological; walk-forward validation is the gold standard for realistic evaluation

### Cheat Sheet

```py
# Stationarity check
from statsmodels.tsa.stattools import adfuller
p_value = adfuller(series)[1]
is_stationary = p_value < 0.05

# Differencing
first_diff = series.diff().dropna()
seasonal_diff = series.diff(12).dropna()

# ARIMA
from statsmodels.tsa.arima.model import ARIMA
model = ARIMA(train, order=(p, d, q)).fit()
forecast = model.forecast(steps=n)

# SARIMA
from statsmodels.tsa.statespace.sarimax import SARIMAX
model = SARIMAX(train, order=(p,d,q), seasonal_order=(P,D,Q,s)).fit()

# Holt-Winters
from statsmodels.tsa.holtwinters import ExponentialSmoothing
model = ExponentialSmoothing(train, trend="add", seasonal="add",
                              seasonal_periods=12).fit()
forecast = model.forecast(n)

# Prophet
from prophet import Prophet
df = pd.DataFrame({"ds": dates, "y": values})
model = Prophet().fit(df)
future = model.make_future_dataframe(periods=n, freq="MS")
forecast = model.predict(future)

# ML feature engineering (avoid leakage!)
df["lag_1"] = series.shift(1)
df["rolling_mean_3"] = series.shift(1).rolling(3).mean()   # shift BEFORE rolling

# Chronological split — NEVER random shuffle
train = series[:split_point]
test = series[split_point:]
```

### Revision Notes

- Stationary = constant mean/variance/autocorrelation over time; test with ADF

- Differencing removes trend (diff()) or seasonality (diff(s))

- ARIMA(p,d,q): p=AR order (PACF), d=differencing, q=MA order (ACF)

- SARIMA adds seasonal (P,D,Q,s) on top of ARIMA

- Holt-Winters: simpler, robust, handles trend+seasonality with 3 smoothing params (α,β,γ)

- Prophet: business-friendly, auto changepoints, holiday support, minimal tuning

- ML approach: lag features + rolling stats (always shift(1) first) + calendar features (cyclical sin/cos encoding)

- Time series splits are always chronological; walk-forward validation is the robust evaluation standard

- LSTM: powerful for large, complex, nonlinear time series; classical methods often win on smaller business datasets

### Further Reading

- Forecasting: Principles and Practice (Hyndman & Athanasopoulos) — Free Online: https://otexts.com/fpp3/

- Statsmodels Time Series Documentation: https://www.statsmodels.org/stable/tsa.html

- Prophet Documentation: https://facebook.github.io/prophet/

- pmdarima (auto_arima) Documentation: https://alkaline-ml.com/pmdarima/

### Assignment

Build a Walk-Forward Forecasting Evaluator that:

- Accepts any univariate time series and a chosen model type (ARIMA, Holt-Winters, or feature-engineered Random Forest)

- Implements proper walk-forward (rolling-origin) validation with a configurable initial training window and forecast horizon

- For each fold, records MAE and MAPE

- Reports the mean and standard deviation of errors across all folds (not just a single split)

- Visualizes (or numerically summarizes) how error changes across different time periods in the dataset — useful for spotting whether the model degrades during specific regimes (e.g., holiday periods, economic shocks)

Test it against the synthetic sales dataset from this chapter's mini project, using at least 5 walk-forward folds.

CHECKPOINT: Current Position: Part 7 → Chapter 50 Complete — PART 7: MACHINE LEARNING (ADVANCED) COMPLETE Next: Part 8 → Chapter 51: Neural Network Fundamentals

Type "Continue" to proceed to Chapter 51.

