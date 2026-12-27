---
lesson_id: AIML-ENGINEER-CH02-L08
title: "Exploratory Data Analysis (EDA)"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 33
order: 8
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-20-exploratory-data-analysis-eda"
---

**Summary.** ================================================
**Prerequisites.** None recorded.

---

# Exploratory Data Analysis (EDA)

================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Apply a systematic, repeatable EDA framework to any new dataset

- Perform thorough univariate, bivariate, and multivariate analysis

- Identify data quality issues before they corrupt downstream modeling

- Use correlation analysis correctly, avoiding common interpretive traps

- Generate professional EDA reports that communicate findings clearly

- Complete a full EDA project end-to-end on a realistic dataset

### Introduction

Before a single model gets trained, before a single feature gets engineered, a competent ML engineer spends real time simply looking at the data. Exploratory Data Analysis is the disciplined process of understanding what you're actually working with — its structure, its quality, its quirks, its relationships — before you build anything on top of it.

Skipping EDA is one of the most common and costly mistakes in applied ML. Models trained on data with undiscovered leakage, unnoticed outliers, or silent encoding errors produce results that look fine in development and fail in production. This chapter gives you the systematic process that prevents that outcome.

### EDA Framework and Workflow

"""
A REPEATABLE EDA WORKFLOW (apply this to every new dataset):

1. STRUCTURAL OVERVIEW
   - Shape, dtypes, memory usage
   - First/last/random rows
   - Duplicate detection

2. DATA QUALITY ASSESSMENT
   - Missing values (how much, where, why)
   - Inconsistent categories/encodings
   - Impossible/invalid values (negative ages, future dates)
   - Outliers

3. UNIVARIATE ANALYSIS
   - Distribution of each numeric variable
   - Frequency of each categorical variable
   - Summary statistics

4. BIVARIATE ANALYSIS
   - Relationships between pairs of variables
   - Correlation analysis
   - Relationship with the target variable (if supervised)

5. MULTIVARIATE ANALYSIS
   - Interactions between 3+ variables
   - Dimensionality reduction for visualization
   - Subgroup analysis

6. HYPOTHESIS GENERATION
   - What patterns suggest useful features?
   - What data quality issues need fixing before modeling?
   - What assumptions need verification?

This chapter walks through each stage with a complete, realistic dataset.
"""

### Setting Up: A Realistic Dataset

```py
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

sns.set_theme(style="whitegrid")
np.random.seed(42)

# Generate a realistic, intentionally messy customer churn dataset
def generate_realistic_dataset(n=2000):
    customer_ids = range(1, n+1)
    
    tenure_months = np.random.exponential(24, n).astype(int)
    tenure_months = np.clip(tenure_months, 0, 72)
    
    monthly_charges = np.random.normal(65, 25, n)
    monthly_charges = np.clip(monthly_charges, 18, 120)
    
    contract_types = np.random.choice(
        ["Month-to-month", "One year", "Two year"], n, p=[0.55, 0.25, 0.20]
    )
    
    payment_methods = np.random.choice(
        ["Electronic check", "Mailed check", "Bank transfer", "Credit card"],
        n, p=[0.35, 0.20, 0.22, 0.23]
    )
    
    internet_service = np.random.choice(
        ["DSL", "Fiber optic", "No"], n, p=[0.35, 0.45, 0.20]
    )
    
    # Churn probability depends meaningfully on several features (realistic signal)
    churn_logit = (
        -1.5
        + 0.04 * (24 - tenure_months)              # shorter tenure → more churn
        + 0.015 * (monthly_charges - 65)             # higher charges → more churn
        + np.where(contract_types == "Month-to-month", 1.2, 0)
        + np.where(payment_methods == "Electronic check", 0.5, 0)
        + np.random.normal(0, 0.8, n)                 # noise
    )
    churn_prob = 1 / (1 + np.exp(-churn_logit))
    churned = (np.random.random(n) < churn_prob).astype(int)
    
    age = np.random.normal(45, 15, n).astype(int)
    
    total_charges = tenure_months * monthly_charges + np.random.normal(0, 50, n)
    
    df = pd.DataFrame({
        "customer_id": customer_ids,
        "age": age,
        "tenure_months": tenure_months,
        "contract_type": contract_types,
        "payment_method": payment_methods,
        "internet_service": internet_service,
        "monthly_charges": monthly_charges,
        "total_charges": total_charges,
        "churned": churned
    })
    
    # ── Inject realistic data quality issues ──────────────────────────────
    
    # Missing values, not at random — more missing for newer customers
    missing_mask = (df["tenure_months"] < 3) & (np.random.random(n) < 0.4)
    df.loc[missing_mask, "total_charges"] = np.nan
    
    random_missing = np.random.random(n) < 0.03
    df.loc[random_missing, "age"] = np.nan
    
    # Inconsistent category casing (extremely common real-world issue)
    inconsistent_idx = np.random.choice(n, size=int(n*0.05), replace=False)
    df.loc[inconsistent_idx, "internet_service"] = df.loc[inconsistent_idx, "internet_service"].str.upper()
    
    # A few impossible values
    impossible_idx = np.random.choice(n, size=5, replace=False)
    df.loc[impossible_idx, "age"] = -1
    
    # Duplicate rows
    duplicates = df.sample(15, random_state=1)
    df = pd.concat([df, duplicates], ignore_index=True)
    
    # Outliers
    outlier_idx = np.random.choice(len(df), size=8, replace=False)
    df.loc[outlier_idx, "monthly_charges"] = np.random.uniform(500, 800, 8)
    
    return df

df = generate_realistic_dataset(2000)
print(f"Dataset created: {df.shape}")
```

### Stage 1: Structural Overview

```py
print("=" * 60)
print("  STAGE 1: STRUCTURAL OVERVIEW")
print("=" * 60)

# Basic shape and dtypes
print(f"\nShape: {df.shape[0]} rows, {df.shape[1]} columns")
print(f"\nColumn dtypes:")
print(df.dtypes)

# First/last rows
print(f"\nFirst 3 rows:")
print(df.head(3))

# Memory footprint
print(f"\nMemory usage: {df.memory_usage(deep=True).sum() / 1024:.1f} KB")

# Duplicate detection — including on a natural key, not just full-row
print(f"\nFull-row duplicates: {df.duplicated().sum()}")
print(f"Duplicate customer_ids: {df['customer_id'].duplicated().sum()}")

# Always check this — it determines whether customer_id can be trusted
# as a unique key for joins/merges downstream
if df['customer_id'].duplicated().sum() > 0:
    print("\n⚠ customer_id is NOT unique — investigate before using as a join key")
    print(df[df['customer_id'].duplicated(keep=False)].sort_values('customer_id').head(6))
```

### Stage 2: Data Quality Assessment

