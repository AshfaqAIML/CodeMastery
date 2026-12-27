---
lesson_id: CPP-FOR-DSA-CH01-L11
title: "Chapter 11 — Debugging and Error Solving"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 48
order: 11
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-11-debugging-and-error-solving"
---

**Summary.** In DSA, bugs will happen constantly. You will write algorithms that: search through data, sort data, traverse arrays, recurse through structures, modify pointers, use loops inside loops, handle boundary conditions.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 10, you learned how to dry run code manually. Dry running helps you catch mistakes before the program runs. But even careful programmers still make mistakes. That is why you need a second essential skill:
- Debugging.
- By the end of this chapter, you will understand:
- What a bug is.
- The three major categories of programming errors:
- Syntax errors
- Runtime errors
- Logical errors
- How to read compiler and runtime error messages.
- How to reproduce a bug reliably.
- How to isolate the part of the code causing the problem.
- How to use print debugging effectively.

---

# Chapter 11 — Debugging and Error Solving

## Why This Matters for DSA

In DSA, bugs will happen constantly.

You will write algorithms that:

- search through data,

- sort data,

- traverse arrays,

- recurse through structures,

- modify pointers,

- use loops inside loops,

- handle boundary conditions.

Small mistakes can cause big problems:

- one wrong < instead of <= can break binary search,

- one missing base case can crash recursion,

- one wrong index can corrupt an entire array,

- one inefficient loop can make your solution too slow.

In competitive programming and DSA practice platforms, you will often see results like:

| Result | Meaning |
| --- | --- |
| Compilation Error | Your code does not even build. |
| Runtime Error | Your code crashes while running. |
| Wrong Answer | Your code runs but produces incorrect output. |
| Time Limit Exceeded | Your code is too slow. |
| Accepted | Your code works correctly and efficiently enough. |

Most of these are debugging problems.

If you panic when your code fails, DSA will feel terrifying.

If you can debug calmly and systematically, DSA becomes manageable.

Debugging is not a secondary skill.

It is a core programming skill.

## Prerequisite

Chapters 1–10:

- Basic C++ structure

- Variables

- Conditions

- Loops

- Number logic

- Patterns

- Functions

- Pseudocode

- Dry running

You do not need arrays or pointers yet.

This chapter focuses on general debugging thinking.

## Start With Intuition

Imagine you are a doctor.

A patient comes to you and says:

“I feel sick.”

You do not immediately give random medicine.

You ask:

- What are the symptoms?

- When did they start?

- What makes it better or worse?

- Did the patient eat something unusual?

- Is there fever, pain, cough, or fatigue?

Then you form a hypothesis:

“Maybe it is a viral infection.”

Then you test:

- check temperature,

- examine throat,

- maybe run a blood test.

Finally, you treat the actual cause.

Debugging is exactly the same.

A buggy program is a patient.

The bug is the disease.

The error message, wrong output, crash, or infinite loop is the symptom.

Your job is not to randomly change code and hope it works.

Your job is to diagnose.

## Core Concept

### What Is a Bug?

A bug is a mistake in a program that causes it to behave incorrectly.

The word comes from early computing history, when an actual insect caused a computer malfunction. Today, it simply means any error in logic, syntax, or runtime behavior.

Debugging is the process of finding and removing bugs.

### The Three Major Error Categories

Every beginner error falls into one of three broad categories.

- You write C++ code

- |

- v

- Compiler checks your code

- |

- |--> Syntax error: compiler refuses to build the program

- |

- v

- Program runs

- |

- |--> Runtime error: program crashes, hangs, or behaves illegally

- |

- v

- Program produces output

- |

- |--> Logical error: program runs, but output is wrong

Let us understand each one deeply.

## 1. Syntax Errors

A syntax error is a violation of the grammar rules of C++.

The compiler says:

“I cannot understand this code.”

Examples:

- missing semicolon

- misspelled keyword

- missing parenthesis

- missing brace

- using Cout instead of cout

- forgetting #include <iostream>

### Example of Syntax Error

```cpp
#include <iostream>
using namespace std

int main() {
    cout << "Hello" << endl
    return 0;
}

```

There are two syntax errors:

- Missing semicolon after using namespace std

- Missing semicolon after cout << "Hello" << endl

Correct version:

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello" << endl;
    return 0;
}


```
### Important Truth About Syntax Errors

Syntax errors are frustrating at first, but they are actually helpful.

The compiler points to the problem.

Usually, the fix is straightforward.

The real danger comes later.

## 2. Runtime Errors

A runtime error happens while the program is running.

The code may compile successfully, but when it executes, something goes wrong.

Common runtime issues:

- division by zero

- infinite loop causing the program to hang

- accessing invalid memory

- crash due to illegal operation

### Example: Division by Zero

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 0;

    int c = a / b;

    cout << c << endl;

    return 0;
}

```

This may compile, but when it runs, dividing by zero is invalid.

In C++, integer division by zero causes undefined behavior. In simple terms:

The language standard does not promise what will happen. The program may crash, produce garbage, or behave strangely.

You must prevent division by zero.

Fixed version:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 0;

    if (b == 0) {
        cout << "Cannot divide by zero." << endl;
    } else {
        int c = a / b;
        cout << c << endl;
    }

    return 0;
}


```
### Example: Infinite Loop
#include <iostream>
using namespace std;

int main() {
    int i = 1;

    while (i <= 5) {
        cout << i << " ";
    }

    return 0;
}


This compiles.

But it never finishes.

Why?

Because `i` is never increased.

The condition:

`i <= 5`

remains true forever.

This is a runtime problem: the program hangs.

Fix:

```cpp
while (i <= 5) {
    cout << i << " ";
    i++;
}

