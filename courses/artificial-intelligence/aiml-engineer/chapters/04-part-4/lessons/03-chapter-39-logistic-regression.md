---
lesson_id: AIML-ENGINEER-CH04-L03
title: "Logistic Regression"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 41
order: 3
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-39-logistic-regression"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Logistic Regression

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why linear regression fails for classification and how logistic regression solves it

- Derive the sigmoid function and understand its probabilistic interpretation

- Understand log-odds and the relationship between probability, odds, and logit

- Derive Binary Cross-Entropy loss from Maximum Likelihood Estimation

- Implement logistic regression from scratch using gradient descent

- Understand decision boundaries and how they are controlled

- Extend binary logistic regression to multiclass problems using One-vs-Rest and Softmax

- Build production-quality logistic regression pipelines using Scikit-learn

- Evaluate classification models correctly using the full suite of metrics

- Answer every logistic regression interview question with depth and precision

### Introduction

Logistic regression is the most important classification algorithm you will learn. Despite its name containing the word "regression," it is a classification model. Despite being over 60 years old, it is deployed in production systems at banks, hospitals, search engines, and content platforms every single day.

In 2026, when every junior ML engineer is reaching for neural networks and LLMs by default, logistic regression remains the model that experienced practitioners reach for first. It is fast to train, inherently interpretable, well-calibrated (its outputs are genuine probabilities), robust with small datasets, and easy to explain to non-technical stakeholders.

More importantly for your education, logistic regression contains every core concept of modern deep learning in miniature — sigmoid activation, cross-entropy loss, gradient descent, probabilistic outputs, and decision boundaries. Master logistic regression and you have already understood the fundamental building block of neural networks. The output layer of a binary classification neural network is literally a logistic regression on top of learned features.

### Why Linear Regression Fails for Classification

Before understanding the solution, understand the problem.

```py
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from sklearn.datasets import make_classification

np.random.seed(42)

# Binary classification dataset: email spam detection
# Feature: number of suspicious words in email
# Target: 0 = not spam, 1 = spam
n_samples = 50

suspicious_words = np.array([
    1, 2, 2, 3, 3, 3, 4, 4, 5, 5,      # Not spam (label 0)
    6, 6, 7, 7, 8, 8, 9, 9, 10, 10,    # Not spam
    11, 11, 12, 12, 13, 14, 15, 16, 17, 18,  # Spam (label 1)
    19, 19, 20, 20, 21, 22, 23, 24, 25, 26,  # Spam
    27, 28, 29, 30, 31, 32, 33, 34, 35, 36   # Spam
])

labels = np.array([0]*20 + [1]*30)

# Problem 1: Linear regression predicts values outside [0, 1]
# A prediction of 1.7 or -0.3 is meaningless as a probability
from sklearn.linear_model import LinearRegression
lin_reg = LinearRegression()
lin_reg.fit(suspicious_words.reshape(-1, 1), labels)
lin_pred = lin_reg.predict(suspicious_words.reshape(-1, 1))

print("Linear Regression Problems for Classification:")
print(f"  Min prediction: {lin_pred.min():.4f}  (should be >= 0)")
print(f"  Max prediction: {lin_pred.max():.4f}  (should be <= 1)")
print(f"  Predictions below 0: {(lin_pred < 0).sum()}")
print(f"  Predictions above 1: {(lin_pred > 1).sum()}")

# Problem 2: The decision threshold is unstable
# Adding extreme outliers dramatically shifts the regression line
outlier_x = np.append(suspicious_words, [100, 200])
outlier_y = np.append(labels, [1, 1])
lin_reg_outlier = LinearRegression()
lin_reg_outlier.fit(outlier_x.reshape(-1, 1), outlier_y)
print(f"\nWith outliers at x=100, 200:")
print(f"  Coefficient changed from {lin_reg.coef_[0]:.4f} "
      f"to {lin_reg_outlier.coef_[0]:.4f}")
print("  The decision boundary shifts significantly — unstable!")

# Problem 3: Predicted probabilities are not calibrated
# We need outputs that are genuine probabilities in [0, 1]
# that can be thresholded and interpreted as confidence
print("\nWhat we need:")
print("  - Output in [0, 1]  → interpretable as probability")
print("  - S-shaped curve    → gradual, stable transition")
print("  - Robust to outliers → don't let extreme X values")
print("    destroy the decision boundary")
print("  Solution: Logistic Regression with Sigmoid function")
```

### The Sigmoid Function

The sigmoid function maps any real number to the range (0, 1), making it perfect for producing probabilities.

### Definition and Properties

```py
σ(z) = 1 / (1 + e⁻ᶻ)
 def sigmoid(z):
    """
    Sigmoid activation function.
    Maps any real input to (0, 1).

    Properties:
    - σ(0) = 0.5       (equal probability at decision boundary)
    - σ(+∞) → 1        (approaches 1 for large positive input)
    - σ(-∞) → 0        (approaches 0 for large negative input)
    - σ(-z) = 1 - σ(z) (symmetry around 0.5)
    - dσ/dz = σ(z)(1 - σ(z)) (elegant derivative)
    """
    # Numerically stable implementation
    # Avoids overflow for large negative z
    return np.where(
        z >= 0,
        1 / (1 + np.exp(-z)),
        np.exp(z) / (1 + np.exp(z))
    )


def sigmoid_derivative(z):
    """
    Derivative of sigmoid: σ'(z) = σ(z)(1 - σ(z))
    This elegant form is why sigmoid is so common in neural networks.
    """
    s = sigmoid(z)
    return s * (1 - s)


# Key values
z_values = [-10, -3, -1, 0, 1, 3, 10]
print("Sigmoid values:")
print(f"{'z':>6} {'σ(z)':>10} {'Interpretation'}")
print("-" * 45)
for z in z_values:
    s = sigmoid(z)
    if s < 0.2:
        interpretation = "Strongly predicts class 0"
    elif s < 0.4:
        interpretation = "Leans toward class 0"
    elif s < 0.6:
        interpretation = "Uncertain (near boundary)"
    elif s < 0.8:
        interpretation = "Leans toward class 1"
    else:
        interpretation = "Strongly predicts class 1"
    print(f"{z:>6} {s:>10.6f} {interpretation}")
```

### The Sigmoid Derivative

The derivative of sigmoid has a beautiful closed form:

```py
dσ/dz = σ(z) × (1 - σ(z))
 # Why this derivative matters for backpropagation
z = 0.0
s = sigmoid(z)
ds_dz_manual = s * (1 - s)

# Verify numerically
epsilon = 1e-7
ds_dz_numerical = (sigmoid(z + epsilon) - sigmoid(z - epsilon)) / (2 * epsilon)

print(f"σ(0) = {s:.6f}")
print(f"σ'(0) analytical:  {ds_dz_manual:.6f}")
print(f"σ'(0) numerical:   {ds_dz_numerical:.6f}")
print(f"Maximum derivative: {sigmoid_derivative(0):.4f} — occurs at z=0")
print(f"This means sigmoid changes fastest at the decision boundary — good!")

# Sigmoid saturation — the vanishing gradient problem
print(f"\nSigmoid derivative at extreme values:")
print(f"  σ'(10):  {sigmoid_derivative(10):.8f}  ← near zero (saturated)")
print(f"  σ'(-10): {sigmoid_derivative(-10):.8f} ← near zero (saturated)")
print(f"  σ'(0):   {sigmoid_derivative(0):.6f}  ← maximum gradient")
print("  This saturation is the vanishing gradient problem in deep networks.")
print("  ReLU was invented to avoid this — more on this in Part 8.")
```

### The Hypothesis Function

Logistic regression applies the sigmoid function to a linear combination of features:

z = w₀ + w₁x₁ + w₂x₂ + ... + wₙxₙ = wᵀx

