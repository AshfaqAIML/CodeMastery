---
lesson_id: CPP-FOR-DSA-CH01-L16
title: "Chapter 16 — Basic Efficiency and Complexity Thinking"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 33
order: 16
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-16-basic-efficiency-and-complexity-thinking"
---

**Summary.** In DSA, there are usually many ways to solve the same problem.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 15, you learned how recursion works and how to trace simple recursive functions. Now we add a new and extremely important question to your problem-solving process:
- Is my solution doing too much work?
- By the end of this chapter, you will understand:
- what “efficiency” means in programming
- why we care about how much work a program does as input grows
- how to estimate work by counting repeated operations
- what constant work means
- what linear work means
- what quadratic work means
- how loops affect work
- how nested loops affect work
- how recursion depth affects work and memory

---

# Chapter 16 — Basic Efficiency and Complexity Thinking

## Why This Matters for DSA

In DSA, there are usually many ways to solve the same problem.

For example, suppose you need to find whether a number exists in an array.

You could check every element one by one:

```cpp
for (int i = 0; i < n; i++) {
    if (arr[i] == target) {
        return true;
    }
}

```

This works.

But if the array has 100,000 elements, this may take a lot of work.

If the array is sorted, there may be a smarter way:

binary search

Binary search does far less work for large inputs.

In DSA, a solution can be:

| Situation | Result |
| --- | --- |
| Correct and fast | Good solution |
| Correct but slow | May fail under large constraints |
| Fast but wrong | Bad solution |
| Wrong and slow | Worst solution |

Your goal is to become able to recognize not only whether code is correct, but also whether it is reasonably efficient.

This chapter gives you the beginner-level foundation for that skill.

## Prerequisite

Chapters 1–15:

- Variables

- Conditions

- Loops

- Functions

- Arrays

- Strings

- Recursion basics

You should already know how to write loops and trace them.

Now you will learn to estimate how much work those loops do.

## Start With Intuition

Imagine two students are asked to add numbers from 1 to 100.

Student A does this:

`1 + 2 + 3 + ... + 100`

one by one.

That takes 100 addition steps.

Student B uses a formula:

`sum = n * (n + 1) / 2`

For `n = 100`:

`100 * 101 / 2 = 5050`

That takes only a few steps.

Both answers are correct.

But Student B did much less work.

In programming, this is the difference between:

- a linear solution: work grows with n

- a constant solution: work stays small even when n grows

We do not always need the fastest possible solution.

But we do need to avoid solutions that do unnecessarily huge amounts of work.

## Core Concept

### What Is Efficiency?

In programming, efficiency means:

Using a reasonable amount of time and memory to solve a problem.

When we talk about efficiency, we usually ask two questions:

- Time efficiency

How much work does the program do?

- Space efficiency

How much extra memory does the program use?

In this chapter, we focus mostly on time/work, and then introduce basic space thinking.

### Why Do We Care About Growth?

A program that is slow for small inputs may become unbearably slow for large inputs.

For example:

| Input size | Linear work | Quadratic work |
| --- | --- | --- |
| n = 10 | about 10 steps | about 100 steps |
| n = 100 | about 100 steps | about 10,000 steps |
| n = 1,000 | about 1,000 steps | about 1,000,000 steps |
| n = 10,000 | about 10,000 steps | about 100,000,000 steps |

Notice the difference.

Linear work grows slowly.

Quadratic work grows very quickly.

In DSA, input sizes can be large. A quadratic solution may be acceptable for `n = 100`, but disastrous for `n = 100,000`.

That is why we learn to estimate growth before writing complex algorithms.

### What Does “Work” Mean?

In beginner complexity thinking, work means the number of basic operations the program performs.

Basic operations include things like:

- comparing two values

- adding numbers

- assigning a value

- reading an array element

- printing a value

- checking a condition

We do not count every microscopic CPU instruction.

We count the major repeated steps in the code.

For example:

```cpp
for (int i = 0; i < n; i++) {
    cout << i;
}

```

The loop runs `n` times.

