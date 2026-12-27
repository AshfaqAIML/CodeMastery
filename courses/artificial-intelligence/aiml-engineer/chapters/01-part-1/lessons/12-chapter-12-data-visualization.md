---
lesson_id: AIML-ENGINEER-CH01-L12
title: "Data Visualization"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 28
order: 12
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-12-data-visualization"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Data Visualization

### Learning Objectives

By the end of this chapter you will be able to:

- Create publication-quality plots using Matplotlib's full API

- Build statistical visualizations using Seaborn

- Create interactive visualizations using Plotly

- Apply visualization best practices specific to ML/data science work

- Design an efficient EDA visualization workflow

- Choose the right chart type for different data and questions

- Build multi-panel figures for comprehensive data stories

### Introduction

A model's accuracy score tells you one number. A well-designed visualization tells you a story — where the model fails, which features matter, how the data is distributed, where outliers hide, whether your assumptions hold. Visualization is not decoration; it is diagnostic.

This chapter teaches the three pillars of the Python visualization stack: Matplotlib (the foundational, most flexible library), Seaborn (statistical visualization built on Matplotlib), and Plotly (interactive, web-ready visualizations). You will learn not just the syntax but the judgment to choose the right visualization for the right question.

### Matplotlib Fundamentals

### The Two Interfaces

```py
import matplotlib.pyplot as plt
import numpy as np

# Matplotlib has two APIs — understand both

# 1. pyplot (state-based) interface — quick and simple
x = np.linspace(0, 10, 100)
y = np.sin(x)

plt.figure(figsize=(8, 4))
plt.plot(x, y)
plt.title("Simple Sine Wave")
plt.xlabel("x")
plt.ylabel("sin(x)")
plt.show()


# 2. Object-oriented interface — RECOMMENDED for anything beyond a quick plot
fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(x, y)
ax.set_title("Simple Sine Wave (OO interface)")
ax.set_xlabel("x")
ax.set_ylabel("sin(x)")
plt.show()

# Why prefer the OO interface:
# - Explicit control over which axes you're modifying
# - Essential for multi-panel figures (subplots)
# - More predictable behavior in scripts/functions
# - Industry standard for production plotting code
```

### Basic Plot Types

fig, axes = plt.subplots(2, 3, figsize=(15, 8))

# Line plot — trends over continuous data
x = np.linspace(0, 4*np.pi, 100)
axes[0, 0].plot(x, np.sin(x), label="sin(x)", color="steelblue")
axes[0, 0].plot(x, np.cos(x), label="cos(x)", color="coral", linestyle="--")
axes[0, 0].set_title("Line Plot")
axes[0, 0].legend()
axes[0, 0].grid(alpha=0.3)

# Scatter plot — relationships between two variables
np.random.seed(42)
x_scatter = np.random.randn(200)
y_scatter = 2 * x_scatter + np.random.randn(200) * 0.5
axes[0, 1].scatter(x_scatter, y_scatter, alpha=0.6, c=x_scatter, cmap="viridis")
axes[0, 1].set_title("Scatter Plot")

# Bar chart — categorical comparisons
categories = ["BERT", "RoBERTa", "DistilBERT", "ALBERT"]
accuracies = [0.921, 0.938, 0.895, 0.915]
axes[0, 2].bar(categories, accuracies, color="teal")
axes[0, 2].set_title("Bar Chart")
axes[0, 2].set_ylim(0.85, 0.95)
axes[0, 2].tick_params(axis='x', rotation=45)

# Histogram — distribution of a single variable
data_hist = np.random.normal(100, 15, 1000)
axes[1, 0].hist(data_hist, bins=30, color="purple", alpha=0.7, edgecolor="black")
axes[1, 0].set_title("Histogram")
axes[1, 0].axvline(data_hist.mean(), color="red", linestyle="--", label="Mean")
axes[1, 0].legend()

# Box plot — distribution comparison across groups
box_data = [np.random.normal(0, std, 100) for std in [1, 2, 1.5, 3]]
axes[1, 1].boxplot(box_data, labels=["A", "B", "C", "D"])
axes[1, 1].set_title("Box Plot")

# Pie chart — proportions (use sparingly in professional contexts)
sizes = [35, 25, 20, 20]
labels = ["Class A", "Class B", "Class C", "Class D"]
axes[1, 2].pie(sizes, labels=labels, autopct="%1.1f%%", startangle=90)
axes[1, 2].set_title("Pie Chart")

plt.tight_layout()
plt.savefig("plot_types_overview.png", dpi=150, bbox_inches="tight")
plt.show()

### Customizing Plots

```py
fig, ax = plt.subplots(figsize=(10, 6))

epochs = np.arange(1, 51)
train_loss = 2.5 * np.exp(-0.08 * epochs) + np.random.normal(0, 0.02, 50)
val_loss = 2.5 * np.exp(-0.07 * epochs) + 0.1 + np.random.normal(0, 0.03, 50)

# Line styling
ax.plot(epochs, train_loss,
        color="#2E86AB",          # Hex color for precise control
        linewidth=2.5,
        linestyle="-",
        marker="o",
        markersize=3,
        markevery=5,              # Show marker every 5 points
        label="Training Loss")

ax.plot(epochs, val_loss,
        color="#E63946",
        linewidth=2.5,
        linestyle="--",
        marker="s",
        markersize=3,
        markevery=5,
        label="Validation Loss")

# Highlighting a region (e.g., overfitting zone)
overfit_start = 35
ax.axvspan(overfit_start, 50, alpha=0.15, color="red", label="Overfitting region")

# Annotations
best_epoch = np.argmin(val_loss) + 1
best_loss = val_loss.min()
ax.annotate(
    f"Best epoch: {best_epoch}\nLoss: {best_loss:.4f}",
    xy=(best_epoch, best_loss),
    xytext=(best_epoch + 8, best_loss + 0.3),
    arrowprops=dict(arrowstyle="->", color="black", lw=1.5),
    fontsize=10,
    bbox=dict(boxstyle="round,pad=0.3", facecolor="yellow", alpha=0.7)
)

# Titles and labels
ax.set_title("Training Progress: Loss Curves", fontsize=14, fontweight="bold")
ax.set_xlabel("Epoch", fontsize=12)
ax.set_ylabel("Loss", fontsize=12)

# Axis limits and ticks
ax.set_xlim(0, 51)
ax.set_ylim(0, max(train_loss.max(), val_loss.max()) * 1.1)
ax.set_xticks(np.arange(0, 51, 5))

# Grid and legend
ax.grid(True, alpha=0.3, linestyle=":")
ax.legend(loc="upper right", frameon=True, shadow=True, fontsize=10)

# Spines (removing top/right borders is a common professional touch)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)

plt.tight_layout()
plt.savefig("training_curves.png", dpi=150)
plt.show()
```

