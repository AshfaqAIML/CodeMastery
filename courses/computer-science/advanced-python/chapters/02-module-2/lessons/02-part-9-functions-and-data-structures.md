---
lesson_id: ADVANCED-PYTHON-CH02-L02
title: "Part 9: FUNCTIONS AND DATA STRUCTURES"
chapter_id: ADVANCED-PYTHON-CH02
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 2
original_slug: "part-9-functions-and-data-structures"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

So far, you have learned:

```text
functions receive arguments
functions can return values
lists store multiple items
dictionaries store key-value pairs
strings store text
sets store unique values
tuples store fixed sequences
```

Now we combine them.

This is where Python starts becoming powerful.

Real programs usually do this:

```text
receive data
process data
return updated data
```

And the data is often stored in:

```text
strings
lists
tuples
sets
dictionaries
```

---

# 2. Why This Matters

Most real Python programs work with collections of data.

Examples:

```text
list of students
list of products
dictionary of user details
set of unique email addresses
tuple containing coordinates
string containing user input
```

Functions help you process this data cleanly.

For example:

```python
calculate_average(marks)
find_student(students, "Kamraan")
get_unique_cities(cities)
create_student(name, age)
```

---

# 3. Real-World Analogy

Think of a kitchen worker.

```text
Worker = function
Ingredients = data structures
```

The worker may receive:

```text
a basket of vegetables
a box of eggs
a list of orders
```

The worker processes them and gives back:

```text
chopped vegetables
cooked food
a summary report
```

Functions are the workers.

Data structures are the ingredients.

---

# 4. Functions with Strings

Strings are very common.

Examples:

```text
names
emails
messages
passwords
addresses
```

Important idea:

```text
Strings are immutable.
```

That means you cannot change a string directly.

Instead, functions usually create and return a new string.

---

# 5. Simple String Function

```python
def greet(name):
    return "Hello " + name

message = greet("Kamraan")
print(message)
```

Output:

```text
Hello Kamraan
```

---

# 6. Line-by-Line Explanation

## Line 1

```python
def greet(name):
```

Defines a function that receives one string argument.

---

## Line 2

```python
    return "Hello " + name
```

Creates a new string by joining:

```text
"Hello "
name
```

Then returns it.

---

## Line 3

```python
message = greet("Kamraan")
```

Calls the function.

The returned string is stored in `message`.

---

# 7. String Formatting Example

```python
def format_student(name, age):
    return f"{name} is {age} years old"

print(format_student("Kamraan", 22))
```

Output:

```text
Kamraan is 22 years old
```

`f-strings` make string building easier.

---

# 8. String Validation Function

Example:

```python
def is_valid_email(email):
    return "@" in email and "." in email

print(is_valid_email("kamraan@example.com"))
print(is_valid_email("kamraanexample.com"))
```

Output:

```text
True
False
```

This function returns a boolean.

Very common in real applications.

---

# 9. Counting Vowels

```python
def count_vowels(text):
    count = 0

    for char in text:
        if char in "aeiouAEIOU":
            count = count + 1

    return count

print(count_vowels("Python"))
```

Output:

```text
1
```

---

# 10. Important String Idea

This does not modify the original string:

```python
name = "kamraan"
name.upper()
print(name)
```

Output:

```text
kamraan
```

Why?

Because `upper()` returns a new string.

It does not change `name`.

Correct:

```python
name = "kamraan"
name = name.upper()
print(name)
```

Output:

```text
KAMRAAN
```

---

# 11. Functions with Lists

Lists are extremely important.

Examples:

```python
marks = [80, 90, 70]
names = ["Ali", "Sara", "Kamraan"]
prices = [100, 250, 50]
```

Functions often:

```text
accept lists
loop through lists
calculate values from lists
return lists
modify lists
```

---

# 12. Function That Accepts a List

```python
def show_marks(marks):
    for mark in marks:
        print(mark)

marks = [80, 90, 70]
show_marks(marks)
```

Output:

```text
80
90
70
```

---

# 13. Function That Calculates Total

