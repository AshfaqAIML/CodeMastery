---
lesson_id: AIML-ENGINEER-CH04-L01
title: "Hyperparameter Tuning"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 38
order: 1
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-37-hyperparameter-tuning"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Hyperparameter Tuning

### Learning Objectives

By the end of this chapter you will be able to:

- Understand the difference between parameters and hyperparameters deeply

- Implement Grid Search, Random Search, and Bayesian Optimization from scratch and with libraries

- Use Optuna for modern automated hyperparameter optimization

- Apply hyperparameter tuning best practices used in production ML systems

- Avoid the most common tuning mistakes including data leakage and overfitting the test set

- Answer hyperparameter tuning interview questions at all levels confidently

### Introduction

You have built a model. You have regularized it. But you still have a critical question unanswered: what values should your hyperparameters take?

Should the learning rate be 0.1, 0.01, or 0.001? Should the random forest have 50 trees or 500? Should the regularization strength be 0.001 or 10.0?

These decisions have an enormous impact on model performance. A poorly tuned model can underperform by 10–20% compared to a well-tuned one on the same dataset. In Kaggle competitions, hyperparameter tuning is often the difference between the top 10% and the top 1%.

Hyperparameter tuning is the process of systematically searching for the configuration that maximizes your model's performance on held-out data. It is part engineering, part statistics, and part intuition — and this chapter teaches you all three.

### Parameters vs Hyperparameters

Before tuning anything, the distinction must be crystal clear.

### Parameters

Parameters are learned from data during training. You never set them manually — the optimization algorithm finds their optimal values automatically.

```py
# Examples of MODEL PARAMETERS (learned automatically)

# Linear Regression
# w₁, w₂, ..., wₙ — coefficients learned by minimizing MSE
# b — bias term learned during training

# Neural Network
# Every weight matrix W and bias vector b in every layer
# Initialized randomly, updated by backpropagation + gradient descent

# Decision Tree
# Which feature to split on at each node
# What threshold value to use for each split

# After training, parameters are fixed inside the model object
from sklearn.linear_model import LinearRegression
import numpy as np

X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 6, 8, 10])

model = LinearRegression()
model.fit(X, y)

# These are PARAMETERS — learned by the algorithm
print(f"Coefficient (w): {model.coef_[0]:.4f}")    # ~2.0
print(f"Intercept (b):   {model.intercept_:.4f}")  # ~0.0
```

### Hyperparameters

Hyperparameters are set by the engineer before training begins. The learning algorithm cannot discover them — they control how the learning happens.

# Examples of HYPERPARAMETERS (set by engineer)

from sklearn.ensemble import RandomForestClassifier

# Every argument you pass to the constructor is a hyperparameter
model = RandomForestClassifier(
    n_estimators=100,        # Hyperparameter: number of trees
    max_depth=5,             # Hyperparameter: max tree depth
    min_samples_split=10,    # Hyperparameter: min samples to split a node
    min_samples_leaf=5,      # Hyperparameter: min samples at a leaf
    max_features="sqrt",     # Hyperparameter: features considered per split
    bootstrap=True,          # Hyperparameter: whether to use bootstrap samples
    random_state=42          # Hyperparameter: random seed (for reproducibility)
)

### The Full Taxonomy

HYPERPARAMETERS
│
├── MODEL HYPERPARAMETERS (control model architecture)
│   ├── Number of layers, neurons per layer (neural networks)
│   ├── Max depth, min samples leaf (decision trees)
│   ├── Kernel type, C, gamma (SVM)
│   └── Number of clusters K (K-Means)
│
├── TRAINING HYPERPARAMETERS (control how training proceeds)
│   ├── Learning rate
│   ├── Batch size
│   ├── Number of epochs
│   ├── Optimizer type (Adam, SGD, RMSProp)
│   └── Gradient clipping value
│
└── REGULARIZATION HYPERPARAMETERS (control complexity penalty)
    ├── Lambda / alpha (L1, L2 strength)
    ├── Dropout rate
    ├── Early stopping patience
    └── Weight decay

### The Tuning Objective

### The Correct Evaluation Protocol

```py
WRONG (test set contamination):
  All data → Train → Tune hyperparameters on TEST set → Report test score
  Problem: test score is now optimistic — model is overfit to the test set

CORRECT (three-way split):
  All data → Split into Train / Validation / Test
             Train model on TRAIN
             Tune hyperparameters using VALIDATION score
             Report final performance on TEST (only once, at the end)

EVEN BETTER (cross-validation):
  All data → Split into Train+Validation / Test (held out completely)
             K-Fold cross-validation on Train+Validation
             Tune hyperparameters using CV score
             Retrain best config on full Train+Validation
             Report final performance on TEST (only once)
 from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.datasets import load_breast_cancer
import numpy as np

# Load data
data = load_breast_cancer()
X, y = data.data, data.target

# Step 1: Separate test set — lock it away immediately
X_trainval, X_test, y_trainval, y_test = train_test_split(
    X, y, test_size=0.15, random_state=42, stratify=y
)

# Step 2: All tuning happens on X_trainval using cross-validation
# X_test is NEVER touched until the very end

print(f"Train+Val size: {X_trainval.shape[0]}")
print(f"Test size:      {X_test.shape[0]}")
print(f"\nTest set locked. Will only be used once at the very end.")
print(f"All tuning uses {X_trainval.shape[0]} samples with 5-fold CV.")
```

### Grid Search

Grid Search exhaustively tries every combination of hyperparameter values from a defined grid.

### Manual Grid Search from Scratch

```py
import numpy as np
from sklearn.svm import SVC
from sklearn.model_selection import cross_val_score, StratifiedKFold
from sklearn.preprocessing import StandardScaler
from sklearn.datasets import load_breast_cancer
from itertools import product
import time

# Load and prepare data
data = load_breast_cancer()
X, y = data.data, data.target

scaler = StandardScaler()
X_s = scaler.fit_transform(X)

# Define search grid
param_grid = {
    "C":      [0.01, 0.1, 1.0, 10.0, 100.0],
    "gamma":  [0.001, 0.01, 0.1, 1.0],
    "kernel": ["rbf", "linear"]
}

# Generate all combinations
keys = list(param_grid.keys())
values = list(param_grid.values())
all_combinations = list(product(*values))

print(f"Total combinations: {len(all_combinations)}")
print(f"Cross-validation folds: 5")
print(f"Total model fits: {len(all_combinations) * 5}")
print()

# Run grid search manually
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
results = []
best_score = -np.inf
best_params = None

start_time = time.time()

for i, combo in enumerate(all_combinations):
    params = dict(zip(keys, combo))

    # Skip invalid combo: linear kernel doesn't use gamma
    if params["kernel"] == "linear" and params["gamma"] != 0.001:
        continue

    model = SVC(**params, random_state=42)
    scores = cross_val_score(model, X_s, y, cv=cv,
                              scoring="roc_auc", n_jobs=-1)

    mean_score = scores.mean()
    std_score  = scores.std()

    results.append({
        **params,
        "mean_auc": mean_score,
        "std_auc":  std_score
    })

    if mean_score > best_score:
        best_score = mean_score
        best_params = params

    if (i + 1) % 10 == 0:
        elapsed = time.time() - start_time
        print(f"[{i+1:3d}/{len(all_combinations)}] "
              f"Current best: {best_score:.4f} | "
              f"Elapsed: {elapsed:.1f}s")

elapsed = time.time() - start_time

print(f"\n{'='*55}")
print(f"GRID SEARCH COMPLETE")
print(f"{'='*55}")
print(f"Best AUC-ROC: {best_score:.4f}")
print(f"Best Params:  {best_params}")
print(f"Time elapsed: {elapsed:.2f}s")

# Show top 5
results_sorted = sorted(results, key=lambda r: r["mean_auc"], reverse=True)
print(f"\nTop 5 configurations:")
print(f"{'C':>8} {'gamma':>8} {'kernel':>10} {'AUC Mean':>10} {'AUC Std':>9}")
print("-" * 50)
for r in results_sorted[:5]:
    print(f"{r['C']:>8} {r['gamma']:>8} {r['kernel']:>10} "
          f"{r['mean_auc']:>10.4f} {r['std_auc']:>9.4f}")
```

