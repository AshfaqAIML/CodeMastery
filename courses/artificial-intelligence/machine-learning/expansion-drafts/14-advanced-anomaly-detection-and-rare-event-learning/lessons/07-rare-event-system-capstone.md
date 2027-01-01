---
lesson_id: MACHINE-LEARNING-EXP14-L07
title: "Capstone: A Rare-Event Detection and Monitoring System"
chapter_id: MACHINE-LEARNING-EXP14
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 70
order: 7
tags: "rare-event-capstone,conditional-baseline,calibration,event-evaluation,monitoring"
---

# Capstone: A Rare-Event Detection and Monitoring System

## Why this matters

An operational rare-event detector is a pipeline, not one estimator. It defines what matters, represents normal behaviour, calibrates scores, converts points into incidents, routes work to reviewers and records outcomes. A technically accurate point detector can still fail when it produces duplicate alerts, uses the wrong baseline or cannot be evaluated honestly.

This capstone combines the advanced topics in this chapter. It is a compact synthetic exercise rather than a production-ready monitoring service.

## Learning objectives

- Define event and observation units.
- Fit conditional robust baselines on a reference period only.
- Select a threshold on a separate normal calibration period.
- Score a later evaluation period without fitting on it.
- Convert point alerts into event episodes.
- Evaluate detection at event level and identify false episodes.
- Describe the feedback and monitoring information required after deployment.

## Prerequisites

Complete Lessons 1–6 and earlier machine-learning chapters on chronological evaluation, preprocessing and anomaly detection.

## System design

The workflow separates data into three chronological roles:

1. **Reference period:** fit the baseline for each asset and hour-of-day.
2. **Calibration period:** estimate the score distribution and choose an alert threshold.
3. **Evaluation period:** measure performance once the design is fixed.

The reference period must not include the later evaluation events. Threshold selection must not inspect evaluation labels. In a real application, split boundaries should also respect entity, incident and prediction horizon to avoid leakage.

![The capstone separates reference fitting, calibration, evaluation and human review.](./07-rare-event-system-architecture.svg)

## Build the synthetic monitoring data

The example creates two assets with different normal operating levels and a daily pattern. Three rare incidents are injected into the later evaluation period. The conditional baseline uses each asset's reference median for each hour. A robust score is calibrated against a later period that contains no injected events.

```bash
python -m pip install numpy pandas
```

```python
import numpy as np
import pandas as pd

rng = np.random.default_rng(1407)
number_of_hours = 720
time = np.arange(number_of_hours)
asset = np.where(time % 2 == 0, "A", "B")
hour = time % 24

normal_level = np.where(asset == "A", 50.0, 75.0)
daily_pattern = 5 * np.sin(2 * np.pi * hour / 24)
value = normal_level + daily_pattern + rng.normal(0, 1.2, number_of_hours)

true_event = np.zeros(number_of_hours, dtype=int)
for start, stop, target_asset in [
    (520, 525, "A"),
    (620, 630, "B"),
    (700, 704, "A"),
]:
    affected = (
        (time >= start)
        & (time < stop)
        & (asset == target_asset)
    )
    value[affected] += 10
    true_event[affected] = 1

data = pd.DataFrame({
    "time": time,
    "asset": asset,
    "hour": hour,
    "value": value,
    "true_event": true_event,
})

reference = data[data["time"] < 336]
calibration = data[
    (data["time"] >= 336) & (data["time"] < 480)
]
evaluation = data[data["time"] >= 480].copy()

baseline = reference.groupby(
    ["asset", "hour"]
)["value"].agg(
    median="median",
    mad=lambda x: np.median(np.abs(x - np.median(x))),
)

def anomaly_score(frame):
    joined = frame.join(baseline, on=["asset", "hour"])
    scale = np.maximum(joined["mad"], 0.3)
    return 0.6745 * np.abs(
        joined["value"] - joined["median"]
    ) / scale

calibration_scores = anomaly_score(calibration)
evaluation_scores = anomaly_score(evaluation)

# The 99.5th percentile is a teaching choice, not a universal rule.
threshold = float(np.quantile(calibration_scores, 0.995))
point_alert = evaluation_scores.to_numpy() >= threshold

# Merge alerts separated by at most one quiet sample.
episodes = []
for index in np.flatnonzero(point_alert):
    absolute_index = int(index + 480)
    if (
        not episodes
        or absolute_index - episodes[-1][-1] > 2
    ):
        episodes.append([absolute_index])
    else:
        episodes[-1].append(absolute_index)

episode_intervals = [
    (episode[0], episode[-1])
    for episode in episodes
]

labelled_events = [(520, 524), (620, 629), (700, 703)]
matched = sum(
    any(
        not (end < start or begin > stop)
        for begin, end in episode_intervals
    )
    for start, stop in labelled_events
)

print("Calibration threshold:", round(threshold, 3))
print("Point alerts:", int(point_alert.sum()))
print("Alert episodes:", len(episode_intervals))
print("Labelled events matched:", matched, "of", len(labelled_events))
print("Episode intervals:", episode_intervals)
```

