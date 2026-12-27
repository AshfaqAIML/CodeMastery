---
lesson_id: ADVANCED-PYTHON-CH03-L05
title: "Part 19: ATTRIBUTES"
chapter_id: ADVANCED-PYTHON-CH03
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 5
original_slug: "part-19-attributes"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

An **attribute** is a piece of data attached to an object.

In simple English:

> An attribute is a variable that belongs to an object.

If an object is a “thing”, then attributes describe that thing.

Example:

```text
Student object
    name = "Ali"
    age = 22
```

Here:

```text
name is an attribute
age is an attribute
```

---

# 2. Why Attributes Exist

Objects need memory to store their state.

Attributes give each object its own data.

For example:

```text
student1:
    name = "Kamraan"
    age = 22

student2:
    name = "Ali"
    age = 20
```

Each object has its own separate values.

Without attributes, objects would have no state.

---

# 3. Real-World Analogy

Think of a student registration form.

The form has fields:

```text
Name: ________
Age: ________
City: ________
```

When the form is filled:

```text
Name: Ali
Age: 22
City: Lahore
```

Those filled values are like attributes.

In Python:

```python
student1.name = "Ali"
student1.age = 22
student1.city = "Lahore"
```

---

# 4. Another Analogy

Think of a smartphone.

The phone has properties:

```text
brand
battery_level
color
storage
```

In Python object thinking:

```python
phone.brand = "Android"
phone.battery_level = 80
phone.color = "Black"
```

Each attribute stores one piece of state.

---

# 5. Syntax

To access or create an attribute, Python uses dot notation:

```python
object.attribute
```

Examples:

```python
student1.name
student1.age
phone.battery_level
```

The dot means:

```text
go inside this object
find or use this attribute
```

---

# 6. Smallest Example

```python
class Student:
    pass

student1 = Student()

student1.name = "Ali"
student1.age = 22

print(student1.name)
print(student1.age)
```

Output:

```text
Ali
22
```

---

# 7. Line-by-Line Explanation

## Line 1–2

```python
class Student:
    pass
```

This creates an empty class called `Student`.

It is a blueprint.

No actual student exists yet.

---

## Line 4

```python
student1 = Student()
```

This creates an actual object from the `Student` class.

Now `student1` is a real object in memory.

---

## Line 6

```python
student1.name = "Ali"
```

This creates an attribute called `name` on the `student1` object.

It stores:

```python
"Ali"
```

inside that specific object.

---

## Line 7

```python
student1.age = 22
```

This creates an attribute called `age` on the same object.

It stores:

```python
22
```

---

## Lines 9–10

```python
print(student1.name)
print(student1.age)
```

These lines read the attributes from the object.

Output:

```text
Ali
22
```

---

# 8. Why Does This Work?

This is a very important Python-specific idea.

In Python, objects can store attributes dynamically.

When you write:

```python
student1.name = "Ali"
```

Python says:

```text
Take the object student1.
Attach an attribute called name.
Store the value "Ali" inside it.
```

You can imagine the object having its own small storage box:

```text
student1 storage
    name: "Ali"
    age: 22
```

When you later write:

```python
student1.name
```

Python looks inside `student1`’s storage box and finds:

```text
"Ali"
```

---

# 9. Visual Diagram

```text
class Student
      ↓
student1 = Student()
      ↓
student1 object
      ↓
student1.name = "Ali"
student1.age = 22
```

Inside the object:

```text
student1
├── name = "Ali"
└── age = 22
```

---

# 10. Accessing Attributes

To read an attribute:

```python
object.attribute
```

Example:

```python
class Student:
    pass

student1 = Student()
student1.name = "Ali"

print(student1.name)
```

Output:

```text
Ali
```

---

# 11. Creating Attributes

You can create attributes by assigning values.

```python
student1.name = "Ali"
student1.age = 22
student1.city = "Lahore"
```

Now the object looks like this:

```text
student1
├── name = "Ali"
├── age = 22
└── city = "Lahore"
```

---

# 12. Modifying Attributes

Attributes can be changed.

Example:

```python
class Student:
    pass

student1 = Student()
student1.age = 22

print(student1.age)

student1.age = 23

print(student1.age)
```

Output:

```text
22
23
```

The object is still the same object.

Only its state changed.

---

# 13. Deleting Attributes

You can delete an attribute using:

```python
del object.attribute
```

Example:

```python
class Student:
    pass

student1 = Student()
student1.name = "Ali"

print(student1.name)

del student1.name

print(student1.name)
```

Output:

```text
Ali
AttributeError: 'Student' object has no attribute 'name'
```

Why?

Because after:

```python
del student1.name
```

the attribute no longer exists.

In real programs, `del` is not used very often, but you should understand it.

---

# 14. AttributeError

If you try to access an attribute that does not exist, Python raises:

```text
AttributeError
```

Example:

```python
class Student:
    pass

student1 = Student()

print(student1.name)
```

Error:

```text
AttributeError: 'Student' object has no attribute 'name'
```

Why?

Because `student1` was created, but no `name` attribute was added.

---

# 15. Attributes Belong to Specific Objects

Each object has its own attributes.

Example:

```python
class Student:
    pass

student1 = Student()
student2 = Student()

student1.name = "Ali"
student2.name = "Sara"

print(student1.name)
print(student2.name)
```

Output:

```text
Ali
Sara
```

Changing one object does not change the other.

---

# 16. Visualizing Separate Attributes

```text
student1
└── name = "Ali"

student2
└── name = "Sara"
```

They are separate objects.

They do not share the same `name`.

---

# 17. Instance Attributes

Attributes that belong to a specific object are called **instance attributes**.

Remember:

```text
instance = object
```

So:

```text
instance attribute = attribute belonging to one object
```

Example:

```python
student1.name = "Ali"
```

Here:

```text
name is an instance attribute of student1
```

---

# 18. Every Object Can Have Different Instance Attributes

Example:

```python
class Student:
    pass

student1 = Student()
student2 = Student()

student1.name = "Ali"
student1.age = 22

student2.name = "Sara"
student2.age = 20
student2.city = "Lahore"
```

Now:

```text
student1 has:
    name
    age

student2 has:
    name
    age
    city
```

Python allows this, although it can become messy.

Later, you will learn constructors (`__init__`) to make object structure cleaner.

---

# 19. Class Attributes

So far, we looked at attributes that belong to objects.

But Python also allows attributes that belong to the class itself.

These are called **class attributes**.

Example:

```python
class Student:
    school = "ABC School"
```

Here:

```text
school is a class attribute
```

It belongs to the class `Student`.

---

# 20. Accessing Class Attributes

You can access a class attribute using the class:

```python
print(Student.school)
```

Output:

```text
ABC School
```

You can also access it through an object:

```python
class Student:
    school = "ABC School"

student1 = Student()

print(student1.school)
```

Output:

```text
ABC School
```

---

# 21. Class Attributes Are Shared

Class attributes are shared by all objects created from that class.

Example:

```python
class Student:
    school = "ABC School"

student1 = Student()
student2 = Student()

print(student1.school)
print(student2.school)
```

Output:

```text
ABC School
ABC School
```

Both objects see the same class attribute.

---

# 22. Changing a Class Attribute

If you change the class attribute using the class, all objects see the change.

```python
class Student:
    school = "ABC School"

student1 = Student()
student2 = Student()

Student.school = "XYZ Academy"

print(student1.school)
print(student2.school)
```

Output:

```text
XYZ Academy
XYZ Academy
```

Why?

Because both objects are looking at the class attribute.

---

# 23. Important Warning: Do Not Change Class Attributes Through an Object

This is a very common beginner trap.

Example:

```python
class Student:
    school = "ABC School"

student1 = Student()
student2 = Student()

student1.school = "New School"

print(student1.school)
print(student2.school)
print(Student.school)
```

Output:

```text
New School
ABC School
ABC School
```

Why?

Because this line:

```python
student1.school = "New School"
```

does not change the class attribute.

It creates a new **instance attribute** called `school` only for `student1`.

Now:

```text
student1 has its own school attribute
student2 still uses the class attribute
Student still has the original class attribute
```

We will study this deeply in Part 23.

For now, remember:

```text
To change a class attribute, use the class name.
```

---

# 24. Instance Attributes vs Class Attributes

Simple comparison:

| Feature | Instance Attribute | Class Attribute |
|---|---|---|
| Belongs to | One object | The class |
| Created using | `object.attribute = value` | inside class body |
| Shared? | No | Usually yes |
| Example | `student1.name = "Ali"` | `school = "ABC School"` |
| Use for | Data unique to each object | Data common to all objects |

---

# 25. When to Use Instance Attributes

Use instance attributes for data that is different for each object.

Examples:

```text
student name
student age
account balance
product price
phone battery level
```

Example:

```python
student1.name = "Ali"
student2.name = "Sara"
```

Each student has a different name.

---

# 26. When to Use Class Attributes

Use class attributes for data shared by all objects.

Examples:

```text
school name
company name
default tax rate
maximum allowed value
```

Example:

```python
class Student:
    school = "ABC School"
```

Every student belongs to the same school.

---

# 27. Attribute Naming

Attribute names should be clear and meaningful.

Good:

```python
student.name
student.age
account.balance
product.price
phone.battery_level
```

Weak:

```python
student.x
student.data
student.info123
```

Use `snake_case` for attribute names:

```python
battery_level
total_price
first_name
```

---

# 28. Dynamic Attributes in Python

Python allows you to add attributes anytime.

Example:

```python
class Student:
    pass

student1 = Student()

student1.name = "Ali"
student1.age = 22
student1.city = "Lahore"
```

This is flexible.

But too much flexibility can become messy.

In larger programs, it is better to define attributes in a constructor.

You will learn `__init__` soon.

---

# 29. Checking If an Attribute Exists

You can check if an attribute exists using:

```python
hasattr(object, "attribute_name")
```

Example:

```python
class Student:
    pass

student1 = Student()
student1.name = "Ali"

print(hasattr(student1, "name"))
print(hasattr(student1, "age"))
```

Output:

```text
True
False
```

This is useful when attributes may or may not exist.

---

# 30. Getting an Attribute Safely

You can use:

```python
getattr(object, "attribute_name", default_value)
```

Example:

```python
class Student:
    pass

student1 = Student()
student1.name = "Ali"

print(getattr(student1, "name"))
print(getattr(student1, "age", 0))
```

Output:

```text
Ali
0
```

If `age` does not exist, it returns the default value `0` instead of crashing.

---

# 31. Setting an Attribute Dynamically

You can also set attributes using:

```python
setattr(object, "attribute_name", value)
```

Example:

```python
class Student:
    pass

student1 = Student()

setattr(student1, "name", "Ali")

print(student1.name)
```

Output:

```text
Ali
```

This is equivalent to:

```python
student1.name = "Ali"
```

You will not use `setattr` often as a beginner, but it is good to know.

---

# 32. Attribute Storage Idea

Internally, many Python objects store attributes in a dictionary-like structure.

You can peek at it:

```python
class Student:
    pass

student1 = Student()
student1.name = "Ali"
student1.age = 22

print(student1.__dict__)
```

Possible output:

```text
{'name': 'Ali', 'age': 22}
```

Do not worry about `__dict__` too much yet.

Just understand the idea:

```text
The object stores its attributes somewhere.
```

---

# 33. Methods Are Also Attributes

Soon you will learn methods.

A method is basically a function attached to an object.

Example idea:

```python
student.study()
```

Here:

```text
study is a method attribute
```

For now, focus mostly on data attributes:

```text
name
age
marks
```

But know that attributes can also store behavior.

---

# 34. Common Beginner Mistake 1

## Mistake

Accessing an attribute before creating it.

Incorrect:

```python
class Student:
    pass

student1 = Student()

print(student1.name)
```

Error:

```text
AttributeError
```

Correct:

```python
student1.name = "Ali"
print(student1.name)
```

Later, constructors will help us avoid this problem.

---

# 35. Common Beginner Mistake 2

## Mistake

Typing attribute names incorrectly.

Example:

```python
class Student:
    pass

student1 = Student()
student1.name = "Ali"

print(student1.nam)
```

Error:

```text
AttributeError: 'Student' object has no attribute 'nam'
```

Because:

```text
nam is not the same as name
```

---

# 36. Common Beginner Mistake 3

## Mistake

Expecting one object’s attributes to appear in another object.

Incorrect expectation:

```python
class Student:
    pass

student1 = Student()
student2 = Student()

student1.name = "Ali"

print(student2.name)
```

Error:

```text
AttributeError
```

Because `student2` does not have a `name` attribute.

---

# 37. Common Beginner Mistake 4

## Mistake

Changing a class attribute through an object.

Incorrect:

```python
class Student:
    school = "ABC School"

student1 = Student()

student1.school = "New School"
```

This creates an instance attribute for `student1`.

It does not change:

```python
Student.school
```

Correct if you want to change class attribute:

```python
Student.school = "New School"
```

---

# 38. Common Beginner Mistake 5

## Mistake

Using attributes for everything without structure.

This can become messy:

```python
student1 = Student()
student1.name = "Ali"
student1.age = 22
student1.city = "Lahore"
student1.marks = [80, 90]
student1.phone = "0300..."
```

For small examples, this is okay.

For larger programs, you will learn to define attributes properly inside:

```python
__init__
```

This gives every object a predictable structure.

---

# 39. Real-World Usage

Attributes are everywhere in Python.

## Web Development

```python
user.name
user.email
user.is_active
```

## Games

```python
player.health
player.position
player.score
```

## E-commerce

```python
product.price
product.stock
product.rating
```

## Banking

```python
account.balance
account.owner
account.is_active
```

---

# 40. Mental Model

```text
Object
 └── Attributes
      ├── name
      ├── age
      ├── marks
      └── balance
```

And:

```text
Instance attribute
    belongs to one object

Class attribute
    belongs to the class and is shared
```

---

# 41. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Create an empty class:

```python
Car
```

Create an object:

```python
my_car
```

Add attributes:

```text
brand = "Toyota"
color = "Red"
```

Print both attributes.

---

### Exercise 2

Create a class:

```python
Phone
```

Create an object:

```python
my_phone
```

Add:

```text
battery = 80
```

Then change it to:

```text
battery = 100
```

Print it.

---

### Exercise 3

Predict the output:

```python
class Student:
    pass

student1 = Student()
student1.name = "Ali"

student2 = Student()
student2.name = "Sara"

print(student1.name)
print(student2.name)
```

---

## Level 2 — Intermediate

### Exercise 4

Create a class:

```python
Product
```

Create two objects:

```python
product1
product2
```

Give them attributes:

```text
product1: name = "Laptop", price = 1000
product2: name = "Mouse", price = 20
```

Print both products’ names and prices.

---

### Exercise 5

Predict the output:

```python
class Student:
    school = "ABC School"

student1 = Student()
student2 = Student()

Student.school = "XYZ Academy"

print(student1.school)
print(student2.school)
```

---

### Exercise 6

Predict the output:

```python
class Student:
    school = "ABC School"

student1 = Student()
student2 = Student()

student1.school = "New School"

print(student1.school)
print(student2.school)
print(Student.school)
```

Explain why this happens.

---

## Level 3 — Challenge

### Exercise 7

Create a class:

```python
Employee
```

Create three objects:

```python
employee1
employee2
employee3
```

Give each object:

```text
name
employee_id
salary
```

Then print the employee with the highest salary.

Do not use classes or methods yet.

Use only objects and attributes.

---

### Exercise 8

Create a class:

```python
Book
```

Add a class attribute:

```python
library_name = "City Library"
```

Create two book objects:

```python
book1
book2
```

Give each book:

```text
title
author
```

Print:

```text
library_name
both book titles
both book authors
```

---

# 42. Interview Questions

---

## Question 1

What is an attribute in Python?

Expected answer:

> An attribute is a value associated with an object, such as data or a method.

---

## Question 2

What is an instance attribute?

Expected answer:

> An instance attribute belongs to a specific object. Each object can have its own value.

---

## Question 3

What is a class attribute?

Expected answer:

> A class attribute belongs to the class itself and is shared by objects of that class.

---

## Question 4

What does this line do?

```python
student1.name = "Ali"
```

Expected answer:

> It creates or updates an attribute called `name` on the `student1` object and stores `"Ali"` in it.

---

## Question 5

What happens if you access an attribute that does not exist?

Expected answer:

> Python raises an `AttributeError`.

---

## Question 6

What happens if you change a class attribute using an object?

Expected answer:

> It usually creates a new instance attribute on that object instead of changing the class attribute.

---

## Question 7

How do you properly change a class attribute?

Expected answer:

> Use the class name, such as `Student.school = "New School"`.

---

## Question 8

Why is it better to define attributes in a constructor in larger programs?

Expected answer:

> It gives every object a predictable structure and avoids missing attributes or inconsistent objects.

---

# End of Part 19

You now understand:

```text
attributes
instance attributes
class attributes
creating attributes
accessing attributes
modifying attributes
deleting attributes
AttributeError
dynamic attributes
shared class attributes
```

