---
lesson_id: AIML-ENGINEER-CH04-L02
title: "Linear Regression"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 34
order: 2
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-38-linear-regression"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Linear Regression

### Learning Objectives

By the end of this chapter you will be able to:

- Understand the theory and geometric intuition behind linear regression

- Derive the cost function and understand why Mean Squared Error is used

- Implement gradient descent from scratch to train a linear regression model

- Derive and apply the Ordinary Least Squares closed-form solution

- Understand the assumptions of linear regression and how to diagnose violations

- Implement polynomial regression to model non-linear relationships

- Build production-quality linear regression pipelines using Scikit-learn

- Apply linear regression to real-world prediction problems

- Answer every linear regression interview question with confidence

### Introduction

Linear regression is the foundation of all of machine learning. Every concept that you will encounter in this handbook — gradient descent, cost functions, regularization, overfitting, model evaluation, feature engineering — is most clearly understood through the lens of linear regression first.

Do not underestimate this algorithm because of its simplicity. Linear regression is used in production at every major tech company. It is the baseline every more complex model must beat to justify its additional complexity. It is the mental model practitioners reach for first when exploring a new problem. And it is the algorithm interviewers use to test whether candidates actually understand what is happening underneath the abstractions.

In 2026, with the rise of LLMs and deep learning, junior engineers sometimes skip linear regression entirely and jump straight to neural networks. The engineers who take the time to truly understand linear regression — the math, the geometry, the assumptions, the failure modes — are the ones who build better models, debug faster, and communicate more clearly with stakeholders.

### Theory and Intuition

### The Problem Statement

Linear regression answers a simple question: given input features X, can we predict a continuous output y by finding the best straight line (or hyperplane in higher dimensions) through the data?

The relationship we assume:

y = w₀ + w₁x₁ + w₂x₂ + ... + wₙxₙ + ε

Where:

- y is the target variable (what we are predicting)

- x₁, x₂, ..., xₙ are the input features

- w₀ is the bias (intercept) — where the line crosses the y-axis

- w₁, w₂, ..., wₙ are the weights (coefficients) — how much each feature contributes

- ε is the irreducible error (noise that no model can capture)

Our goal is to learn the weights w that minimize the difference between our predictions and the actual values.

### Geometric Intuition

In one dimension (one feature), linear regression fits a line through a scatter plot of points. The line tries to pass as close as possible to all points simultaneously — not through any single point, but minimizing total distance from all points.

In two dimensions (two features), it fits a plane through a 3D scatter plot. In n dimensions (n features), it fits a hyperplane — the same idea generalized beyond our ability to visualize.

```py
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

# Generate synthetic data: house size vs price
np.random.seed(42)
n_samples = 100

house_size = np.random.uniform(500, 3500, n_samples)  # sq ft
# True relationship: price = 150 * size + 50000 + noise
house_price = 150 * house_size + 50000 + np.random.normal(0, 30000, n_samples)

# What linear regression finds: the best-fit line
# Visually, this is the line that minimizes vertical distances to all points

print("Sample data:")
for size, price in zip(house_size[:5], house_price[:5]):
    print(f"  Size: {size:6.0f} sqft → Price: ${price:,.0f}")
```

### The Hypothesis Function

In vector form, we write the prediction for a single sample as:

ŷ = wᵀx = w₀·1 + w₁·x₁ + w₂·x₂ + ... + wₙ·xₙ

For a full dataset of m samples with n features, we write it as a matrix operation:

```py
ŷ = Xw

Where:
X is (m × n+1) — the design matrix with a column of 1s prepended for the bias
w is (n+1 × 1) — the weight vector including bias w₀
ŷ is (m × 1)   — the vector of predictions
 # Matrix representation
# X design matrix: each row is one training example [1, x1, x2, ..., xn]
# The leading 1 handles the bias term without special treatment

def add_bias_column(X):
    """Prepend a column of ones for the bias term"""
    m = X.shape[0]
    ones = np.ones((m, 1))
    return np.hstack([ones, X])

# Example
X_raw = np.array([[1500], [2000], [2500], [3000]])  # house sizes
X = add_bias_column(X_raw)
w = np.array([50000, 150])   # [bias, weight for size]

predictions = X @ w   # Matrix multiplication
print("Predictions:", predictions)
# [275000, 350000, 425000, 500000]
```

### The Cost Function

We need a way to measure how wrong our predictions are. The standard choice for regression is Mean Squared Error (MSE).

### Mean Squared Error

MSE = (1/m) Σᵢ (ŷᵢ - yᵢ)²

Or in the convention used for gradient descent derivation (with 1/2m for cleaner derivatives):

J(w) = (1/2m) Σᵢ (ŷᵢ - yᵢ)²
     = (1/2m) ||Xw - y||²

### Why Squared Error?

```py
# Why not absolute error? Why not fourth power?

# Absolute error: |ŷ - y|
# Problem: not differentiable at 0 — gradient descent has trouble

# Squared error: (ŷ - y)²
# Benefits:
# 1. Always differentiable — gradient exists everywhere
# 2. Penalizes large errors more than small ones (squared amplifies outlier impact)
# 3. Has a unique global minimum for linear models (convex)
# 4. Corresponds to Maximum Likelihood Estimation under Gaussian noise assumption

# Fourth power: (ŷ - y)⁴
# Problem: even more sensitive to outliers, harder to optimize

def mse_loss(y_pred, y_true):
    """Mean Squared Error"""
    m = len(y_true)
    return (1 / (2 * m)) * np.sum((y_pred - y_true) ** 2)

# Example
y_true = np.array([100, 200, 300, 400])
y_pred = np.array([110, 185, 310, 390])
print(f"MSE Loss: {mse_loss(y_pred, y_true):.4f}")
```

### MSE is Convex

The MSE cost function with respect to weights w is a convex function — a bowl-shaped parabola (in 2D) or paraboloid (in higher dimensions). This is critically important because:

- A convex function has exactly one global minimum — no local minima to get stuck in

- Gradient descent is guaranteed to converge to the global optimum

- This distinguishes linear regression from deep neural networks, which are non-convex

