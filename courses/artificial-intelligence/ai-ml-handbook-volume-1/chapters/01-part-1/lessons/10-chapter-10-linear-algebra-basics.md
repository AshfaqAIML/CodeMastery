---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L10
title: "Linear Algebra Basics"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 10
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-10-linear-algebra-basics"
---

**Summary.** Linear Algebra is the most important mathematics topic in AI/ML.
**Prerequisites.** None recorded.

---

# Linear Algebra Basics

Linear Algebra is the most important mathematics topic in AI/ML.

Don't worry—interviewers for internships and fresher roles usually ask only basic concepts, not difficult calculations.

### Many ML concepts use Linear Algebra:

- Datasets → Matrices

- Features → Vectors

- Images → Matrices/Tensors

- Neural Networks → Matrix Operations

## What is Linear Algebra?

## Definition

Linear Algebra is the branch of mathematics that deals with vectors, matrices, and mathematical operations on them.

## Why It Is Used

Machine Learning models work with data represented as numbers.

### Linear Algebra helps:

- Store data

- Process data

- Perform calculations efficiently

## Easy Example

### Student dataset:

ML algorithms store this information as numbers in matrix form.

## How It Works

### Data → Numbers → Vectors/Matrices → ML Algorithm

## Important Interview Questions

- What is Linear Algebra?

- Why is Linear Algebra important in ML?

- Where is Linear Algebra used in AI?

## Short Interview Answer

Linear Algebra is the mathematics of vectors and matrices. It is used extensively in Machine Learning and Deep Learning to represent and process data.

## Important Notes

- Foundation of ML and DL.

- Used in neural networks.

- Used in image processing.

## Common Mistakes

- Thinking Linear Algebra means difficult mathematics.

- Memorizing formulas without understanding concepts.

## Quick Revision Sheet

### Linear Algebra=Vectors + Matrices + Operations

## Scalar

## Definition

A scalar is a single number.

It has magnitude (value) only.

## Why It Is Used

Scalars represent individual values.

## Easy Example

### Age = 24Temperature = 35Salary = 50000

Each value is a scalar.

## How It Works

### Examples:

### 510-73.14

All are scalars.

## Important Interview Questions

- What is a scalar?

- Give examples of scalars.

## Short Interview Answer

A scalar is a single numerical value with magnitude only.

## Important Notes

- Single value.

- No direction.

- Simplest mathematical object.

## Common Mistakes

- Confusing scalar with vector.

## Quick Revision Sheet

### 5101003.14

All are scalars.

## Vector

## Definition

A vector is a collection of numbers arranged in order.

## Why It Is Used

In Machine Learning, a vector often represents one data point.

## Easy Example

### Suppose a student has:

### Age = 20Height = 170Weight = 65

### Vector:

### [20, 170, 65]

## How It Works

### Example:

### [1, 2, 3]

This is a vector containing three values.

### Dimension:

### [1,2] → 2D Vector[1,2,3] → 3D Vector

## Important Interview Questions

- What is a vector?

- What does vector dimension mean?

- How are vectors used in ML?

## Short Interview Answer

A vector is an ordered collection of numbers used to represent features or data points.

## Important Notes

- Represents one sample.

- Stores multiple values.

- Used heavily in ML.

## Common Mistakes

- Thinking vectors are only arrows.

- Confusing vectors with matrices.

## Quick Revision Sheet

### [1,2,3]Vector

## Matrix

## Definition

A matrix is a table of numbers arranged in rows and columns.

## Why It Is Used

Datasets in Machine Learning are usually stored as matrices.

## Easy Example

### Dataset:

### Matrix:

### [ [20,170], [21,175]]

## How It Works

### Example:

### [ [1,2], [3,4]]

### Rows = 2

### Columns = 2

### Shape:

### × 2

## Important Interview Questions

- What is a matrix?

- What is matrix shape?

- How are datasets represented in ML?

## Short Interview Answer

A matrix is a rectangular arrangement of numbers in rows and columns. Most datasets are represented as matrices.

## Important Notes

- Dataset = Matrix

- Rows = Samples

- Columns = Features

## Common Mistakes

- Confusing rows and columns.

## Quick Revision Sheet

### [ [1,2], [3,4]]

### Matrix

