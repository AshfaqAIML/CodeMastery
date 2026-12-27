---
lesson_id: CPP-FOR-DSA-CH01-L15
title: "Chapter 15 — Recursion Readiness"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 34
order: 15
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-15-recursion-readiness"
---

**Summary.** Recursion is unavoidable in DSA. Many important data structures and algorithms are naturally recursive.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 14, you learned how pointers and references allow functions to work with memory locations and original variables. Now we prepare your mind for one of the most important ideas in DSA:
- Recursion
- By the end of this chapter, you will understand:
- what recursion means in programming
- how a function can call itself
- what a base case is
- what a recursive case is
- how the call stack works intuitively
- how each recursive call gets its own local variables
- how to trace recursive functions step by step
- how to design simple recursive solutions
- common recursion mistakes such as infinite recursion and missing returns

---

# Chapter 15 — Recursion Readiness

## Why This Matters for DSA

Recursion is unavoidable in DSA.

Many important data structures and algorithms are naturally recursive.

Examples you will meet later:

- Tree traversal

- visit left subtree

- visit current node

- visit right subtree

- Graph traversal

- visit a node

- recursively visit unvisited neighbors

- Divide and conquer algorithms

- merge sort

- quick sort

- binary search recursive version

- Backtracking

- generating permutations

- solving Sudoku

- finding all paths in a maze

- Dynamic programming

- many DP solutions start as recursive solutions before being optimized

If recursion feels like magic, these topics will feel terrifying.

But recursion is not magic.

It is just a function doing what functions normally do:

call another function, wait for it to finish, then continue.

The only twist is:

sometimes it calls itself.

Once you understand that twist, recursion becomes much less frightening.

## Prerequisite

Chapters 1–14:

- Variables

- Conditions

- Loops

- Functions

- Parameters and return values

- Pass by value and pass by reference

- Arrays

- Strings

- Pointers and references

You do not need to know Big-O yet.

You only need to be comfortable with normal function calls.

## Start With Intuition

Imagine a row of mirrors facing each other.

When you look into one mirror, you see your reflection.

But inside that reflection, you see another reflection.

And inside that one, another.

The image repeats, but each reflection is slightly “smaller” or farther away.

Eventually, the reflections fade.

Recursion is similar.

A recursive problem is broken into a smaller version of the same problem.

For example:

To calculate the sum of numbers from 1 to 5, you can say:

sum(5) = 5 + sum(4)

Now the problem became smaller:

sum(4) = 4 + sum(3)

Then:

sum(3) = 3 + sum(2)

Then:

sum(2) = 2 + sum(1)

Then:

sum(1) = 1 + sum(0)

Finally:

sum(0) = 0

Now the answer can be built back up:

- sum(0) = 0

- sum(1) = 1 + 0 = 1

- sum(2) = 2 + 1 = 3

- sum(3) = 3 + 3 = 6

- sum(4) = 4 + 6 = 10

- sum(5) = 5 + 10 = 15

This is recursion:

Solve a problem by solving a smaller version of the same problem, until the problem becomes so small that the answer is obvious.

## Core Concept

### What Is Recursion?

A function is called recursive if it calls itself, either directly or indirectly.

Direct recursion:

```cpp
void foo() {
    foo();
}

```

Indirect recursion:

```cpp
void foo() {
    bar();
}

void bar() {
    foo();
}

```

In this chapter, we focus mostly on direct recursion.

### The Two Essential Parts of Recursion

Every useful recursive function needs two parts:

## 1. Base Case

The base case is the condition where the function stops calling itself and returns a simple answer directly.

Without a base case, recursion never ends.

Example:

```cpp
if (n == 0) {
    return 0;
}

```

This says:

When the problem becomes empty or trivial, stop recursing.

## 2. Recursive Case

The recursive case is where the function calls itself with a smaller or simpler version of the problem.

Example:

`return n + sum(n - 1);`

This says:

Solve the smaller problem `sum(n - 1)`, then combine it with `n`.

### The Golden Rule of Recursion

A recursive function must always move toward the base case.

If it does not, you get infinite recursion.

Example of bad recursion:

```cpp
int sum(int n) {
    return n + sum(n);
}

```

The problem never becomes smaller.

It will keep calling itself forever until the program crashes.

## Important Terminology

### Recursive Function

A function that calls itself.

### Base Case

The condition that stops recursion.

### Recursive Case

The part where the function calls itself with a smaller problem.

### Recursive Call

A call from a function to itself.

### Call Stack

The memory structure that keeps track of active function calls.

When one function calls another, the first function pauses and waits. The second function runs. When the second function returns, the first function resumes.

### Stack Frame

The private memory space for one function call.

Each recursive call gets its own stack frame with its own local variables.

For example, if `sum(5)` calls `sum(4)`, there are two separate calls:

- sum(5) has n = 5

- sum(4) has n = 4

They do not share the same local `n`.

### Recursion Depth

The number of nested recursive calls.

For example:

- sum(5)

- sum(4)

- sum(3)

- sum(2)

- sum(1)

- sum(0)

The depth is 6 calls, including `sum(0)`.

### Stack Overflow

When recursion goes too deep, the call stack runs out of memory and the program crashes.

This often happens when:

- the base case is missing,

- the recursive case does not move toward the base case,

- the input is too large for safe recursion depth.

## Mental Model

Think of the call stack as a stack of plates.

When a function calls another function:

put a new plate on top.

When a function returns:

remove the top plate.

The program always works on the top plate.

For recursion:

- main calls sum(3)

- Plate stack:

- [ sum(3) ]

- sum(3) calls sum(2)

- Plate stack:

- [ sum(2) ]

- [ sum(3) ]

- sum(2) calls sum(1)

- Plate stack:

- [ sum(1) ]

- [ sum(2) ]

- [ sum(3) ]

- sum(1) calls sum(0)

- Plate stack:

- [ sum(0) ]

- [ sum(1) ]

- [ sum(2) ]

- [ sum(3) ]

Now `sum(0)` is the base case.

It returns immediately.

- sum(0) returns 0

- Plate stack:

- [ sum(1) ]

- [ sum(2) ]

- [ sum(3) ]

Now `sum(1)` can finish:

`sum(1) = 1 + sum(0) = 1 + 0 = 1`

It returns.

- Plate stack:

- [ sum(2) ]

- [ sum(3) ]

Then `sum(2)` finishes:

`sum(2) = 2 + sum(1) = 2 + 1 = 3`

Then `sum(3)` finishes:

`sum(3) = 3 + sum(2) = 3 + 3 = 6`

This is how recursion unfolds.

## C++ Syntax

A recursive function looks like an ordinary function.

The only difference is that it calls itself.

General pattern:

```cpp
returnType functionName(parameters) {
    if (baseCase) {
        return simpleAnswer;
    }

    return recursiveCaseUsingSmallerProblem;
}

```

Example:

```cpp
int sum(int n) {
    if (n == 0) {
        return 0;
    }

    return n + sum(n - 1);
}

```

## First Example

Let us start with a very simple recursive function that prints numbers from `n` down to `1`.

```cpp
#include <iostream>
using namespace std;

void printCountdown(int n) {
    if (n <= 0) {
        return;
    }

    cout << n << " ";
    printCountdown(n - 1);
}

int main() {
    printCountdown(5);
    cout << endl;

    return 0;
}


```
### Output

`5 4 3 2 1`

## Line-by-Line Explanation

`void printCountdown(int n) {`

Defines a function that takes one integer `n`.

It returns nothing, so it is `void`.

```cpp
if (n <= 0) {
    return;
}

```

This is the base case.

If `n` is zero or negative, stop.

Do not print anything.

Do not call the function again.

`cout << n << " ";`

Print the current number.

`printCountdown(n - 1);`

Call the same function again, but with a smaller number.

This is the recursive case.

The problem moved from `n` to `n - 1`, which is closer to the base case.

## Step-by-Step Execution

Call:

`printCountdown(5);`

Execution:

- printCountdown(5) prints 5, calls printCountdown(4)

- printCountdown(4) prints 4, calls printCountdown(3)

- printCountdown(3) prints 3, calls printCountdown(2)

- printCountdown(2) prints 2, calls printCountdown(1)

- printCountdown(1) prints 1, calls printCountdown(0)

- printCountdown(0) returns immediately

Then all calls finish.

Final output:

`5 4 3 2 1`

## Dry Run

Let us dry run `printCountdown(3)`.

### Call Stack Trace

| Step | Active Call | Action | Output So Far | Stack State |
| --- | --- | --- | --- | --- |
| 1 | printCountdown(3) | 3 > 0, print 3, call printCountdown(2) | 3 | pc(2) on top of pc(3) |
| 2 | printCountdown(2) | 2 > 0, print 2, call printCountdown(1) | 3 2 | pc(1) on top of pc(2) on top of pc(3) |
| 3 | printCountdown(1) | 1 > 0, print 1, call printCountdown(0) | 3 2 1 | pc(0) on top |
| 4 | printCountdown(0) | base case, return | 3 2 1 | pc(0) removed |
| 5 | printCountdown(1) resumes | no more code after recursive call, returns | 3 2 1 | pc(1) removed |
| 6 | printCountdown(2) resumes | returns | 3 2 1 | pc(2) removed |
| 7 | printCountdown(3) resumes | returns | 3 2 1 | pc(3) removed |

Final output:

`3 2 1`

## More Examples

Now we build progressively more important recursive patterns.

## Example 1: Sum of First N Natural Numbers

### Problem

Write a recursive function:

`int sum(int n)`

that returns:

`1 + 2 + 3 + ... + n`

For `n = 0`, return `0`.

### Recursive Thinking

The sum of first `n` numbers is:

`n + sum of first n - 1 numbers`

So:

`sum(n) = n + sum(n - 1)`