So the work grows proportionally with `n`.

We call this linear work.

## Important Terminology

### Input Size

Usually represented by `n`.

It means the amount of data the program processes.

Examples:

- if the input is a number n, then n may be the input size

- if the input is an array of 100 elements, then n = 100

- if the input is a string of length 50, then n = 50

### Constant Work

Work that does not grow with input size.

Example:

`int sum = a + b;`

Whether `a` and `b` are small or large numbers, adding them takes one basic operation.

We write this as:

`O(1)`

Read as:

order one

or:

constant time

### Linear Work

Work that grows directly with input size.

If input size doubles, work roughly doubles.

Example:

```cpp
for (int i = 0; i < n; i++) {
    cout << i;
}

```

We write this as:

`O(n)`

Read as:

order n

or:

linear time

### Quadratic Work

Work that grows with the square of input size.

If input size doubles, work roughly becomes four times larger.

Example:

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        cout << i << j;
    }
}

```

We write this as:

`O(n²)`

Read as:

order n squared

or:

quadratic time

### Time Complexity

A way to describe how the amount of work grows as input size grows.

We are not measuring seconds.

We are measuring growth pattern.

### Space Complexity

A way to describe how extra memory usage grows as input size grows.

For example:

- a few variables: constant space

- an array of size n: linear space

### Big-O Notation

A simple notation used to describe growth.

You do not need advanced mathematics right now.

For this chapter, understand:

| Notation | Meaning |
| --- | --- |
| O(1) | constant work |
| O(n) | linear work |
| O(n²) | quadratic work |

Big-O ignores small details and focuses on the dominant growth pattern.

## Mental Model

Think of complexity as asking:

If I make the input bigger, how much more work does my program do?

### Constant Work Model

- Input size:   1    10    100    1000    10000

- Work:         1     1      1       1        1

The work stays flat.

### Linear Work Model

- Input size:   1    10    100    1000    10000

- Work:         1    10    100    1000    10000

The work grows in a straight line.

### Quadratic Work Model

- Input size:   1    10    100    1000    10000

- Work:         1   100  10000 1000000 100000000

The work explodes quickly.

This is the most important intuition in this chapter.

## C++ Syntax for Complexity Thinking

There is no special C++ syntax for complexity.

Instead, we learn to read normal code and estimate work.

The main patterns are:

### Single statement

`int x = a + b;`

Usually constant work:

`O(1)`

### Single loop depending on n

```cpp
for (int i = 0; i < n; i++) {
    // constant work
}

```

Linear work:

`O(n)`

### Nested loops both depending on n

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        // constant work
    }
}

```

Quadratic work:

`O(n²)`

### Loop with inner loop depending on i

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) {
        // constant work
    }
}

```

This is still quadratic growth:

`O(n²)`

Why?

Because the total number of inner-loop executions is:

`0 + 1 + 2 + ... + (n - 1)`

which grows like:

`n² / 2`

In Big-O, we ignore the `/ 2`, so it is:

`O(n²)`

## First Example

Let us compare three programs.

### Program 1: Constant Work

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 1000000;

    cout << n << endl;

    return 0;
}

```

This prints one value.

It does not loop over `n`.

The work does not grow with `n`.

Complexity:

`O(1)`

### Program 2: Linear Work

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 1000000;

    for (int i = 0; i < n; i++) {
        cout << i << " ";
    }

    cout << endl;

    return 0;
}

```

The loop runs `n` times.

If `n` becomes twice as large, the loop runs twice as many times.

Complexity:

`O(n)`

### Program 3: Quadratic Work

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 1000;

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cout << i << j << " ";
        }
    }

    cout << endl;

    return 0;
}

```

The outer loop runs `n` times.

For each outer-loop iteration, the inner loop runs `n` times.

Total inner-loop executions:

`n * n = n²`

Complexity:

`O(n²)`

## Step-by-Step Execution

Let us count work for:

```cpp
for (int i = 0; i < n; i++) {
    cout << i;
}

```

Assume `n = 4`.

Execution:

| Step | i | Condition i < 4 | Body executed? | Work count |
| --- | --- | --- | --- | --- |
| 1 | 0 | true | yes | 1 |
| 2 | 1 | true | yes | 2 |
| 3 | 2 | true | yes | 3 |
| 4 | 3 | true | yes | 4 |
| 5 | 4 | false | no | loop stops |

The body runs 4 times.

So the dominant work is proportional to `n`.

Therefore:

`O(n)`

## Dry Run

Let us dry run a nested loop and count total inner-loop executions.

```cpp
int n = 4;

for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        // do something constant
    }
}

```

Outer loop values:

`i = 0, 1, 2, 3`

For each `i`, inner loop runs 4 times.

Total executions:

`4 * 4 = 16`

Since `n = 4`, this is:

`n²`

So complexity:

`O(n²)`

Now consider this variation:

```cpp
int n = 4;

for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        // do something constant
    }
}

```

Count inner-loop executions:

| i | Inner loop runs for | Count |
| --- | --- | --- |
| 0 | j = 0 | 1 |
| 1 | j = 0, 1 | 2 |
| 2 | j = 0, 1, 2 | 3 |
| 3 | j = 0, 1, 2, 3 | 4 |

Total:

`1 + 2 + 3 + 4 = 10`

For general `n`, total is:

`1 + 2 + 3 + ... + n`

which is:

`n * (n + 1) / 2`

This grows like `n²`.

So complexity:

`O(n²)`

Important lesson:

A nested loop does not need to run exactly `n * n` times to be quadratic. If the total work grows like `n²`, it is `O(n²)`.

## More Examples

Now we analyze progressively realistic code snippets.

## Example 1: Finding Maximum in an Array

```cpp
int findMax(int arr[], int n) {
    int maxElement = arr[0];

    for (int i = 1; i < n; i++) {
        if (arr[i] > maxElement) {
            maxElement = arr[i];
        }
    }

    return maxElement;
}


```
### Work Analysis

The loop runs from index `1` to `n - 1`.

That is about `n - 1` iterations.

Inside the loop, we do constant work:

- compare arr[i] > maxElement

- maybe assign maxElement = arr[i]

So total work grows linearly with `n`.

Time complexity:

`O(n)`

Space complexity:

We use only a few extra variables:

- maxElement

- i

No extra array.

Space complexity:

`O(1)`

## Example 2: Checking If Array Is Sorted

```cpp
bool isSorted(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }

    return true;
}


```
### Work Analysis

In the worst case, the array is sorted, so the loop runs all the way to `n - 2`.

That is about `n` iterations.

Time complexity:

`O(n)`

Space complexity:

`O(1)`

## Example 3: Linear Search

```cpp
bool linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return true;
        }
    }

    return false;
}


```
### Work Analysis

Worst case: target is not present, or target is at the last position.

The loop may run `n` times.

Time complexity:

`O(n)`

Space complexity:

`O(1)`

## Example 4: Counting Pairs in an Array

Suppose we want to count how many pairs of elements sum to a target.

```cpp
int countPairsWithSum(int arr[], int n, int target) {
    int count = 0;

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (arr[i] + arr[j] == target) {
                count++;
            }
        }
    }

    return count;
}


```
### Work Analysis

Outer loop runs `n` times.

Inner loop runs:

- when i = 0: n - 1 times

- when i = 1: n - 2 times

- when i = 2: n - 3 times

- ...

- when i = n - 2: 1 time

Total:

`(n - 1) + (n - 2) + ... + 1`

This grows like:

`n² / 2`

So time complexity:

`O(n²)`

Space complexity:

`O(1)`

This is a very important pattern.

Many beginner solutions become slow because they check all pairs using nested loops.

## Example 5: Printing a Square Pattern

```cpp
int n = 5;

for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        cout << "* ";
    }
    cout << endl;
}


```
### Work Analysis

Outer loop: `n` times.

Inner loop: `n` times for each outer iteration.

Total star prints:

`n * n = n²`

Time complexity:

`O(n²)`

