---
lesson_id: MACHINE-LEARNING-MATH-CH02-L06
title: "Derivatives, Gradients and Optimisation"
chapter_id: MACHINE-LEARNING-MATH-CH02
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 50
order: 6
tags: "calculus,derivative,gradient,loss,optimisation,gradient-descent"
---

# Derivatives, Gradients and Optimisation

## Why this matters

Imagine standing on a hill in thick fog. You cannot see the whole landscape, but you can feel which direction the ground rises beneath your feet. To move downhill, you step in the opposite direction.

Training a machine-learning model involves a similar idea. The model has adjustable numbers called parameters. A loss function measures how badly the model is doing. Optimisation changes the parameters to reduce that loss.

A derivative tells us how a quantity changes. A gradient extends that idea to several parameters.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a derivative as a local rate of change.
- Estimate a slope from two nearby points.
- Calculate derivatives of simple constant, linear and squared functions.
- Explain a loss function and its parameters.
- Describe the gradient as a collection of partial derivatives.
- Trace a simple gradient-descent update.
- Explain why the learning rate can make updates too small or too large.

## Prerequisites

Lessons 1 and 2 — variables, equations, functions and slope. You should understand squares and basic arithmetic.

## From average slope to local slope

The slope between two points measures average change over an interval. A derivative asks for the slope at one particular point, understood as the limit of slopes over smaller and smaller intervals.

For a function y = f(x), its derivative is often written:

[
f'(x)
]

Read this as “f prime of x”. It tells us how quickly the output is changing at input x.

For example, if distance is measured in kilometres and time in hours, the derivative of distance with respect to time describes instantaneous speed in kilometres per hour.

## A simple derivative

Consider:

[
f(x)=x^2
]

Some values are:

| x | f(x) |
|---:|---:|
| 1 | 1 |
| 2 | 4 |
| 3 | 9 |

The curve gets steeper as x increases. The derivative is:

[
f'(x)=2x
]

So at x = 3, the slope is:

[
f'(3)=2(3)=6
]

The derivative is a local rate of change, not the output value itself. At x = 3, the function output is 9, while the derivative is 6.

For this lesson, remember three basic rules:

- The derivative of a constant is zero: ( rac{d}{dx}(5)=0 ).
- The derivative of x is one: ( rac{d}{dx}(x)=1 ).
- The derivative of (x^2) is (2x).

These rules are enough for the simple optimisation example below. More complicated functions require additional rules.

![A curve has a different local slope at different positions; the tangent line shows the derivative at one point.](./06-derivative-tangent-line.svg)

## What is a loss function?

A loss function gives a numerical score to a model's mistake. Lower loss usually represents better fit for the chosen objective.

Imagine a model with one adjustable parameter w. Its loss is:

[
L(w)=(w-3)^2
]

This is a teaching example. The loss is smallest when w = 3 because then:

[
L(3)=(3-3)^2=0
]

If w = 1:

[
L(1)=(1-3)^2=4
]

If w = 5:

[
L(5)=(5-3)^2=4
]

The loss curve is a bowl with its lowest point at w = 3.

## Derivative of the loss

Differentiate:

[
L(w)=(w-3)^2
]

Using the power and chain rules gives:

[
rac{dL}{dw}=2(w-3)
]

At w = 1:

[
rac{dL}{dw}=2(1-3)=-4
]

The derivative is negative. Near this point, increasing w reduces the loss. At w = 5, the derivative is positive, so decreasing w reduces the loss.

At w = 3, the derivative is zero. The curve is flat at its minimum.

## Gradient descent

**Gradient descent** is an optimisation method that repeatedly adjusts parameters in the direction that decreases the loss.

For one parameter, the update rule is:

[
w_{	ext{new}}=w_{	ext{old}}-etarac{dL}{dw}
]

The symbol (eta) is the **learning rate**. It controls the size of the update.

Start with:

- Current parameter (w=1)
- Learning rate (eta=0.1)
- Derivative (dL/dw=-4)

Then:

[
w_{	ext{new}}=1-0.1(-4)=1+0.4=1.4
]

The parameter moved toward 3. The new loss is:

[
L(1.4)=(1.4-3)^2=2.56
]

The loss fell from 4 to 2.56. One update improved the parameter for this simple example.

![Gradient descent takes repeated steps opposite the slope of the loss curve.](./06-gradient-descent-steps.svg)

