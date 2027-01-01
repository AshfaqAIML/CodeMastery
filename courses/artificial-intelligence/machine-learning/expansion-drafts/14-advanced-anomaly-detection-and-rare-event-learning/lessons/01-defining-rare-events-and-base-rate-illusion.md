---
lesson_id: MACHINE-LEARNING-EXP14-L01
title: "Defining Rare Events and Correcting the Base-Rate Illusion"
chapter_id: MACHINE-LEARNING-EXP14
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 55
order: 1
tags: "rare-events,prevalence,base-rate,case-control,evaluation"
---

# Defining Rare Events and Correcting the Base-Rate Illusion

## Why this matters

A detector may look excellent in a balanced test sample and still create mostly false alerts in production. The reason may not be a broken algorithm. It may be a mismatch between event prevalence in the evaluation sample and prevalence in the population where the system operates.

Before selecting a model, define what counts as one event. A single unusual sensor reading, a ten-minute equipment incident and one failed production shift are not interchangeable labels. The unit of analysis determines the denominator, the meaning of recall and the workload implied by an alert.

This lesson develops prevalence-aware reasoning. It does not repeat the precision-at-k or threshold-selection tutorial from Chapter 13; it explains why the same model evidence can imply a different positive predictive value under a different base rate.

## Learning objectives

- Define an event unit, observation unit, exposure period and deduplication rule.
- Distinguish sample prevalence from deployment prevalence.
- Calculate positive predictive value from sensitivity, specificity and prevalence.
- Explain why case-control sampling changes raw precision.
- Identify when evaluation weights or prevalence correction are required.
- Report event counts and denominators clearly.

## Prerequisites

Complete Chapter 10 evaluation fundamentals and Chapter 13, Lesson 6. You should understand true positives, false positives, sensitivity and specificity.

## Start with the event definition

Write down four things before training:

1. **Observation unit:** one transaction, reading, account-day, machine-hour or session.
2. **Event unit:** the incident that matters to the user. Several flagged readings may belong to one incident.
3. **Exposure denominator:** the number of transactions, operating hours, devices or users at risk.
4. **Matching rule:** how close in time or entity an alert must be to count as detecting a labelled event.

For example, if a machine vibrates abnormally for twelve consecutive minutes, it may be one maintenance incident rather than twelve independent failures. Counting every minute as a separate positive can make recall look artificially high and can inflate the apparent number of events.

![An event can contain many observations; the event definition controls the evaluation denominator.](./01-event-unit-vs-observation.svg)

## The base-rate equation

Let pi be the event prevalence, Se sensitivity and Sp specificity. Positive predictive value is:

PPV = (Se × pi) / (Se × pi + (1 − Sp) × (1 − pi))

The false-positive rate is multiplied by the much larger normal population. When events are extremely rare, even a small false-positive rate can create more false alerts than true alerts.

Suppose an alert system has 85% sensitivity and 95% specificity. If event prevalence is 0.1%, its PPV is only about 1.7%. In a sample where 10% of records are positive, the same operating characteristics imply a PPV of about 65.4%. The test sample has not changed the detector; only the prevalence has changed.

![The same sensitivity and specificity produce different positive predictive values at different event prevalences.](./01-base-rate-precision.svg)

## Why balanced samples can mislead

Rare-event datasets are often assembled with case-control sampling: investigators keep most or all known positive cases and sample a manageable number of normal records. This can be useful for analysing positive cases, but the resulting class ratio is not the population ratio.

Do not report the raw precision from an artificially balanced sample as the deployment PPV. Options include:

- Evaluate on a representative chronological sample whenever possible.
- Preserve the sampling probability for each class and use inverse-probability weights.
- Recalculate PPV at a justified deployment prevalence, while stating that sensitivity and specificity are assumed to transfer.
- Report the observed sample prevalence alongside any corrected estimate.

