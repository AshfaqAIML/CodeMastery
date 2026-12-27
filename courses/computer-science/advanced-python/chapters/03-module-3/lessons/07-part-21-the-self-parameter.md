---
lesson_id: ADVANCED-PYTHON-CH03-L07
title: "Part 21: THE `self` PARAMETER"
chapter_id: ADVANCED-PYTHON-CH03
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 7
original_slug: "part-21-the-self-parameter"
---

**Prerequisites.** None recorded.

---


## 1. Concept

The `self` parameter is one of the most important ideas in Python OOP.

In simple English:

`self` is the specific object that is calling the method.

But we will not stop at that sentence.

We will understand exactly what that means.


# 2. Why `self` Exists

Imagine you have two student objects:

```python
Student1
Student2
```

Both are created from the same class:

```python
Class Student:
    …
```

Both can use the same method:

```python
Student1.greet()
Student2.greet()
```

The method code is written only once.

But Python must know:

```text
Which object called this method?
Was it student1?
Was it student2?
```

The method needs the object because it may need to use that object’s data.

Example:

```python
Def greet(self):
    Print(“Hello”, self.name)
```

If `student1` calls it, Python should use:

```python
Student1.name
```

If `student2` calls it, Python should use:

```python
Student2.name
```

`self` is how the method receives that object.


# 3. Real-World Analogy

Think of a doctor’s appointment system.

The doctor has one general process:

```text
Check_patient(patient)
```

When Ali comes:

```text
Patient = Ali
```

When Sara comes:

```text
Patient = Sara
```

The same doctor process works for different people.

Inside the method, `self` is like the `patient` parameter.

It tells the method:

Which specific object am I working with right now?


# 4. Another Analogy

Think of a bank teller.

The teller has one procedure:

```text
Withdraw(account, amount)
```

If your account calls withdraw:

```text
Account = your account
```

If someone else’s account calls withdraw:

```text
Account = their account
```

In Python methods, the object is automatically passed.

That automatically passed object is received by `self`.


# 5. Smallest Example

```python
Class Student:

    Def greet(self):
        Print(“Hello”)

Student = Student()
Student.greet()
```

Output:

```text
Hello
```

Even though we call:

```python
Student.greet()
```

With no argument, the method is defined with:

```python
Self
```

Why?

Because Python automatically passes the object into the method.


# 6. Line-by-Line Explanation

## Class Definition

```python
Class Student:
```

This creates the `Student` class.


## Method Definition

```python
    Def greet(self):
```

This defines a method called `greet`.

It has one parameter:

```python
Self
```

This parameter will receive the object that calls the method.


## Method Body

```python
        Print(“Hello”)
```

This runs when the method is called.


## Object Creation

```python
Student = Student()
```

This creates an actual object.


## Method Call

```python
Student.greet()
```

This calls the method on the `student` object.

Python automatically passes `student` into `self`.


# 7. What Does Python Actually Do?

When you write:

```python
Student.greet()
```

Python behaves roughly as if you wrote:

```python
Student.greet(student)
```

This is extremely important.

Let’s prove it.


# 8. Proving the Equivalence

Code:

```python
Class Student:

    Def greet(self):
        Print(“Hello from”, self.name)

Student = Student()
Student.name = “Ali”

Student.greet()
Student.greet(student)
```

Output:

```text
Hello from Ali
Hello from Ali
```

Both calls work the same way.

Why?

Because:

```python
Student.greet()
```

Automatically sends `student` into the method.

And:

```python
Student.greet(student)
```

Manually sends `student` into the method.

Inside the method:

```python
Self = student
```


# 9. Visual Diagram

```python
Student.greet()
```

Execution idea:

```text
Student object
     ↓
Calls greet
     ↓
Python passes student object
     ↓
Greet receives it as self
     ↓
Method body runs
```

Diagram:

```text
Student ───► Student object
                  ↑
                  │
              Passed as self
                  │
              Greet(self)
```


# 10. Why `self` Is Required

Consider this:

```python
Class Student:

    Def greet(self):
        Print(“Hello”)
```

When called:

```python
Student.greet()
```

Python effectively does:

```python
Student.greet(student)
```

So the method receives one argument.

Therefore, the method definition must have a parameter to receive it.

That parameter is:

```python
Self
```

If you define:

```python
Def greet():
```

There is no parameter to receive the object.

Python gives an error.


# 11. What Happens If You Forget `self`?

Incorrect:

```python
Class Student:

    Def greet():
        Print(“Hello”)

Student = Student()
Student.greet()
```

Error:

```text
TypeError: Student.greet() takes 0 positional arguments but 1 was given
```