```python
def calculate_total(numbers):
    total = 0

    for number in numbers:
        total = total + number

    return total

marks = [80, 90, 70]
total = calculate_total(marks)
print(total)
```

Output:

```text
240
```

---

# 14. Line-by-Line Explanation

## Function Definition

```python
def calculate_total(numbers):
```

This function expects a list of numbers.

---

## Initial Total

```python
    total = 0
```

We start from zero.

---

## Loop

```python
    for number in numbers:
        total = total + number
```

For each number in the list, add it to `total`.

---

## Return

```python
    return total
```

Send the final total back.

---

# 15. Function That Calculates Average

This is one of the most useful beginner functions.

```python
def calculate_average(numbers):
    total = 0

    for number in numbers:
        total = total + number

    average = total / len(numbers)
    return average

marks = [80, 90, 70]
result = calculate_average(marks)
print(result)
```

Output:

```text
80.0
```

---

# 16. Execution Flow

Call:

```python
calculate_average([80, 90, 70])
```

Inside function:

```text
numbers = [80, 90, 70]
total = 0

number = 80
total = 80

number = 90
total = 170

number = 70
total = 240

len(numbers) = 3

average = 240 / 3 = 80.0

return 80.0
```

---

# 17. Safer Average Function

What if the list is empty?

```python
def calculate_average(numbers):
    if len(numbers) == 0:
        return 0

    total = 0

    for number in numbers:
        total = total + number

    return total / len(numbers)

print(calculate_average([]))
```

Output:

```text
0
```

This avoids division by zero.

---

# 18. Function That Returns a List

Example:

```python
def get_passing_students(marks):
    passing = []

    for mark in marks:
        if mark >= 50:
            passing.append(mark)

    return passing

results = get_passing_students([80, 40, 70, 30, 60])
print(results)
```

Output:

```text
[80, 70, 60]
```

---

# 19. Function That Returns Names Based on Marks

```python
def get_passing_students(students):
    passing = []

    for student in students:
        if student["marks"] >= 50:
            passing.append(student["name"])

    return passing

students = [
    {"name": "Ali", "marks": 80},
    {"name": "Sara", "marks": 40},
    {"name": "Kamraan", "marks": 70}
]

print(get_passing_students(students))
```

Output:

```text
['Ali', 'Kamraan']
```

This is very common: a list of dictionaries.

---

# 20. Function That Modifies a List

```python
def add_mark(marks, new_mark):
    marks.append(new_mark)

marks = [80, 90]
add_mark(marks, 70)

print(marks)
```

Output:

```text
[80, 90, 70]
```

The original list changed.

Why?

Because lists are mutable.

---

# 21. Important Idea: Functions Can Modify Mutable Objects

When you pass a list to a function, the function can modify the same list.

Visual idea:

```text
outside:
marks ───► [80, 90]

function call:
numbers ──► [80, 90]

both refer to the same list object
```

So when the function does:

```python
numbers.append(70)
```

the outside list changes too.

---

# 22. But Reassigning the Parameter Does Not Change the Original List

This is very important.

```python
def reset_marks(marks):
    marks = []

original_marks = [80, 90, 70]
reset_marks(original_marks)

print(original_marks)
```

Output:

```text
[80, 90, 70]
```

Why?

Because inside the function:

```python
marks = []
```

makes the local variable `marks` refer to a new empty list.

It does not change the outside list.

---

# 23. Mutation vs Reassignment

## Mutation changes the object

```python
marks.append(70)
```

This changes the list itself.

## Reassignment changes the local variable

```python
marks = []
```

This makes the local name point to a new list.

It does not affect the original list outside.

We will study this deeply later in references and mutability.

For now, remember:

```text
modifying list contents can affect outside list
reassigning parameter usually does not affect outside list
```

---

# 24. Common List Mistake: Returning `append()`

Incorrect:

```python
def add_item(items, value):
    return items.append(value)
```

Why is this wrong?

Because `append()` returns `None`.

Correct:

```python
def add_item(items, value):
    items.append(value)
    return items
```

