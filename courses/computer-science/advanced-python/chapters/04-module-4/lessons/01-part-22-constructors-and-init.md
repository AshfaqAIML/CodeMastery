---
lesson_id: ADVANCED-PYTHON-CH04-L01
title: "Part 22: CONSTRUCTORS AND `__init__`"
chapter_id: ADVANCED-PYTHON-CH04
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 1
original_slug: "part-22-constructors-and-init"
---

**Prerequisites.** None recorded.

---


## 1. Concept

A **constructor** is a special method that runs automatically when an object is created.

Its job is to prepare the object.

In Python, the most common constructor-like method is:

```python
__init__
```

It is usually called the **initializer**, but most programmers call it the constructor.

In simple English:

`__init__` sets up the object when it is born.


# 2. Why `__init__` Exists

Earlier, we created objects like this:

```python
Class Student:
    Pass

Student1 = Student()
Student1.name = “Ali”
Student1.age = 22
```

This works, but it has problems.

## Problem 1: You may forget attributes

```python
Student2 = Student()
Student2.name = “Sara”
```

Maybe you forgot:

```python
Student2.age
```

Now `student2` is incomplete.


## Problem 2: Objects can be inconsistent

One object may have:

```text
Name
Age
```

Another object may have:

```text
Name
Age
City
```

Another may have:

```text
Name only
```

This becomes messy in large programs.


## Problem 3: Setup code is separated from object creation

You have to remember:

```text
Create object
Then set name
Then set age
Then set marks
Then validate data
```

This is error-prone.


# 3. The Solution

Use `__init__`.

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age
```

Now every `Student` object is created with:

```text
Name
Age
```

You cannot accidentally create a student without providing those values.


# 4. Real-World Analogy

Think of a newborn baby in a hospital.

When a baby is born, the hospital immediately records:

```text
Name
Date of birth
Weight
Parent details
```

The baby does not exist fully in the system without that basic information.

`__init__` is like that registration process.

It prepares the object at the moment of creation.


# 5. Another Analogy

Think of ordering a custom car.

When the factory creates the car, it may automatically install:

```text
Engine
Wheels
Color
Seats
```

You do not build the car and then manually attach wheels later.

The factory setup is like `__init__`.


# 6. Syntax

```python
Class ClassName:

    Def __init__(self, parameters):
        Self.attribute = value
```

Example:

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age
```


# 7. What Does `__init__` Mean?

`__init__` is a special method name.

It has double underscores before and after:

```text
__init__
```

These double underscores are often called:

```text
Dunder
```

So `__init__` is also called:

```text
Dunder init
```

Special methods like `__init__` are used by Python internally.

You usually do not call them directly.

Python calls them automatically.


# 8. Smallest Example

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age

Student = Student(“Ali”, 22)

Print(student.name)
Print(student.age)
```

Output:

```text
Ali
22
```


# 9. Line-by-Line Explanation

## Line 1

```python
Class Student:
```

This creates a class called `Student`.

It is the blueprint.


## Line 3

```python
    Def __init__(self, name, age):
```

This defines the special `__init__` method.

It will run automatically when a `Student` object is created.

Parameters:

```text
Self
Name
Age
```

`self` receives the new object being created.

`name` and `age` receive the values passed when creating the object.


## Line 4

```python
        Self.name = name
```

This stores the `name` value inside the object.

We will explain this line in extreme detail soon.


## Line 5

```python
        Self.age = age
