---
lesson_id: MACHINE-LEARNING-EXP14-L05
title: "Learning from Incomplete Labels: Positive–Unlabelled Data"
chapter_id: MACHINE-LEARNING-EXP14
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 60
order: 5
tags: "positive-unlabelled-learning,weak-labels,selection-bias,contaminated-reference"
---

# Learning from Incomplete Labels: Positive–Unlabelled Data

## Why this matters

In rare-event work, a confirmed positive case may be recorded, but an unreviewed case is not necessarily negative. A transaction that was never investigated is not a verified non-fraud transaction. A machine that has not failed yet may still be developing a fault.

Treating every unlabelled example as a confirmed negative can distort training. Positive–unlabelled (PU) learning studies settings where a subset of true positives is labelled and the remaining pool contains both positives and negatives.

This lesson focuses on the labelling mechanism and the risk of contaminated reference data. It does not claim that a single correction solves every weak-label problem.

## Learning objectives

- Distinguish confirmed negatives from unlabelled observations.
- Explain the positive–unlabelled data setting.
- Describe the SCAR assumption and its limitations.
- Derive the simple propensity correction under SCAR.
- Explain selection bias when review probability depends on observed features.
- Design a safer workflow for contaminated normal-reference data.

## Prerequisites

Understand class labels, logistic regression, sampling and delayed human review from Chapter 13.

## The PU setting

Let Y=1 indicate a real rare event and S=1 indicate that the event has been labelled as positive. Under PU learning:

- S=1 observations are confirmed positives.
- S=0 observations are unlabelled, not confirmed negatives.
- The unlabelled group contains both real positives and true negatives.

A simple assumption is **Selected Completely At Random (SCAR)**: every positive has the same probability c of being selected and labelled, independent of its features. Then:

P(S=1 given X) = c multiplied by P(Y=1 given X)

If c is known, the probability of receiving a positive label can be divided by c to estimate the event probability, subject to the model and SCAR assumptions. This correction is not valid automatically when review decisions depend on score, region, account type or another feature.

![Confirmed positives are selected from the positive class; the unlabelled pool still contains positives and negatives.](./05-positive-unlabelled.svg)

## When SCAR is not realistic

In many real workflows, reviewers inspect high-scoring cases first. A positive case with a high model score is more likely to be labelled than an unusual event that the model did not flag. The label propensity then depends on features or previous scores.

This is selection bias. A naive model can learn the historical review policy rather than the event process. Possible responses include:

- Randomly audit a small sample of the full population.
- Record each case's review or sampling probability.
- Use a propensity model when the selection process is sufficiently understood.
- Separate confirmed negative evidence from cases that are merely unreviewed.
- Report which labels are provisional, delayed or censored.

A propensity correction is only as credible as the logging and modelling of the review process.

## A simple SCAR illustration

```bash
python -m pip install numpy scikit-learn
```

```python
import numpy as np
from sklearn.linear_model import LogisticRegression

rng = np.random.default_rng(55)
X = rng.normal(size=(6000, 3))

logit = -3.2 + 1.2 * X[:, 0] - 0.8 * X[:, 1] + 0.5 * X[:, 2]
true_probability = 1 / (1 + np.exp(-logit))
true_event = rng.binomial(1, true_probability)

# Under SCAR, each true positive is labelled with the same chance.
label_propensity = 0.65
labelled_positive = rng.binomial(
    1,
    label_propensity * true_event,
)

pu_model = LogisticRegression(max_iter=1000)
pu_model.fit(X, labelled_positive)

# This predicts P(labelled positive | X), not P(event | X).
label_probability = pu_model.predict_proba(X)[:, 1]
estimated_event_probability = np.clip(
    label_probability / label_propensity,
    0,
    1,
)

print("True event prevalence:", round(true_event.mean(), 3))
print("Observed positive-label rate:", round(labelled_positive.mean(), 3))
print("Mean corrected probability:", round(estimated_event_probability.mean(), 3))
```

With the fixed seed, true prevalence is about 0.088, the observed labelled-positive rate is about 0.058 and the mean corrected probability is about 0.089. This is expected under the deliberately simulated SCAR process. It is not evidence that SCAR holds in a real application.

## Contaminated normal reference data

A novelty detector may be trained on a dataset believed to contain only normal examples. In practice, the reference set can contain undetected faults, fraud or rare operating regimes. These examples can distort the learned notion of normality.

A dangerous response is to remove every high-scoring training observation automatically. That can erase a legitimate rare mode or reinforce an existing detector's blind spots.

A safer workflow is:

1. Preserve the original reference data and its version.
2. Score candidate contamination, but do not delete records automatically.
3. Review a sample of high, medium and low scores.
4. Keep confirmed normal, confirmed event and unresolved records distinct.
5. Use domain-approved rules to exclude known faults from a new reference version.
6. Compare the old and new detector on a fixed evaluation period.

![Potential reference contamination is reviewed and versioned rather than removed solely because a detector flagged it.](./05-contaminated-reference-loop.svg)

## Common mistakes

- **Treating every unlabelled row as a negative.** It may contain an undiscovered positive.
- **Assuming SCAR without evidence.** Review processes are often selective.
- **Correcting by a constant propensity when propensity varies.** Model or redesign the selection process.
- **Deleting all high-scoring reference examples.** Some are valid rare modes.
- **Mixing unresolved reviews with confirmed negatives.** Preserve label status and provenance.
- **Using historical detector alerts as unbiased labels.** The previous model shapes what gets inspected.

## Practical exercise

A security team has 400 confirmed attacks and 2 million unlabelled sessions. Analysts historically investigate only the top 0.5% of a risk score.

1. Why is the unlabelled pool not a verified negative class?
2. Is SCAR likely to hold? Explain.
3. What information should the team log about review selection?
4. Propose an audit-sampling design that can reveal missed attacks.
5. Explain why deleting all high-scoring reference examples is unsafe.

### Answer guidance

High-risk sessions have a much higher chance of review, so label selection depends on the score and likely violates SCAR. Record review probabilities and sample some sessions independently of the existing score. Retain original reference data and use reviewed, versioned decisions rather than automatic deletion.

## Summary

PU learning distinguishes confirmed positive labels from an unlabelled mixture. Under SCAR, the label probability is a constant fraction of the event probability, but this assumption often fails when reviews are selective. Log the labelling process, audit unreviewed cases and keep unresolved labels distinct. Potential contamination in a normal reference set should be investigated and versioned, not deleted solely because a detector flags it.

## Key terminology

| Term | Meaning |
|---|---|
| Positive–unlabelled learning | Learning when only some positives are labelled and the remainder is unlabelled. |
| SCAR | Selected Completely At Random; constant labelling probability among positives. |
| Label propensity | Probability that an example receives an observed label under the review process. |
| Selection bias | Distortion caused when review or labelling probability depends on the example. |
| Contaminated reference | A presumed-normal training set that includes unrecognised events or anomalies. |
| Censored label | An outcome not yet observed or not fully resolved. |

## Knowledge check

1. How does an unlabelled observation differ from a confirmed negative?
2. What does SCAR assume?
3. Why does score-based review violate a constant propensity assumption?
4. What does the simple PU correction estimate?
5. Why should potential reference contamination be versioned and reviewed?

### Answers

1. Its true class is unknown.
2. All true positives have the same chance of being labelled, independent of features.
3. The chance of being labelled changes with the score and related features.
4. It estimates event probability under a model for positive-label probability and a known SCAR propensity.
5. Automatic removal can erase valid modes and make future evaluation irreproducible.
