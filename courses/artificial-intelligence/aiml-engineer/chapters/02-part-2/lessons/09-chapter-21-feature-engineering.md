---
lesson_id: AIML-ENGINEER-CH02-L09
title: "Feature Engineering"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 75
order: 9
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-21-feature-engineering"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Feature Engineering

### Learning Objectives

By the end of this chapter you will be able to:

- Explain why feature engineering remains essential even in the deep learning era

- Apply appropriate missing value imputation strategies based on the missingness mechanism

- Encode categorical variables correctly for different model types and cardinalities

- Apply and choose between feature scaling techniques

- Create powerful derived features: polynomial, interaction, and domain-specific

- Apply systematic feature selection techniques

- Handle imbalanced datasets using resampling and algorithmic approaches

- Engineer time-based and text-based features

- Build production-grade, leakage-free feature engineering pipelines

### Introduction

If EDA is where you understand your data, feature engineering is where you reshape it into a form your model can actually learn from. A mediocre model with excellent features will consistently outperform an excellent model with poor features. This is not a controversial claim in industry — it's one of the most repeated truths in applied machine learning.

Feature engineering is also where the majority of ML engineering mistakes happen — particularly data leakage, where information from outside the training set (or from the future) sneaks into your features, producing models that look great in validation and fail completely in production. This chapter teaches you the techniques and, just as importantly, the discipline to avoid that trap.

### What is Feature Engineering and Why It Matters

```py
"""
FEATURE ENGINEERING is the process of using domain knowledge and data
transformation techniques to create input variables (features) that
make machine learning algorithms work better.

WHY IT STILL MATTERS IN THE DEEP LEARNING ERA:
- Deep learning can learn representations automatically from raw pixels,
  audio, or text — but for TABULAR data (the most common business ML
  problem), tree-based and linear models still frequently outperform
  deep learning, and these models depend heavily on well-engineered
  features
- Even in deep learning, feature engineering on the INPUT side
  (normalization, encoding, handling missing values) remains essential
- Domain knowledge encoded into features (e.g., "days since last
  purchase" for churn) is often more valuable than throwing raw data
  at a more complex model

THE GENERAL PRINCIPLE: a feature is good if it makes the relationship
between input and target EASIER for the model to learn — sometimes
this means making a non-linear relationship more linear, sometimes it
means encoding domain knowledge the model has no other way to discover.
"""

import pandas as pd
import numpy as np

# A simple illustration: the right feature makes ALL the difference
np.random.seed(42)
n = 500
angle = np.random.uniform(0, 2*np.pi, n)
radius = np.random.uniform(0.5, 1, n)
x1 = radius * np.cos(angle)
x2 = radius * np.sin(angle)
y = (radius > 0.75).astype(int)   # Target depends on distance from origin

# A linear model on (x1, x2) directly CANNOT separate these classes well
# But adding the engineered feature "distance from origin" makes it trivial
distance_from_origin = np.sqrt(x1**2 + x2**2)

print("Correlation of raw features with target:")
print(f"  x1: {np.corrcoef(x1, y)[0,1]:.4f}")
print(f"  x2: {np.corrcoef(x2, y)[0,1]:.4f}")
print(f"\nCorrelation of ENGINEERED feature with target:")
print(f"  distance_from_origin: {np.corrcoef(distance_from_origin, y)[0,1]:.4f}")
print("\n→ The raw coordinates have almost no linear relationship with the")
print("  target, but the simple engineered feature (radius) almost")
print("  perfectly separates the classes — domain understanding of the")
print("  problem geometry turned an impossible linear problem into a trivial one")
```

### Handling Missing Values (Imputation Strategies)

```py
"""
RECALL FROM CHAPTER 20: the missingness MECHANISM determines the
correct strategy.

MCAR (Missing Completely At Random): missingness has NO relationship
  to any variable, observed or unobserved. Simple imputation is safe.

MAR (Missing At Random): missingness relates to OTHER OBSERVED
  variables, but not to the missing value itself. Conditional/group-
  based imputation is appropriate.

MNAR (Missing Not At Random): missingness relates to the VALUE ITSELF
  that's missing (e.g., high earners are less likely to report income).
  This is the hardest case — naive imputation introduces systematic bias.
"""

import pandas as pd
import numpy as np
from sklearn.impute import SimpleImputer, KNNImputer, IterativeImputer
from sklearn.experimental import enable_iterative_imputer  # noqa

np.random.seed(42)

# Sample dataset with missing values
df = pd.DataFrame({
    "age": [25, 32, np.nan, 45, 29, np.nan, 38, 51, 27, np.nan],
    "income": [45000, 62000, 58000, np.nan, 41000, 39000, 71000, np.nan, 38000, 55000],
    "category": ["A", "B", "A", "B", np.nan, "A", "B", "A", np.nan, "B"],
    "tenure_years": [2, 5, 1, 8, 3, 1, 6, 9, 2, 4]
})
print(df)


# ── Strategy 1: Simple constant/statistic imputation ───────────────────────
imputer_mean = SimpleImputer(strategy="mean")
df["age_mean_imputed"] = imputer_mean.fit_transform(df[["age"]])

imputer_median = SimpleImputer(strategy="median")
df["income_median_imputed"] = imputer_median.fit_transform(df[["income"]])

imputer_mode = SimpleImputer(strategy="most_frequent")
df["category_mode_imputed"] = imputer_mode.fit_transform(df[["category"]]).flatten()

print("\nSimple imputation:")
print(df[["age", "age_mean_imputed", "income", "income_median_imputed",
         "category", "category_mode_imputed"]])

"""
WHEN TO USE: MCAR data, or when a quick reasonable default is acceptable.
Mean is sensible for symmetric distributions; median for skewed ones
(recall Chapter 17 — median is robust to outliers); mode for categoricals.
"""

# ── Strategy 2: Group-based (conditional) imputation ────────────────────────
"""
If missingness is MAR — related to OTHER observed variables — fill
based on the relevant SUBGROUP rather than the global statistic.
"""

df_grouped_example = pd.DataFrame({
    "department": ["Eng","Eng","Eng","Sales","Sales","Sales","HR","HR"],
    "salary": [95000, 88000, np.nan, 62000, np.nan, 58000, 51000, np.nan]
})

# Group-based imputation: fill with the MEDIAN salary of the SAME department
df_grouped_example["salary_imputed"] = df_grouped_example.groupby(
    "department"
)["salary"].transform(lambda x: x.fillna(x.median()))

print("\nGroup-based imputation:")
print(df_grouped_example)
print("\n→ Filling with department-specific medians is far more accurate")
print("  than filling all missing salaries with one GLOBAL median across")
print("  every department, since salary clearly varies systematically by department")


# ── Strategy 3: KNN Imputation ───────────────────────────────────────────────
"""
Fills missing values using the average (or weighted average) of the
K most SIMILAR rows (based on other features). Captures multivariate
relationships that simple/group imputation miss, at higher
computational cost.
"""
numeric_df = pd.DataFrame({
    "age": [25, 32, np.nan, 45, 29, 38, 51, 27],
    "income": [45000, 62000, 58000, np.nan, 41000, 71000, 95000, 38000],
    "tenure": [2, 5, 1, 8, 3, 6, 9, 2]
})

knn_imputer = KNNImputer(n_neighbors=3)
knn_imputed = knn_imputer.fit_transform(numeric_df)
print(f"\nKNN imputed values:\n{pd.DataFrame(knn_imputed, columns=numeric_df.columns).round(1)}")


# ── Strategy 4: Iterative (Model-Based) Imputation ──────────────────────────
"""
Treats each feature with missing values as a regression target,
predicted from all OTHER features, iterating until convergence
(similar in spirit to MICE — Multiple Imputation by Chained Equations).
The most sophisticated standard approach, capturing complex
multivariate relationships.
"""
iterative_imputer = IterativeImputer(random_state=42, max_iter=10)
iterative_imputed = iterative_imputer.fit_transform(numeric_df)
print(f"\nIterative imputed values:\n"
      f"{pd.DataFrame(iterative_imputed, columns=numeric_df.columns).round(1)}")


# ── Strategy 5: Treating "missingness" itself as a feature ─────────────────
"""
For MNAR data, sometimes the BEST strategy is to add a binary
indicator flag for "was this value missing" alongside an imputed
value — the missingness pattern itself can carry predictive signal.
"""
df_with_flag = pd.DataFrame({"income": [45000, np.nan, 58000, np.nan, 41000]})
df_with_flag["income_was_missing"] = df_with_flag["income"].isnull().astype(int)
df_with_flag["income_filled"] = df_with_flag["income"].fillna(df_with_flag["income"].median())
print(f"\nMissingness-as-feature pattern:\n{df_with_flag}")


# ── CRITICAL: Fit imputers on TRAINING data only ────────────────────────────
"""
THE MOST IMPORTANT RULE IN THIS ENTIRE CHAPTER: any imputation
statistic (mean, median, KNN model, iterative model) MUST be fit
ONLY on the training set, then APPLIED (not refit) to the validation
and test sets. Fitting on the full dataset before splitting leaks
information from validation/test into training statistics — a subtle
but serious and extremely common form of data leakage.
"""

from sklearn.model_selection import train_test_split

X = numeric_df.copy()
X_train, X_test = train_test_split(X, test_size=0.3, random_state=42)

imputer = SimpleImputer(strategy="median")
imputer.fit(X_train)              # Learn statistics from TRAIN only

X_train_imputed = imputer.transform(X_train)    # Apply to train
X_test_imputed = imputer.transform(X_test)       # Apply (NOT refit) to test

print("\n✓ Correct pattern: imputer.fit(X_train) then .transform() on both")
print("✗ WRONG pattern: imputer.fit_transform(X) on the full dataset before splitting")
```

### Encoding Categorical Variables

```py
from sklearn.preprocessing import (
    LabelEncoder, OneHotEncoder, OrdinalEncoder
)

# ── One-Hot Encoding ─────────────────────────────────────────────────────────
"""
Creates a binary column for each category. Use for NOMINAL categories
(no inherent order) with LOW-to-MODERATE cardinality. Standard choice
for linear models, since it makes no false assumption about ordering.
"""

df_cat = pd.DataFrame({
    "color": ["red", "blue", "green", "red", "blue"],
    "size": ["S", "M", "L", "M", "S"]
})

onehot = OneHotEncoder(sparse_output=False, drop="first")  # drop="first" avoids
                                                              # the dummy variable trap
encoded = onehot.fit_transform(df_cat[["color"]])
encoded_df = pd.DataFrame(encoded, columns=onehot.get_feature_names_out(["color"]))
print("One-hot encoded (color):")
print(encoded_df)

# Pandas equivalent, often more convenient in practice
pd_onehot = pd.get_dummies(df_cat, columns=["color"], drop_first=True)
print(f"\nPandas get_dummies equivalent:\n{pd_onehot}")

"""
WHY drop_first=True MATTERS: without dropping one category, the
one-hot columns are perfectly collinear (they always sum to 1) —
this causes the "dummy variable trap," creating instability in
linear models due to perfect multicollinearity. Tree-based models
are unaffected by this and dropping isn't strictly necessary for them,
but it's good practice regardless.
"""

# ── Ordinal Encoding ─────────────────────────────────────────────────────────
"""
Maps categories to integers reflecting a MEANINGFUL ORDER. Use ONLY
when categories have a genuine ordinal relationship — using this on
nominal data (like colors) would falsely imply an order, misleading
models that use the numeric value directly (like linear models;
tree-based models are more robust to this but still not ideal).
"""

size_order = [["S", "M", "L"]]    # Explicit order: S < M < L
ordinal_encoder = OrdinalEncoder(categories=size_order)
df_cat["size_encoded"] = ordinal_encoder.fit_transform(df_cat[["size"]])
print(f"\nOrdinal encoded (size, with explicit order):\n{df_cat[['size','size_encoded']]}")


# ── Label Encoding ───────────────────────────────────────────────────────────
"""
Similar to ordinal encoding but WITHOUT specifying a meaningful order —
just assigns arbitrary integers. SAFE for tree-based models (which can
split on any threshold regardless of "order") but RISKY for linear
models, which would treat the resulting integers as having a genuine
numeric/ordinal relationship that doesn't exist.

PRIMARY LEGITIMATE USE: encoding the TARGET variable for classification
(scikit-learn requires integer labels internally for many classifiers).
"""

label_encoder = LabelEncoder()
df_cat["color_label"] = label_encoder.fit_transform(df_cat["color"])
print(f"\nLabel encoded (color — use with caution for FEATURES):\n"
      f"{df_cat[['color','color_label']]}")
print(f"Classes: {label_encoder.classes_}")


# ── Target Encoding (Mean Encoding) ─────────────────────────────────────────
"""
Replaces each category with the MEAN of the target variable for that
category. Extremely powerful for HIGH-CARDINALITY categoricals (e.g.,
zip codes, product IDs) where one-hot encoding would create thousands
of sparse columns.

CRITICAL RISK: severe data leakage if not done carefully — using the
target to encode a feature, then training on that same data, can leak
target information directly into the feature. MUST use proper
cross-validation/out-of-fold encoding or smoothing to avoid this.
"""

df_target_enc = pd.DataFrame({
    "city": ["NYC","NYC","LA","LA","LA","Chicago","Chicago","NYC"],
    "purchased": [1, 0, 1, 1, 0, 0, 1, 1]
})

# NAIVE (LEAKY) approach — DO NOT use this in practice
naive_target_means = df_target_enc.groupby("city")["purchased"].mean()
df_target_enc["city_encoded_naive"] = df_target_enc["city"].map(naive_target_means)
print(f"\nNaive (leaky) target encoding:\n{df_target_enc}")
print("⚠ This uses each row's OWN target value to help compute its own")
print("  encoded feature — information leakage from target into feature")


def kfold_target_encoding(df, cat_col, target_col, n_folds=5, smoothing=10, seed=42):
    """
    Proper out-of-fold target encoding — prevents leakage by ensuring
    each row's encoded value is computed using ONLY OTHER rows (never
    including the row's own target value).
    """
    from sklearn.model_selection import KFold
    
    df = df.copy()
    global_mean = df[target_col].mean()
    encoded_col = np.zeros(len(df))
    
    kf = KFold(n_splits=n_folds, shuffle=True, random_state=seed)
    
    for train_idx, val_idx in kf.split(df):
        train_fold = df.iloc[train_idx]
        
        # Compute category means using ONLY the training fold
        category_stats = train_fold.groupby(cat_col)[target_col].agg(["mean", "count"])
        
        # Smoothing: blend category mean with global mean, weighted by count
        # (prevents overfitting to categories with very few samples)
        smoothed_means = (
            (category_stats["mean"] * category_stats["count"] + global_mean * smoothing) /
            (category_stats["count"] + smoothing)
        )
        
        # Apply to the VALIDATION fold only (rows never seen in computing the stats)
        val_categories = df.iloc[val_idx][cat_col]
        encoded_col[val_idx] = val_categories.map(smoothed_means).fillna(global_mean)
    
    return encoded_col

df_target_enc["city_encoded_proper"] = kfold_target_encoding(
    df_target_enc, "city", "purchased"
)
print(f"\nProper out-of-fold target encoding:\n{df_target_enc}")
print("→ Note how the proper encoding differs from the naive version —")
print("  each row's encoded value never used its own target label")


# ── Frequency / Count Encoding ───────────────────────────────────────────────
"""
Simple and leakage-safe: replace each category with how often it
appears in the dataset. Useful signal for high-cardinality categoricals
when category FREQUENCY itself is informative (e.g., rare product
categories might behave differently than common ones).
"""
df_freq = pd.DataFrame({"product_id": ["P1","P2","P1","P3","P1","P2"]})
freq_map = df_freq["product_id"].value_counts()
df_freq["product_freq_encoded"] = df_freq["product_id"].map(freq_map)
print(f"\nFrequency encoding:\n{df_freq}")


# ── Binary Encoding (for very high cardinality) ─────────────────────────────
"""
Represents each category as a binary code across log2(n_categories)
columns — far more compact than one-hot for very high cardinality,
at the cost of some information loss compared to one-hot.
Available via the category_encoders library.
"""
print("\n# Binary encoding example (requires: pip install category_encoders)")
print("# import category_encoders as ce")
print("# encoder = ce.BinaryEncoder(cols=['high_cardinality_col'])")
print("# encoded_df = encoder.fit_transform(df)")
```

