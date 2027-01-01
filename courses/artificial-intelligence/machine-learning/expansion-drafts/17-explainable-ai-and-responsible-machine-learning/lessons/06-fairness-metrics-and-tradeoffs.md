---
lesson_id: MACHINE-LEARNING-EXP17-L06
title: "Fairness Metrics and Their Trade-offs"
chapter_id: MACHINE-LEARNING-EXP17
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 70
order: 6
tags: "algorithmic-fairness,demographic-parity,equal-opportunity,equalised-odds,calibration"
---

# Fairness Metrics and Their Trade-offs

## Why this matters

A model can achieve a strong overall score while distributing errors and opportunities unevenly. Chapter 10 introduced subgroup evaluation: measure model performance on meaningful slices and report sample counts. Fairness analysis builds on that practice by asking which outcomes matter, how groups are affected and which fairness criteria are appropriate for the decision.

There is no single metric that settles every fairness question. Different definitions encode different ideas about what should be equal. Some can conflict, particularly when outcome prevalence differs between groups. Choosing a metric is therefore a substantive decision that requires context, not just a technical setting.

## Prerequisites

You should understand confusion matrices, classification metrics, held-out testing and subgroup evaluation.

## Learning objectives

- Distinguish subgroup performance reporting from fairness criteria.
- Calculate selection rate, true-positive rate and false-positive rate by group.
- Explain demographic parity, equal opportunity and equalised odds.
- Recognise the role of base rates and probability calibration.
- Identify intersectional and small-sample limitations.
- Describe a responsible fairness review process.

## Start with the decision and its harms

Before calculating anything, describe the decision, who is affected, what a positive prediction means and which errors create harm. A false positive can have very different consequences from a false negative depending on the application. Group membership may involve legally protected or otherwise sensitive information; collection and analysis must follow appropriate governance and applicable requirements.

Use meaningful groups defined with domain knowledge. Do not infer sensitive attributes from unrelated variables or assume that an arbitrary synthetic label represents a real demographic group.

## Core group-level quantities

For each group (g), calculate:

- **Selection rate:** the proportion of members receiving a positive prediction.
- **True-positive rate (TPR):** the proportion of actual positive cases correctly predicted positive.
- **False-positive rate (FPR):** the proportion of actual negative cases incorrectly predicted positive.
- **Positive predictive value (PPV):** the proportion of positive predictions that are actually positive.

Always display the total group size and the number of actual positive and negative cases. A rate based on a small denominator can be unstable.

![Fairness metrics are computed from group-specific confusion counts and denominators.](./06-group-confusion-metrics.svg)

## Common fairness criteria

**Demographic parity** asks whether selection rates are equal across groups. It focuses on the distribution of positive decisions, without conditioning on the actual outcome.

**Equal opportunity** asks whether true-positive rates are equal across groups. It focuses on access to positive decisions among people who truly belong to the positive class.

**Equalised odds** asks whether both true-positive rates and false-positive rates are equal across groups.

**Predictive parity** asks whether positive predictive values are equal across groups.

These criteria answer different questions. They are not synonyms, and a model can satisfy one while violating another. Selecting among them requires a defensible account of the harm, the decision process and the applicable policy or legal context.

## Executable group-metric example

The code below creates a synthetic dataset with two groups, trains a model and calculates several group metrics at a fixed threshold. The group variable is not supplied to the classifier; it is used for audit reporting only. This is a teaching simulation and says nothing about real populations.

Install:

```bash
python -m pip install numpy pandas scikit-learn
```

```python
import numpy as np
import pandas as pd
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

rng = np.random.default_rng(44)
n = 5000
group = rng.choice(["Group A", "Group B"], size=n, p=[0.5, 0.5])
group_signal = (group == "Group A").astype(float)
skill = rng.normal(size=n)
experience = rng.normal(size=n)

# The outcome prevalence differs in this deliberately synthetic example.
outcome_probability = 1 / (
    1 + np.exp(-(-0.25 + 1.0 * skill + 0.35 * group_signal))
)
y = rng.binomial(1, outcome_probability)

# The predictive model receives features, not the group label.
X = np.column_stack([skill, experience])
indices = np.arange(n)
train_idx, test_idx = train_test_split(
    indices, test_size=0.30, stratify=y, random_state=42
)

model = LogisticRegression(max_iter=2000, random_state=42)
model.fit(X[train_idx], y[train_idx])
probability = model.predict_proba(X[test_idx])[:, 1]
prediction = (probability >= 0.5).astype(int)

records = []
for label in sorted(np.unique(group[test_idx])):
    mask = group[test_idx] == label
    actual = y[test_idx][mask]
    predicted = prediction[mask]
    tn, fp, fn, tp = confusion_matrix(
        actual, predicted, labels=[0, 1]
    ).ravel()

    records.append({
        "group": label,
        "n": int(mask.sum()),
        "actual_positive": int(tp + fn),
        "actual_negative": int(tn + fp),
        "selection_rate": float(predicted.mean()),
        "tpr": float(tp / (tp + fn)) if tp + fn else np.nan,
        "fpr": float(fp / (fp + tn)) if fp + tn else np.nan,
        "ppv": float(tp / (tp + fp)) if tp + fp else np.nan,
    })

report = pd.DataFrame(records)
print(report.round(3).to_string(index=False))
print(
    "Selection-rate gap:",
    round(float(report["selection_rate"].max()
                - report["selection_rate"].min()), 3),
)
print(
    "TPR gap:",
    round(float(report["tpr"].max() - report["tpr"].min()), 3),
)
```

The printed gaps are descriptive differences, not automatic pass/fail verdicts. Add uncertainty intervals or an appropriate statistical analysis before interpreting small differences. Consider whether the evaluation sample represents the population affected by the model.

## Why fairness criteria can conflict

Suppose two groups have different positive-outcome prevalence. If a model is imperfect and calibrated, equalising selection rates, error rates and predictive values simultaneously may be impossible except in special cases. Threshold adjustments can improve one criterion while worsening another.

![Changing a threshold can alter selection rates and error rates in different directions.](./06-threshold-tradeoff-map.svg)

This is why a single fairness number should not be used as a universal objective. The team needs to justify:
- Which harm is being reduced?
- Which group or groups are affected?
- Which outcomes and labels are measured reliably?
- Which fairness criterion fits the decision context?
- What trade-offs arise when thresholds or features change?
- What review, appeal or mitigation process exists?

Probability calibration is also distinct from group fairness. Calibration asks whether predictions of a stated probability correspond to observed frequencies. Equal calibration does not guarantee equal error rates or equal selection rates. Calibration and fairness should be measured separately and interpreted together.

## Intersectionality and statistical uncertainty

A broad group average can hide differences within that group. People belong to multiple overlapping groups, and intersectional analysis may reveal problems that a single attribute does not show. However, smaller intersections create sparse data and unstable estimates.

Do not create dozens of tiny slices and then select the most alarming result without a plan. Predefine important analyses, display support counts, consider uncertainty and involve affected communities or domain experts where appropriate. Protect sensitive information and avoid publishing small cells that could expose individuals.

## Common mistakes

- Calling subgroup metric tables a complete fairness assessment.
- Choosing a metric only because it is easy to optimise.
- Ignoring different base rates and label quality.
- Reporting rates without denominators or uncertainty.
- Treating group labels as causal explanations.
- Assuming that a threshold change resolves structural or measurement problems.
- Treating a synthetic example as evidence about real groups.

## Practical exercise

Run the code at thresholds 0.35, 0.50 and 0.65. Compare selection-rate gaps, TPR gaps and FPR gaps. Identify which criterion improves and which may worsen. Write a short review note that states the decision context, selected fairness criterion, trade-off, sample-size limitation and additional evidence needed before deployment.

## Knowledge check

1. How is demographic parity different from equal opportunity?
2. What rates are compared for equalised odds?
3. Why can calibration and equalised odds conflict when base rates differ?
4. Why are support counts important for intersectional analysis?
5. Why can a fairness metric not be selected without considering the decision context?

## Summary

Fairness metrics formalise different ideas about equality in model outcomes. Selection rates, error rates and predictive values reveal different aspects of impact, and may conflict. Responsible analysis requires a clear decision context, meaningful groups, reliable labels, support counts, uncertainty, affected-stakeholder input and a mitigation plan.

## Further reading

- Barocas, Hardt and Narayanan, *Fairness and Machine Learning*.
- Hardt, Price and Srebro, “Equality of Opportunity in Supervised Learning”.
- Fairlearn documentation, “Assessing and improving fairness”.