```

## 3. Logical Errors

A logical error is the most dangerous kind of bug for beginners.

The program:

- compiles successfully,

- runs successfully,

- does not crash,

- but produces the wrong answer.

There is no error message.

The compiler cannot help you.

The computer is doing exactly what you told it to do.

The problem is that what you told it to do was not what you meant.

### Example: Wrong Average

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

Why?

Because all values are integers.

`(7 + 2) / 2` becomes:

`9 / 2`

Integer division truncates the decimal part.

So the result is `4`.

Fix:

`double average = (a + b) / 2.0;`

Full corrected code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 7;
    int b = 2;

    double average = (a + b) / 2.0;

    cout << average << endl;

    return 0;
}

```

Now output:

`4.5`

This is a logical error.

The compiler did not complain.

The program did not crash.

But the answer was wrong.

## Important Terminology

### Bug

A mistake that causes incorrect behavior.

### Debugging

The process of finding and fixing bugs.

### Compile-Time Error

An error detected by the compiler before the program runs.

Usually syntax-related.

### Runtime Error

An error that occurs while the program is running.

Examples: division by zero, crash, infinite loop.

### Logical Error

An error where the program runs but produces incorrect output.

### Error Message

Text produced by the compiler or runtime system explaining what went wrong.

### Reproduce

To make the bug happen again in a controlled way.

If you cannot reproduce a bug, you cannot reliably fix it.

### Isolate

To narrow the bug down to a small part of the code.

### Print Debugging

Adding temporary output statements to inspect variable values while the program runs.

### Test Case

A specific input and expected output used to check whether a program works.

### Edge Case

An unusual or boundary input that may expose bugs.

Examples:

- 0

- 1

- negative numbers

- very large numbers

- empty input

- duplicate values

### Regression

When fixing one bug accidentally creates another bug.

Always retest old cases after making a fix.

## Mental Model

Think of debugging as detective work.

You have a crime scene:

The program produced the wrong result.

You collect evidence:

- error messages,

- input values,

- output values,

- variable states,

- loop behavior,

- function return values.

Then you form suspects:

- Is it initialization?

- Is it the loop condition?

- Is it integer division?

- Is it wrong condition order?

- Is it missing update?

- Is it pass by value instead of pass by reference?

Then you test each suspect.

Finally, you catch the real bug.

The worst detective makes random accusations.

The worst debugger makes random code changes.

Do not guess.

Investigate.

## C++ Syntax and Debugging Tools

This chapter does not introduce major new C++ syntax.

Instead, it teaches you how to use existing tools more intentionally.

### 1. Comments for Temporary Disabling

You already know single-line comments:

`// This line is ignored by the compiler`

During debugging, you can temporarily disable suspicious lines.

Example:

#include <iostream>

using namespace std;

int main() {

int x = 5;

// cout << x << endl;  // temporarily disabled

x = x + 1;

cout << x << endl;

return 0;

}

This helps you isolate whether a particular line causes the problem.

### 2. Debug Print Statements

A debug print statement is a temporary `cout` used to inspect values.

Example:

`cout << "DEBUG: i = " << i << ", sum = " << sum << endl;`

Use clear labels so you know what you are looking at.

Better:

`cout << "[DEBUG] before loop: i = " << i << ", sum = " << sum << endl;`

Then inside loop:

`cout << "[DEBUG] inside loop: i = " << i << ", sum = " << sum << endl;`

After fixing the bug, remove or comment out debug prints.

### 3. Blank Lines and Indentation

Messy code hides bugs.

Use indentation consistently.

Bad:

`if(x>0){cout<<"Positive";x=x+1;}`

Better:

if (x > 0) {

cout << "Positive";

x = x + 1;

}

Clean formatting helps your eyes see structure.

## First Example: Reading a Syntax Error

Suppose you write this code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 10
    cout << x << endl;
    return 0;
}

```

The compiler may show an error like:

`error: expected ';' before 'cout'`

### How to Read It

This message means:

Before the token `cout`, the compiler expected a semicolon.

Look at the previous line:

`int x = 10`

Missing semicolon.

Fix:

`int x = 10;`

Corrected code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 10;
    cout << x << endl;
    return 0;
}


```
### Debugging Lesson

Do not ignore the first error message.

Often, one missing semicolon causes many following errors.

Fix the first clear problem, recompile, then read the next message.

## Step-by-Step Debugging Workflow

Use this workflow every time something goes wrong.

### Step 1: Read the Exact Symptom

Ask:

- Did it fail to compile?

- Did it crash?

- Did it hang?

- Did it print the wrong output?

- Did it print nothing?

- Did it print extra output?

Write the symptom clearly.

Example:

Expected output: `4.5`

Actual output: `4`

### Step 2: Reproduce the Bug

Use the same input every time.

If the bug appears only sometimes, you need to find the exact condition.

For beginner console programs, this usually means:

Run the program with the same input and confirm the same wrong output.

### Step 3: Isolate the Suspect Region

Ask:

- Which part of the program handles this output?

- Which variable affects the result?

- Which loop or condition might be responsible?

Reduce the problem.

If your program has 100 lines, do not stare at all 100.

Find the 10 lines that matter.

### Step 4: Form a Hypothesis

A hypothesis is a testable guess.

Examples:

- “Maybe the loop condition is wrong.”

- “Maybe integer division is removing the decimal.”

- “Maybe I forgot to update the counter.”

- “Maybe the function return value is not being stored.”

- “Maybe the original variable is being destroyed.”

### Step 5: Test the Hypothesis

Use:

- dry running,

- print debugging,

- small test cases,

- temporary code changes.

Change one thing at a time.

### Step 6: Fix the Root Cause

