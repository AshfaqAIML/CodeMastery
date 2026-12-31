---
lesson_id: MACHINE-LEARNING-EXP06-L04
title: "What a Model Learns"
chapter_id: MACHINE-LEARNING-EXP06
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 4
tags: "model,parameters,hyperparameters,fit,predict,inference"
---

# What a Model Learns

## Why this matters

When someone says “the model learned from the data”, what exactly changed? Did the computer memorise every row? Did it discover a mathematical rule? Did a person write the rule by hand?

Different algorithms learn in different ways, but they share a useful structure: a model family defines possible relationships, a fitting procedure estimates values from training examples, and the fitted model can then produce predictions.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a model as a function that maps inputs to outputs.
- Distinguish a model family from one fitted model.
- Define model parameters and hyperparameters.
- Explain the difference between fitting and predicting.
- Describe the basic estimator workflow used by scikit-learn.
- Identify which parts of a model workflow use training data.

## A model maps inputs to outputs

A supervised model receives an input representation and produces an output. We can write this idea abstractly as:

`ŷ = f(X; θ)`

Where:

- `X` represents the input features.
- `f` represents the model's chosen form or family.
- `θ` represents values learned from the training examples.
- `ŷ` represents the model's prediction.

The symbol `ŷ` is read as “y hat”. It means a predicted value or predicted label, not the known answer.

A model is not the data itself. It is the fitted predictive relationship that can be applied to new input examples.

![A fitted model receives permitted features and returns predictions; the true target is not supplied at prediction time.](./04-model-input-to-output.svg)

## Model family and fitted model

A **model family** describes the kind of relationship the learning method is allowed to represent. Different families make different assumptions and have different strengths.

A fitted model is one particular member of that family, with its learned parameter values.

For example, a linear model family may represent predictions using a weighted combination of input features. Fitting selects particular coefficient values for the supplied training data. The family is the general form; the coefficients identify one fitted model.

This lesson does not teach the internal details of any specific algorithm. The existing linear-regression lesson is an example of one model family studied in detail.

## Parameters are learned; hyperparameters configure learning

A **parameter** is a value the fitting procedure estimates from the training data.

Examples may include:

- A coefficient in a linear model.
- A split value or leaf prediction in a decision tree.
- A weight in a neural network.
- A stored set of training examples in a nearest-neighbour method.

A **hyperparameter** is a configuration choice made outside the ordinary parameter-fitting process. It controls how a model is structured or how its learning procedure behaves.

Examples include:

- The number of neighbours `k` in a k-nearest-neighbour model.
- The maximum depth allowed for a decision tree.
- The regularisation strength selected for a model.
- The number of hidden units in a neural network.

The distinction is important: a parameter is normally estimated by fitting, while a hyperparameter is chosen by the developer using domain knowledge and validation.

| Concept | Parameters | Hyperparameters |
|---|---|---|
| Who chooses the value? | Fitting procedure | Developer or search procedure |
| Learned from each training fit? | Yes | Usually no |
| Example | Coefficients | Tree maximum depth |
| Can change when training data changes? | Yes | It may, if retuned |

![Parameters are learned during fitting; hyperparameters are settings that configure the model or learning procedure.](./04-parameters-vs-hyperparameters.svg)

## Fitting and prediction are separate operations

**Fitting** uses the training examples to estimate the model's learned state. In a typical supervised workflow, fitting needs both the training features and their target values.

**Prediction** uses the fitted model to produce outputs from new features. The correct target value is not supplied as an input to prediction; it is used later if the outcome becomes available and the prediction needs evaluation.

The broad sequence is:

1. Choose a model family and configuration.
2. Supply training features and their known targets.
3. Fit the model.
4. Supply new feature rows to the fitted model.
5. Receive predictions.
6. Compare predictions with known outcomes when those outcomes are available.

## A small scikit-learn example

The following example uses a familiar estimator only to demonstrate the interface. The mathematics of linear regression was already taught in Chapter 3; it is not repeated here.

~~~python
import numpy as np
from sklearn.linear_model import LinearRegression