### Scikit-learn GridSearchCV

```py
from sklearn.model_selection import GridSearchCV
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.datasets import load_breast_cancer
import numpy as np
import time

data = load_breast_cancer()
X, y = data.data, data.target

# Build a pipeline — prevents data leakage automatically
pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("clf",    RandomForestClassifier(random_state=42, n_jobs=-1))
])

# Define the parameter grid
# Note: pipeline parameter names use __ separator
param_grid = {
    "clf__n_estimators":     [50, 100, 200],
    "clf__max_depth":        [3, 5, 10, None],
    "clf__min_samples_leaf": [1, 5, 10],
    "clf__max_features":     ["sqrt", "log2"]
}

total_combos = 3 * 4 * 3 * 2
print(f"Grid size:       {total_combos} combinations")
print(f"CV folds:        5")
print(f"Total fits:      {total_combos * 5}")
print()

start = time.time()

grid_search = GridSearchCV(
    estimator=pipeline,
    param_grid=param_grid,
    cv=5,
    scoring="roc_auc",
    n_jobs=-1,              # Use all CPU cores
    verbose=1,
    refit=True              # Refit best model on full training data
)

grid_search.fit(X, y)
elapsed = time.time() - start

print(f"\n{'='*55}")
print(f"GRIDSEARCHCV COMPLETE ({elapsed:.1f}s)")
print(f"{'='*55}")
print(f"Best CV AUC-ROC: {grid_search.best_score_:.4f}")
print(f"Best Parameters:")
for k, v in grid_search.best_params_.items():
    print(f"  {k}: {v}")

# Inspect CV results as a DataFrame
import pandas as pd

cv_results = pd.DataFrame(grid_search.cv_results_)
top_results = (cv_results
    .sort_values("mean_test_score", ascending=False)
    .head(10)
    [["param_clf__n_estimators", "param_clf__max_depth",
      "param_clf__min_samples_leaf", "mean_test_score", "std_test_score"]]
)
print(f"\nTop 10 configurations:")
print(top_results.to_string(index=False))
```

### Grid Search: Advantages and Disadvantages

ADVANTAGES:
  ✓ Exhaustive — guaranteed to find the best combination in the grid
  ✓ Reproducible — same grid always gives same result
  ✓ Simple to understand and implement
  ✓ Easy to parallelize (n_jobs=-1)

DISADVANTAGES:
  ✗ Exponential scaling: adding one hyperparameter multiplies total fits
  ✗ Wastes compute evaluating bad regions of search space
  ✗ Grid must be predefined — might miss the optimal value between grid points
  ✗ Impractical for deep learning (too many hyperparameters)

WHEN TO USE:
  → Small number of hyperparameters (1-3)
  → Small discrete search spaces
  → Fast models (linear, small trees)
  → When you want guaranteed exhaustive search

### Random Search

Instead of trying every combination, Random Search samples randomly from the hyperparameter distributions.

### The Key Insight

Bergstra and Bengio (2012) proved mathematically that Random Search finds better hyperparameters than Grid Search in the same compute budget when many hyperparameters are unimportant.

Why? Grid Search wastes effort:
  If only 2 of 5 hyperparameters matter,
  Grid Search evaluates 9 values of the 3 unimportant ones
  for every combination of the 2 important ones.

  Random Search tries different values of the 2 important ones
  each time, exploring the space much more efficiently.
 Visualization (2 hyperparameters, one important):

GRID SEARCH (9 points):        RANDOM SEARCH (9 points):
  × × ×                          ×   ×
  × × ×   ← 3 unique values       ×       ×
  × × ×      of important HP    ×     ×
  ↑↑↑                            ×   ×   ×
  All same on important axis      ↑↑↑↑↑↑↑↑↑
                                  9 unique values!

### From-Scratch Random Search

```py
import numpy as np
from scipy.stats import loguniform, randint, uniform
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.model_selection import cross_val_score, StratifiedKFold
from sklearn.preprocessing import StandardScaler
from sklearn.datasets import load_breast_cancer
import time

data = load_breast_cancer()
X, y = data.data, data.target

scaler = StandardScaler()
X_s = scaler.fit_transform(X)

# Define distributions (not discrete grids)
param_distributions = {
    "n_estimators":     randint(50, 500),          # Integer: 50-500
    "max_depth":        randint(2, 15),             # Integer: 2-14
    "learning_rate":    loguniform(1e-3, 1.0),     # Log-uniform: 0.001-1.0
    "min_samples_leaf": randint(1, 30),             # Integer: 1-29
    "subsample":        uniform(0.5, 0.5),          # Float: 0.5-1.0
    "max_features":     uniform(0.3, 0.7)           # Float: 0.3-1.0
}

n_iter = 50   # Number of random configurations to try
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

results = []
best_score = -np.inf
best_params = None

print(f"Random Search: {n_iter} iterations × 5-fold CV = {n_iter*5} fits")
print()

np.random.seed(42)
start = time.time()

for i in range(n_iter):
    # Sample one configuration
    params = {k: (int(v.rvs()) if hasattr(v, "rvs") else v)
              for k, v in param_distributions.items()}

    # Ensure max_features is valid
    params["max_features"] = float(params["max_features"])

    model = GradientBoostingClassifier(**params, random_state=42)
    scores = cross_val_score(model, X_s, y, cv=cv,
                              scoring="roc_auc", n_jobs=-1)

    mean_score = scores.mean()
    std_score  = scores.std()

    results.append({"params": params, "mean_auc": mean_score, "std_auc": std_score})

    if mean_score > best_score:
        best_score  = mean_score
        best_params = params
        flag = " ← NEW BEST"
    else:
        flag = ""

    print(f"[{i+1:3d}/{n_iter}] AUC: {mean_score:.4f} ± {std_score:.4f}"
          f" | lr={params['learning_rate']:.4f}"
          f" depth={params['max_depth']}{flag}")

elapsed = time.time() - start

print(f"\n{'='*55}")
print(f"RANDOM SEARCH COMPLETE ({elapsed:.1f}s)")
print(f"{'='*55}")
print(f"Best AUC-ROC: {best_score:.4f}")
print(f"Best Params:")
for k, v in best_params.items():
    print(f"  {k}: {v:.4f}" if isinstance(v, float) else f"  {k}: {v}")
```

### Scikit-learn RandomizedSearchCV

