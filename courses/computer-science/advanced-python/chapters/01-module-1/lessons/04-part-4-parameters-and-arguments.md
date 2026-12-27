---
lesson_id: ADVANCED-PYTHON-CH01-L04
title: "Part 4: PARAMETERS AND ARGUMENTS"
chapter_id: ADVANCED-PYTHON-CH01
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 4
original_slug: "part-4-parameters-and-arguments"
---

**Prerequisites.** None recorded.

---


## 1. Concept

So far, we created functions like this:

```python
Def greet():
    Print(“Hello”)
```

This function does its job, but it does not receive any information.

It always prints the same thing.

Now we want functions to receive data.

For example:

```text
Greet this person: Kamraan
Greet this person: Ali
Greet this person: Sara
```

For that, we use:

```text
Parameters
Arguments
```


# 2. Why Parameters Exist

Functions become much more useful when they can accept information.

Without parameters:

```python
Def greet():
    Print(“Hello Kamraan”)

Greet()
```

This only greets Kamraan.

If we want to greet Ali, we might write another function:

```python
Def greet_ali():
    Print(“Hello Ali”)
```

This is not good.

We are repeating the same logic.

Better:

```python
Def greet(name):
    Print(“Hello”, name)
```

Now one function can handle many names:

```python
Greet(“Kamraan”)
Greet(“Ali”)
Greet(“Sara”)
```

Output:

```text
Hello Kamraan
Hello Ali
Hello Sara
```

This is the power of parameters.


# 3. Real-World Analogy

Think of a juicer.

```text
Juicer
Input: fruit
Action: blend
Output: juice
```

If you give mango:

```text
Mango juice
```

If you give apple:

```text
Apple juice
```

The machine is the same.

The input changes.

In Python:

```text
Function = machine
Parameter = type of input the machine expects
Argument = actual input you give
```


# 4. Another Real-World Analogy

Think of a form.

The form has blank fields:

```text
Name: ________
Age: ________
City: ________
```

Those blank fields are like parameters.

When you fill the form:

```text
Name: Kamraan
Age: 22
City: Lahore
```

Those filled values are like arguments.


# 5. Parameter vs Argument

This is one of the most important beginner distinctions.

## Parameter

A **parameter** is the name used in the function definition.

Example:

```python
Def greet(name):
    Print(“Hello”, name)
```

Here:

```text
Name is a parameter
```

It is a placeholder.


## Argument

An **argument** is the actual value passed when calling the function.

Example:

```python
Greet(“Kamraan”)
```

Here:

```text
“Kamraan” is an argument
```

It is the real value being passed.


## Simple Memory Aid

```text
Parameter = placeholder
Argument  = actual value
```

Another way:

```text
Parameter is in the definition
Argument is in the call
```


# 6. Syntax

Function definition with one parameter:

```python
Def function_name(parameter):
    # body
```

Function call with one argument:

```python
Function_name(argument)
```


# 7. Smallest Example

```python
Def greet(name):
    Print(“Hello”, name)

Greet(“Kamraan”)
```

Output:

```text
Hello Kamraan
```


# 8. Line-by-Line Explanation

## Line 1

```python
Def greet(name):
```

This defines a function named `greet`.

It has one parameter:

```python
Name
```

This means:

When this function is called, it expects one value. That value will be stored in the variable `name` inside the function.


## Line 2

```python
    Print(“Hello”, name)
```

This prints two things:

```python
“Hello”
Name
```

The value of `name` depends on what argument is passed.


## Line 3

```python
Greet(“Kamraan”)
```

This calls the function.

The argument is:

```python
“Kamraan”
```


# 9. Execution Step by Step

Code:

```python
Def greet(name):
    Print(“Hello”, name)

Greet(“Kamraan”)
```

Execution:

```text
Step 1:
Python defines the function greet.

It remembers:
- function name is greet
- it expects one parameter called name
- its body is print(“Hello”, name)

Step 2:
Python sees:
Greet(“Kamraan”)

Step 3:
Python calls the function greet.

Step 4:
Python passes the argument:
“Kamraan”

Step 5:
Inside the function, Python creates a local variable:

Name = “Kamraan”

Step 6:
Python runs the function body:

Print(“Hello”, name)

Step 7:
Output appears:

Hello Kamraan

Step 8:
The function finishes.
```


# 10. Visual Diagram

```text
Greet(“Kamraan”)
       ↓
Name = “Kamraan”
       ↓
Print(“Hello”, name)
       ↓
Hello Kamraan
```


# 11. Same Function, Different Arguments

```python
Def greet(name):
    Print(“Hello”, name)

Greet(“Kamraan”)
Greet(“Ali”)
Greet(“Sara”)
```

Output:

```text
Hello Kamraan
Hello Ali
Hello Sara
```

The function code is the same.

But the argument changes each time.


# 12. Multiple Parameters

A function can have more than one parameter.

Example:

```python
Def introduce(name, age):
    Print(“Name:”, name)
    Print(“Age:”, age)

Introduce(“Kamraan”, 22)
```

Output:

```text
Name: Kamraan
Age: 22
```


# 13. Line-by-Line Explanation

## Function Definition

```python
Def introduce(name, age):
```

This function expects two parameters:

```text
Name
Age
```


## Function Body

```python
    Print(“Name:”, name)
    Print(“Age:”, age)
```

This prints both values.


## Function Call

```python
Introduce(“Kamraan”, 22)
```

This passes two arguments:

```text
“Kamraan”
22
```


# 14. Positional Arguments

By default, Python matches arguments by position.

This is called **positional arguments**.

Example:

```python
Def introduce(name, age):
    Print(“Name:”, name)
    Print(“Age:”, age)

Introduce(“Kamraan”, 22)
```

Matching:

```text
First parameter:  name
First argument:   “Kamraan”

Second parameter: age
Second argument:  22
```

So inside the function:

```python
Name = “Kamraan”
Age = 22
```


# 15. Order Matters for Positional Arguments

Example:

```python
Def introduce(name, age):
    Print(“Name:”, name)
    Print(“Age:”, age)

Introduce(“Kamraan”, 22)
```

Output:

```text
Name: Kamraan
Age: 22
```

Now change the order:

```python
Introduce(22, “Kamraan”)
```

Output:

```text
Name: 22
Age: Kamraan
```

Python does not know that `22` is supposed to be age.

It simply matches by position:

```text
First argument  -> name
Second argument -> age
```

So:

```python
Name = 22
Age = “Kamraan”
```

This is usually not what you want.


# 16. Default Parameters

Sometimes you want a parameter to have a default value.

Example:

```python
Def greet(name=”Guest”):
    Print(“Hello”, name)
```

Now you can call it with an argument:

```python
Greet(“Kamraan”)
```

Output:

```text
Hello Kamraan
```

Or without an argument:

```python
Greet()
```

Output:

```text
Hello Guest
```


# 17. Why Default Parameters Are Useful

Default parameters make some arguments optional.

Example:

```python
Def create_profile(name, role=”Student”):
    Print(“Name:”, name)
    Print(“Role:”, role)

Create_profile(“Kamraan”)
```

Output:

```text
Name: Kamraan
Role: Student
```

Because no role was given, Python uses the default:

```python
“Student”
```

But you can override it:

```python
Create_profile(“Kamraan”, “Teacher”)
```

Output:

```text
Name: Kamraan
Role: Teacher
```


# 18. Default Parameter Example with Three Parameters

```python
Def student_report(name, age, school=”ABC School”):
    Print(“Name:”, name)
    Print(“Age:”, age)
    Print(“School:”, school)
```

Call with all arguments:

```python
Student_report(“Kamraan”, 22, “XYZ Academy”)
```

Output:

```text
Name: Kamraan
Age: 22
School: XYZ Academy
```

Call without school:

```python
Student_report(“Kamraan”, 22)
```

Output:

```text
Name: Kamraan
Age: 22
School: ABC School
```


# 19. Important Rule for Default Parameters

Parameters without defaults should come before parameters with defaults.

This works:

```python
Def create_profile(name, age, city=”Unknown”):
    Print(name)
    Print(age)
    Print(city)
```

This does not work:

```python
Def create_profile(name=”Unknown”, age, city):
    Print(name)
    Print(age)
    Print(city)
```

Error:

```text
SyntaxError: non-default argument follows default argument
```

Why?

Because Python needs to know which arguments are required and which are optional.

Correct pattern:

```python
Required parameters first
Default parameters last
```

Example:

```python
Def create_profile(name, age, city=”Unknown”):
    ...
```


# 20. Keyword Arguments

So far, we passed arguments by position.

Example:

```python
Introduce(“Kamraan”, 22)
```

You can also pass arguments by name.

These are called **keyword arguments**.

Example:

```python
Def create_profile(name, age, city):
    Print(“Name:”, name)
    Print(“Age:”, age)
    Print(“City:”, city)

Create_profile(name=”Kamraan”, age=22, city=”Lahore”)
```

Output:

```text
Name: Kamraan
Age: 22
City: Lahore
```

Here:

```python
Name=”Kamraan”
Age=22
City=”Lahore”
```

These are keyword arguments.


# 21. Keyword Arguments Can Change Order

Because you are naming each argument, order can change.

Example:

```python
Create_profile(city=”Lahore”, name=”Kamraan”, age=22)
```

Output:

```text
Name: Kamraan
Age: 22
City: Lahore
```

Python matches by name, not by position.


# 22. Mixing Positional and Keyword Arguments

You can mix positional and keyword arguments.

Example:

```python
Def create_profile(name, age, city):
    Print(“Name:”, name)
    Print(“Age:”, age)
    Print(“City:”, city)

Create_profile(“Kamraan”, age=22, city=”Lahore”)
```

Output:

```text
Name: Kamraan
Age: 22
City: Lahore
```

Here:

```text
“Kamraan” is positional
Age=22 is keyword
City=”Lahore” is keyword
```


# 23. Important Rule When Mixing

Positional arguments must come before keyword arguments.

This works:

```python
Create_profile(“Kamraan”, age=22, city=”Lahore”)
```

This does not work:

```python
Create_profile(name=”Kamraan”, 22, “Lahore”)
```

Error:

```text
SyntaxError: positional argument follows keyword argument
```

Why?

Because once Python sees keyword-style arguments, positional arguments after them become confusing.


# 24. Visual Summary

```text
Def greet(name):
    Print(“Hello”, name)

Greet(“Kamraan”)
```

```text
Definition:
Name is a parameter

Call:
“Kamraan” is an argument

Inside function:
Name = “Kamraan”
```


# 25. Parameters Are Local to the Function

When you define:

```python
Def greet(name):
    Print(“Hello”, name)
```

The variable `name` belongs to the function.

It is created when the function is called.

Example:

```python
Def greet(name):
    Print(“Hello”, name)

Greet(“Kamraan”)
```

Inside the function:

```python
Name = “Kamraan”
```

Outside the function, `name` does not exist unless you created it separately.

We will study this deeply later in **Variable Scope**.

For now, just understand:

```text
Parameters behave like variables inside the function.
```


# 26. Passing Variables as Arguments

You can pass values directly:

```python
Greet(“Kamraan”)
```

Or you can pass variables:

```python
User_name = “Kamraan”

Def greet(name):
    Print(“Hello”, name)

Greet(user_name)
```

Output:

```text
Hello Kamraan
```

Execution:

```text
User_name = “Kamraan”

Greet(user_name)
       ↓
Name = “Kamraan”
       ↓
Print(“Hello”, name)
```


# 27. Arguments Must Match Parameters

If a function expects one argument, you must give one argument.

Example:

```python
Def greet(name):
    Print(“Hello”, name)

Greet()
```

Error:

```text
TypeError: greet() missing 1 required positional argument: ‘name’
```

Too many arguments also cause an error:

```python
Greet(“Kamraan”, “Ali”)
```

Error:

```text
TypeError: greet() takes 1 positional argument but 2 were given
```

Unless you use default parameters, the number of arguments must match.


# 28. Common Beginner Mistake 1

## Mistake

Confusing parameter and argument.

```python
Def greet(name):
    Print(“Hello”, name)

Greet(“Kamraan”)
```

Some beginners say:

`name` is an argument.

But:

```text
Name is a parameter
“Kamraan” is an argument
```

Correct understanding:

```text
Parameter is in definition.
Argument is in call.
```


# 29. Common Beginner Mistake 2

## Mistake

Forgetting to pass a required argument.

```python
Def greet(name):
    Print(“Hello”, name)

Greet()
```

Error:

```text
TypeError: greet() missing 1 required positional argument: ‘name’
```

## Correct Version

```python
Greet(“Kamraan”)
```

