---
lesson_id: AIML-ENGINEER-CH01-L11
title: "Pandas for Data Engineering"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 64
order: 11
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-11-pandas-for-data-engineering"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Pandas for Data Engineering

### Learning Objectives

By the end of this chapter you will be able to:

- Work confidently with Series and DataFrame objects

- Read and write data in all major formats used in ML pipelines

- Explore, clean, and transform messy real-world datasets

- Apply GroupBy and aggregation for feature engineering

- Merge, join, and reshape data from multiple sources

- Handle time series data professionally

- Optimize Pandas code for performance and memory efficiency

- Build complete EDA-to-feature-engineering workflows

### Introduction

If NumPy is the engine of numerical computing in Python, Pandas is the workshop where you actually prepare your data. Every ML project starts with raw, messy, real-world data — missing values, inconsistent types, duplicate records, malformed dates. Pandas is the tool that turns that mess into clean, structured tables ready for modeling.

In industry, data scientists and ML engineers spend a disproportionate amount of their time in Pandas — cleaning, exploring, transforming, and engineering features — relative to time spent actually training models. Mastering Pandas is mastering the highest-leverage skill in the practical ML workflow.

### Series and DataFrame

### The Series — A Labeled 1D Array

```py
import pandas as pd
import numpy as np

# Creating a Series
scores = pd.Series([85, 92, 78, 95, 88])
print(scores)
# 0    85
# 1    92
# 2    78
# 3    95
# 4    88
# dtype: int64

# Series with custom index
scores_named = pd.Series(
    [85, 92, 78, 95, 88],
    index=["Alice", "Bob", "Carol", "Dave", "Eve"],
    name="exam_score"
)
print(scores_named)

# Access by label or position
print(scores_named["Bob"])       # 92
print(scores_named.iloc[1])      # 92 (positional)

# Series from dictionary
model_accuracy = pd.Series({
    "BERT": 0.921,
    "RoBERTa": 0.938,
    "DistilBERT": 0.895,
    "ALBERT": 0.915
})
print(model_accuracy)

# Series operations are vectorized, like NumPy
print(scores_named * 1.1)        # Curve all scores by 10%
print(scores_named[scores_named > 85])   # Boolean filtering
print(scores_named.mean())
print(scores_named.describe())   # Quick statistical summary
```

### The DataFrame — A Labeled 2D Table

```py
# Creating a DataFrame from a dictionary of lists
df = pd.DataFrame({
    "model": ["BERT", "RoBERTa", "DistilBERT", "ALBERT", "ELECTRA"],
    "accuracy": [0.921, 0.938, 0.895, 0.915, 0.927],
    "params_millions": [110, 125, 66, 12, 110],
    "training_hours": [8.5, 9.2, 4.1, 6.8, 7.3]
})

print(df)
print(df.shape)        # (5, 4)
print(df.columns)      # Index(['model', 'accuracy', ...])
print(df.index)        # RangeIndex(start=0, stop=5, step=1)
print(df.dtypes)       # Data type of each column


# Creating from a list of dictionaries (common from JSON/API data)
records = [
    {"id": 1, "text": "Great product", "label": 1},
    {"id": 2, "text": "Terrible quality", "label": 0},
    {"id": 3, "text": "Average experience", "label": 0},
]
df_from_records = pd.DataFrame(records)
print(df_from_records)


# Creating from NumPy array
arr = np.random.rand(5, 3)
df_from_array = pd.DataFrame(arr, columns=["feature_1", "feature_2", "feature_3"])
print(df_from_array)


# Setting a custom index
df_indexed = df.set_index("model")
print(df_indexed)
print(df_indexed.loc["BERT"])    # Access row by label
```

### DataFrame Internals: Column-Oriented Storage

DataFrame (conceptually):
┌──────────┬──────────┬─────────────────┬─────────────────┐
│  model   │ accuracy │ params_millions │ training_hours  │
├──────────┼──────────┼─────────────────┼─────────────────┤
│  BERT    │  0.921   │      110        │      8.5        │
│ RoBERTa  │  0.938   │      125        │      9.2        │
│DistilBERT│  0.895   │       66        │      4.1        │
└──────────┴──────────┴─────────────────┴─────────────────┘
     ↓           ↓              ↓                 ↓
  Series      Series         Series            Series
 (object)    (float64)       (int64)          (float64)

Each column is a Series with its own dtype, stored as a
contiguous NumPy array internally. This is why column
operations are fast — they're vectorized NumPy operations.
Row operations are slower — they require crossing column
boundaries and different memory blocks.

### Reading Data

```py
# CSV — the most common format
df_csv = pd.read_csv(
    "data.csv",
    encoding="utf-8",
    parse_dates=["created_at"],       # Auto-parse date columns
    dtype={"id": "int32"},            # Explicit dtypes save memory
    na_values=["N/A", "missing", ""], # Custom missing value markers
    usecols=["id", "text", "label"],  # Only read needed columns (faster)
    nrows=10000                       # Limit rows for testing
)

# Excel
df_excel = pd.read_excel("data.xlsx", sheet_name="Sheet1")
all_sheets = pd.read_excel("data.xlsx", sheet_name=None)  # All sheets as dict

# JSON
df_json = pd.read_json("data.json")
df_jsonl = pd.read_json("data.jsonl", lines=True)   # JSON Lines format

# Parquet — columnar format, MUCH faster than CSV for large data
df_parquet = pd.read_parquet("data.parquet")

# SQL databases
import sqlite3
# conn = sqlite3.connect("database.db")
# df_sql = pd.read_sql("SELECT * FROM experiments WHERE accuracy > 0.9", conn)

# Reading large files in chunks (memory efficient)
chunk_iterator = pd.read_csv("huge_file.csv", chunksize=10000)
total_rows = 0
for chunk in chunk_iterator:
    total_rows += len(chunk)
    # Process each chunk
# print(f"Total rows processed: {total_rows}")
```

### Creating Sample Data for This Chapter

```py
# Generate a realistic e-commerce dataset for demonstrations
np.random.seed(42)
n_rows = 1000

categories = ["Electronics", "Clothing", "Books", "Home", "Sports", None]
regions = ["North", "South", "East", "West"]

df = pd.DataFrame({
    "order_id": range(1, n_rows + 1),
    "customer_id": np.random.randint(1, 200, n_rows),
    "category": np.random.choice(categories, n_rows, p=[0.25, 0.2, 0.15, 0.15, 0.2, 0.05]),
    "price": np.round(np.random.lognormal(3.5, 1.0, n_rows), 2),
    "quantity": np.random.randint(1, 6, n_rows),
    "region": np.random.choice(regions, n_rows),
    "order_date": pd.date_range("2025-01-01", periods=n_rows, freq="4h"),
    "rating": np.random.choice([1, 2, 3, 4, 5, np.nan], n_rows, p=[0.05,0.05,0.1,0.3,0.4,0.1]),
    "is_returned": np.random.choice([True, False], n_rows, p=[0.08, 0.92])
})

# Introduce some duplicate rows
df = pd.concat([df, df.iloc[:10]], ignore_index=True)

df.to_csv("ecommerce_orders.csv", index=False)
print(f"Sample dataset created: {df.shape}")
print(df.head())
```

### Exploring and Inspecting Data

```py
df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])

# Quick overview
print(df.head())          # First 5 rows
print(df.tail(3))         # Last 3 rows
print(df.sample(5))       # Random 5 rows

# Structural information
print(df.shape)           # (rows, columns)
print(df.info())          # Dtypes, non-null counts, memory usage
print(df.dtypes)          # Just the dtypes

# Statistical summary
print(df.describe())                    # Numeric columns only
print(df.describe(include="all"))       # All columns including categorical
print(df["price"].describe())           # Single column

# Unique values and counts
print(df["category"].unique())          # Array of unique values
print(df["category"].nunique())         # Count of unique values
print(df["category"].value_counts())    # Frequency table
print(df["category"].value_counts(normalize=True))  # As proportions

# Missing data overview
print(df.isnull().sum())                # Count of nulls per column
print(df.isnull().sum() / len(df) * 100)  # Percentage missing
print(df.isnull().any())                # Which columns have ANY nulls

# Memory usage
print(df.memory_usage(deep=True))       # Bytes per column
print(f"Total memory: {df.memory_usage(deep=True).sum() / 1024**2:.2f} MB")

# Correlation matrix (numeric columns)
numeric_cols = df.select_dtypes(include=[np.number])
print(numeric_cols.corr())
```

### Selecting and Filtering Data

# Column selection
prices = df["price"]                       # Single column → Series
subset = df[["category", "price", "rating"]]  # Multiple columns → DataFrame

# Row selection with loc (label-based) and iloc (position-based)
print(df.loc[0])                # Row at label 0
print(df.loc[0:5])               # Rows 0 through 5 INCLUSIVE
print(df.iloc[0])                # Row at position 0
print(df.iloc[0:5])               # Rows 0 through 4 (exclusive end, like Python)

print(df.loc[0:5, "category"])           # Specific rows + column
print(df.loc[0:5, ["category", "price"]]) # Specific rows + multiple columns
print(df.iloc[0:5, 1:3])                 # Position-based slicing

# Boolean filtering — the most common pattern
expensive = df[df["price"] > 100]
electronics = df[df["category"] == "Electronics"]

# Multiple conditions — use & and | with parentheses
expensive_electronics = df[(df["category"] == "Electronics") & (df["price"] > 100)]
discount_eligible = df[(df["price"] > 50) | (df["quantity"] >= 3)]

# isin() for multiple value matching
selected_categories = df[df["category"].isin(["Electronics", "Books"])]

# String filtering
# (assuming a text column existed)
# df[df["text"].str.contains("amazing", case=False, na=False)]

# Negation
not_electronics = df[~(df["category"] == "Electronics")]
no_nulls_in_rating = df[df["rating"].notna()]

# query() — alternative SQL-like syntax (often more readable)
high_value_orders = df.query("price > 100 and quantity >= 2")
regional_filter = df.query("region in ['North', 'South'] and rating >= 4")

# between()
mid_range = df[df["price"].between(50, 150)]

# at and iat for fast single-value access
single_value = df.at[0, "price"]            # By label
single_value_pos = df.iat[0, 2]             # By position

### Data Cleaning

### Handling Missing Values

```py
df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])

# Detecting missing values
print(df.isnull().sum())

# Strategy 1: Drop rows/columns with missing values
df_dropped_rows = df.dropna()                          # Drop any row with ANY null
df_dropped_specific = df.dropna(subset=["rating"])      # Drop only if 'rating' is null
df_dropped_cols = df.dropna(axis=1, thresh=len(df)*0.5) # Drop columns >50% null

# Strategy 2: Fill with a constant
df["category"] = df["category"].fillna("Unknown")

# Strategy 3: Fill with statistical measures
df["rating"] = df["rating"].fillna(df["rating"].median())

# Strategy 4: Forward fill / backward fill (time series)
df_sorted = df.sort_values("order_date")
df_sorted["rating_ffill"] = df_sorted["rating"].fillna(method="ffill")
df_sorted["rating_bfill"] = df_sorted["rating"].fillna(method="bfill")

# Strategy 5: Group-based imputation (more sophisticated)
df["rating_filled"] = df.groupby("category")["rating"].transform(
    lambda x: x.fillna(x.median())
)

# Strategy 6: Interpolation (numeric, ordered data)
df["rating_interpolated"] = df["rating"].interpolate(method="linear")

# Comprehensive missing value report
def missing_value_report(df: pd.DataFrame) -> pd.DataFrame:
    """Generate a detailed missing value analysis"""
    missing_count = df.isnull().sum()
    missing_pct = (missing_count / len(df)) * 100
    
    report = pd.DataFrame({
        "missing_count": missing_count,
        "missing_pct": missing_pct.round(2),
        "dtype": df.dtypes
    })
    report = report[report["missing_count"] > 0].sort_values(
        "missing_count", ascending=False
    )
    return report

print(missing_value_report(df))
```

### Handling Duplicates

```py
# Detecting duplicates
print(f"Duplicate rows: {df.duplicated().sum()}")
print(df[df.duplicated()])                          # Show duplicate rows
print(df[df.duplicated(subset=["order_id"])])       # Duplicates by specific column

# Removing duplicates
df_clean = df.drop_duplicates()                              # Remove exact duplicates
df_clean = df.drop_duplicates(subset=["order_id"])           # By specific column
df_clean = df.drop_duplicates(subset=["customer_id", "order_date"],
                               keep="last")                   # Keep last occurrence

print(f"Before: {len(df)}, After: {len(df_clean)}")
```

### Handling Outliers

```py
# Z-score method
def remove_outliers_zscore(df: pd.DataFrame, column: str,
                            threshold: float = 3.0) -> pd.DataFrame:
    """Remove rows where column's z-score exceeds threshold"""
    z_scores = np.abs((df[column] - df[column].mean()) / df[column].std())
    return df[z_scores <= threshold]


# IQR method (more robust to extreme outliers)
def remove_outliers_iqr(df: pd.DataFrame, column: str,
                        factor: float = 1.5) -> pd.DataFrame:
    """Remove rows outside the IQR-based bounds"""
    Q1 = df[column].quantile(0.25)
    Q3 = df[column].quantile(0.75)
    IQR = Q3 - Q1
    lower = Q1 - factor * IQR
    upper = Q3 + factor * IQR
    return df[(df[column] >= lower) & (df[column] <= upper)]


# Capping instead of removing (winsorization)
def cap_outliers(df: pd.DataFrame, column: str,
                 lower_pct: float = 0.01,
                 upper_pct: float = 0.99) -> pd.Series:
    """Cap values at given percentiles instead of removing rows"""
    lower_bound = df[column].quantile(lower_pct)
    upper_bound = df[column].quantile(upper_pct)
    return df[column].clip(lower=lower_bound, upper=upper_bound)


print(f"Original price range: [{df['price'].min():.2f}, {df['price'].max():.2f}]")

df_iqr_clean = remove_outliers_iqr(df, "price")
print(f"After IQR removal: {len(df_iqr_clean)} rows "
      f"(removed {len(df) - len(df_iqr_clean)})")

df["price_capped"] = cap_outliers(df, "price")
print(f"Capped price range: [{df['price_capped'].min():.2f}, "
      f"{df['price_capped'].max():.2f}]")
```

