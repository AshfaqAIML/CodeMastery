---
lesson_id: MACHINE-LEARNING-EXP07-L01
title: "Polynomial Regression in Practice"
chapter_id: MACHINE-LEARNING-EXP07
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 1
tags: "polynomial-regression,feature-expansion,interactions,model-complexity"
---

# Polynomial Regression in Practice

## Why this matters

A straight line is a useful starting point, but real relationships are not always straight. Electricity use may rise sharply during very hot weather. A machine's wear rate may accelerate after a certain operating temperature. A linear model may miss these curves even when the input feature contains useful information.

Polynomial regression allows a linear model to use curved combinations of its input features. The key is that the model remains linear in the coefficients even though the input features have been transformed.

The earlier Chapter 3 lesson *Seeing Underfit and Overfit* introduced polynomial degree as an example of model complexity. This lesson goes further: it explains the feature expansion, interactions, practical code structure, feature growth, extrapolation and validation decisions.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain how polynomial feature expansion represents curved patterns.
- Distinguish a polynomial transformation of inputs from a nonlinear model family.
- Describe the role of degree and interaction terms.
- Recognise how quickly the number of expanded features can grow.
- Build polynomial regression without fitting transformations on evaluation data.
- Explain why high-degree polynomial models can behave dangerously outside the training range.

## A curve from transformed features

A simple linear model with one input has the form:

`ŷ = b₀ + b₁x`

A degree-two polynomial model can include the squared input:

`ŷ = b₀ + b₁x + b₂x²`

A degree-three model can also include a cubic term:

`ŷ = b₀ + b₁x + b₂x² + b₃x³`

The learner is still estimating coefficients that multiply input columns. The difference is that the input table now contains additional columns such as x² and x³. The line-fitting algorithm can combine these transformed columns to create a curve in the original input space.

![Polynomial regression expands one input into powers that a linear model combines to form a curve.](./01-polynomial-feature-expansion.svg)

This is why polynomial regression can be implemented with a feature transformer followed by an ordinary linear regression estimator.

## Degree controls flexibility

The **degree** is the largest power included in the polynomial expansion.

- Degree 1 contains the original feature and represents a straight-line relationship.
- Degree 2 adds squared terms and can represent simple curvature.
- Degree 3 adds cubic terms and allows more shape changes.
- Higher degrees create even more flexible curves, but can become unstable and sensitive to noise.

Higher degree does not automatically mean a better model. It gives the model more possible shapes. Validation data is needed to check whether those shapes describe a pattern that generalises.

## Interactions between features

A relationship may depend on two features together. For example, the effect of outside temperature on energy usage may differ depending on building size.

A degree-two expansion of two features can include:

- x₁²
- x₂²
- x₁x₂

The product x₁x₂ is an **interaction feature**. It allows the model to represent a contribution that depends on both inputs.

Polynomial expansions may generate interactions automatically depending on their configuration. If only powers are needed, use `interaction_only=False` but choose the degree carefully; if only pairwise interactions are wanted, configure the transformer explicitly. Inspect the generated feature names rather than assuming which columns exist.

![Two input variables can produce squared terms and an interaction term during polynomial feature expansion.](./01-polynomial-interactions.svg)

## The feature-count problem

Feature expansion can increase the number of columns rapidly. With many original inputs and a high degree, the transformed dataset may become much wider than the original.

A wide feature set can:

- Increase memory and training time.
- Make coefficients harder to interpret.
- Increase the risk of fitting accidental patterns.
- Create highly correlated columns such as x and x² over a limited range.
- Make regularisation more important.

Use feature expansion when the problem has a reason to expect curved relationships or interactions. Do not automatically expand every available column to a high degree.

## A complete example with a curved relationship

This teaching example generates a curved pattern with noise. A degree-one model and a degree-two model are fitted using a pipeline. The data is split before model fitting so each learned transformation is restricted to the training partition.

Install the packages if required:

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

~~~python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

rng = np.random.default_rng(42)

X = np.linspace(-3, 3, 180).reshape(-1, 1)
y = 2.0 + 1.3 * X.ravel() + 1.1 * (X.ravel() ** 2)
y += rng.normal(0, 1.8, size=len(y))

X_train, X_valid, y_train, y_valid = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42
)

