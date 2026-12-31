---
lesson_id: MACHINE-LEARNING-EXP06-L06
title: "Labels, Noise and Ground Truth"
chapter_id: MACHINE-LEARNING-EXP06
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 6
tags: "label-quality,label-noise,annotation,ground-truth,delayed-labels"
---

# Labels, Noise and Ground Truth

## Why this matters

A machine-learning model learns from the labels supplied to it. If a support ticket is labelled “Billing” by one reviewer and “Technical” by another, the model receives conflicting examples. If an order is labelled “on time” before its delivery is complete, the label may be wrong simply because the outcome has not happened yet.

A model cannot reliably learn a target that is not defined or measured consistently. Improving the labels may produce more value than changing the algorithm.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why labels may differ from the true or intended outcome.
- Distinguish random label noise from systematic labelling problems.
- Describe how annotation guidelines and adjudication improve consistency.
- Recognise delayed and incomplete outcomes.
- Create a practical label audit.
- Identify features that reveal the label or its post-outcome collection process.

## What do we mean by ground truth?

**Ground truth** is the best available reference outcome used to train or evaluate a model. It is not always a perfect fact. It may be a human judgement, a measurement, an operational record or a later verified event.

Examples:

- A medical image may be labelled by an expert reviewer.
- A support ticket may be assigned a category by an agent.
- A parcel may be labelled late using recorded arrival and promised times.
- A payment may be marked fraudulent after an investigation.

Each source has limitations. The label is only as reliable as its definition, measurement process and available evidence.

## Common sources of label problems

| Problem | What happens | Example |
|---|---|---|
| Ambiguous definition | People interpret a category differently | “Urgent” has no shared rule |
| Human disagreement | Reviewers give different labels to the same case | One ticket is Billing; another reviewer calls it Account |
| Measurement error | The outcome source records an inaccurate value | A clock is incorrectly configured |
| Delayed outcome | The label becomes known long after prediction | A fraud investigation takes several weeks |
| Incomplete follow-up | The outcome has not been observed for every example | Some orders are still in transit |
| Systematic bias | Some groups or situations are labelled differently | One support channel is less consistently reviewed |
| Weak label | A proxy rule supplies a rough label | A keyword rule marks every message containing “refund” as Billing |

Random errors may make the learning signal less clear. Systematic errors can teach the model a repeatable but incorrect pattern.

![Label problems can enter through ambiguous definitions, disagreement, measurement, delay or systematic bias.](./06-label-quality-sources.svg)

## Write annotation guidelines

An **annotation guideline** tells people how to assign labels. It should be specific enough that different reviewers can apply it consistently.

For a support-ticket classifier, a guideline might define:

- Billing: the main request concerns an invoice, charge, refund or payment.
- Technical: the main request concerns a product fault, error or setup issue.
- Account: the main request concerns login, identity or account access.
- Delivery: the main request concerns shipment or arrival status.
- Needs review: evidence is insufficient or the issue spans categories without a defined primary category.

The guideline should include positive examples, borderline cases and instructions for uncertainty. A reviewer should not be forced to guess when the information is insufficient.

## Measure agreement and resolve disagreements

If two people label the same sample, compare their decisions. A simple agreement percentage is the fraction of examples on which they chose the same label.

~~~python
import pandas as pd

review = pd.DataFrame({
    "ticket_id": ["T1", "T2", "T3", "T4", "T5", "T6"],
    "reviewer_a": ["Billing", "Technical", "Account", "Billing", "Delivery", "Technical"],
    "reviewer_b": ["Billing", "Technical", "Billing", "Billing", "Delivery", "Account"],
})

agreement = (review["reviewer_a"] == review["reviewer_b"]).mean()

disagreements = review.loc[
    review["reviewer_a"] != review["reviewer_b"]
]

print("Agreement:", round(agreement * 100, 1), "%")
print("Disagreements:")
print(disagreements)
~~~

This percentage is a starting diagnostic. It does not account for agreement that could occur by chance, and it does not explain which categories are confused. For more formal studies, measures such as Cohen's kappa may be considered when their assumptions match the annotation design.

A useful review process is:

1. Give reviewers a written guideline.
2. Ask multiple reviewers to label a shared sample independently.
3. Measure agreement and list disagreements.
4. Discuss recurring ambiguous cases.
5. Update the guideline with clear decisions.
6. Ask an authorised adjudicator to resolve unresolved cases.
7. Repeat a sample audit after the guideline changes.

Do not automatically discard every disagreement. It may reveal that the target concept is genuinely subjective or that the categories need to be redesigned.

## Delayed and incomplete labels