This is expected because we are printing `n²` symbols.

If the output itself has `n²` characters, the program must do at least that much work.

## Example 6: Printing a Triangle Pattern

```cpp
int n = 5;

for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << "* ";
    }
    cout << endl;
}


```
### Work Analysis

Number of stars printed:

`1 + 2 + 3 + ... + n`

This grows like:

`n² / 2`

Time complexity:

`O(n²)`

Even though the triangle looks smaller than a square, the total printed symbols still grow quadratically.

## Example 7: Recursive Sum

```cpp
int sum(int n) {
    if (n == 0) {
        return 0;
    }

    return n + sum(n - 1);
}


```
### Work Analysis

For input `n`, the function calls itself with:

`n - 1, n - 2, ..., 0`

That is about `n + 1` calls.

Each call does constant work besides the recursive call.

Time complexity:

`O(n)`

Space complexity:

Because recursion uses the call stack, the maximum depth is about `n`.

So extra space complexity:

`O(n)`

This is an important insight:

A recursive function that calls itself `n` times may use `O(n)` stack space.

## Example 8: Naive Recursive Fibonacci

```cpp
int fibonacci(int n) {
    if (n == 0) return 0;
    if (n == 1) return 1;

    return fibonacci(n - 1) + fibonacci(n - 2);
}


```
### Work Analysis

This is correct but inefficient.

Why?

Because it repeats the same calculations many times.

For example, to compute `fibonacci(5)`:

```text
fibonacci(5)
├── fibonacci(4)
│   ├── fibonacci(3)
│   │   ├── fibonacci(2)
│   │   └── fibonacci(1)
│   └── fibonacci(2)
└── fibonacci(3)
    ├── fibonacci(2)
    └── fibonacci(1)

```

Notice that `fibonacci(3)` is computed multiple times.

The number of calls grows very quickly, much faster than linear or quadratic.

For this beginner chapter, you do not need the exact formula.

Just understand:

This recursive Fibonacci solution does a lot of repeated work and becomes very slow for moderately large `n`.

This is why later you will learn dynamic programming: to store repeated results and avoid doing the same work again.

## Common Beginner Mistakes

### Mistake 1: Thinking Fewer Lines of Code Means Faster Code

Example:

`int sum = n * (n + 1) / 2;`

This is one line.

It is also constant work.

But this:

```cpp
for (int i = 1; i <= n; i++) {
    sum += i;
}

```

uses more lines and does linear work.

However, line count is not the real measure.

The real measure is how work grows with input size.

### Mistake 2: Ignoring Input Size

A nested loop may be fine for `n = 10`.

But terrible for `n = 100000`.

Always ask:

What if the input is large?

### Mistake 3: Assuming All Nested Loops Are Exactly n²

Example:

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < 5; j++) {
        cout << i << j;
    }
}

```

The inner loop runs 5 times, not `n` times.

Total work:

`5 * n`

We ignore the constant factor 5.

So complexity:

`O(n)`

Not `O(n²)`.

Important rule:

A nested loop is quadratic only if the inner loop’s work grows with `n`.

### Mistake 4: Counting Seconds Instead of Growth

Different computers run at different speeds.

Instead of asking:

How many seconds will this take?

we ask:

How does the amount of work change when input size changes?

That is more useful for algorithm design.

### Mistake 5: Forgetting Space Complexity

A solution may use little time but lots of memory.

Example:

```cpp
int countFrequency(int arr[], int n) {
    int freq[1000000] = {0};

    for (int i = 0; i < n; i++) {
        freq[arr[i]]++;
    }

    return freq[0];
}

