---
lesson_id: AIML-ENGINEER-CH03-L12
title: "Regularization and Generalization"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 36
order: 12
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-36-regularization-and-generalization"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Regularization and Generalization

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why models overfit and what regularization does mathematically

- Implement and interpret L1 (Lasso) and L2 (Ridge) regularization from scratch

- Understand ElasticNet as a combination of both

- Apply regularization in scikit-learn with proper cross-validated tuning

- Understand Dropout, Early Stopping, and Data Augmentation as regularization techniques

- Choose the right regularization strategy for different problem types

- Answer regularization interview questions at beginner to advanced level

### Introduction

You built a model. It achieves 99% accuracy on training data and 67% on the test set. Something has gone wrong.

The model memorized the training data — every quirk, every noise spike, every outlier — instead of learning the true underlying pattern. This is overfitting, and it is the most common failure mode in machine learning.

Regularization is the collection of techniques that constrain a model to prevent it from memorizing noise. The word comes from mathematics — making an ill-posed problem well-posed by adding structure or constraints.

Every serious ML engineer must understand regularization deeply. It appears in linear models, tree models, neural networks, and LLMs (weight decay in AdamW is L2 regularization). It is one of the highest-frequency topics in ML interviews.

This chapter covers it completely.

### Why Models Overfit

Before fixing overfitting, understand exactly why it happens.

### The Root Cause

A model with enough capacity (parameters) can memorize any finite training dataset perfectly. Given n training points, a degree-(n-1) polynomial passes through all of them exactly. A neural network with enough neurons can fit any function.

But memorizing training data is not the goal. Generalization is the goal — performing well on unseen data drawn from the same distribution.

```py
import numpy as np
import matplotlib.pyplot as plt
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

np.random.seed(42)

# True function: y = sin(x)
# Training data: 15 noisy points
X_train = np.sort(np.random.uniform(0, 2*np.pi, 15))
y_train = np.sin(X_train) + np.random.normal(0, 0.3, 15)

# Test data: 200 clean points
X_test = np.linspace(0, 2*np.pi, 200)
y_test = np.sin(X_test)

degrees = [1, 3, 6, 14]
fig, axes = plt.subplots(1, 4, figsize=(18, 4))

for ax, degree in zip(axes, degrees):
    poly = PolynomialFeatures(degree=degree)
    X_tr_poly = poly.fit_transform(X_train.reshape(-1, 1))
    X_te_poly = poly.transform(X_test.reshape(-1, 1))

    model = LinearRegression()
    model.fit(X_tr_poly, y_train)

    train_mse = mean_squared_error(y_train, model.predict(X_tr_poly))
    test_mse  = mean_squared_error(y_test,  model.predict(X_te_poly))

    ax.scatter(X_train, y_train, color="blue", zorder=5, label="Train data")
    ax.plot(X_test, y_test, "g--", label="True function")
    ax.plot(X_test, model.predict(X_te_poly), "r-", label="Model")
    ax.set_title(f"Degree {degree}\nTrain MSE: {train_mse:.3f} | Test MSE: {test_mse:.3f}")
    ax.set_ylim(-3, 3)
    ax.legend(fontsize=7)

plt.suptitle("Overfitting: As Complexity Increases, Test Error Worsens", y=1.02)
plt.tight_layout()
plt.show()
```

### The Mathematical Reason

Without regularization, training minimizes:

Loss = (1/n) Σ (yᵢ - ŷᵢ)²

This has no constraint on the size of the weights. The optimizer is free to assign arbitrarily large weights to fit every training point — including noise.

Large weights are the signature of overfitting. A model with weight 10,000 on one feature is extremely sensitive to tiny changes in that feature — it has memorized a specific quirk of the training data.

Regularization adds a penalty for large weights, forcing the model to find a simpler solution that fits the data well without memorizing it.

### L2 Regularization — Ridge

### Theory

L2 regularization adds the sum of squared weights to the loss function:

Ridge Loss = MSE Loss + λ Σ wⱼ²

         = (1/n) Σ(yᵢ - ŷᵢ)² + λ(w₁² + w₂² + ... + wₚ²)

Where:

- λ (lambda) is the regularization strength — a hyperparameter you set

- The sum excludes the bias term w₀

- λ = 0 means no regularization (ordinary linear regression)

- λ → ∞ means all weights are forced to zero

### Intuition

The penalty term λ Σ wⱼ² says: "I will allow you to fit the data, but I will punish you for using large weights."

The optimizer must balance two objectives simultaneously:

- Minimize prediction error (fit the data)

- Keep weights small (stay simple)

The result is a model that fits the true signal while ignoring noise — because fitting noise requires large, specific weights that the penalty discourages.

### Geometric Interpretation

Without L2:
  Optimizer searches entire weight space
  Finds minimum of loss anywhere
  Can reach any point including extreme weights

With L2:
  Constraint: weights must lie within a sphere of radius r
  Optimizer finds minimum of loss within the sphere
  Weights are pulled toward origin (zero)
 Weight Space Visualization:

         w₂
          |      Elliptical
          |    contours of MSE
          |   /
    ------+------  w₁
          |
  ●←──────●  L2 penalty pulls weights toward origin
  Origin  Unconstrained minimum

### Mathematical Derivation

For Ridge regression, the closed-form solution is:

w = (XᵀX + λI)⁻¹ Xᵀy

Compare to OLS: w = (XᵀX)⁻¹ Xᵀy

The λI term:
1. Makes the matrix invertible even when XᵀX is singular
2. Shrinks all weights toward zero
3. Stabilizes the solution when features are correlated (multicollinearity)

### From-Scratch Implementation

```py
import numpy as np

class RidgeRegressionScratch:
    """
    Ridge Regression implemented from scratch.
    Loss = MSE + lambda * sum(w²)
    """

    def __init__(self, alpha=1.0, learning_rate=0.01, n_iterations=1000):
        self.alpha = alpha                  # Regularization strength (λ)
        self.learning_rate = learning_rate
        self.n_iterations = n_iterations
        self.weights = None
        self.bias = None
        self.loss_history = []

    def fit(self, X, y):
        n_samples, n_features = X.shape

        # Initialize weights to zero
        self.weights = np.zeros(n_features)
        self.bias = 0.0

        for iteration in range(self.n_iterations):
            # Forward pass
            y_pred = X @ self.weights + self.bias

            # Compute loss: MSE + L2 penalty
            mse_loss = np.mean((y - y_pred) ** 2)
            l2_penalty = self.alpha * np.sum(self.weights ** 2)
            total_loss = mse_loss + l2_penalty
            self.loss_history.append(total_loss)

            # Gradients
            # dL/dw = -2/n * Xᵀ(y - ŷ) + 2λw
            # dL/db = -2/n * Σ(y - ŷ)       (no penalty on bias)
            residuals = y - y_pred
            dw = (-2 / n_samples) * (X.T @ residuals) + 2 * self.alpha * self.weights
            db = (-2 / n_samples) * np.sum(residuals)

            # Update
            self.weights -= self.learning_rate * dw
            self.bias    -= self.learning_rate * db

            if iteration % 200 == 0:
                print(f"  Iter {iteration:4d} | Loss: {total_loss:.6f} | "
                      f"||w||₂: {np.linalg.norm(self.weights):.4f}")

        return self

    def predict(self, X):
        return X @ self.weights + self.bias

    def score(self, X, y):
        y_pred = self.predict(X)
        ss_res = np.sum((y - y_pred) ** 2)
        ss_tot = np.sum((y - np.mean(y)) ** 2)
        return 1 - ss_res / ss_tot


# Demonstration
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X, y = make_regression(n_samples=200, n_features=20,
                        noise=30, random_state=42)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s  = scaler.transform(X_test)

print("Training Ridge Regression from scratch:")
print("-" * 50)
ridge = RidgeRegressionScratch(alpha=1.0, learning_rate=0.01, n_iterations=1000)
ridge.fit(X_train_s, y_train)

train_r2 = ridge.score(X_train_s, y_train)
test_r2  = ridge.score(X_test_s, y_test)

print(f"\nTrain R²: {train_r2:.4f}")
print(f"Test  R²: {test_r2:.4f}")
print(f"Weight norm ||w||₂: {np.linalg.norm(ridge.weights):.4f}")
```