```

This stores the `age` value inside the object.


## Line 7

```python
Student = Student(“Ali”, 22)
```

This creates a new `Student` object.

Python automatically calls:

```python
__init__
```

And passes:

```text
Self = the new object
Name = “Ali”
Age = 22
```


## Lines 9–10

```python
Print(student.name)
Print(student.age)
```

These read the attributes from the object.

Output:

```text
Ali
22
```


# 10. What Happens When You Write `Student(“Ali”, 22)`?

This line:

```python
Student = Student(“Ali”, 22)
```

Does several things.


## Step 1: Python creates a new empty Student object

Conceptually:

```text
New Student object is created
```

At this point, the object exists, but it may not have useful data yet.


## Step 2: Python calls `__init__` automatically

Python does roughly this:

```text
__init__(new_object, “Ali”, 22)
```

Inside `__init__`:

```python
Self = new_object
Name = “Ali”
Age = 22
```


## Step 3: Attributes are assigned

```python
Self.name = name
Self.age = age
```

This becomes:

```python
New_object.name = “Ali”
New_object.age = 22
```


## Step 4: The completed object is assigned to `student`

```python
Student = new_object
```

Now:

```text
Student refers to the initialized object
```


# 11. Visual Execution Flow

```text
Student = Student(“Ali”, 22)
              ↓
        Create new Student object
              ↓
        Call __init__(self, “Ali”, 22)
              ↓
        Self.name = “Ali”
              ↓
        Self.age = 22
              ↓
        Object is ready
              ↓
        Student refers to that object
```


# 12. Deep Explanation of `self.name = name`

This line confuses many beginners:

```python
Self.name = name
```

Let’s break it into two sides.


## Left Side

```python
Self.name
```

This means:

```text
The attribute called name belonging to the current object
```

If the current object is the new student, then:

```text
Self.name means this student’s name attribute
```


## Right Side

```python
Name
```

This is the parameter.

It is a local variable inside `__init__`.

When we call:

```python
Student(“Ali”, 22)
```

The parameter becomes:

```python
Name = “Ali”
```


## Full Meaning

```python
Self.name = name
```

Means:

```text
Take the value from the parameter name.
Store it inside the object’s name attribute.
```

So if:

```python
Name = “Ali”
```

Then:

```python
Self.name = name
```

Becomes conceptually:

```python
Self.name = “Ali”
```


# 13. Very Important: Left Side and Right Side Are Different

In this line:

```python
Self.name = name
```

The two `name` words are not the same thing.

```text
Self.name  -> attribute inside the object
Name       -> local parameter inside __init__
```

Visual:

```text
Inside __init__:

Parameter:
    Name = “Ali”

Object:
    Self.name = ?

Assignment:
    Self.name = name
         ↓
    Self.name = “Ali”
```


# 14. What If You Forget `self.`?

Incorrect:

```python
Class Student:

    Def __init__(self, name, age):
        Name = name
        Age = age
```

This does not store attributes on the object.

Why?

Because:

```python
Name = name
```

Just assigns the local variable to itself.

It does not create:

```python
Self.name
```

Correct:

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age
```


# 15. Example Showing the Mistake

```python
Class Student:

    Def __init__(self, name, age):
        Name = name
        Age = age

Student = Student(“Ali”, 22)

Print(student.name)
```

Error:

```text
AttributeError: ‘Student’ object has no attribute ‘name’
```

Why?

Because `self.name` was never created.

Correct version:

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age
```


# 16. Creating Multiple Objects

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age

Student1 = Student(“Ali”, 20)
Student2 = Student(“Sara”, 22)

Print(student1.name)
Print(student1.age)

Print(student2.name)
Print(student2.age)
```

Output:

```text
Ali
20
Sara
22
```

Each object gets its own attributes.


# 17. Visualizing Multiple Objects

```text
Student1 object
├── name = “Ali”
└── age = 20

Student2 object
├── name = “Sara”
└── age = 22
```

They are separate.

The class is the same.

The data is different.


# 18. `__init__` Can Have Many Parameters

Example:

```python
Class Student:

    Def __init__(self, name, age, city):
        Self.name = name
        Self.age = age
        Self.city = city

Student = Student(“Kamraan”, 22, “Lahore”)

Print(student.name)
Print(student.age)
Print(student.city)
```

Output:

```text
Kamraan
22
Lahore
```


# 19. `__init__` With Default Values

You can use default parameters.

Example:

```python
Class Student:

    Def __init__(self, name, age, school=”ABC School”):
        Self.name = name
        Self.age = age
        Self.school = school

Student1 = Student(“Ali”, 20)
Student2 = Student(“Sara”, 22, “XYZ Academy”)

Print(student1.school)
Print(student2.school)
```

