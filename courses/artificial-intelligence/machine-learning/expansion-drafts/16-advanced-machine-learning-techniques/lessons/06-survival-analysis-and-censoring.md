---
lesson_id: MACHINE-LEARNING-EXP16-L06
title: "Survival Analysis: Time-to-Event and Censoring"
chapter_id: MACHINE-LEARNING-EXP16
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 65
order: 6
tags: "survival-analysis,time-to-event,right-censoring,kaplan-meier,cox-model"
---

# Survival Analysis: Time-to-Event and Censoring

## Why this matters

Many important questions are about time until something happens:
- How long until a machine fails?
- How long until a customer cancels?
- How long until a patient experiences a particular event?
- How long until a component needs replacement?

A normal regression model assumes that the outcome time is observed. A binary classifier may mark whether an event happened within a fixed period, but it loses information about when the event happened and may mishandle examples whose follow-up ends before the event occurs.

Survival analysis models time-to-event data and explicitly represents censoring.

## Learning objectives

- Define time-to-event, event indicator and right censoring.
- Explain why a censored observation is not the same as a non-event.
- Interpret a survival function.
- Calculate a Kaplan–Meier survival estimate.
- Fit and interpret a Cox proportional-hazards model.
- State the proportional-hazards and censoring assumptions that require checking.

## Prerequisites

You should understand probability, time-to-event outcomes, regression and the idea of a model coefficient. The Cox model is introduced here at a practical level; advanced survival diagnostics require further study.

## Time and event status

For each subject or object, survival data record:
- observed follow-up time,
- an indicator showing whether the event was observed,
- and any features used to explain differences in risk.

A right-censored observation means that the event had not been observed by the end of the available follow-up. The true event time is later than the observed follow-up time, or remains unknown.

It is incorrect to label every censored case as “the event never happened”. It is also incorrect to treat the observed censoring time as the true event time.

![Right censoring records the end of observation before an event is seen; the event time remains later or unknown.](./06-right-censoring-timeline.svg)

## The survival function

The survival function S(t) is the probability that the event time is later than time t.

The Kaplan–Meier estimator updates survival at each event time. At a time with d events among n people still at risk, the survival estimate is multiplied by (1 − d/n). Censored observations leave the risk set after their censoring time; they are not counted as events.

![The Kaplan–Meier survival curve steps down at event times and remains flat between event times.](./06-kaplan-meier-curve.svg)

The Kaplan–Meier estimator is non-parametric: it does not require a particular distribution for event times. A key assumption is that censoring is independent of the event time, at least conditional on the variables used in the analysis. Informative censoring can bias the estimate.

## Kaplan–Meier and Cox model example

The example simulates event times and independent right-censoring. It computes a Kaplan–Meier estimate for two groups, then fits a Cox proportional-hazards model using statsmodels.

Install:

~~~bash
python -m pip install numpy pandas scipy statsmodels
~~~

Run:

~~~python
import numpy as np
from statsmodels.duration.hazard_regression import PHReg

rng = np.random.default_rng(606)
n = 2500
feature = rng.normal(size=n)
true_beta = 0.7
baseline_rate = 0.08

event_time = rng.exponential(
    scale=1 / (baseline_rate * np.exp(true_beta * feature))
)
censor_time = rng.exponential(scale=1 / 0.045)

observed_time = np.minimum(event_time, censor_time)
event_observed = (event_time <= censor_time).astype(int)

def kaplan_meier(time, event, horizon):
    unique_event_times = np.sort(np.unique(time[event == 1]))
    survival = 1.0

    for event_time_value in unique_event_times:
        if event_time_value > horizon:
            break
        at_risk = np.sum(time >= event_time_value)
        events = np.sum(
            (time == event_time_value) & (event == 1)
        )
        survival *= 1 - events / at_risk

    return survival

group = feature >= 0
km_low = kaplan_meier(
    observed_time[~group],
    event_observed[~group],
    horizon=12,
)
km_high = kaplan_meier(
    observed_time[group],
    event_observed[group],
    horizon=12,
)

cox = PHReg(
    observed_time,
    feature[:, None],
    status=event_observed,
).fit()

hazard_ratio = float(np.exp(cox.params[0]))

print("Observed events:", int(event_observed.sum()))
print("Right-censored:", int((1 - event_observed).sum()))
print("KM survival at time 12, lower feature group:", round(km_low, 3))
print("KM survival at time 12, higher feature group:", round(km_high, 3))
print("Estimated Cox coefficient:", round(float(cox.params[0]), 3))
print("Estimated hazard ratio per feature unit:", round(hazard_ratio, 3))
~~~