### Scikit-learn Implementation

```py
from sklearn.linear_model import Ridge, RidgeCV
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.datasets import make_regression
import numpy as np
import matplotlib.pyplot as plt

# Generate data
X, y = make_regression(n_samples=300, n_features=30,
                        noise=25, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s  = scaler.transform(X_test)

# --- Compare different lambda values ---
alphas = [0.001, 0.01, 0.1, 1.0, 10.0, 100.0, 1000.0]
train_scores, test_scores, weight_norms = [], [], []

for alpha in alphas:
    model = Ridge(alpha=alpha)
    model.fit(X_train_s, y_train)
    train_scores.append(model.score(X_train_s, y_train))
    test_scores.append(model.score(X_test_s, y_test))
    weight_norms.append(np.linalg.norm(model.coef_))

# Plot
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))

ax1.semilogx(alphas, train_scores, "b-o", label="Train R²")
ax1.semilogx(alphas, test_scores,  "r-o", label="Test R²")
ax1.set_xlabel("Alpha (λ) — Log Scale")
ax1.set_ylabel("R² Score")
ax1.set_title("Ridge: R² vs Regularization Strength")
ax1.legend()
ax1.grid(True, alpha=0.3)

ax2.semilogx(alphas, weight_norms, "g-o")
ax2.set_xlabel("Alpha (λ) — Log Scale")
ax2.set_ylabel("||w||₂ (Weight Norm)")
ax2.set_title("Ridge: Weight Shrinkage vs Alpha")
ax2.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# --- RidgeCV: automatic alpha selection ---
ridge_cv = RidgeCV(
    alphas=np.logspace(-3, 3, 100),
    cv=5,
    scoring="r2"
)
ridge_cv.fit(X_train_s, y_train)

print(f"\nRidgeCV Best Alpha: {ridge_cv.alpha_:.4f}")
print(f"Train R²: {ridge_cv.score(X_train_s, y_train):.4f}")
print(f"Test  R²: {ridge_cv.score(X_test_s,  y_test):.4f}")
```

### Key Properties of Ridge

1. Shrinks all weights toward zero but NEVER exactly to zero
2. All features are kept in the model
3. Best when many features contribute small amounts
4. Handles multicollinearity well (correlated features)
5. Has a closed-form solution — fast to compute
6. Equivalent to placing a Gaussian prior on weights (Bayesian view)

### L1 Regularization — Lasso

### Theory

L1 regularization adds the sum of absolute values of weights to the loss:

Lasso Loss = MSE Loss + λ Σ |wⱼ|

           = (1/n) Σ(yᵢ - ŷᵢ)² + λ(|w₁| + |w₂| + ... + |wₚ|)

The only difference from Ridge is |wⱼ| instead of wⱼ². But this small change produces a dramatically different behavior.

### The Critical Difference: Sparsity

L1 regularization drives weights exactly to zero. This means Lasso performs automatic feature selection — irrelevant features get weights of exactly 0.0 and are removed from the model.

Why does L1 produce zeros but L2 does not?

Geometric explanation:

L2 constraint region: a smooth sphere (circle in 2D)
L1 constraint region: a diamond (square rotated 45° in 2D)

The MSE loss contours are ellipses centered at the unconstrained minimum.

The constrained optimum is where the ellipse first touches the constraint region.

L2 (sphere):   The touching point is rarely at exactly zero — smooth surface
L1 (diamond):  The diamond has CORNERS at the axes — the ellipse is very
               likely to first touch at a corner, where one weight is exactly 0
 import numpy as np
import matplotlib.pyplot as plt

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))

# Draw constraint regions
theta = np.linspace(0, 2*np.pi, 300)

# L2 constraint (circle)
ax1.plot(np.cos(theta), np.sin(theta), "b-", linewidth=2, label="L2 constraint")

# L1 constraint (diamond)
diamond_x = [1, 0, -1, 0, 1]
diamond_y = [0, 1, 0, -1, 0]
ax2.plot(diamond_x, diamond_y, "r-", linewidth=2, label="L1 constraint")

# MSE loss contours (ellipses centered away from origin)
center_x, center_y = 1.5, 1.2
for r in [0.5, 0.8, 1.2, 1.6]:
    ellipse_x = center_x + r * 0.7 * np.cos(theta)
    ellipse_y = center_y + r * 0.5 * np.sin(theta)
    ax1.plot(ellipse_x, ellipse_y, "g--", alpha=0.5)
    ax2.plot(ellipse_x, ellipse_y, "g--", alpha=0.5)

for ax, title in zip([ax1, ax2],
                     ["Ridge (L2): Smooth — touches at non-zero point",
                      "Lasso (L1): Diamond corners → exact zeros"]):
    ax.axhline(0, color="k", linewidth=0.5)
    ax.axvline(0, color="k", linewidth=0.5)
    ax.set_xlim(-2, 2.5)
    ax.set_ylim(-2, 2.5)
    ax.set_xlabel("w₁")
    ax.set_ylabel("w₂")
    ax.set_title(title)
    ax.legend()
    ax.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

### From-Scratch Implementation