P(y=1 | x) = σ(z) = σ(wᵀx) = 1 / (1 + e⁻^(wᵀx))

The model predicts the probability that the input belongs to class 1.

```py
# Full logistic regression prediction pipeline
def logistic_predict_proba(X, w, b):
    """
    Computes probability of class 1 for each sample in X.

    X: (m, n) feature matrix
    w: (n,) weight vector
    b: scalar bias

    Returns: (m,) probability vector with values in (0, 1)
    """
    z = X @ w + b    # Linear combination: (m,)
    return sigmoid(z) # Apply sigmoid: (m,) values in (0, 1)


def logistic_predict(X, w, b, threshold=0.5):
    """
    Predicts binary class labels (0 or 1).
    Converts probabilities to hard class predictions.
    """
    proba = logistic_predict_proba(X, w, b)
    return (proba >= threshold).astype(int)


# Example: spam classification
# Weights learned by training (we will derive how below)
w_example = np.array([0.3])   # Weight for suspicious_words feature
b_example = -4.0              # Bias

X_example = suspicious_words.reshape(-1, 1)
proba = logistic_predict_proba(X_example, w_example, b_example)

print("Logistic Regression Predictions:")
print(f"{'Words':>8} {'P(spam)':>10} {'Predicted':>12} {'Actual':>8}")
print("-" * 42)
for i in range(0, len(suspicious_words), 5):
    pred = "spam" if proba[i] >= 0.5 else "not spam"
    actual = "spam" if labels[i] == 1 else "not spam"
    print(f"{suspicious_words[i]:>8} {proba[i]:>10.4f} {pred:>12} {actual:>8}")
```

### Log-Odds and the Logit Function

Understanding why logistic regression works means understanding log-odds.

### From Probability to Odds to Log-Odds

```py
# Probability: P ∈ (0, 1)
# Odds: P / (1-P) ∈ (0, ∞)
# Log-odds (logit): log(P / (1-P)) ∈ (-∞, +∞)

def probability_to_odds(p):
    return p / (1 - p)

def probability_to_logodds(p):
    """Logit function — inverse of sigmoid"""
    return np.log(p / (1 - p))

def logodds_to_probability(logodds):
    """Sigmoid function — inverse of logit"""
    return 1 / (1 + np.exp(-logodds))

# Demonstration
probabilities = [0.1, 0.25, 0.5, 0.75, 0.9, 0.99]
print(f"{'Probability':>14} {'Odds':>10} {'Log-Odds':>12}")
print("-" * 40)
for p in probabilities:
    odds = probability_to_odds(p)
    logodds = probability_to_logodds(p)
    print(f"{p:>14.2f} {odds:>10.4f} {logodds:>12.4f}")

print("\nKey insight:")
print("  Logistic regression models log-odds as a linear function of X:")
print("  log(P/(1-P)) = wᵀx")
print("  This is equivalent to: P = σ(wᵀx)")
print()
print("  Coefficient interpretation:")
print("  Each unit increase in feature xᵢ increases the log-odds by wᵢ")
print("  Or equivalently, multiplies the odds by e^wᵢ")
print()

# Example interpretation
w_age = 0.05   # Weight for age feature in, say, a disease prediction model
print(f"  If w_age = {w_age}:")
print(f"  Each year of age increases log-odds by {w_age}")
print(f"  Each year of age multiplies odds by e^{w_age} = {np.exp(w_age):.4f}")
print(f"  = {(np.exp(w_age) - 1) * 100:.1f}% increase in odds per year")
```

### The Loss Function: Binary Cross-Entropy

We cannot use MSE for classification. Here is why, and what to use instead.

### Why Not MSE?

# With MSE, the loss surface for logistic regression is non-convex
# Gradient descent can get stuck in local minima

# With MSE on probabilities:
# J(w) = (1/m) Σ (σ(wᵀx) - y)²
# Because σ is non-linear, this creates a bumpy, non-convex surface

# We need a loss function that is:
# 1. Convex → gradient descent finds global optimum
# 2. Penalizes confident wrong predictions heavily
# 3. Derived from principled probabilistic reasoning (MLE)

### Deriving Cross-Entropy from Maximum Likelihood

We model the probability of our data given parameters w:

P(y=1 | x; w) = σ(wᵀx) = p
P(y=0 | x; w) = 1 - σ(wᵀx) = 1 - p

Combined elegantly as:

P(y | x; w) = p^y × (1-p)^(1-y)

For the full dataset (assuming i.i.d. samples), the likelihood is:

L(w) = Π P(yᵢ | xᵢ; w) = Π pᵢ^yᵢ × (1-pᵢ)^(1-yᵢ)

Maximize log-likelihood (equivalent, easier):

log L(w) = Σ [yᵢ log(pᵢ) + (1-yᵢ) log(1-pᵢ)]

Minimizing the negative log-likelihood gives us the Binary Cross-Entropy loss:

```py
J(w) = -(1/m) Σ [yᵢ log(pᵢ) + (1-yᵢ) log(1-pᵢ)]
 def binary_cross_entropy(y_true, y_pred_proba, epsilon=1e-15):
    """
    Binary Cross-Entropy Loss (Log Loss).

    y_true:       (m,) array of true labels {0, 1}
    y_pred_proba: (m,) array of predicted probabilities in (0, 1)
    epsilon:      small value to prevent log(0)

    Returns: scalar loss value
    """
    # Clip probabilities to avoid log(0) = -inf
    p = np.clip(y_pred_proba, epsilon, 1 - epsilon)

    # For y=1: loss = -log(p)     — penalizes predicting 0 when truth is 1
    # For y=0: loss = -log(1-p)   — penalizes predicting 1 when truth is 0
    loss = -(y_true * np.log(p) + (1 - y_true) * np.log(1 - p))
    return np.mean(loss)


# Intuition: why cross-entropy is better than MSE for classification
print("Cross-Entropy Loss Intuition:")
print(f"{'Truth':>8} {'Prediction':>12} {'CE Loss':>10} {'Interpretation'}")
print("-" * 58)

cases = [
    (1, 0.99, "Correct and confident"),
    (1, 0.51, "Correct but uncertain"),
    (1, 0.50, "At the boundary"),
    (1, 0.10, "Wrong — mild penalty"),
    (1, 0.01, "Confidently wrong — huge penalty!"),
    (0, 0.01, "Correct and confident"),
    (0, 0.99, "Confidently wrong — huge penalty!"),
]

for y, p, description in cases:
    loss = -( y * np.log(p + 1e-15) + (1-y) * np.log(1-p + 1e-15) )
    print(f"{y:>8} {p:>12.2f} {loss:>10.4f}  {description}")

print("\nKey property: confident wrong predictions get HUGE penalties")
print("This forces the model to be well-calibrated — not just correct, but honest")
```

### Gradient Derivation

The gradient of Binary Cross-Entropy is surprisingly clean:

∂J/∂w = (1/m) Xᵀ(ŷ - y)
∂J/∂b = (1/m) Σ(ŷ - y)

This is exactly the same form as linear regression — only the prediction function changed (sigmoid instead of identity).

```py
def compute_gradients(X, y, w, b):
    """
    Computes gradients of binary cross-entropy with respect to w and b.

    Mathematical derivation:
    J = -(1/m) Σ [y log σ(z) + (1-y) log(1-σ(z))]  where z = Xw + b

    ∂J/∂z = σ(z) - y = ŷ - y           (elegant result from chain rule)
    ∂J/∂w = (1/m) Xᵀ(ŷ - y)            (same form as linear regression!)
    ∂J/∂b = (1/m) Σ(ŷ - y)             (scalar gradient for bias)
    """
    m = X.shape[0]
    y_pred = sigmoid(X @ w + b)   # Forward pass

    error = y_pred - y             # Residuals: (m,)
    dw = (1 / m) * X.T @ error    # Gradient w.r.t. weights: (n,)
    db = (1 / m) * np.sum(error)  # Gradient w.r.t. bias: scalar

    return dw, db, y_pred
```

