---
lesson_id: MACHINE-LEARNING-ENV-CH03-L03
title: "NumPy Arrays for Machine Learning"
chapter_id: MACHINE-LEARNING-ENV-CH03
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 45
order: 3
tags: "numpy,arrays,shape,dtype,vectorization,broadcasting"
---

# NumPy Arrays for Machine Learning

## Why this matters

A spreadsheet shows data as rows and columns. A machine-learning algorithm usually receives the same information as numerical arrays. Before training a model, you need to know how many examples and features an array contains and what type of values it stores.

NumPy provides efficient multi-dimensional arrays and operations on them. This lesson focuses on the parts of NumPy that make ML data easier to represent and calculate with.

## Learning objectives

By the end of this lesson, you should be able to:

- Create one-dimensional and two-dimensional NumPy arrays.
- Read an array's shape, number of dimensions, size and data type.
- Distinguish the sample and feature axes in a dataset.
- Select rows and columns using indexing and slicing.
- Perform simple element-wise and vectorised operations.
- Explain broadcasting at a basic level and identify a common shape mismatch.
- Convert arrays to a suitable numerical data type for a calculation.

## Prerequisites

Chapter 2 — Vectors and Matrices. You should understand rows, columns, vectors and matrix shapes.

## Why an array instead of a list?

A Python list can store many values and is useful for general-purpose programming. A NumPy array is designed for numerical work. It stores values in a structured array object and supports operations over complete arrays.

For example, this list operation requires an explicit loop:

~~~python
prices = [10, 20, 30]
doubled = [price * 2 for price in prices]
~~~

With NumPy:

~~~python
import numpy as np

prices = np.array([10, 20, 30])
doubled = prices * 2
print(doubled)  # [20 40 60]
~~~

The NumPy expression applies multiplication to each element. This is called a **vectorised operation**.

![A NumPy vectorised operation multiplies all array values without writing a Python loop.](./03-numpy-vectorized-operation.svg)

## Create a feature matrix

Suppose we have three houses. For each house, we record area and number of bedrooms:

| House | Area (square metres) | Bedrooms |
|---|---:|---:|
| A | 60 | 2 |
| B | 85 | 3 |
| C | 110 | 3 |

Create the feature matrix:

~~~python
import numpy as np

X = np.array([
    [60, 2],
    [85, 3],
    [110, 3],
], dtype=np.float64)

print(X)
print("Shape:", X.shape)
print("Dimensions:", X.ndim)
print("Element count:", X.size)
print("Data type:", X.dtype)
~~~

The shape is `(3, 2)`: three examples and two features. The first axis refers to rows (examples), and the second axis refers to columns (features).

![A feature matrix has one row for each example and one column for each feature.](./03-feature-matrix-shape.svg)

This shape convention is important. Many scikit-learn estimators expect X to be a two-dimensional array with shape `(n_samples, n_features)`.

A target array y normally contains one target value for each row of X:

~~~python
y = np.array([120, 175, 230], dtype=np.float64)
print(y.shape)  # (3,)
~~~

The feature matrix contains inputs. The target contains the answer the supervised model is asked to predict.

## Data types matter

The `dtype` property tells you what kind of values an array stores.

Common numerical types include:

- Integer types for whole-number quantities.
- Floating-point types for values with decimal parts.
- Boolean types for true/false values.

For example:

~~~python
whole_numbers = np.array([2, 4, 6], dtype=np.int32)
measurements = np.array([2.5, 4.0, 6.25], dtype=np.float64)

print(whole_numbers.dtype)
print(measurements.dtype)
~~~

A model may require numerical inputs. A column containing text categories cannot be used as ordinary floating-point values without a suitable encoding process. That preparation is covered later.

Avoid changing a data type blindly. Converting decimal values to integers can remove the fractional part:

~~~python
values = np.array([1.8, 2.4, 3.9])
print(values.astype(np.int32))  # [1 2 3]
~~~

## Select rows and columns

NumPy indexing starts at zero.

~~~python
print(X[0])       # first row: first house
print(X[:, 0])    # every row, first column: area
print(X[:, 1])    # every row, second column: bedrooms
print(X[1, 0])    # row 2, column 1: 85
~~~

The colon means “take all values along this axis”. In `X[:, 0]`, it means all rows from the first column.

![NumPy indexing selects a row or a feature column from a two-dimensional array.](./03-numpy-row-column-selection.svg)

This is especially useful when a model expects a particular feature set. Always check that the selected columns are in the same order used during training.

## Vectorised operations

NumPy can apply arithmetic to each element:

~~~python
areas = np.array([60, 85, 110])
areas_cm = areas * 10000
print(areas_cm)
~~~

It also provides common numerical functions:

~~~python
areas = np.array([60, 85, 110], dtype=float)

print(np.mean(areas))
print(np.min(areas))
print(np.max(areas))
print(np.sum(areas))
~~~

A vectorised calculation is often shorter and clearer than a manual loop. It is not automatically the best option for every task; readable code and correct behaviour matter more than removing every loop.