### Color Maps and Styling Systems

# Available built-in styles
print(plt.style.available[:10])

# Apply a professional style globally
plt.style.use("seaborn-v0_8-whitegrid")   # Clean, professional look

# Colormap usage — critical for heatmaps, scatter plots with continuous color
fig, axes = plt.subplots(1, 3, figsize=(15, 4))

data = np.random.rand(20, 20)

# Sequential colormap — for ordered data (low to high)
im1 = axes[0].imshow(data, cmap="viridis")
axes[0].set_title("Sequential: viridis")
plt.colorbar(im1, ax=axes[0])

# Diverging colormap — for data with meaningful midpoint (e.g., correlation)
correlation_like = data * 2 - 1   # Range [-1, 1]
im2 = axes[1].imshow(correlation_like, cmap="RdBu_r", vmin=-1, vmax=1)
axes[1].set_title("Diverging: RdBu_r")
plt.colorbar(im2, ax=axes[1])

# Qualitative colormap — for distinct categories (not ordered)
categorical_data = np.random.randint(0, 5, (20, 20))
im3 = axes[2].imshow(categorical_data, cmap="Set2")
axes[2].set_title("Qualitative: Set2")
plt.colorbar(im3, ax=axes[2])

plt.tight_layout()
plt.show()

# Reset to default style
plt.style.use("default")

### Subplots and Figures

```py
# Creating complex multi-panel figures — essential for ML reports

fig = plt.figure(figsize=(16, 10))

# GridSpec for irregular layouts
gs = fig.add_gridspec(3, 3, hspace=0.4, wspace=0.3)

# Large plot spanning multiple cells
ax_main = fig.add_subplot(gs[0:2, 0:2])
epochs = np.arange(1, 51)
train_loss = 2.5 * np.exp(-0.08 * epochs)
val_loss = 2.5 * np.exp(-0.07 * epochs) + 0.1
ax_main.plot(epochs, train_loss, label="Train")
ax_main.plot(epochs, val_loss, label="Validation")
ax_main.set_title("Loss Curves", fontweight="bold")
ax_main.legend()
ax_main.grid(alpha=0.3)

# Smaller side plot
ax_side1 = fig.add_subplot(gs[0, 2])
learning_rates = 0.001 * (0.95 ** epochs)
ax_side1.plot(epochs, learning_rates, color="green")
ax_side1.set_title("Learning Rate")

ax_side2 = fig.add_subplot(gs[1, 2])
accuracy = 1 - val_loss / val_loss.max()
ax_side2.plot(epochs, accuracy, color="orange")
ax_side2.set_title("Accuracy")

# Bottom row — three equal panels
ax_bottom1 = fig.add_subplot(gs[2, 0])
ax_bottom1.hist(np.random.normal(0, 1, 500), bins=20, color="steelblue")
ax_bottom1.set_title("Residual Distribution")

ax_bottom2 = fig.add_subplot(gs[2, 1])
confusion = np.array([[45, 5], [8, 42]])
ax_bottom2.imshow(confusion, cmap="Blues")
ax_bottom2.set_title("Confusion Matrix")
for i in range(2):
    for j in range(2):
        ax_bottom2.text(j, i, confusion[i, j], ha="center", va="center")

ax_bottom3 = fig.add_subplot(gs[2, 2])
features = ["age", "income", "score", "tenure"]
importance = [0.35, 0.28, 0.22, 0.15]
ax_bottom3.barh(features, importance, color="coral")
ax_bottom3.set_title("Feature Importance")

fig.suptitle("Model Training Dashboard", fontsize=16, fontweight="bold")
plt.savefig("training_dashboard.png", dpi=150, bbox_inches="tight")
plt.show()


# Simpler subplot patterns for common cases
fig, axes = plt.subplots(2, 2, figsize=(10, 8), sharex=True, sharey=False)

for idx, ax in enumerate(axes.flat):
    data = np.random.normal(idx, 1, 200)
    ax.hist(data, bins=20, alpha=0.7)
    ax.set_title(f"Distribution {idx+1}")

plt.tight_layout()
plt.show()
```

### Seaborn for Statistical Visualization

Seaborn builds on Matplotlib with statistical aggregation built in, better defaults, and tighter integration with Pandas DataFrames.