### Implementation from Scratch

```py
class LogisticRegressionScratch:
    """
    Binary Logistic Regression trained with gradient descent.
    Implemented from scratch using only NumPy.
    """

    def __init__(self, learning_rate=0.1, n_iterations=1000,
                 regularization=None, lambda_=0.01):
        self.learning_rate  = learning_rate
        self.n_iterations   = n_iterations
        self.regularization = regularization  # None, 'l1', or 'l2'
        self.lambda_        = lambda_
        self.weights        = None
        self.bias           = None
        self.loss_history   = []

    def fit(self, X, y):
        """
        Train using gradient descent with optional regularization.
        """
        m, n = X.shape

        # Initialize weights (zeros works for logistic regression)
        self.weights = np.zeros(n)
        self.bias    = 0.0

        for iteration in range(self.n_iterations):

            # ── Forward Pass ──────────────────────────────────
            z      = X @ self.weights + self.bias
            y_pred = sigmoid(z)

            # ── Loss (for monitoring) ──────────────────────────
            loss = binary_cross_entropy(y, y_pred)
            self.loss_history.append(loss)

            # ── Backward Pass (Gradients) ──────────────────────
            error = y_pred - y
            dw    = (1 / m) * X.T @ error
            db    = (1 / m) * np.sum(error)

            # ── Regularization Gradients ───────────────────────
            if self.regularization == 'l2':
                # Ridge: gradient of (λ/2) ||w||²
                dw += (self.lambda_ / m) * self.weights
            elif self.regularization == 'l1':
                # Lasso: gradient of λ ||w||₁ = λ × sign(w)
                dw += (self.lambda_ / m) * np.sign(self.weights)

            # ── Weight Update ──────────────────────────────────
            self.weights -= self.learning_rate * dw
            self.bias    -= self.learning_rate * db

            if iteration % 200 == 0:
                acc = self._accuracy(X, y)
                print(f"Iter {iteration:5d} | Loss: {loss:.6f} | "
                      f"Accuracy: {acc:.4f}")

        return self

    def predict_proba(self, X):
        """Returns probability of class 1 for each sample"""
        return sigmoid(X @ self.weights + self.bias)

    def predict(self, X, threshold=0.5):
        """Returns binary class predictions"""
        return (self.predict_proba(X) >= threshold).astype(int)

    def _accuracy(self, X, y):
        return np.mean(self.predict(X) == y)

    def score(self, X, y):
        return self._accuracy(X, y)


# ─────────────────────────────────────────────────────
# Train and evaluate on a real classification dataset
# ─────────────────────────────────────────────────────
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# Generate binary classification dataset
X_data, y_data = make_classification(
    n_samples=1000,
    n_features=10,
    n_informative=6,
    n_redundant=2,
    random_state=42
)

# Split and scale
X_train, X_test, y_train, y_test = train_test_split(
    X_data, y_data, test_size=0.2, random_state=42
)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s  = scaler.transform(X_test)

print("=" * 50)
print("Training Logistic Regression from Scratch")
print("=" * 50)

model = LogisticRegressionScratch(
    learning_rate=0.1,
    n_iterations=1000,
    regularization='l2',
    lambda_=0.01
)
model.fit(X_train_s, y_train)

print(f"\nFinal Train Accuracy: {model.score(X_train_s, y_train):.4f}")
print(f"Final Test  Accuracy: {model.score(X_test_s,  y_test):.4f}")
```

### Decision Boundary

The decision boundary is where the model is exactly 50% confident — the line (or surface) separating the two predicted classes.

```py
# Where σ(wᵀx + b) = 0.5
# This happens when wᵀx + b = 0
# Because σ(0) = 0.5

# For two features, the decision boundary is a line:
# w₁x₁ + w₂x₂ + b = 0
# x₂ = -(w₁x₁ + b) / w₂

def plot_decision_boundary_2d(model_weights, model_bias, X, y, title=""):
    """
    Visualizes the decision boundary for a 2D logistic regression model.
    """
    w1, w2 = model_weights[0], model_weights[1]
    b = model_bias

    x1_range = np.linspace(X[:, 0].min() - 0.5, X[:, 0].max() + 0.5, 300)
    x2_boundary = -(w1 * x1_range + b) / (w2 + 1e-10)

    print(f"\nDecision Boundary: {w1:.3f}x₁ + {w2:.3f}x₂ + {b:.3f} = 0")
    print(f"At x₁=0: x₂ = {-b/w2:.3f}")
    print("Points ABOVE this line → Class 0")
    print("Points BELOW this line → Class 1")
    print("(depending on sign of weights)")


# 2D example for visualization
X_2d, y_2d = make_classification(
    n_samples=200,
    n_features=2,
    n_redundant=0,
    n_informative=2,
    random_state=42
)

scaler_2d = StandardScaler()
X_2d_s = scaler_2d.fit_transform(X_2d)

model_2d = LogisticRegressionScratch(learning_rate=0.5, n_iterations=500)
import io, sys
old_stdout = sys.stdout
sys.stdout = io.StringIO()
model_2d.fit(X_2d_s, y_2d)
sys.stdout = old_stdout

plot_decision_boundary_2d(
    model_2d.weights,
    model_2d.bias,
    X_2d_s,
    y_2d,
    title="Logistic Regression Decision Boundary"
)
print(f"2D Model Accuracy: {model_2d.score(X_2d_s, y_2d):.4f}")

# Key insight: the decision boundary is always LINEAR for logistic regression
# For non-linear boundaries, options are:
# 1. Polynomial features (like polynomial regression)
# 2. Kernel methods (SVM)
# 3. Neural networks
print("\nNote: Logistic regression always has a LINEAR decision boundary")
print("For curved boundaries, add polynomial features or use a different model")
```

### Evaluation Metrics for Classification

Using accuracy alone is dangerously misleading for classification. Here is the complete evaluation toolkit.

### The Confusion Matrix

```py
from sklearn.metrics import (confusion_matrix, classification_report,
                              roc_auc_score, roc_curve,
                              precision_recall_curve,
                              average_precision_score,
                              f1_score, precision_score, recall_score)

# Get predictions on test set
y_pred       = model.predict(X_test_s)
y_pred_proba = model.predict_proba(X_test_s)

# Confusion matrix
cm = confusion_matrix(y_test, y_pred)
tn, fp, fn, tp = cm.ravel()

print("=" * 50)
print("CONFUSION MATRIX")
print("=" * 50)
print(f"\n               Predicted 0  Predicted 1")
print(f"  Actual 0:    {tn:>10}   {fp:>10}    (Total: {tn+fp})")
print(f"  Actual 1:    {fn:>10}   {tp:>10}    (Total: {fn+tp})")
print(f"\n  Total:       {tn+fn:>10}   {fp+tp:>10}")

print("\n" + "=" * 50)
print("METRICS FROM CONFUSION MATRIX")
print("=" * 50)

accuracy  = (tp + tn) / (tp + tn + fp + fn)
precision = tp / (tp + fp) if (tp + fp) > 0 else 0
recall    = tp / (tp + fn) if (tp + fn) > 0 else 0
f1        = 2 * precision * recall / (precision + recall) if (precision + recall) > 0 else 0
specificity = tn / (tn + fp) if (tn + fp) > 0 else 0
fpr         = fp / (fp + tn) if (fp + tn) > 0 else 0

print(f"\nTrue Positives (TP):  {tp}")
print(f"True Negatives (TN):  {tn}")
print(f"False Positives (FP): {fp}  (Type I error — false alarm)")
print(f"False Negatives (FN): {fn}  (Type II error — missed detection)")

print(f"\n{'Metric':<20} {'Value':>8} {'Formula'}")
print("-" * 55)
print(f"{'Accuracy':<20} {accuracy:>8.4f}  (TP+TN)/(TP+TN+FP+FN)")
print(f"{'Precision':<20} {precision:>8.4f}  TP/(TP+FP)")
print(f"{'Recall (Sensitivity)':<20} {recall:>8.4f}  TP/(TP+FN)")
print(f"{'Specificity':<20} {specificity:>8.4f}  TN/(TN+FP)")
print(f"{'F1 Score':<20} {f1:>8.4f}  2×P×R/(P+R)")
print(f"{'False Positive Rate':<20} {fpr:>8.4f}  FP/(FP+TN)")
```

