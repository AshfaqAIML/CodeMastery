---
lesson_id: ADVANCED-PYTHON-CH03-L04
title: "Part 18: CLASS VS OBJECT"
chapter_id: ADVANCED-PYTHON-CH03
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 4
original_slug: "part-18-class-vs-object"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

In Part 17, you learned:

```text
A class is a blueprint.
An object is the actual thing created from that blueprint.
```

Now we will make this distinction extremely clear.

Because if you confuse class and object, almost everything in OOP becomes confusing.

So let’s slow down and compare them deeply.

---

# 2. The Core Difference

```text
Class = Blueprint
Object = Actual instance created from the blueprint
```

Another way:

```text
Class defines structure.
Object contains actual data.
```

Another way:

```text
Class is the template.
Object is the copy created from that template.
```

---

# 3. Simple Table

| Class | Object |
|---|---|
| Blueprint | Actual instance |
| Template | Real thing created from template |
| Defines what data and behavior can exist | Contains actual data and usable behavior |
| Usually created once | Can create many objects from it |
| Does not hold specific user data | Holds specific values |
| Example: `Student` | Example: `student1`, `student2` |

---

# 4. Real-World Analogy: House Blueprint

A blueprint for a house says:

```text
This house will have:
- 3 rooms
- 2 bathrooms
- 1 kitchen
- a door
- windows
```

But the blueprint is not a real house.

You cannot live inside the blueprint.

The actual house is the object.

```text
Blueprint       -> Class
Actual house    -> Object
```

You can build many houses from the same blueprint.

```text
House 1 -> Blue color
House 2 -> White color
House 3 -> Red color
```

Each house is separate.

Each house can have different data.

But they all follow the same structure.

---

# 5. Real-World Analogy: Cookie Cutter

```text
Cookie cutter  -> Class
Cookies        -> Objects
```

The cookie cutter defines the shape.

But you cannot eat the cookie cutter.

The cookies are the actual things.

You can make:

```text
chocolate cookie
vanilla cookie
strawberry cookie
```

All created from the same cutter.

---

# 6. Real-World Analogy: Car Factory

```text
Car design document -> Class
Actual cars         -> Objects
```

The design says:

```text
A car has:
- color
- brand
- speed

A car can:
- start()
- accelerate()
- brake()
```

Then the factory creates actual cars:

```text
Car 1: Red Toyota
Car 2: Black Honda
Car 3: White Tesla
```

The class defines:

```text
what a car can have
what a car can do
```

The object contains:

```text
actual color
actual brand
actual speed
```

---

# 7. Real-World Analogy: Student Form

Imagine a blank student registration form.

The form says:

```text
Name: ________
Age: ________
Marks: ________
```

The blank form is like a class.

It defines the structure.

But it does not contain a real student yet.

When you fill it:

```text
Name: Kamraan
Age: 22
Marks: [80, 90, 70]
```

That filled form is like an object.

You can fill many forms:

```text
Form 1: Kamraan
Form 2: Ali
Form 3: Sara
```

Each filled form is a separate object.

---

# 8. Python Example: Class

```python
class Student:
    pass
```

This creates a class.

It says:

```text
There is now a type called Student.
```

But no actual student exists yet.

---

# 9. Python Example: Object

```python
student1 = Student()
```

This creates an object.

It says:

```text
Create an actual Student object from the Student class.
```

Now a real object exists in memory.

---

# 10. Multiple Objects from One Class

```python
class Student:
    pass

student1 = Student()
student2 = Student()
student3 = Student()
```

Here:

```text
Student is the class.
student1 is an object.
student2 is an object.
student3 is an object.
```

All three objects came from the same class.

But they are three separate objects.

Visual:

```text
Student Class
     ↓
     creates
     ↓
student1
student2
student3
```

---

# 11. Class Defines Structure

A class defines what objects of that type can have and do.

Conceptually:

```text
Student class says:
    A student can have:
        name
        age
        marks

    A student can do:
        study()
        attend_class()
        calculate_result()
```

The class is the rulebook.

---

# 12. Object Contains Actual Data

An object contains real values.

Example:

```text
student1:
    name = "Kamraan"
    age = 22
    marks = [80, 90, 70]

student2:
    name = "Ali"
    age = 20
    marks = [60, 70, 80]
```

The class defines:

```text
name, age, marks can exist
```

The objects contain:

```text
actual name
actual age
actual marks
```

---

# 13. Adding Attributes to Objects

Example:

```python
class Student:
    pass

student1 = Student()
student2 = Student()

student1.name = "Kamraan"
student1.age = 22

student2.name = "Ali"
student2.age = 20

print(student1.name)
print(student2.name)
```

Output:

```text
Kamraan
Ali
```

---

# 14. Line-by-Line Explanation

## Class Definition

```python
class Student:
    pass
```

This creates the blueprint.

No actual student exists yet.

---

## Create First Object

```python
student1 = Student()
```

