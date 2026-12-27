---
lesson_id: ADVANCED-PYTHON-CH04-L02
title: "Part 24: INSTANCE, CLASS AND STATIC METHODS"
chapter_id: ADVANCED-PYTHON-CH04
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 2
original_slug: "part-24-instance-class-and-static-methods"
---

**Prerequisites.** None recorded.

---


## 1. Concept
In Python, there are three common kinds of methods you will find inside classes:
1. Instance methods
2. Class methods
3. Static methods
Each one receives something different when called.
Instance method receives the object.
Class method receives the class.
Static method receives neither automatically.
Understanding these three is essential for clean OOP in Python.

# 2. Why These Different Methods Exist
Objects have object-specific data.
Classes have shared data.
Sometimes you need behavior that only belongs logically to the class, but does not need the class or object data.
Python gives you three method types to match these needs.
Need the specific object?
    Use instance method.

Need the class itself?
    Use class method.

Need neither object nor class?
    Use static method.

# 3. Real-World Analogy
Think of a car company.
## Instance method
A specific car can do things with its own data:
start engine
check fuel level
drive
This depends on the specific car.
Use an instance method.

## Class method
The company itself can do things that affect all cars:
set warranty policy
recall all cars
change company name
This is about the whole class, not one car.
Use a class method.

## Static method
The company may also have a utility function:
validate VIN number
convert miles to kilometers
This is related to cars, but it does not need a specific car or the company data.
Use a static method.

# 4. Quick Review: Instance Methods
You already learned instance methods.
Example:
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def get_average(self):
        total = 0

        for mark in self.marks:
            total = total + mark

        return total / len(self.marks)
Usage:
student = Student("Kamraan", [80, 90, 70])
print(student.get_average())
Output:
80.0

# 5. What Does an Instance Method Receive?
An instance method receives the object automatically.
def get_average(self):
Here:
self = the object calling the method
When you call:
student.get_average()
Python effectively does:
Student.get_average(student)
So inside the method:
self = student

# 6. When to Use Instance Methods
Use instance methods when the method needs:
object attributes
object state
other instance methods
Examples:
student.get_average()
account.deposit(1000)
player.take_damage(10)
cart.add_item(product)
If the method needs self, it should be an instance method.

# 7. Instance Method Syntax
class ClassName:

    def method_name(self):
        # use self
Example:
class Student:

    def greet(self):
        print("Hello", self.name)

# 8. Class Methods
A class method receives the class automatically.
It is created using the decorator:
@classmethod
Example:
class Student:
    school = "ABC School"

    @classmethod
    def change_school(cls, new_school):
        cls.school = new_school
Usage:
print(Student.school)

Student.change_school("XYZ Academy")

print(Student.school)
Output:
ABC School
XYZ Academy

# 9. What Does cls Mean?
cls is the class itself.
It is like self, but for the class.
self -> the object
cls  -> the class
In this method:
@classmethod
def change_school(cls, new_school):
    cls.school = new_school
cls refers to:
Student
So:
cls.school = new_school
means:
Student.school = new_school

# 10. Why Use cls Instead of the Class Name?
You could write:
Student.school = new_school
But using cls is usually better.
Why?
Because it works better with inheritance.
If a subclass calls the class method, cls can refer to that subclass.
We will study inheritance later, but this is a good habit.

# 11. Calling a Class Method
You can call a class method using the class:
Student.change_school("XYZ Academy")
You can also call it through an object:
student = Student("Ali", [80])
student.change_school("XYZ Academy")
Both work.
But usually, class methods are called on the class.

# 12. Class Method Example: Counting Objects
Class methods are useful for data shared by all objects.
Example:
class Student:
    count = 0

    def __init__(self, name):
        self.name = name
        Student.count = Student.count + 1

    @classmethod
    def get_count(cls):
        return cls.count

student1 = Student("Ali")
student2 = Student("Sara")
student3 = Student("Kamraan")

print(Student.get_count())
Output:
3