```

The loop is linear:

`O(n)`

But the array uses fixed large memory.

If the array size depends on input size, space may become linear or worse.

Always ask:

Am I creating extra arrays, strings, or recursion depth?

### Mistake 6: Thinking Recursion Is Always Slower or Always Better

Recursion is neither automatically good nor automatically bad.

It depends on the problem.

For simple counting, a loop may be safer.

For tree traversal, recursion may be natural and clear.

But recursion uses stack space.

So always consider both time and space.

### Mistake 7: Optimizing Too Early

Beginners sometimes try to write clever fast code before making sure the logic is correct.

The proper order is:

- 1. Make it work.

- 2. Make it correct.

- 3. Make it clear.

- 4. Make it efficient if needed.

Do not sacrifice correctness for fake speed.

## Edge Cases

### Edge Case 1: n = 0

Many loops do not run when `n = 0`.

Example:

```cpp
for (int i = 0; i < n; i++) {
    cout << i;
}

```

If `n = 0`, loop runs zero times.

Work is constant.

But complexity is still described as:

`O(n)`

because for general input size, work grows with `n`.

### Edge Case 2: n = 1

Single-element cases often reveal boundary bugs.

Example:

```cpp
int maxElement = arr[0];

for (int i = 1; i < n; i++) {
    if (arr[i] > maxElement) {
        maxElement = arr[i];
    }
}

```

If `n = 1`, loop does not run, but `arr[0]` is valid.

Correct.

But if you wrote:

`int maxElement = arr[1];`

then `n = 1` would crash.

Complexity thinking should go together with correctness.

### Edge Case 3: Very Large n

If `n` is very large, quadratic work may become impossible.

Example:

- n = 100000

- n² = 10,000,000,000

Ten billion operations is usually too slow.

In DSA problems, constraints often tell you how large `n` can be.

You will learn to use constraints in Chapter 19.

### Edge Case 4: Inner Loop Depends on Outer Loop

Example:

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) {
        // constant work
    }
}

```

Total work:

`0 + 1 + 2 + ... + n - 1`

This is still quadratic:

`O(n²)`

Do not assume only `j < n` creates quadratic work.

### Edge Case 5: Early Return

Example:

```cpp
bool linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return true;
        }
    }
    return false;
}

```

If target is found early, the loop may stop quickly.

But complexity usually considers the worst case.

Worst case:

`target not present or at end`

So:

`O(n)`

Important idea:

We often analyze worst-case work because we need to know how the program behaves when things are hardest.

## Guided Practice

### Problem

Estimate the time complexity of this code:

```cpp
int n = 100;
int sum = 0;

for (int i = 0; i < n; i++) {
    sum += i;
}


```
### Step 1: Identify the Loop

The loop runs from:

`i = 0 to i = n - 1`

That is `n` iterations.

### Step 2: Analyze Work Inside Loop

Inside the loop:

`sum += i;`

This is constant work.

### Step 3: Multiply

Total work:

`n * constant`

Ignore the constant factor.

Complexity:

`O(n)`

## Independent Practice

Try these yourself first.

### Practice 1: Constant or Linear?

- int x = 10;

- int y = 20;

- int z = x + y;

- Answer

This does a fixed number of operations.

Time complexity:

`O(1)`

### Practice 2: Linear Work

- for (int i = 0; i < n; i++) {

- cout << i << " ";

- }

- Answer

The loop runs `n` times.

Time complexity:

`O(n)`

### Practice 3: Quadratic Work

- for (int i = 0; i < n; i++) {

- for (int j = 0; j < n; j++) {

- cout << i << j << " ";

- }

- }

- Answer

Outer loop runs `n` times.

Inner loop runs `n` times for each outer iteration.

Total:

`n * n = n²`

Time complexity:

`O(n²)`

### Practice 4: Nested Loop with Constant Inner Loop

- for (int i = 0; i < n; i++) {

- for (int j = 0; j < 3; j++) {

- cout << i << j << " ";

- }

- }

- Answer

Inner loop runs 3 times, which is constant.

Total work:

`3 * n`

Ignore constant factor 3.

Time complexity:

`O(n)`

## Challenge Problems

These require deeper thinking.

### Challenge 1: Triangle Pattern Complexity

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) {
        cout << "* ";
    }
    cout << endl;
}