This creates the first actual Student object.

---

## Create Second Object

```python
student2 = Student()
```

This creates a second, separate Student object.

---

## Add Data to First Object

```python
student1.name = "Kamraan"
student1.age = 22
```

Now `student1` has:

```text
name = "Kamraan"
age = 22
```

---

## Add Data to Second Object

```python
student2.name = "Ali"
student2.age = 20
```

Now `student2` has:

```text
name = "Ali"
age = 20
```

---

# 15. Visual Memory Diagram

```text
Class:
Student
    blueprint for students

Objects:

student1
├── name = "Kamraan"
└── age = 22

student2
├── name = "Ali"
└── age = 20
```

Important:

```text
student1 and student2 are separate.
Changing one does not change the other.
```

---

# 16. Objects Are Independent

Example:

```python
class Student:
    pass

student1 = Student()
student2 = Student()

student1.name = "Kamraan"

print(student1.name)
```

Output:

```text
Kamraan
```

Now try:

```python
print(student2.name)
```

Error:

```text
AttributeError: 'Student' object has no attribute 'name'
```

Why?

Because `student2` never got a `name` attribute.

This proves each object stores its own data.

---

# 17. The Class Is Not the Object

This is extremely important.

This code:

```python
class Student:
    pass
```

does not create a student.

It creates a type called `Student`.

This code:

```python
student1 = Student()
```

creates an actual object.

---

# 18. Using `type()` to See the Class

You can ask Python what type an object is.

```python
class Student:
    pass

student1 = Student()

print(type(student1))
```

Output:

```text
<class '__main__.Student'>
```

This means:

```text
student1 is an object.
Its class is Student.
```

---

# 19. Built-in Example: Strings

You have already seen class and object behavior with strings.

```python
name = "Kamraan"
```

Here:

```text
str is the class
name is an object
```

More precisely:

```text
"Kamraan" is a string object
str is the string class
```

Check it:

```python
name = "Kamraan"

print(type(name))
```

Output:

```text
<class 'str'>
```

So:

```text
name is an object of class str
```

---

# 20. Built-in Example: Lists

```python
marks = [80, 90, 70]

print(type(marks))
```

Output:

```text
<class 'list'>
```

Here:

```text
list is the class
marks is an object
```

When you write:

```python
marks.append(60)
```

you are using a method belonging to the list object.

---

# 21. Built-in Example: Dictionaries

```python
student = {
    "name": "Kamraan",
    "age": 22
}

print(type(student))
```

Output:

```text
<class 'dict'>
```

Here:

```text
dict is the class
student is an object
```

---

# 22. Class Is a Factory

Think of the class as a factory.

```text
Student class
    ↓
produces
    ↓
student1
student2
student3
```

The factory does not contain the actual students.

It contains the process for making students.

---

# 23. Object Is an Instance

The word **instance** means:

> one actual object created from a class

So these sentences mean the same thing:

```text
student1 is an object.
student1 is an instance of Student.
student1 is an instance of the Student class.
```

You will hear the word “instance” a lot in OOP.

---

# 24. Example Using the Word Instance

```python
class Car:
    pass

my_car = Car()
```

We can say:

```text
Car is the class.
my_car is an object.
my_car is an instance of Car.
```

All three are correct.

---

# 25. One Class, Many Instances

```python
class Car:
    pass

car1 = Car()
car2 = Car()
car3 = Car()
```

Now:

```text
car1, car2, car3 are three instances of Car.
```

Visual:

```text
Car class
   ↓
car1
car2
car3
```

---

# 26. Class vs Variable

Sometimes beginners confuse class names with variable names.

This is a class:

```python
class Student:
    pass
```

This is a variable:

```python
student1 = Student()
```

The class name is usually capitalized:

```python
Student
```

The variable name is usually lowercase:

```python
student1
```

This convention helps you quickly understand code.

---

# 27. Class vs Object in One Picture

```text
Class
├── Defines possible attributes
├── Defines possible methods
├── Acts as blueprint
└── Does not contain specific object data

Object
├── Created from class
├── Contains actual attribute values
├── Can call methods
└── Has its own identity
```

---

# 28. Example: Bank Account

Class:

```text
BankAccount
    can have:
        owner
        balance

    can do:
        deposit()
        withdraw()
```

Objects:

```text
account1
    owner = "Kamraan"
    balance = 1000

account2
    owner = "Ali"
    balance = 500
```

The class defines the structure.

The objects hold actual values.

---

# 29. Example: Employee

Class:

```text
Employee
    can have:
        name
        employee_id
        salary

    can do:
        work()
        calculate_salary()
```

Objects:

```text
employee1
    name = "Sara"
    employee_id = 101
    salary = 50000

employee2
    name = "Ahmed"
    employee_id = 102
    salary = 60000
```

Again:

```text
Employee is the class.
employee1 and employee2 are objects.
```

---

# 30. Example: Product

