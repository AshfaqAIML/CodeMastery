---
lesson_id: MACHINE-LEARNING-EXP16-L01
title: "Bayesian Machine Learning and Predictive Uncertainty"
chapter_id: MACHINE-LEARNING-EXP16
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 55
order: 1
tags: "bayesian-learning,bayesian-regression,posterior,uncertainty"
---

# Bayesian Machine Learning and Predictive Uncertainty

## Why this matters

A prediction such as “the expected delivery delay is 18 minutes” can sound more certain than the available data justifies. A useful system should help us understand not only its predicted value but also how uncertain that prediction is.

Bayesian modelling provides one way to reason about uncertainty. Instead of treating unknown model parameters as one fixed value, it represents uncertainty about those parameters using probability distributions. As evidence arrives, the distribution is updated.

This is not a claim that a Bayesian model is automatically correct. Its conclusions depend on the model assumptions, prior choices, data and computation.

## Learning objectives

- Explain prior, likelihood and posterior in a machine-learning setting.
- Distinguish uncertainty about model parameters from noise in observations.
- Describe how Bayesian Ridge Regression places a distribution over coefficients.
- Produce a predictive mean and predictive standard deviation.
- Interpret uncertainty cautiously and compare it with observed test errors.

## Prerequisites

You should understand linear regression, probability distributions, mean and variance, and train/test evaluation. Chapter 2 introduced Bayes' rule; this lesson applies Bayesian updating to regression rather than repeating the theorem.

## The Bayesian update

A Bayesian model combines three parts:

- **Prior:** what parameter values were considered plausible before seeing the current dataset.
- **Likelihood:** how compatible the observed data are with a proposed parameter value.
- **Posterior:** the updated distribution over parameter values after combining the prior and the observed evidence.

In compact form:

Posterior is proportional to Likelihood multiplied by Prior.

The prior is not simply a guess inserted to force a desired answer. It is part of the model and should be explained. In regression, a prior that prefers smaller coefficients can reduce extreme estimates when data are limited or features are correlated.

![Bayesian learning updates a prior distribution using observed evidence to obtain a posterior.](./01-bayesian-learning-cycle.svg)

## Prediction is a distribution, not only a point

A point estimate gives one value. A Bayesian predictive distribution describes a range of plausible values for a future observation, conditional on the model and data.

Two kinds of uncertainty are useful to distinguish:

- **Parameter or epistemic uncertainty:** uncertainty because the model has not yet learned the parameters precisely. More informative data can sometimes reduce it.
- **Observation or aleatoric uncertainty:** variation that remains even when the model parameters are known, such as unpredictable measurement noise.

A predictive distribution can include both. The exact decomposition depends on the model.

![A predictive distribution shows a mean prediction together with a spread of plausible outcomes.](./01-predictive-uncertainty.svg)

## Bayesian Ridge Regression

Bayesian Ridge Regression is a linear regression model with probability distributions over its coefficients and noise precision. It provides a predictive mean and an estimated predictive standard deviation.

Install the packages:

~~~bash
python -m pip install numpy scikit-learn
~~~

Run the example:

~~~python
import numpy as np

from sklearn.datasets import make_regression
from sklearn.linear_model import BayesianRidge
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import train_test_split

X, y = make_regression(
    n_samples=1000,
    n_features=8,
    n_informative=5,
    noise=15,
    random_state=101,
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
)

model = BayesianRidge()
model.fit(X_train, y_train)

mean_prediction, predictive_std = model.predict(
    X_test,
    return_std=True,
)

rmse = mean_squared_error(y_test, mean_prediction) ** 0.5

lower = mean_prediction - 1.96 * predictive_std
upper = mean_prediction + 1.96 * predictive_std
empirical_coverage = np.mean((y_test >= lower) & (y_test <= upper))

print("Test RMSE:", round(rmse, 3))
print("Mean predictive standard deviation:", round(predictive_std.mean(), 3))
print("Approximate 95% interval coverage:", round(empirical_coverage, 3))
~~~