# 13. Explanation
Class variable:
count = 0
This belongs to the class.
Inside __init__:
Student.count = Student.count + 1
Every time a student object is created, the count increases.
Class method:
@classmethod
def get_count(cls):
    return cls.count
This returns the shared count.

# 14. Class Methods as Alternative Constructors
This is a very important real-world use.
Sometimes you want to create an object in more than one way.
Example:
You may receive student data as:
"Ali-22"
You want to create:
Student("Ali", 22)
You can use a class method.
class Student:

    def __init__(self, name, age):
        self.name = name
        self.age = age

    @classmethod
    def from_string(cls, data):
        name, age = data.split("-")
        return cls(name, int(age))

student = Student.from_string("Ali-22")

print(student.name)
print(student.age)
Output:
Ali
22

# 15. Explanation of from_string
Method:
@classmethod
def from_string(cls, data):
    name, age = data.split("-")
    return cls(name, int(age))
Call:
Student.from_string("Ali-22")
Execution:
cls = Student
data = "Ali-22"

data.split("-") -> ["Ali", "22"]

name = "Ali"
age = "22"

return cls("Ali", 22)
So it creates:
Student("Ali", 22)

# 16. Why cls(name, int(age)) Is Powerful
Because cls means:
the class this method was called on
If a subclass uses this method, cls can create the subclass object instead of hardcoding Student.
This becomes very useful with inheritance.

# 17. Static Methods
A static method does not receive self or cls.
It is created using:
@staticmethod
Example:
class Student:

    @staticmethod
    def is_valid_age(age):
        return age >= 0 and age <= 120
Usage:
print(Student.is_valid_age(22))
print(Student.is_valid_age(-5))
Output:
True
False

# 18. What Does a Static Method Receive?
A static method receives nothing automatically.
@staticmethod
def is_valid_age(age):
    return age >= 0 and age <= 120
It does not receive:
self
cls
It is basically a normal function placed inside a class.

# 19. When to Use Static Methods
Use static methods when:
the function is related to the class
but it does not need object data
and it does not need class data
Examples:
validate_email(email)
calculate_tax(amount)
convert_currency(amount)
is_valid_phone_number(phone)

# 20. Static Method Example in a Class
class Student:

    def __init__(self, name, age):
        if not Student.is_valid_age(age):
            raise ValueError("Invalid age")

        self.name = name
        self.age = age

    @staticmethod
    def is_valid_age(age):
        return age >= 0 and age <= 120

student = Student("Ali", 22)
print(student.name)
Output:
Ali
If you try:
student = Student("Ali", -5)
Error:
ValueError: Invalid age

# 21. Why Put a Static Method Inside a Class?
You may ask:
Why not just make it a normal function?
Because it is logically connected to the class.
This:
Student.is_valid_age(22)
clearly says:
This validation belongs to Student.
It keeps related code organized.

# 22. Comparison Table

# 23. Visual Mental Model
Instance method
    needs a specific object
    receives self

Class method
    needs the class
    receives cls

Static method
    needs neither
    receives nothing

# 24. Syntax Summary
## Instance method
class MyClass:

    def method(self):
        ...

## Class method
class MyClass:

    @classmethod
    def method(cls):
        ...

## Static method
class MyClass:

    @staticmethod
    def method():
        ...

# 25. What Is a Decorator?
You may wonder what this symbol means:
@classmethod
This is called a decorator.
For now, understand it like this:
A decorator changes or enhances how a function or method behaves.
We will study decorators deeply later.
For this part, just know:
@classmethod
makes the method receive the class as cls.
@staticmethod
makes the method receive no automatic argument.

# 26. Calling Each Method Type
class Example:

    def instance_method(self):
        print("Instance method")

    @classmethod
    def class_method(cls):
        print("Class method")

    @staticmethod
    def static_method():
        print("Static method")
Usage:
obj = Example()

obj.instance_method()
Example.class_method()
Example.static_method()
Output:
Instance method
Class method
Static method