Class:

```text
Product
    can have:
        name
        price
        quantity

    can do:
        calculate_total_value()
        apply_discount()
```

Objects:

```text
product1
    name = "Laptop"
    price = 1000
    quantity = 5

product2
    name = "Mouse"
    price = 20
    quantity = 50
```

---

# 31. Why This Separation Is Powerful

Because you write the class once.

Then you can create many objects without repeating the structure.

Without class:

```python
student1 = {
    "name": "Kamraan",
    "age": 22
}

student2 = {
    "name": "Ali",
    "age": 20
}

student3 = {
    "name": "Sara",
    "age": 21
}
```

This is fine for small data.

But with a class, the structure and behavior can be defined once.

Later, instead of just data, each student can have its own methods:

```python
student1.study()
student2.study()
```

---

# 32. Common Beginner Mistake 1

## Mistake

Calling the class name as if it is an object.

Incorrect thinking:

```python
Student.name = "Kamraan"
```

This treats the class like a specific student.

Usually you want an object:

```python
student1 = Student()
student1.name = "Kamraan"
```

The class is the blueprint.

The object is the actual student.

---

# 33. Common Beginner Mistake 2

## Mistake

Forgetting parentheses when creating an object.

Incorrect:

```python
student1 = Student
```

This does not create an object.

It makes `student1` refer to the class itself.

Correct:

```python
student1 = Student()
```

Now `student1` is an object.

---

# 34. Common Beginner Mistake 3

## Mistake

Thinking all objects from the same class automatically share data.

Incorrect thinking:

```text
If I change student1.name, student2.name will also change.
```

Not true.

Each object has its own attributes.

Example:

```python
student1.name = "Kamraan"
student2.name = "Ali"
```

These are separate.

---

# 35. Common Beginner Mistake 4

## Mistake

Using lowercase class names.

Not illegal, but not recommended:

```python
class student:
    pass
```

Recommended:

```python
class Student:
    pass
```

Python style uses PascalCase for classes.

---

# 36. Common Beginner Mistake 5

## Mistake

Confusing class definition with object creation.

This defines the class:

```python
class Student:
    pass
```

This creates the object:

```python
student1 = Student()
```

Definition creates the blueprint.

Parentheses create the object.

---

# 37. Mental Model

Keep this mental model:

```text
Class
  ↓
Blueprint / Template / Factory

Object
  ↓
Actual instance created from the class
```

And:

```text
Class defines
Object contains
```

---

# 38. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Create an empty class:

```python
Car
```

Then create two objects:

```python
car1
car2
```

Print both objects.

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

Add these attributes manually:

```text
brand = "Android"
battery = 80
```

Print both attributes.

---

### Exercise 3

What is the difference between these two lines?

```python
class Student:
    pass
```

and:

```python
student1 = Student()
```

Explain in your own words.

---

## Level 2 — Intermediate

### Exercise 4

Create a class:

```python
Book
```

Create two objects:

```python
book1
book2
```

Give `book1`:

```text
title = "Python Basics"
price = 500
```

Give `book2`:

```text
title = "OOP in Python"
price = 800
```

Print both titles and prices.

---

### Exercise 5

Predict the output:

```python
class Dog:
    pass

dog1 = Dog()
dog2 = Dog()

dog1.name = "Max"
dog2.name = "Rocky"

print(dog1.name)
print(dog2.name)
```

---

### Exercise 6

Predict what happens:

```python
class Dog:
    pass

dog1 = Dog()
dog2 = Dog()

dog1.name = "Max"

print(dog2.name)
```

Explain why.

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

Then use a loop? Not yet possible easily unless you put them in a list.

So put all three objects into a list:

```python
employees = [employee1, employee2, employee3]
```

Then use a `for` loop to print each employee’s name.

---

### Exercise 8

In your own words, explain:

```text
Why is a class called a blueprint?
Why is an object called an instance?
```

Use one real-world example.

---

# 39. Interview Questions

---

## Question 1

What is the difference between a class and an object?

Expected answer:

> A class is a blueprint or template. An object is an actual instance created from that class.

---

## Question 2

What does this line do?

```python
student1 = Student()
```

Expected answer:

> It creates an object, or instance, of the `Student` class.

---

## Question 3

What is an instance?

Expected answer:

> An instance is a specific object created from a class.

---

## Question 4

If two objects are created from the same class, do they automatically share data?

Expected answer:

> No. Each object has its own separate attributes and identity.

---

## Question 5

What will `type(student1)` show if `student1 = Student()`?

Expected answer:

> It will show that `student1` is an object of the `Student` class.

---

## Question 6

Why do class names usually start with a capital letter?

Expected answer:

> It is a Python convention called PascalCase. It helps distinguish classes from variables and functions.

---

# End of Part 18

You now clearly understand:

```text
class vs object
blueprint vs instance
structure vs actual data
template vs created thing
class definition vs object creation
```