### Precision vs Recall Trade-off

```py
# The precision-recall trade-off is controlled by the classification threshold
# Default threshold: 0.5
# Adjusting it changes the balance between precision and recall

print("\nThreshold Effect on Precision and Recall:")
print(f"{'Threshold':>10} {'Precision':>12} {'Recall':>10} {'F1':>8} {'Flagged as +':>14}")
print("-" * 60)

thresholds = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]
for threshold in thresholds:
    y_pred_t = (y_pred_proba >= threshold).astype(int)

    if y_pred_t.sum() == 0:
        print(f"{threshold:>10.1f} {'No positive predictions':>44}")
        continue

    p  = precision_score(y_test, y_pred_t, zero_division=0)
    r  = recall_score(y_test, y_pred_t, zero_division=0)
    f  = f1_score(y_test, y_pred_t, zero_division=0)
    flagged = y_pred_t.sum()

    print(f"{threshold:>10.1f} {p:>12.4f} {r:>10.4f} {f:>8.4f} {flagged:>14}")

print("\nLow threshold  → More positives flagged → Higher recall, lower precision")
print("High threshold → Fewer positives flagged → Lower recall, higher precision")
print("F1 peaks at the sweet spot between both")
```

### AUC-ROC Curve

```py
# AUC-ROC: Area Under the Receiver Operating Characteristic Curve
# ROC plots True Positive Rate (Recall) vs False Positive Rate
# across all possible thresholds
# AUC = 1.0: perfect model
# AUC = 0.5: random model (no better than coin flip)
# AUC < 0.5: model is inverted (just flip predictions)

fpr_curve, tpr_curve, roc_thresholds = roc_curve(y_test, y_pred_proba)
auc_roc = roc_auc_score(y_test, y_pred_proba)

print(f"\nAUC-ROC Score: {auc_roc:.4f}")
print(f"Interpretation: {auc_roc:.0%} probability that the model ranks")
print(f"a random positive higher than a random negative sample")

# AUC-PR: Area Under Precision-Recall Curve
# More informative than AUC-ROC for imbalanced datasets
# Random classifier: AUC-PR = fraction of positives in dataset
auc_pr = average_precision_score(y_test, y_pred_proba)
print(f"\nAUC-PR (Average Precision): {auc_pr:.4f}")
print("Use AUC-PR instead of AUC-ROC for imbalanced datasets")

# Summary report
print("\n" + "="*50)
print("FULL CLASSIFICATION REPORT")
print("="*50)
print(classification_report(y_test, y_pred, target_names=["Class 0", "Class 1"]))
```

### Choosing the Right Metric

```py
print("Which metric to use when:")
print()
print("ACCURACY:   Balanced classes, equal cost of FP and FN")
print("            Example: Iris flower classification")
print()
print("PRECISION:  False positives are costly")
print("            Example: Email spam (don't want to block legitimate emails)")
print("            Example: Court verdict (don't convict innocent people)")
print()
print("RECALL:     False negatives are costly")
print("            Example: Cancer diagnosis (don't miss actual cancer)")
print("            Example: Fraud detection (don't miss actual fraud)")
print()
print("F1 SCORE:   Balance precision and recall")
print("            Example: Information retrieval, NER, most NLP tasks")
print()
print("AUC-ROC:    Ranking quality, comparing models regardless of threshold")
print("            Example: Model selection, credit scoring")
print()
print("AUC-PR:     Imbalanced datasets where positives are rare")
print("            Example: Fraud detection, rare disease diagnosis")
print()
print("LOG LOSS:   When calibrated probabilities matter, not just rankings")
print("            Example: Weather forecasting, betting, insurance pricing")
```

### Multiclass Logistic Regression

Real problems often have more than two classes. Two approaches extend binary logistic regression to multiclass settings.

### One-vs-Rest (OvR)

Train K binary classifiers, each distinguishing one class from all others. Predict the class whose classifier is most confident.

```py
class LogisticRegressionOvR:
    """
    Multiclass Logistic Regression using One-vs-Rest strategy.
    Trains K binary classifiers for K classes.
    """

    def __init__(self, learning_rate=0.1, n_iterations=500):
        self.learning_rate = learning_rate
        self.n_iterations  = n_iterations
        self.classifiers   = {}
        self.classes_      = None

    def fit(self, X, y):
        self.classes_ = np.unique(y)

        for cls in self.classes_:
            # Binary labels: 1 for this class, 0 for all others
            y_binary = (y == cls).astype(int)

            # Train a binary logistic regression for this class
            clf = LogisticRegressionScratch(
                learning_rate=self.learning_rate,
                n_iterations=self.n_iterations
            )
            # Suppress output
            import io, sys
            old_stdout = sys.stdout
            sys.stdout = io.StringIO()
            clf.fit(X, y_binary)
            sys.stdout = old_stdout

            self.classifiers[cls] = clf

        return self

    def predict_proba(self, X):
        """
        Returns raw scores (not calibrated probabilities) for each class.
        For calibrated probabilities, use Softmax Regression instead.
        """
        scores = np.column_stack([
            self.classifiers[cls].predict_proba(X)
            for cls in self.classes_
        ])
        return scores

    def predict(self, X):
        """Predict the class with the highest score"""
        scores = self.predict_proba(X)
        return self.classes_[np.argmax(scores, axis=1)]

    def score(self, X, y):
        return np.mean(self.predict(X) == y)


# Test on Iris dataset (3 classes)
from sklearn.datasets import load_iris
iris = load_iris()
X_iris, y_iris = iris.data, iris.target

X_train_i, X_test_i, y_train_i, y_test_i = train_test_split(
    X_iris, y_iris, test_size=0.2, random_state=42
)

scaler_i = StandardScaler()
X_train_is = scaler_i.fit_transform(X_train_i)
X_test_is  = scaler_i.transform(X_test_i)

ovr_model = LogisticRegressionOvR(learning_rate=0.3, n_iterations=300)
ovr_model.fit(X_train_is, y_train_i)
print(f"OvR Logistic Regression Accuracy on Iris: "
      f"{ovr_model.score(X_test_is, y_test_i):.4f}")
```

### Softmax Regression (Multinomial Logistic Regression)

The principled multiclass extension. Computes a probability distribution over all K classes simultaneously.

