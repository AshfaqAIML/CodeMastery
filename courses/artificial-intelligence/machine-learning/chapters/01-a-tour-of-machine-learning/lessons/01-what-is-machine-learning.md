---
lesson_id: MACHINE-LEARNING-CH01-L01
title: "What Is Machine Learning?"
chapter_id: MACHINE-LEARNING-CH01
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 25
order: 1
tags: "machine-learning,models,data,problem-framing"
---

# What Is Machine Learning?

## Why this matters

Imagine that you help a library organise thousands of books. You could write a long list of rules: books with one kind of label go on shelf A, books with another label go on shelf B, and books with a particular word in the title go somewhere else. This works while the rules are simple and the collection stays predictable. But what happens when new kinds of books arrive, labels change, or the useful clues are too complicated to describe one by one?

Machine learning offers another approach. Instead of writing every decision rule by hand, we provide a computer with examples. A learning procedure studies those examples and builds a model that can make useful predictions about new cases.

This lesson introduces the central idea behind machine learning. It does not teach every algorithm yet. Its purpose is to help you recognise a machine-learning problem, understand what is being learned, and question whether a learned model is suitable for the job.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain machine learning in your own words.
- Distinguish data, a learning algorithm and a trained model.
- Explain the difference between a manually written rule and a pattern learned from examples.
- Recognise common machine-learning task types at a preview level.
- Identify situations where machine learning may help and situations where simpler rules are better.
- Explain why a model's prediction is not automatically a fact or a guarantee.

## Prerequisites

None. You do not need to know Python, statistics or advanced mathematics to understand the ideas in this lesson.

## A simple definition

**Machine learning (ML)** is a way of building computer systems that learn patterns from data so that they can make predictions or produce useful outputs for new examples.

There are three important parts in this definition:

1. **Data** means the examples or measurements from which the system can learn.
2. **Learning** means adjusting a model so that it captures patterns in those examples.
3. **New examples** are cases the model did not use while learning. A useful model should work reasonably well on these cases too.

Think of learning to recognise different kinds of fruit. At first, you may not know how to distinguish an apple from an orange. Someone shows you many examples and points out useful clues: colour, shape, texture and smell. After seeing enough varied examples, you become better at recognising a fruit you have not seen before.

A machine-learning system follows a related process. It receives examples, uses a learning procedure to find patterns, and applies the resulting model to new inputs. The computer does not become a human learner; the analogy helps us understand the training process.

## The three main ingredients

It is useful to separate three terms that beginners often mix together.

| Term | Meaning | Everyday comparison |
|---|---|---|
| Data | The examples used for learning or prediction | Practice questions and their records |
| Learning algorithm | The procedure that searches for patterns and adjusts a model | The method used to study and improve |
| Model | The learned relationship used to make predictions | What the learner has worked out from practice |

A learning algorithm and a model are not the same thing. The algorithm is the procedure used during training. The model is the result that remains after training and can be used to make predictions.

For example, a recipe tells you how to prepare a dish. The finished dish is not the recipe. In the same way, a learning algorithm describes how learning happens; the trained model is what the system uses afterward.

## From examples to a model

Suppose a housing organisation wants to estimate the likely selling price of a house. It has records of houses that were sold in the past.

| House | Floor area (square metres) | Bedrooms | Recorded selling price |
|---|---:|---:|---:|
| A | 60 | 2 | ₹30 lakh |
| B | 75 | 2 | ₹36 lakh |
| C | 90 | 3 | ₹45 lakh |
| D | 110 | 3 | ₹53 lakh |
| E | 130 | 4 | ₹62 lakh |

The learning system can study how the house details relate to the recorded prices. It may discover that, in this small collection, larger houses tend to have higher recorded prices.

After training, the model can receive the details of another house and estimate its price.

Notice what happened:

1. The organisation collected examples of houses that had already been sold.
2. It supplied the examples to a learning procedure.
3. The procedure adjusted a model to capture useful relationships in the records.
4. A new house was supplied to the trained model.
5. The model returned an estimated price.

![A machine-learning system uses past examples to train a model, then applies the model to a new example.](./01-learning-from-examples.svg)

The estimate is not a promise that the house will sell for that amount. The records may be incomplete, the market may change, or an important factor may be missing. The model has learned from the examples it received, not from every possible fact about the housing market.

