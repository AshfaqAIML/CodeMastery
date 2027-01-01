---
lesson_id: MACHINE-LEARNING-EXP16-L05
title: "Causal Machine Learning: Estimating Effects, Not Just Predictions"
chapter_id: MACHINE-LEARNING-EXP16
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 65
order: 5
tags: "causal-inference,treatment-effects,confounding,propensity-scores,doubly-robust"
---

# Causal Machine Learning: Estimating Effects, Not Just Predictions

## Why this matters

A prediction model might estimate which customers are likely to buy a product. But a business may ask a different question: which customers will buy because they receive a discount?

These questions are not the same. A customer who is already likely to buy may still buy without the discount. Targeting that customer may not create any additional sales.

Causal inference asks what would change under an intervention. Causal machine learning combines causal questions with flexible models for outcomes and treatment assignment. It requires more than predictive accuracy: the design must justify why the observed data can identify the effect.

## Learning objectives

- Distinguish prediction from causal-effect estimation.
- Explain potential outcomes and the average treatment effect.
- Describe confounding and the role of propensity scores.
- Explain overlap and why extreme treatment propensities are a warning.
- Implement a simple augmented inverse-probability weighted estimate.
- State why statistical adjustment cannot automatically remove unmeasured confounding.

## Prerequisites

You should understand regression, classification, probability, sampling and model evaluation. The lesson assumes familiarity with conditional probability but does not assume a prior causal-inference course.

## Prediction versus causation

A predictive model estimates an outcome from observed features. A causal question compares outcomes under two alternative conditions for the same target population.

For an individual, define:
- Y(1): the outcome if the individual receives the treatment.
- Y(0): the outcome if the individual does not receive the treatment.

Only one of these outcomes is observed for a person. The other is called the **counterfactual**. The average treatment effect (ATE) is the population average of Y(1) minus Y(0).

![Prediction forecasts observed outcomes while causal inference asks how outcomes differ under alternative interventions.](./05-prediction-versus-causation.svg)

## Confounding

A confounder influences both treatment assignment and the outcome. For example, customers who are already highly engaged may be more likely to receive a retention offer and more likely to renew even without the offer.

A comparison of treated and untreated customers can then mix the effect of the offer with their pre-existing differences.

A causal estimate needs an identification strategy. Common approaches include random assignment, carefully justified adjustment for measured confounders, instrumental variables, regression discontinuity and difference-in-differences. Each approach has its own assumptions.

## Propensity and overlap

The propensity score is the probability of receiving treatment given observed pre-treatment features. If some types of people almost always receive treatment and others almost never do, there may be little comparable evidence for the counterfactual comparison.

This is called a lack of overlap or positivity. Trimming extreme propensities can improve numerical stability, but it changes the target population and should be justified.

## An augmented inverse-probability weighted example

The following synthetic experiment creates treatment assignment that depends on measured features. The outcome also depends on those features. A naive comparison therefore confuses treatment effect with selection differences.

The augmented inverse-probability weighted (AIPW) estimator combines:
- a propensity model for treatment assignment,
- an outcome model for treated and untreated cases,
- and a correction term based on observed outcomes.

Under suitable assumptions, AIPW is called doubly robust: it can be consistent if either the propensity model or the outcome model is correctly specified, provided the causal identification assumptions and regularity conditions also hold. This is not protection against unmeasured confounding or poor overlap.

Install:

~~~bash
python -m pip install numpy scipy scikit-learn
~~~

Run:

~~~python
import numpy as np
from scipy.special import expit
from sklearn.linear_model import LogisticRegression, LinearRegression

rng = np.random.default_rng(505)
n = 12000
X = rng.normal(size=(n, 2))

# Treatment assignment depends on observed characteristics.
true_propensity = expit(
    -0.3 + 0.9 * X[:, 0] - 0.7 * X[:, 1]
)
treatment = rng.binomial(1, true_propensity)

# Potential outcomes. The treatment effect varies with X.
y0 = 2 + 1.2 * X[:, 0] - 0.8 * X[:, 1]
y0 += rng.normal(0, 1, n)
individual_effect = 1.0 + 0.35 * X[:, 0]
y1 = y0 + individual_effect

observed_y = y0 + treatment * individual_effect

naive_difference = (
    observed_y[treatment == 1].mean()
    - observed_y[treatment == 0].mean()
)

propensity_model = LogisticRegression(max_iter=1000)
propensity_model.fit(X, treatment)
estimated_propensity = propensity_model.predict_proba(X)[:, 1]
estimated_propensity = np.clip(estimated_propensity, 0.03, 0.97)

outcome_control = LinearRegression()
outcome_treated = LinearRegression()
outcome_control.fit(X[treatment == 0], observed_y[treatment == 0])
outcome_treated.fit(X[treatment == 1], observed_y[treatment == 1])

