---
lesson_id: LOGIC-BUILDING-CPP-CH03-L01
title: "Conditionals & Loops"
chapter_id: LOGIC-BUILDING-CPP-CH03
course_id: LOGIC-BUILDING-CPP
status: published
published: true
difficulty: "BEGINNER"
estimated_minutes: 50
order: 1
tags: "conditionals, loops, for, while, logic"
original_slug: "conditionals-and-loops"
---

**Summary.** Learn how programs make decisions and repeat tasks.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- Control the flow of a program using if, else, switch, and nested conditions.
- Write for, while, and do-while loops to automate repetitive tasks.
- Use break and continue to manipulate loop execution.
- Master the "Big Three" of state tracking: Counters, Accumulators, and Flags.
- Extract and manipulate individual digits of a number using math (% and /).
- Build menu-driven programs and print complex text patterns.
- Trace loops manually on paper to predict their exact behavior.

---

# Unit 3: Conditions, Loops & Core Logic Building

Welcome to the turning point. Units 1 and 2 gave you the mindset and the vocabulary. Unit 3 is where programming actually begins.

Without conditions and loops, a computer just reads code from top to bottom and stops. It’s a straight line. But the real world isn't a straight line; it’s full of choices, repetitions, and complex workflows. In this unit, we will give your programs the ability to make decisions and repeat work. More importantly, we will transition from just writing syntax to actually building logic.

## 1. Learning Objectives

By the end of this unit, you will be able to:
- Control the flow of a program using if, else, switch, and nested conditions.
- Write for, while, and do-while loops to automate repetitive tasks.
- Use break and continue to manipulate loop execution.
- Master the "Big Three" of state tracking: Counters, Accumulators, and Flags.
- Extract and manipulate individual digits of a number using math (% and /).
- Build menu-driven programs and print complex text patterns.
- Trace loops manually on paper to predict their exact behavior.

## 2. Why This Matters

If you skip this unit, you will never pass a technical interview.

Conditions and loops are the foundation of every single algorithm. When an interviewer asks you to "find the duplicate number in an array" or "check if a string is a palindrome," you will use loops to traverse the data and conditions to check for matches.

Furthermore, this unit introduces State Tracking. Beginners write code that just prints things. Professionals write code that tracks information as it changes over time. This unit will teach you how to think in steps and maintain state.

## 3. Concept Explanation

### Part 1: Conditions (Making Decisions)

Conditions allow your code to choose a path based on whether a statement is True or False.
- if (condition): "If this is true, do this."
- else: "If it was false, do this instead."
- else if (condition): "If the first was false, but this one is true, do this."
- switch (variable): A cleaner way to check one variable against many exact values (like a menu).

C++ Truthiness Rule: In C++, 0 is False. Anything that is not zero is True. (e.g., if (5) is true, if (-1) is true).

### Part 2: Loops (Repeating Work)

Loops allow you to execute a block of code multiple times without rewriting it.
- for loop: Use when you know exactly how many times you want to loop. (e.g., "Print this 10 times").
- while loop: Use when you want to loop until a condition becomes false. (e.g., "Keep asking for a password until it's correct").
- do-while loop: A while loop that guarantees the code runs at least once before checking the condition.

### Part 3: The "Big Three" of State Tracking

When you put a loop around some code, you need a way to remember things across iterations.
- Counter: A variable that increases by 1 each time. (e.g., count++). Used to count how many times something happened.
- Accumulator: A variable that accumulates a running total. (e.g., sum += value). Used to add things up.
- Flag: A boolean (true/false) variable that tracks if a specific event occurred. (e.g., bool isPrime = true;).

### Part 4: The Magic of Modulo (%) and Division (/)

To solve number-based logic problems, you must master these two operators on integers:
- n % 10: Gives you the last digit of a number. (e.g., 123 % 10 is 3).
- n / 10: Chops off the last digit of a number. (e.g., 123 / 10 is 12).
- Combining them allows you to peel a number apart digit by digit!

## 4. Mental Model
- Conditions are the Bouncer: Imagine a bouncer at a club. He looks at your ID (the condition). If age >= 18, he nods and lets you in (executes the block). If not, he blocks the door (else).
- Loops are the Assembly Line: Imagine a factory belt. A box (the loop variable) moves down the line. At each station, a robot arm does some work (the loop body). The belt keeps moving until the box reaches the end (the loop condition becomes false).
- State is the Clipboard: The worker on the assembly line holds a clipboard. Every time a box passes, they update the clipboard (Counter/Accumulator). When the shift ends, the clipboard holds the final summary.