Or better, if you do not want to modify the original list:

```python
def add_item(items, value):
    new_items = items.copy()
    new_items.append(value)
    return new_items
```

---

# 25. Functions with Tuples

Tuples are ordered and immutable.

Example:

```python
point = (3, 4)
```

Useful for fixed data.

---

# 26. Function That Accepts a Tuple

```python
def show_point(point):
    x = point[0]
    y = point[1]

    print("x:", x)
    print("y:", y)

point = (3, 4)
show_point(point)
```

Output:

```text
x: 3
y: 4
```

---

# 27. Function That Returns Multiple Values

You already saw this, but it is important here.

```python
def get_student():
    return "Kamraan", 22

name, age = get_student()

print(name)
print(age)
```

Output:

```text
Kamraan
22
```

Technically, the function returns a tuple:

```python
("Kamraan", 22)
```

---

# 28. Tuple Records in a List

Example:

```python
students = [
    ("Ali", 80),
    ("Sara", 90),
    ("Kamraan", 70)
]

def get_average(students):
    total = 0

    for name, marks in students:
        total = total + marks

    return total / len(students)

print(get_average(students))
```

Output:

```text
80.0
```

---

# 29. Why Use Tuples?

Use tuples when data should not change.

Examples:

```text
coordinates
date values
database record snapshot
fixed configuration
```

Lists are for changeable collections.

Tuples are for fixed collections.

---

# 30. Functions with Sets

Sets store unique values.

Example:

```python
cities = {"Lahore", "Karachi"}
```

Sets are useful for:

```text
removing duplicates
checking membership
unique collections
```

---

# 31. Function That Removes Duplicates

```python
def get_unique(items):
    return set(items)

cities = ["Lahore", "Karachi", "Lahore", "Islamabad"]
unique_cities = get_unique(cities)

print(unique_cities)
```

Possible output:

```text
{'Lahore', 'Karachi', 'Islamabad'}
```

Order may vary because sets are unordered.

---

# 32. Function That Checks Membership

```python
def has_permission(permissions, required):
    return required in permissions

permissions = {"read", "write"}

print(has_permission(permissions, "read"))
print(has_permission(permissions, "delete"))
```

Output:

```text
True
False
```

Sets are very fast for membership checks.

---

# 33. Function That Returns Unique Words

```python
def get_unique_words(words):
    return set(words)

words = ["apple", "banana", "apple", "mango"]
print(get_unique_words(words))
```

Possible output:

```text
{'apple', 'banana', 'mango'}
```

---

# 34. Functions with Dictionaries

Dictionaries are extremely important in real Python.

Example:

```python
student = {
    "name": "Kamraan",
    "age": 22,
    "marks": 80
}
```

Functions often:

```text
accept dictionaries
read dictionary values
update dictionaries
return dictionaries
```

---

# 35. Function That Accepts a Dictionary

```python
def show_student(student):
    print("Name:", student["name"])
    print("Age:", student["age"])

student = {
    "name": "Kamraan",
    "age": 22
}

show_student(student)
```

Output:

```text
Name: Kamraan
Age: 22
```

---

# 36. Safer Dictionary Access

If a key may be missing, use `.get()`.

```python
def show_student(student):
    print("Name:", student.get("name"))
    print("Age:", student.get("age"))

student = {
    "name": "Kamraan"
}

show_student(student)
```

Output:

```text
Name: Kamraan
Age: None
```

If you use:

```python
student["age"]
```

and `age` is missing, you get:

```text
KeyError
```

---

# 37. Function That Returns a Dictionary

```python
def create_student(name, age):
    return {
        "name": name,
        "age": age
    }

student = create_student("Kamraan", 22)
print(student)
```

Output:

```text
{'name': 'Kamraan', 'age': 22}
```

This is a very common pattern.

---

# 38. Function That Updates a Dictionary

```python
def update_marks(student, new_marks):
    student["marks"] = new_marks

student = {
    "name": "Kamraan",
    "marks": 70
}

update_marks(student, 85)
print(student)
```