m0 = outcome_control.predict(X)
m1 = outcome_treated.predict(X)

aipw = np.mean(
    m1 - m0
    + treatment * (observed_y - m1) / estimated_propensity
    - (1 - treatment) * (observed_y - m0) / (1 - estimated_propensity)
)

print("True simulated ATE:", round(individual_effect.mean(), 3))
print("Naive treated-control difference:", round(naive_difference, 3))
print("AIPW estimate:", round(aipw, 3))
print(
    "Propensity range after clipping:",
    round(estimated_propensity.min(), 3),
    "to",
    round(estimated_propensity.max(), 3),
)
~~~

With the fixed seed, the true simulated ATE is about 0.998, the naive difference is about 2.484 and the AIPW estimate is about 1.008. The naive comparison is badly distorted because the treatment assignment depends on features that also affect the outcome.

![A doubly robust estimate combines an outcome model with a treatment-propensity correction.](./05-doubly-robust-estimation.svg)

This is a deliberately favourable simulation: the measured confounders and functional forms are known. Real observational studies rarely provide this level of certainty. A close match to the simulated truth does not establish that AIPW will remove bias in a real study.

## What must be defended

Before making a causal claim, document:
- treatment definition and timing,
- outcome definition and follow-up window,
- pre-treatment confounders,
- why adjustment is sufficient for the study design,
- overlap and treatment-propensity distribution,
- missing data and outcome censoring,
- sensitivity to alternative specifications,
- and whether the result is an ATE, subgroup effect or another estimand.

Do not adjust for variables that occur after treatment if they are mediators or colliders without a clear causal design. A model with many features is not automatically a better causal model.

## Common mistakes

- **Confusing high predictive accuracy with causal identification.** Prediction and intervention effects are different questions.
- **Treating every observed variable as a confounder.** Timing and causal structure matter.
- **Ignoring overlap.** The counterfactual comparison may be unsupported for some groups.
- **Assuming AIPW fixes unmeasured confounding.** It does not.
- **Reporting an ATE without defining the population.** Effects can vary between groups.
- **Calling a non-significant result proof of no effect.** Uncertainty and study power matter.

## Practical exercise

A retailer sends a discount offer to customers selected by a marketing score.

1. Explain why comparing buyers who received an offer with buyers who did not may be biased.
2. Define treatment, outcome and time zero.
3. List pre-treatment confounders that should be considered.
4. Explain what the propensity score measures.
5. State how you would investigate overlap.
6. Explain one way to obtain stronger causal evidence than an observational adjustment alone.

### Answer guidance

The marketing score may influence both offer assignment and purchase behaviour. Define the offer as treatment, a purchase within a fixed window as outcome, and a consistent time zero. Randomised assignment is a stronger design where feasible. For observational adjustment, record confounders, overlap, missingness, outcome timing and sensitivity analysis.

## Summary

Causal machine learning estimates effects of interventions, not just observed outcomes. Potential outcomes define the counterfactual question. Confounding can distort naive comparisons, and propensity scores help describe treatment assignment and overlap. AIPW combines outcome and propensity models under specific assumptions, but no estimator can guarantee that unmeasured confounding has disappeared.

## Key terminology

| Term | Meaning |
|---|---|
| Potential outcome | Outcome that would occur under a specified treatment condition. |
| Counterfactual | The unobserved alternative outcome for the same unit. |
| ATE | Average treatment effect over a defined population. |
| Confounder | A variable that influences both treatment assignment and outcome. |
| Propensity score | Probability of receiving treatment conditional on measured pre-treatment features. |
| Overlap / positivity | Condition that comparable treatment and control observations exist across relevant covariate values. |
| AIPW | Augmented inverse-probability weighting estimator combining outcome and propensity models. |

## Knowledge check

1. Why is prediction different from causal inference?
2. What is a potential outcome?
3. How can confounding distort a treatment comparison?
4. What does the propensity score describe?
5. What does doubly robust mean, and what does it not mean?

### Answers

1. Prediction estimates observed outcomes; causal inference compares outcomes under alternative interventions.
2. The outcome that would occur for a unit under a specified treatment condition.
3. Treated and untreated groups may differ before treatment in ways that also affect the outcome.
4. The conditional probability of treatment given observed pre-treatment features.
5. Under assumptions, the estimate can remain consistent if either the outcome or propensity model is correctly specified; it does not remove unmeasured confounding or fix poor overlap.

## Further reading

- [Statsmodels: Treatment effects and causal inference resources](https://www.statsmodels.org/stable/index.html)
- [EconML documentation](https://econml.azurewebsites.net/)
- [Causal Inference: The Mixtape](https://mixtape.scunning.com/)