```py
import numpy as np

class LassoRegressionScratch:
    """
    Lasso Regression implemented from scratch using coordinate descent.
    Loss = MSE + lambda * sum(|w|)

    Note: Gradient of |w| is not defined at w=0.
    We use the subgradient: sign(w) for w≠0, 0 for w=0.
    Coordinate descent is more numerically stable for Lasso.
    """

    def __init__(self, alpha=1.0, n_iterations=1000, tol=1e-4):
        self.alpha = alpha
        self.n_iterations = n_iterations
        self.tol = tol
        self.weights = None
        self.bias = None

    def _soft_threshold(self, rho, alpha):
        """
        Soft thresholding operator — the key to Lasso's sparsity.
        S(rho, alpha) = rho - alpha  if rho >  alpha
                      = 0            if |rho| <= alpha
                      = rho + alpha  if rho < -alpha
        """
        if rho > alpha:
            return rho - alpha
        elif rho < -alpha:
            return rho + alpha
        else:
            return 0.0   # ← This is what produces exact zeros

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0.0

        for iteration in range(self.n_iterations):
            weights_old = self.weights.copy()

            # Coordinate descent: update one weight at a time
            for j in range(n_features):
                # Compute residual excluding feature j's contribution
                y_pred_excl_j = (X @ self.weights + self.bias
                                 - X[:, j] * self.weights[j])
                residual = y - y_pred_excl_j

                # Compute rho: correlation of feature j with residual
                rho_j = (X[:, j] @ residual) / n_samples

                # Apply soft thresholding
                self.weights[j] = self._soft_threshold(
                    rho_j, self.alpha / 2
                )

            # Update bias (no regularization on bias)
            y_pred = X @ self.weights + self.bias
            self.bias = np.mean(y - y_pred + self.bias)

            # Convergence check
            weight_change = np.max(np.abs(self.weights - weights_old))
            if weight_change < self.tol:
                print(f"  Converged at iteration {iteration}")
                break

        return self

    def predict(self, X):
        return X @ self.weights + self.bias

    def score(self, X, y):
        y_pred = self.predict(X)
        ss_res = np.sum((y - y_pred) ** 2)
        ss_tot = np.sum((y - np.mean(y)) ** 2)
        return 1 - ss_res / ss_tot

    @property
    def n_nonzero_features(self):
        return np.sum(self.weights != 0)


# Demonstration: Lasso feature selection
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# Create data with 20 features, only 5 are truly informative
X, y, true_coef = make_regression(
    n_samples=300, n_features=20, n_informative=5,
    noise=20, coef=True, random_state=42
)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s  = scaler.transform(X_test)

print("Training Lasso from scratch:")
print("-" * 50)
lasso = LassoRegressionScratch(alpha=0.5, n_iterations=500)
lasso.fit(X_train_s, y_train)

print(f"\nTotal features:          20")
print(f"Non-zero features:       {lasso.n_nonzero_features}")
print(f"Features eliminated:     {20 - lasso.n_nonzero_features}")
print(f"Train R²: {lasso.score(X_train_s, y_train):.4f}")
print(f"Test  R²: {lasso.score(X_test_s, y_test):.4f}")

print(f"\nLearned weights (zeros = eliminated features):")
for i, w in enumerate(lasso.weights):
    status = "KEPT" if w != 0 else "ELIMINATED"
    print(f"  Feature {i:2d}: {w:8.4f}  [{status}]")
```

### Scikit-learn Implementation

```py
from sklearn.linear_model import Lasso, LassoCV
import numpy as np
import matplotlib.pyplot as plt

# --- Compare Lambda values and feature sparsity ---
alphas = [0.001, 0.01, 0.1, 1.0, 10.0]
n_nonzero = []
train_r2_list = []
test_r2_list = []

for alpha in alphas:
    model = Lasso(alpha=alpha, max_iter=5000)
    model.fit(X_train_s, y_train)
    n_nonzero.append(np.sum(model.coef_ != 0))
    train_r2_list.append(model.score(X_train_s, y_train))
    test_r2_list.append(model.score(X_test_s, y_test))

# Plot sparsity vs alpha
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))

ax1.semilogx(alphas, n_nonzero, "purple", marker="o", linewidth=2)
ax1.set_xlabel("Alpha (λ) — Log Scale")
ax1.set_ylabel("Number of Non-Zero Features")
ax1.set_title("Lasso: Feature Sparsity vs Alpha\n(L1 drives weights to zero)")
ax1.grid(True, alpha=0.3)

ax2.semilogx(alphas, train_r2_list, "b-o", label="Train R²")
ax2.semilogx(alphas, test_r2_list,  "r-o", label="Test R²")
ax2.set_xlabel("Alpha (λ) — Log Scale")
ax2.set_ylabel("R² Score")
ax2.set_title("Lasso: Performance vs Alpha")
ax2.legend()
ax2.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# --- LassoCV: automatic alpha selection ---
lasso_cv = LassoCV(
    alphas=np.logspace(-3, 2, 100),
    cv=5,
    max_iter=5000,
    n_jobs=-1
)
lasso_cv.fit(X_train_s, y_train)

print(f"\nLassoCV Best Alpha: {lasso_cv.alpha_:.4f}")
print(f"Non-zero features:  {np.sum(lasso_cv.coef_ != 0)} / 20")
print(f"Train R²: {lasso_cv.score(X_train_s, y_train):.4f}")
print(f"Test  R²: {lasso_cv.score(X_test_s,  y_test):.4f}")
```

### Key Properties of Lasso

1. Drives some weights EXACTLY to zero — automatic feature selection
2. Produces sparse models — interpretable and efficient
3. Best when few features are truly informative (sparse ground truth)
4. Struggles with correlated features — tends to pick one arbitrarily
5. No closed-form solution — requires iterative methods (coordinate descent)
6. Equivalent to placing a Laplace prior on weights (Bayesian view)

### ElasticNet — The Best of Both

### Theory

ElasticNet combines L1 and L2 penalties with a mixing parameter:

ElasticNet Loss = MSE + λ₁ Σ|wⱼ| + λ₂ Σwⱼ²

Or equivalently with mixing ratio r:
ElasticNet Loss = MSE + λ [r·Σ|wⱼ| + (1-r)/2·Σwⱼ²]

Where:
  r = 1.0 → Pure Lasso
  r = 0.0 → Pure Ridge
  0 < r < 1 → ElasticNet

### When to Use ElasticNet

ElasticNet inherits the best properties of both:

- From Lasso: sparsity, feature selection, removes irrelevant features

- From Ridge: handles correlated features better, more stable solution