Output:

```text
{'name': 'Kamraan', 'marks': 85}
```

The original dictionary is modified.

Dictionaries are mutable.

---

# 39. Function That Searches a Dictionary

You asked for a function like:

```python
find_student(students, name)
```

Let’s build it carefully.

Suppose we have:

```python
students = [
    {"name": "Ali", "marks": 80},
    {"name": "Sara", "marks": 90},
    {"name": "Kamraan", "marks": 70}
]
```

We want to find a student by name.

---

# 40. `find_student` Function

```python
def find_student(students, name):
    for student in students:
        if student["name"] == name:
            return student

    return None
```

Call:

```python
students = [
    {"name": "Ali", "marks": 80},
    {"name": "Sara", "marks": 90},
    {"name": "Kamraan", "marks": 70}
]

result = find_student(students, "Kamraan")
print(result)
```

Output:

```text
{'name': 'Kamraan', 'marks': 70}
```

---

# 41. Line-by-Line Explanation of `find_student`

## Line 1

```python
def find_student(students, name):
```

This function receives:

```text
students: list of dictionaries
name: string to search for
```

---

## Line 2

```python
    for student in students:
```

Loop through each student dictionary.

---

## Line 3

```python
        if student["name"] == name:
```

Check if the current student's name matches the target name.

---

## Line 4

```python
            return student
```

If found, return that dictionary immediately.

---

## Line 5

```python
    return None
```

If the loop finishes and no student was found, return `None`.

---

# 42. Execution Flow of `find_student`

Call:

```python
find_student(students, "Kamraan")
```

Execution:

```text
student = {"name": "Ali", "marks": 80}
Ali != Kamraan
continue

student = {"name": "Sara", "marks": 90}
Sara != Kamraan
continue

student = {"name": "Kamraan", "marks": 70}
Kamraan == Kamraan
return {"name": "Kamraan", "marks": 70}
```

---

# 43. Using the Found Student

```python
student = find_student(students, "Sara")

if student is None:
    print("Student not found")
else:
    print("Name:", student["name"])
    print("Marks:", student["marks"])
```

Output:

```text
Name: Sara
Marks: 90
```

---

# 44. Function That Adds a Student

```python
def add_student(students, name, marks):
    student = {
        "name": name,
        "marks": marks
    }

    students.append(student)
```

Use:

```python
students = [
    {"name": "Ali", "marks": 80}
]

add_student(students, "Kamraan", 70)
print(students)
```

Output:

```text
[{'name': 'Ali', 'marks': 80}, {'name': 'Kamraan', 'marks': 70}]
```

The original list is modified.

---

# 45. Function That Deletes a Student

```python
def delete_student(students, name):
    for student in students:
        if student["name"] == name:
            students.remove(student)
            return True

    return False
```

Use:

```python
students = [
    {"name": "Ali", "marks": 80},
    {"name": "Sara", "marks": 90}
]

delete_student(students, "Ali")
print(students)
```

Output:

```text
[{'name': 'Sara', 'marks': 90}]
```

---

# 46. Function That Updates a Student

```python
def update_student(students, name, new_marks):
    student = find_student(students, name)

    if student is not None:
        student["marks"] = new_marks
        return True

    return False
```

Use:

```python
students = [
    {"name": "Ali", "marks": 80},
    {"name": "Sara", "marks": 90}
]

update_student(students, "Ali", 95)
print(students)
```

Output:

```text
[{'name': 'Ali', 'marks': 95}, {'name': 'Sara', 'marks': 90}]
```

This uses one function inside another.

That is good design.

---

# 47. Function That Calculates Student Average

```python
def calculate_student_average(student):
    marks = student["marks"]

    total = 0

    for mark in marks:
        total = total + mark

    return total / len(marks)
```

Use:

```python
student = {
    "name": "Kamraan",
    "marks": [80, 90, 70]
}

average = calculate_student_average(student)
print(average)
```

Output:

```text
80.0
```

---

# 48. Function That Builds a Report