```py
def softmax(Z):
    """
    Softmax function: converts K raw scores to a probability distribution.

    Z: (m, K) matrix of raw scores (logits)
    Returns: (m, K) matrix where each row sums to 1

    Numerically stable implementation subtracts max to prevent overflow.
    """
    # Subtract max for numerical stability
    Z_shifted = Z - Z.max(axis=1, keepdims=True)
    exp_Z = np.exp(Z_shifted)
    return exp_Z / exp_Z.sum(axis=1, keepdims=True)


class SoftmaxRegression:
    """
    Multinomial Logistic Regression using Softmax.
    Trains a single model for all K classes simultaneously.
    Uses categorical cross-entropy loss.
    """

    def __init__(self, learning_rate=0.1, n_iterations=500, lambda_=0.01):
        self.learning_rate = learning_rate
        self.n_iterations  = n_iterations
        self.lambda_       = lambda_
        self.W = None      # (n, K) weight matrix
        self.b = None      # (K,) bias vector
        self.loss_history  = []
        self.classes_      = None

    def _one_hot_encode(self, y, K):
        """Convert integer labels to one-hot encoded matrix"""
        m = len(y)
        Y = np.zeros((m, K))
        Y[np.arange(m), y] = 1
        return Y

    def fit(self, X, y):
        m, n = X.shape
        self.classes_ = np.unique(y)
        K = len(self.classes_)

        # Map labels to 0..K-1 if needed
        label_map = {cls: i for i, cls in enumerate(self.classes_)}
        y_mapped = np.array([label_map[label] for label in y])

        # Initialize weights (small random values better than zeros for multiclass)
        np.random.seed(42)
        self.W = np.random.randn(n, K) * 0.01
        self.b = np.zeros(K)

        # One-hot encode targets
        Y_onehot = self._one_hot_encode(y_mapped, K)   # (m, K)

        for iteration in range(self.n_iterations):
            # ── Forward Pass ──────────────────────────────────
            Z = X @ self.W + self.b          # (m, K) raw scores (logits)
            P = softmax(Z)                   # (m, K) probabilities

            # ── Categorical Cross-Entropy Loss ─────────────────
            # J = -(1/m) Σᵢ Σₖ yᵢₖ log(pᵢₖ)
            loss = -(1/m) * np.sum(Y_onehot * np.log(P + 1e-15))
            # L2 regularization
            loss += (self.lambda_ / (2 * m)) * np.sum(self.W ** 2)
            self.loss_history.append(loss)

            # ── Backward Pass ──────────────────────────────────
            # Gradient: ∂J/∂Z = (P - Y) / m  (elegant result)
            dZ = (P - Y_onehot) / m   # (m, K)
            dW = X.T @ dZ              # (n, K)
            db = dZ.sum(axis=0)        # (K,)

            # L2 regularization gradient
            dW += (self.lambda_ / m) * self.W

            # ── Weight Update ──────────────────────────────────
            self.W -= self.learning_rate * dW
            self.b -= self.learning_rate * db

            if iteration % 100 == 0:
                acc = self.score(X, y)
                print(f"Iter {iteration:4d} | Loss: {loss:.6f} | "
                      f"Accuracy: {acc:.4f}")

        return self

    def predict_proba(self, X):
        Z = X @ self.W + self.b
        return softmax(Z)

    def predict(self, X):
        proba = self.predict_proba(X)
        indices = np.argmax(proba, axis=1)
        return self.classes_[indices]

    def score(self, X, y):
        return np.mean(self.predict(X) == y)


print("\n" + "="*50)
print("Softmax Regression on Iris (3 classes)")
print("="*50)
softmax_model = SoftmaxRegression(learning_rate=0.5, n_iterations=500)
softmax_model.fit(X_train_is, y_train_i)
print(f"\nTest Accuracy: {softmax_model.score(X_test_is, y_test_i):.4f}")

# Per-class probabilities
sample = X_test_is[0:1]
probs  = softmax_model.predict_proba(sample)[0]
print(f"\nProbabilities for first test sample:")
for cls_name, prob in zip(iris.target_names, probs):
    bar = "█" * int(prob * 30)
    print(f"  {cls_name:<15}: {prob:.4f}  {bar}")
print(f"  Predicted class: {iris.target_names[softmax_model.predict(sample)[0]]}")
print(f"  True class:      {iris.target_names[y_test_i[0]]}")
```

### Scikit-learn Implementation

```py
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.model_selection import cross_val_score, GridSearchCV
from sklearn.preprocessing import StandardScaler
import warnings
warnings.filterwarnings("ignore")

# ─────────────────────────────────────────────
# 1. Binary Classification Pipeline
# ─────────────────────────────────────────────
binary_pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("model",  LogisticRegression(
        penalty="l2",          # Regularization: 'l1', 'l2', 'elasticnet', None
        C=1.0,                 # Inverse of regularization strength (smaller = stronger)
        solver="lbfgs",        # Optimizer: 'lbfgs' (default), 'saga', 'liblinear'
        max_iter=1000,         # Max iterations for solver convergence
        random_state=42
    ))
])

binary_pipeline.fit(X_train, y_train)
print("Binary Logistic Regression (Scikit-learn):")
print(f"  Train Accuracy: {binary_pipeline.score(X_train, y_train):.4f}")
print(f"  Test  Accuracy: {binary_pipeline.score(X_test,  y_test):.4f}")

# ─────────────────────────────────────────────
# 2. Multiclass Classification Pipeline
# ─────────────────────────────────────────────
multi_pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("model",  LogisticRegression(
        multi_class="multinomial",   # Softmax regression
        solver="lbfgs",
        C=1.0,
        max_iter=1000,
        random_state=42
    ))
])

multi_pipeline.fit(X_train_is, y_train_i)
print(f"\nMulticlass Logistic Regression (Scikit-learn):")
print(f"  Train Accuracy: {multi_pipeline.score(X_train_is, y_train_i):.4f}")
print(f"  Test  Accuracy: {multi_pipeline.score(X_test_is,  y_test_i):.4f}")

# ─────────────────────────────────────────────
# 3. Hyperparameter Tuning with GridSearchCV
# ─────────────────────────────────────────────
param_grid = {
    "model__C":       [0.01, 0.1, 1.0, 10.0, 100.0],
    "model__penalty": ["l1", "l2"],
    "model__solver":  ["liblinear"]  # liblinear supports both l1 and l2
}

grid_search = GridSearchCV(
    Pipeline([
        ("scaler", StandardScaler()),
        ("model",  LogisticRegression(max_iter=1000, random_state=42))
    ]),
    param_grid=param_grid,
    cv=5,
    scoring="roc_auc",
    n_jobs=-1,
    verbose=0
)

grid_search.fit(X_train, y_train)

print(f"\nGrid Search Best Parameters: {grid_search.best_params_}")
print(f"Grid Search Best CV AUC:    {grid_search.best_score_:.4f}")
print(f"Grid Search Test AUC:       "
      f"{roc_auc_score(y_test, grid_search.predict_proba(X_test)[:,1]):.4f}")

# ─────────────────────────────────────────────
# 4. Cross-Validation
# ─────────────────────────────────────────────
cv_scores = cross_val_score(
    binary_pipeline, X_data, y_data,
    cv=5, scoring="roc_auc"
)
print(f"\n5-Fold CV AUC: {cv_scores.round(4)}")
print(f"Mean: {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")

# ─────────────────────────────────────────────
# 5. Interpreting Coefficients
# ─────────────────────────────────────────────
model_sk = binary_pipeline.named_steps["model"]
feature_names_gen = [f"feature_{i}" for i in range(X_data.shape[1])]

print(f"\nCoefficients (effect on log-odds of class 1):")
for name, coef in sorted(zip(feature_names_gen, model_sk.coef_[0]),
                          key=lambda x: abs(x[1]), reverse=True):
    direction = "↑" if coef > 0 else "↓"
    odds_multiplier = np.exp(coef)
    print(f"  {direction} {name:<15}: coef={coef:>7.4f}  "
          f"odds×{odds_multiplier:.3f}")
```

### Real-World Use Cases

Domain          Problem                         Why Logistic Regression
------------------------------------------------------------------------
Finance         Credit default prediction       Interpretable, probabilities
                Fraud detection                 Fast scoring, calibrated
Healthcare      Disease diagnosis (binary)      Explainable to clinicians
                Patient readmission             Regulatory compliance
Marketing       Click-through rate (CTR)        Real-time scoring, scalable
                Churn prediction                Probability useful for ROI
Security        Spam email detection            Bag-of-words features
                Intrusion detection             Low latency needed
NLP             Sentiment analysis baseline     Fast, interpretable baseline
                Text classification             TF-IDF + logistic reg = strong