```py
import seaborn as sns
import pandas as pd

sns.set_theme(style="whitegrid", palette="muted")

# Generate sample ML dataset
np.random.seed(42)
n = 500
df = pd.DataFrame({
    "model": np.random.choice(["BERT", "RoBERTa", "DistilBERT"], n),
    "dataset_size": np.random.choice([1000, 5000, 10000, 50000], n),
    "accuracy": np.random.beta(8, 2, n),
    "training_time": np.random.gamma(5, 2, n),
    "learning_rate": np.random.choice([1e-5, 2e-5, 5e-5, 1e-4], n),
    "epochs": np.random.randint(1, 10, n)
})
df["accuracy"] = df["accuracy"].clip(0.6, 0.99)


# ── Distribution plots ────────────────────────────────────────────────────
fig, axes = plt.subplots(1, 3, figsize=(16, 4))

sns.histplot(df["accuracy"], kde=True, ax=axes[0], color="steelblue")
axes[0].set_title("Histogram + KDE")

sns.kdeplot(data=df, x="accuracy", hue="model", fill=True, ax=axes[1])
axes[1].set_title("KDE by Model")

sns.boxplot(data=df, x="model", y="accuracy", ax=axes[2])
axes[2].set_title("Box Plot by Model")

plt.tight_layout()
plt.show()


# ── Relationship plots ────────────────────────────────────────────────────
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

sns.scatterplot(data=df, x="training_time", y="accuracy",
                hue="model", size="epochs", sizes=(20, 200),
                alpha=0.6, ax=axes[0])
axes[0].set_title("Accuracy vs Training Time")

sns.regplot(data=df, x="training_time", y="accuracy",
           scatter_kws={"alpha": 0.3}, line_kws={"color": "red"},
           ax=axes[1])
axes[1].set_title("With Regression Line")

plt.tight_layout()
plt.show()


# ── Categorical plots ─────────────────────────────────────────────────────
fig, axes = plt.subplots(2, 2, figsize=(14, 10))

sns.barplot(data=df, x="model", y="accuracy", hue="model",
           legend=False, ax=axes[0,0], errorbar="sd")
axes[0,0].set_title("Bar Plot (mean + std error bars)")

sns.violinplot(data=df, x="model", y="accuracy", ax=axes[0,1])
axes[0,1].set_title("Violin Plot")

sns.boxenplot(data=df, x="model", y="training_time", ax=axes[1,0])
axes[1,0].set_title("Boxen Plot (letter-value)")

sns.stripplot(data=df, x="model", y="accuracy", alpha=0.4,
             jitter=True, ax=axes[1,1])
axes[1,1].set_title("Strip Plot")

plt.tight_layout()
plt.show()


# ── Matrix/heatmap plots ──────────────────────────────────────────────────
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

# Correlation heatmap — extremely common in EDA
numeric_df = df.select_dtypes(include=[np.number])
correlation = numeric_df.corr()
sns.heatmap(correlation, annot=True, cmap="coolwarm", center=0,
           fmt=".2f", square=True, ax=axes[0])
axes[0].set_title("Correlation Heatmap")

# Confusion matrix heatmap
confusion = np.array([[145, 8, 3], [5, 132, 9], [2, 6, 138]])
class_names = ["Negative", "Neutral", "Positive"]
sns.heatmap(confusion, annot=True, fmt="d", cmap="Blues",
           xticklabels=class_names, yticklabels=class_names,
           ax=axes[1])
axes[1].set_title("Confusion Matrix")
axes[1].set_xlabel("Predicted")
axes[1].set_ylabel("Actual")

plt.tight_layout()
plt.show()


# ── Pairplot and FacetGrid — multi-variable EDA ──────────────────────────
sample_df = df.sample(150, random_state=42)
pairplot = sns.pairplot(
    sample_df[["accuracy", "training_time", "epochs", "model"]],
    hue="model",
    diag_kind="kde",
    plot_kws={"alpha": 0.5}
)
pairplot.fig.suptitle("Pairplot: Multi-Variable Relationships", y=1.02)
plt.show()


# FacetGrid — small multiples across categories
g = sns.FacetGrid(df, col="model", row=None, height=4, aspect=1.2)
g.map(sns.histplot, "accuracy", kde=True)
g.set_titles("{col_name}")
g.fig.suptitle("Accuracy Distribution by Model", y=1.05)
plt.show()
```

### Plotly for Interactive Visualization

Plotly produces interactive, web-ready visualizations — ideal for dashboards and exploratory analysis where zooming, hovering, and filtering add value.

```py
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots

# Quick interactive plots with plotly.express
fig = px.scatter(
    df, x="training_time", y="accuracy",
    color="model", size="epochs",
    hover_data=["learning_rate", "dataset_size"],
    title="Interactive Model Comparison"
)
fig.update_layout(template="plotly_white")
fig.show()
# fig.write_html("interactive_scatter.html")   # Save for sharing


# Interactive line chart with range slider — ideal for training curves
epochs_range = np.arange(1, 101)
train_loss = 2.5 * np.exp(-0.05 * epochs_range) + np.random.normal(0, 0.02, 100)
val_loss = 2.5 * np.exp(-0.045 * epochs_range) + 0.15 + np.random.normal(0, 0.03, 100)

fig = go.Figure()
fig.add_trace(go.Scatter(x=epochs_range, y=train_loss,
                         mode="lines", name="Train Loss",
                         line=dict(color="steelblue", width=2)))
fig.add_trace(go.Scatter(x=epochs_range, y=val_loss,
                         mode="lines", name="Val Loss",
                         line=dict(color="crimson", width=2, dash="dash")))

fig.update_layout(
    title="Interactive Training Curves",
    xaxis_title="Epoch",
    yaxis_title="Loss",
    hovermode="x unified",           # Shows all values at hovered x position
    xaxis=dict(rangeslider=dict(visible=True)),
    template="plotly_white"
)
fig.show()


# 3D scatter — useful for visualizing embeddings or PCA results
np.random.seed(42)
n_points = 200
embedding_3d = np.random.randn(n_points, 3)
labels_3d = np.random.choice(["Class A", "Class B", "Class C"], n_points)

fig = px.scatter_3d(
    x=embedding_3d[:, 0], y=embedding_3d[:, 1], z=embedding_3d[:, 2],
    color=labels_3d,
    title="3D Embedding Visualization"
)
fig.show()


# Interactive heatmap with hover details
fig = px.imshow(
    correlation,
    text_auto=".2f",
    color_continuous_scale="RdBu_r",
    title="Interactive Correlation Heatmap"
)
fig.show()


# Dashboard-style multi-panel layout
fig = make_subplots(
    rows=2, cols=2,
    subplot_titles=("Loss Curves", "Accuracy", "Distribution", "Confusion Matrix"),
    specs=[[{"type": "scatter"}, {"type": "scatter"}],
           [{"type": "histogram"}, {"type": "heatmap"}]]
)

fig.add_trace(go.Scatter(x=epochs_range, y=train_loss, name="Train"),
             row=1, col=1)
fig.add_trace(go.Scatter(x=epochs_range, y=val_loss, name="Val"),
             row=1, col=1)

accuracy_curve = 1 - val_loss / val_loss.max()
fig.add_trace(go.Scatter(x=epochs_range, y=accuracy_curve, name="Accuracy"),
             row=1, col=2)

fig.add_trace(go.Histogram(x=df["accuracy"], name="Accuracy Dist"),
             row=2, col=1)

fig.add_trace(go.Heatmap(z=confusion, colorscale="Blues"),
             row=2, col=2)

fig.update_layout(height=700, title_text="Interactive ML Dashboard",
                  showlegend=False)
fig.show()
```

### Visualization Best Practices for AI/ML

# ── Principle 1: Choose the right chart for the data type ─────────────────
"""
DATA TYPE                  → CHART TYPE
─────────────────────────────────────────────────
Single distribution        → Histogram, KDE, box plot
Compare distributions      → Box plot, violin plot, overlaid KDE
Relationship (2 numeric)   → Scatter plot
Relationship (numeric+time)→ Line plot
Categorical comparison     → Bar chart
Part-to-whole              → Stacked bar (avoid pie for >5 categories)
Correlation matrix         → Heatmap
High-dimensional data      → PCA/t-SNE/UMAP scatter, pairplot
Hierarchical data          → Treemap, sunburst, dendrogram
Geographic data             → Choropleth, scatter on map
"""

# ── Principle 2: Always label axes and provide context ───────────────────
fig, ax = plt.subplots(figsize=(8, 5))