# Visualize the convex loss surface for a simple 1D case
w0_range = np.linspace(-100000, 200000, 100)
w1_range = np.linspace(0, 300, 100)

# For visualization, fix one parameter and vary the other
X_simple = house_size.reshape(-1, 1)
X_design = add_bias_column(X_simple)

losses = []
for w1 in w1_range:
    w = np.array([50000, w1])
    y_pred = X_design @ w
    loss = mse_loss(y_pred, house_price)
    losses.append(loss)

# The loss curve is a parabola — convex, one minimum
print("Loss at w1=0:   ", mse_loss(X_design @ np.array([50000, 0]),   house_price))
print("Loss at w1=150: ", mse_loss(X_design @ np.array([50000, 150]), house_price))
print("Loss at w1=300: ", mse_loss(X_design @ np.array([50000, 300]), house_price))
# Minimum is near w1=150 — our true coefficient

### Gradient Descent

Gradient descent is the algorithm that minimizes the cost function by iteratively moving in the direction of steepest descent.

### The Gradient

The gradient of J(w) with respect to w tells us which direction increases the loss most steeply. We move in the opposite direction to decrease the loss.

Derivation of the gradient:

J(w) = (1/2m) (Xw - y)ᵀ(Xw - y)

∂J/∂w = (1/m) Xᵀ(Xw - y)
       = (1/m) Xᵀ(ŷ - y)

The update rule for each step:

w := w - α × ∂J/∂w
w := w - (α/m) × Xᵀ(ŷ - y)

Where α (alpha) is the learning rate — how large a step we take each iteration.

### Implementation from Scratch

```py
class LinearRegressionGD:
    """
    Linear Regression trained with Gradient Descent.
    Implemented from scratch using only NumPy.
    """

    def __init__(self, learning_rate=0.01, n_iterations=1000):
        self.learning_rate = learning_rate
        self.n_iterations = n_iterations
        self.weights = None
        self.bias = None
        self.loss_history = []

    def fit(self, X, y):
        """
        Train the model using batch gradient descent.

        X: (m, n) feature matrix
        y: (m,) target vector
        """
        m, n = X.shape

        # Initialize weights to zero (or small random values)
        self.weights = np.zeros(n)
        self.bias = 0.0

        for iteration in range(self.n_iterations):
            # Forward pass: compute predictions
            y_pred = self._predict(X)

            # Compute residuals (errors)
            residuals = y_pred - y   # (m,)

            # Compute gradients
            dw = (1 / m) * X.T @ residuals   # (n,)
            db = (1 / m) * np.sum(residuals)  # scalar

            # Update weights
            self.weights -= self.learning_rate * dw
            self.bias    -= self.learning_rate * db

            # Record loss
            loss = (1 / (2 * m)) * np.sum(residuals ** 2)
            self.loss_history.append(loss)

            # Log progress
            if iteration % 100 == 0:
                print(f"Iteration {iteration:5d} | Loss: {loss:.6f}")

        return self

    def _predict(self, X):
        return X @ self.weights + self.bias

    def predict(self, X):
        return self._predict(X)

    def score(self, X, y):
        """R² score"""
        y_pred = self.predict(X)
        ss_res = np.sum((y - y_pred) ** 2)
        ss_tot = np.sum((y - np.mean(y)) ** 2)
        return 1 - (ss_res / ss_tot)


# Train on house price data
from sklearn.preprocessing import StandardScaler

X = house_size.reshape(-1, 1)
y = house_price

# Feature scaling is CRITICAL for gradient descent
# Without it, different features have vastly different scales
# and gradient descent struggles to converge
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Split into train and test
split_idx = int(0.8 * len(X_scaled))
X_train, X_test = X_scaled[:split_idx], X_scaled[split_idx:]
y_train, y_test = y[:split_idx], y[split_idx:]

# Train
model = LinearRegressionGD(learning_rate=0.1, n_iterations=500)
model.fit(X_train, y_train)

# Evaluate
train_r2 = model.score(X_train, y_train)
test_r2  = model.score(X_test, y_test)
print(f"\nTrain R²: {train_r2:.4f}")
print(f"Test R²:  {test_r2:.4f}")
```

### Learning Rate: The Critical Hyperparameter

```py
# Effect of learning rate on convergence

learning_rates = [0.001, 0.01, 0.1, 0.5, 1.0]

for lr in learning_rates:
    model = LinearRegressionGD(learning_rate=lr, n_iterations=200)
    # Suppress printing for this demo
    import io, sys
    old_stdout = sys.stdout
    sys.stdout = io.StringIO()
    model.fit(X_train, y_train)
    sys.stdout = old_stdout

    final_loss = model.loss_history[-1]
    converged = final_loss < 1e9 and not np.isnan(final_loss)
    print(f"LR={lr:.3f} | Final Loss: {final_loss:.2e} | "
          f"{'✓ Converged' if converged else '✗ Diverged'}")

# Output shows:
# Too small LR: converges slowly, loss still high after 200 iterations
# Good LR:      converges smoothly to a low loss
# Too large LR: loss oscillates or diverges to infinity (NaN)
```

### Batch vs Stochastic vs Mini-Batch Gradient Descent