Base case:

`sum(0) = 0`

### Code

```cpp
#include <iostream>
using namespace std;

int sum(int n) {
    if (n == 0) {
        return 0;
    }

    return n + sum(n - 1);
}

int main() {
    cout << sum(5) << endl;
    return 0;
}


```
### Output

`15`

### Dry Run for sum(3)

- sum(3)

- = 3 + sum(2)

- = 3 + (2 + sum(1))

- = 3 + (2 + (1 + sum(0)))

- = 3 + (2 + (1 + 0))

- = 3 + (2 + 1)

- = 3 + 3

- = 6

Final output:

`6`

## Example 2: Factorial

### Problem

Write a recursive function:

`long long factorial(int n)`

that returns `n!`.

Definition:

- 0! = 1

- 1! = 1

- n! = n × (n - 1)!

### Code

```cpp
#include <iostream>
using namespace std;

long long factorial(int n) {
    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

int main() {
    cout << factorial(5) << endl;
    return 0;
}


```
### Output

`120`

### Dry Run for factorial(4)

- factorial(4)

- = 4 × factorial(3)

- = 4 × (3 × factorial(2))

- = 4 × (3 × (2 × factorial(1)))

- = 4 × (3 × (2 × 1))

- = 4 × (3 × 2)

- = 4 × 6

- = 24

### Why Use long long?

Factorials grow very quickly.

A normal `int` may overflow for moderately large `n`.

For beginner recursion practice, this is enough to know:

Use a larger type when values can grow big.

You will learn more about overflow and constraints later.

## Example 3: Print Digits in Reverse Order

### Problem

Given an integer like `123`, print its digits in reverse order:

`3 2 1`

Use recursion.

### Recursive Thinking

To print digits in reverse:

- Print the last digit.

- Recursively print the remaining digits.

For `123`:

- print last digit: 3

- remaining number: 12

- print last digit: 2

- remaining number: 1

- print last digit: 1

- remaining number: 0

- stop

### Code

```cpp
#include <iostream>
using namespace std;

void printReverseDigits(int n) {
    if (n == 0) {
        return;
    }

    cout << n % 10 << " ";
    printReverseDigits(n / 10);
}

int main() {
    printReverseDigits(123);
    cout << endl;

    return 0;
}


```
### Output

`3 2 1`

### Edge Case Warning

If the input is `120`, this function prints:

`0 2 1`

That is mathematically the reverse digit sequence, but if you want the number `21`, leading zeros must be handled differently.

For now, understand that recursion processes the digits exactly as the logic defines them.

## Example 4: Print Digits in Forward Order Using Recursion

This one is more interesting.

### Problem

Given `123`, print:

`1 2 3`

using recursion.

### Recursive Thinking

If we print the last digit first, we get reverse order.

To get forward order, we should:

- Recursively process the number without its last digit.

- Then print the last digit.

For `123`:

- process 12

- process 1

- process 0

- stop

- print 1

- print 2

- print 3

### Code

```cpp
#include <iostream>
using namespace std;

void printForwardDigits(int n) {
    if (n == 0) {
        return;
    }

    printForwardDigits(n / 10);
    cout << n % 10 << " ";
}

int main() {
    printForwardDigits(123);
    cout << endl;

    return 0;
}


```
### Output

`1 2 3`

### Important Observation

Compare these two functions:

Reverse:

- cout << n % 10 << " ";

- printReverseDigits(n / 10);

Forward:

- printForwardDigits(n / 10);

- cout << n % 10 << " ";

The only difference is the order of printing and recursive call.

This teaches a crucial recursion idea:

Code before the recursive call happens on the way down.

Code after the recursive call happens on the way back up.

This pattern becomes extremely important in tree traversal and backtracking.

## Example 5: Recursive Array Sum

### Problem

Write a recursive function that returns the sum of the first `n` elements of an array.

Function:

`int sumArray(int arr[], int n)`

Example:

`int nums[5] = {10, 20, 30, 40, 50};`

`sumArray(nums, 5)` should return `150`.

### Recursive Thinking

The sum of the first `n` elements is:

`last element among first n + sum of first n - 1 elements`

So:

`sumArray(arr, n) = arr[n - 1] + sumArray(arr, n - 1)`

Base case:

`sumArray(arr, 0) = 0`

### Code

```cpp
#include <iostream>
using namespace std;

int sumArray(int arr[], int n) {
    if (n == 0) {
        return 0;
    }

    return arr[n - 1] + sumArray(arr, n - 1);
}

int main() {
    int nums[5] = {10, 20, 30, 40, 50};

    cout << sumArray(nums, 5) << endl;

    return 0;
}


```
### Output

`150`

### Dry Run

- sumArray(nums, 5)

- = nums[4] + sumArray(nums, 4)

- = 50 + sumArray(nums, 4)

- sumArray(nums, 4)

- = nums[3] + sumArray(nums, 3)

- = 40 + sumArray(nums, 3)