Why?

Because Python tried to call:

```python
Student.greet(student)
```

But the method was defined as:

```python
Def greet():
```

It expected zero arguments.

Python still passed the object.

So there was a mismatch.

Correct:

```python
Class Student:

    Def greet(self):
        Print(“Hello”)
```


# 12. `self` Allows the Same Method to Work on Different Objects

Example:

```python
Class Student:

    Def greet(self):
        Print(“Hello from”, self.name)

Student1 = Student()
Student1.name = “Ali”

Student2 = Student()
Student2.name = “Sara”

Student1.greet()
Student2.greet()
```

Output:

```text
Hello from Ali
Hello from Sara
```

The method code is the same:

```python
Print(“Hello from”, self.name)
```

But the object is different.

For `student1`:

```text
Self = student1
Self.name = “Ali”
```

For `student2`:

```text
Self = student2
Self.name = “Sara”
```


# 13. Memory Diagram

```text
Class:
Student
    Greet method

Objects:

Student1
└── name = “Ali”

Student2
└── name = “Sara”
```

When:

```python
Student1.greet()
```

Happens:

```text
Self ───► student1
```

When:

```python
Student2.greet()
```

Happens:

```text
Self ───► student2
```

The method code is shared.

The object data is separate.


# 14. `self` Is Not Magic

`self` is just a parameter name.

This code:

```python
Class Student:

    Def greet(self):
        Print(“Hello”)
```

Is conceptually similar to:

```python
Class Student:

    Def greet(current_object):
        Print(“Hello”)
```

Python does not care about the name.

It cares about the position.

The first parameter receives the object.

But by strong convention, always use:

```python
Self
```


# 15. `self` Is Not a Keyword

Python keywords are reserved words like:

```text
Def
Class
Return
If
Else
For
While
```

`self` is not reserved.

You could technically write:

```python
Class Student:

    Def greet(obj):
        Print(“Hello”)
```

And this would still work.

But it would confuse other Python developers.

Always write:

```python
Self
```


# 16. `self` Is Not Passed Manually

Usually, you do not pass `self` yourself.

Correct:

```python
Student.greet()
```

Incorrect:

```python
Student.greet(student)
```

Why is the second one usually wrong?

Because Python already passes `student` automatically.

So Python would try to pass two objects:

```text
The automatic one
Your manual one
```

Example:

```python
Class Student:

    Def greet(self):
        Print(“Hello”)

Student = Student()
Student.greet(student)
```

Error:

```text
TypeError: Student.greet() takes 1 positional argument but 2 were given
```

Correct call:

```python
Student.greet()
```


# 17. But You Can Call Through the Class

This is valid:

```python
Student.greet(student)
```

Because here you are calling the method through the class.

So you must provide the object manually.

This is mostly for understanding internals.

In normal code, use:

```python
Student.greet()
```


# 18. `self` With Attributes

Attributes store object data.

Example:

```python
Class Student:

    Def show_name(self):
        Print(self.name)

Student1 = Student()
Student1.name = “Ali”

Student1.show_name()
```

Output:

```text
Ali
```

Inside the method:

```python
Self.name
```

Means:

```text
The name attribute of the object that called this method
```

Since `student1` called it:

```text
Self = student1
Self.name = student1.name = “Ali”
```


# 19. `self` With Multiple Attributes

Example:

```python
Class Student:

    Def introduce(self):
        Print(“Name:”, self.name)
        Print(“Age:”, self.age)

Student1 = Student()
Student1.name = “Kamraan”
Student1.age = 22

Student1.introduce()
```

Output:

```text
Name: Kamraan
Age: 22
```

Inside the method:

```text
Self.name = “Kamraan”
Self.age = 22
```


# 20. `self` Can Modify Attributes

Example:

```python
Class Student:

    Def change_name(self, new_name):
        Self.name = new_name

Student1 = Student()
Student1.name = “Ali”

Student1.change_name(“Kamraan”)

Print(student1.name)
```

Output:

```text
Kamraan
```

Inside the method:

```python
Self.name = new_name
```

Since:

```text
Self = student1
New_name = “Kamraan”
```

This becomes:

```python
Student1.name = “Kamraan”
```


# 21. `self` Can Call Other Methods

Example:

```python
Class Student:

    Def get_name(self):
        Return self.name

    Def greet(self):
        Name = self.get_name()
        Print(“Hello”, name)

Student1 = Student()
Student1.name = “Ali”

Student1.greet()
```

Output:

```text
Hello Ali
```

Inside `greet`:

```python
Self.get_name()
```

