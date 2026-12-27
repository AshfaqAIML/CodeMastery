---
lesson_id: CPP-FOR-DSA-CH01-L12
title: "Chapter 12 — Arrays and Collection Thinking"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 33
order: 12
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-12-arrays-and-collection-thinking"
---

**Summary.** Arrays are the gateway to Data Structures and Algorithms.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 11, you learned how to debug programs systematically. Now we expand the kind of data your programs can handle.
- Until now, each variable stored one value:
- int age = 21;
- But many real problems involve groups of values:
- marks of 50 students,
- prices of 100 products,
- temperatures of 7 days,
- positions in a board game,
- elements in a list.
- By the end of this chapter, you will understand:
- why arrays are needed,
- what an array is,

---

# Chapter 12 — Arrays and Collection Thinking

## Why This Matters for DSA

Arrays are the gateway to Data Structures and Algorithms.

Almost every major DSA topic depends on arrays:

- Searching algorithms search through arrays.

- Sorting algorithms arrange array elements.

- Two-pointer techniques move through arrays.

- Sliding window algorithms work on subarrays.

- Dynamic programming often uses arrays or tables.

- Graph representations use adjacency arrays.

- Vectors in C++ are built on the idea of dynamic arrays.

- Matrices are 2D arrays.

If you are uncomfortable traversing an array, tracking indices, and avoiding out-of-bound mistakes, DSA will feel very difficult.

This chapter is not about advanced algorithms yet.

It is about becoming comfortable with indexed collections.

## Prerequisite

Chapters 1–11:

- Variables

- Conditions

- Loops

- Functions

- Dry running

- Debugging

You should already be comfortable with `for` loops and `if` conditions because arrays are almost always processed using loops.

## Start With Intuition

Imagine you have five students and you want to store their marks.

Without arrays, you might write:

```cpp
int mark1 = 85;
int mark2 = 90;
int mark3 = 78;
int mark4 = 92;
int mark5 = 88;

```

This works for five students.

But what if there are 100 students?

You would need:

```cpp
int mark1;
int mark2;
...
int mark100;

```

That is messy.

Also, how would you process all marks using a loop? You cannot easily loop over variable names like `mark1`, `mark2`, `mark3`.

Instead, we want one named collection:

`marks`

with numbered positions:

- marks[0] = 85

- marks[1] = 90

- marks[2] = 78

- marks[3] = 92

- marks[4] = 88

Now we can loop:

```cpp
for (int i = 0; i < 5; i++) {
    cout << marks[i] << " ";
}

```

This is an array.

## Core Concept

### What Is an Array?

An array is a collection of values of the same data type stored in consecutive memory locations, where each value can be accessed using an index.

In simple language:

An array is a row of labeled boxes.

Each box can store one value.

The label of each box is its index.

For example:

`int marks[5];`

This creates five integer boxes:

- Index:     0    1    2    3    4

- +----+----+----+----+----+

- marks    | ?  | ?  | ?  | ?  | ?  |

- +----+----+----+----+----+

The question marks mean the values are not initialized yet.

### Why Zero-Based Indexing?

In C++, array indexes start from `0`, not `1`.

So for an array of size 5:

`valid indexes: 0, 1, 2, 3, 4`

The last index is:

`size - 1`

This feels unnatural at first, but it is standard in C++, C, Java, Python, JavaScript, and many other languages.

A simple way to remember:

Index means “offset from the beginning.”

The first element is 0 positions away from the start.

### Fixed Size

A built-in C++ array has a fixed size.

If you declare:

`int marks[5];`

it can store exactly 5 integers.

You cannot later make it store 6 integers.

This is important.

Later, you will learn `vector`, which can grow dynamically. But for now, fixed arrays teach the fundamental idea of indexed storage.

## Important Terminology

### Array

A collection of same-type values accessed by index.

### Element

One value inside the array.

Example:

`marks[2]`

is one element.

### Index

The position number used to access an element.

Example:

`marks[0]`

index is `0`.

### Size

The total number of elements the array can store.

Example:

`int marks[5];`

size is `5`.

### Traversal

Visiting every element of an array, usually using a loop.

### Bounds

The valid range of indexes.

For size `n`, valid indexes are:

`0 to n - 1`

### Out of Bounds

Accessing an index outside the valid range.

Example:

- int marks[5];

- marks[5] = 100; // invalid

This is dangerous.

## Mental Model

Visualize an array as a row of lockers.

- Locker number:   0     1     2     3     4

- +-----+-----+-----+-----+-----+

- marks          | 85  | 90  | 78  | 92  | 88  |