```python
def build_report(student):
    name = student["name"]
    average = calculate_student_average(student)

    if average >= 50:
        status = "Pass"
    else:
        status = "Fail"

    return {
        "name": name,
        "average": average,
        "status": status
    }
```

Use:

```python
student = {
    "name": "Kamraan",
    "marks": [80, 90, 70]
}

report = build_report(student)
print(report)
```

Output:

```text
{'name': 'Kamraan', 'average': 80.0, 'status': 'Pass'}
```

This function returns a dictionary.

Very useful pattern.

---

# 49. Functions Should Usually Do One Thing

Compare these two ideas.

Less ideal:

```python
def process_student(student):
    # calculate average
    # print report
    # save to file
    # send email
```

Better:

```python
def calculate_average(student):
    ...

def build_report(student):
    ...

def save_report(report):
    ...
```

Small functions are easier to understand.

---

# 50. Passing Data Structures Into Functions

You can pass any data structure:

```python
def process_string(text):
    ...

def process_list(items):
    ...

def process_tuple(coordinates):
    ...

def process_set(unique_items):
    ...

def process_dict(data):
    ...
```

The function does not care what the variable was called outside.

Example:

```python
def calculate_total(numbers):
    total = 0

    for number in numbers:
        total = total + number

    return total

marks = [80, 90, 70]
total = calculate_total(marks)
```

Inside the function:

```text
numbers refers to the list passed in
```

---

# 51. Returning Data Structures

Functions can return:

```text
strings
numbers
booleans
lists
tuples
sets
dictionaries
```

Examples:

```python
return "Hello"
return 10
return True
return [1, 2, 3]
return ("Kamraan", 22)
return {"name": "Kamraan"}
```

This makes functions flexible.

---

# 52. Common Beginner Mistake 1

## Mistake

Forgetting that strings are immutable.

Incorrect expectation:

```python
name = "kamraan"
name.upper()
print(name)
```

Output:

```text
kamraan
```

Correct:

```python
name = "kamraan"
name = name.upper()
print(name)
```

Output:

```text
KAMRAAN
```

---

# 53. Common Beginner Mistake 2

## Mistake

Expecting `append()` to return the list.

Incorrect:

```python
def add_item(items, value):
    return items.append(value)
```

This returns `None`.

Correct:

```python
def add_item(items, value):
    items.append(value)
    return items
```

---

# 54. Common Beginner Mistake 3

## Mistake

Using dictionary keys that may not exist.

Risky:

```python
print(student["age"])
```

Safer:

```python
print(student.get("age"))
```

If key is missing:

```text
student["age"] -> KeyError
student.get("age") -> None
```

---

# 55. Common Beginner Mistake 4

## Mistake

Printing instead of returning when the result is needed later.

Incorrect:

```python
def calculate_average(numbers):
    total = sum(numbers)
    print(total / len(numbers))
```

Correct:

```python
def calculate_average(numbers):
    total = sum(numbers)
    return total / len(numbers)
```

Now you can use the average in other logic.

---

# 56. Common Beginner Mistake 5

## Mistake

Making functions too large.

Less ideal:

```python
def manage_students():
    # add
    # delete
    # update
    # search
    # average
    # report
```

Better:

```python
def add_student():
    ...

def delete_student():
    ...

def update_student():
    ...

def find_student():
    ...
```

Small functions are easier to debug.

---

# 57. Real-World Usage

This pattern appears everywhere.

## E-commerce

```python
def calculate_cart_total(products):
    ...
```

## Student systems

```python
def find_student(students, name):
    ...
```

## User accounts

```python
def create_user(name, email):
    return {
        "name": name,
        "email": email
    }
```

## Analytics

```python
def calculate_average_sales(sales):
    ...
```

---

# 58. Mental Model

```text
Function
   ↓
receives data
   ↓
processes data
   ↓
returns data or modifies data
```

Data structures:

```text
string  -> text
list    -> ordered mutable collection
tuple   -> ordered immutable collection
set     -> unique collection
dict    -> key-value collection
```

---

# 59. Practice

Attempt these before moving forward.