```py
class LinearRegressionSGD:
    """
    Linear Regression with Mini-Batch Stochastic Gradient Descent.
    More practical for large datasets.
    """

    def __init__(self, learning_rate=0.01, n_epochs=100, batch_size=32):
        self.learning_rate = learning_rate
        self.n_epochs = n_epochs
        self.batch_size = batch_size
        self.weights = None
        self.bias = None
        self.loss_history = []

    def fit(self, X, y):
        m, n = X.shape
        self.weights = np.zeros(n)
        self.bias = 0.0

        for epoch in range(self.n_epochs):
            # Shuffle data at the start of each epoch
            indices = np.random.permutation(m)
            X_shuffled = X[indices]
            y_shuffled = y[indices]

            epoch_losses = []

            # Process mini-batches
            for start in range(0, m, self.batch_size):
                end = min(start + self.batch_size, m)
                X_batch = X_shuffled[start:end]
                y_batch = y_shuffled[start:end]
                batch_size = end - start

                # Forward pass
                y_pred = X_batch @ self.weights + self.bias

                # Gradients
                residuals = y_pred - y_batch
                dw = (1 / batch_size) * X_batch.T @ residuals
                db = (1 / batch_size) * np.sum(residuals)

                # Update
                self.weights -= self.learning_rate * dw
                self.bias    -= self.learning_rate * db

                batch_loss = (1/(2*batch_size)) * np.sum(residuals**2)
                epoch_losses.append(batch_loss)

            avg_epoch_loss = np.mean(epoch_losses)
            self.loss_history.append(avg_epoch_loss)

            if epoch % 20 == 0:
                print(f"Epoch {epoch:4d} | Loss: {avg_epoch_loss:.6f}")

        return self

    def predict(self, X):
        return X @ self.weights + self.bias


# Comparison
print("\nBatch GD vs Mini-Batch SGD:")
print("Batch GD:     One update per epoch using ALL data — accurate gradient")
print("Mini-Batch:   Many updates per epoch using BATCHES — noisy but faster")
print("Stochastic:   One update per sample — very noisy, fastest per epoch")
print("\nIn deep learning: mini-batch (batch_size=32 or 64) is the standard")
```

### Ordinary Least Squares — The Closed-Form Solution

For linear regression, there is a direct mathematical solution that finds the optimal weights in one step — no iteration required.

### Derivation

We want to minimize:

J(w) = (1/2m) ||Xw - y||²

Set the gradient equal to zero:

∂J/∂w = (1/m) Xᵀ(Xw - y) = 0

Xᵀ(Xw - y) = 0
XᵀXw = Xᵀy
w = (XᵀX)⁻¹Xᵀy

This is the Normal Equation — the Ordinary Least Squares (OLS) solution.

```py
class LinearRegressionOLS:
    """
    Linear Regression with Ordinary Least Squares closed-form solution.
    Computes optimal weights directly — no iteration needed.
    """

    def __init__(self):
        self.weights = None    # Includes bias as first element
        self.coef_ = None
        self.intercept_ = None

    def fit(self, X, y):
        """
        Solve w = (XᵀX)⁻¹Xᵀy
        """
        m = X.shape[0]

        # Add bias column (column of ones)
        X_b = np.hstack([np.ones((m, 1)), X])

        # Normal equation: w = (XᵀX)⁻¹Xᵀy
        # np.linalg.pinv handles the case where XᵀX is singular
        self.weights = np.linalg.pinv(X_b.T @ X_b) @ X_b.T @ y

        self.intercept_ = self.weights[0]
        self.coef_ = self.weights[1:]

        return self

    def predict(self, X):
        m = X.shape[0]
        X_b = np.hstack([np.ones((m, 1)), X])
        return X_b @ self.weights

    def score(self, X, y):
        y_pred = self.predict(X)
        ss_res = np.sum((y - y_pred) ** 2)
        ss_tot = np.sum((y - np.mean(y)) ** 2)
        return 1 - (ss_res / ss_tot)


# Train OLS on house price data (no scaling needed for OLS)
X_raw = house_size.reshape(-1, 1)

split_idx = int(0.8 * len(X_raw))
X_train_raw, X_test_raw = X_raw[:split_idx], X_raw[split_idx:]
y_train, y_test = house_price[:split_idx], house_price[split_idx:]

ols_model = LinearRegressionOLS()
ols_model.fit(X_train_raw, y_train)

print(f"OLS Intercept: {ols_model.intercept_:,.2f}")
print(f"OLS Coefficient: {ols_model.coef_[0]:.4f}")
print(f"True intercept: ~50,000")
print(f"True coefficient: ~150")
print(f"\nTest R²: {ols_model.score(X_test_raw, y_test):.4f}")
```

### OLS vs Gradient Descent: When to Use Which

OLS (Normal Equation)       Gradient Descent
---------------------------------------------------------------------------
Speed               O(n³) — one-time solve      O(k × m × n) per epoch
Features (n)        Slow for n > ~10,000         Scales to millions
Samples (m)         Fine for large m             Required for huge m
Feature scaling     Not required                 Required
Hyperparameters     None                         Learning rate, epochs
Guarantees          Exact global optimum         Converges to optimum
Memory              Must invert n×n matrix       Only stores gradients
Extensions          Harder to add regularization Easy to add regularization

Verdict:
- Use OLS for:   small/medium n (<10,000 features), exploration, interpretability
- Use GD for:    large datasets, online learning, deep learning integration

### Multiple Linear Regression

Real problems always have multiple features. The math is identical — we simply extend to more dimensions.

```py
# House price with multiple features
np.random.seed(42)
n = 500

size      = np.random.uniform(500, 3500, n)     # sqft
bedrooms  = np.random.randint(1, 6, n)          # number of bedrooms
bathrooms = np.random.uniform(1, 4, n)          # number of bathrooms
age       = np.random.uniform(0, 50, n)         # years old
distance  = np.random.uniform(1, 30, n)         # km from city center

# True relationship (with noise)
price = (
    150 * size +
    10000 * bedrooms +
    15000 * bathrooms -
    2000 * age -
    5000 * distance +
    50000 +
    np.random.normal(0, 25000, n)
)

# Feature matrix
X_multi = np.column_stack([size, bedrooms, bathrooms, age, distance])
feature_names = ["size", "bedrooms", "bathrooms", "age", "distance"]

# Train OLS
split = int(0.8 * n)
X_train_m, X_test_m = X_multi[:split], X_multi[split:]
y_train_m, y_test_m = price[:split], price[split:]

model_multi = LinearRegressionOLS()
model_multi.fit(X_train_m, y_train_m)

print("Multiple Linear Regression Coefficients:")
print(f"  Intercept: {model_multi.intercept_:,.2f} (true: ~50,000)")
for name, coef in zip(feature_names, model_multi.coef_):
    print(f"  {name:<12}: {coef:>10.2f}")

print(f"\nTrain R²: {model_multi.score(X_train_m, y_train_m):.4f}")
print(f"Test R²:  {model_multi.score(X_test_m, y_test_m):.4f}")
```