E-commerce      Purchase probability            Calibrated probs for pricing
                Review sentiment                Multiclass extension
HR              Candidate screening             Compliance needs interpretability

### Common Mistakes

### Using Accuracy on Imbalanced Data

```py
# Dataset: 95% class 0, 5% class 1
# A model that always predicts class 0 gets 95% accuracy
# But it has 0% recall for the minority class — completely useless

# Demonstration
y_imbalanced = np.array([0]*950 + [1]*50)
y_stupid     = np.zeros(1000, dtype=int)  # Always predict 0

stupid_accuracy = np.mean(y_stupid == y_imbalanced)
stupid_recall   = recall_score(y_imbalanced, y_stupid, zero_division=0)

print(f"Stupid model — always predicts 0:")
print(f"  Accuracy: {stupid_accuracy:.2%}  ← looks great!")
print(f"  Recall:   {stupid_recall:.2%}    ← completely useless")
print(f"\nFor imbalanced datasets: use AUC-ROC, AUC-PR, or F1 score")
print(f"Also consider: class_weight='balanced' in LogisticRegression")
```

### Not Scaling Features

# Logistic regression with gradient descent requires scaled features
# Without scaling:
# - Features with large scale dominate the gradient
# - Convergence is slow and may fail
# - Regularization affects features disproportionately

# WRONG
model_unscaled = LogisticRegression(max_iter=100)
model_unscaled.fit(X_train, y_train)  # May not converge

# CORRECT
pipe_scaled = Pipeline([
    ("scaler", StandardScaler()),
    ("model",  LogisticRegression(max_iter=1000))
])
pipe_scaled.fit(X_train, y_train)

### Confusing C with Lambda

# In Scikit-learn: C = 1/λ
# C is the INVERSE of regularization strength
# Small C → strong regularization → simpler model
# Large C → weak regularization → can overfit

print("Regularization in Scikit-learn LogisticRegression:")
print("  C=0.001  → Very strong regularization (heavily penalizes large weights)")
print("  C=0.1    → Strong regularization")
print("  C=1.0    → Moderate (default)")
print("  C=100.0  → Weak regularization (approaches no regularization)")
print()
print("This is the OPPOSITE convention from Ridge(alpha=λ):")
print("  Ridge:    larger alpha   → stronger regularization")
print("  LogReg:   smaller C      → stronger regularization")

### Interview Questions

### Beginner Level

Why is logistic regression used for classification despite being called "regression"?

Logistic regression models the log-odds of the target class as a linear function of the input features. The sigmoid function maps this linear output to a probability in (0, 1). By thresholding the probability at 0.5 (or another chosen threshold), we produce discrete class predictions. It is called regression because internally it fits a regression to the log-odds, but its output is used for classification. The name is historical and admittedly confusing.

What happens if you use MSE loss for logistic regression instead of cross-entropy?

MSE applied to logistic regression creates a non-convex loss surface — the combination of the linear model and the sigmoid function produces a surface with multiple local minima. Gradient descent may converge to a suboptimal solution. Cross-entropy loss, derived from maximum likelihood estimation, is convex when combined with the sigmoid, guaranteeing that gradient descent finds the global optimum. Additionally, cross-entropy produces much larger gradients for confident wrong predictions, which speeds up learning in practice.

What is the difference between precision and recall? When would you prioritize each?

Precision is TP/(TP+FP) — of all predictions of class 1, how many are actually class 1. Recall is TP/(TP+FN) — of all actual class 1 samples, how many did the model catch. Prioritize precision when false positives are costly — spam detection (legitimate emails blocked), content moderation (legitimate content removed), medical treatment recommendation (wrong treatment given). Prioritize recall when false negatives are costly — cancer screening (missed tumors), fraud detection (missed fraud), safety systems (missed failures).

### Intermediate Level

Derive the gradient of binary cross-entropy loss with respect to the weights

Starting from J = -(1/m) Σ [y log σ(z) + (1-y) log(1-σ(z))] where z = Xw + b:

∂J/∂z = -y(1-σ(z)) + (1-y)σ(z) = σ(z) - y = ŷ - y

∂J/∂w = (1/m) Xᵀ(ŷ - y) using the chain rule ∂J/∂w = ∂J/∂z × ∂z/∂w

This result is mathematically elegant — the gradient has exactly the same form as linear regression, with the only difference being that ŷ = σ(Xw+b) instead of ŷ = Xw+b. The sigmoid's derivative cancels cleanly with the log in the cross-entropy, which is precisely why this loss function is paired with the sigmoid activation.

What is the difference between One-vs-Rest and Softmax for multiclass classification?

One-vs-Rest (OvR) trains K independent binary classifiers, each learning to separate one class from all others. During prediction, each classifier produces a confidence score and the class with the highest score wins. The scores are not calibrated probabilities because they come from K independent models not constrained to sum to 1. Softmax regression (multinomial) trains a single model with K sets of weights simultaneously, using a softmax output layer that produces a proper probability distribution (sums to 1 across classes) and categorical cross-entropy loss. Softmax is preferred when classes are mutually exclusive; OvR can be more effective when classes are not mutually exclusive or when training K binary classifiers in parallel is computationally advantageous.

How does regularization affect logistic regression coefficients and what does each type do?

L2 regularization (Ridge, default in Scikit-learn) adds λ||w||² to the loss, which penalizes large weights and shrinks all coefficients toward zero proportionally. All features remain in the model. L1 regularization (Lasso) adds λ||w||₁, which creates a loss surface with corners at axes — the gradient points toward zero for small weights and the optimizer pushes them to exactly zero. This produces sparse models with automatic feature selection. L1 is useful when you believe many features are irrelevant. L2 is better when all features contribute and multicollinearity is present. ElasticNet combines both.

### Advanced Level

Why is logistic regression considered a generalized linear model (GLM)?

Logistic regression belongs to the GLM family because it consists of three components: a linear predictor η = wᵀx, a link function that connects the linear predictor to the expected value of the response (the logit function log(p/(1-p)) = η), and a probability distribution for the response (Bernoulli for binary classification). The GLM framework unifies linear regression (Gaussian distribution, identity link), logistic regression (Bernoulli, logit link), Poisson regression (Poisson, log link), and others. Understanding GLMs helps you choose the right model for your target distribution — count data should use Poisson regression, not linear regression.

How is logistic regression connected to neural networks?

A logistic regression model is literally a single-layer neural network with one neuron. The weights are the neuron's parameters, the linear combination wᵀx+b is the pre-activation, and the sigmoid is the activation function. A deep neural network for binary classification stacks multiple layers of these computations — each layer learns a non-linear transformation of its inputs — and ends with a single sigmoid neuron for the final classification. The output layer of any binary classification neural network is a logistic regression applied to the learned features from the previous layers. The same cross-entropy loss and the same gradient descent algorithm are used to train both.

### Practical Exercises

Exercise 1: Implement logistic regression from scratch on the Breast Cancer Wisconsin dataset. Report accuracy, precision, recall, F1, and AUC-ROC. Tune the decision threshold to maximize F1 score.

Exercise 2: Demonstrate the precision-recall tradeoff. Train a logistic regression on an imbalanced dataset (use class_weight='balanced'). Plot the precision-recall curve and find the threshold that gives equal precision and recall.

Exercise 3: Compare L1 and L2 regularization on a dataset with 50 features (many redundant). Show how L1 drives coefficients to zero while L2 shrinks them. Count how many features each approach keeps active.

Exercise 4: Implement Softmax Regression from scratch on the digits dataset (10 classes). Include L2 regularization. Report per-class accuracy and confusion matrix.

Exercise 5: Build a complete spam detection pipeline: (1) create a synthetic email dataset with word count features, (2) train logistic regression, (3) interpret coefficients as word importance scores, (4) tune the threshold to achieve 99% precision.

### Mini Project: Credit Risk Scoring System