# BAD — no labels, no context, unclear meaning
ax.plot(np.random.randn(50).cumsum())

# GOOD — complete context
fig, ax = plt.subplots(figsize=(8, 5))
returns = np.random.randn(50).cumsum()
ax.plot(returns, color="steelblue", linewidth=2)
ax.set_title("Cumulative Model Performance Improvement Over Experiments",
            fontsize=13)
ax.set_xlabel("Experiment Number")
ax.set_ylabel("Cumulative Accuracy Gain (%)")
ax.axhline(0, color="gray", linestyle=":", alpha=0.7)
ax.grid(alpha=0.3)
plt.show()


# ── Principle 3: Be mindful of color choices ──────────────────────────────
# Use colorblind-safe palettes
colorblind_safe = sns.color_palette("colorblind")
sns.set_palette(colorblind_safe)

# Avoid red-green only distinctions (8% of men are red-green colorblind)
# Test: viridis, cividis, and colorblind palettes are safe choices


# ── Principle 4: Show uncertainty, don't hide it ──────────────────────────
fig, ax = plt.subplots(figsize=(8, 5))

epochs = np.arange(1, 21)
mean_accuracy = 0.7 + 0.015 * epochs
std_accuracy = 0.05 * np.exp(-0.1 * epochs) + 0.01

ax.plot(epochs, mean_accuracy, color="steelblue", linewidth=2, label="Mean Accuracy")
ax.fill_between(epochs,
               mean_accuracy - std_accuracy,
               mean_accuracy + std_accuracy,
               alpha=0.2, color="steelblue", label="±1 std (5 runs)")
ax.set_title("Model Accuracy with Uncertainty Bands")
ax.set_xlabel("Epoch")
ax.set_ylabel("Validation Accuracy")
ax.legend()
plt.show()


# ── Principle 5: Avoid chart junk and 3D when 2D suffices ─────────────────
# Avoid: unnecessary 3D bar charts, excessive gridlines, decorative elements
# Prefer: clean, minimal designs that highlight the data, not the decoration


# ── Principle 6: Sort categorical data meaningfully ───────────────────────
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

categories = ["DistilBERT", "ALBERT", "BERT", "ELECTRA", "RoBERTa"]
values = [0.895, 0.915, 0.921, 0.927, 0.938]

# BAD — alphabetical/arbitrary order obscures the pattern
axes[0].barh(categories, values, color="lightgray")
axes[0].set_title("Unsorted (harder to compare)")

# GOOD — sorted by value, pattern immediately visible
sorted_pairs = sorted(zip(categories, values), key=lambda x: x[1])
sorted_cats, sorted_vals = zip(*sorted_pairs)
colors = ["steelblue" if v == max(sorted_vals) else "lightsteelblue"
          for v in sorted_vals]
axes[1].barh(sorted_cats, sorted_vals, color=colors)
axes[1].set_title("Sorted by Value (best model highlighted)")

plt.tight_layout()
plt.show()

### EDA Visualization Workflow

```py
def comprehensive_eda_visualization(df: pd.DataFrame,
                                     target_col: str = None,
                                     numeric_cols: list = None,
                                     categorical_cols: list = None) -> None:
    """
    A systematic EDA visualization workflow.
    Run this as the first step on any new dataset.
    """
    if numeric_cols is None:
        numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
        if target_col in numeric_cols:
            numeric_cols.remove(target_col)
    
    if categorical_cols is None:
        categorical_cols = df.select_dtypes(include=["object", "category"]).columns.tolist()
    
    print(f"Numeric columns: {numeric_cols}")
    print(f"Categorical columns: {categorical_cols}")
    
    # 1. Missing data visualization
    fig, ax = plt.subplots(figsize=(10, 4))
    missing = df.isnull().sum().sort_values(ascending=False)
    missing = missing[missing > 0]
    if len(missing) > 0:
        ax.barh(missing.index, missing.values, color="crimson")
        ax.set_title("Missing Values by Column")
        ax.set_xlabel("Count")
        plt.tight_layout()
        plt.show()
    else:
        print("No missing values found")
    
    # 2. Distribution of numeric columns
    if numeric_cols:
        n_cols = min(3, len(numeric_cols))
        n_rows = (len(numeric_cols) + n_cols - 1) // n_cols
        fig, axes = plt.subplots(n_rows, n_cols, figsize=(5*n_cols, 4*n_rows))
        axes = np.array(axes).flatten() if n_rows*n_cols > 1 else [axes]
        
        for idx, col in enumerate(numeric_cols):
            sns.histplot(df[col].dropna(), kde=True, ax=axes[idx], color="steelblue")
            axes[idx].set_title(f"Distribution: {col}")
            axes[idx].axvline(df[col].mean(), color="red", linestyle="--",
                             alpha=0.7, label=f"Mean: {df[col].mean():.2f}")
            axes[idx].legend(fontsize=8)
        
        for idx in range(len(numeric_cols), len(axes)):
            axes[idx].set_visible(False)
        
        plt.tight_layout()
        plt.show()
    
    # 3. Correlation heatmap
    if len(numeric_cols) > 1:
        fig, ax = plt.subplots(figsize=(8, 6))
        corr = df[numeric_cols].corr()
        mask = np.triu(np.ones_like(corr, dtype=bool))   # Show only lower triangle
        sns.heatmap(corr, annot=True, fmt=".2f", cmap="coolwarm",
                   center=0, mask=mask, square=True, ax=ax)
        ax.set_title("Feature Correlation Matrix")
        plt.tight_layout()
        plt.show()
    
    # 4. Categorical distributions
    if categorical_cols:
        n_cols = min(2, len(categorical_cols))
        n_rows = (len(categorical_cols) + n_cols - 1) // n_cols
        fig, axes = plt.subplots(n_rows, n_cols, figsize=(7*n_cols, 4*n_rows))
        axes = np.array(axes).flatten() if n_rows*n_cols > 1 else [axes]
        
        for idx, col in enumerate(categorical_cols):
            value_counts = df[col].value_counts().head(10)
            axes[idx].barh(value_counts.index.astype(str), value_counts.values,
                          color="teal")
            axes[idx].set_title(f"Top Values: {col}")
            axes[idx].invert_yaxis()
        
        for idx in range(len(categorical_cols), len(axes)):
            axes[idx].set_visible(False)
        
        plt.tight_layout()
        plt.show()
    
    # 5. Target relationship (if specified)
    if target_col and target_col in df.columns:
        print(f"\nTarget variable analysis: {target_col}")
        
        if df[target_col].dtype in [np.float64, np.int64] and df[target_col].nunique() > 10:
            # Numeric target — show relationships with features
            fig, axes = plt.subplots(1, min(3, len(numeric_cols)), figsize=(15, 4))
            axes = [axes] if len(numeric_cols) == 1 else axes
            for idx, col in enumerate(numeric_cols[:3]):
                axes[idx].scatter(df[col], df[target_col], alpha=0.4)
                axes[idx].set_xlabel(col)
                axes[idx].set_ylabel(target_col)
            plt.tight_layout()
            plt.show()
        else:
            # Categorical/binary target — show distribution by class
            fig, ax = plt.subplots(figsize=(8, 4))
            df[target_col].value_counts().plot(kind="bar", ax=ax, color="steelblue")
            ax.set_title(f"Target Distribution: {target_col}")
            plt.tight_layout()
            plt.show()
    
    print("\nEDA visualization complete")


# Run on sample data
np.random.seed(42)
sample_eda_df = pd.DataFrame({
    "age": np.random.randint(18, 70, 500),
    "income": np.random.lognormal(10.5, 0.4, 500),
    "score": np.random.normal(650, 80, 500),
    "category": np.random.choice(["A", "B", "C"], 500),
    "region": np.random.choice(["North", "South", "East", "West"], 500),
    "churned": np.random.choice([0, 1], 500, p=[0.8, 0.2])
})
sample_eda_df.loc[sample_eda_df.sample(50).index, "income"] = np.nan

comprehensive_eda_visualization(sample_eda_df, target_col="churned")
```

