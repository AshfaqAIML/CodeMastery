---
lesson_id: MACHINE-LEARNING-MATH-CH02-L05
title: "Probability and Conditional Probability"
chapter_id: MACHINE-LEARNING-MATH-CH02
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 45
order: 5
tags: "probability,events,conditional-probability,bayes-rule,uncertainty"
---

# Probability and Conditional Probability

## Why this matters

A weather service may say there is a 70% chance of rain. This does not promise that it will rain for exactly 70% of the day. It describes uncertainty for a defined event and situation.

Machine-learning systems also deal with uncertainty. A classifier may estimate the probability that an email is spam. Understanding probability helps you interpret that estimate and avoid treating it as certainty.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain probability as a number between 0 and 1.
- Distinguish an event, its complement, and a joint event.
- Calculate simple probabilities from counts.
- Explain conditional probability and independence.
- Apply Bayes' rule to a small example.
- Explain why a positive test or model alert does not automatically mean an event is highly likely.

## Prerequisites

Lessons 1 and 4 — percentages, fractions, averages and basic data summaries.

## What is probability?

Probability measures how likely an event is under a defined model or process. It ranges from 0 to 1:

- 0 means impossible under the stated assumptions.
- 1 means certain under the stated assumptions.
- 0.5 means equally likely as its complement.

A probability can also be written as a percentage. For example:

[
0.25=25%
]

For equally likely outcomes, probability is:

[
P(A)=rac{	ext{number of outcomes where A occurs}}{	ext{number of possible outcomes}}
]

If a fair six-sided die is rolled, the probability of rolling a 4 is 1/6.

The equally-likely formula must not be applied blindly. If outcomes have different chances, use a model or evidence that accounts for those differences.

## Events and complements

An **event** is something we are asking about. For a die roll, A might be “the result is even”.

There are three even outcomes (2, 4, 6) out of six equally likely outcomes:

[
P(A)=rac{3}{6}=0.5
]

The **complement** of A means A does not happen. Its probability is:

[
P(	ext{not A})=1-P(A)
]

So the probability of an odd result is (1-0.5=0.5).

## Joint events

A joint event describes two events happening together. Suppose a box has red and blue cards, and each card also has a circle or square printed on it.

The probability that a randomly selected card is red and has a circle is a joint probability:

[
P(	ext{red and circle})
]

The addition rule for two events is:

[
P(A	ext{ or }B)=P(A)+P(B)-P(A	ext{ and }B)
]

We subtract the overlap because it was counted twice when adding P(A) and P(B).

## Conditional probability

A **conditional probability** is the probability of one event when we already know another event has occurred.

It is written:

[
P(Amid B)
]

Read this as “the probability of A given B”.

The formula is:

[
P(Amid B)=rac{P(A	ext{ and }B)}{P(B)}
]

provided (P(B)>0).

Imagine a group of 100 learners. Forty use a study app, and 30 of those app users pass an exam. The probability of passing among app users is:

[
P(	ext{pass}mid	ext{uses app})=rac{30}{40}=0.75
]

This says 75% of the app users in this group passed. It does not prove that the app caused them to pass. Learners who choose the app may differ in motivation, available time or prior knowledge.

![Conditional probability narrows the reference group to cases where the given event is true.](./05-conditional-probability.svg)

## Independence

Two events are **independent** when knowing that one occurred does not change the probability of the other.

For independent events:

[
P(A	ext{ and }B)=P(A)	imes P(B)
]

For example, if two fair coin tosses are independent, the probability of heads on both tosses is:

[
rac{1}{2}	imesrac{1}{2}=rac{1}{4}
]

Events are not automatically independent. Drawing two cards without putting the first card back changes the probabilities for the second draw.

## Bayes' rule: updating a probability

Bayes' rule describes how to update a probability when new evidence is observed:

[
P(Amid B)=rac{P(Bmid A)P(A)}{P(B)}
]

In words:

- (P(A)) is the prior probability of A, before the new evidence.
- (P(Bmid A)) is the probability of seeing the evidence when A is true.
- (P(Amid B)) is the updated probability of A after seeing the evidence.

The rule is important because evidence must be interpreted together with how common the event was before the evidence arrived.

## Worked example: a screening test

Imagine a fictional condition that affects 1% of a population. A screening test has:

- 90% sensitivity: among people who have the condition, 90% test positive.
- 95% specificity: among people who do not have it, 95% test negative.
- Therefore, the false-positive rate is 5%.

