---
lesson_id: ADVANCED-PYTHON-CH03-L06
title: "Part 20: METHODS"
chapter_id: ADVANCED-PYTHON-CH03
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 6
original_slug: "part-20-methods"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

A **method** is a function that belongs to an object.

In simple English:

> A method is an action an object can perform.

You already know:

```text
attribute = what an object has
method    = what an object can do
```

Example:

```text
Student object
├── Attributes
│   ├── name
│   ├── age
│   └── marks
│
└── Methods
    ├── study()
    ├── attend_class()
    └── calculate_result()
```

---

# 2. Why Methods Exist

Objects are not just containers of data.

They should be able to do things.

For example, a student object should be able to:

```text
study
attend class
calculate result
```

A bank account object should be able to:

```text
deposit money
withdraw money
check balance
```

Methods allow objects to perform actions using their own data.

---

# 3. Real-World Analogy

Think of a smartphone.

It has data:

```text
battery_level
contacts
camera_on
```

It also has actions:

```text
take_photo()
make_call()
send_message()
```

Those actions are methods.

In Python-like thinking:

```python
phone.take_photo()
phone.make_call()
phone.send_message()
```

---

# 4. Another Real-World Analogy

Think of a car.

Data:

```text
speed
fuel
color
```

Actions:

```text
accelerate()
brake()
refuel()
```

The car does not need an outside function like:

```python
accelerate(car)
```

In object-oriented thinking, the car itself can accelerate:

```python
car.accelerate()
```

---

# 5. Function vs Method

This distinction is very important.

## Function

A function is standalone.

```python
def greet():
    print("Hello")
```

You call it directly:

```python
greet()
```

---

## Method

A method belongs to an object.

```python
student.greet()
```

The dot means:

```text
use the greet method belonging to this student object
```

---

# 6. Simple Comparison

```text
Function:
    greet()

Method:
    student.greet()
```

A function is called by its name.

A method is called through an object.

---

# 7. Why Methods Need `self`

Here is the big question:

Why do methods usually have `self` in parentheses?

```python
def greet(self):
    print("Hello")
```

Why not just:

```python
def greet():
    print("Hello")
```

The answer is:

> A method needs to know which object called it.

---

# 8. Why the Object Matters

Suppose we have two students:

```python
student1
student2
```

Both can call:

```python
student1.greet()
student2.greet()
```

The same method code runs.

But the method should know:

```text
Which student called me?
student1?
student2?
```

That is why Python passes the calling object into the method automatically.

That object is received by the first parameter, usually called `self`.

---

# 9. Smallest Example

```python
class Student:

    def greet(self):
        print("Hello")

student1 = Student()
student1.greet()
```

Output:

```text
Hello
```

---

# 10. Line-by-Line Explanation

## Line 1

```python
class Student:
```

This creates a class called `Student`.

It is the blueprint.

---

## Line 3

```python
    def greet(self):
```

This defines a method called `greet` inside the class.

It has one parameter:

```python
self
```

We will explain `self` carefully in a moment.

---

## Line 4

```python
        print("Hello")
```

This is the method body.

It runs when the method is called.

---

## Line 6

```python
student1 = Student()
```

This creates an actual object from the `Student` class.

---

## Line 7

```python
student1.greet()
```

This calls the `greet` method on the `student1` object.

---

# 11. What Is `self`?

For now, understand this:

```text
self is the object that called the method.
```

But let’s go deeper than that sentence.

When you write:

```python
student1.greet()
```

Python basically says:

```text
Call greet.
Give greet the object student1.
```

Inside the method:

```python
self
```

receives `student1`.

So:

```python
def greet(self):
    print("Hello")
```

When called by `student1`:

```text
self = student1
```

When called by `student2`:

```text
self = student2
```

---

# 12. Visualizing `self`

```python
student1.greet()
```

Execution idea:

```text
student1 object
      ↓
calls greet
      ↓
greet receives student1 as self
      ↓
method body runs
```

Diagram:

```text
student1 ───► Student object
                  ↑
                  │
              passed as self
                  │
              greet(self)
```

---

# 13. Method Using Object Data

Methods become powerful when they use the object’s attributes.