## Machine learning compared with hand-written rules

Traditional programming and machine learning solve problems in different ways.

In traditional programming, a developer writes instructions that specify what the computer should do. For example:

~~~python
def pass_or_fail(marks):
    if marks >= 40:
        return "Pass"
    return "Fail"

print(pass_or_fail(63))
~~~

The program follows a rule chosen by a person. For this task, that is often the correct approach because the passing threshold is known and should be applied consistently.

Now imagine identifying unwanted email. A hand-written filter might block messages containing particular words. This can work for obvious cases, but senders can change their wording, use images instead of text, or imitate ordinary messages.

A machine-learning spam filter can study many previously reviewed messages and learn combinations of clues that are associated with unwanted email. It can then estimate whether a new message resembles the examples labelled as spam.

| Question | Hand-written rules | Machine learning |
|---|---|---|
| Where do the decision rules come from? | A person writes them | A learning procedure adjusts a model from data |
| What changes when new examples arrive? | A person may need to update rules | The model may be retrained or updated |
| Is it always better? | No; rules may be too rigid for complex patterns | No; it needs useful data and careful evaluation |
| Can a person understand every decision easily? | Often, because the rules are explicit | It depends on the model and the explanation tools |

Machine learning does not replace ordinary programming. Real applications use both. A system may use a learned model to estimate whether a transaction is unusual, then use explicit business rules to decide which transactions must be reviewed by a person.

## What kinds of problems can machine learning solve?

Machine-learning tasks are often described by the kind of output or feedback the system receives. You will study these approaches in detail later. For now, learn to recognise their purpose.

### Predicting a number: regression

**Regression** is used when the result is a numerical quantity.

Examples include:

- Estimating a house price.
- Forecasting tomorrow's electricity demand.
- Predicting the delivery time for an order.

The model returns a number, such as an estimated price or expected travel time.

### Choosing a category: classification

**Classification** is used when the result belongs to one of a set of categories.

Examples include:

- Marking an email as spam or not spam.
- Identifying whether an image contains a cat or a dog.
- Classifying a support request by topic.

The model produces a category or a score that can be used to choose a category.

### Finding groups: clustering

**Clustering** is a way of grouping examples that are similar according to selected measurements.

For example, a shop may examine customer purchasing patterns and discover groups of customers who behave in similar ways. The algorithm finds groups, but a person still needs to inspect the results and decide what the groups mean.

### Learning through rewards: reinforcement learning

In **reinforcement learning**, a system takes actions in an environment and receives feedback in the form of rewards or penalties. It tries to learn a strategy that earns more reward over time.

A game-playing program is an accessible example: moves that lead to better outcomes receive more useful feedback than moves that lead to worse outcomes.

These categories are an introduction, not a complete taxonomy. Some modern systems combine learning approaches, and generative systems introduce additional ideas that will be studied in later AI courses.

## When should we use machine learning?

Machine learning is useful when several conditions are present:

- The problem involves repeated predictions, classifications or decisions.
- There are relevant examples or measurements from which a system can learn.
- The relationship is difficult to express as a short list of reliable rules.
- A model can be tested on examples that were not used for training.
- The organisation can monitor errors and respond when the model is wrong.

For example, detecting unusual patterns across millions of payment records may be difficult to describe with a few fixed rules. A model can help rank transactions for review, while people and additional controls handle the decisions that require judgement.

## When should we not use machine learning?

A machine-learning model is not the right answer to every problem.

**Use a simple rule when the rule is already known.** If a website must reject a form when a required field is empty, an ordinary validation rule is clearer than training a model.

**Do not train a model without relevant data.** A large collection of unrelated or unreliable examples does not become useful merely because it is large.

**Do not use a prediction as proof of cause.** If two measurements appear together in a dataset, that alone does not show that one caused the other.

**Do not hide high-impact decisions behind an unexamined score.** Decisions affecting health, money, employment or access to services need suitable human oversight, documented evaluation and a way to challenge errors.

A good engineer first understands the problem, the available evidence and the consequences of mistakes. Only then should they decide whether machine learning is appropriate.

## What a model can and cannot promise

A trained model is a tool that has learned patterns from particular examples. It is not a person, a database of guaranteed truths, or a substitute for careful reasoning.

A model may fail when:

- The new examples are very different from the training examples.
- The training data contains mistakes or unfair patterns.
- Important information was not measured.
- The world changes after the model was trained.
- The system is used for a purpose it was not evaluated for.

A model's output should therefore be interpreted in context. A prediction can support a decision, but the quality of that decision also depends on the data, the evaluation method, the costs of errors and the way people use the result.

## A worked decision exercise

Imagine three requests from a small organisation:

| Request | Suggested first approach | Reason |
|---|---|---|
| Reject a registration form when the email field is empty | A written validation rule | The condition is clear and exact |
| Estimate delivery time from distance, traffic and past journeys | Investigate regression | The output is a number and past examples may contain useful patterns |
| Group customers with similar purchasing behaviour | Investigate clustering | The organisation wants to discover groups rather than predict a known label |

The important word is **investigate**. Choosing a machine-learning method does not mean a useful model will automatically result. You still need suitable data, a clear success measure and an honest evaluation.

## Practical exercise

For each of the following situations, decide whether you would begin with a written rule, investigate machine learning, or use a mixture of both.

1. A school website must calculate a student's percentage from marks obtained and maximum marks.
2. A bank wants to identify transactions that look unusual compared with a customer's previous activity.
3. A library wants to sort books alphabetically by title.
4. A delivery service wants to estimate arrival times from past journeys and current conditions.
5. A website wants to group articles that discuss similar topics.

For every answer, write one sentence explaining what data or rule would be needed. Then identify one possible consequence of an incorrect result.

### Answer guidance

1. Use a written formula; the calculation is already known.
2. Investigate machine learning alongside explicit security rules and human review; unusual behaviour is more complex than one fixed condition.
3. Use a written sorting rule; the requirement is explicit.
4. Investigate regression or another forecasting approach; historical journeys and current conditions may help estimate a number.
5. Investigate clustering or another similarity-based method; the groups must still be reviewed for usefulness.

Different answers can be reasonable when their assumptions are stated. The goal is not to label every difficult problem as machine learning. The goal is to select a method that fits the evidence and consequences.

## Common mistakes

- Saying that machine learning means a computer thinks like a person.
- Confusing a learning algorithm with the model it produces.
- Assuming a model will always be more accurate than a written rule.
- Believing that more rows automatically make a dataset better.
- Treating a model's prediction as a guaranteed fact.
- Assuming a relationship in data proves that one event caused another.
- Forgetting to ask what happens when the model is wrong.

## Summary

Machine learning uses data and a learning procedure to create a model that can make predictions or produce useful outputs for new examples. The learning algorithm is the procedure; the model is the learned result. Regression predicts numbers, classification predicts categories, clustering discovers groups, and reinforcement learning uses feedback from actions.

Machine learning is valuable when examples contain patterns that are difficult to express as reliable rules. It is not automatically the best choice: simple rules are often clearer for fixed requirements, and learned models need relevant data, careful evaluation and ongoing oversight.

## Key terminology

- **Machine learning:** Building systems that learn useful patterns from data.
- **Data:** Examples or measurements supplied to a learning system.
- **Learning algorithm:** The procedure that adjusts a model using data.
- **Model:** The learned relationship used to produce predictions or outputs.
- **Training:** The process of using examples to adjust a model.
- **Prediction:** An output produced for an input, such as a number or category.
- **Regression:** Predicting a numerical value.
- **Classification:** Predicting a category.
- **Clustering:** Grouping examples according to similarity.
- **Reinforcement learning:** Learning through actions and reward or penalty feedback.
- **Generalisation:** Performing usefully on new examples, not just the examples used during training.

## Knowledge assessment

1. Explain machine learning in one or two sentences.
2. What is the difference between a learning algorithm and a trained model?
3. Give one problem that is better solved with a fixed rule than with machine learning.
4. Give one example of regression and one example of classification.
5. What is the purpose of clustering?
6. Why is a large dataset not automatically a good dataset?
7. Why should a model's prediction not be treated as a guaranteed fact?
8. Name two questions an engineer should ask before using machine learning.

## Further reading

- Google for Developers, [What Is Machine Learning?](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml)
- Google for Developers, [Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
- scikit-learn, [Getting Started](https://scikit-learn.org/stable/getting_started.html)
- Google for Developers, [Machine Learning Glossary](https://developers.google.com/machine-learning/glossary)
