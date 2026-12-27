---
lesson_id: ADVANCED-PYTHON-CH05-L07
title: "Part 37: DATACLASSES"
chapter_id: ADVANCED-PYTHON-CH05
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 7
original_slug: "part-37-dataclasses"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

A **dataclass** is a special kind of Python class that is designed mainly to store data.

It automatically creates common methods for you, such as:

```text
__init__
__repr__
__eq__
```

In simple English:

> A dataclass writes a lot of boring class code for you.

You define the fields, and Python generates the usual setup methods automatically.

---

# 2. Why Dataclasses Exist

When you create a normal class just to store data, you often write the same repetitive code.

Example:

```python
class Student:

    def __init__(self, name, age):
        self.name = name
        self.age = age

    def __repr__(self):
        return f"Student(name={self.name!r}, age={self.age!r})"

    def __eq__(self, other):
        if not isinstance(other, Student):
            return NotImplemented

        return self.name == other.name and self.age == other.age
```

This works.

But notice how much code is just boilerplate.

Boilerplate means:

```text
repetitive setup code
code you write over and over again
```

Dataclasses remove this repetition.

---

# 3. The Same Class as a Dataclass

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    age: int
```

That is it.

Now this class automatically has:

```text
__init__
__repr__
__eq__
```

You can create and compare objects immediately.

```python
student1 = Student("Kamraan", 22)
student2 = Student("Kamraan", 22)

print(student1)
print(student1 == student2)
```

Output:

```text
Student(name='Kamraan', age=22)
True
```

---

# 4. Real-World Analogy

Think of filling out a form.

## Normal class

With a normal class, you manually build the form, print the fields, build the comparison logic, and create the storage boxes yourself.

## Dataclass

With a dataclass, you simply say:

```text
The form has these fields:
name
age
```

Then Python automatically builds:

```text
the form
the storage boxes
the display format
the comparison rules
```

---

# 5. Another Analogy

Imagine ordering furniture.

A normal class is like buying wooden planks, screws, glue, and building the table yourself.

A dataclass is like buying a ready-made table.

You still decide:

```text
size
color
fields
```

But the basic construction is done for you.

---

# 6. Syntax

Basic dataclass syntax:

```python
from dataclasses import dataclass

@dataclass
class ClassName:
    field_name: type
    field_name: type
```

Example:

```python
from dataclasses import dataclass

@dataclass
class Product:
    name: str
    price: float
```

---

# 7. What Is `@dataclass`?

`@dataclass` is a decorator.

For now, understand it like this:

> A decorator adds extra behavior to a class or function.

The `@dataclass` decorator tells Python:

> This class is a data container. Please generate the common data-related methods automatically.

---

# 8. What Are Type Hints Doing Here?

In a dataclass, fields are defined with type hints:

```python
name: str
age: int
```

This means:

```text
name should be a string
age should be an integer
```

Important:

```text
Python does not strictly enforce these types at runtime.
```

But type hints are useful for:

```text
readability
IDE support
documentation
static type checkers
dataclass field generation
```

---

# 9. Line-by-Line Explanation

```python
from dataclasses import dataclass
```

This imports the `dataclass` decorator from Python’s built-in `dataclasses` module.

---

```python
@dataclass
class Student:
```

This creates a class called `Student` and applies the dataclass decorator.

---

```python
    name: str
```

This defines a field called `name`.

It is expected to be a string.

---

```python
    age: int
```

This defines a field called `age`.

It is expected to be an integer.

---

# 10. What Python Generates Automatically

Conceptually, this dataclass:

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    age: int
```

is similar to this normal class:

```python
class Student:

    def __init__(self, name: str, age: int):
        self.name = name
        self.age = age

    def __repr__(self):
        return f"Student(name={self.name!r}, age={self.age!r})"

    def __eq__(self, other):
        if not isinstance(other, Student):
            return NotImplemented

        return self.name == other.name and self.age == other.age
```

You do not have to write all of that manually.

---

# 11. Automatic `__init__`

Dataclasses automatically create a constructor.

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    age: int

student = Student("Kamraan", 22)

print(student.name)
print(student.age)
```

Output:

```text
Kamraan
22
```

The generated `__init__` behaves like this:

```python
def __init__(self, name, age):
    self.name = name
    self.age = age
```

---

# 12. Automatic `__repr__`

Dataclasses automatically create a useful string representation.

```python
student = Student("Kamraan", 22)

print(student)
```

Output:

```text
Student(name='Kamraan', age=22)
```

This is much better than:

```text
<__main__.Student object at 0x7f...>
```

---

# 13. Automatic `__eq__`

Dataclasses automatically compare fields.

```python
student1 = Student("Kamraan", 22)
student2 = Student("Kamraan", 22)
student3 = Student("Ali", 20)

print(student1 == student2)
print(student1 == student3)
```

Output:

```text
True
False
```

Without dataclass, two normal objects with the same data may not compare equal unless you define `__eq__` yourself.

---

# 14. Dataclasses Can Have Default Values

You can give fields default values.

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    age: int
    active: bool = True

student1 = Student("Kamraan", 22)
student2 = Student("Ali", 20, False)

print(student1)
print(student2)
```

Output:

```text
Student(name='Kamraan', age=22, active=True)
Student(name='Ali', age=20, active=False)
```

---

# 15. Important Rule for Default Values

Fields with default values must come after fields without default values.

Correct:

```python
@dataclass
class Student:
    name: str
    age: int
    active: bool = True
```

Incorrect:

```python
@dataclass
class Student:
    active: bool = True
    name: str
    age: int
```

Error:

```text
TypeError: non-default argument follows default argument
```

This is the same rule as normal function parameters.

---

# 16. Mutable Default Values Are Dangerous

This is a very important Python trap.

Do not write this:

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    marks: list = []
```

Why?

Because the same list would be shared by all objects.

This can cause strange bugs.

---

# 17. Correct Way: `default_factory`

For mutable defaults like lists, dictionaries, or sets, use `field(default_factory=...)`.

```python
from dataclasses import dataclass, field

@dataclass
class Student:
    name: str
    marks: list = field(default_factory=list)

student1 = Student("Kamraan")
student2 = Student("Ali")

student1.marks.append(80)

print(student1.marks)
print(student2.marks)
```

Output:

```text
[80]
[]
```

Each student gets its own separate list.

---

# 18. Explanation of `default_factory`

```python
marks: list = field(default_factory=list)
```

This tells Python:

> Every time a new object is created, create a fresh empty list.

So:

```text
student1 gets a new list
student2 gets another new list
```

No shared mutable object.

---

# 19. Dataclasses Can Still Have Methods

A dataclass is still a normal class.

You can add your own methods.

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    marks: list = field(default_factory=list)

    def average(self):
        if len(self.marks) == 0:
            return 0

        total = 0

        for mark in self.marks:
            total = total + mark

        return total / len(self.marks)

student = Student("Kamraan", [80, 90, 70])

print(student.average())
```

Output:

```text
80.0
```

---

# 20. Dataclasses Can Have Validation Using `__post_init__`

Sometimes you want to check or modify data after the object is created.

Dataclasses provide a special method:

```python
__post_init__
```

It runs automatically after `__init__`.

Example:

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    age: int

    def __post_init__(self):
        if self.age < 0:
            raise ValueError("Age cannot be negative")

student = Student("Kamraan", 22)
```

This works.

But:

```python
student = Student("Kamraan", -5)
```

Error:

```text
ValueError: Age cannot be negative
```

---

# 21. Explanation of `__post_init__`

```python
def __post_init__(self):
```

This method runs after the automatic `__init__` finishes.

At that point:

```text
self.name already exists
self.age already exists
```

So you can validate them:

```python
if self.age < 0:
    raise ValueError("Age cannot be negative")
```

---

# 22. Frozen Dataclasses

Sometimes you want an object to be immutable.

Immutable means:

```text
its fields cannot be changed after creation
```

Use:

```python
@dataclass(frozen=True)
```

Example:

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: int
    y: int

point = Point(3, 4)

print(point)
```

Output:

```text
Point(x=3, y=4)
```

Now try to change it:

```python
point.x = 10
```

Error:

```text
FrozenInstanceError: cannot assign to field
```

The object cannot be modified.

---

# 23. Why Use Frozen Dataclasses?

Frozen dataclasses are useful for:

```text
coordinates
configuration values
identifiers
API responses
values that should not change
```

They make your program safer because the data cannot be accidentally modified.

---

# 24. Frozen Dataclasses and Hashing

Frozen dataclasses can be used in sets and dictionary keys more easily.

Example:

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: int
    y: int

points = {
    Point(1, 2),
    Point(3, 4),
    Point(1, 2)
}

print(points)
```

Possible output:

```text
{Point(x=1, y=2), Point(x=3, y=4)}
```

Because frozen dataclasses are hashable by default, they can be placed in sets.

Normal mutable dataclasses are not hashable by default.

---

# 25. Dataclasses vs Normal Classes

Let’s compare them.

## Normal Class

```python
class Student:

    def __init__(self, name, age):
        self.name = name
        self.age = age
```

You manually write:

```text
constructor
representation
comparison
validation
methods
```

---

## Dataclass

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    age: int
```

Python automatically writes:

```text
constructor
representation
comparison
```

You still can add custom methods.

---

# 26. When to Use Dataclasses

Use dataclasses when your class is mainly used to store data.

Examples:

```text
Student
Product
OrderItem
UserProfile
APIResponse
ConfigSettings
Coordinate
```

Good signs:

```text
mostly attributes
little behavior
need __repr__
need __eq__
need simple initialization
```

---

# 27. When Normal Classes Are Better

Use normal classes when your class has significant behavior or complex rules.

Examples:

```text
BankAccount
PaymentProcessor
DatabaseConnection
GameEngine
AuthenticationService
```

If the class is mostly doing work, not just holding data, a normal class may be clearer.

---

# 28. Dataclasses Are Not Always the Answer

Do not use dataclasses just because they are short.

Ask:

```text
Is this class mainly a data container?
Does it need custom behavior?
Does it need strict encapsulation?
Does it need complex validation?
```

If the answer is:

```text
mostly data
```

then dataclass is a great choice.

If the answer is:

```text
lots of behavior and hidden internal state
```

then a normal class may be better.

---

# 29. Dataclasses and Encapsulation

Dataclasses usually expose fields directly.

Example:

```python
student.age = 22
```

This is convenient.

But if you need strict control over how data changes, a normal class with properties may be better.

Example where normal class may be better:

```python
class BankAccount:

    def __init__(self, balance):
        self.__balance = balance

    @property
    def balance(self):
        return self.__balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Amount must be positive")

        self.__balance += amount
```

A dataclass could store balance, but a normal class gives better control.

---

# 30. Practical Example: Product

```python
from dataclasses import dataclass

@dataclass
class Product:
    name: str
    price: float
    quantity: int = 0

    def total_value(self):
        return self.price * self.quantity

product1 = Product("Laptop", 1000, 5)
product2 = Product("Mouse", 20, 50)

print(product1)
print(product2)

print(product1.total_value())
print(product2.total_value())
```

Output:

```text
Product(name='Laptop', price=1000, quantity=5)
Product(name='Mouse', price=20, quantity=50)
5000
1000
```

---

# 31. Practical Example: API Response

```python
from dataclasses import dataclass

@dataclass
class ApiResponse:
    status_code: int
    message: str
    data: dict = field(default_factory=dict)

response = ApiResponse(
    status_code=200,
    message="Success",
    data={"user": "Kamraan"}
)

print(response)
```

Output:

```text
ApiResponse(status_code=200, message='Success', data={'user': 'Kamraan'})
```

This is very common in real applications.

---

# 32. Practical Example: Configuration

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class AppConfig:
    app_name: str
    debug_mode: bool
    max_users: int

config = AppConfig(
    app_name="Student Manager",
    debug_mode=True,
    max_users=100
)

print(config.app_name)
```

Output:

```text
Student Manager
```

Because it is frozen, this fails:

```python
config.max_users = 500
```

Error:

```text
FrozenInstanceError
```

This protects the configuration from accidental changes.

---

# 33. Dataclasses and Type Hints

Dataclasses rely heavily on type hints.

```python
@dataclass
class Student:
    name: str
    age: int
```

But remember:

```text
type hints are not strict runtime validation
```

Example:

```python
student = Student("Kamraan", "twenty-two")
```

This does not automatically raise an error.

If you need validation, use:

```python
__post_init__
```

Example:

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    age: int

    def __post_init__(self):
        if not isinstance(self.age, int):
            raise TypeError("age must be an integer")

        if self.age < 0:
            raise ValueError("age cannot be negative")
```

---

# 34. Common Beginner Mistake 1

## Mistake

Forgetting the decorator.

Incorrect:

```python
from dataclasses import dataclass

class Student:
    name: str
    age: int
```

This is not a dataclass yet.

Correct:

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    age: int
```

---

# 35. Common Beginner Mistake 2

## Mistake

Using mutable default values directly.

Incorrect:

```python
@dataclass
class Student:
    name: str
    marks: list = []
```

Correct:

```python
from dataclasses import dataclass, field

@dataclass
class Student:
    name: str
    marks: list = field(default_factory=list)
```

---

# 36. Common Beginner Mistake 3

## Mistake

Placing default fields before required fields.

Incorrect:

```python
@dataclass
class Student:
    active: bool = True
    name: str
    age: int
```

Correct:

```python
@dataclass
class Student:
    name: str
    age: int
    active: bool = True
