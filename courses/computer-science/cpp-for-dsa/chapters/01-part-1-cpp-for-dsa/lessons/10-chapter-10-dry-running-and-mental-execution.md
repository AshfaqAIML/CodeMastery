---
lesson_id: CPP-FOR-DSA-CH01-L10
title: "Chapter 10 — Dry Running and Mental Execution"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 41
order: 10
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-10-dry-running-and-mental-execution"
---

**Summary.** In DSA, bugs are rarely caused by missing semicolons.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 9, you learned how to design algorithms, write pseudocode, and draw flowcharts before coding. Now we add the most important verification skill:
- Dry running, also called mental execution.
- By the end of this chapter, you will understand:
- What dry running means.
- Why dry running is not optional but mandatory.
- How to trace variables step by step.
- How to trace conditions, loops, nested loops, and function calls.
- How to create and use trace tables.
- How to predict the output of code without running it.
- How to detect logical errors before compilation.
- How to debug by following the program state manually.
- How to build confidence in your logic before typing C++ code.

---

# Chapter 10 — Dry Running and Mental Execution

## Why This Matters for DSA

In DSA, bugs are rarely caused by missing semicolons.

They are usually caused by:

- wrong loop boundaries,

- incorrect initialization,

- missing updates,

- wrong condition order,

- misunderstanding function return values,

- off-by-one errors,

- incorrect state tracking.

When you face a difficult algorithm, you cannot rely only on “run and see.”

You must be able to read code and mentally simulate what it does.

Dry running gives you that ability.

In DSA interviews, you are often asked:

“Walk me through your code with this example.”

That is dry running.

If you can dry run well, you can:

- verify your logic before coding,

- find bugs faster,

- understand other people’s code,

- explain algorithms clearly,

- reason about correctness and complexity.

## Prerequisite

Chapters 1–9:

- Variables

- Operators

- Conditions

- Loops

- Number logic

- Patterns

- Functions

- Pseudocode

- Flowcharts

You should already know how loops and functions work.

This chapter teaches you how to track them precisely.

## Start With Intuition

Imagine you are reading a recipe:

- 1. Take 2 cups of flour.

- 2. Add 1 cup of milk.

- 3. Mix well.

- 4. Bake for 30 minutes.

You do not need to actually cook the dish to understand what will happen.

You can imagine the process in your mind:

- flour starts at 2 cups,

- milk is added,

- mixture changes,

- final cake appears after baking.

That is dry running.

In programming, dry running means:

You become the computer and execute the code line by line in your mind or on paper.

You do not run the program.

You simulate it.

## Core Concept

### What Is Dry Running?

Dry running is the process of manually tracing a program’s execution step by step, tracking the values of variables, conditions, outputs, and function calls.

You are not checking whether the code compiles.

You are checking whether the logic is correct.

A dry run answers questions like:

- What is the current value of this variable?

- Which branch of the if statement will execute?

- How many times will this loop run?

- What is printed at each iteration?

- What value does this function return?

- Where is the first mistake?

### The Dry Run Mindset

When dry running, you must be extremely literal.

Do not think:

“This should work.”

Think:

“What exactly does this line do right now?”

You must follow the rules of C++ execution precisely.

### Basic Rules of Mental Execution

- Start at the first executable line.

- Execute one statement at a time.

- Update variables exactly when the line says so.

- Evaluate conditions before entering blocks.

- For loops, remember the order:

- initialization once,

- condition check,

- body execution,

- update,

- condition check again.

- For functions, pause the current code, execute the function, then return with the result.

- Record output separately.

- Do not skip steps because they seem obvious.

Most beginner dry-run mistakes happen because they skip “small” steps.

## Important Terminology

### Trace Table

A trace table is a table used to record the changing state of a program.

Typical columns:

| Column | Meaning |
| --- | --- |
| Step | Which line or action is being executed |
| Variable values | Current values of variables |
| Condition | Whether a condition is true or false |
| Output | What is printed |
| Notes | Important observations |

### State

The state of a program is the collection of all current variable values at a particular moment.

Example:

- x = 5

- y = 2

- sum = 0

That is a state snapshot.

### Iteration

One complete execution of a loop body.

If a loop runs 5 times, it has 5 iterations.

### Branch

A path taken by an `if`, `else if`, or `else` statement.

Example:

- If condition is true → take the true branch.

- If condition is false → take the false branch.

### Function Call

When the program jumps into a function.

During dry running, you must temporarily focus on the function and then return to the caller.

### Return Value

The value sent back from a function to the caller.

Example:

`int result = square(4);`

The function `square(4)` returns `16`, so `result` becomes `16`.

### Side Effect

Any change a statement makes to the program state.

Examples:

- changing a variable,

- printing output,

- modifying a pass-by-reference argument.

A dry run must track side effects carefully.

## Mental Model

Think of dry running as watching a program in frame-by-frame mode.