```py
from sklearn.model_selection import RandomizedSearchCV
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.datasets import load_breast_cancer
from scipy.stats import randint, loguniform, uniform
import numpy as np

data = load_breast_cancer()
X, y = data.data, data.target

pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("clf",    RandomForestClassifier(random_state=42, n_jobs=-1))
])

# Continuous distributions — much richer than fixed grids
param_distributions = {
    "clf__n_estimators":     randint(50, 500),
    "clf__max_depth":        randint(3, 20),
    "clf__min_samples_leaf": randint(1, 20),
    "clf__min_samples_split":randint(2, 20),
    "clf__max_features":     uniform(0.1, 0.9),
    "clf__bootstrap":        [True, False]
}

random_search = RandomizedSearchCV(
    estimator=pipeline,
    param_distributions=param_distributions,
    n_iter=100,          # Try 100 random combinations
    cv=5,
    scoring="roc_auc",
    n_jobs=-1,
    verbose=1,
    random_state=42,
    refit=True
)

random_search.fit(X, y)

print(f"\nBest CV AUC-ROC: {random_search.best_score_:.4f}")
print(f"Best Parameters:")
for k, v in random_search.best_params_.items():
    print(f"  {k}: {v}")

# Convergence analysis: how quickly does RS find the best?
import matplotlib.pyplot as plt

cv_results  = random_search.cv_results_
mean_scores = cv_results["mean_test_score"]

# Running maximum — best score found up to iteration i
running_best = np.maximum.accumulate(mean_scores)

plt.figure(figsize=(10, 5))
plt.plot(mean_scores, "bo", alpha=0.4, markersize=4, label="Individual trial")
plt.plot(running_best, "r-", linewidth=2, label="Best so far")
plt.xlabel("Iteration")
plt.ylabel("AUC-ROC")
plt.title("Random Search Convergence")
plt.legend()
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()
```

### Bayesian Optimization

Bayesian Optimization is fundamentally smarter than Grid or Random Search. Instead of ignoring previous results, it learns from them to decide where to search next.

### The Core Idea

Grid/Random Search:
  Each trial is INDEPENDENT of previous results
  No learning from history
  Just keeps sampling blindly

Bayesian Optimization:
  1. Build a SURROGATE MODEL of the objective function
     (typically a Gaussian Process)
  2. Use an ACQUISITION FUNCTION to decide the next point
     to evaluate (balance exploration vs exploitation)
  3. Evaluate the objective at that point
  4. Update the surrogate model
  5. Repeat

The surrogate model gets better with each trial.
Later trials are increasingly focused on promising regions.

### How It Works Step by Step

Iteration 1:
  Surrogate model: very uncertain everywhere (no data)
  Acquisition function: explores broadly
  → Evaluate at a random-ish starting point

Iteration 2:
  Surrogate: slightly better near the first evaluation
  → Evaluate at a point that looks promising OR very uncertain

Iteration 10:
  Surrogate: good map of the objective landscape
  → Evaluation focused on the best region found so far
  → Still occasionally explores uncertain regions

Iteration 50:
  Surrogate: excellent model of objective
  → Nearly always evaluating the most promising configurations

### Acquisition Functions

# Three main acquisition functions:

# 1. Expected Improvement (EI) — most common
# Choose x that maximizes expected improvement over current best
# EI(x) = E[max(f(x) - f_best, 0)]
# Balances exploration (high uncertainty) and exploitation (high mean)

# 2. Upper Confidence Bound (UCB)
# UCB(x) = μ(x) + κ·σ(x)
# κ controls exploration vs exploitation tradeoff
# High κ → more exploration; Low κ → more exploitation

# 3. Probability of Improvement (PI)
# PI(x) = P(f(x) > f_best + ε)
# More conservative than EI

### Optuna — Modern Bayesian Optimization

Optuna is the industry standard for hyperparameter optimization in 2026. It uses Tree-structured Parzen Estimator (TPE) — an efficient variant of Bayesian optimization.

```py
import optuna
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score, StratifiedKFold
from sklearn.preprocessing import StandardScaler
from sklearn.datasets import load_breast_cancer
import matplotlib.pyplot as plt

# Suppress Optuna's default logging (we will add our own)
optuna.logging.set_verbosity(optuna.logging.WARNING)

# Load data
data = load_breast_cancer()
X, y = data.data, data.target

scaler = StandardScaler()
X_s = scaler.fit_transform(X)

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)


def objective(trial):
    """
    The objective function that Optuna will optimize.
    Defines the hyperparameter search space and returns
    the metric to maximize (AUC-ROC).
    """

    # Define search space using trial.suggest_* methods
    params = {
        "n_estimators": trial.suggest_int("n_estimators", 50, 500),
        "max_depth": trial.suggest_int("max_depth", 2, 20),
        "min_samples_leaf": trial.suggest_int("min_samples_leaf", 1, 30),
        "min_samples_split": trial.suggest_int("min_samples_split", 2, 30),
        "max_features": trial.suggest_float("max_features", 0.1, 1.0),
        "bootstrap": trial.suggest_categorical("bootstrap", [True, False]),
        "criterion": trial.suggest_categorical(
            "criterion", ["gini", "entropy"]
        ),
    }

    model = RandomForestClassifier(**params, random_state=42, n_jobs=-1)
    scores = cross_val_score(model, X_s, y, cv=cv,
                              scoring="roc_auc", n_jobs=-1)

    return scores.mean()   # Optuna maximizes this


# Create study — Optuna tracks all trials and builds its surrogate model
study = optuna.create_study(
    direction="maximize",          # We want to maximize AUC-ROC
    sampler=optuna.samplers.TPESampler(seed=42),  # Bayesian TPE
    pruner=optuna.pruners.MedianPruner()           # Early stopping for bad trials
)

print("Running Optuna Bayesian Optimization...")
print(f"{'Trial':>6} {'AUC':>8} {'Best AUC':>10} {'n_est':>7} "
      f"{'depth':>7} {'lr_equiv':>10}")
print("-" * 55)


def callback(study, trial):
    """Print progress after each trial."""
    print(f"{trial.number:>6} {trial.value:>8.4f} "
          f"{study.best_value:>10.4f} "
          f"{trial.params.get('n_estimators', '?'):>7} "
          f"{trial.params.get('max_depth', '?'):>7} "
          f"{trial.params.get('max_features', 0):>10.4f}")


study.optimize(
    objective,
    n_trials=80,
    callbacks=[callback],
    show_progress_bar=False
)

print(f"\n{'='*55}")
print(f"OPTUNA COMPLETE")
print(f"{'='*55}")
print(f"Best AUC-ROC:  {study.best_value:.4f}")
print(f"Best trial:    #{study.best_trial.number}")
print(f"Best params:")
for k, v in study.best_params.items():
    print(f"  {k}: {v}")
```

### Optuna Visualization

# Optuna has built-in visualization functions

# 1. Optimization history — how AUC improved over trials
fig1 = optuna.visualization.plot_optimization_history(study)
fig1.show()

# 2. Hyperparameter importance — which HP mattered most
fig2 = optuna.visualization.plot_param_importances(study)
fig2.show()

# 3. Parallel coordinate plot — see relationships between HPs and score
fig3 = optuna.visualization.plot_parallel_coordinate(study)
fig3.show()

# 4. Contour plot — 2D interaction between two HPs
fig4 = optuna.visualization.plot_contour(
    study, params=["n_estimators", "max_depth"]
)
fig4.show()

# 5. Slice plot — how AUC varies with each individual HP
fig5 = optuna.visualization.plot_slice(study)
fig5.show()

### Optuna for Deep Learning (PyTorch)

