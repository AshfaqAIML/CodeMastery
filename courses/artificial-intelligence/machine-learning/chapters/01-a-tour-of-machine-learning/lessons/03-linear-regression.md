---
lesson_id: MACHINE-LEARNING-CH01-L03
title: "Linear Regression"
chapter_id: MACHINE-LEARNING-CH01
course_id: MACHINE-LEARNING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 3
tags: "regression,linear,mse,gradient-descent,ridge,lasso"
original_slug: "linear-regression"
---

**Summary.** Fitting a line to data — the foundation of ML.
**Prerequisites.** None recorded.

---

# Linear Regression

Linear regression fits a straight line (or hyperplane) that best predicts a continuous output from input features.

## The Model

```
y = w1*x1 + w2*x2 + ... + wn*xn + b
```

- `xi` are features, `wi` are weights, `b` is the bias.
- The model predicts `y` as a linear combination of features.

## Loss Function: Mean Squared Error

```
MSE = (1/n) * Σ (y_true - y_pred)²
```

Training minimises MSE by adjusting weights — typically via **gradient descent**.

## Training with scikit-learn

```python
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = LinearRegression()
model.fit(X_train, y_train)
print("R²:", model.score(X_test, y_test))
```

## Assumptions

1. **Linearity** — relationship is linear.
2. **Independence** — observations are independent.
3. **Homoscedasticity** — constant variance of errors.
4. **Normality** — residuals are roughly normal.

If these break, transform features (log, polynomial) or use a different model.

## Regularisation

- **Ridge (L2)** — shrinks weights toward zero; reduces variance.
- **Lasso (L1)** — drives some weights to exactly zero; performs feature selection.

## Key Takeaways

- Linear regression is the simplest supervised model — a great baseline.
- MSE measures average squared error; gradient descent minimises it.
- Ridge/Lasso regularise to prevent overfitting.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
