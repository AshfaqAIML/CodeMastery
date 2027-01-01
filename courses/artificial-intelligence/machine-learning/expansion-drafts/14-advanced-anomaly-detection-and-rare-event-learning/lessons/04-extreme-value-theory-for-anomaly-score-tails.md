---
lesson_id: MACHINE-LEARNING-EXP14-L04
title: "Extreme-Value Theory for Anomaly Score Tails"
chapter_id: MACHINE-LEARNING-EXP14
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 65
order: 4
tags: "extreme-value-theory,peaks-over-threshold,generalized-pareto,tail-calibration"
---

# Extreme-Value Theory for Anomaly Score Tails

## Why this matters

Many anomaly systems need a threshold for events that occur far less often than the typical data range. A fixed quantile can be difficult to estimate when the calibration sample contains only a few extreme observations. Extreme-value theory (EVT) provides a statistical framework for modelling the tail beyond a high threshold.

This lesson introduces the Peaks-Over-Threshold approach and the Generalized Pareto Distribution (GPD). EVT is not a magic threshold selector: it requires enough tail observations, a sufficiently stable process and careful diagnostics.

## Learning objectives

- Explain the difference between modelling the full score distribution and modelling its tail.
- Describe exceedances over a high threshold.
- Fit a Generalized Pareto Distribution to score excesses.
- Estimate a more extreme tail quantile under the model.
- Use threshold stability and sample-size diagnostics.
- State why EVT estimates should not be extrapolated blindly.

## Prerequisites

Understand score orientation, calibration samples, quantiles and threshold evaluation from Chapter 13.

## Peaks Over Threshold

Let S be a score where larger values mean more unusual. Choose a high threshold u and keep only observations where S exceeds u. The excess is Y = S − u, conditional on S exceeding u.

Under suitable conditions and for a sufficiently high u, the distribution of these excesses can be approximated by a Generalized Pareto Distribution:

G(y) = 1 − (1 + xi × y / beta) raised to (−1 / xi)

Here beta is the positive scale and xi is the shape parameter. The formula has a limiting exponential form when xi is zero. The support depends on the shape sign.

![Peaks Over Threshold keeps only observations above a high reference boundary and models their excess.](./04-peaks-over-threshold.svg)

The fitted model estimates the tail conditional on exceeding u. To estimate an unconditional score quantile, combine the conditional tail probability with the observed exceedance rate:

P(S > z) is approximately P(S > u) multiplied by the fitted probability that the excess exceeds z − u.

This extrapolation is only as credible as the tail fit and the stability of the scoring process.

## Threshold choice is a diagnostic question

A threshold that is too low includes the central distribution, where a GPD approximation may be poor. A threshold that is too high leaves very few excesses and makes the fit unstable.

Check several candidate thresholds. Useful diagnostics include:

- Number and fraction of exceedances.
- Stability of the fitted shape and scale parameters.
- Mean excess plots.
- Quantile or return-level stability.
- Sensitivity to a small change in the calibration period.
- Whether the score-generating process is stationary over the period used.

![Tail-model estimates should be checked across thresholds rather than trusting one fitted boundary.](./04-tail-threshold-stability.svg)

## Fit a GPD to a synthetic score tail

```bash
python -m pip install numpy scipy
```

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(44)
body = np.abs(rng.normal(0, 1, 20_000))
rare_tail = 3 + rng.exponential(scale=2.5, size=300)
scores = np.concatenate([body, rare_tail])

threshold = float(np.quantile(scores, 0.95))
excesses = scores[scores > threshold] - threshold

shape, location, scale = stats.genpareto.fit(
    excesses,
    floc=0,
)

tail_probability_at_threshold = float(np.mean(scores > threshold))
target_tail_probability = 0.001

estimated_score = threshold + stats.genpareto.isf(
    target_tail_probability / tail_probability_at_threshold,
    shape,
    loc=0,
    scale=scale,
)

print("Threshold:", round(threshold, 3))
print("Exceedances:", len(excesses))
print("Shape:", round(shape, 3))
print("Scale:", round(scale, 3))
print("Estimated 0.1% upper-tail score:", round(estimated_score, 3))
```

With the fixed seed and SciPy 1.17.0, the threshold is approximately 2.093, there are 1,015 exceedances, the fitted shape is about 0.715, the scale is about 0.548 and the estimated 0.1% upper-tail score is about 13.884. These values describe this artificial mixture, not a recommended production threshold.

## Operational cautions

The model assumes that the calibration tail is informative about the tail that will be seen later. A new machine mode, data pipeline change or seasonal shift can invalidate that assumption. Refit only under a documented policy and keep evaluation periods separate.

When exceedances are dependent, such as consecutive sensor scores during one event, the effective number of independent tail observations may be much smaller than the row count. Consider event declustering or a dependence-aware EVT design rather than pretending that every adjacent reading is independent.

Do not extrapolate many orders of magnitude beyond the observed data without strong domain justification. Report parameter uncertainty, threshold sensitivity and the number of tail observations.

## Common mistakes

- **Fitting EVT to all scores.** Peaks Over Threshold models excesses above a high boundary.
- **Choosing a threshold only because it yields a desired alert rate.** Tail diagnostics and operational costs both matter.
- **Ignoring dependence.** Consecutive readings can represent one event.
- **Using too few exceedances.** A complex tail fit cannot recover information that is absent.
- **Trusting one threshold.** Compare parameter and quantile stability.
- **Treating the extrapolated value as a guaranteed false-alarm rate.** It is a model-based estimate.

## Practical exercise

A detector produces 100,000 scores. You choose the 98th percentile as the POT threshold and obtain 2,000 excesses. A second threshold at the 99.5th percentile gives only 500 excesses. The fitted shape estimates differ substantially.

1. What does this instability suggest?
2. Which additional diagnostic plots would you inspect?
3. How could temporal dependence affect the number of independent excesses?
4. Why should the final evaluation period remain untouched?
5. What limitations should be recorded in the report?

### Answer guidance

The tail model may not have reached a stable region, or the sample may be too small or non-stationary. Inspect mean excess and parameter or quantile stability. Consecutive readings may belong to one event and reduce the effective sample size. The final period is needed to evaluate the selected procedure without threshold tuning on its labels.

## Summary

Peaks Over Threshold models excesses above a high score boundary with a Generalized Pareto Distribution. It can support tail-quantile estimation when assumptions and diagnostics are credible. Threshold stability, enough exceedances, dependence and process stationarity matter. EVT output is a statistical estimate with uncertainty, not an automatic production guarantee.

## Key terminology

| Term | Meaning |
|---|---|
| EVT | Statistical theory for extreme values and distribution tails. |
| POT | Peaks Over Threshold, a method that models observations above a high boundary. |
| Exceedance | An observation whose score is greater than the selected threshold. |
| Excess | Amount by which a score exceeds the threshold. |
| GPD | Generalized Pareto Distribution used to model threshold exceedances. |
| Shape parameter | Parameter controlling the tail form and support. |
| Declustering | Combining dependent exceedances into approximately independent extreme events. |

## Knowledge check

1. What data does a POT model fit?
2. What do the GPD shape and scale parameters describe?
3. Why compare several thresholds?
4. How can serial dependence mislead a tail fit?
5. Why is an EVT threshold not a guarantee?

### Answers

1. Excesses above a high threshold.
2. Shape controls tail behaviour; scale controls the spread of excesses.
3. To check whether the tail approximation and resulting estimates are stable.
4. Consecutive points may not provide independent tail evidence.
5. The estimate depends on model assumptions, calibration data and process stability.