```

What is the time complexity?

Hint 1 Count how many times the inner loop runs for each i. Hint 2 Total stars: `0 + 1 + 2 + ... + n - 1`
 Solution

Total work grows like:

`n² / 2`

Ignore constant factor.

Time complexity:

`O(n²)`

### Challenge 2: Two Separate Loops

```cpp
for (int i = 0; i < n; i++) {
    cout << i;
}

for (int j = 0; j < n; j++) {
    cout << j;
}

```

What is the time complexity?

Hint Add the work of both loops. Solution

First loop:

`O(n)`

Second loop:

`O(n)`

Total:

`O(n) + O(n) = O(2n)`

Ignore constant factor:

`O(n)`

Important rule:

Separate linear loops add up, but the result is still linear.

### Challenge 3: Loop and Nested Loop Together

```cpp
for (int i = 0; i < n; i++) {
    cout << i;
}

for (int j = 0; j < n; j++) {
    for (int k = 0; k < n; k++) {
        cout << j << k;
    }
}

```

What is the overall time complexity?

Hint First part is O(n). Second part is O(n²). Which dominates? Solution

First loop:

`O(n)`

Nested loops:

`O(n²)`

Total:

`O(n) + O(n²)`

For large `n`, `n²` dominates.

Overall:

`O(n²)`

Important rule:

When adding complexities, keep the dominant term.

### Challenge 4: Space Complexity of Recursion

```cpp
int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 1);
}

```

What is the approximate extra space used by recursion?

Hint How many recursive calls can be active at once? Solution

The deepest call chain is:

- sum(n)

- sum(n - 1)

- sum(n - 2)

- ...

- sum(0)

That is about `n + 1` stack frames.

Space complexity:

`O(n)`

## Debugging Practice

Here, “debugging” means finding flaws in complexity reasoning.

### Debugging 1

A student says:

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < 10; j++) {
        cout << i << j;
    }
}

```

is `O(n²)` because there are two loops.

Are they correct?

Answer

No.

The inner loop runs 10 times, which is constant.

Total work:

`10 * n`

Complexity:

`O(n)`

### Debugging 2

A student says:

```cpp
for (int i = 0; i < n; i++) {
    cout << i;
}

for (int j = 0; j < n; j++) {
    cout << j;
}

```

is `O(n²)` because there are two loops.

Are they correct?

Answer

No.

The loops are separate, not nested.

First loop:

`O(n)`

Second loop:

`O(n)`

Total:

`O(n)`

### Debugging 3

A student says:

```cpp
int sum = 0;

for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= i; j++) {
        sum++;
    }
}

```

is `O(n)` because the inner loop only goes up to `i`.

Are they correct?

Answer

No.

Total inner-loop executions:

`1 + 2 + 3 + ... + n`

This grows like:

`n² / 2`

So complexity:

`O(n²)`

### Debugging 4

A student says:

```cpp
bool check(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        if (arr[i] < 0) {
            return false;
        }
    }
    return true;
}

```

is always `O(1)` because it may return early.

Are they correct?

Answer

No.

It may return early in some cases, but in the worst case it checks all `n` elements.

Worst-case complexity:

`O(n)`

## Predict the Output

This section is a little different.

Instead of predicting printed output, predict the complexity.

### Question 1

```cpp
int n = 1000;
int sum = 0;

for (int i = 0; i < n; i++) {
    sum += i;
}

```

What is the time complexity?

Answer `O(n)`

### Question 2

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        cout << "*";
    }
}

```

What is the time complexity?

Answer `O(n²)`

### Question 3

```cpp
for (int i = 0; i < n; i++) {
    cout << i;
}

for (int j = 0; j < n; j++) {
    cout << j;
}

```

What is the time complexity?

Answer `O(n)`

### Question 4

```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < 5; j++) {
        cout << i << j;
    }
}

```

What is the time complexity?

Answer `O(n)`

### Question 5

```cpp
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

```

What is the time complexity?

Answer `O(n)`

### Question 6

```cpp
int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

