---
lesson_id: MACHINE-LEARNING-MATH-CH02-L02
title: "Algebra, Equations and Functions"
chapter_id: MACHINE-LEARNING-MATH-CH02
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 40
order: 2
tags: "algebra,functions,graphs,coordinates,slope,linear-functions"
---

# Algebra, Equations and Functions

## Why this matters

A machine-learning model behaves like a rule that receives information and returns an answer. A weather estimate may take temperature and humidity as inputs. A price estimate may take area and location. Mathematics calls a rule that maps inputs to outputs a **function**.

Functions are the language of models. Graphs help us see how an output changes when an input changes.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a function does and identify its input and output.
- Read simple function notation such as (f(x)).
- Plot and interpret ordered pairs on coordinate axes.
- Calculate the slope between two points.
- Distinguish a linear relationship from a simple curved relationship.
- Explain why a mathematical relationship does not automatically prove cause and effect.

## Prerequisites

Lesson 1 — Numbers, Variables and Mathematical Notation.

## What is a function?

A **function** is a rule that gives exactly one output for each allowed input.

Imagine a vending machine. You select a code, and the machine returns the product assigned to that code. The code is the input; the product is the output. A mathematical function works in the same input-to-output pattern, although its output is usually a number.

We can write:

[
y=f(x)
]

This means that y is the output produced by the function f when the input is x. The notation (f(x)) is read “f of x”. It does not mean f multiplied by x.

Consider:

[
f(x)=2x+1
]

When x = 3:

[
f(3)=2(3)+1=7
]

The output is 7.

![A function takes an input, applies a rule and returns one output.](./02-function-input-output.svg)

## Build a table of values

For (f(x)=2x+1), calculate the output for several inputs:

| Input x | Calculation | Output f(x) |
|---:|---:|---:|
| 0 | 2(0) + 1 | 1 |
| 1 | 2(1) + 1 | 3 |
| 2 | 2(2) + 1 | 5 |
| 3 | 2(3) + 1 | 7 |

Each input-output pair can be written as an ordered pair:

[
(0,1), (1,3), (2,5), (3,7)
]

The first number is the horizontal coordinate x. The second number is the vertical coordinate y.

## Read a coordinate graph

A graph has two number lines that meet at the origin (0, 0). The horizontal line is the x-axis and the vertical line is the y-axis.

To plot (2, 5), begin at the origin, move two units right and five units up. The point marks the input-output pair.

A graph makes patterns visible. Points that follow a straight path suggest a linear relationship. A curved pattern suggests that the rate of change is not constant.

![Coordinates from a table form points on a straight-line function.](./02-coordinate-graph-linear.svg)

## Slope: how quickly does the output change?

The **slope** measures how much the output changes when the input changes. Between two points, calculate:

[
m=rac{y_2-y_1}{x_2-x_1}
]

The top is the change in y. The bottom is the change in x. This is often remembered as “rise divided by run”.

Take the points (1, 3) and (3, 7):

[
m=rac{7-3}{3-1}=rac{4}{2}=2
]

The output rises by two units for every one-unit increase in input along this line.

Slope has units. If x is hours and y is kilometres, slope is kilometres per hour. If x is square metres and y is thousands of rupees, slope is thousands of rupees per square metre.

## The equation of a straight line

A straight line is often written as:

[
y=mx+b
]

- m is the slope.
- b is the y-intercept, where the line crosses the y-axis.

For (y=2x+1), the slope is 2 and the y-intercept is 1. When x increases by one, y increases by two.

A zero slope makes a horizontal line. A negative slope means the output decreases as the input increases.

## Linear and nonlinear relationships

A linear function has a constant rate of change. For example:

[
f(x)=3x+2
]

Every one-unit increase in x adds three to the output.

A simple nonlinear function is:

[
g(x)=x^2
]

| x | g(x) = x² |
|---:|---:|
| 0 | 0 |
| 1 | 1 |
| 2 | 4 |
| 3 | 9 |

The output changes by 1, then 3, then 5. The increase is not constant, so the graph is curved.