Output:

```text
ABC School
XYZ Academy
```


# 20. `__init__` Can Create Lists and Dictionaries

Example:

```python
Class Student:

    Def __init__(self, name):
        Self.name = name
        Self.marks = []

Student1 = Student(“Ali”)
Student2 = Student(“Sara”)

Student1.marks.append(80)
Student1.marks.append(90)

Print(student1.marks)
Print(student2.marks)
```

Output:

```text
[80, 90]
[]
```

Each object gets its own separate `marks` list.


# 21. Why This Is Better Than Manual Attributes

Manual way:

```python
Student1 = Student()
Student1.name = “Ali”
Student1.age = 22
Student1.marks = []
```

With `__init__`:

```python
Student1 = Student(“Ali”, 22)
```

The second version is:

```text
Shorter
Safer
Clearer
More consistent
```

Every object is initialized properly.


# 22. Validation Inside `__init__`

You can check values when the object is created.

Example:

```python
Class Student:

    Def __init__(self, name, age):
        If age < 0:
            Raise ValueError(“Age cannot be negative”)

        Self.name = name
        Self.age = age
```

Now this fails immediately:

```python
Student = Student(“Ali”, -5)
```

Error:

```text
ValueError: Age cannot be negative
```

This prevents invalid objects from being created.


# 23. Example With Methods

`__init__` prepares the data.

Methods use the data.

```python
Class Student:

    Def __init__(self, name, marks):
        Self.name = name
        Self.marks = marks

    Def calculate_average(self):
        Total = 0

        For mark in self.marks:
            Total = total + mark

        Return total / len(self.marks)

Student = Student(“Kamraan”, [80, 90, 70])

Print(student.calculate_average())
```

Output:

```text
80.0
```


# 24. Execution Flow of the Full Example

Code:

```python
Student = Student(“Kamraan”, [80, 90, 70])
```

Execution:

```text
Step 1:
Python creates a new Student object.

Step 2:
Python calls __init__.

Self = new object
Name = “Kamraan”
Marks = [80, 90, 70]

Step 3:
Self.name = name
Self.marks = marks

Step 4:
The initialized object is assigned to student.
```

Then:

```python
Student.calculate_average()
```

Execution:

```text
Self = student
Self.marks = [80, 90, 70]

Total = 80 + 90 + 70 = 240
Average = 240 / 3 = 80.0
```


# 25. Do You Call `__init__` Yourself?

Usually, no.

You create the object like this:

```python
Student = Student(“Ali”, 22)
```

Python calls `__init__` automatically.

You usually do not write:

```python
Student.__init__(“Ali”, 22)
```

That is not the normal way.


# 26. What Does `__init__` Return?

`__init__` should not return a value.

Its job is to initialize the object.

This is incorrect style:

```python
Def __init__(self, name):
    Return name
```

Python expects `__init__` to return `None`.

If you return something else, Python may raise an error.

Correct:

```python
Def __init__(self, name):
    Self.name = name
```


# 27. Constructor vs Initializer

In many languages, people say:

```text
Constructor
```

In Python, `__init__` is technically an initializer.

But almost everyone understands:

```text
__init__ = constructor-like method
```

For interviews and normal conversation, you can say:

`__init__` is the constructor method used to initialize an object.

If you want to be technically precise:

Object creation involves `__new__`, and `__init__` initializes the newly created object.

As a beginner, you do not need `__new__` yet.


# 28. Common Beginner Mistake 1

## Mistake

Forgetting `self` in `__init__`.

Incorrect:

```python
Class Student:

    Def __init__(name, age):
        Self.name = name
        Self.age = age
```

This is wrong because the first parameter should receive the object.

Correct:

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age
```


# 29. Common Beginner Mistake 2

## Mistake

Writing `name = name` instead of `self.name = name`.

Incorrect:

```python
Def __init__(self, name):
    Name = name