```

What kind of work does this do?

Answer

It does repeated exponential-style work.

For this beginner chapter, you only need to recognize:

It is much worse than linear or quadratic and becomes very slow quickly.

## Convert Code to Complexity Description

Here is code:

```cpp
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        if (arr[i] + arr[j] == target) {
            return true;
        }
    }
}

```

Describe the work in plain English.

Answer

The program checks pairs of array elements.

For each `i`, it compares `arr[i]` with every later element `arr[j]`.

The number of pairs grows roughly like `n²`.

So the worst-case work is quadratic.

Complexity:

`O(n²)`

## Convert Complexity Description to Code

Plain English description:

Create a loop that runs once for each element in an array of size `n`, and does constant work for each element.

Write C++ code.

- Answer for (int i = 0; i < n; i++) {

- cout << arr[i] << " ";

- }

## Think Before You Code

For each problem below, first answer:

- What is the input size n?

- What repeats?

- How many times does each loop run?

- Is the work constant, linear, or quadratic?

- Can you think of a simpler or faster approach?

### Problem 1: Sum All Elements

```cpp
int sum = 0;

for (int i = 0; i < n; i++) {
    sum += arr[i];
}

```

Questions:

- How many times does the loop run?

- What is the complexity?

### Problem 2: Check All Pairs

```cpp
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        cout << arr[i] << " " << arr[j] << endl;
    }
}

```

Questions:

- How many pairs are printed?

- What is the complexity?

### Problem 3: Print First and Last

`cout << arr[0] << " " << arr[n - 1];`

Questions:

- Does this depend on all elements?

- What is the complexity?

## Mini Project: Compare Two Solutions

### Problem

Given an array of size `n`, count how many elements are equal to a target value.

### Solution A: Linear Count

```cpp
int countTarget(int arr[], int n, int target) {
    int count = 0;

    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            count++;
        }
    }

    return count;
}


```
### Solution B: Repeated Checking Bad Idea

Suppose someone writes this strange solution:

```cpp
int countTargetBad(int arr[], int n, int target) {
    int count = 0;

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (j == i && arr[j] == target) {
                count++;
            }
        }
    }

    return count;
}


```
### Task

- Dry run both with:

- int arr[5] = {1, 2, 2, 3, 2};

- int target = 2;

- Confirm both return 3.

- Compare their complexity.

### Analysis

Solution A:

`O(n)`

Solution B:

The outer loop runs `n` times.

The inner loop also runs `n` times.

Total:

`O(n²)`

Even though both are correct, Solution A is much better.

This demonstrates an important lesson:

Correctness is not enough. Efficiency matters.

## Self-Check

Answer these mentally.

- What does O(1) mean?

- What does O(n) mean?

- What does O(n²) mean?

- If a loop runs n times and does constant work inside, what is the complexity?

- If two separate loops each run n times, what is the total complexity?

- If a nested inner loop runs only 5 times, is the total complexity necessarily O(n²)?

- Why do we ignore constant factors in Big-O?

- What is worst-case analysis?

- How can recursion affect space usage?

- Why can a correct solution still be unacceptable in DSA?

## Mastery Test

Attempt these without looking back.

### Part 1: Conceptual Questions

- Explain efficiency in your own words.

- Why do we care about input growth?

- What is the difference between time work and space usage?

- Why is O(n²) dangerous for large n?

- What does Big-O ignore?

### Part 2: Determine Complexity

For each snippet, write `O(1)`, `O(n)`, or `O(n²)`.

#### 1

- int x = 5;

- int y = 10;

- int z = x + y;

- Answer O(1)

#### 2

- for (int i = 0; i < n; i++) {

- cout << i;

- }

- Answer O(n)

#### 3

- for (int i = 0; i < n; i++) {

- for (int j = 0; j < n; j++) {

- cout << i << j;

- }

- }

- Answer O(n²)

#### 4

- for (int i = 0; i < n; i++) {

- for (int j = 0; j < 10; j++) {

- cout << i << j;

- }

- }

- Answer O(n)

#### 5

- for (int i = 0; i < n; i++) {

- cout << i;

- }

- for (int j = 0; j < n; j++) {

- cout << j;

- }

- Answer O(n)

### Part 3: Analyze Recursive Function

```cpp
int printDown(int n) {
    if (n == 0) {
        return 0;
    }

    cout << n << " ";
    return printDown(n - 1);
}


