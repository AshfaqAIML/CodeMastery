---
lesson_id: ADVANCED-PYTHON-CH01-L07
title: "Part 7: TYPES OF FUNCTION PARAMETERS"
chapter_id: ADVANCED-PYTHON-CH01
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 7
original_slug: "part-7-types-of-function-parameters"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

In Part 4, you learned the basics:

```text
parameters are placeholders in the function definition
arguments are actual values passed when calling the function
```

Now we go deeper.

Python functions can accept parameters in several different ways:

```text
1. Positional parameters
2. Default parameters
3. Keyword arguments / keyword-only parameters
4. *args
5. **kwargs
6. Positional-only parameters
7. Keyword-only parameters
```

This may sound like a lot.

Do not worry.

We will build it slowly.

---

# 2. Why So Many Parameter Types?

Because real programs need flexibility.

Sometimes you want:

```text
required values
optional values
named values
any number of values
flexible keyword settings
strict calling rules
```

Different parameter types help you control how functions are used.

---

# 3. Real-World Analogy

Think of ordering food.

## Required item

```text
You must choose a main dish.
```

This is like a normal required parameter.

## Optional item

```text
You can choose a drink, but if you do not, you get water.
```

This is like a default parameter.

## Named instructions

```text
size="large"
spice_level="mild"
```

This is like keyword arguments.

## Any number of extra toppings

```text
cheese, olives, mushrooms, peppers...
```

This is like `*args`.

## Any extra custom options

```text
sauce="garlic"
crust="thin"
delivery_time="8pm"
```

This is like `**kwargs`.

---

# 4. Quick Review: Normal Parameter

```python
def greet(name):
    print("Hello", name)

greet("Kamraan")
```

Output:

```text
Hello Kamraan
```

Here:

```text
name is a normal parameter
"Kamraan" is an argument
```

This is the simplest type.

---

# 5. Positional Parameters

A **positional parameter** means the argument is matched by position.

Example:

```python
def introduce(name, age):
    print("Name:", name)
    print("Age:", age)

introduce("Kamraan", 22)
```

Output:

```text
Name: Kamraan
Age: 22
```

Matching:

```text
First argument  -> name
Second argument -> age
```

So:

```python
name = "Kamraan"
age = 22
```

---

# 6. Position Matters

If you change the order, the values go to different parameters.

```python
introduce(22, "Kamraan")
```

Output:

```text
Name: 22
Age: Kamraan
```

This is usually a mistake.

Correct order:

```python
introduce("Kamraan", 22)
```

---

# 7. Default Parameters

A **default parameter** has a default value.

Example:

```python
def greet(name="Guest"):
    print("Hello", name)
```

Call with argument:

```python
greet("Kamraan")
```

Output:

```text
Hello Kamraan
```

Call without argument:

```python
greet()
```

Output:

```text
Hello Guest
```

---

# 8. Why Default Parameters Are Useful

They make some inputs optional.

Example:

```python
def create_user(name, role="Student"):
    print("Name:", name)
    print("Role:", role)

create_user("Kamraan")
```

Output:

```text
Name: Kamraan
Role: Student
```

Override default:

```python
create_user("Kamraan", "Teacher")
```

Output:

```text
Name: Kamraan
Role: Teacher
```

---

# 9. Rule for Default Parameters

Required parameters should come before default parameters.

Correct:

```python
def create_user(name, age, city="Unknown"):
    print(name, age, city)
```

Incorrect:

```python
def create_user(name="Unknown", age, city):
    print(name, age, city)
```

Error:

```text
SyntaxError: non-default argument follows default argument
```

---

# 10. Keyword Arguments

A **keyword argument** is passed by name.

Example:

```python
def create_user(name, age, city):
    print(name)
    print(age)
    print(city)

create_user(name="Kamraan", age=22, city="Lahore")
```

Output:

```text
Kamraan
22
Lahore
```

You can also change the order:

```python
create_user(city="Lahore", age=22, name="Kamraan")
```

Output:

```text
Kamraan
22
Lahore
```

Because Python matches by parameter name.

---

# 11. Mixing Positional and Keyword Arguments

You can mix them:

```python
def create_user(name, age, city):
    print(name)
    print(age)
    print(city)

create_user("Kamraan", age=22, city="Lahore")
```

Output:

```text
Kamraan
22
Lahore
```

But positional arguments must come before keyword arguments.

Incorrect:

```python
create_user(name="Kamraan", 22, "Lahore")
```

Error:

```text
SyntaxError: positional argument follows keyword argument
```

---

# 12. Introduction to `*args`

Sometimes you do not know how many positional arguments the function will receive.

Example:

```python
add(1, 2)
add(1, 2, 3)
add(1, 2, 3, 4, 5)
```

You do not want to write:

```python
def add(a):
    ...

def add(a, b):
    ...

def add(a, b, c):
    ...
```

Python gives you a better way:

```python
*args
```

---

# 13. What Is `*args`?

`*args` collects extra positional arguments into a tuple.

Example:

```python
def add(*numbers):
    print(numbers)

add(1, 2)
add(1, 2, 3)
add(1, 2, 3, 4, 5)
```

Output:

```text
(1, 2)
(1, 2, 3)
(1, 2, 3, 4, 5)
```

Inside the function, `numbers` is a tuple.

---

# 14. What Does the `*` Mean?

The `*` before the parameter name means:

> Collect all remaining positional arguments into a tuple.

Example:

```python
def add(*numbers):
    ...
```

When you call:

```python
add(1, 2, 3)
```

Python does this internally:

```python
numbers = (1, 2, 3)
```

---

# 15. Practical `*args` Example

```python
def add(*numbers):
    total = 0

    for number in numbers:
        total = total + number

    return total

print(add(1, 2))
print(add(1, 2, 3))
print(add(10, 20, 30, 40))
```

Output:

```text
3
6
100
```

---

# 16. Line-by-Line Explanation

## Function Definition

```python
def add(*numbers):
```

This function can receive any number of positional arguments.

All extra positional arguments are collected into:

```python
numbers
```

which is a tuple.

---

## Initial Total

```python
    total = 0
```

We start the sum from zero.

---

## Loop

```python
    for number in numbers:
        total = total + number
```

This goes through each number and adds it to `total`.

---

## Return

```python
    return total
```

This sends the final sum back.

---

# 17. Execution Flow of `*args`

Call:

```python
add(1, 2, 3)
```

Inside function:

```python
numbers = (1, 2, 3)
```

Loop:

```text
total = 0

number = 1
total = 0 + 1 = 1

number = 2
total = 1 + 2 = 3

number = 3
total = 3 + 3 = 6
```

Return:

```python
6
```

---

# 18. `*args` Can Be Empty

```python
def add(*numbers):
    total = 0

    for number in numbers:
        total = total + number

    return total

print(add())
```

Output:

```text
0
```

If no arguments are passed:

```python
numbers = ()
```

The loop runs zero times.

---

# 19. Normal Parameters with `*args`

You can combine normal parameters and `*args`.

Example:

```python
def show_scores(student_name, *scores):
    print("Student:", student_name)
    print("Scores:", scores)

show_scores("Kamraan", 80, 90, 70)
```

Output:

```text
Student: Kamraan
Scores: (80, 90, 70)
```

Matching:

```text
First argument      -> student_name
Remaining arguments -> scores
```

---

# 20. Important Rule for `*args`

`*args` collects all remaining positional arguments.

Example:

```python
def example(a, b, *extra):
    print(a)
    print(b)
    print(extra)

example(1, 2, 3, 4, 5)
```

Output:

```text
1
2
(3, 4, 5)
```

Matching:

```text
a = 1
b = 2
extra = (3, 4, 5)
```

---

# 21. Common Beginner Mistake with `*args`

Incorrect:

```python
def example(*extra, a, b):
    print(a)
    print(b)
    print(extra)
```

This creates an error unless `a` and `b` become keyword-only.

We will explain keyword-only parameters soon.

For now, remember:

```text
Normal parameters usually come before *args.
```

Example:

```python
def example(a, b, *extra):
    ...
```

---

# 22. Introduction to `**kwargs`

Sometimes you want to accept any number of keyword arguments.

Example:

```python
student(name="Kamraan", age=22, city="Lahore")
```

Or maybe:

```python
student(name="Ali", age=20, city="Karachi", course="Python")
```

The fields may change.

For this, Python gives:

```python
**kwargs
```

---

# 23. What Is `**kwargs`?

`**kwargs` collects extra keyword arguments into a dictionary.

Example:

```python
def student(**details):
    print(details)

student(name="Kamraan", age=22)
```

Output:

```text
{'name': 'Kamraan', 'age': 22}
```

Inside the function, `details` is a dictionary.