models = {
    "degree 1": make_pipeline(
        PolynomialFeatures(degree=1, include_bias=False),
        StandardScaler(),
        LinearRegression()
    ),
    "degree 2": make_pipeline(
        PolynomialFeatures(degree=2, include_bias=False),
        StandardScaler(),
        LinearRegression()
    ),
}

for name, model in models.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_valid)
    print(name, "validation MAE:", round(
        mean_absolute_error(y_valid, predictions), 3
    ))

# The plot is only for visual inspection of fitted shape.
X_grid = np.linspace(-3.5, 3.5, 250).reshape(-1, 1)

plt.scatter(X_train[:, 0], y_train, alpha=0.45, label="Training examples")
for name, model in models.items():
    plt.plot(X_grid[:, 0], model.predict(X_grid), label=name)

plt.xlabel("Input feature")
plt.ylabel("Numerical target")
plt.title("Polynomial regression: degree 1 versus degree 2")
plt.legend()
plt.tight_layout()
plt.show()
~~~

The example intentionally uses a simple one-feature curve so the effect of the squared term is visible. It is not a claim that degree two is the best choice for every real dataset.

## Why the pipeline matters

The polynomial transformer is part of the model workflow. In cross-validation, it should be fitted within each training fold rather than on the entire dataset before the folds are created.

The example fits each pipeline on the training partition and uses it to transform validation inputs through `predict`. In a larger search, place the complete pipeline inside cross-validation so that each fold learns its own preprocessing and feature expansion.

The existing Chapter 8 *Preprocessing Pipelines* lesson explains this orchestration in more detail.

## Scaling and regularisation

Polynomial columns can have very different numeric ranges. For example, if x ranges from 0 to 100, x² ranges from 0 to 10,000. Scaling transformed columns can make optimisation more stable and makes regularised penalties less dependent on arbitrary feature units.

For ordinary least squares without a coefficient penalty, scaling does not usually change the predictions when the transformed design matrix is otherwise equivalent and the model is solved correctly. For regularised regression, feature scale matters because coefficient penalties operate on coefficient magnitude.

The next lesson explores Ridge, Lasso and Elastic Net, which can help control complex coefficient sets.

## Extrapolation deserves special caution

A polynomial can follow a curve within the training range but behave wildly outside it. A high-degree polynomial may turn sharply upward or downward beyond the observed values.

Do not assume that a smooth fitted line remains realistic beyond the data that supported it. Mark the training range, identify where predictions are being used, and investigate whether physical or business constraints should limit the output.

![A flexible polynomial may fit training observations while producing unstable predictions beyond the observed feature range.](./01-polynomial-extrapolation-risk.svg)

## Practical exercise

Use the same synthetic relationship and compare degrees 1, 2, 3 and 5. Record training and validation MAE. Plot each fitted curve. Explain:

- Which degree appears too simple?
- Which degree improves validation performance?
- Does the highest degree produce a reasonable curve beyond the training range?
- Would you try regularisation before increasing the degree further?

**Answer guidance:** The exact selected degree depends on the random sample and noise. Choose based on validation results and visual plausibility, not on training error alone. Higher degree is not automatically the correct choice.

![Polynomial feature expansion adds powers of the input before fitting a linear estimator.](./01-polynomial-feature-expansion.svg)

![Two input features can produce squared terms and an interaction term.](./01-polynomial-interactions.svg)

## Knowledge check

1. Why can a linear regression estimator produce a curved relationship after polynomial feature expansion?
2. What does polynomial degree control?
3. What is an interaction feature?
4. Why can feature count grow quickly as degree and input count increase?
5. Why should polynomial expansion be fitted inside the training workflow?
6. Why are high-degree predictions outside the training range risky?

## Summary

Polynomial regression expands the input representation with powers and sometimes interactions, then fits a linear model to the expanded columns. Degree controls flexibility, but feature growth can increase instability and overfitting. Use validation, inspect generated terms, keep transformations within the training boundary and avoid trusting extrapolation without evidence.

## Glossary

- **Polynomial feature:** a power of an input feature, such as x² or x³.
- **Polynomial degree:** the maximum power included in an expansion.
- **Interaction:** a term that represents a combined effect of multiple inputs.
- **Feature expansion:** creating additional input columns from existing features.
- **Extrapolation:** predicting beyond the range represented by training examples.

## Further reading

- scikit-learn — PolynomialFeatures: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.PolynomialFeatures.html
- scikit-learn — Polynomial regression with pipeline: https://scikit-learn.org/stable/modules/linear_model.html