### Common Mistakes

### Forgetting plt.show() or Overlapping Figures

# WRONG — figures accumulate if not closed/shown properly in loops
for i in range(3):
    plt.figure()
    plt.plot(np.random.randn(10))
    # Missing plt.show() or plt.close() — memory leak in loops

# CORRECT
for i in range(3):
    fig, ax = plt.subplots()
    ax.plot(np.random.randn(10))
    plt.show()
    plt.close(fig)   # Free memory, especially important in loops/notebooks

### Misleading Truncated Axes

# WRONG — truncated y-axis exaggerates small differences
fig, ax = plt.subplots()
models = ["Model A", "Model B"]
accuracy = [0.91, 0.93]
ax.bar(models, accuracy)
ax.set_ylim(0.90, 0.94)   # Makes a 2% difference look enormous

# CORRECT — full scale shows true magnitude, or clearly note the zoom
fig, ax = plt.subplots()
ax.bar(models, accuracy)
ax.set_ylim(0, 1.0)
ax.set_title("Accuracy Comparison (full scale)")

### Overplotting Without Transparency

# WRONG — dense scatter plots become unreadable blobs
fig, ax = plt.subplots()
x = np.random.randn(10000)
y = np.random.randn(10000)
ax.scatter(x, y)   # Solid black blob

# CORRECT — use alpha transparency or hexbin/2D histogram for dense data
fig, ax = plt.subplots(1, 2, figsize=(12, 5))
ax[0].scatter(x, y, alpha=0.1, s=5)
ax[0].set_title("Scatter with alpha")
ax[1].hexbin(x, y, gridsize=30, cmap="Blues")
ax[1].set_title("Hexbin (better for dense data)")
plt.show()

### Interview Questions

### Beginner Level

What is the difference between Matplotlib's pyplot interface and object-oriented interface?

The pyplot interface (plt.plot(), plt.title()) maintains implicit global state — it always modifies the "current" figure and axes. The object-oriented interface (fig, ax = plt.subplots(), then ax.plot()) gives explicit references to specific figure and axes objects. The OO interface is preferred for anything beyond a single quick plot because it scales cleanly to multi-panel figures and avoids ambiguity about which plot is being modified.

When would you use a box plot versus a histogram?

A histogram shows the full shape of a single distribution — useful for seeing skewness, multimodality, and the overall spread. A box plot summarizes a distribution into five statistics (min, Q1, median, Q3, max, plus outliers) and is far more compact, making it ideal for comparing distributions across multiple categories side by side. Use histograms to deeply understand one distribution; use box plots to compare many distributions at once.

Why use Seaborn instead of just Matplotlib?

Seaborn is built on top of Matplotlib and adds: better default styling, direct integration with Pandas DataFrames (plot by column name rather than extracting arrays), built-in statistical aggregation (confidence intervals, regression lines), and specialized plot types for statistical analysis (violin plots, pairplots, heatmaps with annotations) that would require substantially more code in raw Matplotlib.

### Intermediate Level

How would you visualize a dataset with more than 3 numeric dimensions?

Several approaches: a pairplot/scatter matrix shows pairwise relationships between all variable combinations; dimensionality reduction (PCA, t-SNE, UMAP) projects high-dimensional data into 2D or 3D for visualization; parallel coordinates plots show each dimension as a vertical axis with lines connecting values for each observation; encoding additional dimensions as color, size, or shape in a 2D scatter plot (up to about 4-5 dimensions this way before it becomes unreadable); small multiples (faceted grids) show the same plot type repeated for different subsets or variable combinations.

What visualization would you use to communicate model performance to non-technical stakeholders versus a technical team?

For non-technical stakeholders: simple bar charts comparing key business metrics (accuracy, cost savings, time saved), avoid statistical jargon like ROC curves or confusion matrices, use clear titles stating the business implication, and limit to one key message per chart. For a technical team: confusion matrices, ROC/PR curves, calibration plots, residual plots, feature importance charts, and learning curves showing train/validation divergence — these convey nuanced model behavior that matters for debugging and improvement decisions.

Why is it important to show uncertainty (error bars, confidence intervals) in ML visualizations?

A single point estimate (e.g., "accuracy = 0.92") hides variability across random seeds, data splits, or experimental runs. Showing uncertainty (via error bars, shaded confidence bands, or box plots across multiple runs) allows viewers to judge whether differences between models or configurations are statistically meaningful or within noise. Without uncertainty visualization, teams can make confident decisions based on differences that are not actually significant — a critical practice for honest reporting and for choosing between competing methods.

### Advanced Level

How would you design a visualization to detect data drift in a production ML system over time?

Plot the distribution of key input features over time using overlaid or small-multiple histograms/KDEs comparing a reference window (e.g., training data distribution) against recent production data windows. Use a population stability index (PSI) or KL divergence as a quantitative drift metric, plotted as a time series with an alert threshold line. For categorical features, plot the proportion of each category over time as a stacked area chart. For model performance proxies (when labels are delayed), plot prediction distribution drift and prediction confidence over time, since shifts here often precede measurable performance degradation.