Do not merely hide the symptom.

Fix the actual mistake.

For example, if output is `4` instead of `4.5`, do not manually add `0.5`.

Fix the integer division issue.

### Step 7: Verify and Prevent Regression

After fixing:

- Test the original failing case.

- Test nearby cases.

- Test edge cases.

- Make sure old correct cases still work.

## Dry Run: Finding a Logical Error

Let us debug a number-reversal program.

### Problem

The program should reverse a number.

For input:

`123`

Expected output:

`321`

### Buggy Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 123;
    int reverse = 0;

    while (n > 0) {
        int digit = n % 10;
        reverse = reverse * 10 + digit;
    }

    cout << reverse << endl;

    return 0;
}


```
### Symptom

What happens when you run it?

The program hangs.

It never finishes.

### Hypothesis

The loop condition depends on `n`.

But inside the loop, `n` never changes.

So if `n` starts positive, it remains positive forever.

### Dry Run

Initial:

- n = 123

- reverse = 0

Iteration 1:

- n > 0 true

- digit = 3

- reverse = 0 * 10 + 3 = 3

- n is still 123

Iteration 2:

- n > 0 true

- digit = 3

- reverse = 3 * 10 + 3 = 33

- n is still 123

Iteration 3:

- n > 0 true

- digit = 3

- reverse = 33 * 10 + 3 = 333

- n is still 123

This continues forever.

### Fix

Add:

`n = n / 10;`

Corrected code:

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

```

Now output:

`321`

### Debugging Lesson

Infinite loops are often caused by missing update steps.

Always ask:

What variable controls this loop, and how does it move toward stopping?

## More Examples

Now we will look at several common bugs and debug them systematically.

## Example 1: Off-by-One Error

### Problem

Print numbers from 1 to 5.

### Buggy Code

```cpp
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i < 5; i++) {
        cout << i << " ";
    }

    return 0;
}


```
### Symptom

Actual output:

`1 2 3 4`

Expected output:

`1 2 3 4 5`

### Hypothesis

The loop condition stops too early.

### Dry Run

| i | Condition i < 5 | Action |
| --- | --- | --- |
| 1 | true | print 1 |
| 2 | true | print 2 |
| 3 | true | print 3 |
| 4 | true | print 4 |
| 5 | false | stop |

The value `5` never enters the loop.

### Fix

Use `<=`:

```cpp
for (int i = 1; i <= 5; i++) {
    cout << i << " ";
}


```
### Debugging Lesson

Off-by-one errors are extremely common.

Always ask:

Should the boundary value be included or excluded?

## Example 2: Wrong Condition Order

### Problem

FizzBuzz:

- If divisible by 3, print Fizz

- If divisible by 5, print Buzz

- If divisible by both, print FizzBuzz

- Otherwise, print the number

### Buggy Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 15;

    if (n % 3 == 0) {
        cout << "Fizz" << endl;
    } else if (n % 5 == 0) {
        cout << "Buzz" << endl;
    } else if (n % 3 == 0 && n % 5 == 0) {
        cout << "FizzBuzz" << endl;
    } else {
        cout << n << endl;
    }

    return 0;
}


```
### Symptom

For `n = 15`, output is:

`Fizz`

Expected:

`FizzBuzz`

### Hypothesis

The first condition catches all multiples of 3, including multiples of 15.

The combined condition is never reached.

### Dry Run

For `n = 15`:

`15 % 3 == 0`

This is true.

So the program enters the first block and prints `Fizz`.

The later conditions are skipped.

### Fix

Check the most specific condition first:

```cpp
if (n % 3 == 0 && n % 5 == 0) {
    cout << "FizzBuzz" << endl;
} else if (n % 3 == 0) {
    cout << "Fizz" << endl;
} else if (n % 5 == 0) {
    cout << "Buzz" << endl;
} else {
    cout << n << endl;
}


```
### Debugging Lesson

In `else if` chains, order matters.

More specific conditions should usually come before general conditions.

## Example 3: Destroying the Original Variable

### Problem

Check whether a number is a palindrome.

A palindrome number reads the same forward and backward.

Example:

`121`

### Buggy Code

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
### Symptom

For input `121`, output is:

`Not Palindrome`

Expected:

`Palindrome`

### Hypothesis

The variable `n` is modified inside the loop.

By the end of the loop, `n` is `0`.

So the comparison becomes:

`0 == 121`

which is false.

### Dry Run

Initial:

- n = 121

- reverse = 0

Loop:

| Step | n | digit | reverse | n after division |
| --- | --- | --- | --- | --- |
| 1 | 121 | 1 | 1 | 12 |
| 2 | 12 | 2 | 12 | 1 |
| 3 | 1 | 1 | 121 | 0 |

After loop:

- n = 0

- reverse = 121

Condition:

`if (n == reverse)`

becomes:

`if (0 == 121)`

False.

### Fix

Save the original value before modifying `n`.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 121;
    int original = n;
    int reverse = 0;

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

    return 0;
}


```
### Debugging Lesson

If you need the original value later, do not destroy it.

Use a temporary copy.

This pattern appears constantly in DSA.

## Example 4: Ignoring a Function Return Value

### Buggy Code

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
### Symptom

The compiler may give a warning like:

`warning: no return statement in function returning non-void`

The output may be garbage or unpredictable.

### Hypothesis

The function is supposed to return an integer, but it does not use `return`.

### Fix

```cpp
int add(int a, int b) {
    return a + b;
}

```

Corrected program:

```cpp
#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(3, 4);
    cout << result << endl;

    return 0;
}

```

**Output:**

`7`

### Debugging Lesson

If a function returns a value, you must:

- actually return a value,

- store or use the returned value.

This code also ignores the result:

- add(3, 4);

- cout << "Done" << endl;

The function computes `7`, but nobody saves it.

**Output:**

`Done`

If you need the result, write:

`int result = add(3, 4);`

## Example 5: Pass by Value Confusion

### Problem

Swap two numbers using a function.

### Buggy Code

```cpp
#include <iostream>
using namespace std;

void swap(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 5;
    int y = 10;

    swap(x, y);

    cout << x << " " << y << endl;

    return 0;
}


```
### Symptom

**Output:**

`5 10`

Expected:

`10 5`

### Hypothesis

The function receives copies of `x` and `y`.

Changing `a` and `b` inside the function does not change `x` and `y` in `main`.

### Dry Run

In `main`:

- x = 5

- y = 10

Call:

`swap(x, y);`

Inside function:

- a = copy of x = 5

- b = copy of y = 10

Swap happens:

- a = 10

- b = 5

Function ends.

Copies `a` and `b` disappear.

Original `x` and `y` remain:

- x = 5

- y = 10

### Fix

Use pass by reference:

```cpp
void swap(int &a, int &b) {
    int temp = a;
    a = b;
    b = temp;
}

```

Corrected code:

```cpp
#include <iostream>
using namespace std;

void swap(int &a, int &b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 5;
    int y = 10;

    swap(x, y);

    cout << x << " " << y << endl;

    return 0;
}

```

**Output:**

`10 5`

### Debugging Lesson

When a function is supposed to modify the caller’s variables, pass by reference.

When it should only read values, pass by value is fine.

This distinction becomes extremely important in DSA.

## Example 6: Runtime Error Due to Division by Zero

### Buggy Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 0;

    cout << a / b << endl;

    return 0;
}


```
### Symptom

The program may crash or behave unexpectedly.

### Hypothesis

Division by zero is invalid.

### Fix

Check before dividing:

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 0;

    if (b == 0) {
        cout << "Error: division by zero." << endl;
    } else {
        cout << a / b << endl;
    }

    return 0;
}


```
### Debugging Lesson

Before every division, ask:

Can the denominator ever be zero?

If yes, handle it.

## Common Beginner Mistakes

Here are frequent bugs, why they happen, how to recognize them, and how to fix them.

### Mistake 1: Using = Instead of ==

#### Buggy Code

```cpp
int x = 5;

if (x = 10) {
    cout << "x is 10" << endl;
}


```
#### What Happens?

`x = 10` assigns 10 to `x`.

The expression evaluates to 10, which is treated as true.

So the message prints even if you did not intend that.

#### Fix

Use comparison:

```cpp
if (x == 10) {
    cout << "x is 10" << endl;
}


```
#### Recognition Tip

If your `if` block always runs or always behaves strangely, check for accidental assignment.

### Mistake 2: Forgetting Semicolons

#### Buggy Code

- int x = 5

- cout << x << endl;

#### Compiler Message

`expected ';' before 'cout'`

#### Fix

- int x = 5;

- cout << x << endl;

### Mistake 3: Missing Braces in Multi-Line Conditions

#### Buggy Code

```cpp
if (x > 0)
    cout << "Positive" << endl;
    x = x + 1;


```
#### What Happens?

Only the first line belongs to the `if`.

The second line always runs.

#### Fix

```cpp
if (x > 0) {
    cout << "Positive" << endl;
    x = x + 1;
}


```
#### Rule

Always use braces, even for one line.

It prevents future bugs.

### Mistake 4: Infinite Loop Due to Missing Update

#### Buggy Code

```cpp
int i = 1;

while (i <= 5) {
    cout << i << endl;
}


```
#### Fix
int i = 1;

while (i <= 5) {
    cout << i << endl;
    i++;
}


#### Recognition Tip

If the program hangs and repeatedly prints the same value, suspect a missing update.

### Mistake 5: Wrong Loop Boundary

#### Problem

Print 1 to 5.

#### Buggy Code

```cpp
for (int i = 1; i < 5; i++) {
    cout << i << endl;
}


```
#### Fix
for (int i = 1; i <= 5; i++) {
    cout << i << endl;
}


#### Recognition Tip

If the last expected value is missing, check `<` versus `<=`.

### Mistake 6: Integer Division When Decimals Are Needed

#### Buggy Code

```cpp
int total = 7;
int count = 2;

double average = total / count;


```
#### What Happens?

`total / count` is integer division:

`7 / 2 = 3`

Then `average` becomes `3.0`.

#### Fix

Make at least one operand a double:

`double average = total / 2.0;`

or:

`double average = (double)total / count;`

For now, the simplest beginner-friendly fix is:

`double average = total / 2.0;`

### Mistake 7: Not Initializing Accumulators

#### Buggy Code

```cpp
int sum;

for (int i = 1; i <= 5; i++) {
    sum = sum + i;
}


```
#### Problem

`sum` contains garbage.

#### Fix

`int sum = 0;`

For products:

`int product = 1;`

### Mistake 8: Forgetting to Store Function Return Values

#### Buggy Code

```cpp
int square(int n) {
    return n * n;
}

int main() {
    square(4);
    cout << "Done" << endl;
}


```
#### Problem

The function returns `16`, but main ignores it.

#### Fix

- int result = square(4);

- cout << result << endl;

### Mistake 9: Modifying a Variable Needed Later

#### Buggy Code

```cpp
int n = 123;

while (n > 0) {
    n = n / 10;
}

cout << n << endl;


```
#### Problem

Original `n` is destroyed.

#### Fix

Use a temporary variable:

```cpp
int original = n;
int temp = n;

while (temp > 0) {
    temp = temp / 10;
}

cout << original << endl;

```