## What happens with the learning rate?

The learning rate controls how far the parameter moves in one update.

- Too small: progress can be very slow.
- Reasonable: updates can move towards a low-loss region steadily.
- Too large: updates may jump across the minimum and become unstable or fail to settle.

The best value depends on the problem and training setup. It is not selected by a universal formula that works for every model.

## From derivative to gradient

A machine-learning model usually has many parameters rather than one. If a loss depends on parameters w₁ and w₂:

[
L=L(w_1,w_2)
]

The **gradient** collects the derivative with respect to each parameter:

[

abla L=
egin{bmatrix}
rac{partial L}{partial w_1}\
rac{partial L}{partial w_2}
end{bmatrix}
]

The symbol (partial) means a partial derivative: how the loss changes with one parameter while the other parameters are held fixed for that calculation.

Gradient descent updates all parameters in the opposite direction to the gradient:

[
mathbf{w}_{	ext{new}}=mathbf{w}_{	ext{old}}-eta
abla L
]

The negative sign matters. The gradient points towards greatest local increase; the negative gradient points towards greatest local decrease.

## Optimisation is not a guarantee of a perfect model

Reducing training loss does not automatically make a model useful. The model may overfit the training examples, the data may be poor, or the chosen loss may not match the real task.

A model should be evaluated on data that was not used to fit or tune it. The following chapters will connect this optimisation idea to real model training and validation.

## Practical exercise

Use the loss:

[
L(w)=(w-4)^2
]

1. What value of w makes the loss zero?
2. Calculate the derivative (dL/dw).
3. At w = 2, calculate the derivative.
4. Starting at w = 2 with learning rate 0.1, calculate one gradient-descent update.
5. Calculate the loss before and after that update.
6. Explain what may happen if the learning rate is extremely large.

### Answer guidance

1. w = 4.
2. (dL/dw=2(w-4)).
3. (2(2-4)=-4).
4. (w_{	ext{new}}=2-0.1(-4)=2.4).
5. Before: (L(2)=4). After: (L(2.4)=2.56).
6. The update may jump past the minimum, oscillate or move to a region with higher loss.

## Common mistakes

- Confusing a derivative with the function's output.
- Assuming the derivative is always positive.
- Forgetting that the negative gradient is used for descent.
- Treating the learning rate as the derivative.
- Assuming one successful update means training will always improve.
- Thinking lower training loss guarantees good performance on new data.
- Believing every optimisation problem has one simple global minimum.

## Summary

A derivative measures the local rate of change of a function. A gradient collects partial derivatives for a function with several parameters. A loss function measures model error, and gradient descent updates parameters in the direction opposite the gradient to reduce that loss.

The learning rate controls the size of each update. This gives the basic mathematical idea behind many model-training methods. Real training involves additional details, but this foundation helps you understand what an optimiser is trying to do.

## Key terminology

- **Derivative:** The local rate of change of a function.
- **Tangent:** A line that touches a curve at a point and represents its local direction there.
- **Loss function:** A calculation that scores how wrong a model's predictions are.
- **Parameter:** An adjustable value used by a model.
- **Partial derivative:** The rate of change with respect to one parameter while other parameters are held fixed.
- **Gradient:** A vector containing partial derivatives.
- **Optimisation:** The process of choosing parameter values to improve an objective.
- **Gradient descent:** An iterative method that updates parameters opposite the gradient.
- **Learning rate:** A value controlling the size of each optimisation step.

## Knowledge check

1. What does a derivative tell us?
2. Find the derivative of (f(x)=x^2).
3. If the derivative of a loss is negative, which direction locally reduces the loss?
4. What does the learning rate control?
5. Why does gradient descent subtract the gradient?
6. Why should low training loss still be checked against validation or test performance?

**Answers:** 1. Local rate of change. 2. 2x. 3. Increasing the parameter. 4. Step size. 5. The gradient points towards greatest local increase, so its negative points towards decrease. 6. A model can overfit and fail to generalise.

## Further reading

- Khan Academy, [Differential Calculus](https://www.khanacademy.org/math/differential-calculus)
- 3Blue1Brown, [Essence of Calculus](https://www.3blue1brown.com/topics/calculus)
- An Introduction to Statistical Learning, [Free book and resources](https://www.statlearning.com/)