### Practical Exercises

Exercise 1: Create a 2x2 dashboard figure showing: training/validation loss curves, a confusion matrix heatmap, a feature importance bar chart (sorted), and a calibration plot (predicted probability vs actual frequency).

Exercise 2: Using Seaborn, create a faceted grid showing the distribution of a numeric feature across 4 categorical groups, with KDE overlays and a shared x-axis for fair comparison.

Exercise 3: Build an interactive Plotly dashboard with two linked subplots: a scatter plot of two features colored by class, and a histogram of one feature — both responding to the same hover/selection.

Exercise 4: Write a function plot_learning_curve(train_sizes, train_scores, val_scores) that visualizes how model performance changes with training set size, including shaded uncertainty bands for both curves.

Exercise 5: Create a publication-quality figure (suitable for a paper or report) comparing 5 model architectures on accuracy vs inference latency, using bubble size for model parameter count, following all the best practices covered in this chapter (clear labels, colorblind-safe palette, sorted/highlighted data, appropriate annotations).

### Mini Project: Complete Model Evaluation Visualization Suite

```py
# model_evaluation_viz.py
# A complete, reusable visualization suite for ML model evaluation
# Covers classification metrics, training curves, and feature analysis

import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
import pandas as pd
from typing import List, Dict, Optional, Tuple

sns.set_theme(style="whitegrid")


class ModelEvaluationVisualizer:
    """
    Complete visualization suite for evaluating ML model performance.
    Designed to be called after training to produce a standard report.
    """
    
    def __init__(self, model_name: str = "Model",
                 class_names: Optional[List[str]] = None,
                 figsize_scale: float = 1.0):
        self.model_name = model_name
        self.class_names = class_names
        self.figsize_scale = figsize_scale
        self.colors = sns.color_palette("colorblind")
    
    def plot_training_curves(self,
                             train_loss: List[float],
                             val_loss: List[float],
                             train_metric: Optional[List[float]] = None,
                             val_metric: Optional[List[float]] = None,
                             metric_name: str = "Accuracy") -> plt.Figure:
        """Plot training and validation curves with best-epoch annotation"""
        
        has_metric = train_metric is not None and val_metric is not None
        n_panels = 2 if has_metric else 1
        
        fig, axes = plt.subplots(1, n_panels,
                                 figsize=(7*n_panels*self.figsize_scale, 5))
        if n_panels == 1:
            axes = [axes]
        
        epochs = np.arange(1, len(train_loss) + 1)
        
        # Loss panel
        axes[0].plot(epochs, train_loss, color=self.colors[0],
                    linewidth=2, label="Train")
        axes[0].plot(epochs, val_loss, color=self.colors[1],
                    linewidth=2, linestyle="--", label="Validation")
        
        best_epoch = np.argmin(val_loss) + 1
        best_loss = min(val_loss)
        axes[0].scatter([best_epoch], [best_loss], color="red", s=80,
                       zorder=5, label=f"Best (epoch {best_epoch})")
        axes[0].axvline(best_epoch, color="red", alpha=0.3, linestyle=":")
        
        axes[0].set_title(f"{self.model_name}: Loss Curves", fontweight="bold")
        axes[0].set_xlabel("Epoch")
        axes[0].set_ylabel("Loss")
        axes[0].legend()
        axes[0].grid(alpha=0.3)
        
        # Metric panel
        if has_metric:
            axes[1].plot(epochs, train_metric, color=self.colors[0],
                        linewidth=2, label="Train")
            axes[1].plot(epochs, val_metric, color=self.colors[1],
                        linewidth=2, linestyle="--", label="Validation")
            
            best_metric_epoch = np.argmax(val_metric) + 1
            best_metric_val = max(val_metric)
            axes[1].scatter([best_metric_epoch], [best_metric_val],
                           color="red", s=80, zorder=5)
            
            axes[1].set_title(f"{self.model_name}: {metric_name}", fontweight="bold")
            axes[1].set_xlabel("Epoch")
            axes[1].set_ylabel(metric_name)
            axes[1].legend()
            axes[1].grid(alpha=0.3)
        
        plt.tight_layout()
        return fig
    
    def plot_confusion_matrix(self,
                              y_true: np.ndarray,
                              y_pred: np.ndarray,
                              normalize: bool = False) -> plt.Figure:
        """Plot confusion matrix with optional normalization"""
        
        classes = self.class_names or sorted(set(y_true) | set(y_pred))
        n_classes = len(classes)
        
        cm = np.zeros((n_classes, n_classes), dtype=int)
        class_to_idx = {c: i for i, c in enumerate(classes)}
        
        for t, p in zip(y_true, y_pred):
            cm[class_to_idx[t], class_to_idx[p]] += 1
        
        if normalize:
            cm_display = cm.astype(float) / cm.sum(axis=1, keepdims=True)
            fmt = ".2%"
        else:
            cm_display = cm
            fmt = "d"
        
        fig, ax = plt.subplots(figsize=(6*self.figsize_scale, 5*self.figsize_scale))
        sns.heatmap(cm_display, annot=True, fmt=fmt, cmap="Blues",
                   xticklabels=classes, yticklabels=classes,
                   square=True, cbar_kws={"label": "Count" if not normalize else "Proportion"},
                   ax=ax)
        ax.set_xlabel("Predicted Label")
        ax.set_ylabel("True Label")
        ax.set_title(f"{self.model_name}: Confusion Matrix"
                    f"{' (Normalized)' if normalize else ''}", fontweight="bold")
        
        plt.tight_layout()
        return fig
    
    def plot_roc_curve(self,
                       y_true: np.ndarray,
                       y_scores: np.ndarray) -> plt.Figure:
        """Plot ROC curve with AUC for binary classification"""
        
        # Manual ROC computation (no sklearn dependency)
        thresholds = np.sort(np.unique(y_scores))[::-1]
        tpr_list, fpr_list = [], []
        
        n_pos = np.sum(y_true == 1)
        n_neg = np.sum(y_true == 0)
        
        for thresh in thresholds:
            y_pred = (y_scores >= thresh).astype(int)
            tp = np.sum((y_pred == 1) & (y_true == 1))
            fp = np.sum((y_pred == 1) & (y_true == 0))
            tpr_list.append(tp / n_pos if n_pos > 0 else 0)
            fpr_list.append(fp / n_neg if n_neg > 0 else 0)
        
        tpr_arr = np.array([0] + tpr_list + [1])
        fpr_arr = np.array([0] + fpr_list + [1])
        
        # AUC via trapezoidal rule
        sorted_idx = np.argsort(fpr_arr)
        auc = np.trapz(tpr_arr[sorted_idx], fpr_arr[sorted_idx])
        
        fig, ax = plt.subplots(figsize=(6*self.figsize_scale, 6*self.figsize_scale))
        ax.plot(fpr_arr[sorted_idx], tpr_arr[sorted_idx],
               color=self.colors[0], linewidth=2.5,
               label=f"{self.model_name} (AUC = {auc:.3f})")
        ax.plot([0, 1], [0, 1], color="gray", linestyle="--",
               linewidth=1.5, label="Random classifier")
        
        ax.fill_between(fpr_arr[sorted_idx], tpr_arr[sorted_idx],
                        alpha=0.1, color=self.colors[0])
        
        ax.set_xlabel("False Positive Rate")
        ax.set_ylabel("True Positive Rate")
        ax.set_title("ROC Curve", fontweight="bold")
        ax.legend(loc="lower right")
        ax.set_xlim(-0.02, 1.02)
        ax.set_ylim(-0.02, 1.02)
        ax.grid(alpha=0.3)
        
        plt.tight_layout()
        return fig
    
    def plot_feature_importance(self,
                                feature_names: List[str],
                                importances: List[float],
                                top_n: int = 15) -> plt.Figure:
        """Plot sorted feature importance"""
        
        sorted_pairs = sorted(zip(feature_names, importances),
                             key=lambda x: x[1], reverse=True)[:top_n]
        names, values = zip(*sorted_pairs)
        
        fig, ax = plt.subplots(figsize=(8*self.figsize_scale,
                                        max(4, len(names)*0.35)))
        
        colors = [self.colors[0] if v == max(values) else self.colors[2]
                 for v in values]
        
        y_pos = np.arange(len(names))
        ax.barh(y_pos, values, color=colors)
        ax.set_yticks(y_pos)
        ax.set_yticklabels(names)
        ax.invert_yaxis()
        ax.set_xlabel("Importance")
        ax.set_title(f"{self.model_name}: Top {top_n} Feature Importances",
                    fontweight="bold")
        
        for i, v in enumerate(values):
            ax.text(v + max(values)*0.01, i, f"{v:.3f}",
                   va="center", fontsize=9)
        
        plt.tight_layout()
        return fig
    
    def plot_prediction_distribution(self,
                                     y_true: np.ndarray,
                                     y_scores: np.ndarray) -> plt.Figure:
        """Plot predicted probability distributions by true class"""
        
        fig, ax = plt.subplots(figsize=(8*self.figsize_scale, 5))
        
        df = pd.DataFrame({"true_label": y_true, "score": y_scores})
        
        for label in sorted(df["true_label"].unique()):
            subset = df[df["true_label"] == label]["score"]
            sns.kdeplot(subset, ax=ax, fill=True, alpha=0.4,
                       label=f"Class {label}")
        
        ax.set_xlabel("Predicted Probability")
        ax.set_ylabel("Density")
        ax.set_title(f"{self.model_name}: Prediction Distribution by True Class",
                    fontweight="bold")
        ax.legend()
        ax.set_xlim(0, 1)
        
        plt.tight_layout()
        return fig
    
    def plot_calibration_curve(self,
                               y_true: np.ndarray,
                               y_scores: np.ndarray,
                               n_bins: int = 10) -> plt.Figure:
        """Plot calibration curve (reliability diagram)"""
        
        bins = np.linspace(0, 1, n_bins + 1)
        bin_indices = np.digitize(y_scores, bins) - 1
        bin_indices = np.clip(bin_indices, 0, n_bins - 1)
        
        bin_true_freq = []
        bin_pred_mean = []
        bin_counts = []
        
        for i in range(n_bins):
            mask = bin_indices == i
            if mask.sum() > 0:
                bin_true_freq.append(y_true[mask].mean())
                bin_pred_mean.append(y_scores[mask].mean())
                bin_counts.append(mask.sum())
        
        fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(7*self.figsize_scale, 8),
                                       gridspec_kw={"height_ratios": [3, 1]},
                                       sharex=True)
        
        ax1.plot([0, 1], [0, 1], color="gray", linestyle="--",
                label="Perfectly calibrated")
        ax1.plot(bin_pred_mean, bin_true_freq, marker="o",
                color=self.colors[0], linewidth=2, label=self.model_name)
        ax1.set_ylabel("Fraction of Positives")
        ax1.set_title(f"{self.model_name}: Calibration Curve", fontweight="bold")
        ax1.legend()
        ax1.grid(alpha=0.3)
        
        ax2.bar(bin_pred_mean, bin_counts, width=0.08, color=self.colors[0], alpha=0.6)
        ax2.set_xlabel("Mean Predicted Probability")
        ax2.set_ylabel("Count")
        
        plt.tight_layout()
        return fig
    
    def generate_full_report(self,
                             y_true: np.ndarray,
                             y_pred: np.ndarray,
                             y_scores: Optional[np.ndarray] = None,
                             train_loss: Optional[List[float]] = None,
                             val_loss: Optional[List[float]] = None,
                             feature_names: Optional[List[str]] = None,
                             feature_importances: Optional[List[float]] = None,
                             output_dir: str = ".") -> None:
        """Generate and save a complete evaluation report"""
        from pathlib import Path
        Path(output_dir).mkdir(exist_ok=True, parents=True)
        
        print(f"Generating evaluation report for {self.model_name}...")
        
        if train_loss is not None and val_loss is not None:
            fig = self.plot_training_curves(train_loss, val_loss)
            fig.savefig(f"{output_dir}/training_curves.png", dpi=150, bbox_inches="tight")
            plt.close(fig)
            print("  ✓ Training curves saved")
        
        fig = self.plot_confusion_matrix(y_true, y_pred)
        fig.savefig(f"{output_dir}/confusion_matrix.png", dpi=150, bbox_inches="tight")
        plt.close(fig)
        print("  ✓ Confusion matrix saved")
        
        if y_scores is not None:
            fig = self.plot_roc_curve(y_true, y_scores)
            fig.savefig(f"{output_dir}/roc_curve.png", dpi=150, bbox_inches="tight")
            plt.close(fig)
            print("  ✓ ROC curve saved")
            
            fig = self.plot_prediction_distribution(y_true, y_scores)
            fig.savefig(f"{output_dir}/prediction_distribution.png", dpi=150, bbox_inches="tight")
            plt.close(fig)
            print("  ✓ Prediction distribution saved")
            
            fig = self.plot_calibration_curve(y_true, y_scores)
            fig.savefig(f"{output_dir}/calibration_curve.png", dpi=150, bbox_inches="tight")
            plt.close(fig)
            print("  ✓ Calibration curve saved")
        
        if feature_names is not None and feature_importances is not None:
            fig = self.plot_feature_importance(feature_names, feature_importances)
            fig.savefig(f"{output_dir}/feature_importance.png", dpi=150, bbox_inches="tight")
            plt.close(fig)
            print("  ✓ Feature importance saved")
        
        print(f"\nFull report saved to: {output_dir}/")


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    np.random.seed(42)
    
    # Simulate model outputs
    n_samples = 1000
    y_true = np.random.choice([0, 1], n_samples, p=[0.65, 0.35])
    
    # Simulate scores that correlate with true labels (realistic model behavior)
    y_scores = np.where(
        y_true == 1,
        np.random.beta(6, 3, n_samples),
        np.random.beta(3, 6, n_samples)
    )
    y_pred = (y_scores >= 0.5).astype(int)
    
    # Simulate training history
    epochs = 30
    train_loss = list(2.0 * np.exp(-0.12 * np.arange(epochs)) + np.random.normal(0, 0.02, epochs))
    val_loss = list(2.0 * np.exp(-0.10 * np.arange(epochs)) + 0.15 + np.random.normal(0, 0.03, epochs))
    
    # Simulate feature importances
    feature_names = [f"feature_{i}" for i in range(12)]
    feature_importances = sorted(np.random.dirichlet(np.ones(12) * 2), reverse=True)
    
    # Generate report
    visualizer = ModelEvaluationVisualizer(
        model_name="Customer Churn Classifier",
        class_names=["Retained", "Churned"]
    )
    
    visualizer.generate_full_report(
        y_true=y_true,
        y_pred=y_pred,
        y_scores=y_scores,
        train_loss=train_loss,
        val_loss=val_loss,
        feature_names=feature_names,
        feature_importances=feature_importances,
        output_dir="evaluation_report"
    )
```