### Mistake 10: Confusing Local and Global Scope

#### Buggy Code

```cpp
#include <iostream>
using namespace std;

void setup() {
    int mode = 1;
}

int main() {
    setup();
    cout << mode << endl;
}


```
#### Problem

`mode` exists only inside `setup()`.

It is not visible in `main()`.

#### Fix

Return the value:

```cpp
int setup() {
    return 1;
}

int main() {
    int mode = setup();
    cout << mode << endl;
}

```

### Mistake 11: Printing Inside a Loop When You Should Print After

#### Problem

Compute sum, then print once.

#### Buggy Code

```cpp
int sum = 0;

for (int i = 1; i <= 5; i++) {
    sum = sum + i;
    cout << sum << endl;
}


```
#### Problem

It prints after every addition.

#### Fix

```cpp
int sum = 0;

for (int i = 1; i <= 5; i++) {
    sum = sum + i;
}

cout << sum << endl;


```
#### Recognition Tip

If output repeats too many times, check whether the `cout` is inside the wrong loop.

### Mistake 12: Randomly Changing Code Without a Hypothesis

This is not a syntax mistake.

It is a process mistake.

Random changes create confusion.

Always debug scientifically:

Observe → Hypothesize → Test → Fix → Verify.

## Edge Cases

A program may work for normal inputs but fail for unusual ones.

Edge cases are where many bugs hide.

### Edge Case 1: Zero

Questions to ask:

- What happens if input is 0?

- Does a loop run zero times?

- Does division by zero occur?

- Does a factorial of 0 need special handling?

Example:

```cpp
int n = 0;
int count = 0;

while (n > 0) {
    count++;
    n = n / 10;
}

cout << count << endl;

```

**Output:**

`0`

But if the goal is to count digits of `0`, the correct answer is `1`.

Fix:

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

### Edge Case 2: One

Questions to ask:

- What happens if there is only one item?

- Does the loop run exactly once?

- Does the algorithm assume at least two values?

Example:

If you try to find the largest of two numbers but only one is provided, the logic may fail.

For now, with single variables, ask:

Does my code work when `n = 1`?

### Edge Case 3: Negative Input

Questions to ask:

- Is negative input allowed?

- Does my loop condition handle negatives?

- Should I reject negatives or convert them?

Example:

```cpp
int n = -123;

while (n > 0) {
    cout << n % 10;
    n = n / 10;
}

```

Loop never runs.

If negative numbers are invalid, print an error:

```cpp
if (n < 0) {
    cout << "Invalid input" << endl;
}

```

### Edge Case 4: Very Large Input

Questions to ask:

- Will the number fit in int?

- Will the loop take too long?

- Could multiplication overflow?

Example:

Factorials grow extremely fast.

`13!` may exceed the safe range of a typical `int`.

For beginner logic, just be aware:

Large inputs can expose data type and performance bugs.

You will learn complexity formally in Chapter 16.

### Edge Case 5: Boundary Values

If a condition uses `>=`, `<=`, `>`, or `<`, test the exact boundary.

Example:

```cpp
if (age >= 18) {
    cout << "Adult";
}

```

Test:

- age = 17

- age = 18

- age = 19

The most important case is often:

`age = 18`

Boundary bugs are common in DSA.

## Guided Practice

Let us debug together.

### Problem

The program should count how many numbers from 1 to `N` are divisible by 3.

For `N = 10`, expected output:

`3`

Because:

`3, 6, 9`

### Buggy Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int N = 10;
    int count = 0;

    for (int i = 1; i < N; i++) {
        if (N % i == 0) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}


```
### Step 1: Read the Symptom

Run mentally.

What does it do?

It checks:

`N % i == 0`

That means:

Is `i` a divisor of `N`?

But the problem wants:

Is `i` divisible by 3?

So the condition is wrong.

Also, loop condition:

`i < N`

excludes `N`.

For `N = 10`, excluding 10 does not matter for divisibility by 3, but it is still conceptually wrong if the range is 1 to N inclusive.

### Step 2: Form Hypotheses

Hypothesis 1:

The loop should include N.

Fix:

`i <= N`

Hypothesis 2:

The condition should check `i % 3 == 0`, not `N % i == 0`.

Fix:

`if (i % 3 == 0)`

### Step 3: Corrected Code

```cpp
#include <iostream>
using namespace std;

int main() {
    int N = 10;
    int count = 0;

    for (int i = 1; i <= N; i++) {
        if (i % 3 == 0) {
            count++;
        }
    }

    cout << count << endl;

    return 0;
}


```
### Step 4: Verify

Numbers from 1 to 10 divisible by 3:

`3, 6, 9`

Count:

`3`

Correct.

## Independent Practice

Try these yourself first.

Use the debugging workflow.

Do not randomly edit code.

### Practice 1: Find the Bug

This program is supposed to print the sum of digits of `452`.

Expected output:

`11`

Buggy code:

`#include <iostream>`
`using namespace std;`

`int main() {`
`    int n = 452;`
`    int sum = 0;`

`    while (n > 0) {`
`        sum = sum + n % 10;`
`    }`

`    cout << sum << endl;`

`    return 0;`
`}`
 Hint 1 The loop condition depends on `n`. Does `n` change inside the loop? Hint 2 You extracted the last digit using `% 10`, but you did not remove it. Solution

Add:

`n = n / 10;`

Corrected code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 452;
    int sum = 0;

    while (n > 0) {
        sum = sum + n % 10;
        n = n / 10;
    }

    cout << sum << endl;

    return 0;
}

