---
lesson_id: MACHINE-LEARNING-MATH-CH02-L01
title: "Numbers, Variables and Mathematical Notation"
chapter_id: MACHINE-LEARNING-MATH-CH02
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 35
order: 1
tags: "mathematics,numbers,variables,notation,equations,summation"
---

# Numbers, Variables and Mathematical Notation

## Why this matters

Imagine a shopkeeper calculates a bill. The bill depends on the quantity of each item and its price. The shopkeeper does not need a separate rule for every possible quantity. A short expression can describe the calculation for all customers.

Machine learning works in a similar way. A model uses a small set of mathematical instructions to turn input measurements into a prediction. You will understand those instructions more easily when the symbols feel familiar.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish a number, a variable and a constant.
- Read simple expressions, equations, powers and fractions.
- Substitute values into an expression and calculate the result.
- Understand subscripts and the meaning of an average.
- Read a simple summation and connect it to repeated addition.
- Keep track of units when interpreting a calculation.

## Prerequisites

Basic addition, subtraction, multiplication and division. Fractions and percentages are revised below.

## Numbers, variables and constants

A **number** represents a quantity, such as 4, 2.5 or -3.

A **variable** is a symbol that stands for a value. We often use letters such as x, y or w. The letter is not itself the value; it is a name for the value.

A **constant** is a value that stays fixed within the calculation being discussed. In the expression:

[
y = 5x + 2
]

x and y are variables. The numbers 5 and 2 are constants in this expression.

Think of a variable as an empty labelled box. When someone tells you what belongs in the box, you can perform the calculation.

![A variable is a named input that is placed into a calculation to produce an output.](./01-mathematical-notation-flow.svg)

## Expressions and equations

An **expression** is a calculation such as:

[
3x + 4
]

It does not claim that one side equals another.

An **equation** says that two expressions have the same value:

[
3x + 4 = 19
]

To find x, undo the operations in reverse order.

First subtract 4 from both sides:

[
3x = 15
]

Then divide both sides by 3:

[
x = 5
]

The equation is balanced. Whatever operation you perform on one side, perform the same operation on the other side.

## Substituting a value

Suppose a simple model produces a score using:

[
s = 2x + 3
]

If x = 4, replace x with 4:

[
s = 2(4) + 3 = 8 + 3 = 11
]

The result is 11. The model's output depends on the input value.

Parentheses help make the order of operations clear. In general, calculate brackets first, then powers, then multiplication and division, then addition and subtraction.

## Fractions, decimals and percentages

These are different ways to describe parts of a whole.

[
rac{1}{2} = 0.5 = 50%
]

To change a decimal into a percentage, multiply by 100. To change a percentage into a decimal, divide by 100.

For example:

[
0.25 = 25%
]

A probability of 0.25 therefore means 25 out of 100 in the long-run interpretation of repeated comparable trials. It does not mean that an event must happen exactly once in every four attempts.

## Powers and notation

A power tells you how many times a number is multiplied by itself:

[
2^3 = 2 	imes 2 	imes 2 = 8
]

In machine learning, squared error uses a power of two. If an error is -3, its square is:

[
(-3)^2 = 9
]

The brackets matter: the square of negative three is positive nine.

A subscript identifies one item in a sequence. For example, (x_1) means the first x-value, (x_2) the second, and (x_i) a general item in the sequence. The small number is an index, not a power.

Suppose three recorded temperatures are:

[
x_1=18,quad x_2=20,quad x_3=22
]

The subscript tells us which measurement is being discussed.

## The average and summation symbol

The arithmetic mean, or ordinary average, is found by adding values and dividing by the number of values.

For 4, 6 and 8:

[
	ext{mean} = rac{4+6+8}{3} = 6
]

The Greek capital letter sigma, (sum), means “add the indicated values”.

[
sum_{i=1}^{3}x_i = x_1+x_2+x_3
]

For our values:

[
sum_{i=1}^{3}x_i = 4+6+8=18
]

So the mean can be written:

[
ar{x} = rac{1}{n}sum_{i=1}^{n}x_i
]

Read this as: add all n values, then divide by n. The bar over x means the average of the x-values.

![Summation notation expands into ordinary repeated addition before the average is calculated.](./01-summation-and-average.svg)

## Read a model formula

A simple prediction formula might be:

[
hat{y} = 10 + 2x
]

The symbol (hat{y}), read “y hat”, means the predicted value of y. If x is 7:

[
hat{y}=10+2(7)=24
]

The formula is a compact instruction: multiply the input by two, then add ten.

The symbols do not tell us what the units are. If x is minutes and y is rupees, then the constant 10 has rupee units and the coefficient 2 has rupees per minute. Units are part of the meaning, not decoration.

## Practical exercise

A delivery service uses this teaching formula:

[
C = 25 + 8d
]

where d is distance in kilometres and C is a charge in rupees.

1. Identify the variable and the two constants.
2. Calculate C when d = 3.
3. Calculate C when d = 7.
4. Explain what the number 8 means in this example.
5. If four delivery distances are 2, 3, 5 and 6 km, write their total using a summation and calculate the mean distance.

### Answer guidance

1. d and C are variables; 25 and 8 are constants in this rule.
2. (C=25+8(3)=49) rupees.
3. (C=25+8(7)=81) rupees.
4. The charge increases by ₹8 for each additional kilometre in this simplified rule.
5. (sum_{i=1}^{4}d_i=2+3+5+6=16). The mean distance is (16/4=4) km.

## Common mistakes

- Confusing an expression with an equation. An equals sign makes a statement that two values match.
- Treating a variable as a fixed number. A variable can take different values in different examples.
- Forgetting brackets when substituting negative numbers.
- Reading a subscript as a power. (x_3) means the third x-value; (x^3) means x cubed.
- Forgetting to divide by the number of observations when calculating a mean.
- Ignoring units when explaining a coefficient or result.

## Summary

Numbers represent quantities, variables name values that can change, and constants stay fixed within a calculation. Expressions describe calculations; equations state that two expressions are equal. Substitution replaces a variable with a known value. Subscripts identify entries in a sequence, while summation notation is a compact way to write repeated addition.

These ideas appear everywhere in machine learning: features are represented by values, model parameters are numbers the model uses, and formulas describe how predictions are calculated.

## Key terminology

- **Variable:** A symbol representing a value that may change.
- **Constant:** A value treated as fixed in a particular expression.
- **Expression:** A mathematical calculation without an equality claim.
- **Equation:** A statement that two expressions have equal values.
- **Subscript:** A small lowered index identifying an item in a sequence.
- **Summation:** Addition of a specified collection of values.
- **Mean:** The sum of values divided by their count.
- **Predicted value:** The output a model estimates, often written as (hat{y}).

## Knowledge check

1. In (p=4q+7), which symbols are variables?
2. Solve (2x+6=16).
3. What is the difference between (a_2) and (a^2)?
4. Expand (sum_{i=1}^{4}z_i).
5. Calculate the mean of 3, 5, 7 and 9.
6. Why should the units of a model coefficient be written down?

**Answers:** 1. p and q. 2. x = 5. 3. (a_2) is the second item; (a^2) is a squared value. 4. (z_1+z_2+z_3+z_4). 5. 6. 6. Units explain what a numerical change actually represents.

## Further reading

- OpenStax, [Precalculus 2e](https://openstax.org/books/precalculus-2e/pages/preface), especially the opening material on functions and algebra.