```py
print("\n" + "=" * 60)
print("  STAGE 2: DATA QUALITY ASSESSMENT")
print("=" * 60)

# ── Missing values: how much, and IS IT RANDOM? ──────────────────────────
missing_summary = pd.DataFrame({
    "missing_count": df.isnull().sum(),
    "missing_pct": (df.isnull().sum() / len(df) * 100).round(2)
})
missing_summary = missing_summary[missing_summary["missing_count"] > 0]
print(f"\nMissing values:\n{missing_summary}")

# CRITICAL: check WHETHER missingness correlates with other variables
# (Missing Not At Random vs Missing At Random vs Missing Completely At Random)
print("\nIs 'total_charges' missingness related to tenure?")
print(df.groupby(df["total_charges"].isnull())["tenure_months"].mean())
print("→ If missing rows have systematically different tenure, this is")
print("  NOT missing-at-random — naive imputation (e.g., filling with the")
print("  overall mean) would introduce bias. The pattern itself is a clue:")
print("  new customers likely haven't accumulated billing history yet.")

# ── Inconsistent categorical values ───────────────────────────────────────
print(f"\nUnique values in 'internet_service':")
print(df["internet_service"].value_counts())
print("→ 'DSL' and 'No' have inconsistent casing variants — needs standardization")

# ── Impossible/invalid values ─────────────────────────────────────────────
print(f"\nAge range: [{df['age'].min()}, {df['age'].max()}]")
invalid_age = df[df["age"] < 0]
print(f"Rows with impossible age (<0): {len(invalid_age)}")

print(f"\nMonthly charges range: [{df['monthly_charges'].min():.2f}, "
      f"{df['monthly_charges'].max():.2f}]")
print(f"95th percentile: {df['monthly_charges'].quantile(0.95):.2f}")
print("→ Max value is wildly inconsistent with the 95th percentile — likely outliers/errors")

# ── A comprehensive data quality function for reuse ───────────────────────
def data_quality_report(df: pd.DataFrame) -> dict:
    """Reusable comprehensive data quality check"""
    report = {
        "shape": df.shape,
        "duplicate_rows": df.duplicated().sum(),
        "missing_by_column": df.isnull().sum().to_dict(),
        "constant_columns": [c for c in df.columns if df[c].nunique() <= 1],
        "high_cardinality_columns": [
            c for c in df.select_dtypes(include="object").columns
            if df[c].nunique() > 50
        ],
        "numeric_summary": {}
    }
    
    for col in df.select_dtypes(include=[np.number]).columns:
        report["numeric_summary"][col] = {
            "min": df[col].min(),
            "max": df[col].max(),
            "mean": df[col].mean(),
            "negative_count": (df[col] < 0).sum() if df[col].min() < 0 else 0
        }
    
    return report

quality = data_quality_report(df)
print(f"\nConstant columns: {quality['constant_columns'] or 'None'}")
print(f"High cardinality columns: {quality['high_cardinality_columns'] or 'None'}")
```

### Stage 3: Univariate Analysis

```py
print("\n" + "=" * 60)
print("  STAGE 3: UNIVARIATE ANALYSIS")
print("=" * 60)

# ── Numeric variables ──────────────────────────────────────────────────────
numeric_cols = ["age", "tenure_months", "monthly_charges", "total_charges"]

print("\nDescriptive statistics:")
print(df[numeric_cols].describe().round(2))

fig, axes = plt.subplots(2, 4, figsize=(18, 8))

for idx, col in enumerate(numeric_cols):
    # Histogram with KDE
    sns.histplot(df[col].dropna(), kde=True, ax=axes[0, idx], color="steelblue")
    axes[0, idx].set_title(f"Distribution: {col}")
    axes[0, idx].axvline(df[col].mean(), color="red", linestyle="--", alpha=0.7)
    
    # Box plot for outlier visibility
    sns.boxplot(y=df[col].dropna(), ax=axes[1, idx], color="lightblue")
    axes[1, idx].set_title(f"Box plot: {col}")

plt.tight_layout()
plt.savefig("univariate_numeric.png", dpi=150)
plt.show()

# Skewness check — informs whether transformation might help
print("\nSkewness:")
for col in numeric_cols:
    skew = df[col].skew()
    interpretation = ("highly right-skewed" if skew > 1 else
                      "moderately right-skewed" if skew > 0.5 else
                      "approximately symmetric" if abs(skew) <= 0.5 else
                      "left-skewed")
    print(f"  {col:20s}: {skew:.3f} ({interpretation})")


# ── Categorical variables ──────────────────────────────────────────────────
categorical_cols = ["contract_type", "payment_method", "internet_service"]

fig, axes = plt.subplots(1, 3, figsize=(16, 5))

for idx, col in enumerate(categorical_cols):
    value_counts = df[col].value_counts()
    axes[idx].barh(value_counts.index, value_counts.values, color="teal")
    axes[idx].set_title(f"{col}\n({df[col].nunique()} unique values)")
    
    for i, v in enumerate(value_counts.values):
        axes[idx].text(v + max(value_counts.values)*0.01, i,
                       f"{v} ({v/len(df):.1%})", va="center", fontsize=8)

plt.tight_layout()
plt.savefig("univariate_categorical.png", dpi=150)
plt.show()

# Target variable distribution — critical for classification problems
print(f"\nTarget variable (churned) distribution:")
print(df["churned"].value_counts())
print(f"Churn rate: {df['churned'].mean():.2%}")
print("→ Note the class balance — this informs evaluation metric choice")
print("  (e.g., accuracy alone is misleading for imbalanced classes;")
print("  precision/recall/F1/AUC become more informative)")
```

### Stage 4: Bivariate Analysis