- +-----+-----+-----+-----+-----+

If you say:

`marks[2]`

you are opening locker number 2.

If you say:

`marks[2] = 100;`

you are replacing the value inside locker 2 with 100.

If you say:

`marks[5]`

you are trying to open locker 5, but there are only lockers 0 to 4.

That is out of bounds.

## C++ Syntax

### 1. Declaration

`dataType arrayName[size];`

Example:

`int marks[5];`

This creates an array named `marks` that can store 5 integers.

### 2. Initialization at Declaration

`int marks[5] = {85, 90, 78, 92, 88};`

This creates the array and fills all five values immediately.

### 3. Partial Initialization

`int marks[5] = {85, 90};`

Unspecified elements become `0`:

marks[0] = 85

marks[1] = 90

marks[2] = 0

marks[3] = 0

marks[4] = 0

### 4. Accessing Elements

`cout << marks[0];`

### 5. Modifying Elements

`marks[2] = 75;`

### 6. Traversing an Array

for (int i = 0; i < 5; i++) {

cout << marks[i] << " ";

}

## First Example

Let us write a complete program that stores five marks and prints them.

```cpp
#include <iostream>
using namespace std;

int main() {
    int marks[5] = {85, 90, 78, 92, 88};

    for (int i = 0; i < 5; i++) {
        cout << marks[i] << " ";
    }

    cout << endl;

    return 0;
}


```
### Output

`85 90 78 92 88`

### Line-by-Line Explanation

`int marks[5] = {85, 90, 78, 92, 88};`

Creates an integer array named `marks` with 5 elements.

`for (int i = 0; i < 5; i++) {`

Starts a loop with index `i` from 0 to 4.

`cout << marks[i] << " ";`

Prints the element at position `i`.

When `i = 0`, prints `marks[0]`.

When `i = 1`, prints `marks[1]`.

When `i = 4`, prints `marks[4]`.

## Step-by-Step Execution

Array state:

- marks[0] = 85

- marks[1] = 90

- marks[2] = 78

- marks[3] = 92

- marks[4] = 88

Loop execution:

| Step | i | Condition i < 5 | Access | Output |
| --- | --- | --- | --- | --- |
| 1 | 0 | true | marks[0] | 85 |
| 2 | 1 | true | marks[1] | 90 |
| 3 | 2 | true | marks[2] | 78 |
| 4 | 3 | true | marks[3] | 92 |
| 5 | 4 | true | marks[4] | 88 |
| 6 | 5 | false | loop ends | - |

Final output:

`85 90 78 92 88`

## Dry Run

Let us dry run a program that finds the sum of array elements.

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[4] = {10, 20, 30, 40};
    int sum = 0;

    for (int i = 0; i < 4; i++) {
        sum = sum + nums[i];
    }

    cout << sum << endl;

    return 0;
}


```
### Trace Table

Initial state:

- nums = [10, 20, 30, 40]

- sum = 0

| Iteration | i | nums[i] | sum before | Operation | sum after |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 10 | 0 | sum = 0 + 10 | 10 |
| 2 | 1 | 20 | 10 | sum = 10 + 20 | 30 |
| 3 | 2 | 30 | 30 | sum = 30 + 30 | 60 |
| 4 | 3 | 40 | 60 | sum = 60 + 40 | 100 |

Final output:

`100`

## More Examples

Now we build progressively useful array operations.

## Example 1: Taking Array Input from User

```cpp
#include <iostream>
using namespace std;

int main() {
    int marks[5];

    cout << "Enter 5 marks:" << endl;

    for (int i = 0; i < 5; i++) {
        cout << "Mark " << (i + 1) << ": ";
        cin >> marks[i];
    }

    cout << "You entered: ";

    for (int i = 0; i < 5; i++) {
        cout << marks[i] << " ";
    }

    cout << endl;

    return 0;
}


```
### Explanation

The first loop fills the array:

`cin >> marks[i];`

The second loop prints the array:

`cout << marks[i] << " ";`

Notice that for user-friendly display, we print:

- Mark 1

- Mark 2

but internally the indexes are:

`0, 1, 2, 3, 4`

So:

`i + 1`

is used only for display.

## Example 2: Find Maximum Element

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[5] = {34, 12, 78, 5, 61};

    int maxElement = nums[0];

    for (int i = 1; i < 5; i++) {
        if (nums[i] > maxElement) {
            maxElement = nums[i];
        }
    }

    cout << "Maximum: " << maxElement << endl;

    return 0;
}


```
### Logic

- Assume the first element is the maximum.

- Compare it with every other element.

- If a larger element is found, update the maximum.

This is the same running maximum idea from Chapter 1 and Chapter 9.

### Dry Run

Array:

`nums = [34, 12, 78, 5, 61]`

Initial:

`maxElement = nums[0] = 34`

| i | nums[i] | Condition nums[i] > maxElement | maxElement after |
| --- | --- | --- | --- |
| 1 | 12 | 12 > 34? false | 34 |
| 2 | 78 | 78 > 34? true | 78 |
| 3 | 5 | 5 > 78? false | 78 |
| 4 | 61 | 61 > 78? false | 78 |

**Output:**

`Maximum: 78`

## Example 3: Find Minimum Element

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[5] = {34, 12, 78, 5, 61};

    int minElement = nums[0];

    for (int i = 1; i < 5; i++) {
        if (nums[i] < minElement) {
            minElement = nums[i];
        }
    }

    cout << "Minimum: " << minElement << endl;

    return 0;
}

```

**Output:**

`Minimum: 5`

## Example 4: Count Even Elements

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[6] = {1, 2, 3, 4, 5, 6};
    int evenCount = 0;

    for (int i = 0; i < 6; i++) {
        if (nums[i] % 2 == 0) {
            evenCount++;
        }
    }

    cout << "Even count: " << evenCount << endl;

    return 0;
}

```

**Output:**

`Even count: 3`

Even numbers:

`2, 4, 6`

## Example 5: Linear Search

Search means:

Check whether a target value exists in the array.

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[5] = {10, 20, 30, 40, 50};
    int target = 30;

    bool found = false;

    for (int i = 0; i < 5; i++) {
        if (nums[i] == target) {
            found = true;
            break;
        }
    }

    if (found) {
        cout << target << " exists in the array." << endl;
    } else {
        cout << target << " does not exist in the array." << endl;
    }

    return 0;
}


```
### Explanation

This is called linear search because we check elements one by one from left to right.

If the target is found, we set `found = true` and stop using `break`.

**Output:**

`30 exists in the array.`

## Example 6: Reverse an Array

Suppose we have:

`[10, 20, 30, 40, 50]`

We want:

`[50, 40, 30, 20, 10]`

We can reverse it in place by swapping elements from both ends.

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[5] = {10, 20, 30, 40, 50};
    int n = 5;

    for (int i = 0; i < n / 2; i++) {
        int temp = nums[i];
        nums[i] = nums[n - 1 - i];
        nums[n - 1 - i] = temp;
    }

    for (int i = 0; i < n; i++) {
        cout << nums[i] << " ";
    }

    cout << endl;

    return 0;
}


```
### Output

`50 40 30 20 10`

### Dry Run

Initial:

- nums = [10, 20, 30, 40, 50]

- n = 5

- n / 2 = 2

Loop runs for:

- i = 0

- i = 1

#### i = 0

Swap `nums[0]` and `nums[4]`:

`[10, 20, 30, 40, 50]`

becomes:

`[50, 20, 30, 40, 10]`

#### i = 1

Swap `nums[1]` and `nums[3]`:

`[50, 20, 30, 40, 10]`

becomes:

`[50, 40, 30, 20, 10]`

Middle element `nums[2]` does not need to be swapped.

## Example 7: Copy One Array Into Another

```cpp
#include <iostream>
using namespace std;

int main() {
    int source[5] = {1, 2, 3, 4, 5};
    int destination[5];

    for (int i = 0; i < 5; i++) {
        destination[i] = source[i];
    }

    for (int i = 0; i < 5; i++) {
        cout << destination[i] << " ";
    }

    cout << endl;

    return 0;
}

```

**Output:**

`1 2 3 4 5`

Important:

`destination = source;`

does not copy array elements in C++ built-in arrays.

You must copy element by element.

## Common Beginner Mistakes

### Mistake 1: Accessing Out of Bounds

Buggy:

```cpp
int nums[5];

for (int i = 0; i <= 5; i++) {
    cout << nums[i] << " ";
}

```

Problem:

Valid indexes are:

`0, 1, 2, 3, 4`

When `i = 5`, `nums[5]` is out of bounds.

Fix:

```cpp
for (int i = 0; i < 5; i++) {
    cout << nums[i] << " ";
}

```

Rule:

For size `n`, loop condition is usually `i < n`, not `i <= n`.

### Mistake 2: Thinking Array Index Starts at 1

Buggy:

```cpp
int nums[5] = {10, 20, 30, 40, 50};

cout << nums[1] << " ";
cout << nums[2] << " ";
cout << nums[3] << " ";
cout << nums[4] << " ";
cout << nums[5] << " ";

```

Problem:

`nums[5]` is invalid.

Also, this skips `nums[0]`.

Fix:

```cpp
for (int i = 0; i < 5; i++) {
    cout << nums[i] << " ";
}

```

### Mistake 3: Forgetting to Initialize Accumulators

Buggy:

```cpp
int nums[4] = {1, 2, 3, 4};
int sum;

for (int i = 0; i < 4; i++) {
    sum = sum + nums[i];
}

```

Problem:

`sum` contains garbage.

Fix:

`int sum = 0;`

### Mistake 4: Initializing Maximum Incorrectly

Buggy:

```cpp
int nums[5] = {-10, -5, -20, -3, -8};
int maxElement = 0;

for (int i = 0; i < 5; i++) {
    if (nums[i] > maxElement) {
        maxElement = nums[i];
    }
}

```

Problem:

All numbers are negative, but `maxElement` starts at 0. The result becomes 0, which is not in the array.

Fix:

`int maxElement = nums[0];`

Then start loop from `i = 1`.

### Mistake 5: Confusing Array Size and Last Index

If:

`int nums[5];`

then:

- size = 5

- last valid index = 4

Do not confuse them.

### Mistake 6: Using the Wrong Loop Bound While Reversing

Buggy:

```cpp
for (int i = 0; i < n; i++) {
    swap nums[i] and nums[n - 1 - i]
}

```

Problem:

This swaps every pair twice, restoring the original array.

Fix:

`for (int i = 0; i < n / 2; i++)`

### Mistake 7: Assuming Arrays Can Be Assigned Directly

Buggy:

```cpp
int a[5] = {1, 2, 3, 4, 5};
int b[5];

b = a; // wrong for built-in arrays

```

Fix:

Copy element by element:

```cpp
for (int i = 0; i < 5; i++) {
    b[i] = a[i];
}

```

### Mistake 8: Printing the Array Name Expecting Contents

Buggy:

- int nums[5] = {1, 2, 3, 4, 5};

- cout << nums;

Problem:

This does not print the array contents in the way beginners expect.

Fix:

Loop through elements:

```cpp
for (int i = 0; i < 5; i++) {
    cout << nums[i] << " ";
}

```

## Edge Cases

### Edge Case 1: Array With One Element

`int nums[1] = {42};`

Valid index:

`0`

Sum:

`42`

Maximum:

`42`

Minimum:

`42`

Reverse:

`[42]`

Always test single-element arrays.

### Edge Case 2: All Negative Numbers

Array:

`[-5, -2, -9, -1]`

Maximum is:

`-1`

Minimum is:

`-9`

If you initialize maximum to 0, you will get the wrong answer.

### Edge Case 3: Duplicate Values

Array:

`[3, 5, 3, 7, 5]`

If searching for 3, linear search may stop at the first occurrence.

If counting occurrences, you must not stop after the first match.

### Edge Case 4: Target Not Present

Search target:

`99`

Array:

`[10, 20, 30]`

`found` should remain false.

### Edge Case 5: Empty Collection Conceptually

Built-in C++ arrays cannot have size 0 in standard C++.

But in DSA, you will often deal with collections where the number of active elements can be 0.

For now, understand the idea:

If there are no elements, operations like maximum, minimum, and average may be undefined.

You must handle such cases explicitly when using dynamic arrays later.

## Guided Practice

### Problem

Write a program that:

- Stores 5 integers in an array.

- Prints the array.

- Finds the sum.

- Finds the average.

Array:

`int nums[5] = {10, 20, 30, 40, 50};`

Expected average:

`30`

### Step 1: Print Array

```cpp
for (int i = 0; i < 5; i++) {
    cout << nums[i] << " ";
}


```
### Step 2: Compute Sum
int sum = 0;

for (int i = 0; i < 5; i++) {
    sum = sum + nums[i];
}


### Step 3: Compute Average

Because average may be decimal, use `double`.

`double average = sum / 5.0;`

Complete code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[5] = {10, 20, 30, 40, 50};

    cout << "Array: ";
    for (int i = 0; i < 5; i++) {
        cout << nums[i] << " ";
    }
    cout << endl;

    int sum = 0;

    for (int i = 0; i < 5; i++) {
        sum = sum + nums[i];
    }

    double average = sum / 5.0;

    cout << "Sum: " << sum << endl;
    cout << "Average: " << average << endl;

    return 0;
}