```

Correct:

```python
Def __init__(self, name):
    Self.name = name
```


# 30. Common Beginner Mistake 3

## Mistake

Forgetting to pass required arguments.

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age

Student = Student(“Ali”)
```

Error:

```text
TypeError: Student.__init__() missing 1 required positional argument: ‘age’
```

Correct:

```python
Student = Student(“Ali”, 22)
```


# 31. Common Beginner Mistake 4

## Mistake

Passing arguments in the wrong order.

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age

Student = Student(22, “Ali”)
```

This does not crash, but it is logically wrong.

Now:

```text
Student.name = 22
Student.age = “Ali”
```

Correct:

```python
Student = Student(“Ali”, 22)
```

Or use keyword arguments:

```python
Student = Student(age=22, name=”Ali”)
```


# 32. Common Beginner Mistake 5

## Mistake

Creating attributes outside `__init__` unnecessarily.

Messy:

```python
Class Student:

    Def __init__(self, name):
        Self.name = name

Student1 = Student(“Ali”)
Student1.age = 22
```

Now some objects may have `age`, others may not.

Better:

```python
Class Student:

    Def __init__(self, name, age):
        Self.name = name
        Self.age = age
```

This gives every object a clear structure.


# 33. Real-World Usage

Almost every real Python class uses `__init__`.

Examples:

## Bank Account

```python
Class BankAccount:

    Def __init__(self, owner, balance):
        Self.owner = owner
        Self.balance = balance
```

## Product

```python
Class Product:

    Def __init__(self, name, price):
        Self.name = name
        Self.price = price
```

## User

```python
Class User:

    Def __init__(self, username, email):
        Self.username = username
        Self.email = email
```


# 34. Mental Model

```text
Class
  ↓
Blueprint

Student(“Ali”, 22)
  ↓
Create object
  ↓
Call __init__
  ↓
Set attributes
  ↓
Object ready
```

And:

```text
Self.name = name
     ↓
Store parameter value into object attribute
```


# 35. Practice

Attempt these before moving forward.


## Level 1 — Beginner

### Exercise 1

Create a class:

```python
Car
```

Add an `__init__` method that accepts:

```text
Brand
Color
```

Store them as attributes.

Create a car object and print both attributes.


### Exercise 2

Create a class:

```python
Phone
```

Add `__init__` with:

```text
Brand
Battery
```

Create an object and print the battery.


### Exercise 3

Predict the output:

```python
Class Student:

    Def __init__(self, name):
        Self.name = name

Student = Student(“Ali”)
Print(student.name)
```


## Level 2 — Intermediate

### Exercise 4

Create a class:

```python
BankAccount
```

Use `__init__` to accept:

```text
Owner
Balance
```

Add methods:

```python
Def deposit(self, amount):
Def withdraw(self, amount):
```

Create an account and test both methods.


### Exercise 5

Create a class:

```python
Book
```

Use `__init__` to accept:

```text
Title
Author
Price
```

Add a method:

```python
Def apply_discount(self, percentage):
```

It should reduce the price by the given percentage.

Example:

```python
Book.apply_discount(10)
```

If the original price is 100, the new price should become 90.


### Exercise 6

Why does this fail?

```python
Class Student:

    Def __init__(self, name, age):
        Name = name
        Age = age