Do not worry if they feel challenging.

That is normal.

---

## Level 1 — Beginner

### Exercise 1

Write a function:

```python
def count_words(text):
```

It should return the number of words in a string.

Hint: use `split()`.

Example call:

```python
count_words("I love Python")
```

Expected result:

```text
3
```

---

### Exercise 2

Write a function:

```python
def get_total(numbers):
```

It should return the total of all numbers in a list.

Call it with:

```python
[10, 20, 30]
```

Expected result:

```text
60
```

---

### Exercise 3

Write a function:

```python
def show_student(student):
```

It receives a dictionary:

```python
{
    "name": "Kamraan",
    "age": 22
}
```

It should print the name and age.

---

## Level 2 — Intermediate

### Exercise 4

Write a function:

```python
def calculate_average(numbers):
```

It should return the average of a list of numbers.

If the list is empty, return `0`.

---

### Exercise 5

Write a function:

```python
def find_student(students, name):
```

It should return the student dictionary if found.

If not found, return `None`.

Use this data:

```python
students = [
    {"name": "Ali", "marks": 80},
    {"name": "Sara", "marks": 90},
    {"name": "Kamraan", "marks": 70}
]
```

---

### Exercise 6

Write a function:

```python
def get_unique_cities(cities):
```

It should return a set of unique cities.

Call it with:

```python
["Lahore", "Karachi", "Lahore", "Islamabad"]
```

---

## Level 3 — Challenge

### Exercise 7

Build small function-based student helpers.

Use this structure:

```python
students = []
```

Write these functions:

```python
def add_student(students, name, marks):
    ...

def find_student(students, name):
    ...

def update_student(students, name, new_marks):
    ...

def delete_student(students, name):
    ...

def calculate_average(students):
    ...
```

`calculate_average(students)` should calculate the average marks of all students.

---

### Exercise 8

Write a function:

```python
def get_top_student(students):
```

It should return the student with the highest marks.

Use this data:

```python
students = [
    {"name": "Ali", "marks": 80},
    {"name": "Sara", "marks": 95},
    {"name": "Kamraan", "marks": 70}
]
```

Expected result:

```text
{'name': 'Sara', 'marks': 95}
```

---

### Exercise 9

Write a function:

```python
def build_report(student):
```

It receives:

```python
{
    "name": "Kamraan",
    "marks": [80, 90, 70]
}
```

It should return:

```python
{
    "name": "Kamraan",
    "average": 80.0,
    "status": "Pass"
}
```

If average is 50 or more, status is `"Pass"`.

Otherwise, status is `"Fail"`.

---

# 60. Interview Questions

---

## Question 1

How do functions work with lists?

Expected answer:

> A function can receive a list as an argument, loop through it, calculate values, modify it, or return a new list.

---

## Question 2

Why are strings treated differently from lists?

Expected answer:

> Strings are immutable, so they cannot be changed directly. Functions usually return a new string.

---

## Question 3

What happens if a function modifies a list passed as an argument?

Expected answer:

> The original list may change because lists are mutable and the function can refer to the same list object.

---

## Question 4

What is the difference between modifying a list and reassigning it inside a function?

Expected answer:

> Modifying, such as using `append()`, changes the list object. Reassigning, such as `items = []`, only changes the local variable inside the function.

---

## Question 5

Why is `.get()` useful for dictionaries?

Expected answer:

> It safely accesses a key without raising an error if the key is missing.

---

## Question 6

When would you use a set instead of a list?

Expected answer:

> When you need unique values or fast membership checking.

---

## Question 7

When would you use a tuple instead of a list?

Expected answer:

> When the data should remain fixed and not be modified.

---

## Question 8

Why is it useful for functions to return dictionaries?

Expected answer:

> Dictionaries allow functions to return structured data with meaningful keys.

---

# End of Part 9

You now understand how functions work with:

```text
strings
lists
tuples
sets
dictionaries
```

and how to write useful functions such as:

```text
calculate_average()
find_student()
update_student()
build_report()
get_unique_cities()
```

