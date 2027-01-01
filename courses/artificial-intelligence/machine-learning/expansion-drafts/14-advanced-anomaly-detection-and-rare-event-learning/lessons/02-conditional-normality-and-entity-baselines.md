---
lesson_id: MACHINE-LEARNING-EXP14-L02
title: "Conditional Normality: Baselines by Entity and Operating Regime"
chapter_id: MACHINE-LEARNING-EXP14
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 60
order: 2
tags: "conditional-baseline,group-baseline,robust-statistics,entity"
---

# Conditional Normality: Baselines by Entity and Operating Regime

## Why this matters

A temperature reading of 70 may be ordinary for one machine and unusual for another. A network service may have a high request rate during business hours and a low rate overnight. A single global baseline can hide deviations when normal behaviour differs systematically across entities or operating conditions.

Chapter 7 introduced the idea that context can change whether an observation is unusual. This lesson turns that idea into a practical modelling design: estimate normal behaviour conditionally, use robust statistics and define what to do when a group has too little history.

## Learning objectives

- Explain why one global baseline can conceal group-specific deviations.
- Build a robust group baseline using the median and median absolute deviation.
- Define minimum sample requirements and fallback levels.
- Avoid leakage when groups and operating regimes are estimated over time.
- Explain when group-specific models become too fragmented.
- Document cold-start behaviour for new or rare entities.

## Prerequisites

Understand robust scaling, medians, quantiles and anomaly scores from Chapters 7 and 13.

## Global unusualness versus conditional unusualness

Suppose three production lines have typical output levels near 10, 20 and 30 units. A global centre near 20 makes the normal readings from the first and third lines look unusual in opposite directions. A global spread can become so large that genuine within-line deviations are hidden.

The question is not “Is this value far from every value in the dataset?” It is “Is this value unusual for this entity under the operating conditions that apply now?”

![A global baseline mixes distinct normal groups; conditional baselines compare each observation with its own regime.](./02-global-vs-conditional-baseline.svg)

## A robust conditional score

For group g, calculate its reference median m and median absolute deviation:

MAD = median of the absolute distances from each value to m.

A robust standardised score is:

z = 0.6745 × (x − m) / MAD

The factor 0.6745 makes the score comparable to a standard-deviation scale for a normal distribution. It does not make every group Gaussian, and it does not turn the score into a probability.

When MAD is zero or nearly zero, use a documented floor, an alternative scale estimate or a domain tolerance. Do not silently divide by zero.

## A hierarchy for sparse groups

An exact group may not have enough examples. A practical fallback hierarchy can be:

1. Entity × operating regime × time-of-day.
2. Entity × operating regime.
3. Equipment family × operating regime.
4. Global reference baseline.

The hierarchy should use only information available at scoring time. Record which level produced the score. A new entity should not inherit an arbitrary detailed baseline from another entity without an explicit compatibility rule.

![Sparse group baselines fall back through a documented hierarchy instead of using unstable estimates.](./02-hierarchical-baseline-fallback.svg)

A more advanced design uses partial pooling: a small group estimate is shrunk toward a broader group estimate. This avoids the instability of a fully separate model for every tiny segment. The shrinkage strength should be estimated or validated rather than chosen after inspecting evaluation labels.

## Build per-group robust baselines

```bash
python -m pip install numpy
```

```python
import numpy as np

rng = np.random.default_rng(14)
groups = np.repeat(["A", "B", "C"], 400)
centres = {"A": 10, "B": 20, "C": 30}
values = np.concatenate([
    rng.normal(centres[group], 1, 400)
    for group in ["A", "B", "C"]
])

# Add eight unusual observations to the final group.
values[-8:] += np.array([5, 6, 7, 8, 9, 10, 11, 12])

global_median = np.median(values)
global_mad = np.median(np.abs(values - global_median))
global_score = 0.6745 * (values - global_median) / max(global_mad, 0.3)

conditional_score = np.zeros(len(values))
for group in ["A", "B", "C"]:
    mask = groups == group
    reference = values[mask]
    median = np.median(reference)
    mad = np.median(np.abs(reference - median))
    conditional_score[mask] = (
        0.6745 * (reference - median) / max(mad, 0.3)
    )

print("Global flags:", int((np.abs(global_score) > 3.5).sum()))
print("Conditional flags:", int((np.abs(conditional_score) > 3.5).sum()))
```

With the fixed seed, the global score flags 0 points, while the group-conditional score flags 8. This demonstrates why a global baseline can hide within-group deviations; it does not establish 3.5 as a universal cutoff.

## Time-safe fitting

For a production system, do not estimate a group's median using future records and then score its past. Define a reference period, fit group summaries there, and freeze or update them according to a documented schedule. Calibration and evaluation periods must remain separate.

Also examine whether group membership itself is reliable. A misclassified equipment type can create a misleading baseline. Treat missing group metadata as a known state, not as an implicit match to a random category.

## Common mistakes

- **Creating a baseline for every tiny group.** Small samples produce unstable estimates.
- **Using a single global baseline for clearly different regimes.** It can hide meaningful deviations.
- **Using future data to build historical baselines.** This leaks future operating conditions.
- **Treating a robust score as a probability.** It is a scale-relative deviation.
- **Ignoring zero MAD.** Apply a floor or fallback strategy.
- **Failing to record the fallback level.** Scores from different baseline levels may not be directly comparable.

## Practical exercise

A fleet contains 30 similar pumps, but five pumps operate at a higher pressure because of their installation. A new pump has only 12 days of history.

1. Explain why a global pressure threshold may be misleading.
2. Propose a baseline hierarchy for the fleet.
3. Decide what minimum history is required before using the pump-specific baseline.
4. Describe a safe fallback for the new pump.
5. Explain how the group baseline should be updated without leaking future information into historical evaluation.

### Answer guidance

Use pump-specific summaries only when adequate history exists. Otherwise fall back to a compatible installation or pump-family group, then to a global baseline if appropriate. Fit each version using data available before the scoring period and store the version used for every alert.

## Summary

Normality is often conditional on an entity, regime or time context. Robust group baselines can reveal deviations that a global score hides. The engineering challenge is to keep estimates stable: require enough examples, define fallback levels, consider partial pooling and fit summaries only with information available at scoring time.

## Key terminology

| Term | Meaning |
|---|---|
| Conditional baseline | Reference distribution estimated for a defined context or group. |
| MAD | Median absolute deviation, a robust measure of spread. |
| Partial pooling | Combining a group estimate with a broader population estimate. |
| Cold start | Scoring an entity with little or no historical data. |
| Fallback hierarchy | Ordered broader groups used when a detailed baseline is unsupported. |
| Baseline leakage | Using information from a future period to score an earlier period. |

## Knowledge check

1. Why can a global baseline hide anomalies?
2. How is MAD calculated?
3. Why should group-level models have a minimum sample requirement?
4. What is partial pooling intended to prevent?
5. Which baseline should be used when a new entity has no history?

### Answers

1. Different normal groups can have different centres and spreads.
2. It is the median of the absolute deviations from the group median.
3. Small groups yield unreliable location and scale estimates.
4. It reduces instability of independent estimates for sparse groups.
5. Use a documented compatible broader-group baseline and record the fallback level.
