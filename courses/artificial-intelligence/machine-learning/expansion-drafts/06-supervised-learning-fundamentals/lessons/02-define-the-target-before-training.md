---
lesson_id: MACHINE-LEARNING-EXP06-L02
title: "Define the Target Before Training"
chapter_id: MACHINE-LEARNING-EXP06
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 2
tags: "target-definition,prediction-unit,horizon,label-rule,target-leakage"
---

# Define the Target Before Training

## Why this matters

Suppose a delivery company asks, “Can we predict late orders?” That sounds like a clear machine-learning task. But what exactly counts as late? Is an order late one minute after the promised time, or only after a grace period? Is the prediction made when the order is placed, when it is packed or when it leaves the warehouse? What happens to a cancelled order?

An algorithm cannot repair an ambiguous question. Before training, define the target so that two people looking at the same event would assign the same label.

## Learning objectives

By the end of this lesson, you should be able to:

- Identify the unit for which one prediction is produced.
- Specify the prediction moment and target observation horizon.
- Write a target rule that can be applied consistently.
- Define how incomplete, cancelled or not-yet-observed outcomes are treated.
- Distinguish a target from a feature and identify outcome-derived leakage.
- Create a short target contract for a supervised task.

## A target contract has several parts

A useful target definition specifies at least five things:

1. **Prediction unit:** what one row or prediction represents.
2. **Prediction moment:** when the model must produce the estimate.
3. **Target event:** the outcome the model is intended to predict.
4. **Observation window or horizon:** how long after the prediction moment the outcome is observed.
5. **Label rule:** the exact condition that assigns each target value.

![A target contract defines the prediction unit, prediction moment, observation horizon and label rule.](./02-target-contract-timeline.svg)

These parts prevent the team from quietly changing the task during implementation.

## Define the prediction unit

The **prediction unit** is the entity or event for which one prediction is produced.

Examples include:

- One customer account.
- One order.
- One delivery.
- One machine per operating shift.
- One patient visit.
- One payment transaction.

Do not treat the unit as a minor database detail. If a table has one row per order line but the business question concerns one whole order, you may need to aggregate or redefine the dataset before assigning labels.

A single entity may also appear more than once. If one customer has several monthly predictions, each row represents a customer-month rather than one unique customer. That affects how you build historical data and how you split examples for evaluation.

The earlier *What Data Looks Like* lesson explains table grain. Here the key question is: **what real-world event does one prediction correspond to?**

## Define the prediction moment

The prediction moment is the latest point in time when information is allowed to enter the model.

For a late-delivery prediction:

- If the prediction is made at order placement, the model cannot use dispatch or delivery information.
- If it is made at dispatch, dispatch time and route assignment may be available.
- If it is made after the first failed delivery attempt, that event can be a feature, but only because the prediction happens later.

The same problem can have different valid feature sets depending on when the prediction is made.

## Define the target event and horizon

The **target event** describes what the model should anticipate. A **target horizon** is the future period in which the event is observed.

Examples:

| Question | Event | Horizon |
|---|---|---|
| Will the customer cancel? | Account cancellation | Next 30 days |
| Will a machine fail? | Recorded machine failure | Next 7 operating days |
| Will an order be late? | Arrival after the promised deadline | From dispatch until deadline plus any stated grace period |
| What will demand be? | Units requested | Next calendar day |

A horizon must match the decision. A prediction made for next week's demand cannot be trained using a label that actually measures next month's demand.

## Write a reproducible label rule

For a binary task, a label rule may look like this:

- `late = 1` if the verified arrival timestamp is later than the promised deadline plus the documented grace period.
- `late = 0` if the parcel arrived by that boundary.
- `late = unknown` if the delivery is still in progress, the outcome is missing or the timestamps cannot be verified.
- Cancelled orders are handled according to an explicit business decision; they are not silently labelled as on-time.

The unknown state is important. An order still in transit is not necessarily on time just because no late event has been recorded yet. Treating incomplete follow-up as a negative label creates systematic mistakes.

## A target-building example

The following code creates a small fictional set of delivery records and applies a clearly stated rule. It leaves incomplete or missing outcomes as unknown rather than forcing them into 0.

~~~python
import pandas as pd

orders = pd.DataFrame({
    "order_id": ["A", "B", "C", "D", "E"],
    "promised_at": [
        "2026-02-01 12:00",
        "2026-02-01 12:00",
        "2026-02-01 12:00",
        "2026-02-01 12:00",
        "2026-02-01 12:00",
    ],
    "arrived_at": [
        "2026-02-01 11:50",
        "2026-02-01 12:30",
        None,
        "2026-02-01 12:05",
        None,
    ],
    "status": ["delivered", "delivered", "in_transit", "delivered", "cancelled"],
})