Calls `get_name` on the same object.

It is like:

```python
Student1.get_name()
```

But written from inside the object.


# 22. Execution Flow of `self.get_name()`

Code:

```python
Student1.greet()
```

Execution:

```text
Step 1:
Python calls greet on student1.

Step 2:
Inside greet:
    Self = student1

Step 3:
Python runs:
    Name = self.get_name()

Step 4:
This means:
    Name = student1.get_name()

Step 5:
Inside get_name:
    Self = student1

Step 6:
Get_name returns:
    Student1.name

Step 7:
Greet prints:
    Hello Ali
```


# 23. Why Not Just Use the Variable Name Directly?

You may think:

Why not write:

```python
Class Student:

    Def greet(self):
        Print(“Hello”, student1.name)
```

Because that method would only work for `student1`.

What about `student2`?

What about `student3`?

Using `self` makes the method work for any object created from the class.

Example:

```python
Class Student:

    Def greet(self):
        Print(“Hello”, self.name)

Student1 = Student()
Student1.name = “Ali”

Student2 = Student()
Student2.name = “Sara”

Student1.greet()
Student2.greet()
```

Output:

```text
Hello Ali
Hello Sara
```

The same method works for all objects.


# 24. `self` Is Local to the Method

Inside a method, `self` exists only during that method call.

Example:

```python
Class Student:

    Def greet(self):
        Print(self.name)

Student1 = Student()
Student1.name = “Ali”

Student1.greet()
```

Inside `greet`, `self` exists.

After the method ends, you do not use `self` outside the method.

This will fail:

```python
Print(self)
```

Unless you are inside a method or have defined a variable called `self`.


# 25. `self` Is Not the Class

This is important.

```text
Self is the object.
It is not the class.
```

Example:

```python
Class Student:

    Def show(self):
        Print(self)

Student1 = Student()
Student1.show()
```

It will print something like:

```text
<__main__.Student object at 0x7f…>
```

This means:

```text
Self is a Student object
```

Not:

```text
Student class
```


# 26. Difference Between `Student` and `self`

```python
Student
```

Is the class.

```python
Student1
```

Is an object.

Inside a method called by `student1`:

```python
Self
```

Is the same object as `student1`.

So:

```text
Student = blueprint
Student1 = actual object
Self = the object inside the method
```


# 27. Visual Example with Two Objects

```python
Class Student:

    Def greet(self):
        Print(“Hello from”, self.name)

Student1 = Student()
Student1.name = “Ali”

Student2 = Student()
Student2.name = “Sara”

Student1.greet()
Student2.greet()
```

Memory picture:

```text
Student class
    Greet method

Student1 object
    Name = “Ali”

Student2 object
    Name = “Sara”
```

Call 1:

```python
Student1.greet()
```

```text
Self ───► student1
Self.name ───► “Ali”
```

Call 2:

```python
Student2.greet()
```

```text
Self ───► student2
Self.name ───► “Sara”
```


# 28. Method Code Is Shared

The method is defined inside the class:

```python
Class Student:

    Def greet(self):
        Print(“Hello from”, self.name)
```

Python does not create a completely new greet function inside every object.

The objects use the same method from the class.

But each call receives a different `self`.

Visual:

```text
Student class
└── greet method

Student1 uses greet with self = student1
Student2 uses greet with self = student2
```

This saves memory and keeps code organized.


# 29. Common Beginner Mistake 1

## Mistake

Defining a method without `self`.

Incorrect:

```python
Class Student:

    Def greet():
        Print(“Hello”)
```

Then calling:

```python
Student = Student()
Student.greet()
```

Error:

```text
TypeError
```

Correct:

```python
Class Student:

    Def greet(self):
        Print(“Hello”)
```


# 30. Common Beginner Mistake 2

## Mistake

Passing `self` manually.

Incorrect:

```python
Student.greet(student)
```

Correct:

```python
Student.greet()
```

Python automatically passes the object.


# 31. Common Beginner Mistake 3

## Mistake

Using `self` outside a method.

Incorrect:

```python
Class Student:

    Def greet(self):
        Print(“Hello”)

Print(self)
```

This usually causes:

```text
NameError: name ‘self’ is not defined
```

`self` only has meaning inside the method call.


# 32. Common Beginner Mistake 4

## Mistake

Thinking `self` is a special Python keyword.

It is not.

It is a convention.

But always use it.

Other Python developers expect it.


# 33. Common Beginner Mistake 5

## Mistake

Using the object variable name inside the method instead of `self`.

Incorrect idea:

```python
Class Student:

    Def greet(self):
        Print(student1.name)
```