---

# 24. What Does the `**` Mean?

The `**` before the parameter name means:

> Collect all remaining keyword arguments into a dictionary.

Call:

```python
student(name="Kamraan", age=22, city="Lahore")
```

Inside function:

```python
details = {
    "name": "Kamraan",
    "age": 22,
    "city": "Lahore"
}
```

---

# 25. Practical `**kwargs` Example

```python
def student(**details):
    for key, value in details.items():
        print(key, ":", value)

student(name="Kamraan", age=22, city="Lahore")
```

Output:

```text
name : Kamraan
age : 22
city : Lahore
```

---

# 26. Line-by-Line Explanation

## Function Definition

```python
def student(**details):
```

This function can receive any number of keyword arguments.

They are collected into:

```python
details
```

which is a dictionary.

---

## Loop

```python
    for key, value in details.items():
```

This loops through each key-value pair in the dictionary.

Example dictionary:

```python
{
    "name": "Kamraan",
    "age": 22,
    "city": "Lahore"
}
```

Loop iterations:

```text
key = "name",   value = "Kamraan"
key = "age",    value = 22
key = "city",   value = "Lahore"
```

---

## Print

```python
        print(key, ":", value)
```

This prints each pair.

---

# 27. Accessing Specific Values in `**kwargs`

Example:

```python
def student(**details):
    print(details["name"])
    print(details["age"])

student(name="Kamraan", age=22)
```

Output:

```text
Kamraan
22
```

But be careful.

If the key does not exist:

```python
student(name="Kamraan")
```

and you try:

```python
details["age"]
```

you get:

```text
KeyError: 'age'
```

Safer:

```python
def student(**details):
    print(details.get("name"))
    print(details.get("age"))
```

If `age` is missing, `.get("age")` returns `None`.

---

# 28. Combining Normal Parameters and `**kwargs`

Example:

```python
def create_user(name, **extra):
    print("Name:", name)
    print("Extra details:", extra)

create_user("Kamraan", age=22, city="Lahore")
```

Output:

```text
Name: Kamraan
Extra details: {'age': 22, 'city': 'Lahore'}
```

Matching:

```text
name = "Kamraan"
extra = {"age": 22, "city": "Lahore"}
```

---

# 29. Combining `*args` and `**kwargs`

You can use both.

Example:

```python
def example(a, b, *args, **kwargs):
    print("a:", a)
    print("b:", b)
    print("args:", args)
    print("kwargs:", kwargs)

example(1, 2, 3, 4, x=10, y=20)
```

Output:

```text
a: 1
b: 2
args: (3, 4)
kwargs: {'x': 10, 'y': 20}
```

Matching:

```text
a = 1
b = 2
args = (3, 4)
kwargs = {'x': 10, 'y': 20}
```

---

# 30. Important Naming Convention

You can technically write:

```python
def example(*items, **options):
    ...
```

But most Python developers use:

```python
*args
**kwargs
```

This is a strong convention.

```text
*args   -> variable positional arguments
**kwargs -> variable keyword arguments
```

---

# 31. What Types Are `*args` and `**kwargs`?

Inside the function:

```python
*args is a tuple
**kwargs is a dictionary
```

Example:

```python
def test(*args, **kwargs):
    print(type(args))
    print(type(kwargs))

test(1, 2, name="Kamraan")
```

Output:

```text
<class 'tuple'>
<class 'dict'>
```

---

# 32. Positional-Only Parameters

Now we move to a more advanced Python feature.

Sometimes you want to force the caller to use positional arguments only.

That means the caller cannot use parameter names.

Python uses:

```python
/
```

to mark positional-only parameters.

---

# 33. Positional-Only Syntax

Example:

```python
def divide(a, b, /):
    return a / b
```

This works:

```python
print(divide(10, 2))
```

Output:

```text
5.0
```

This does not work:

```python
print(divide(a=10, b=2))
```

Error:

```text
TypeError: divide() got some positional-only arguments passed as keyword arguments
```

Why?

Because `/` means:

> Parameters before `/` must be passed by position only.

---

# 34. Why Use Positional-Only Parameters?

They are useful when parameter names are not important to the caller.

Example:

```python
def add(a, b, /):
    return a + b
```

The user only cares about:

```text
add first thing to second thing
```

The names `a` and `b` are internal details.

This is common in library design.

---

# 35. Mixing Positional-Only and Normal Parameters

Example:

```python
def example(a, b, /, c, d):
    print(a, b, c, d)
```

Here:

```text
a and b are positional-only
c and d are normal
```

This works:

```python
example(1, 2, 3, 4)
```

This also works:

```python
example(1, 2, c=3, d=4)
```

But this does not work:

```python
example(a=1, b=2, c=3, d=4)
```

Because `a` and `b` are positional-only.

---

# 36. Keyword-Only Parameters

Sometimes you want to force the caller to use keyword arguments.

Python uses:

```python
*
```

to mark keyword-only parameters.

Example:

```python
def create_user(name, *, age):
    print(name)
    print(age)
```

This works:

```python
create_user("Kamraan", age=22)
```

This does not work:

```python
create_user("Kamraan", 22)
```

Error:

```text
TypeError: create_user() takes 1 positional argument but 2 were given
```

Why?

Because after `*`, parameters must be passed by keyword.

---

# 37. Why Use Keyword-Only Parameters?

Keyword-only parameters make code clearer.

Compare:

```python
create_user("Kamraan", 22)
```

with:

```python
create_user("Kamraan", age=22)
```

The second one is easier to understand.

It is clear that `22` means age.

---

# 38. Keyword-Only Parameters with Defaults

Example:

```python
def create_user(name, *, age, active=True):
    print("Name:", name)
    print("Age:", age)
    print("Active:", active)

create_user("Kamraan", age=22)
```

Output:

```text
Name: Kamraan
Age: 22
Active: True
```

Override:

```python
create_user("Kamraan", age=22, active=False)
```

Output:

```text
Name: Kamraan
Age: 22
Active: False
```

---

# 39. `*args` Makes Later Parameters Keyword-Only

This is very important.

Example:

```python
def calculate_total(*numbers, tax_rate):
    total = 0

    for number in numbers:
        total = total + number

    return total * tax_rate
```

Call:

```python
result = calculate_total(100, 200, tax_rate=1.1)
print(result)
```

Output:

```text
330.0
```

Because `tax_rate` comes after `*numbers`, it must be passed by keyword.

This does not work:

```python
calculate_total(100, 200, 1.1)
```

Why?

Because `*numbers` collects all positional arguments.

There is no positional slot left for `tax_rate`.

---

# 40. Visual Parameter Matching

```python
def example(a, b, *args, **kwargs):
    print(a)
    print(b)
    print(args)
    print(kwargs)
```

Call:

```python
example(1, 2, 3, 4, x=10, y=20)
```

Matching:

```text
Positional arguments:
1 -> a
2 -> b
3, 4 -> args

Keyword arguments:
x=10, y=20 -> kwargs
```

---

# 41. Full Parameter Order

A very general function can look like this:

```python
def example(pos_only, /, normal, *args, kw_only, **kwargs):
    ...
```

Meaning:

```text
pos_only   -> must be passed by position
normal     -> can be passed by position or keyword
*args      -> collects extra positional arguments
kw_only    -> must be passed by keyword
**kwargs   -> collects extra keyword arguments
```

This is advanced, but useful for job-ready Python.

---

# 42. Full Example

```python
def example(a, b, /, c, d="default", *args, e, f="optional", **kwargs):
    print("a:", a)
    print("b:", b)
    print("c:", c)
    print("d:", d)
    print("args:", args)
    print("e:", e)
    print("f:", f)
    print("kwargs:", kwargs)

example(1, 2, 3, 4, 5, 6, e=7, g=8, h=9)
```

Output:

```text
a: 1
b: 2
c: 3
d: 4
args: (5, 6)
e: 7
f: optional
kwargs: {'g': 8, 'h': 9}
```

Do not worry if this feels heavy.

Read it slowly.

Let’s match it:

```text
1       -> a
2       -> b
3       -> c
4       -> d
5, 6    -> args
e=7     -> e
g=8     -> kwargs
h=9     -> kwargs
```

`f` was not given, so it uses default:

```python
"optional"
```

---

# 43. Unpacking Lists into `*args`

You can also pass a list or tuple into `*args`.

Example:

```python
def add(*numbers):
    total = 0

    for number in numbers:
        total = total + number

    return total

values = [10, 20, 30]

print(add(*values))
```

Output:

```text
60
```

Explanation:

```python
add(*values)
```

is similar to:

```python
add(10, 20, 30)
```

The `*` unpacks the list.

---

# 44. Unpacking Dictionaries into `**kwargs`