With the fixed seed and pandas 2.2.3, the threshold is approximately 4.753. The evaluation period contains 11 point alerts, which become four alert episodes; all three injected event windows overlap at least one episode. One episode is a false alert. The result is specific to this artificial setup and should not be treated as expected production performance.

## Interpret the result

The example demonstrates four separate design decisions:

- The asset and hour-of-day baseline accounts for two operating levels and a repeating daily pattern.
- The reference period fits the conditional medians and MAD values.
- The later calibration period selects a score threshold without using evaluation labels.
- The evaluation period is scored once, then grouped into event episodes.

The injected event labels are used only after the alerts are created to evaluate event matching. They are not used to fit the baselines or select the threshold.

![A review record keeps an alert episode, model evidence and the eventual human outcome distinct.](./07-event-review-outcomes.svg)

## Monitoring after the capstone

A live system should monitor more than total alert count. Record:

- Point-score distributions by asset and operating regime.
- Number of alert episodes per exposure period.
- Detection delay and duplicate-notification rate.
- Baseline fallback frequency and new-entity rate.
- Review outcomes, unresolved cases and time-to-review.
- Confirmed missed events from random audits.
- Version of data, feature logic, baseline, threshold and event policy.

An increase in alert volume may indicate a real rise in incidents, a sensor change, a data pipeline defect or normal seasonality. Do not automatically retrain or raise a threshold just to make the queue smaller.

## Capstone report

Include the event definition, units and denominator; chronological split boundaries; conditional baseline logic; threshold selection method; point and event metrics; false-event rate; sample review records; monitoring plan; dependency versions; and known limitations.

## Common mistakes

- **Fitting the baseline on the full dataset.** The later evaluation period would influence the reference.
- **Choosing the threshold after viewing event labels.** Keep the evaluation period untouched.
- **Using a single global threshold without checking score comparability.** Group-specific score distributions may differ.
- **Counting every point alert as an incident.** Apply a documented event grouping rule.
- **Reporting only event recall.** Include false episodes and detection delay.
- **Treating synthetic anomalies as representative.** Real event mechanisms may be different.

## Practical exercise

Extend the example by adding a third asset with a cold-start baseline, a seasonal regime change, group-specific calibration or a fourth injected incident that lasts only one sample. Explain which part of the system changes and which evaluation period remains untouched.

## Summary

A rare-event system connects a precise event definition, conditional baseline, independent calibration period, event-level alert policy and human review. The capstone demonstrates a leakage-aware workflow on synthetic data. A deployment design must additionally monitor score and alert distributions, collect delayed outcomes and preserve every version that influences a decision.

## Key terminology

| Term | Meaning |
|---|---|
| Reference period | Historical data used to fit the normal baseline. |
| Calibration period | Separate data used to select the alert threshold. |
| Evaluation period | Later held-out data used for final assessment. |
| Conditional score | Score relative to an entity or regime-specific reference. |
| Alert episode | Grouped interval of point alerts. |
| Review record | Evidence and outcome attached to an alert after human investigation. |
| Monitoring signal | Statistic used to detect changes in data, scores, alerts or review outcomes. |

## Knowledge check

1. Why are reference, calibration and evaluation periods separated?
2. Which data is used to fit the asset-hour baseline?
3. Why is event-level recall different from point-level recall?
4. What should be monitored besides total alert volume?
5. Why should the threshold not be changed simply to reduce the number of alerts?

### Answers

1. To prevent fitting and threshold selection from using final evaluation information.
2. Only the earlier reference period.
3. Multiple point alerts can belong to one incident, and one event may be missed even if unrelated points are flagged.
4. Score distributions, event rates, delays, fallbacks, review outcomes, unresolved cases and random-audit findings.
5. A smaller queue may hide real events and may reflect process or sensor changes rather than improved detection.
