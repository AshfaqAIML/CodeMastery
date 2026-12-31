---
lesson_id: MACHINE-LEARNING-CLF-CH08-L02
title: "Naive Bayes: Learning with Probabilities"
chapter_id: MACHINE-LEARNING-CLF-CH08
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 50
order: 2
tags: "naive-bayes,bayes-rule,prior,likelihood,conditional-independence"
---

# Naive Bayes: Learning with Probabilities

## Why this matters

A doctor does not interpret one symptom in isolation. A symptom changes the level of concern, but its meaning depends on how common the condition is and how often that symptom appears in people with and without the condition. A classifier can reason in a simplified version of this way by combining prior class frequencies with the likelihood of observed features.

Naive Bayes is a family of probabilistic classifiers based on Bayes' rule. It is called “naive” because common versions make a simplifying assumption: features are treated as conditionally independent once the class is known. The assumption is often unrealistic, yet the method can still be useful.

## Learning objectives

- Explain class prior, likelihood and posterior probability.
- Use Bayes' rule in a small numerical example.
- Explain the conditional-independence assumption.
- Distinguish Gaussian, Multinomial and Bernoulli Naive Bayes at a practical level.
- Fit Gaussian Naive Bayes in scikit-learn.
- Identify situations where the method's assumptions are a poor fit.

## Prerequisites

You should understand fractions, probability, conditional probability and labelled classification examples.

## Bayes' rule: update a belief with evidence

For a class C and observed evidence X:

\[
P(C\mid X)=\frac{P(X\mid C)P(C)}{P(X)}
\]

- **Prior** P(C): how common the class is before considering this feature evidence.
- **Likelihood** P(X|C): how likely the evidence is when the class is true.
- **Evidence** P(X): how common that evidence is overall.
- **Posterior** P(C|X): the updated probability of the class after observing the evidence.

![Bayes' rule combines a prior class frequency with the likelihood of observed evidence.](./02-bayes-update-flow.svg)

Consider a simplified example. Imagine that 10% of parcels are delayed. A warning signal appears for 80% of delayed parcels and 20% of on-time parcels. Let D mean delayed and W mean warning:

\[
P(D)=0.10,\quad P(W\mid D)=0.80,\quad P(W\mid \neg D)=0.20
\]

The overall chance of a warning is:

\[
P(W)=0.80(0.10)+0.20(0.90)=0.26
\]

Therefore:

\[
P(D\mid W)=\frac{0.80(0.10)}{0.26}\approx0.308
\]

Although the warning is common among delayed parcels, a warning does not make delay certain. The prior matters because most parcels were on time in the first place.

## The Naive Bayes assumption

A dataset may contain features such as parcel weight, destination region, day of week and whether a sorting alert was raised. Naive Bayes estimates how each feature behaves within each class, then combines those pieces under a conditional-independence assumption.

![The Naive Bayes model treats features as separate evidence sources once the class is given.](./02-naive-bayes-feature-independence.svg)

In real data, features can be related. Parcel weight and parcel size may be strongly connected. The independence assumption is therefore not a literal description of the world. It is a computational simplification that makes the classifier straightforward to estimate.

For a collection of features X = (x1, x2, ..., xp), a common form is:

\[
P(C\mid X)\propto P(C)\prod_{j=1}^{p}P(x_j\mid C)
\]

The proportionality symbol means that the class-specific values are compared after accounting for a common normalising factor. Implementations often work with logarithms to avoid numerical underflow when many small probabilities are multiplied.

## Choose the variant that matches the features

| Variant | Typical feature type | Main idea |
|---|---|---|
| GaussianNB | Continuous numerical measurements | Model each feature within each class using a Gaussian distribution. |
| MultinomialNB | Non-negative counts or frequencies | Model feature counts, often for document-term features. |
| BernoulliNB | Binary present/absent features | Model whether a feature is present or absent. |

Do not feed arbitrary negative-valued standardised features into MultinomialNB. Its count-based interpretation expects non-negative feature values.

The existing text-classification lesson teaches TF-IDF and text pipelines. This lesson focuses on the probabilistic classifier family; the applied text lesson remains the place for a complete spam-classification project.

## Fit Gaussian Naive Bayes

The Iris dataset contains four continuous measurements and three species. GaussianNB is a reasonable demonstration because the features are numerical.

~~~python
from sklearn.datasets import load_iris
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data,
    iris.target,
    test_size=0.25,
    stratify=iris.target,
    random_state=42,
)

model = GaussianNB()
model.fit(X_train, y_train)

predicted = model.predict(X_test)
probabilities = model.predict_proba(X_test)

print("Accuracy:", round(accuracy_score(y_test, predicted), 3))
print("First predicted classes:", predicted[:5])
print("First class-probability rows:")
print(probabilities[:5].round(3))
print(classification_report(
    y_test, predicted,
    target_names=iris.target_names,
    zero_division=0,
))
~~~

Each probability row contains one value per class. These are model estimates based on its assumptions; they should not be interpreted as guaranteed frequencies or automatically treated as calibrated probabilities.

## Where Naive Bayes is useful

Naive Bayes is often attractive when:
- A fast, simple baseline is useful.
- The feature representation fits the chosen variant.
- There are many features relative to the number of examples.
- A transparent probabilistic calculation is useful for teaching or diagnosis.
- A lightweight model is preferable to a more expensive alternative.

It may be less suitable when strong dependencies among features are central to the task, when the distributional assumptions are badly wrong, or when the required probability quality is not supported by validation evidence.

## Practical exercise

1. Fit GaussianNB on Iris using the provided stratified split.
2. Record accuracy and the class report.
3. Compare a small number of predicted class probabilities with the actual labels.
4. Find one example where the largest class probability is not close to 1.
5. Explain why a class prior can matter even when one feature appears informative.
6. Describe why MultinomialNB should not be used with arbitrary negative-valued features.

### Answer guidance

The probability estimates are produced under the model's class and feature assumptions. A feature can be strongly associated with a class without making the posterior certain. The prior controls how common a class is before the evidence is considered. For MultinomialNB, use count-like non-negative features rather than arbitrary centred or standardised values.

## Common mistakes

- Ignoring class priors and treating likelihood as the final class probability.
- Treating conditional independence as a fact about the data.
- Choosing a Naive Bayes variant without checking the feature representation.
- Using MultinomialNB with negative-valued input.
- Assuming a high predicted probability must be well calibrated.
- Assuming Naive Bayes is always inferior because its assumptions are simplified.

## Summary

Naive Bayes combines class priors and feature likelihoods using Bayes' rule. Its conditional-independence assumption simplifies the calculation, even though real features may be related. Gaussian, Multinomial and Bernoulli variants serve different kinds of input. The method is fast and useful in suitable settings, but its assumptions and probability estimates must be examined.

## Key terminology

- **Prior:** Class probability before considering the observed features.
- **Likelihood:** Probability of the observed evidence under a class.
- **Posterior:** Updated probability of a class after observing evidence.
- **Conditional independence:** A relationship in which features are independent once a specified class is known.
- **Gaussian distribution:** A bell-shaped probability distribution described by a mean and variance.
- **Multinomial features:** Non-negative counts or frequencies across categories.
- **Bernoulli feature:** A binary present/absent feature.

## Knowledge check

1. What does the prior represent?
2. What is the likelihood P(X|C)?
3. Why is the method called naive?
4. Which variant is commonly used for continuous numerical features?
5. Why should MultinomialNB receive non-negative count-like features?
6. Why does a warning signal not automatically imply a high posterior probability of delay?

**Answers:** 1. The class probability before evidence. 2. Probability of the evidence if class C is true. 3. It uses a conditional-independence simplification. 4. GaussianNB. 5. Its feature model is based on non-negative counts/frequencies. 6. Because the prior/base rate and false-warning frequency also affect the posterior.

## Further reading

- Scikit-learn, [Naive Bayes](https://scikit-learn.org/stable/modules/naive_bayes.html).
- Scikit-learn, [GaussianNB API](https://scikit-learn.org/stable/modules/generated/sklearn.naive_bayes.GaussianNB.html).
- Scikit-learn, [MultinomialNB API](https://scikit-learn.org/stable/modules/generated/sklearn.naive_bayes.MultinomialNB.html).