## 5. Visual Intuition: Peeling a Number

Let's visualize how to extract the digits of the number 452 using our magic math operators.

```cpp
Number (n) = 452
Sum (accumulator) = 0

[Iteration 1]
n % 10 -> 452 % 10 = 2  (Extract last digit)
Sum = 0 + 2 = 2         (Add to accumulator)
n / 10 -> 452 / 10 = 45 (Chop off last digit)
Current n = 45

[Iteration 2]
n % 10 -> 45 % 10 = 5   (Extract last digit)
Sum = 2 + 5 = 7         (Add to accumulator)
n / 10 -> 45 / 10 = 4   (Chop off last digit)
Current n = 4

[Iteration 3]
n % 10 -> 4 % 10 = 4    (Extract last digit)
Sum = 7 + 4 = 11        (Add to accumulator)
n / 10 -> 4 / 10 = 0    (Chop off last digit)
Current n = 0

[Loop Ends because n == 0]
Final Sum = 11
```

This visual model is the key to solving 50% of beginner number problems (reversing numbers, checking palindromes, summing digits).

## 6. C++ Implementation

Let's build a Menu-Driven Number Analyzer. It uses a do-while loop for the menu, if-else for decisions, and a while loop with state tracking to analyze the number.

```cpp
#include <iostream>
using namespace std;

int main() {
    int choice;
    int number;

    // do-while ensures the menu prints at least once
    do {
        cout << "\n--- Number Analyzer ---" << endl;
        cout << "1. Check if Even/Odd" << endl;
        cout << "2. Sum of Digits" << endl;
        cout << "3. Exit" << endl;
        cout << "Enter your choice: ";
        cin >> choice;

        // Switch statement handles the menu routing
        switch (choice) {
            case 1:
                cout << "Enter a number: ";
                cin >> number;
                // Condition: Modulo 2 equals 0 means even
                if (number % 2 == 0) {
                    cout << number << " is Even." << endl;
                } else {
                    cout << number << " is Odd." << endl;
                }
                break; // Exits the switch block

            case 2:
                cout << "Enter a number: ";
                cin >> number;

                // Handle negative numbers for digit extraction
                if (number < 0) number = -number; 

                int temp = number; // Don't ruin the original number
                int sum = 0;       // ACCUMULATOR

                // While loop: runs as long as temp is not 0
                while (temp > 0) {
                    int lastDigit = temp % 10; // Extract
                    sum += lastDigit;          // Accumulate
                    temp /= 10;                // Chop
                }
                cout << "Sum of digits in " << number << " is " << sum << endl;
                break;

            case 3:
                cout << "Exiting program. Goodbye!" << endl;
                break;

            default:
                // Edge case handling for invalid menu choices
                cout << "Invalid choice! Please try again." << endl;
        }
    } while (choice != 3); // Loop continues until user chooses 3

    return 0;
}
```

## 7. Dry Run

Let's dry run the Sum of Digits logic for number = 104.

Step

```cpp
temp
temp > 0?
```

lastDigit (temp%10)

sum (sum+=lastDigit)

temp after /10

Init

104

-

-

0

-

1

104

Yes

4

0 + 4 = 4

10

2

10

Yes

0

4 + 0 = 4

1

3

1

Yes

1

4 + 1 = 5

0

4

0

No

-

-

-

Loop terminates. Final sum is 5. The logic is flawless.

## 8. Complexity Analysis

We are officially introducing algorithmic efficiency.
- Time Complexity: How many times does the loop run?
- In the digit sum problem, the loop runs once for every digit in the number. If the number is $N$, the number of digits is roughly $\log_{10}(N)$. So, the time complexity is $O(\log N)$.
- Beginner translation: "The time it takes depends on how many digits the number has, not how big the number is."
- Space Complexity: How many extra variables did we create? We created temp, sum, and lastDigit. This is a fixed amount of memory, regardless of how big the input number is. This is $O(1)$ (Constant Space).

## 9. Edge Cases

What breaks our logic?
- The Number Zero: If number = 0, temp > 0 is false immediately. The while loop never runs. sum remains 0. Is this correct? Yes, the sum of digits of 0 is 0. But if you were counting digits, a count of 0 would be wrong (it has 1 digit). You must handle 0 as a special edge case!
- Negative Numbers: -123 % 10 in C++ yields -3. This can mess up your math. Fix: Always convert to positive first: if (n < 0) n = -n; (as done in the code above).
- Infinite Loops: If you forget temp /= 10;, temp never changes, temp > 0 stays true forever, and your program freezes.