```

### Practice 2: Find the Bug

This program is supposed to check whether `7` is prime.

Expected output:

`Prime`

Buggy code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 7;
    bool isPrime = false;

    for (int i = 2; i <= n / 2; i++) {
        if (n % i != 0) {
            isPrime = true;
        }
    }

    if (isPrime) {
        cout << "Prime" << endl;
    } else {
        cout << "Not Prime" << endl;
    }

    return 0;
}
 Hint 1 A prime number has no divisors other than 1 and itself. So finding one non-divisor is not enough. Hint 2 Start with the assumption that it is prime, then disprove it if you find a divisor. Solution
```

Correct logic:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 7;
    bool isPrime = true;

    if (n <= 1) {
        isPrime = false;
    } else {
        for (int i = 2; i <= n / 2; i++) {
            if (n % i == 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        cout << "Prime" << endl;
    } else {
        cout << "Not Prime" << endl;
    }

    return 0;
}

```

### Practice 3: Find the Bug

This program is supposed to print numbers from 5 down to 1.

Expected output:

`5 4 3 2 1`

Buggy code:

- #include <iostream>

- using namespace std;

- int main() {

- for (int i = 5; i > 0; i++) {

- cout << i << " ";

- }

- return 0;

- }

- Hint The loop starts at 5 and should move downward, but the update increases `i`. Solution

Use decrement:

```cpp
for (int i = 5; i > 0; i--) {
    cout << i << " ";
}

```

## Challenge Problems

These require deeper thinking.

### Challenge 1: Debug the Leap Year Program

A leap year follows these rules:

- Divisible by 400 → leap year

- Otherwise, divisible by 100 → not leap year

- Otherwise, divisible by 4 → leap year

- Otherwise → not leap year

Buggy code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int year = 1900;

    if (year % 4 == 0) {
        cout << "Leap Year" << endl;
    } else if (year % 100 == 0) {
        cout << "Not Leap Year" << endl;
    } else if (year % 400 == 0) {
        cout << "Leap Year" << endl;
    } else {
        cout << "Not Leap Year" << endl;
    }

    return 0;
}

```

Expected output for 1900:

`Not Leap Year`

Actual output:

`Leap Year`

Why?

Hint 1 1900 is divisible by 4? Hint 2 Yes, 1900 % 4 == 0. So the first condition catches it before the special 100 rule. Solution

Check more specific rules first:

```cpp
#include <iostream>
using namespace std;

int main() {
    int year = 1900;

    if (year % 400 == 0) {
        cout << "Leap Year" << endl;
    } else if (year % 100 == 0) {
        cout << "Not Leap Year" << endl;
    } else if (year % 4 == 0) {
        cout << "Leap Year" << endl;
    } else {
        cout << "Not Leap Year" << endl;
    }

    return 0;
}

```

Alternatively, use a combined condition:

```cpp
if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) {
    cout << "Leap Year" << endl;
} else {
    cout << "Not Leap Year" << endl;
}

```

### Challenge 2: Debug the Number Guessing Game

The program should let the user guess a secret number.

Rules:

- Secret number is 7.

- User gets 3 attempts.

- If guess is correct, print Congratulations.

- If wrong and attempts remain, print Try again.

- If attempts finish, print Game over.

Buggy code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int secret = 7;
    int attempts = 0;
    int guess;

    while (attempts < 3) {
        cout << "Enter guess: ";
        cin >> guess;

        if (guess == secret) {
            cout << "Congratulations" << endl;
        } else {
            cout << "Try again" << endl;
        }
    }

    cout << "Game over" << endl;

    return 0;
}

```

Problems:

- attempts never increases.

- Program prints Game over even after correct guess.

- It may print Try again on the final wrong attempt, then immediately Game over, which may be acceptable depending on requirements, but the bigger issue is no exit after success.

```cpp
Hint 1 You need to increment attempts inside the loop. Hint 2 You need a flag like `guessedCorrectly` or use `break` when correct. One corrected version #include <iostream>
using namespace std;

int main() {
    int secret = 7;
    int attempts = 0;
    int guess;
    bool guessedCorrectly = false;

    while (attempts < 3 && !guessedCorrectly) {
        cout << "Enter guess: ";
        cin >> guess;
        attempts++;

        if (guess == secret) {
            cout << "Congratulations" << endl;
            guessedCorrectly = true;
        } else {
            cout << "Try again" << endl;
        }
    }

    if (!guessedCorrectly) {
        cout << "Game over" << endl;
    }

    return 0;
}

```

### Challenge 3: Design Test Cases

For a program that calculates the average of two integers, write test cases.

At minimum, include:

- normal case

- case where result is integer

- case where result has decimal

- negative numbers

- zero

Example expected format:

| Test Case | a | b | Expected Average |
| --- | --- | --- | --- |
| 1 | 7 | 2 | 4.5 |
| 2 | 4 | 2 | 3.0 |
| 3 | -3 | 3 | 0.0 |
| 4 | 0 | 0 | 0.0 |
| 5 | -7 | -2 | -4.5 |

Now ask:

If your code uses integer division, which test cases fail?

Answer

Integer division fails whenever the average is not a whole number.

So:

`7 and 2 → expected 4.5, integer code gives 4`
`-7 and -2 → expected -4.5, integer code may give -4 or truncate toward zero depending on language rules`

In C++, integer division truncates toward zero since C++11.

For beginner purposes, the important lesson is:

Non-whole averages require floating-point division.

## Debugging Practice

Below are several broken programs.

For each, identify the error category and fix it.

### Debugging 1

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 5

    cout << x << endl;

    return 0;
}
 Answer
```

Syntax error: missing semicolon.

Fix:

`int x = 5;`

### Debugging 2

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
 Answer
```

Runtime/logical issue: infinite loop due to missing update.

Fix:

`i++;`

### Debugging 3

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 0;

    cout << a / b << endl;

    return 0;
}
 Answer
```

Runtime error risk: division by zero.

Fix: check `b != 0` before dividing.

### Debugging 4

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 12;
    int sum = 0;

    for (int i = 1; i < n; i++) {
        if (n % i == 0) {
            sum = sum + i;
        }
    }

    cout << sum << endl;

    return 0;
}

```

This program is intended to sum proper divisors of 12.

Proper divisors of 12 are:

`1, 2, 3, 4, 6`

Expected sum:

`16`

Actual output:

`16`

Wait, is there a bug?

Let us check carefully.

The loop:

`i < n`

runs from 1 to 11.

It includes all proper divisors.

So for this specific case, it works.

But is it robust?

If the problem says “proper divisors”, excluding `n` is correct.

So no bug for this intention.

However, if the intention was to include all divisors from 1 to N, then `i <= n` would be needed.

Answer

This depends on the requirement.

If the goal is proper divisors, the code is correct.

If the goal is all divisors, change to:

`i <= n`

This teaches an important debugging lesson:

Always compare code against the exact problem statement.

### Debugging 5

```cpp
#include <iostream>
using namespace std;

void increase(int x) {
    x = x + 1;
}

int main() {
    int value = 5;
    increase(value);

    cout << value << endl;

    return 0;
}

```

Expected:

`6`

Actual:

- 5

- Answer

Logical issue: pass by value.

The function modifies a copy.

Fix:

```cpp
void increase(int &x) {
    x = x + 1;
}

```

## Predict the Output

Predict without running the code.

### Question 1

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 3;
    int y = 2;

    double result = x / y;

    cout << result << endl;

    return 0;
}
 Answer
```

`x / y` is integer division:

`3 / 2 = 1`

Then assigned to double:

`1.0`

**Output:**

`1`

or `1` depending on formatting, but numerically it is `1.0`.

To get `1.5`, write:

`double result = x / 2.0;`

or:

`double result = (double)x / y;`

### Question 2

```cpp
#include <iostream>
using namespace std;

int main() {
    int i = 0;

    do {
        cout << i << " ";
        i++;
    } while (i < 0);

    return 0;
}
 Answer
```

`do-while` runs body first.

Prints:

`0`

Then `i` becomes 1.

Condition:

`1 < 0`

false.

**Output:**

`0 `

### Question 3

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 5;

    if (x = 0) {
        cout << "True" << endl;
    } else {
        cout << "False" << endl;
    }

    return 0;
}
 Answer
```

`x = 0` assigns 0 to x.

The expression evaluates to 0, which is false.

**Output:**

`False`

And now `x` is 0.

This is a classic assignment-versus-comparison bug.

### Question 4

```cpp
#include <iostream>
using namespace std;

int main() {
    int sum = 0;

    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 2; j++) {
            sum = sum + i;
        }
    }

    cout << sum << endl;

    return 0;
}
 Answer
```

Outer loop:

- i = 1, inner runs 2 times: add 1 twice → sum = 2

- i = 2, inner runs 2 times: add 2 twice → sum = 6

- i = 3, inner runs 2 times: add 3 twice → sum = 12

**Output:**

`12`

## Convert Code to Debug Plan

You are given this program:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 9;
    bool isPrime = true;

    for (int i = 2; i <= n / 2; i++) {
        if (n % i == 0) {
            isPrime = false;
        }
    }

    if (isPrime) {
        cout << "Prime" << endl;
    } else {
        cout << "Not Prime" << endl;
    }

    return 0;
}

```

It works correctly for output, but it is inefficient because it continues checking even after finding a divisor.

### Task

Describe how you would improve it.

Answer

Add `break` when a divisor is found:

```cpp
if (n % i == 0) {
    isPrime = false;
    break;
}

```

This stops unnecessary work.

For now, do not worry about formal complexity.

Just notice:

If you already know the answer, you can stop early.

## Think Before You Code

Before writing any program, ask:

- What is the exact input?

- What is the exact output?

- What are the normal cases?

- What are the edge cases?

- What variables must be initialized?

- What loop controls repetition?

- What condition stops the loop?

- What update moves the loop toward stopping?

- What division could become zero?

- What value might be destroyed accidentally?

This pre-code checklist prevents many bugs.

## Mini Project: Debug and Improve a Simple Calculator

### Buggy Requirements

The calculator should:

- Read two numbers.

- Read an operator: +, -, *, /.

- Perform the operation.

- Handle division by zero.

- Handle invalid operator.

### Buggy Code

```cpp
#include <iostream>
using namespace std;

int main() {
    double a, b;
    char op;

    cout << "Enter first number: ";
    cin >> a;

    cout << "Enter operator: ";
    cin >> op;

    cout << "Enter second number: ";
    cin >> b;

    if (op = '+') {
        cout << a + b << endl;
    } else if (op = '-') {
        cout << a - b << endl;
    } else if (op = '*') {
        cout << a * b << endl;
    } else if (op = '/') {
        cout << a / b << endl;
    }

    return 0;
}


```
### Bugs

- Uses = instead of ==.

- Does not handle invalid operator.

- Does not handle division by zero.

### Corrected Code
#include <iostream>
using namespace std;

int main() {
    double a, b;
    char op;

    cout << "Enter first number: ";
    cin >> a;

    cout << "Enter operator (+, -, *, /): ";
    cin >> op;

    cout << "Enter second number: ";
    cin >> b;

    if (op == '+') {
        cout << a + b << endl;
    } else if (op == '-') {
        cout << a - b << endl;
    } else if (op == '*') {
        cout << a * b << endl;
    } else if (op == '/') {
        if (b == 0) {
            cout << "Error: division by zero." << endl;
        } else {
            cout << a / b << endl;
        }
    } else {
        cout << "Invalid operator." << endl;
    }

    return 0;
}