```py
import optuna
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import numpy as np

optuna.logging.set_verbosity(optuna.logging.WARNING)

# Generate dataset
X_np, y_np = make_classification(
    n_samples=2000, n_features=20, n_informative=10,
    n_classes=2, random_state=42
)

X_tr, X_val, y_tr, y_val = train_test_split(
    X_np, y_np, test_size=0.2, random_state=42
)

scaler = StandardScaler()
X_tr  = scaler.fit_transform(X_tr).astype(np.float32)
X_val = scaler.transform(X_val).astype(np.float32)

# Create PyTorch datasets
train_ds = TensorDataset(torch.tensor(X_tr),
                          torch.tensor(y_tr, dtype=torch.float32))
val_ds   = TensorDataset(torch.tensor(X_val),
                          torch.tensor(y_val, dtype=torch.float32))


def create_model(trial, input_dim):
    """Build a neural network with Optuna-suggested architecture."""

    # Tune number of layers
    n_layers = trial.suggest_int("n_layers", 1, 4)
    layers = []
    in_dim = input_dim

    for i in range(n_layers):
        out_dim = trial.suggest_int(f"n_units_l{i}", 16, 256)
        layers.append(nn.Linear(in_dim, out_dim))
        layers.append(nn.ReLU())

        # Tune dropout for each layer
        dropout_rate = trial.suggest_float(f"dropout_l{i}", 0.0, 0.5)
        if dropout_rate > 0.05:
            layers.append(nn.Dropout(p=dropout_rate))

        in_dim = out_dim

    layers.append(nn.Linear(in_dim, 1))
    layers.append(nn.Sigmoid())

    return nn.Sequential(*layers)


def objective_nn(trial):
    """Objective function for neural network tuning."""

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    # Tune optimizer and learning rate
    optimizer_name = trial.suggest_categorical(
        "optimizer", ["Adam", "RMSprop", "SGD"]
    )
    lr = trial.suggest_float("lr", 1e-4, 1e-1, log=True)
    batch_size = trial.suggest_categorical("batch_size", [16, 32, 64, 128])
    weight_decay = trial.suggest_float("weight_decay", 1e-6, 1e-2, log=True)

    # Create model
    model = create_model(trial, input_dim=20).to(device)

    # Create optimizer
    optimizer_cls = getattr(optim, optimizer_name)
    optimizer = optimizer_cls(model.parameters(),
                               lr=lr, weight_decay=weight_decay)

    criterion = nn.BCELoss()

    train_loader = DataLoader(train_ds, batch_size=batch_size, shuffle=True)
    val_loader   = DataLoader(val_ds,   batch_size=256, shuffle=False)

    # Train for up to 30 epochs
    best_val_acc = 0.0

    for epoch in range(30):
        model.train()
        for X_batch, y_batch in train_loader:
            X_batch, y_batch = X_batch.to(device), y_batch.to(device)
            optimizer.zero_grad()
            pred = model(X_batch).squeeze()
            loss = criterion(pred, y_batch)
            loss.backward()
            optimizer.step()

        # Validation
        model.eval()
        correct = 0
        total = 0
        with torch.no_grad():
            for X_batch, y_batch in val_loader:
                X_batch, y_batch = X_batch.to(device), y_batch.to(device)
                pred = (model(X_batch).squeeze() > 0.5).float()
                correct += (pred == y_batch).sum().item()
                total += len(y_batch)

        val_acc = correct / total
        best_val_acc = max(best_val_acc, val_acc)

        # Optuna pruning: stop unpromising trials early
        trial.report(val_acc, epoch)
        if trial.should_prune():
            raise optuna.exceptions.TrialPruned()

    return best_val_acc


# Run neural network tuning
study_nn = optuna.create_study(
    direction="maximize",
    sampler=optuna.samplers.TPESampler(seed=42),
    pruner=optuna.pruners.MedianPruner(n_startup_trials=5,
                                        n_warmup_steps=10)
)

print("Tuning neural network architecture and training hyperparameters...")
study_nn.optimize(objective_nn, n_trials=30, show_progress_bar=True)

print(f"\nBest Validation Accuracy: {study_nn.best_value:.4f}")
print(f"Best architecture:")
for k, v in study_nn.best_params.items():
    print(f"  {k}: {v}")
```

### Comparing Search Strategies

```py
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score, StratifiedKFold
from sklearn.preprocessing import StandardScaler
from scipy.stats import randint, uniform
import time

data = load_breast_cancer()
X, y = data.data, data.target

scaler = StandardScaler()
X_s = scaler.fit_transform(X)
cv  = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

def run_random_search_tracked(n_trials=50, seed=42):
    """Random search tracking best score over trials."""
    np.random.seed(seed)
    best_scores = []
    best = -np.inf

    for _ in range(n_trials):
        params = {
            "n_estimators":     int(randint(50, 500).rvs()),
            "max_depth":        int(randint(2, 20).rvs()),
            "min_samples_leaf": int(randint(1, 30).rvs()),
            "max_features":     float(uniform(0.1, 0.9).rvs()),
        }
        model = RandomForestClassifier(**params, random_state=42, n_jobs=-1)
        score = cross_val_score(model, X_s, y, cv=cv,
                                 scoring="roc_auc", n_jobs=-1).mean()
        best = max(best, score)
        best_scores.append(best)

    return best_scores


def run_optuna_tracked(n_trials=50):
    """Optuna (Bayesian) tracking best score over trials."""
    import optuna
    optuna.logging.set_verbosity(optuna.logging.WARNING)

    best_scores = []

    def objective(trial):
        params = {
            "n_estimators":     trial.suggest_int("n_estimators", 50, 500),
            "max_depth":        trial.suggest_int("max_depth", 2, 20),
            "min_samples_leaf": trial.suggest_int("min_samples_leaf", 1, 30),
            "max_features":     trial.suggest_float("max_features", 0.1, 1.0),
        }
        model = RandomForestClassifier(**params, random_state=42, n_jobs=-1)
        score = cross_val_score(model, X_s, y, cv=cv,
                                 scoring="roc_auc", n_jobs=-1).mean()
        best_scores.append(max(best_scores[-1] if best_scores else 0, score))
        return score

    study = optuna.create_study(
        direction="maximize",
        sampler=optuna.samplers.TPESampler(seed=42)
    )
    study.optimize(objective, n_trials=n_trials)
    return best_scores


print("Running comparison: Random Search vs Bayesian Optimization")
print("(50 trials each, 5-fold CV per trial)")
print()

n_trials = 50

print("Running Random Search...")
t0 = time.time()
rs_scores = run_random_search_tracked(n_trials)
rs_time = time.time() - t0
print(f"Done. Best: {rs_scores[-1]:.4f} ({rs_time:.1f}s)")

print("Running Bayesian Optimization (Optuna)...")
t0 = time.time()
bo_scores = run_optuna_tracked(n_trials)
bo_time = time.time() - t0
print(f"Done. Best: {bo_scores[-1]:.4f} ({bo_time:.1f}s)")

# Plot comparison
plt.figure(figsize=(10, 5))
plt.plot(range(1, n_trials+1), rs_scores, "b-o",
         markersize=4, alpha=0.8, label=f"Random Search (best={rs_scores[-1]:.4f})")
plt.plot(range(1, n_trials+1), bo_scores, "r-o",
         markersize=4, alpha=0.8, label=f"Bayesian Opt (best={bo_scores[-1]:.4f})")
plt.xlabel("Number of Trials")
plt.ylabel("Best AUC-ROC Found So Far")
plt.title("Random Search vs Bayesian Optimization\nConvergence Speed Comparison")
plt.legend()
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

print(f"\nSummary:")
print(f"  Random Search best:   {rs_scores[-1]:.4f}")
print(f"  Bayesian Optim best:  {bo_scores[-1]:.4f}")
print(f"  Improvement:          {(bo_scores[-1]-rs_scores[-1])*100:.2f}%")
```