Example:

```python
class Student:

    def greet(self):
        print("Hello, my name is", self.name)

student1 = Student()
student1.name = "Ali"

student2 = Student()
student2.name = "Sara"

student1.greet()
student2.greet()
```

Output:

```text
Hello, my name is Ali
Hello, my name is Sara
```

---

# 14. Why This Works

The method code is written once:

```python
def greet(self):
    print("Hello, my name is", self.name)
```

But it behaves differently depending on which object calls it.

When `student1` calls it:

```text
self = student1
self.name = "Ali"
```

So it prints:

```text
Hello, my name is Ali
```

When `student2` calls it:

```text
self = student2
self.name = "Sara"
```

So it prints:

```text
Hello, my name is Sara
```

---

# 15. Execution Flow

Code:

```python
student1.greet()
```

Step-by-step:

```text
Step 1:
Python sees student1.greet()

Step 2:
Python finds the greet method from the Student class.

Step 3:
Python calls greet and passes student1 into the self parameter.

Step 4:
Inside greet:
    self = student1

Step 5:
Python runs:
    print("Hello, my name is", self.name)

Step 6:
self.name means:
    student1.name

Step 7:
Output:
    Hello, my name is Ali
```

---

# 16. Difference Between `def greet():` and `def greet(self):`

This is extremely important.

## Normal function

```python
def greet():
    print("Hello")
```

This function does not receive an object automatically.

You call it like this:

```python
greet()
```

---

## Instance method

```python
class Student:

    def greet(self):
        print("Hello")
```

This method belongs to the class.

When called through an object:

```python
student1.greet()
```

Python automatically passes the object into `self`.

So inside the method:

```text
self is the calling object
```

---

# 17. What Happens If You Forget `self`?

Example:

```python
class Student:

    def greet():
        print("Hello")

student1 = Student()
student1.greet()
```

Error:

```text
TypeError: Student.greet() takes 0 positional arguments but 1 was given
```

Why?

Because when you call:

```python
student1.greet()
```

Python automatically passes the object:

```text
greet(student1)
```

But the method was defined as:

```python
def greet():
```

It has no parameter to receive the object.

Correct version:

```python
class Student:

    def greet(self):
        print("Hello")
```

Now the method can receive the object.

---

# 18. Methods Can Read Attributes

Example:

```python
class Student:

    def show_name(self):
        print(self.name)

student1 = Student()
student1.name = "Ali"

student1.show_name()
```

Output:

```text
Ali
```

Inside the method:

```python
self.name
```

means:

```text
the name attribute of the object that called this method
```

---

# 19. Methods Can Modify Attributes

Example:

```python
class Student:

    def change_name(self, new_name):
        self.name = new_name

student1 = Student()
student1.name = "Ali"

student1.change_name("Kamraan")

print(student1.name)
```

Output:

```text
Kamraan
```

---

# 20. Execution Flow of Attribute Modification

Code:

```python
student1.change_name("Kamraan")
```

Inside method:

```python
def change_name(self, new_name):
    self.name = new_name
```

Execution:

```text
self = student1
new_name = "Kamraan"

self.name = new_name
```

This becomes:

```text
student1.name = "Kamraan"
```

So the object’s state changes.

---

# 21. Methods Can Use Multiple Attributes

Example:

```python
class Student:

    def introduce(self):
        print("Name:", self.name)
        print("Age:", self.age)

student1 = Student()
student1.name = "Kamraan"
student1.age = 22

student1.introduce()
```

Output:

```text
Name: Kamraan
Age: 22
```

The method uses both attributes of the object.

---

# 22. Methods Can Return Values

Methods do not have to only print.

They can return values too.

Example:

```python
class Student:

    def get_result(self):
        if self.marks >= 50:
            return "Pass"
        else:
            return "Fail"

student1 = Student()
student1.marks = 80

result = student1.get_result()
print(result)
```

Output:

```text
Pass
```

---

# 23. Methods Can Accept Arguments

Methods can receive normal arguments in addition to `self`.

Example:

```python
class Student:

    def add_mark(self, mark):
        self.marks.append(mark)

student1 = Student()
student1.marks = [80, 90]

student1.add_mark(70)

print(student1.marks)
```

