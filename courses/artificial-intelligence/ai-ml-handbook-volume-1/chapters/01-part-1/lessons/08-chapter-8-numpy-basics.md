---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L08
title: "NumPy Basics"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 8
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-8-numpy-basics"
---

**Summary.** NumPy is one of the most important libraries in AI, Machine Learning, Deep Learning, Data Science, and Computer Vision.
**Prerequisites.** None recorded.

---

# NumPy Basics

NumPy is one of the most important libraries in AI, Machine Learning, Deep Learning, Data Science, and Computer Vision.

### Almost every ML library such as:

- Scikit-Learn

- Pandas

- TensorFlow

- PyTorch

uses NumPy concepts internally.

## What is NumPy?

## Definition

NumPy (Numerical Python) is a Python library used for fast numerical and mathematical operations.

## Why It Is Used

Normal Python lists become slow when working with large datasets.

### NumPy provides:

- Faster computations

- Less memory usage

- Mathematical operations

- Multi-dimensional arrays

## Easy Example

### Python List:

### numbers = [1, 2, 3, 4]

### NumPy Array:

```py
import numpy as npnumbers = np.array([1, 2, 3, 4])
```

## How It Works

### Install:

### pip install numpy

### Import:

```py
import numpy as np
```

## Important Interview Questions

- What is NumPy?

- Why is NumPy faster than Python lists?

- Why is NumPy important in ML?

## Short Interview Answer

NumPy is a Python library for numerical computing. It provides fast array operations and is widely used in AI and Machine Learning.

## Important Notes

- Foundation of ML libraries.

- Faster than lists.

- Supports vectorized operations.

## Common Mistakes

- Forgetting to import NumPy.

- Mixing Python lists and NumPy arrays incorrectly.

## Quick Revision Sheet

```py
import numpy as np
```

## NumPy Arrays

## Definition

An array is a collection of elements stored together.

## Why It Is Used

Arrays allow efficient storage and computation of numerical data.

## Easy Example

```py
import numpy as nparr = np.array([1, 2, 3, 4])
```

## How It Works

### Create Array:

### arr = np.array([10, 20, 30])

### Display Array:

```py
print(arr)
```

### Output:

### [10 20 30]

## Important Interview Questions

- What is a NumPy array?

- Difference between list and array?

- Why use arrays?

## Short Interview Answer

A NumPy array is a fast and memory-efficient data structure used for numerical computations.

## Important Notes

- Stores same data type.

- Faster than lists.

- Supports mathematical operations.

## Common Mistakes

- Storing mixed data types.

- Treating arrays exactly like lists.

## Quick Revision Sheet

### np.array([1,2,3])

## Difference Between List and Array

### Interview Answer

NumPy arrays are faster, use less memory, and support efficient mathematical operations compared to Python lists.

## Array Dimensions

## Definition

Dimensions represent the number of axes in an array.

## Types

### 1D Array

### arr = np.array([1,2,3])

### Output:

### [1 2 3]

### 2D Array

### arr = np.array([ [1,2], [3,4]])

### Output:

### [[1 2] [3 4]]

### 3D Array

### arr = np.array([ [[1,2],[3,4]], [[5,6],[7,8]]])

## Important Interview Questions

- What is a 2D array?

- Difference between 1D and 2D arrays?

## Quick Revision Sheet

### 1D → Vector2D → Matrix3D → Tensor

## Indexing

## Definition

Indexing is used to access individual elements.

## Why It Is Used

Retrieve specific values from arrays.

## Easy Example

### arr = np.array([10,20,30])print(arr[0])

### Output:

### 10

## How It Works

```py
arr[0]arr[1]arr[2]
```

### For 2D arrays:

### arr = np.array([ [1,2], [3,4]])print(arr[1,1])

### Output:

### 4

## Important Interview Questions

- What is indexing?

- How do you access elements in a 2D array?

## Short Interview Answer

Indexing is used to access specific elements using their position.

## Common Mistakes

- Using invalid indexes.

- Confusing row and column indexes.

## Quick Revision Sheet

```py
arr[0]arr[1,1]
```

## Slicing

## Definition

Slicing extracts a portion of an array.

## Why It Is Used

Used to select subsets of data.

## Easy Example

### arr = np.array([10,20,30,40,50])print(arr[1:4])

### Output:

### [20 30 40]

## How It Works

### Syntax:

### array[start:end]

### Example:

### arr[0:3]

### Output:

### [10 20 30]

## Important Interview Questions

- What is slicing?

- Difference between indexing and slicing?

## Short Interview Answer

Slicing extracts multiple elements from an array using a range of indexes.

## Important Notes

- Start included.

- End excluded.

## Common Mistakes

- Forgetting end index is excluded.

## Quick Revision Sheet

### arr[1:4]

## Broadcasting

