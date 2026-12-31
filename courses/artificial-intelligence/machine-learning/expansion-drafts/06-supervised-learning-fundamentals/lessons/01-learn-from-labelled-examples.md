---
lesson_id: MACHINE-LEARNING-EXP06-L01
title: "Learn from Labelled Examples"
chapter_id: MACHINE-LEARNING-EXP06
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 35
order: 1
tags: "supervised-learning,labelled-data,features,target,learning"
---

# Learn from Labelled Examples

## Why this matters

Imagine teaching a child to recognise different kinds of fruit. You show a picture, say “apple”, show another picture, say “banana”, and repeat with many examples. Later, the child sees a fruit they have not been shown and tries to name it.

Supervised machine learning follows a related idea. The training examples contain information about each case and a known answer. A learning algorithm uses those examples to build a model that can estimate the answer for a new case.

The important phrase is **known answer**. Without a reliable outcome to learn from, the task is not ordinary supervised learning.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain supervised learning in everyday language.
- Identify an example, its features and its label.
- Explain the difference between training examples and future prediction examples.
- Distinguish supervised from unsupervised learning at a high level.
- Describe what supervised learning can learn and what it cannot guarantee.

## Prerequisites

You should understand rows as examples and columns as properties, and should be able to distinguish the feature table `X` from the target `y`. The earlier *Features and Labels* lesson covers the table-level details; this lesson focuses on the learning paradigm.

## The labelled-example idea

A **labelled example** is one case with both input information and a known outcome.

For a house-price task, one example might contain:

| Feature | Example value |
|---|---:|
| Floor area | 90 square metres |
| Bedrooms | 3 |
| Distance to city centre | 6 kilometres |
| Label: sale price | ₹7,500,000 |

The features describe the house. The label is the sale price we want the model to estimate.

For a spam filter, an example may contain the words and metadata of an email, while its label says Spam or Not Spam.

A collection of such examples is a **labelled dataset**. During training, a learning procedure uses the feature values and labels together. After fitting, the model can receive a new example whose label is not yet known and produce a prediction.

![Supervised learning uses labelled examples during training and produces a prediction for a new unlabelled example.](./01-labelled-examples-flow.svg)

## The input–output relationship

A supervised task can be represented with two collections:

- `X`: the inputs or features supplied to the model.
- `y`: the known outcomes or target values paired with those inputs.

The learner looks for a relationship that maps the inputs to an output. We can write this abstractly as:

`prediction = model(inputs)`

The expression is intentionally general. It does not say that the relationship must be a straight line, a tree or a neural network. Those are different model families studied elsewhere in the course.

A model does not simply copy the target column and return it. It must learn a pattern that can be used when a new example arrives without its answer.

## Training and prediction are different situations

During training, the model receives examples that have known target values. The learning procedure uses the relationship between inputs and targets to estimate model parameters.

During prediction, the model receives permitted input information for a new example. Its true outcome may not yet be known. The model returns an estimate or a class decision.

| Stage | Features available? | Correct answer available? | Purpose |
|---|---:|---:|---|
| Training | Yes | Yes | Learn a predictive relationship |
| Validation | Yes | Usually yes in a historical dataset | Compare choices during development |
| Final testing | Yes | Yes, held back for evaluation | Estimate performance on unseen examples |
| Real prediction | Yes | Not yet | Produce an answer for a new case |

The exact data-splitting strategy depends on the task. The existing Chapter 2 lesson *Splitting Data Honestly* teaches how to create these partitions.

## Supervised and unsupervised learning

Supervised learning uses examples with a known target. Unsupervised learning works with data that does not provide the target answer the algorithm is asked to predict. It may look for groups, compact representations or unusual observations.

| Question | Supervised learning | Unsupervised learning |
|---|---|---|
| Is a target supplied for training? | Yes | No target for the intended task |
| Main purpose | Predict a known kind of outcome | Discover structure or patterns |
| Example | Predict whether a transaction is fraudulent using reviewed outcomes | Group transactions by similarity without supplied fraud labels |
| Typical tasks | Regression and classification | Clustering and dimensionality reduction |

Some real projects combine the two. For example, a team might first group customers using unsupervised methods and later train a supervised model to predict a known customer outcome. The task is defined by the question and the target, not by the software library used.

## What supervised learning does not guarantee

A model learns from the examples it receives. It does not automatically know what is fair, what caused an outcome or what will happen in a completely different environment.

Important limitations include:

- **Coverage:** a model cannot reliably learn patterns that are absent from its training examples.
- **Label reliability:** incorrect or inconsistent labels can teach incorrect relationships.
- **Feature availability:** a model cannot safely rely on information that will not exist when a real prediction is made.
- **Changing conditions:** patterns can change as customers, processes, devices or environments change.
- **Causation:** a predictive relationship does not prove that changing one feature will cause the outcome to change.

A supervised model can be useful without being perfect. Its limits should be described honestly.

## Worked example — a help-desk queue

A support team stores historic tickets. Each ticket has its subject, description, product area, priority and the time it was received. After the support case is closed, the team records whether it breached the response-time agreement.

The supervised task could use information available when the ticket arrives to predict whether it will breach the agreement.

- One example is one ticket.
- The features are the permitted ticket information at arrival.
- The label is whether the response-time agreement was breached.
- A new prediction is made for a ticket that has just arrived.

The closed-ticket outcome is useful for building the historical labelled dataset. It is not available when predicting for a new ticket.

## Practice activity — identify the labelled example

For each project, write down the input features and target:

1. Estimate the energy consumption of a building tomorrow using calendar and weather information.
2. Predict whether a customer will cancel within the next 30 days.
3. Group news articles by topic without providing topic labels.
4. Predict whether a manufactured component will fail inspection using measurements taken before inspection.

**Answer guidance:** Tasks 1, 2 and 4 are supervised if historical examples have reliable outcomes. Task 3 is unsupervised as stated because no target categories are provided. For task 2, define when the prediction is made and what counts as cancellation within the 30-day horizon.

![Supervised training pairs features with known labels, then uses the fitted model to predict for a new example.](./01-labelled-examples-flow.svg)

![Supervised and unsupervised learning differ in whether a target label is supplied.](./01-supervised-vs-unsupervised.svg)

## Knowledge check

1. What makes an example a labelled example?
2. What is the role of `X` and `y`?
3. Why can a fitted model make a prediction for an example whose target is not yet known?
4. How does the supervised-learning question differ from an unsupervised-learning question?
5. Why does a predictive relationship not prove causation?

## Summary

Supervised learning uses examples that pair permitted inputs with known outcomes. The learning procedure uses these examples to fit a model that can make predictions for new cases. The usefulness of the result depends on representative examples, reliable labels and features that will genuinely be available when the prediction is made.

## Glossary

- **Supervised learning:** learning a predictive relationship from examples with known outcomes.
- **Labelled example:** an example that includes both inputs and a known outcome.
- **Feature:** an input variable used by the model.
- **Target:** the outcome the model is intended to predict.
- **Training:** fitting a model using examples and their known targets.
- **Prediction:** an output produced for an example whose target may not yet be known.

## Further reading

- scikit-learn — Supervised learning: https://scikit-learn.org/stable/supervised_learning.html
- Google ML Crash Course — Framing: https://developers.google.com/machine-learning/crash-course/framing