### Chapter Summary

- Matplotlib's object-oriented interface (fig, ax = plt.subplots()) is preferred over the implicit pyplot interface for anything beyond quick exploratory plots

- Choose chart types deliberately: histograms for single distributions, box/violin plots for comparing distributions, scatter for relationships, heatmaps for correlation/confusion matrices

- Seaborn integrates directly with Pandas DataFrames and adds statistical aggregation (regression lines, confidence intervals) with minimal code

- Plotly enables interactive, web-shareable visualizations — valuable for dashboards and exploratory work where zoom/hover adds value

- Always label axes, provide titles with context, and choose colorblind-safe palettes

- Show uncertainty (error bars, confidence bands) rather than hiding it behind single point estimates

- Sort categorical comparisons by value rather than alphabetically to make patterns immediately visible

- A systematic EDA visualization workflow (missing data → distributions → correlations → categorical breakdowns → target relationships) ensures nothing is missed

- For dense scatter plots, use alpha transparency or hexbin/2D histograms instead of solid overplotted points

- Build reusable visualization classes/functions for standard ML reports (confusion matrix, ROC curve, calibration, feature importance) rather than rewriting plotting code for every project

### Cheat Sheet

```py
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.express as px

# Matplotlib OO interface
fig, ax = plt.subplots(figsize=(8,5))
ax.plot(x, y, label="...")
ax.set_title(...) / ax.set_xlabel(...) / ax.set_ylabel(...)
ax.legend() / ax.grid(alpha=0.3)
plt.savefig("file.png", dpi=150, bbox_inches="tight")

# Subplots
fig, axes = plt.subplots(2, 3, figsize=(15,8))
axes[0,0].plot(...)

# Seaborn
sns.histplot(data=df, x="col", kde=True)
sns.boxplot(data=df, x="cat", y="num")
sns.scatterplot(data=df, x="a", y="b", hue="cat")
sns.heatmap(corr_matrix, annot=True, cmap="coolwarm")
sns.pairplot(df, hue="cat")

# Plotly
px.scatter(df, x="a", y="b", color="cat", hover_data=[...])
px.imshow(matrix, text_auto=True)
fig.write_html("file.html")

# Best practices checklist:
# ✓ Title, x-label, y-label always present
# ✓ Colorblind-safe palette (viridis, colorblind)
# ✓ Sort categorical data by value
# ✓ Show uncertainty (error bars / fill_between)
# ✓ Use alpha for dense scatter plots
# ✓ Close figures in loops: plt.close(fig)
```