- sumArray(nums, 3)

- = 30 + sumArray(nums, 2)

- sumArray(nums, 2)

- = 20 + sumArray(nums, 1)

- sumArray(nums, 1)

- = 10 + sumArray(nums, 0)

- sumArray(nums, 0)

- = 0

Unwinding:

- sumArray(nums, 1) = 10

- sumArray(nums, 2) = 20 + 10 = 30

- sumArray(nums, 3) = 30 + 30 = 60

- sumArray(nums, 4) = 40 + 60 = 100

- sumArray(nums, 5) = 50 + 100 = 150

## Example 6: Recursive Print Array

### Problem

Print all elements of an array using recursion.

Function:

`void printArrayFrom(int arr[], int n, int index)`

Call:

`printArrayFrom(nums, 5, 0);`

### Code

```cpp
#include <iostream>
using namespace std;

void printArrayFrom(int arr[], int n, int index) {
    if (index >= n) {
        return;
    }

    cout << arr[index] << " ";
    printArrayFrom(arr, n, index + 1);
}

int main() {
    int nums[5] = {10, 20, 30, 40, 50};

    printArrayFrom(nums, 5, 0);
    cout << endl;

    return 0;
}


```
### Output

`10 20 30 40 50`

### Explanation

Base case:

```cpp
if (index >= n) {
    return;
}

```

When `index` reaches `n`, there are no more valid array elements.

Recursive case:

`printArrayFrom(arr, n, index + 1);`

Move to the next index.

This is recursion acting like a loop.

## Common Beginner Mistakes

### Mistake 1: Forgetting the Base Case

Buggy:

```cpp
int sum(int n) {
    return n + sum(n - 1);
}

```

Problem:

When `n` becomes negative, it keeps going:

- sum(-1) = -1 + sum(-2)

- sum(-2) = -2 + sum(-3)

- ...

Eventually, the program crashes with stack overflow.

Fix:

```cpp
int sum(int n) {
    if (n == 0) {
        return 0;
    }

    return n + sum(n - 1);
}

```

### Mistake 2: Base Case Never Reached

Buggy:

```cpp
void printCountdown(int n) {
    if (n == 0) {
        return;
    }

    cout << n << " ";
    printCountdown(n + 1);
}

```

Problem:

If `n` starts positive, `n + 1` moves away from zero.

It never reaches the base case.

Fix:

`printCountdown(n - 1);`

### Mistake 3: Forgetting to Return the Recursive Result

Buggy:

```cpp
int sum(int n) {
    if (n == 0) {
        return 0;
    }

    sum(n - 1);
}

```

Problem:

The function calls `sum(n - 1)`, but does not return its result.

The return value is missing or undefined.

Fix:

`return sum(n - 1);`

or for accumulation:

`return n + sum(n - 1);`

### Mistake 4: Ignoring the Recursive Return Value

Buggy:

```cpp
int sum(int n) {
    if (n == 0) {
        return 0;
    }

    return n;
}

```

Problem:

It returns only `n`, ignoring the smaller problem.

For `sum(5)`, it returns `5`, not `15`.

Fix:

`return n + sum(n - 1);`

### Mistake 5: Thinking Recursive Calls Share the Same Local Variable

Example:

```cpp
void foo(int n) {
    if (n == 0) return;
    cout << n << " ";
    foo(n - 1);
    cout << n << " ";
}

```

Call:

`foo(2);`

**Output:**

`2 1 1 2`

Each call has its own `n`.

The call with `n = 2` still remembers `2` even after the call with `n = 1` finishes.

This is one of the most important recursion insights.

### Mistake 6: Using Recursion When a Loop Is Simpler

For simple counting, loops are often clearer.

Loop:

```cpp
for (int i = 1; i <= n; i++) {
    sum += i;
}

```

Recursive:

```cpp
int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 1);
}

```

Both work.

But for beginners, loops are often easier to debug.

Recursion becomes valuable when the problem naturally has nested or self-similar structure, such as trees and backtracking.

### Mistake 7: Not Considering Stack Overflow

Recursive solutions can be elegant, but deep recursion can crash.

For example:

```cpp
int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 1);
}

```

If `n = 1000000`, this may cause stack overflow depending on the system.

For now, just remember:

Recursion uses stack memory for each active call.

Later, you will learn when recursion is safe and when iterative solutions are better.

## Edge Cases

### Edge Case 1: Zero Input

For sum:

`sum(0)`

should return `0`.

For factorial:

`factorial(0)`

should return `1`.

Always check mathematical definitions carefully.

### Edge Case 2: Negative Input

If a function expects non-negative input, negative input may break it.

Example:

```cpp
int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 1);
}

```

Call:

`sum(-3)`

This will recurse forever:

`-3, -4, -5, ...`

Fix:

`if (n <= 0) return 0;`

or validate input before calling.

### Edge Case 3: Single Element

For array recursion:

- int nums[1] = {42};

- sumArray(nums, 1);

Should return `42`.

Check that your base case and index logic handle size 1 correctly.

### Edge Case 4: Empty Array

If `n = 0`, accessing `arr[0]` is invalid.

Your base case must stop before accessing elements.

Correct:

`if (n == 0) return 0;`

Then only access `arr[n - 1]`.

### Edge Case 5: Large Input

Large recursive depth can cause stack overflow.

For beginner practice, use small values like:

- n = 5

- n = 10

- n = 20

Do not test deep recursion with huge values yet.

## Guided Practice

### Problem

Write a recursive function that prints numbers from `1` to `n`.

Expected:

`printAscending(4);`

**Output:**

`1 2 3 4`

### Step 1: Identify Base Case

When should printing stop?

When the current number is greater than `n`.

So:

`if (current > n) return;`

### Step 2: Identify Recursive Case

Print current number, then call function for `current + 1`.

### Step 3: Function Design

We need two parameters:

- current

- n

Call initially with `current = 1`.

### Solution

```cpp
#include <iostream>
using namespace std;

void printAscending(int current, int n) {
    if (current > n) {
        return;
    }

    cout << current << " ";
    printAscending(current + 1, n);
}

int main() {
    printAscending(1, 4);
    cout << endl;

    return 0;
}

```

**Output:**

`1 2 3 4`

## Independent Practice

Try these yourself first.

### Practice 1: Recursive Count of Digits

Write a recursive function:

`int countDigits(int n)`

that returns the number of digits in a non-negative integer.

Examples:

`countDigits(0) = 1`
`countDigits(5) = 1`
`countDigits(123) = 3`
`countDigits(98765) = 5`
 Hint 1 If `n < 10`, it has one digit. Hint 2 Otherwise, count digits of `n / 10` and add 1. Solution `#include <iostream>`
`using namespace std;`

`int countDigits(int n) {`
`    if (n < 10) {`
`        return 1;`
`    }`

`    return 1 + countDigits(n / 10);`
`}`

`int main() {`
`    cout << countDigits(123) << endl;`
`    return 0;`
`}`

**Output:**

`3`

### Practice 2: Recursive Sum of Digits

Write a recursive function:

`int sumDigits(int n)`

that returns the sum of digits of a non-negative integer.

Examples:

- sumDigits(452) = 11

- sumDigits(999) = 27

- sumDigits(0) = 0

- Hint Use: sumDigits(n) = n % 10 + sumDigits(n / 10)

Base case:

```cpp
n == 0 return 0
 Solution #include <iostream>
using namespace std;

int sumDigits(int n) {
    if (n == 0) {
        return 0;
    }

    return n % 10 + sumDigits(n / 10);
}

int main() {
    cout << sumDigits(452) << endl;
    return 0;
}

```

**Output:**

`11`

## Challenge Problems

These require more careful thinking.

### Challenge 1: Recursive Power Function

Write a recursive function:

`int power(int base, int exp)`

that returns `base^exp`.

Assume:

`exp >= 0`

Examples:

- power(2, 3) = 8

- power(5, 0) = 1

- power(3, 4) = 81

Mathematical recursion:

- base^0 = 1

- base^exp = base × base^(exp - 1)

- Hint 1 Base case is when exp == 0. Hint 2 Recursive case: return base * power(base, exp - 1);

- Solution #include <iostream>

- using namespace std;

- int power(int base, int exp) {

- if (exp == 0) {

- return 1;

- }

- return base * power(base, exp - 1);

- }

- int main() {

- cout << power(2, 3) << endl;

- return 0;

- }

**Output:**

`8`

### Challenge 2: Recursive Reverse Array

Write a recursive function that reverses an array in place.

Function:

`void reverseArrayRecursive(int arr[], int left, int right)`

Example:

- int nums[5] = {1, 2, 3, 4, 5};

- reverseArrayRecursive(nums, 0, 4);

Expected array:

```cpp
5 4 3 2 1
 Hint 1 Base case: if (left >= right) return;
 Hint 2 Swap `arr[left]` and `arr[right]`, then recurse with `left + 1` and `right - 1`. Solution #include <iostream>
using namespace std;

void reverseArrayRecursive(int arr[], int left, int right) {
    if (left >= right) {
        return;
    }

    int temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    reverseArrayRecursive(arr, left + 1, right - 1);
}

int main() {
    int nums[5] = {1, 2, 3, 4, 5};

    reverseArrayRecursive(nums, 0, 4);

    for (int i = 0; i < 5; i++) {
        cout << nums[i] << " ";
    }

    cout << endl;

    return 0;
}

```

**Output:**

`5 4 3 2 1`

This problem combines:

- recursion

- arrays

- two-pointer thinking

- swapping

Excellent DSA preparation.

### Challenge 3: Naive Recursive Fibonacci

Write a recursive function:

`int fibonacci(int n)`

where:

- fibonacci(0) = 0

- fibonacci(1) = 1

- fibonacci(n) = fibonacci(n - 1) + fibonacci(n - 2)

Examples:

`fibonacci(5) = 5`

Sequence:

```cpp
0, 1, 1, 2, 3, 5
 Hint There are two base cases: if (n == 0) return 0;
if (n == 1) return 1;
 Solution #include <iostream>
using namespace std;

int fibonacci(int n) {
    if (n == 0) {
        return 0;
    }

    if (n == 1) {
        return 1;
    }

    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    cout << fibonacci(5) << endl;
    return 0;
}

```

**Output:**

`5`

### Important Warning

This recursive Fibonacci solution is simple but inefficient for larger `n`.

Why?

Because it repeats the same work many times.

For example, `fibonacci(5)` calls:

- fibonacci(4)

- fibonacci(3)

But `fibonacci(4)` also calls:

- fibonacci(3)

- fibonacci(2)

So `fibonacci(3)` is computed multiple times.

You will learn how to analyze this properly in Chapter 16.

For now, just notice:

A recursive solution can be correct but slow.

## Debugging Practice

Find and fix the bugs.

### Debugging 1

This function is supposed to return the sum of first `n` natural numbers.

```cpp
#include <iostream>
using namespace std;

int sum(int n) {
    if (n == 0) {
        return 0;
    }

    sum(n - 1);
}

int main() {
    cout << sum(5) << endl;
    return 0;
}

```

Expected:

`15`

Actual may be wrong.

Answer

Problem:

The recursive result is not returned.

Fix:

`return n + sum(n - 1);`

Corrected:

```cpp
int sum(int n) {
    if (n == 0) {
        return 0;
    }

    return n + sum(n - 1);
}

```

### Debugging 2

This function is supposed to print countdown from `n` to `1`.

```cpp
#include <iostream>
using namespace std;

void printCountdown(int n) {
    if (n == 0) {
        return;
    }

    printCountdown(n - 1);
    cout << n << " ";
}

int main() {
    printCountdown(3);
    cout << endl;
    return 0;
}

```

Expected:

`3 2 1`

Actual:

- 1 2 3

- Answer

The recursive call happens before printing, so printing occurs on the way back up.

To print countdown, print before the recursive call:

```cpp
void printCountdown(int n) {
    if (n == 0) {
        return;
    }

    cout << n << " ";
    printCountdown(n - 1);
}

```

### Debugging 3

This factorial function has a subtle issue.

```cpp
#include <iostream>
using namespace std;

int factorial(int n) {
    if (n == 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

int main() {
    cout << factorial(0) << endl;
    return 0;
}

```

Expected:

`1`

Actual:

Infinite recursion or crash.

Answer

Base case only handles `n == 1`, but `factorial(0)` calls `factorial(-1)`, then `factorial(-2)`, and so on.

Fix:

```cpp
if (n <= 1) {
    return 1;
}

```

### Debugging 4

This recursive array sum is wrong.

```cpp
#include <iostream>
using namespace std;

int sumArray(int arr[], int n) {
    if (n == 0) {
        return 0;
    }

    return arr[n] + sumArray(arr, n - 1);
}

int main() {
    int nums[3] = {1, 2, 3};

    cout << sumArray(nums, 3) << endl;

    return 0;
}

```

Expected:

`6`

Actual:

Out-of-bounds access.

Answer

When `n == 3`, valid indexes are `0, 1, 2`.

`arr[3]` is out of bounds.

Fix:

`return arr[n - 1] + sumArray(arr, n - 1);`

## Predict the Output

Try these without running the code.

### Question 1

```cpp
#include <iostream>
using namespace std;

void f(int n) {
    if (n == 0) {
        return;
    }

    f(n - 1);
    cout << n << " ";
}

int main() {
    f(3);
    cout << endl;
    return 0;
}
 Answer
```

**Output:**

`1 2 3`

Reason:

The recursive call happens before printing, so printing occurs on the way back up.

### Question 2

```cpp
#include <iostream>
using namespace std;

void g(int n) {
    if (n == 0) {
        return;
    }

    cout << n << " ";
    g(n - 1);
}

int main() {
    g(3);
    cout << endl;
    return 0;
}
 Answer
```

**Output:**

`3 2 1`

Reason:

Printing happens before the recursive call, so it occurs on the way down.

### Question 3

```cpp
#include <iostream>
using namespace std;

int h(int n) {
    if (n <= 1) {
        return n;
    }

    return h(n - 1) + h(n - 2);
}

int main() {
    cout << h(4) << endl;
    return 0;
}
 Answer
```

This is Fibonacci.

- h(0) = 0

- h(1) = 1

- h(2) = h(1) + h(0) = 1

- h(3) = h(2) + h(1) = 1 + 1 = 2

- h(4) = h(3) + h(2) = 2 + 1 = 3

**Output:**

`3`

### Question 4

```cpp
#include <iostream>
using namespace std;

int mystery(int n) {
    if (n == 0) {
        return 1;
    }

    return 2 * mystery(n - 1);
}

int main() {
    cout << mystery(4) << endl;
    return 0;
}
 Answer
```

This computes powers of 2.

- mystery(0) = 1

- mystery(1) = 2

- mystery(2) = 4

- mystery(3) = 8

- mystery(4) = 16

**Output:**

`16`

## Convert Code to Logic

Here is recursive code:

```cpp
#include <iostream>
using namespace std;

void printStars(int n) {
    if (n == 0) {
        return;
    }

    cout << "*";
    printStars(n - 1);
}

int main() {
    printStars(5);
    cout << endl;
    return 0;
}

```

Describe what it does in plain English.

Answer

The function prints one star, then recursively calls itself with `n - 1`.

This continues until `n` becomes 0.

So the program prints five stars:

`*****`

## Convert Logic to Code

Plain English logic:

- 1. Write a recursive function that returns the product of all integers from 1 to n.

- 2. If n is 0 or 1, return 1.

- 3. Otherwise, return n multiplied by the function called with n - 1.

Convert to C++.

```cpp
Solution #include <iostream>
using namespace std;

int product(int n) {
    if (n <= 1) {
        return 1;
    }

    return n * product(n - 1);
}

int main() {
    cout << product(5) << endl;
    return 0;
}

```

**Output:**

`120`

## Think Before You Code

For each problem below, first answer:

- What is the base case?

- What is the smaller problem?

- How does the recursive call move toward the base case?

- What should the function return or print?

- What happens if input is 0?

- What happens if input is negative?

### Problem 1: Recursive Sum of Array Elements

Function:

`int recursiveSum(int arr[], int n)`

Example:

`int nums[4] = {5, 10, 15, 20};`

Expected:

`50`

Think:

- base case when n == 0

- recursive case using arr[n - 1]

### Problem 2: Recursive Check for Positive Number

Function:

`bool isPositive(int n)`

But do it recursively in a silly but instructive way:

- isPositive(0) = false

- isPositive(n) = true if n > 0 and isPositive(n - 1) is not relevant?

Actually this is not a natural recursion.

Use this as an exercise to recognize when recursion is unnecessary.

Better question:

Should you use recursion here?

Answer:

No. A simple condition is enough:

`return n > 0;`

This teaches an important skill:

Do not use recursion just because you can.

### Problem 3: Recursive Print Multiplication Table

Function:

`void printTable(int number, int multiplier)`

Start with:

`printTable(3, 1);`

Print:

- 3 x 1 = 3

- 3 x 2 = 6

- ...

- 3 x 10 = 30

Think:

- base case when multiplier > 10

- recursive case with multiplier + 1

## Mini Project: Recursive Number Analyzer

### Goal

Build a small program that analyzes a non-negative integer using recursive functions.

### Required Functions

- Count digits:

`int countDigits(int n)`

- Sum digits:

`int sumDigits(int n)`

- Print digits forward:

`void printDigitsForward(int n)`

- Print digits reverse:

`void printDigitsReverse(int n)`

### Example

Input:

`int number = 452;`

Expected output:

- Digits forward: 4 5 2

- Digits reverse: 2 5 4

- Number of digits: 3

- Sum of digits: 11

### Solution

```cpp
#include <iostream>
using namespace std;

int countDigits(int n) {
    if (n < 10) {
        return 1;
    }

    return 1 + countDigits(n / 10);
}

int sumDigits(int n) {
    if (n == 0) {
        return 0;
    }

    return n % 10 + sumDigits(n / 10);
}

void printDigitsForward(int n) {
    if (n == 0) {
        return;
    }

    printDigitsForward(n / 10);
    cout << n % 10 << " ";
}

void printDigitsReverse(int n) {
    if (n == 0) {
        return;
    }

    cout << n % 10 << " ";
    printDigitsReverse(n / 10);
}

int main() {
    int number = 452;

    cout << "Digits forward: ";
    printDigitsForward(number);
    cout << endl;

    cout << "Digits reverse: ";
    printDigitsReverse(number);
    cout << endl;

    cout << "Number of digits: " << countDigits(number) << endl;
    cout << "Sum of digits: " << sumDigits(number) << endl;

    return 0;
}


```
### Output

- Digits forward: 4 5 2

- Digits reverse: 2 5 4

- Number of digits: 3

- Sum of digits: 11

### Special Case

If `number = 0`, the current digit-printing functions print nothing.

To handle zero properly, you can add special checks in `main`:

```cpp
if (number == 0) {
    cout << "Digits forward: 0" << endl;
    cout << "Digits reverse: 0" << endl;
}

```

Or design the functions to handle zero explicitly.

This is a good reminder:

Always test recursive functions with zero and small inputs.

## Self-Check

Answer these mentally.

- What is a base case?

- What is a recursive case?

- Why does each recursive call need its own local variables?

- What happens if a recursive function has no base case?

- What is the call stack?

- What is stack overflow?

- Why does return n + sum(n - 1); work but sum(n - 1); alone not work?