### Choosing an Encoding Strategy

"""
DECISION GUIDE:

Cardinality        Variable Type    Model Type        Recommended Encoding
─────────────────────────────────────────────────────────────────────────
Low (<10)           Nominal          Any               One-hot encoding
Low (<10)           Ordinal          Any               Ordinal encoding
Medium (10-50)      Nominal          Linear models      One-hot (consider
                                                          dimensionality)
Medium (10-50)      Nominal          Tree-based         Label/ordinal
                                                          encoding is fine
High (50+)          Nominal          Any               Target encoding
                                                          (with proper CV),
                                                          frequency encoding,
                                                          or embeddings (DL)
Very High (1000s+)  Nominal          Deep Learning      Learned embeddings
                                                          (like NLP word
                                                          embeddings)
"""

### Feature Scaling

```py
from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler

"""
WHY SCALING MATTERS:
- Algorithms using DISTANCE (KNN, K-Means, SVM) or GRADIENT DESCENT
  (linear/logistic regression, neural networks) are sensitive to
  feature SCALE — a feature ranging [0, 1000000] will dominate a
  feature ranging [0, 1] in distance calculations or gradient
  magnitudes, regardless of actual predictive importance
- Tree-based models (Random Forest, XGBoost) are SCALE-INVARIANT —
  they split on thresholds, unaffected by monotonic rescaling — so
  scaling is OPTIONAL for them (though harmless)
"""

data = pd.DataFrame({
    "age": [25, 45, 35, 50, 23],
    "income": [45000, 120000, 75000, 95000, 38000]
})

# ── StandardScaler: zero mean, unit variance ────────────────────────────────
"""
x_scaled = (x - mean) / std

Best for: data that is roughly normally distributed, or for algorithms
that assume zero-centered data (PCA, linear/logistic regression with
regularization, neural networks). Does NOT bound values to a fixed range.
"""
standard_scaler = StandardScaler()
standard_scaled = standard_scaler.fit_transform(data)
print("StandardScaler result:")
print(pd.DataFrame(standard_scaled, columns=data.columns).round(3))

# ── MinMaxScaler: bounded to [0, 1] ──────────────────────────────────────────
"""
x_scaled = (x - min) / (max - min)

Best for: algorithms that need bounded input (some neural network
architectures, image pixel values), or when you want an interpretable
[0,1] range. SENSITIVE TO OUTLIERS — a single extreme value compresses
all other values into a tiny sub-range.
"""
minmax_scaler = MinMaxScaler()
minmax_scaled = minmax_scaler.fit_transform(data)
print("\nMinMaxScaler result:")
print(pd.DataFrame(minmax_scaled, columns=data.columns).round(3))

# ── RobustScaler: uses median and IQR ────────────────────────────────────────
"""
x_scaled = (x - median) / IQR

Best for: data WITH OUTLIERS — uses median/IQR (robust statistics from
Chapter 17) instead of mean/std, so extreme values don't distort the
scaling of the rest of the data.
"""
data_with_outlier = pd.concat([data, pd.DataFrame({"age": [95], "income": [2000000]})],
                               ignore_index=True)

robust_scaler = RobustScaler()
robust_scaled = robust_scaler.fit_transform(data_with_outlier)
standard_scaled_outlier = StandardScaler().fit_transform(data_with_outlier)

print("\nWith an outlier present — comparing StandardScaler vs RobustScaler:")
print("StandardScaler (sensitive to the outlier):")
print(pd.DataFrame(standard_scaled_outlier, columns=data.columns).round(3))
print("\nRobustScaler (resistant to the outlier):")
print(pd.DataFrame(robust_scaled, columns=data.columns).round(3))
print("\n→ Notice how the non-outlier rows retain more reasonable, spread-out")
print("  values under RobustScaler, while StandardScaler compresses them")
print("  toward similar small values because the outlier dominates the")
print("  computed mean and standard deviation")


# ── CRITICAL: fit scalers on training data only (same leakage rule as imputation) ──
X_train, X_test = train_test_split(data, test_size=0.3, random_state=42)

scaler = StandardScaler()
scaler.fit(X_train)                          # Learn mean/std from TRAIN only
X_train_scaled = scaler.transform(X_train)
X_test_scaled = scaler.transform(X_test)      # Apply (don't refit) to test

print("\n✓ scaler.fit(X_train) → scaler.transform(X_train) and X_test")
print("✗ NEVER scaler.fit_transform(full_dataset) before splitting")
```

### Feature Creation

### Polynomial and Interaction Features

```py
from sklearn.preprocessing import PolynomialFeatures

"""
POLYNOMIAL FEATURES let LINEAR models capture NON-LINEAR relationships
by explicitly creating x², x³, etc. as new input features — the model
itself remains linear in its PARAMETERS, but the relationship to the
ORIGINAL features becomes non-linear.

INTERACTION FEATURES (x1 * x2) let models capture COMBINED effects
that aren't simply additive — e.g., the effect of "marketing spend" on
sales might depend on "season," and an interaction term lets a linear
model represent that dependency explicitly.
"""

X_simple = pd.DataFrame({"x1": [1, 2, 3, 4], "x2": [2, 1, 4, 3]})

poly = PolynomialFeatures(degree=2, include_bias=False)
X_poly = poly.fit_transform(X_simple)
poly_feature_names = poly.get_feature_names_out(X_simple.columns)

print("Original features:")
print(X_simple)
print(f"\nPolynomial features (degree=2): {poly_feature_names}")
print(pd.DataFrame(X_poly, columns=poly_feature_names))
print("\n→ Note the new x1², x1*x2 (interaction), and x2² columns created")

# Manual interaction feature — often clearer and more controllable than
# the full PolynomialFeatures expansion, especially with domain knowledge
# about WHICH interactions are likely to matter
df_marketing = pd.DataFrame({
    "tv_spend": [100, 200, 150, 80],
    "is_holiday_season": [0, 1, 0, 1]
})
df_marketing["tv_spend_x_holiday"] = (
    df_marketing["tv_spend"] * df_marketing["is_holiday_season"]
)
print(f"\nManual, domain-informed interaction feature:\n{df_marketing}")
```

### Domain-Specific Feature Creation

```py
"""
THE MOST VALUABLE FEATURES often come from domain knowledge, not generic
automated transformations. Some universally useful patterns:
"""

# ── Ratio features ───────────────────────────────────────────────────────────
df_finance = pd.DataFrame({
    "debt": [50000, 120000, 30000],
    "income": [60000, 95000, 45000],
    "assets": [200000, 150000, 80000]
})
df_finance["debt_to_income_ratio"] = df_finance["debt"] / df_finance["income"]
df_finance["debt_to_asset_ratio"] = df_finance["debt"] / df_finance["assets"]
print("Ratio features (common in credit risk modeling):")
print(df_finance)

# ── Difference / delta features ──────────────────────────────────────────────
df_sales = pd.DataFrame({
    "this_month_sales": [12000, 8500, 15000],
    "last_month_sales": [10000, 9000, 13500]
})
df_sales["sales_change"] = df_sales["this_month_sales"] - df_sales["last_month_sales"]
df_sales["sales_change_pct"] = (
    (df_sales["this_month_sales"] - df_sales["last_month_sales"]) /
    df_sales["last_month_sales"]
)
print(f"\nDelta/change features:\n{df_sales}")

# ── Aggregation features (group statistics, time-window summaries) ──────────
df_transactions = pd.DataFrame({
    "customer_id": [1,1,1,2,2,3,3,3,3],
    "amount": [50, 120, 80, 200, 150, 30, 45, 60, 90]
})
customer_features = df_transactions.groupby("customer_id")["amount"].agg(
    total_spent="sum", avg_transaction="mean",
    transaction_count="count", max_transaction="max",
    spend_volatility="std"
).reset_index()
print(f"\nAggregated customer-level features:\n{customer_features}")

# ── Binning continuous variables into meaningful categories ─────────────────
df_age = pd.DataFrame({"age": [5, 17, 25, 45, 67, 80]})
df_age["age_group"] = pd.cut(
    df_age["age"],
    bins=[0, 12, 18, 35, 60, 120],
    labels=["Child", "Teen", "Young Adult", "Adult", "Senior"]
)
print(f"\nDomain-informed binning:\n{df_age}")

print("\n→ KEY TAKEAWAY: while automated feature engineering tools exist,")
print("  the highest-value features almost always come from understanding")
print("  WHAT MATTERS in the specific business/scientific domain — ratios,")
print("  rates of change, and meaningful groupings that encode expert")
print("  knowledge no generic algorithm would discover on its own")
```

### Feature Selection Techniques

```py
"""
FEATURE SELECTION reduces the feature set to the most useful subset —
improving model interpretability, training speed, and sometimes
generalization (by removing noisy or redundant features).

THREE BROAD CATEGORIES:
1. FILTER methods: select features based on statistical properties,
   independent of any specific model (fast, but ignores feature
   interactions)
2. WRAPPER methods: use a model's performance to evaluate feature
   subsets (more accurate, but computationally expensive)
3. EMBEDDED methods: feature selection happens AS PART OF model
   training (e.g., L1 regularization's sparsity, tree-based feature
   importance)
"""

from sklearn.feature_selection import (
    SelectKBest, f_classif, mutual_info_classif,
    RFE, SelectFromModel
)
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier

np.random.seed(42)
n_samples, n_features = 300, 15
X_select = np.random.randn(n_samples, n_features)
# Only features 0, 1, 2 are actually predictive; rest are noise
true_signal = 3*X_select[:,0] - 2*X_select[:,1] + 1.5*X_select[:,2]
y_select = (true_signal + np.random.normal(0, 0.5, n_samples) > 0).astype(int)

feature_names = [f"feature_{i}" for i in range(n_features)]
X_select_df = pd.DataFrame(X_select, columns=feature_names)


# ── Filter Method: Univariate statistical tests ─────────────────────────────
selector_f = SelectKBest(score_func=f_classif, k=5)
selector_f.fit(X_select_df, y_select)
f_scores = pd.Series(selector_f.scores_, index=feature_names).sort_values(ascending=False)
print("ANOVA F-test feature scores (top 5 selected):")
print(f_scores.head(8))

# Mutual information — captures non-linear relationships, unlike F-test
selector_mi = SelectKBest(score_func=mutual_info_classif, k=5)
selector_mi.fit(X_select_df, y_select)
mi_scores = pd.Series(selector_mi.scores_, index=feature_names).sort_values(ascending=False)
print(f"\nMutual information scores (top 5 selected):")
print(mi_scores.head(8))


# ── Wrapper Method: Recursive Feature Elimination (RFE) ────────────────────
"""
Iteratively trains a model, removes the LEAST important feature(s),
and repeats — directly optimizing for the chosen model's performance.
More computationally expensive but accounts for feature interactions
that filter methods miss.
"""
rfe_model = LogisticRegression(max_iter=1000)
rfe_selector = RFE(estimator=rfe_model, n_features_to_select=5)
rfe_selector.fit(X_select_df, y_select)

selected_by_rfe = X_select_df.columns[rfe_selector.support_].tolist()
print(f"\nRFE selected features: {selected_by_rfe}")
print(f"Feature ranking (1=selected): {dict(zip(feature_names, rfe_selector.ranking_))}")


# ── Embedded Method: Tree-based feature importance ──────────────────────────
rf_model = RandomForestClassifier(n_estimators=100, random_state=42)
rf_model.fit(X_select_df, y_select)

importance_df = pd.DataFrame({
    "feature": feature_names,
    "importance": rf_model.feature_importances_
}).sort_values("importance", ascending=False)
print(f"\nRandom Forest feature importances:\n{importance_df}")

# Embedded Method: L1-based selection (via SelectFromModel)
from sklearn.linear_model import LogisticRegression
l1_model = LogisticRegression(penalty="l1", solver="liblinear", C=0.5)
l1_selector = SelectFromModel(l1_model)
l1_selector.fit(X_select_df, y_select)
selected_by_l1 = X_select_df.columns[l1_selector.get_support()].tolist()
print(f"\nL1 (Lasso-logistic) selected features: {selected_by_l1}")

print("\n→ All three approaches independently converge on roughly the")
print("  SAME top features (0, 1, 2) — exactly the ones we built into")
print("  the true signal, with the rest correctly identified as noise")
```

### Removing Redundant Features (Multicollinearity)

```py
"""
HIGHLY CORRELATED features provide largely REDUNDANT information and
can destabilize linear models (recall Chapter 15's discussion of
singular/near-singular X^T X matrices). A common practical approach:
identify and drop one of each highly correlated pair.
"""

def remove_correlated_features(df: pd.DataFrame, threshold: float = 0.9) -> list:
    """Identify features to drop due to high pairwise correlation"""
    corr_matrix = df.corr().abs()
    upper_triangle = corr_matrix.where(
        np.triu(np.ones(corr_matrix.shape), k=1).astype(bool)
    )
    
    to_drop = [
        column for column in upper_triangle.columns
        if any(upper_triangle[column] > threshold)
    ]
    return to_drop

# Demonstrate with engineered, intentionally redundant features
df_redundant = pd.DataFrame({
    "height_cm": [170, 180, 165, 175, 190],
    "height_inches": [66.9, 70.9, 65.0, 68.9, 74.8],   # Same info, different units
    "weight_kg": [70, 85, 60, 75, 95],
    "age": [25, 35, 28, 40, 30]
})

to_drop = remove_correlated_features(df_redundant, threshold=0.95)
print(f"Features flagged for removal (correlation > 0.95): {to_drop}")
print(f"\nCorrelation matrix:\n{df_redundant.corr().round(3)}")
```

### Handling Imbalanced Datasets

```py
"""
RECALL FROM CHAPTER 16: rare classes create the "base rate fallacy"
challenge — accuracy becomes a misleading metric, and models can
achieve high accuracy by simply always predicting the majority class.

THREE BROAD STRATEGIES:
1. RESAMPLING the data (oversample minority, undersample majority)
2. ALGORITHMIC adjustments (class weights, threshold tuning)
3. Better EVALUATION metrics (precision/recall/F1/AUC instead of accuracy)
"""

from collections import Counter

np.random.seed(42)
n_majority, n_minority = 950, 50
X_imbalanced = np.vstack([
    np.random.normal(0, 1, (n_majority, 2)),
    np.random.normal(3, 1, (n_minority, 2))
])
y_imbalanced = np.array([0]*n_majority + [1]*n_minority)

print(f"Original class distribution: {Counter(y_imbalanced)}")


# ── Random Oversampling ──────────────────────────────────────────────────────
"""
Duplicate minority class samples until classes are balanced.
SIMPLE but risks overfitting to the (duplicated) minority examples.
"""
def random_oversample(X, y, random_state=42):
    rng = np.random.default_rng(random_state)
    classes, counts = np.unique(y, return_counts=True)
    max_count = counts.max()
    
    X_resampled, y_resampled = [X], [y]
    
    for cls in classes:
        cls_count = (y == cls).sum()
        n_to_add = max_count - cls_count
        if n_to_add > 0:
            cls_indices = np.where(y == cls)[0]
            sampled_indices = rng.choice(cls_indices, size=n_to_add, replace=True)
            X_resampled.append(X[sampled_indices])
            y_resampled.append(y[sampled_indices])
    
    return np.vstack(X_resampled), np.concatenate(y_resampled)

X_over, y_over = random_oversample(X_imbalanced, y_imbalanced)
print(f"After random oversampling: {Counter(y_over)}")


# ── Random Undersampling ─────────────────────────────────────────────────────
"""
Remove majority class samples until classes are balanced. SIMPLE but
DISCARDS potentially useful majority class information, especially
costly with already-limited data.
"""
def random_undersample(X, y, random_state=42):
    rng = np.random.default_rng(random_state)
    classes, counts = np.unique(y, return_counts=True)
    min_count = counts.min()
    
    X_resampled, y_resampled = [], []
    
    for cls in classes:
        cls_indices = np.where(y == cls)[0]
        sampled_indices = rng.choice(cls_indices, size=min_count, replace=False)
        X_resampled.append(X[sampled_indices])
        y_resampled.append(y[sampled_indices])
    
    return np.vstack(X_resampled), np.concatenate(y_resampled)

X_under, y_under = random_undersample(X_imbalanced, y_imbalanced)
print(f"After random undersampling: {Counter(y_under)}")


# ── SMOTE (Synthetic Minority Oversampling Technique) ───────────────────────
"""
Instead of DUPLICATING minority samples, SMOTE creates NEW synthetic
samples by interpolating between existing minority class samples and
their nearest minority-class neighbors. This produces more diverse
synthetic examples than simple duplication, reducing overfitting risk.

UPDATE RULE: for a minority sample x and one of its k nearest minority
neighbors x_neighbor:
    x_synthetic = x + λ * (x_neighbor - x)     where λ ~ Uniform(0,1)
"""

def smote_oversample(X_minority, n_synthetic, k_neighbors=5, random_state=42):
    """Simplified SMOTE implementation from scratch"""
    from sklearn.neighbors import NearestNeighbors
    
    rng = np.random.default_rng(random_state)
    nn = NearestNeighbors(n_neighbors=k_neighbors+1).fit(X_minority)
    
    synthetic_samples = []
    for _ in range(n_synthetic):
        idx = rng.integers(0, len(X_minority))
        sample = X_minority[idx]
        
        _, neighbor_indices = nn.kneighbors([sample])
        neighbor_indices = neighbor_indices[0][1:]   # Exclude the point itself
        
        neighbor_idx = rng.choice(neighbor_indices)
        neighbor = X_minority[neighbor_idx]
        
        lam = rng.uniform(0, 1)
        synthetic = sample + lam * (neighbor - sample)
        synthetic_samples.append(synthetic)
    
    return np.array(synthetic_samples)

X_minority_class = X_imbalanced[y_imbalanced == 1]
n_needed = n_majority - n_minority
synthetic_samples = smote_oversample(X_minority_class, n_needed, k_neighbors=5)

X_smote = np.vstack([X_imbalanced, synthetic_samples])
y_smote = np.concatenate([y_imbalanced, np.ones(n_needed)])
print(f"After SMOTE: {Counter(y_smote)}")

# Visualize the difference between oversampling strategies
import matplotlib.pyplot as plt

fig, axes = plt.subplots(1, 3, figsize=(16, 5))

axes[0].scatter(X_imbalanced[y_imbalanced==0,0], X_imbalanced[y_imbalanced==0,1],
               alpha=0.4, s=15, label="Majority")
axes[0].scatter(X_imbalanced[y_imbalanced==1,0], X_imbalanced[y_imbalanced==1,1],
               alpha=0.7, s=15, color="red", label="Minority")
axes[0].set_title(f"Original (imbalanced)\n{Counter(y_imbalanced)}")
axes[0].legend()

axes[1].scatter(X_over[y_over==0,0], X_over[y_over==0,1], alpha=0.3, s=15, label="Majority")
axes[1].scatter(X_over[y_over==1,0], X_over[y_over==1,1], alpha=0.3, s=15, color="red", label="Minority (duplicated)")
axes[1].set_title(f"Random oversampling\n(duplicates exactly overlap)")
axes[1].legend()

axes[2].scatter(X_smote[y_smote==0,0], X_smote[y_smote==0,1], alpha=0.3, s=15, label="Majority")
axes[2].scatter(X_smote[y_smote==1,0], X_smote[y_smote==1,1], alpha=0.5, s=15, color="red", label="Minority (SMOTE)")
axes[2].set_title("SMOTE\n(synthetic samples fill the minority region)")
axes[2].legend()

plt.tight_layout()
plt.savefig("imbalance_strategies.png", dpi=150)
plt.show()

print("\n→ SMOTE generates DIVERSE synthetic points within the minority")
print("  class's feature space, rather than placing many duplicate")
print("  points exactly on top of existing samples")


# ── Algorithmic approach: class weights (often simpler, equally effective) ──
"""
Many scikit-learn classifiers accept a class_weight parameter that
penalizes misclassifying the MINORITY class more heavily during
training — no resampling required, often the simplest first thing to try.
"""
from sklearn.linear_model import LogisticRegression

model_weighted = LogisticRegression(class_weight="balanced")
model_weighted.fit(X_imbalanced, y_imbalanced)
print(f"\nclass_weight='balanced' automatically computes weights inversely")
print(f"proportional to class frequency — no manual resampling needed")

# CRITICAL: only resample TRAINING data — never resample validation/test sets,
# which must reflect the TRUE real-world class distribution for honest evaluation
print("\n⚠ CRITICAL RULE: apply SMOTE/oversampling/undersampling ONLY to")
print("  the training set, AFTER train/test split. Validation and test")
print("  sets must retain the original, real-world class distribution.")
```

### Time-Based Features

```py
"""
Time-based features are among the highest-value engineered features
for many business problems (sales forecasting, churn, fraud detection).
"""

df_time = pd.DataFrame({
    "transaction_time": pd.to_datetime([
        "2026-01-15 09:23:00", "2026-03-22 14:55:00",
        "2026-06-10 23:10:00", "2026-12-25 11:00:00"
    ]),
    "signup_date": pd.to_datetime([
        "2024-05-01", "2025-11-15", "2023-08-20", "2026-01-01"
    ])
})

# ── Component extraction ──────────────────────────────────────────────────
df_time["hour"] = df_time["transaction_time"].dt.hour
df_time["day_of_week"] = df_time["transaction_time"].dt.dayofweek
df_time["month"] = df_time["transaction_time"].dt.month
df_time["is_weekend"] = df_time["day_of_week"] >= 5
df_time["is_night"] = (df_time["hour"] >= 22) | (df_time["hour"] <= 5)
df_time["quarter"] = df_time["transaction_time"].dt.quarter

# ── Cyclical encoding (CRITICAL for hour/day/month) ──────────────────────
"""
A naive numeric encoding of "hour" (0-23) makes hour 23 and hour 0
appear MAXIMALLY DIFFERENT (23 vs 0) to a model, when in reality
they're adjacent (11pm and midnight are one hour apart). CYCLICAL
ENCODING using sine/cosine transforms preserves this circular adjacency.
"""
df_time["hour_sin"] = np.sin(2 * np.pi * df_time["hour"] / 24)
df_time["hour_cos"] = np.cos(2 * np.pi * df_time["hour"] / 24)

print("Cyclical encoding preserves adjacency (hour 23 and hour 0 are close):")
for h in [0, 1, 22, 23]:
    s, c = np.sin(2*np.pi*h/24), np.cos(2*np.pi*h/24)
    print(f"  hour={h:2d}: sin={s:.3f}, cos={c:.3f}")
print("→ hour=23 and hour=0 have very similar (sin,cos) coordinates,")
print("  correctly reflecting their true closeness, unlike raw integers")

# ── Duration / elapsed time features ────────────────────────────────────
df_time["account_age_days"] = (
    df_time["transaction_time"] - df_time["signup_date"]
).dt.days
df_time["account_age_years"] = df_time["account_age_days"] / 365.25

print(f"\nFull time feature set:\n{df_time[['hour','day_of_week','is_weekend','is_night','account_age_days']]}")

# ── Time since last event (common in churn/engagement modeling) ─────────
df_events = pd.DataFrame({
    "customer_id": [1,1,1,2,2,3],
    "event_date": pd.to_datetime([
        "2026-01-01","2026-02-15","2026-03-01",
        "2026-01-10","2026-01-12",
        "2026-02-20"
    ])
}).sort_values(["customer_id", "event_date"])

df_events["days_since_last_event"] = df_events.groupby("customer_id")["event_date"].diff().dt.days
print(f"\nTime-since-last-event feature:\n{df_events}")
```

### Text Features as Numerical Features

```py
"""
Even before full NLP pipelines (Part 10), basic text-derived numeric
features are often surprisingly predictive and cheap to compute.
"""

df_text = pd.DataFrame({
    "review": [
        "This product is absolutely AMAZING!!! Best purchase ever.",
        "terrible quality. waste of money.",
        "It's okay, nothing special but does the job.",
        "WORST EXPERIENCE EVER!!! DO NOT BUY THIS GARBAGE!!!"
    ]
})

df_text["char_count"] = df_text["review"].str.len()
df_text["word_count"] = df_text["review"].str.split().str.len()
df_text["avg_word_length"] = df_text["char_count"] / df_text["word_count"]
df_text["exclamation_count"] = df_text["review"].str.count("!")
df_text["uppercase_ratio"] = df_text["review"].apply(
    lambda x: sum(1 for c in x if c.isupper()) / max(len(x), 1)
)
df_text["question_count"] = df_text["review"].str.count(r"\?")

print(df_text[["char_count", "word_count", "exclamation_count", "uppercase_ratio"]])
print("\n→ Notice: extreme exclamation_count and uppercase_ratio correlate")
print("  with both very positive AND very negative reviews (intensity of")
print("  emotion), while moderate reviews show neither — this simple")
print("  numeric feature already carries useful signal before any")
print("  sophisticated NLP processing is applied")
```

### Building a Leakage-Free Feature Engineering Pipeline

```py
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.base import BaseEstimator, TransformerMixin

"""
THE GOLD STANDARD PATTERN: encapsulate ALL feature engineering steps
inside scikit-learn's Pipeline/ColumnTransformer objects. This
GUARANTEES that fit() happens only on training data, and the SAME
fitted transformations are applied to validation/test/production data —
structurally PREVENTING the leakage mistakes discussed throughout
this chapter.
"""

class RatioFeatureAdder(BaseEstimator, TransformerMixin):
    """Custom transformer demonstrating how to build leakage-safe,
    pipeline-compatible domain-specific feature engineering"""
    
    def __init__(self, numerator_col, denominator_col):
        self.numerator_col = numerator_col
        self.denominator_col = denominator_col
    
    def fit(self, X, y=None):
        return self    # No statistics to learn — stateless transform
    
    def transform(self, X):
        X = X.copy()
        ratio_name = f"{self.numerator_col}_to_{self.denominator_col}_ratio"
        X[ratio_name] = X[self.numerator_col] / X[self.denominator_col].replace(0, np.nan)
        return X


# Build a complete, leakage-safe pipeline
numeric_features = ["age", "income", "debt"]
categorical_features = ["city"]

numeric_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])

categorical_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("onehot", OneHotEncoder(handle_unknown="ignore"))
])

preprocessor = ColumnTransformer([
    ("numeric", numeric_pipeline, numeric_features),
    ("categorical", categorical_pipeline, categorical_features)
])

# This single .fit() call learns ALL imputation statistics, scaling
# parameters, and category mappings — all from training data only
full_pipeline = Pipeline([
    ("preprocessing", preprocessor)
])

# Demo
df_pipeline_demo = pd.DataFrame({
    "age": [25, 32, np.nan, 45, 29],
    "income": [45000, 62000, 58000, np.nan, 41000],
    "debt": [10000, 15000, 12000, 20000, 8000],
    "city": ["NYC", "LA", "NYC", np.nan, "Chicago"]
})

X_train_demo, X_test_demo = train_test_split(df_pipeline_demo, test_size=0.4, random_state=42)

full_pipeline.fit(X_train_demo)                    # Learn EVERYTHING from train
X_train_processed = full_pipeline.transform(X_train_demo)
X_test_processed = full_pipeline.transform(X_test_demo)    # Apply (don't refit!) to test

print(f"Processed train shape: {X_train_processed.shape}")
print(f"Processed test shape: {X_test_processed.shape}")
print("\n→ A single .fit() on training data, reused via .transform() for")
print("  test/production data, structurally guarantees no leakage —")
print("  this Pipeline pattern should be the default approach for any")
print("  real feature engineering workflow")
```