Or use a default:

```python
Def greet(name=”Guest”):
    Print(“Hello”, name)

Greet()
```


# 30. Common Beginner Mistake 3

## Mistake

Passing arguments in the wrong order.

```python
Def introduce(name, age):
    Print(“Name:”, name)
    Print(“Age:”, age)

Introduce(22, “Kamraan”)
```

Output:

```text
Name: 22
Age: Kamraan
```

## Better Version

```python
Introduce(“Kamraan”, 22)
```

Or use keyword arguments:

```python
Introduce(age=22, name=”Kamraan”)
```


# 31. Common Beginner Mistake 4

## Mistake

Putting default parameters before required parameters.

Incorrect:

```python
Def create_profile(name=”Unknown”, age, city):
    Print(name, age, city)
```

Error:

```text
SyntaxError: non-default argument follows default argument
```

Correct:

```python
Def create_profile(name, age, city=”Unknown”):
    Print(name, age, city)
```


# 32. Common Beginner Mistake 5

## Mistake

Putting positional arguments after keyword arguments.

Incorrect:

```python
Def create_profile(name, age, city):
    Print(name, age, city)

Create_profile(name=”Kamraan”, 22, “Lahore”)
```

Error:

```text
SyntaxError: positional argument follows keyword argument
```

Correct:

```python
Create_profile(“Kamraan”, age=22, city=”Lahore”)
```


# 33. Practice

Attempt these before moving forward.

Do not look for solutions yet.

Try first.


## Level 1 — Beginner

### Exercise 1

Write a function:

```python
Def greet(name):
```

It should print:

```text
Hello, name
```

Call it with your name.


### Exercise 2

Write a function:

```python
Def show_age(name, age):
```

It should print:

```text
Name: name
Age: age
```

Call it using positional arguments.


### Exercise 3

Predict the output:

```python
Def greet(name):
    Print(“Hello”, name)

Greet(“Ali”)
Greet(“Sara”)
```


## Level 2 — Intermediate

### Exercise 4

Write a function:

```python
Def show_profile(name, city=”Unknown”):
```

It should print:

```text
Name: name
City: city
```

Call it twice:

1. Once with only a name.
2. Once with both name and city.


### Exercise 5

Write a function:

```python
Def calculate_total(math, science):
```

It should print:

```text
Total: math + science
```

Call it with:

```python
Calculate_total(80, 90)
```

Expected output:

```text
Total: 170
```


### Exercise 6

Predict the output:

```python
Def introduce(name, age):
    Print(name)
    Print(age)

Introduce(22, “Kamraan”)
```


## Level 3 — Challenge

### Exercise 7

Write a function:

```python
Def student_report(name, age, marks, school=”ABC School”):
```

It should print:

```text
Student: name
Age: age
Marks: marks
School: school
```

Call it:

1. Once without school.
2. Once with school.
3. Once using keyword arguments.


### Exercise 8

Predict what will happen:

```python
Def create_profile(name, age, city=”Unknown”):
    Print(name)
    Print(age)
    Print(city)

Create_profile(city=”Lahore”, name=”Kamraan”, age=22)
```


# 34. Interview Questions


## Question 1

What is the difference between a parameter and an argument?

Expected answer:

A parameter is the variable name in the function definition. An argument is the actual value passed when calling the function.


## Question 2

What are positional arguments?

Expected answer:

Arguments matched by position. The first argument goes to the first parameter, the second argument goes to the second parameter, and so on.


## Question 3

What are keyword arguments?

Expected answer:

Arguments passed by parameter name, such as `name=”Kamraan”`.


## Question 4

What is a default parameter?

Expected answer:

A parameter that has a default value if no argument is provided.


## Question 5

What is wrong with this call?

```python
Def create_profile(name, age, city):
    Pass

Create_profile(name=”Kamraan”, 22, “Lahore”)
```

Expected answer:

Positional arguments cannot come after keyword arguments.


## Question 6

What is wrong with this function definition?

```python
Def create_profile(name=”Unknown”, age, city):
    Pass
```

Expected answer:

Required parameters cannot come after default parameters.


# End of Part 4

You now understand:

```text
Parameters
Arguments
Positional arguments
Multiple parameters
Default parameters
Keyword arguments
Mixing positional and keyword arguments
Common mistakes
```