### Fixing Data Types and Inconsistencies

```py
# Type conversion
df["customer_id"] = df["customer_id"].astype("int32")    # Save memory
df["category"] = df["category"].astype("category")        # Categorical dtype

# Memory savings from categorical dtype
print(f"object dtype memory: {df['category'].memory_usage(deep=True)}")
df["category_cat"] = df["category"].astype("category")
print(f"category dtype memory: {df['category_cat'].memory_usage(deep=True)}")

# String cleaning (common with messy real-world text data)
messy_strings = pd.Series([" Hello ", "WORLD", "Python!", None, "  Mixed Case  "])
cleaned = (messy_strings
          .str.strip()
          .str.lower()
          .str.replace(r'[^\w\s]', '', regex=True))
print(cleaned)

# Standardizing categorical values (common data quality issue)
messy_categories = pd.Series(["electronics", "Electronics", "ELECTRONICS",
                              "Electronic", "books", "Books"])
category_mapping = {
    "electronics": "Electronics", "Electronics": "Electronics",
    "ELECTRONICS": "Electronics", "Electronic": "Electronics",
    "books": "Books", "Books": "Books"
}
standardized = messy_categories.map(category_mapping)
print(standardized)

# Alternative: fuzzy standardization
standardized_v2 = messy_categories.str.strip().str.lower().str.rstrip('s').str.capitalize() + 's'
```

### Data Transformation and Feature Engineering

```py
df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])

# Creating new columns
df["total_value"] = df["price"] * df["quantity"]
df["is_high_value"] = df["total_value"] > 200
df["price_category"] = pd.cut(
    df["price"],
    bins=[0, 25, 75, 200, float("inf")],
    labels=["budget", "mid", "premium", "luxury"]
)

# apply() — flexible row/column-wise transformation
df["discount_rate"] = df["quantity"].apply(
    lambda q: 0.1 if q >= 4 else (0.05 if q >= 2 else 0.0)
)

def categorize_order(row):
    """Multi-column logic using apply with axis=1"""
    if row["total_value"] > 300:
        return "VIP"
    elif row["is_returned"]:
        return "Returned"
    elif row["quantity"] >= 3:
        return "Bulk"
    else:
        return "Standard"

df["order_segment"] = df.apply(categorize_order, axis=1)

# map() — for Series, simpler element-wise mapping
region_codes = {"North": "N", "South": "S", "East": "E", "West": "W"}
df["region_code"] = df["region"].map(region_codes)

# Vectorized operations are MUCH faster than apply() — prefer them when possible
# SLOW
df["price_doubled_slow"] = df["price"].apply(lambda x: x * 2)
# FAST
df["price_doubled_fast"] = df["price"] * 2

# np.select for complex conditional logic (faster than apply for multiple conditions)
conditions = [
    df["total_value"] > 300,
    df["total_value"] > 100,
    df["total_value"] > 50
]
choices = ["VIP", "Premium", "Standard"]
df["tier"] = np.select(conditions, choices, default="Basic") if hasattr(np, 'select') else pd.Series(np.select(conditions, choices, default="Basic"))


# Binning continuous variables
df["price_bin"] = pd.cut(df["price"], bins=5)                          # Equal-width bins
df["price_quintile"] = pd.qcut(df["price"], q=5, labels=False)         # Equal-frequency bins

# One-hot encoding (essential preprocessing for ML)
df_encoded = pd.get_dummies(df, columns=["region"], prefix="region")
print(df_encoded.columns.tolist())

# Label encoding for ordinal data
price_category_order = {"budget": 0, "mid": 1, "premium": 2, "luxury": 3}
df["price_category_encoded"] = df["price_category"].map(price_category_order)

# Rank-based features
df["price_rank"] = df["price"].rank(ascending=False)
df["price_percentile"] = df["price"].rank(pct=True)

# Lag and difference (essential for time series features)
df_sorted = df.sort_values("order_date")
df_sorted["price_lag1"] = df_sorted["price"].shift(1)
df_sorted["price_diff"] = df_sorted["price"].diff()
df_sorted["price_pct_change"] = df_sorted["price"].pct_change()
```

### GroupBy and Aggregation

GroupBy is one of the most powerful and frequently used Pandas operations — fundamental for feature engineering and analysis.

```py
df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])
df["total_value"] = df["price"] * df["quantity"]

# Basic groupby aggregation
category_summary = df.groupby("category")["price"].mean()
print(category_summary)

# Multiple aggregations on one column
category_stats = df.groupby("category")["price"].agg(["mean", "median", "std", "count"])
print(category_stats)

# Multiple columns, multiple aggregations
summary = df.groupby("category").agg({
    "price": ["mean", "max", "min"],
    "quantity": "sum",
    "total_value": ["sum", "mean"],
    "order_id": "count"
})
print(summary)

# Named aggregations (cleaner output, Pandas 0.25+)
summary_named = df.groupby("category").agg(
    avg_price=("price", "mean"),
    total_revenue=("total_value", "sum"),
    order_count=("order_id", "count"),
    max_quantity=("quantity", "max")
).round(2)
print(summary_named)

# Grouping by multiple columns
multi_group = df.groupby(["category", "region"])["total_value"].sum().reset_index()
print(multi_group)

# Pivoted view of multi-group aggregation
pivot_style = df.groupby(["category", "region"])["total_value"].sum().unstack()
print(pivot_style)

# Custom aggregation functions
def price_range(series):
    return series.max() - series.min()

custom_agg = df.groupby("category")["price"].agg(price_range)
print(custom_agg)

# transform() — returns result aligned with original DataFrame shape
# Critical difference from agg(): transform broadcasts back to all rows
df["category_avg_price"] = df.groupby("category")["price"].transform("mean")
df["price_vs_category_avg"] = df["price"] - df["category_avg_price"]
print(df[["category", "price", "category_avg_price", "price_vs_category_avg"]].head())

# filter() — keep groups matching a condition
large_categories = df.groupby("category").filter(lambda x: len(x) > 150)
print(f"Categories with >150 orders: {large_categories['category'].unique()}")

# Iterating over groups (rarely needed but useful for debugging)
for category, group in df.groupby("category"):
    print(f"{category}: {len(group)} orders, avg price ${group['price'].mean():.2f}")


# ── Real ML Feature Engineering Example: Customer Aggregation ────────────
customer_features = df.groupby("customer_id").agg(
    total_orders=("order_id", "count"),
    total_spent=("total_value", "sum"),
    avg_order_value=("total_value", "mean"),
    favorite_category=("category", lambda x: x.mode()[0] if not x.mode().empty else None),
    return_rate=("is_returned", "mean"),
    avg_rating=("rating", "mean"),
    first_order=("order_date", "min"),
    last_order=("order_date", "max")
).reset_index()

customer_features["customer_lifetime_days"] = (
    customer_features["last_order"] - customer_features["first_order"]
).dt.days

customer_features["is_high_value_customer"] = (
    customer_features["total_spent"] > customer_features["total_spent"].quantile(0.8)
)

print(customer_features.head())
print(f"\nHigh value customers: {customer_features['is_high_value_customer'].sum()}")
```

### Merging, Joining, Concatenating

```py
# Sample related DataFrames
orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4, 5],
    "customer_id": [101, 102, 101, 103, 102],
    "amount": [50.0, 75.0, 120.0, 30.0, 95.0]
})

customers = pd.DataFrame({
    "customer_id": [101, 102, 103, 104],
    "name": ["Alice", "Bob", "Carol", "Dave"],
    "tier": ["Gold", "Silver", "Gold", "Bronze"]
})

# merge() — SQL-style joins
inner_join = pd.merge(orders, customers, on="customer_id", how="inner")
print("Inner join:")
print(inner_join)

left_join = pd.merge(orders, customers, on="customer_id", how="left")
print("\nLeft join (keeps all orders):")
print(left_join)

right_join = pd.merge(orders, customers, on="customer_id", how="right")
print("\nRight join (keeps all customers, even without orders):")
print(right_join)

outer_join = pd.merge(orders, customers, on="customer_id", how="outer")
print("\nOuter join (keeps everything):")
print(outer_join)

# Different column names
orders_v2 = orders.rename(columns={"customer_id": "cust_id"})
merged_diff_names = pd.merge(orders_v2, customers,
                              left_on="cust_id", right_on="customer_id")

# Merge with suffix handling for overlapping column names
df1 = pd.DataFrame({"id": [1, 2], "value": [10, 20]})
df2 = pd.DataFrame({"id": [1, 2], "value": [100, 200]})
merged_suffixes = pd.merge(df1, df2, on="id", suffixes=("_left", "_right"))
print(merged_suffixes)


# join() — merges on index by default
customers_indexed = customers.set_index("customer_id")
orders_indexed = orders.set_index("customer_id")
joined = orders_indexed.join(customers_indexed, how="left")
print("\nJoined on index:")
print(joined)


# concat() — stacking DataFrames
batch1 = pd.DataFrame({"id": [1, 2], "value": ["a", "b"]})
batch2 = pd.DataFrame({"id": [3, 4], "value": ["c", "d"]})

# Vertical concatenation (stacking rows) — most common in ML for combining datasets
combined = pd.concat([batch1, batch2], ignore_index=True)
print("\nConcatenated:")
print(combined)

# Horizontal concatenation (joining columns)
features = pd.DataFrame({"feature_1": [1, 2, 3]})
labels = pd.DataFrame({"label": [0, 1, 0]})
combined_h = pd.concat([features, labels], axis=1)
print("\nHorizontal concat:")
print(combined_h)

# Combining train/val/test with source tracking
train_df = pd.DataFrame({"text": ["a", "b"], "split": "train"})
val_df = pd.DataFrame({"text": ["c"], "split": "val"})
test_df = pd.DataFrame({"text": ["d", "e"], "split": "test"})
full_dataset = pd.concat([train_df, val_df, test_df], ignore_index=True)
print("\nFull dataset with split tracking:")
print(full_dataset)
```

### Pivot Tables and Cross-Tabulations

df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])
df["total_value"] = df["price"] * df["quantity"]

# pivot_table — Excel-style pivot tables
pivot = df.pivot_table(
    values="total_value",
    index="category",
    columns="region",
    aggfunc="sum",
    fill_value=0
)
print(pivot)

# Multiple aggregation functions
pivot_multi = df.pivot_table(
    values="total_value",
    index="category",
    columns="region",
    aggfunc=["sum", "mean", "count"],
    fill_value=0
)
print(pivot_multi)

# Multiple value columns
pivot_multi_values = df.pivot_table(
    values=["total_value", "quantity"],
    index="category",
    aggfunc="sum"
)
print(pivot_multi_values)

# Adding totals with margins
pivot_with_totals = df.pivot_table(
    values="total_value",
    index="category",
    columns="region",
    aggfunc="sum",
    fill_value=0,
    margins=True,
    margins_name="Total"
)
print(pivot_with_totals)

# crosstab — frequency table between two categorical variables
cross = pd.crosstab(df["category"], df["region"])
print(cross)

cross_normalized = pd.crosstab(df["category"], df["region"], normalize="index")
print(cross_normalized.round(3))   # Row percentages

cross_with_values = pd.crosstab(
    df["category"], df["region"],
    values=df["total_value"], aggfunc="sum"
)
print(cross_with_values)

### Time Series with Pandas

```py
# Generate time series sample data
dates = pd.date_range("2025-01-01", periods=365, freq="D")
ts_df = pd.DataFrame({
    "date": dates,
    "sales": np.random.normal(1000, 200, 365) + 
             np.sin(np.arange(365) * 2 * np.pi / 7) * 100 +    # Weekly pattern
             np.arange(365) * 2                                  # Trend
})
ts_df.set_index("date", inplace=True)

# Date component extraction
ts_df["year"] = ts_df.index.year
ts_df["month"] = ts_df.index.month
ts_df["day_of_week"] = ts_df.index.dayofweek
ts_df["day_name"] = ts_df.index.day_name()
ts_df["is_weekend"] = ts_df.index.dayofweek >= 5
ts_df["quarter"] = ts_df.index.quarter
ts_df["week_of_year"] = ts_df.index.isocalendar().week

print(ts_df.head())

# Resampling — change time frequency (essential for time series analysis)
weekly_sales = ts_df["sales"].resample("W").sum()
monthly_sales = ts_df["sales"].resample("M").mean()
print(f"\nWeekly sales (first 5):\n{weekly_sales.head()}")
print(f"\nMonthly sales:\n{monthly_sales}")

# Rolling windows — moving averages, critical for trend analysis
ts_df["sales_ma7"] = ts_df["sales"].rolling(window=7).mean()
ts_df["sales_ma30"] = ts_df["sales"].rolling(window=30).mean()
ts_df["sales_std7"] = ts_df["sales"].rolling(window=7).std()

# Expanding window — cumulative statistics
ts_df["cumulative_avg"] = ts_df["sales"].expanding().mean()
ts_df["cumulative_max"] = ts_df["sales"].expanding().max()

# Exponentially weighted moving average (more weight to recent values)
ts_df["sales_ewm"] = ts_df["sales"].ewm(span=7).mean()

print(ts_df[["sales", "sales_ma7", "sales_ma30", "sales_ewm"]].tail(10))

# Shift and lag features
ts_df["sales_lag1"] = ts_df["sales"].shift(1)
ts_df["sales_lag7"] = ts_df["sales"].shift(7)
ts_df["sales_pct_change"] = ts_df["sales"].pct_change()
ts_df["sales_diff"] = ts_df["sales"].diff()

# Date range slicing
january_sales = ts_df["2025-01"]
q1_sales = ts_df["2025-01":"2025-03"]
print(f"\nJanuary total: {january_sales['sales'].sum():.2f}")

# Time zone handling
ts_df_tz = ts_df.tz_localize("UTC")
ts_df_converted = ts_df_tz.tz_convert("America/New_York")

# Business day calculations
business_days = pd.bdate_range("2025-01-01", "2025-01-31")
print(f"\nBusiness days in January: {len(business_days)}")
```

### Performance Optimization

```py
import time

# ── Use vectorized operations instead of apply() or loops ────────────────
df = pd.DataFrame({"price": np.random.rand(100_000) * 1000})

# SLOW — apply with lambda
start = time.perf_counter()
df["tax_slow"] = df["price"].apply(lambda x: x * 1.08)
slow_time = time.perf_counter() - start

# FAST — vectorized
start = time.perf_counter()
df["tax_fast"] = df["price"] * 1.08
fast_time = time.perf_counter() - start

print(f"apply():     {slow_time:.4f}s")
print(f"vectorized:  {fast_time:.4f}s")
print(f"Speedup: {slow_time/fast_time:.1f}x")


# ── Choose efficient dtypes ────────────────────────────────────────────────
df_inefficient = pd.DataFrame({
    "category": ["A", "B", "C"] * 100_000,    # object dtype — wasteful
    "small_int": [1, 2, 3] * 100_000           # default int64 — often unnecessary
})

df_optimized = df_inefficient.copy()
df_optimized["category"] = df_optimized["category"].astype("category")
df_optimized["small_int"] = df_optimized["small_int"].astype("int8")

print(f"Inefficient memory: {df_inefficient.memory_usage(deep=True).sum()/1024:.1f} KB")
print(f"Optimized memory:   {df_optimized.memory_usage(deep=True).sum()/1024:.1f} KB")


# ── Use query() for complex filters (sometimes faster, always more readable)
large_df = pd.DataFrame({
    "a": np.random.rand(1_000_000),
    "b": np.random.rand(1_000_000),
    "c": np.random.randint(0, 100, 1_000_000)
})

start = time.perf_counter()
result1 = large_df[(large_df["a"] > 0.5) & (large_df["b"] < 0.3) & (large_df["c"] == 50)]
boolean_time = time.perf_counter() - start

start = time.perf_counter()
result2 = large_df.query("a > 0.5 and b < 0.3 and c == 50")
query_time = time.perf_counter() - start

print(f"\nBoolean indexing: {boolean_time:.4f}s")
print(f"query():          {query_time:.4f}s")


# ── Avoid chained indexing — can cause SettingWithCopyWarning ─────────────
# WRONG
# df[df["price"] > 100]["price"] = 999   # May not modify original — warning!

# CORRECT
df.loc[df["price"] > 100, "price"] = 999


# ── Use efficient I/O formats for repeated reads ──────────────────────────
sample_df = pd.DataFrame(np.random.rand(100_000, 10))

start = time.perf_counter()
sample_df.to_csv("temp_test.csv", index=False)
csv_write_time = time.perf_counter() - start

start = time.perf_counter()
sample_df.to_parquet("temp_test.parquet", index=False)
parquet_write_time = time.perf_counter() - start

start = time.perf_counter()
pd.read_csv("temp_test.csv")
csv_read_time = time.perf_counter() - start

start = time.perf_counter()
pd.read_parquet("temp_test.parquet")
parquet_read_time = time.perf_counter() - start

print(f"\nCSV write: {csv_write_time:.4f}s, read: {csv_read_time:.4f}s")
print(f"Parquet write: {parquet_write_time:.4f}s, read: {parquet_read_time:.4f}s")

import os
os.remove("temp_test.csv")
os.remove("temp_test.parquet")


# ── Chunking for files too large for memory ───────────────────────────────
def process_large_csv_efficiently(filepath: str, chunksize: int = 50000):
    """Process a large CSV without loading it entirely into memory"""
    results = []
    
    for chunk in pd.read_csv(filepath, chunksize=chunksize):
        # Process each chunk
        chunk_summary = chunk.groupby("category")["price"].sum()
        results.append(chunk_summary)
    
    # Combine partial results
    final_result = pd.concat(results).groupby(level=0).sum()
    return final_result

final = process_large_csv_efficiently("ecommerce_orders.csv")
print(f"\nChunked processing result:\n{final}")
```

### Common Mistakes

### Chained Assignment Warning

```py
df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})

# WRONG — may trigger SettingWithCopyWarning, may not modify original
filtered = df[df["a"] > 1]
filtered["b"] = 0   # Ambiguous: is filtered a view or copy?

# CORRECT
df.loc[df["a"] > 1, "b"] = 0
```

### Comparing with NaN

```py
df = pd.DataFrame({"value": [1, 2, np.nan, 4]})

# WRONG — NaN != NaN, this never matches
# print(df[df["value"] == np.nan])

# CORRECT
print(df[df["value"].isna()])
print(df[df["value"].notna()])
```

### Forgetting inplace Returns None

```py
df = pd.DataFrame({"a": [1, 2, 3]})

# WRONG — drop returns a new DataFrame, doesn't modify in place by default
df.drop(columns=["a"])
print(df.columns)   # Still has 'a'!

# CORRECT — reassign or use inplace=True
df = df.drop(columns=["a"])
# OR
df.drop(columns=["a"], inplace=True)
```

### Using apply() When Vectorization Exists

```py
df = pd.DataFrame({"price": [10, 20, 30]})

# SLOW
df["doubled"] = df["price"].apply(lambda x: x * 2)

# FAST
df["doubled"] = df["price"] * 2
```

### Interview Questions

### Beginner Level

What is the difference between a Pandas Series and a DataFrame?

A Series is a one-dimensional labeled array — essentially a single column with an index. A DataFrame is a two-dimensional labeled table, conceptually a collection of Series sharing the same index, where each column can have its own dtype. Selecting a single column from a DataFrame (df["col"]) returns a Series.

What is the difference between loc and iloc?

loc selects by label (the index value or column name) and is inclusive of both endpoints in a slice. iloc selects by integer position (0-based) and is exclusive of the end position, like standard Python slicing. Use loc when you know the label; use iloc when you need positional access regardless of what the labels are.

How do you handle missing values in Pandas?

Detect them with isnull() or isna(). Strategies include: dropping rows/columns with dropna(), filling with a constant or statistic using fillna() (mean, median, mode), forward/backward filling for time series with method="ffill"/"bfill", interpolation with interpolate(), or group-based imputation using groupby().transform(). The right strategy depends on why the data is missing and what the downstream model can tolerate.

### Intermediate Level

Explain the difference between agg() and transform() in a groupby operation.

agg() reduces each group to a single value (or a few values), producing a result with one row per group — used for summary statistics. transform() returns a result with the same shape as the original data, broadcasting the group's aggregate value back to every row in that group — used for creating features like "deviation from group mean" without losing row-level granularity. df.groupby("cat")["price"].agg("mean") returns one mean per category; df.groupby("cat")["price"].transform("mean") returns the category's mean repeated for every original row.

Why is df.apply() generally slower than vectorized operations, and when is it still necessary?

apply() calls a Python function once per row or column, incurring Python-level function call overhead for every iteration — similar to a Python loop. Vectorized operations (df["a"] + df["b"]) execute in compiled C code across the entire array at once. apply() is still necessary when the transformation logic cannot be expressed as a combination of vectorized operations — for example, complex multi-column conditional logic, calling an external API per row, or applying a function that has no vectorized equivalent.

What is the difference between merge(), join(), and concat()?

merge() performs SQL-style joins (inner, left, right, outer) based on one or more key columns, similar to a relational database join. join() is similar but merges based on the index by default (though it can also use columns). concat() stacks DataFrames either vertically (combining rows, like a UNION) or horizontally (combining columns side by side) without any key-based matching logic — it is purely positional/index-based stacking.

### Advanced Level

How would you optimize a Pandas pipeline that is too slow to process a 50GB CSV file?

First, use chunksize in read_csv() to process the file in batches rather than loading it entirely. Second, specify explicit dtype for each column to avoid Pandas' slower automatic type inference and to reduce memory (e.g., int8 instead of int64 where the range allows, category for low-cardinality strings). Third, use usecols to read only needed columns. Fourth, convert to a columnar format like Parquet for repeated reads — it is faster to read and write and preserves dtypes. Fifth, consider Dask or Polars, which parallelize Pandas-like operations across multiple cores or out-of-core. Sixth, avoid apply() with Python functions in favor of vectorized operations, and profile with df.memory_usage(deep=True) to find memory-heavy columns.

Explain how Pandas' internal BlockManager affects performance when adding columns iteratively.

Pandas stores DataFrame columns internally as "blocks" grouped by dtype for efficient vectorized operations (the BlockManager). When you add columns one at a time in a loop (df["new_col"] = ... repeated many times), each assignment can trigger a copy or reallocation of the underlying block structure, leading to O(n²) behavior in the worst case. The fix is to build all new columns in a dictionary or list first, then create them all at once with pd.concat() or by constructing a new DataFrame and joining — this allows Pandas to allocate memory once rather than repeatedly.

### Practical Exercises

Exercise 1: Given the e-commerce dataset, write a single chained Pandas expression (no intermediate variables) that: filters to orders from 2025, groups by category and region, computes total revenue and average rating, and sorts by total revenue descending.

Exercise 2: Write a function detect_data_quality_issues(df) that returns a report DataFrame listing: columns with >5% missing values, columns with constant values (no variance), duplicate rows, and columns with suspected mixed types.

Exercise 3: Build a complete RFM (Recency, Frequency, Monetary) customer segmentation feature engineering pipeline using groupby and transform, then bucket customers into quintiles for each dimension using pd.qcut.

Exercise 4: Given a time series of daily sales, engineer the following features using only Pandas: 7-day and 30-day rolling averages, day-of-week one-hot encoding, lag features for 1, 7, and 14 days, and a "days since last peak" feature.

Exercise 5: Write a benchmark script comparing iterrows(), apply(), vectorized operations, and itertuples() for computing a derived column on a 500,000-row DataFrame. Report the relative speedup of each approach.

### Mini Project: Complete EDA-to-Feature-Engineering Pipeline