This only works if `student1` exists globally.

It breaks the purpose of methods.

Correct:

```python
Class Student:

    Def greet(self):
        Print(self.name)
```

Now the method works for any student object.


# 34. Common Beginner Mistake 6

## Mistake

Thinking `self.name` creates a global variable.

It does not.

```python
Self.name = “Ali”
```

This creates or modifies an attribute on the current object.

It does not create a normal global variable called `name`.


# 35. Real-World Usage

Every serious OOP program uses `self`.

Examples:

```python
Account.deposit(amount)
Cart.add_item(product)
Player.take_damage(damage)
User.login()
```

Inside these methods, `self` gives access to the specific object:

```text
This account
This cart
This player
This user
```


# 36. Mental Model

```text
Object.method()
     ↓
Python passes object into method
     ↓
Method receives object as self
     ↓
Method can use self.attribute
Method can call self.other_method()
```


# 37. Practice

Attempt these before moving forward.


## Level 1 — Beginner

### Exercise 1

Create a class:

```python
Car
```

Add a method:

```python
Def show(self):
```

It should print:

```text
This is a car.
```

Create an object and call the method.


### Exercise 2

Create a class:

```python
Dog
```

Add a method:

```python
Def bark(self):
```

It should print:

```text
Woof
```

Create two objects and call `bark()` on both.


### Exercise 3

Predict the output:

```python
Class Student:

    Def greet(self):
        Print(“Hello”)

Student = Student()
Student.greet()
```


## Level 2 — Intermediate

### Exercise 4

Create a class:

```python
Student
```

Add a method:

```python
Def introduce(self):
```

It should print:

```text
My name is …
```

Use `self.name`.

Create two objects, give them different names, and call the method on both.


### Exercise 5

Predict the output:

```python
Class Student:

    Def show(self):
        Print(self.name)

Student1 = Student()
Student2 = Student()

Student1.name = “Ali”
Student2.name = “Sara”

Student1.show()
Student2.show()
```


### Exercise 6

Why does this fail?

```python
Class Student:

    Def greet():
        Print(“Hello”)

Student = Student()
Student.greet()
```

Explain in your own words.


## Level 3 — Challenge

### Exercise 7

Create a class:

```python
BankAccount
```

Create an object and manually set:

```python
Account.balance = 1000
```

Add methods:

```python
Def deposit(self, amount):
Def withdraw(self, amount):
Def show_balance(self):
```

`deposit` should increase `self.balance`.

`withdraw` should decrease `self.balance`.

`show_balance` should print the balance.

Test it.


### Exercise 8

Explain what happens step by step:

```python
Class Student:

    Def greet(self):
        Print(“Hello”, self.name)

Student1 = Student()
Student1.name = “Ali”

Student2 = Student()
Student2.name = “Sara”

Student1.greet()
Student2.greet()
```

Use the words:

```text
Object
Method
Self
Attribute
```


# 38. Interview Questions


## Question 1

What is `self` in Python?

Expected answer:

`self` is the parameter that receives the object calling the method. It allows the method to access and modify that specific object’s attributes and methods.


## Question 2

Is `self` a keyword?

Expected answer:

No. It is a naming convention. Python passes the first argument to instance methods automatically, and by convention we call it `self`.


## Question 3

Why do instance methods need `self`?

Expected answer:

Because when an object calls a method, Python automatically passes the object into the method. The method needs a parameter to receive it.


## Question 4

What does this mean?

```python
Student.greet()
```

Expected answer:

It calls the `greet` method on the `student` object. Python automatically passes `student` into the method’s `self` parameter.


## Question 5

How is this related?

```python
Student.greet()
Student.greet(student)
```

Expected answer:

They are conceptually similar. `student.greet()` automatically passes `student`, while `Student.greet(student)` passes it manually.


## Question 6

What does `self.name` mean?

Expected answer:

It means the `name` attribute of the object that called the method.


## Question 7

Why does this code fail?

```python
Class Student:

    Def greet():
        Print(“Hello”)

Student = Student()
Student.greet()
```

Expected answer:

Because `student.greet()` automatically passes the object into the method, but `greet` has no parameter to receive it. It should be defined as `def greet(self):`.


## Question 8

Should you pass `self` manually when calling a method?

Expected answer:

Usually no. When calling through an object, Python passes the object automatically. So use `student.greet()`, not `student.greet(student)`.


# End of Part 21

You now deeply understand:

```text
Self
Why self exists
What object self receives
Student.greet() vs Student.greet(student)
Self with attributes
Self with methods
Why forgetting self causes errors
Common self mistakes
```

Next part will be:

