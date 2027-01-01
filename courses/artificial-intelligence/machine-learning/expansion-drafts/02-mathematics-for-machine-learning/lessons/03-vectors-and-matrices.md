---
lesson_id: MACHINE-LEARNING-MATH-CH02-L03
title: "Vectors and Matrices"
chapter_id: MACHINE-LEARNING-MATH-CH02
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 45
order: 3
tags: "linear-algebra,vectors,matrices,dot-product,dimensions,features"
---

# Vectors and Matrices

## Why this matters

A learner record may contain age, hours studied and practice questions completed. One person has three measurements. A class may contain hundreds of people, each with the same three measurements.

A vector stores one ordered collection of values. A matrix stores many such values in rows and columns. These are two of the most common structures used to represent machine-learning data.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish a scalar, vector and matrix.
- Read the shape of a vector or matrix.
- Represent one record and a small dataset using vectors and matrices.
- Calculate a dot product by multiplying matching entries and adding the results.
- Explain a weighted sum and its role in a simple model.
- Check whether matrix dimensions are compatible for multiplication.

## Prerequisites

Lessons 1 and 2 — numbers, variables, equations and functions. You should be comfortable with multiplication and addition.

## Scalar, vector and matrix

A **scalar** is one number, such as 7.

A **vector** is an ordered list of numbers. For example:

[
mathbf{x}=[18, 4, 25]
]

The order matters. This vector might mean age 18, practice hours 4 and completed questions 25. If the order changes, the meaning changes.

A **matrix** is a rectangular arrangement of numbers in rows and columns:

[
X=
egin{bmatrix}
18 & 4 & 25\
20 & 6 & 31\
19 & 3 & 18
end{bmatrix}
]

Each row could represent one learner. Each column could represent one feature. The first row is the first learner; the second column is practice hours.

![A scalar is one value, a vector is one ordered record, and a matrix organises multiple records.](./03-scalars-vectors-matrices.svg)

## Shape: how many rows and columns?

The **shape** describes the dimensions of an array.

- A vector with three values has length 3.
- A matrix with three rows and three columns has shape 3 × 3.
- A matrix with five rows and two columns has shape 5 × 2.

In the common scikit-learn convention, a feature matrix X has shape:

[
(	ext{number of examples}, 	ext{number of features})
]

If 100 house records each have 4 features, X has shape 100 × 4. The target y normally has one target value for each of the 100 records.

Always check the shape before combining arrays. A mismatch often means that a calculation is trying to combine values that do not line up.

## Add and scale vectors

Vectors of the same length can be added position by position:

[
[2,3]+[4,1]=[6,4]
]

A vector can be multiplied by a scalar:

[
3[2,3]=[6,9]
]

The operation applies to every component. The order of components must remain consistent.

## The dot product

A **dot product** multiplies matching entries in two vectors and adds the products.

For:

[
mathbf{x}=[2,1,3]
]

and:

[
mathbf{w}=[0.5,4,-1]
]

the dot product is:

[
mathbf{x}cdotmathbf{w}
=(2	imes0.5)+(1	imes4)+(3	imes-1)
]

[
=1+4-3=2
]

The result is a single number.

![The dot product pairs matching vector entries, multiplies each pair and adds the products.](./03-dot-product-weighted-sum.svg)

## Why a dot product appears in machine learning

A simple model can assign a weight to each feature. A weight controls how strongly that feature contributes to the model's calculation.

Suppose a delivery estimate uses:

- x₁: distance in kilometres
- x₂: package weight in kilograms
- x₃: priority indicator, where 1 means urgent and 0 means normal

The model might calculate:

[
z=2x_1+3x_2+5x_3
]

For a 4 km, 2 kg urgent delivery:

[
z=(2	imes4)+(3	imes2)+(5	imes1)=19
]

This is a weighted sum. In vector notation:

[
z=mathbf{x}cdotmathbf{w}
]

A real model may also add a bias or intercept:

[
z=mathbf{x}cdotmathbf{w}+b
]

Weights in a trained model are learned from data. They should not be interpreted as proof that a feature causes the output to change.

## Matrix multiplication

A matrix can multiply a vector when the inner dimensions match.

Suppose:

[
A=
egin{bmatrix}
1&2&0\
0&1&3
end{bmatrix}
quad	ext{and}quad
mathbf{x}=
egin{bmatrix}
2\
1\
4
end{bmatrix}
]