### Hyperparameter Tuning Best Practices

### Best Practice 1 — Define a Smart Search Space

```py
# BAD: grid is too coarse or wrong range
bad_grid = {"learning_rate": [0.1, 0.5, 1.0]}
# 0.1 is rarely optimal for neural networks
# Values too spread out — misses the sweet spot

# GOOD: log-uniform scale for learning rate
# (Small changes at small values matter more)
from scipy.stats import loguniform
good_dist = {"learning_rate": loguniform(1e-4, 1e-1)}
# Samples uniformly in log space: 0.0001, 0.001, 0.01, 0.1
# Equal probability of landing in each decade

# GENERAL RULE: use log scale for:
# → Learning rates
# → Regularization strengths (alpha, lambda, weight_decay)
# → Epsilon values
# Use linear scale for:
# → Number of layers, units (integers)
# → Dropout rates (0 to 1)
# → Data-proportional thresholds
```

### Best Practice 2 — Tune the Most Important Hyperparameters First

```py
# Hyperparameter importance (rough guide by model type)

IMPORTANCE_GUIDE = {
    "Random Forest": [
        "n_estimators",       # Most important: more trees = better (to a point)
        "max_depth",          # Controls complexity
        "max_features",       # Feature randomness — key to diversity
        "min_samples_leaf",   # Smoothing
        "min_samples_split"   # Less important
    ],
    "XGBoost": [
        "learning_rate",      # CRITICAL — most impactful
        "max_depth",          # CRITICAL — controls complexity
        "n_estimators",       # Linked to learning_rate
        "subsample",          # Important for regularization
        "colsample_bytree",   # Important for regularization
        "reg_alpha",          # L1 regularization
        "reg_lambda"          # L2 regularization
    ],
    "Neural Network": [
        "learning_rate",      # CRITICAL — most sensitive HP
        "batch_size",         # Important — affects generalization
        "n_layers",           # Architecture
        "n_units",            # Architecture
        "dropout_rate",       # Regularization
        "weight_decay"        # Regularization
    ],
    "SVM": [
        "C",                  # CRITICAL — bias-variance control
        "kernel",             # CRITICAL — determines hypothesis space
        "gamma"               # For RBF kernel — critical
    ]
}
```

### Best Practice 3 — Use Nested Cross-Validation for Unbiased Evaluation

```py
from sklearn.model_selection import (cross_val_score, GridSearchCV,
                                      KFold, StratifiedKFold)
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_breast_cancer
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
import numpy as np

"""
Nested CV prevents overfitting the validation set.

PROBLEM with standard approach:
  Tune HPs on val set → pick best → report val set accuracy
  The reported accuracy is optimistic because you selected
  the model that happened to perform best on THAT val set.

SOLUTION: Nested CV
  Outer loop: gives unbiased estimate of generalization error
  Inner loop: tunes hyperparameters
"""

data = load_breast_cancer()
X, y = data.data, data.target

pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("clf",    RandomForestClassifier(random_state=42))
])

param_grid = {
    "clf__n_estimators": [50, 100, 200],
    "clf__max_depth":    [3, 5, 10, None],
    "clf__max_features": ["sqrt", "log2"]
}

# Inner CV: for hyperparameter selection
inner_cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

# Outer CV: for unbiased performance estimation
outer_cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=0)

# GridSearchCV with inner CV
grid_search = GridSearchCV(
    estimator=pipeline,
    param_grid=param_grid,
    cv=inner_cv,
    scoring="roc_auc",
    n_jobs=-1,
    refit=True
)

# Outer loop: gives honest estimate of generalization
outer_scores = cross_val_score(
    grid_search, X, y,
    cv=outer_cv,
    scoring="roc_auc",
    n_jobs=-1
)

print("Nested Cross-Validation Results:")
print(f"  Outer fold scores: {outer_scores.round(4)}")
print(f"  Mean AUC-ROC:      {outer_scores.mean():.4f}")
print(f"  Std:               {outer_scores.std():.4f}")
print()
print("This is the UNBIASED estimate of generalization performance.")
print("It accounts for the variance in hyperparameter selection itself.")
```

### Best Practice 4 — Warm Starting and Incremental Tuning

```py
import optuna

"""
Don't start from scratch every time.
Load previous study results and continue tuning.
"""

# Save study to SQLite database
storage = "sqlite:///hyperparameter_study.db"

study = optuna.create_study(
    study_name="rf_breast_cancer",
    direction="maximize",
    storage=storage,
    load_if_exists=True    # Resume if study already exists!
)

# Later: load the same study and continue
study_loaded = optuna.load_study(
    study_name="rf_breast_cancer",
    storage=storage
)

print(f"Loaded study with {len(study_loaded.trials)} completed trials")
print(f"Best value so far: {study_loaded.best_value:.4f}")

# Continue optimization from where it left off
# study_loaded.optimize(objective, n_trials=50)
```

### Best Practice 5 — Budget Awareness

```py
def estimate_tuning_budget(n_configs, n_folds, time_per_fit_seconds):
    """
    Calculate total time for hyperparameter search.
    Always estimate before running to avoid surprises.
    """
    total_fits = n_configs * n_folds
    total_seconds = total_fits * time_per_fit_seconds
    total_minutes = total_seconds / 60
    total_hours   = total_minutes / 60

    print(f"{'='*45}")
    print(f"TUNING BUDGET ESTIMATE")
    print(f"{'='*45}")
    print(f"Configurations:   {n_configs}")
    print(f"CV folds:         {n_folds}")
    print(f"Total fits:       {total_fits}")
    print(f"Time per fit:     {time_per_fit_seconds}s")
    print(f"Estimated time:   {total_minutes:.1f} minutes "
          f"({total_hours:.2f} hours)")

    if total_hours > 4:
        print(f"\n⚠️  WARNING: This will take {total_hours:.1f} hours!")
        print("   Consider:")
        print("   → Reducing n_configs")
        print("   → Using fewer CV folds (3 instead of 5)")
        print("   → Using Random Search or Bayesian Opt instead of Grid")
        print("   → Profiling with a subset of data first")
    else:
        print(f"\n✅  Feasible run time.")

    return total_fits, total_seconds

# Example comparisons
print("Grid Search (5 HPs × 4 values each, 5-fold CV, 5s/fit):")
estimate_tuning_budget(4**5, 5, 5)

print("\nRandom Search (100 trials, 5-fold CV, 5s/fit):")
estimate_tuning_budget(100, 5, 5)

print("\nBayesian Opt (50 trials, 5-fold CV, 5s/fit):")
estimate_tuning_budget(50, 5, 5)
```

### Hyperparameter Reference: Common Models