```py
print("\n" + "=" * 60)
print("  STAGE 4: BIVARIATE ANALYSIS")
print("=" * 60)

# ── Numeric vs Numeric: correlation ───────────────────────────────────────
fig, ax = plt.subplots(figsize=(8, 6))
correlation_matrix = df[numeric_cols + ["churned"]].corr()
mask = np.triu(np.ones_like(correlation_matrix, dtype=bool))
sns.heatmap(correlation_matrix, annot=True, fmt=".2f", cmap="coolwarm",
           center=0, mask=mask, square=True, ax=ax)
ax.set_title("Correlation Matrix")
plt.tight_layout()
plt.savefig("correlation_heatmap.png", dpi=150)
plt.show()

print("\nCorrelations with target (churned):")
print(correlation_matrix["churned"].sort_values(ascending=False))

# ── Numeric vs Categorical: does the distribution differ by group? ────────
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

sns.boxplot(data=df, x="contract_type", y="monthly_charges", ax=axes[0])
axes[0].set_title("Monthly Charges by Contract Type")
axes[0].tick_params(axis="x", rotation=15)

sns.boxplot(data=df, x="churned", y="tenure_months", ax=axes[1])
axes[1].set_title("Tenure by Churn Status")
axes[1].set_xticklabels(["Retained", "Churned"])

plt.tight_layout()
plt.savefig("numeric_vs_categorical.png", dpi=150)
plt.show()

print("\nTenure by churn status:")
print(df.groupby("churned")["tenure_months"].agg(["mean", "median", "std"]))
print("→ Churned customers have noticeably lower tenure — a strong")
print("  candidate predictive feature")

# ── Categorical vs Categorical: crosstabs and chi-square ─────────────────
crosstab = pd.crosstab(df["contract_type"], df["churned"], normalize="index")
print(f"\nChurn rate by contract type:\n{crosstab}")

fig, ax = plt.subplots(figsize=(8, 5))
crosstab.plot(kind="bar", stacked=True, ax=ax, color=["steelblue", "coral"])
ax.set_title("Churn Rate by Contract Type")
ax.set_ylabel("Proportion")
ax.legend(["Retained", "Churned"])
plt.tight_layout()
plt.savefig("churn_by_contract.png", dpi=150)
plt.show()

from scipy.stats import chi2_contingency
contingency = pd.crosstab(df["contract_type"], df["churned"])
chi2, p_value, dof, expected = chi2_contingency(contingency)
print(f"\nChi-square test (contract_type vs churned): "
      f"chi2={chi2:.2f}, p={p_value:.2e}")
print(f"→ {'Significant' if p_value < 0.05 else 'Not significant'} relationship "
      f"between contract type and churn")
```

### Stage 5: Multivariate Analysis

```py
print("\n" + "=" * 60)
print("  STAGE 5: MULTIVARIATE ANALYSIS")
print("=" * 60)

# ── Three-way relationship: tenure, charges, and churn together ──────────
fig, ax = plt.subplots(figsize=(9, 6))
scatter = ax.scatter(df["tenure_months"], df["monthly_charges"],
                     c=df["churned"], cmap="coolwarm", alpha=0.5, s=15)
ax.set_xlabel("Tenure (months)")
ax.set_ylabel("Monthly Charges")
ax.set_title("Tenure vs Monthly Charges, Colored by Churn")
plt.colorbar(scatter, label="Churned")
plt.tight_layout()
plt.savefig("multivariate_scatter.png", dpi=150)
plt.show()

# ── Subgroup analysis: does the tenure-churn relationship hold across
#    different contract types? (checking for Simpson's Paradox-style
#    confounding, as covered in Chapter 17) ───────────────────────────────
fig, ax = plt.subplots(figsize=(10, 6))
for contract in df["contract_type"].unique():
    subset = df[df["contract_type"] == contract]
    churn_by_tenure_bucket = subset.groupby(
        pd.cut(subset["tenure_months"], bins=6)
    )["churned"].mean()
    ax.plot(range(len(churn_by_tenure_bucket)), churn_by_tenure_bucket.values,
           marker="o", label=contract)

ax.set_xlabel("Tenure bucket (low to high)")
ax.set_ylabel("Churn rate")
ax.set_title("Churn Rate vs Tenure, Split by Contract Type\n"
            "(Checking whether the relationship is consistent across subgroups)")
ax.legend()
plt.tight_layout()
plt.savefig("subgroup_analysis.png", dpi=150)
plt.show()

# ── Faceted analysis using Seaborn ────────────────────────────────────────
g = sns.FacetGrid(df, col="contract_type", height=4, aspect=1)
g.map_dataframe(sns.scatterplot, x="tenure_months", y="monthly_charges",
                hue="churned", alpha=0.5, s=15)
g.add_legend()
g.fig.suptitle("Tenure vs Charges by Contract Type and Churn", y=1.05)
plt.savefig("facet_grid_analysis.png", dpi=150)
plt.show()
```

### The Correlation Trap (Connecting Back to Statistics)

```py
"""
RECALL FROM CHAPTER 16/17: correlation only measures LINEAR relationships,
and correlation between a feature and the target does NOT mean that
feature CAUSES the target outcome. Two specific traps to watch for
during EDA:
"""

print("\n" + "=" * 60)
print("  CORRELATION TRAPS IN EDA")
print("=" * 60)

# Trap 1: a feature can have near-zero LINEAR correlation but still
# be highly predictive via a non-linear relationship
np.random.seed(1)
x_nonlin = np.linspace(-5, 5, 500)
y_nonlin = x_nonlin**2 + np.random.normal(0, 2, 500)
linear_corr = np.corrcoef(x_nonlin, y_nonlin)[0,1]
print(f"\nLinear correlation for a U-shaped relationship: {linear_corr:.4f}")
print("→ Despite a clear, strong, deterministic relationship, linear")
print("  correlation badly understates it. ALWAYS visualize scatter plots —")
print("  don't rely on correlation coefficients alone.")

fig, ax = plt.subplots(figsize=(7,5))
ax.scatter(x_nonlin, y_nonlin, alpha=0.3, s=10)
ax.set_title(f"Correlation = {linear_corr:.3f}, but relationship is strong & clear")
plt.savefig("eda_correlation_trap.png", dpi=150)
plt.show()

# Trap 2: total_charges and tenure_months are likely highly correlated
# simply because total_charges = tenure * monthly_charges (by construction)
# — this is a "derived feature" trap, not a genuine independent signal
corr_tenure_total = df[["tenure_months", "total_charges"]].corr().iloc[0,1]
print(f"\nCorrelation between tenure_months and total_charges: {corr_tenure_total:.4f}")
print("→ This high correlation is MECHANICAL (total_charges is roughly")
print("  tenure × monthly rate), not a new independent insight. Including")
print("  both in a model risks multicollinearity without added information.")
```

### Generating a Professional EDA Report