```py
# ecommerce_feature_pipeline.py
# Complete data engineering pipeline: load, clean, explore, engineer features
# Demonstrates the full Pandas workflow used in real ML projects

import pandas as pd
import numpy as np
from pathlib import Path
from typing import Dict, List
import warnings

warnings.filterwarnings("ignore", category=FutureWarning)


class DataQualityReport:
    """Generates a comprehensive data quality report"""
    
    def __init__(self, df: pd.DataFrame):
        self.df = df
    
    def generate(self) -> Dict:
        """Generate complete data quality report"""
        return {
            "shape": self.df.shape,
            "memory_mb": round(self.df.memory_usage(deep=True).sum() / 1024**2, 2),
            "dtypes": self.df.dtypes.astype(str).to_dict(),
            "missing": self._missing_report(),
            "duplicates": self._duplicate_report(),
            "numeric_summary": self._numeric_summary(),
            "categorical_summary": self._categorical_summary(),
            "constant_columns": self._constant_columns(),
        }
    
    def _missing_report(self) -> Dict:
        missing_count = self.df.isnull().sum()
        missing_pct = (missing_count / len(self.df) * 100).round(2)
        return {
            col: {"count": int(missing_count[col]), "pct": float(missing_pct[col])}
            for col in self.df.columns if missing_count[col] > 0
        }
    
    def _duplicate_report(self) -> Dict:
        return {
            "exact_duplicates": int(self.df.duplicated().sum()),
            "duplicate_pct": round(self.df.duplicated().sum() / len(self.df) * 100, 2)
        }
    
    def _numeric_summary(self) -> Dict:
        numeric_df = self.df.select_dtypes(include=[np.number])
        if numeric_df.empty:
            return {}
        return numeric_df.describe().round(3).to_dict()
    
    def _categorical_summary(self) -> Dict:
        cat_df = self.df.select_dtypes(include=["object", "category"])
        summary = {}
        for col in cat_df.columns:
            summary[col] = {
                "unique_count": int(cat_df[col].nunique()),
                "top_value": str(cat_df[col].mode()[0]) if not cat_df[col].mode().empty else None,
                "top_value_pct": round(
                    (cat_df[col] == cat_df[col].mode()[0]).mean() * 100, 2
                ) if not cat_df[col].mode().empty else None
            }
        return summary
    
    def _constant_columns(self) -> List[str]:
        return [col for col in self.df.columns if self.df[col].nunique() <= 1]
    
    def print_report(self) -> None:
        report = self.generate()
        
        print("=" * 60)
        print("  DATA QUALITY REPORT")
        print("=" * 60)
        print(f"Shape:  {report['shape']}")
        print(f"Memory: {report['memory_mb']} MB")
        
        print(f"\n--- Missing Values ---")
        if report["missing"]:
            for col, info in report["missing"].items():
                print(f"  {col}: {info['count']} ({info['pct']}%)")
        else:
            print("  No missing values")
        
        print(f"\n--- Duplicates ---")
        print(f"  Exact duplicates: {report['duplicates']['exact_duplicates']} "
              f"({report['duplicates']['duplicate_pct']}%)")
        
        print(f"\n--- Constant Columns ---")
        print(f"  {report['constant_columns'] or 'None'}")
        
        print(f"\n--- Categorical Summary ---")
        for col, info in report["categorical_summary"].items():
            print(f"  {col}: {info['unique_count']} unique, "
                  f"top='{info['top_value']}' ({info['top_value_pct']}%)")
        
        print("=" * 60)


class DataCleaner:
    """Encapsulates cleaning operations as a fit/transform pipeline"""
    
    def __init__(self,
                 numeric_impute_strategy: str = "median",
                 categorical_impute_value: str = "Unknown",
                 outlier_method: str = "iqr",
                 outlier_action: str = "cap"):
        self.numeric_impute_strategy = numeric_impute_strategy
        self.categorical_impute_value = categorical_impute_value
        self.outlier_method = outlier_method
        self.outlier_action = outlier_action
        self._fill_values = {}
        self._outlier_bounds = {}
        self._is_fitted = False
    
    def fit(self, df: pd.DataFrame) -> "DataCleaner":
        """Learn cleaning parameters from training data"""
        numeric_cols = df.select_dtypes(include=[np.number]).columns
        
        for col in numeric_cols:
            if self.numeric_impute_strategy == "median":
                self._fill_values[col] = df[col].median()
            elif self.numeric_impute_strategy == "mean":
                self._fill_values[col] = df[col].mean()
            
            # Learn outlier bounds
            Q1, Q3 = df[col].quantile([0.25, 0.75])
            IQR = Q3 - Q1
            self._outlier_bounds[col] = (Q1 - 1.5*IQR, Q3 + 1.5*IQR)
        
        self._is_fitted = True
        return self
    
    def transform(self, df: pd.DataFrame) -> pd.DataFrame:
        """Apply learned cleaning to data (train or new data)"""
        if not self._is_fitted:
            raise RuntimeError("Must call fit() before transform()")
        
        df = df.copy()
        
        # Remove exact duplicates
        df = df.drop_duplicates()
        
        # Impute numeric missing values
        for col, fill_value in self._fill_values.items():
            if col in df.columns:
                df[col] = df[col].fillna(fill_value)
        
        # Impute categorical missing values
        cat_cols = df.select_dtypes(include=["object", "category"]).columns
        for col in cat_cols:
            df[col] = df[col].fillna(self.categorical_impute_value)
        
        # Handle outliers
        for col, (lower, upper) in self._outlier_bounds.items():
            if col in df.columns:
                if self.outlier_action == "cap":
                    df[col] = df[col].clip(lower=lower, upper=upper)
                elif self.outlier_action == "remove":
                    df = df[(df[col] >= lower) & (df[col] <= upper)]
        
        return df.reset_index(drop=True)
    
    def fit_transform(self, df: pd.DataFrame) -> pd.DataFrame:
        return self.fit(df).transform(df)


class FeatureEngineer:
    """Builds ML-ready features from cleaned e-commerce data"""
    
    def __init__(self):
        self._category_avg_price = None
        self._is_fitted = False
    
    def fit(self, df: pd.DataFrame) -> "FeatureEngineer":
        """Learn aggregation statistics from training data"""
        self._category_avg_price = df.groupby("category")["price"].mean().to_dict()
        self._global_avg_price = df["price"].mean()
        self._is_fitted = True
        return self
    
    def transform(self, df: pd.DataFrame) -> pd.DataFrame:
        """Engineer features"""
        if not self._is_fitted:
            raise RuntimeError("Must call fit() before transform()")
        
        df = df.copy()
        
        # Basic derived features
        df["total_value"] = df["price"] * df["quantity"]
        
        # Time-based features
        if "order_date" in df.columns:
            df["order_date"] = pd.to_datetime(df["order_date"])
            df["order_month"] = df["order_date"].dt.month
            df["order_day_of_week"] = df["order_date"].dt.dayofweek
            df["order_is_weekend"] = df["order_date"].dt.dayofweek >= 5
            df["order_hour"] = df["order_date"].dt.hour
        
        # Category-relative features (using fitted statistics)
        df["category_avg_price"] = df["category"].map(
            self._category_avg_price
        ).fillna(self._global_avg_price)
        df["price_vs_category_avg"] = df["price"] - df["category_avg_price"]
        df["price_ratio_to_category"] = df["price"] / df["category_avg_price"]
        
        # Binning
        df["price_tier"] = pd.cut(
            df["price"],
            bins=[0, 25, 75, 200, float("inf")],
            labels=["budget", "mid", "premium", "luxury"]
        )
        
        # Boolean flags
        df["is_bulk_order"] = df["quantity"] >= 3
        df["is_high_value"] = df["total_value"] > df["total_value"].quantile(0.8)
        
        # One-hot encode categoricals
        df = pd.get_dummies(df, columns=["region"], prefix="region")
        
        return df
    
    def fit_transform(self, df: pd.DataFrame) -> pd.DataFrame:
        return self.fit(df).transform(df)


class CustomerFeatureAggregator:
    """Builds customer-level features from order-level data"""
    
    @staticmethod
    def build(df: pd.DataFrame) -> pd.DataFrame:
        """Aggregate order-level data to customer-level features"""
        
        features = df.groupby("customer_id").agg(
            total_orders=("order_id", "count"),
            total_spent=("total_value", "sum"),
            avg_order_value=("total_value", "mean"),
            std_order_value=("total_value", "std"),
            max_order_value=("total_value", "max"),
            return_rate=("is_returned", "mean"),
            avg_rating=("rating", "mean"),
            num_categories=("category", "nunique"),
            first_order_date=("order_date", "min"),
            last_order_date=("order_date", "max"),
        ).reset_index()
        
        features["std_order_value"] = features["std_order_value"].fillna(0)
        features["avg_rating"] = features["avg_rating"].fillna(
            features["avg_rating"].median()
        )
        
        features["customer_tenure_days"] = (
            features["last_order_date"] - features["first_order_date"]
        ).dt.days
        
        features["orders_per_month"] = (
            features["total_orders"] /
            (features["customer_tenure_days"] / 30).clip(lower=1)
        )
        
        # Customer value segmentation using quantiles
        features["value_segment"] = pd.qcut(
            features["total_spent"],
            q=4,
            labels=["Low", "Medium", "High", "VIP"]
        )
        
        return features


# ── Main Pipeline ─────────────────────────────────────────────────────────────

def run_complete_pipeline(filepath: str) -> Dict[str, pd.DataFrame]:
    """Run the complete EDA-to-feature-engineering pipeline"""
    
    print("STEP 1: Loading data")
    df = pd.read_csv(filepath, parse_dates=["order_date"])
    print(f"  Loaded {len(df)} rows, {len(df.columns)} columns")
    
    print("\nSTEP 2: Data Quality Report (before cleaning)")
    quality_report = DataQualityReport(df)
    quality_report.print_report()
    
    print("\nSTEP 3: Train/test split (before fitting cleaners — avoid leakage)")
    df_shuffled = df.sample(frac=1, random_state=42).reset_index(drop=True)
    split_idx = int(len(df_shuffled) * 0.8)
    train_df = df_shuffled.iloc[:split_idx]
    test_df = df_shuffled.iloc[split_idx:]
    print(f"  Train: {len(train_df)}, Test: {len(test_df)}")
    
    print("\nSTEP 4: Cleaning data (fit on train, transform both)")
    cleaner = DataCleaner(
        numeric_impute_strategy="median",
        outlier_action="cap"
    )
    train_clean = cleaner.fit_transform(train_df)
    test_clean = cleaner.transform(test_df)
    print(f"  Train clean: {train_clean.shape}, Test clean: {test_clean.shape}")
    
    print("\nSTEP 5: Feature engineering (fit on train, transform both)")
    engineer = FeatureEngineer()
    train_features = engineer.fit_transform(train_clean)
    test_features = engineer.transform(test_clean)
    print(f"  Train features: {train_features.shape}")
    print(f"  Feature columns: {list(train_features.columns)}")
    
    print("\nSTEP 6: Customer-level aggregation")
    customer_features = CustomerFeatureAggregator.build(train_clean)
    print(f"  Customer features: {customer_features.shape}")
    print(customer_features.head())
    
    print("\nSTEP 7: Final data quality check")
    final_quality = DataQualityReport(train_features)
    final_report = final_quality.generate()
    print(f"  Missing values remaining: {len(final_report['missing'])}")
    print(f"  Memory: {final_report['memory_mb']} MB")
    
    return {
        "train_features": train_features,
        "test_features": test_features,
        "customer_features": customer_features
    }


if __name__ == "__main__":
    # Ensure sample data exists
    if not Path("ecommerce_orders.csv").exists():
        np.random.seed(42)
        n_rows = 1000
        categories = ["Electronics", "Clothing", "Books", "Home", "Sports", None]
        regions = ["North", "South", "East", "West"]
        
        sample_df = pd.DataFrame({
            "order_id": range(1, n_rows + 1),
            "customer_id": np.random.randint(1, 200, n_rows),
            "category": np.random.choice(categories, n_rows,
                                         p=[0.25,0.2,0.15,0.15,0.2,0.05]),
            "price": np.round(np.random.lognormal(3.5, 1.0, n_rows), 2),
            "quantity": np.random.randint(1, 6, n_rows),
            "region": np.random.choice(regions, n_rows),
            "order_date": pd.date_range("2025-01-01", periods=n_rows, freq="4h"),
            "rating": np.random.choice([1,2,3,4,5,np.nan], n_rows,
                                       p=[0.05,0.05,0.1,0.3,0.4,0.1]),
            "is_returned": np.random.choice([True, False], n_rows, p=[0.08, 0.92])
        })
        sample_df.to_csv("ecommerce_orders.csv", index=False)
    
    results = run_complete_pipeline("ecommerce_orders.csv")
    
    print("\n" + "=" * 60)
    print("  PIPELINE COMPLETE")
    print("=" * 60)
    for name, df in results.items():
        print(f"  {name}: {df.shape}")
```

### Chapter Summary

- Series are labeled 1D arrays; DataFrames are labeled 2D tables built from columns of Series, each with its own dtype

- DataFrames are column-oriented internally, making column operations fast and row-wise iteration slow

- Use loc for label-based selection (inclusive slicing) and iloc for position-based selection (exclusive slicing)

- Missing value strategies: dropna(), fillna() with constants/statistics, interpolate(), or group-based imputation

- groupby().agg() reduces groups to summary statistics; groupby().transform() broadcasts results back to original row shape

- merge() performs SQL-style joins on columns; join() merges on index; concat() stacks without key matching

- Always prefer vectorized operations over apply() — apply() is a last resort for logic that cannot be vectorized

- Use category dtype for low-cardinality string columns and smaller integer types to save substantial memory

- Time series: resample() changes frequency, rolling() computes moving statistics, shift()/diff() create lag features

- Always fit data cleaning and feature engineering parameters on training data only, then transform both train and test — never fit on test data

### Cheat Sheet

```py
import pandas as pd

# Reading
pd.read_csv(path, parse_dates=[...], dtype={...})
pd.read_parquet(path) / pd.read_json(path, lines=True)

# Selection
df["col"] / df[["col1","col2"]]
df.loc[rows, cols]      # label-based, inclusive
df.iloc[rows, cols]     # position-based, exclusive
df[df["col"] > x]       # boolean filter
df.query("col > x and other == 'val'")

# Missing data
df.isnull().sum()
df.dropna(subset=["col"])
df.fillna(value) / df.fillna(method="ffill")
df.groupby("cat")["col"].transform(lambda x: x.fillna(x.median()))

# Cleaning
df.drop_duplicates(subset=["col"])
df[col].clip(lower=, upper=)   # cap outliers
df[col].astype("category")     # memory savings

# Transform
df["new"] = df["a"] * df["b"]       # vectorized (fast)
df["new"] = df["a"].apply(fn)       # row-wise (slow)
pd.cut(df[col], bins=[...])         # equal-width bins
pd.qcut(df[col], q=4)               # equal-frequency bins
pd.get_dummies(df, columns=[...])   # one-hot encode

# GroupBy
df.groupby("cat")["col"].agg(["mean","sum"])
df.groupby("cat").agg(name=("col","mean"))
df.groupby("cat")["col"].transform("mean")  # broadcasts back

# Merge/Concat
pd.merge(df1, df2, on="key", how="left")
pd.concat([df1, df2], ignore_index=True)   # stack rows
pd.concat([df1, df2], axis=1)              # stack columns

# Time series
df.set_index("date")
df.resample("W").sum()
df["col"].rolling(7).mean()
df["col"].shift(1) / df["col"].diff()
```

### Revision Notes

- DataFrame = dict of Series sharing an index; column operations are fast, row iteration is slow

- loc = label-based + inclusive; iloc = position-based + exclusive (like Python slicing)

- agg() reduces to one row per group; transform() keeps original shape (broadcasts)

- merge() = SQL joins on columns; concat() = stacking with no key matching

- Vectorized ops >> apply() >> iterrows() in performance, always in that order

- category dtype dramatically reduces memory for repeated string values

- Fit cleaning/feature parameters on train only — apply (transform) to both train and test

- isnull()/notna() required for NaN checks — == np.nan never works

- df.loc[condition, "col"] = value is the correct way to modify filtered data, avoiding chained assignment warnings

### Further Reading

- Pandas Official Docs: https://pandas.pydata.org/docs/

- Pandas User Guide: https://pandas.pydata.org/docs/user_guide/index.html

- Effective Pandas (book) by Matt Harrison

- Real Python — Pandas: https://realpython.com/pandas-python-explore-dataset/

- Pandas Cheat Sheet: https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf

### Assignment

Build a Complete Customer Churn Feature Engineering Pipeline:

- Load a transactional dataset (customer_id, transaction_date, amount, category)

- Build a DataQualityReport class identifying all data issues

- Engineer RFM features: Recency (days since last transaction), Frequency (transaction count), Monetary (total spend)

- Create rolling window features: spend in last 30/60/90 days using groupby + time-based filtering

- Build a "churn label": customers with no transaction in the last 60 days relative to dataset end date

- Create a train_test_split_by_customer() function ensuring no customer appears in both sets (avoiding leakage)

- Build the complete pipeline as a class with fit()/transform() methods following the chapter's pattern

