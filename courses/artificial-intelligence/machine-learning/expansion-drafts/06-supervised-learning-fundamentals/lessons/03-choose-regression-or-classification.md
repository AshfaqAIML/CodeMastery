---
lesson_id: MACHINE-LEARNING-EXP06-L03
title: "Choose Regression or Classification"
chapter_id: MACHINE-LEARNING-EXP06
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 40
order: 3
tags: "regression,classification,target-type,multiclass,multilabel"
---

# Choose Regression or Classification

## Why this matters

A delivery team asks, “How late will this parcel be?” A different team asks, “Will this parcel be late?” The questions sound similar, but they require different outputs.

The first asks for a number of minutes. The second asks for a category. This difference affects how the task is framed, what a model predicts and how its output can be used.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish a numerical target from a categorical target.
- Explain the difference between regression and classification.
- Recognise binary, multi-class and multi-label classification.
- Identify when an ordinal target needs special care.
- Explain why converting a numerical outcome into a category loses information.
- Match a prediction output to the actual decision being made.

## First examine the question

**Regression** predicts a numerical quantity. **Classification** predicts a class or category.

| Business question | Natural target | Task framing |
|---|---|---|
| How many minutes will delivery take? | Duration in minutes | Regression |
| Will delivery be late? | Late / not late | Binary classification |
| How many units will the shop sell tomorrow? | Unit count | Regression, often treated as a count-prediction problem |
| Which product category will a customer choose? | One category among several | Multi-class classification |
| Which tags apply to this article? | Several tags may apply | Multi-label classification |
| What will next month's electricity demand be? | Energy usage | Regression / forecasting |
| Is this transaction fraudulent? | Fraud / not fraud | Binary classification |

This is a first framing decision. Some problems may need specialised approaches, but the distinction between numerical and categorical targets is a useful starting point.

![Regression produces a numerical estimate while classification produces a class or category.](./03-regression-vs-classification.svg)

## Regression: answer with a number

A regression task asks the model to estimate a numerical target.

Examples include:

- Delivery duration in minutes.
- House sale price in rupees.
- Daily electricity consumption in kilowatt-hours.
- Number of products demanded next week.

The result is often a real number, but the target's meaning and valid range still matter. A model may predict a negative delivery duration even though negative duration is impossible. The task owner must decide whether the output should be constrained, transformed or handled by a suitable model.

Predictions should be interpreted with their units. A prediction of 35 is meaningless unless the learner knows whether it represents minutes, kilograms, rupees or another quantity.

## Classification: answer with a category

A classification task predicts a category.

### Binary classification

There are two possible classes, such as:

- Late / not late.
- Fraud / not fraud.
- Churn / remain.
- Defective / acceptable.

The task must define which class is the positive class. Positive does not necessarily mean good. In a fraud detection task, fraud may be called the positive class because it is the event of interest.

### Multi-class classification

There are three or more mutually exclusive classes, and each example receives one class.

Examples:

- A fruit image is apple, banana, orange or pear.
- A support ticket is billing, technical, account or delivery.
- A machine condition is normal, warning or failure.

The classes should describe a consistent set of alternatives. If an example can belong to more than one category at the same time, a multi-class formulation may be wrong.

### Multi-label classification

Several labels can apply to one example.

For example, a news article may be tagged with both Technology and Business. The model must decide which labels apply, not choose exactly one.

![Binary, multi-class and multi-label classification represent different kinds of target structure.](./03-classification-target-structures.svg)

## Ordinal targets need a deliberate choice

An ordinal target has categories with a meaningful order, such as Low, Medium and High. It is not exactly the same as an ordinary unordered category.

A team might model the target as classification, use an ordinal method or convert the scale into numbers if the distances are defensible. Do not assume that the gap between Low and Medium equals the gap between Medium and High unless the measurement process supports that interpretation.

## Why a numerical target should not be categorised without a reason

Suppose a delivery team predicts delay in minutes. It later decides to label every delay over 15 minutes as “Severe”.

This creates a classification task, but it removes some information:

- A delay of 16 minutes and a delay of 90 minutes receive the same severe label.
- A delay of 14 minutes and a delay of 16 minutes receive different labels even though the values are close.
- The chosen threshold becomes a policy decision that may change over time.

Classification may still be exactly what the operation needs. For example, a dispatch team may only need to know whether to intervene. But the threshold should be chosen for a clear operational reason, not simply because classification seems easier.

## A practical task-framing worksheet

Before choosing an algorithm, complete this table:

| Question | Your answer |
|---|---|
| What outcome is needed? | A number or a category? |
| What is the unit? | Minutes, rupees, one of several labels, etc. |
| Can several categories apply at once? | Yes / no |
| Is there a meaningful category order? | Yes / no |
| What action will use the prediction? | Describe the decision |
| Does the output need a threshold? | Explain why |

The model type should support the decision. A highly accurate numerical forecast may be less useful than a simpler category prediction if the operation only needs to route cases for review. Conversely, converting a number into categories may hide important differences.

## Worked comparison — delivery operations

A courier service can frame its objective in two ways:

**Question A:** Predict the number of minutes by which each order will miss its promised deadline.

- Target: non-negative delay duration.
- Task: regression.
- Example output: 18.5 minutes late.

**Question B:** Predict whether an order will arrive after the promised deadline.

- Target: late or not late under an agreed label rule.
- Task: binary classification.
- Example output: probability of late, followed by a decision rule if needed.

Question B may be easier to connect to an intervention policy. Question A preserves more information about how large the delay could be. Neither framing is automatically superior; choose according to the business purpose and label quality.

## Practice activity — frame the target

Classify each task as regression, binary classification, multi-class classification, multi-label classification or a specialised/ambiguous case.

1. Estimate tomorrow's rainfall in millimetres.
2. Decide whether an email is spam.
3. Assign one department to a support ticket from five departments.
4. Apply all relevant tags to a research paper.
5. Predict customer satisfaction as Low, Medium or High.
6. Predict how many customers will enter a store in the next hour.

**Answer guidance:** 1 and 6 are regression/count forecasting. 2 is binary classification. 3 is multi-class classification. 4 is multi-label classification. 5 is ordinal classification or an ordinal prediction problem; do not assume equal spacing between levels without a reason.

![Regression predicts a numerical quantity while classification predicts a category.](./03-regression-vs-classification.svg)

![Binary, multi-class and multi-label classification have different target structures.](./03-classification-target-structures.svg)

## Knowledge check

1. What distinguishes regression from classification?
2. How does multi-class differ from multi-label classification?
3. Why is the positive class a task definition rather than a statement about value?
4. What information may be lost when a numerical target is turned into categories?
5. What should guide the choice between predicting delay minutes and predicting late/not-late?

## Summary

Choose regression when the required output is a numerical quantity and classification when the required output is a category. Identify whether classes are binary, mutually exclusive, overlapping or ordered. The target and downstream decision—not a favourite algorithm—should determine the task framing.

## Glossary

- **Regression:** predicting a numerical target.
- **Classification:** predicting a class or category.
- **Binary classification:** classification with two possible classes.
- **Multi-class classification:** one class is selected from more than two mutually exclusive classes.
- **Multi-label classification:** several labels may apply to one example.
- **Ordinal target:** categories with a meaningful order.
- **Threshold:** a rule that turns a score or numerical estimate into a decision boundary.

## Further reading

- scikit-learn — Supervised learning: https://scikit-learn.org/stable/supervised_learning.html
- scikit-learn — Multiclass and multilabel algorithms: https://scikit-learn.org/stable/modules/multiclass.html