```py
class EDAReportGenerator:
    """
    Generates a structured, reusable EDA summary —
    the kind of artifact that should accompany every dataset
    before modeling begins, for team communication and documentation.
    """
    
    def __init__(self, df: pd.DataFrame, target_col: str = None):
        self.df = df
        self.target_col = target_col
        self.findings = []
    
    def add_finding(self, category: str, finding: str, severity: str = "info"):
        self.findings.append({
            "category": category, "finding": finding, "severity": severity
        })
    
    def run_standard_checks(self) -> None:
        """Run a battery of standard checks and auto-populate findings"""
        
        # Duplicates
        dup_count = self.df.duplicated().sum()
        if dup_count > 0:
            self.add_finding("Data Quality",
                            f"{dup_count} duplicate rows found ({dup_count/len(self.df):.1%})",
                            "warning")
        
        # Missing values
        missing = self.df.isnull().sum()
        for col, count in missing[missing > 0].items():
            pct = count / len(self.df) * 100
            severity = "critical" if pct > 30 else "warning" if pct > 5 else "info"
            self.add_finding("Missing Data",
                            f"'{col}': {count} missing ({pct:.1f}%)", severity)
        
        # Outliers (IQR method) for numeric columns
        for col in self.df.select_dtypes(include=[np.number]).columns:
            q1, q3 = self.df[col].quantile([0.25, 0.75])
            iqr = q3 - q1
            outliers = self.df[(self.df[col] < q1 - 1.5*iqr) |
                               (self.df[col] > q3 + 1.5*iqr)]
            if len(outliers) > 0:
                pct = len(outliers) / len(self.df) * 100
                self.add_finding("Outliers",
                                f"'{col}': {len(outliers)} outliers ({pct:.1f}%) via IQR method",
                                "warning" if pct > 1 else "info")
        
        # Impossible values heuristic
        for col in self.df.select_dtypes(include=[np.number]).columns:
            if "age" in col.lower() and (self.df[col] < 0).any():
                self.add_finding("Data Validity",
                                f"'{col}' contains negative values — likely invalid",
                                "critical")
        
        # Class imbalance (if target specified and looks categorical)
        if self.target_col and self.df[self.target_col].nunique() <= 10:
            class_balance = self.df[self.target_col].value_counts(normalize=True)
            if class_balance.max() > 0.8:
                self.add_finding("Target Variable",
                                f"Severe class imbalance: {class_balance.to_dict()}",
                                "warning")
        
        # High cardinality categoricals
        for col in self.df.select_dtypes(include="object").columns:
            if self.df[col].nunique() > 50:
                self.add_finding("Feature Engineering",
                                f"'{col}' has {self.df[col].nunique()} unique values — "
                                f"consider grouping or hashing",
                                "info")
        
        # Inconsistent casing in categoricals
        for col in self.df.select_dtypes(include="object").columns:
            values = self.df[col].dropna().unique()
            lowered = set(str(v).lower() for v in values)
            if len(lowered) < len(values):
                self.add_finding("Data Quality",
                                f"'{col}' has inconsistent casing across categories",
                                "warning")
    
    def print_report(self) -> None:
        print("\n" + "=" * 65)
        print("  EDA SUMMARY REPORT")
        print("=" * 65)
        print(f"Dataset shape: {self.df.shape}")
        print(f"Target variable: {self.target_col or 'Not specified'}")
        
        severity_order = {"critical": 0, "warning": 1, "info": 2}
        sorted_findings = sorted(self.findings,
                                 key=lambda f: severity_order[f["severity"]])
        
        severity_icons = {"critical": "🔴", "warning": "🟡", "info": "🔵"}
        
        for finding in sorted_findings:
            icon = severity_icons[finding["severity"]]
            print(f"\n{icon} [{finding['category']}] {finding['finding']}")
        
        n_critical = sum(1 for f in self.findings if f["severity"] == "critical")
        n_warning = sum(1 for f in self.findings if f["severity"] == "warning")
        
        print("\n" + "-" * 65)
        print(f"SUMMARY: {n_critical} critical issues, {n_warning} warnings, "
              f"{len(self.findings) - n_critical - n_warning} informational notes")
        print("=" * 65)


# Run the report generator on our dataset
reporter = EDAReportGenerator(df, target_col="churned")
reporter.run_standard_checks()
reporter.print_report()
```

### EDA Mini Project: Real Estate Dataset