```py
from sklearn.linear_model import ElasticNet, ElasticNetCV
import numpy as np

# Create data with correlated features — where ElasticNet shines
from sklearn.datasets import make_regression

X_corr, y_corr = make_regression(
    n_samples=300, n_features=20, n_informative=8,
    noise=20, random_state=42
)

# Add correlation between features
X_corr[:, 1] = X_corr[:, 0] + np.random.normal(0, 0.1, 300)
X_corr[:, 2] = X_corr[:, 0] + np.random.normal(0, 0.1, 300)

X_tr, X_te, y_tr, y_te = train_test_split(X_corr, y_corr, test_size=0.2, random_state=42)
sc = StandardScaler()
X_tr_s = sc.fit_transform(X_tr)
X_te_s = sc.transform(X_te)

# Compare all three regularizers
models = {
    "Ridge     (L2)":       Ridge(alpha=1.0),
    "Lasso     (L1)":       Lasso(alpha=0.1, max_iter=5000),
    "ElasticNet (L1+L2)":   ElasticNet(alpha=0.1, l1_ratio=0.5, max_iter=5000)
}

print(f"\n{'Model':<25} {'Train R²':>10} {'Test R²':>10} {'Non-Zero':>10}")
print("-" * 57)

for name, model in models.items():
    model.fit(X_tr_s, y_tr)
    n_nz = np.sum(model.coef_ != 0) if hasattr(model, "coef_") else "N/A"
    print(f"{name:<25} {model.score(X_tr_s, y_tr):>10.4f} "
          f"{model.score(X_te_s, y_te):>10.4f} {str(n_nz):>10}")

# ElasticNetCV: tune both alpha and l1_ratio
en_cv = ElasticNetCV(
    l1_ratio=[0.1, 0.3, 0.5, 0.7, 0.9, 1.0],
    alphas=np.logspace(-3, 1, 50),
    cv=5, max_iter=5000, n_jobs=-1
)
en_cv.fit(X_tr_s, y_tr)

print(f"\nElasticNetCV Best alpha:    {en_cv.alpha_:.4f}")
print(f"ElasticNetCV Best l1_ratio: {en_cv.l1_ratio_:.1f}")
print(f"Train R²: {en_cv.score(X_tr_s, y_tr):.4f}")
print(f"Test  R²: {en_cv.score(X_te_s, y_te):.4f}")
```

### Regularization Path

The regularization path shows how each weight changes as lambda varies. It is one of the most powerful visualization tools for understanding regularization.

from sklearn.linear_model import lasso_path, ridge_regression
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import make_regression
from sklearn.preprocessing import StandardScaler

X, y, true_coef = make_regression(
    n_samples=200, n_features=10, n_informative=5,
    noise=10, coef=True, random_state=42
)

scaler = StandardScaler()
X_s = scaler.fit_transform(X)

# Lasso path
alphas_lasso, coefs_lasso, _ = lasso_path(X_s, y, eps=1e-3, n_alphas=100)

# Ridge path (manual)
alphas_ridge = np.logspace(-2, 4, 100)
coefs_ridge = []
for alpha in alphas_ridge:
    coef = ridge_regression(X_s, y, alpha=alpha)
    coefs_ridge.append(coef)
coefs_ridge = np.array(coefs_ridge).T

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(16, 6))

# Lasso path
for i in range(coefs_lasso.shape[0]):
    ax1.plot(-np.log10(alphas_lasso), coefs_lasso[i], linewidth=1.5)

ax1.axhline(0, color="k", linewidth=0.5, linestyle="--")
ax1.set_xlabel("-log₁₀(Alpha) → Increasing Regularization →")
ax1.set_ylabel("Coefficient Value")
ax1.set_title("Lasso Regularization Path\n(Features drop to exactly 0)")
ax1.grid(True, alpha=0.3)

# Ridge path
for i in range(coefs_ridge.shape[0]):
    ax2.semilogx(alphas_ridge, coefs_ridge[i], linewidth=1.5)

ax2.axhline(0, color="k", linewidth=0.5, linestyle="--")
ax2.set_xlabel("Alpha → Increasing Regularization →")
ax2.set_ylabel("Coefficient Value")
ax2.set_title("Ridge Regularization Path\n(Weights shrink but never reach 0)")
ax2.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

### Dropout — Regularization for Neural Networks

Dropout is the dominant regularization technique for deep neural networks. It was introduced by Srivastava et al. (2014) and transformed deep learning.

### How Dropout Works

During training, each neuron is randomly set to zero with probability p (the dropout rate). During inference, all neurons are active but their outputs are scaled by (1-p).

Training:
  Layer output = Activation × Bernoulli(1-p)
  Each neuron independently drops out with probability p

Inference:
  Layer output = Activation × (1-p)   ← scale to preserve expected output

### Why Dropout Regularizes

Prevents co-adaptation: Neurons cannot rely on specific other neurons always being present. Each neuron must learn robust features independently.

Ensemble effect: Dropout effectively trains an exponential number of different network architectures simultaneously. At inference, the full network approximates the ensemble average.

```py
import torch
import torch.nn as nn
import numpy as np
import matplotlib.pyplot as plt

class MLPWithDropout(nn.Module):
    """
    Multi-layer perceptron with configurable dropout.
    Demonstrates the effect of dropout on overfitting.
    """
    def __init__(self, input_dim, hidden_dim, output_dim, dropout_rate=0.5):
        super().__init__()
        self.network = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(p=dropout_rate),      # ← Dropout after activation
            nn.Linear(hidden_dim, hidden_dim),
            nn.ReLU(),
            nn.Dropout(p=dropout_rate),      # ← Dropout after activation
            nn.Linear(hidden_dim, output_dim)
        )

    def forward(self, x):
        return self.network(x)


def train_and_evaluate(dropout_rate, X_train, y_train, X_test, y_test,
                        epochs=200, lr=0.01):
    """Train a model and return train/val loss history."""
    model = MLPWithDropout(
        input_dim=X_train.shape[1],
        hidden_dim=64,
        output_dim=1,
        dropout_rate=dropout_rate
    )

    optimizer = torch.optim.Adam(model.parameters(), lr=lr)
    criterion = nn.MSELoss()

    train_losses, test_losses = [], []

    for epoch in range(epochs):
        # Training mode — dropout active
        model.train()
        optimizer.zero_grad()
        pred = model(X_train)
        loss = criterion(pred, y_train)
        loss.backward()
        optimizer.step()
        train_losses.append(loss.item())

        # Evaluation mode — dropout disabled
        model.eval()
        with torch.no_grad():
            test_pred = model(X_test)
            test_loss = criterion(test_pred, y_test)
            test_losses.append(test_loss.item())

    return train_losses, test_losses


# Generate data
np.random.seed(42)
torch.manual_seed(42)

n = 200
X_np = np.random.randn(n, 10).astype(np.float32)
y_np = (np.sin(X_np[:, 0]) + 0.5 * X_np[:, 1] +
        np.random.randn(n) * 0.5).astype(np.float32).reshape(-1, 1)

split = int(0.7 * n)
X_tr = torch.tensor(X_np[:split])
y_tr = torch.tensor(y_np[:split])
X_te = torch.tensor(X_np[split:])
y_te = torch.tensor(y_np[split:])

# Compare dropout rates
dropout_rates = [0.0, 0.3, 0.5, 0.7]
fig, axes = plt.subplots(1, len(dropout_rates), figsize=(18, 4))

for ax, rate in zip(axes, dropout_rates):
    train_l, test_l = train_and_evaluate(rate, X_tr, y_tr, X_te, y_te)

    ax.plot(train_l, "b-", label="Train Loss", alpha=0.7)
    ax.plot(test_l, "r-", label="Test Loss", alpha=0.7)

    gap = abs(train_l[-1] - test_l[-1])
    ax.set_title(f"Dropout = {rate}\nFinal gap: {gap:.4f}")
    ax.set_xlabel("Epoch")
    ax.set_ylabel("MSE Loss")
    ax.legend()
    ax.grid(True, alpha=0.3)
    ax.set_ylim(0, max(max(train_l), max(test_l)) * 1.1)

plt.suptitle("Effect of Dropout Rate on Overfitting", y=1.02)
plt.tight_layout()
plt.show()
```

