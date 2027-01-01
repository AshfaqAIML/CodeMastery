---
lesson_id: MACHINE-LEARNING-EXP10-L06
title: "External Validation and Distribution Shift"
chapter_id: MACHINE-LEARNING-EXP10
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 6
tags: "external-validation,distribution-shift,covariate-shift,transportability"
---

# External Validation and Distribution Shift

## Why this matters

A model trained in one service centre may perform well on a random holdout from that centre but fail at another centre. Staff may record information differently, the customer population may differ, or the relationship between inputs and outcomes may have changed.

External validation asks whether performance transfers to data collected independently from the development setting. Distribution-shift analysis helps describe why that transfer may be difficult.

## Learning objectives

- Distinguish internal and external validation.
- Explain covariate shift and changes in the target relationship.
- Compare source and target feature distributions.
- Evaluate a model on a separate source without adapting to its labels.
- Explain why a shift diagnosis does not automatically identify a remedy.
- Design a cautious validation report.

## Internal versus external validation

**Internal validation** uses data from the same source or study population as development, often through a holdout or cross-validation.

**External validation** tests the model on independently collected data representing a different site, time period, device, geography or population relevant to intended use.

A random split does not become external validation merely because test rows were held out. The independence of the source and relevance of the target population matter.

![Internal validation reuses the development source; external validation evaluates an independently collected target source.](./06-internal-external-validation.svg)

## Types of distribution shift

- **Covariate shift:** The input distribution P(X) changes while the conditional relationship P(Y|X) is assumed stable.
- **Label shift:** Class proportions P(Y) change while class-conditional feature distributions are assumed stable.
- **Concept shift:** The relationship P(Y|X) changes, so the same features can imply a different outcome.
- **Measurement shift:** Features are collected, coded or measured differently.

These are simplified descriptions. Real systems can experience several shifts at once, and diagnosing the exact cause is difficult.

## Compare source and target data

Useful diagnostics include missingness rates, category frequencies, numerical feature quantiles, positive-class prevalence when target labels are available, changes in measurement units and coding, model-score distributions, and metrics on labelled external data.

A statistical difference in feature distributions does not prove the model will fail. A lack of obvious feature shift does not prove the target relationship remains stable.

## Synthetic shift demonstration

This example creates a source dataset and a target dataset with a shifted feature. It is a controlled demonstration, not a real external validation study.

~~~python
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import roc_auc_score, average_precision_score

X_source, y_source = make_classification(
    n_samples=3000, n_features=8, n_informative=5,
    n_redundant=1, weights=[0.8, 0.2], random_state=10
)
X_target, y_target = make_classification(
    n_samples=1500, n_features=8, n_informative=5,
    n_redundant=1, weights=[0.8, 0.2], random_state=20
)
X_target = X_target.copy()
X_target[:, 0] += 1.5

model = RandomForestClassifier(
    n_estimators=200, min_samples_leaf=3,
    random_state=42, n_jobs=-1
)
model.fit(X_source[:2000], y_source[:2000])

for name, X_eval, y_eval in [
    ("source holdout", X_source[2000:], y_source[2000:]),
    ("shifted target", X_target, y_target),
]:
    score = model.predict_proba(X_eval)[:, 1]
    print(name, "ROC AUC:", round(roc_auc_score(y_eval, score), 3),
          "AP:", round(average_precision_score(y_eval, score), 3))
print("Source feature mean:", round(float(X_source[:, 0].mean()), 3))
print("Target feature mean:", round(float(X_target[:, 0].mean()), 3))
~~~

The example demonstrates comparison of feature distributions and scores. Because the target is synthetically generated, results should not be interpreted as a general statement about model transportability.

## Keep external labels out of development until evaluation

If you inspect target-domain labels repeatedly and tune the model in response, the target dataset gradually becomes development data. If adaptation is required, create a new protocol: define which target data can be used for adaptation, keep a separate target evaluation set, record all adaptation choices, evaluate on the untouched target holdout, and report pre/post-adaptation results.

![Covariate, label, concept and measurement shift describe different changes between source and target data.](./06-shift-types.svg)

## Practical exercise

Choose a dataset with a meaningful site or time split. Train on the source and evaluate on the target. Compare feature distributions, missingness, prevalence and metrics. State which findings are directly observed and which are hypotheses about the cause of shift.

### Answer guidance

Distinguish a measured difference from an explanation. A higher missingness rate is observable; claiming it occurred because staff changed workflow requires additional evidence. Do not repeatedly tune against target test labels and continue calling the result external validation.

## Common mistakes

- Calling a random holdout external validation.
- Assuming feature shift necessarily means performance degradation.
- Assuming no visible feature shift means the model is safe.
- Changing the model after inspecting external labels without creating a new holdout.
- Ignoring differences in units, coding or outcome definitions.
- Reporting external performance without describing source and target populations.

## Summary

External validation evaluates a model on independently collected data relevant to intended use. Distribution shift can affect inputs, labels, measurement or the relationship between features and outcomes. Compare source and target data, evaluate on labelled external examples when available, and preserve a separate target holdout if adaptation is performed.

## Key terminology

- **Internal validation:** Evaluation using data from the development source or study population.
- **External validation:** Evaluation on independently collected data from a relevant new source.
- **Covariate shift:** Change in the input distribution.
- **Label shift:** Change in outcome prevalence under a specified stability assumption.
- **Concept shift:** Change in the relationship between inputs and outcomes.
- **Transportability:** Extent to which model performance carries over to another setting.

## Knowledge check

1. Why is a random holdout not automatically external validation?
2. What changes under covariate shift?
3. What is concept shift?
4. Why should external labels not be repeatedly used for tuning?
5. Does a feature-distribution difference prove performance has degraded?

**Answers:** 1. It may come from the same source and population. 2. The distribution of inputs changes. 3. The relationship between inputs and outcomes changes. 4. Repeated adaptation makes the external dataset part of development. 5. No; it is a diagnostic signal, not proof of performance loss.

## Further reading

- Steyerberg, *Clinical Prediction Models*.
- Scikit-learn, [Common pitfalls and data leakage](https://scikit-learn.org/stable/common_pitfalls.html).
- Google, [ML Test Score](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/).