orders["promised_at"] = pd.to_datetime(orders["promised_at"])
orders["arrived_at"] = pd.to_datetime(orders["arrived_at"])

# The agreed grace period is 10 minutes for this example.
deadline = orders["promised_at"] + pd.Timedelta(minutes=10)

orders["late_label"] = pd.Series(pd.NA, index=orders.index, dtype="Int64")

completed = orders["status"].eq("delivered") & orders["arrived_at"].notna()
orders.loc[completed, "late_label"] = (
    orders.loc[completed, "arrived_at"] > deadline.loc[completed]
).astype("int64")

print(orders[["order_id", "status", "late_label"]])
~~~

The example uses an explicit 10-minute grace period. A real organisation must use its approved operational definition, not copy a value from a tutorial.

## A target contract worksheet

| Field | Example definition |
|---|---|
| Prediction unit | One parcel delivery |
| Prediction moment | Dispatch confirmation |
| Target event | Arrival later than promised deadline |
| Horizon | From dispatch to promised deadline plus a 10-minute grace period |
| Positive label | 1 = late under the rule |
| Negative label | 0 = arrived within the deadline |
| Unknown outcome | In transit, missing timestamp or unverified event |
| Cancelled orders | Excluded from this task pending a separate policy |
| Target source | Verified delivery event system |
| Feature cutoff | Only fields recorded by dispatch time |

This document should be agreed by the people who own the data and the decision. The same definition should be used to generate training labels, evaluate results and monitor the system.

## Keep target information out of the inputs

The target is the answer the model is learning to predict. It must not also appear as an input feature.

A more subtle problem is a **target proxy**: a feature that indirectly reveals the outcome or was created after it.

For example, actual arrival timestamp may allow you to calculate whether an order was late. It is a useful source for creating the historical target, but it must not be supplied as a feature to a model predicting lateness at dispatch.

A field can be valid for target construction and invalid for model input. The role depends on the prediction question and timing.

![Historical outcome data is used to construct the label, while the feature set is cut off at the prediction moment.](./02-target-versus-feature-boundary.svg)

## Common target-definition mistakes

- **Changing the meaning of a label:** one team counts any delay; another counts only delays beyond a grace period.
- **Treating incomplete follow-up as a negative:** the event may happen later.
- **Using the wrong prediction unit:** several rows describe the same event, or an aggregate target is joined to individual records.
- **Ignoring the horizon:** labels describe a different period from the decision.
- **Using future information as a feature:** a field is recorded only after the outcome.
- **Dropping difficult cases without documenting why:** the remaining labels may represent an easier or biased subset.

## Practice task — define a churn target

A subscription service wants to identify accounts likely to cancel soon.

Write a target contract that answers:

- Is one prediction made per account or per account-month?
- At what moment is the prediction made?
- What event counts as cancellation?
- Does “soon” mean 7, 30 or 90 days?
- What happens to suspended accounts, trial accounts and accounts with incomplete follow-up?
- Which fields would reveal cancellation after the prediction moment?

**Answer guidance:** There is no universal correct horizon. The horizon should match the business action. If retention staff need time to intervene, a 30-day prediction may be more useful than a 7-day prediction. Define cancellation and special account states before labelling. Use only information available at the chosen prediction time.

![The target contract marks the prediction moment and the future observation horizon.](./02-target-contract-timeline.svg)

![A field may be used to create a historical target while remaining forbidden as a prediction-time input.](./02-target-versus-feature-boundary.svg)

## Knowledge check

1. What is the prediction unit?
2. Why must a target rule specify an observation horizon?
3. Why should an in-transit order not automatically receive a not-late label?
4. Can a field be valid for constructing the target but invalid as a feature?
5. What is a target proxy?

## Summary

A reliable supervised task begins with a clear target contract. Define what one prediction represents, when it is made, which event is predicted, how long the event is observed and exactly how labels are assigned. Preserve unknown outcomes rather than inventing answers, and keep future outcome information out of the input features.

## Glossary

- **Prediction unit:** entity or event for which one prediction is produced.
- **Prediction moment:** the time at which the model must make its prediction.
- **Target event:** the outcome the task is designed to predict.
- **Target horizon:** future period during which the outcome is observed.
- **Label rule:** explicit condition used to assign a target value.
- **Target proxy:** an input that indirectly reveals the target or its future outcome.
- **Incomplete follow-up:** a case where the target event has not yet been observed for the full required horizon.

## Further reading

- Google ML Crash Course — Framing: https://developers.google.com/machine-learning/crash-course/framing
- scikit-learn — Data leakage and common pitfalls: https://scikit-learn.org/stable/common_pitfalls.html