### Dropout Best Practices

```py
# Standard dropout rates by layer type
DROPOUT_RATES = {
    "fully_connected":   0.5,    # Classic — Hinton's original paper
    "convolutional":     0.25,   # Lower — conv layers have fewer params
    "recurrent":         0.2,    # Even lower — RNNs are sensitive
    "transformer":       0.1,    # Modern transformers use low dropout
    "embedding":         0.1     # Embedding dropout
}

# CRITICAL: always set model to eval mode during inference
model.train()   # Dropout ACTIVE — use during training
model.eval()    # Dropout INACTIVE — use during inference, evaluation

# Most common mistake: forgetting model.eval() during validation
# This gives inconsistent/noisy validation metrics
```

### Early Stopping — Regularization Through Training Time

Early stopping is simple but highly effective: stop training when the validation loss stops improving.

```py
import numpy as np
import matplotlib.pyplot as plt

class EarlyStopping:
    """
    Early stopping callback.
    Monitors validation loss and stops training when it stops improving.
    Saves the best model weights.
    """
    def __init__(self, patience=10, min_delta=1e-4, restore_best=True):
        self.patience = patience
        self.min_delta = min_delta
        self.restore_best = restore_best
        self.best_loss = float("inf")
        self.counter = 0
        self.best_weights = None
        self.stopped_epoch = None

    def __call__(self, val_loss, model=None):
        """
        Returns True if training should stop.
        """
        if val_loss < self.best_loss - self.min_delta:
            # Improvement found
            self.best_loss = val_loss
            self.counter = 0
            if self.restore_best and model is not None:
                # Deep copy model state
                import copy
                self.best_weights = copy.deepcopy(model.state_dict())
        else:
            # No improvement
            self.counter += 1
            if self.counter >= self.patience:
                return True   # Signal: stop training

        return False   # Signal: continue training

    def restore(self, model):
        """Restore model to best weights."""
        if self.best_weights is not None:
            model.load_state_dict(self.best_weights)
            print(f"Restored best model (val_loss: {self.best_loss:.6f})")


# Demonstration: simulated training with early stopping
def simulate_training_with_early_stopping(patience=15):
    """
    Simulates a training run where validation loss starts
    improving then worsens (overfitting begins).
    """
    np.random.seed(42)

    epochs = 200
    train_losses, val_losses = [], []

    early_stopping = EarlyStopping(patience=patience, min_delta=1e-4)

    best_epoch = None

    for epoch in range(epochs):
        # Simulate: train loss decreases monotonically
        train_loss = 1.0 * np.exp(-epoch * 0.03) + 0.05

        # Simulate: val loss decreases then increases (overfitting)
        val_loss = (1.0 * np.exp(-epoch * 0.025) + 0.15
                    + max(0, (epoch - 60) * 0.003)
                    + np.random.normal(0, 0.01))

        train_losses.append(train_loss)
        val_losses.append(val_loss)

        if val_loss <= min(val_losses):
            best_epoch = epoch

        should_stop = early_stopping(val_loss)
        if should_stop:
            print(f"Early stopping triggered at epoch {epoch}")
            print(f"Best epoch: {best_epoch} "
                  f"(val_loss: {early_stopping.best_loss:.4f})")
            break

    # Plot
    plt.figure(figsize=(10, 5))
    plt.plot(train_losses, "b-", label="Training Loss", linewidth=2)
    plt.plot(val_losses, "r-", label="Validation Loss", linewidth=2)
    plt.axvline(x=best_epoch, color="green", linestyle="--",
                linewidth=2, label=f"Best model (epoch {best_epoch})")
    plt.axvline(x=len(train_losses)-1, color="orange", linestyle="--",
                linewidth=2, label=f"Early stop (epoch {len(train_losses)-1})")
    plt.fill_between(range(len(train_losses)),
                     train_losses, val_losses, alpha=0.1, color="red",
                     label="Overfitting gap")
    plt.xlabel("Epoch")
    plt.ylabel("Loss")
    plt.title(f"Early Stopping (patience={patience})")
    plt.legend()
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    plt.show()

    return train_losses, val_losses

simulate_training_with_early_stopping(patience=15)
```

### Data Augmentation as Regularization

Data augmentation artificially increases dataset size by creating modified versions of existing samples. It is particularly powerful in computer vision and NLP.

```py
import torchvision.transforms as transforms
from PIL import Image
import numpy as np

# --- Computer Vision Augmentation ---
# Standard augmentation pipeline for image classification
train_transform = transforms.Compose([
    transforms.RandomHorizontalFlip(p=0.5),
    transforms.RandomRotation(degrees=15),
    transforms.RandomResizedCrop(size=224, scale=(0.8, 1.0)),
    transforms.ColorJitter(brightness=0.2, contrast=0.2,
                           saturation=0.2, hue=0.1),
    transforms.RandomGrayscale(p=0.1),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406],
                         std=[0.229, 0.224, 0.225])
])

# Validation: no augmentation — only normalization
val_transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406],
                         std=[0.229, 0.224, 0.225])
])


# --- Text Augmentation for NLP ---
import random

def augment_text(text, p_swap=0.1, p_delete=0.1):
    """
    Simple text augmentation:
    - Random word swap
    - Random word deletion
    Used to regularize text classifiers.
    """
    words = text.split()
    if len(words) < 3:
        return text

    # Random swap
    if random.random() < p_swap and len(words) >= 2:
        i, j = random.sample(range(len(words)), 2)
        words[i], words[j] = words[j], words[i]

    # Random deletion
    words = [w for w in words
             if random.random() > p_delete]

    return " ".join(words) if words else text

# Example
original = "The movie was absolutely fantastic and I loved every moment"
print("Original:", original)
for i in range(3):
    print(f"Augmented {i+1}:", augment_text(original))


# --- Tabular Data Augmentation ---
def gaussian_noise_augmentation(X, y, noise_std=0.05, n_augmented=1):
    """
    Add Gaussian noise to tabular features.
    Effective regularization for small tabular datasets.
    """
    X_aug_list = [X]
    y_aug_list = [y]

    for _ in range(n_augmented):
        noise = np.random.normal(0, noise_std, X.shape)
        X_aug_list.append(X + noise)
        y_aug_list.append(y)

    return np.vstack(X_aug_list), np.concatenate(y_aug_list)

# Usage example
X_sample = np.random.randn(100, 10)
y_sample = np.random.randint(0, 2, 100)

X_augmented, y_augmented = gaussian_noise_augmentation(
    X_sample, y_sample, noise_std=0.05, n_augmented=2
)
print(f"\nOriginal dataset:   {X_sample.shape}")
print(f"Augmented dataset:  {X_augmented.shape}")
```

### Choosing the Right Regularization