### Common Mistakes

### Fitting Transformers on the Full Dataset Before Splitting

"""
THE #1 feature engineering mistake, repeated throughout this chapter
for emphasis because it is genuinely the most common and costly error:

WRONG:
    scaler.fit_transform(full_df)
    X_train, X_test = train_test_split(scaled_df)

CORRECT:
    X_train, X_test = train_test_split(full_df)
    scaler.fit(X_train)
    X_train_scaled = scaler.transform(X_train)
    X_test_scaled = scaler.transform(X_test)
"""

### Target Encoding Without Cross-Validation

"""
WRONG: df["city_encoded"] = df.groupby("city")["target"].transform("mean")
       (uses each row's OWN target to help encode that same row)

CORRECT: use out-of-fold encoding (demonstrated earlier in this chapter)
"""

### One-Hot Encoding Before Train/Test Split With Mismatched Categories

"""
A subtler leakage/robustness issue: if you one-hot encode the FULL
dataset before splitting, categories that appear ONLY in the test set
would silently create columns the model has never seen patterns for
during training. Always fit the encoder (with handle_unknown='ignore')
on training data, then transform test data — new unseen categories
in test data should map to all-zero columns, not cause errors or leak
information about their existence into training.
"""

### Resampling Before Train/Test Split

"""
WRONG: apply SMOTE to the entire dataset, THEN split into train/test
→ synthetic minority samples derived from points that end up in the
test set leak into the training set's synthetic samples, and the test
set's class distribution no longer reflects reality.

CORRECT: split first, then apply SMOTE/resampling ONLY to the training set.
"""

### Interview Questions

### Beginner Level

What is the difference between one-hot encoding and label encoding, and when would you use each?

One-hot encoding creates a separate binary column for each category, with no implied ordering — appropriate for nominal categorical variables and required for linear models to avoid falsely implying an order. Label encoding assigns each category an arbitrary integer, which is risky for nominal features fed into linear models (since the model treats the integers as having genuine numeric/ordinal meaning) but generally safe for tree-based models (which split on thresholds rather than treating values as continuous magnitudes) and is the standard way to encode target labels for classification.

Why must you fit a scaler or imputer only on the training data, not the full dataset?

Fitting on the full dataset (including validation/test data) means the computed statistics — mean, standard deviation, median, etc. — are influenced by data the model should never have access to during training. This leaks information about the test set's distribution into the training process, producing an overly optimistic estimate of how the model will perform on truly unseen, future data. The correct pattern is always: split first, fit transformers on training data only, then apply (transform, not refit) those same fitted transformations to validation and test data.

What is feature scaling and why don't tree-based models need it?

Feature scaling transforms numeric features to a common scale (e.g., zero mean/unit variance, or a bounded range) so that algorithms sensitive to feature magnitude — like KNN, SVM, or gradient-descent-based linear models and neural networks — aren't dominated by features with inherently larger numeric ranges. Tree-based models (decision trees, random forests, gradient boosting) split on threshold comparisons (is feature_X > some_value?) which are invariant to monotonic rescaling — multiplying a feature by 1000 doesn't change which splits are optimal, so scaling provides no benefit (though it also causes no harm) for these models.

### Intermediate Level

Explain SMOTE and why it's generally preferred over simple random oversampling for imbalanced datasets.

SMOTE (Synthetic Minority Oversampling Technique) generates NEW synthetic minority-class samples by interpolating between existing minority samples and their nearest minority-class neighbors, rather than simply duplicating existing minority samples. Simple random oversampling creates exact duplicates, which can cause models to overfit to those specific repeated points (since the model sees the identical sample multiple times with no variation). SMOTE's synthetic samples introduce controlled diversity within the minority class's feature space, generally producing better generalization. However, SMOTE can still create unrealistic synthetic samples if minority class data is very sparse or noisy, and like all resampling, it should only ever be applied to the training set, after the train/test split.

Why is target encoding particularly risky for data leakage, and how would you implement it safely?

Target encoding replaces a categorical value with a statistic (typically the mean) of the target variable for that category. The risk is that if you compute this statistic using the SAME row's own target value (which happens naturally if you just do a groupby-transform on the whole training set), each row's encoded feature implicitly contains information about its own label — a direct, if subtle, form of data leakage that can make a model appear to perform far better in training/cross-validation than it actually will on genuinely new data. The safe implementation uses K-fold out-of-fold encoding: split the training data into folds, and for each fold, compute the target encoding statistics using ONLY the OTHER folds, then apply those statistics to the held-out fold — ensuring no row's encoded value is ever derived using its own target label. Adding smoothing (blending the category-specific mean with the global mean, weighted by category sample size) further reduces overfitting risk for rare categories.

A categorical feature has 10,000 unique values (e.g., product IDs). What encoding strategies would you consider, and what are the tradeoffs?

One-hot encoding is impractical here — it would create 10,000 sparse columns, exploding dimensionality and likely causing memory and overfitting issues. Reasonable alternatives: (1) target encoding with proper out-of-fold computation and smoothing, compressing the category into a single informative numeric column, though it risks leakage if done incorrectly and may not capture all the nuance a full categorical representation could; (2) frequency/count encoding, which is simple and leakage-safe but only captures how common a category is, not its relationship to the target; (3) hashing or binary encoding, which compress the cardinality into a manageable number of columns at the cost of some collision/information loss; (4) for deep learning approaches, a learned embedding layer that maps each product ID to a dense, low-dimensional vector learned jointly with the rest of the model — this is the modern standard for very high cardinality categorical features when using neural networks, analogous to word embeddings in NLP.

### Advanced Level

Design a complete, production-grade feature engineering pipeline for a real-time fraud detection system, addressing both leakage risks and the need for features computed from historical aggregates.

The pipeline needs careful separation of "point-in-time" feature computation from any future-looking information. For aggregate features (e.g., "average transaction amount for this customer over the last 30 days"), I would compute these using a feature store or windowed aggregation system that strictly respects timestamps — at prediction time for a transaction occurring at time T, only data from BEFORE time T should contribute to any feature, never including the current transaction itself or any future transactions (this prevents a subtle leakage where the model implicitly "sees into the future" during training because aggregates were computed using the full historical dataset rather than respecting the temporal cutoff for each individual training example). All categorical encodings (e.g., merchant category target encoding) must use out-of-fold computation during training, and any imputation/scaling statistics must be computed on a designated "training window" of historical data and then applied identically (not refit) to both validation data and live production traffic. The pipeline should be encapsulated in versioned, serializable transformer objects (e.g., scikit-learn Pipeline/ColumnTransformer or a custom feature store) so that the EXACT same feature computation logic used during training and offline evaluation is guaranteed to run identically in the live production inference path — a common and serious source of "training-serving skew" bugs is subtly different feature computation logic between an offline training notebook and the production serving code.

Explain how feature engineering interacts with the bias-variance tradeoff, and describe a scenario where adding more engineered features could hurt model performance.

Adding more features generally increases model flexibility/capacity, which can reduce bias (the model can fit more complex patterns) but tends to increase variance (the model becomes more sensitive to the specific training data, more prone to overfitting, especially with limited training samples relative to feature count — the classic "curse of dimensionality" concern). A scenario where this clearly hurts: imagine engineering dozens of polynomial and interaction features from an already-modest feature set with a small training dataset — the resulting high-dimensional feature space gives a linear model enough flexibility to fit noise in the training data, producing excellent training performance but poor generalization, since many of the engineered interaction terms have no genuine relationship with the target and merely add spurious degrees of freedom for the model to exploit. The defense is to pair aggressive feature engineering with appropriate regularization (L1/L2, as covered in Chapter 19) and/or systematic feature selection (filter/wrapper/embedded methods from this chapter) to prune features that don't earn their complexity cost, validated using proper cross-validation rather than training-set performance alone — and to recognize that "more features" is not unconditionally better; the right question is always whether a specific feature improves genuinely held-out validation performance, not training performance.

### Practical Exercises

Exercise 1: Given a dataset with a "signup_date" and "last_login_date" column, engineer at least 6 distinct time-based features (durations, cyclical encodings, categorical bucketing) that could be predictive of customer churn.

Exercise 2: Implement proper K-fold out-of-fold target encoding from scratch (without relying on a library), apply it to a categorical feature with at least 20 unique categories, and demonstrate — using a controlled synthetic example — that naive (non-out-of-fold) target encoding produces an artificially inflated cross-validation score compared to the properly implemented version.

Exercise 3: Build a complete ColumnTransformer-based pipeline handling a dataset with: 3 numeric columns (needing imputation + scaling), 2 low-cardinality categorical columns (needing one-hot encoding), and 1 high-cardinality categorical column (needing target encoding). Verify with a unit test that fitting on training data and transforming test data produces no errors even when test data contains categories unseen during training.

Exercise 4: Using the imbalanced dataset generation code from this chapter, train three identical models (e.g., logistic regression) — one on the original imbalanced data, one on SMOTE-resampled data, and one using class_weight="balanced" — and compare their precision, recall, and F1 scores on a held-out test set that retains the original imbalanced distribution.

Exercise 5: Implement a multicollinearity-aware feature selection function that, given a correlation threshold, iteratively removes one feature from each highly correlated pair while attempting to preserve the feature most correlated with the target (rather than arbitrarily dropping the first one alphabetically).

### Mini Project: Complete Feature Engineering Pipeline for Customer Churn