- Output a final ML-ready DataFrame with all engineered features and the churn label

### Learning Objectives

By the end of this chapter you will be able to:

- Work confidently with Series and DataFrame objects

- Read and write data in all major formats used in ML pipelines

- Explore, clean, and transform messy real-world datasets

- Apply GroupBy and aggregation for feature engineering

- Merge, join, and reshape data from multiple sources

- Handle time series data professionally

- Optimize Pandas code for performance and memory efficiency

- Build complete EDA-to-feature-engineering workflows

### Introduction

If NumPy is the engine of numerical computing in Python, Pandas is the workshop where you actually prepare your data. Every ML project starts with raw, messy, real-world data — missing values, inconsistent types, duplicate records, malformed dates. Pandas is the tool that turns that mess into clean, structured tables ready for modeling.

In industry, data scientists and ML engineers spend a disproportionate amount of their time in Pandas — cleaning, exploring, transforming, and engineering features — relative to time spent actually training models. Mastering Pandas is mastering the highest-leverage skill in the practical ML workflow.

### Series and DataFrame

### The Series — A Labeled 1D Array

```py
import pandas as pd
import numpy as np

# Creating a Series
scores = pd.Series([85, 92, 78, 95, 88])
print(scores)
# 0    85
# 1    92
# 2    78
# 3    95
# 4    88
# dtype: int64

# Series with custom index
scores_named = pd.Series(
    [85, 92, 78, 95, 88],
    index=["Alice", "Bob", "Carol", "Dave", "Eve"],
    name="exam_score"
)
print(scores_named)

# Access by label or position
print(scores_named["Bob"])       # 92
print(scores_named.iloc[1])      # 92 (positional)

# Series from dictionary
model_accuracy = pd.Series({
    "BERT": 0.921,
    "RoBERTa": 0.938,
    "DistilBERT": 0.895,
    "ALBERT": 0.915
})
print(model_accuracy)

# Series operations are vectorized, like NumPy
print(scores_named * 1.1)        # Curve all scores by 10%
print(scores_named[scores_named > 85])   # Boolean filtering
print(scores_named.mean())
print(scores_named.describe())   # Quick statistical summary
```

### The DataFrame — A Labeled 2D Table

```py
# Creating a DataFrame from a dictionary of lists
df = pd.DataFrame({
    "model": ["BERT", "RoBERTa", "DistilBERT", "ALBERT", "ELECTRA"],
    "accuracy": [0.921, 0.938, 0.895, 0.915, 0.927],
    "params_millions": [110, 125, 66, 12, 110],
    "training_hours": [8.5, 9.2, 4.1, 6.8, 7.3]
})

print(df)
print(df.shape)        # (5, 4)
print(df.columns)      # Index(['model', 'accuracy', ...])
print(df.index)        # RangeIndex(start=0, stop=5, step=1)
print(df.dtypes)       # Data type of each column


# Creating from a list of dictionaries (common from JSON/API data)
records = [
    {"id": 1, "text": "Great product", "label": 1},
    {"id": 2, "text": "Terrible quality", "label": 0},
    {"id": 3, "text": "Average experience", "label": 0},
]
df_from_records = pd.DataFrame(records)
print(df_from_records)


# Creating from NumPy array
arr = np.random.rand(5, 3)
df_from_array = pd.DataFrame(arr, columns=["feature_1", "feature_2", "feature_3"])
print(df_from_array)


# Setting a custom index
df_indexed = df.set_index("model")
print(df_indexed)
print(df_indexed.loc["BERT"])    # Access row by label
```

### DataFrame Internals: Column-Oriented Storage

DataFrame (conceptually):
┌──────────┬──────────┬─────────────────┬─────────────────┐
│  model   │ accuracy │ params_millions │ training_hours  │
├──────────┼──────────┼─────────────────┼─────────────────┤
│  BERT    │  0.921   │      110        │      8.5        │
│ RoBERTa  │  0.938   │      125        │      9.2        │
│DistilBERT│  0.895   │       66        │      4.1        │
└──────────┴──────────┴─────────────────┴─────────────────┘
     ↓           ↓              ↓                 ↓
  Series      Series         Series            Series
 (object)    (float64)       (int64)          (float64)

Each column is a Series with its own dtype, stored as a
contiguous NumPy array internally. This is why column
operations are fast — they're vectorized NumPy operations.
Row operations are slower — they require crossing column
boundaries and different memory blocks.

### Reading Data

```py
# CSV — the most common format
df_csv = pd.read_csv(
    "data.csv",
    encoding="utf-8",
    parse_dates=["created_at"],       # Auto-parse date columns
    dtype={"id": "int32"},            # Explicit dtypes save memory
    na_values=["N/A", "missing", ""], # Custom missing value markers
    usecols=["id", "text", "label"],  # Only read needed columns (faster)
    nrows=10000                       # Limit rows for testing
)

# Excel
df_excel = pd.read_excel("data.xlsx", sheet_name="Sheet1")
all_sheets = pd.read_excel("data.xlsx", sheet_name=None)  # All sheets as dict

# JSON
df_json = pd.read_json("data.json")
df_jsonl = pd.read_json("data.jsonl", lines=True)   # JSON Lines format

# Parquet — columnar format, MUCH faster than CSV for large data
df_parquet = pd.read_parquet("data.parquet")

# SQL databases
import sqlite3
# conn = sqlite3.connect("database.db")
# df_sql = pd.read_sql("SELECT * FROM experiments WHERE accuracy > 0.9", conn)

# Reading large files in chunks (memory efficient)
chunk_iterator = pd.read_csv("huge_file.csv", chunksize=10000)
total_rows = 0
for chunk in chunk_iterator:
    total_rows += len(chunk)
    # Process each chunk
# print(f"Total rows processed: {total_rows}")
```

### Creating Sample Data for This Chapter

```py
# Generate a realistic e-commerce dataset for demonstrations
np.random.seed(42)
n_rows = 1000

categories = ["Electronics", "Clothing", "Books", "Home", "Sports", None]
regions = ["North", "South", "East", "West"]

df = pd.DataFrame({
    "order_id": range(1, n_rows + 1),
    "customer_id": np.random.randint(1, 200, n_rows),
    "category": np.random.choice(categories, n_rows, p=[0.25, 0.2, 0.15, 0.15, 0.2, 0.05]),
    "price": np.round(np.random.lognormal(3.5, 1.0, n_rows), 2),
    "quantity": np.random.randint(1, 6, n_rows),
    "region": np.random.choice(regions, n_rows),
    "order_date": pd.date_range("2025-01-01", periods=n_rows, freq="4h"),
    "rating": np.random.choice([1, 2, 3, 4, 5, np.nan], n_rows, p=[0.05,0.05,0.1,0.3,0.4,0.1]),
    "is_returned": np.random.choice([True, False], n_rows, p=[0.08, 0.92])
})

# Introduce some duplicate rows
df = pd.concat([df, df.iloc[:10]], ignore_index=True)

df.to_csv("ecommerce_orders.csv", index=False)
print(f"Sample dataset created: {df.shape}")
print(df.head())
```

### Exploring and Inspecting Data

```py
df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])

# Quick overview
print(df.head())          # First 5 rows
print(df.tail(3))         # Last 3 rows
print(df.sample(5))       # Random 5 rows

# Structural information
print(df.shape)           # (rows, columns)
print(df.info())          # Dtypes, non-null counts, memory usage
print(df.dtypes)          # Just the dtypes

# Statistical summary
print(df.describe())                    # Numeric columns only
print(df.describe(include="all"))       # All columns including categorical
print(df["price"].describe())           # Single column

# Unique values and counts
print(df["category"].unique())          # Array of unique values
print(df["category"].nunique())         # Count of unique values
print(df["category"].value_counts())    # Frequency table
print(df["category"].value_counts(normalize=True))  # As proportions

# Missing data overview
print(df.isnull().sum())                # Count of nulls per column
print(df.isnull().sum() / len(df) * 100)  # Percentage missing
print(df.isnull().any())                # Which columns have ANY nulls

# Memory usage
print(df.memory_usage(deep=True))       # Bytes per column
print(f"Total memory: {df.memory_usage(deep=True).sum() / 1024**2:.2f} MB")

# Correlation matrix (numeric columns)
numeric_cols = df.select_dtypes(include=[np.number])
print(numeric_cols.corr())
```

### Selecting and Filtering Data

# Column selection
prices = df["price"]                       # Single column → Series
subset = df[["category", "price", "rating"]]  # Multiple columns → DataFrame

# Row selection with loc (label-based) and iloc (position-based)
print(df.loc[0])                # Row at label 0
print(df.loc[0:5])               # Rows 0 through 5 INCLUSIVE
print(df.iloc[0])                # Row at position 0
print(df.iloc[0:5])               # Rows 0 through 4 (exclusive end, like Python)

print(df.loc[0:5, "category"])           # Specific rows + column
print(df.loc[0:5, ["category", "price"]]) # Specific rows + multiple columns
print(df.iloc[0:5, 1:3])                 # Position-based slicing

# Boolean filtering — the most common pattern
expensive = df[df["price"] > 100]
electronics = df[df["category"] == "Electronics"]

# Multiple conditions — use & and | with parentheses
expensive_electronics = df[(df["category"] == "Electronics") & (df["price"] > 100)]
discount_eligible = df[(df["price"] > 50) | (df["quantity"] >= 3)]

# isin() for multiple value matching
selected_categories = df[df["category"].isin(["Electronics", "Books"])]

# String filtering
# (assuming a text column existed)
# df[df["text"].str.contains("amazing", case=False, na=False)]

# Negation
not_electronics = df[~(df["category"] == "Electronics")]
no_nulls_in_rating = df[df["rating"].notna()]

# query() — alternative SQL-like syntax (often more readable)
high_value_orders = df.query("price > 100 and quantity >= 2")
regional_filter = df.query("region in ['North', 'South'] and rating >= 4")

# between()
mid_range = df[df["price"].between(50, 150)]

# at and iat for fast single-value access
single_value = df.at[0, "price"]            # By label
single_value_pos = df.iat[0, 2]             # By position

### Data Cleaning

### Handling Missing Values

```py
df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])

# Detecting missing values
print(df.isnull().sum())

# Strategy 1: Drop rows/columns with missing values
df_dropped_rows = df.dropna()                          # Drop any row with ANY null
df_dropped_specific = df.dropna(subset=["rating"])      # Drop only if 'rating' is null
df_dropped_cols = df.dropna(axis=1, thresh=len(df)*0.5) # Drop columns >50% null

# Strategy 2: Fill with a constant
df["category"] = df["category"].fillna("Unknown")

# Strategy 3: Fill with statistical measures
df["rating"] = df["rating"].fillna(df["rating"].median())

# Strategy 4: Forward fill / backward fill (time series)
df_sorted = df.sort_values("order_date")
df_sorted["rating_ffill"] = df_sorted["rating"].fillna(method="ffill")
df_sorted["rating_bfill"] = df_sorted["rating"].fillna(method="bfill")

# Strategy 5: Group-based imputation (more sophisticated)
df["rating_filled"] = df.groupby("category")["rating"].transform(
    lambda x: x.fillna(x.median())
)

# Strategy 6: Interpolation (numeric, ordered data)
df["rating_interpolated"] = df["rating"].interpolate(method="linear")

# Comprehensive missing value report
def missing_value_report(df: pd.DataFrame) -> pd.DataFrame:
    """Generate a detailed missing value analysis"""
    missing_count = df.isnull().sum()
    missing_pct = (missing_count / len(df)) * 100
    
    report = pd.DataFrame({
        "missing_count": missing_count,
        "missing_pct": missing_pct.round(2),
        "dtype": df.dtypes
    })
    report = report[report["missing_count"] > 0].sort_values(
        "missing_count", ascending=False
    )
    return report

print(missing_value_report(df))
```

### Handling Duplicates

```py
# Detecting duplicates
print(f"Duplicate rows: {df.duplicated().sum()}")
print(df[df.duplicated()])                          # Show duplicate rows
print(df[df.duplicated(subset=["order_id"])])       # Duplicates by specific column

# Removing duplicates
df_clean = df.drop_duplicates()                              # Remove exact duplicates
df_clean = df.drop_duplicates(subset=["order_id"])           # By specific column
df_clean = df.drop_duplicates(subset=["customer_id", "order_date"],
                               keep="last")                   # Keep last occurrence

print(f"Before: {len(df)}, After: {len(df_clean)}")
```

### Handling Outliers

```py
# Z-score method
def remove_outliers_zscore(df: pd.DataFrame, column: str,
                            threshold: float = 3.0) -> pd.DataFrame:
    """Remove rows where column's z-score exceeds threshold"""
    z_scores = np.abs((df[column] - df[column].mean()) / df[column].std())
    return df[z_scores <= threshold]


# IQR method (more robust to extreme outliers)
def remove_outliers_iqr(df: pd.DataFrame, column: str,
                        factor: float = 1.5) -> pd.DataFrame:
    """Remove rows outside the IQR-based bounds"""
    Q1 = df[column].quantile(0.25)
    Q3 = df[column].quantile(0.75)
    IQR = Q3 - Q1
    lower = Q1 - factor * IQR
    upper = Q3 + factor * IQR
    return df[(df[column] >= lower) & (df[column] <= upper)]


# Capping instead of removing (winsorization)
def cap_outliers(df: pd.DataFrame, column: str,
                 lower_pct: float = 0.01,
                 upper_pct: float = 0.99) -> pd.Series:
    """Cap values at given percentiles instead of removing rows"""
    lower_bound = df[column].quantile(lower_pct)
    upper_bound = df[column].quantile(upper_pct)
    return df[column].clip(lower=lower_bound, upper=upper_bound)


print(f"Original price range: [{df['price'].min():.2f}, {df['price'].max():.2f}]")

df_iqr_clean = remove_outliers_iqr(df, "price")
print(f"After IQR removal: {len(df_iqr_clean)} rows "
      f"(removed {len(df) - len(df_iqr_clean)})")

df["price_capped"] = cap_outliers(df, "price")
print(f"Capped price range: [{df['price_capped'].min():.2f}, "
      f"{df['price_capped'].max():.2f}]")
```