A has shape 2 × 3. The vector x has shape 3 × 1. The inner dimensions are both 3, so multiplication is allowed. The result has shape 2 × 1.

Calculate one row at a time:

[
Amathbf{x}=
egin{bmatrix}
(1	imes2)+(2	imes1)+(0	imes4)\
(0	imes2)+(1	imes1)+(3	imes4)
end{bmatrix}
=
egin{bmatrix}
4\
13
end{bmatrix}
]

The output has two values because A has two rows.

![Matrix-vector multiplication pairs each matrix row with the vector and returns one result per row.](./03-matrix-vector-multiplication.svg)

## A practical dataset view

A dataset with n examples and p features is commonly represented by a matrix with n rows and p columns. For example:

| Example | Distance | Weight | Priority |
|---|---:|---:|---:|
| 1 | 4 | 2 | 1 |
| 2 | 2 | 1 | 0 |
| 3 | 7 | 3 | 0 |

This feature matrix has shape 3 × 3. It has three examples and three features. The target values, such as delivery charge, are stored separately.

This distinction is important: the matrix contains inputs; the target contains what the model is being trained to predict in supervised learning.

## Practical exercise

A simple score model uses three features:

[
z=2x_1+3x_2-x_3
]

For one record:

[
mathbf{x}=[5,2,4]
]

1. Write the weight vector.
2. Calculate the dot product.
3. If the model adds a bias of 1, calculate the final score.
4. A dataset has 250 records and 6 features. What is the shape of its feature matrix?
5. Can a 2 × 3 matrix multiply a 4 × 1 vector using ordinary matrix multiplication? Explain.
6. Calculate the product of the matrix (egin{bmatrix}1&0\2&1end{bmatrix}) and vector (egin{bmatrix}3\4end{bmatrix}).

### Answer guidance

1. (mathbf{w}=[2,3,-1]).
2. (5(2)+2(3)+4(-1)=10+6-4=12).
3. (12+1=13).
4. 250 × 6.
5. No. The inner dimensions (3 and 4) do not match.
6. ([3, 10]^T), because the row calculations are 1(3)+0(4)=3 and 2(3)+1(4)=10.

## Common mistakes

- Changing the order of values in a vector without changing what each position means.
- Confusing the number of rows with the number of features.
- Assuming matrix multiplication is always possible. Inner dimensions must match.
- Multiplying every value in one matrix by every value in another. Matrix multiplication uses row-by-column dot products.
- Forgetting that a vector's shape can be represented differently depending on whether it is written as a row or a column.
- Treating a model weight as a direct causal effect.

## Summary

A scalar is one value, a vector is an ordered list, and a matrix is a grid of values. The shape tells us how many values are arranged in each dimension. A dot product multiplies matching vector entries and adds the products. Matrix multiplication performs a dot product between each row of the first matrix and each column of the second.

Machine-learning datasets are commonly stored as feature matrices. Simple models often calculate weighted sums, which are dot products plus a bias.

## Key terminology

- **Scalar:** A single number.
- **Vector:** An ordered collection of numbers.
- **Matrix:** A rectangular arrangement of numbers.
- **Shape:** The dimensions of an array.
- **Feature matrix:** A matrix whose rows represent examples and columns represent input features.
- **Dot product:** Multiply matching vector values and add the products.
- **Weight:** A model parameter controlling a feature's contribution to a calculation.
- **Bias:** An additional model parameter added to a weighted sum.
- **Dimension compatibility:** The requirement that inner dimensions match during matrix multiplication.

## Knowledge check

1. What is the shape of a matrix containing 40 records and 5 features?
2. Calculate ([1,2,3]cdot[4,0,-1]).
3. What shape results from multiplying a 4 × 3 matrix by a 3 × 2 matrix?
4. Why does feature order matter in a vector?
5. What does a weight do in a simple weighted sum?
6. Why should a model's coefficient not automatically be described as causal?

**Answers:** 1. 40 × 5. 2. 1. 3. 4 × 2. 4. Each position represents a particular feature. 5. It scales that feature's contribution. 6. Other factors, confounding and data limitations may explain the observed relationship.

## Further reading

- MIT OpenCourseWare, [Linear Algebra (18.06SC)](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/)
- NumPy, [The absolute basics for beginners](https://numpy.org/doc/stable/user/absolute_beginners.html)
