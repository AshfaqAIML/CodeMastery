---
lesson_id: CPP-FOR-DSA-CH01-L03
title: "Chapter 3 — Variables, Data, and Basic Operations"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 3
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-3-variables-data-and-basic-operations"
---

**Summary.** Variables are the absolute atoms of programming.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 2, you learned how to print text and receive input. But a program that just echoes what you type isn't very useful. To solve real problems, a program must remember information and change it.
- By the end of this chapter, you will understand:
- What a variable is and how to create one.
- The different types of data a computer can store (int, double, char, bool, string).
- The crucial difference between declaring, initializing, and assigning a variable.
- How to perform basic math using arithmetic operators (+, -, *, /, %).
- The tricky behavior of integer division and the power of the modulo operator (%).
- How to manually trace (dry run) variable changes on paper.

---

# Chapter 3 — Variables, Data, and Basic Operations

## Why This Matters for DSA

Variables are the absolute atoms of programming. Every complex Data Structure you will ever learn—Arrays, Linked Lists, Trees, Hash Maps—is ultimately just a clever way of organizing and managing variables in memory.

If you do not deeply understand how data is stored, updated, and manipulated at this basic level, you will struggle immensely when trying to understand how algorithms modify data structures. Mastering variables now makes everything else easier.

## Prerequisite

Chapter 1 (Algorithms & Logic) and Chapter 2 (Basic C++ Structure, `cin`, `cout`).

## Start With Intuition

Imagine you are moving to a new house. You have a bunch of cardboard boxes.

If you just throw your items into a box and seal it, you will never find anything. Instead, you take a marker and write "Kitchen Plates" on the outside of the box, and you put the actual plates inside.

Later, if you want to add a new plate, you open the box, put it in, and close it. The label on the outside ("Kitchen Plates") stays the same, but the contents inside have changed.

In programming, a variable is exactly like that labeled box.

- The name of the variable is the label on the outside.

- The value is the data stored inside the box.

- The data type is the kind of box you chose (e.g., a small box for a single letter, a large box for a decimal number).

## Core Concept

### The Three Stages of a Variable

- Declaration: Telling the computer, "I need a box, and I am going to name it score." The computer reserves a tiny piece of memory for it.

- Initialization: Putting a value into that box for the very first time. (e.g., score = 0).

- Assignment (Updating): Changing the value inside the box later in the program. (e.g., score = 10).

Note: In C++, you can declare and initialize in a single step, which is the most common and recommended practice.

### The Assignment Operator (=)

CRITICAL RULE: In mathematics, `=` means "is equal to". In C++, `=` means "assign the value on the right side to the variable on the left side."

When you write `x = 5;`, you are commanding the computer: "Evaluate whatever is on the right (5), and put it into the box named `x`."

## Important Terminology

- Variable: A named storage location in memory that holds a value which can change.

- Data Type: A classification that tells the compiler what kind of data the variable will hold (e.g., whole numbers, decimals, text).

- Literal: The actual, fixed value written in the code (e.g., in int age = 21;, 21 is an integer literal).

- Constant: A variable whose value cannot be changed after it is initialized. We use the const keyword for this.

## Mental Model

Visualize a variable as a box.

- Variable Name (Label)

- +-----------------+

- |      Value      |  <-- The data inside

- +-----------------+

For example, if we write `int apples = 5;`:

- apples

- +--------+

- |   5    |

- +--------+

If we later write `apples = 8;`, the old `5` is destroyed, and `8` is placed inside:

- apples

- +--------+

- |   8    |

- +--------+

## C++ Syntax

Here is how you declare and initialize variables in C++:

`data_type variable_name = initial_value;`

## First Example

Let's write a program that calculates the area of a rectangle.

```cpp
#include <iostream>
using namespace std;

int main() {
    // 1. Declare and initialize variables
    int length = 10;
    int width = 5;

    // 2. Process: Calculate the area
    int area = length * width;

    // 3. Output the result
    cout << "The area is: " << area << endl;

    return 0;
}


```
### Line-by-Line Explanation

- int length = 10;: Creates an integer box named length and immediately puts the value 10 inside it.

- int width = 5;: Creates an integer box named width and puts 5 inside it.

- int area = length * width;: Creates a new integer box named area. The computer looks inside the length box (10) and the width box (5), multiplies them (10 * 5 = 50), and puts the result (50) into the area box.

- cout << ...: Prints the text and the value currently inside the area box.

## Step-by-Step Execution

- The program starts at main().

- It creates length and stores 10.

- It creates width and stores 5.

- It evaluates length * width (which is 10 * 5).

- It creates area and stores the result 50.

- It prints "The area is: 50".

- It returns 0 and ends.

## Dry Run

Let's trace a program that updates a variable. This is a fundamental pattern in programming called accumulation or updating.

```cpp
#include <iostream>
using namespace std;

int main() {
    int score = 0;
    cout << "Initial score: " << score << endl;

    score = score + 10;
    cout << "After bonus: " << score << endl;

    score = score * 2;
    cout << "After multiplier: " << score << endl;

    return 0;
}

```

Trace Table:

| Line of Code | Variable: score | Action / Explanation |
| --- | --- | --- |
| int score = 0; | 0 | Box created, initialized to 0. |
| cout << ... | 0 | Prints "Initial score: 0". |
| score = score + 10; | 10 | Look at score (0), add 10. Result is 10. Put 10 back in score. |
| cout << ... | 10 | Prints "After bonus: 10". |
| score = score * 2; | 20 | Look at score (10), multiply by 2. Result is 20. Put 20 back in score. |
| cout << ... | 20 | Prints "After multiplier: 20". |

Notice how `score = score + 10` is not a mathematical equation (which would be impossible, as a number cannot equal itself plus 10). It is an instruction: "Take the current value of score, add 10, and save it back into score."

## More Examples: Data Types and Operators

C++ has several fundamental data types. You must choose the right "box" for the right "item".

| Data Type | Keyword | What it holds | Example |
| --- | --- | --- | --- |
| Integer | int | Whole numbers (positive, negative, zero) | int age = 25; |
| Decimal | double | Numbers with fractional parts (high precision) | double price = 19.99; |
| Character | char | A single letter, digit, or symbol | char grade = 'A'; (Must use single quotes!) |
| Boolean | bool | Logical truth values | bool isRaining = true; (No quotes) |
| Text | string | A sequence of characters (words/sentences) | string name = "Alice"; (Requires #include <string>) |

### Arithmetic Operators

| Operator | Name | Example | Result |
| --- | --- | --- | --- |
| + | Addition | 5 + 3 | 8 |
| - | Subtraction | 5 - 3 | 2 |
| * | Multiplication | 5 * 3 | 15 |
| / | Division | 7 / 2 | 3 (See warning below!) |
| % | Modulo (Remainder) | 7 % 2 | 1 |

### ⚠️ The Danger of Integer Division

If you divide two `int` values, C++ drops the decimal part entirely. It does not round; it truncates (chops off).

- int result = 7 / 2;

- // Math says 3.5. C++ says 3.

If you want the decimal answer, at least one of the numbers must be a `double`:

`double result = 7.0 / 2; // Result is 3.5`

### The Power of Modulo (%)

The modulo operator gives the remainder of integer division. This is incredibly useful in logic building.

- 10 % 3 is 1 (because 10 / 3 = 3 remainder 1).

- 10 % 2 is 0 (because 10 is perfectly divisible by 2).

Hint: Modulo is the standard way to check if a number is even or odd.

### Increment and Decrement

Shorthand for adding or subtracting 1:

- int count = 5;

- count++;  // Same as count = count + 1; (count is now 6)

- count--;  // Same as count = count - 1; (count is now 5)

## Common Beginner Mistakes

- Using an uninitialized variable:

- Mistake: int x; cout << x;

- Why: The box was created, but nothing was put inside. It contains "garbage" data (whatever random 0s and 1s were left in memory). This causes unpredictable behavior.

- Fix: Always initialize variables: int x = 0;

- Confusing = (assignment) with == (equality check):

- Mistake: if (x = 5)

- Why: This assigns 5 to x, it doesn't check if x is 5. (We will cover if statements in Chapter 4, but this is a classic future bug).

- Using single quotes for strings:

- Mistake: string name = 'John';

- Why: Single quotes ' ' are strictly for a single char. Double quotes " " are for string.

- Forgetting #include <string>:

- Why: Unlike int or double, string is not a built-in primitive type; it's part of a library. You must include it at the top of your file.

## Edge Cases

- Division by Zero: int x = 5 / 0; This will cause a Runtime Error (the program will crash). The computer cannot divide by zero. You must ensure the denominator is never zero.

- Overflow: Every data type has a maximum limit. A standard int can hold up to roughly 2 billion. If you try to store 3 billion in an int, it will "overflow" and wrap around to a negative number. (For now, just be aware that boxes have size limits).

## Guided Practice

Problem: Write a program that calculates the final price of an item after a 15% discount. Inputs: `original_price` (e.g., 100.0) Output: `final_price`

Hint: 15% is 0.15 in decimal. The discount amount is `original_price * 0.15`.

<details>

<summary>Click to see the solution</summary>

```cpp
#include <iostream>
using namespace std;

int main() {
    double original_price = 100.0;
    double discount_amount = original_price * 0.15;
    double final_price = original_price - discount_amount;

    cout << "Final price: $" << final_price << endl;
    return 0;
}


```

</details>

## Independent Practice

Problem: Write a C++ program that converts a temperature from Celsius to Fahrenheit. Formula: `Fahrenheit = (Celsius * 9.0 / 5.0) + 32` Task: Declare a `double` variable for Celsius, initialize it to `25.0`, calculate the Fahrenheit equivalent, and print both values clearly.

## Challenge Problems

Problem: You are given a 3-digit number, for example, `452`. Using only the `/` (division) and `%` (modulo) operators, write a program that extracts and prints:

- The last digit (should be 2).

- The remaining first two digits (should be 45).

Hint: Think about what happens when you divide an integer by 10, and what happens when you modulo an integer by 10.

<details>

<summary>Click to see Hint 1</summary>

What is the remainder when ANY number is divided by 10? (e.g., 452 % 10)


</details>

<details>

<summary>Click to see Hint 2</summary>

What happens to the decimal part when you divide an integer by 10? (e.g., 452 / 10)


</details>

<details>

<summary>Click to see the solution</summary>

`#include <iostream>`

`using namespace std;`

`int main() {`
`    int number = 452;`
`    `
`    int last_digit = number % 10;      // 452 % 10 = 2`
`    int remaining = number / 10;       // 452 / 10 = 45`
`    `
`    cout << "Last digit: " << last_digit << endl;`
`    cout << "Remaining: " << remaining << endl;`
`    `
`    return 0;`
`}`

This logic (using `% 10` to get the last digit and `/ 10` to remove it) is the foundational algorithm for reversing numbers or summing digits, which you will use constantly in DSA.


</details>

## Debugging Practice

The following program is supposed to calculate the average of two numbers, but it has a logical flaw. Find it and fix it.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a = 7;
    int b = 2;
    int average = a + b / 2;
    cout << "Average: " << average << endl;
    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


The Bug: Operator precedence and integer division. The code calculates `b / 2` first (2 / 2 = 1), then adds `a` (7 + 1 = 8). The output is 8, but the true average of 7 and 2 is 4.5.

The Fix: Use parentheses to force addition first, and use `double` to prevent integer division truncation.

`double average = (a + b) / 2.0; `


</details>

## Predict the Output

What will this program print? Trace it mentally using a table.

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int y = 3;

    x = x % y;
    y = x * 2;
    x = x + y;

    cout << "x: " << x << ", y: " << y << endl;
    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


- x = 10, y = 3

- x = 10 % 3 -> x becomes 1. (y is still 3)

- y = 1 * 2 -> y becomes 2. (x is still 1)

- x = 1 + 2 -> x becomes 3.

Output: `x: 3, y: 2`


</details>

## Think Before You Code

Remember the "Swap Two Glasses" algorithm from Chapter 1? Now, translate that exact logic into C++ code. Task: Write a program with two integer variables, `a = 5` and `b = 10`. Use a third variable called `temp` to swap their values. Print the values before and after the swap to prove it worked.

## Self-Check

- What is the difference between declaring a variable and initializing it?

- Why does int x = 5 / 2; result in x being 2?

- What is the purpose of the % operator? Give an example.

- Why is string name = 'Bob'; incorrect in C++?

## Mastery Test

Task: Write a complete C++ program that acts as a simple "Digit Analyzer".

- Declare an integer variable number and initialize it to 374.

- Extract the last digit and store it in a variable last.

- Remove the last digit from number and store the remaining part in a variable remaining.

- Calculate the sum of last and remaining.

- Print all three values clearly: the last digit, the remaining number, and their sum.

## DSA Connection

In DSA, you will frequently need to extract digits from numbers, check divisibility, or keep a running total (like the `score = score + 10` example). The modulo (`%`) and division (`/`) operators are the backbone of algorithms that reverse numbers, check for palindromes, or convert numbers between different bases (like binary to decimal). Mastering these basic operations now will make those algorithms feel trivial later.

## Learning Objectives (recorded)

- In Chapter 2, you learned how to print text and receive input. But a program that just echoes what you type isn't very useful. To solve real problems, a program must remember information and change it.
- By the end of this chapter, you will understand:
- What a variable is and how to create one.
- The different types of data a computer can store (int, double, char, bool, string).
- The crucial difference between declaring, initializing, and assigning a variable.
- How to perform basic math using arithmetic operators (+, -, *, /, %).
- The tricky behavior of integer division and the power of the modulo operator (%).
- How to manually trace (dry run) variable changes on paper.

## Key Takeaways (recorded)

- Variables are named storage locations for data. You must declare their data type (int, double, char, bool, string) so the computer knows how much memory to allocate. The = operator assigns a value, it does not mean mathematical equality. Understanding how integer division truncates and how the modulo operator % finds remainders is critical for building numerical logic. Always initialize your variables, and trace your code on paper to ensure your logic updates values correctly.
- A variable is a labeled box in memory.
- Always initialize variables when you create them (e.g., int x = 0;).
- = is for assignment. The right side is evaluated and stored in the left side.
- Integer division (7 / 2) drops the decimal (result is 3). Use double for decimals.
- The modulo operator (%) gives the remainder and is essential for digit extraction and even/odd checks.
- char uses single quotes ('A'), string uses double quotes ("Hello").
- Before moving to Chapter 4, ensure you can:
- Declare and initialize variables of type int, double, char, and string.
- Explain the difference between = (assignment) and mathematical equality.