### Fixing Data Types and Inconsistencies

```py
# Type conversion
df["customer_id"] = df["customer_id"].astype("int32")    # Save memory
df["category"] = df["category"].astype("category")        # Categorical dtype

# Memory savings from categorical dtype
print(f"object dtype memory: {df['category'].memory_usage(deep=True)}")
df["category_cat"] = df["category"].astype("category")
print(f"category dtype memory: {df['category_cat'].memory_usage(deep=True)}")

# String cleaning (common with messy real-world text data)
messy_strings = pd.Series([" Hello ", "WORLD", "Python!", None, "  Mixed Case  "])
cleaned = (messy_strings
          .str.strip()
          .str.lower()
          .str.replace(r'[^\w\s]', '', regex=True))
print(cleaned)

# Standardizing categorical values (common data quality issue)
messy_categories = pd.Series(["electronics", "Electronics", "ELECTRONICS",
                              "Electronic", "books", "Books"])
category_mapping = {
    "electronics": "Electronics", "Electronics": "Electronics",
    "ELECTRONICS": "Electronics", "Electronic": "Electronics",
    "books": "Books", "Books": "Books"
}
standardized = messy_categories.map(category_mapping)
print(standardized)

# Alternative: fuzzy standardization
standardized_v2 = messy_categories.str.strip().str.lower().str.rstrip('s').str.capitalize() + 's'
```

### Data Transformation and Feature Engineering

```py
df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])

# Creating new columns
df["total_value"] = df["price"] * df["quantity"]
df["is_high_value"] = df["total_value"] > 200
df["price_category"] = pd.cut(
    df["price"],
    bins=[0, 25, 75, 200, float("inf")],
    labels=["budget", "mid", "premium", "luxury"]
)

# apply() — flexible row/column-wise transformation
df["discount_rate"] = df["quantity"].apply(
    lambda q: 0.1 if q >= 4 else (0.05 if q >= 2 else 0.0)
)

def categorize_order(row):
    """Multi-column logic using apply with axis=1"""
    if row["total_value"] > 300:
        return "VIP"
    elif row["is_returned"]:
        return "Returned"
    elif row["quantity"] >= 3:
        return "Bulk"
    else:
        return "Standard"

df["order_segment"] = df.apply(categorize_order, axis=1)

# map() — for Series, simpler element-wise mapping
region_codes = {"North": "N", "South": "S", "East": "E", "West": "W"}
df["region_code"] = df["region"].map(region_codes)

# Vectorized operations are MUCH faster than apply() — prefer them when possible
# SLOW
df["price_doubled_slow"] = df["price"].apply(lambda x: x * 2)
# FAST
df["price_doubled_fast"] = df["price"] * 2

# np.select for complex conditional logic (faster than apply for multiple conditions)
conditions = [
    df["total_value"] > 300,
    df["total_value"] > 100,
    df["total_value"] > 50
]
choices = ["VIP", "Premium", "Standard"]
df["tier"] = np.select(conditions, choices, default="Basic") if hasattr(np, 'select') else pd.Series(np.select(conditions, choices, default="Basic"))


# Binning continuous variables
df["price_bin"] = pd.cut(df["price"], bins=5)                          # Equal-width bins
df["price_quintile"] = pd.qcut(df["price"], q=5, labels=False)         # Equal-frequency bins

# One-hot encoding (essential preprocessing for ML)
df_encoded = pd.get_dummies(df, columns=["region"], prefix="region")
print(df_encoded.columns.tolist())

# Label encoding for ordinal data
price_category_order = {"budget": 0, "mid": 1, "premium": 2, "luxury": 3}
df["price_category_encoded"] = df["price_category"].map(price_category_order)

# Rank-based features
df["price_rank"] = df["price"].rank(ascending=False)
df["price_percentile"] = df["price"].rank(pct=True)

# Lag and difference (essential for time series features)
df_sorted = df.sort_values("order_date")
df_sorted["price_lag1"] = df_sorted["price"].shift(1)
df_sorted["price_diff"] = df_sorted["price"].diff()
df_sorted["price_pct_change"] = df_sorted["price"].pct_change()
```

### GroupBy and Aggregation

GroupBy is one of the most powerful and frequently used Pandas operations — fundamental for feature engineering and analysis.

```py
df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])
df["total_value"] = df["price"] * df["quantity"]

# Basic groupby aggregation
category_summary = df.groupby("category")["price"].mean()
print(category_summary)

# Multiple aggregations on one column
category_stats = df.groupby("category")["price"].agg(["mean", "median", "std", "count"])
print(category_stats)

# Multiple columns, multiple aggregations
summary = df.groupby("category").agg({
    "price": ["mean", "max", "min"],
    "quantity": "sum",
    "total_value": ["sum", "mean"],
    "order_id": "count"
})
print(summary)

# Named aggregations (cleaner output, Pandas 0.25+)
summary_named = df.groupby("category").agg(
    avg_price=("price", "mean"),
    total_revenue=("total_value", "sum"),
    order_count=("order_id", "count"),
    max_quantity=("quantity", "max")
).round(2)
print(summary_named)

# Grouping by multiple columns
multi_group = df.groupby(["category", "region"])["total_value"].sum().reset_index()
print(multi_group)

# Pivoted view of multi-group aggregation
pivot_style = df.groupby(["category", "region"])["total_value"].sum().unstack()
print(pivot_style)

# Custom aggregation functions
def price_range(series):
    return series.max() - series.min()

custom_agg = df.groupby("category")["price"].agg(price_range)
print(custom_agg)

# transform() — returns result aligned with original DataFrame shape
# Critical difference from agg(): transform broadcasts back to all rows
df["category_avg_price"] = df.groupby("category")["price"].transform("mean")
df["price_vs_category_avg"] = df["price"] - df["category_avg_price"]
print(df[["category", "price", "category_avg_price", "price_vs_category_avg"]].head())

# filter() — keep groups matching a condition
large_categories = df.groupby("category").filter(lambda x: len(x) > 150)
print(f"Categories with >150 orders: {large_categories['category'].unique()}")

# Iterating over groups (rarely needed but useful for debugging)
for category, group in df.groupby("category"):
    print(f"{category}: {len(group)} orders, avg price ${group['price'].mean():.2f}")


# ── Real ML Feature Engineering Example: Customer Aggregation ────────────
customer_features = df.groupby("customer_id").agg(
    total_orders=("order_id", "count"),
    total_spent=("total_value", "sum"),
    avg_order_value=("total_value", "mean"),
    favorite_category=("category", lambda x: x.mode()[0] if not x.mode().empty else None),
    return_rate=("is_returned", "mean"),
    avg_rating=("rating", "mean"),
    first_order=("order_date", "min"),
    last_order=("order_date", "max")
).reset_index()

customer_features["customer_lifetime_days"] = (
    customer_features["last_order"] - customer_features["first_order"]
).dt.days

customer_features["is_high_value_customer"] = (
    customer_features["total_spent"] > customer_features["total_spent"].quantile(0.8)
)

print(customer_features.head())
print(f"\nHigh value customers: {customer_features['is_high_value_customer'].sum()}")
```

### Merging, Joining, Concatenating

```py
# Sample related DataFrames
orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4, 5],
    "customer_id": [101, 102, 101, 103, 102],
    "amount": [50.0, 75.0, 120.0, 30.0, 95.0]
})

customers = pd.DataFrame({
    "customer_id": [101, 102, 103, 104],
    "name": ["Alice", "Bob", "Carol", "Dave"],
    "tier": ["Gold", "Silver", "Gold", "Bronze"]
})

# merge() — SQL-style joins
inner_join = pd.merge(orders, customers, on="customer_id", how="inner")
print("Inner join:")
print(inner_join)

left_join = pd.merge(orders, customers, on="customer_id", how="left")
print("\nLeft join (keeps all orders):")
print(left_join)

right_join = pd.merge(orders, customers, on="customer_id", how="right")
print("\nRight join (keeps all customers, even without orders):")
print(right_join)

outer_join = pd.merge(orders, customers, on="customer_id", how="outer")
print("\nOuter join (keeps everything):")
print(outer_join)

# Different column names
orders_v2 = orders.rename(columns={"customer_id": "cust_id"})
merged_diff_names = pd.merge(orders_v2, customers,
                              left_on="cust_id", right_on="customer_id")

# Merge with suffix handling for overlapping column names
df1 = pd.DataFrame({"id": [1, 2], "value": [10, 20]})
df2 = pd.DataFrame({"id": [1, 2], "value": [100, 200]})
merged_suffixes = pd.merge(df1, df2, on="id", suffixes=("_left", "_right"))
print(merged_suffixes)


# join() — merges on index by default
customers_indexed = customers.set_index("customer_id")
orders_indexed = orders.set_index("customer_id")
joined = orders_indexed.join(customers_indexed, how="left")
print("\nJoined on index:")
print(joined)


# concat() — stacking DataFrames
batch1 = pd.DataFrame({"id": [1, 2], "value": ["a", "b"]})
batch2 = pd.DataFrame({"id": [3, 4], "value": ["c", "d"]})

# Vertical concatenation (stacking rows) — most common in ML for combining datasets
combined = pd.concat([batch1, batch2], ignore_index=True)
print("\nConcatenated:")
print(combined)

# Horizontal concatenation (joining columns)
features = pd.DataFrame({"feature_1": [1, 2, 3]})
labels = pd.DataFrame({"label": [0, 1, 0]})
combined_h = pd.concat([features, labels], axis=1)
print("\nHorizontal concat:")
print(combined_h)

# Combining train/val/test with source tracking
train_df = pd.DataFrame({"text": ["a", "b"], "split": "train"})
val_df = pd.DataFrame({"text": ["c"], "split": "val"})
test_df = pd.DataFrame({"text": ["d", "e"], "split": "test"})
full_dataset = pd.concat([train_df, val_df, test_df], ignore_index=True)
print("\nFull dataset with split tracking:")
print(full_dataset)
```

### Pivot Tables and Cross-Tabulations

df = pd.read_csv("ecommerce_orders.csv", parse_dates=["order_date"])
df["total_value"] = df["price"] * df["quantity"]

# pivot_table — Excel-style pivot tables
pivot = df.pivot_table(
    values="total_value",
    index="category",
    columns="region",
    aggfunc="sum",
    fill_value=0
)
print(pivot)

# Multiple aggregation functions
pivot_multi = df.pivot_table(
    values="total_value",
    index="category",
    columns="region",
    aggfunc=["sum", "mean", "count"],
    fill_value=0
)
print(pivot_multi)

# Multiple value columns
pivot_multi_values = df.pivot_table(
    values=["total_value", "quantity"],
    index="category",
    aggfunc="sum"
)
print(pivot_multi_values)

# Adding totals with margins
pivot_with_totals = df.pivot_table(
    values="total_value",
    index="category",
    columns="region",
    aggfunc="sum",
    fill_value=0,
    margins=True,
    margins_name="Total"
)
print(pivot_with_totals)

# crosstab — frequency table between two categorical variables
cross = pd.crosstab(df["category"], df["region"])
print(cross)

cross_normalized = pd.crosstab(df["category"], df["region"], normalize="index")
print(cross_normalized.round(3))   # Row percentages

cross_with_values = pd.crosstab(
    df["category"], df["region"],
    values=df["total_value"], aggfunc="sum"
)
print(cross_with_values)

### Time Series with Pandas

```py
# Generate time series sample data
dates = pd.date_range("2025-01-01", periods=365, freq="D")
ts_df = pd.DataFrame({
    "date": dates,
    "sales": np.random.normal(1000, 200, 365) + 
             np.sin(np.arange(365) * 2 * np.pi / 7) * 100 +    # Weekly pattern
             np.arange(365) * 2                                  # Trend
})
ts_df.set_index("date", inplace=True)

# Date component extraction
ts_df["year"] = ts_df.index.year
ts_df["month"] = ts_df.index.month
ts_df["day_of_week"] = ts_df.index.dayofweek
ts_df["day_name"] = ts_df.index.day_name()
ts_df["is_weekend"] = ts_df.index.dayofweek >= 5
ts_df["quarter"] = ts_df.index.quarter
ts_df["week_of_year"] = ts_df.index.isocalendar().week

print(ts_df.head())

# Resampling — change time frequency (essential for time series analysis)
weekly_sales = ts_df["sales"].resample("W").sum()
monthly_sales = ts_df["sales"].resample("M").mean()
print(f"\nWeekly sales (first 5):\n{weekly_sales.head()}")
print(f"\nMonthly sales:\n{monthly_sales}")

# Rolling windows — moving averages, critical for trend analysis
ts_df["sales_ma7"] = ts_df["sales"].rolling(window=7).mean()
ts_df["sales_ma30"] = ts_df["sales"].rolling(window=30).mean()
ts_df["sales_std7"] = ts_df["sales"].rolling(window=7).std()

# Expanding window — cumulative statistics
ts_df["cumulative_avg"] = ts_df["sales"].expanding().mean()
ts_df["cumulative_max"] = ts_df["sales"].expanding().max()

# Exponentially weighted moving average (more weight to recent values)
ts_df["sales_ewm"] = ts_df["sales"].ewm(span=7).mean()

print(ts_df[["sales", "sales_ma7", "sales_ma30", "sales_ewm"]].tail(10))

# Shift and lag features
ts_df["sales_lag1"] = ts_df["sales"].shift(1)
ts_df["sales_lag7"] = ts_df["sales"].shift(7)
ts_df["sales_pct_change"] = ts_df["sales"].pct_change()
ts_df["sales_diff"] = ts_df["sales"].diff()

# Date range slicing
january_sales = ts_df["2025-01"]
q1_sales = ts_df["2025-01":"2025-03"]
print(f"\nJanuary total: {january_sales['sales'].sum():.2f}")

# Time zone handling
ts_df_tz = ts_df.tz_localize("UTC")
ts_df_converted = ts_df_tz.tz_convert("America/New_York")

# Business day calculations
business_days = pd.bdate_range("2025-01-01", "2025-01-31")
print(f"\nBusiness days in January: {len(business_days)}")
```