### Test Cases

| a | op | b | Expected |
| --- | --- | --- | --- |
| 5 | + | 3 | 8 |
| 10 | - | 4 | 6 |
| 6 | * | 7 | 42 |
| 9 | / | 3 | 3 |
| 9 | / | 0 | division by zero error |
| 5 | % | 3 | invalid operator |

This mini project combines:

- input,

- conditions,

- character handling,

- runtime error prevention,

- and systematic testing.

## Self-Check

Answer these mentally.

- What is the difference between a syntax error and a logical error?

- Why is a logical error often harder to find than a syntax error?

- What does it mean to reproduce a bug?

- What is print debugging?

- Why should you change only one thing at a time while debugging?

- What is an edge case?

- Why is division by zero dangerous?

- What is the difference between pass by value and pass by reference when debugging?

- Why should you test boundary values like 17, 18, and 19 for an age check?

- What is a regression?

## Mastery Test

Try to complete this without running code.

### Part 1: Conceptual Questions

- Classify each error type:

- Missing semicolon

- Program prints wrong total

- Division by zero

- Infinite loop

- Misspelled cout

- Why should you not randomly change code while debugging?

- What is the first thing you should do when you see a compiler error?

- What is the difference between symptom and root cause?

Part 1 Answer

- Classification:

- Missing semicolon → syntax error

- Wrong total → logical error

- Division by zero → runtime error

- Infinite loop → runtime/logical issue

- Misspelled cout → syntax/compile error

- Random changes make it hard to know what fixed the bug and can create new bugs.

- Read the exact message and locate the first clear problem.

- Symptom is what you observe. Root cause is the actual mistake in code or logic.

### Part 2: Fix This Code

This program should print the factorial of 5.

Expected output:

`120`

Buggy code:

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 5;
    int fact = 0;

    for (int i = 1; i <= n; i++) {
        fact = fact * i;
    }

    cout << fact << endl;

    return 0;
}
 Answer
```

The accumulator for multiplication must start at 1, not 0.

Fix:

`int fact = 1;`

### Part 3: Predict the Behavior

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 10;

    if (x = 5) {
        cout << "A" << endl;
    } else {
        cout << "B" << endl;
    }

    cout << x << endl;

    return 0;
}
 Answer
```

`x = 5` assigns 5 to x and evaluates to true.

**Output:**

- A

- 5

### Part 4: Find the Logical Bug

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 100;
    int count = 0;

    while (n != 0) {
        count++;
        n = n / 10;
    }

    cout << count << endl;

    return 0;
}

```

This is intended to count digits of 100.

Expected:

`3`

Actual:

`3`

Is there a bug?

Now test with:

`int n = 0;`

Expected digit count:

`1`

Actual:

- 0

- Answer

The program fails for `n = 0`.

Fix:

```cpp
if (n == 0) {
    count = 1;
} else {
    while (n != 0) {
        count++;
        n = n / 10;
    }
}

```

### Part 5: Write Test Cases

For a program that checks whether a number is positive, negative, or zero, write test cases.

Answer

| Input | Expected Output |
| --- | --- |
| 5 | Positive |
| 0 | Zero |
| -5 | Negative |
| 1 | Positive |
| -1 | Negative |

### Part 6: Debug This Function

```cpp
#include <iostream>
using namespace std;

int getMax(int a, int b) {
    if (a > b) {
        a;
    } else {
        b;
    }
}

int main() {
    int result = getMax(5, 10);
    cout << result << endl;

    return 0;
}

```

Expected:

`10`

Actual may be unpredictable.

Answer

The function does not return a value.

Fix:

```cpp
int getMax(int a, int b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

```

## DSA Connection

Debugging becomes even more important in DSA.

When you learn arrays, you will face bugs like:

- accessing index out of range,

- forgetting loop boundaries,

- overwriting values accidentally,

- using the wrong index variable.

When you learn recursion, you will face:

- missing base case,

- infinite recursion,

- stack overflow,

- incorrect return propagation.

When you learn sorting and searching, you will face:

- off-by-one errors,

- wrong comparison operators,

- incorrect swap logic,

- premature loop termination.

When you learn complexity, you will face:

- correct but too-slow solutions,

- unnecessary nested loops,

- repeated work that can be optimized.

In DSA, debugging is not just fixing code.

It is improving correctness and efficiency.

A solution can be:

- correct but slow,

- fast but wrong,

- correct and efficient.

Your goal is the third one.

## Learning Objectives (recorded)

- In Chapter 10, you learned how to dry run code manually. Dry running helps you catch mistakes before the program runs. But even careful programmers still make mistakes. That is why you need a second essential skill:
- Debugging.
- By the end of this chapter, you will understand:
- What a bug is.
- The three major categories of programming errors:
- Syntax errors
- Runtime errors
- Logical errors
- How to read compiler and runtime error messages.
- How to reproduce a bug reliably.
- How to isolate the part of the code causing the problem.
- How to use print debugging effectively.

## Key Takeaways (recorded)

- Debugging is a structured thinking skill.
- You learned that errors fall into three major categories:
- Syntax errors — the compiler rejects your code.
- Runtime errors — the program crashes, hangs, or performs an illegal operation.
- Logical errors — the program runs but produces the wrong result.
- You also learned a professional debugging workflow:
- Read the symptom
- ↓
- Reproduce the bug
- Isolate the suspect code

## Self-Assessment (recorded)

- Comments for Temporary Disabling
- Debug Print Statements
- Blank Lines and Indentation