Suppose we test 10,000 people.

| Group | Number of people | Positive results |
|---|---:|---:|
| Have the condition (1%) | 100 | 90 |
| Do not have the condition (99%) | 9,900 | 495 |

There are 90 true positives and 495 false positives. Of all positive results, 90 are true positives.

[
P(	ext{condition}mid	ext{positive})
=rac{90}{90+495}
approx0.1538
]

That is about 15.4%, not 90%.

This example is fictional and is designed only to demonstrate base rates and conditional probability. It is not medical guidance. In real screening programmes, interpretation depends on the specific test, population and follow-up process.

![A positive result must be interpreted against the number of true and false positives in the whole tested group.](./05-bayes-base-rate-example.svg)

## Probability in machine learning

A classifier may return an estimated probability such as 0.82 for the class “spam”. This number is useful, but it is not automatically a guarantee that 82% of all items with that score are spam.

That interpretation depends on calibration: among examples assigned a probability near 0.82, roughly 82% should belong to the positive class for the model to be well calibrated in that setting.

A model may also use a threshold to turn probabilities into class labels. A threshold of 0.5 is a choice, not a universal law. The appropriate threshold depends on the costs of false alarms and missed detections.

## Practical exercise

A school has 200 students. Of these, 80 attend a weekly revision session. Thirty-two of the students who attend pass a test. Among the 120 students who do not attend, 36 pass.

1. Calculate the probability of passing among students who attend revision.
2. Calculate the probability of passing among students who do not attend.
3. Calculate the overall probability of passing.
4. Are these figures enough to prove that revision causes students to pass? Explain.
5. A model flags 100 transactions as suspicious. If 20 are later confirmed suspicious, what fraction of flagged transactions were confirmed? What important information is still missing to judge the model?

### Answer guidance

1. (32/80=0.40), or 40%.
2. (36/120=0.30), or 30%.
3. (68/200=0.34), or 34%.
4. No. Other differences between the groups may explain some or all of the observed gap. A comparison alone does not establish causation.
5. (20/100=0.20), or 20%. We also need to know how many suspicious transactions were missed, the costs of the two error types and how the confirmation labels were obtained.

## Common mistakes

- Treating a probability as a guarantee for one specific event.
- Confusing (P(Amid B)) with (P(Bmid A)).
- Assuming events are independent without checking.
- Adding event probabilities without subtracting their overlap.
- Ignoring how common an event was before new evidence appeared.
- Treating a model's probability as automatically calibrated.
- Assuming a relationship between two groups proves causation.

## Summary

Probability measures uncertainty on a scale from zero to one. Conditional probability asks how likely an event is within a group where another event is known to have happened. Independence means the knowledge of one event does not change the probability of the other. Bayes' rule combines prior probability with new evidence to produce an updated probability.

These ideas help us interpret model scores responsibly. Always ask what event is being predicted, what population the probability refers to and how the estimate was evaluated.

## Key terminology

- **Probability:** A number describing the likelihood of an event under stated assumptions.
- **Event:** The outcome or condition being considered.
- **Complement:** The event that the specified event does not occur.
- **Joint probability:** The probability that two events occur together.
- **Conditional probability:** The probability of an event given that another event is known.
- **Independence:** A relationship where knowing one event occurred does not change the probability of the other.
- **Prior probability:** The probability assigned before considering new evidence.
- **Base rate:** The proportion of a population with an event or condition before considering new evidence.
- **Sensitivity:** The proportion of actual positive cases correctly identified as positive.
- **Specificity:** The proportion of actual negative cases correctly identified as negative.
- **Calibration:** Agreement between predicted probabilities and observed frequencies.

## Knowledge check

1. What is the complement of an event with probability 0.3?
2. What does (P(Amid B)) mean?
3. If A and B are independent with probabilities 0.2 and 0.5, what is P(A and B)?
4. Why does the probability of a positive result depend on how common the condition is?
5. Does a predicted probability of 0.9 guarantee that the event will happen? Explain.
6. What is the difference between sensitivity and specificity?

**Answers:** 1. 0.7. 2. Probability of A given B. 3. 0.1. 4. The prior/base rate affects how many positive results are true positives relative to false positives. 5. No; it describes estimated likelihood, not certainty. 6. Sensitivity measures detection among actual positives; specificity measures correct rejection among actual negatives.

## Further reading

- OpenStax, [Introductory Statistics 2e — Probability Topics](https://openstax.org/books/introductory-statistics-2e/pages/3-introduction)