# 27. Execution Flow
## Instance method
obj.instance_method()
Python passes:
obj into self

## Class method
Example.class_method()
Python passes:
Example into cls

## Static method
Example.static_method()
Python passes nothing automatically.

# 28. Can You Call an Instance Method on the Class?
This usually fails unless you manually pass the object.
Example:
class Student:

    def greet(self):
        print("Hello")
This fails:
Student.greet()
Error:
TypeError: Student.greet() missing 1 required positional argument: 'self'
This works:
student = Student()
Student.greet(student)
But normally you should write:
student.greet()

# 29. Can a Static Method Access Class Variables?
Not automatically.
This does not work directly:
class Student:
    school = "ABC School"

    @staticmethod
    def show_school():
        print(school)
Error:
NameError: name 'school' is not defined
You could use the class name manually:
class Student:
    school = "ABC School"

    @staticmethod
    def show_school():
        print(Student.school)
But if you need class access, a class method is usually better:
class Student:
    school = "ABC School"

    @classmethod
    def show_school(cls):
        print(cls.school)

# 30. Can a Static Method Access Object Data?
Not automatically.
This does not work:
class Student:

    def __init__(self, name):
        self.name = name

    @staticmethod
    def show_name():
        print(self.name)
Error:
NameError: name 'self' is not defined
If you need object data, use an instance method:
def show_name(self):
    print(self.name)

# 31. Practical Example: Order Processing
class Order:

    tax_rate = 0.05

    def __init__(self, amount):
        self.amount = amount

    def total(self):
        return self.amount + self.amount * Order.tax_rate

    @classmethod
    def change_tax_rate(cls, new_rate):
        cls.tax_rate = new_rate

    @staticmethod
    def is_valid_amount(amount):
        return amount >= 0
Usage:
print(Order.is_valid_amount(100))

order = Order(100)
print(order.total())

Order.change_tax_rate(0.10)
print(order.total())
Output:
True
105.0
110.0

# 32. Explanation of the Order Example
## Instance method
def total(self):
Needs the specific order amount.
So it uses self.

## Class method
@classmethod
def change_tax_rate(cls, new_rate):
Changes shared tax rate for all orders.
So it uses cls.

## Static method
@staticmethod
def is_valid_amount(amount):
Only validates a value.
It does not need the object or class.
So it uses neither.

# 33. Common Beginner Mistake 1
## Mistake
Forgetting self in an instance method.
Incorrect:
class Student:

    def greet():
        print("Hello")
Correct:
class Student:

    def greet(self):
        print("Hello")

# 34. Common Beginner Mistake 2
## Mistake
Forgetting cls in a class method.
Incorrect:
class Student:
    school = "ABC School"

    @classmethod
    def change_school(new_school):
        school = new_school
Correct:
class Student:
    school = "ABC School"

    @classmethod
    def change_school(cls, new_school):
        cls.school = new_school

# 35. Common Beginner Mistake 3
## Mistake
Using self in a static method.
Incorrect:
class Student:

    @staticmethod
    def show_name(self):
        print(self.name)
A static method does not receive self.
Correct if you need object data:
class Student:

    def show_name(self):
        print(self.name)

# 36. Common Beginner Mistake 4
## Mistake
Using a class method when an instance method is needed.
Incorrect idea:
class Student:

    def __init__(self, name):
        self.name = name

    @classmethod
    def show_name(cls):
        print(cls.name)
The class does not have a specific student name.
Correct:
class Student:

    def __init__(self, name):
        self.name = name

    def show_name(self):
        print(self.name)

# 37. Common Beginner Mistake 5
## Mistake
Using a static method when class access is needed.
Less ideal:
class Student:
    school = "ABC School"

    @staticmethod
    def change_school(new_school):
        Student.school = new_school
Better:
class Student:
    school = "ABC School"

    @classmethod
    def change_school(cls, new_school):
        cls.school = new_school
The class method is more flexible and clearer.

