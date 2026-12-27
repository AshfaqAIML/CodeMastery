---
lesson_id: ADVANCED-PYTHON-CH03-L03
title: "Part 17: WHAT IS A CLASS?"
chapter_id: ADVANCED-PYTHON-CH03
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 3
original_slug: "part-17-what-is-a-class"
---

**Prerequisites.** None recorded.

---


## 1. Concept

In the last part, we learned what an **Object** is:
An object is a specific “thing” that has state (data) and behavior (methods).

But how do we create these objects?
How does Python know what a “Student” looks like? What data should it have? What behaviors should it have?

This is where a **Class** comes in.

In simple English:
A class is a blueprint, template, or factory for creating objects.

You write the class **once**.
Then you use that class to create **as many objects as you want**.


# 2. Why Classes Exist

Imagine you are building houses.

You do not design every single house from scratch.
You draw a **blueprint** once.
Then you use that blueprint to build 50 houses.

Each house is a separate, physical thing.
But they all share the same design.

In programming:
- The **Blueprint** = Class
- The **Actual House** = Object

Without classes, if you wanted 100 students, you would have to manually create 100 separate dictionaries and 100 separate functions.
With a class, you define the “Student” template once, and just stamp out 100 student objects.


# 3. Real-World Analogy 1: Blueprint and House

```text
Blueprint (Class)
    ↓
Defines: 2 bedrooms, 1 kitchen, 1 garage

Actual House 1 (Object)
    ↓
Painted Blue, owned by Ali

Actual House 2 (Object)
    ↓
Painted Red, owned by Sara
```

The blueprint itself is not a house. You cannot live in a blueprint.
The blueprint is just the instructions.
The houses are the actual objects created from those instructions.


# 4. Real-World Analogy 2: Cookie Cutter and Cookies

```text
Cookie Cutter (Class)
    ↓
Star shape

Cookie 1 (Object) -> Chocolate flavor
Cookie 2 (Object) -> Vanilla flavor
Cookie 3 (Object) -> Strawberry flavor
```

The cookie cutter defines the *shape* and *structure*.
The cookies are the *actual items* you can eat.


# 5. Syntax

To create a class in Python, we use the `class` keyword.

```python
Class ClassName:
    # blueprint instructions go here
```

### Naming Convention
By Python convention, class names should use **PascalCase** (every word starts with a capital letter, no spaces or underscores).

Examples:
```text
Student
BankAccount
ShoppingCart
Car
```

Functions and variables use **snake_case** (lowercase with underscores):
```text
Calculate_total
Bank_account
Shopping_cart
```


# 6. The Smallest Possible Class

If you want to create a class but don’t know what to put inside it yet, you use the `pass` keyword.

`pass` means: “Do nothing for now, just let the code exist.”

```python
Class Student:
    Pass
```

This defines a completely empty blueprint called `Student`.


# 7. Creating an Object from a Class

Once the class (blueprint) exists, you can create an object (instance) by calling the class name with parentheses `()`.

```python
Student1 = Student()
```

This is called **instantiation**.
You are creating an **instance** (an object) of the `Student` class.


# 8. Full Smallest Example

```python
# 1. Create the blueprint
Class Student:
    Pass

# 2. Create actual objects from the blueprint
Student1 = Student()
Student2 = Student()

# 3. Prove they exist
Print(student1)
Print(student2)
```

Output:
```text
<__main__.Student object at 0x7f8b9c0…>
<__main__.Student object at 0x7f8b9c1…>
```


# 9. Line-by-Line Explanation

## Line 1 & 2
```python
Class Student:
    Pass
```
This tells Python:
“Create a new template called Student. It doesn’t have any special rules or data yet.”


## Line 5
```python
Student1 = Student()
```
This tells Python:
“Use the Student blueprint to create a brand new, actual Student object. Store it in the variable `student1`.”


## Line 6
```python
Student2 = Student()
```
This tells Python:
“Use the Student blueprint AGAIN to create a SECOND, completely separate Student object. Store it in the variable `student2`.”


## Lines 9 & 10
```python
Print(student1)
Print(student2)
```
When you print an object directly, Python shows you its **identity**.
It tells you:
1. It is a `Student` object.
2. It is located at a specific memory address (`0x7f…`).

Notice that the memory addresses are **different**.
This proves that `student1` and `student2` are two completely separate objects, even though they were made from the same blueprint.


# 10. What Happens Internally When You Create an Object?

When Python sees `student1 = Student()`:

1. Python looks at the `Student` class blueprint.
2. Python goes into the computer’s memory and carves out a new, empty space.
3. Python creates a new object in that space.
4. Python gives that object a unique ID (Identity).
5. Python attaches the variable name `student1` to that object.

Visual Diagram:

```text
Memory:
[ Object ID 101 ] <──── student1
[ Object ID 102 ] <──── student2
```


# 11. Adding Attributes to Objects Manually

Right now, our `Student` class is empty.
But in Python, objects are very flexible. You can attach data (attributes) to them directly after creating them using the dot `.` notation.

```python
Class Student:
    Pass

Student1 = Student()
Student1.name = “Kamraan”
Student1.age = 22

Student2 = Student()
Student2.name = “Ali”
Student2.age = 20

Print(student1.name)
Print(student2.name)
```

Output:
```text
Kamraan
Ali
```

### What is happening here?
1. We created an empty object: `student1 = Student()`
2. We reached inside that specific object and created a variable called `name`: `student1.name = “Kamraan”`
3. We did the same for `student2`.