Machine-learning relationships are not always straight lines. A more flexible model may be needed when the pattern curves or changes. A straight line is still a valuable baseline because it is easy to interpret and compare.

## Domain and range

The **domain** is the set of allowed inputs. The **range** is the set of outputs produced by those inputs.

Suppose a model estimates the cost of a parcel using weight. Its domain may be weights from 0 to 20 kg because that is the service's allowed range. A formula can produce a number for 100 kg, but that does not mean the service accepts such a parcel or that the model is reliable there.

In machine learning, predictions outside the range of observed training inputs require caution. This is related to the extrapolation issue discussed in the regression lessons.

## Functions in machine learning

A trained model can be viewed as a function:

[
hat{y}=f(x)
]

For one input feature, x might be delivery distance. For several input features, x represents a collection of values. The model applies its learned parameters and returns a prediction.

This notation does not tell us whether the model is fair, accurate or useful. Those questions require appropriate data and evaluation. A function is a description of the calculation, not a certificate of quality.

A relationship in a dataset also does not automatically show that one variable causes another to change. For example, umbrella sales and wet-road incidents may rise together because rain influences both. The relationship alone does not show that buying umbrellas causes accidents.

## Practical exercise

A simple training app estimates a practice score using:

[
s=4h+10
]

where h is practice time in hours and s is a score estimate.

1. Calculate the output when h = 0, 1, 2 and 3.
2. Write the ordered pairs.
3. State the slope and y-intercept.
4. Explain what the slope means in context.
5. Calculate the slope between (2, 18) and (5, 30).
6. Give one reason why a real learner's score may not increase by exactly four points for every extra practice hour.

### Answer guidance

1. Outputs: 10, 14, 18 and 22.
2. (0, 10), (1, 14), (2, 18), (3, 22).
3. Slope 4; intercept 10.
4. The model's estimated score rises by four points per extra practice hour.
5. ((30-18)/(5-2)=12/3=4).
6. Learners differ in prior knowledge, practice quality, fatigue, teaching support and many other factors. The formula is a simplified model.

## Common mistakes

- Treating (f(x)) as multiplication. It means the output of function f for input x.
- Reversing the coordinates when plotting a point.
- Calculating slope as change in x divided by change in y.
- Forgetting units when interpreting a slope.
- Assuming every relationship is linear.
- Extending a function beyond its useful input range without checking whether the model still makes sense.
- Treating correlation or a graph pattern as proof of causation.

## Summary

A function maps each allowed input to one output. Function notation describes the rule, tables show input-output pairs, and graphs reveal patterns. The slope between two points is the change in output divided by the change in input. Linear functions have a constant slope; nonlinear functions do not.

A machine-learning model is a learned function. Understanding functions makes model equations and prediction behaviour easier to interpret.

## Key terminology

- **Function:** A rule that maps each allowed input to exactly one output.
- **Input:** The value or values supplied to a function.
- **Output:** The value returned by a function.
- **Ordered pair:** A pair (x, y) locating a point on a graph.
- **Slope:** Change in output divided by change in input.
- **Intercept:** The point where a graph crosses an axis.
- **Linear function:** A function with a constant rate of change.
- **Nonlinear function:** A function whose rate of change is not constant.
- **Domain:** The allowed input values.
- **Range:** The output values produced by the domain.

## Knowledge check

1. What does (f(4)) mean?
2. For (f(x)=3x-2), calculate (f(5)).
3. Find the slope between (2, 5) and (6, 13).
4. What does a negative slope tell you?
5. Is (y=x^2) linear? Explain.
6. Why might a model prediction far outside the training input range be unreliable?

**Answers:** 1. The output of f when the input is 4. 2. 13. 3. 2. 4. The output decreases as the input increases. 5. No; its rate of change is not constant. 6. The learned relationship may not continue beyond the observed data.

## Further reading

- OpenStax, [Precalculus 2e — Introduction to Functions](https://openstax.org/books/precalculus-2e/pages/1-introduction-to-functions)
- OpenStax, [Precalculus 2e — Linear Functions](https://openstax.org/books/precalculus-2e/pages/2-introduction-to-linear-functions)
