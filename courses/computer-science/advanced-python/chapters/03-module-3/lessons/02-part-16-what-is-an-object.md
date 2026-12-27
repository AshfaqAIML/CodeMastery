---
lesson_id: ADVANCED-PYTHON-CH03-L02
title: "Part 16: WHAT IS AN OBJECT?"
chapter_id: ADVANCED-PYTHON-CH03
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 2
original_slug: "part-16-what-is-an-object"
---

**Prerequisites.** None recorded.

---


## 1. Concept

An **object** is a programming concept that represents a “thing” inside your program.

That “thing” can represent something from the real world, such as:

```text
A student
A bank account
A car
A product
An employee
```

Or it can represent something abstract, such as:

```text
A request
A connection
A file
A timer
```

In simple English:

An object is a bundle of data and behavior.


# 2. The Three Parts of an Object

Every object has three important ideas:

```text
1. State
2. Behavior
3. Identity
```

Let’s understand each one slowly.


# 3. State

**State** means:

What the object knows or contains right now.

It is the data stored inside the object.

For example, a student object may know:

```text
Name
Age
Marks
```

Example state:

```text
Name = “Kamraan”
Age = 22
Marks = [80, 90, 70]
```

The state can change over time.

Example:

```text
Before studying:
    Marks = [80, 90, 70]

After new exam:
    Marks = [80, 90, 70, 95]
```

The object is still the same student, but its state changed.


# 4. Behavior

**Behavior** means:

What the object can do.

Behaviors are actions.

For a student object, behaviors might be:

```text
Study()
Attend_class()
Calculate_result()
```

In Python, behaviors attached to objects are called **methods**.

So:

```text
Behavior = method
```

Example:

```text
Student.study()
Student.attend_class()
Student.calculate_result()
```

The parentheses mean:

```text
Perform this action
```


# 5. Identity

**Identity** means:

Each object is a unique thing, even if two objects contain the same data.

Example:

```text
Student 1:
    Name = “Ali”
    Age = 20

Student 2:
    Name = “Ali”
    Age = 20
```

They may have the same state.

But they can still be two different objects.

Just like two real people can have the same name and age, but they are still different people.


# 6. Real-World Analogy: A Person

Think of a real person.

## State

A person has data:

```text
Name
Age
Height
Energy level
```

## Behavior

A person can do things:

```text
Eat()
Sleep()
Walk()
Talk()
```

## Identity

Even if two people have the same name and age, they are still different people.

Objects work similarly.


# 7. Real-World Analogy: A Bank Account

A bank account object may have:

## State

```text
Account_number
Owner_name
Balance
```

## Behavior

```text
Deposit()
Withdraw()
Check_balance()
```

## Identity

Two accounts can both have a balance of 1000, but they are still different accounts.


# 8. Student Object Example

Let’s model a student.

```text
Student Object
├── State
│   ├── name = “Kamraan”
│   ├── age = 22
│   └── marks = [80, 90, 70]
│
└── Behavior
    ├── study()
    ├── attend_class()
    └── calculate_result()
```

This is the core idea of OOP.

Instead of having:

```text
Separate data
Separate functions
```

We combine them:

```text
Object = data + behavior
```


# 9. Attributes

The state variables inside an object are called **attributes**.

So:

```text
Attribute = data belonging to an object
```

For our student:

```text
Name is an attribute
Age is an attribute
Marks is an attribute
```

In Python, we often access attributes using dot notation:

```python
Student.name
Student.age
Student.marks
```

The dot means:

```text
Go inside the object and get this attribute
```


# 10. Methods

The behaviors inside an object are called **methods**.

So:

```text
Method = function belonging to an object
```

For our student:

```text
Study() is a method
Attend_class() is a method
Calculate_result() is a method
```

In Python:

```python
Student.study()
Student.attend_class()
Student.calculate_result()
```


# 11. Attribute vs Method

Very important distinction:

```text
Attribute = what the object has
Method    = what the object can do
```

