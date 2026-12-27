---
lesson_id: ADVANCED-PYTHON-CH02-L04
title: "Part 11: LAMBDA FUNCTIONS"
chapter_id: ADVANCED-PYTHON-CH02
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 4
original_slug: "part-11-lambda-functions"
---

**Prerequisites.** None recorded.

---


## 1. Concept

A **lambda function** is a small, unnamed function.

Normal function:

```python
Def square(x):
    Return x * x
```

Lambda version:

```python
Square = lambda x: x * x
```

Both can be called the same way:

```python
Print(square(4))
```

Output:

```text
16
```


# 2. Why Lambda Functions Exist

Sometimes you need a very small function only once.

Writing a full `def` function may feel unnecessary.

Example:

```python
Students = [
    {“name”: “Ali”, “marks”: 80},
    {“name”: “Sara”, “marks”: 95}
]
```

You want to sort by marks.

You can use a lambda directly:

```python
Students.sort(key=lambda student: student[“marks”])
```

The function is tiny and used immediately.

So lambda is useful for short, simple behavior.


# 3. Real-World Analogy

Think of a normal `def` function as a named employee.

```text
Kamraan -> Accountant
```

A lambda is like a temporary helper hired for one small task.

```text
“Just calculate this one thing.”
```

Lambda functions are useful for quick jobs.


# 4. Another Analogy

A normal function is like a labeled machine:

```text
Juicer Machine Model JX-100
```

A lambda is like a small inline tool:

```text
Squeeze fruit now
```

It does one simple thing.


# 5. Syntax

The syntax of a lambda is:

```python
Lambda parameters: expression
```

Example:

```python
Lambda x: x * x
```

Meaning:

```text
Take x.
Return x * x.
```


# 6. Smallest Example

```python
Square = lambda x: x * x

Print(square(4))
```

Output:

```text
16
```


# 7. Line-by-Line Explanation

## Line 1

```python
Square = lambda x: x * x
```

This creates a function.

It is assigned to the variable:

```python
Square
```

Break it down:

```text
Lambda       -> create an anonymous function
X            -> parameter
:            -> body starts
X * x        -> expression to return
```

There is no `return` keyword.

The expression result is returned automatically.


## Line 2

```python
Print(square(4))
```

This calls the lambda function with:

```python
X = 4
```

The expression:

```python
X * x
```

Becomes:

```python
* 4
```

Result:

```text
16
```


# 8. Lambda vs Normal Function

## Normal function

```python
Def square(x):
    Return x * x
```

## Lambda function

```python
Square = lambda x: x * x
```

Both work similarly:

```python
Print(square(5))
```

Output:

```text
25
```


# 9. Execution Flow

Call:

```python
Square(5)
```

Inside lambda:

```text
X = 5
Expression: x * x
Result: 25
Return 25
```


# 10. Lambda with Two Parameters

Lambda can have multiple parameters.

Example:

```python
Add = lambda a, b: a + b

Print(add(2, 3))
```

Output:

```text
5
```

Equivalent normal function:

```python
Def add(a, b):
    Return a + b
```


# 11. Lambda with Three Parameters

```python
Total = lambda math, science, english: math + science + english

Print(total(80, 90, 70))
```

Output:

```text
240
```


# 12. Lambda with No Parameters

A lambda can also have no parameters.

```python
Say_hello = lambda: “Hello”

Print(say_hello())
```

Output:

```text
Hello
```

Equivalent:

```python
Def say_hello():
    Return “Hello”
```


# 13. Lambda with Default Parameters

```python
Greet = lambda name=”Guest”: “Hello “ + name

Print(greet())
Print(greet(“Kamraan”))
```

Output:

```text
Hello Guest
Hello Kamraan
```


# 14. Important Rule: Only One Expression

A lambda can only contain one expression.

This works:

```python
Square = lambda x: x * x
```

This does not work:

```python
Square = lambda x: print(x); return x * x
```

Why?

Because lambda is designed for very simple logic.

If you need multiple lines, loops, or complex logic, use a normal function.


# 15. What Is an Expression?

An expression is something that produces a value.

Examples:

```python
X + 1
X * x
Name.upper()
A if a > b else b
```

These can be used inside lambda.

Example:

```python
Double = lambda x: x * 2
```

`x * 2` produces a value.


# 16. Conditional Expression Inside Lambda