```text
Real execution:
line 1 → line 2 → line 3 → output

Dry run:
line 1: x becomes 5
line 2: y becomes 3
line 3: sum becomes 8
output: 8

```

You are like a careful accountant maintaining a ledger.

Every change must be recorded.

- Variable Ledger

- ----------------

- x: 5

- y: 3

- sum: 8

If you do not record changes accurately, your dry run becomes wrong.

## C++ Syntax

This chapter does not introduce new C++ syntax.

Instead, we learn how to annotate existing code for dry running.

A useful technique is to number the lines mentally or on paper.

```cpp
1. int x = 5;
2. int y = 3;
3. int sum = x + y;
4. cout << sum << endl;

```

Then trace:

| Step | Line | Action | x | y | sum | Output |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | assign 5 to x | 5 | - | - | - |
| 2 | 2 | assign 3 to y | 5 | 3 | - | - |
| 3 | 3 | compute x + y | 5 | 3 | 8 | - |
| 4 | 4 | print sum | 5 | 3 | 8 | 8 |

This simple habit dramatically improves accuracy.

## First Example

Let us dry run a classic code snippet.

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 5;
    int y = 2;

    x = x + y;
    y = x - y;
    x = x - y;

    cout << x << " " << y << endl;

    return 0;
}


```
### What Is This Code Doing?

At first glance, it may look confusing.

But if we dry run it, the purpose becomes clear.

### Trace Table

| Step | Line Executed | x | y | Explanation |
| --- | --- | --- | --- | --- |
| 1 | int x = 5; | 5 | - | x initialized to 5 |
| 2 | int y = 2; | 5 | 2 | y initialized to 2 |
| 3 | x = x + y; | 7 | 2 | x becomes 5 + 2 = 7 |
| 4 | y = x - y; | 7 | 5 | y becomes 7 - 2 = 5 |
| 5 | x = x - y; | 2 | 5 | x becomes 7 - 5 = 2 |
| 6 | cout << x << " " << y; | 2 | 5 | prints 2 5 |

### Final Output

`2 5`

### Observation

The values of `x` and `y` have been swapped.

This is a mathematical swap without using a temporary variable.

However, in real programming, using a temporary variable is often clearer:

```cpp
int temp = x;
x = y;
y = temp;

```

The important lesson here is not the trick itself.

The lesson is that dry running reveals what code actually does.

## Step-by-Step Execution

Let us break the execution into CPU-like steps.

Initial state:

- x = unknown

- y = unknown

Line:

`int x = 5;`

New state:

`x = 5`

Line:

`int y = 2;`

New state:

- x = 5

- y = 2

Line:

`x = x + y;`

Compute right side first:

`x + y = 5 + 2 = 7`

Assign to left side:

`x = 7`

New state:

- x = 7

- y = 2

Line:

`y = x - y;`

Compute right side:

`x - y = 7 - 2 = 5`

Assign:

`y = 5`

New state:

- x = 7

- y = 5

Line:

`x = x - y;`

Compute right side:

`x - y = 7 - 5 = 2`

Assign:

`x = 2`

Final state:

- x = 2

- y = 5

**Output:**

`2 5`

This is how you must think during a dry run.

## Dry Run

Now let us dry run a loop.

```cpp
#include <iostream>
using namespace std;

int main() {
    int sum = 0;

    for (int i = 1; i <= 4; i++) {
        sum = sum + i;
    }

    cout << sum << endl;
    return 0;
}


```
### Understanding the Loop Order

For a `for` loop:

`for (initialization; condition; update)`

Execution order:

- Initialization runs once.

- Condition is checked.

- If true, body runs.

- Update runs.

- Condition is checked again.

- Repeat until condition is false.

### Trace Table

| Iteration | i before body | Condition i <= 4 | sum before body | Action sum = sum + i | sum after body | i after update |
| --- | --- | --- | --- | --- | --- | --- |
| Start | 1 | 1 <= 4 → true | 0 | sum = 0 + 1 | 1 | 2 |
| 2 | 2 | 2 <= 4 → true | 1 | sum = 1 + 2 | 3 | 3 |
| 3 | 3 | 3 <= 4 → true | 3 | sum = 3 + 3 | 6 | 4 |
| 4 | 4 | 4 <= 4 → true | 6 | sum = 6 + 4 | 10 | 5 |
| 5 | 5 | 5 <= 4 → false | 10 | loop ends | 10 | - |

### Final Output

`10`

### Common Mistake During Dry Run

Beginners often update `i` before executing the body.

That is wrong.

Correct order:

`check condition → execute body → update i`

## More Examples

Now we move to progressively harder dry-run examples.

## Example 1: Condition Tracing

```cpp
#include <iostream>
using namespace std;

int main() {
    int age = 17;
    bool hasID = true;

    if (age >= 18 && hasID) {
        cout << "Allowed" << endl;
    } else {
        cout << "Not Allowed" << endl;
    }

    return 0;
}


```
### Trace

State:

- age = 17

- hasID = true

Condition:

`age >= 18 && hasID`

Evaluate left side:

`17 >= 18 → false`

Because `&&` requires both sides to be true, the whole condition is false.

C++ may not even evaluate the right side due to short-circuit evaluation, but logically the result is false.

Branch taken:

`else`

**Output:**

`Not Allowed`

## Example 2: Nested Loop Dry Run

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= i; j++) {
            cout << i << j << " ";
        }
        cout << endl;
    }

    return 0;
}


```
### Expected Pattern

Let us trace.

Outer loop controls rows.

Inner loop controls columns.

#### Row i = 1

Inner loop:

`j = 1 to 1`

Print:

`11`

Then newline.

#### Row i = 2

Inner loop:

`j = 1 to 2`

Print:

`21 22`

Then newline.

#### Row i = 3

Inner loop:

`j = 1 to 3`

Print:

`31 32 33`

Then newline.

### Final Output

- 11

- 21 22

- 31 32 33

### Trace Table for Outer Loop

| i | Inner loop j values | Output for this row |
| --- | --- | --- |
| 1 | 1 | 11 |
| 2 | 1, 2 | 21 22 |
| 3 | 1, 2, 3 | 31 32 33 |

Nested loop dry runs become easier when you think:

For each value of the outer loop, the inner loop runs completely.

## Example 3: Function Dry Run

```cpp
#include <iostream>
using namespace std;

int square(int n) {
    int result = n * n;
    return result;
}

int main() {
    int x = 4;
    int y = square(x);

    cout << x << " " << y << endl;

    return 0;
}


```
### Trace

Start in `main`.

`x = 4`

Call:

`square(x)`

This means:

`square(4)`

Jump into function:

- n = 4

- result = 4 * 4 = 16

- return 16

Back in `main`:

`y = 16`

**Output:**

`4 16`

### Important Observation

The variable `x` inside `main` is unchanged.

Why?

Because the function received a copy of `x`.

This is pass by value.

## Example 4: Pass by Reference Dry Run

```cpp
#include <iostream>
using namespace std;

void triple(int &value) {
    value = value * 3;
}

int main() {
    int n = 5;
    triple(n);

    cout << n << endl;

    return 0;
}


```
### Trace

In `main`:

`n = 5`

Call:

`triple(n)`

Because the parameter is `int &value`, `value` refers directly to `n`.

Inside function:

`value = 5 * 3 = 15`

Since `value` is an alias for `n`, `n` becomes 15.

Back in `main`:

`n = 15`

**Output:**

`15`

### Key Lesson

When dry running functions:

- pass by value → original variable does not change,

- pass by reference → original variable may change.

## Example 5: Loop with Condition

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 10;
    int sum = 0;

    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) {
            sum = sum + i;
        }
    }

    cout << sum << endl;
    return 0;
}


```
### What Is the Code Doing?

It adds only even numbers from 1 to 10.

Even numbers:

`2, 4, 6, 8, 10`

Sum:

`2 + 4 + 6 + 8 + 10 = 30`

### Partial Trace Table

| i | i % 2 == 0 | sum before | Action | sum after |
| --- | --- | --- | --- | --- |
| 1 | false | 0 | skip | 0 |
| 2 | true | 0 | add 2 | 2 |
| 3 | false | 2 | skip | 2 |
| 4 | true | 2 | add 4 | 6 |
| 5 | false | 6 | skip | 6 |
| 6 | true | 6 | add 6 | 12 |
| 7 | false | 12 | skip | 12 |
| 8 | true | 12 | add 8 | 20 |
| 9 | false | 20 | skip | 20 |
| 10 | true | 20 | add 10 | 30 |

### Final Output

`30`

## Common Beginner Mistakes

### Mistake 1: Guessing Instead of Tracing

Beginners often look at code and say:

“It should print 10.”

But they do not know why.

Dry running replaces guessing with evidence.

Always trace.

### Mistake 2: Updating Variables in the Wrong Order

Example:

```cpp
int x = 5;
x = x + 1;
x = x * 2;

```

Wrong dry run:

`x becomes 12 somehow`

Correct dry run:

- x = 5

- x = 5 + 1 = 6

- x = 6 * 2 = 12

You must update one line at a time.

### Mistake 3: Forgetting That Conditions Are Checked Before the Loop Body

Consider:

```cpp
int i = 5;

while (i < 3) {
    cout << i;
    i++;
}

```

Many beginners think it prints `5`.

But the condition is checked first:

`5 < 3 → false`

Loop body never runs.

**Output:**

`(nothing)`

### Mistake 4: Forgetting the Update Step in a while Loop

Example:

```cpp
int i = 1;

while (i <= 3) {
    cout << i;
}

```

Dry run:

- i = 1

- print 1

- i is still 1

- print 1

- i is still 1

- ...

This is an infinite loop.

The missing line is:

`i++;`

### Mistake 5: Not Tracking Output Separately

When a loop prints multiple values, beginners mix variable state and output.

Use separate columns:

| Step | Variable State | Output |
| --- | --- | --- |
| 1 | i = 1 | 1 |
| 2 | i = 2 | 2 |

This keeps your trace clean.

### Mistake 6: Ignoring Function Return Values

Example:

```cpp
int add(int a, int b) {
    return a + b;
}

int main() {
    add(2, 3);
    cout << "Done";
}

```

The function returns `5`, but `main` does not store it.

**Output:**

`Done`

The returned value is lost.

During dry running, ask:

Where does the return value go?

### Mistake 7: Confusing Assignment and Comparison

Example:

```cpp
int x = 5;

if (x = 3) {
    cout << "True";
}

```

This is not checking whether `x == 3`.

It assigns `3` to `x`.

The expression `x = 3` evaluates to `3`, which is treated as `true`.

**Output:**

`True`

And now `x` is 3.

This is a serious bug.

Always dry run conditions carefully.

### Mistake 8: Misreading Nested Loop Boundaries

Example:

```cpp
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        cout << i << j;
    }
}

```

Some beginners think it prints only:

`11 22 33`

But the inner loop runs completely for each outer loop value.

Correct output:

`111213212223313233`

Dry run row by row.

## Edge Cases

A good dry runner always tests unusual cases.

### Edge Case 1: Loop Runs Zero Times

```cpp
for (int i = 5; i < 3; i++) {
    cout << i;
}

```

Initialization:

`i = 5`

Condition:

`5 < 3 → false`

Body never runs.

**Output:**

`(nothing)`

### Edge Case 2: Accumulator Starts at Wrong Value

Suppose you want the product of numbers from 1 to 4.

Wrong:

```cpp
int product = 0;

for (int i = 1; i <= 4; i++) {
    product = product * i;
}

```

Trace:

- product = 0

- 0 * 1 = 0

- 0 * 2 = 0

- 0 * 3 = 0

- 0 * 4 = 0

Final output:

`0`

Correct:

`int product = 1;`

Now:

- 1 * 1 = 1

- 1 * 2 = 2

- 2 * 3 = 6

- 6 * 4 = 24

Lesson:

- sum accumulators usually start at 0,

- product accumulators usually start at 1.

### Edge Case 3: Negative Input

```cpp
int n = -5;
int sum = 0;

for (int i = 1; i <= n; i++) {
    sum += i;
}

cout << sum;

```

Condition:

`1 <= -5 → false`

Loop never runs.

**Output:**

`0`

Is that correct?

It depends on the problem.

If the problem says:

Sum of first N natural numbers

and N is guaranteed positive, then negative input is invalid.

But if the program does not validate input, it silently outputs `0`.

Dry running helps you notice this.

### Edge Case 4: Division by Zero

```cpp
int a = 10;
int b = 0;

int c = a / b;

```

This is a runtime error.

A good dry run should detect:

Division by zero is undefined.

You should catch this before running the program.

### Edge Case 5: Function Called With Boundary Value

```cpp
bool isAdult(int age) {
    return age >= 18;
}

```

Test mentally:

```text
isAdult(17) → false
isAdult(18) → true
isAdult(19) → true

```

Boundary value is `18`.

Always dry run boundary values.

## Guided Practice

Let us dry run together.

### Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 6;
    int count = 0;

    for (int i = 1; i <= n; i++) {
        if (n % i == 0) {
            count++;
        }
    }

    cout << count << endl;
    return 0;
}


```
### Step 1: Understand the Goal

The condition:

`n % i == 0`

means `i` divides `n` perfectly.

So the program counts the factors of `n`.

For `n = 6`, factors are:

`1, 2, 3, 6`

Expected output:

`4`

### Step 2: Fill the Trace Table

| i | Condition i <= n | n % i == 0 | count before | Action | count after |
| --- | --- | --- | --- | --- | --- |
| 1 | true | 6 % 1 == 0 → true | 0 | count++ | 1 |
| 2 | true | 6 % 2 == 0 → true | 1 | count++ | 2 |
| 3 | true | 6 % 3 == 0 → true | 2 | count++ | 3 |
| 4 | true | 6 % 4 == 0 → false | 3 | skip | 3 |
| 5 | true | 6 % 5 == 0 → false | 3 | skip | 3 |
| 6 | true | 6 % 6 == 0 → true | 3 | count++ | 4 |
| 7 | false | - | 4 | loop ends | 4 |

Final output:

`4`

Great.

You have just dry run a factor-counting algorithm.

## Independent Practice

Try these yourself before looking at hints.

### Practice 1: Predict the Output

- #include <iostream>

- using namespace std;

- int main() {

- int x = 3;

- int y = 4;

- x = x + y;

- y = x - y;

- x = x - y;

- cout << x << " " << y << endl;

- return 0;

- }

- Hint 1 Track x and y after each line. Hint 2 This is similar to the swap example. Solution

Initial:

`x = 3, y = 4`

Line 1:

`x = 3 + 4 = 7`

State:

`x = 7, y = 4`

Line 2:

`y = 7 - 4 = 3`

State:

`x = 7, y = 3`

Line 3:

`x = 7 - 3 = 4`

State:

`x = 4, y = 3`

**Output:**

`4 3`

### Practice 2: Trace the Loop

```cpp
#include <iostream>
using namespace std;

int main() {
    int i = 1;
    int sum = 0;

    while (i <= 5) {
        sum += i;
        i++;
    }

    cout << sum << " " << i << endl;
    return 0;
}
 Hint Remember: the loop stops when `i <= 5` becomes false. What is the final value of `i` after the loop? Solution
```

Trace:

| i | condition | sum before | sum after | i after |
| --- | --- | --- | --- | --- |
| 1 | true | 0 | 1 | 2 |
| 2 | true | 1 | 3 | 3 |
| 3 | true | 3 | 6 | 4 |
| 4 | true | 6 | 10 | 5 |
| 5 | true | 10 | 15 | 6 |
| 6 | false | 15 | - | - |

**Output:**

- 15 6

- </details>

Wait, the closing tag above is malformed. Correct final output section:

**Output:**

`15 6`

### Practice 3: Find the Logical Error

This program is supposed to print numbers from 1 to 5.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i < 5; i++) {
        cout << i << " ";
    }
    return 0;
}
 Solution
```

The condition is:

`i < 5`

So the loop runs for:

`i = 1, 2, 3, 4`

It does not run for `i = 5`.

**Output:**

`1 2 3 4`

Fix:

`for (int i = 1; i <= 5; i++)`

## Challenge Problems

These require deeper tracing.

### Challenge 1: Reverse Number Dry Run

Dry run this code manually.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 123;
    int reverse = 0;

    while (n > 0) {
        int digit = n % 10;
        reverse = reverse * 10 + digit;
        n = n / 10;
    }

    cout << reverse << endl;
    return 0;
}
 Hint Track `n`, `digit`, and `reverse` in separate columns. Solution
```

Initial:

`n = 123, reverse = 0`

| Step | n | n > 0? | digit = n % 10 | reverse calculation | reverse | n = n / 10 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 123 | true | 3 | 0 * 10 + 3 | 3 | 12 |
| 2 | 12 | true | 2 | 3 * 10 + 2 | 32 | 1 |
| 3 | 1 | true | 1 | 32 * 10 + 1 | 321 | 0 |
| 4 | 0 | false | - | - | 321 | - |

**Output:**

`321`

### Challenge 2: Palindrome Bug Detection

This code tries to check whether a number is a palindrome.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 121;
    int reverse = 0;

    while (n > 0) {
        int digit = n % 10;
        reverse = reverse * 10 + digit;
        n = n / 10;
    }

    if (n == reverse) {
        cout << "Palindrome" << endl;
    } else {
        cout << "Not Palindrome" << endl;
    }

    return 0;
}

```

Dry run it. What is wrong?

Hint 1 What is the value of `n` after the loop finishes? Hint 2 The original number is destroyed during reversal. Solution

After the loop:

- n = 0

- reverse = 121

The condition:

`if (n == reverse)`

becomes:

`if (0 == 121)`

which is false.

So it incorrectly prints:

`Not Palindrome`

Fix: preserve the original number.

```cpp
int original = n;

while (n > 0) {
    int digit = n % 10;
    reverse = reverse * 10 + digit;
    n = n / 10;
}

if (original == reverse) {
    cout << "Palindrome" << endl;
} else {
    cout << "Not Palindrome" << endl;
}

```

### Challenge 3: Nested Loop Trace

Dry run this code.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 3; j++) {
            if (i + j == 4) {
                cout << "* ";
            } else {
                cout << ". ";
            }
        }
        cout << endl;
    }

    return 0;
}
 Hint Make a 3x3 grid. For each pair `(i, j)`, check whether `i + j == 4`. Solution
```

Grid:

| i\j | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 1 | 1+1=2 → . | 1+2=3 → . | 1+3=4 → * |
| 2 | 2+1=3 → . | 2+2=4 → * | 2+3=5 → . |
| 3 | 3+1=4 → * | 3+2=5 → . | 3+3=6 → . |

**Output:**

```text
. . *
. * .
* . .

```

## Debugging Practice

Dry running is closely connected to debugging.

When a program gives the wrong answer, do not randomly change code.

Trace it.

### Debugging 1: Wrong Average

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 7;
    int b = 2;

    int average = (a + b) / 2;

    cout << average << endl;
    return 0;
}

```

Expected output:

`4.5`

Actual output:

`4`

### Dry Run

- a + b = 7 + 2 = 9

- 9 / 2 = 4

Because all values are integers, integer division truncates the decimal.

### Fix

Use `double`.

`double average = (a + b) / 2.0;`

Now:

`9 / 2.0 = 4.5`

### Debugging 2: Infinite Loop

```cpp
#include <iostream>
using namespace std;

int main() {
    int i = 1;

    while (i <= 5) {
        cout << i << " ";
    }

    return 0;
}


```
### Dry Run

- i = 1

- print 1

- i is still 1

- print 1

- i is still 1

- ...

Infinite loop.

### Fix

Add update:

`i++;`

Corrected:

```cpp
while (i <= 5) {
    cout << i << " ";
    i++;
}

```

### Debugging 3: Missing Return Value

```cpp
#include <iostream>
using namespace std;

int add(int a, int b) {
    a + b;
}

int main() {
    int result = add(3, 4);
    cout << result << endl;
    return 0;
}


```
### Problem

The function computes `a + b`, but does not return it.

Also, a non-`void` function must return a value.

### Fix

```cpp
int add(int a, int b) {
    return a + b;
}

```

### Debugging 4: Wrong Condition Order

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 15;

    if (n % 3 == 0) {
        cout << "Fizz";
    } else if (n % 5 == 0) {
        cout << "Buzz";
    } else if (n % 3 == 0 && n % 5 == 0) {
        cout << "FizzBuzz";
    } else {
        cout << n;
    }

    return 0;
}


```
### Dry Run

For `n = 15`:

`15 % 3 == 0 → true`

So it prints:

`Fizz`

It never reaches the FizzBuzz condition.

### Fix

Check the combined condition first.

```cpp
if (n % 3 == 0 && n % 5 == 0) {
    cout << "FizzBuzz";
} else if (n % 3 == 0) {
    cout << "Fizz";
} else if (n % 5 == 0) {
    cout << "Buzz";
} else {
    cout << n;
}

```

## Predict the Output

Try these without running the code.

### Question 1

```text
#include <iostream>
using namespace std;

int main() {
    int x = 10;

    if (x > 5) {
        x = x - 2;
    } else {
        x = x + 2;
    }

    x = x * 2;

    cout << x << endl;
    return 0;
}
 Answer x = 10
x > 5 → true
x = 10 - 2 = 8
x = 8 * 2 = 16

```

**Output:**

`16`

### Question 2

```cpp
#include <iostream>
using namespace std;

int main() {
    int i = 1;

    while (i <= 3) {
        cout << i;
        i++;
    }

    cout << i;
    return 0;
}
 Answer
```

Loop prints:

`123`

After loop:

`i = 4`

Then prints `4`.

Final output:

`1234`

### Question 3

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            if (i == j) {
                cout << "*";
            } else {
                cout << ".";
            }
        }
        cout << endl;
    }

    return 0;
}
 Answer
```

Row i = 0:

- j = 0 → *

- j = 1 → .

Row i = 1:

- j = 0 → .

- j = 1 → *

**Output:**

- *.

- .*

### Question 4

```cpp
#include <iostream>
using namespace std;

int compute(int x) {
    x = x + 5;
    return x * 2;
}

int main() {
    int a = 3;
    int b = compute(a);

    cout << a << " " << b << endl;
    return 0;
}
 Answer
```

Call:

- compute(3)

- x = 3 + 5 = 8

- return 8 * 2 = 16

Back in main:

- a = 3

- b = 16

**Output:**

`3 16`

## Convert Code to Logic

Here is some C++ code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 20;
    int count = 0;

    for (int i = 1; i <= n; i++) {
        if (i % 3 == 0) {
            count++;
        }
    }

    cout << count << endl;
    return 0;
}


```
### Task

Describe what it does in plain English.

Answer

The program counts how many numbers from 1 to 20 are divisible by 3.

Those numbers are:

`3, 6, 9, 12, 15, 18`

There are 6 such numbers.

**Output:**

`6`

## Convert Logic to Code

Plain English logic:

- 1. Read a number N.

- 2. Set sum = 0.

- 3. For each number i from 1 to N:

- add i to sum.

- 4. Print sum.

Convert this to C++.

```cpp
Solution #include <iostream>
using namespace std;

int main() {
    int N;
    cin >> N;

    int sum = 0;

    for (int i = 1; i <= N; i++) {
        sum = sum + i;
    }

    cout << sum << endl;
    return 0;
}

```

## Think Before You Code

For each problem below, do not write C++ immediately.

First:

- Write pseudocode.

- Dry run with a sample input.

- Then write C++.

### Problem 1: Print Multiplication Table

Read a number `N`.

Print its multiplication table from 1 to 10.

Example:

- Input:

- 3

- Output:

- 3 x 1 = 3

- 3 x 2 = 6

- 3 x 3 = 9

- ...

- 3 x 10 = 30

#### Pseudocode

- START

- READ N

- FOR i = 1 TO 10 DO

- PRINT N, " x ", i, " = ", N * i

- ENDFOR

- END

#### Dry Run for N = 3

| i | N * i | Output |
| --- | --- | --- |
| 1 | 3 | 3 x 1 = 3 |
| 2 | 6 | 3 x 2 = 6 |
| 3 | 9 | 3 x 3 = 9 |

#### C++

```cpp
#include <iostream>
using namespace std;

int main() {
    int N;
    cin >> N;

    for (int i = 1; i <= 10; i++) {
        cout << N << " x " << i << " = " << N * i << endl;
    }

    return 0;
}

```

### Problem 2: Count Divisors

Read a number `N`.

Count how many numbers from 1 to `N` divide `N` perfectly.

Example:

- Input:

- 6

- Output:

- 4

Because divisors are:

`1, 2, 3, 6`

#### Pseudocode

- START

- READ N

- SET count = 0

- FOR i = 1 TO N DO

- IF N % i == 0 THEN

- count = count + 1

- ENDIF

- ENDFOR

- PRINT count

- END

#### Dry Run for N = 6

Use the guided practice table from earlier.

Final count:

`4`

### Problem 3: Sum of Even Digits

Read a number.

Add only its even digits.

Example:

- Input:

- 123456

- Output:

- 12

Because even digits are:

`2, 4, 6`

Sum:

`2 + 4 + 6 = 12`

#### Pseudocode

- START

- READ n

- SET sum = 0

- WHILE n > 0 DO

- digit = n % 10

- IF digit % 2 == 0 THEN

- sum = sum + digit

- ENDIF

- n = n / 10

- ENDWHILE

- PRINT sum

- END

#### Dry Run for n = 123456

| n | digit | digit even? | sum before | sum after | n after |
| --- | --- | --- | --- | --- | --- |
| 123456 | 6 | yes | 0 | 6 | 12345 |
| 12345 | 5 | no | 6 | 6 | 1234 |
| 1234 | 4 | yes | 6 | 10 | 123 |
| 123 | 3 | no | 10 | 10 | 12 |
| 12 | 2 | yes | 10 | 12 | 1 |
| 1 | 1 | no | 12 | 12 | 0 |

**Output:**

`12`

## Mini Dry-Run Project: Number Analyzer

Design and dry run a program that:

- Reads a positive integer N.

- Counts its digits.

- Finds its reverse.

- Checks whether it is a palindrome.

- Prints all three results.

Example:

- Input:

- 12321

- Output:

- Digits: 5

- Reverse: 12321

- Palindrome: Yes

### Step 1: Pseudocode

- START

- READ N

- SET original = N

- // Count digits

- SET count = 0

- SET temp = N

- IF temp == 0 THEN

- count = 1

- ELSE

- WHILE temp > 0 DO

- count = count + 1

- temp = temp / 10

- ENDWHILE

- ENDIF

- // Reverse number

- SET reverse = 0

- temp = N

- WHILE temp > 0 DO

- digit = temp % 10

- reverse = reverse * 10 + digit

- temp = temp / 10

- ENDWHILE

- // Check palindrome

- IF original == reverse THEN

- PRINT "Palindrome: Yes"

- ELSE

- PRINT "Palindrome: No"

- ENDIF

- PRINT count

- PRINT reverse

- END

### Step 2: Dry Run with N = 12321

Counting digits:

```text
temp = 12321
count = 0

12321 → count 1, temp 1232
1232  → count 2, temp 123
123   → count 3, temp 12
12    → count 4, temp 1
1     → count 5, temp 0

```

Reverse:

```text
reverse = 0
temp = 12321

digit 1 → reverse = 1, temp = 1232
digit 2 → reverse = 12, temp = 123
digit 3 → reverse = 123, temp = 12
digit 2 → reverse = 1232, temp = 1
digit 1 → reverse = 12321, temp = 0

```

Palindrome check:

```text
original = 12321
reverse = 12321
equal → Yes

```

Final output:

- Digits: 5

- Reverse: 12321

- Palindrome: Yes

This project combines:

- variable preservation,

- loops,

- digit extraction,

- accumulation,

- conditions,

- and dry running.

## Self-Check

Answer these mentally.

- What is a trace table?

- In a for loop, when does the update step happen?

- If a while condition is false initially, how many times does the body run?

- What is the difference between tracing a variable and tracing output?

- Why must you track function return values?

- What happens to a variable passed by value inside a function?

- What happens to a variable passed by reference inside a function?

- Why is dry running useful before writing C++ code?

- What is an off-by-one error?

- Why should you dry run with small inputs like 0, 1, 2, and 3?

## Mastery Test

Attempt this test without running code.

### Part 1: Conceptual Questions

- Define dry running in your own words.

- Why is dry running important before debugging?

- What should be recorded in a trace table?

- What is the difference between program state and output?

- Why are edge cases important during dry runs?

### Part 2: Trace This Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 4;
    int y = 2;
    int z = 0;

    while (x > y) {
        z = z + x;
        x = x - 1;
    }

    cout << x << " " << y << " " << z << endl;
    return 0;
}

```

Create a trace table and predict the output.

Answer

Initial:

`x = 4, y = 2, z = 0`

| Step | Condition x > y | z before | Action | z after | x after |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 > 2 true | 0 | z = 0 + 4 | 4 | 3 |
| 2 | 3 > 2 true | 4 | z = 4 + 3 | 7 | 2 |
| 3 | 2 > 2 false | 7 | loop ends | 7 | 2 |

Final:

`x = 2, y = 2, z = 7`

**Output:**

`2 2 7`

### Part 3: Predict the Output

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 5;
    int fact = 1;

    for (int i = 2; i <= n; i++) {
        fact = fact * i;
    }

    cout << fact << endl;
    return 0;
}
 Answer
```

This computes 5 factorial.

- 1 × 2 = 2

- 2 × 3 = 6

- 6 × 4 = 24

- 24 × 5 = 120

**Output:**

`120`

### Part 4: Find the Bug

This program is supposed to print the sum of digits of `452`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 452;
    int sum = 0;

    while (n > 0) {
        sum = sum + n % 10;
    }

    cout << sum << endl;
    return 0;
}
 Answer
```

The loop never removes the last digit.

Inside the loop, we need:

`n = n / 10;`

Corrected loop:

```cpp
while (n > 0) {
    sum = sum + n % 10;
    n = n / 10;
}

```

Without the update, `n` remains 452 forever, causing an infinite loop.

### Part 5: Complete the Code

Complete the missing parts.

The program should print numbers from 1 to 5.

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = ___; i ___ 5; ___) {
        cout << i << " ";
    }
    return 0;
}
 Answer for (int i = 1; i <= 5; i++) {
    cout << i << " ";
}

```

**Output:**

`1 2 3 4 5`

### Part 6: Dry Run a Function

```cpp
#include <iostream>
using namespace std;

int transform(int x) {
    x = x * 2;
    return x + 1;
}

int main() {
    int a = 3;
    int b = transform(a);
    a = a + b;

    cout << a << " " << b << endl;
    return 0;
}
 Answer
```

Call:

- transform(3)

- x = 3 * 2 = 6

- return 6 + 1 = 7

Back in main:

- b = 7

- a = 3 + 7 = 10

**Output:**

`10 7`

### Part 7: Edge Case Analysis

For this code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 0;
    int count = 0;

    while (n > 0) {
        count++;
        n = n / 10;
    }

    cout << count << endl;
    return 0;
}


- What is the output?

- Is this correct if the goal is to count digits of 0?

- How would you fix it?
```

Answer

- Output:

`0`

- No. The number 0 has one digit.

- Fix:

```cpp
if (n == 0) {
    count = 1;
} else {
    while (n > 0) {
        count++;
        n = n / 10;
    }
}

```

Or:

```cpp
do {
    count++;
    n = n / 10;
} while (n > 0);

```

But be careful: the `do-while` version works for non-negative numbers.

## DSA Connection

Dry running is one of the most transferable skills for DSA.

In DSA, you will frequently dry run:

- array traversal loops,

- two-pointer techniques,

- binary search boundaries,

- recursion trees,

- stack operations,

- queue operations,

- linked list pointer movement,

- graph traversal,

- dynamic programming table filling.

For example, binary search has many off-by-one bugs:

`while (low <= high)`

versus:

`while (low < high)`

And:

`mid = low + (high - low) / 2;`

You cannot understand these choices by memorization.

You understand them by dry running with small examples.

Similarly, recursion becomes much easier when you can trace the call stack manually.

Dry running is the bridge between reading code and understanding code.

## Learning Objectives (recorded)

- In Chapter 9, you learned how to design algorithms, write pseudocode, and draw flowcharts before coding. Now we add the most important verification skill:
- Dry running, also called mental execution.
- By the end of this chapter, you will understand:
- What dry running means.
- Why dry running is not optional but mandatory.
- How to trace variables step by step.
- How to trace conditions, loops, nested loops, and function calls.
- How to create and use trace tables.
- How to predict the output of code without running it.
- How to detect logical errors before compilation.
- How to debug by following the program state manually.
- How to build confidence in your logic before typing C++ code.

## Key Takeaways (recorded)

- Dry running is the skill of manually executing code step by step.
- You learned how to:
- track variable values,
- trace conditions,
- trace loops,
- trace nested loops,
- trace function calls,
- predict output,
- detect logical errors,
- and debug systematically.