Example:

```python
def student(**details):
    print(details)

info = {
    "name": "Kamraan",
    "age": 22
}

student(**info)
```

Output:

```text
{'name': 'Kamraan', 'age': 22}
```

Explanation:

```python
student(**info)
```

is similar to:

```python
student(name="Kamraan", age=22)
```

The `**` unpacks the dictionary.

---

# 45. Practical Use Case: Flexible Total Calculator

```python
def calculate_total(*prices, tax_rate=1.0):
    total = 0

    for price in prices:
        total = total + price

    return total * tax_rate

print(calculate_total(100, 200, 300))
print(calculate_total(100, 200, 300, tax_rate=1.1))
```

Output:

```text
600
660.0
```

Here:

```text
*prices collects any number of prices
tax_rate is keyword-only because it comes after *prices
```

---

# 46. Practical Use Case: Creating a Profile

```python
def create_profile(name, **details):
    print("Name:", name)

    for key, value in details.items():
        print(key, ":", value)

create_profile("Kamraan", age=22, city="Lahore", course="Python")
```

Output:

```text
Name: Kamraan
age : 22
city : Lahore
course : Python
```

This is flexible because extra details can change.

---

# 47. Practical Use Case: Forwarding Arguments

Later, you will write decorators and wrapper functions.

They often use `*args` and `**kwargs`.

Example idea:

```python
def logger(function):
    def wrapper(*args, **kwargs):
        print("Function called")
        return function(*args, **kwargs)
    return wrapper
```

You do not need to fully understand this yet.

Just know that `*args` and `**kwargs` are extremely useful in advanced Python.

---

# 48. When to Use `*args`

Use `*args` when:

```text
the number of positional arguments is unknown
you want to accept many values
you are building flexible utilities
```

Examples:

```python
def total(*numbers):
    ...

def combine_words(*words):
    ...

def log_messages(*messages):
    ...
```

---

# 49. When NOT to Use `*args`

Do not use `*args` when normal parameters would be clearer.

Less clear:

```python
def create_user(*args):
    name = args[0]
    age = args[1]
```

Clearer:

```python
def create_user(name, age):
    ...
```

Explicit is usually better.

---

# 50. When to Use `**kwargs`

Use `**kwargs` when:

```text
you want flexible optional named arguments
you are passing settings or metadata
you do not know all fields in advance
```

Examples:

```python
def create_student(**details):
    ...

def update_settings(**options):
    ...
```

---

# 51. When NOT to Use `**kwargs`

Do not use `**kwargs` when you know the exact fields.

Less clear:

```python
def create_user(**data):
    name = data["name"]
    age = data["age"]
```

Clearer:

```python
def create_user(name, age):
    ...
```

Use flexibility only when it is useful.

---

# 52. Common Beginner Mistake 1

## Mistake

Thinking `*args` is a dictionary.

Incorrect understanding:

```text
*args is a dictionary
```

Correct understanding:

```text
*args is a tuple
**kwargs is a dictionary
```

---

# 53. Common Beginner Mistake 2

## Mistake

Forgetting that `**kwargs` keys are strings.

Example:

```python
def student(**details):
    print(details[name])
```

Error:

```text
NameError: name 'name' is not defined
```

Correct:

```python
print(details["name"])
```

Dictionary keys must be written as strings:

```python
"name"
```

---

# 54. Common Beginner Mistake 3

## Mistake

Passing positional arguments after keyword arguments.

Incorrect:

```python
def create_user(name, age):
    print(name, age)

create_user(name="Kamraan", 22)
```

Error:

```text
SyntaxError: positional argument follows keyword argument
```

Correct:

```python
create_user("Kamraan", age=22)
```

or:

```python
create_user(name="Kamraan", age=22)
```

---

# 55. Common Beginner Mistake 4

## Mistake

Putting required parameters after default parameters.

Incorrect:

```python
def example(a=1, b):
    print(a, b)
```

Error:

```text
SyntaxError: non-default argument follows default argument
```

Correct:

```python
def example(b, a=1):
    print(b, a)
```

---

# 56. Common Beginner Mistake 5

## Mistake

Expecting keyword-only parameters to work positionally.

Incorrect:

```python
def create_user(name, *, age):
    print(name, age)

create_user("Kamraan", 22)
```

Error:

```text
TypeError
```

Correct:

```python
create_user("Kamraan", age=22)
```

---