Some labels are only known after time has passed. A customer may cancel within 30 days, a parcel may arrive after a delivery deadline, or an investigation may determine fraud several weeks after a transaction.

If the observation period is not complete, a missing event is not necessarily a negative event.

For a 30-day cancellation target:

- An account observed for the full 30 days without cancellation can receive a non-cancelled label under the rule.
- An account observed for only 5 days cannot yet be confidently labelled non-cancelled for the full 30-day horizon.
- An account with missing tracking data may require a separate unknown or excluded state.

This is sometimes called **label maturation**: allowing the outcome window to complete before the final target is assigned.

## Random noise versus systematic label error

Random label noise may flip some labels unpredictably. It makes the relationship harder to learn and can limit the maximum achievable performance.

Systematic label error is more dangerous because the error follows a pattern. Suppose one region's delivery events are logged using a clock that is consistently 20 minutes fast. The resulting labels may be wrong in a way that is correlated with region. A model could learn to reproduce the faulty recording process.

The audit should therefore compare label rates across relevant groups, sources, time periods and reviewers. Large differences may have a valid explanation, but should be investigated.

## Label leakage and post-outcome clues

A model may appear successful if its inputs contain information created during or after the outcome.

Examples:

- A fraud investigation result is included as a feature for predicting fraud before investigation.
- A support-ticket resolution code is used to predict the ticket's final category at arrival.
- Actual arrival timestamp is used to predict whether a delivery will be late at dispatch.
- A reviewer correction flag is added after the label has already been verified.

These fields may be useful for label creation, auditing or later analysis. They are not necessarily valid prediction-time features.

The target may be collected later than all features. That is normal. What matters is that the input features were available at the prediction moment and the target definition reflects the correct future outcome.

## A practical label audit

For a sample of records, inspect:

| Audit question | Evidence to record |
|---|---|
| Is the label definition written down? | Guideline version and owner |
| Is the label supported by a reliable source? | Event record, measurement or reviewer |
| Was the outcome window complete? | Start and end times |
| Are uncertain labels represented honestly? | Unknown / needs-review rule |
| Do reviewers agree? | Agreement summary and disagreement cases |
| Do errors cluster by group or source? | Grouped audit results |
| Is any feature created after the label event? | Availability-time review |
| Has the definition changed? | Label version and effective dates |

A label audit should be repeated when data sources, workflows, policy or annotation guidance change.

![An auditable label pipeline includes guidelines, independent review, adjudication, maturation and versioned labels.](./06-label-audit-workflow.svg)

## Practice task — review ambiguous support cases

A support dataset contains these short messages:

1. “I was charged twice for my monthly plan.”
2. “I cannot log in after changing my phone.”
3. “My order has not arrived.”
4. “The refund page shows an error.”
5. “I want to stop using the service because the bill is too high.”

Create a category guideline. Decide whether each example is Billing, Technical, Account, Delivery or needs a primary-category rule. Then propose how to handle disagreement and whether a message should receive more than one label.

**Answer guidance:** Several examples involve more than one theme. The guideline must define a primary-intent rule or support multi-label annotation. The fourth message contains both refund and technical information; the fifth concerns cancellation but is motivated by billing. The correct answer depends on the task's target definition, not a hidden universal taxonomy.

![Ambiguous definitions, disagreement, measurement errors, delayed outcomes and systematic bias can affect labels.](./06-label-quality-sources.svg)

![A label audit uses guidelines, independent review, disagreement analysis and adjudication.](./06-label-audit-workflow.svg)

## Knowledge check

1. Why is ground truth not always a perfect fact?
2. What is the difference between random label noise and systematic label error?
3. Why should a reviewer be allowed to mark an example uncertain?
4. Why is an incomplete 30-day observation not automatically a negative label?
5. How can a post-outcome field create leakage?

## Summary

Supervised learning depends on label quality. Clear guidelines, independent review, disagreement analysis, adjudication, complete outcome windows and versioned definitions make labels more reliable. Audit labels across groups and time, and keep post-outcome information out of model inputs.

## Glossary

- **Ground truth:** the best available reference outcome for learning or evaluation.
- **Annotation:** assigning a label to an example according to a guideline.
- **Label noise:** errors or uncertainty in supplied target values.
- **Adjudication:** resolving disagreements through an authorised review process.
- **Label maturation:** waiting until the required outcome window has completed before assigning a final label.
- **Weak label:** an approximate label generated by a heuristic or indirect source.
- **Systematic bias:** a consistent error pattern affecting particular groups, sources or situations.

## Further reading

- Google ML Crash Course — Data preparation and labels: https://developers.google.com/machine-learning/crash-course
- scikit-learn — Common pitfalls and data leakage: https://scikit-learn.org/stable/common_pitfalls.html