Prevalence correction does not repair covariate shift, label errors or a changed event definition. It only addresses the class-prior difference under the assumptions used.

## A small base-rate calculation

```bash
python -m pip install numpy
```

```python
def positive_predictive_value(sensitivity, specificity, prevalence):
    numerator = sensitivity * prevalence
    false_positive_mass = (1 - specificity) * (1 - prevalence)
    return numerator / (numerator + false_positive_mass)

sensitivity = 0.85
specificity = 0.95

for prevalence in [0.001, 0.10]:
    ppv = positive_predictive_value(
        sensitivity,
        specificity,
        prevalence,
    )
    print(f"prevalence={prevalence:.1%} -> PPV={ppv:.1%}")
```

Expected output:

```text
prevalence=0.1% -> PPV=1.7%
prevalence=10.0% -> PPV=65.4%
```

This is a mathematical illustration, not a measured model result. It assumes that sensitivity and specificity remain the same in both populations.

## Reporting a rare-event result

A useful report includes the event definition, population period, number of events, number of normal observations, sampling design, prevalence, sensitivity, specificity, PPV, false alerts per exposure unit and event-matching rule.

For a review team, translate the rate into a workload estimate. “A 5% false-positive rate” is less informative than “about 50 false alerts per 1,000 operating hours” when the team works in operating hours.

## Common mistakes

- **Counting correlated readings as independent incidents.** Define the event window and entity first.
- **Using a balanced sample's precision as production precision.** Restore the deployment prevalence or use representative data.
- **Reporting only percentages.** Include counts and exposure denominators.
- **Assuming prevalence correction fixes every shift.** It does not correct changed feature distributions or label mechanisms.
- **Changing the positive label after evaluation.** Keep event definitions versioned and explicit.

## Practical exercise

A monitoring team evaluates a detector on 2,000 records containing 200 labelled incidents. It estimates sensitivity at 90% and specificity at 96%. In deployment, only 0.2% of records are expected to belong to an incident.

1. Calculate PPV in the evaluation sample.
2. Calculate PPV at deployment prevalence.
3. Explain why the two values differ.
4. State what extra information is required to report false alerts per 1,000 machine-hours.
5. Explain how a 15-reading equipment incident should be counted if the operational outcome is one maintenance case.

### Answer guidance

Use the PPV equation with the two different prevalences. The sample has 10% positives, whereas deployment has 0.2%. The denominator for false alerts per 1,000 machine-hours requires alert counts and total operating exposure. The 15 readings should normally be grouped into one incident if the event definition is a maintenance case.

## Summary

Rare-event evaluation begins with a precise event unit and a population denominator. Precision depends on prevalence as well as sensitivity and specificity. Case-control sampling can be valuable, but its raw precision is not a deployment estimate. Report counts, prevalence, exposure and matching rules so that model metrics correspond to the decision being made.

## Key terminology

| Term | Meaning |
|---|---|
| Prevalence | Proportion of population observations belonging to the event class. |
| Base rate | Underlying frequency of an event before considering a model alert. |
| PPV | Probability that an alerted observation is positive under the stated population and label definition. |
| Case-control sampling | A sample design that selects positive and negative cases at chosen rates. |
| Exposure denominator | Population at risk, such as machine-hours or transactions. |
| Event matching | A rule linking alerts to labelled incidents. |

## Knowledge check

1. Why does PPV depend on prevalence?
2. What is the difference between the observation unit and event unit?
3. Why can a balanced evaluation sample exaggerate production PPV?
4. Which assumptions are required for a simple prevalence correction?
5. Why should incident counts and exposure denominators accompany percentages?

### Answers

1. False positives arise from the much larger negative population, whose size depends on prevalence.
2. An observation is one recorded row; an event is the incident the organisation wants to detect.
3. The sampled positive fraction is higher than the deployment fraction.
4. Sensitivity and specificity must transfer to deployment, and the label definition must be consistent.
5. They translate metrics into real-world volume and workload.