## Broadcasting

**Broadcasting** allows NumPy to combine arrays with compatible shapes without manually repeating every value.

For example, adding 10 to each value:

~~~python
scores = np.array([60, 70, 80])
adjusted = scores + 10
print(adjusted)  # [70 80 90]
~~~

A more useful ML example is centring two features by subtracting one mean per column:

~~~python
X = np.array([
    [60.0, 2.0],
    [85.0, 3.0],
    [110.0, 3.0],
])

column_means = X.mean(axis=0)
centred = X - column_means

print("Column means:", column_means)
print("Centred data:
", centred)
~~~

The matrix has shape `(3, 2)` and the means have shape `(2,)`. NumPy applies the two means across each row because the shapes are compatible.

![Broadcasting aligns one value per feature column across every sample row.](./03-numpy-broadcasting.svg)

Broadcasting does not mean every pair of shapes can be combined. If dimensions cannot be matched under NumPy's broadcasting rules, NumPy raises a shape error. Check `array.shape` rather than guessing.

## A small reusable preparation function

A function can verify the shape and convert a matrix to floating point:

~~~python
import numpy as np

def prepare_features(values):
    """Return a 2D floating-point feature matrix."""
    X = np.asarray(values, dtype=np.float64)

    if X.ndim != 2:
        raise ValueError(
            f"Expected 2D feature data, received {X.ndim} dimensions."
        )

    if X.shape[0] == 0 or X.shape[1] == 0:
        raise ValueError("Feature data must have rows and columns.")

    if not np.isfinite(X).all():
        raise ValueError("Features contain NaN or infinite values.")

    return X


features = prepare_features([[60, 2], [85, 3], [110, 3]])
print(features.shape)
~~~

This example checks that the array is two-dimensional, non-empty and finite. It does not decide how missing values should be handled. Do not silently replace missing values without understanding the feature and the modelling task.

## Practical exercise

A dataset contains four products. Each row stores price and quantity sold:

~~~python
data = np.array([
    [25, 4],
    [30, 7],
    [45, 3],
    [50, 8],
], dtype=float)
~~~

1. Print the shape and explain what each number means.
2. Select all prices.
3. Select the third product's quantity.
4. Calculate the average price.
5. Add 5 to every price without changing quantities.
6. Subtract the mean of each column from the full matrix.
7. Explain why the result of `data[:, 0]` has a different shape from `data`.

### Answer guidance

1. Shape `(4, 2)`: four products and two features.
2. `data[:, 0]`.
3. `data[2, 1]`, which is 3.
4. ((25+30+45+50)/4=37.5).
5. Use `data + np.array([5, 0])`; broadcasting adds 5 to prices and 0 to quantities.
6. Use `data - data.mean(axis=0)`.
7. The selection returns one feature column, so it is one-dimensional with shape `(4,)`.

## Common mistakes

- Treating a feature matrix with one row as a one-dimensional vector when an estimator expects two dimensions.
- Reversing the row and column order.
- Forgetting that indexing begins at zero.
- Converting measurements to integers and losing decimals.
- Assuming broadcasting can combine any two shapes.
- Confusing a feature matrix X with a target vector y.
- Replacing missing or infinite values without documenting the decision.

## Summary

NumPy arrays store numerical values and expose shape, dimension, size and data type information. A feature matrix commonly uses rows for examples and columns for features. Indexing selects rows and columns, vectorised operations apply calculations across arrays, and broadcasting can combine compatible shapes.

Before passing numerical data to a model, inspect its shape and data type. Many beginner errors are shape errors rather than machine-learning errors.

## Key terminology

- **NumPy array:** A multi-dimensional structure for numerical and other typed values.
- **Shape:** A tuple describing the length of each array dimension.
- **dtype:** The data type used for the array's elements.
- **Vectorised operation:** An operation applied to an array without writing an explicit Python loop.
- **Broadcasting:** NumPy's rules for applying operations to arrays with compatible shapes.
- **Feature matrix (X):** The two-dimensional input array, commonly shaped as examples by features.
- **Target vector (y):** The expected output value for each supervised example.
- **Axis:** A direction or dimension along which an array operation is performed.

## Knowledge check

1. What does a shape of `(100, 4)` mean for an ML feature matrix?
2. What is the difference between `X[:, 0]` and `X[0, :]`?
3. Why does dtype matter?
4. What does vectorisation mean?
5. Why can broadcasting fail?
6. What does `axis=0` mean when calculating column means?

**Answers:** 1. 100 examples, four features. 2. First feature across all examples versus all features from the first example. 3. It affects how values are stored and which calculations are possible. 4. Applying an operation to array values without a manually written loop. 5. The dimensions may not be compatible. 6. Calculate one mean per column, combining values down the rows.

## Further reading

- [NumPy: The absolute basics for beginners](https://numpy.org/doc/stable/user/absolute_beginners.html)
- [NumPy: Broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html)