## Definition

Broadcasting allows NumPy to perform operations on arrays of different shapes.

## Why It Is Used

Makes mathematical operations simpler and faster.

## Easy Example

### arr = np.array([1,2,3])print(arr + 10)

### Output:

### [11 12 13]

## How It Works

NumPy automatically applies the operation to every element.

### arr + 10

### becomes:

### 1+102+103+10

## Important Interview Questions

- What is broadcasting?

- Why is broadcasting useful?

## Short Interview Answer

Broadcasting allows NumPy to perform arithmetic operations on arrays of different shapes without explicit loops.

## Important Notes

- Eliminates loops.

- Faster execution.

## Common Mistakes

- Using incompatible shapes.

## Quick Revision Sheet

### arr + 10

## Vectorization

## Definition

Vectorization means performing operations on entire arrays without loops.

## Why It Is Used

Vectorized operations are much faster.

## Easy Example

### Without NumPy:

### result = []for i in numbers: result.append(i*2)

### With NumPy:

### result = arr * 2

## How It Works

NumPy performs operations internally using optimized code.

## Important Interview Questions

- What is vectorization?

- Why is vectorization faster?

## Short Interview Answer

Vectorization performs operations on complete arrays at once instead of using explicit loops.

## Important Notes

- Faster than loops.

- Cleaner code.

## Common Mistakes

- Writing loops unnecessarily.

## Quick Revision Sheet

### arr * 2

## Reshaping Arrays

## Definition

Reshaping changes the shape of an array without changing its data.

## Why It Is Used

ML models often require specific input shapes.

## Easy Example

### arr = np.array([1,2,3,4])arr.reshape(2,2)

### Output:

### [[1 2] [3 4]]

## How It Works

### reshape(rows, columns)

### Example:

### arr = np.array([1,2,3,4,5,6])arr.reshape(2,3)

### Output:

### [[1 2 3] [4 5 6]]

## Important Interview Questions

- What is reshape()?

- Why is reshaping important in ML?

## Short Interview Answer

Reshaping changes array dimensions while keeping the same data.

## Important Notes

- Total elements must remain the same.

- Frequently used before model training.

## Common Mistakes

- Using incompatible shapes.

### Example:

### np.array([1,2,3,4]).reshape(3,3)

Produces an error.

## Quick Revision Sheet

### reshape(2,2)

## Common NumPy Functions

## Creating Arrays

### np.array()

## Zeros

### np.zeros((2,3))

### Output:

### [[0. 0. 0.] [0. 0. 0.]]

## Ones

### np.ones((2,2))

### Output:

### [[1. 1.] [1. 1.]]

## Range

### np.arange(0,10)

### Output:

### [0 1 2 3 4 5 6 7 8 9]

## Random Numbers

### np.random.rand(3)

## Frequently Asked Interview Questions

## Q1. Why is NumPy faster than Python lists?

### Answer

NumPy arrays are stored in contiguous memory and use optimized C implementations, making operations significantly faster.

## Q2. What is Broadcasting?

### Answer

Broadcasting allows NumPy to perform operations between arrays of different shapes automatically.

## Q3. What is Vectorization?

### Answer

Vectorization performs operations on entire arrays without explicit loops, improving speed.

## Q4. Difference Between Indexing and Slicing?

### Answer

## Q5. What is Reshaping?

### Answer

Reshaping changes array dimensions without changing the underlying data.

## Chapter 1.8 Quick Revision Sheet

## Import

```py
import numpy as np
```

## Create Array

### np.array([1,2,3])

## Indexing

### arr[0]

## Slicing

### arr[1:4]

## Broadcasting

### arr + 10

## Vectorization

### arr * 2

## Reshape

### arr.reshape(2,2)

## Useful Functions

### np.zeros()np.ones()np.arange()np.random.rand()

## Ultimate Interview Cheat Sheet

```py
NumPy = Numerical PythonAdvantages:✓ Fast✓ Memory Efficient✓ Mathematical OperationsArray → Main Data StructureIndexing:arr[0]Slicing:arr[1:4]Broadcasting:arr + 10Vectorization:arr * 2Reshape:reshape(rows, cols)Important Functions:np.array()np.zeros()np.ones()np.arange()np.random.rand()
```

## Top Interview Questions from Chapter 1.8

- What is NumPy?

- Why is NumPy faster than lists?

- What is a NumPy array?

- What is indexing?

- What is slicing?

- What is broadcasting?

- What is vectorization?

- What is reshaping?

- Difference between list and array?

- Why is NumPy important for ML?

### Model Answer

### Why is NumPy important in Machine Learning?

NumPy provides fast numerical computations, efficient memory usage, array operations, broadcasting, and vectorization. Most ML libraries such as Scikit-Learn, TensorFlow, and PyTorch are built on NumPy concepts.