# 57. Summary Table

| Syntax | Meaning |
|---|---|
| `def f(a, b):` | Normal positional/keyword parameters |
| `def f(a=1):` | Default parameter |
| `def f(*args):` | Collect extra positional arguments into tuple |
| `def f(**kwargs):` | Collect extra keyword arguments into dictionary |
| `def f(a, /):` | `a` is positional-only |
| `def f(*, a):` | `a` is keyword-only |
| `def f(*args, a):` | `a` becomes keyword-only |

---

# 58. Mental Model

```text
Normal parameter
    ↓
accepts one value

Default parameter
    ↓
accepts value or uses default

*args
    ↓
collects extra positional values as tuple

**kwargs
    ↓
collects extra keyword values as dictionary

/
    ↓
parameters before it are positional-only

*
    ↓
parameters after it are keyword-only
```

---

# 59. Practice

Attempt these before moving forward.

Do not look for solutions yet.

---

## Level 1 — Beginner

### Exercise 1

Write a function:

```python
def greet(name="Guest"):
```

Call it twice:

1. With a name.
2. Without a name.

---

### Exercise 2

Write a function:

```python
def introduce(name, age):
```

Call it using keyword arguments in any order.

---

### Exercise 3

Predict the output:

```python
def show(a, b, *extra):
    print(a)
    print(b)
    print(extra)

show(1, 2, 3, 4)
```

---

## Level 2 — Intermediate

### Exercise 4

Write a function:

```python
def add(*numbers):
```

It should return the total of all numbers.

Call it with:

```python
add(1, 2, 3)
add(10, 20, 30, 40)
```

Expected outputs:

```text
6
100
```

---

### Exercise 5

Write a function:

```python
def show_details(**details):
```

It should print every key and value.

Call it with:

```python
show_details(name="Kamraan", age=22, city="Lahore")
```

---

### Exercise 6

Predict the output:

```python
def example(a, b, **extra):
    print(a)
    print(b)
    print(extra)

example(1, 2, x=10, y=20)
```

---

## Level 3 — Challenge

### Exercise 7

Write a function:

```python
def calculate_total(*prices, tax_rate):
```

It should:

```text
add all prices
multiply the total by tax_rate
return the final total
```

Call it like this:

```python
result = calculate_total(100, 200, 300, tax_rate=1.1)
print(result)
```

Expected output:

```text
660.0
```

---

### Exercise 8

Write a function:

```python
def create_profile(name, age, *, active=True, **extra):
```

It should print:

```text
name
age
active
extra
```

Call it once like this:

```python
create_profile("Kamraan", 22, city="Lahore", course="Python")
```

Expected output:

```text
Kamraan
22
True
{'city': 'Lahore', 'course': 'Python'}
```

---

# 60. Interview Questions

---

## Question 1

What is the difference between `*args` and `**kwargs`?

Expected answer:

> `*args` collects extra positional arguments into a tuple. `**kwargs` collects extra keyword arguments into a dictionary.

---

## Question 2

What type is `args` inside a function?

Expected answer:

> A tuple.

---

## Question 3

What type is `kwargs` inside a function?

Expected answer:

> A dictionary.

---

## Question 4

What does this function signature mean?

```python
def example(a, b, /):
    ...
```

Expected answer:

> `a` and `b` must be passed as positional arguments only. They cannot be passed as keyword arguments.

---

## Question 5

What does this function signature mean?

```python
def example(*, a, b):
    ...
```

Expected answer:

> `a` and `b` must be passed as keyword arguments only.

---

## Question 6

Why does this fail?

```python
def calculate_total(*numbers, tax_rate):
    ...

calculate_total(100, 200, 1.1)
```

Expected answer:

> Because `tax_rate` comes after `*numbers`, it is keyword-only. It must be passed as `tax_rate=1.1`.

---

## Question 7

What is the correct order for advanced parameters?

Expected answer:

> Positional-only parameters, normal parameters, `*args`, keyword-only parameters, `**kwargs`.

Example:

```python
def example(pos_only, /, normal, *args, kw_only, **kwargs):
    ...
```

---

## Question 8

When should you avoid `*args` and `**kwargs`?

Expected answer:

> When normal named parameters would make the function clearer and easier to use.

---

# End of Part 7

You now understand:

```text
positional parameters
default parameters
keyword arguments
*args
**kwargs
positional-only parameters
keyword-only parameters
parameter order
practical use cases
```