Examples:

```text
Student.name       -> attribute
Student.study()    -> method
```

Attributes usually do not have parentheses.

Methods usually have parentheses.


# 12. You Have Already Used Objects

This may surprise you.

You have already used objects in Python, even before learning OOP.

Examples:

```text
Strings
Lists
Dictionaries
Sets
```

These are all objects in Python.


# 13. Strings Are Objects

Example:

```python
Name = “kamraan”

Print(name.upper())
```

Output:

```text
KAMRAAN
```

Here:

```text
Name is a string object
Upper() is a method of the string object
```

The string object has behavior.


# 14. Lists Are Objects

Example:

```python
Marks = [80, 90]

Marks.append(70)

Print(marks)
```

Output:

```text
[80, 90, 70]
```

Here:

```text
Marks is a list object
Append() is a method of the list object
```

The list object has:

```text
State: [80, 90, 70]
Behavior: append()
```


# 15. Dictionaries Are Objects

Example:

```python
Student = {
    “name”: “Kamraan”,
    “age”: 22
}

Print(student.get(“name”))
```

Output:

```text
Kamraan
```

Here:

```text
Student is a dictionary object
Get() is a method of the dictionary object
```


# 16. Why This Matters

Python is deeply object-oriented.

When you write:

```python
Name.upper()
```

You are calling a method on an object.

When you write:

```python
Marks.append(70)
```

You are calling a method on an object.

So OOP is not completely new.

You have already been using objects.

Now we will learn how to create our own custom objects.


# 17. Object Thinking

Before writing OOP code, we need to learn object thinking.

For any object, ask:

```text
1. What data does it have?
2. What actions can it perform?
3. How does its state change?
```


# 18. Example: Car Object

## State

```text
Color
Brand
Speed
Fuel
```

## Behavior

```text
Start()
Accelerate()
Brake()
Refuel()
```

Visual:

```text
Car Object
├── State
│   ├── color = “Red”
│   ├── brand = “Toyota”
│   ├── speed = 0
│   └── fuel = 100
│
└── Behavior
    ├── start()
    ├── accelerate()
    ├── brake()
    └── refuel()
```


# 19. Example: Employee Object

## State

```text
Name
Employee_id
Salary
Department
```

## Behavior

```text
Work()
Take_leave()
Calculate_salary()
```

Visual:

```text
Employee Object
├── State
│   ├── name = “Ali”
│   ├── employee_id = 101
│   ├── salary = 50000
│   └── department = “IT”
│
└── Behavior
    ├── work()
    ├── take_leave()
    └── calculate_salary()
```


# 20. Example: Smartphone Object

## State

```text
Brand
Battery_level
Is_on
Contacts
```

## Behavior

```text
Turn_on()
Turn_off()
Make_call()
Send_message()
Charge()
```

Visual:

```text
Smartphone Object
├── State
│   ├── brand = “Android”
│   ├── battery_level = 80
│   ├── is_on = False
│   └── contacts = [“Ali”, “Sara”]
│
└── Behavior
    ├── turn_on()
    ├── turn_off()
    ├── make_call()
    ├── send_message()
    └── charge()
```


# 21. State Can Change

Objects are useful because their state can change over time.

Example:

```text
Smartphone before charging:
    Battery_level = 20

Smartphone after charging:
    Battery_level = 100
```

The object remains the same smartphone.

Only its state changed.


# 22. Behavior Can Change State

Usually, methods change the object’s state.

Example:

```text
Student.study()
```

May change:

```text
Student.knowledge = student.knowledge + 10
```

Example:

```text
Bank_account.deposit(100)
```

May change:

```text
Balance = balance + 100
```

This is the power of objects.

They contain both:

```text
The data
The actions that change the data
```


# 23. Object vs Dictionary

You may think:

Is an object just a dictionary?

There is a similarity.

A dictionary can store data:

```python
Student = {
    “name”: “Kamraan”,
    “age”: 22,
    “marks”: [80, 90, 70]
}
```