```

**Output:**

```text
Array: 10 20 30 40 50
Sum: 150
Average: 30

```

## Independent Practice

### Practice 1: Count Positives and Negatives

Write a program that takes an array of 6 integers:

`int nums[6] = {-3, 5, 0, -8, 12, 7};`

Count:

- positive numbers,

- negative numbers,

- zeros.

Expected:

```cpp
Positive: 3
Negative: 2
Zero: 1
 Hint 1 Use three counters initialized to 0. Hint 2 Inside the loop: if nums[i] > 0, increment positiveCount. else if nums[i] < 0, increment negativeCount. else increment zeroCount. Solution #include <iostream>
using namespace std;

int main() {
    int nums[6] = {-3, 5, 0, -8, 12, 7};

    int positiveCount = 0;
    int negativeCount = 0;
    int zeroCount = 0;

    for (int i = 0; i < 6; i++) {
        if (nums[i] > 0) {
            positiveCount++;
        } else if (nums[i] < 0) {
            negativeCount++;
        } else {
            zeroCount++;
        }
    }

    cout << "Positive: " << positiveCount << endl;
    cout << "Negative: " << negativeCount << endl;
    cout << "Zero: " << zeroCount << endl;

    return 0;
}

```

### Practice 2: Find Second Largest

Write a program to find the second largest element in:

`int nums[5] = {12, 45, 7, 89, 33};`

Expected:

```cpp
45
 Hint 1 You can find the largest first. Hint 2 Then loop again and find the largest element that is not equal to the maximum. Simple solution #include <iostream>
using namespace std;

int main() {
    int nums[5] = {12, 45, 7, 89, 33};

    int maxElement = nums[0];

    for (int i = 1; i < 5; i++) {
        if (nums[i] > maxElement) {
            maxElement = nums[i];
        }
    }

    int secondMax = nums[0];

    for (int i = 0; i < 5; i++) {
        if (nums[i] != maxElement) {
            if (nums[i] > secondMax) {
                secondMax = nums[i];
            }
        }
    }

    cout << "Second largest: " << secondMax << endl;

    return 0;
}

```

Note: This simple version assumes there are at least two distinct values. Later, you will learn to handle duplicates and edge cases more carefully.

## Challenge Problems

### Challenge 1: Check If Array Is Sorted

Write a program that checks whether this array is sorted in ascending order:

`int nums[5] = {1, 3, 5, 7, 9};`

Expected:

`Sorted`

Another test:

`int nums[5] = {1, 5, 3, 7, 9};`

Expected:

```cpp
Not Sorted
 Hint 1 Compare each element with the next element. Hint 2 If nums[i] > nums[i + 1], then it is not sorted. Solution #include <iostream>
using namespace std;

int main() {
    int nums[5] = {1, 5, 3, 7, 9};

    bool sorted = true;

    for (int i = 0; i < 4; i++) {
        if (nums[i] > nums[i + 1]) {
            sorted = false;
            break;
        }
    }

    if (sorted) {
        cout << "Sorted" << endl;
    } else {
        cout << "Not Sorted" << endl;
    }

    return 0;
}

```

Important loop bound:

`i < 4`

or:

`i < n - 1`

because we access:

`nums[i + 1]`

If `i = 4`, then `i + 1 = 5`, which is out of bounds.

### Challenge 2: Count Frequency of a Target

Write a program that counts how many times a target appears in:

- int nums[7] = {3, 5, 3, 8, 3, 1, 3};

- int target = 3;

Expected:

```cpp
4
 Solution #include <iostream>
using namespace std;

