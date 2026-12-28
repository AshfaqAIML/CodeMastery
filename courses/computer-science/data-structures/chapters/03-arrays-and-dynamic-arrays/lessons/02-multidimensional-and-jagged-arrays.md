---
lesson_id: DATA-STRUCTURES-CH03-L02
title: "Multidimensional and Jagged Arrays"
chapter_id: DATA-STRUCTURES-CH03
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 45
order: 2
---

**Summary.** Represent tables and grids with two-dimensional arrays, distinguish rectangular from jagged layouts, calculate row-major offsets and traverse each safely.

**Prerequisites.** Lesson 1 — Array Mechanics and Indexing.

# Multidimensional and Jagged Arrays

## From one row to a table

A one-dimensional array resembles a row of numbered lockers. A classroom seating plan, spreadsheet or game board needs two coordinates: a row and a column. A **multidimensional array** organises values using more than one index.

## Rows and columns

~~~python
temperatures = [
    [18, 20, 19, 22],
    [25, 26, 24, 27],
    [12, 14, 13, 15]
]
print(temperatures[1][2])  # 24
~~~

The first index selects a row. The second selects a column inside that row.

| Row / City | Day 0 | Day 1 | Day 2 | Day 3 |
|---|---:|---:|---:|---:|
| City 0 | 18 | 20 | 19 | 22 |
| City 1 | 25 | 26 | 24 | 27 |
| City 2 | 12 | 14 | 13 | 15 |

## Rectangular arrays

A **rectangular array** has the same number of columns in every row, like a classroom where every row has the same number of seats.

For R rows and C columns, there are R × C elements. Valid row indices are 0 through R - 1; valid column indices are 0 through C - 1.

![A rectangular two-dimensional array with three rows and four columns, labelled by row and column indices.](./03-rectangular-two-dimensional-array.svg)

## Row-major address calculation

In **row-major order**, values of the first row are stored first, then the second row, and so on. C and C++ built-in multidimensional arrays use row-major order.

For zero-based row r and column c:

**offset = r × C + c**

If each element takes S bytes and the base address is B:

**address(r, c) = B + (r × C + c) × S**

### Worked example

A matrix has 3 rows and 4 columns. Base address is 1,000. Each element takes 4 bytes. Find row 2, column 1.

1. Number of columns C = 4.
2. Linear offset = 2 × 4 + 1 = 9 elements.
3. Byte offset = 9 × 4 = 36 bytes.
4. Address = 1,000 + 36 = 1,036.

## Traversing a rectangular array

~~~python
for row in range(len(temperatures)):
    for column in range(len(temperatures[row])):
        print(row, column, temperatures[row][column])
~~~

The outer loop selects a row; the inner loop visits its columns. A full traversal of an R-by-C matrix takes O(RC) time.

## Jagged arrays

A **jagged array** is an outer collection whose rows may have different lengths. Imagine a building where each floor has a different number of rooms.

~~~python
jagged = [
    [10, 20, 30],
    [40],
    [50, 60, 70, 80]
]
~~~

The rows have lengths 3, 1 and 4. This is useful when data naturally varies in size, such as different numbers of phone numbers per person or different numbers of neighbours per graph vertex.

![A jagged array with rows of lengths three, one and four.](./04-jagged-array-layout.svg)

## Traverse jagged rows safely

~~~python
for row_index, row in enumerate(jagged):
    for column_index, value in enumerate(row):
        print(row_index, column_index, value)
~~~

Each row supplies its own length. If row lengths are L1, L2, ..., LR, traversal takes O(L1 + L2 + ... + LR), or O(total elements).

A common bug is using the first row's length for every row. That may skip data or cause an out-of-range access.

## Rectangular versus jagged

| Feature | Rectangular | Jagged |
|---|---|---|
| Row lengths | Equal | May differ |
| Example | Image grid, chessboard | Graph adjacency lists |
| Column bound | Same for every row | Depends on row |
| Total elements | R × C | Sum of row lengths |
| Traversal | Two loops over dimensions | Two loops using each row's length |

Important: a Python list of lists is an outer list containing references to separate inner lists. It is not guaranteed to be one flat contiguous block. NumPy arrays and C++ built-in arrays have different storage models. Apply address formulas only when the representation supports the assumptions.

## Three dimensions

A third dimension can represent a stack of spreadsheets, such as one sheet per month.

~~~python
sales = [
    [[10, 12, 14], [11, 13, 15]],
    [[16, 18, 20], [17, 19, 21]]
]
print(sales[1][0][2])  # 20
~~~

The indices select month 1, row 0, column 2. Each extra dimension adds another coordinate and another level of traversal.

## Worked example: attendance

~~~python
attendance = [
    [True, False, True],
    [True, True, True],
    [False, True, True],
    [True, False, False]
]
present_count = 0
for row in attendance:
    for present in row:
        if present:
            present_count += 1
print(present_count)  # 8
~~~

There are four rows and three columns, so 12 entries are checked: O(RC). If class sizes differ, a jagged representation can store exactly the enrolled students in each row.

## Practical exercise

~~~python
grid = [
    [2, 4, 6, 8],
    [1, 3, 5, 7],
    [9, 8, 7, 6]
]
~~~

1. Count rows and columns.
2. Find the value at [2][1].
3. If base address is 5,000 and element size is 2 bytes, calculate row-major address [1][3].
4. Write code to sum all values.
5. Remove the last two values of row 0 and the last value of row 2 to create a jagged array.
6. Traverse every jagged value without assuming equal row lengths.
7. State the time complexity of each traversal.

### Answer guidance

1. Three rows and four columns.
2. 8.
3. Offset = 1 × 4 + 3 = 7; byte offset = 14; address = 5,014.
4. Sum = 66.
5. One result: [[2, 4], [1, 3, 5, 7], [9, 8, 7]].
6. Loop over each row, then each value in that row.
7. Rectangular O(RC); jagged O(total elements).

## Common mistakes

- Reversing row and column indices.
- Assuming every jagged row has the first row's length.
- Applying row-major arithmetic to a nested representation without checking its layout.
- Forgetting that valid indices end at dimension size minus one.
- Using an inner-loop bound that does not match the current row.

## Summary

Two-dimensional arrays use row and column indices. Rectangular arrays have equal row lengths; jagged arrays allow different lengths. Row-major offset is row × number of columns + column. Traverse jagged data using each row's own length. Actual memory layout depends on language and representation.

## Key terminology

| Term | Meaning |
|---|---|
| Multidimensional array | Collection accessed using two or more indices |
| Matrix | Rectangular two-dimensional arrangement |
| Row | Horizontal sequence |
| Column | Vertical position |
| Rectangular | Equal row lengths |
| Jagged array | Rows may have different lengths |
| Row-major order | Complete each row before storing the next |
| Linear offset | One-dimensional position for a multidimensional coordinate |
| Dimension | Size along one axis |
| Nested collection | A collection containing other collections |

## Knowledge check

1. What does [2][1] mean?
2. How many elements are in a 5-by-8 rectangular array?
3. Find the row-major offset of [3][2] when there are 6 columns.
4. Why inspect each jagged row's length?
5. Is a Python list of lists guaranteed to be one contiguous block?
6. What is the traversal cost of an R-by-C matrix?
7. Give a real example where jagged storage is natural.

## Further reading

- Python data structures: https://docs.python.org/3/tutorial/datastructures.html
- C++ built-in arrays: https://en.cppreference.com/w/cpp/language/array
- NumPy array creation: https://numpy.org/doc/stable/user/basics.creation.html
- Open Data Structures: https://opendatastructures.org/


## Visual Learning Lab

The following original diagrams reinforce the lesson concepts. They are embedded as portable relative SVG assets so they render in GitHub Markdown and can be resolved by the later website importer.

![Concept diagram for 02 multidimensional and jagged arrays](02-row-major-layout.svg)

![Worked visual model for 02 multidimensional and jagged arrays](02-rectangular-vs-jagged.svg)

![Operation and layout illustration for 02 multidimensional and jagged arrays](02-matrix-traversal.svg)

**Interactive experiment:** [Open the Arrays in Depth 3D lab](../arrays-3d-lab.html). Row-major flattening, equal versus variable row lengths, and nested-loop traversal. The lab uses a Three.js CDN for its 3D view; the static SVGs and lesson explanations remain available if the external library cannot load.