### Assumptions of Linear Regression

Linear regression makes specific assumptions about the data. Violating them does not always break the model, but it can lead to unreliable predictions and invalid statistical inferences.

```py
# The five key assumptions and how to diagnose each

def diagnose_linear_regression(model, X, y):
    """
    Produces a diagnostic report for linear regression assumptions.
    """
    y_pred = model.predict(X)
    residuals = y - y_pred

    print("=" * 50)
    print("LINEAR REGRESSION DIAGNOSTICS")
    print("=" * 50)

    # 1. Linearity: residuals should show no pattern vs fitted values
    correlation_resid_pred = np.corrcoef(y_pred, residuals)[0, 1]
    print(f"\n1. Linearity")
    print(f"   Correlation(residuals, fitted): {correlation_resid_pred:.4f}")
    print(f"   Ideal: near 0. Large value suggests non-linear pattern.")

    # 2. Independence: residuals should not be autocorrelated
    # Durbin-Watson statistic approximation
    dw = np.sum(np.diff(residuals)**2) / np.sum(residuals**2)
    print(f"\n2. Independence (Durbin-Watson)")
    print(f"   DW statistic: {dw:.4f}")
    print(f"   Ideal: near 2.0. <1 or >3 suggests autocorrelation.")

    # 3. Homoscedasticity: variance of residuals should be constant
    # Check correlation between |residuals| and fitted values
    correlation_abs = np.corrcoef(y_pred, np.abs(residuals))[0, 1]
    print(f"\n3. Homoscedasticity")
    print(f"   Correlation(fitted, |residuals|): {correlation_abs:.4f}")
    print(f"   Ideal: near 0. Large value suggests heteroscedasticity.")

    # 4. Normality of residuals
    # Jarque-Bera-like check using skewness and kurtosis
    from scipy import stats
    _, p_value = stats.shapiro(residuals[:50])  # Shapiro-Wilk (small sample)
    print(f"\n4. Normality of Residuals")
    print(f"   Shapiro-Wilk p-value: {p_value:.4f}")
    print(f"   Ideal: p > 0.05 (cannot reject normality).")

    # 5. No multicollinearity (for multiple regression)
    print(f"\n5. Summary Statistics")
    print(f"   Mean residual:   {np.mean(residuals):.6f}  (ideal: ~0)")
    print(f"   Std  residual:   {np.std(residuals):.4f}")
    print(f"   Max  residual:   {np.max(np.abs(residuals)):.4f}")

    print("=" * 50)


diagnose_linear_regression(model_multi, X_test_m, y_test_m)
```

### The Five Assumptions

Assumption 1: Linearity
   The relationship between X and y is linear.
   Diagnosis: Residual vs fitted plot — should show random scatter.
   Fix: Add polynomial features, use non-linear model.

Assumption 2: Independence
   Observations are independent of each other.
   Diagnosis: Durbin-Watson test for autocorrelation.
   Fix: For time series, use ARIMA or add lag features.

Assumption 3: Homoscedasticity
   Variance of residuals is constant across all values of X.
   Diagnosis: Residual vs fitted plot — should show constant spread.
   Fix: Log-transform the target, use weighted least squares.

Assumption 4: Normality of Residuals
   Residuals are normally distributed (for valid hypothesis tests).
   Diagnosis: Q-Q plot, Shapiro-Wilk test.
   Fix: Large samples → CLT makes this less critical.
        Severe violations → use robust regression.

Assumption 5: No Multicollinearity
   Features are not highly correlated with each other.
   Diagnosis: Variance Inflation Factor (VIF).
   Fix: Remove one of correlated features, use PCA, use Ridge regression.

### Polynomial Regression

Linear regression fits straight lines. What if the true relationship is curved? Polynomial regression extends linear regression to model non-linear relationships by adding polynomial feature transformations.

```py
from sklearn.preprocessing import PolynomialFeatures

def polynomial_regression_demo():
    """
    Demonstrates polynomial regression for non-linear data.
    """
    # Generate non-linear data
    np.random.seed(42)
    X = np.sort(np.random.uniform(-3, 3, 100))
    y = 0.5 * X**3 - 2 * X**2 + X + 3 + np.random.normal(0, 2, 100)

    X = X.reshape(-1, 1)

    # Try different polynomial degrees
    from sklearn.linear_model import LinearRegression
    from sklearn.metrics import mean_squared_error

    degrees = [1, 2, 3, 5, 10]
    results = {}

    X_train, X_test = X[:80], X[80:]
    y_train, y_test = y[:80], y[80:]

    print(f"{'Degree':<10} {'Train MSE':<15} {'Test MSE':<15} {'Verdict'}")
    print("-" * 55)

    for degree in degrees:
        # Transform features: [x] → [1, x, x², x³, ..., xᵈ]
        poly = PolynomialFeatures(degree=degree, include_bias=False)
        X_train_poly = poly.fit_transform(X_train)
        X_test_poly  = poly.transform(X_test)

        # Fit linear regression on polynomial features
        model = LinearRegression()
        model.fit(X_train_poly, y_train)

        train_mse = mean_squared_error(y_train, model.predict(X_train_poly))
        test_mse  = mean_squared_error(y_test,  model.predict(X_test_poly))

        if degree < 3:
            verdict = "Underfitting"
        elif degree == 3:
            verdict = "Good fit ✓"
        elif degree == 5:
            verdict = "Slight overfit"
        else:
            verdict = "Overfitting ✗"

        results[degree] = (train_mse, test_mse)
        print(f"{degree:<10} {train_mse:<15.4f} {test_mse:<15.4f} {verdict}")

    print("\nKey insight:")
    print("  Degree 1: underfits — too simple for the cubic pattern")
    print("  Degree 3: best — matches the true data generating process")
    print("  Degree 10: overfits — memorizes training noise, fails on test")

    return results

polynomial_regression_demo()
```

### Scikit-learn Implementation

In production, you always use Scikit-learn. Here is the complete professional workflow:

```py
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.preprocessing import StandardScaler, PolynomialFeatures
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import (mean_squared_error, mean_absolute_error,
                              r2_score, mean_absolute_percentage_error)
import numpy as np

# ─────────────────────────────────────────────
# 1. Prepare Data
# ─────────────────────────────────────────────
np.random.seed(42)
n = 1000

X_data = np.column_stack([
    np.random.uniform(500, 3500, n),    # size
    np.random.randint(1, 6, n),         # bedrooms
    np.random.uniform(1, 4, n),         # bathrooms
    np.random.uniform(0, 50, n),        # age
    np.random.uniform(1, 30, n),        # distance
])

y_data = (
    150 * X_data[:, 0] +
    10000 * X_data[:, 1] +
    15000 * X_data[:, 2] -
    2000  * X_data[:, 3] -
    5000  * X_data[:, 4] +
    50000 +
    np.random.normal(0, 25000, n)
)

X_train, X_test, y_train, y_test = train_test_split(
    X_data, y_data, test_size=0.2, random_state=42
)

# ─────────────────────────────────────────────
# 2. Build Pipeline
# ─────────────────────────────────────────────
pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("model",  LinearRegression())
])

# ─────────────────────────────────────────────
# 3. Train
# ─────────────────────────────────────────────
pipeline.fit(X_train, y_train)

# ─────────────────────────────────────────────
# 4. Evaluate
# ─────────────────────────────────────────────
y_pred_train = pipeline.predict(X_train)
y_pred_test  = pipeline.predict(X_test)

def evaluate_regression(y_true, y_pred, split_name):
    mse  = mean_squared_error(y_true, y_pred)
    rmse = np.sqrt(mse)
    mae  = mean_absolute_error(y_true, y_pred)
    r2   = r2_score(y_true, y_pred)
    mape = mean_absolute_percentage_error(y_true, y_pred) * 100

    print(f"\n{'─'*40}")
    print(f"  {split_name} Metrics")
    print(f"{'─'*40}")
    print(f"  MSE:   {mse:>15,.2f}")
    print(f"  RMSE:  {rmse:>15,.2f}")
    print(f"  MAE:   {mae:>15,.2f}")
    print(f"  MAPE:  {mape:>14.2f}%")
    print(f"  R²:    {r2:>15.4f}")

evaluate_regression(y_train, y_pred_train, "Train")
evaluate_regression(y_test,  y_pred_test,  "Test")

# ─────────────────────────────────────────────
# 5. Cross-Validation
# ─────────────────────────────────────────────
cv_scores = cross_val_score(
    pipeline, X_data, y_data,
    cv=5,
    scoring="r2"
)
print(f"\n5-Fold CV R² Scores: {cv_scores.round(4)}")
print(f"Mean CV R²: {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")

# ─────────────────────────────────────────────
# 6. Inspect Coefficients
# ─────────────────────────────────────────────
feature_names = ["size", "bedrooms", "bathrooms", "age", "distance"]
model = pipeline.named_steps["model"]
scaler = pipeline.named_steps["scaler"]

print("\nModel Coefficients (in standardized units):")
for name, coef in zip(feature_names, model.coef_):
    print(f"  {name:<12}: {coef:>12.2f}")
print(f"  {'intercept':<12}: {model.intercept_:>12.2f}")

# ─────────────────────────────────────────────
# 7. Make Predictions
# ─────────────────────────────────────────────
new_house = np.array([[2000, 3, 2.0, 10, 5]])  # 2000sqft, 3bed, 2bath, 10yr, 5km
predicted_price = pipeline.predict(new_house)[0]
print(f"\nPredicted price for new house: ${predicted_price:,.0f}")
```

### Regularized Linear Regression

```py
# Ridge Regression (L2): penalizes large weights
# Lasso Regression (L1): penalizes weights, drives some to exactly zero (feature selection)

from sklearn.linear_model import Ridge, Lasso, ElasticNet

models = {
    "Linear (no reg)": LinearRegression(),
    "Ridge (L2)":      Ridge(alpha=1.0),
    "Lasso (L1)":      Lasso(alpha=1.0),
    "ElasticNet":      ElasticNet(alpha=1.0, l1_ratio=0.5),
}

print(f"\n{'Model':<22} {'Train R²':<12} {'Test R²':<12}")
print("-" * 46)

for name, reg_model in models.items():
    pipe = Pipeline([
        ("scaler", StandardScaler()),
        ("model",  reg_model)
    ])
    pipe.fit(X_train, y_train)
    train_r2 = pipe.score(X_train, y_train)
    test_r2  = pipe.score(X_test, y_test)
    print(f"{name:<22} {train_r2:<12.4f} {test_r2:<12.4f}")

# Lasso feature selection: which coefficients go to zero?
lasso_pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("model",  Lasso(alpha=500))
])
lasso_pipe.fit(X_train, y_train)

print("\nLasso Coefficients (higher alpha = more sparsity):")
for name, coef in zip(feature_names, lasso_pipe.named_steps["model"].coef_):
    status = "ZERO (eliminated)" if abs(coef) < 1e-6 else f"{coef:.2f}"
    print(f"  {name:<12}: {status}")
```

### Real-World Use Cases

Domain              Use Case                              Target Variable
------------------------------------------------------------------------
Real Estate         House price prediction                Sale price ($)
Finance             Stock return prediction               % return
Healthcare          Patient length of stay                Days in hospital
Retail              Sales forecasting                     Units sold
Manufacturing       Defect rate prediction                Defect % per batch
HR Analytics        Employee salary prediction            Annual salary ($)
Marketing           Ad spend → Revenue                    Revenue ($)
Energy              Electricity consumption prediction    kWh
Climate             Temperature forecasting               °C
Sports              Player performance prediction         Points per game

### Common Mistakes

### Not Scaling Features Before Gradient Descent

# WRONG: gradient descent with unscaled features
# Features with large scale dominate gradients
X_unscaled = np.array([[1500, 3], [2000, 4], [2500, 5]])  # size (500-3500) vs bedrooms (1-5)
# Size feature dominates — learning rate for bedrooms is effectively wrong

# CORRECT: always scale before gradient descent
from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_unscaled)
# Now both features have mean 0 and std 1 — gradient descent works uniformly