```py
# real_estate_eda.py
# Complete end-to-end EDA on a realistic housing dataset
# Demonstrates the full 6-stage framework on a regression problem

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

sns.set_theme(style="whitegrid")
np.random.seed(7)


def generate_housing_dataset(n=1500):
    """Generate a realistic housing price dataset with genuine signal,
    realistic noise, and intentional data quality issues"""
    
    neighborhoods = np.random.choice(
        ["Downtown", "Suburb_A", "Suburb_B", "Rural", "Waterfront"],
        n, p=[0.25, 0.25, 0.20, 0.15, 0.15]
    )
    
    sqft = np.random.gamma(shape=8, scale=250, size=n)
    sqft = np.clip(sqft, 400, 6000)
    
    bedrooms = np.clip(np.round(sqft / 600 + np.random.normal(0, 0.7, n)), 1, 7).astype(int)
    bathrooms = np.clip(np.round(bedrooms * 0.75 + np.random.normal(0, 0.5, n)), 1, 6)
    
    year_built = np.random.randint(1950, 2024, n)
    age = 2024 - year_built
    
    neighborhood_premium = {
        "Downtown": 1.4, "Suburb_A": 1.1, "Suburb_B": 1.0,
        "Rural": 0.7, "Waterfront": 1.8
    }
    premium = np.array([neighborhood_premium[nb] for nb in neighborhoods])
    
    base_price = (
        sqft * 150
        + bedrooms * 8000
        + bathrooms * 5000
        - age * 300
    )
    price = base_price * premium * np.random.normal(1, 0.12, n)
    price = np.clip(price, 50000, None)
    
    has_garage = np.random.choice([0, 1], n, p=[0.3, 0.7])
    has_pool = np.random.choice([0, 1], n, p=[0.85, 0.15])
    
    days_on_market = np.random.exponential(30, n).astype(int)
    
    df = pd.DataFrame({
        "property_id": range(1, n+1),
        "neighborhood": neighborhoods,
        "sqft": sqft.round(0),
        "bedrooms": bedrooms,
        "bathrooms": bathrooms,
        "year_built": year_built,
        "has_garage": has_garage,
        "has_pool": has_pool,
        "days_on_market": days_on_market,
        "price": price.round(0)
    })
    
    # Data quality issues
    missing_idx = np.random.choice(n, size=int(n*0.04), replace=False)
    df.loc[missing_idx, "bathrooms"] = np.nan
    
    outlier_idx = np.random.choice(n, size=5, replace=False)
    df.loc[outlier_idx, "price"] = df.loc[outlier_idx, "price"] * 8   # data entry errors
    
    duplicate_rows = df.sample(10, random_state=2)
    df = pd.concat([df, duplicate_rows], ignore_index=True)
    
    return df


def run_full_eda(df: pd.DataFrame, target_col: str) -> None:
    """Execute the complete 6-stage EDA framework"""
    
    print("█" * 65)
    print("  COMPLETE EDA: REAL ESTATE PRICE DATASET")
    print("█" * 65)
    
    # ── STAGE 1: Structural Overview ──────────────────────────────────────
    print(f"\n{'─'*65}\nSTAGE 1: STRUCTURAL OVERVIEW\n{'─'*65}")
    print(f"Shape: {df.shape}")
    print(f"\nDtypes:\n{df.dtypes}")
    print(f"\nDuplicate rows: {df.duplicated().sum()}")
    print(f"Duplicate property_ids: {df['property_id'].duplicated().sum()}")
    
    # ── STAGE 2: Data Quality ─────────────────────────────────────────────
    print(f"\n{'─'*65}\nSTAGE 2: DATA QUALITY\n{'─'*65}")
    missing = df.isnull().sum()
    print(f"Missing values:\n{missing[missing > 0]}")
    
    print(f"\nPrice statistics (checking for impossible/outlier values):")
    print(df["price"].describe())
    price_z = np.abs((df["price"] - df["price"].mean()) / df["price"].std())
    extreme_prices = df[price_z > 4]
    print(f"\nExtreme price outliers (z>4): {len(extreme_prices)} rows")
    if len(extreme_prices) > 0:
        print(extreme_prices[["property_id", "sqft", "neighborhood", "price"]])
    
    # ── STAGE 3: Univariate Analysis ─────────────────────────────────────
    print(f"\n{'─'*65}\nSTAGE 3: UNIVARIATE ANALYSIS\n{'─'*65}")
    
    numeric_features = ["sqft", "bedrooms", "bathrooms", "year_built",
                        "days_on_market", "price"]
    print(df[numeric_features].describe().round(1))
    
    fig, axes = plt.subplots(2, 3, figsize=(16, 9))
    for idx, col in enumerate(numeric_features):
        ax = axes[idx//3, idx%3]
        sns.histplot(df[col].dropna(), kde=True, ax=ax, color="steelblue")
        ax.set_title(col)
    plt.tight_layout()
    plt.savefig("housing_univariate.png", dpi=150)
    plt.show()
    
    print(f"\nNeighborhood distribution:\n{df['neighborhood'].value_counts()}")
    
    print(f"\nPrice skewness: {df['price'].skew():.3f}")
    print(f"Log(price) skewness: {np.log(df['price']).skew():.3f}")
    print("→ Price is right-skewed (common for monetary values); log")
    print("  transformation substantially reduces skew — worth considering")
    print("  for modeling, especially with linear models")
    
    # ── STAGE 4: Bivariate Analysis ───────────────────────────────────────
    print(f"\n{'─'*65}\nSTAGE 4: BIVARIATE ANALYSIS (vs price)\n{'─'*65}")
    
    # Remove extreme outliers for cleaner visualization (but keep noted!)
    df_clean_viz = df[price_z <= 4].copy()
    
    fig, axes = plt.subplots(2, 3, figsize=(16, 9))
    
    axes[0,0].scatter(df_clean_viz["sqft"], df_clean_viz["price"], alpha=0.3, s=10)
    axes[0,0].set_xlabel("sqft"); axes[0,0].set_ylabel("price")
    axes[0,0].set_title("Price vs Square Footage")
    
    sns.boxplot(data=df_clean_viz, x="bedrooms", y="price", ax=axes[0,1])
    axes[0,1].set_title("Price vs Bedrooms")
    
    sns.boxplot(data=df_clean_viz, x="neighborhood", y="price", ax=axes[0,2])
    axes[0,2].set_title("Price vs Neighborhood")
    axes[0,2].tick_params(axis="x", rotation=30)
    
    axes[1,0].scatter(df_clean_viz["year_built"], df_clean_viz["price"], alpha=0.3, s=10)
    axes[1,0].set_xlabel("year_built"); axes[1,0].set_ylabel("price")
    axes[1,0].set_title("Price vs Year Built")
    
    sns.boxplot(data=df_clean_viz, x="has_pool", y="price", ax=axes[1,1])
    axes[1,1].set_title("Price vs Has Pool")
    
    sns.scatterplot(data=df_clean_viz, x="days_on_market", y="price",
                    alpha=0.3, s=10, ax=axes[1,2])
    axes[1,2].set_title("Price vs Days on Market")
    
    plt.tight_layout()
    plt.savefig("housing_bivariate.png", dpi=150)
    plt.show()
    
    correlations = df_clean_viz[numeric_features].corr()["price"].sort_values(ascending=False)
    print(f"\nCorrelation with price:\n{correlations}")
    
    # ── STAGE 5: Multivariate Analysis ────────────────────────────────────
    print(f"\n{'─'*65}\nSTAGE 5: MULTIVARIATE ANALYSIS\n{'─'*65}")
    
    fig, ax = plt.subplots(figsize=(9,6))
    scatter = ax.scatter(df_clean_viz["sqft"], df_clean_viz["price"],
                         c=df_clean_viz["neighborhood"].astype("category").cat.codes,
                         cmap="tab10", alpha=0.5, s=15)
    ax.set_xlabel("sqft"); ax.set_ylabel("price")
    ax.set_title("Price vs Sqft, Colored by Neighborhood\n"
                "(Does the sqft-price relationship hold across neighborhoods?)")
    plt.tight_layout()
    plt.savefig("housing_multivariate.png", dpi=150)
    plt.show()
    
    # Per-neighborhood price-per-sqft — checking for hidden subgroup structure
    df_clean_viz["price_per_sqft"] = df_clean_viz["price"] / df_clean_viz["sqft"]
    print(f"\nPrice per sqft by neighborhood:")
    print(df_clean_viz.groupby("neighborhood")["price_per_sqft"].agg(["mean","std"]).round(2))
    
    # ── STAGE 6: Hypothesis Generation ────────────────────────────────────
    print(f"\n{'─'*65}\nSTAGE 6: HYPOTHESIS GENERATION & NEXT STEPS\n{'─'*65}")
    print("""
    KEY FINDINGS AND ACTIONABLE NEXT STEPS:
    
    1. sqft shows the strongest linear relationship with price — primary
       predictive feature, but the neighborhood-specific price-per-sqft
       analysis reveals neighborhood STRONGLY moderates this relationship
       (Waterfront commands a major premium per sqft) → consider an
       INTERACTION TERM between sqft and neighborhood in modeling
    
    2. price is right-skewed → log-transform price as the modeling
       target, or use a model robust to skew (tree-based methods)
    
    3. 5 extreme price outliers identified (8x typical value) — these
       look like DATA ENTRY ERRORS (e.g., extra digit) rather than
       genuine luxury properties; investigate before deciding whether
       to correct, cap, or remove
    
    4. bathrooms has ~4% missing — investigate whether missingness
       correlates with property age or type before choosing an
       imputation strategy
    
    5. 10 duplicate rows found — remove before modeling to avoid
       train/test leakage if duplicates could end up split across sets
    
    6. year_built shows a NEGATIVE relationship with price (older →
       cheaper) — but check for non-linearity (historic homes in
       Downtown may reverse this trend) before assuming a simple
       linear effect
    """)


housing_df = generate_housing_dataset(1500)
run_full_eda(housing_df, target_col="price")
```

### Common Mistakes

### Jumping Straight to Modeling

"""
The single most common EDA mistake: skipping it entirely, or doing a
cursory df.describe() and immediately fitting a model. This guarantees
that any data quality issues, leakage, or surprising distributions
get discovered ONLY after a model underperforms — far more expensive
to debug at that stage.
"""

### Removing Outliers Without Investigation

"""
WRONG: automatically dropping every point flagged by an IQR or z-score
rule without looking at WHY they're outliers.

CORRECT: investigate each outlier candidate. Some are genuine data
entry errors (fix or remove). Some are rare-but-real events (a
legitimate luxury property) that may be exactly what the model needs
to learn about, depending on the use case. Removing real extreme
values can silently bias the model against an entire valid segment.
"""