## 10. Common Mistakes
- The Infinite Loop: Forgetting to update the loop variable.int i = 0;
while (i < 5) {
    cout << i; 
    // Forgot i++; -> Infinite loop!
}
- Off-By-One Errors (OBOE): Using <= instead of <.
- Mistake: for (int i = 0; i <= 5; i++) runs 6 times (0,1,2,3,4,5). If you wanted 5 times, it should be i < 5.
- Modifying the for loop variable inside the loop:for (int i = 0; i < 10; i++) {
    i = 5; // Don't do this! It breaks the loop's internal counting.
}
- Using = instead of == in conditions:
- if (x = 5) assigns 5 to x, and evaluates to True.
- if (x == 5) checks if x is 5.

## 11. Pattern Recognition

How do you know which loop to use?
- "Do this exactly $N$ times" $\rightarrow$ Use a for loop. (e.g., Print numbers 1 to 100).
- "Keep doing this until something happens" $\rightarrow$ Use a while loop. (e.g., Read user input until they type 'q', or extract digits until the number is 0).
- "Do this, and then check if we should repeat" $\rightarrow$ Use a do-while loop. (e.g., Display a menu, get user choice, repeat until they choose 'Exit').
- "I need to keep a running total" $\rightarrow$ Initialize an Accumulator (sum = 0) outside the loop, and add to it inside.
- "I need to know if a specific thing happened at least once" $\rightarrow$ Initialize a Flag (bool found = false) outside, set it to true inside if the condition is met.

## 12. Practice Problems

Beginner
- FizzBuzz: Print numbers 1 to 50. For multiples of 3, print "Fizz". For multiples of 5, print "Buzz". For multiples of both, print "FizzBuzz".
- Factorial: Ask for a number $N$. Calculate $N!$ (e.g., $5! = 5 \times 4 \times 3 \times 2 \times 1$) using an accumulator.
- Count Digits: Write a program to count how many digits are in a given number.

Easy 4. Reverse a Number: Using the % 10 and / 10 logic, reverse a number mathematically. (e.g., 123 becomes 321). Hint: reversed = reversed * 10 + lastDigit. 5. Palindrome Number: Check if a number reads the same forwards and backwards (e.g., 121). Use your reverse logic! 6. Multiplication Table: Ask for a number and print its multiplication table up to 10 using a for loop.

Medium 7. Prime Checker: Ask for a number. Use a loop and a Flag to determine if it is prime (only divisible by 1 and itself). 8. Fibonacci Series: Print the first $N$ numbers of the Fibonacci sequence (0, 1, 1, 2, 3, 5...). Hint: You need to track the previous two states. 9. Armstrong Number: Check if a number is an Armstrong number (the sum of its digits cubed equals the number itself. e.g., $153 = 1^3 + 5^3 + 3^3$).

Hard 10. Pattern Printing: Write nested loops to print a right-angled triangle of stars: text * ** *** **** 11. GCD (Greatest Common Divisor): Find the largest number that divides both $A$ and $B$ perfectly without using an array. (Hint: Loop from the smaller number downwards, or use the Euclidean algorithm).

Challenge 12. Collatz Conjecture: Take any integer $n$. If it's even, divide by 2. If it's odd, multiply by 3 and add 1. Repeat until the number becomes 1. Print every step and count how many steps it took. (e.g., Start with 6: 6 $\rightarrow$ 3 $\rightarrow$ 10 $\rightarrow$ 5 $\rightarrow$ 16 $\rightarrow$ 8 $\rightarrow$ 4 $\rightarrow$ 2 $\rightarrow$ 1).

## 13. Interview Questions
- Classic: "Write a program to print FizzBuzz." (Interviewers use this to filter out people who can't write basic loops and conditions. Pay attention to the order of your if-else checks!)
- Conceptual: "What is the difference between while (x > 0) and do { ... } while (x > 0);? When would you strictly require the do-while?"
- Logic: "How would you reverse an integer without converting it to a string? What edge cases do you need to worry about?"
- Debugging: "Look at this loop: for(int i=1; i<=10; i++); { cout << i; }. Why isn't it printing anything, or why is it throwing an error? What did the semicolon at the end of the for statement do?" (Answer: It created an empty loop body).

## 14. Real-World Applications
- Pagination (Loops): When you scroll through Amazon products, the backend uses a loop to fetch 20 items at a time. The "Next Page" button is just a loop condition checking if there are more items to fetch.
- Authentication (Conditions & Flags): When you log in, the system checks if (password_hash == stored_hash). If you fail, a Counter increments. if (fail_count >= 3), a Flag is set: account_locked = true.
- Data Analytics (Accumulators): When Spotify calculates your "Total Minutes Listened" for the year, it runs a massive loop over every song you played, using an accumulator to add up the durations.

## 15. Unit Summary
- Conditions (if/else/switch) dictate which path the code takes.
- Loops (for/while/do-while) automate repetitive tasks.
- State Tracking is crucial: Use Counters to count, Accumulators to sum, and Flags to track boolean states.
- Modulo (% 10) extracts the last digit; Division (/ 10) removes the last digit. This is the key to number manipulation.
- Always initialize your accumulators and flags outside the loop.
- Beware of infinite loops, off-by-one errors, and integer division traps.

## 16. Memory Tricks
- For vs While: For = Finite (you know the exact number). While = Waiting (waiting for a condition to change).
- The Modulo Trick: % 10 is "Peel", / 10 is "Chop". (Peel the last digit, chop it off).
- Accumulator Placement: Always initialize sum = 0 before the loop. If you put it inside, it resets to 0 on every iteration!
- Switch Fallthrough: Don't forget the break; in your switch cases, or it will execute the next case automatically!

## 17. YouTube Lesson Mapping

Playlist Title: Mastering Control Flow: Loops, Conditions & Logic
- Video 1: "If/Else & Switch: Teaching the Computer to Make Decisions"
- Video 2: "The 3 Types of Loops in C++ (And Exactly When to Use Each)"
- Video 3: "State Tracking: Counters, Accumulators, and Flags Explained"
- Coding Session: "Live Coding: Building a Menu-Driven ATM in C++"
- Problem Solving Session: "The Magic of Modulo: Reversing Numbers & Checking Palindromes"
- Short-Form Ideas: "The Infinite Loop Trap!", "Why FizzBuzz Fails You", "How to Peel a Number Digit by Digit".
- Homework: Implement the Collatz Conjecture (Challenge Problem) and trace it on paper for the number 27.

## 18. Website Tutorial Mapping
- Primary Page: /learn/cpp-logic/unit-03-control-flow/introduction
- Sub-Tutorials:
- /learn/cpp-logic/unit-03-control-flow/conditions-and-switch
- /learn/cpp-logic/unit-03-control-flow/loops-demystified
- /learn/cpp-logic/unit-03-control-flow/state-tracking-patterns
- /learn/cpp-logic/unit-03-control-flow/number-math-modulo
- Interactive Elements:
- "Loop Visualizer": An interactive tool where users write a for or while loop and watch a visual "assembly line" execute it step-by-step, highlighting the variables.
- "Pattern Printer": A tool where users input a number $N$, and the site visually shows how nested loops map to the rows and columns of a star pattern.
- Navigation:
- Previous: Unit 2 - C++ Foundations
- Next: Unit 4 - Functions, Scope & Modular Thinking

End of Unit 3.

*You now have the power of control flow. But as your programs get longer, they will become messy. In the next unit, we will learn how to organize our code into reusable, clean blocks. To continue to UNIT 4 — Functions, Scope, References & Modular Thinking, please reply with "Next".*

## Learning Objectives (recorded)

- Control the flow of a program using if, else, switch, and nested conditions.
- Write for, while, and do-while loops to automate repetitive tasks.
- Use break and continue to manipulate loop execution.
- Master the "Big Three" of state tracking: Counters, Accumulators, and Flags.
- Extract and manipulate individual digits of a number using math (% and /).
- Build menu-driven programs and print complex text patterns.
- Trace loops manually on paper to predict their exact behavior.

## Key Takeaways (recorded)

- Conditions (if/else/switch) dictate which path the code takes.
- Loops (for/while/do-while) automate repetitive tasks.
- State Tracking is crucial: Use Counters to count, Accumulators to sum, and Flags to track boolean states.
- Modulo (% 10) extracts the last digit; Division (/ 10) removes the last digit. This is the key to number manipulation.
- Always initialize your accumulators and flags outside the loop.
- Beware of infinite loops, off-by-one errors, and integer division traps.