### Fitting Scaler on Test Data

# WRONG: data leakage — test statistics contaminate the scaler
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled  = scaler.fit_transform(X_test)   # Bug: fit again on test!

# CORRECT: fit only on training data, transform both
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)   # fit + transform on train
X_test_scaled  = scaler.transform(X_test)         # transform only on test

### Interpreting R² Without Context

# R² = 0.95 sounds great — but is it?
# R² measures proportion of variance explained
# High R² does not mean:
# - The model is correct (could be overfitting)
# - The predictions are accurate in absolute terms (could be large RMSE)
# - The features cause the outcome (correlation ≠ causation)

# Always report RMSE alongside R² for practical interpretation
# RMSE is in the same units as your target — directly interpretable
print("R² = 0.95, RMSE = $45,000")
print("Interpretation: 95% of price variance explained,")
print("but predictions can still be off by ~$45,000 on average")

### Interview Questions

### Beginner Level

What is linear regression and when would you use it?

Linear regression models the relationship between one or more input features and a continuous target variable by fitting a linear equation. It is appropriate when the target is continuous (not categorical), the relationship between features and target is approximately linear, and interpretability matters — the coefficients directly tell you how much each feature contributes. Use cases include price prediction, demand forecasting, and risk scoring.

What does the R² score mean? What are its limitations?

R² (coefficient of determination) measures the proportion of variance in the target variable explained by the model. R² = 1.0 means perfect prediction; R² = 0 means the model does no better than predicting the mean; negative R² means the model is worse than predicting the mean. Limitations: R² always increases when you add more features even if they are useless — use Adjusted R² which penalizes for the number of features. R² says nothing about whether the model is well-calibrated, whether residuals are random, or whether predictions are accurate in absolute terms.

What is the difference between MAE and RMSE?

MAE (Mean Absolute Error) is the average absolute difference between predictions and actuals — all errors are weighted equally. RMSE (Root Mean Squared Error) squares the errors before averaging, which means large errors are penalized more heavily than small errors. Use MAE when outlier errors are not more serious than typical errors. Use RMSE when large errors are particularly costly — for example, predicting a price that is off by $500,000 is much worse than being off by $5,000 ten times.

### Intermediate Level

Derive the gradient of MSE with respect to the weights

Starting from J(w) = (1/2m)||Xw - y||²:

Expand: J = (1/2m)(Xw - y)ᵀ(Xw - y)

Using matrix calculus: ∂J/∂w = (1/m)Xᵀ(Xw - y) = (1/m)Xᵀ(ŷ - y)

Intuition: the gradient is the average error (ŷ - y) weighted by each feature's values. Features that are large contribute more to the gradient — this is why scaling is necessary for gradient descent to work uniformly across features.

When does the Normal Equation fail and what do you do?

The Normal Equation w = (XᵀX)⁻¹Xᵀy fails when XᵀX is singular (non-invertible). This happens when features are perfectly collinear (one feature is an exact linear combination of others), or when you have more features than samples (n > m). Solutions: use np.linalg.pinv (pseudoinverse) instead of np.linalg.inv, add Ridge regularization which makes XᵀX + λI always invertible, or use gradient descent which does not require matrix inversion.

What is multicollinearity and how do you detect and fix it?

Multicollinearity occurs when two or more features are highly correlated with each other. It makes coefficient estimates unstable — small changes in data produce large changes in coefficients — and makes interpretation unreliable. Detection: Variance Inflation Factor (VIF) — VIF > 5 suggests problematic collinearity, VIF > 10 is severe. Also inspect the correlation matrix. Fixes: remove one of the correlated features, use PCA to create uncorrelated components, or use Ridge regression which handles collinearity by shrinking correlated coefficients toward each other.

### Advanced Level

Why is OLS called the Best Linear Unbiased Estimator (BLUE)? What conditions must hold?

The Gauss-Markov theorem states that OLS is BLUE — among all linear unbiased estimators, OLS has the minimum variance — when: (1) the model is correctly specified as linear; (2) errors have mean zero; (3) errors are homoscedastic (constant variance); (4) errors are uncorrelated with each other and with the features. If these conditions hold, OLS is optimal. Violations make OLS still unbiased but no longer minimum variance — other estimators (GLS, WLS) can be more efficient.

Explain the bias-variance tradeoff in the context of polynomial regression

Bias is the error from wrong assumptions — a degree-1 polynomial fitting cubic data has high bias (systematically wrong). Variance is the error from sensitivity to training data fluctuations — a degree-10 polynomial fits training noise and varies wildly on new data (high variance). As model complexity increases, bias decreases but variance increases. The optimal polynomial degree minimizes the sum of bias² + variance + irreducible noise. In practice, cross-validation identifies this optimal degree by measuring test performance across a range of complexities.

### Practical Exercises

Exercise 1: Implement linear regression from scratch without using any ML library. Train it on the Boston Housing dataset (available via sklearn.datasets). Report train and test RMSE and R².

Exercise 2: Demonstrate the effect of feature scaling on gradient descent convergence. Train the same model with and without StandardScaler and plot the loss curves for both. Observe how scaling affects convergence speed.

Exercise 3: Implement the Normal Equation from scratch. Verify that it produces the same coefficients as Scikit-learn's LinearRegression. Test on a dataset with 5 features and 500 samples.

Exercise 4: Create a dataset where linear regression fails (a clear non-linear relationship). Compare degree-1, degree-3, and degree-8 polynomial regression on train and test sets. Plot all three fits and report RMSE for each.

Exercise 5: Build a complete regression pipeline for California Housing prices using Scikit-learn. Include: preprocessing pipeline with StandardScaler, feature engineering (add at least two interaction features), 5-fold cross-validation, Ridge and Lasso comparison, and coefficient interpretation.

### Mini Project: House Price Prediction System

