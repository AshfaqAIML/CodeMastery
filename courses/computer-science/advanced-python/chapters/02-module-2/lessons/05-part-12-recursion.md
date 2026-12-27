---
lesson_id: ADVANCED-PYTHON-CH02-L05
title: "Part 12: RECURSION"
chapter_id: ADVANCED-PYTHON-CH02
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 5
original_slug: "part-12-recursion"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

**Recursion** means:

> A function calls itself to solve a smaller version of the same problem.

In simple English:

> A recursive function repeats its own logic by calling itself.

Example idea:

```text
To solve problem:
    solve a smaller version of the same problem
    keep going until the problem becomes very simple
```

That “very simple” stopping point is called the **base case**.

---

# 2. Why Recursion Exists

Some problems are naturally repetitive.

You can solve them with loops:

```python
while
for
```

But some problems are easier to think about recursively.

Examples:

```text
countdown
factorial
sum of a list
searching through folders
processing trees
divide and conquer algorithms
```

Recursion is not always the best tool.

But it is an important programming concept.

---

# 3. Real-World Analogy

Imagine you are standing in a long line of people.

You want to know how many people are in front of you.

You ask the person in front:

> How many people are in front of you?

That person asks the next person.

This continues until someone reaches the front of the line.

The front person says:

> There are zero people in front of me.

Then the answers come back:

```text
0
1
2
3
...
```

This is similar to recursion.

```text
Ask the same question
Move to a smaller case
Reach a stopping point
Return answers back
```

---

# 4. Another Real-World Analogy

Think of Russian nesting dolls.

```text
Big doll
 ├── smaller doll
      ├── even smaller doll
           ├── tiny doll
                ├── smallest doll
```

You keep opening dolls until you reach the smallest one.

The smallest doll is the base case.

---

# 5. The Two Required Parts of Recursion

Every useful recursive function needs:

```text
1. Base case
2. Recursive case
```

---

## Base Case

The condition where the function stops calling itself.

Example:

```python
if n == 0:
    print("Go!")
```

Without a base case, recursion never ends.

---

## Recursive Case

The part where the function calls itself with a smaller or simpler problem.

Example:

```python
countdown(n - 1)
```

Each call should move closer to the base case.

---

# 6. Smallest Example: Countdown

```python
def countdown(n):
    if n == 0:
        print("Go!")
    else:
        print(n)
        countdown(n - 1)

countdown(3)
```

Output:

```text
3
2
1
Go!
```

---

# 7. Line-by-Line Explanation

## Function Definition

```python
def countdown(n):
```

This function receives a number `n`.

---

## Base Case

```python
    if n == 0:
        print("Go!")
```

If `n` is zero, stop recursing.

This is the stopping condition.

---

## Recursive Case

```python
    else:
        print(n)
        countdown(n - 1)
```

Otherwise:

```text
print the current number
call countdown again with n - 1
```

The problem becomes smaller.

---

# 8. Execution Flow of Countdown

Call:

```python
countdown(3)
```

Step-by-step:

```text
countdown(3)
    n is 3
    not zero
    print 3
    call countdown(2)

countdown(2)
    n is 2
    not zero
    print 2
    call countdown(1)

countdown(1)
    n is 1
    not zero
    print 1
    call countdown(0)

countdown(0)
    n is 0
    base case
    print Go!
    stop
```

---

# 9. Visual Call Stack for Countdown

```text
countdown(3)
    ↓
countdown(2)
    ↓
countdown(1)
    ↓
countdown(0)
    ↓
base case reached
    ↓
calls finish in reverse order
```

More visual:

```text
[ countdown(3) ]
[ countdown(2) ]
[ countdown(1) ]
[ countdown(0) ]
```

Then Python starts returning:

```text
[ countdown(3) ]
[ countdown(2) ]
[ countdown(1) ]

[ countdown(3) ]
[ countdown(2) ]

[ countdown(3) ]

[ Main Program ]
```

---

# 10. Why the Base Case Is Critical

What happens if there is no base case?

```python
def countdown(n):
    print(n)
    countdown(n - 1)

countdown(3)
```

This keeps calling itself forever.

Eventually Python stops it with:

```text
RecursionError: maximum recursion depth exceeded
```

Why?

Because every function call uses memory.

If recursion never stops, memory runs out.

---

# 11. The Call Stack and Recursion

You learned in Part 6 that Python uses a call stack.

Recursion uses the call stack heavily.

Each recursive call adds a new stack frame.

Example:

```text
countdown(3)
countdown(2)
countdown(1)
countdown(0)
```

Each call waits for the next call to finish.

When the base case finishes, the stack unwinds.

---

# 12. Recursive Function Template

A simple recursive function often looks like this:

```python
def recursive_function(problem):
    if base_case:
        return simple_answer

    return recursive_function(smaller_problem)
```

