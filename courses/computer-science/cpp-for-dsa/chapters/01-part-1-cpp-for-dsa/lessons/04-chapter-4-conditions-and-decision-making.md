---
lesson_id: CPP-FOR-DSA-CH01-L04
title: "Chapter 4 — Conditions and Decision Making"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 4
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-4-conditions-and-decision-making"
---

**Summary.** Data Structures and Algorithms are fundamentally about making efficient decisions.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 3, your programs executed instructions in a straight, predictable line from top to bottom. But real-world problems require choices.
- By the end of this chapter, you will understand:
- How computers represent "True" and "False" (Boolean logic).
- How to use comparison operators to ask questions about data.
- How to use if, else if, and else to create branching paths in your code.
- How to combine multiple conditions using logical operators (&&, ||, !).
- How to trace the flow of execution when decisions are involved.

---

# Chapter 4 — Conditions and Decision Making

## Why This Matters for DSA

Data Structures and Algorithms are fundamentally about making efficient decisions.

- In Binary Search, the algorithm asks: "Is the target number greater than or less than the middle element?" and branches left or right based on the answer.

- In Sorting, the algorithm asks: "Is the current element larger than the next element?" and decides whether to swap them.

Without the ability to evaluate conditions and change the program's path, you cannot implement any meaningful algorithm. Conditions are the "brain" of your code.

## Prerequisite

Chapter 3: Variables, Data, and Basic Operations. You must be comfortable declaring variables and using basic arithmetic operators.

## Start With Intuition

Think about your daily routine. You constantly make decisions based on conditions:

- IF it is raining, THEN take an umbrella.

- ELSE IF it is snowing, THEN wear a heavy coat.

- ELSE (if it is neither), wear a normal jacket.

You evaluate the weather (the condition), and based on whether it is true or false, you choose a specific action (the branch). Programming works the exact same way. We give the computer a condition to evaluate, and it executes a specific block of code only if that condition is true.

## Core Concept

### Boolean Logic

At the lowest level, a computer can only evaluate things as True or False. In C++, this is represented by the `bool` data type, which can only hold one of two values: `true` or `false` (note: all lowercase).

### Comparison Operators

To generate a `true` or `false` result, we compare values using comparison operators. These operators always return a boolean result.

| Operator | Meaning | Example | Evaluates to |
| --- | --- | --- | --- |
| == | Equal to | 5 == 5 | true |
| != | Not equal to | 5 != 3 | true |
| > | Greater than | 10 > 5 | true |
| < | Less than | 2 < 1 | false |
| >= | Greater than or equal to | 5 >= 5 | true |
| <= | Less than or equal to | 3 <= 2 | false |

### Logical Operators

Sometimes, a single condition isn't enough. You need to check multiple things at once. Logical operators combine boolean results.

| Operator | Name | Meaning | Example | Evaluates to |
| --- | --- | --- | --- | --- |
| && | AND | True only if BOTH sides are true | (5 > 3) && (2 < 4) | true |
| \|\| | OR | True if AT LEAST ONE side is true | `(5 > 10) |  |
| ! | NOT | Reverses the boolean value | !(5 > 3) | false |

## Important Terminology

- Condition: An expression that evaluates to either true or false.

- Branch: A block of code that executes only if a specific condition is met.

- Nested Condition: An if statement placed inside another if statement.

- Short-Circuit Evaluation: When using &&, if the first condition is false, C++ doesn't even check the second condition (because the whole statement is already false). The same applies to || if the first condition is true.

## Mental Model

Visualize an `if-else` statement as a fork in the road.

- [ Start ]

- |

- ( Is it raining? )  <-- Condition

- /               \

- True                False

- /                     \

- [ Take Umbrella ]        [ Wear Sunglasses ]

- \                     /

- \                   /

- [ Continue Walk ] <-- Both paths merge here

The program can only go down one path. Once it finishes that path, it merges back together and continues with the rest of the program.

## C++ Syntax

```cpp
if (condition) {
    // Code to run if condition is TRUE
}
else if (another_condition) {
    // Code to run if the first was FALSE, but this one is TRUE
}
else {
    // Code to run if ALL above conditions are FALSE
}


```
## First Example

Let's write a program that checks if a number is positive, negative, or zero.

```cpp
#include <iostream>
using namespace std;

int main() {
    int number = -5;

    if (number > 0) {
        cout << "The number is positive." << endl;
    }
    else if (number < 0) {
        cout << "The number is negative." << endl;
    }
    else {
        cout << "The number is exactly zero." << endl;
    }

    cout << "Program finished." << endl;
    return 0;
}