```

---

# 37. Common Beginner Mistake 4

## Mistake

Thinking dataclasses validate types automatically.

This does not automatically fail:

```python
student = Student("Kamraan", "twenty-two")
```

Dataclasses use type hints, but they do not enforce them at runtime.

Use:

```python
__post_init__
```

for validation.

---

# 38. Common Beginner Mistake 5

## Mistake

Using dataclasses for classes that should hide their state.

Dataclasses are great for simple data.

But for something like:

```text
bank account balance
password
internal connection state
```

you may need:

```text
private attributes
properties
methods
validation
```

In that case, a normal class is often better.

---

# 39. Real-World Usage

Dataclasses are commonly used for:

```text
configuration objects
database row models
API request/response objects
DTOs (Data Transfer Objects)
simple domain models
testing fixtures
coordinates
```

Example:

```python
@dataclass
class CreateUserRequest:
    username: str
    email: str
    age: int
```

This is much cleaner than writing a full class with `__init__`, `__repr__`, and `__eq__`.

---

# 40. Mental Model

```text
Normal class
    ↓
you write everything yourself

Dataclass
    ↓
you describe the fields
Python generates common methods
```

And:

```text
Dataclass = class optimized for storing data
```

---

# 41. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Create a dataclass:

```python
Book
```

Fields:

```text
title: str
author: str
pages: int
```

Create a book object and print it.

---

### Exercise 2

Create a dataclass:

```python
Product
```

Fields:

```text
name: str
price: float
quantity: int = 0
```

Create one product without quantity and one with quantity.

Print both.

---

### Exercise 3

Predict the output:

```python
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

p1 = Point(1, 2)
p2 = Point(1, 2)

print(p1 == p2)
```

---

## Level 2 — Intermediate

### Exercise 4

Create a dataclass:

```python
Student
```

Fields:

```text
name: str
marks: list
```

Use:

```python
field(default_factory=list)
```

Add a method:

```python
def average(self):
```

It should return the average of marks.

Test it.

---

### Exercise 5

Create a frozen dataclass:

```python
Coordinate
```

Fields:

```text
latitude: float
longitude: float
```

Try changing `latitude` after creation and observe the error.

---

### Exercise 6

Create a dataclass:

```python
User
```

Fields:

```text
username: str
email: str
age: int
```

Add:

```python
__post_init__
```

It should raise `ValueError` if age is negative.

Test with valid and invalid ages.

---

## Level 3 — Challenge

### Exercise 7

Create a dataclass:

```python
OrderItem
```

Fields:

```text
product_name: str
price: float
quantity: int
```

Add a method:

```python
def total(self):
```

It should return:

```text
price * quantity
```

Then create a normal class:

```python
Order
```

It should contain a list of `OrderItem` objects using composition.

Add methods:

```python
def add_item(self, item):
def calculate_total(self):
```

Test it.

---

### Exercise 8

Create a frozen dataclass:

```python
ApiError
```

Fields:

```text
status_code: int
message: str
details: dict
```

Use:

```python
field(default_factory=dict)
```

Create an error object and print it.

Then try changing `message` and observe what happens.

---

# 42. Interview Questions

---

## Question 1

What is a dataclass in Python?

Expected answer:

> A dataclass is a class decorated with `@dataclass` that automatically generates common methods like `__init__`, `__repr__`, and `__eq__` based on defined fields.

---

## Question 2

Why do dataclasses exist?

Expected answer:

> They reduce boilerplate code for classes that mainly store data.

---

## Question 3

What methods does `@dataclass` generate automatically?

Expected answer:

> It generates `__init__`, `__repr__`, and `__eq__` by default. It can also generate other behavior depending on options like `frozen=True`.

---

## Question 4

Do dataclasses enforce type hints at runtime?

Expected answer:

> No. Type hints are not strictly enforced at runtime. Validation must be added manually, often using `__post_init__`.

---

## Question 5

What is wrong with this field?

```python
marks: list = []
```

Expected answer:

> Mutable default values can be shared between instances. Use `field(default_factory=list)` instead.

---

## Question 6

What does `frozen=True` do?

Expected answer:

> It makes the dataclass immutable, meaning its fields cannot be modified after the object is created.

---

## Question 7

What is `__post_init__` used for?

Expected answer:

> It runs after the generated `__init__` and is commonly used for validation or extra initialization logic.

---

## Question 8

When should you prefer a normal class over a dataclass?

Expected answer:

> When the class has significant behavior, complex validation, encapsulation needs, or hidden internal state, rather than mainly storing data.

---

# End of Part 37

You now understand:

```text
dataclasses
@dataclass decorator
automatic __init__, __repr__, __eq__
default values
mutable default trap
field(default_factory=...)
frozen dataclasses
__post_init__
when to use dataclasses
when normal classes are better
```