This is the heart of recursion.

---

# 13. Example: Sum of Numbers from 1 to n

We want:

```text
sum_numbers(5) = 1 + 2 + 3 + 4 + 5 = 15
```

Recursive idea:

```text
sum of n numbers = n + sum of numbers before n
```

Code:

```python
def sum_numbers(n):
    if n == 0:
        return 0

    return n + sum_numbers(n - 1)

print(sum_numbers(5))
```

Output:

```text
15
```

---

# 14. Line-by-Line Explanation

## Base Case

```python
if n == 0:
    return 0
```

The sum of numbers from 1 to 0 is zero.

This stops the recursion.

---

## Recursive Case

```python
return n + sum_numbers(n - 1)
```

This says:

```text
Take n.
Add it to the sum of all numbers before n.
```

---

# 15. Execution Flow of `sum_numbers(5)`

```text
sum_numbers(5)
    returns 5 + sum_numbers(4)

sum_numbers(4)
    returns 4 + sum_numbers(3)

sum_numbers(3)
    returns 3 + sum_numbers(2)

sum_numbers(2)
    returns 2 + sum_numbers(1)

sum_numbers(1)
    returns 1 + sum_numbers(0)

sum_numbers(0)
    returns 0
```

Now the answers come back:

```text
sum_numbers(1) = 1 + 0 = 1
sum_numbers(2) = 2 + 1 = 3
sum_numbers(3) = 3 + 3 = 6
sum_numbers(4) = 4 + 6 = 10
sum_numbers(5) = 5 + 10 = 15
```

---

# 16. Visual Diagram

```text
sum_numbers(5)
    ↓
5 + sum_numbers(4)
    ↓
5 + 4 + sum_numbers(3)
    ↓
5 + 4 + 3 + sum_numbers(2)
    ↓
5 + 4 + 3 + 2 + sum_numbers(1)
    ↓
5 + 4 + 3 + 2 + 1 + sum_numbers(0)
    ↓
5 + 4 + 3 + 2 + 1 + 0
    ↓
15
```

---

# 17. Example: Factorial

Mathematically:

```text
factorial(5) = 5 * 4 * 3 * 2 * 1 = 120
```

Also:

```text
factorial(n) = n * factorial(n - 1)
```

Base case:

```text
factorial(1) = 1
factorial(0) = 1
```

Code:

```python
def factorial(n):
    if n <= 1:
        return 1

    return n * factorial(n - 1)

print(factorial(5))
```

Output:

```text
120
```

---

# 18. Line-by-Line Explanation

## Base Case

```python
if n <= 1:
    return 1
```

If `n` is 0 or 1, the answer is 1.

This stops recursion.

---

## Recursive Case

```python
return n * factorial(n - 1)
```

Multiply `n` by the factorial of the smaller number.

---

# 19. Execution Flow of `factorial(5)`

```text
factorial(5)
    returns 5 * factorial(4)

factorial(4)
    returns 4 * factorial(3)

factorial(3)
    returns 3 * factorial(2)

factorial(2)
    returns 2 * factorial(1)

factorial(1)
    returns 1
```

Now answers return:

```text
factorial(2) = 2 * 1 = 2
factorial(3) = 3 * 2 = 6
factorial(4) = 4 * 6 = 24
factorial(5) = 5 * 24 = 120
```

---

# 20. Visual Stack for Factorial

```text
factorial(5)
    ↓
factorial(4)
    ↓
factorial(3)
    ↓
factorial(2)
    ↓
factorial(1)
    ↓
base case
    ↓
returns back up the stack
```

---

# 21. Recursion vs Loop for Factorial

You can also write factorial with a loop:

```python
def factorial(n):
    total = 1

    for number in range(1, n + 1):
        total = total * number

    return total

print(factorial(5))
```

Output:

```text
120
```

Both versions work.

The recursive version is closer to the mathematical definition.

The loop version is often more efficient in Python.

---

# 22. Example: Recursive List Sum

Suppose we have:

```python
numbers = [10, 20, 30]
```

We want:

```text
10 + 20 + 30 = 60
```

Recursive idea:

```text
sum of list = first item + sum of the rest of the list
```

Code:

```python
def sum_list(numbers):
    if len(numbers) == 0:
        return 0

    return numbers[0] + sum_list(numbers[1:])

print(sum_list([10, 20, 30]))
```

Output:

```text
60
```

---

# 23. Explanation

## Base Case

```python
if len(numbers) == 0:
    return 0
```

The sum of an empty list is zero.

---

## Recursive Case

```python
return numbers[0] + sum_list(numbers[1:])
```

Take the first item.

Add it to the sum of the remaining list.

---

# 24. What Does `numbers[1:]` Mean?

If:

```python
numbers = [10, 20, 30]
```

Then:

```python
numbers[1:]
```

means:

```python
[20, 30]
```

It removes the first item.

So each recursive call works on a smaller list.

---

# 25. Execution Flow of Recursive List Sum

```text
sum_list([10, 20, 30])
    returns 10 + sum_list([20, 30])

sum_list([20, 30])
    returns 20 + sum_list([30])

sum_list([30])
    returns 30 + sum_list([])

sum_list([])
    returns 0
```

Now answers return:

```text
30 + 0 = 30
20 + 30 = 50
10 + 50 = 60
```

---

# 26. Example: Count Items in a List

```python
def count_items(items):
    if len(items) == 0:
        return 0

    return 1 + count_items(items[1:])

print(count_items(["apple", "banana", "mango"]))
```

Output:

```text
3
```

Explanation:

```text
count first item as 1
then count the rest
```

---

# 27. Example: Reverse a String

```python
def reverse(text):
    if len(text) <= 1:
        return text

    return reverse(text[1:]) + text[0]

print(reverse("Python"))
```

Output:

```text
nohtyP
```

---

# 28. Explanation

For:

```python
reverse("Python")
```

Python does:

```text
reverse("ython") + "P"
reverse("thon") + "y" + "P"
reverse("hon") + "t" + "y" + "P"
reverse("on") + "h" + "t" + "y" + "P"
reverse("n") + "o" + "h" + "t" + "y" + "P"
```

Base case:

```python
reverse("n") = "n"
```

Then it builds:

```text
"nohtyP"
```

---

# 29. Example: Fibonacci

The Fibonacci sequence:

```text
0, 1, 1, 2, 3, 5, 8, 13, ...
```

Rules:

```text
fib(0) = 0
fib(1) = 1
fib(n) = fib(n - 1) + fib(n - 2)
```

Code:

```python
def fib(n):
    if n <= 1:
        return n

    return fib(n - 1) + fib(n - 2)

print(fib(6))
```

Output:

```text
8
```

---

# 30. Execution Flow of `fib(4)`

```text
fib(4)
    fib(3) + fib(2)

fib(3)
    fib(2) + fib(1)

fib(2)
    fib(1) + fib(0)
```

Base cases:

```text
fib(1) = 1
fib(0) = 0
```

Then:

```text
fib(2) = 1 + 0 = 1
fib(3) = 1 + 1 = 2
fib(4) = 2 + 1 = 3
```

---

# 31. Why Fibonacci Can Become Dangerous

This recursive Fibonacci is simple but inefficient.

Look at `fib(5)`:

```text
fib(5)
    fib(4)
        fib(3)
            fib(2)
            fib(1)
        fib(2)
            fib(1)
            fib(0)
    fib(3)
        fib(2)
        fib(1)
```

Many calls are repeated.

For larger `n`, the number of calls grows very fast.

This can become extremely slow.

---

# 32. Why Recursion Can Become Dangerous

Recursion can cause two major problems.

---

## Problem 1: Infinite Recursion

If there is no base case:

```python
def bad(n):
    return bad(n - 1)
```

Calling it causes:

```text
RecursionError
```

---

## Problem 2: Too Much Memory Use

Each recursive call uses stack space.

If recursion is too deep:

```text
Python reaches maximum recursion depth
```

Error:

```text
RecursionError: maximum recursion depth exceeded
```

---

# 33. Python’s Recursion Limit

Python protects your computer from infinite recursion.

You may see:

```text
RecursionError: maximum recursion depth exceeded
```

This means Python stopped your program before it crashed completely.

You can check or change the limit using the `sys` module, but beginners usually should not do this.

---

# 34. Recursion Should Move Toward the Base Case

Every recursive call must make the problem smaller.

Good:

```python
countdown(n - 1)
```

Bad:

```python
countdown(n)
```

Why?

Because `n` never changes.

The base case is never reached.

---

# 35. Common Recursion Mistake: Forgetting to Change the Input

Incorrect:

```python
def countdown(n):
    if n == 0:
        print("Go!")
    else:
        print(n)
        countdown(n)
```

This calls:

```python
countdown(3)
countdown(3)
countdown(3)
...
```

forever.

Correct:

```python
countdown(n - 1)
```

---

# 36. Common Recursion Mistake: Wrong Base Case

Incorrect:

```python
def factorial(n):
    if n == 1:
        return 1

    return n * factorial(n - 1)

print(factorial(0))
```

This may fail because `factorial(0)` keeps calling:

```text
factorial(-1)
factorial(-2)
...
```

Better:

```python
def factorial(n):
    if n <= 1:
        return 1

    return n * factorial(n - 1)
```

Now `factorial(0)` works.

---

# 37. Common Recursion Mistake: Using Recursion When a Loop Is Better

For simple tasks, loops are often clearer and faster.

Example:

```python
def sum_numbers(n):
    total = 0

    for number in range(1, n + 1):
        total = total + number

    return total
```

This is simple and efficient.

Recursion is useful, but not always the best choice.

---

# 38. Recursion vs Iteration

```text
Recursion = function calls itself
Iteration = loop repeats code
```

Use recursion when:

```text
the problem naturally splits into smaller versions
you are working with trees or nested structures
recursive thinking makes the solution clearer
```

Use loops when:

```text
you are doing simple repetition
performance matters
the recursive version is hard to understand
```

---

# 39. Real-World Usage

Recursion appears in:

```text
file and folder traversal
tree data structures
graph algorithms
divide and conquer algorithms
sorting algorithms like quicksort and mergesort
JSON parsing
nested comments
nested menus
```

Example idea:

```text
A folder can contain files and other folders.
Each folder can contain more folders.
```

Recursion is natural for this.

---

# 40. Mental Model

```text
Recursive function
        ↓
calls itself
        ↓
with a smaller problem
        ↓
until base case is reached
        ↓
then answers return back up
```

---

# 41. Recursion Checklist

Before writing a recursive function, ask:

```text
1. What is the base case?
2. What is the recursive case?
3. Is the problem getting smaller?
4. Will the base case always be reached?
5. Is recursion clearer than a loop?
```

If you cannot answer these, do not use recursion yet.

---

# 42. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Write a recursive function:

```python
def countdown(n):
```

It should print numbers from `n` down to 1.

Then print:

```text
Go!
```

Call:

```python
countdown(5)
```

Expected output:

```text
5
4
3
2
1
Go!
```

---

### Exercise 2

Write a recursive function:

```python
def sum_numbers(n):
```

It should return the sum of numbers from 1 to `n`.

Call:

```python
sum_numbers(5)
```

Expected result:

```text
15
```

---

### Exercise 3

Predict the output:

```python
def test(n):
    if n == 0:
        return 0

    print(n)
    return test(n - 1)

test(3)
```

---

## Level 2 — Intermediate

### Exercise 4

Write a recursive function:

```python
def factorial(n):
```

It should return the factorial of `n`.

Call:

```python
factorial(5)
```

Expected result:

```text
120
```

---

### Exercise 5

Write a recursive function:

```python
def sum_list(numbers):
```

It should return the sum of all items in a list.

Call:

```python
sum_list([10, 20, 30])
```

Expected result:

```text
60
```

---

### Exercise 6

Write a recursive function:

```python
def count_items(items):
```

It should return how many items are in a list.

Call:

```python
count_items(["apple", "banana", "mango"])
```

Expected result:

```text
3
```

---

## Level 3 — Challenge

### Exercise 7

Write a recursive function:

```python
def power(base, exponent):
```

It should calculate:

```text
base ** exponent
```

without using `**`.

Example:

```python
power(2, 3)
```

Expected result:

```text
8
```

---

### Exercise 8

Write a recursive function:

```python
def reverse(text):
```

It should return the reversed string.

Example:

```python
reverse("Python")
```

Expected result:

```text
nohtyP
```

---

### Exercise 9

Write a recursive function:

```python
def fib(n):
```

It should return the nth Fibonacci number.

Example:

```python
fib(6)
```

Expected result:

```text
8
```

Then think:

Why does this become slow for large `n`?

---

# 43. Interview Questions

---

## Question 1

What is recursion?

Expected answer:

> Recursion is when a function calls itself to solve smaller versions of the same problem.

---

## Question 2

What is a base case?

Expected answer:

> The base case is the condition where recursion stops. It prevents infinite calls.

---

## Question 3

What is a recursive case?

Expected answer:

> The recursive case is where the function calls itself with a smaller or simpler problem.

---

## Question 4

What happens if a recursive function has no base case?

Expected answer:

> It keeps calling itself until Python raises a `RecursionError`.

---

## Question 5

How does recursion use the call stack?

Expected answer:

> Each recursive call adds a new frame to the call stack. When the base case is reached, the calls return in reverse order.

---

## Question 6

Why can recursion be slower than a loop?

Expected answer:

> Function calls have overhead, and recursive solutions may repeat work or use extra stack memory.

---

## Question 7

What is wrong with this function?

```python
def countdown(n):
    print(n)
    countdown(n)
```

Expected answer:

> The function never reaches a base case because `n` never changes. It causes infinite recursion.

---

## Question 8

When should you use recursion?

Expected answer:

> When the problem naturally breaks into smaller subproblems, such as trees, nested structures, or divide-and-conquer algorithms. For simple repetition, loops are often better.

---

# End of Part 12

You now understand:

```text
recursion
base case
recursive case
call stack behavior
countdown
sum of numbers
factorial
recursive list processing
Fibonacci
why recursion can become dangerous
```

