---
lesson_id: MACHINE-LEARNING-EXP14-L06
title: "Score Fusion and Diverse Rare-Event Review Queues"
chapter_id: MACHINE-LEARNING-EXP14
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 60
order: 6
tags: "score-fusion,rank-aggregation,detector-ensemble,review-queue,diversity"
---

# Score Fusion and Diverse Rare-Event Review Queues

## Why this matters

Different anomaly detectors can identify different kinds of unusual behaviour. One detector may be good at large global deviations; another may reveal local density changes; a third may respond to unusual combinations of features. Their raw scores often use incompatible scales.

A score of 0.8 from one model is not necessarily comparable with 0.8 from another. Combining raw values without checking direction and scale can let one model dominate for numerical reasons rather than useful evidence.

This lesson develops rank-based fusion and queue diversity. Chapter 13 compared detector assumptions; here the focus is on combining their evidence and deciding which cases should be shown together to human reviewers.

## Learning objectives

- Explain why raw anomaly scores may not be directly comparable.
- Convert detector scores to a common percentile-rank scale.
- Compare mean-rank and maximum-rank fusion.
- Explain detector correlation and complementary coverage.
- Build a review queue with entity and event diversity constraints.
- Evaluate fusion on an untouched, time-aware sample.

## Prerequisites

Understand detector score direction, ranking and precision-at-k from Chapter 13.

## Orient and normalise scores

Before fusion, decide whether larger or smaller values mean more unusual. Reverse scores where required. Then transform each detector output to a percentile rank between zero and one.

For score j, a rank transform approximates the fraction of reference examples whose score is no greater than the new score. This makes scores comparable by ordering, not by probability.

Common fusion strategies include:

- **Mean rank:** reward observations consistently high across detectors.
- **Maximum rank:** allow one detector to nominate a case strongly.
- **Weighted rank:** give more influence to detectors with stronger validated coverage.
- **Consensus:** require more than one detector to exceed a validation-derived rank.

No fusion rule is universally best. Mean rank can suppress a specialised detector that catches a rare subtype. Maximum rank can increase false alerts when one model is noisy.

![Detector outputs are oriented, converted to ranks and fused only after each score's meaning is checked.](./06-rank-fusion.svg)

## Detector diversity matters

Three highly correlated detectors may contribute almost the same evidence. A collection of different algorithm names is not necessarily a diverse ensemble. Compare error overlap and the types of events each detector finds.

A practical investigation should ask:

- Does one detector catch cases missed by the others?
- Are the detectors trained on different feature views or operating assumptions?
- Does fusion improve the metric that matters on a separate evaluation period?
- Does the queue contain repeated alerts from the same entity or one long incident?
- Can reviewers see which detectors contributed to a case?

## A synthetic heterogeneous-anomaly example

```bash
python -m pip install numpy scipy
```

```python
import numpy as np
from scipy.stats import rankdata

rng = np.random.default_rng(68)
number_of_rows = 6000
features = rng.normal(size=(number_of_rows, 3))
event = np.zeros(number_of_rows, dtype=int)

# Three rare subtypes affect different feature directions.
indices = np.arange(number_of_rows)
rng.shuffle(indices)
anomaly_indices = indices[:180]
event[anomaly_indices] = 1

for feature in range(3):
    subtype = anomaly_indices[feature * 60:(feature + 1) * 60]
    features[subtype, feature] += 3.0

rank_scores = np.column_stack([
    rankdata(features[:, column]) / number_of_rows
    for column in range(3)
])

max_rank = rank_scores.max(axis=1)
mean_rank = rank_scores.mean(axis=1)

for name, scores in [
    ("detector 1", rank_scores[:, 0]),
    ("detector 2", rank_scores[:, 1]),
    ("detector 3", rank_scores[:, 2]),
    ("mean-rank fusion", mean_rank),
    ("max-rank fusion", max_rank),
]:
    top = np.argsort(scores)[::-1][:150]
    print(name, "precision@150 =", round(event[top].mean(), 3))
```

With the fixed seed, each specialised detector has precision@150 close to 0.35. Mean-rank fusion is about 0.12, while maximum-rank fusion is about 0.73. This deliberately constructed example has three anomaly subtypes, each unusual in a different feature. It illustrates why a consensus-style mean can suppress a valid specialist signal. It does not prove that maximum fusion is better on real data.

![A review queue can be diversified by entity and incident after scores have been fused.](./06-diverse-review-queue.svg)

## Build a useful review queue

A simple queue can rank cases by fused score, then enforce constraints such as:

- At most a small number of cases per entity in one review batch.
- One representative alert per open incident, with additional evidence attached.
- Reserved slots for high-priority rules or known event subtypes.
- A random audit sample from medium and low scores.
- Separate routes for immediate safety issues and routine investigations.

The goal is not to hide low-ranked cases. The queue should preserve score and audit information so the team can later inspect the full population and estimate missed-event rates.

## Avoid common fusion errors

- **Combining unaligned raw scores.** Reverse and scale scores before fusion.
- **Calling ranks probabilities.** Percentile ranks express order, not event probability.
- **Assuming more detectors always help.** Correlated models can add complexity without coverage.
- **Choosing weights on the final test set.** Select them on development data.
- **Allowing one entity to fill the queue.** Apply transparent diversity rules.
- **Discarding component scores.** Reviewers need to understand which detector contributed.

## Practical exercise

A system has three detectors. Model A finds unusual amounts, Model B finds unusual account behaviour and Model C finds unusual geographic transitions.

1. Explain why raw scores should not be added.
2. Compare mean-rank and maximum-rank fusion for complementary detectors.
3. Define how weights or fusion rule will be chosen without using the final test period.
4. Design a 50-case review batch with entity diversity and random audit slots.
5. State which component scores and model versions should be shown to reviewers.

### Answer guidance

Align score direction and convert to percentile ranks or another validated common scale. Choose the fusion rule using development periods and subtype-aware metrics. Keep a record of component ranks, fused score, model version, entity and incident grouping. A queue should include random audit cases so unflagged events can be discovered.

## Summary

Score fusion requires consistent orientation and a common scale. Rank aggregation is useful when model scores are incomparable, but each fusion rule has trade-offs. Evaluate detector diversity empirically, keep component scores and design the final queue to avoid duplicates or one-entity domination. A fused ranking is an attention-allocation tool, not a calibrated event probability.

## Key terminology

| Term | Meaning |
|---|---|
| Rank fusion | Combining detector outputs after converting them to ranks. |
| Mean-rank fusion | Averaging percentile ranks from multiple detectors. |
| Maximum-rank fusion | Using the strongest percentile rank from any detector. |
| Detector diversity | Complementary detection behaviour rather than merely different model names. |
| Queue diversity | Restricting duplicate or concentrated cases in a review batch. |
| Component score | Original output from one detector before fusion. |

## Knowledge check

1. Why are raw scores often unsuitable for direct fusion?
2. What does a percentile rank mean?
3. When might maximum-rank fusion be useful?
4. What is the danger of highly correlated detectors?
5. Why include random audit cases in a review process?

### Answers

1. Score directions and scales may differ.
2. It indicates relative position within a reference score distribution, not a probability.
3. When specialised detectors capture different valid rare-event subtypes.
4. They may add little independent information while increasing complexity.
5. It helps reveal missed events among lower-ranked observations.