```py
# churn_feature_engineering_pipeline.py
# A complete, leakage-free, production-grade feature engineering
# pipeline for a customer churn prediction problem
# Brings together every technique covered in this chapter

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, KFold
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, roc_auc_score


# ── Custom Transformers ──────────────────────────────────────────────────────

class TimeFeatureEngineer(BaseEstimator, TransformerMixin):
    """Extracts time-based features from date columns"""
    
    def __init__(self, reference_date_col="signup_date",
                 current_date_col="last_activity_date"):
        self.reference_col = reference_date_col
        self.current_col = current_date_col
    
    def fit(self, X, y=None):
        return self
    
    def transform(self, X):
        X = X.copy()
        ref_dates = pd.to_datetime(X[self.reference_col])
        cur_dates = pd.to_datetime(X[self.current_col])
        
        X["tenure_days"] = (cur_dates - ref_dates).dt.days
        X["signup_month"] = ref_dates.dt.month
        X["signup_quarter"] = ref_dates.dt.quarter
        X["signup_dayofweek"] = ref_dates.dt.dayofweek
        
        # Cyclical encoding for month (preserves December→January adjacency)
        X["signup_month_sin"] = np.sin(2*np.pi*X["signup_month"]/12)
        X["signup_month_cos"] = np.cos(2*np.pi*X["signup_month"]/12)
        
        return X.drop(columns=[self.reference_col, self.current_col])


class RatioFeatureEngineer(BaseEstimator, TransformerMixin):
    """Creates business-relevant ratio features"""
    
    def fit(self, X, y=None):
        return self
    
    def transform(self, X):
        X = X.copy()
        X["charges_per_tenure_month"] = (
            X["total_charges"] / X["tenure_months"].replace(0, 1)
        )
        X["support_tickets_per_month"] = (
            X["support_tickets"] / X["tenure_months"].replace(0, 1)
        )
        return X


class OutOfFoldTargetEncoder(BaseEstimator, TransformerMixin):
    """
    Leakage-safe target encoder using K-fold out-of-fold computation,
    fully compatible with sklearn Pipeline.
    """
    
    def __init__(self, columns, n_folds=5, smoothing=10, random_state=42):
        self.columns = columns
        self.n_folds = n_folds
        self.smoothing = smoothing
        self.random_state = random_state
        self.encoding_maps_ = {}
        self.global_means_ = {}
    
    def fit(self, X, y):
        X = X.copy()
        y = pd.Series(y).reset_index(drop=True)
        X = X.reset_index(drop=True)
        
        for col in self.columns:
            self.global_means_[col] = y.mean()
            
            # Compute the FINAL encoding map using ALL training data
            # (used for transforming genuinely new/test data later)
            stats = pd.DataFrame({col: X[col], "target": y}).groupby(col)["target"].agg(["mean", "count"])
            smoothed = (
                (stats["mean"] * stats["count"] + self.global_means_[col] * self.smoothing) /
                (stats["count"] + self.smoothing)
            )
            self.encoding_maps_[col] = smoothed
        
        self._fit_X = X
        self._fit_y = y
        return self
    
    def transform(self, X):
        X = X.copy()
        is_training_data = X.equals(self._fit_X) if hasattr(self, "_fit_X") else False
        
        for col in self.columns:
            if is_training_data:
                # Use proper out-of-fold encoding for training data,
                # to avoid leakage during model training/cross-validation
                X[f"{col}_target_enc"] = self._out_of_fold_encode(col)
            else:
                # For genuinely new data (val/test/production), use the
                # encoding map fit on the FULL training set
                X[f"{col}_target_enc"] = X[col].map(
                    self.encoding_maps_[col]
                ).fillna(self.global_means_[col])
        
        return X.drop(columns=self.columns)
    
    def _out_of_fold_encode(self, col):
        encoded = np.zeros(len(self._fit_X))
        kf = KFold(n_splits=self.n_folds, shuffle=True, random_state=self.random_state)
        
        for train_idx, val_idx in kf.split(self._fit_X):
            train_fold_X = self._fit_X.iloc[train_idx]
            train_fold_y = self._fit_y.iloc[train_idx]
            
            stats = pd.DataFrame({
                col: train_fold_X[col], "target": train_fold_y
            }).groupby(col)["target"].agg(["mean", "count"])
            
            smoothed = (
                (stats["mean"]*stats["count"] + self.global_means_[col]*self.smoothing) /
                (stats["count"] + self.smoothing)
            )
            
            val_categories = self._fit_X.iloc[val_idx][col]
            encoded[val_idx] = val_categories.map(smoothed).fillna(self.global_means_[col])
        
        return encoded


# ── Generate Realistic Dataset ────────────────────────────────────────────────

def generate_churn_dataset(n=3000, seed=42):
    rng = np.random.default_rng(seed)
    
    signup_date = pd.to_datetime("2023-01-01") + pd.to_timedelta(
        rng.integers(0, 1000, n), unit="D"
    )
    tenure_days = rng.integers(10, 900, n)
    last_activity_date = signup_date + pd.to_timedelta(tenure_days, unit="D")
    
    tenure_months = tenure_days / 30
    monthly_charges = np.clip(rng.normal(65, 25, n), 18, 150)
    total_charges = tenure_months * monthly_charges + rng.normal(0, 30, n)
    support_tickets = rng.poisson(2, n)
    
    contract_type = rng.choice(["Month-to-month","One year","Two year"], n, p=[0.55,0.25,0.20])
    
    # Plausible-cardinality categorical for target encoding demo
    region_codes = [f"REGION_{i:03d}" for i in range(80)]
    region = rng.choice(region_codes, n)
    region_risk = {r: rng.uniform(-0.5, 0.5) for r in region_codes}
    
    churn_logit = (
        -1.2
        + 0.003 * (400 - tenure_days)
        + 0.01 * (monthly_charges - 65)
        + 0.15 * support_tickets
        + np.where(contract_type == "Month-to-month", 1.0, 0)
        + np.array([region_risk[r] for r in region])
        + rng.normal(0, 0.6, n)
    )
    churned = (rng.random(n) < 1/(1+np.exp(-churn_logit))).astype(int)
    
    df = pd.DataFrame({
        "signup_date": signup_date,
        "last_activity_date": last_activity_date,
        "tenure_months": tenure_months,
        "monthly_charges": monthly_charges,
        "total_charges": total_charges,
        "support_tickets": support_tickets,
        "contract_type": contract_type,
        "region": region,
        "churned": churned
    })
    
    # Inject missing values
    missing_idx = rng.choice(n, size=int(n*0.03), replace=False)
    df.loc[missing_idx, "total_charges"] = np.nan
    
    return df


# ── Build and Run the Complete Pipeline ───────────────────────────────────────

if __name__ == "__main__":
    df = generate_churn_dataset(3000)
    
    X = df.drop(columns=["churned"])
    y = df["churned"]
    
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.25, random_state=42, stratify=y
    )
    
    print("=" * 60)
    print("  CUSTOMER CHURN FEATURE ENGINEERING PIPELINE")
    print("=" * 60)
    print(f"Train shape: {X_train.shape}, Test shape: {X_test.shape}")
    print(f"Train churn rate: {y_train.mean():.2%}")
    print(f"Test churn rate: {y_test.mean():.2%}")
    
    # Step 1: Time feature engineering
    time_engineer = TimeFeatureEngineer()
    X_train_time = time_engineer.fit_transform(X_train)
    X_test_time = time_engineer.transform(X_test)
    
    # Step 2: Ratio feature engineering
    ratio_engineer = RatioFeatureEngineer()
    X_train_ratio = ratio_engineer.fit_transform(X_train_time)
    X_test_ratio = ratio_engineer.transform(X_test_time)
    
    # Step 3: Out-of-fold target encoding for high-cardinality 'region'
    target_encoder = OutOfFoldTargetEncoder(columns=["region"], n_folds=5)
    X_train_encoded = target_encoder.fit_transform(X_train_ratio, y_train)
    X_test_encoded = target_encoder.transform(X_test_ratio)
    
    print(f"\nFeatures after engineering: {list(X_train_encoded.columns)}")
    
    # Step 4: Standard preprocessing (imputation, scaling, one-hot) via ColumnTransformer
    numeric_cols = [
        "tenure_months", "monthly_charges", "total_charges", "support_tickets",
        "tenure_days", "signup_quarter", "signup_dayofweek",
        "signup_month_sin", "signup_month_cos", "charges_per_tenure_month",
        "support_tickets_per_month", "region_target_enc"
    ]
    categorical_cols = ["contract_type"]
    
    preprocessor = ColumnTransformer([
        ("numeric", Pipeline([
            ("imputer", SimpleImputer(strategy="median")),
            ("scaler", StandardScaler())
        ]), numeric_cols),
        ("categorical", Pipeline([
            ("onehot", OneHotEncoder(handle_unknown="ignore", drop="first"))
        ]), categorical_cols)
    ])
    
    X_train_final = preprocessor.fit_transform(X_train_encoded)
    X_test_final = preprocessor.transform(X_test_encoded)
    
    print(f"\nFinal processed shapes: train={X_train_final.shape}, test={X_test_final.shape}")
    
    # Step 5: Train and evaluate
    model = LogisticRegression(class_weight="balanced", max_iter=1000)
    model.fit(X_train_final, y_train)
    
    y_pred = model.predict(X_test_final)
    y_pred_proba = model.predict_proba(X_test_final)[:, 1]
    
    print(f"\n{'='*60}")
    print("  EVALUATION ON HELD-OUT TEST SET")
    print(f"{'='*60}")
    print(classification_report(y_test, y_pred, target_names=["Retained","Churned"]))
    print(f"AUC-ROC: {roc_auc_score(y_test, y_pred_proba):.4f}")
    
    print(f"\n{'='*60}")
    print("LEAKAGE-SAFETY CHECKLIST APPLIED IN THIS PIPELINE:")
    print(f"{'='*60}")
    print("✓ Train/test split performed BEFORE any fitting")
    print("✓ Target encoding uses proper out-of-fold computation on train")
    print("✓ Target encoder's TEST transform uses train-fitted maps (no refit)")
    print("✓ Imputation/scaling fit on train only, applied (not refit) to test")
    print("✓ One-hot encoder handles unseen test categories gracefully")
    print("✓ Class imbalance handled via class_weight, not naive accuracy")
    print(f"{'='*60}")
```

### Chapter Summary

- Feature engineering remains essential even in the deep learning era, especially for tabular data, where tree-based and linear models depend heavily on well-constructed features

- Imputation strategy must match the missingness mechanism (MCAR/MAR/MNAR) — group-based, KNN, or iterative imputation often substantially outperforms naive global statistics

- Categorical encoding choice depends on cardinality, ordinality, and model type — one-hot for low-cardinality nominal data, target/frequency encoding for high cardinality, with target encoding requiring careful out-of-fold computation to avoid leakage

- Feature scaling matters for distance- and gradient-based algorithms but is irrelevant for tree-based models; RobustScaler handles outlier-contaminated data better than StandardScaler

- Polynomial, interaction, ratio, and domain-specific features can transform impossible-for-linear-models problems into trivial ones — geometric and business intuition often outperform generic automated feature generation

- Filter, wrapper, and embedded feature selection methods each offer different speed/accuracy tradeoffs; multiple methods often converge on the same important features

- Imbalanced datasets require resampling (SMOTE preferred over naive duplication) or algorithmic approaches (class weights) — and must NEVER be resampled before the train/test split

- Time-based features benefit enormously from cyclical (sine/cosine) encoding to preserve circular adjacency that raw integers misrepresent

- The single most important discipline in this entire chapter: every fitted transformation (imputer, scaler, encoder) must be fit on training data only and applied — never refit — to validation, test, and production data, structurally enforced through sklearn Pipeline/ColumnTransformer patterns

### Cheat Sheet

from sklearn.impute import SimpleImputer, KNNImputer
from sklearn.preprocessing import (StandardScaler, MinMaxScaler, RobustScaler,
                                    OneHotEncoder, OrdinalEncoder, LabelEncoder,
                                    PolynomialFeatures)
from sklearn.feature_selection import SelectKBest, RFE, SelectFromModel
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer

# THE GOLDEN RULE
X_train, X_test = train_test_split(X, y)
transformer.fit(X_train)              # fit on TRAIN only
X_train_t = transformer.transform(X_train)
X_test_t = transformer.transform(X_test)    # transform, never refit, on test

# Imputation
SimpleImputer(strategy="median")       # robust to outliers
df.groupby(group_col)[col].transform(lambda x: x.fillna(x.median()))  # group-based

# Encoding
pd.get_dummies(df, columns=[...], drop_first=True)   # one-hot
OrdinalEncoder(categories=[[...]])                    # explicit order
# Target encoding: ALWAYS use K-fold out-of-fold computation

# Scaling
StandardScaler()    # zero mean, unit variance
RobustScaler()       # median/IQR — outlier-resistant
MinMaxScaler()       # bounded [0,1] — outlier-sensitive

# Imbalance (apply to TRAIN ONLY, after split)
LogisticRegression(class_weight="balanced")
# SMOTE: interpolate between minority neighbors, don't just duplicate

# Time features
df[col].dt.hour, .dayofweek, .month, .quarter
np.sin(2*np.pi*hour/24), np.cos(2*np.pi*hour/24)   # cyclical encoding

# Pipeline pattern (enforces leakage-free fitting)
ColumnTransformer([
    ("num", Pipeline([("impute",...), ("scale",...)]), numeric_cols),
    ("cat", Pipeline([("impute",...), ("encode",...)]), categorical_cols)
])

### Revision Notes

- MCAR/MAR/MNAR determines imputation strategy — check missingness vs other variables first

- One-hot: nominal, low cardinality; Ordinal: genuine order; Target encoding: high cardinality (with out-of-fold safety)

- Tree models: scale-invariant; Linear/distance models: scaling required

- RobustScaler (median/IQR) for outlier-heavy data; StandardScaler for roughly normal data

- Polynomial/interaction features let linear models capture non-linear relationships

- SMOTE > random oversampling (synthetic diversity vs exact duplication); both > nothing for imbalance

- NEVER resample, target-encode without out-of-fold, or fit scalers/imputers before train/test split

- Cyclical (sin/cos) encoding for hour/day/month — preserves true circular adjacency

- Filter (fast, model-agnostic) / Wrapper (accurate, slow) / Embedded (built into training) — three feature selection families

- sklearn Pipeline/ColumnTransformer structurally enforces correct fit/transform discipline — use it by default

### Further Reading