int main() {
    int nums[7] = {3, 5, 3, 8, 3, 1, 3};
    int target = 3;
    int count = 0;

    for (int i = 0; i < 7; i++) {
        if (nums[i] == target) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

### Challenge 3: Reverse Without Built-in Swap

You already saw reversal using `temp`.

Now write a function:

`void reverseArray(int arr[], int n)`

that reverses the array in place.

Then call it from `main`.

```cpp
Solution #include <iostream>
using namespace std;

void reverseArray(int arr[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int temp = arr[i];
        arr[i] = arr[n - 1 - i];
        arr[n - 1 - i] = temp;
    }
}

int main() {
    int nums[5] = {10, 20, 30, 40, 50};

    reverseArray(nums, 5);

    for (int i = 0; i < 5; i++) {
        cout << nums[i] << " ";
    }

    cout << endl;

    return 0;
}

```

Important note:

When an array is passed to a function, changes made inside the function affect the original array.

This is different from ordinary pass-by-value for single variables.

You will understand the memory reason more clearly in Chapter 14.

For now, remember:

Arrays passed to functions can be modified inside the function.

## Debugging Practice

Find and fix the bugs.

### Debugging 1

This program should print all elements of an array of size 5.

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[5] = {1, 2, 3, 4, 5};

    for (int i = 1; i <= 5; i++) {
        cout << nums[i] << " ";
    }

    return 0;
}
 Answer
```

Problem:

Indexes are wrong.

Valid indexes:

`0 to 4`

The loop uses:

`1 to 5`

This skips `nums[0]` and accesses invalid `nums[5]`.

Fix:

```cpp
for (int i = 0; i < 5; i++) {
    cout << nums[i] << " ";
}

```

### Debugging 2

This program should find the maximum element.

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[4] = {-10, -20, -5, -30};
    int maxElement = 0;

    for (int i = 0; i < 4; i++) {
        if (nums[i] > maxElement) {
            maxElement = nums[i];
        }
    }

    cout << maxElement << endl;

    return 0;
}

```

Expected:

`-5`

Actual:

- 0

- Answer

Problem:

`maxElement` initialized to 0, but 0 is not in the array.

Fix:

`int maxElement = nums[0];`

And optionally start loop from `i = 1`.

Corrected:

```cpp
int maxElement = nums[0];

for (int i = 1; i < 4; i++) {
    if (nums[i] > maxElement) {
        maxElement = nums[i];
    }
}

```

### Debugging 3

This program should copy array `a` into array `b`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[4] = {1, 2, 3, 4};
    int b[4];

    b = a;

    for (int i = 0; i < 4; i++) {
        cout << b[i] << " ";
    }

    return 0;
}
 Answer
```

Problem:

Built-in arrays cannot be copied using `b = a`.

Fix:

```cpp
for (int i = 0; i < 4; i++) {
    b[i] = a[i];
}

```

### Debugging 4

This program should reverse an array of size 6.

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[6] = {1, 2, 3, 4, 5, 6};
    int n = 6;

    for (int i = 0; i < n; i++) {
        int temp = nums[i];
        nums[i] = nums[n - 1 - i];
        nums[n - 1 - i] = temp;
    }

    for (int i = 0; i < n; i++) {
        cout << nums[i] << " ";
    }

    return 0;
}

```

Expected:

`6 5 4 3 2 1`

Actual:

- 1 2 3 4 5 6

- Answer

Problem:

The loop runs for all `n` elements, so every pair is swapped twice.

Fix:

`for (int i = 0; i < n / 2; i++)`

## Predict the Output

### Question 1

- #include <iostream>

- using namespace std;

- int main() {

- int nums[4] = {5, 10, 15, 20};

- cout << nums[1] << " ";

- cout << nums[3] << endl;

- return 0;

- }

- Answer 10 20

### Question 2

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[5] = {1, 2, 3, 4, 5};
    int sum = 0;

    for (int i = 0; i < 5; i += 2) {
        sum += nums[i];
    }

    cout << sum << endl;

    return 0;
}
 Answer
```

Loop visits:

`i = 0, 2, 4`

Elements:

- nums[0] = 1

- nums[2] = 3

- nums[4] = 5

Sum:

`9`

### Question 3

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[4] = {10, 20, 30, 40};

    nums[1] = nums[0] + nums[3];

    for (int i = 0; i < 4; i++) {
        cout << nums[i] << " ";
    }

    return 0;
}
 Answer
```

Initially:

`[10, 20, 30, 40]`

nums[1] = nums[0] + nums[3] = 10 + 40 = 50

Final array:

`[10, 50, 30, 40]`

**Output:**

`10 50 30 40`

### Question 4

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[5] = {2, 4, 6, 8, 10};
    int count = 0;

    for (int i = 0; i < 5; i++) {
        if (nums[i] % 2 == 0) {
            count++;
        } else {
            count--;
        }
    }

    cout << count << endl;

    return 0;
}
 Answer
```

All numbers are even, so `count++` happens 5 times.

**Output:**

`5`

## Convert Logic to Code

Plain English logic:

- 1. Create an array of 5 integers.

- 2. Read 5 values from the user into the array.

- 3. Find the largest value.

- 4. Print the largest value.

Convert this to C++.

```cpp
Solution #include <iostream>
using namespace std;

int main() {
    int nums[5];

    cout << "Enter 5 numbers:" << endl;

    for (int i = 0; i < 5; i++) {
        cin >> nums[i];
    }

    int maxElement = nums[0];

    for (int i = 1; i < 5; i++) {
        if (nums[i] > maxElement) {
            maxElement = nums[i];
        }
    }

    cout << "Largest: " << maxElement << endl;

    return 0;
}