You can use Python’s one-line `if/else` expression.

Example:

```python
Check_pass = lambda marks: “Pass” if marks >= 50 else “Fail”

Print(check_pass(70))
Print(check_pass(40))
```

Output:

```text
Pass
Fail
```

Equivalent normal function:

```python
Def check_pass(marks):
    If marks >= 50:
        Return “Pass”
    Else:
        Return “Fail”
```


# 17. Lambda Functions Are Still Functions

A lambda is still a function object.

```python
Square = lambda x: x * x

Print(type(square))
```

Output:

```text
<class ‘function’>
```

You can pass it around like any other function.


# 18. Passing Lambda to Another Function

```python
Def run_twice(func, value):
    Print(func(value))
    Print(func(value))

Run_twice(lambda x: x * 2, 5)
```

Output:

```text
10
10
```

Here:

```python
Lambda x: x * 2
```

Is passed directly as an argument.


# 19. Lambda with `map()`

`map()` applies a function to every item in a collection.

Syntax:

```python
Map(function, iterable)
```

Example:

```python
Numbers = [1, 2, 3, 4]

Squared = map(lambda x: x * x, numbers)

Print(list(squared))
```

Output:

```text
[1, 4, 9, 16]
```


# 20. Explanation of `map()`

Code:

```python
Map(lambda x: x * x, numbers)
```

This means:

```text
Take each number from numbers.
Apply lambda x: x * x.
Produce a new value for each.
```

Step-by-step:

```text
1 -> 1 * 1 -> 1
2 -> 2 * 2 -> 4
3 -> 3 * 3 -> 9
4 -> 4 * 4 -> 16
```

`map()` returns a map object.

To see the values as a list:

```python
List(squared)
```


# 21. `map()` with Normal Function

You can also use a normal function.

```python
Def square(x):
    Return x * x

Numbers = [1, 2, 3, 4]

Squared = map(square, numbers)

Print(list(squared))
```

Output:

```text
[1, 4, 9, 16]
```

Both are valid.


# 22. Lambda with `filter()`

`filter()` keeps items that pass a condition.

Syntax:

```python
Filter(function, iterable)
```

Example:

```python
Marks = [80, 40, 70, 30, 60]

Passing = filter(lambda marks: marks >= 50, marks)

Print(list(passing))
```

Output:

```text
[80, 70, 60]
```


# 23. Explanation of `filter()`

Code:

```python
Filter(lambda marks: marks >= 50, marks)
```

For each item:

```text
80 >= 50 -> True -> keep
40 >= 50 -> False -> remove
70 >= 50 -> True -> keep
30 >= 50 -> False -> remove
60 >= 50 -> True -> keep
```

Result:

```text
[80, 70, 60]
```


# 24. `filter()` with Normal Function

```python
Def is_passing(marks):
    Return marks >= 50

Marks = [80, 40, 70, 30, 60]

Passing = filter(is_passing, marks)

Print(list(passing))
```

Output:

```text
[80, 70, 60]
```


# 25. Lambda with `sorted()`

`sorted()` can sort items using a function.

Example:

```python
Numbers = [3, 1, 4, 1, 5]

Result = sorted(numbers)

Print(result)
```

Output:

```text
[1, 1, 3, 4, 5]
```

But sometimes you need custom sorting.


# 26. Sorting a List of Dictionaries

Example data:

```python
Students = [
    {“name”: “Ali”, “marks”: 80},
    {“name”: “Sara”, “marks”: 95},
    {“name”: “Kamraan”, “marks”: 70}
]
```

Sort by marks:

```python
Result = sorted(students, key=lambda student: student[“marks”])

Print(result)
```

Output:

```text
[
    {‘name’: ‘Kamraan’, ‘marks’: 70},
    {‘name’: ‘Ali’, ‘marks’: 80},
    {‘name’: ‘Sara’, ‘marks’: 95}
]
```


# 27. Explanation of `key`

```python
Key=lambda student: student[“marks”]
```

This tells Python:

For each student, use the marks value to decide sorting order.

Step-by-step:

```text
Ali     -> 80
Sara    -> 95
Kamraan -> 70
```

Sorted by marks:

```text
70
80
95
```


# 28. Sorting in Reverse Order