```py
# credit_risk_scorer.py
# Production-grade credit risk assessment using logistic regression

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.metrics import (classification_report, roc_auc_score,
                              average_precision_score, confusion_matrix,
                              precision_recall_curve)
import warnings
warnings.filterwarnings("ignore")


class CreditRiskScorer:
    """
    End-to-end credit risk scoring system.
    Predicts probability of loan default.
    Demonstrates logistic regression in a high-stakes production context.
    """

    FEATURE_NAMES = [
        "age", "income", "loan_amount", "loan_term",
        "credit_score", "debt_to_income", "num_credit_lines",
        "late_payments", "employment_years", "savings_ratio"
    ]

    def __init__(self, C=1.0, threshold=0.5):
        self.C         = C
        self.threshold = threshold
        self.pipeline  = None
        self.is_fitted = False

    def _build_pipeline(self):
        return Pipeline([
            ("scaler", StandardScaler()),
            ("model",  LogisticRegression(
                C=self.C,
                penalty="l2",
                solver="lbfgs",
                max_iter=2000,
                class_weight="balanced",   # Handle class imbalance
                random_state=42
            ))
        ])

    def fit(self, X, y):
        self.pipeline = self._build_pipeline()
        self.pipeline.fit(X, y)
        self.is_fitted = True
        return self

    def predict_proba(self, X):
        return self.pipeline.predict_proba(X)[:, 1]

    def predict(self, X):
        proba = self.predict_proba(X)
        return (proba >= self.threshold).astype(int)

    def score_applicant(self, features):
        """
        Score a single loan applicant.
        Returns risk score, probability, and recommendation.
        """
        X = np.array(features).reshape(1, -1)
        prob_default = self.predict_proba(X)[0]
        risk_score   = int((1 - prob_default) * 1000)   # Higher = safer

        if prob_default < 0.1:
            recommendation = "APPROVE — Low Risk"
            tier = "A"
        elif prob_default < 0.25:
            recommendation = "APPROVE with monitoring — Medium-Low Risk"
            tier = "B"
        elif prob_default < 0.5:
            recommendation = "REVIEW — Medium Risk"
            tier = "C"
        elif prob_default < 0.75:
            recommendation = "DECLINE — High Risk"
            tier = "D"
        else:
            recommendation = "DECLINE — Very High Risk"
            tier = "F"

        return {
            "probability_of_default": prob_default,
            "risk_score":             risk_score,
            "risk_tier":              tier,
            "recommendation":         recommendation
        }

    def find_optimal_threshold(self, X_val, y_val, metric="f1"):
        """
        Find the threshold that optimizes a given metric.
        Critical for credit scoring where false negatives (missed defaults)
        are more costly than false positives (declined good applicants).
        """
        proba = self.predict_proba(X_val)
        precisions, recalls, thresholds = precision_recall_curve(y_val, proba)
        f1_scores = 2 * precisions * recalls / (precisions + recalls + 1e-10)

        best_idx       = np.argmax(f1_scores[:-1])
        optimal_thresh = thresholds[best_idx]

        print(f"Optimal threshold: {optimal_thresh:.4f}")
        print(f"At this threshold:")
        print(f"  Precision: {precisions[best_idx]:.4f}")
        print(f"  Recall:    {recalls[best_idx]:.4f}")
        print(f"  F1:        {f1_scores[best_idx]:.4f}")

        return optimal_thresh

    def evaluate(self, X, y, split_name=""):
        proba = self.predict_proba(X)
        pred  = self.predict(X)

        auc_roc = roc_auc_score(y, proba)
        auc_pr  = average_precision_score(y, proba)
        cm      = confusion_matrix(y, pred)
        tn, fp, fn, tp = cm.ravel()

        print(f"\n{'='*50}")
        print(f"  Evaluation: {split_name}")
        print(f"{'='*50}")
        print(f"  AUC-ROC:          {auc_roc:.4f}")
        print(f"  AUC-PR:           {auc_pr:.4f}")
        print(f"  True Positives:   {tp}  (defaults correctly flagged)")
        print(f"  False Positives:  {fp}  (good customers wrongly declined)")
        print(f"  True Negatives:   {tn}  (good customers correctly approved)")
        print(f"  False Negatives:  {fn}  (defaults wrongly approved — costly!)")
        print(f"\n{classification_report(y, pred, target_names=['Good','Default'])}")

        return {"auc_roc": auc_roc, "auc_pr": auc_pr, "tp": tp,
                "fp": fp, "tn": tn, "fn": fn}

    def feature_importance_report(self):
        """Report feature importance as odds ratios"""
        model  = self.pipeline.named_steps["model"]
        coefs  = model.coef_[0]
        scaler = self.pipeline.named_steps["scaler"]

        # Unscale coefficients for interpretability
        # Coefficient in original units = coef / std
        original_coefs = coefs / scaler.scale_

        print("\n" + "="*60)
        print("  FEATURE IMPORTANCE (Odds Ratios)")
        print("="*60)
        print(f"{'Feature':<22} {'Coeff':>8} {'Odds Ratio':>12} {'Effect'}")
        print("-" * 60)

        importance = sorted(
            zip(self.FEATURE_NAMES, original_coefs),
            key=lambda x: abs(x[1]),
            reverse=True
        )

        for name, coef in importance:
            odds_ratio = np.exp(coef)
            if coef > 0:
                effect = f"↑ default risk by {(odds_ratio-1)*100:.1f}% per unit"
            else:
                effect = f"↓ default risk by {(1-odds_ratio)*100:.1f}% per unit"
            print(f"{name:<22} {coef:>8.4f} {odds_ratio:>12.4f}  {effect}")


def generate_credit_dataset(n=5000, default_rate=0.15, seed=42):
    """Generate synthetic credit risk dataset"""
    np.random.seed(seed)

    age              = np.random.normal(38, 12, n).clip(18, 75)
    income           = np.random.lognormal(10.5, 0.6, n).clip(20000, 500000)
    loan_amount      = np.random.lognormal(10, 0.8, n).clip(5000, 200000)
    loan_term        = np.random.choice([12, 24, 36, 48, 60, 84], n)
    credit_score     = np.random.normal(680, 80, n).clip(300, 850)
    debt_to_income   = np.random.uniform(0.1, 0.6, n)
    num_credit_lines = np.random.randint(1, 15, n).astype(float)
    late_payments    = np.random.poisson(0.5, n).clip(0, 10).astype(float)
    employment_years = np.random.exponential(5, n).clip(0, 40)
    savings_ratio    = np.random.beta(2, 5, n)

    X = np.column_stack([
        age, income, loan_amount, loan_term,
        credit_score, debt_to_income, num_credit_lines,
        late_payments, employment_years, savings_ratio
    ])

    # Simulate default probability based on known risk factors
    log_odds = (
        -3.0                              +
        -0.02 * (credit_score - 680)      +   # Lower score = higher risk
         0.5  * debt_to_income            +   # More debt = higher risk
         0.3  * late_payments             +   # Late payments = higher risk
        -0.3  * np.log(income / 50000)    +   # Higher income = lower risk
        -0.05 * employment_years          +   # Stable job = lower risk
         0.3  * np.log(loan_amount/50000) +   # Larger loan = higher risk
        -2.0  * savings_ratio                 # More savings = lower risk
    )
    default_prob = sigmoid(log_odds)
    y = (np.random.uniform(0, 1, n) < default_prob).astype(int)

    return X, y


def main():
    print("=" * 60)
    print("  CREDIT RISK SCORING SYSTEM")
    print("=" * 60)

    # Generate dataset
    X, y = generate_credit_dataset(n=5000, default_rate=0.15)
    print(f"\nDataset: {len(X)} loan applications")
    print(f"Defaults: {y.sum()} ({y.mean():.1%}) — imbalanced dataset")

    # Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, stratify=y, random_state=42
    )
    X_train, X_val, y_train, y_val = train_test_split(
        X_train, y_train, test_size=0.2, stratify=y_train, random_state=42
    )

    # Train
    scorer = CreditRiskScorer(C=1.0, threshold=0.5)
    scorer.fit(X_train, y_train)

    # Find optimal threshold on validation set
    print("\n--- Finding Optimal Decision Threshold ---")
    optimal_threshold = scorer.find_optimal_threshold(X_val, y_val)
    scorer.threshold = optimal_threshold

    # Evaluate
    scorer.evaluate(X_test, y_test, "Test Set")

    # Feature importance
    scorer.feature_importance_report()

    # Cross validation
    print("\n--- 5-Fold Stratified Cross Validation ---")
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    cv_auc = cross_val_score(
        scorer._build_pipeline(), X, y,
        cv=cv, scoring="roc_auc"
    )
    print(f"CV AUC-ROC: {cv_auc.round(4)}")
    print(f"Mean: {cv_auc.mean():.4f} ± {cv_auc.std():.4f}")

    # Score individual applicants
    print("\n--- Individual Applicant Scoring ---")
    applicants = [
        # age, income, loan_amount, term, credit_score,
        # dti, credit_lines, late_pmts, emp_years, savings_ratio
        [45, 95000,  25000, 36, 780, 0.15, 8, 0, 15, 0.35],
        [28, 32000,  50000, 60, 580, 0.52, 3, 4,  1, 0.02],
        [35, 65000,  15000, 24, 720, 0.28, 6, 1,  8, 0.20],
    ]
    applicant_types = ["Low risk",  "High risk", "Medium risk"]

    for label, features in zip(applicant_types, applicants):
        result = scorer.score_applicant(features)
        print(f"\n  {label} applicant:")
        print(f"    Risk Score:    {result['risk_score']}")
        print(f"    Tier:          {result['risk_tier']}")
        print(f"    P(default):    {result['probability_of_default']:.4f}")
        print(f"    Recommendation: {result['recommendation']}")


if __name__ == "__main__":
    main()
```