### Confusing Correlation Strength With Importance

"""
A feature with low LINEAR correlation to the target might still be
highly important via non-linear relationships or interactions — this
is exactly why visual inspection (scatter plots, the U-shaped example
in this chapter) matters alongside correlation coefficients, and why
tree-based feature importance or mutual information are sometimes
better EDA tools than Pearson correlation alone.
"""

### Not Checking for Data Leakage During EDA

"""
EDA is your FIRST opportunity to catch leakage — e.g., a feature that
is suspiciously perfectly correlated with the target, or a feature
that could only be known AFTER the target outcome occurred (like
'total_charges' being partly determined by tenure, which is itself
related to whether a customer is still active). Catching this during
EDA is far cheaper than catching it after a model achieves suspiciously
perfect validation performance.
"""

### Interview Questions

### Beginner Level

What is EDA and why is it an essential step before modeling?

EDA (Exploratory Data Analysis) is the systematic process of examining a dataset's structure, quality, and relationships before building any model. It's essential because it surfaces data quality issues (missing values, duplicates, inconsistent encodings, outliers), reveals which features actually relate to the target, and helps form hypotheses about useful feature engineering — catching these issues during EDA is far cheaper than discovering them after a model has already been trained and deployed, by which point debugging is much more expensive and the cost of errors is much higher.

What is the difference between univariate, bivariate, and multivariate analysis?

Univariate analysis examines one variable at a time (its distribution, central tendency, spread). Bivariate analysis examines the relationship between exactly two variables (e.g., a scatter plot, correlation, or a box plot of a numeric variable split by a categorical one). Multivariate analysis examines relationships among three or more variables simultaneously, often to detect interactions, confounding, or subgroup effects that aren't visible when looking at variables only two at a time.

Why should you visualize data rather than relying only on summary statistics?

Summary statistics (mean, correlation) can be highly misleading on their own — the same mean and standard deviation can come from wildly different distributions (this is sometimes called the "Datasaurus Dozen" phenomenon), and a near-zero correlation coefficient can still hide a strong, clear non-linear relationship. Visualizations like histograms, scatter plots, and box plots reveal shape, outliers, multimodality, and non-linear patterns that single numbers cannot capture.

### Intermediate Level

Explain how you would investigate whether missing data in a dataset is "missing completely at random" versus systematically related to other variables, and why this distinction matters.

I would compare the distribution of other variables between rows where the target column IS missing versus rows where it is NOT missing — for example, grouping by the missingness indicator and comparing means/distributions of other features. If those distributions differ meaningfully (e.g., missing "total_charges" values cluster among customers with very low tenure), the missingness is NOT random — it's informative and related to the underlying data generating process. This distinction matters because naive imputation strategies (like filling with the overall mean) assume missingness is unrelated to other variables; when that assumption is violated, naive imputation introduces systematic bias into the dataset, and more careful strategies (group-based imputation, or even treating "missingness" itself as a feature) become necessary.

A feature in your dataset has a Pearson correlation of 0.02 with your target variable. Does this mean the feature is unimportant? Explain.