With the fixed seed and scikit-learn 1.8.0, test RMSE is about 14.728, mean predictive standard deviation is about 14.565 and empirical coverage of mean plus or minus 1.96 standard deviations is 0.936.

The interval is an approximate model-based predictive interval under the fitted assumptions. Its observed coverage on this one test sample is not a universal guarantee. Coverage should be checked on representative data, and subgroup behaviour may differ.

## What uncertainty can and cannot tell us

A larger predictive standard deviation indicates that the model regards the prediction as less certain under its fitted assumptions. It does not automatically mean the prediction is wrong. A low standard deviation does not prove that the model is safe: a misspecified model can be confidently wrong.

Uncertainty can help prioritise:
- cases that need human review,
- areas where more data would be valuable,
- predictions that should not be used for an automatic decision,
- and places where the model's assumptions need to be checked.

Do not use one universal uncertainty threshold without understanding the decision and its consequences.

## Common mistakes

- **Treating the prior as an arbitrary opinion.** Explain the assumptions and perform sensitivity checks when appropriate.
- **Calling a predictive standard deviation a probability of being wrong.** It describes spread under the model, not a binary error probability.
- **Assuming Bayesian means unbiased or correct.** A Bayesian model can still be misspecified.
- **Ignoring noise in the observations.** Predictive uncertainty includes more than uncertainty about coefficients.
- **Reporting interval coverage without a test denominator.** Include the sample size and evaluation context.

## Practical exercise

Use a regression dataset with a continuous target.

1. Fit ordinary Ridge Regression and Bayesian Ridge Regression on the same training split.
2. Compare test RMSE.
3. Obtain predictive standard deviations from Bayesian Ridge.
4. Group test predictions into low, medium and high uncertainty.
5. Compare the errors in those groups.
6. Explain whether the uncertainty values help identify cases that need review.

### Answer guidance

Use the same split for both models and do not tune on the test set. The standard deviation should be interpreted as model-based uncertainty. Examine actual errors by uncertainty group, and state that an observed relationship in one sample does not guarantee that the uncertainty estimate will remain reliable after distribution shift.

## Summary

Bayesian machine learning represents uncertainty about model parameters using probability distributions. The prior and likelihood combine to form a posterior, which can be used to construct a predictive distribution. Bayesian Ridge Regression demonstrates this idea with a predictive mean and standard deviation. These uncertainty estimates are useful only when their assumptions and empirical behaviour are checked.

## Key terminology

| Term | Meaning |
|---|---|
| Prior | Distribution describing parameter values before the current evidence. |
| Likelihood | How compatible observed data are with a proposed parameter value. |
| Posterior | Updated parameter distribution after observing data. |
| Epistemic uncertainty | Uncertainty associated with limited knowledge about the model. |
| Aleatoric uncertainty | Variation or noise inherent in the observations. |
| Predictive distribution | Distribution of plausible future outcomes under a fitted model. |
| Bayesian Ridge | Linear regression with probability distributions over coefficients and noise precision. |

## Knowledge check

1. What is the role of a prior?
2. What changes when the likelihood is combined with the prior?
3. What does predictive standard deviation describe?
4. Why can a model be confidently wrong?
5. Why should interval coverage be evaluated on held-out data?

### Answers

1. It describes plausible parameter values before observing the current data.
2. The posterior distribution over parameters is obtained.
3. The spread of predicted outcomes under the model assumptions.
4. Its assumptions or data may be wrong even when the fitted model reports low uncertainty.
5. The test data provide an independent check of how the model's uncertainty behaves on new examples.

## Further reading

- [Scikit-learn: Bayesian Ridge Regression](https://scikit-learn.org/stable/modules/linear_model.html#bayesian-regression)
- [Scikit-learn: BayesianRidge API](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.BayesianRidge.html)