But a dictionary is mostly just data.

It does not naturally contain the student’s behavior.

An object bundles:

```text
Data
Behavior
Rules
Validation
Identity
```

So an object is more organized than a plain dictionary.


# 24. Function vs Method

You already know functions:

```python
Def study(student):
    Print(student[“name”], “is studying”)
```

This is a separate function that receives data.

A method belongs to the object:

```python
Student.study()
```

Difference:

```text
Function:     study(student)
Method:       student.study()
```

A method is connected to the object.


# 25. Converting the Student Idea into Python

We will learn the full syntax slowly in upcoming parts.

But let’s look at a preview so you can see how the idea maps to Python.

Do not worry if every keyword is not clear yet.

Focus on the mapping.

```python
Class Student:
    Def __init__(self, name, age, marks):
        Self.name = name
        Self.age = age
        Self.marks = marks

    Def study(self):
        Print(self.name, “is studying”)

    Def attend_class(self):
        Print(self.name, “is attending class”)

    Def calculate_result(self):
        Total = 0

        For mark in self.marks:
            Total = total + mark

        Average = total / len(self.marks)

        If average >= 50:
            Return “Pass”
        Else:
            Return “Fail”
```

Then we can create a student object:

```python
Student = Student(“Kamraan”, 22, [80, 90, 70])
```

Now we can use it:

```python
Student.study()
Student.attend_class()
Result = student.calculate_result()

Print(result)
```

Output:

```text
Kamraan is studying
Kamraan is attending class
Pass
```

Again, we will deeply explain:

```text
Class
__init__
Self
Methods
Attributes
```

In the upcoming parts.

For now, notice the important idea:

```text
The student data and student behavior are together.
```


# 26. Mapping the Concept to the Code

Conceptual object:

```text
Student Object
├── State
│   ├── name
│   ├── age
│   └── marks
│
└── Behavior
    ├── study()
    ├── attend_class()
    └── calculate_result()
```

Python mapping:

```text
State:
    Self.name
    Self.age
    Self.marks

Behavior:
    Study()
    Attend_class()
    Calculate_result()
```

We will fully understand `self` soon.

For now, think of `self` as:

```text
This specific student object
```


# 27. Identity in Python

Let’s understand identity using lists.

```python
A = [1, 2, 3]
B = [1, 2, 3]
```

These lists contain the same data.

So:

```python
Print(a == b)
```

Output:

```text
True
```

But are they the same object?

```python
Print(a is b)
```

Output:

```text
False
```

Why?

Because they are two separate list objects that happen to contain the same values.

Analogy:

```text
Two students can have the same marks.
But they are still two different students.
```


# 28. Same Data vs Same Object

Very important idea:

```text
== checks if values are equal
Is checks if they are the same object
```

Example:

```python
X = [1, 2]
Y = x
```

Now:

```python
Print(x == y)
Print(x is y)
```

Output:

```text
True
True
```

Because `x` and `y` refer to the same list object.

Visual:

```text
X ───► [1, 2]
Y ───► same list object
```

We will study references and mutability deeply later.

For now, just understand:

```text
Objects have identity
```


# 29. Object Diagram

When you see:

```python
Student.name
Student.study()
```

Think:

```text
Student object
    ├── name
    ├── age
    ├── marks
    ├── study()
    ├── attend_class()
    └── calculate_result()
```

The dot connects you to the object.

```text
Student.name
   ↓
Get the name attribute from this student object
```

```text
Student.study()
   ↓
Call the study method on this student object
```


# 30. Common Beginner Mistake 1

## Mistake

Thinking an object is only data.

Incorrect thinking:

```text
Object = dictionary
```

Better understanding:

```text
Object = data + behavior + identity
```

A dictionary can store data.

An object can store data and define behavior.


# 31. Common Beginner Mistake 2

## Mistake

Confusing attributes and methods.

Attribute:

```python
Student.name
```

Method:

```python
Student.study()
```

Attributes describe state.