```

## Convert Code to Logic

Here is C++ code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[6] = {3, 7, 2, 9, 4, 6};
    int target = 5;
    bool found = false;

    for (int i = 0; i < 6; i++) {
        if (nums[i] == target) {
            found = true;
            break;
        }
    }

    if (found) {
        cout << "Found" << endl;
    } else {
        cout << "Not Found" << endl;
    }

    return 0;
}

```

Describe what it does in plain English.

Answer

The program searches the array for the value `5`.

It checks elements one by one from left to right.

If it finds `5`, it prints:

`Found`

If it finishes checking all elements without finding `5`, it prints:

`Not Found`

Since the array is:

`[3, 7, 2, 9, 4, 6]`

the output is:

`Not Found`

## Think Before You Code

For each problem below, first write:

- Input

- Output

- Algorithm

- Edge cases

Then write C++.

### Problem 1: Sum of Even Numbers in Array

Array:

`int nums[7] = {1, 2, 3, 4, 5, 6, 7};`

Expected sum of even numbers:

`12`

Because:

`2 + 4 + 6 = 12`

### Problem 2: Count Elements Greater Than Average

Array:

`int nums[5] = {10, 20, 30, 40, 50};`

Average:

`30`

Elements greater than average:

`40, 50`

Expected count:

`2`

Important:

Compute average using `double` if needed, but comparison can be done carefully.

### Problem 3: Find Index of First Occurrence

Array:

- int nums[6] = {4, 8, 2, 8, 6, 8};

- int target = 8;

Expected output:

`1`

Because the first `8` is at index 1.

If target not found, print:

`-1`

This is a very common DSA pattern.

## Mini Project: Student Marks Analyzer

### Goal

Build a small program that analyzes marks of 5 students.

### Requirements

- Store 5 marks in an array.

- Print all marks.

- Find total marks.

- Find average marks.

- Find highest mark.

- Find lowest mark.

- Count how many students passed, assuming pass mark is 40.

Example input:

`int marks[5] = {35, 80, 40, 25, 90};`

Expected output:

- Marks: 35 80 40 25 90

- Total: 270

- Average: 54

- Highest: 90

- Lowest: 25

- Passed: 3

### Algorithm

- 1. Start

- 2. Create array marks with 5 values

- 3. Print array

- 4. Initialize sum = 0, highest = marks[0], lowest = marks[0], passed = 0

- 5. Loop i from 0 to 4:

- sum = sum + marks[i]

- if marks[i] > highest:

- highest = marks[i]

- if marks[i] < lowest:

- lowest = marks[i]

- if marks[i] >= 40:

- passed = passed + 1

- 6. average = sum / 5.0

- 7. Print results

- 8. Stop

### C++ Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int marks[5] = {35, 80, 40, 25, 90};

    cout << "Marks: ";
    for (int i = 0; i < 5; i++) {
        cout << marks[i] << " ";
    }
    cout << endl;

    int sum = 0;
    int highest = marks[0];
    int lowest = marks[0];
    int passed = 0;

    for (int i = 0; i < 5; i++) {
        sum = sum + marks[i];

        if (marks[i] > highest) {
            highest = marks[i];
        }

        if (marks[i] < lowest) {
            lowest = marks[i];
        }

        if (marks[i] >= 40) {
            passed++;
        }
    }

    double average = sum / 5.0;

    cout << "Total: " << sum << endl;
    cout << "Average: " << average << endl;
    cout << "Highest: " << highest << endl;
    cout << "Lowest: " << lowest << endl;
    cout << "Passed: " << passed << endl;

    return 0;
}


```
### What This Project Teaches

This combines:

- array traversal,

- accumulator pattern,

- running maximum,

- running minimum,

- conditional counting,

- integer to double division,

- and clean output.

These are foundational DSA patterns.

## Self-Check

- What is the valid index range for an array of size 7?

- Why is arr[7] invalid for int arr[7];?

- How do you print all elements of an array using a loop?

- Why should maximum initialization use arr[0] instead of 0?

- How many iterations are needed to reverse an array of size 10?

- What is linear search?

- Why can’t we copy built-in arrays using b = a?

- What happens if you access an out-of-bound index?

## Mastery Test

Attempt these without looking at previous examples.

### Part 1: Conceptual Questions

- Define array in simple words.

- What is zero-based indexing?

- If an array has size n, what is the last valid index?

- What does traversal mean?

- Why are arrays useful compared to using many separate variables?

### Part 2: Predict the Output

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[5] = {2, 4, 6, 8, 10};
    int sum = 0;

    for (int i = 1; i < 4; i++) {
        sum += nums[i];
    }

    cout << sum << endl;

    return 0;
}
 Answer
```

Loop visits indexes:

`1, 2, 3`

Values:

`4, 6, 8`

Sum:

`18`

### Part 3: Find the Bug

```cpp
#include <iostream>
using namespace std;

int main() {
    int nums[4] = {1, 2, 3, 4};
    int sum = 0;

    for (int i = 0; i <= 4; i++) {
        sum += nums[i];
    }

    cout << sum << endl;

    return 0;
}
 Answer
```

Out-of-bounds access.

When `i = 4`, `nums[4]` is invalid.

Fix:

`for (int i = 0; i < 4; i++)`

### Part 4: Write Code

Write a program that:

- Creates an array of 6 integers.

- Counts how many elements are divisible by 3.

Example array:

`int nums[6] = {3, 7, 9, 10, 12, 15};`

Expected output:

`4`

Because:

```cpp
3, 9, 12, 15
 Solution #include <iostream>
using namespace std;

int main() {
    int nums[6] = {3, 7, 9, 10, 12, 15};
    int count = 0;

    for (int i = 0; i < 6; i++) {
        if (nums[i] % 3 == 0) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}

```

### Part 5: Write a Function

Write a function:

`int findSum(int arr[], int n)`

that returns the sum of all elements in the array.

Use it in `main` to print the sum of:

`int nums[5] = {10, 20, 30, 40, 50};`

Expected output:

```cpp
150
 Solution #include <iostream>
using namespace std;

int findSum(int arr[], int n) {
    int sum = 0;

    for (int i = 0; i < n; i++) {
        sum += arr[i];
    }

    return sum;
}

int main() {
    int nums[5] = {10, 20, 30, 40, 50};

    int total = findSum(nums, 5);

    cout << total << endl;

    return 0;
}

```

### Part 6: Edge Case Handling

Write a program that finds the maximum element in an array.

Your program should handle the case where the array has only one element.

Example:

`int nums[1] = {42};`

Expected output:

```cpp
42
 Solution #include <iostream>
using namespace std;

int main() {
    int nums[1] = {42};
    int n = 1;

    int maxElement = nums[0];

    for (int i = 1; i < n; i++) {
        if (nums[i] > maxElement) {
            maxElement = nums[i];
        }
    }

    cout << maxElement << endl;

    return 0;
}

```

The loop does not run because `i = 1` and `n = 1`, so `1 < 1` is false.

The answer remains `nums[0]`, which is correct.

## DSA Connection

Arrays are the first true data structure you have studied.

In DSA, you will use arrays to implement or understand:

- Linear search

- Binary search

- Bubble sort

- Selection sort

- Insertion sort

- Two-pointer problems

- Prefix sums

- Sliding window

- Matrix traversal

- Hashing basics

- Dynamic programming tables

For example, binary search works on a sorted array and repeatedly checks the middle index:

`mid = low + (high - low) / 2;`

The indexes `low`, `high`, and `mid` are array indexes.

If your understanding of array bounds is weak, binary search becomes full of subtle bugs.

Similarly, sorting algorithms swap array elements:

`arr[j] = arr[j + 1];`

Again, index safety is essential.

So this chapter is not just about arrays.

It is about preparing your mind for indexed data manipulation, which is central to DSA.

## Learning Objectives (recorded)

- In Chapter 11, you learned how to debug programs systematically. Now we expand the kind of data your programs can handle.
- Until now, each variable stored one value:
- int age = 21;
- But many real problems involve groups of values:
- marks of 50 students,
- prices of 100 products,
- temperatures of 7 days,
- positions in a board game,
- elements in a list.
- By the end of this chapter, you will understand:
- why arrays are needed,
- what an array is,

## Key Takeaways (recorded)

- Arrays allow programs to store and process multiple related values using a single name and numeric indexes.
- You learned:
- arrays are rows of same-type boxes,
- indexes start at 0,
- an array of size n has valid indexes 0 to n - 1,
- loops are used to traverse arrays,
- common array operations include printing, summing, finding max/min, counting, searching, reversing, and copying,
- out-of-bound access is a serious and common mistake,
- array problems require careful attention to loop boundaries.
- The most important habit from this chapter is:

## Self-Assessment (recorded)

- Declaration
- Initialization at Declaration
- Partial Initialization
- Accessing Elements
- Modifying Elements
- Traversing an Array