- What is the time complexity?

- What is the approximate extra stack space?
```

Answer

Time complexity:

`O(n)`

Stack space:

`O(n)`

### Part 4: Find the Inefficiency

This program checks whether any two numbers in an array add to a target.

```cpp
bool hasPairWithSum(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i != j && arr[i] + arr[j] == target) {
                return true;
            }
        }
    }

    return false;
}


- What is the worst-case time complexity?

- What is one obvious inefficiency?
```

Answer

Worst-case time complexity:

`O(n²)`

Inefficiency:

It checks both `(i, j)` and `(j, i)`, repeating pair checks.

A better version can start inner loop from `j = i + 1`:

```cpp
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        if (arr[i] + arr[j] == target) {
            return true;
        }
    }
}

```

This is still `O(n²)` in worst case, but it does about half the work and avoids duplicate pair checks.

### Part 5: Choose Better Solution

You are given a sorted array and need to check whether a target exists.

Option A:

```cpp
for (int i = 0; i < n; i++) {
    if (arr[i] == target) {
        return true;
    }
}

```

Option B:

Use binary search, which repeatedly halves the search range.

Which is better for large `n`?

Answer

Option B is better for large sorted input.

Option A is:

`O(n)`

Binary search is:

`O(log n)`

You do not need to master binary search yet, but this shows why complexity thinking matters:

Knowing that data is sorted can allow a much faster algorithm.

## DSA Connection

This chapter is directly connected to almost every future DSA topic.

### 1. Searching

Linear search is:

`O(n)`

Binary search on sorted data is much faster:

`O(log n)`

You will learn binary search formally later.

### 2. Sorting

Some simple sorting algorithms are quadratic:

`O(n²)`

More advanced sorting algorithms are faster:

`O(n log n)`

You do not need to understand `O(n log n)` yet.

But now you can appreciate why sorting algorithms are compared by efficiency.

### 3. Arrays and Two Pointers

Many array problems can be solved with:

- one loop: O(n)

- nested loops: O(n²)

- two pointers: often O(n)

Complexity thinking helps you choose better patterns.

### 4. Hashing

Frequency counting with a frequency array can reduce repeated searching.

Instead of checking every pair with nested loops, sometimes we can store counts and solve in linear or near-linear time.

This is a major DSA idea.

### 5. Recursion and Dynamic Programming

Naive recursive Fibonacci repeats work.

Dynamic programming stores results to avoid repeated work.

This chapter gives you the motivation for why that matters.

### 6. Constraints

In competitive programming and DSA problems, constraints often look like:

`1 ≤ n ≤ 10^5`

This means:

Your solution should usually not do `n²` work if `n` can be 100,000.

You will learn how to use constraints in Chapter 19.

## Learning Objectives (recorded)

- In Chapter 15, you learned how recursion works and how to trace simple recursive functions. Now we add a new and extremely important question to your problem-solving process:
- Is my solution doing too much work?
- By the end of this chapter, you will understand:
- what “efficiency” means in programming
- why we care about how much work a program does as input grows
- how to estimate work by counting repeated operations
- what constant work means
- what linear work means
- what quadratic work means
- how loops affect work
- how nested loops affect work
- how recursion depth affects work and memory

## Key Takeaways (recorded)

- Efficiency thinking asks how the amount of work changes when input size changes.
- You learned:
- constant work does not grow with input size: O(1)
- linear work grows directly with input size: O(n)
- quadratic work grows with the square of input size: O(n²)
- loops are the main source of growing work
- nested loops often create quadratic work, but not always
- separate loops add up
- dominant terms matter for large inputs
- recursion can use stack space proportional to recursion depth

## Self-Assessment (recorded)

- Searching
- Sorting
- Arrays and Two Pointers
- Hashing
- Recursion and Dynamic Programming
- Constraints