Output:

```text
[80, 90, 70]
```

---

# 24. Explanation of `add_mark`

Method definition:

```python
def add_mark(self, mark):
    self.marks.append(mark)
```

Call:

```python
student1.add_mark(70)
```

Inside method:

```text
self = student1
mark = 70
```

Then:

```python
self.marks.append(mark)
```

means:

```python
student1.marks.append(70)
```

---

# 25. Methods Can Call Other Methods

Example:

```python
class Student:

    def get_average(self):
        total = 0

        for mark in self.marks:
            total = total + mark

        return total / len(self.marks)

    def get_result(self):
        average = self.get_average()

        if average >= 50:
            return "Pass"
        else:
            return "Fail"

student1 = Student()
student1.marks = [80, 90, 70]

print(student1.get_result())
```

Output:

```text
Pass
```

Inside `get_result`:

```python
self.get_average()
```

calls another method on the same object.

---

# 26. Methods Belong to the Class, Objects Use Them

Important idea:

```text
The method is defined inside the class.
Each object uses the same method code.
But each object passes itself as self.
```

Visual:

```text
Student class
└── greet method

student1 uses greet -> self = student1
student2 uses greet -> self = student2
```

The code is shared.

The data is separate.

---

# 27. Normal Function Version of a Method

To understand methods better, compare them with normal functions.

Method style:

```python
class Student:

    def greet(self):
        print("Hello", self.name)
```

Call:

```python
student1.greet()
```

Similar function style:

```python
def greet(student):
    print("Hello", student.name)
```

Call:

```python
greet(student1)
```

These ideas are very similar.

In the method version, Python handles passing the object automatically.

---

# 28. Why Methods Are Better Here

Without methods:

```python
greet(student1)
greet(student2)
calculate_average(student1)
calculate_average(student2)
```

With methods:

```python
student1.greet()
student2.greet()
student1.calculate_average()
student2.calculate_average()
```

The method style clearly says:

```text
This action belongs to this object.
```

---

# 29. Method Naming

Method names should be verbs.

Good method names:

```python
get_name()
calculate_average()
update_marks()
deposit()
withdraw()
start()
stop()
```

Weak method names:

```python
data()
info()
stuff()
do()
```

Use `snake_case`:

```python
calculate_average
get_result
add_mark
```

---

# 30. Common Beginner Mistake 1

## Mistake

Forgetting `self` in the method definition.

Incorrect:

```python
class Student:

    def greet():
        print("Hello")
```

Correct:

```python
class Student:

    def greet(self):
        print("Hello")
```

---

# 31. Common Beginner Mistake 2

## Mistake

Forgetting parentheses when calling a method.

Incorrect:

```python
student1.greet
```

This refers to the method.

It does not run it.

Correct:

```python
student1.greet()
```

---

# 32. Common Beginner Mistake 3

## Mistake

Calling a method without an object.

Incorrect:

```python
class Student:

    def greet(self):
        print("Hello")

greet()
```

Error:

```text
NameError or TypeError depending on context
```

Correct:

```python
student1 = Student()
student1.greet()
```

Methods need an object.

---

# 33. Common Beginner Mistake 4

## Mistake

Using an attribute as if it is a method.

Incorrect:

```python
class Student:
    pass

student1 = Student()
student1.name = "Ali"

student1.name()
```

Error:

```text
TypeError: 'str' object is not callable
```

Why?

Because `name` is an attribute containing a string.

It is not a method.

Correct:

```python
print(student1.name)
```

---

# 34. Common Beginner Mistake 5

## Mistake

Thinking `self` is a Python keyword.

`self` is not a reserved keyword.

It is just a convention.

You could technically write:

```python
class Student:

    def greet(obj):
        print("Hello", obj.name)
```

This works.

But almost all Python programmers use:

```python
self
```

So you should always use `self` too.

---

# 35. Common Beginner Mistake 6

## Mistake

Passing `self` manually when calling the method.

Incorrect:

```python
student1.greet(student1)
```

Usually wrong.

Correct:

```python
student1.greet()
```

Python automatically passes `student1` into `self`.

