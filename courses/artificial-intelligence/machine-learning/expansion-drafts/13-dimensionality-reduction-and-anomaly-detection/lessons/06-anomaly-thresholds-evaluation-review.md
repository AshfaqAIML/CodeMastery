---
lesson_id: MACHINE-LEARNING-EXP13-L06
title: "Thresholds, Evaluation and Human Review"
chapter_id: MACHINE-LEARNING-EXP13
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 6
tags: "anomaly-threshold,precision-at-k,review-capacity,delayed-labels,alert-triage,monitoring"
---

# Thresholds, Evaluation and Human Review

## Why this matters

An anomaly detector can produce thousands of scores. A team may only have time to inspect the 30 most unusual examples each day. The practical problem is therefore not just "Which observations are unusual?" It is also "Which alerts should people review, how will they decide, and how will the system learn from the findings?"

Anomaly detection often has limited or delayed labels. A flagged observation may require a technician, analyst or investigator to determine whether it was a real fault, an unusual but harmless event or a data-quality problem.

This lesson turns scores into a review policy. It distinguishes ranking from thresholding, explains how to evaluate a detector when labels are scarce, and shows why random samples of unflagged observations matter too.

![Anomaly detection is a review pipeline: score, rank, queue, investigate and record a verified outcome.](./06-alert-ranking-review-loop.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish an anomaly ranking from a binary alert decision.
- Define precision at k and relate it to review capacity.
- Explain the trade-off between false alarms and missed anomalies.
- Select thresholds using development or calibration evidence rather than repeatedly inspecting a test set.
- Evaluate a detector when only some alerts receive labels.
- Explain why a sample of unflagged observations should also be reviewed.
- Design a human review and delayed-feedback process.

## Prerequisites

You should understand anomaly scores, detector decision functions and the difference between outlier and novelty detection. Revisit Chapter 7, Lesson 4 and Lesson 5 of this chapter.

## Ranking and thresholding are different decisions

An anomaly detector can assign every example a score. If the convention is that a larger score means more unusual, the examples can be sorted from highest to lowest.

A **ranking** orders examples by score. It does not yet decide which examples are anomalous.

A **threshold** creates a decision boundary. Examples above the threshold may be flagged for review; examples below it may not.

These decisions answer different operational questions:

- Ranking helps allocate attention to the most unusual observations.
- Thresholding defines how many observations enter the alert queue.
- Human review determines whether an alert represents a meaningful event.

A threshold should not be treated as a universal truth boundary. It is a policy decision supported by model evidence and operational constraints.

## Precision at k

When review capacity is limited, one useful measure is **precision at k**:

`Precision@k = confirmed relevant examples among the top k alerts / k`

For example, if a team reviews the top 20 alerts and confirms 12 as meaningful, Precision@20 is 0.60.

This measure aligns with a fixed review budget. It does not tell you how many total anomalies were missed, because unreviewed examples may contain important events.

Where labels are available for a representative evaluation set, precision, recall, precision-recall curves and average precision can provide additional evidence. Accuracy is often misleading for highly imbalanced anomaly problems because a detector that labels every example normal may achieve high accuracy when anomalies are rare.

![Precision at k evaluates the fraction of a limited alert queue that receives a confirmed positive finding.](./06-precision-at-k.svg)

## Choose a threshold based on capacity and consequences

Several factors affect a threshold:

- How many alerts can be investigated in each review period?
- What is the cost of a false alarm?
- What is the cost of missing an important anomaly?
- How quickly must an alert be reviewed?
- Are scores stable across time and operating conditions?
- Does the review team have enough context to verify an alert?

A lower threshold may increase recall but also increase the number of false alarms. If the review queue becomes too large, people may stop examining alerts carefully. A very high threshold may keep the queue small but miss important events.

The right threshold is therefore part statistical and part operational. Document how the threshold was selected, which period or calibration data was used, and when it should be reviewed again.

## Evaluate when labels are available

When trustworthy labels exist, evaluate the detector on examples that were not used to fit it or select its threshold.

Useful measures include:

- **Precision:** what proportion of alerts were confirmed relevant?
- **Recall:** what proportion of known relevant examples were flagged?
- **Precision-recall curve:** how does precision change as recall changes across thresholds?
- **Average precision:** a summary of the precision-recall ranking.
- **Precision@k:** how useful is the top k of the queue?

The positive class must be clearly defined. If a human reviewer labels "requires investigation" rather than "confirmed fault", the measure describes that review definition, not a verified physical fault.

## Evaluate when labels are scarce or absent

In many anomaly projects, only the most unusual examples are inspected. This creates **verification bias**: reviewed examples are not a random sample of all observations.

To reduce this problem:

1. Review a portion of the highest-ranked alerts.
2. Randomly sample some medium-scoring examples.
3. Randomly sample some unflagged examples.
4. Record the review process and the reason for each label.
5. Track delayed outcomes and disagreements between reviewers.
6. Reassess whether the review sample represents the population of interest.

Reviewing unflagged observations is important because otherwise false negatives remain invisible. If only alerts are inspected, the team may mistakenly believe the detector catches everything meaningful.

## A small review-capacity simulation

This example creates a synthetic test set with a small injected anomaly fraction. It fits Isolation Forest on a separate normal reference set and ranks the test observations. Hidden labels are used only to evaluate the ranking after scoring.

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
import numpy as np

from sklearn.ensemble import IsolationForest
from sklearn.metrics import average_precision_score
from sklearn.preprocessing import RobustScaler

rng = np.random.default_rng(17)

X_reference = rng.normal(
    0,
    1,
    size=(1200, 5),
)
X_normal_test = rng.normal(
    0,
    1,
    size=(400, 5),
)
X_anomalies = rng.uniform(
    -4.5,
    4.5,
    size=(40, 5),
)

X_test = np.vstack([X_normal_test, X_anomalies])
y_test = np.concatenate([
    np.zeros(len(X_normal_test), dtype=int),
    np.ones(len(X_anomalies), dtype=int),
])

scaler = RobustScaler()
X_reference_scaled = scaler.fit_transform(X_reference)
X_test_scaled = scaler.transform(X_test)

detector = IsolationForest(
    n_estimators=300,
    contamination=0.03,
    random_state=42,
)
detector.fit(X_reference_scaled)

# Larger means more anomalous under this convention.
anomaly_scores = -detector.decision_function(X_test_scaled)

print(
    "Average precision:",
    round(average_precision_score(y_test, anomaly_scores), 3),
)

for k in [10, 20, 40, 60]:
    top_indices = np.argsort(anomaly_scores)[::-1][:k]
    precision_at_k = y_test[top_indices].mean()

    print(
        f"review_capacity={k:2d} "
        f"confirmed_fraction={precision_at_k:.3f}"
    )

# Do not assume unreviewed observations are negative.
# In a real workflow, sample and review some of them too.
~~~

Precision at k changes with the review budget. In a real project, confirmed labels may be delayed, subjective or incomplete. Record the label definition and reviewer process.

## Delayed labels and feedback

An anomaly may only become known after a technician inspects a machine, a customer dispute is resolved or a security investigation finishes. The detector's score and the eventual outcome are different data fields.

Keep a record of:

- The score and threshold at the time the alert was raised.
- The features and model version used.
- Whether the alert was reviewed.
- The reviewer outcome and supporting evidence.
- Whether the outcome was confirmed, rejected or unresolved.
- How long the outcome took to arrive.

Do not silently relabel an alert using information that was not available when it was scored. This matters when assessing historical performance.

## Human review is part of the system

A responsible alert workflow defines:

- Who reviews the alert.
- What supporting data they can inspect.
- What counts as confirmed, rejected or uncertain.
- How disagreements are resolved.
- What happens when the queue exceeds capacity.
- Which actions require additional approval.
- How reviewed examples feed back into the next evaluation.

A high anomaly score is not proof of error, misconduct, equipment failure or malicious intent. Alerts should normally trigger investigation rather than automatic punishment or irreversible action.

## Exercise

A team has capacity to inspect 25 alerts per day. It selects a threshold that flags 200 examples per day. Only the top 25 are reviewed, and no unflagged examples are ever checked.

1. What happens to the remaining 175 alerts?
2. Why can the team not estimate recall reliably?
3. What is verification bias in this context?
4. How could the team use precision at k?
5. Why should some unflagged examples also be sampled?

### Answer guidance

The remaining alerts are not reviewed and their outcomes are unknown. Recall is difficult to estimate because missed anomalies among unflagged examples are not observed. Verification bias arises because only a selected high-scoring portion receives labels. Precision@25 measures the fraction of the top 25 that is confirmed relevant. Sampling unflagged cases helps reveal false negatives.

## Common mistakes

- **Treating the anomaly score as a probability.** A detector score is model-specific unless separately calibrated.
- **Choosing a threshold only because it matches a desired alert fraction.** The review capacity and event costs should guide it.
- **Reporting precision without defining the positive label.** "Requires review" and "confirmed fault" are different outcomes.
- **Estimating recall from reviewed alerts only.** Unflagged examples must also be sampled or independently labelled.
- **Ignoring delayed outcomes.** Preserve score-time evidence and model versions.
- **Automating consequential action directly from anomaly scores.** Human review and appropriate approvals are required.

## Summary

Anomaly detection creates scores, rankings and thresholded alerts, but each is a different decision. Precision@k can help measure a limited review queue. When labels are scarce, review samples should include high-ranked, medium-ranked and unflagged examples to reduce verification bias. Record delayed outcomes and keep human judgement separate from model scores.

## Key terminology

- **Ranking:** ordering observations by anomaly score.
- **Threshold:** a score boundary used to decide which observations enter an alert queue.
- **Precision at k:** the fraction of the top k ranked observations confirmed as relevant.
- **Review capacity:** the number of alerts people can investigate in a defined period.
- **Verification bias:** bias created when labels are collected mainly for observations selected by the current model or process.
- **Delayed label:** an outcome that becomes known only after later investigation.
- **False positive:** an alert that is not confirmed as relevant under the defined label.
- **False negative:** a relevant example that was not flagged.

## Knowledge check

1. How is ranking different from thresholding?
2. What does precision@k measure?
3. Why can accuracy be misleading with rare anomalies?
4. Why should some unflagged records be reviewed?
5. What is verification bias?
6. Why should a high anomaly score not directly trigger irreversible action?

### Answers

1. Ranking orders observations; thresholding selects which observations are flagged.
2. The proportion of the top k alerts confirmed relevant.
3. A model can label nearly everything normal and still appear accurate.
4. They can reveal false negatives.
5. It occurs when reviewed labels are concentrated among examples selected by the model.
6. Scores are evidence for investigation, not proof of a real-world event.

## Further reading

- scikit-learn, Precision-recall curve: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_curve.html
- scikit-learn, Average precision: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html
- NIST, AI Risk Management Framework: https://www.nist.gov/itl/ai-risk-management-framework