Methods perform actions.


# 32. Common Beginner Mistake 3

## Mistake

Forgetting parentheses when calling a method.

Incorrect:

```python
Student.study
```

This refers to the method.

It does not run it.

Correct:

```python
Student.study()
```


# 33. Common Beginner Mistake 4

## Mistake

Thinking two objects with the same data are the same object.

Example:

```python
Student1 = {“name”: “Ali”}
Student2 = {“name”: “Ali”}
```

They have the same data.

But they are two different dictionary objects.


# 34. Common Beginner Mistake 5

## Mistake

Thinking OOP means every program must use objects.

OOP is powerful, but not every program needs it.

Simple scripts can use simple functions.

OOP becomes very useful when your program grows and you need to model real-world things.


# 35. Real-World Usage

Objects are used everywhere in Python.

## Web frameworks

```text
Request objects
Response objects
User objects
```

## Game development

```text
Player objects
Enemy objects
Weapon objects
```

## E-commerce

```text
Product objects
Cart objects
Order objects
```

## Banking systems

```text
Account objects
Transaction objects
Payment objects
```


# 36. Mental Model

Keep this mental model:

```text
Object
 ├── State
 │    └── Attributes
 │
 └── Behavior
      └── Methods
```

And:

```text
State = what the object knows
Behavior = what the object can do
Identity = which specific object it is
```


# 37. Practice

Attempt these before moving forward.


## Level 1 — Beginner

### Exercise 1

List three possible attributes for a `Car` object.

Example format:

```text
Color
Brand
Speed
```


### Exercise 2

List three possible methods for a `Car` object.

Example format:

```text
Start()
Brake()
Accelerate()
```


### Exercise 3

For a `BankAccount` object, identify:

```text
State
Behavior
```


## Level 2 — Intermediate

### Exercise 4

You have this list:

```python
Marks = [80, 90]
```

Use a list method to add `70`.

Then print the list.

Which part is the object?

Which part is the method?


### Exercise 5

You have this string:

```python
Name = “kamraan”
```

Use a string method to convert it to uppercase.

Which part is the object?

Which part is the method?


### Exercise 6

Predict the output:

```python
A = [1, 2, 3]
B = [1, 2, 3]

Print(a == b)
Print(a is b)
```

Explain why.


## Level 3 — Challenge

### Exercise 7

Design an object for a `Book`.

Write:

```text
3 attributes
3 methods
```

Example attributes:

```text
Title
Author
Is_available
```

Example methods:

```text
Borrow()
Return_book()
Show_details()
```


### Exercise 8

Design an object for an `OnlineOrder`.

Write:

```text
State
Behavior
```

Think about:

```text
Order_id
Items
Total_price
Payment_status
```

And actions like:

```text
Calculate_total()
Pay()
Cancel()
```


# 38. Interview Questions


## Question 1

What is an object?

Expected answer:

An object is a bundle of state and behavior. It represents a thing in a program.


## Question 2

What is state?

Expected answer:

State is the data an object currently holds. For example, a student’s name, age, and marks.


## Question 3

What is behavior?

Expected answer:

Behavior is what an object can do. In Python, behaviors are called methods.


## Question 4

What is identity?

Expected answer:

Identity means each object is a unique instance, even if two objects have the same data.


## Question 5

What is the difference between an attribute and a method?

Expected answer:

An attribute is data belonging to an object. A method is a function belonging to an object.


## Question 6

What does this mean?

```python
Student.study()
```

Expected answer:

It calls the `study` method on the `student` object.


## Question 7

What is the difference between `==` and `is`?

Expected answer:

`==` checks whether values are equal. `is` checks whether two variables refer to the same object.


## Question 8

Why are objects useful in large programs?

Expected answer:

Objects organize data and behavior together, making code easier to understand, maintain, and expand.


# End of Part 16

You now understand:

```text
What an object is
State
Behavior
Identity
Attributes
Methods
Objects in built-in Python types
How to think in terms of objects
```