### Performance Optimization

```py
import time

# ── Use vectorized operations instead of apply() or loops ────────────────
df = pd.DataFrame({"price": np.random.rand(100_000) * 1000})

# SLOW — apply with lambda
start = time.perf_counter()
df["tax_slow"] = df["price"].apply(lambda x: x * 1.08)
slow_time = time.perf_counter() - start

# FAST — vectorized
start = time.perf_counter()
df["tax_fast"] = df["price"] * 1.08
fast_time = time.perf_counter() - start

print(f"apply():     {slow_time:.4f}s")
print(f"vectorized:  {fast_time:.4f}s")
print(f"Speedup: {slow_time/fast_time:.1f}x")


# ── Choose efficient dtypes ────────────────────────────────────────────────
df_inefficient = pd.DataFrame({
    "category": ["A", "B", "C"] * 100_000,    # object dtype — wasteful
    "small_int": [1, 2, 3] * 100_000           # default int64 — often unnecessary
})

df_optimized = df_inefficient.copy()
df_optimized["category"] = df_optimized["category"].astype("category")
df_optimized["small_int"] = df_optimized["small_int"].astype("int8")

print(f"Inefficient memory: {df_inefficient.memory_usage(deep=True).sum()/1024:.1f} KB")
print(f"Optimized memory:   {df_optimized.memory_usage(deep=True).sum()/1024:.1f} KB")


# ── Use query() for complex filters (sometimes faster, always more readable)
large_df = pd.DataFrame({
    "a": np.random.rand(1_000_000),
    "b": np.random.rand(1_000_000),
    "c": np.random.randint(0, 100, 1_000_000)
})

start = time.perf_counter()
result1 = large_df[(large_df["a"] > 0.5) & (large_df["b"] < 0.3) & (large_df["c"] == 50)]
boolean_time = time.perf_counter() - start

start = time.perf_counter()
result2 = large_df.query("a > 0.5 and b < 0.3 and c == 50")
query_time = time.perf_counter() - start

print(f"\nBoolean indexing: {boolean_time:.4f}s")
print(f"query():          {query_time:.4f}s")


# ── Avoid chained indexing — can cause SettingWithCopyWarning ─────────────
# WRONG
# df[df["price"] > 100]["price"] = 999   # May not modify original — warning!

# CORRECT
df.loc[df["price"] > 100, "price"] = 999


# ── Use efficient I/O formats for repeated reads ──────────────────────────
sample_df = pd.DataFrame(np.random.rand(100_000, 10))

start = time.perf_counter()
sample_df.to_csv("temp_test.csv", index=False)
csv_write_time = time.perf_counter() - start

start = time.perf_counter()
sample_df.to_parquet("temp_test.parquet", index=False)
parquet_write_time = time.perf_counter() - start

start = time.perf_counter()
pd.read_csv("temp_test.csv")
csv_read_time = time.perf_counter() - start

start = time.perf_counter()
pd.read_parquet("temp_test.parquet")
parquet_read_time = time.perf_counter() - start

print(f"\nCSV write: {csv_write_time:.4f}s, read: {csv_read_time:.4f}s")
print(f"Parquet write: {parquet_write_time:.4f}s, read: {parquet_read_time:.4f}s")

import os
os.remove("temp_test.csv")
os.remove("temp_test.parquet")


# ── Chunking for files too large for memory ───────────────────────────────
def process_large_csv_efficiently(filepath: str, chunksize: int = 50000):
    """Process a large CSV without loading it entirely into memory"""
    results = []
    
    for chunk in pd.read_csv(filepath, chunksize=chunksize):
        # Process each chunk
        chunk_summary = chunk.groupby("category")["price"].sum()
        results.append(chunk_summary)
    
    # Combine partial results
    final_result = pd.concat(results).groupby(level=0).sum()
    return final_result

final = process_large_csv_efficiently("ecommerce_orders.csv")
print(f"\nChunked processing result:\n{final}")
```

### Common Mistakes

### Chained Assignment Warning

```py
df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})

# WRONG — may trigger SettingWithCopyWarning, may not modify original
filtered = df[df["a"] > 1]
filtered["b"] = 0   # Ambiguous: is filtered a view or copy?

# CORRECT
df.loc[df["a"] > 1, "b"] = 0
```

### Comparing with NaN

```py
df = pd.DataFrame({"value": [1, 2, np.nan, 4]})

# WRONG — NaN != NaN, this never matches
# print(df[df["value"] == np.nan])

# CORRECT
print(df[df["value"].isna()])
print(df[df["value"].notna()])
```

### Forgetting inplace Returns None

```py
df = pd.DataFrame({"a": [1, 2, 3]})

# WRONG — drop returns a new DataFrame, doesn't modify in place by default
df.drop(columns=["a"])
print(df.columns)   # Still has 'a'!

# CORRECT — reassign or use inplace=True
df = df.drop(columns=["a"])
# OR
df.drop(columns=["a"], inplace=True)
```

### Using apply() When Vectorization Exists

```py
df = pd.DataFrame({"price": [10, 20, 30]})

# SLOW
df["doubled"] = df["price"].apply(lambda x: x * 2)

# FAST
df["doubled"] = df["price"] * 2
```

### Interview Questions

### Beginner Level

What is the difference between a Pandas Series and a DataFrame?

A Series is a one-dimensional labeled array — essentially a single column with an index. A DataFrame is a two-dimensional labeled table, conceptually a collection of Series sharing the same index, where each column can have its own dtype. Selecting a single column from a DataFrame (df["col"]) returns a Series.

What is the difference between loc and iloc?

loc selects by label (the index value or column name) and is inclusive of both endpoints in a slice. iloc selects by integer position (0-based) and is exclusive of the end position, like standard Python slicing. Use loc when you know the label; use iloc when you need positional access regardless of what the labels are.

How do you handle missing values in Pandas?

Detect them with isnull() or isna(). Strategies include: dropping rows/columns with dropna(), filling with a constant or statistic using fillna() (mean, median, mode), forward/backward filling for time series with method="ffill"/"bfill", interpolation with interpolate(), or group-based imputation using groupby().transform(). The right strategy depends on why the data is missing and what the downstream model can tolerate.

### Intermediate Level

Explain the difference between agg() and transform() in a groupby operation.

agg() reduces each group to a single value (or a few values), producing a result with one row per group — used for summary statistics. transform() returns a result with the same shape as the original data, broadcasting the group's aggregate value back to every row in that group — used for creating features like "deviation from group mean" without losing row-level granularity. df.groupby("cat")["price"].agg("mean") returns one mean per category; df.groupby("cat")["price"].transform("mean") returns the category's mean repeated for every original row.

Why is df.apply() generally slower than vectorized operations, and when is it still necessary?

apply() calls a Python function once per row or column, incurring Python-level function call overhead for every iteration — similar to a Python loop. Vectorized operations (df["a"] + df["b"]) execute in compiled C code across the entire array at once. apply() is still necessary when the transformation logic cannot be expressed as a combination of vectorized operations — for example, complex multi-column conditional logic, calling an external API per row, or applying a function that has no vectorized equivalent.

What is the difference between merge(), join(), and concat()?

merge() performs SQL-style joins (inner, left, right, outer) based on one or more key columns, similar to a relational database join. join() is similar but merges based on the index by default (though it can also use columns). concat() stacks DataFrames either vertically (combining rows, like a UNION) or horizontally (combining columns side by side) without any key-based matching logic — it is purely positional/index-based stacking.

### Advanced Level

How would you optimize a Pandas pipeline that is too slow to process a 50GB CSV file?

First, use chunksize in read_csv() to process the file in batches rather than loading it entirely. Second, specify explicit dtype for each column to avoid Pandas' slower automatic type inference and to reduce memory (e.g., int8 instead of int64 where the range allows, category for low-cardinality strings). Third, use usecols to read only needed columns. Fourth, convert to a columnar format like Parquet for repeated reads — it is faster to read and write and preserves dtypes. Fifth, consider Dask or Polars, which parallelize Pandas-like operations across multiple cores or out-of-core. Sixth, avoid apply() with Python functions in favor of vectorized operations, and profile with df.memory_usage(deep=True) to find memory-heavy columns.

Explain how Pandas' internal BlockManager affects performance when adding columns iteratively.

Pandas stores DataFrame columns internally as "blocks" grouped by dtype for efficient vectorized operations (the BlockManager). When you add columns one at a time in a loop (df["new_col"] = ... repeated many times), each assignment can trigger a copy or reallocation of the underlying block structure, leading to O(n²) behavior in the worst case. The fix is to build all new columns in a dictionary or list first, then create them all at once with pd.concat() or by constructing a new DataFrame and joining — this allows Pandas to allocate memory once rather than repeatedly.

### Practical Exercises

Exercise 1: Given the e-commerce dataset, write a single chained Pandas expression (no intermediate variables) that: filters to orders from 2025, groups by category and region, computes total revenue and average rating, and sorts by total revenue descending.

Exercise 2: Write a function detect_data_quality_issues(df) that returns a report DataFrame listing: columns with >5% missing values, columns with constant values (no variance), duplicate rows, and columns with suspected mixed types.

Exercise 3: Build a complete RFM (Recency, Frequency, Monetary) customer segmentation feature engineering pipeline using groupby and transform, then bucket customers into quintiles for each dimension using pd.qcut.

Exercise 4: Given a time series of daily sales, engineer the following features using only Pandas: 7-day and 30-day rolling averages, day-of-week one-hot encoding, lag features for 1, 7, and 14 days, and a "days since last peak" feature.

Exercise 5: Write a benchmark script comparing iterrows(), apply(), vectorized operations, and itertuples() for computing a derived column on a 500,000-row DataFrame. Report the relative speedup of each approach.

### Mini Project: Complete EDA-to-Feature-Engineering Pipeline