# One feature: study hours. One target: practice score.
X_train = np.array([[1], [2], [3], [4], [5]], dtype=float)
y_train = np.array([42, 48, 57, 63, 71], dtype=float)

# Create one model object from a model family.
model = LinearRegression()

# Fit learns the model parameters from training examples.
model.fit(X_train, y_train)

# Prediction uses feature values, not the known target.
new_examples = np.array([[2.5], [6.0]], dtype=float)
predictions = model.predict(new_examples)

print("Learned coefficient:", model.coef_[0])
print("Learned intercept:", model.intercept_)
print("Predictions:", predictions)
~~~

The important ideas are the inputs to `fit`, the inputs to `predict` and the fact that predictions can be made for feature rows that were not part of the fitting call.

## The fitted state depends on the training examples

If you fit the same model family on a different training sample, the learned parameters may change. This is expected: the model is estimating a relationship from the evidence it receives.

The fitted state may also depend on:

- Data preprocessing.
- The selected model configuration.
- Random initialisation or sampling, when used by the algorithm.
- The software implementation and numerical settings.
- The order or grouping of examples for methods that depend on them.

Reproducible experiments record the training data version, model settings, software versions and random seeds where relevant.

## Prediction-time inputs must match training-time meaning

Suppose a model was fitted using distance in kilometres. At prediction time, a service sends distance in metres without conversion. The column name may be unchanged, but the input meaning has changed by a factor of one thousand.

Likewise, a category column may use “North” and “South” during training but “N” and “S” during prediction. A model cannot safely interpret a changed representation unless the transformation handles it.

The input contract should state the column names, data types, units, allowed categories and any transformations expected before prediction. Chapter 5 introduces feature contracts and the existing Chapter 8 preprocessing-pipeline lesson shows how to reproduce transformations around a model.

## Common misunderstandings

- **“The algorithm is the model.”** The algorithm is the method used to fit; the fitted model is the learned state used for prediction.
- **“All model values are learned.”** Some settings are hyperparameters chosen during development.
- **“Fitting and predicting are the same.”** Fitting estimates learned state; prediction applies that state to new inputs.
- **“A prediction is the answer.”** A prediction is an estimate. The known target is needed to assess how close it was.
- **“More parameters means a better model.”** Complexity can help or harm; validation is needed to judge usefulness.

## Practice activity — label the workflow

A program creates a decision-tree classifier with a maximum depth setting of 4, fits it on training features and labels, then predicts labels for new examples.

Identify:

- Model family.
- Hyperparameter.
- Parameters or learned structure.
- Fitting call.
- Prediction call.
- What information is not available to the model during prediction.

**Answer guidance:** The tree-based classifier is the model family. Maximum depth is a hyperparameter. The fitted tree structure is learned from training data. `fit(X_train, y_train)` performs fitting. `predict(X_new)` generates predictions. The true labels for the new examples are not supplied to the prediction call.

![A fitted model maps permitted features to predictions.](./04-model-input-to-output.svg)

![Parameters are estimated during fitting while hyperparameters configure the learning process.](./04-parameters-vs-hyperparameters.svg)

## Knowledge check

1. What does a model do with its input features?
2. How does a model family differ from a fitted model?
3. What is a parameter?
4. What is a hyperparameter?
5. Why should the target not be included in the prediction input?

## Summary

A model is a fitted relationship that maps inputs to outputs. The model family constrains the relationships that may be represented, fitting estimates parameters from labelled training examples, and prediction applies the fitted state to new feature rows. Hyperparameters configure the process and are selected during development.

## Glossary

- **Model family:** a general form or class of predictive relationships.
- **Fitted model:** a model family with parameter values learned from training data.
- **Parameter:** a value estimated as part of model fitting.
- **Hyperparameter:** a configuration value selected outside the ordinary fitting of model parameters.
- **Fitting:** estimating the model's learned state from training examples.
- **Prediction / inference:** applying a fitted model to input features to produce an output.
- **Estimator:** in scikit-learn, an object that follows a standard fit/predict or related interface.

## Further reading

- scikit-learn — Estimator API: https://scikit-learn.org/stable/developers/develop.html
- scikit-learn — Supervised learning: https://scikit-learn.org/stable/supervised_learning.html