With the fixed seed and statsmodels 0.14.6, 1,580 events and 920 right-censored observations are generated. The Cox coefficient is about 0.728, corresponding to a hazard ratio of about 2.071 for a one-unit increase in the feature.

A hazard ratio above one means a higher instantaneous event rate among subjects who have not yet experienced the event, under the proportional-hazards model. It is not a statement that the event time is halved or that the event probability doubles.

## The Cox proportional-hazards model

The Cox model expresses the hazard as a baseline hazard multiplied by an exponential function of the features:

hazard(t | x) = baseline_hazard(t) × exp(beta_1 x_1 + ... + beta_p x_p)

A coefficient is often reported as a hazard ratio after exponentiation. A hazard ratio of 2 means the model estimates twice the instantaneous hazard for a one-unit increase in the feature, holding the other modelled features constant.

The model is called semi-parametric because it estimates the feature effects while leaving the baseline hazard unspecified.

## Assumptions and diagnostics

Important assumptions include:
- censoring is independent of the event time conditional on the modelling setup,
- event times and censoring times are measured consistently,
- the proportional-hazards relationship is reasonable over time,
- the feature values are available at the intended prediction time,
- and important confounding or selection mechanisms are addressed.

The proportional-hazards assumption means that hazard ratios do not systematically change over time. It should be checked with appropriate diagnostics. If it fails, alternatives include time-varying effects, stratified Cox models or other survival models.

## Common mistakes

- **Treating censored cases as non-events.** Their event time is unknown after follow-up ends.
- **Treating censoring time as event time.** This creates false event information.
- **Ignoring the risk set.** Kaplan–Meier updates use subjects still under observation immediately before an event time.
- **Interpreting a hazard ratio as a probability ratio.** Hazard and event probability are different quantities.
- **Ignoring proportional hazards.** Cox coefficients may be misleading if effects vary substantially over time.
- **Assuming censoring is harmless.** Informative censoring can bias results.

## Practical exercise

A company tracks 200 machines. Some fail during the study; others are still working when the study ends.

1. Define the event and time origin.
2. Record observed time and event indicator for each machine.
3. Explain why machines still working at the study end are right-censored.
4. Estimate a Kaplan–Meier curve for two machine types.
5. Fit a Cox model using pre-study features.
6. Explain the hazard ratio in plain language.
7. State how you would check the proportional-hazards assumption.

### Answer guidance

The time origin must be consistent for all machines, and the failure definition must be precise. A machine still operating at the end is censored, not known never to fail. Interpret hazard ratios as relative instantaneous event rates under the model. Record assumptions and diagnostics before making an operational claim.

## Summary

Survival analysis models time until an event while accounting for observations whose event has not yet been seen. The Kaplan–Meier estimator describes event-free survival over time. The Cox model estimates feature associations with the hazard. Censoring and proportional-hazards assumptions are central and must be checked before interpreting results.

## Key terminology

| Term | Meaning |
|---|---|
| Time-to-event | Elapsed time from a defined origin to a specified event. |
| Right censoring | Follow-up ends before the event is observed. |
| Survival function | Probability that the event time exceeds a specified time. |
| Hazard | Instantaneous event rate among those who have not yet experienced the event. |
| Kaplan–Meier estimator | Non-parametric estimate of the survival function. |
| Cox model | Semi-parametric proportional-hazards model. |
| Hazard ratio | Ratio of hazards associated with a change in a feature or group. |

## Knowledge check

1. What does right censoring mean?
2. Why is a censored observation not a negative label?
3. What does the Kaplan–Meier estimator calculate?
4. How should a hazard ratio of 2 be interpreted?
5. What does proportional hazards assume?

### Answers

1. The event has not been observed before follow-up ends.
2. The event may occur later; its true time is unknown.
3. The survival probability over time using event times and risk sets.
4. Twice the instantaneous event rate for the specified covariate change, under the model and holding other variables fixed.
5. Hazard ratios remain constant over time for the modelled covariate effects.

## Further reading

- [Statsmodels: Proportional Hazards Regression](https://www.statsmodels.org/stable/duration.html)
- [R Survival Analysis: Introduction](https://www.statlearning.com/)
- [Lifelines: Survival analysis in Python](https://lifelines.readthedocs.io/)