```py
# ecommerce_feature_pipeline.py
# Complete data engineering pipeline: load, clean, explore, engineer features
# Demonstrates the full Pandas workflow used in real ML projects

import pandas as pd
import numpy as np
from pathlib import Path
from typing import Dict, List
import warnings

warnings.filterwarnings("ignore", category=FutureWarning)


class DataQualityReport:
    """Generates a comprehensive data quality report"""
    
    def __init__(self, df: pd.DataFrame):
        self.df = df
    
    def generate(self) -> Dict:
        """Generate complete data quality report"""
        return {
            "shape": self.df.shape,
            "memory_mb": round(self.df.memory_usage(deep=True).sum() / 1024**2, 2),
            "dtypes": self.df.dtypes.astype(str).to_dict(),
            "missing": self._missing_report(),
            "duplicates": self._duplicate_report(),
            "numeric_summary": self._numeric_summary(),
            "categorical_summary": self._categorical_summary(),
            "constant_columns": self._constant_columns(),
        }
    
    def _missing_report(self) -> Dict:
        missing_count = self.df.isnull().sum()
        missing_pct = (missing_count / len(self.df) * 100).round(2)
        return {
            col: {"count": int(missing_count[col]), "pct": float(missing_pct[col])}
            for col in self.df.columns if missing_count[col] > 0
        }
    
    def _duplicate_report(self) -> Dict:
        return {
            "exact_duplicates": int(self.df.duplicated().sum()),
            "duplicate_pct": round(self.df.duplicated().sum() / len(self.df) * 100, 2)
        }
    
    def _numeric_summary(self) -> Dict:
        numeric_df = self.df.select_dtypes(include=[np.number])
        if numeric_df.empty:
            return {}
        return numeric_df.describe().round(3).to_dict()
    
    def _categorical_summary(self) -> Dict:
        cat_df = self.df.select_dtypes(include=["object", "category"])
        summary = {}
        for col in cat_df.columns:
            summary[col] = {
                "unique_count": int(cat_df[col].nunique()),
                "top_value": str(cat_df[col].mode()[0]) if not cat_df[col].mode().empty else None,
                "top_value_pct": round(
                    (cat_df[col] == cat_df[col].mode()[0]).mean() * 100, 2
                ) if not cat_df[col].mode().empty else None
            }
        return summary
    
    def _constant_columns(self) -> List[str]:
        return [col for col in self.df.columns if self.df[col].nunique() <= 1]
    
    def print_report(self) -> None:
        report = self.generate()
        
        print("=" * 60)
        print("  DATA QUALITY REPORT")
        print("=" * 60)
        print(f"Shape:  {report['shape']}")
        print(f"Memory: {report['memory_mb']} MB")
        
        print(f"\n--- Missing Values ---")
        if report["missing"]:
            for col, info in report["missing"].items():
                print(f"  {col}: {info['count']} ({info['pct']}%)")
        else:
            print("  No missing values")
        
        print(f"\n--- Duplicates ---")
        print(f"  Exact duplicates: {report['duplicates']['exact_duplicates']} "
              f"({report['duplicates']['duplicate_pct']}%)")
        
        print(f"\n--- Constant Columns ---")
        print(f"  {report['constant_columns'] or 'None'}")
        
        print(f"\n--- Categorical Summary ---")
        for col, info in report["categorical_summary"].items():
            print(f"  {col}: {info['unique_count']} unique, "
                  f"top='{info['top_value']}' ({info['top_value_pct']}%)")
        
        print("=" * 60)


class DataCleaner:
    """Encapsulates cleaning operations as a fit/transform pipeline"""
    
    def __init__(self,
                 numeric_impute_strategy: str = "median",
                 categorical_impute_value: str = "Unknown",
                 outlier_method: str = "iqr",
                 outlier_action: str = "cap"):
        self.numeric_impute_strategy = numeric_impute_strategy
        self.categorical_impute_value = categorical_impute_value
        self.outlier_method = outlier_method
        self.outlier_action = outlier_action
        self._fill_values = {}
        self._outlier_bounds = {}
        self._is_fitted = False
    
    def fit(self, df: pd.DataFrame) -> "DataCleaner":
        """Learn cleaning parameters from training data"""
        numeric_cols = df.select_dtypes(include=[np.number]).columns
        
        for col in numeric_cols:
            if self.numeric_impute_strategy == "median":
                self._fill_values[col] = df[col].median()
            elif self.numeric_impute_strategy == "mean":
                self._fill_values[col] = df[col].mean()
            
            # Learn outlier bounds
            Q1, Q3 = df[col].quantile([0.25, 0.75])
            IQR = Q3 - Q1
            self._outlier_bounds[col] = (Q1 - 1.5*IQR, Q3 + 1.5*IQR)
        
        self._is_fitted = True
        return self
    
    def transform(self, df: pd.DataFrame) -> pd.DataFrame:
        """Apply learned cleaning to data (train or new data)"""
        if not self._is_fitted:
            raise RuntimeError("Must call fit() before transform()")
        
        df = df.copy()
        
        # Remove exact duplicates
        df = df.drop_duplicates()
        
        # Impute numeric missing values
        for col, fill_value in self._fill_values.items():
            if col in df.columns:
                df[col] = df[col].fillna(fill_value)
        
        # Impute categorical missing values
        cat_cols = df.select_dtypes(include=["object", "category"]).columns
        for col in cat_cols:
            df[col] = df[col].fillna(self.categorical_impute_value)
        
        # Handle outliers
        for col, (lower, upper) in self._outlier_bounds.items():
            if col in df.columns:
                if self.outlier_action == "cap":
                    df[col] = df[col].clip(lower=lower, upper=upper)
                elif self.outlier_action == "remove":
                    df = df[(df[col] >= lower) & (df[col] <= upper)]
        
        return df.reset_index(drop=True)
    
    def fit_transform(self, df: pd.DataFrame) -> pd.DataFrame:
        return self.fit(df).transform(df)


class FeatureEngineer:
    """Builds ML-ready features from cleaned e-commerce data"""
    
    def __init__(self):
        self._category_avg_price = None
        self._is_fitted = False
    
    def fit(self, df: pd.DataFrame) -> "FeatureEngineer":
        """Learn aggregation statistics from training data"""
        self._category_avg_price = df.groupby("category")["price"].mean().to_dict()
        self._global_avg_price = df["price"].mean()
        self._is_fitted = True
        return self
    
    def transform(self, df: pd.DataFrame) -> pd.DataFrame:
        """Engineer features"""
        if not self._is_fitted:
            raise RuntimeError("Must call fit() before transform()")
        
        df = df.copy()
        
        # Basic derived features
        df["total_value"] = df["price"] * df["quantity"]
        
        # Time-based features
        if "order_date" in df.columns:
            df["order_date"] = pd.to_datetime(df["order_date"])
            df["order_month"] = df["order_date"].dt.month
            df["order_day_of_week"] = df["order_date"].dt.dayofweek
            df["order_is_weekend"] = df["order_date"].dt.dayofweek >= 5
            df["order_hour"] = df["order_date"].dt.hour
        
        # Category-relative features (using fitted statistics)
        df["category_avg_price"] = df["category"].map(
            self._category_avg_price
        ).fillna(self._global_avg_price)
        df["price_vs_category_avg"] = df["price"] - df["category_avg_price"]
        df["price_ratio_to_category"] = df["price"] / df["category_avg_price"]
        
        # Binning
        df["price_tier"] = pd.cut(
            df["price"],
            bins=[0, 25, 75, 200, float("inf")],
            labels=["budget", "mid", "premium", "luxury"]
        )
        
        # Boolean flags
        df["is_bulk_order"] = df["quantity"] >= 3
        df["is_high_value"] = df["total_value"] > df["total_value"].quantile(0.8)
        
        # One-hot encode categoricals
        df = pd.get_dummies(df, columns=["region"], prefix="region")
        
        return df
    
    def fit_transform(self, df: pd.DataFrame) -> pd.DataFrame:
        return self.fit(df).transform(df)


class CustomerFeatureAggregator:
    """Builds customer-level features from order-level data"""
    
    @staticmethod
    def build(df: pd.DataFrame) -> pd.DataFrame:
        """Aggregate order-level data to customer-level features"""
        
        features = df.groupby("customer_id").agg(
            total_orders=("order_id", "count"),
            total_spent=("total_value", "sum"),
            avg_order_value=("total_value", "mean"),
            std_order_value=("total_value", "std"),
            max_order_value=("total_value", "max"),
            return_rate=("is_returned", "mean"),
            avg_rating=("rating", "mean"),
            num_categories=("category", "nunique"),
            first_order_date=("order_date", "min"),
            last_order_date=("order_date", "max"),
        ).reset_index()
        
        features["std_order_value"] = features["std_order_value"].fillna(0)
        features["avg_rating"] = features["avg_rating"].fillna(
            features["avg_rating"].median()
        )
        
        features["customer_tenure_days"] = (
            features["last_order_date"] - features["first_order_date"]
        ).dt.days
        
        features["orders_per_month"] = (
            features["total_orders"] /
            (features["customer_tenure_days"] / 30).clip(lower=1)
        )
        
        # Customer value segmentation using quantiles
        features["value_segment"] = pd.qcut(
            features["total_spent"],
            q=4,
            labels=["Low", "Medium", "High", "VIP"]
        )
        
        return features


# ── Main Pipeline ─────────────────────────────────────────────────────────────

def run_complete_pipeline(filepath: str) -> Dict[str, pd.DataFrame]:
    """Run the complete EDA-to-feature-engineering pipeline"""
    
    print("STEP 1: Loading data")
    df = pd.read_csv(filepath, parse_dates=["order_date"])
    print(f"  Loaded {len(df)} rows, {len(df.columns)} columns")
    
    print("\nSTEP 2: Data Quality Report (before cleaning)")
    quality_report = DataQualityReport(df)
    quality_report.print_report()
    
    print("\nSTEP 3: Train/test split (before fitting cleaners — avoid leakage)")
    df_shuffled = df.sample(frac=1, random_state=42).reset_index(drop=True)
    split_idx = int(len(df_shuffled) * 0.8)
    train_df = df_shuffled.iloc[:split_idx]
    test_df = df_shuffled.iloc[split_idx:]
    print(f"  Train: {len(train_df)}, Test: {len(test_df)}")
    
    print("\nSTEP 4: Cleaning data (fit on train, transform both)")
    cleaner = DataCleaner(
        numeric_impute_strategy="median",
        outlier_action="cap"
    )
    train_clean = cleaner.fit_transform(train_df)
    test_clean = cleaner.transform(test_df)
    print(f"  Train clean: {train_clean.shape}, Test clean: {test_clean.shape}")
    
    print("\nSTEP 5: Feature engineering (fit on train, transform both)")
    engineer = FeatureEngineer()
    train_features = engineer.fit_transform(train_clean)
    test_features = engineer.transform(test_clean)
    print(f"  Train features: {train_features.shape}")
    print(f"  Feature columns: {list(train_features.columns)}")
    
    print("\nSTEP 6: Customer-level aggregation")
    customer_features = CustomerFeatureAggregator.build(train_clean)
    print(f"  Customer features: {customer_features.shape}")
    print(customer_features.head())
    
    print("\nSTEP 7: Final data quality check")
    final_quality = DataQualityReport(train_features)
    final_report = final_quality.generate()
    print(f"  Missing values remaining: {len(final_report['missing'])}")
    print(f"  Memory: {final_report['memory_mb']} MB")
    
    return {
        "train_features": train_features,
        "test_features": test_features,
        "customer_features": customer_features
    }


if __name__ == "__main__":
    # Ensure sample data exists
    if not Path("ecommerce_orders.csv").exists():
        np.random.seed(42)
        n_rows = 1000
        categories = ["Electronics", "Clothing", "Books", "Home", "Sports", None]
        regions = ["North", "South", "East", "West"]
        
        sample_df = pd.DataFrame({
            "order_id": range(1, n_rows + 1),
            "customer_id": np.random.randint(1, 200, n_rows),
            "category": np.random.choice(categories, n_rows,
                                         p=[0.25,0.2,0.15,0.15,0.2,0.05]),
            "price": np.round(np.random.lognormal(3.5, 1.0, n_rows), 2),
            "quantity": np.random.randint(1, 6, n_rows),
            "region": np.random.choice(regions, n_rows),
            "order_date": pd.date_range("2025-01-01", periods=n_rows, freq="4h"),
            "rating": np.random.choice([1,2,3,4,5,np.nan], n_rows,
                                       p=[0.05,0.05,0.1,0.3,0.4,0.1]),
            "is_returned": np.random.choice([True, False], n_rows, p=[0.08, 0.92])
        })
        sample_df.to_csv("ecommerce_orders.csv", index=False)
    
    results = run_complete_pipeline("ecommerce_orders.csv")
    
    print("\n" + "=" * 60)
    print("  PIPELINE COMPLETE")
    print("=" * 60)
    for name, df in results.items():
        print(f"  {name}: {df.shape}")
```

### Chapter Summary

- Series are labeled 1D arrays; DataFrames are labeled 2D tables built from columns of Series, each with its own dtype

- DataFrames are column-oriented internally, making column operations fast and row-wise iteration slow

- Use loc for label-based selection (inclusive slicing) and iloc for position-based selection (exclusive slicing)

- Missing value strategies: dropna(), fillna() with constants/statistics, interpolate(), or group-based imputation

- groupby().agg() reduces groups to summary statistics; groupby().transform() broadcasts results back to original row shape

- merge() performs SQL-style joins on columns; join() merges on index; concat() stacks without key matching

- Always prefer vectorized operations over apply() — apply() is a last resort for logic that cannot be vectorized

- Use category dtype for low-cardinality string columns and smaller integer types to save substantial memory

- Time series: resample() changes frequency, rolling() computes moving statistics, shift()/diff() create lag features

- Always fit data cleaning and feature engineering parameters on training data only, then transform both train and test — never fit on test data

### Cheat Sheet

```py
import pandas as pd

# Reading
pd.read_csv(path, parse_dates=[...], dtype={...})
pd.read_parquet(path) / pd.read_json(path, lines=True)

# Selection
df["col"] / df[["col1","col2"]]
df.loc[rows, cols]      # label-based, inclusive
df.iloc[rows, cols]     # position-based, exclusive
df[df["col"] > x]       # boolean filter
df.query("col > x and other == 'val'")

# Missing data
df.isnull().sum()
df.dropna(subset=["col"])
df.fillna(value) / df.fillna(method="ffill")
df.groupby("cat")["col"].transform(lambda x: x.fillna(x.median()))

# Cleaning
df.drop_duplicates(subset=["col"])
df[col].clip(lower=, upper=)   # cap outliers
df[col].astype("category")     # memory savings

# Transform
df["new"] = df["a"] * df["b"]       # vectorized (fast)
df["new"] = df["a"].apply(fn)       # row-wise (slow)
pd.cut(df[col], bins=[...])         # equal-width bins
pd.qcut(df[col], q=4)               # equal-frequency bins
pd.get_dummies(df, columns=[...])   # one-hot encode

# GroupBy
df.groupby("cat")["col"].agg(["mean","sum"])
df.groupby("cat").agg(name=("col","mean"))
df.groupby("cat")["col"].transform("mean")  # broadcasts back

# Merge/Concat
pd.merge(df1, df2, on="key", how="left")
pd.concat([df1, df2], ignore_index=True)   # stack rows
pd.concat([df1, df2], axis=1)              # stack columns

# Time series
df.set_index("date")
df.resample("W").sum()
df["col"].rolling(7).mean()
df["col"].shift(1) / df["col"].diff()
```

### Revision Notes

- DataFrame = dict of Series sharing an index; column operations are fast, row iteration is slow

- loc = label-based + inclusive; iloc = position-based + exclusive (like Python slicing)

- agg() reduces to one row per group; transform() keeps original shape (broadcasts)

- merge() = SQL joins on columns; concat() = stacking with no key matching

- Vectorized ops >> apply() >> iterrows() in performance, always in that order

- category dtype dramatically reduces memory for repeated string values

- Fit cleaning/feature parameters on train only — apply (transform) to both train and test

- isnull()/notna() required for NaN checks — == np.nan never works

- df.loc[condition, "col"] = value is the correct way to modify filtered data, avoiding chained assignment warnings

### Further Reading

- Pandas Official Docs: https://pandas.pydata.org/docs/

- Pandas User Guide: https://pandas.pydata.org/docs/user_guide/index.html

- Effective Pandas (book) by Matt Harrison

- Real Python — Pandas: https://realpython.com/pandas-python-explore-dataset/

- Pandas Cheat Sheet: https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf

### Assignment

Build a Complete Customer Churn Feature Engineering Pipeline:

- Load a transactional dataset (customer_id, transaction_date, amount, category)

- Build a DataQualityReport class identifying all data issues

- Engineer RFM features: Recency (days since last transaction), Frequency (transaction count), Monetary (total spend)

- Create rolling window features: spend in last 30/60/90 days using groupby + time-based filtering

- Build a "churn label": customers with no transaction in the last 60 days relative to dataset end date

- Create a train_test_split_by_customer() function ensuring no customer appears in both sets (avoiding leakage)

- Build the complete pipeline as a class with fit()/transform() methods following the chapter's pattern

- Output a final ML-ready DataFrame with all engineered features and the churn label