- "Feature Engineering for Machine Learning" by Zheng & Casari (O'Reilly)

- scikit-learn Preprocessing documentation: https://scikit-learn.org/stable/modules/preprocessing.html

- imbalanced-learn library (SMOTE and variants): https://imbalanced-learn.org/

- category_encoders library: https://contrib.scikit-learn.org/category_encoders/

- "A Short Introduction to Feature Engineering" (Kaggle Learn, free course)

### Assignment

Build a Complete Feature Store-Style Pipeline for a Multi-Table Dataset:

- Generate or source a dataset with at least 3 related tables (e.g., customers, transactions, support_tickets) requiring joins before feature engineering

- Implement aggregate feature computation that strictly respects a "feature computation timestamp" — for each customer at each point in time, only aggregate data from BEFORE that timestamp (simulating the temporal leakage prevention needed in production systems, as discussed in this chapter's advanced interview question)

- Build a complete ColumnTransformer-based pipeline combining: time-based features, ratio features, out-of-fold target encoding for at least one high-cardinality column, and standard imputation/scaling/one-hot encoding for the rest

- Implement a custom sklearn-compatible transformer that detects and removes highly correlated features (using the multicollinearity function from this chapter) as a pipeline step

- Compare model performance (using proper cross-validation) with and without each major feature engineering technique (no time features vs with time features; no target encoding vs with target encoding; with vs without SMOTE for an imbalanced target) — present results in a clear comparison table

- Write a brief "feature engineering decision log" documenting why each technique was chosen, mirroring the kind of documentation expected in a production ML team

Let me generate this at full depth and quality.# Chapter 22: Data Pipelines

### Learning Objectives

By the end of this chapter you will be able to:

- Understand what data pipelines are and why they matter in production AI/ML systems

- Distinguish between ETL and ELT architectures and when to use each

- Build end-to-end data pipelines using Pandas and Scikit-learn

- Validate data quality with Great Expectations

- Automate exploratory data analysis with Pandas Profiling

- Design pipelines that are reproducible, testable, and scalable

- Recognize and fix the most common pipeline failure patterns

### Introduction

A data pipeline is the connective tissue of every AI/ML system. It is the automated, repeatable set of steps that takes raw data from its source and delivers clean, transformed, feature-ready data to your model. Without a solid pipeline, models are not reproducible, experiments are not comparable, and production systems break silently when the data changes.

In 2026, AI engineers are expected to build pipelines that do far more than clean a single CSV file. Production pipelines ingest data from multiple sources, validate it automatically, transform it consistently, track versions, and fail loudly when something goes wrong. This chapter teaches you to build exactly that.

### What is a Data Pipeline?

A data pipeline is a sequence of automated steps that moves data from a source to a destination, applying transformations along the way.

Raw Data Source → Ingest → Validate → Transform → Feature Engineer → Output

Every step has a clear input and output. The pipeline is deterministic — given the same input, it always produces the same output. It is logged, versioned, and testable.

### Why Pipelines Break Without Structure

The typical beginner workflow looks like this: open a notebook, load a CSV, write 200 lines of ad-hoc cleaning code, train a model, celebrate. Two weeks later, the data source changes slightly. The notebook breaks. No one knows which cleaning step caused the model to perform the way it did. The experiment cannot be reproduced.

A proper pipeline solves all of this.

### ETL vs ELT

These are the two foundational architectures for data pipelines.### ETL — Extract, Transform, Load

In ETL, raw data is extracted from the source, transformed outside the database (in Python, Spark, etc.), and only the clean, transformed data is loaded into the destination.

# Classic ETL structure
def run_etl_pipeline(source_path, destination_path):
    # Step 1: Extract
    raw_data = extract(source_path)

    # Step 2: Transform
    clean_data = transform(raw_data)

    # Step 3: Load
    load(clean_data, destination_path)

Use ETL when your transformations are complex Python logic, when you need to join data from multiple sources before loading, or when regulatory requirements mean you cannot store raw sensitive data.

### ELT — Extract, Load, Transform

In ELT, raw data lands in the destination first (a data warehouse), and transformations happen inside the warehouse using SQL. This is the modern cloud-native approach used with BigQuery, Snowflake, and dbt.

Use ELT when your data warehouse is powerful enough to handle transformations (it usually is), when you want to preserve raw data for re-processing, and when your team prefers SQL for transformations.

For ML pipelines in Python, ETL is the dominant pattern. ELT becomes relevant when your feature store is backed by a cloud warehouse.

### Pandas Data Pipelines

The simplest production-grade pipeline is a well-structured Pandas pipeline. The key is making each step a function with a clear contract.

### The Method Chaining Pattern

Pandas supports method chaining — stringing transformations together in a readable sequence. This is the preferred style for clean pipeline code.

```py
import pandas as pd
import numpy as np

def load_customer_data(filepath: str) -> pd.DataFrame:
    """Extract: Load raw customer data from CSV."""
    return pd.read_csv(
        filepath,
        parse_dates=["signup_date", "last_purchase_date"],
        dtype={
            "customer_id": "int64",
            "age": "float64",
            "income": "float64",
            "churn": "int8"
        }
    )

def clean_customer_data(df: pd.DataFrame) -> pd.DataFrame:
    """
    Transform Step 1: Clean raw data.
    Handles missing values, outliers, and duplicates.
    Returns a clean DataFrame with no side effects on input.
    """
    return (
        df
        # Remove exact duplicate rows
        .drop_duplicates()

        # Drop rows missing the target label — cannot train without it
        .dropna(subset=["churn"])

        # Fill missing numeric values with median (robust to outliers)
        .assign(
            age=lambda x: x["age"].fillna(x["age"].median()),
            income=lambda x: x["income"].fillna(x["income"].median()),
            num_purchases=lambda x: x["num_purchases"].fillna(0)
        )

        # Fill missing categorical values
        .assign(
            city=lambda x: x["city"].fillna("Unknown"),
            plan_type=lambda x: x["plan_type"].fillna("basic")
        )

        # Clip outliers to 1st-99th percentile range
        .assign(
            income=lambda x: x["income"].clip(
                lower=x["income"].quantile(0.01),
                upper=x["income"].quantile(0.99)
            )
        )

        # Standardize string columns
        .assign(
            city=lambda x: x["city"].str.strip().str.title(),
            plan_type=lambda x: x["plan_type"].str.strip().str.lower()
        )

        # Reset index after dropping rows
        .reset_index(drop=True)
    )

def engineer_features(df: pd.DataFrame) -> pd.DataFrame:
    """
    Transform Step 2: Feature engineering.
    Creates ML-ready features from clean data.
    """
    reference_date = pd.Timestamp("2026-01-01")

    return (
        df
        # Days since signup and since last purchase
        .assign(
            days_since_signup=lambda x: (
                reference_date - x["signup_date"]
            ).dt.days,
            days_since_purchase=lambda x: (
                reference_date - x["last_purchase_date"]
            ).dt.days.fillna(9999)  # Never purchased = large number
        )

        # Purchase frequency (avoid division by zero)
        .assign(
            purchase_frequency=lambda x: np.where(
                x["days_since_signup"] > 0,
                x["num_purchases"] / x["days_since_signup"] * 30,  # per month
                0
            )
        )

        # Income brackets
        .assign(
            income_bracket=lambda x: pd.cut(
                x["income"],
                bins=[0, 30_000, 60_000, 100_000, np.inf],
                labels=["low", "medium", "high", "premium"]
            )
        )

        # Encode plan type
        .assign(
            is_premium_plan=lambda x: (x["plan_type"] == "premium").astype(int)
        )

        # Drop columns no longer needed
        .drop(columns=["signup_date", "last_purchase_date", "plan_type"])
    )

def encode_categoricals(df: pd.DataFrame) -> pd.DataFrame:
    """
    Transform Step 3: Encode categorical variables for ML.
    """
    # One-hot encode city (drop_first to avoid dummy variable trap)
    df_encoded = pd.get_dummies(
        df,
        columns=["city", "income_bracket"],
        drop_first=True,
        dtype=int
    )
    return df_encoded

def run_pipeline(input_path: str, output_path: str) -> pd.DataFrame:
    """
    Master pipeline function.
    Orchestrates all steps with logging.
    """
    print("=" * 50)
    print("CUSTOMER CHURN PREDICTION PIPELINE")
    print("=" * 50)

    print("\n[1/4] Extracting data...")
    raw_df = load_customer_data(input_path)
    print(f"      Loaded: {raw_df.shape[0]:,} rows × {raw_df.shape[1]} columns")

    print("\n[2/4] Cleaning data...")
    clean_df = clean_customer_data(raw_df)
    dropped = raw_df.shape[0] - clean_df.shape[0]
    print(f"      Cleaned: {clean_df.shape[0]:,} rows ({dropped} dropped)")

    print("\n[3/4] Engineering features...")
    featured_df = engineer_features(clean_df)
    print(f"      Features: {featured_df.shape[1]} columns")

    print("\n[4/4] Encoding categoricals...")
    final_df = encode_categoricals(featured_df)
    print(f"      Final shape: {final_df.shape[0]:,} rows × {final_df.shape[1]} columns")

    # Save output
    final_df.to_parquet(output_path, index=False)
    print(f"\n✓ Pipeline complete. Saved to {output_path}")
    print("=" * 50)

    return final_df


# Run the pipeline
# df = run_pipeline("data/raw/customers.csv", "data/processed/customers.parquet")
```

### Why .assign() Instead of Direct Column Assignment

Notice the use of .assign() everywhere instead of df["col"] = .... This is intentional:

- .assign() does not mutate the original DataFrame — it returns a new one

- It is chainable — you can stack multiple .assign() calls

- It prevents subtle bugs from modifying the input data unexpectedly

- It makes each transformation step an explicit, traceable operation

### Scikit-learn Pipelines

Scikit-learn's Pipeline class is the production standard for ML preprocessing. It wraps your preprocessing steps and model into a single object that can be fitted, evaluated, and deployed as one unit.

### Why Scikit-learn Pipelines Are Essential

The most common ML bug is data leakage — accidentally using information from the test set during training. The classic example: you fit a StandardScaler on the entire dataset before splitting, so the scaler has "seen" the test data's mean and standard deviation. Your reported accuracy is inflated and your deployed model underperforms.

A scikit-learn Pipeline prevents this because the scaler is only fitted on training data. When you call pipeline.fit(X_train, y_train), only X_train is used. When you call pipeline.predict(X_test), the test data is transformed using the training statistics.

```py
import numpy as np
import pandas as pd
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder, LabelEncoder
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import classification_report
import warnings
warnings.filterwarnings("ignore")

# ─────────────────────────────────────────
# Define feature groups
# ─────────────────────────────────────────
NUMERIC_FEATURES = [
    "age", "income", "num_purchases",
    "days_since_signup", "days_since_purchase",
    "purchase_frequency"
]

CATEGORICAL_FEATURES = [
    "city", "income_bracket"
]

TARGET = "churn"

# ─────────────────────────────────────────
# Build preprocessing sub-pipelines
# ─────────────────────────────────────────

# Numeric pipeline: impute missing → scale
numeric_pipeline = Pipeline(steps=[
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])

# Categorical pipeline: impute missing → one-hot encode
categorical_pipeline = Pipeline(steps=[
    ("imputer", SimpleImputer(strategy="constant", fill_value="Unknown")),
    ("encoder", OneHotEncoder(handle_unknown="ignore", sparse_output=False))
])

# ─────────────────────────────────────────
# Combine preprocessing with ColumnTransformer
# ─────────────────────────────────────────

preprocessor = ColumnTransformer(
    transformers=[
        ("numeric", numeric_pipeline, NUMERIC_FEATURES),
        ("categorical", categorical_pipeline, CATEGORICAL_FEATURES)
    ],
    remainder="drop"   # Drop any columns not listed above
)

# ─────────────────────────────────────────
# Full pipeline: preprocessor + model
# ─────────────────────────────────────────

full_pipeline = Pipeline(steps=[
    ("preprocessor", preprocessor),
    ("classifier", RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        random_state=42,
        n_jobs=-1
    ))
])

# ─────────────────────────────────────────
# Usage
# ─────────────────────────────────────────

def train_and_evaluate(df: pd.DataFrame):
    """Train the pipeline and evaluate its performance."""

    X = df.drop(columns=[TARGET])
    y = df[TARGET]

    # Split — pipeline is fitted ONLY on training data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    # Fit the entire pipeline on training data
    # This fits the scaler and encoder on X_train only
    full_pipeline.fit(X_train, y_train)

    # Evaluate
    y_pred = full_pipeline.predict(X_test)

    print("Classification Report:")
    print(classification_report(y_test, y_pred, target_names=["Retained", "Churned"]))

    # Cross-validation score (pipeline handles splits correctly)
    cv_scores = cross_val_score(full_pipeline, X, y, cv=5, scoring="f1")
    print(f"Cross-Validation F1: {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")

    return full_pipeline

def save_pipeline(pipeline, path: str):
    """Save the trained pipeline to disk for deployment."""
    import joblib
    joblib.dump(pipeline, path)
    print(f"Pipeline saved to {path}")

def load_pipeline(path: str):
    """Load a trained pipeline for inference."""
    import joblib
    return joblib.load(path)

def predict_new_customer(pipeline, customer_data: dict) -> dict:
    """
    Make a prediction for a single new customer.
    Shows how the deployed pipeline is used for real-time inference.
    """
    input_df = pd.DataFrame([customer_data])
    prediction = pipeline.predict(input_df)[0]
    probability = pipeline.predict_proba(input_df)[0]

    return {
        "churn_prediction": int(prediction),
        "churn_label": "Churned" if prediction == 1 else "Retained",
        "churn_probability": round(float(probability[1]), 4),
        "retain_probability": round(float(probability[0]), 4)
    }


# Example: predict for a new customer at inference time
new_customer = {
    "age": 34,
    "income": 72000,
    "num_purchases": 8,
    "city": "Mumbai",
    "income_bracket": "medium",
    "days_since_signup": 365,
    "days_since_purchase": 45,
    "purchase_frequency": 0.66
}

# result = predict_new_customer(trained_pipeline, new_customer)
# print(result)
# Output: {'churn_prediction': 0, 'churn_label': 'Retained',
#          'churn_probability': 0.1823, 'retain_probability': 0.8177}
```

### Custom Transformers

When scikit-learn's built-in transformers are not enough, you can create custom ones by subclassing BaseEstimator and TransformerMixin. These plug directly into Pipeline.

```py
from sklearn.base import BaseEstimator, TransformerMixin

class DateFeatureExtractor(BaseEstimator, TransformerMixin):
    """
    Custom transformer that extracts temporal features from date columns.
    Designed to plug into a scikit-learn Pipeline.
    """

    def __init__(self, date_columns: list, reference_date: str = "2026-01-01"):
        self.date_columns = date_columns
        self.reference_date = pd.Timestamp(reference_date)

    def fit(self, X, y=None):
        # Nothing to learn — stateless transformer
        # But fit() must exist and return self (required by sklearn API)
        return self

    def transform(self, X):
        X = X.copy()   # Never mutate the input

        for col in self.date_columns:
            if col in X.columns:
                X[col] = pd.to_datetime(X[col], errors="coerce")
                X[f"{col}_days_ago"] = (self.reference_date - X[col]).dt.days
                X[f"{col}_month"] = X[col].dt.month
                X[f"{col}_dayofweek"] = X[col].dt.dayofweek
                X = X.drop(columns=[col])

        return X

    def get_feature_names_out(self, input_features=None):
        """Required for ColumnTransformer compatibility."""
        features = []
        for col in self.date_columns:
            features.extend([
                f"{col}_days_ago",
                f"{col}_month",
                f"{col}_dayofweek"
            ])
        return np.array(features)


class OutlierClipper(BaseEstimator, TransformerMixin):
    """
    Clips numeric features to the [lower_quantile, upper_quantile] range.
    Fitted on training data — boundaries are learned, not hardcoded.
    """

    def __init__(self, lower_quantile=0.01, upper_quantile=0.99):
        self.lower_quantile = lower_quantile
        self.upper_quantile = upper_quantile
        self.lower_bounds_ = None
        self.upper_bounds_ = None

    def fit(self, X, y=None):
        # Learn bounds from training data only
        self.lower_bounds_ = np.quantile(X, self.lower_quantile, axis=0)
        self.upper_bounds_ = np.quantile(X, self.upper_quantile, axis=0)
        return self

    def transform(self, X):
        # Apply training-set bounds to any data (train or test)
        return np.clip(X, self.lower_bounds_, self.upper_bounds_)


# Using custom transformers in a pipeline
pipeline_with_custom = Pipeline(steps=[
    ("date_extractor", DateFeatureExtractor(date_columns=["signup_date"])),
    ("preprocessor", preprocessor),
    ("classifier", RandomForestClassifier(n_estimators=100, random_state=42))
])
```

### Data Validation with Great Expectations

Great Expectations is the industry-standard library for automated data validation. Instead of writing ad-hoc assert statements, you define "expectations" about your data — rules that must always be true. The library checks them and generates detailed reports.

### Why Validation Belongs in Every Pipeline

Production data changes. Upstream systems break. New data sources send unexpected formats. Without validation, your pipeline silently processes garbage data and produces a garbage model. With validation, the pipeline fails loudly and immediately with a clear explanation of what is wrong.

```py
pip install great-expectations
 import great_expectations as gx
import pandas as pd
import numpy as np

def create_data_validation_suite(df: pd.DataFrame) -> gx.dataset.PandasDataset:
    """
    Creates a Great Expectations suite for validating ML training data.
    Returns a validated dataset with all expectation results.
    """

    # Wrap DataFrame in a GX dataset
    ge_df = gx.from_pandas(df)

    # ─── Schema Expectations ───────────────────────────────────

    # All required columns must exist
    required_columns = [
        "customer_id", "age", "income", "num_purchases",
        "city", "plan_type", "churn"
    ]
    for col in required_columns:
        ge_df.expect_column_to_exist(col)

    # ─── Completeness Expectations ─────────────────────────────

    # Target column must be 100% complete (no missing labels)
    ge_df.expect_column_values_to_not_be_null("churn")

    # Numeric columns can have up to 5% missing
    for col in ["age", "income", "num_purchases"]:
        ge_df.expect_column_values_to_not_be_null(
            col,
            mostly=0.95   # 95% must be non-null
        )

    # ─── Range Expectations ────────────────────────────────────

    # Age must be between 18 and 100
    ge_df.expect_column_values_to_be_between(
        "age", min_value=18, max_value=100, mostly=0.99
    )

    # Income must be non-negative
    ge_df.expect_column_values_to_be_between(
        "income", min_value=0, max_value=10_000_000
    )

    # Purchase count must be non-negative integer
    ge_df.expect_column_values_to_be_between(
        "num_purchases", min_value=0
    )

    # ─── Cardinality and Value Set Expectations ────────────────

    # Binary target: only 0 or 1
    ge_df.expect_column_values_to_be_in_set("churn", [0, 1])

    # Plan type: only known plan types
    ge_df.expect_column_values_to_be_in_set(
        "plan_type", ["basic", "standard", "premium"]
    )

    # ─── Distribution Expectations ─────────────────────────────

    # Class imbalance check: churn rate between 5% and 50%
    ge_df.expect_column_mean_to_be_between(
        "churn", min_value=0.05, max_value=0.50
    )

    # Age distribution: median should be between 25 and 60
    ge_df.expect_column_median_to_be_between(
        "age", min_value=25, max_value=60
    )

    # ─── Uniqueness Expectations ───────────────────────────────

    # customer_id must be unique
    ge_df.expect_column_values_to_be_unique("customer_id")

    return ge_df


def validate_pipeline_data(df: pd.DataFrame, strict: bool = True) -> bool:
    """
    Runs the validation suite and reports results.

    Args:
        df: DataFrame to validate
        strict: If True, raises an exception on any failure.
                If False, logs warnings and continues.

    Returns:
        True if all expectations pass, False otherwise.
    """
    print("\n─── Data Validation ───────────────────────")

    ge_df = create_data_validation_suite(df)

    # Run all expectations and get results
    results = ge_df.validate()

    # Parse results
    total = results["statistics"]["evaluated_expectations"]
    passed = results["statistics"]["successful_expectations"]
    failed = total - passed
    success_pct = results["statistics"]["success_percent"]

    print(f"Expectations evaluated: {total}")
    print(f"Passed:  {passed}")
    print(f"Failed:  {failed}")
    print(f"Success: {success_pct:.1f}%")

    # Print details of any failures
    if failed > 0:
        print("\nFailed Expectations:")
        for result in results["results"]:
            if not result["success"]:
                expectation_type = result["expectation_config"]["expectation_type"]
                column = result["expectation_config"]["kwargs"].get("column", "N/A")
                print(f"  ✗ {expectation_type} on column '{column}'")
                if "observed_value" in result.get("result", {}):
                    print(f"    Observed: {result['result']['observed_value']}")

        if strict:
            raise ValueError(
                f"Data validation failed: {failed} expectation(s) not met. "
                "Cannot proceed with pipeline execution."
            )
        else:
            print("\n⚠ Validation failed but strict=False — continuing with warnings")
            return False

    print("✓ All validation checks passed")
    return True


# Integrate validation into the pipeline
def run_validated_pipeline(input_path: str, output_path: str):
    """Pipeline with integrated data validation gate."""

    # Step 1: Extract
    raw_df = pd.read_csv(input_path)
    print(f"Loaded {len(raw_df):,} records")

    # Step 2: Validate raw data — fail fast if source data is broken
    validate_pipeline_data(raw_df, strict=True)

    # Step 3: Clean and transform
    clean_df = clean_customer_data(raw_df)
    featured_df = engineer_features(clean_df)

    # Step 4: Validate transformed data — ensure output quality
    validate_pipeline_data(featured_df, strict=False)

    # Step 5: Save
    featured_df.to_parquet(output_path, index=False)
    print(f"\nPipeline complete. Output: {output_path}")
```

### Automated EDA with Pandas Profiling

ydata-profiling (formerly Pandas Profiling) generates a full EDA report from a DataFrame in one line. It is invaluable for quickly understanding a new dataset and for monitoring data drift.

```py
pip install ydata-profiling
 from ydata_profiling import ProfileReport
import pandas as pd

def generate_eda_report(
    df: pd.DataFrame,
    title: str = "Dataset EDA Report",
    output_path: str = "eda_report.html",
    minimal: bool = False
) -> ProfileReport:
    """
    Generates a comprehensive EDA report.

    Args:
        df: Input DataFrame
        title: Report title
        output_path: Where to save the HTML report
        minimal: If True, generates a faster lightweight report
                 (recommended for large datasets > 100k rows)

    Returns:
        ProfileReport object
    """

    print(f"Generating EDA report for {len(df):,} rows × {df.shape[1]} columns...")

    profile = ProfileReport(
        df,
        title=title,
        minimal=minimal,
        explorative=True,

        # Correlation settings
        correlations={
            "auto": {"calculate": True},
            "pearson": {"calculate": True},
            "spearman": {"calculate": True},
            "kendall": {"calculate": False},   # Slow for large datasets
            "phi_k": {"calculate": True},
            "cramers": {"calculate": True}
        },

        # Missing value visualization
        missing_diagrams={
            "bar": True,
            "matrix": True,
            "heatmap": True
        },

        # Sample display
        samples={
            "head": 10,
            "tail": 10,
            "random": 10
        }
    )

    # Save to HTML
    profile.to_file(output_path)
    print(f"✓ Report saved to {output_path}")

    return profile


def compare_datasets(
    df_train: pd.DataFrame,
    df_new: pd.DataFrame,
    output_path: str = "drift_report.html"
) -> None:
    """
    Compares two datasets to detect data drift.
    Useful for monitoring production data against training data.

    A drift report highlights:
    - Changes in feature distributions
    - New missing value patterns
    - New or missing categories in categorical columns
    - Shifts in correlations
    """
    from ydata_profiling import ProfileReport

    train_report = ProfileReport(df_train, title="Training Data", minimal=True)
    new_report   = ProfileReport(df_new,   title="New Data",      minimal=True)

    # Generate comparison report
    comparison = train_report.compare(new_report)
    comparison.to_file(output_path)

    print(f"✓ Drift comparison report saved to {output_path}")
    print("  Review the report for distribution shifts before retraining.")


# Quick programmatic access to profile statistics
def get_profile_summary(df: pd.DataFrame) -> dict:
    """
    Returns key statistics from a profile without generating the full HTML.
    Useful for logging pipeline metadata.
    """
    from ydata_profiling import ProfileReport

    profile = ProfileReport(df, minimal=True)
    desc = profile.get_description()

    return {
        "n_rows": desc.table["n"],
        "n_cols": desc.table["n_var"],
        "n_missing_cells": desc.table["n_cells_missing"],
        "pct_missing": desc.table["p_cells_missing"] * 100,
        "n_duplicate_rows": desc.table["n_duplicates"],
        "n_numeric": desc.table["n_numeric"],
        "n_categorical": desc.table["n_categorical"],
    }
```

### End-to-End Data Pipeline

Here is a complete, production-grade pipeline that integrates everything from this chapter. This is the structure you would use in a real project.

```py
# pipeline.py
# End-to-End ML Data Pipeline
# Integrates: extraction, validation, transformation,
#             feature engineering, profiling, and output

import os
import json
import logging
import hashlib
import datetime
import pandas as pd
import numpy as np
from pathlib import Path

# ─── Logging Setup ─────────────────────────────────────────────

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S"
)
logger = logging.getLogger("ml_pipeline")

# ─── Pipeline Configuration ────────────────────────────────────

PIPELINE_CONFIG = {
    "version": "1.0.0",
    "numeric_features": ["age", "income", "num_purchases"],
    "categorical_features": ["city", "plan_type"],
    "target": "churn",
    "min_rows": 100,
    "max_missing_pct": 0.10,
    "reference_date": "2026-01-01",
    "output_format": "parquet"
}

# ─── Step Functions ────────────────────────────────────────────

def extract(config: dict) -> pd.DataFrame:
    """
    Extract data from source.
    Supports CSV, Parquet, JSON, and database connections.
    """
    source = config["source"]
    ext = Path(source).suffix.lower()

    logger.info(f"Extracting from: {source}")

    readers = {
        ".csv":     lambda: pd.read_csv(source),
        ".parquet": lambda: pd.read_parquet(source),
        ".json":    lambda: pd.read_json(source, lines=True),
        ".xlsx":    lambda: pd.read_excel(source)
    }

    if ext not in readers:
        raise ValueError(f"Unsupported file format: {ext}")

    df = readers[ext]()
    logger.info(f"Extracted {len(df):,} rows × {df.shape[1]} columns")
    return df


def validate(df: pd.DataFrame, config: dict) -> pd.DataFrame:
    """
    Validate data quality.
    Raises PipelineError if critical checks fail.
    """
    logger.info("Running data validation checks...")

    errors = []
    warnings_list = []

    # Check minimum row count
    if len(df) < config["min_rows"]:
        errors.append(
            f"Insufficient data: {len(df)} rows (minimum: {config['min_rows']})"
        )

    # Check required columns exist
    required = (
        config["numeric_features"] +
        config["categorical_features"] +
        [config["target"]]
    )
    missing_cols = [c for c in required if c not in df.columns]
    if missing_cols:
        errors.append(f"Missing required columns: {missing_cols}")

    # Check missing value rate
    if not missing_cols:
        missing_pct = df[required].isnull().mean().max()
        if missing_pct > config["max_missing_pct"]:
            warnings_list.append(
                f"High missing rate: {missing_pct:.1%} "
                f"(threshold: {config['max_missing_pct']:.1%})"
            )

    # Check target column
    target = config["target"]
    if target in df.columns:
        null_targets = df[target].isnull().sum()
        if null_targets > 0:
            errors.append(
                f"Target column '{target}' has {null_targets} null values"
            )

        unexpected_values = set(df[target].dropna().unique()) - {0, 1}
        if unexpected_values:
            errors.append(
                f"Unexpected values in target: {unexpected_values}"
            )

    # Report warnings
    for w in warnings_list:
        logger.warning(f"  ⚠ {w}")

    # Fail on errors
    if errors:
        for e in errors:
            logger.error(f"  ✗ {e}")
        raise ValueError(
            f"Validation failed with {len(errors)} error(s). "
            "See logs for details."
        )

    logger.info(f"  ✓ All validation checks passed")
    return df


def transform(df: pd.DataFrame, config: dict) -> pd.DataFrame:
    """
    Clean and transform the data.
    """
    logger.info("Transforming data...")

    reference_date = pd.Timestamp(config["reference_date"])

    transformed = (
        df
        .drop_duplicates()
        .dropna(subset=[config["target"]])
        .assign(**{
            col: lambda x, c=col: x[c].fillna(x[c].median())
            for col in config["numeric_features"]
        })
        .assign(**{
            col: lambda x, c=col: x[c].fillna("Unknown")
            for col in config["categorical_features"]
        })
    )

    # Date features if date columns exist
    date_cols = [c for c in df.columns if "date" in c.lower()]
    for col in date_cols:
        if col in transformed.columns:
            transformed[col] = pd.to_datetime(transformed[col], errors="coerce")
            transformed[f"{col}_days_ago"] = (
                reference_date - transformed[col]
            ).dt.days.fillna(-1)

    logger.info(
        f"  Transformed: {len(transformed):,} rows "
        f"({len(df) - len(transformed)} dropped)"
    )
    return transformed


def generate_metadata(
    df_input: pd.DataFrame,
    df_output: pd.DataFrame,
    config: dict
) -> dict:
    """
    Generates pipeline run metadata for reproducibility tracking.
    This metadata is saved alongside the output for audit purposes.
    """
    return {
        "pipeline_version": config["version"],
        "run_timestamp": datetime.datetime.utcnow().isoformat(),
        "input_shape": list(df_input.shape),
        "output_shape": list(df_output.shape),
        "rows_dropped": len(df_input) - len(df_output),
        "output_columns": list(df_output.columns),
        "target_distribution": df_output[config["target"]].value_counts(normalize=True).to_dict(),
        "config": config
    }


def load(
    df: pd.DataFrame,
    output_path: str,
    metadata: dict
) -> None:
    """
    Save processed data and metadata to disk.
    """
    output_path = Path(output_path)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    # Save data
    if output_path.suffix == ".parquet":
        df.to_parquet(output_path, index=False)
    else:
        df.to_csv(output_path, index=False)

    # Save metadata alongside the data
    metadata_path = output_path.with_suffix(".json")
    with open(metadata_path, "w") as f:
        json.dump(metadata, f, indent=2, default=str)

    logger.info(f"  Saved data to:     {output_path}")
    logger.info(f"  Saved metadata to: {metadata_path}")


# ─── Pipeline Orchestrator ─────────────────────────────────────

def run_pipeline(
    source_path: str,
    output_path: str,
    config: dict = None
) -> pd.DataFrame:
    """
    Orchestrates the full pipeline run.
    Entry point for both local execution and orchestration tools (Airflow, Prefect).
    """
    if config is None:
        config = PIPELINE_CONFIG

    config["source"] = source_path

    logger.info("=" * 55)
    logger.info(f"PIPELINE START | version {config['version']}")
    logger.info("=" * 55)

    start_time = datetime.datetime.utcnow()

    try:
        raw_df = extract(config)
        validate(raw_df, config)
        processed_df = transform(raw_df, config)
        metadata = generate_metadata(raw_df, processed_df, config)
        load(processed_df, output_path, metadata)

        elapsed = (datetime.datetime.utcnow() - start_time).total_seconds()
        logger.info(f"PIPELINE COMPLETE | {elapsed:.2f}s")
        logger.info("=" * 55)

        return processed_df

    except Exception as e:
        elapsed = (datetime.datetime.utcnow() - start_time).total_seconds()
        logger.error(f"PIPELINE FAILED after {elapsed:.2f}s: {e}")
        raise


if __name__ == "__main__":
    run_pipeline(
        source_path="data/raw/customers.csv",
        output_path="data/processed/customers.parquet"
    )
```

### Common Mistakes

### Fitting on the Entire Dataset Before Splitting

# WRONG — scaler has seen test data (data leakage)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)   # Fitted on ALL data
X_train, X_test = train_test_split(X_scaled)

# CORRECT — use Pipeline to ensure scaler only sees training data
pipeline = Pipeline([("scaler", StandardScaler()), ("model", ...)])
pipeline.fit(X_train, y_train)    # Scaler fitted on X_train only
pipeline.predict(X_test)          # X_test transformed with training stats

### Mutating the Input DataFrame

# WRONG — modifies the caller's DataFrame
def clean(df):
    df["age"].fillna(df["age"].median(), inplace=True)  # Mutates original
    return df

# CORRECT — return a new DataFrame
def clean(df):
    return df.assign(age=lambda x: x["age"].fillna(x["age"].median()))

### Silent Failures Without Validation

# WRONG — no validation, pipeline runs silently on garbage data
df = pd.read_csv("data.csv")
train_model(df)  # What if 80% of rows are missing? What if target has 5 classes instead of 2?

# CORRECT — validate before any processing
df = pd.read_csv("data.csv")
validate(df, config)     # Fail fast with a clear error message
clean_df = clean(df)
train_model(clean_df)

### Hardcoded Paths and Magic Numbers

# WRONG — fragile, non-reproducible
df["income"] = df["income"].clip(0, 250000)  # Where did 250000 come from?

# CORRECT — learned from data, documented in config
lower = df["income"].quantile(0.01)
upper = df["income"].quantile(0.99)
df["income"] = df["income"].clip(lower, upper)

### Interview Questions

### Beginner Level

What is a data pipeline and why is it important for ML?

A data pipeline is an automated, reproducible sequence of steps that moves data from a source to a destination, applying validation, cleaning, and transformation along the way. It is important for ML because it ensures experiments are reproducible (same input always produces same output), prevents data leakage, makes it easy to retrain on new data, and enables reliable deployment where the same preprocessing used in training is applied at inference time.

What is the difference between ETL and ELT?

ETL (Extract, Transform, Load) transforms data outside the destination before loading it in. ELT (Extract, Load, Transform) loads raw data into the destination first and transforms it there, typically using SQL. ETL is common for complex Python-based ML preprocessing. ELT is modern cloud practice using powerful data warehouses like BigQuery or Snowflake where SQL transformations are fast and cheap.

What is data leakage and how does a scikit-learn Pipeline prevent it?

Data leakage is when information from the test set accidentally influences the training process, inflating reported performance. A common example is fitting a scaler on the entire dataset before splitting, so the scaler's mean and standard deviation reflect test data. A scikit-learn Pipeline prevents this by bundling preprocessing and the model: when you call pipeline.fit(X_train, y_train), only training data is used to fit the scaler. When pipeline.predict(X_test) is called, test data is transformed using training statistics only.

### Intermediate Level

Why should pipeline transformation functions not mutate their input DataFrames?

Mutating input DataFrames causes side effects — the caller's data is modified unexpectedly, which leads to subtle bugs that are hard to trace. A function that mutates its input cannot be safely called multiple times or used in parallel. The correct approach is to always return a new DataFrame using .assign() or df.copy(). This makes pipeline steps pure functions — predictable, testable, and safe to compose.

What is Great Expectations and what problem does it solve?

Great Expectations is a data validation library that lets you define "expectations" — assertions about your data's schema, completeness, value ranges, and distributions. It solves the problem of silent data quality failures: without validation, a pipeline happily processes corrupted or drifted data and produces a broken model with no error. With Great Expectations, the pipeline fails immediately with a precise description of what is wrong.

How would you handle data drift in a production ML pipeline?

Data drift occurs when the statistical properties of production data shift away from the training distribution. To handle it: first, generate a baseline profile of training data using ydata-profiling. Then, periodically generate a profile of production data and compare the two using the comparison report. Monitor key statistical properties — means, standard deviations, category distributions — in your observability stack (Prometheus, Grafana). Set thresholds that trigger alerts and automatic retraining when drift exceeds acceptable limits.

### Advanced Level

Describe the architecture of a production-grade data pipeline for an LLM fine-tuning use case.

A production LLM fine-tuning pipeline consists of: (1) an ingestion layer that pulls data from multiple sources — databases, S3 buckets, APIs — using connectors like Airbyte; (2) a validation layer that checks schema, completeness, and content quality using Great Expectations, filtering out PII, toxic content, and duplicates; (3) a transformation layer that tokenizes text with the target model's tokenizer, packs sequences to maximum context length, and formats examples into the instruction-tuning format; (4) a versioning layer managed by DVC that tracks dataset versions so each fine-tuning run is reproducible; (5) an output layer that writes training-ready .jsonl files or HuggingFace Dataset objects to S3; and (6) a monitoring layer that logs dataset statistics — sequence length distributions, token counts, class balance — to MLflow alongside the fine-tuning experiment.

### Practical Exercises

Exercise 1: Take any CSV dataset from Kaggle. Write a Pandas pipeline using method chaining that performs: drop duplicates, fill numeric nulls with median, fill categorical nulls with mode, clip numeric outliers at the 5th and 95th percentile, and save the result as Parquet.

Exercise 2: Build a scikit-learn Pipeline with a ColumnTransformer that applies StandardScaler to numeric features, OneHotEncoder to categorical features, and a RandomForestClassifier. Train it on the Titanic dataset and report cross-validation accuracy.

Exercise 3: Write a custom scikit-learn transformer LogTransformer that applies np.log1p to all features. It must implement fit(), transform(), and inverse_transform(). Verify it works inside a Pipeline.

Exercise 4: Write a validate_schema(df, expected_schema) function where expected_schema is a dict mapping column names to expected dtypes and nullable boolean. The function should print a clear report of any schema violations.

Exercise 5: Generate a ydata-profiling report on two versions of the same dataset — one with artificial drift introduced (shift the mean of a numeric column by 2 standard deviations). Use the comparison report to detect the drift.

### Mini Project: End-to-End Data Pipeline

```py
# mini_project_pipeline.py
# End-to-End Data Pipeline for a Loan Default Prediction Dataset
# Demonstrates: ingestion, validation, cleaning, feature engineering,
#               profiling, sklearn pipeline, and output

import pandas as pd
import numpy as np
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import classification_report
import logging
import json
from pathlib import Path

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
logger = logging.getLogger(__name__)

# ─── Synthetic Dataset Generator ──────────────────────────────

def generate_loan_dataset(n_samples: int = 5000, seed: int = 42) -> pd.DataFrame:
    """Generates a realistic synthetic loan dataset for demonstration."""
    np.random.seed(seed)

    age = np.random.normal(38, 12, n_samples).clip(18, 75)
    income = np.random.lognormal(10.8, 0.6, n_samples)
    loan_amount = income * np.random.uniform(0.5, 5.0, n_samples)
    credit_score = np.random.normal(680, 80, n_samples).clip(300, 850)
    employment_years = np.random.exponential(5, n_samples).clip(0, 40)
    debt_to_income = np.random.beta(2, 5, n_samples)

    loan_purpose = np.random.choice(
        ["home", "auto", "education", "personal", "business"],
        n_samples,
        p=[0.30, 0.25, 0.15, 0.20, 0.10]
    )
    employment_type = np.random.choice(
        ["salaried", "self_employed", "unemployed"],
        n_samples,
        p=[0.65, 0.25, 0.10]
    )

    # Default probability driven by features
    default_prob = (
        0.1
        + 0.2 * (credit_score < 600).astype(float)
        + 0.15 * (debt_to_income > 0.5).astype(float)
        + 0.1 * (employment_type == "unemployed").astype(float)
        - 0.05 * (employment_years > 5).astype(float)
        + np.random.normal(0, 0.05, n_samples)
    ).clip(0, 1)
    default = (np.random.uniform(0, 1, n_samples) < default_prob).astype(int)

    # Introduce realistic missing values
    age[np.random.choice(n_samples, int(n_samples * 0.02))] = np.nan
    income[np.random.choice(n_samples, int(n_samples * 0.03))] = np.nan
    credit_score[np.random.choice(n_samples, int(n_samples * 0.05))] = np.nan

    return pd.DataFrame({
        "age": age,
        "income": income,
        "loan_amount": loan_amount,
        "credit_score": credit_score,
        "employment_years": employment_years,
        "debt_to_income": debt_to_income,
        "loan_purpose": loan_purpose,
        "employment_type": employment_type,
        "default": default
    })

# ─── Pipeline Steps ────────────────────────────────────────────

def validate_loan_data(df: pd.DataFrame) -> None:
    """Validates the loan dataset before processing."""
    errors = []

    required = [
        "age", "income", "loan_amount", "credit_score",
        "employment_years", "debt_to_income", "loan_purpose",
        "employment_type", "default"
    ]
    missing = [c for c in required if c not in df.columns]
    if missing:
        errors.append(f"Missing columns: {missing}")

    if "default" in df.columns:
        if df["default"].isnull().any():
            errors.append("Target column 'default' contains nulls")
        unexpected = set(df["default"].unique()) - {0, 1}
        if unexpected:
            errors.append(f"Unexpected target values: {unexpected}")

    if "credit_score" in df.columns:
        out_of_range = ((df["credit_score"] < 300) | (df["credit_score"] > 850)).sum()
        if out_of_range > 0:
            errors.append(f"{out_of_range} credit scores out of valid range [300, 850]")

    if errors:
        raise ValueError(f"Validation failed:\n" + "\n".join(f"  - {e}" for e in errors))

    logger.info(f"✓ Validation passed ({len(df):,} rows)")

def engineer_loan_features(df: pd.DataFrame) -> pd.DataFrame:
    """Creates ML features from raw loan data."""
    return (
        df
        .assign(
            loan_to_income=lambda x: x["loan_amount"] / x["income"].replace(0, np.nan),
            credit_risk_tier=lambda x: pd.cut(
                x["credit_score"],
                bins=[0, 580, 670, 740, 800, 850],
                labels=["poor", "fair", "good", "very_good", "exceptional"]
            ).astype(str),
            is_long_term_employee=lambda x: (x["employment_years"] > 3).astype(int),
            monthly_debt_payment=lambda x: x["income"] * x["debt_to_income"] / 12
        )
        .drop_duplicates()
    )

# ─── sklearn Pipeline ──────────────────────────────────────────

NUMERIC = [
    "age", "income", "loan_amount", "credit_score",
    "employment_years", "debt_to_income",
    "loan_to_income", "monthly_debt_payment"
]
CATEGORICAL = [
    "loan_purpose", "employment_type",
    "credit_risk_tier"
]

preprocessor = ColumnTransformer([
    ("num", Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler())
    ]), NUMERIC),
    ("cat", Pipeline([
        ("imputer", SimpleImputer(strategy="constant", fill_value="Unknown")),
        ("encoder", OneHotEncoder(handle_unknown="ignore", sparse_output=False))
    ]), CATEGORICAL)
])

ml_pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("model", GradientBoostingClassifier(
        n_estimators=200, max_depth=4,
        learning_rate=0.05, random_state=42
    ))
])

# ─── Main Orchestrator ─────────────────────────────────────────

def main():
    logger.info("Generating synthetic loan dataset...")
    raw_df = generate_loan_dataset(n_samples=5000)
    logger.info(f"Dataset: {raw_df.shape[0]:,} rows × {raw_df.shape[1]} columns")

    validate_loan_data(raw_df)
    featured_df = engineer_loan_features(raw_df)

    X = featured_df.drop(columns=["default"])
    y = featured_df["default"]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    logger.info(f"Training on {len(X_train):,} samples...")
    ml_pipeline.fit(X_train, y_train)

    y_pred = ml_pipeline.predict(X_test)
    print("\n" + "=" * 50)
    print("MODEL EVALUATION")
    print("=" * 50)
    print(classification_report(y_test, y_pred, target_names=["No Default", "Default"]))

    cv_scores = cross_val_score(ml_pipeline, X, y, cv=5, scoring="roc_auc")
    print(f"Cross-Val AUC: {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")

    logger.info("Pipeline complete.")

if __name__ == "__main__":
    main()
```

### Chapter Summary

- A data pipeline is a repeatable, automated sequence of steps: ingest → validate → transform → feature engineer → output

- ETL transforms outside the destination; ELT loads raw data first and transforms inside a warehouse using SQL

- Pandas method chaining with .assign() produces clean, non-mutating transformation code

- Scikit-learn Pipeline + ColumnTransformer is the gold standard — it prevents data leakage, bundles preprocessing with the model, and enables safe deployment

- Custom transformers (BaseEstimator + TransformerMixin) extend the pipeline for domain-specific logic

- Great Expectations provides automated data validation — fail fast with clear error messages when data quality breaks

- ydata-profiling generates comprehensive EDA reports and drift comparison reports in one line

- Every pipeline should generate and save metadata — version, timestamp, shapes, distributions — for reproducibility

### Cheat Sheet

# Method chaining (non-mutating)
df = (df
    .drop_duplicates()
    .dropna(subset=["target"])
    .assign(col=lambda x: x["col"].fillna(x["col"].median())))

# sklearn Pipeline
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer

preprocessor = ColumnTransformer([
    ("num", StandardScaler(), numeric_cols),
    ("cat", OneHotEncoder(), categorical_cols)
])
pipeline = Pipeline([("prep", preprocessor), ("model", model)])
pipeline.fit(X_train, y_train)
pipeline.predict(X_test)   # Uses train stats only

# Custom transformer
class MyTransformer(BaseEstimator, TransformerMixin):
    def fit(self, X, y=None): return self
    def transform(self, X): return X.copy()

# Save/load pipeline
import joblib
joblib.dump(pipeline, "pipeline.pkl")
pipeline = joblib.load("pipeline.pkl")

# Great Expectations (basic)
import great_expectations as gx
ge_df = gx.from_pandas(df)
ge_df.expect_column_to_exist("age")
ge_df.expect_column_values_to_be_between("age", 18, 100)
results = ge_df.validate()

# ydata-profiling
from ydata_profiling import ProfileReport
profile = ProfileReport(df, title="EDA Report")
profile.to_file("report.html")
train_report.compare(new_report).to_file("drift.html")

### Revision Notes

- Pipelines = reproducibility + safety + deployability

- .assign() returns a new DataFrame — never mutates the original

- Pipeline.fit(X_train) → only training data used for fitting transformers

- ColumnTransformer applies different preprocessing to different column groups

- BaseEstimator + TransformerMixin → custom sklearn-compatible transformer

- Great Expectations: validate early, fail loudly, log clearly

- ydata-profiling: one-line EDA report + drift comparison

- Always save pipeline metadata alongside the output data

### Further Reading

- Scikit-learn Pipeline Docs: https://scikit-learn.org/stable/modules/compose.html

- Great Expectations Docs: https://docs.greatexpectations.io

- ydata-profiling Docs: https://docs.profiling.ydata.ai

- dbt (for ELT): https://docs.getdbt.com

- Prefect (pipeline orchestration): https://docs.prefect.io

### Assignment

Build a complete data pipeline for the NYC Taxi Trip dataset (available on Kaggle):

- Write an extract() function that loads the CSV and logs the shape

- Write a validate() function that checks: no negative trip durations, fare amounts between 0 and 500, pickup coordinates within NYC bounding box, no null values in key columns

- Write a transform() function that: computes trip duration in minutes, extracts hour of day and day of week from pickup datetime, creates a speed feature (distance / duration), clips fare outliers, and encodes payment type

- Build a scikit-learn Pipeline that predicts whether a trip will receive a tip (tip_amount > 0)

- Write a generate_report() function using ydata-profiling that produces an EDA HTML report

- Save the processed data as Parquet and the trained pipeline as a .pkl file

- Add proper logging to every step