```py
def recommend_regularization(problem_info):
    """
    Decision guide for regularization selection.
    """
    print("\n=== REGULARIZATION RECOMMENDATION ===\n")

    model_type = problem_info.get("model_type", "linear")
    n_features = problem_info.get("n_features", 10)
    n_samples = problem_info.get("n_samples", 1000)
    feature_correlation = problem_info.get("feature_correlation", "low")
    features_sparse = problem_info.get("features_sparse", False)
    is_overfit = problem_info.get("is_overfit", True)

    ratio = n_samples / n_features

    print(f"Model type:          {model_type}")
    print(f"Features:            {n_features}")
    print(f"Samples:             {n_samples}")
    print(f"Sample/Feature ratio:{ratio:.1f}")
    print(f"Feature correlation: {feature_correlation}")
    print(f"Overfitting:         {is_overfit}")
    print()

    if model_type in ("neural_network", "deep_learning"):
        print("RECOMMENDED: Dropout + L2 (Weight Decay) + Early Stopping")
        print("  → Dropout rate: 0.3-0.5 for FC layers, 0.1-0.2 for conv")
        print("  → Weight decay: 1e-4 to 1e-2 in optimizer")
        print("  → Early stopping: patience = 10-20 epochs")
        if n_samples < 5000:
            print("  → Also apply: Data Augmentation (critical for small datasets)")

    elif model_type in ("linear", "logistic"):
        if features_sparse:
            print("RECOMMENDED: L1 (Lasso)")
            print("  → Automatically selects relevant features")
            print("  → Use LassoCV to find optimal alpha")
        elif feature_correlation == "high":
            print("RECOMMENDED: ElasticNet")
            print("  → Handles correlated features better than pure Lasso")
            print("  → Use ElasticNetCV to tune alpha and l1_ratio")
        else:
            print("RECOMMENDED: L2 (Ridge)")
            print("  → Stable, handles multicollinearity")
            print("  → Use RidgeCV to find optimal alpha")

    elif model_type in ("tree", "random_forest", "xgboost"):
        print("RECOMMENDED: Tree-specific regularization")
        print("  → max_depth: 3-8 (prevent deep trees)")
        print("  → min_samples_leaf: 5-20 (prevent small leaves)")
        print("  → n_estimators + early_stopping_rounds (for XGBoost)")
        print("  → subsample: 0.8 (row sampling = bagging)")
        print("  → colsample_bytree: 0.8 (column sampling)")

    if ratio < 10:
        print("\nWARNING: Low sample/feature ratio — risk of severe overfitting")
        print("  → Prioritize strong regularization")
        print("  → Consider feature selection first")
        print("  → Collect more data if possible")


# Test the recommender
recommend_regularization({
    "model_type": "linear",
    "n_features": 500,
    "n_samples": 1000,
    "feature_correlation": "high",
    "features_sparse": False,
    "is_overfit": True
})

recommend_regularization({
    "model_type": "neural_network",
    "n_features": 50,
    "n_samples": 800,
    "feature_correlation": "low",
    "features_sparse": False,
    "is_overfit": True
})
```

### Common Mistakes

Not scaling features before regularization. Regularization penalizes large weights. If features are on different scales, the penalty unfairly affects some features over others. Always StandardScale before applying L1 or L2.

# WRONG
model = Ridge(alpha=1.0)
model.fit(X_train, y_train)   # Features unscaled — regularization is unfair

# CORRECT
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
model = Ridge(alpha=1.0)
model.fit(X_train_s, y_train)

Applying regularization to the bias term. The bias (intercept) should not be regularized. Scikit-learn handles this correctly by default — fit_intercept=True excludes the intercept from the penalty. Be careful when implementing from scratch.

Not tuning lambda with cross-validation. Using a fixed arbitrary lambda is guessing. Always use RidgeCV, LassoCV, or ElasticNetCV.

Using Dropout during evaluation. Always call model.eval() in PyTorch before running inference or validation. Forgetting this is one of the most common bugs in deep learning.

Applying too much regularization. Regularization reduces variance but increases bias. Too much regularization (lambda too large) causes underfitting — the model becomes too simple to capture the signal.

### Interview Questions

### Beginner Level

What is regularization and why do we need it?

Regularization is a set of techniques that prevent overfitting by adding constraints or penalties to the model. Without regularization, a sufficiently complex model can memorize training data perfectly — including noise — which causes poor performance on new data. Regularization forces the model to find simpler solutions by penalizing complexity, resulting in better generalization.

What is the difference between L1 and L2 regularization?

L1 (Lasso) adds the sum of absolute values of weights to the loss. L2 (Ridge) adds the sum of squared weights. The critical practical difference is that L1 drives some weights exactly to zero — performing automatic feature selection and producing sparse models. L2 shrinks all weights toward zero but never exactly to zero, keeping all features in the model. Use L1 when you suspect few features are informative and want a sparse model. Use L2 when most features contribute and you want stability.

What is Dropout and when is it used?

Dropout is a regularization technique for neural networks where each neuron is randomly deactivated (set to zero) during training with probability p. This prevents neurons from co-adapting and forces each to learn robust, independent features. The result is equivalent to training an ensemble of many different network architectures. Dropout is typically used in fully connected layers (p=0.5), convolutional layers (p=0.25), and transformer models (p=0.1). It must be disabled during inference.

### Intermediate Level

Why does L1 regularization produce sparse solutions while L2 does not?

The geometric explanation: the L1 constraint region is a diamond with sharp corners at the coordinate axes. The L2 constraint region is a smooth sphere. When the MSE loss contours (ellipses) expand outward to intersect the constraint region, they are likely to first touch the diamond at a corner — where one weight is exactly zero. The smooth sphere has no corners, so the intersection occurs at a non-zero point. Algebraically, the L1 subgradient at zero is a range [-λ, λ] rather than a single point, meaning zero is a valid solution for any feature whose correlation with the residual is less than λ.

What is the effect of the regularization hyperparameter lambda?

Lambda controls the strength of the regularization penalty. Lambda = 0 means no regularization — the model is free to use any weight values and may overfit. As lambda increases, weights are increasingly penalized for being large, reducing model complexity. At very large lambda, all weights approach zero and the model underfits — it cannot capture any signal. The optimal lambda balances bias and variance and must be found through cross-validation.

How does ElasticNet combine the benefits of L1 and L2?

ElasticNet adds both the L1 penalty (sum of absolute weights) and the L2 penalty (sum of squared weights) with a mixing parameter l1_ratio. When l1_ratio = 1 it is pure Lasso; when l1_ratio = 0 it is pure Ridge. The combined penalty inherits Lasso's sparsity — it drives some weights exactly to zero — while Ridge's grouping effect handles correlated features better. With highly correlated features, Lasso arbitrarily picks one and zeros the others, while ElasticNet tends to keep or drop correlated features together. ElasticNet is the safe default when you are unsure.

### Advanced Level

Explain the Bayesian interpretation of L1 and L2 regularization.

From a Bayesian perspective, regularization is equivalent to placing a prior distribution on the weights. L2 regularization corresponds to placing a Gaussian (Normal) prior on each weight: p(w) ∝ exp(-λw²/2). The MAP (Maximum A Posteriori) estimate with a Gaussian prior gives exactly the Ridge solution. L1 regularization corresponds to placing a Laplace prior on each weight: p(w) ∝ exp(-λ|w|). The Laplace distribution has a sharper peak at zero and heavier tails than Gaussian — this is what causes the sparse solutions. The MAP estimate with a Laplace prior gives exactly the Lasso solution. This Bayesian view explains why regularization improves generalization: it encodes our prior belief that weights should be small.

What is the difference between weight decay and L2 regularization in deep learning?

Mathematically they are equivalent for standard SGD. However, for adaptive gradient methods like Adam, they diverge. Standard L2 adds the gradient of the regularization term to the gradient before the adaptive scaling — so the effective regularization strength depends on the gradient magnitude and varies per parameter. Weight decay (as in AdamW) adds the weight penalty directly to the parameter update after adaptive scaling — so the decay is applied uniformly regardless of gradient history. Ilya Loshchilov and Frank Hutter (2019) showed that weight decay is the correct way to regularize adaptive optimizers, which is why AdamW has become the standard optimizer for training LLMs.

### Practical Exercises

Exercise 1: Generate a regression dataset with 500 samples and 100 features where only 10 features are informative. Train Ridge, Lasso, and ElasticNet. Compare: test R², number of non-zero coefficients, and whether the 10 truly informative features are retained. Which method best recovers the true sparse structure?

Exercise 2: Demonstrate data leakage in regularization: fit a StandardScaler on the full dataset (wrong) vs. only on training data (correct). Show that the optimal lambda found by cross-validation differs between the two approaches and explain why.

Exercise 3: Implement a from-scratch neural network (using only NumPy) with and without L2 weight decay. Train on a small dataset, plot learning curves, and measure the reduction in the test-train gap.

Exercise 4: Implement the EarlyStopping class and integrate it into a PyTorch training loop. Train a model on a noisy dataset. Show that early stopping recovers the best validation loss epoch even when training continues to overfit afterward.

Exercise 5: Create a regularization path visualization for ElasticNet. For a fixed lambda, vary l1_ratio from 0 (Ridge) to 1 (Lasso) in 10 steps. Plot how the number of non-zero features and test R² change. Identify the optimal l1_ratio.

### Mini Project: Regularization Comparison Dashboard

```py
# regularization_dashboard.py
# Complete comparison of regularization strategies
# on a realistic high-dimensional dataset

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import (Ridge, Lasso, ElasticNet,
                                   RidgeCV, LassoCV, ElasticNetCV,
                                   LinearRegression)
from sklearn.metrics import mean_squared_error, r2_score
import warnings
warnings.filterwarnings("ignore")


def generate_dataset(n_samples=500, n_features=50, n_informative=10,
                     noise=20, correlation=0.3, random_state=42):
    """Generate a realistic high-dimensional regression dataset."""
    X, y, true_coef = make_regression(
        n_samples=n_samples,
        n_features=n_features,
        n_informative=n_informative,
        noise=noise,
        coef=True,
        random_state=random_state
    )

    # Add correlation structure between features
    np.random.seed(random_state)
    for i in range(0, n_features - 1, 3):
        X[:, i+1] = (X[:, i] * correlation +
                     X[:, i+1] * (1 - correlation))

    return X, y, true_coef


def evaluate_model(model, X_train, X_test, y_train, y_test):
    """Evaluate model and return metrics dictionary."""
    model.fit(X_train, y_train)

    y_train_pred = model.predict(X_train)
    y_test_pred  = model.predict(X_test)

    train_r2   = r2_score(y_train, y_train_pred)
    test_r2    = r2_score(y_test,  y_test_pred)
    train_rmse = np.sqrt(mean_squared_error(y_train, y_train_pred))
    test_rmse  = np.sqrt(mean_squared_error(y_test,  y_test_pred))

    coef = model.coef_ if hasattr(model, "coef_") else np.zeros(X_train.shape[1])
    n_nonzero = int(np.sum(coef != 0))
    weight_norm = float(np.linalg.norm(coef))
    overfit_gap = float(train_r2 - test_r2)

    return {
        "train_r2":    train_r2,
        "test_r2":     test_r2,
        "train_rmse":  train_rmse,
        "test_rmse":   test_rmse,
        "n_nonzero":   n_nonzero,
        "weight_norm": weight_norm,
        "overfit_gap": overfit_gap,
        "coef":        coef
    }


def run_dashboard():
    print("=" * 65)
    print("  REGULARIZATION COMPARISON DASHBOARD")
    print("=" * 65)

    # --- Data ---
    print("\n[1/5] Generating dataset...")
    X, y, true_coef = generate_dataset(
        n_samples=500, n_features=50, n_informative=10
    )

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    scaler = StandardScaler()
    X_train_s = scaler.fit_transform(X_train)
    X_test_s  = scaler.transform(X_test)

    n_truly_informative = int(np.sum(true_coef != 0))
    print(f"  Samples: {X.shape[0]} | Features: {X.shape[1]} | "
          f"Truly informative: {n_truly_informative}")

    # --- Models with automatic tuning ---
    print("\n[2/5] Training and tuning models...")

    ridge_cv = RidgeCV(alphas=np.logspace(-3, 3, 100), cv=5)
    lasso_cv = LassoCV(alphas=np.logspace(-3, 2, 100),
                        cv=5, max_iter=5000, n_jobs=-1)
    en_cv    = ElasticNetCV(
        l1_ratio=[0.1, 0.3, 0.5, 0.7, 0.9, 1.0],
        alphas=np.logspace(-3, 1, 50),
        cv=5, max_iter=5000, n_jobs=-1
    )

    models = {
        "No Regularization": LinearRegression(),
        "Ridge (L2)":        ridge_cv,
        "Lasso (L1)":        lasso_cv,
        "ElasticNet":        en_cv
    }

    results = {}
    for name, model in models.items():
        results[name] = evaluate_model(
            model, X_train_s, X_test_s, y_train, y_test
        )
        print(f"  ✓ {name}")

    # --- Print Results Table ---
    print("\n[3/5] Results Summary:")
    print()
    print(f"{'Model':<22} {'Train R²':>9} {'Test R²':>9} "
          f"{'RMSE':>8} {'Non-Zero':>10} {'Gap':>8}")
    print("-" * 70)

    for name, res in results.items():
        bar = "█" * int(max(0, res["test_r2"]) * 15)
        print(f"{name:<22} {res['train_r2']:>9.4f} {res['test_r2']:>9.4f} "
              f"{res['test_rmse']:>8.2f} {res['n_nonzero']:>10} "
              f"{res['overfit_gap']:>8.4f}  {bar}")

    # Print best tuned parameters
    print(f"\n  RidgeCV    best alpha:    {ridge_cv.alpha_:.4f}")
    print(f"  LassoCV    best alpha:    {lasso_cv.alpha_:.4f}")
    print(f"  ElasticNet best alpha:    {en_cv.alpha_:.4f}")
    print(f"  ElasticNet best l1_ratio: {en_cv.l1_ratio_:.1f}")

    # --- Plot: Coefficient comparison ---
    print("\n[4/5] Generating coefficient comparison plot...")

    fig, axes = plt.subplots(2, 2, figsize=(16, 10))
    fig.suptitle("Regularization Comparison Dashboard", fontsize=14)

    # Subplot 1: Coefficients for each model
    feature_idx = np.arange(X.shape[1])
    colors = ["gray", "blue", "red", "purple"]

    for ax, (name, res), color in zip(axes.flat, results.items(), colors):
        ax.bar(feature_idx, res["coef"], color=color, alpha=0.7)

        # Highlight truly informative features
        informative_idx = np.where(true_coef != 0)[0]
        for idx in informative_idx:
            ax.axvline(x=idx, color="green", alpha=0.3, linewidth=1)

        ax.set_title(f"{name}\n"
                     f"Test R²: {res['test_r2']:.4f} | "
                     f"Non-zero: {res['n_nonzero']}/50")
        ax.set_xlabel("Feature Index")
        ax.set_ylabel("Coefficient Value")
        ax.axhline(0, color="k", linewidth=0.5)

    plt.tight_layout()
    plt.savefig("regularization_dashboard.png", dpi=150, bbox_inches="tight")
    plt.show()

    # --- Diagnosis ---
    print("\n[5/5] Model Diagnosis:")
    print()
    for name, res in results.items():
        if res["overfit_gap"] > 0.15:
            status = "⚠️  OVERFITTING"
        elif res["test_r2"] < 0.5:
            status = "⚠️  UNDERFITTING"
        else:
            status = "✅  GOOD FIT"
        print(f"  {name:<22}: {status} "
              f"(gap={res['overfit_gap']:.4f})")

    # Best model
    best = max(results, key=lambda k: results[k]["test_r2"])
    print(f"\n  Best model: {best} "
          f"(Test R² = {results[best]['test_r2']:.4f})")
    print("\nDashboard complete. Plot saved to regularization_dashboard.png")


if __name__ == "__main__":
    run_dashboard()
```