```py
# house_price_predictor.py
# Complete production-grade linear regression system

import numpy as np
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.preprocessing import StandardScaler, PolynomialFeatures
from sklearn.model_selection import train_test_split, cross_val_score, KFold
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
import warnings
warnings.filterwarnings("ignore")


class HousePricePredictor:
    """
    Production-grade house price prediction system.
    Demonstrates the complete ML workflow for regression.
    """

    def __init__(self, model_type="ridge", poly_degree=1, alpha=1.0):
        self.model_type = model_type
        self.poly_degree = poly_degree
        self.alpha = alpha
        self.pipeline = None
        self.feature_names = None
        self.is_fitted = False

    def _build_pipeline(self):
        steps = [("scaler", StandardScaler())]

        if self.poly_degree > 1:
            steps.append((
                "poly",
                PolynomialFeatures(degree=self.poly_degree, include_bias=False)
            ))

        if self.model_type == "linear":
            model = LinearRegression()
        elif self.model_type == "ridge":
            model = Ridge(alpha=self.alpha)
        elif self.model_type == "lasso":
            model = Lasso(alpha=self.alpha)
        else:
            raise ValueError(f"Unknown model type: {self.model_type}")

        steps.append(("model", model))
        return Pipeline(steps)

    def fit(self, X, y, feature_names=None):
        self.feature_names = feature_names or [f"feature_{i}" for i in range(X.shape[1])]
        self.pipeline = self._build_pipeline()
        self.pipeline.fit(X, y)
        self.is_fitted = True
        return self

    def predict(self, X):
        if not self.is_fitted:
            raise RuntimeError("Model must be fitted before predicting")
        return self.pipeline.predict(X)

    def evaluate(self, X, y, split_name=""):
        y_pred = self.predict(X)
        mse  = mean_squared_error(y, y_pred)
        rmse = np.sqrt(mse)
        mae  = mean_absolute_error(y, y_pred)
        r2   = r2_score(y, y_pred)

        label = f"[{split_name}] " if split_name else ""
        print(f"{label}RMSE={rmse:,.2f} | MAE={mae:,.2f} | R²={r2:.4f}")
        return {"rmse": rmse, "mae": mae, "r2": r2}

    def cross_validate(self, X, y, cv=5):
        pipeline = self._build_pipeline()
        kf = KFold(n_splits=cv, shuffle=True, random_state=42)
        scores = cross_val_score(pipeline, X, y, cv=kf, scoring="r2")
        print(f"CV R²: {scores.round(4)} → Mean={scores.mean():.4f} ± {scores.std():.4f}")
        return scores

    def feature_importance(self):
        """Returns feature importances (coefficients) for interpretability"""
        if not self.is_fitted:
            raise RuntimeError("Fit model first")
        model = self.pipeline.named_steps["model"]
        coefs = model.coef_

        importances = sorted(
            zip(self.feature_names, coefs),
            key=lambda x: abs(x[1]),
            reverse=True
        )
        print("\nFeature Importances (by |coefficient|):")
        for name, coef in importances:
            bar = "█" * int(abs(coef) / max(abs(c) for _, c in importances) * 20)
            direction = "↑" if coef > 0 else "↓"
            print(f"  {direction} {name:<15}: {coef:>10.2f}  {bar}")

    def compare_models(self, X_train, y_train, X_test, y_test):
        """Compare multiple model configurations"""
        configs = [
            {"model_type": "linear", "poly_degree": 1, "alpha": 0},
            {"model_type": "ridge",  "poly_degree": 1, "alpha": 1.0},
            {"model_type": "ridge",  "poly_degree": 1, "alpha": 100.0},
            {"model_type": "lasso",  "poly_degree": 1, "alpha": 100.0},
            {"model_type": "ridge",  "poly_degree": 2, "alpha": 1.0},
        ]

        print(f"\n{'Config':<35} {'Train R²':<12} {'Test R²':<12} {'Test RMSE'}")
        print("─" * 75)

        best_test_r2 = -np.inf
        best_config = None

        for cfg in configs:
            m = HousePricePredictor(**cfg)
            m.fit(X_train, y_train, self.feature_names)

            train_r2 = r2_score(y_train, m.predict(X_train))
            test_r2  = r2_score(y_test,  m.predict(X_test))
            test_rmse = np.sqrt(mean_squared_error(y_test, m.predict(X_test)))

            name = (f"{cfg['model_type']}(α={cfg['alpha']}, "
                    f"deg={cfg['poly_degree']})")
            print(f"{name:<35} {train_r2:<12.4f} {test_r2:<12.4f} {test_rmse:,.2f}")

            if test_r2 > best_test_r2:
                best_test_r2 = test_r2
                best_config = cfg

        print(f"\n✓ Best configuration: {best_config}")
        return best_config


def generate_dataset(n=1000, seed=42):
    """Generate synthetic housing dataset"""
    np.random.seed(seed)
    size      = np.random.uniform(500, 3500, n)
    bedrooms  = np.random.randint(1, 6, n).astype(float)
    bathrooms = np.random.uniform(1, 4, n)
    age       = np.random.uniform(0, 50, n)
    distance  = np.random.uniform(1, 30, n)
    garage    = np.random.randint(0, 3, n).astype(float)

    price = (
        150   * size +
        10000 * bedrooms +
        15000 * bathrooms -
        2000  * age -
        5000  * distance +
        8000  * garage +
        50000 +
        np.random.normal(0, 25000, n)
    )

    X = np.column_stack([size, bedrooms, bathrooms, age, distance, garage])
    return X, price


def main():
    print("=" * 60)
    print("  HOUSE PRICE PREDICTION SYSTEM")
    print("=" * 60)

    feature_names = ["size", "bedrooms", "bathrooms", "age", "distance", "garage"]

    # Generate data
    X, y = generate_dataset(n=1000)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    print(f"\nDataset: {len(X)} samples, {X.shape[1]} features")
    print(f"Train:   {len(X_train)} samples")
    print(f"Test:    {len(X_test)} samples")
    print(f"Target range: ${y.min():,.0f} – ${y.max():,.0f}")

    # Train primary model
    print("\n--- Training Ridge Regression ---")
    predictor = HousePricePredictor(model_type="ridge", alpha=1.0)
    predictor.fit(X_train, y_train, feature_names)

    print("\n--- Evaluation ---")
    predictor.evaluate(X_train, y_train, "Train")
    predictor.evaluate(X_test,  y_test,  "Test")

    print("\n--- Cross Validation ---")
    predictor.cross_validate(X, y, cv=5)

    print("\n--- Feature Importance ---")
    predictor.feature_importance()

    print("\n--- Model Comparison ---")
    best_cfg = predictor.compare_models(X_train, y_train, X_test, y_test)

    # Predict on new houses
    print("\n--- New House Predictions ---")
    new_houses = np.array([
        [2000, 3, 2.0, 10, 5, 2],   # Mid-range house
        [500,  1, 1.0, 45, 25, 0],  # Small old house far from city
        [3500, 5, 4.0, 2,  1, 2],   # Large new house near city
    ])
    house_labels = ["Mid-range", "Small/old/far", "Large/new/central"]

    # Train best model
    best_model = HousePricePredictor(**best_cfg)
    best_model.fit(X_train, y_train, feature_names)

    for label, features in zip(house_labels, new_houses):
        pred = best_model.predict(features.reshape(1, -1))[0]
        print(f"  {label:<22}: ${pred:>12,.0f}")


if __name__ == "__main__":
    main()
```