# 38. Common Beginner Mistake 6
## Mistake
Thinking decorators are optional.
Incorrect:
class Student:
    count = 0

    def get_count(cls):
        return cls.count
This is just an instance method expecting an object.
Correct:
class Student:
    count = 0

    @classmethod
    def get_count(cls):
        return cls.count

# 39. When to Use Which Method
Use this decision guide:
Does the method need the specific object?
    Yes -> instance method

Does the method need the class but not a specific object?
    Yes -> class method

Does the method need neither?
    Yes -> static method

# 40. Real-World Usage
## Instance methods
user.login()
account.withdraw(amount)
cart.add_item(product)
## Class methods
User.from_json(data)
Account.get_total_accounts()
Product.change_tax_rate(new_rate)
## Static methods
User.is_valid_email(email)
Product.is_valid_price(price)
DateHelper.is_leap_year(year)

# 41. Mental Model
Instance method
    object.method()
    receives self

Class method
    Class.method()
    receives cls

Static method
    Class.method()
    receives nothing

# 42. Practice
Attempt these before moving forward.

## Level 1 — Beginner
### Exercise 1
Create a class:
Car
Add an instance method:
def show(self):
It should print:
This is a car.
Create an object and call it.

### Exercise 2
Create a class:
MathHelper
Add a static method:
def add(a, b):
It should return a + b.
Call it using the class:
MathHelper.add(2, 3)

### Exercise 3
Predict the output:
class Example:

    @staticmethod
    def greet():
        print("Hello")

Example.greet()

## Level 2 — Intermediate
### Exercise 4
Create a class:
Student
Add a class variable:
school = "ABC School"
Add a class method:
def change_school(cls, new_school):
Use the correct decorator.
Change the school using the class and print it.

### Exercise 5
Create a class:
Employee
Add a class variable:
count = 0
Increase the count every time an employee object is created.
Add a class method:
def get_count(cls):
Create three employees and print the count.

### Exercise 6
Create a class:
Validator
Add static methods:
def is_valid_age(age):
def is_valid_email(email):
is_valid_age should return True if age is between 0 and 120.
is_valid_email should return True if the email contains "@" and ".".
Test both.

## Level 3 — Challenge
### Exercise 7
Create a class:
Student
Use __init__ to accept:
name
age
Add a class method:
def from_string(cls, data):
It should accept a string like:
"Kamraan-22"
and create a Student object.
Test it:
student = Student.from_string("Kamraan-22")
print(student.name)
print(student.age)
Expected output:
Kamraan
22

### Exercise 8
Create a class:
Order
Use:
instance method total()
class method change_tax_rate()
static method is_valid_amount()
Make sure:
total() uses order amount
change_tax_rate() changes shared tax rate
is_valid_amount() validates amount

# 43. Interview Questions

## Question 1
What is an instance method?
Expected answer:
An instance method is a method that receives the object as its first parameter, usually called self. It can access and modify object data.

## Question 2
What is a class method?
Expected answer:
A class method receives the class as its first parameter, usually called cls. It can access and modify class-level data.

## Question 3
What is a static method?
Expected answer:
A static method does not receive the object or class automatically. It is like a normal function inside a class.

## Question 4
What is the difference between self and cls?
Expected answer:
self refers to the current object. cls refers to the current class.

## Question 5
When should you use a static method?
Expected answer:
When the method is related to the class but does not need access to the object or class data.

## Question 6
Why are class methods often used as alternative constructors?
Expected answer:
Because they can create and return new objects using the class, often from different input formats such as strings, dictionaries, or JSON.

## Question 7
Can a static method access class variables automatically?
Expected answer:
No. It does not receive cls. It can access class variables only by using the class name manually, but if class access is needed, a class method is usually better.

## Question 8
What decorator is used to create a class method?
Expected answer:
@classmethod

## Question 9
What decorator is used to create a static method?
Expected answer:
@staticmethod

# End of Part 24
You now understand:
instance methods
class methods
static methods
self vs cls
decorators @classmethod and @staticmethod
when to use each method type
common mistakes