## Tensor

## Definition

A tensor is a higher-dimensional version of vectors and matrices.

## Why It Is Used

### Deep Learning frameworks such as:

- TensorFlow

- PyTorch

use tensors as their primary data structure.

## Easy Example

### Scalar

### 5

### Vector

### [1,2,3]

### Matrix

### [ [1,2], [3,4]]

### Tensor

### [ [ [1,2], [3,4] ], [ [5,6], [7,8] ]]

## How It Works

### Dimensions:

### Scalar → 0DVector → 1DMatrix → 2DTensor → 3D+

## Important Interview Questions

- What is a tensor?

- Why are tensors important in Deep Learning?

- Difference between matrix and tensor?

## Short Interview Answer

A tensor is a multi-dimensional array used to store and process data in Deep Learning models.

## Important Notes

- Used in TensorFlow and PyTorch.

- Images are often tensors.

- Generalization of vectors and matrices.

## Common Mistakes

- Thinking tensors are completely different from matrices.

## Quick Revision Sheet

### Scalar → 0DVector → 1DMatrix → 2DTensor → 3D+

## Dimensions and Shapes

## Definition

Dimensions describe how data is organized.

## Why It Is Used

ML models require data in specific shapes.

## Easy Example

### Scalar:

### 5

### Shape:

### ()

### Vector:

### [1,2,3]

### Shape:

### (3,)

### Matrix:

### [ [1,2], [3,4]]

### Shape:

### (2,2)

## Important Interview Questions

- What is shape?

- Why is shape important in ML?

## Short Interview Answer

Shape describes the dimensions of data and determines how computations are performed.

## Important Notes

- Common interview topic.

- Important for neural networks.

## Common Mistakes

- Ignoring shape mismatches.

## Quick Revision Sheet

### Vector → (3,)Matrix → (2,2)

## Real-World ML Examples

## Example 1: Student Data

### Age Height Weight20 170 6521 175 7022 168 60

### Matrix:

### [ [20,170,65], [21,175,70], [22,168,60]]

### Rows:

### Students

### Columns:

### Features

## Example 2: Image

### Grayscale Image:

### × 28

Matrix.

### RGB Image:

### × 28 × 3

Tensor.

## Frequently Asked Interview Questions

## Q1. What is the difference between Scalar, Vector, Matrix, and Tensor?

### Answer

## Q2. Why is Linear Algebra important in ML?

### Answer

Machine Learning algorithms represent data as vectors and matrices. Linear Algebra provides the mathematical foundation for processing this data.

## Q3. What does a row represent in a dataset?

### Answer

A row represents one sample or observation.

### Example:

### One StudentOne CustomerOne Image

## Q4. What does a column represent?

### Answer

A column represents a feature or attribute.

### Example:

### AgeSalaryHeight

## Q5. What is a Tensor?

### Answer

A tensor is a multi-dimensional array used in Deep Learning frameworks such as TensorFlow and PyTorch.

## Chapter 2.1 Quick Revision Sheet

## Scalar

### 5

Single value.

## Vector

### [1,2,3]

1D data.

## Matrix

### [ [1,2], [3,4]]

2D data.

## Tensor

### 3D+

Used in Deep Learning.

## Dimensions

### Scalar → 0DVector → 1DMatrix → 2DTensor → 3D+

## Ultimate Interview Cheat Sheet

Linear Algebra =Foundation of MLScalar:Single NumberVector:Ordered Collection of NumbersMatrix:Rows + ColumnsTensor:Multi-dimensional ArrayDataset:Rows = SamplesColumns = FeaturesDeep Learning:TensorFlow → TensorsPyTorch → TensorsDimensions:0D → Scalar1D → Vector2D → Matrix3D+ → Tensor

## Top Interview Questions from Chapter 2.1

- What is Linear Algebra?

- Why is Linear Algebra important in ML?

- What is a scalar?

- What is a vector?

- What is a matrix?

- What is a tensor?

- Difference between vector and matrix?

- Difference between matrix and tensor?

- What does a row represent?

- What does a column represent?

### Model Answer

### What is the difference between a vector and a matrix?

A vector is a one-dimensional collection of numbers, while a matrix is a two-dimensional collection of numbers arranged in rows and columns.

