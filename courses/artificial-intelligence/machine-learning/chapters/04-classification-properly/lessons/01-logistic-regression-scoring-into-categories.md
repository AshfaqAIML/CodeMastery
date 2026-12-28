---
lesson_id: MACHINE-LEARNING-CH04-L01
title: "Logistic Regression: Scoring into Categories"
chapter_id: MACHINE-LEARNING-CH04
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 40
order: 1
tags: "classification,logistic-regression,probability,threshold,log-odds"
---

# Logistic Regression: Scoring into Categories

## Why this matters

A delivery company may want to know whether an order is likely to arrive late. A bank may need to flag a transaction for review. A school may want to identify learners who could benefit from extra support.

Each task asks the model to choose between categories, rather than estimate an amount such as a price or a number of minutes. This is called **classification**.

In the previous chapter, you used linear regression to predict numbers. Now you will learn a model that turns a weighted score into a probability and then into a category. Its name is **logistic regression**. Despite the word regression, it is a classification method.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between regression and classification.
- Describe how logistic regression combines features into a score.
- Explain how the logistic function converts a score into a value between zero and one.
- Interpret a predicted probability and a decision threshold.
- Calculate a simple logistic-regression probability using a supplied score.
- Train a logistic regression classifier and inspect probabilities with scikit-learn.
- Explain why a predicted probability is not automatically a guarantee or a calibrated risk.

## Prerequisites

Chapter 2 — Data: The Raw Material, and Chapter 3 — Your First Learning Algorithms. You should understand features, labels, a weighted linear score, train/validation/test splits and model evaluation.

## Regression or classification?

In regression, the target is a number that can take many values. Examples include a house price, a delivery duration or tomorrow's electricity demand.

In classification, the target is a category. Examples include:

- Late or on time.
- Spam or not spam.
- Customer leaves or stays.
- Product is defective or acceptable.

A **class** is one of the possible categories. A **binary classification** problem has two classes. We often call the category of interest the **positive class**, and the other category the **negative class**. Those words are labels for the task; positive does not necessarily mean good and negative does not necessarily mean bad.

For a late-delivery model, we might define:

- Positive class (1): the order is late.
- Negative class (0): the order is on time.

Choose the positive class deliberately. Precision and recall, which you will meet later in this chapter, are calculated relative to it.

## Start with a weighted score

Linear regression uses a weighted sum of features. Logistic regression begins with a similar idea.

Imagine that a delivery team wants to estimate whether an order will arrive late. A simplified score might be:

\[
z = -2 + 0.8x
\]

Here:

- \(x\) is the number of support calls.
- \(-2\) is the starting score, also called the intercept.
- \(0.8\) is the coefficient for each additional support call.
- \(z\) is the weighted score.

If an order has three support calls:

\[
z = -2 + (0.8 \times 3) = 0.4
\]

A larger score indicates that the model is leaning more toward the positive class. But the score can be any real number: it may be negative, zero or positive. It is not yet a probability.

## Turn the score into a probability

A probability must be between zero and one. Logistic regression uses a smooth S-shaped function called the **logistic function**, also known as the sigmoid function:

\[
p = \frac{1}{1 + e^{-z}}
\]

The letter e is a mathematical constant, approximately 2.718. You do not need to memorise its value. The important behaviour is:

- A very negative score produces a probability near zero.
- A score of zero produces a probability of 0.5.
- A very positive score produces a probability near one.

![A weighted score is passed through the logistic function to become a probability, then a threshold turns it into a class decision.](./01-logistic-score-to-class.svg)

For our order with three support calls, z = 0.4:

\[
p = \frac{1}{1 + e^{-0.4}} \approx 0.599
\]

The model's estimated probability of being late is about 0.599, or 59.9 percent.

That is not a statement that the order is definitely late. It is a model estimate based on the information and patterns available during training.

### A few score examples

Using the same illustrative equation z = -2 + 0.8x:

| Support calls (x) | Score (z) | Approximate probability |
|---:|---:|---:|
| 0 | -2.0 | 0.119 |
| 1 | -1.2 | 0.231 |
| 2 | -0.4 | 0.401 |
| 3 | 0.4 | 0.599 |
| 4 | 1.2 | 0.769 |

The coefficients in this table are supplied for teaching. A real model learns its coefficients from training examples with known labels; a person should not choose them simply because the table looks sensible.

## From probability to a category: the threshold

A model can return probabilities, but a business process often needs a concrete decision. For example, a delivery manager may need to decide which orders to review first.

A **decision threshold** is the probability cut-off used to convert a score into a predicted class.

A common starting threshold for binary classification is 0.5:

- If the estimated probability is at least 0.5, predict the positive class.
- If the estimated probability is below 0.5, predict the negative class.

With a threshold of 0.5, the 0.599 probability in our example becomes a prediction of Late.

The threshold is a decision rule, not a law of nature. A team may choose a lower or higher threshold depending on the cost of different errors. Chapter 4, Lesson 3 will explore that trade-off.

### Threshold example

Suppose three orders receive these estimated probabilities:

| Order | Probability of being late | Decision at threshold 0.5 |
|---|---:|---|
| A | 0.20 | On time |
| B | 0.51 | Late |
| C | 0.91 | Late |

Order B is only slightly above the threshold. A different threshold could change its predicted class even though the probability estimate remains 0.51.

The model's probability and the business decision are two separate things:

1. The model estimates how likely an outcome is.
2. The decision rule determines what action to take with that estimate.

This distinction is important. A delivery team may review an order with a 30 percent risk if review is cheap and a late delivery is very costly. Another team may only review orders above 70 percent if human review is expensive.

## What does logistic regression learn?

In a real training process, the model receives:

- A feature table X.
- A known class label y for each training example.

It learns coefficients for the features and an intercept. The weighted score is passed through the logistic function to estimate the probability of the positive class.

For several features:

\[
z = b_0 + b_1x_1 + b_2x_2 + \cdots + b_mx_m
\]

Then:

\[
p = \frac{1}{1+e^{-z}}
\]

For a customer-retention example, the features might include months with the service, number of support contacts, and whether the customer uses an automatic payment method. The target could be whether the customer leaves during the next month.

The coefficients describe how the score changes with the inputs, while the sigmoid converts that score into a probability. The model is called linear because the score is a linear combination of the features; the probability itself is produced by the nonlinear logistic function.

## Why the name can be confusing

Logistic regression is used for classification, not for predicting an unrestricted numerical target. The word regression comes from the statistical method's history and the way it models the log-odds of a class probability.

For a beginner, remember the practical distinction:

- Linear regression commonly predicts a number.
- Logistic regression commonly predicts a class probability, which can be converted into a category using a threshold.

Do not choose between them based only on the names. Choose based on the kind of target you are trying to predict.

## Train a classifier with scikit-learn

The scikit-learn library provides LogisticRegression. This example creates a synthetic classification dataset, divides it into training and test examples, scales the numerical features, and fits a classifier.

A **synthetic dataset** is generated by code for practice rather than collected from real customers or deliveries. Its patterns are useful for learning the API, not for drawing real-world conclusions.

Install the packages if needed:

~~~bash
python -m pip install numpy scikit-learn
~~~

Run the complete example:

~~~python
import numpy as np

from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report

# Create a reproducible, artificial two-class dataset.
X, y = make_classification(
    n_samples=300,
    n_features=2,
    n_informative=2,
    n_redundant=0,
    n_clusters_per_class=1,
    class_sep=1.2,
    random_state=42,
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y,
)

# Scaling is fitted on training data by the pipeline.
model = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000, random_state=42),
)

model.fit(X_train, y_train)

# Each row has a probability for class 0 and class 1.
probabilities = model.predict_proba(X_test)
positive_probabilities = probabilities[:, 1]

# Apply an explicit threshold to the positive-class probability.
threshold = 0.5
predictions = (positive_probabilities >= threshold).astype(int)

print("First five positive-class probabilities:")
print(np.round(positive_probabilities[:5], 3))

print("\\nFirst five predicted classes:")
print(predictions[:5])

print("\\nClassification report:")
print(classification_report(y_test, predictions, zero_division=0))
~~~

The fit method learns the model from the training examples. predict_proba returns probability estimates. For a binary model, the two probability columns correspond to the classes listed in model.classes_; in this example class 1 is the positive class.

The code applies the threshold explicitly so you can see how a probability becomes a label. The pipeline also ensures that the standardisation values are learned from the training data and then applied to the test data, rather than fitted on the full dataset.

## Probabilities are estimates, not guarantees

A probability of 0.8 does not mean that one particular event is certain. It means the model assigns an estimated probability of 0.8 to the positive class for that example.