Not necessarily. Pearson correlation only captures LINEAR relationships. A feature could have a strong U-shaped, periodic, or otherwise non-linear relationship with the target while still showing near-zero linear correlation — the classic example being y = x², which has zero correlation with x despite a perfect deterministic relationship. Additionally, a feature might be unimportant on its own but highly informative in INTERACTION with another feature (e.g., its effect on the target might flip sign depending on a categorical group). Before discarding a feature, I would visualize its relationship with the target directly (scatter plot, or the target's mean across binned values of the feature) and consider non-linear correlation measures like mutual information or Spearman's rank correlation, or check tree-based feature importance, which can capture non-linear and interaction effects that Pearson correlation misses entirely.

How would you use EDA to detect potential data leakage before training a model?

I would look for features that are suspiciously highly correlated with the target (near-perfect correlation is a red flag, since real-world predictive relationships are rarely that clean), and critically examine each feature's TIMING — asking "could this feature's value only be known or fully determined AFTER the target outcome already occurred?" For example, in a churn prediction problem, a feature like "cancellation_reason" would only exist for customers who already churned, making it leakage if included as a predictor. I'd also check whether any feature is mathematically DERIVED from the target or from other features in a way that encodes the answer (e.g., a "total refunds" feature that's only non-zero for churned customers in this specific business). EDA — specifically bivariate analysis against the target and careful feature-by-feature reasoning about data generation timing — is the cheapest and earliest point to catch these issues, well before a suspiciously perfect validation score during modeling forces a more expensive retroactive investigation.

### Advanced Level

Design a systematic EDA process for a dataset with 500+ features where manual inspection of every variable is impractical. What automated techniques would you prioritize?

With 500+ features, I would prioritize automated triage before any manual deep-dive: first, compute and flag constant or near-constant columns (zero variance, providing no signal), extremely high-missingness columns (above some threshold like 50%), and high-cardinality categorical columns that may need special encoding treatment. Second, compute pairwise correlations among all numeric features to identify and flag highly redundant feature clusters (multicollinearity candidates) using something like a correlation threshold or hierarchical clustering on the correlation matrix, reducing 500 features to a smaller set of representative ones for deeper manual review. Third, use a fast, robust model (like a Random Forest or LightGBM) trained on the full feature set purely as an EDA TOOL — its feature importance rankings (or SHAP values) give a principled, automated way to identify the most promising features for the manual deep-dive, rather than treating every feature with equal manual attention. Fourth, automate the data-quality battery (missingness, outlier detection via IQR/z-score, casing/encoding inconsistencies) across every column and generate a single prioritized report — similar to the EDAReportGenerator class built in this chapter — sorted by severity, so manual effort concentrates on the highest-impact issues first rather than reviewing all 500 features with uniform depth.

### Practical Exercises

Exercise 1: Download or generate a dataset with at least 8 columns and intentionally introduce 4 different types of data quality issues (missing values, duplicates, outliers, inconsistent categories). Run the complete 6-stage EDA framework from this chapter and document every finding.

Exercise 2: Find a real public dataset (Kaggle, UCI ML Repository) with a classification target. Perform full bivariate analysis between every categorical feature and the target using chi-square tests, and between every numeric feature and the target using appropriate statistical tests, ranking features by statistical significance and effect size.

Exercise 3: Construct a synthetic dataset specifically designed to fool correlation-based EDA — include at least one feature with strong non-linear (but zero-linear-correlation) relationship to the target, and one feature with high linear correlation that is actually pure data leakage. Write up how a careful EDA process would catch both issues.

Exercise 4: Extend the EDAReportGenerator class from this chapter to also detect and flag potential data leakage candidates (features with suspiciously high correlation with the target, above a configurable threshold) and multicollinearity among features (pairs with correlation above a configurable threshold).

Exercise 5: Using the housing dataset mini project in this chapter, perform a deeper subgroup analysis: for each neighborhood, fit a separate simple linear regression of price on sqft, and compare the slopes (price-per-sqft) across neighborhoods. Visualize all regression lines on one plot. Discuss what this reveals about whether a single global model or per-neighborhood models would better capture the relationship.

### Mini Project: Automated EDA Pipeline Tool

```py
# automated_eda_pipeline.py
# A complete, reusable, automated EDA pipeline that can be pointed at
# any new tabular dataset and produce a structured report + visualizations
# Brings together every concept from this chapter into one tool

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from pathlib import Path
from typing import Optional, List, Dict
from scipy.stats import chi2_contingency, f_oneway

sns.set_theme(style="whitegrid")


class AutomatedEDA:
    """
    A complete, reusable EDA pipeline implementing every stage
    of the framework covered in this chapter, automatically adapting
    to the dataset's actual column types.
    """
    
    def __init__(self, df: pd.DataFrame, target_col: Optional[str] = None,
                 output_dir: str = "eda_output"):
        self.df = df.copy()
        self.target_col = target_col
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(exist_ok=True, parents=True)
        
        self.numeric_cols = [
            c for c in self.df.select_dtypes(include=[np.number]).columns
            if c != target_col
        ]
        self.categorical_cols = [
            c for c in self.df.select_dtypes(include=["object", "category"]).columns
            if c != target_col
        ]
        
        self.is_classification_target = (
            target_col is not None and
            self.df[target_col].nunique() <= 10
        )
        
        self.findings: List[Dict] = []
    
    def _log(self, category: str, message: str, severity: str = "info"):
        self.findings.append({"category": category, "message": message,
                              "severity": severity})
        icon = {"critical": "🔴", "warning": "🟡", "info": "🔵"}[severity]
        print(f"{icon} [{category}] {message}")
    
    # ── Stage 1 ──────────────────────────────────────────────────────────
    def structural_overview(self):
        print("\n" + "="*60 + "\nSTAGE 1: STRUCTURAL OVERVIEW\n" + "="*60)
        print(f"Shape: {self.df.shape}")
        print(f"Numeric columns ({len(self.numeric_cols)}): {self.numeric_cols}")
        print(f"Categorical columns ({len(self.categorical_cols)}): {self.categorical_cols}")
        
        dup_count = self.df.duplicated().sum()
        if dup_count > 0:
            self._log("Duplicates", f"{dup_count} duplicate rows ({dup_count/len(self.df):.1%})",
                      "warning")
    
    # ── Stage 2 ──────────────────────────────────────────────────────────
    def data_quality_assessment(self):
        print("\n" + "="*60 + "\nSTAGE 2: DATA QUALITY\n" + "="*60)
        
        missing = self.df.isnull().sum()
        for col, count in missing[missing > 0].items():
            pct = count / len(self.df) * 100
            severity = "critical" if pct > 30 else "warning" if pct > 5 else "info"
            self._log("Missing Data", f"'{col}': {count} missing ({pct:.1f}%)", severity)
        
        for col in self.numeric_cols:
            q1, q3 = self.df[col].quantile([0.25, 0.75])
            iqr = q3 - q1
            if iqr > 0:
                outliers = ((self.df[col] < q1-1.5*iqr) | (self.df[col] > q3+1.5*iqr)).sum()
                if outliers > 0:
                    pct = outliers/len(self.df)*100
                    self._log("Outliers", f"'{col}': {outliers} outliers ({pct:.1f}%)",
                              "warning" if pct > 2 else "info")
        
        for col in self.categorical_cols:
            values = self.df[col].dropna().astype(str).unique()
            if len(set(v.lower() for v in values)) < len(values):
                self._log("Inconsistent Categories",
                          f"'{col}' has inconsistent casing", "warning")
            if self.df[col].nunique() > 50:
                self._log("High Cardinality",
                          f"'{col}' has {self.df[col].nunique()} unique values", "info")
        
        if self.target_col and self.is_classification_target:
            balance = self.df[self.target_col].value_counts(normalize=True)
            if balance.max() > 0.85:
                self._log("Class Imbalance",
                          f"Target distribution: {balance.round(3).to_dict()}", "warning")
    
    # ── Stage 3 ──────────────────────────────────────────────────────────
    def univariate_analysis(self):
        print("\n" + "="*60 + "\nSTAGE 3: UNIVARIATE ANALYSIS\n" + "="*60)
        
        if self.numeric_cols:
            n = len(self.numeric_cols)
            cols = min(3, n)
            rows = (n + cols - 1) // cols
            fig, axes = plt.subplots(rows, cols, figsize=(5*cols, 4*rows))
            axes = np.array(axes).flatten() if n > 1 else [axes]
            
            for idx, col in enumerate(self.numeric_cols):
                sns.histplot(self.df[col].dropna(), kde=True, ax=axes[idx], color="steelblue")
                axes[idx].set_title(f"{col} (skew={self.df[col].skew():.2f})")
            for idx in range(n, len(axes)):
                axes[idx].set_visible(False)
            
            plt.tight_layout()
            plt.savefig(self.output_dir / "univariate_numeric.png", dpi=150)
            plt.close()
        
        if self.categorical_cols:
            n = len(self.categorical_cols)
            cols = min(2, n)
            rows = (n + cols - 1) // cols
            fig, axes = plt.subplots(rows, cols, figsize=(7*cols, 4*rows))
            axes = np.array(axes).flatten() if n > 1 else [axes]
            
            for idx, col in enumerate(self.categorical_cols):
                top_values = self.df[col].value_counts().head(10)
                axes[idx].barh(top_values.index.astype(str), top_values.values, color="teal")
                axes[idx].set_title(col)
                axes[idx].invert_yaxis()
            for idx in range(n, len(axes)):
                axes[idx].set_visible(False)
            
            plt.tight_layout()
            plt.savefig(self.output_dir / "univariate_categorical.png", dpi=150)
            plt.close()
        
        print(f"Plots saved to {self.output_dir}/")
    
    # ── Stage 4 ──────────────────────────────────────────────────────────
    def bivariate_analysis(self):
        print("\n" + "="*60 + "\nSTAGE 4: BIVARIATE ANALYSIS\n" + "="*60)
        
        if len(self.numeric_cols) > 1:
            fig, ax = plt.subplots(figsize=(8, 6))
            corr = self.df[self.numeric_cols].corr()
            mask = np.triu(np.ones_like(corr, dtype=bool))
            sns.heatmap(corr, annot=True, fmt=".2f", cmap="coolwarm", center=0,
                       mask=mask, square=True, ax=ax)
            plt.tight_layout()
            plt.savefig(self.output_dir / "correlation_heatmap.png", dpi=150)
            plt.close()
        
        if self.target_col:
            self._analyze_target_relationships()
    
    def _analyze_target_relationships(self):
        print(f"\nRelationships with target '{self.target_col}':")
        
        if self.is_classification_target:
            # Numeric features: ANOVA / mean comparison across target classes
            for col in self.numeric_cols:
                groups = [self.df[self.df[self.target_col]==c][col].dropna()
                         for c in self.df[self.target_col].unique()]
                groups = [g for g in groups if len(g) > 1]
                if len(groups) >= 2:
                    try:
                        f_stat, p_val = f_oneway(*groups)
                        sig = "***" if p_val < 0.05 else ""
                        print(f"  {col}: ANOVA p={p_val:.4f} {sig}")
                    except Exception:
                        pass
            
            # Categorical features: chi-square test
            for col in self.categorical_cols:
                contingency = pd.crosstab(self.df[col], self.df[self.target_col])
                try:
                    chi2, p_val, _, _ = chi2_contingency(contingency)
                    sig = "***" if p_val < 0.05 else ""
                    print(f"  {col}: Chi-square p={p_val:.4e} {sig}")
                except Exception:
                    pass
        else:
            # Numeric target: correlation
            correlations = self.df[self.numeric_cols + [self.target_col]].corr()[self.target_col]
            correlations = correlations.drop(self.target_col).sort_values(
                key=abs, ascending=False
            )
            print(f"  Correlations with {self.target_col}:\n{correlations}")
    
    # ── Orchestration ────────────────────────────────────────────────────
    def run_full_pipeline(self):
        self.structural_overview()
        self.data_quality_assessment()
        self.univariate_analysis()
        self.bivariate_analysis()
        self._print_summary()
    
    def _print_summary(self):
        print("\n" + "="*60 + "\nEDA PIPELINE SUMMARY\n" + "="*60)
        n_critical = sum(1 for f in self.findings if f["severity"]=="critical")
        n_warning = sum(1 for f in self.findings if f["severity"]=="warning")
        print(f"Critical issues: {n_critical}")
        print(f"Warnings: {n_warning}")
        print(f"Total findings logged: {len(self.findings)}")
        print(f"Visualizations saved to: {self.output_dir}/")
        print("="*60)


if __name__ == "__main__":
    # Reuse the churn dataset generator from earlier in this chapter
    df_demo = generate_realistic_dataset(2000)
    
    pipeline = AutomatedEDA(df_demo, target_col="churned", output_dir="eda_output")
    pipeline.run_full_pipeline()
```

### Chapter Summary

- A systematic 6-stage EDA framework (structural overview → data quality → univariate → bivariate → multivariate → hypothesis generation) ensures nothing important gets missed

- Always check whether missing data is random or systematically related to other variables — this determines the correct imputation strategy

- Correlation coefficients only capture linear relationships; always pair them with visualizations to catch non-linear patterns

- Outliers should be investigated, not automatically removed — some are errors, others are genuine and informative extreme cases

- Multivariate and subgroup analysis can reveal relationships (and confounders, recalling Simpson's Paradox from Chapter 17) invisible in univariate or bivariate views alone

- EDA is the earliest and cheapest opportunity to catch data leakage — suspiciously high correlations and features that couldn't be known before the target outcome are red flags

- A reusable, automated EDA reporting tool (like the EDAReportGenerator and AutomatedEDA classes built in this chapter) scales the discipline of EDA to large feature sets and makes findings shareable across a team

- Real estate, churn, and virtually every other practical ML dataset benefit from the exact same systematic process — the framework generalizes regardless of domain

### Cheat Sheet

# Structural overview
df.shape, df.dtypes, df.head(), df.duplicated().sum()

# Data quality
df.isnull().sum()
df.groupby(df[col].isnull())[other_col].mean()   # check MAR vs MNAR
(df[col] < lower) | (df[col] > upper)              # outlier flag (IQR)

# Univariate
df[col].describe(), df[col].skew()
sns.histplot(df[col], kde=True)
df[cat_col].value_counts(normalize=True)

# Bivariate
df[numeric_cols].corr()
sns.boxplot(data=df, x=cat_col, y=num_col)
pd.crosstab(df[cat1], df[cat2], normalize="index")
chi2_contingency(pd.crosstab(df[cat1], df[cat2]))
f_oneway(*[df[df[target]==c][col] for c in classes])

# Multivariate
plt.scatter(df[x], df[y], c=df[hue_col])
sns.FacetGrid(df, col=group_col).map_dataframe(sns.scatterplot, x=x, y=y)

# Leakage check
df[numeric_cols + [target]].corr()[target]   # flag near-1.0 correlations

### Revision Notes

- Always run the full 6-stage framework — don't skip straight to modeling

- MAR vs MNAR: compare other variables' distributions across missing vs non-missing rows

- Correlation ≠ relationship strength — non-linear patterns can have near-zero linear correlation

- Outliers: investigate before removing — could be errors OR genuine rare events

- Subgroup analysis catches Simpson's Paradox-style confounding invisible in aggregate views

- Leakage red flags: near-perfect target correlation, features only knowable after the target outcome

- Derived features (e.g., total = rate × duration) cause mechanical, non-informative correlations

- Automate EDA reporting for large feature sets — manual review doesn't scale past ~30-50 columns

- Document EDA findings as a shareable artifact — they inform both feature engineering and modeling choices

### Further Reading

- "Exploratory Data Analysis" by John Tukey — the foundational text that named the field

- Pandas Profiling / ydata-profiling library: https://github.com/ydataai/ydata-profiling

- "Storytelling with Data" by Cole Nussbaumer Knaflic — for communicating EDA findings

- Sweetviz library for automated EDA comparison reports: https://github.com/fbdesignpro/sweetviz

- UCI Machine Learning Repository and Kaggle Datasets — practice datasets for EDA

### Assignment

Build a Complete Automated EDA Tool With HTML Report Output:

- Extend the AutomatedEDA class from this chapter to generate a single, shareable HTML report (using Python string templates or a library like Jinja2) combining all findings, statistics tables, and embedded visualizations

- Add a multivariate analysis stage to the class: automatically detect and visualize the top 3 most interesting subgroup relationships (e.g., where a bivariate relationship's strength or direction changes meaningfully across a categorical variable's groups)

- Add automated leakage detection: flag any feature with correlation above 0.95 with the target, and any pair of features with correlation above 0.95 with each other (multicollinearity)

- Add a "data quality score" — a single 0-100 summary metric combining missingness, duplicate rate, outlier rate, and detected inconsistencies, with clear documentation of how the score is computed

- Test your complete tool on three different public datasets (one classification, one regression, one with significant data quality issues) and include all three generated reports in your submission

- Write a short reflection: what EDA findings would you have missed without the systematic 6-stage framework, based on comparing your automated tool's output to what a quick df.describe() alone would have revealed