`student1` has its own `name`.
`student2` has its own `name`.
They do not interfere with each other.


# 12. Why Doing It Manually Is a Bad Idea

While the code above works, it is **bad design**.

Why?
Because a class is supposed to be a **blueprint**.
If a blueprint for a house says “Every house must have a door”, you shouldn’t have to manually glue a door onto every house after it is built. The blueprint should handle it!

In our manual code:
```python
Student1 = Student()
Student1.name = “Kamraan”
```
What if we forget to add the name?
```python
Student3 = Student()
Print(student3.name) # ERROR! AttributeError
```

In the next parts, we will learn how to force the blueprint to automatically set up the data (using `__init__` and `self`).
But for now, understand that adding attributes manually is just to help you visualize that **every object holds its own separate data**.


# 13. Class vs Object (The Big Picture)

Let’s summarize the difference before we go deeper in the next part.

| Feature | Class | Object |
| :--- | :--- | :--- |
| **What is it?** | The blueprint / template | The actual thing built from the blueprint |
| **Example** | The concept of a “Car” | My specific red Toyota in the driveway |
| **Data** | Defines *what* data will exist | Holds the *actual* data values |
| **Memory** | Doesn’t hold data memory itself | Takes up actual space in memory |
| **Quantity** | Usually written only once | Can create thousands of them |
| **Creation** | `class Car:` | `my_car = Car()` |


# 14. Common Beginner Mistake 1

## Mistake
Forgetting the parentheses when creating an object.

Incorrect:
```python
Class Student:
    Pass

Student1 = Student  # Missing ()
Print(student1)
```
Output:
```text
<class ‘__main__.Student’>
```
Why? Because without parentheses, you are just referring to the **Class itself** (the blueprint), not creating an **Object** (the house).

Correct:
```python
Student1 = Student()
```


# 15. Common Beginner Mistake 2

## Mistake
Naming classes with lowercase letters or underscores.

Incorrect (Works, but breaks Python conventions):
```python
Class student_profile:
    Pass
```

Correct (PascalCase):
```python
Class StudentProfile:
    Pass
```
Following conventions makes your code readable to other professional Python developers. If they see `StudentProfile`, they instantly know it is a Class. If they see `student_profile`, they assume it is a variable or function.


# 16. Common Beginner Mistake 3

## Mistake
Thinking the Class holds the data of the objects.

Incorrect thinking:
“I put Kamraan’s name inside the Student class.”

Correct thinking:
“The Student class is just a template. Kamraan’s name is stored inside the `student1` object. Ali’s name is stored inside the `student2` object.”

Visual:
```text
Class (Student)
   │
   ├──► Object 1 (student1) -> name: “Kamraan”
   │
   └──► Object 2 (student2) -> name: “Ali”
```


# 17. Practice

Attempt these to solidify the concept of blueprints and objects.

## Level 1 — Beginner

### Exercise 1
Create an empty class called `Car` using the `pass` keyword.
Create two objects from it: `car1` and `car2`.
Print both objects to see their memory addresses.

### Exercise 2
Create a class called `Dog`.
Create an object called `my_dog`.
Manually add an attribute called `breed` and set it to `”Golden Retriever”`.
Print `my_dog.breed`.


## Level 2 — Intermediate

### Exercise 3
Create a class called `BankAccount`.
Create two objects: `ali_account` and `sara_account`.
Give `ali_account` a `balance` of `1000`.
Give `sara_account` a `balance` of `500`.
Print both balances to prove they are completely separate.

### Exercise 4
Look at this code. What will it print, and why?
```python
Class Phone:
    Pass

Phone1 = Phone()
Phone2 = Phone()

Phone1.brand = “Apple”
Phone2.brand = “Samsung”

Print(phone1.brand)
Print(phone2.brand)
```


## Level 3 — Challenge

### Exercise 5
Create a class called `Book`.
Create a list that will hold 3 Book objects.
Create 3 separate Book objects.
Manually add a `title` attribute to each one.
Put all 3 objects inside your list.
Use a `for` loop to print the `title` of every book in the list.


# 18. Interview Questions

### Question 1
What is a class in Python?
**Expected Answer:**
A class is a blueprint or template used to create objects. It defines the structure, attributes, and methods that the objects created from it will have.

### Question 2
What is the difference between a class and an object?
**Expected Answer:**
A class is the conceptual blueprint, while an object is the actual instance created in memory from that blueprint. You write a class once, but you can create many objects from it.

### Question 3
What is the correct naming convention for a class in Python?
**Expected Answer:**
Classes should use PascalCase (also known as CamelCase), where every word starts with a capital letter and there are no underscores, like `BankAccount` or `StudentProfile`.

### Question 4
What does the `pass` keyword do inside a class?
**Expected Answer:**
It acts as a placeholder. It tells Python that the class definition is intentionally empty for now, preventing a syntax error.

### Question 5
If I create two objects from the same class, do they share the same data?
**Expected Answer:**
No. Each object is a separate instance with its own identity and its own copy of the attributes. Changing the data in one object does not affect the other.


# End of Part 17

You now understand:
```text
What a class is (blueprint)
What an object is (instance)
How to write a basic class
How to instantiate (create) objects
How to manually attach attributes to objects
The difference between class memory and object memory
```

Right now, adding attributes manually (`student1.name = “Kamraan”`) is messy and unsafe.
In the real world, a blueprint should automatically set up the house the moment it is built.