A model may rank examples sensibly but still give probabilities that are too high or too low. **Calibration** describes whether predicted probabilities agree with observed frequencies. For example, among many examples assigned a probability near 0.8, a well-calibrated model should have the positive outcome occur roughly 80 percent of the time.

Calibration must be checked with suitable data. Do not assume that every model's predicted probability is perfectly calibrated just because it is between zero and one.

The model can also be wrong because its training data is incomplete, biased, outdated or different from the examples it meets later. Use validation and test data, monitor real performance, and keep a human decision process for consequential uses.

## Practical exercise

A team uses an illustrative logistic score to estimate whether a parcel will be delayed:

\[
z = -1.5 + 0.5x
\]

Here x is the number of route interruptions recorded before dispatch. The logistic function is:

\[
p = \frac{1}{1+e^{-z}}
\]

Use the following approximate values: sigmoid(-1.5) = 0.182, sigmoid(-1.0) = 0.269, sigmoid(-0.5) = 0.378, sigmoid(0) = 0.500, and sigmoid(0.5) = 0.622.

Complete the tasks:

1. Calculate the score for an order with two route interruptions.
2. Use the supplied table to estimate its probability of delay.
3. At a threshold of 0.5, what category would the model predict?
4. What would happen if the team lowered the threshold to 0.35?
5. Explain why a lower threshold does not change the probability produced by the model.
6. Name one reason the team may choose a threshold below 0.5.

### Answer guidance

1. z = -1.5 + (0.5 × 2) = -0.5.
2. The supplied sigmoid value is approximately 0.378.
3. Since 0.378 is below 0.5, the model predicts the negative class (not delayed).
4. Since 0.378 is above 0.35, the model predicts the positive class (delayed).
5. The threshold is applied after the model returns its probability. Changing it changes the decision rule, not the fitted probability estimate.
6. The team may lower the threshold when missing a genuinely delayed order is more costly than reviewing an order that would arrive on time.

## Common mistakes

- **Thinking logistic regression predicts an unrestricted number.** Its usual classification output is a class probability.
- **Calling the weighted score a probability.** The raw score can be negative or greater than one; the logistic function maps it to a value between zero and one.
- **Treating 0.5 as a mandatory threshold.** It is a common default, but the right threshold depends on the decision and error costs.
- **Assuming a probability is a guarantee.** It is an estimate learned from data.
- **Forgetting which class is positive.** State the positive class before interpreting precision, recall or probabilities.
- **Scaling before splitting.** Fit scaling on training data only.
- **Using the word regression to choose the task.** Decide from the target: numerical value or category.

## Summary

Logistic regression is a classification model. It first combines the input features into a weighted score, then uses the logistic function to convert that score into an estimated probability between zero and one. A threshold converts the probability into a predicted class.

The probability estimate and the final action are separate. A threshold of 0.5 is a common default, but it may not fit every practical problem. Probabilities are estimates that should be checked for reliability, and all data preparation must respect the training boundary.

## Key terminology

- **Classification:** Predicting a category rather than an unrestricted numerical value.
- **Class:** One of the possible categories in a classification task.
- **Positive class:** The category being treated as the event of interest.
- **Negative class:** The other category in a binary classification task.
- **Binary classification:** A task with two possible classes.
- **Logistic regression:** A classification model that converts a weighted feature score into a probability.
- **Weighted score:** A sum of feature values multiplied by learned coefficients, plus an intercept.
- **Logistic / sigmoid function:** A function that maps a real-valued score to a number between zero and one.
- **Probability estimate:** The model's estimated chance of a particular class.
- **Decision threshold:** A probability cut-off used to choose a predicted class.
- **Calibration:** Agreement between predicted probabilities and observed outcome frequencies.
- **Synthetic dataset:** Artificial data generated for practice or testing.

## Knowledge assessment

1. How is classification different from regression?
2. What does logistic regression do with a weighted score?
3. Why is the raw score not itself a probability?
4. What probability does a score of zero produce?
5. What is a decision threshold?
6. How can two teams use the same probability estimates but make different decisions?
7. Why should a predicted probability not be treated as a guarantee?
8. Why does a classification project need to define its positive class?

## Further reading

- scikit-learn, [Logistic regression user guide](https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression)
- scikit-learn, [LogisticRegression API](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html)
- scikit-learn, [Tuning the decision threshold for class prediction](https://scikit-learn.org/stable/modules/classification_threshold.html)
- Google for Developers, [Classification: ROC and AUC](https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc)