### Chapter Summary

- Overfitting happens because models with high capacity can memorize training data including noise — large weights are the signature

- Regularization constrains a model by penalizing large weights, forcing simpler solutions that generalize better

- L2 (Ridge): penalizes squared weights — shrinks all toward zero, never exactly zero, best for correlated features and when all features matter

- L1 (Lasso): penalizes absolute weights — drives some to exactly zero, performs automatic feature selection, best when few features are truly informative

- ElasticNet: combines L1 + L2 — gets sparsity from L1 and stability from L2, best when features are correlated and some are irrelevant

- Dropout: randomly deactivates neurons during training — prevents co-adaptation, acts as an ensemble of networks

- Early Stopping: halts training when validation loss stops improving — prevents the model from memorizing training data through over-training

- Data Augmentation: artificially increases dataset size — reduces variance without collecting new data

- Always scale features before applying L1/L2 regularization

- Always use cross-validated search (RidgeCV, LassoCV, ElasticNetCV) to find optimal lambda

- Always call model.eval() in PyTorch before inference — Dropout must be disabled

### Cheat Sheet

# L2 Ridge
from sklearn.linear_model import Ridge, RidgeCV
ridge = Ridge(alpha=1.0)                         # Manual alpha
ridge_cv = RidgeCV(alphas=np.logspace(-3,3,100), cv=5)  # Auto

# L1 Lasso
from sklearn.linear_model import Lasso, LassoCV
lasso = Lasso(alpha=0.1, max_iter=5000)
lasso_cv = LassoCV(alphas=np.logspace(-3,2,100), cv=5)

# ElasticNet
from sklearn.linear_model import ElasticNet, ElasticNetCV
en = ElasticNet(alpha=0.1, l1_ratio=0.5)
en_cv = ElasticNetCV(l1_ratio=[0.1,0.5,0.9,1.0], cv=5)

# Always scale first!
from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)  # fit on train only
X_test_s  = scaler.transform(X_test)

# Dropout (PyTorch)
nn.Dropout(p=0.5)    # 50% dropout rate
model.train()         # Dropout ACTIVE during training
model.eval()          # Dropout INACTIVE during inference

# Early Stopping key logic
if val_loss < best_loss - min_delta:
    best_loss = val_loss
    counter = 0
    save_best_weights()
else:
    counter += 1
    if counter >= patience:
        stop_training()

# Regularization choice guide
# Few informative features        → Lasso (L1)
# Many features, correlated       → ElasticNet
# Most features contribute        → Ridge (L2)
# Neural network                  → Dropout + Weight Decay + Early Stopping
# Small image/text dataset        → Data Augmentation

### Revision Notes

- Regularization = adding a penalty to loss to prevent large weights and overfitting

- L1 = |w| penalty → sparse weights → feature selection

- L2 = w² penalty → small weights → stability, handles correlation

- L1 produces zeros because the L1 constraint diamond has corners on the axes

- ElasticNet = L1 + L2 → sparse + stable

- Lambda too small → overfitting; Lambda too large → underfitting

- Dropout = random neuron deactivation during training; must disable at inference

- Early stopping = stop when val loss stops improving; restore best weights

- Data augmentation = create new training samples via transformations

- ALWAYS scale before L1/L2; ALWAYS use CV to choose lambda; ALWAYS eval() before inference

### Further Reading

- Elements of Statistical Learning (ESL) — Hastie, Tibshirani, Friedman (Chapter 3: free PDF)

- Dropout Paper: Srivastava et al. (2014) — https://jmlr.org/papers/v15/srivastava14a.html

- AdamW Paper: Decoupled Weight Decay Regularization — https://arxiv.org/abs/1711.05101

- Scikit-learn Regularization Guide: https://scikit-learn.org/stable/modules/linear_model.html

- Deep Learning Book — Goodfellow et al. Chapter 7 (Regularization) — https://www.deeplearningbook.org

### Assignment

Build a Regularization Auto-Selector that:

- Accepts any regression or classification dataset

- Automatically tests No Regularization, Ridge, Lasso, and ElasticNet using cross-validated tuning

- Generates a full comparison table: Train R², Test R², RMSE, number of non-zero features, overfit gap

- Produces a coefficient path visualization showing how each feature's weight changes across 50 values of lambda for both Lasso and Ridge

- Identifies the best model and prints a human-readable explanation of why it was selected

- Flags features that Lasso zeroed out as "likely irrelevant" and features retained as "likely informative"

- Produces a final one-page diagnostic PDF report with all plots and metrics

Test on: California Housing dataset, Diabetes dataset, and one Kaggle dataset of your choice.

CHECKPOINT: Current Position: Part 6 → Chapter 37 Complete Next: Part 6 → Chapter 38: Hyperparameter Tuning

Type "Continue" to proceed to Chapter 38.