```py
# Complete hyperparameter reference with recommended ranges

HYPERPARAM_REFERENCE = {

    "XGBoost / LightGBM": {
        "n_estimators":       "100-2000 (use early stopping)",
        "learning_rate":      "0.01-0.3 (log scale)",
        "max_depth":          "3-10",
        "subsample":          "0.5-1.0",
        "colsample_bytree":   "0.5-1.0",
        "reg_alpha":          "0-10 (L1, log scale)",
        "reg_lambda":         "0-10 (L2, log scale)",
        "min_child_weight":   "1-10",
        "note": "learning_rate and n_estimators interact — lower LR needs more trees"
    },

    "Random Forest": {
        "n_estimators":       "100-1000 (more is better, diminishing returns)",
        "max_depth":          "None, 5, 10, 20",
        "max_features":       "sqrt (classification), 1/3 (regression)",
        "min_samples_leaf":   "1-20",
        "min_samples_split":  "2-20",
        "note": "max_features is most impactful; n_estimators rarely hurts with more"
    },

    "SVM": {
        "C":       "0.001-1000 (log scale) — controls margin hardness",
        "gamma":   "0.0001-10 (log scale, RBF only) — controls influence radius",
        "kernel":  "rbf (default), linear, poly",
        "note":    "Always scale features before SVM; C and gamma interact strongly"
    },

    "Neural Network": {
        "learning_rate":  "1e-4 to 1e-1 (log scale)",
        "batch_size":     "16, 32, 64, 128, 256",
        "n_layers":       "1-6 for MLP; deeper for CNNs/Transformers",
        "n_units":        "64-1024 (powers of 2)",
        "dropout_rate":   "0.1-0.5",
        "weight_decay":   "1e-5 to 1e-2 (log scale)",
        "optimizer":      "AdamW (default for LLMs), Adam, SGD+momentum",
        "note":           "learning_rate is the most critical; tune it first"
    },

    "Logistic Regression / Ridge / Lasso": {
        "C / alpha":  "1e-4 to 1e4 (log scale)",
        "solver":     "lbfgs (default), saga (for L1), liblinear",
        "max_iter":   "100-10000 (increase if convergence warning)",
        "note":       "C = 1/lambda (inverse regularization strength in sklearn)"
    }
}

for model, params in HYPERPARAM_REFERENCE.items():
    print(f"\n{'='*50}")
    print(f"  {model}")
    print(f"{'='*50}")
    for param, guidance in params.items():
        print(f"  {param:<22}: {guidance}")
```

### Common Mistakes

Tuning on the test set. This is the cardinal sin of hyperparameter tuning. If you select hyperparameters based on test set performance, your final reported metric is optimistic and your model is effectively overfit to the test set. Always use cross-validation on the training set for tuning.

Using too coarse a grid. A grid of [0.001, 0.01, 0.1, 1.0] for learning rate misses the optimal value between grid points. Use loguniform distributions with Random Search or Bayesian Optimization for continuous hyperparameters.

Forgetting to scale inside the pipeline. If you scale before train_test_split, you leak test statistics. If you scale outside the cross-validation loop, you leak validation statistics. Always put the scaler inside a Pipeline so it fits only on training folds.

# WRONG — leaks validation fold statistics
scaler.fit(X_trainval)
X_scaled = scaler.transform(X_trainval)
cross_val_score(model, X_scaled, y)  # Scaler saw validation data!

# CORRECT — scaler fits only on training folds
from sklearn.pipeline import Pipeline
pipeline = Pipeline([("scaler", StandardScaler()), ("model", model)])
cross_val_score(pipeline, X_trainval, y)  # Pipeline handles it correctly

Tuning too many hyperparameters at once. Start with the 1-2 most important hyperparameters. Fix those, then tune the next tier. Random Search and Bayesian Optimization handle many hyperparameters better than Grid Search.

Not setting a random seed. Without fixed random seeds, results are not reproducible. Different runs give different results, making it impossible to compare configurations fairly.

### Interview Questions

### Beginner Level

What is the difference between a parameter and a hyperparameter?

Parameters are values learned automatically from data during training — weights in a neural network, coefficients in linear regression. Hyperparameters are values set by the engineer before training begins that control how the learning process works — learning rate, number of trees, regularization strength. Parameters are optimized by the training algorithm; hyperparameters require a separate search process.

What is Grid Search and what is its main limitation?

Grid Search exhaustively tries every combination of hyperparameter values from a predefined grid. Its main limitation is exponential scaling: every new hyperparameter multiplies the total number of configurations. With 5 hyperparameters each with 5 values, that is 5⁵ = 3,125 combinations, each requiring full cross-validation. For models with many hyperparameters or expensive training, this becomes computationally infeasible.

Why do we use cross-validation for hyperparameter tuning instead of a fixed validation set?

A fixed validation set gives a noisy estimate of performance — different splits give different results. Cross-validation averages performance across multiple folds, giving a more stable and reliable estimate. It also uses all available data for both training and validation, which is especially important with small datasets. Additionally, the variance of cross-validation scores tells you how stable a configuration is across different data subsets.

### Intermediate Level

Why is Random Search often better than Grid Search?

Bergstra and Bengio (2012) proved that when only a few hyperparameters significantly affect performance, Random Search is more efficient than Grid Search. Grid Search wastes evaluations: it tests many values of unimportant hyperparameters for every unique combination of important ones. Random Search samples different values of all hyperparameters each trial, so it explores the important hyperparameter dimensions much more thoroughly in the same number of evaluations. In practice, Random Search with 100 trials often outperforms Grid Search with 200 trials in the same time budget.

What is Bayesian Optimization and how does it differ from Random Search?

Bayesian Optimization builds a probabilistic surrogate model — typically a Gaussian Process or Tree-structured Parzen Estimator — of the objective function. After each trial, the surrogate model is updated with the new observation. An acquisition function then uses this model to decide the next configuration to evaluate, balancing exploration (trying uncertain regions) with exploitation (trying promising regions). Random Search treats each trial as independent and learns nothing from previous results. Bayesian Optimization learns the shape of the objective landscape and focuses evaluations where they are most likely to improve performance, making it significantly more efficient for expensive-to-evaluate objectives.

What is nested cross-validation and why is it needed?

Standard cross-validation with hyperparameter tuning still introduces bias — you select the hyperparameters that happened to perform best on those specific folds, which may be overly optimistic. Nested cross-validation uses two loops: an inner loop for hyperparameter selection and an outer loop for unbiased performance estimation. The outer loop hides each test fold completely from the inner tuning process. The outer fold scores give an honest estimate of how well the tuning process generalizes — not just how well the best-found configuration performs on the data used to find it.

### Advanced Level

What is the multi-fidelity optimization approach and when would you use it?

Multi-fidelity optimization evaluates configurations at different levels of resource expenditure — for example, training for 5 epochs instead of 100, or using 10% of the data instead of all of it. Unpromising configurations are identified and eliminated early using low-fidelity evaluations, saving compute for the truly promising configurations. Hyperband and ASHA (Asynchronous Successive Halving) are popular multi-fidelity algorithms. They are particularly valuable when training a single model is expensive — large neural networks, deep learning on large datasets, or fine-tuning foundation models — where even 50 full evaluations would take days.

How does the Tree-structured Parzen Estimator (TPE) work?

TPE, the algorithm underlying Optuna, models the hyperparameter search differently from Gaussian Process approaches. Instead of modeling p(score | hyperparameters) directly, it models two distributions: l(x) — the density of configurations among the top-performing trials — and g(x) — the density among the rest. The acquisition function maximizes l(x)/g(x): configurations that are likely to come from the good-performing group and unlikely from the bad-performing group. TPE scales much better than Gaussian Processes to high-dimensional hyperparameter spaces, handles categorical and conditional hyperparameters naturally, and is the reason Optuna outperforms many GP-based tuning libraries on practical ML workloads.

### Practical Exercises

Exercise 1: Using the California Housing dataset, perform a complete hyperparameter search for XGBoost using all three methods: Grid Search (3×3×3 grid), Random Search (50 trials), and Optuna (50 trials). Record the best test RMSE and total compute time for each. Which gives the best result per minute of compute?

Exercise 2: Demonstrate the test set contamination problem. Tune a Random Forest on the Breast Cancer dataset using the test set directly (wrong approach) vs. using nested CV (correct approach). Compare the reported AUC-ROC scores. How optimistic was the contaminated score?