Student = Student(“Ali”, 22)
Print(student.name)
```

Explain in your own words.


## Level 3 — Challenge

### Exercise 7

Create a class:

```python
Student
```

Use `__init__` to accept:

```text
Name
Marks
```

`marks` should be a list.

Add methods:

```python
Def total(self):
Def average(self):
Def result(self):
```

`result` should return `”Pass”` if average is at least 50, otherwise `”Fail”`.

Create two student objects and test them.


### Exercise 8

Create a class:

```python
ShoppingCart
```

Use `__init__` to create an empty list attribute:

```python
Items
```

Add methods:

```python
Def add_item(self, name, price):
Def total_price(self):
```

`add_item` should add a dictionary like:

```python
{
    “name”: name,
    “price”: price
}
```

`total_price` should return the total price of all items.


# 36. Interview Questions


## Question 1

What is `__init__` in Python?

Expected answer:

`__init__` is a special method used to initialize an object’s attributes when the object is created.


## Question 2

Is `__init__` called automatically?

Expected answer:

Yes. When you create an object using the class, Python automatically calls `__init__`.


## Question 3

What does `self.name = name` mean?

Expected answer:

It stores the value from the `name` parameter into the `name` attribute of the current object.


## Question 4

Why is `self` needed in `__init__`?

Expected answer:

Because `__init__` needs to know which object it is initializing. Python passes the new object into `self`.


## Question 5

What happens when you write `student = Student(“Ali”, 22)`?

Expected answer:

Python creates a new `Student` object, calls `__init__`, passes the object as `self`, passes `”Ali”` and `22` as arguments, initializes the object, and assigns it to `student`.


## Question 6

What is wrong with this code?

```python
Class Student:

    Def __init__(self, name):
        Name = name