```
### Line-by-Line Explanation

- int number = -5;: We create a variable and give it a value.

- if (number > 0): The computer evaluates -5 > 0. This is false. It skips the code inside the first { }.

- else if (number < 0): The computer evaluates -5 < 0. This is true. It executes the code inside this { } block.

- else: Because a previous condition was already met, this block is completely ignored.

- cout << "Program finished.": After the entire if-else structure is done, the program merges back and continues here.

## Step-by-Step Execution

- Program starts. number is set to -5.

- Evaluate number > 0 (-5 > 0). Result: false. Skip block 1.

- Evaluate number < 0 (-5 < 0). Result: true. Enter block 2.

- Print "The number is negative."

- Exit the if-else structure.

- Print "Program finished."

- Return 0 and end.

## Dry Run

Let's dry run a program that determines if a student passes or fails, and if they get an 'A' grade.

```cpp
#include <iostream>
using namespace std;

int main() {
    int marks = 85;
    bool isPresent = true;

    if (isPresent == false) {
        cout << "Absent. Grade: F" << endl;
    }
    else if (marks >= 90) {
        cout << "Pass. Grade: A" << endl;
    }
    else if (marks >= 50) {
        cout << "Pass. Grade: B" << endl;
    }
    else {
        cout << "Fail. Grade: F" << endl;
    }

    return 0;
}

```

Trace Table:

| Step | Condition Evaluated | Result | Action Taken |
| --- | --- | --- | --- |
| 1 | isPresent == false (true == false) | false | Skip first block. |
| 2 | marks >= 90 (85 >= 90) | false | Skip second block. |
| 3 | marks >= 50 (85 >= 50) | true | Execute this block. Print "Pass. Grade: B". |
| 4 | else | N/A | Ignored, because a condition was already met. |

## More Examples

Example 1: Checking Even or Odd (Revisited with `if`)

```cpp
int num = 7;
if (num % 2 == 0) {
    cout << "Even" << endl;
} else {
    cout << "Odd" << endl;
}

```

Example 2: Combining Conditions with `&&`

```cpp
int age = 20;
bool hasTicket = true;

if (age >= 18 && hasTicket == true) {
    cout << "You may enter the concert." << endl;
} else {
    cout << "Entry denied." << endl;
}


```
## Common Beginner Mistakes

- Using = instead of ==

- Mistake: if (x = 5)

- Why it's bad: This assigns 5 to x. In C++, an assignment operation returns the assigned value. Since 5 is non-zero, it evaluates to true. The condition will always be true, and x is accidentally changed!

- Fix: Always use == for comparison: if (x == 5).

- Chaining comparisons incorrectly

- Mistake: if (5 < x < 10)

- Why it's bad: C++ evaluates this left-to-right. (5 < x) becomes true (which is 1). Then it evaluates 1 < 10, which is true. It does not do what you think it does.

- Fix: Use the && operator: if (x > 5 && x < 10).

- Forgetting braces {} for multiple lines

- Mistake: if (x > 0)

- cout << "Positive";

- x = x + 1; // This line ALWAYS runs, regardless of the if statement!

- Fix: Always use braces, even for a single line, to prevent logical errors:if (x > 0) {

- cout << "Positive";

- x = x + 1;

- }

## Edge Cases

When writing conditions, always ask: "What happens at the boundaries?"

- If checking age >= 18, what happens if age is exactly 18? (It should be included, so >= is correct, not >).

- If checking for a valid array index later in DSA, what happens if the index is 0 or -1?

- What if the user inputs a negative number when you only expect positive ones?

## Guided Practice

Problem: Write a program that takes an integer `score` (0 to 100) and prints the corresponding letter grade:

- 90 to 100: 'A'

- 80 to 89: 'B'

- 70 to 79: 'C'

- Below 70: 'F'

Hint: You can check the highest condition first. If it fails, you automatically know the score is lower than that threshold.

<details>

<summary>Click to see the solution</summary>

```cpp
#include <iostream>
using namespace std;

int main() {
    int score = 85; // You can change this to test

    if (score >= 90) {
        cout << "Grade: A" << endl;
    } else if (score >= 80) {
        cout << "Grade: B" << endl;
    } else if (score >= 70) {
        cout << "Grade: C" << endl;
    } else {
        cout << "Grade: F" << endl;
    }

    return 0;
}

```

Notice we don't need to write `score >= 80 && score < 90`. Because the `if (score >= 90)` already failed, we already know `score` is less than 90!


</details>

## Independent Practice

Problem: Write a program to check if a given year is a Leap Year. Rules for Leap Year:

- The year must be divisible by 4.

- HOWEVER, if the year is divisible by 100, it is NOT a leap year...

- UNLESS the year is also divisible by 400, then it IS a leap year.

Task: Declare an `int year = 2024;` and use `if-else` and logical operators (`&&`, `||`, `%`) to print "Leap Year" or "Not a Leap Year".

<details>

<summary>Click to see Hint 1</summary>

First, check the most specific rule: Is it divisible by 400? (`year % 400 == 0`)


</details>

<details>

<summary>Click to see Hint 2</summary>

If not, check the exception: Is it divisible by 100? If yes, it's NOT a leap year.


</details>

<details>

<summary>Click to see Hint 3</summary>

If not, check the basic rule: Is it divisible by 4?


</details>

<details>

<summary>Click to see the solution</summary>

`#include <iostream>`

`using namespace std;`

`int main() {`
`    int year = 2024;`