### Chapter Summary

- Linear regression models a continuous target as a weighted linear combination of input features plus a bias term

- The cost function MSE is convex for linear models — gradient descent is guaranteed to find the global minimum

- Gradient descent updates weights iteratively using the rule w := w - (α/m) Xᵀ(ŷ - y)

- The Normal Equation w = (XᵀX)⁻¹Xᵀy gives the exact OLS solution in one step — use it when n < ~10,000 features

- Feature scaling is mandatory for gradient descent but not required for OLS

- Multiple linear regression extends the formula to n features with the same math — only the dimensions change

- The five assumptions (linearity, independence, homoscedasticity, normality of residuals, no multicollinearity) must be checked in production

- Polynomial regression captures non-linear relationships by creating polynomial feature transformations and fitting a linear model on them — degree is a hyperparameter

- R² measures proportion of variance explained; RMSE measures absolute prediction error in target units — always report both

- Ridge (L2) regularization shrinks all coefficients; Lasso (L1) drives some to exactly zero performing implicit feature selection

### Cheat Sheet

# Scikit-learn Linear Regression
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("model",  LinearRegression())
])
pipe.fit(X_train, y_train)
y_pred = pipe.predict(X_test)

# Key metrics
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
rmse = np.sqrt(mean_squared_error(y_test, y_pred))
r2   = r2_score(y_test, y_pred)
mae  = mean_absolute_error(y_test, y_pred)

# Normal Equation (from scratch)
w = np.linalg.pinv(X.T @ X) @ X.T @ y

# Gradient update rule
gradient = (1/m) * X.T @ (X @ w - y)
w -= learning_rate * gradient

# Polynomial features
from sklearn.preprocessing import PolynomialFeatures
poly = PolynomialFeatures(degree=2, include_bias=False)
X_poly = poly.fit_transform(X)

# Cross validation
from sklearn.model_selection import cross_val_score
scores = cross_val_score(pipe, X, y, cv=5, scoring="r2")

# Regularization
Ridge(alpha=1.0)      # L2: shrinks all coefficients
Lasso(alpha=1.0)      # L1: zeros out some coefficients
ElasticNet(alpha=1.0, l1_ratio=0.5)  # Combination of both

# Complexity
OLS:          O(n³) solve once — exact solution
Gradient GD:  O(k × m × n) — k iterations over m samples × n features

### Revision Notes

- Linear regression: ŷ = Xw where X includes a bias column of ones

- MSE gradient: ∂J/∂w = (1/m) Xᵀ(ŷ - y) — proportional to average error weighted by features

- Normal equation: w* = (XᵀX)⁻¹Xᵀy — fails when XᵀX is singular (use pseudoinverse)

- OLS assumes: linearity, independence, homoscedasticity, normal residuals, no multicollinearity (Gauss-Markov)

- R² always improves with more features — use Adjusted R² or cross-validation to penalize complexity

- RMSE is in same units as target — the most interpretable error metric for regression

- Ridge (L2): all features kept, coefficients shrunk uniformly → handles multicollinearity

- Lasso (L1): sparse solution, some coefficients zero → implicit feature selection

- Polynomial regression: transform features first, then fit linear model — degree controls complexity

- Feature scaling: mandatory for gradient descent and regularized models, not needed for OLS

### Further Reading

- The Elements of Statistical Learning — Chapter 3 (Linear Methods for Regression): mathematically rigorous treatment

- An Introduction to Statistical Learning (ISLR) — Chapter 3: more accessible, with R examples translatable to Python

- Scikit-learn Linear Models documentation: https://scikit-learn.org/stable/modules/linear_model.html

- Stanford CS229 Lecture Notes — Linear Regression and Gradient Descent: Andrew Ng's classic derivation

- Geometric interpretation of OLS: https://en.wikipedia.org/wiki/Ordinary_least_squares

### Assignment

Build a complete Salary Prediction System for an HR analytics team.

Dataset: Generate a synthetic dataset of 2,000 employees with features: years of experience, education level (0=bachelor, 1=master, 2=PhD), number of previous companies, current city tier (1=metro, 2=tier-2, 3=tier-3), performance rating (1–5), department (encoded as integers 0–5), and age.

Requirements:

- Perform complete EDA — distribution of each feature, correlation matrix, and identify two features that are highly correlated with salary

- Build three models: plain linear regression, Ridge regression with cross-validated alpha selection using RidgeCV, and a degree-2 polynomial Ridge regression. Report train R², test R², and test RMSE for all three

- Implement manual 5-fold cross-validation from scratch (without using cross_val_score) — split data into 5 folds, train on 4, test on 1, rotate, average the scores

- Interpret the final model — which features increase salary most? Which decrease it? Report standardized coefficients so features are comparable

- Add a prediction interface: given a new employee's details, predict their salary and provide a 95% confidence interval approximation using ±1.96 × residual standard error

Checkpoint

Current position: Part 7 → Chapter 39 Complete

Next: Part 7 → Chapter 40: Logistic Regression

Type Continue to proceed to Chapter 40.