```

Expected answer:

It assigns the local parameter to itself. It should assign to the object using `self.name = name`.


## Question 7

Should `__init__` return a value?

Expected answer:

Usually no. It should initialize the object and return `None`.


## Question 8

Why is using `__init__` better than setting attributes manually after object creation?

Expected answer:

It ensures every object is created with a consistent structure and required data, reducing mistakes and making code clearer.


# End of Part 22

You now understand:

```text
Constructors
__init__
Object initialization
Instance attributes
Self.name = name
Automatic object setup
Validation in __init__
Common mistakes
```


















PART 23 — INSTANCE VARIABLES VS CLASS VARIABLES

## 1. Concept
In Python OOP, there are two important kinds of variables:
1. Instance variables
2. Class variables
In simple English:
Instance variables belong to each object separately.
Class variables belong to the class and are shared by objects.
You may also hear these terms:
instance attribute
class attribute
They mean almost the same idea in this context.

# 2. Why This Matters
If you confuse these two, you may write bugs like:
changing one object accidentally changes all objects
one student suddenly has a different school than expected
a shared list grows unexpectedly
Understanding instance variables and class variables helps you control:
what data is unique to each object
what data is shared by all objects

# 3. Real-World Analogy
Think of students in a school.
## Instance data
Each student has their own:
name
age
marks
These are different for each student.
These are like instance variables.

## Class data
All students may share:
school name
For example:
School: ABC School
This is shared by all students.
This is like a class variable.

# 4. Another Analogy
Think of bank accounts.
Each account has its own:
account number
owner
balance
But all accounts may share:
bank name
interest rate
currency
Own data:
instance variables
Shared data:
class variables

# 5. Example You Asked About
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name
Let’s understand this carefully.

# 6. Line-by-Line Explanation
## Line 1
class Student:
This creates the Student class.

## Line 2
   school = "ABC School"
This creates a class variable.
It belongs to the class itself.
It is not inside a method.
It is not attached to one object.
It is shared.

## Lines 4–5
   def __init__(self, name):
        self.name = name
This creates an instance variable.
self.name belongs to each individual object.
When you create:
student1 = Student("Ali")
the object gets:
student1.name = "Ali"
When you create:
student2 = Student("Sara")
the object gets:
student2.name = "Sara"

# 7. Full Example
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student2 = Student("Sara")

print(student1.name)
print(student2.name)

print(student1.school)
print(student2.school)
Output:
Ali
Sara
ABC School
ABC School

# 8. What Belongs to Each Object?
The instance variables belong to each object separately.
student1
└── name = "Ali"

student2
└── name = "Sara"
Each object has its own name.
Changing one does not change the other.

# 9. What Belongs to the Class?
The class variable belongs to the class.
Student
└── school = "ABC School"
It is not stored separately inside every object.
Objects can access it through the class.

# 10. Visual Diagram
Student class
├── school = "ABC School"
│
└── objects:

student1
└── name = "Ali"

student2
└── name = "Sara"
When you ask:
student1.name
Python finds it inside student1.
When you ask:
student1.school
Python does not find it inside student1.
Then it looks in the Student class.
It finds:
school = "ABC School"

# 11. Attribute Lookup
This is a very important concept.
When you write:
object.attribute
Python searches in a specific order.
Basic order:
1. Look inside the object itself.
2. Look inside the object's class.
3. Continue through inheritance if needed.
We will study inheritance later.
For now, focus on:
object first
class second

# 12. Attribute Lookup Example
Code:
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")

print(student1.name)
print(student1.school)
## Looking up student1.name
Python looks inside student1.
Finds name = "Ali".
Returns "Ali".
## Looking up student1.school
Python looks inside student1.
Does not find school.
Looks inside Student class.
Finds school = "ABC School".
Returns "ABC School".

# 13. Changing an Instance Variable
Instance variables can be changed per object.
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student2 = Student("Sara")

student1.name = "Kamraan"

print(student1.name)
print(student2.name)
Output:
Kamraan
Sara
Only student1 changed.
student2 stayed the same.

# 14. Changing a Class Variable Using the Class
If you want to change a class variable, use the class name.
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student2 = Student("Sara")

Student.school = "XYZ Academy"

print(student1.school)
print(student2.school)
Output:
XYZ Academy
XYZ Academy
Both objects see the new value.
Why?
Because neither object has its own school attribute.
They both look up the class attribute.

# 15. Visualizing Class Variable Change
Before:
Student
└── school = "ABC School"

student1
└── name = "Ali"

student2
└── name = "Sara"
After:
Student.school = "XYZ Academy"
 Student
└── school = "XYZ Academy"

student1
└── name = "Ali"

student2
└── name = "Sara"
Both objects read from the class.

# 16. The Big Trap: Changing a Class Variable Through an Object
This is one of the most common OOP mistakes.
Example:
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student2 = Student("Sara")

student1.school = "New School"

print(student1.school)
print(student2.school)
print(Student.school)
Output:
New School
ABC School
ABC School
Why?
Because this line:
student1.school = "New School"
does not change the class variable.
It creates a new instance variable called school only for student1.

# 17. What Happened Internally?
Before:
Student
└── school = "ABC School"

student1
└── name = "Ali"

student2
└── name = "Sara"
After:
student1.school = "New School"
 Student
└── school = "ABC School"

student1
├── name = "Ali"
└── school = "New School"

student2
└── name = "Sara"
Now student1 has its own school.
It no longer needs the class school.
student2 still uses the class school.

# 18. Attribute Lookup After Shadowing
When you write:
student1.school
Python looks inside student1 first.
It finds:
school = "New School"
So it stops there.
It does not use the class variable.
This is called shadowing.
The instance attribute shadows the class attribute.

# 19. Instance Variable vs Class Variable Table

# 20. Where Are They Defined?
## Instance variables
Usually defined inside methods, especially __init__.
def __init__(self, name):
    self.name = name

## Class variables
Defined directly inside the class body.
class Student:
    school = "ABC School"
Not inside a method.

# 21. Using Class Variables for Constants
Class variables are useful for constants.
Example:
class Student:
    PASSING_MARKS = 50

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def result(self):
        if self.marks >= Student.PASSING_MARKS:
            return "Pass"
        return "Fail"

student = Student("Kamraan", 80)
print(student.result())
Output:
Pass
Here:
PASSING_MARKS
is shared by all students.

# 22. Using Class Variables for Default Settings
Example:
class BankAccount:
    interest_rate = 0.05

    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def add_interest(self):
        self.balance = self.balance + self.balance * BankAccount.interest_rate

account1 = BankAccount("Ali", 1000)
account1.add_interest()

print(account1.balance)
Output:
1050.0
If the bank changes the interest rate:
BankAccount.interest_rate = 0.10
All accounts that use the class variable will now use the new rate.

# 23. Reading Class Variables Through self
This works:
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

    def show_school(self):
        print(self.school)

student = Student("Ali")
student.show_school()
Output:
ABC School
Inside the method:
self.school
Python looks in the object first.
If not found, it looks in the class.
So it finds:
Student.school

# 24. Changing Class Variables Inside Methods
Be careful.
If you write:
self.school = "New School"
you create an instance variable.
If you want to change the class variable, use the class:
Student.school = "New School"
Example:
class Student:
    school = "ABC School"

    def change_school_for_all(self):
        Student.school = "XYZ Academy"

student1 = Student()
student2 = Student()

student1.change_school_for_all()

print(student1.school)
print(student2.school)
Output:
XYZ Academy
XYZ Academy

# 25. Mutable Class Variables Can Be Dangerous
This is a very important warning.
Do not usually use mutable objects like lists or dictionaries as class variables unless you know what you are doing.
Bad example:
class Student:
    skills = []

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student2 = Student("Sara")

student1.skills.append("Python")

print(student1.skills)
print(student2.skills)
Output:
['Python']
['Python']
Why?
Because skills is a class variable.
Both students share the same list.

# 26. Correct Way for Mutable Object Attributes
If each object should have its own list, create it inside __init__.
class Student:

    def __init__(self, name):
        self.name = name
        self.skills = []

student1 = Student("Ali")
student2 = Student("Sara")

student1.skills.append("Python")

print(student1.skills)
print(student2.skills)
Output:
['Python']
[]
Now each object has its own separate list.

# 27. Why the Mutable Class Variable Trap Happens
Class variables are created once when the class is defined.
This list:
skills = []
is one shared list.
Visual:
Student class
└── skills = []  <-- one list object

student1 uses the same list
student2 uses the same list
When you append through one object, you change the shared list.

# 28. Shadowing a Mutable Class Variable
If you assign a new value through the object, you create an instance variable.
Example:
class Student:
    skills = []

student1 = Student()
student2 = Student()

student1.skills = ["Python"]

print(student1.skills)
print(student2.skills)
print(Student.skills)
Output:
['Python']
[]
[]
Why?
Because:
student1.skills = ["Python"]
creates a new instance attribute for student1.
It does not change the class list.
But:
student1.skills.append("Python")
would mutate the shared class list.
This difference is subtle and important.

# 29. Checking Where an Attribute Lives
You can inspect an object’s own attributes using:
__dict__
Example:
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")

print(student1.__dict__)
print(Student.__dict__)
student1.__dict__ will show something like:
{'name': 'Ali'}
It does not show school, because school belongs to the class.
Student.__dict__ contains school.
You do not need to memorize this.
It just helps visualize where attributes live.

# 30. When to Use Instance Variables
Use instance variables for data that is different for each object.
Examples:
student name
student age
student marks
account balance
product price
user email
Example:
self.name = name
self.balance = balance

# 31. When to Use Class Variables
Use class variables for data shared by all objects.
Examples:
school name
company name
default interest rate
maximum limit
configuration constant
Example:
class BankAccount:
    bank_name = "National Bank"

# 32. Common Beginner Mistake 1
## Mistake
Using a class variable when an instance variable is needed.
Incorrect:
class Student:
    marks = []

    def __init__(self, name):
        self.name = name
All students share the same marks list.
Correct:
class Student:

    def __init__(self, name):
        self.name = name
        self.marks = []

# 33. Common Beginner Mistake 2
## Mistake
Changing a class variable through an object.
Incorrect:
student1.school = "New School"
If you intended to change the class variable for all objects, use:
Student.school = "New School"

# 34. Common Beginner Mistake 3
## Mistake
Expecting all objects to change when one object’s instance attribute changes.
Example:
student1.school = "New School"
This only affects student1.
It creates an instance attribute.
It does not affect:
student2.school

# 35. Common Beginner Mistake 4
## Mistake
Defining instance variables outside __init__ without reason.
Messy:
class Student:

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student1.age = 22
Better:
class Student:

    def __init__(self, name, age):
        self.name = name
        self.age = age
This gives every object a clear structure.

# 36. Common Beginner Mistake 5
## Mistake
Using self.__class__.variable too early.
Sometimes you may see:
self.__class__.school
This means:
access the class of this object
As a beginner, prefer:
Student.school
or:
self.school
unless you specifically need dynamic class access.

# 37. Best Practice
A good default rule:
Use instance variables for object-specific data.
Use class variables only for shared constants or shared settings.
Avoid mutable class variables.
If you are not sure, use an instance variable inside __init__.

# 38. Real-World Usage
## E-commerce
class Product:
    currency = "USD"

    def __init__(self, name, price):
        self.name = name
        self.price = price
currency is shared.
name and price are unique.

## Banking
class BankAccount:
    bank_name = "National Bank"

    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

## Games
class Player:
    max_health = 100

    def __init__(self, name):
        self.name = name
        self.health = Player.max_health

# 39. Mental Model
Class
├── class variables
│    shared by all objects
│
└── objects
     ├── instance variables
     │    unique to this object
     │
     └── can read class variables
Attribute lookup:
object.attribute
      ↓
look in object
      ↓
if not found, look in class

# 40. Practice
Attempt these before moving forward.

## Level 1 — Beginner
### Exercise 1
Create a class:
Car
Add a class variable:
wheels = 4
Create two car objects.
Print wheels from both objects.

### Exercise 2
Create a class:
Student
Add a class variable:
school = "ABC School"
Use __init__ to create an instance variable:
name
Create two students and print:
each student's name
each student's school

### Exercise 3
Predict the output:
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student2 = Student("Sara")

print(student1.school)
print(student2.school)

## Level 2 — Intermediate
### Exercise 4
Predict the output:
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student2 = Student("Sara")

Student.school = "XYZ Academy"

print(student1.school)
print(student2.school)

### Exercise 5
Predict the output:
class Student:
    school = "ABC School"

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student2 = Student("Sara")

student1.school = "New School"

print(student1.school)
print(student2.school)
print(Student.school)
Explain why this happens.

### Exercise 6
Create a class:
BankAccount
Add a class variable:
interest_rate = 0.05
Use __init__ to create:
owner
balance
Add a method:
def add_interest(self):
It should increase the balance using the class interest rate.
Test it.

## Level 3 — Challenge
### Exercise 7
Explain what is wrong with this code:
class Student:
    marks = []

    def __init__(self, name):
        self.name = name

student1 = Student("Ali")
student2 = Student("Sara")

student1.marks.append(80)

print(student1.marks)
print(student2.marks)
Then rewrite it correctly.

### Exercise 8
Create a class:
Employee
Use class variables:
company = "Tech Corp"
raise_percentage = 10
Use instance variables:
name
salary
Add a method:
def apply_raise(self):
It should increase the employee’s salary by raise_percentage.
Then change the raise percentage for all employees using the class name and test again.

# 41. Interview Questions

## Question 1
What is the difference between instance variables and class variables?
Expected answer:
Instance variables belong to individual objects and can be different for each object. Class variables belong to the class and are shared by objects of that class.

## Question 2
Where are instance variables usually created?
Expected answer:
Usually inside methods, especially inside __init__, using self.

## Question 3
Where are class variables defined?
Expected answer:
Directly inside the class body, outside methods.

## Question 4
What happens if you assign a class variable through an object?
Expected answer:
It usually creates a new instance attribute on that object instead of changing the class variable.

## Question 5
How do you properly change a class variable?
Expected answer:
Use the class name, such as Student.school = "New School".

## Question 6
What is attribute lookup?
Expected answer:
The process Python uses to find an attribute. It first looks in the object, then in the class, and then through the inheritance chain if needed.

## Question 7
Why is a mutable class variable dangerous?
Expected answer:
Because all objects may share and mutate the same list or dictionary, causing unexpected shared state.

## Question 8
When should you avoid class variables?
Expected answer:
When the data should be unique per object, especially for mutable data like lists or dictionaries.

# End of Part 23
You now understand:
instance variables
class variables
shared vs unique data
attribute lookup
changing class variables
shadowing
mutable class variable traps
best practices

