---
lesson_id: MACHINE-LEARNING-EXP11-L02
title: "Bias, Variance and Irreducible Noise"
chapter_id: MACHINE-LEARNING-EXP11
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 2
tags: "bias,variance,irreducible-noise,error-decomposition,model-complexity"
---

# Bias, Variance and Irreducible Noise

## Why this matters

Imagine asking several learners to estimate the same journey time. One learner always uses a rough rule that ignores traffic. Their answers are consistently too simple. Another learner changes their estimate dramatically whenever they see a slightly different set of practice journeys. A third learner has all the useful information available but still cannot predict unexpected road incidents.

These are three different sources of prediction error. In machine learning, they are often discussed as **bias**, **variance** and **irreducible noise**.

The distinction matters because the wrong remedy can make a model worse. Increasing complexity may help a model with too much bias, but it may make a high-variance model even more sensitive to the training sample.

![Three different contributors to prediction error: systematic bias, sample sensitivity and irreducible outcome noise.](./02-three-sources-of-error.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain bias and variance in plain language.
- Explain what irreducible noise means in a prediction task.
- Describe the bias–variance–noise decomposition for squared prediction error.
- Use repeated training samples to estimate prediction bias and variance at one input.
- Explain why increasing model complexity can reduce one error source while increasing another.
- Identify why the decomposition is a diagnostic model, not a complete explanation of every real-world failure.

## Prerequisites

You should understand training samples, model fitting, squared error and the difference between a model's training and validation performance. Lesson 1 introduced generalisation and the generalisation gap.

## Bias: systematic error

**Bias** describes systematic error introduced when the model or learning procedure does not represent the relationship well enough.

Suppose the true relationship between a measurement and an outcome follows a smooth curve. A straight-line model may repeatedly miss the curve in the same way. Even when trained on a different sample from the same process, it tends to make a similar mistake.

High bias is often associated with a model that is too restricted for the task, but the model family is not the only cause. Poor features, incorrect assumptions, a badly specified target or a flawed training process can also create systematic error.

## Variance: sensitivity to the training sample

**Variance** describes how much a fitted model's predictions change when it is trained on a different sample from the same underlying process.

Imagine fitting a very flexible tree to several slightly different samples. Each tree may discover a different set of small splits. Predictions close to the training examples may change considerably from one fitted tree to another.

High variance is a warning that the model has learned details that depend strongly on which examples happened to be sampled. Collecting more representative data, reducing model flexibility or using an appropriate regularisation method may help—but the correct response depends on the evidence.

## Irreducible noise: variation the inputs cannot explain

A target may contain unpredictable variation. For example, a delivery-time dataset may omit an unexpected road closure. Even a model that captures the relationship between the recorded features and the expected outcome cannot know about an event absent from its inputs.

**Irreducible noise** is the remaining outcome variation that cannot be explained using the available information under the assumed prediction setup.

This does not mean every unexplained error is truly unavoidable. Before calling noise irreducible, check whether useful features are missing, labels are wrong, the measurement process is unreliable or the target was defined poorly. The term describes a limit after the relevant information and modelling assumptions have been considered.

## A useful error decomposition

For a squared-error regression problem, at a fixed input value (x), a common conceptual decomposition is:

`Expected squared prediction error = Bias² + Variance + Irreducible noise`

The decomposition assumes a defined data-generating relationship and repeated samples from the same process. In simple notation:

- Bias² describes the squared difference between the average prediction across repeated fitted models and the true conditional mean.
- Variance describes how much those fitted predictions vary across samples.
- Irreducible noise describes the conditional variance of the outcome around its mean.

The terms are not interchangeable. A model can have low variance but high bias, or low bias but high variance. Noise remains even if the model has learned the conditional mean perfectly.

![The squared prediction error is represented as a combination of bias squared, variance and noise.](./02-bias-variance-noise-decomposition.svg)

### Why model complexity creates a trade-off

A very restricted model may be unable to represent the true pattern. Allowing more flexibility can reduce its bias. But if the model becomes too flexible for the amount and quality of data available, its predictions may become more dependent on the particular sample. Variance can rise.

This relationship is sometimes called the **bias–variance trade-off**. It is not a rule that every more complex model must have more variance or that one fixed complexity is best for every dataset. Model family, sample size, noise, feature quality, regularisation and the prediction setting all matter.

## A repeated-sample simulation

The following experiment repeatedly generates training samples from the same synthetic relationship. Each tree is fitted to a different sample. We then inspect its prediction at one fixed input.

The experiment approximates bias and variance for one point. It does not measure a model's complete test performance over the whole input space.

Install the required packages:

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
import numpy as np
from sklearn.tree import DecisionTreeRegressor

rng = np.random.default_rng(42)

def true_function(x):
    return np.sin(1.5 * np.pi * x)

sample_size = 50
repetitions = 250
noise_sd = 0.25
x_query = 0.05
true_value = float(true_function(x_query))

depths = [1, 3, None]

for depth in depths:
    predictions = []

    for _ in range(repetitions):
        x_train = rng.uniform(0.0, 1.0, size=sample_size)
        y_train = (
            true_function(x_train)
            + rng.normal(0.0, noise_sd, size=sample_size)
        )

        model = DecisionTreeRegressor(
            max_depth=depth,
            min_samples_leaf=2,
            random_state=42,
        )
        model.fit(x_train.reshape(-1, 1), y_train)

        prediction = model.predict([[x_query]])[0]
        predictions.append(prediction)

    predictions = np.asarray(predictions)
    average_prediction = predictions.mean()

    bias_squared = (average_prediction - true_value) ** 2
    prediction_variance = predictions.var(ddof=0)
    noise_variance = noise_sd**2
    estimated_error = bias_squared + prediction_variance + noise_variance

    label = "unrestricted" if depth is None else f"depth {depth}"
    print(
        f"{label:12s} "
        f"bias^2={bias_squared:.4f} "
        f"variance={prediction_variance:.4f} "
        f"noise={noise_variance:.4f} "
        f"approx. error={estimated_error:.4f}"
    )
~~~

Read the output carefully:

- A shallow tree may produce similar predictions across samples, but those predictions can stay far from the curved true function at the query point.
- A deeper tree can represent more of the relationship, but predictions may vary more when the training sample changes.
- The noise term is fixed by the simulation and does not disappear when the tree becomes more flexible.

Your exact numbers can differ if you change the sample size, noise level, query point or random seed. The important result is the meaning of each quantity, not a universal ranking of model depths.

## The diagnostic value of the decomposition

The decomposition suggests different questions:

| Error source | Diagnostic question | Possible next investigation |
|---|---|---|
| High bias | Is the model missing a broad, repeatable pattern? | Inspect residual patterns, features, model assumptions and training performance |
| High variance | Does the fitted result change substantially across training samples? | Compare learning curves, stability, sample size and complexity controls |
| Irreducible noise | Are important outcome drivers genuinely absent or unpredictable at prediction time? | Review feature availability, measurement quality and target definition |

Do not diagnose an error source from a single metric. Combine the decomposition with plots, validation behaviour, data knowledge and repeated experiments.

## Exercise

A model has very similar predictions after being trained on many different samples, but it consistently misses a curved relationship. Another model follows the curve closely on each training sample, but its predictions change substantially from sample to sample.

1. Which model appears to have higher bias?
2. Which model appears to have higher variance?
3. Would adding more flexibility automatically solve the first model's problem?
4. What would you investigate before claiming that the remaining errors are irreducible noise?

### Answer guidance

The first model appears to have higher bias; the second appears to have higher variance. More flexibility may reduce the first model's bias, but it could also increase sensitivity. Inspect feature quality, target definition, measurement errors, omitted drivers and the validation design before describing unexplained error as irreducible.

## Common mistakes

- **Confusing bias with unfairness.** In this lesson, bias means systematic prediction error. Fairness has a separate meaning and is handled in responsible-ML material.
- **Calling every training/validation gap variance.** A gap is evidence; repeated-sample sensitivity provides a more direct view of variance.
- **Assuming noise cannot be reduced by better data.** A missing but measurable feature or a poor measurement process may not be irreducible.
- **Treating the trade-off as a universal curve.** Different model families and datasets behave differently.
- **Using the decomposition as an exact real-world accounting identity without assumptions.** It is a conceptual tool with a defined statistical setup.

## Summary

Bias is systematic error, variance is sensitivity to the training sample, and irreducible noise is outcome variation that the available inputs cannot explain under the assumed task. For squared prediction error, these ideas form a useful decomposition. Increasing complexity may reduce bias but can increase variance. A good diagnosis uses repeated samples, validation evidence and knowledge of the data rather than relying on one score.

## Key terminology

- **Bias:** systematic difference between average model prediction and the true relationship.
- **Variance:** variation in predictions across models trained on different samples.
- **Irreducible noise:** unpredictable outcome variation remaining under the assumed input information.
- **Bias–variance trade-off:** the tension that can arise between representational simplicity and sample sensitivity.
- **Conditional mean:** the expected target value for a given input.
- **Squared-error decomposition:** a conceptual breakdown of expected squared prediction error into bias, variance and noise.

## Knowledge check

1. What is the difference between bias and variance?
2. Why can a highly flexible model have high variance?
3. Does irreducible noise mean that every unexplained error is unavoidable?
4. Why does the simulation fit a new tree for every repetition?
5. Why is one query point not enough to describe overall model performance?

### Answers

1. Bias is systematic error; variance is sensitivity to the training sample.
2. Small changes in sampled examples can produce different fitted structures and predictions.
3. No. Missing useful features, poor labels and measurement problems must be investigated first.
4. Repeated fitting on different samples reveals how much the predictions vary because of the sample.
5. Error can differ across the input space; the experiment isolates one location to make the decomposition easier to understand.

## Further reading

- ISLR, *An Introduction to Statistical Learning*: https://www.statlearning.com/
- scikit-learn, Underfitting vs. overfitting: https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html
- Chapter 7 — Regression Algorithms, for specific model-family controls.