```python
Students = [
    {“name”: “Ali”, “marks”: 80},
    {“name”: “Sara”, “marks”: 95},
    {“name”: “Kamraan”, “marks”: 70}
]

Result = sorted(students, key=lambda student: student[“marks”], reverse=True)

Print(result)
```

Output:

```text
[
    {‘name’: ‘Sara’, ‘marks’: 95},
    {‘name’: ‘Ali’, ‘marks’: 80},
    {‘name’: ‘Kamraan’, ‘marks’: 70}
]
```


# 29. Sorting by Name Length

```python
Names = [“Kamraan”, “Ali”, “Sara”]

Result = sorted(names, key=lambda name: len(name))

Print(result)
```

Output:

```text
[‘Ali’, ‘Sara’, ‘Kamraan’]
```

Because:

```text
Ali     -> length 3
Sara    -> length 4
Kamraan -> length 7
```


# 30. When to Use Lambda

Use lambda when:

```text
The function is very small
It is used immediately
It makes code clearer
You are passing simple logic to map/filter/sorted
```

Examples:

```python
Sorted(students, key=lambda s: s[“marks”])
Map(lambda x: x * 2, numbers)
Filter(lambda x: x > 0, values)
```


# 31. When NOT to Use Lambda

Do not use lambda when:

```text
The logic is complicated
You need multiple lines
You need loops
You need several statements
A named function would be clearer
```

Less clear:

```python
Result = sorted(students, key=lambda s: s[“marks”] if s[“active”] else 0)
```

Sometimes a normal function is better:

```python
Def get_sort_value(student):
    If student[“active”]:
        Return student[“marks”]
    Return 0

Result = sorted(students, key=get_sort_value)
```

This is easier to read.


# 32. Lambda vs Normal Function: Which Is Better?

Neither is always better.

Use `def` when:

```text
You want a reusable named function
The logic is more than one line
Readability matters
You want easier debugging
```

Use `lambda` when:

```text
The function is tiny
It is used once
It makes the code compact
```

Example where `def` is better:

```python
Def calculate_salary(hours, rate):
    If hours > 40:
        Overtime = hours – 40
        Return 40 * rate + overtime * rate * 1.5
    Return hours * rate
```

Example where lambda is fine:

```python
Sorted(students, key=lambda student: student[“marks”])
```


# 33. Common Beginner Mistake 1

## Mistake

Trying to put multiple statements in lambda.

Incorrect:

```python
Test = lambda x: print(x); return x
```

This causes a syntax error.

Correct:

Use a normal function if you need more than one expression.

```python
Def test(x):
    Print(x)
    Return x
```


# 34. Common Beginner Mistake 2

## Mistake

Forgetting to call the lambda.

Incorrect:

```python
Square = lambda x: x * x

Print(square)
```

Output:

```text
<function <lambda> at some address>
```

Correct:

```python
Print(square(4))
```

Output:

```text
16
```


# 35. Common Beginner Mistake 3

## Mistake

Using lambda where a normal function is clearer.

Less clear:

```python
Def process(value):
    Return (lambda x: x * 2)(value)
```

Clearer:

```python
Def process(value):
    Return value * 2
```

Do not use lambda just to look advanced.

Clear code is better.


# 36. Common Beginner Mistake 4

## Mistake

Forgetting that `map()` and `filter()` return iterators.

Example:

```python
Numbers = [1, 2, 3]

Result = map(lambda x: x * 2, numbers)

Print(result)
```

Output:

```text
<map object at some address>
```

To see values:

```python
Print(list(result))
```

Output:

```text
[2, 4, 6]
```


# 37. Common Beginner Mistake 5

## Mistake

Using `print` inside lambda when you need a return value.

Less useful:

```python
Square = lambda x: print(x * x)
```

This lambda returns `None`.

Better:

```python
Square = lambda x: x * x
```

Now the result can be used.


# 38. Real-World Usage

Lambda functions appear often in:

```text
Sorting
Data filtering
Simple transformations
GUI callbacks
Event handling
Pandas operations
Functional-style code
```

Example:

```python
Products = [
    {“name”: “Laptop”, “price”: 1000},
    {“name”: “Mouse”, “price”: 20},
    {“name”: “Keyboard”, “price”: 50}
]

Cheap_first = sorted(products, key=lambda product: product[“price”])

Print(cheap_first)
```

Output:

```text
[
    {‘name’: ‘Mouse’, ‘price’: 20},
    {‘name’: ‘Keyboard’, ‘price’: 50},
    {‘name’: ‘Laptop’, ‘price’: 1000}
]
```


# 39. Mental Model

```text
Lambda
   ↓
Small unnamed function
   ↓
Usually used for short tasks
```

Important distinction:

```text
Def square(x):
    Return x * x

Is a named function definition

Lambda x: x * x

Is an expression that creates a function
```


# 40. Summary Table

| Feature | Normal Function | Lambda |
| Syntax | `def name():` | `lambda params: expression` |
| Name | Usually named | Usually unnamed |
| Body | Multiple statements | One expression only |
| Return | Needs `return` | Automatically returns expression |
| Best for | Reusable logic | Small inline logic |
| Readability | Often clearer for larger logic | Useful for tiny operations |


# 41. Practice

Attempt these before moving forward.


## Level 1 — Beginner

### Exercise 1

Write a lambda that doubles a number.

Assign it to:

```python
Double
```

Call:

```python
Double(5)
```

Expected result:

```text
10
```


### Exercise 2

Write a lambda that adds two numbers.

Assign it to:

```python
Add
```

Call:

```python
Add(2, 3)
```

Expected result:

```text
5
```


### Exercise 3

Predict the output:

```python
Square = lambda x: x * x

Print(square(3))
```


## Level 2 — Intermediate

### Exercise 4

Use `map()` with a lambda to convert:

```python
Numbers = [1, 2, 3, 4]
```

Into:

```text
[2, 4, 6, 8]
```

Convert the result to a list and print it.


### Exercise 5

Use `filter()` with a lambda to keep only numbers greater than 50 from:

```python
Marks = [80, 40, 70, 30, 60]
```

Expected result:

```text
[80, 70, 60]
```


### Exercise 6

Use `sorted()` with a lambda to sort these students by marks:

```python
Students = [
    {“name”: “Ali”, “marks”: 80},
    {“name”: “Sara”, “marks”: 95},
    {“name”: “Kamraan”, “marks”: 70}
]
```

Expected order:

```text
Kamraan, Ali, Sara
```


## Level 3 — Challenge

### Exercise 7

You have:

```python
Products = [
    {“name”: “Laptop”, “price”: 1000},
    {“name”: “Mouse”, “price”: 20},
    {“name”: “Keyboard”, “price”: 50}
]
```

Sort products by price from low to high using lambda.


### Exercise 8

You have:

```python
Words = [“apple”, “kiwi”, “banana”, “fig”]
```

Sort them by length using lambda.

Expected order:

```text
[‘kiwi’, ‘fig’, ‘apple’, ‘banana’]
```


### Exercise 9

Rewrite this normal function as a lambda:

```python
Def is_adult(age):
    Return age >= 18
```

Then use it with `filter()` on:

```python
Ages = [15, 20, 17, 30]
```

Expected result:

```text
[20, 30]
```


# 42. Interview Questions


## Question 1

What is a lambda function?

Expected answer:

A lambda function is a small anonymous function defined with the `lambda` keyword.


## Question 2

What is the difference between `def` and `lambda`?

Expected answer:

`def` creates a named function and can contain multiple statements. `lambda` creates a small anonymous function with only one expression.


## Question 3

Can a lambda contain multiple statements?

Expected answer:

No. A lambda can only contain one expression.


## Question 4

What does this lambda return?

```python
Lambda x: x * 2
```

Expected answer:

It returns a function object that doubles its input.


## Question 5

What is wrong with this code?

```python
Square = lambda x: print(x * x)
```

Expected answer:

The lambda prints the value but returns `None`. If the result is needed, it should be `lambda x: x * x`.


## Question 6

What do `map()` and `filter()` return?

Expected answer:

They return iterator objects. You can convert them to lists using `list()` if you want to see all values.


## Question 7

When should you avoid lambda?

Expected answer:

When the logic is complex, needs multiple lines, or when a named function would be clearer.


## Question 8

Why are lambda functions useful with `sorted()`?

Expected answer:

They allow you to quickly define a small function that tells Python what value to sort by.


# End of Part 11

You now understand:

```text
Lambda syntax
Anonymous functions
Lambda with map
Lambda with filter
Lambda with sorted
When to use lambda
When not to use lambda
```

Next part will be:

