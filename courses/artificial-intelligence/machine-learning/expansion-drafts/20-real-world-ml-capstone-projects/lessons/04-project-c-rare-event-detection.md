---
lesson_id: MACHINE-LEARNING-EXP20-L04
title: "Project C: Rare-Event Detection"
chapter_id: MACHINE-LEARNING-EXP20
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 80
order: 4
tags: "rare-event-capstone,anomaly-detection,sensor-data,event-evaluation,threshold-calibration"
---

# Project C: Rare-Event Detection

## Why this matters

In operational data, a rare event may last several minutes or hours. A detector can produce many point-level alerts for one incident, or a few isolated alerts that never correspond to a meaningful event. Measuring only point accuracy can hide both problems.

This capstone builds a synthetic sensor-monitoring workflow. It learns a normal reference pattern, calibrates a threshold on a separate normal period, scores a later period, groups point alerts into episodes and evaluates those episodes against known simulated events.

This lesson applies the advanced rare-event methods from Chapter 14 to a complete portfolio project. It does not replace that chapter's deeper treatment of extreme-value methods, conditional baselines and incomplete labels.

## Learning objectives

- Define point observations and event episodes.
- Separate reference fitting, threshold calibration and final evaluation periods.
- Build a simple conditional robust baseline.
- Calibrate an alert threshold without using evaluation labels.
- Group adjacent point alerts into episodes.
- Evaluate event recall, false episodes and detection delay.

## Prerequisites

You should understand anomaly scores, median and median absolute deviation, chronological splits and basic pandas grouping. Chapter 14 covers the deeper rare-event method-selection and calibration issues.

## Project brief

A maintenance team receives sensor readings from two assets. The project goal is to identify unusual operating episodes for technician review. A high score means “investigate”; it does not establish that equipment has failed.

The three time periods have different roles:

- **Reference:** learn the normal level for each asset and time-of-day.
- **Calibration:** choose an alert threshold using a later period expected to contain normal operation.
- **Evaluation:** measure detection on a held-out future period containing the simulated events.

No evaluation labels are used to tune the baseline or threshold.

![Project C separates baseline reference, threshold calibration and event-level evaluation.](./04-rare-event-workflow.svg)

## Generate the sensor data

The synthetic example creates a daily operating pattern for two assets with different normal levels. Rare upward shifts are injected only into the evaluation period.

~~~python
import numpy as np
import pandas as pd

rng = np.random.default_rng(2041)
n = 1200
times = np.arange(n)
assets = []

for asset_name, normal_level in [("A", 45.0), ("B", 70.0)]:
    hour = times % 24
    pattern = 3.5 * np.sin(2 * np.pi * hour / 24)
    values = normal_level + pattern + rng.normal(0, 1.0, n)
    labels = np.zeros(n, dtype=int)

    if asset_name == "A":
        events = [(820, 826), (1090, 1095)]
    else:
        events = [(940, 949)]

    for start, stop in events:
        values[start:stop] += 9.0
        labels[start:stop] = 1

    assets.append(pd.DataFrame({
        "asset": asset_name,
        "time": times,
        "hour": hour,
        "value": values,
        "true_event": labels,
    }))

data = pd.concat(assets, ignore_index=True)
print(data.groupby("asset")["true_event"].sum())
~~~

## Fit a conditional robust reference

A single global mean would treat both assets as if they had the same operating level. Instead, estimate a median and median absolute deviation for each asset and hour using only the reference period.

The median absolute deviation (MAD) is a robust measure of spread. A score based on absolute deviation from the median can highlight unusual values without relying on a normal-distribution assumption. The score is still only a ranking signal, not a calibrated probability of failure.

~~~python
reference = data[data["time"] < 500].copy()
calibration = data[
    (data["time"] >= 500) & (data["time"] < 800)
].copy()
evaluation = data[data["time"] >= 800].copy()

baseline = reference.groupby(
    ["asset", "hour"]
)["value"].agg(median="median").reset_index()

reference_scored = reference.merge(
    baseline, on=["asset", "hour"], how="left"
)
reference_scored["absolute_residual"] = (
    reference_scored["value"] - reference_scored["median"]
).abs()

spread = reference_scored.groupby(
    ["asset", "hour"]
)["absolute_residual"].median().rename("mad").reset_index()

baseline = baseline.merge(
    spread, on=["asset", "hour"], how="left"
)
baseline["scale"] = (1.4826 * baseline["mad"]).clip(lower=0.2)

def add_score(frame):
    result = frame.merge(
        baseline[["asset", "hour", "median", "scale"]],
        on=["asset", "hour"],
        how="left",
    )
    result["score"] = (
        result["value"] - result["median"]
    ) / result["scale"]
    return result

calibration_scored = add_score(calibration)
evaluation_scored = add_score(evaluation)
~~~

## Calibrate the threshold on a separate period

For this demonstration, select the 99th percentile of scores in the calibration window. The calibration window has no injected synthetic events. In a real project, that assumption needs evidence; an apparently normal period may contain unknown incidents or contamination.

~~~python
threshold = float(calibration_scored["score"].quantile(0.99))
evaluation_scored["point_alert"] = (
    evaluation_scored["score"] >= threshold
).astype(int)

print("Threshold:", round(threshold, 2))
print("Evaluation point alerts:", int(evaluation_scored["point_alert"].sum()))
~~~

Do not inspect evaluation labels to select this threshold. The evaluation period is held out to test the chosen design.

## Group point alerts into episodes

Several consecutive alerts may correspond to one operational incident. This example groups consecutive time indices for each asset into an alert episode. A real project might merge short gaps, require a minimum duration or incorporate a cooldown period, but those rules must be set before final evaluation.

![Point-level threshold alerts are converted into asset-specific event episodes for operational evaluation.](./04-point-alerts-to-episodes.svg)

~~~python
def build_episodes(frame):
    episodes = []
    for asset_name, group in frame.groupby("asset"):
        alerts = group.loc[group["point_alert"] == 1, "time"].sort_values().to_numpy()
        if len(alerts) == 0:
            continue

        start = previous = int(alerts[0])
        for raw_time in alerts[1:]:
            current = int(raw_time)
            if current != previous + 1:
                episodes.append({
                    "asset": asset_name,
                    "start": start,
                    "end": previous,
                })
                start = current
            previous = current

        episodes.append({
            "asset": asset_name,
            "start": start,
            "end": previous,
        })
    return pd.DataFrame(episodes)

predicted_episodes = build_episodes(evaluation_scored)
true_episodes = pd.DataFrame([
    {"asset": "A", "start": 820, "end": 825},
    {"asset": "A", "start": 1090, "end": 1094},
    {"asset": "B", "start": 940, "end": 948},
])
print(predicted_episodes)
~~~

## Evaluate events, not just points

A predicted episode counts as a detected event if it overlaps a true episode from the same asset. An alert episode that overlaps no true event is a false episode. This simple matching method can count one predicted episode as matching more than one true episode if events overlap; a production evaluation should use an explicit one-to-one matching rule and a defined tolerance window.

~~~python
def event_metrics(predicted, truth):
    matched = set()
    delays = []
    false_episodes = 0

    for row in predicted.itertuples(index=False):
        candidates = truth[
            (truth["asset"] == row.asset)
            & (truth["start"] <= row.end)
            & (truth["end"] >= row.start)
        ]
        if candidates.empty:
            false_episodes += 1
        else:
            index = int(candidates.index[0])
            matched.add(index)
            delays.append(max(0, int(row.start - candidates.loc[index, "start"])))

    recall = len(matched) / len(truth) if len(truth) else float("nan")
    return {
        "detected_events": len(matched),
        "true_events": len(truth),
        "event_recall": recall,
        "false_episodes": false_episodes,
        "mean_detection_delay": float(np.mean(delays)) if delays else float("nan"),
    }

print(event_metrics(predicted_episodes, true_episodes))
~~~

For a serious project, use a one-to-one assignment between predicted and true events, define the allowed early/late matching tolerance and report missed-event duration as well as detection delay. Also report false episodes per unit of operating time so that alert burden can be compared between systems.

## Operational interpretation

A technician review queue needs more than an anomaly score. Include asset, time interval, peak score, alert episode duration and the baseline version. Feedback from reviewers should distinguish confirmed issues, benign changes, sensor faults and unresolved cases.

A score threshold chosen from a reference distribution is not a guarantee that every alert matters. It is a decision setting that must be reviewed against the cost of missed events and false alarms.

## Common mistakes

- Fitting a normal baseline with evaluation-period values.
- Choosing the threshold after checking evaluation event labels.
- Evaluating point-level accuracy when the task is episode review.
- Counting each adjacent alert as a separate maintenance incident.
- Failing to report false episodes and alert burden.
- Treating a high anomaly score as a confirmed equipment fault.
- Ignoring unknown incidents in the calibration period.

## Practical exercise

Change the calibration percentile from 0.99 to 0.995 and 0.98. Compare point alerts, event recall, false episodes and detection delay. Add a one-to-one event matching rule and describe how your result differs from the simple overlap function.

## Knowledge check

1. Why are reference, calibration and evaluation periods kept separate?
2. Why might a conditional asset-hour baseline be better than one global baseline?
3. What does episode grouping add to point-level alerts?
4. Why must a matching rule be defined before event-level evaluation?
5. Why is an anomaly alert not proof of a real fault?

## Summary

Project C builds a rare-event review workflow using a conditional robust baseline, a separate calibration period, point scoring and event episodes. Event-level recall, false alert episodes and detection delay are more informative than point accuracy alone. The output is a review signal that needs operational confirmation.

## Further reading

- Machine Learning Chapter 14 — Advanced Anomaly Detection and Rare-Event Learning.
- scikit-learn documentation — anomaly detection and evaluation.
- NIST engineering guidance on measurement systems and operational reliability.
