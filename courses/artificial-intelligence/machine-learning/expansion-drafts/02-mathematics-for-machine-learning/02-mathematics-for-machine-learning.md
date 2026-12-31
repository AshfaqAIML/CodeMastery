---
chapter_id: MACHINE-LEARNING-MATH-CH02
chapter_number: 2
title: "Mathematics for Machine Learning"
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
order: 2
---

# Chapter 2 — Mathematics for Machine Learning

## Chapter Overview

Machine-learning models use mathematics to describe data, calculate predictions, measure mistakes and improve their behaviour. You do not need to become a mathematician before learning machine learning. You do need to understand a small set of ideas well enough to follow what a model is calculating.

This chapter builds those ideas from the beginning. You will work with numbers and symbols, equations and functions, vectors and matrices, descriptive statistics, probability, and the basic idea of a derivative and gradient. Each topic is introduced with an everyday example, then connected to a machine-learning task.

The focus is practical understanding. You should be able to read a simple model equation, check a calculation, understand the shape of data, interpret uncertainty and explain why an optimisation step changes a model.

## Why This Chapter Matters

A machine-learning model is not magic. It receives numerical information, applies a calculation and produces an output. During training, it compares that output with the desired answer and adjusts internal values to reduce an error.

Mathematics lets you see each part of that process. It helps you catch incorrect dimensions, misleading averages, misunderstood probabilities and training updates that move in the wrong direction.

## Prerequisites

No previous formal mathematics beyond basic arithmetic is assumed. Fractions, percentages and multiplication are revised where needed. Calculus is introduced conceptually and does not require advanced algebra.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Read common mathematical notation used in machine learning, including variables, subscripts, powers, averages and summation.
- Rearrange simple equations and evaluate functions using given inputs.
- Interpret coordinates, slopes and simple function graphs.
- Represent a collection of measurements as a vector and a dataset as a matrix.
- Calculate a dot product and check whether matrix dimensions are compatible.
- Calculate and interpret mean, median, range, variance and standard deviation.
- Explain probability, conditional probability, independence and Bayes' rule using simple examples.
- Explain a derivative as a rate of change and a gradient as a direction of greatest increase.
- Trace one simple gradient-descent update and explain the role of the learning rate.

## Chapter Concepts

1. Numbers, variables, equations and notation
2. Algebra, functions, coordinates and slopes
3. Vectors, matrices, dot products and dimensions
4. Descriptive statistics and distributions
5. Probability, conditional probability and Bayes' rule
6. Derivatives, gradients and optimisation intuition

## Lessons

1. [Numbers, Variables and Mathematical Notation](./lessons/01-numbers-variables-and-notation.md) — **review manuscript**
2. [Algebra, Equations and Functions](./lessons/02-algebra-equations-and-functions.md) — **review manuscript**
3. [Vectors and Matrices](./lessons/03-vectors-and-matrices.md) — **review manuscript**
4. [Descriptive Statistics and Distributions](./lessons/04-descriptive-statistics-and-distributions.md) — **review manuscript**
5. [Probability and Conditional Probability](./lessons/05-probability-and-conditional-probability.md) — **review manuscript**
6. [Derivatives, Gradients and Optimisation](./lessons/06-derivatives-gradients-and-optimisation.md) — **review manuscript**

## Practical Activities

Use the small examples in the lessons to:

1. Translate a written prediction rule into mathematical notation and calculate its output.
2. Build a table of input-output pairs for a function and calculate its slope between two points.
3. Represent three learner records as a matrix and calculate one weighted score with a dot product.
4. Compare the mean and median of a dataset containing an unusual value.
5. Calculate a conditional probability and explain why a positive test result is not automatically a high probability of the condition.
6. Perform one gradient-descent update on a simple squared-error function.

## Chapter Assessment

Suggested assessment: 30 points.

- 12 points: short calculations and notation interpretation.
- 8 points: vectors, matrices and descriptive statistics.
- 5 points: probability reasoning.
- 5 points: derivative and gradient-descent explanation.

A learner should be able to explain the method, show the calculation and interpret the result. Correct answers without units or reasoning should receive only partial credit where interpretation is being assessed.

## Key Takeaways

- Mathematical notation is a compact way to describe inputs, calculations and outputs.
- A function maps an input to an output; a graph helps us see how that relationship behaves.
- Vectors store ordered values, while matrices organise values into rows and columns.
- Statistics summarises data, but a summary can hide unusual values and different distributions.
- Probability describes uncertainty; conditional probability updates what we believe when new information is known.
- Derivatives describe local change, and gradients help explain how a model can reduce a loss.
- Mathematical fluency grows through repeated calculation and interpretation, not memorising symbols alone.

## Further Reading

- OpenStax, [Precalculus 2e — Functions](https://openstax.org/books/precalculus-2e/pages/1-introduction-to-functions)
- OpenStax, [Introductory Statistics 2e](https://openstax.org/books/introductory-statistics-2e/pages/preface)
- MIT OpenCourseWare, [Linear Algebra (18.06SC)](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/)
- Khan Academy, [Differential Calculus](https://www.khanacademy.org/math/differential-calculus)
- An Introduction to Statistical Learning, [Free book and resources](https://www.statlearning.com/)

## Integration Note

This chapter is staged under `expansion-drafts/` because the current published source tree still uses Chapter 2 for “Data: The Raw Material”. The final 20-chapter migration must renumber and relocate the existing chapters through a single verified migration map before this chapter is placed in the canonical numbered chapter sequence. The staged identifier is intentionally distinct from the existing `MACHINE-LEARNING-CH02` identifiers. This draft is not yet registered in the website and is not published.