`    if (year % 400 == 0) {`
`        cout << year << " is a Leap Year." << endl;`
`    } else if (year % 100 == 0) {`
`        cout << year << " is NOT a Leap Year." << endl;`
`    } else if (year % 4 == 0) {`
`        cout << year << " is a Leap Year." << endl;`
`    } else {`
`        cout << year << " is NOT a Leap Year." << endl;`
`    }`

`    return 0;`
`}`

(Alternative advanced one-liner logic: `if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))`)


</details>

## Challenge Problems

Problem: You are given three integer variables representing the lengths of three sides of a triangle: `a`, `b`, and `c`. Write a program to determine if these three sides can form a valid triangle. Rule: A triangle is valid if and only if the sum of the lengths of ANY two sides is strictly greater than the length of the third side.

Test your code with:

- a = 3, b = 4, c = 5 (Should be valid)

- a = 1, b = 10, c = 12 (Should be invalid)

## Debugging Practice

Find the two logical/syntax errors in this program intended to check if a number is between 1 and 10 (inclusive).

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 5;
    if (1 <= x <= 10) {
        cout << "x is in range" << endl;
    }
    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


- Logical Error: 1 <= x <= 10 is invalid logic in C++. It evaluates as (1 <= x) <= 10. If x is 5, (1 <= 5) is true (which is 1). Then 1 <= 10 is true. It will incorrectly say "in range" even for x = 100 (because 1 <= 100 is true (1), and 1 <= 10 is true).

- The Fix: You must split this into two conditions joined by &&: if (x >= 1 && x <= 10)


</details>

## Predict the Output

What will this program print? Trace it carefully, paying attention to the `!` (NOT) operator.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 20;

    if (!(a > b) && (a + b == 30)) {
        cout << "Condition Met" << endl;
    } else {
        cout << "Condition Failed" << endl;
    }

    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


- Evaluate a > b: 10 > 20 is false.

- Evaluate !(false): This becomes true.

- Evaluate a + b == 30: 10 + 20 == 30 is true.

- Evaluate true && true: The result is true.

Output: `Condition Met`


</details>

## Think Before You Code

Problem: Simple ATM Withdrawal. Inputs: `balance` (e.g., 500), `withdraw_amount` (e.g., 200). Rules:

- You can only withdraw if withdraw_amount is greater than 0.

- You can only withdraw if withdraw_amount is less than or equal to balance.

- If successful, deduct the amount from the balance and print the new balance.

- If not, print an appropriate error message ("Invalid amount" or "Insufficient funds").

Task: Write the Pseudocode (plain English steps) for this logic before writing any C++ code. Identify which conditions should be checked first.

## Self-Check

- What is the difference between = and ==?

- If an if condition is true, does the program check the else if conditions below it?

- What does the ! operator do to a boolean value?

- Why is if (5 < x < 10) a dangerous way to write code in C++?

## Mastery Test

Task: Write a complete C++ program that acts as a "Voting Eligibility Checker".

- Declare two variables: int age and bool isCitizen.

- Initialize them with test values (e.g., age = 17, isCitizen = true).

- Write logic to check eligibility: A person can vote only if they are a citizen AND they are 18 years or older.

- Print "Eligible to vote" or "Not eligible to vote" along with the specific reason if they fail (e.g., "Reason: Underage" or "Reason: Not a citizen").

## DSA Connection

In DSA, you will constantly use conditions to control the flow of data. For example, in a Linear Search algorithm, you will loop through an array and use an `if` statement: `if (array[i] == target) { return i; }`. In Sorting, you will use `if (array[j] > array[j+1]) { swap(); }`. Mastering how to combine conditions cleanly and correctly is the prerequisite for writing bug-free algorithms.

## Learning Objectives (recorded)

- In Chapter 3, your programs executed instructions in a straight, predictable line from top to bottom. But real-world problems require choices.
- By the end of this chapter, you will understand:
- How computers represent "True" and "False" (Boolean logic).
- How to use comparison operators to ask questions about data.
- How to use if, else if, and else to create branching paths in your code.
- How to combine multiple conditions using logical operators (&&, ||, !).
- How to trace the flow of execution when decisions are involved.

## Key Takeaways (recorded)

- Programs become powerful when they can make decisions. We use comparison operators (==, >, <, etc.) to create conditions that evaluate to true or false. The if, else if, and else statements allow the program to branch and execute different code based on those conditions. Logical operators (&&, ||, !) allow us to combine multiple conditions to handle complex real-world rules. Always be mindful of the difference between = (assignment) and == (comparison).
- Conditions must evaluate to a boolean (true or false).
- Use == to check for equality, never =.
- else if is checked only if the preceding if or else if was false.
- else is the "catch-all" that runs only if everything above it failed.
- To check if a number is in a range, use && (e.g., x >= 1 && x <= 10), not chained comparisons.
- Always test boundary values (edge cases) in your conditions.
- Before moving to Chapter 5, ensure you can:
- Write a basic if-else if-else chain from memory.
- Correctly use &&, ||, and ! to combine boolean expressions.