- What is the difference between printing before and after a recursive call?

- When is recursion more natural than a loop?

- Why should you be careful with recursive Fibonacci for large inputs?

## Mastery Test

Attempt these without looking back.

### Part 1: Conceptual Questions

- Define recursion in your own words.

- Why is a base case necessary?

- What does “move toward the base case” mean?

- Explain the call stack using a simple analogy.

- Why can recursion cause stack overflow?

### Part 2: Predict the Output

```cpp
#include <iostream>
using namespace std;

void f(int n) {
    if (n == 0) {
        return;
    }

    cout << "A" << n << " ";
    f(n - 1);
    cout << "B" << n << " ";
}

int main() {
    f(3);
    cout << endl;
    return 0;
}
 Answer
```

**Output:**

`A3 A2 A1 B1 B2 B3`

Explanation:

- A prints before recursive call, so on the way down.

- B prints after recursive call, so on the way back up.

### Part 3: Find the Bug

```cpp
#include <iostream>
using namespace std;

int factorial(int n) {
    if (n == 1) {
        return 1;
    }

    return factorial(n - 1);
}

int main() {
    cout << factorial(5) << endl;
    return 0;
}

```

Expected:

`120`

Actual:

- 1

- Answer

Problem:

The function returns only the recursive result, not `n * factorial(n - 1)`.

Fix:

`return n * factorial(n - 1);`

### Part 4: Write Code

Write a recursive function:

`int sumOfSquares(int n)`

that returns:

`1² + 2² + 3² + ... + n²`

Base case:

`n == 0 return 0`

Example:

```cpp
sumOfSquares(3) = 1 + 4 + 9 = 14
 Solution #include <iostream>
using namespace std;

int sumOfSquares(int n) {
    if (n == 0) {
        return 0;
    }

    return n * n + sumOfSquares(n - 1);
}

int main() {
    cout << sumOfSquares(3) << endl;
    return 0;
}

```

**Output:**

`14`

### Part 5: Write Recursive Array Function

Write a recursive function:

`int countEven(int arr[], int n)`

that counts how many of the first `n` array elements are even.

Example:

`int nums[6] = {1, 2, 3, 4, 5, 6};`

Expected:

```cpp
3
 Solution #include <iostream>
using namespace std;

int countEven(int arr[], int n) {
    if (n == 0) {
        return 0;
    }

    int currentIsEven = 0;

    if (arr[n - 1] % 2 == 0) {
        currentIsEven = 1;
    }

    return currentIsEven + countEven(arr, n - 1);
}

int main() {
    int nums[6] = {1, 2, 3, 4, 5, 6};

    cout << countEven(nums, 6) << endl;

    return 0;
}

```

### Part 6: Edge Case Handling

Modify `countDigits(int n)` so that it correctly handles `n = 0`.

Expected:

- countDigits(0) = 1

- Solution int countDigits(int n) {

- if (n < 10) {

- return 1;

- }

- return 1 + countDigits(n / 10);

- }

This works for non-negative integers.

If negative inputs are possible, handle them first:

```cpp
if (n < 0) {
    n = -n;
}

```

## DSA Connection

Recursion is one of the most important mental tools for DSA.

When you later study trees, a tree node is often defined like this:

```cpp
struct Node {
    int data;
    Node* left;
    Node* right;
};

```

To process a tree, you often write:

```cpp
void traverse(Node* node) {
    if (node == nullptr) {
        return;
    }

    traverse(node->left);
    cout << node->data << " ";
    traverse(node->right);
}

```

This is recursion.

The base case is:

`node == nullptr`

The recursive cases are:

- traverse(node->left);

- traverse(node->right);

If you understand the call stack and base/recursive cases from this chapter, tree traversal becomes much easier.

Similarly, in divide and conquer algorithms like merge sort, the core idea is:

- solve left half recursively

- solve right half recursively

- combine results

This is exactly the recursive pattern you practiced here.

Recursion is not just a trick.

It is a way of thinking about problems that contain smaller copies of themselves.

## Learning Objectives (recorded)

- In Chapter 14, you learned how pointers and references allow functions to work with memory locations and original variables. Now we prepare your mind for one of the most important ideas in DSA:
- Recursion
- By the end of this chapter, you will understand:
- what recursion means in programming
- how a function can call itself
- what a base case is
- what a recursive case is
- how the call stack works intuitively
- how each recursive call gets its own local variables
- how to trace recursive functions step by step
- how to design simple recursive solutions
- common recursion mistakes such as infinite recursion and missing returns

## Key Takeaways (recorded)

- Recursion is the technique where a function solves a problem by calling itself with a smaller version of the same problem.
- Every recursive function needs:
- a base case that stops recursion
- a recursive case that moves toward the base case
- You learned that:
- each recursive call has its own local variables
- the call stack keeps track of paused function calls
- code before a recursive call runs on the way down
- code after a recursive call runs on the way back up
- missing base cases cause infinite recursion and stack overflow

