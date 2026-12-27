---
lesson_id: CPP-FOR-DSA-CH01-L06
title: "Chapter 6 — Number Logic and Mathematical Problem Solving"
chapter_id: CPP-FOR-DSA-CH01
course_id: CPP-FOR-DSA
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 6
tags: "cpp,dsa,logic-building,programming"
original_slug: "chapter-6-number-logic-and-mathematical-problem-solving"
---

**Summary.** You might wonder, "When will I ever need to reverse a number or find the GCD in real life?" In Data Structures and Algorithms, number manipulation is the foundation for many advanced concepts.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- In Chapter 5, you learned how to make the computer repeat actions using loops. Now, we will apply that power to manipulate numbers at the digit level.
- By the end of this chapter, you will understand:
- How to mathematically extract and remove digits from a number.
- How to reverse a number and check if it is a Palindrome.
- How to find the factors of a number and check for Prime numbers.
- How to calculate the Greatest Common Divisor (GCD) and Least Common Multiple (LCM).
- How to translate mathematical rules into logical code.

---

# Chapter 6 — Number Logic and Mathematical Problem Solving

## Why This Matters for DSA

You might wonder, "When will I ever need to reverse a number or find the GCD in real life?" In Data Structures and Algorithms, number manipulation is the foundation for many advanced concepts.

- Hashing: Creating unique keys from data often relies on modulo arithmetic (%).

- Bitwise Operations: Extracting bits from a number uses the exact same "peeling" logic as extracting base-10 digits.

- Cryptography & Competitive Programming: Prime numbers and GCDs are the backbone of algorithms like RSA encryption and Euclidean algorithms. Mastering these basic number puzzles trains your brain to see the hidden mathematical patterns inside data.

## Prerequisite

Chapters 3, 4, and 5. You must be completely comfortable with the modulo operator (`%`), integer division (`/`), `if-else` conditions, and `while`/`for` loops.

## Start With Intuition

When a human looks at the number `456`, they instantly see three separate digits: 4, 5, and 6.

But a computer does not "see" digits. To the computer, `456` is just a single mathematical value. It doesn't know what the "middle" digit is. If you want the computer to process the digits one by one, you have to mathematically "peel" them off, just like peeling layers off an onion.

How do we get the last digit of 456? We divide it by 10 and look at the remainder. (456 % 10 = 6). How do we get rid of the 6 so we can look at the 5? We divide it by 10 and drop the decimal. (456 / 10 = 45).

This simple "peel and drop" cycle is the secret to almost all digit-based programming problems.

## Core Concept

### The Two Golden Rules of Digit Extraction

- To get the last digit: Use modulo 10 (number % 10).

- To remove the last digit: Use integer division by 10 (number = number / 10).

### Number Properties

- Factor / Divisor: A number that divides another number perfectly (leaves 0 remainder). E.g., 3 is a factor of 12.

- Prime Number: A number greater than 1 that has exactly two factors: 1 and itself (e.g., 2, 3, 5, 7, 11). Note: 1 is NOT a prime number.

- Palindrome: A number (or word) that reads the same forwards and backwards (e.g., 121, 1331).

- GCD (Greatest Common Divisor): The largest number that divides two given numbers perfectly. E.g., GCD of 12 and 18 is 6.

- LCM (Least Common Multiple): The smallest number that is a multiple of two given numbers. E.g., LCM of 4 and 6 is 12.

## Important Terminology

- Accumulator: A variable used to build a result step-by-step inside a loop (like building a reversed number digit by digit).

- Temporary Variable (temp): A copy of a variable used when you need to process the original value but also need to keep the original value safe for later.

- Flag Variable: A boolean variable (usually named isPrime or found) used to keep track of whether a specific condition was met during a loop.

## Mental Model

Imagine an Assembly Line for reversing a number (e.g., `456` -> `654`).

- You have the original number 456 on a conveyor belt.

- You have an empty box called reversed_number (starts at 0).

- Step A: Chop off the last digit (6).

- Step B: Shift the current contents of reversed_number to the left (multiply by 10) to make room, and drop the 6 in. (0 * 10 + 6 = 6).

- Step C: Move the original number down the belt (divide by 10, now it's 45).

- Repeat until the conveyor belt is empty (original number becomes 0).

## C++ Syntax & First Example

Let's write the code to Reverse a Number. We will use a `while` loop because we don't know exactly how many digits the user will enter; we just loop until the number becomes 0.

### Problem: Reverse a given integer.

Input: `456` Output: `654`

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 456;
    int rev = 0; // Accumulator for the reversed number

    while (n > 0) {
        int last_digit = n % 10;      // 1. Peel the last digit
        rev = (rev * 10) + last_digit; // 2. Add it to our reversed number
        n = n / 10;                    // 3. Drop the last digit from n
    }

    cout << "Reversed number is: " << rev << endl;
    return 0;
}


```
## Step-by-Step Execution

- n is 456. rev is 0.

- Check while (456 > 0) -> True.

- last_digit = 456 % 10 = 6.

- rev = (0 * 10) + 6 = 6.

- n = 456 / 10 = 45.

- Check while (45 > 0) -> True.

- last_digit = 45 % 10 = 5.

- rev = (6 * 10) + 5 = 65.

- n = 45 / 10 = 4. ... (repeats until n becomes 0).

## Dry Run

Let's dry run the reverse logic with the number `102`.

| Iteration | n (Start) | n > 0? | last_digit (n % 10) | rev Calculation (rev * 10 + digit) | n (End n / 10) |
| --- | --- | --- | --- | --- | --- |
| 1 | 102 | Yes | 2 | 0 * 10 + 2 = 2 | 10 |
| 2 | 10 | Yes | 0 | 2 * 10 + 0 = 20 | 1 |
| 3 | 1 | Yes | 1 | 20 * 10 + 1 = 201 | 0 |
| 4 | 0 | No | - | Loop Ends | - |

Final Output: `201`. Notice how the `0` in the middle of `102` was perfectly preserved because we multiplied by 10!

## More Examples

### Example 1: Checking for a Prime Number

A prime number is only divisible by 1 and itself. We can use a `for` loop to check every number from 2 up to `N-1`. If we find any number that divides `N` perfectly, it's not prime.

```cpp
int n = 17;
bool isPrime = true; // Flag variable

if (n <= 1) {
    isPrime = false; // 1 and negative numbers are not prime
} else {
    for (int i = 2; i < n; i++) {
        if (n % i == 0) {
            isPrime = false; // We found a factor!
            break; // Stop checking, we already know it's not prime
        }
    }
}

if (isPrime) {
    cout << n << " is Prime." << endl;
} else {
    cout << n << " is NOT Prime." << endl;
}


```
### Example 2: Finding the Greatest Common Divisor (GCD)

The simplest way to find the GCD of two numbers (e.g., 12 and 18) is to check every number starting from the smaller of the two, down to 1. The first number that divides both perfectly is the GCD.

```cpp
int a = 12;
int b = 18;
int gcd = 1;

// Start from the smaller number and go down to 1
int start = (a < b) ? a : b; // Ternary operator: if a<b, use a, else use b

for (int i = start; i >= 1; i--) {
    if (a % i == 0 && b % i == 0) {
        gcd = i;
        break; // Found the greatest one, stop looping
    }
}
cout << "GCD is: " << gcd << endl;


```
## Common Beginner Mistakes

- Destroying the Original Number:

- Mistake: You reverse a number using while(n > 0) { ... n = n/10; }. Later in the code, you try to print the original number, but it prints 0.

- Why: The loop destroyed n by dividing it down to 0.

- Fix: Always use a temporary variable: int temp = n; and run the loop on temp.

- Forgetting that 1 is NOT Prime:

- Mistake: Writing a loop from i = 2 to n-1. If n = 1, the loop doesn't run, and the isPrime flag stays true.

- Fix: Always add an explicit check at the top: if (n <= 1) isPrime = false;

- Inefficient Prime Checking:

- Mistake: Looping all the way up to n-1 for a massive number like 1,000,000.

- Optimization: You only need to check up to n / 2, or even better, up to the square root of n (i * i <= n). If a number has a factor larger than its square root, it must also have a factor smaller than its square root.

## Edge Cases

- Reversing a number ending in 0: If input is 120, the reversed mathematical value is 21 (not 021, because computers don't store leading zeros in integers).

- Negative Numbers: The logic while(n > 0) fails for negative numbers. To handle them, convert to positive first: if (n < 0) n = -n; or use while (n != 0).

- GCD of 0: The GCD of 0 and 5 is 5. Mathematical edge cases like this require specific if checks.

## Guided Practice

Problem: Write a program to calculate the Sum of Digits of a number until the sum becomes a single digit. (e.g., Input: `987` -> 9+8+7 = 24 -> 2+4 = 6. Output: `6`).

Hint: You will need an inner loop to sum the digits, and an outer loop to repeat the process if the sum is greater than 9.

<details>

<summary>Click to see Hint 1</summary>

```cpp
Use a `while` loop that continues as long as `n > 9`. Inside this loop, calculate the sum of digits using a standard `while(n > 0)` loop. Once the inner loop finishes, assign the `sum` back to `n` and reset `sum` to 0. Click to see the solution #include <iostream>
using namespace std;

int main() {
    int n = 987;

    while (n > 9) {
        int sum = 0;
        int temp = n;

        // Inner loop to sum the digits
        while (temp > 0) {
            sum = sum + (temp % 10);
            temp = temp / 10;
        }

        // Update n to be the new sum for the next outer iteration
        n = sum;
    }

    cout << "Single digit sum is: " << n << endl;
    return 0;
}


```

</details>

## Independent Practice

Problem: Write a C++ program to check if a given number is a Palindrome.

- A number is a palindrome if it reads the same forwards and backwards (e.g., 1221).

- Declare int original = 1221;.

- Use a temp variable to reverse the number.

- Compare the reversed number with the original number and print "Palindrome" or "Not a Palindrome".

## Challenge Problems

Problem 1: Armstrong Number An Armstrong number (for 3 digits) is a number where the sum of the cubes of its digits equals the number itself. Example: `153` -> $(1^3) + (5^3) + (3^3)$ -> $1 + 125 + 27 = 153$. Write a program to check if `371` is an Armstrong number.

Problem 2: LCM (Least Common Multiple) The formula connecting GCD and LCM is: `LCM(a, b) = (a * b) / GCD(a, b)`. Write a program that first calculates the GCD of `15` and `20`, and then uses the formula to calculate and print their LCM.

## Debugging Practice

The following program is supposed to count how many factors a number has. But it has a logical bug. Find it and fix it.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 10;
    int count = 0;

    for (int i = 0; i <= n; i++) {
        if (n % i == 0) {
            count++;
        }
    }

    cout << "Total factors: " << count << endl;
    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


The Bug: The loop starts at `i = 0`. Why it crashes: In the very first iteration, it tries to evaluate `10 % 0`. Division (and modulo) by zero causes a Runtime Error (the program will crash instantly). The Fix: Factors start from 1. Change the loop initialization to `int i = 1`.

`for (int i = 1; i <= n; i++) { ... }`


</details>

## Predict the Output

What will this program print? Trace it mentally.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 5;
    int result = 1;

    for (int i = 1; i <= n; i++) {
        if (i % 2 != 0) {
            result = result * i;
        }
    }

    cout << result << endl;
    return 0;
}
```
<details>

<summary>Click to see the solution</summary>


- i=1: 1 % 2 != 0 (True). result = 1 * 1 = 1.

- i=2: 2 % 2 != 0 (False). Skipped.

- i=3: 3 % 2 != 0 (True). result = 1 * 3 = 3.

- i=4: False. Skipped.

- i=5: 5 % 2 != 0 (True). result = 3 * 5 = 15.

Output: `15` (It calculates the product of all odd numbers up to `n`).


</details>

## Think Before You Code

Problem: You need to write a program that prints all Prime numbers between 1 and 50. Task: Before writing C++ code, write the Algorithm in plain English. Hint: You will need a nested loop. The outer loop picks the number to check (2 to 50). The inner loop checks if that specific number is prime.

## Self-Check

- Why do we multiply the rev accumulator by 10 before adding the new digit?

- What happens if you run while (n > 0) on a negative number like -123?

- Why does checking for factors up to N/2 or the square root of N make a prime-checking algorithm faster?

- What is the mathematical relationship between GCD and LCM?

## Mastery Test

Task: Write a complete C++ program that acts as a "Number Analyzer".

- Declare int number = 28;.

- Check if it is a Perfect Number. (A perfect number is a positive integer that is equal to the sum of its proper positive divisors, excluding itself. E.g., divisors of 28 are 1, 2, 4, 7, 14. Sum = 28).

- Print whether the number is Perfect or Not Perfect.

(Ensure your loop only checks divisors up to `number - 1` or `number / 2`).

## DSA Connection

The logic you learned here is directly applicable to Hash Functions. When you insert data into a Hash Map (a crucial DSA topic), the system often uses modulo arithmetic (`key % array_size`) to figure out where to store the data in memory. Furthermore, optimizing the prime-checking loop from $O(N)$ to $O(\sqrt{N})$ is your very first taste of Time Complexity Optimization, which is the core focus of Chapter 16.

## Learning Objectives (recorded)

- In Chapter 5, you learned how to make the computer repeat actions using loops. Now, we will apply that power to manipulate numbers at the digit level.
- By the end of this chapter, you will understand:
- How to mathematically extract and remove digits from a number.
- How to reverse a number and check if it is a Palindrome.
- How to find the factors of a number and check for Prime numbers.
- How to calculate the Greatest Common Divisor (GCD) and Least Common Multiple (LCM).
- How to translate mathematical rules into logical code.

## Key Takeaways (recorded)

- Number logic bridges the gap between basic syntax and actual problem-solving. By mastering the "peel and drop" technique using % 10 and / 10, you can extract, sum, and reverse digits. By using loops to check for divisibility, you can identify mathematical properties like primes and factors. Always remember to protect your original variables using temp copies, and be vigilant about edge cases like 0, 1, and negative numbers.
- N % 10 extracts the last digit; N / 10 removes it.
- Always use a temp variable if you need to process a number but keep the original intact.
- 1 is NOT a prime number. Always handle N <= 1 explicitly.
- Use flag variables (like bool isPrime = true;) to track states across loop iterations.
- The break statement is crucial for stopping loops early once a condition (like finding a factor) is met, saving processing time.
- Before moving to Chapter 7, ensure you can:
- Write a loop to extract and remove digits from an integer.
- Reverse a number mathematically without converting it to a string.
- Write a prime-checking algorithm using a flag variable and a break statement.

