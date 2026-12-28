---
lesson_id: MACHINE-LEARNING-CH02-L02
title: "Features and Labels"
chapter_id: MACHINE-LEARNING-CH02
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 30
order: 2
tags: "features,labels,target,supervised-learning,problem-framing"
---

# Features and Labels

## Why this matters

A table can contain dozens of columns, but a model should not automatically use every one. Some columns describe information available before a decision. One column may contain the answer we want the model to predict. Other columns may be identifiers, notes, or information recorded only after the event.

Choosing the right columns is like deciding what evidence a person is allowed to see before making a judgement. A delivery manager may use distance, weather and dispatch time to estimate whether an order will arrive late. The manager should not use the actual delivery time if the prediction is meant to happen before delivery.

The next step after reading a dataset is therefore to decide which information is an input and which outcome is the target.

## Learning objectives

By the end of this lesson, you should be able to:

- Define a feature and a label in simple language.
- Separate model inputs from the outcome a model is being asked to predict.
- Explain the roles of X and y in a supervised-learning task.
- Recognise identifiers and columns that should not automatically become features.
- Identify information that would not be available at prediction time.
- Frame a prediction task with a clear target and a realistic prediction moment.

## Prerequisites

Lesson 1: What Data Looks Like. You should understand rows, columns, table grain and basic data types.

## The central distinction

A **feature** is an input value used by a model to make a prediction. A **label** is the known answer or outcome the model learns to predict during supervised learning.

Imagine a teacher wants to estimate whether a student may need extra help before the final examination. The teacher could use attendance, completed assignments and earlier quiz scores as possible features. The final-exam result could be the label if that is the outcome the school wants to predict.

The features are the clues. The label is the answer the model is learning to estimate.

![A supervised-learning table separates model inputs called features from the outcome called the label.](./02-features-and-labels.svg)

The distinction depends on the question. A column is not permanently a feature or a label for every possible project. The same column may be a target in one project and an input in another.

## One table, one prediction question

Suppose a delivery company wants to predict whether an order will be late. It has collected this table:

| Order | Distance (km) | Dispatch hour | Rain at dispatch? | Delivered after promise? |
|---|---:|---:|---|---|
| A-01 | 3.2 | 9 | No | No |
| A-02 | 12.5 | 18 | Yes | Yes |
| A-03 | 6.0 | 13 | No | No |
| A-04 | 15.1 | 17 | Yes | Yes |

First state the question:

**At dispatch time, can we predict whether an order will be delivered after its promised time?**

For this question:

- Distance, dispatch hour and rain at dispatch are candidate features.
- Delivered after promise is the label.
- Order is an identifier. It distinguishes records but does not automatically explain lateness.

The label is a category with two possible values, Yes and No. This is a classification problem, which Chapter 4 will study in detail. For now, focus on the input-output separation.

A different question would produce a different selection. If the company wanted to estimate the number of minutes an order will take to arrive, the label would be delivery duration in minutes. The target would be a number, so the task would be regression.

## The question determines the target

Before preparing a model, write down the target in a single sentence. Avoid vague goals such as “predict customers” or “understand sales.”

Compare:

| Vague goal | Clearer prediction question | Possible label |
|---|---|---|
| Improve deliveries | Will this order be late at dispatch time? | Late: Yes or No |
| Understand house prices | What selling price might this house receive? | Sale price in rupees |
| Help a library | How many books will be borrowed by a member next month? | Number of books |
| Reduce cancellations | Will a booking be cancelled before the appointment? | Cancelled: Yes or No |

A clear target includes what is being predicted, for which example, and often by what time. It should be something that can be observed and recorded consistently.

## X and y: two familiar names

In many machine-learning examples, the input data is called **X** and the target is called **y**.

- **X** contains one or more feature columns for each example.
- **y** contains the label or target value for each example.

The capital X is conventionally used for the feature table because it may contain many columns. The lower-case y is commonly used for the target.

For the delivery example, the idea is:

~~~python
feature_columns = [
    "distance_km",
    "dispatch_hour",
    "rain_at_dispatch"
]

target_column = "delivered_after_promise"
~~~

The names are not magic commands. They are labels chosen by programmers to make the roles clear.

