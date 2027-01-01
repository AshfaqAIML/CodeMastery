---
lesson_id: MACHINE-LEARNING-EXP20-L05
title: "Cross-Project Audit: Robustness and Responsible Use"
chapter_id: MACHINE-LEARNING-EXP20
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 80
order: 5
tags: "robustness,subgroup-analysis,calibration,explainability,fairness,limitations"
---

# Cross-Project Audit: Robustness and Responsible Use

## Why this matters

A model can achieve a strong headline metric and still fail in an important part of its intended use. A classification model may miss a particular type of request. A demand forecast may systematically under-predict weekend demand. An anomaly detector may produce repeated false alerts for one asset.

A cross-project audit checks whether the evidence supports the claim being made. It does not force every project to use the same fairness or explainability metric. It asks which risks matter for each task and whether the project has enough evidence to make a responsible recommendation.

This lesson applies the evaluation, explainability and responsible-ML methods from earlier chapters to the three capstones. It is a review layer, not a new tutorial on SHAP, LIME or every fairness definition.

## Learning objectives

- Distinguish overall performance from subgroup and segment behaviour.
- Report support counts alongside group metrics.
- Inspect error patterns and calibration where probabilities are used.
- Apply explanation methods appropriate to the project question.
- Describe robustness checks and data limitations.
- Write a responsible-use decision with explicit uncertainty.

## Prerequisites

You should have completed the three project lessons and understand classification metrics, forecast residuals, event-level anomaly evaluation, permutation importance and fairness metrics.

## Use a task-specific audit

The three projects require different checks:

| Project | Audit questions | Evidence |
|---|---|---|
| A: Classification | Which groups and request types are missed? Is the ranking useful at the review budget? Are probabilities reliable enough for their stated use? | Confusion counts, precision/recall by segment, average precision, calibration and feature inspection |
| B: Forecasting | Does error change by weekday, season or store? Does the model beat a seasonal baseline during difficult periods? | MAE by time segment, signed residuals, baseline comparison and rolling backtests |
| C: Rare events | Are false alerts concentrated on one asset? Are event episodes detected soon enough? | Event recall, false episodes per operating period, detection delay and asset-specific review |

![Each project has a different audit view while sharing an overall evidence and limitations review.](./05-three-project-audit-matrix.svg)

Avoid a single “responsible AI score”. It can hide the specific assumptions, errors and consequences that people need to review.

## Inspect classification outcomes by group

Suppose the service workflow operates in different regions or channels. The audit should report support counts and error rates for each pre-defined, meaningful group. The group is used for the audit; this example does not include it as a model input.

The demonstration below generates a synthetic dataset with two operational groups and different positive-outcome prevalence. The labels are fictional and should not be interpreted as demographic evidence.

~~~python
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(2051)
n = 4000
group = rng.choice(["Channel A", "Channel B"], size=n)
group_signal = (group == "Channel B").astype(float)
complexity = rng.normal(size=n)
contacts = rng.poisson(1.5, size=n)
logit = -2.1 + 1.0 * complexity + 0.30 * contacts + 0.35 * group_signal
p = 1.0 / (1.0 + np.exp(-logit))
target = rng.binomial(1, p)

X = pd.DataFrame({
    "complexity": complexity,
    "contacts": contacts,
})
X_train, X_test, y_train, y_test, g_train, g_test = train_test_split(
    X,
    target,
    group,
    test_size=0.30,
    stratify=target,
    random_state=42,
)

model = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000, random_state=42),
)
model.fit(X_train, y_train)
probability = model.predict_proba(X_test)[:, 1]
prediction = (probability >= 0.50).astype(int)

rows = []
for label in sorted(np.unique(g_test)):
    mask = g_test == label
    actual = y_test[mask]
    predicted = prediction[mask]
    tn, fp, fn, tp = confusion_matrix(
        actual, predicted, labels=[0, 1]
    ).ravel()

    rows.append({
        "group": label,
        "n": int(mask.sum()),
        "positive_support": int(tp + fn),
        "negative_support": int(tn + fp),
        "selection_rate": float(predicted.mean()),
        "recall": float(tp / (tp + fn)) if tp + fn else np.nan,
        "false_positive_rate": (
            float(fp / (fp + tn)) if fp + tn else np.nan
        ),
    })