---

# 36. Real-World Usage

Methods are used everywhere.

## Bank Account

```python
account.deposit(1000)
account.withdraw(500)
```

## Shopping Cart

```python
cart.add_item(product)
cart.remove_item(product)
cart.calculate_total()
```

## Game Player

```python
player.move_left()
player.jump()
player.take_damage(10)
```

## Web User

```python
user.login()
user.logout()
user.update_password()
```

---

# 37. Mental Model

```text
Object
 ├── Attributes
 │    └── data
 │
 └── Methods
      └── actions
```

And:

```text
Function
    standalone action

Method
    action belonging to an object
```

---

# 38. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Create a class:

```python
Car
```

Add a method:

```python
def start(self):
```

It should print:

```text
Car started
```

Create a `Car` object and call the method.

---

### Exercise 2

Create a class:

```python
Phone
```

Add a method:

```python
def call(self):
```

It should print:

```text
Calling...
```

Create an object and call the method.

---

### Exercise 3

Predict the output:

```python
class Student:

    def greet(self):
        print("Hello")

student1 = Student()
student1.greet()
```

---

## Level 2 — Intermediate

### Exercise 4

Create a class:

```python
Student
```

Add a method:

```python
def introduce(self):
```

It should print:

```text
My name is ...
```

Use `self.name`.

Create an object, set its name, and call the method.

---

### Exercise 5

Create a class:

```python
BankAccount
```

Create an object:

```python
account
```

Manually set:

```python
account.balance = 1000
```

Add a method:

```python
def deposit(self, amount):
```

It should increase `self.balance` by `amount`.

Call:

```python
account.deposit(500)
print(account.balance)
```

Expected output:

```text
1500
```

---

### Exercise 6

Predict the output:

```python
class Student:

    def show(self):
        print(self.name)

student1 = Student()
student2 = Student()

student1.name = "Ali"
student2.name = "Sara"

student1.show()
student2.show()
```

---

## Level 3 — Challenge

### Exercise 7

Create a class:

```python
Counter
```

Create an object:

```python
counter
```

Manually set:

```python
counter.value = 0
```

Add methods:

```python
def increment(self):
def reset(self):
def show(self):
```

`increment` should increase `value` by 1.

`reset` should set `value` back to 0.

`show` should print the current value.

Test it by calling:

```python
counter.increment()
counter.increment()
counter.show()
counter.reset()
counter.show()
```

Expected output:

```text
2
0
```

---

### Exercise 8

Create a class:

```python
Student
```

Manually give an object:

```python
student.marks = [80, 90, 70]
```

Add methods:

```python
def total(self):
def average(self):
def result(self):
```

`total` should return the sum of marks.

`average` should return the average.

`result` should return `"Pass"` if average is 50 or more, otherwise `"Fail"`.

---

# 39. Interview Questions

---

## Question 1

What is a method?

Expected answer:

> A method is a function that belongs to an object or class and is called using the object.

---

## Question 2

What is the difference between a function and a method?

Expected answer:

> A function is standalone and called by name. A method belongs to an object and is called using that object, such as `student.greet()`.

---

## Question 3

Why do instance methods usually have `self`?

Expected answer:

> Because Python automatically passes the calling object into the method. `self` receives that object.

---

## Question 4

What does `self.name` mean inside a method?

Expected answer:

> It means the `name` attribute of the object that called the method.

---

## Question 5

Why does this code fail?

```python
class Student:

    def greet():
        print("Hello")

student = Student()
student.greet()
```

Expected answer:

> Because `student.greet()` automatically passes the object into the method, but `greet` has no parameter to receive it. It should be defined as `def greet(self):`.

---

## Question 6

Is `self` a keyword in Python?

Expected answer:

> No. It is just a naming convention. You can use another name, but `self` is strongly preferred.

---

## Question 7

Can methods modify object attributes?

Expected answer:

> Yes. Methods can read and change attributes using `self`, such as `self.balance = self.balance + amount`.

---

# End of Part 20

You now understand:

```text
methods
functions vs methods
why methods need self
methods reading attributes
methods modifying attributes
methods returning values
methods accepting arguments
common method mistakes
```

