---
lesson_id: MACHINE-LEARNING-EXP10-L07
title: "Subgroup Evaluation and Evidence-Based Reporting"
chapter_id: MACHINE-LEARNING-EXP10
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 7
tags: "subgroup-evaluation,slice-analysis,reporting,uncertainty,model-card"
---

# Subgroup Evaluation and Evidence-Based Reporting

## Why this matters

A model can have 92% overall accuracy while performing much worse for a smaller but important group. An aggregate metric is an average over the evaluated sample. It can hide where errors occur, especially when groups have very different sizes.

Subgroup or slice evaluation breaks results into meaningful parts. It is a technical diagnostic practice, not by itself a complete fairness assessment. The responsible-ML chapter will address fairness definitions, governance and human oversight.

## Learning objectives

- Explain why aggregate metrics can conceal poor slice performance.
- Define slices before examining outcomes where possible.
- Calculate metrics and sample counts for each slice.
- Recognise instability in small subgroups.
- Distinguish technical slice analysis from a full fairness assessment.
- Write a concise evidence-based evaluation report.

## What is a slice?

A **slice** is a subset of examples sharing a meaningful characteristic, such as a geographic region, service centre, device type, image source, time period, product category or customer segment relevant to the task.

Slices should be chosen because they matter to the use case, not only because they reveal an attractive or alarming result. If a protected or sensitive attribute is involved, collection, access and analysis must follow applicable law and governance requirements.

![Overall performance aggregates several slices and can hide a low-performing group.](./07-overall-vs-slices.svg)

## Calculate slice metrics with support counts

The example creates a synthetic group label and evaluates a classifier across groups. The group label is used only for analysis; it is not given to the model. The generated data are for teaching, not evidence about a real demographic group.

~~~python
import numpy as np
import pandas as pd
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score
from sklearn.model_selection import train_test_split

X, y = make_classification(
    n_samples=3000, n_features=8, n_informative=5,
    weights=[0.75, 0.25], random_state=42
)
rng = np.random.default_rng(12)
group = rng.choice(["North", "South", "Central"], size=len(y),
                   p=[0.45, 0.35, 0.20])
indices = np.arange(len(y))
train_idx, test_idx = train_test_split(
    indices, test_size=0.25, stratify=y, random_state=42
)

model = RandomForestClassifier(
    n_estimators=200, min_samples_leaf=3,
    random_state=42, n_jobs=-1
)
model.fit(X[train_idx], y[train_idx])
prediction = model.predict(X[test_idx])

records = []
for label in sorted(np.unique(group[test_idx])):
    mask = group[test_idx] == label
    records.append({
        "slice": label,
        "n": int(mask.sum()),
        "positive_support": int(y[test_idx][mask].sum()),
        "accuracy": accuracy_score(y[test_idx][mask], prediction[mask]),
        "precision": precision_score(
            y[test_idx][mask], prediction[mask], zero_division=0
        ),
        "recall": recall_score(
            y[test_idx][mask], prediction[mask], zero_division=0
        ),
    })
print(pd.DataFrame(records).round(3).to_string(index=False))
~~~

Every slice should include total support and positive support. A recall of 0.50 from four positive examples is much less stable than the same recall from 400 positives. Avoid interpreting small differences as meaningful without uncertainty analysis.

## A slice-analysis checklist

For each slice, ask:
1. How many total examples are present?
2. How many positive and negative outcomes are present?
3. Which metric is meaningful for this slice?
4. Are missingness, measurement quality or label definitions different?
5. Was the slice defined before the result was observed?
6. Could the difference be due to random variation?
7. Is there a plausible operational reason for the difference?
8. What additional data or review would help explain it?

![A useful slice report shows each group's sample count, outcome support, metric and uncertainty.](./07-slice-report-checklist.svg)

## Avoid overclaiming fairness

Performance differences across groups can be important signals, but a table of accuracy or recall is not a complete fairness analysis. Fairness depends on context, affected groups, harm, legal obligations, target definition, measurement process and choice of fairness criteria. Different criteria can conflict, especially when base rates differ.

Do not infer protected characteristics from unrelated variables. Do not treat synthetic group labels as demographic evidence. Do not make deployment decisions from a single small-sample slice table.

## Evidence-based evaluation report

| Section | Required information |
|---|---|
| Prediction task | Unit, target, horizon and prediction moment |
| Population | Source, date range, sites and exclusions |
| Data design | Split strategy, group/time boundaries and sample sizes |
| Model | Version, features, preprocessing and selected settings |
| Primary result | Pre-specified metric and estimate |
| Supporting results | Relevant class, ranking, calibration or regression metrics |
| Uncertainty | Interval or stability evidence and method |
| Slice analysis | Counts, outcome support and metrics for important groups |
| External evidence | Independent source or time-period results, if available |
| Limitations | Missing evidence, assumptions and known failure conditions |
| Decision | What the evidence supports and what it does not establish |

## Practical exercise

Write an evaluation report for a model you have trained. Include overall metrics and at least three meaningful slices. Provide support counts and explain which differences deserve investigation. State whether your analysis is a technical slice review or a formal fairness assessment.

### Answer guidance

A strong report distinguishes observations from explanations. It includes sample sizes, positive/negative support, split design and limitations. It does not claim that a model is fair merely because slice metrics look similar, nor claim unfairness from a noisy estimate based on very few examples.

## Common mistakes

- Reporting only aggregate performance.
- Hiding slice sample sizes.
- Creating many slices after looking at results and reporting only the worst one.
- Treating a tiny subgroup estimate as stable.
- Assuming a slice metric table is a full fairness audit.
- Treating a proxy feature as a valid substitute for a protected attribute.
- Making causal claims from descriptive performance differences.

## Summary

Slice evaluation examines model behaviour across meaningful subsets of the evaluation population. Always report counts and outcome support with metrics. Interpret small slices cautiously and distinguish technical performance analysis from formal fairness assessment. A useful report states what evidence supports and where uncertainty remains.

## Key terminology

- **Slice:** Subset of examples sharing a relevant characteristic.
- **Support:** Number of examples or class instances contributing to a metric.
- **Aggregate metric:** Metric calculated over the combined evaluation sample.
- **Subgroup analysis:** Evaluation of model behaviour within selected groups.
- **Evidence-based report:** Record containing methods, results, uncertainty and limitations.

## Knowledge check

1. Why can an overall metric hide a problem?
2. Why report positive support alongside recall?
3. What is a slice?
4. Does similar accuracy across groups prove fairness?
5. Why should slice definitions be planned rather than selected only after seeing results?

**Answers:** 1. Large groups can dominate the aggregate and mask poor performance in smaller groups. 2. Recall estimates are unstable with few actual positives. 3. A subset sharing a meaningful characteristic. 4. No; fairness requires context, definitions and governance. 5. Post-hoc selection can overemphasise chance findings.

## Further reading

- Mitchell et al., [Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993).
- NIST, [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework).
- Scikit-learn, [Classification metrics](https://scikit-learn.org/stable/modules/model_evaluation.html#classification-metrics).
