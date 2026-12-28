---
lesson_id: MACHINE-LEARNING-CH08-L01
title: "Starting a Project: Question, Data, Model"
chapter_id: MACHINE-LEARNING-CH08
course_id: MACHINE-LEARNING
status: completed
order: 1
---

# Starting a Project: Question, Data, Model

## Lesson Overview

A machine-learning project should not begin with the question, “Which algorithm should I use?” It should begin with a real decision that someone needs to make. In this lesson, you will turn a broad request into a prediction task that can be measured, tested and used responsibly.

Imagine that a delivery company says, “We want to improve deliveries with AI.” That sentence expresses an ambition, not a machine-learning task. We still do not know what must be predicted, when the prediction is needed, which information is available, or what a useful result would look like.

## Learning Objectives

By the end of this lesson, you should be able to:

- Turn a vague business request into a precise prediction question.
- Define the prediction unit, target, features and prediction time.
- Separate information available at prediction time from information that arrives later.
- Choose a measurable success measure and a simple baseline.
- Write a short project brief before selecting an algorithm.

## Start with the Decision, Not the Algorithm

**Project framing** means deciding exactly what problem a project will solve before building a model. Think of planning a journey: choosing a vehicle before deciding where you need to go is backwards. The destination and constraints should guide the choice of vehicle.

A useful project begins with a decision:

- Who will use the prediction?
- What action could that person take?
- When must the prediction be available?
- What could go wrong if the prediction is incorrect?

For the delivery company, a possible decision is: “When an order is accepted, should the operations team review it because it may arrive later than promised?” That gives us a point in the process where a prediction could influence an action.

A prediction that arrives after the parcel has already been delivered has no practical value for this decision.

## Turn a Vague Request into a Prediction Task

Use the following sequence. Each answer narrows the problem.

1. **Decision:** Identify the action that a person or system may take.
2. **Prediction unit:** Decide what one row represents. It might be one order, one customer, one machine reading or one day.
3. **Target:** Define the outcome the model must estimate.
4. **Prediction time:** State the exact moment when the model is expected to make its prediction.
5. **Features:** List only information that is genuinely available at that moment.
6. **Evaluation:** Decide how success will be measured and which errors matter.
7. **Use and safeguards:** Explain how a prediction will be reviewed and what the model must never decide on its own.

![A project-framing sequence from a real decision to a measurable machine-learning task](./01-project-framing-flow.svg)

### Worked Example: Predicting Late Deliveries

Suppose the company wants an early warning for orders that may arrive late.

| Project question | Delivery-project answer |
|---|---|
| Who uses the result? | The operations team |
| What decision may follow? | Review an order and contact the customer when appropriate |
| What is one prediction? | One accepted order |
| What is the target? | Whether the order arrives after its promised delivery time |
| When is the prediction made? | Immediately after order acceptance |
| Possible available features | Route distance, order hour, weekday, warehouse workload known at acceptance, courier experience known at assignment |
| Possible success measures | Recall, precision, F1 and the number of alerts the team can review |
| Required safeguard | A prediction is an alert for a human workflow, not a guarantee that an order will be late |

We can express the target as a simple rule:

- 1 means the delivery arrived after the promised time.
- 0 means the delivery arrived on or before the promised time.

The definition must be written down before training. For example, the project must say how cancelled orders, missing arrival times and changed delivery promises are handled. Otherwise, two people may build different targets while believing they are solving the same problem.

### The Prediction Unit Matters

Suppose the table contains ten thousand rows. Are those ten thousand customers, ten thousand orders, or ten thousand daily summaries? The answer changes the question.

For this example, each row represents one order. A customer who places five orders may therefore appear in five rows. Those rows are not necessarily independent. When evaluating the model, we may need a time-based split or a customer-grouped split so that very similar records do not appear on both sides of an evaluation boundary.

### The Prediction Time Creates a Boundary

At order acceptance, we may know the destination, planned route and the current warehouse workload. We do not know the actual delivery duration or whether the customer will complain next week.

This creates a strict boundary:

- An **available feature** is information that exists and can be accessed at the moment the prediction is made.
- A **target** is the outcome we want to predict later.
- **Target leakage** happens when information that reveals the outcome, or would not be available at prediction time, enters the model-building process.

For example, using actual delivery duration to predict whether an order was late would reveal the answer. Using a customer complaint recorded after delivery would also cross the boundary. Such a model might score impressively during development but fail at the moment it is actually needed.

A useful test for every proposed feature is: “Could the company have known this value at the exact time the prediction is supposed to happen?” If the answer is no, exclude it or redesign the prediction time.

## Choose a Measure That Matches the Decision

A model score is not the business goal. It is evidence about how a model behaves.

Suppose only a small fraction of orders are late. A model that predicts “on time” for every order may achieve high accuracy, yet it finds no late orders. Accuracy alone would hide this failure.

For an early-warning system:

- **Recall** tells us what fraction of genuinely late orders the model catches.
- **Precision** tells us what fraction of the alerts are actually late.
- **F1** balances precision and recall in one number.
- **Alert volume** estimates how much work the operations team receives.