### Revision Notes

- OO interface (ax.method()) > pyplot interface (plt.method()) for production code

- Histogram = one distribution's shape; box/violin = compare many distributions

- fill_between() for uncertainty bands; always show variance, not just means

- hue= parameter in Seaborn is the fastest way to add a categorical dimension

- Correlation heatmaps: use diverging colormap (coolwarm, RdBu_r) centered at 0

- Plotly is for interactivity (hover, zoom, filter); Matplotlib/Seaborn for static reports/papers

- Truncated y-axes can mislead — default to full scale unless the zoom is clearly labeled

- plt.close(fig) after saving in loops prevents memory accumulation

- Sort bar charts by value, not alphabetically, unless category order itself is meaningful (e.g., time, ordinal scale)

### Further Reading

- Matplotlib Documentation: https://matplotlib.org/stable/

- Seaborn Documentation: https://seaborn.pydata.org/

- Plotly Python Documentation: https://plotly.com/python/

- "Storytelling with Data" by Cole Nussbaumer Knaflic — visualization principles book

- Python Graph Gallery: https://python-graph-gallery.com/

### Assignment

Build a Complete A/B Test Results Visualization Dashboard:

- Generate or load A/B test data with: variant (A/B), conversion (0/1), user segment, and timestamp

- Create a time series plot showing daily conversion rate for each variant with confidence bands

- Build a bar chart comparing overall conversion rates with error bars (using bootstrap or normal approximation for confidence intervals)

- Create a segment breakdown showing conversion lift by user segment (faceted or grouped bar chart)

- Build a cumulative results plot showing how the statistical significance (or effect size) evolved over the test duration

- Combine all four visualizations into one cohesive dashboard figure with a clear narrative title

- Export both a static PNG version (for reports) and an interactive Plotly HTML version (for stakeholder exploration)

- Apply all visualization best practices: proper labels, colorblind-safe colors, uncertainty bands, and meaningful sorting