Exercise 3: Implement a learning rate finder for a PyTorch neural network. Start with a very low learning rate (1e-7) and exponentially increase it over 100 steps while recording the loss. Plot loss vs. learning rate on a log scale. Identify the optimal learning rate as the point where loss decreases most steeply.

Exercise 4: Using Optuna, tune a LightGBM model on a dataset of your choice. After 50 trials, plot the hyperparameter importance chart. Which hyperparameters mattered most? How does this compare to your intuition from the importance guide in this chapter?

Exercise 5: Build a full nested cross-validation pipeline using GridSearchCV inside cross_val_score. Compare the nested CV AUC estimate with the non-nested (standard) CV AUC estimate on the same dataset. Quantify the optimism bias of the non-nested approach.

### Mini Project: AutoML Tuning Pipeline

```py
# automl_tuning_pipeline.py
# A complete automated hyperparameter tuning system
# Compares multiple model families with Bayesian Optimization

import optuna
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import time
import warnings
from sklearn.datasets import load_breast_cancer, load_wine
from sklearn.model_selection import (cross_val_score, train_test_split,
                                      StratifiedKFold)
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.ensemble import (RandomForestClassifier,
                               GradientBoostingClassifier)
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.metrics import classification_report, roc_auc_score

optuna.logging.set_verbosity(optuna.logging.WARNING)
warnings.filterwarnings("ignore")


class AutoMLTuner:
    """
    Automated hyperparameter tuning system using Bayesian Optimization.
    Tunes multiple model families and selects the best.
    """

    def __init__(self, n_trials=30, cv=5, scoring="roc_auc",
                 random_state=42):
        self.n_trials = n_trials
        self.cv = StratifiedKFold(n_splits=cv, shuffle=True,
                                   random_state=random_state)
        self.scoring = scoring
        self.random_state = random_state
        self.results = {}
        self.best_model_name = None
        self.best_pipeline = None

    def _make_rf_objective(self, X, y):
        def objective(trial):
            params = {
                "n_estimators":     trial.suggest_int("n_estimators", 50, 300),
                "max_depth":        trial.suggest_int("max_depth", 2, 15),
                "min_samples_leaf": trial.suggest_int("min_samples_leaf", 1, 20),
                "max_features":     trial.suggest_float("max_features", 0.1, 1.0),
            }
            model = RandomForestClassifier(
                **params, random_state=self.random_state, n_jobs=-1
            )
            pipeline = Pipeline([("scaler", StandardScaler()), ("clf", model)])
            scores = cross_val_score(pipeline, X, y, cv=self.cv,
                                      scoring=self.scoring, n_jobs=-1)
            return scores.mean()
        return objective

    def _make_gb_objective(self, X, y):
        def objective(trial):
            params = {
                "n_estimators":  trial.suggest_int("n_estimators", 50, 300),
                "max_depth":     trial.suggest_int("max_depth", 2, 8),
                "learning_rate": trial.suggest_float("learning_rate",
                                                       1e-3, 0.3, log=True),
                "subsample":     trial.suggest_float("subsample", 0.5, 1.0),
                "max_features":  trial.suggest_float("max_features", 0.3, 1.0),
            }
            model = GradientBoostingClassifier(
                **params, random_state=self.random_state
            )
            pipeline = Pipeline([("scaler", StandardScaler()), ("clf", model)])
            scores = cross_val_score(pipeline, X, y, cv=self.cv,
                                      scoring=self.scoring, n_jobs=-1)
            return scores.mean()
        return objective

    def _make_lr_objective(self, X, y):
        def objective(trial):
            C = trial.suggest_float("C", 1e-4, 1e3, log=True)
            solver = trial.suggest_categorical("solver", ["lbfgs", "saga"])
            penalty = trial.suggest_categorical("penalty", ["l2", "l1"])
            if penalty == "l1" and solver == "lbfgs":
                penalty = "l2"
            model = LogisticRegression(
                C=C, solver=solver, penalty=penalty,
                max_iter=1000, random_state=self.random_state
            )
            pipeline = Pipeline([("scaler", StandardScaler()), ("clf", model)])
            scores = cross_val_score(pipeline, X, y, cv=self.cv,
                                      scoring=self.scoring, n_jobs=-1)
            return scores.mean()
        return objective

    def _make_svm_objective(self, X, y):
        def objective(trial):
            C     = trial.suggest_float("C", 1e-2, 1e3, log=True)
            gamma = trial.suggest_float("gamma", 1e-4, 1e1, log=True)
            model = SVC(C=C, gamma=gamma, kernel="rbf",
                        probability=True, random_state=self.random_state)
            pipeline = Pipeline([("scaler", StandardScaler()), ("clf", model)])
            scores = cross_val_score(pipeline, X, y, cv=self.cv,
                                      scoring=self.scoring, n_jobs=-1)
            return scores.mean()
        return objective

    def fit(self, X, y):
        """Tune all model families and select the best."""

        model_objectives = {
            "Random Forest":      self._make_rf_objective(X, y),
            "Gradient Boosting":  self._make_gb_objective(X, y),
            "Logistic Regression":self._make_lr_objective(X, y),
            "SVM":                self._make_svm_objective(X, y),
        }

        print(f"\n{'='*60}")
        print(f"  AutoML Tuner — {self.n_trials} trials per model")
        print(f"{'='*60}\n")

        for model_name, objective in model_objectives.items():
            print(f"Tuning {model_name}...", end=" ", flush=True)
            start = time.time()

            study = optuna.create_study(
                direction="maximize",
                sampler=optuna.samplers.TPESampler(seed=self.random_state)
            )
            study.optimize(objective, n_trials=self.n_trials)
            elapsed = time.time() - start

            self.results[model_name] = {
                "best_score": study.best_value,
                "best_params": study.best_params,
                "time": elapsed,
                "study": study
            }
            print(f"Best AUC: {study.best_value:.4f} ({elapsed:.1f}s)")

        # Select best model
        self.best_model_name = max(
            self.results, key=lambda k: self.results[k]["best_score"]
        )
        return self

    def summary(self):
        """Print tuning summary table."""
        print(f"\n{'='*60}")
        print(f"  AUTOML TUNING SUMMARY")
        print(f"{'='*60}")
        print(f"\n{'Model':<22} {'Best AUC':>10} {'Time(s)':>9} {'Status'}")
        print("-" * 55)

        for name, res in sorted(self.results.items(),
                                  key=lambda x: x[1]["best_score"],
                                  reverse=True):
            flag = " ← BEST" if name == self.best_model_name else ""
            print(f"{name:<22} {res['best_score']:>10.4f} "
                  f"{res['time']:>9.1f}{flag}")

        best = self.results[self.best_model_name]
        print(f"\nBest Model: {self.best_model_name}")
        print(f"Best Score: {best['best_score']:.4f}")
        print(f"\nBest Hyperparameters:")
        for k, v in best["best_params"].items():
            print(f"  {k}: {v:.4f}" if isinstance(v, float)
                  else f"  {k}: {v}")

    def plot_convergence(self):
        """Plot convergence for all models."""
        fig, axes = plt.subplots(2, 2, figsize=(14, 10))
        fig.suptitle("AutoML: Bayesian Optimization Convergence", fontsize=13)

        for ax, (name, res) in zip(axes.flat, self.results.items()):
            trials = res["study"].trials
            scores = [t.value for t in trials if t.value is not None]
            best_so_far = np.maximum.accumulate(scores)

            ax.plot(scores, "bo", alpha=0.4, markersize=4,
                    label="Trial score")
            ax.plot(best_so_far, "r-", linewidth=2,
                    label=f"Best: {best_so_far[-1]:.4f}")
            ax.set_title(name)
            ax.set_xlabel("Trial")
            ax.set_ylabel("AUC-ROC")
            ax.legend()
            ax.grid(True, alpha=0.3)

        plt.tight_layout()
        plt.savefig("automl_convergence.png", dpi=150)
        plt.show()
        print("Convergence plot saved to automl_convergence.png")


def main():
    # Load dataset
    data = load_breast_cancer()
    X, y = data.data, data.target

    # Hold out test set — never touched during tuning
    X_trainval, X_test, y_trainval, y_test = train_test_split(
        X, y, test_size=0.15, random_state=42, stratify=y
    )

    print(f"Dataset: Breast Cancer Wisconsin")
    print(f"Train+Val: {X_trainval.shape[0]} | Test: {X_test.shape[0]}")
    print(f"Test set locked until final evaluation.")

    # Run AutoML tuner
    tuner = AutoMLTuner(n_trials=30, cv=5, random_state=42)
    tuner.fit(X_trainval, y_trainval)
    tuner.summary()
    tuner.plot_convergence()

    # Final evaluation on locked test set (only once)
    best_res   = tuner.results[tuner.best_model_name]
    best_params = best_res["best_params"]

    print(f"\n{'='*60}")
    print(f"  FINAL TEST SET EVALUATION")
    print(f"{'='*60}")

    # Rebuild best pipeline with tuned params
    if tuner.best_model_name == "Random Forest":
        clf = RandomForestClassifier(**best_params, random_state=42, n_jobs=-1)
    elif tuner.best_model_name == "Gradient Boosting":
        clf = GradientBoostingClassifier(**best_params, random_state=42)
    elif tuner.best_model_name == "SVM":
        clf = SVC(**best_params, kernel="rbf", probability=True, random_state=42)
    else:
        clf = LogisticRegression(**best_params, max_iter=1000, random_state=42)

    final_pipeline = Pipeline([("scaler", StandardScaler()), ("clf", clf)])
    final_pipeline.fit(X_trainval, y_trainval)

    y_pred = final_pipeline.predict(X_test)
    y_prob = final_pipeline.predict_proba(X_test)[:, 1]
    test_auc = roc_auc_score(y_test, y_prob)

    print(f"Best Model:    {tuner.best_model_name}")
    print(f"CV AUC-ROC:    {best_res['best_score']:.4f}")
    print(f"Test AUC-ROC:  {test_auc:.4f}")
    print()
    print(classification_report(y_test, y_pred,
                                 target_names=data.target_names))


if __name__ == "__main__":
    main()
```

### Chapter Summary

- Parameters are learned from data automatically; hyperparameters are set by the engineer before training and control how learning happens

- The correct evaluation protocol: tune on train/validation using cross-validation, report final score on test set exactly once

- Grid Search exhaustively tries all combinations — guaranteed exhaustive but exponentially expensive; best for small discrete spaces

- Random Search samples randomly from distributions — more efficient than Grid Search when few hyperparameters matter; use log-uniform for learning rates and regularization strengths

- Bayesian Optimization builds a surrogate model of the objective and uses an acquisition function to decide the next trial — significantly more efficient than random search for expensive objectives

- Optuna uses Tree-structured Parzen Estimator (TPE) — the industry standard for hyperparameter optimization in 2026

- Nested cross-validation gives an unbiased estimate of generalization by separating the tuning loop from the evaluation loop

- Always use a Pipeline to include preprocessing inside cross-validation — prevents data leakage

- Learning rate is the most important hyperparameter for neural networks; always tune it first and on a log scale

- Multi-fidelity methods (Hyperband, ASHA) eliminate poor configurations early — essential for expensive deep learning tuning

### Cheat Sheet

# Grid Search
from sklearn.model_selection import GridSearchCV
gs = GridSearchCV(pipeline, param_grid, cv=5, scoring="roc_auc", n_jobs=-1)
gs.fit(X_train, y_train)
print(gs.best_params_, gs.best_score_)

# Random Search
from sklearn.model_selection import RandomizedSearchCV
from scipy.stats import loguniform, randint
rs = RandomizedSearchCV(pipeline, param_dists, n_iter=100,
                         cv=5, scoring="roc_auc", n_jobs=-1, random_state=42)
rs.fit(X_train, y_train)

# Optuna (Bayesian)
import optuna
optuna.logging.set_verbosity(optuna.logging.WARNING)

def objective(trial):
    lr    = trial.suggest_float("lr", 1e-4, 1e-1, log=True)
    depth = trial.suggest_int("depth", 2, 10)
    # ... build and evaluate model
    return cv_score

study = optuna.create_study(direction="maximize")
study.optimize(objective, n_trials=50)
print(study.best_params, study.best_value)

# Always use Pipeline (prevents leakage)
from sklearn.pipeline import Pipeline
pipeline = Pipeline([("scaler", StandardScaler()), ("clf", model)])

# Nested CV (unbiased estimate)
from sklearn.model_selection import cross_val_score
outer_scores = cross_val_score(GridSearchCV(pipeline, grid, cv=5),
                                X, y, cv=5, scoring="roc_auc")

# Hyperparameter scale guide
loguniform(1e-4, 1e-1)  # Learning rate, alpha, lambda
randint(2, 20)           # Depth, n_layers, k
uniform(0.0, 0.5)        # Dropout rate, subsample

### Revision Notes

- Parameters = learned by training; Hyperparameters = set by engineer before training

- Grid Search = exhaustive, exponential cost; best for ≤3 HPs with small discrete spaces

- Random Search = samples distributions; better than Grid when many HPs are unimportant

- Bayesian Opt = learns from previous trials via surrogate model; most efficient for expensive objectives

- Optuna = TPE-based; industry standard in 2026; supports pruning, persistence, visualization

- Always: Pipeline + CV for tuning; test set only at the very end; nested CV for unbiased estimates

- Log scale for: learning rate, regularization strength, epsilon

- Linear/integer for: layers, units, depth, batch size, dropout

- Never tune on test set — reported score becomes optimistic and model is overfit to the test set

### Further Reading

- Bergstra & Bengio (2012) — Random Search for Hyperparameter Optimization: https://jmlr.org/papers/v13/bergstra12a.html

- Optuna Documentation: https://optuna.readthedocs.io

- Hyperband Paper: https://arxiv.org/abs/1603.06212

- AutoML Book (free): https://www.automl.org/book/

- Scikit-learn Tuning Guide: https://scikit-learn.org/stable/modules/grid_search.html

### Assignment

Build a Production Hyperparameter Tuning Framework that:

- Accepts any scikit-learn compatible dataset and model family

- Automatically detects whether the problem is classification or regression and sets the appropriate metric

- Runs all three search strategies — Grid Search, Random Search, and Optuna — with the same compute budget (same total number of model fits)

- Tracks and plots convergence curves for all three methods on the same axes

- Implements nested cross-validation for the final unbiased performance estimate

- Generates a complete report including: best hyperparameters per method, convergence plot, hyperparameter importance (via Optuna), compute time comparison, and the final nested CV score

- Saves the best Optuna study to a SQLite database so tuning can be resumed later

Test on: Breast Cancer, Wine, California Housing, and one Kaggle dataset of your choice.

CHECKPOINT: Current Position: Part 6 → Chapter 38 Complete Part 6 Complete ✅

Next: Part 7 → Chapter 39: Linear Regression

Type "Continue" to proceed to Chapter 39.