If missing a late delivery is costly, recall may be important. If staff can review only a small number of alerts, precision and alert volume also matter. The team should state its operating constraints before comparing models.

### Establish a Baseline

A **baseline** is a simple result that a more advanced model must improve upon. It is like recording your starting point before trying to improve a journey time.

Possible baselines include:

- Predict the most common class for every order.
- Use a simple rule based on a feature available at prediction time.
- Use a basic model before testing more complex models.

A baseline is not expected to be clever. Its purpose is to reveal whether the more involved method adds useful value. For an imbalanced classification problem, inspect precision and recall as well as accuracy.

## Check Whether the Data Can Answer the Question

Before modelling, inspect the data source.

Ask:

- Does the dataset contain the target, or can the target be created consistently?
- Does each row represent the unit we defined?
- Are timestamps and time zones understood?
- Are important values missing?
- Are duplicate orders present?
- Are features recorded before the prediction time?
- Does the dataset cover the same type of orders where the model will be used?
- Could the collection process create bias, such as recording more detail for delayed orders?

A data dictionary should describe each column, its meaning, data type, unit, source and time of availability. Do not assume that a column name is a complete explanation.

## A Reusable Project Brief

Complete this short brief before coding:

| Field | Your answer |
|---|---|
| Problem and intended decision | What real decision should improve? |
| Prediction unit | What does one row represent? |
| Target and definition | What exact outcome is predicted? |
| Prediction time | At what moment must the result exist? |
| Available features | Which values are known at that moment? |
| Excluded information | Which columns arrive too late or reveal the target? |
| Evaluation plan | Which metric and split strategy fit the problem? |
| Baseline | What simple result must the model beat? |
| User and action | Who sees the result and what may they do? |
| Risks and safeguards | What can go wrong, and who reviews it? |

A good brief is specific enough that another person could build the same prediction task without guessing what the original request meant.

## Common Mistakes

- **Starting with an algorithm:** A popular model cannot rescue a poorly defined problem. Define the decision and target first.
- **Using a vague target:** “Good delivery” is not measurable until the team defines what counts as good.
- **Ignoring the prediction time:** A feature that exists after the event cannot be used for an earlier prediction.
- **Using accuracy alone:** A rare positive class can make accuracy misleading.
- **Treating every row as independent:** Repeated customers, devices or time periods may require group-aware or time-aware evaluation.
- **Promising that a prediction causes an outcome:** A model estimates patterns; it does not guarantee that an action will prevent a delay.

## Practical Exercise

A small online shop says, “We need AI to reduce customer cancellations.”

Write a project brief for a model that predicts whether an order will be cancelled before dispatch.

1. Define the user and the decision the prediction may support.
2. State what one row represents.
3. Define the positive target class in a way that can be checked from records.
4. Choose a prediction time before dispatch.
5. List five features that could be known at that moment.
6. Name three columns that must be excluded because they are recorded after cancellation or dispatch.
7. Choose two evaluation measures and explain what each tells the shop.
8. State one safeguard for human review.

### Answer Guidance

One defensible design is to use one accepted order as the prediction unit and to predict whether it will be cancelled before dispatch. The model could run shortly after acceptance. Potential features include order value, payment method, basket size, order hour and the customer's previous order count, provided those values are available at that time.

Columns such as cancellation timestamp, refund status and post-cancellation support notes should not be used as input features. Recall can show how many cancellations are detected; precision can show how many flagged orders actually cancel. The shop should review alerts rather than automatically penalising a customer or cancelling an order.

Other designs can be valid, but the target, prediction time and available features must agree.

## Knowledge Check

1. Why should a project begin with a decision rather than an algorithm?
2. What does one row represent in the delivery example?
3. What is the difference between a target and a feature?
4. Why must the prediction time be written down?
5. Give one example of target leakage.
6. Why can a baseline be useful even when it is simple?
7. When might a time-based split be more appropriate than a random split?

## Summary

Project framing turns a broad ambition into a testable prediction task. Define the decision, prediction unit, target and prediction time. Use only information available at that time. Select evaluation measures that reflect the cost of different errors, compare models with a simple baseline, and document how people will use the output. Clear framing prevents wasted work and helps detect leakage before it contaminates the results.

## Key Terminology

- **Project framing:** Defining the real problem, decision, data and success conditions before modelling.
- **Prediction unit:** The real-world item represented by one row in a dataset.
- **Target:** The outcome a supervised model is trained to predict.
- **Feature:** An input value supplied to a model.
- **Prediction time:** The moment when the model is expected to produce an answer.
- **Target leakage:** The use of information that reveals the target or would not be available at prediction time.
- **Baseline:** A simple reference result used to judge whether a more involved approach adds value.
- **Precision:** The fraction of positive predictions that are truly positive.
- **Recall:** The fraction of actual positive cases that are found.

## Further Reading

- [Scikit-learn: Common pitfalls and data leakage](https://scikit-learn.org/stable/common_pitfalls.html).
- [An Introduction to Statistical Learning](https://www.statlearning.com/).
- [Scikit-learn: Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