When a dataset has 1,000 orders, X should have 1,000 rows and y should have 1,000 corresponding target values. The first row of X and the first value of y must refer to the same order. If the rows become misaligned, the model may be trained with the wrong answers.

## A complete example with pandas

The pandas library is commonly used to work with tables in Python. This small example creates a DataFrame, selects the features and separates the target.

~~~python
import pandas as pd

orders = pd.DataFrame({
    "order_id": ["A-01", "A-02", "A-03", "A-04"],
    "distance_km": [3.2, 12.5, 6.0, 15.1],
    "dispatch_hour": [9, 18, 13, 17],
    "rain_at_dispatch": ["No", "Yes", "No", "Yes"],
    "delivered_after_promise": ["No", "Yes", "No", "Yes"],
})

feature_columns = [
    "distance_km",
    "dispatch_hour",
    "rain_at_dispatch",
]

X = orders[feature_columns]
y = orders["delivered_after_promise"]

print("Feature table:")
print(X)

print("\nTarget values:")
print(y)
~~~

In this example, X contains three columns and y contains one value per order. The identifier is kept in the original table for tracking, but it is not included in the selected feature table.

This is not yet a trained model. It is the preparation step that makes the intended inputs and output explicit.

## Why identifiers need care

An identifier is a value that helps distinguish a person, order, device or record. Examples include:

- Customer ID
- Order number
- Student registration number
- Medical record number
- Device serial number

An identifier is often not a useful measurement. If a model learns that large customer numbers mean high spending, it may simply be memorising an accidental pattern in the way IDs were assigned.

However, identifiers can still be useful for joining tables, tracing errors, grouping records, or checking duplicates. The correct rule is not “delete every ID.” It is “do not treat an ID as a predictive feature without a clear reason and a careful test.”

Some identifiers may contain meaningful information. A product code might encode a product family, for instance. In that case, a person should extract and document the meaningful part rather than assume the raw code is an ordinary number.

## The prediction-time test

The most important question when choosing features is:

**Would this information genuinely be available at the moment the prediction must be made?**

Suppose the delivery company wants a prediction at dispatch time. These columns may be available:

- Distance to the destination.
- Dispatch hour.
- Weather at dispatch.
- Number of orders waiting at the dispatch centre.

These columns are not available at dispatch time:

- Actual arrival time.
- Whether the customer complained after delivery.
- The final delivery status.
- A refund issued after the order was late.

Using future information is a form of **data leakage**. It lets the model see clues that would not exist in a real prediction. The model may achieve an impressive score during development but fail when asked to predict a genuinely new order.

A column can also leak the answer indirectly. For example, a field called Late Fee Applied may almost directly reveal that an order was late. Whether it is allowed depends on when the fee is applied and when the model is supposed to predict.

Write down the prediction moment before selecting columns. It makes the decision easier to defend.

## A second example: house-price estimation

Suppose you want to estimate the sale price of a house before it is listed.

| Column | Possible role | Reason |
|---|---|---|
| Floor area | Feature | Known before listing |
| Number of bedrooms | Feature | Known before listing |
| Locality | Feature | Known before listing |
| Asking price | Depends on the question | It may already be known, or may itself be the target |
| Final sale price | Label | The outcome being estimated |
| Sale date | Depends on timing | It is not known before the sale |
| Property ID | Identifier | Useful for tracking; not automatically predictive |

Notice that asking price and final sale price are not interchangeable. A project estimating the final sale price from a listing may use the asking price as an input if that information exists at the intended prediction moment. A project estimating an independent market value before the owner chooses an asking price should not use it.

There is no universal list of feature columns. Each column must be judged against the prediction question and the information available at the time.

## Labels must also be trustworthy

A model learns from the labels it receives. If the labels are inconsistent, delayed, subjective or incorrect, the model learns from those problems too.

Imagine that two staff members label the same support ticket differently. One says “billing problem”; the other says “technical problem.” The model cannot learn a stable distinction until the organisation defines those categories clearly.

For numerical targets, check the units and measurement process. A target that mixes rupees and thousands of rupees is not consistent. A target that records planned delivery time in some rows and actual delivery time in others is not a reliable training answer.

If a label is missing, do not quietly invent it. Find out whether the outcome has not happened yet, was never recorded, or cannot be determined.