print(pd.DataFrame(rows).round(3).to_string(index=False))
~~~

The group names are illustrative. In an actual project, determine which groups are relevant with domain experts and follow appropriate privacy, consent and legal requirements. Small denominators create unstable rates; report uncertainty and suppress small cells when disclosure risk requires it.

## Review probability quality

If the project returns probabilities and the workflow uses them as risk estimates, inspect calibration. A model can rank cases well but systematically overstate or understate their probabilities.

For Project A, compare predicted probability with observed positive frequency across bins. The bins should contain enough records to make the estimate meaningful. A calibration curve is not a guarantee that future probabilities will remain reliable after the population or process changes.

For Project B, probability calibration is not the main objective when the model returns a single point forecast. Instead, inspect signed errors and add prediction intervals or quantile forecasts if the decision requires uncertainty ranges.

Project C's robust anomaly score is not a probability. Do not label it “99% chance of failure” merely because the threshold was selected at a 99th percentile of a calibration score distribution.

## Explain the model without overstating the claim

Choose an explanation method that answers a specific review question:
- Project A: permutation importance can show which features the fitted classifier relies on over a held-out period. SHAP can describe selected predictions relative to a defined background set.
- Project B: inspect the lag features and the forecast response to weekday or season; explain which time information the model uses and where its errors are largest.
- Project C: show the asset-specific reference values and the measurements that raised the anomaly score; do not treat an anomaly attribution as a causal explanation of a fault.

Explanations are not causal effects. A feature attribution cannot answer whether changing that feature would change the outcome in the real world. Use Chapter 17's guidance for scope, fidelity, reference populations and counterfactual limits.

![The audit moves from quantitative results to explanation, context, limitations and a documented decision.](./05-evidence-to-decision.svg)

## Robustness checks

A project should include at least two robustness checks that are relevant to its data and intended use. Examples include:
- Repeating a chronological split at an earlier cutoff.
- Comparing several time windows or operational segments.
- Measuring the effect of a reasonable feature-definition change.
- Checking sensitivity to a classification threshold or review capacity.
- Comparing forecasting errors during high- and low-demand periods.
- Varying anomaly thresholds while reporting event recall and false episode burden.
- Testing on a different site, asset or data source if access and permissions allow.

Do not tune parameters against every robustness slice and then describe the same slices as independent confirmation. Keep a clear distinction between model development, diagnostic analysis and a final untouched evaluation.

## Write a responsible-use recommendation

For each project, complete these statements:

1. The evidence supports the model for this limited task: …
2. The most important observed failure modes are: …
3. The data does not represent or establish: …
4. The people or workflow affected are: …
5. A human review or escalation step is required when: …
6. The project should not be used for: …
7. The next evidence needed before a pilot is: …

A strong recommendation may be “do not pilot yet”. That is a useful engineering outcome when labels, data permissions, evaluation size or human-response processes are inadequate.

## Common mistakes

- Using one overall score as the complete project audit.
- Reporting subgroup rates without their denominators.
- Creating post-hoc segments solely to find a favourable result.
- Calling a model score a calibrated probability without checking calibration.
- Calling an anomaly percentile a probability of failure.
- Treating feature explanation as causal evidence.
- Presenting a classroom dataset as representative of a real population.

## Practical exercise

For each capstone, write a one-page audit summary. Include two segment or robustness checks, one explanation appropriate to the task, the most consequential failure mode and a clear responsible-use recommendation. A reader should be able to identify which statements are measured, which are assumptions and which remain unknown.

## Knowledge check

1. Why should subgroup metric tables include support counts?
2. How does calibration differ from ranking quality?
3. Why is a robust anomaly score not automatically a failure probability?
4. What makes an explanation method appropriate to a project?
5. Why is “do not pilot yet” sometimes the correct recommendation?

## Summary

A responsible project audit is task-specific. Classification, forecasting and rare-event detection have different error structures and decision risks. Inspect meaningful segments, report uncertainty, choose explanations carefully and state what the evidence cannot establish.

## Further reading

- Machine Learning Chapter 10 — Model Evaluation and Validation.
- Machine Learning Chapter 17 — Explainable AI and Responsible Machine Learning.
- Barocas, Hardt and Narayanan, Fairness and Machine Learning.