### Chapter Summary

- Linear regression fails for classification because it produces values outside [0, 1] and is sensitive to outliers near the decision boundary

- The sigmoid function σ(z) = 1/(1+e⁻ᶻ) maps any real number to (0,1), providing well-calibrated probabilities

- Logistic regression models log-odds as a linear function of features: log(p/(1-p)) = wᵀx, equivalent to P(y=1|x) = σ(wᵀx)

- Binary Cross-Entropy loss is derived from Maximum Likelihood Estimation and is convex, guaranteeing gradient descent finds the global optimum

- The gradient of cross-entropy loss has the same elegant form as linear regression: ∂J/∂w = (1/m) Xᵀ(ŷ - y)

- The decision boundary is always linear in the feature space — for curved boundaries use polynomial features or other models

- One-vs-Rest trains K independent binary classifiers; Softmax regression trains a single model producing calibrated probability distributions over K classes

- Accuracy is misleading for imbalanced classification — always report precision, recall, F1, AUC-ROC, and AUC-PR

- The classification threshold (default 0.5) controls the precision-recall tradeoff — tune it based on the relative cost of false positives vs false negatives

- Logistic regression is the output layer of any binary classification neural network — mastering it means mastering the fundamental building block of deep learning

### Cheat Sheet

# Scikit-learn Logistic Regression
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("model",  LogisticRegression(
        C=1.0,            # Inverse regularization (small=strong)
        penalty="l2",     # 'l1', 'l2', 'elasticnet', None
        solver="lbfgs",   # 'lbfgs', 'saga', 'liblinear'
        class_weight="balanced",  # Handle imbalance
        max_iter=1000
    ))
])
pipe.fit(X_train, y_train)
y_pred       = pipe.predict(X_test)
y_pred_proba = pipe.predict_proba(X_test)[:, 1]

# Key formulas
sigmoid    = lambda z: 1 / (1 + np.exp(-z))
prediction = sigmoid(X @ w + b)
loss       = -(1/m) * sum(y * log(p) + (1-y) * log(1-p))
gradient_w = (1/m) * X.T @ (y_pred - y_true)

# Metrics
from sklearn.metrics import (accuracy_score, precision_score,
    recall_score, f1_score, roc_auc_score, average_precision_score)

accuracy  = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred)
recall    = recall_score(y_test, y_pred)
f1        = f1_score(y_test, y_pred)
auc_roc   = roc_auc_score(y_test, y_pred_proba)
auc_pr    = average_precision_score(y_test, y_pred_proba)

# Tune threshold (not always 0.5)
threshold    = 0.3
y_pred_tuned = (y_pred_proba >= threshold).astype(int)

# Multiclass
LogisticRegression(multi_class="multinomial", solver="lbfgs")

# Confusion matrix components
tn, fp, fn, tp = confusion_matrix(y_test, y_pred).ravel()
precision = tp / (tp + fp)
recall    = tp / (tp + fn)
f1        = 2 * precision * recall / (precision + recall)

### Revision Notes

- Logistic regression → output is P(y=1|x) ∈ (0,1) via sigmoid — NOT a class label directly

- Sigmoid: σ(0)=0.5, σ(+∞)=1, σ(-∞)=0, derivative = σ(z)(1-σ(z))

- Loss: Binary Cross-Entropy from MLE — convex, penalizes confident wrong predictions exponentially

- Gradient has same form as linear regression: (1/m) Xᵀ(ŷ-y) — elegant result from chain rule

- Decision boundary: wᵀx + b = 0 — always linear in feature space

- Regularization: C=1/λ in Scikit-learn — OPPOSITE of Ridge where α=λ

- OvR vs Softmax: OvR = K independent models, Softmax = one model, calibrated distribution

- Threshold default 0.5 but should be tuned: low threshold → high recall, high threshold → high precision

- Imbalanced data: use class_weight='balanced', report AUC-PR not just accuracy

- Neural network connection: logistic regression IS a one-neuron network with sigmoid activation

### Further Reading

- An Introduction to Statistical Learning (ISLR) — Chapter 4: Classification: logistic regression, LDA, and multiclass methods

- The Elements of Statistical Learning — Chapter 4.4: Logistic Regression

- Scikit-learn Logistic Regression docs: https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression

- Stanford CS229 Lecture Notes — Generalized Linear Models: the GLM framework unifying logistic and linear regression

- Google ML Crash Course — Classification: https://developers.google.com/machine-learning/crash-course/classification

### Assignment

Build a complete Medical Diagnosis System for predicting diabetes risk.

Dataset: Use the Pima Indians Diabetes dataset from Scikit-learn's datasets or generate a synthetic equivalent with features: glucose level, BMI, age, blood pressure, insulin level, skin thickness, diabetes pedigree function, and number of pregnancies.

Requirements:

- Perform EDA — identify which features have the strongest individual correlation with the diabetes label. Report class imbalance.

- Preprocess carefully — the dataset has biologically impossible zeros (e.g. glucose=0) that are actually missing values. Replace zeros in glucose, blood pressure, BMI, insulin, and skin thickness with the column median. Document this choice.

- Train three models: logistic regression with L1, logistic regression with L2, and logistic regression with ElasticNet. Use GridSearchCV to tune the regularization strength for each.

- In medical diagnosis, missing a diabetic patient (false negative) is more dangerous than a false positive. Find the threshold for each model that achieves at least 90% recall on the test set, and report the corresponding precision.

- Produce a full model card: dataset description, model architecture, training procedure, evaluation metrics on test set, known limitations, and a recommendation for whether this model is suitable for clinical screening use.

Checkpoint

Current position: Part 7 → Chapter 40 Complete

Next: Part 7 → Chapter 41: K-Nearest Neighbors (KNN)

Type Continue to proceed to Chapter 41.