## A practical feature-and-label checklist

Before creating X and y, answer these questions:

1. What real-world object or event does one row represent?
2. What exactly must the model predict?
3. At what moment must the prediction be made?
4. Which columns are genuinely available at that moment?
5. Which columns reveal the outcome directly or indirectly?
6. Which columns are identifiers or administrative notes?
7. Are the labels recorded consistently and in the correct units?
8. Can every row in X be matched to exactly one value in y?

Keep this checklist with the project notes. It prevents a common failure: selecting columns simply because they are present in the spreadsheet.

## Practical exercise

A college wants to predict, two weeks before the final examination, whether a student may need additional academic support.

| Student ID | Attendance so far (%) | Assignment average (%) | Midterm score (%) | Extra classes attended so far | Final exam score (%) |
|---|---:|---:|---:|---:|---:|
| S-011 | 92 | 85 | 78 | 2 | 81 |
| S-012 | 58 | 62 | 49 | 0 | 45 |
| S-013 | 80 | 74 | 69 | 1 | 72 |
| S-014 | 67 | 55 | 51 | 3 | 50 |

Complete the tasks:

1. Write a precise prediction question.
2. Choose a possible label.
3. Identify at least three candidate features available two weeks before the examination.
4. Explain why Student ID should not automatically be a model input.
5. Is Final exam score allowed as a feature for this prediction? Explain.
6. Name one important label-quality question the college should answer before training.

### Answer guidance

1. Example: “Two weeks before the final examination, can we predict whether a student will score below 50 percent?”
2. The label could be a category such as Below 50 percent: Yes or No, derived from the final score after the examination.
3. Attendance so far, assignment average, midterm score and extra classes attended so far are possible features.
4. Student ID identifies a student but does not usually measure academic preparation. It may also let a model memorise students instead of learning useful patterns.
5. No. The final score happens after the prediction moment and is the information from which the label is derived.
6. Ask whether all final scores use the same grading rule, whether absences and withheld results have a defined treatment, and whether the threshold is approved by the college.

## Common mistakes

- **Calling every column a feature.** A table can contain targets, identifiers, timestamps, notes and future information.
- **Choosing a target after looking for the best score.** Define the real question first.
- **Using future information.** A feature must exist when the prediction is made.
- **Deleting identifiers without thought.** They may be needed for joins, grouping or audits even if they are not model inputs.
- **Misaligning X and y.** Each input row must match the correct outcome.
- **Assuming a label is true because it is present.** Check how the outcome was defined and recorded.

## Summary

Features are the inputs a model may use. A label is the known answer a supervised model learns to predict. X usually represents the feature table and y represents the target values. The prediction question and the moment of prediction determine which columns are appropriate.

Identifiers may be important for tracking but should not automatically be used as predictive measurements. Future information can leak the answer and create misleading results. Define the target, prediction moment and allowed inputs before preparing the model.

## Key terminology

- **Feature:** An input value used by a model to make a prediction.
- **Label:** The known answer or outcome used during supervised learning.
- **Target:** The value the model is intended to predict; often another name for the label.
- **X:** A conventional name for the table of feature inputs.
- **y:** A conventional name for the target values.
- **Identifier:** A value used to distinguish a record, person or object.
- **Prediction moment:** The time when the model is expected to produce its output.
- **Data leakage:** The use of information that would not legitimately be available for training or prediction.
- **Supervised learning:** Learning from examples that include known target values.

## Knowledge assessment

1. Define a feature and a label using an everyday example.
2. What do X and y usually represent?
3. Why must the rows of X and y remain aligned?
4. Can the same column be a feature in one project and a target in another? Give an example.
5. Why is an order ID not automatically a useful feature?
6. A delivery prediction is made at dispatch time. Should actual delivery duration be a feature? Why?
7. What is data leakage?
8. State three questions you would ask before deciding which columns to use.

## Further reading

- scikit-learn, [An introduction to machine learning](https://scikit-learn.org/stable/tutorial/basic/tutorial.html)
- scikit-learn, [Working with text data](https://scikit-learn.org/stable/tutorial/text_analytics/working_with_text_data.html)
- Google for Developers, [Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)
