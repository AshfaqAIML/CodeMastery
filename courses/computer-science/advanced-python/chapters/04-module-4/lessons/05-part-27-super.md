---
lesson_id: ADVANCED-PYTHON-CH04-L05
title: "Part 27: super()"
chapter_id: ADVANCED-PYTHON-CH04
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 5
original_slug: "part-27-super"
---

**Prerequisites.** None recorded.

---


## 1. Concept
In the last part, we discovered a problem.
When a child class creates its own __init__ method, it overrides the parent's __init__ method.
This means the parent's initialization code is skipped.
super() is the solution to this problem.
In simple English:
super() gives the child class access to its parent class.
It allows the child to say:
"Hey Parent, run your version of this method first, then I will continue with my own code."

# 2. Why super() Exists
Let’s review the problem from Part 26.
class Employee:
    def __init__(self, name):
        self.name = name

class Manager(Employee):
    def __init__(self, department):
        self.department = department
If we create a manager:
manager = Manager("IT")
The manager has a department:
print(manager.department)
Output:
IT
But the manager does not have a name:
print(manager.name)
Error:
AttributeError: 'Manager' object has no attribute 'name'
Why?
Because Manager.__init__ replaced Employee.__init__.
The line:
self.name = name
never ran.

# 3. The Solution Without super()
You could manually call the parent class:
class Manager(Employee):
    def __init__(self, name, department):
        Employee.__init__(self, name)
        self.department = department
This works.
But it has problems:
You must write the parent class name again.
If you rename Employee, you must update every place it was called.
It does not work well with advanced inheritance.
Python gives a better way:
super()

# 4. Real-World Analogy
Think of a family recipe.
Parent recipe:
Make Dough:
    mix flour
    add water
    knead
Child recipe:
Make Pizza:
    first make dough
    then add sauce
    then add cheese
    then bake
The child recipe does not rewrite how to make dough.
It says:
"First do the parent step, then continue with my extra steps."
That is what super() does.

# 5. Syntax
Inside a child class method:
super().method_name(arguments)
Most commonly:
super().__init__(arguments)

# 6. Smallest Example
class Employee:
    def __init__(self, name):
        self.name = name

class Manager(Employee):
    def __init__(self, name, department):
        super().__init__(name)
        self.department = department

manager = Manager("Kamraan", "IT")

print(manager.name)
print(manager.department)
Output:
Kamraan
IT
Now both attributes exist.

# 7. Line-by-Line Explanation
## Parent Class
class Employee:
    def __init__(self, name):
        self.name = name
This sets up the basic employee data.

## Child Class
class Manager(Employee):
Manager inherits from Employee.

## Child Constructor
   def __init__(self, name, department):
The child constructor receives both:
name
department

## Calling Parent Constructor
       super().__init__(name)
This means:
Call the parent class’s __init__ method and pass name to it.
So Python runs:
Employee.__init__(self, name)
which sets:
self.name = name

## Child Attribute
       self.department = department
After the parent setup is complete, the child adds its own attribute.

# 8. Execution Flow
manager = Manager("Kamraan", "IT")
Step-by-step:
Step 1:
Python creates a new Manager object.

Step 2:
Python calls Manager.__init__(manager, "Kamraan", "IT")

Step 3:
Inside Manager.__init__:
    super().__init__("Kamraan")

Step 4:
Python calls Employee.__init__(manager, "Kamraan")

Step 5:
Inside Employee.__init__:
    manager.name = "Kamraan"

Step 6:
Return to Manager.__init__

Step 7:
manager.department = "IT"

Step 8:
The Manager object is fully initialized.

# 9. Visual Diagram
Manager("Kamraan", "IT")
        ↓
Manager.__init__ starts
        ↓
super().__init__("Kamraan")
        ↓
Employee.__init__ runs
        ↓
self.name = "Kamraan"
        ↓
Back to Manager.__init__
        ↓
self.department = "IT"
        ↓
Object ready

# 10. What Does super() Actually Return?
Conceptually:
super()
gives you a temporary helper that points to the parent class.
So:
super().__init__(name)
is similar to:
Employee.__init__(self, name)
But super() is safer and more flexible.

# 11. Why super() Is Better Than Hardcoding
Compare these two versions.
## Hardcoded parent name
Employee.__init__(self, name)
## Using super
super().__init__(name)
The second version is better because:
You do not repeat the parent class name.
If the parent class name changes, your child class still works.
It works correctly with multiple inheritance.

# 12. Using super() With Other Methods
super() is not only for __init__.
You can use it with any method.
Example:
class Animal:
    def speak(self):
        print("Some generic animal sound")

class Dog(Animal):
    def speak(self):
        super().speak()
        print("Woof!")

dog = Dog()
dog.speak()
Output:
Some generic animal sound
Woof!

# 13. Explanation
Inside Dog.speak:
super().speak()
This calls the parent’s speak method first.
Then the child prints:
"Woof!"
So the child does not completely replace the parent behavior.
It extends it.

# 14. Extending vs Replacing
## Replacing
class Dog(Animal):
    def speak(self):
        print("Woof!")
The parent behavior is gone.

## Extending
class Dog(Animal):
    def speak(self):
        super().speak()
        print("Woof!")
The parent behavior runs first.
Then the child behavior runs after.

# 15. When to Use super()
Use super() when:
the child needs the parent’s behavior
the child wants to add extra behavior
the child needs parent attributes initialized
Common uses:
super().__init__()
super().some_method()

# 16. When NOT to Use super()
Do not use super() if the child is intentionally replacing the parent method completely.
Example:
class Bird:
    def move(self):
        print("Flying")

class Penguin(Bird):
    def move(self):
        print("Swimming")
A penguin should not call:
super().move()
because penguins do not fly.

# 17. super() and Multiple Inheritance
We will study multiple inheritance later.
For now, just know:
super()
is especially important when a class inherits from more than one parent.
Python uses something called MRO, or Method Resolution Order, to decide which parent to call.
super() respects the MRO.
Hardcoding parent names can break the MRO.
That is why super() is the professional choice.

# 18. Common Beginner Mistake 1
## Mistake
Forgetting to pass arguments to super().__init__().
Incorrect:
class Manager(Employee):
    def __init__(self, name, department):
        super().__init__()
        self.department = department
Error:
TypeError: Employee.__init__() missing 1 required positional argument: 'name'
Correct:
super().__init__(name)

# 19. Common Beginner Mistake 2
## Mistake
Passing self manually to super().__init__().
Incorrect:
super().__init__(self, name)
Correct:
super().__init__(name)
Why?
Because super() already knows the current object.
You do not pass self explicitly when using super().

# 20. Common Beginner Mistake 3
## Mistake
Calling super() outside a class.
Incorrect:
super()
Error:
RuntimeError: super(): no arguments
super() is meant to be used inside class methods.

# 21. Common Beginner Mistake 4
## Mistake
Using super() when the parent method does not exist.
Example:
class Animal:
    def eat(self):
        print("Eating")

class Dog(Animal):
    def bark(self):
        super().bark()
Error:
AttributeError: 'super' object has no attribute 'bark'
Because Animal does not have bark.

# 22. Common Beginner Mistake 5
## Mistake
Forgetting to call super().__init__() when adding child attributes.
Incorrect:
class Manager(Employee):
    def __init__(self, name, department):
        self.department = department
Now name is missing.
Correct:
class Manager(Employee):
    def __init__(self, name, department):
        super().__init__(name)
        self.department = department

# 23. Real-World Usage
## GUI Programming
class MyWindow(Window):
    def __init__(self, title):
        super().__init__(title)
        self.create_buttons()
## Web Frameworks
class UserView(View):
    def get(self, request):
        response = super().get(request)
        return response
## Custom Exceptions
class InsufficientBalanceError(Exception):
    def __init__(self, message, balance):
        super().__init__(message)
        self.balance = balance

# 24. Mental Model
Parent
 └── method()

Child
 └── method()
      ├── super().method()
      └── child extra behavior
And:
super().__init__()
      ↓
run parent setup
      ↓
then run child setup

# 25. Practice
Attempt these before moving forward.

## Level 1 — Beginner
### Exercise 1
Create a parent class:
Animal
Add:
def __init__(self, name):
    self.name = name
Create a child class:
Dog
Use super().__init__(name) inside the child constructor.
Add a child attribute:
breed
Create a dog and print both name and breed.

### Exercise 2
Create a parent class:
Vehicle
Add a method:
def start(self):
    print("Engine starting...")
Create a child class:
Car
Override start:
def start(self):
    super().start()
    print("Car is ready to drive.")
Call start() on a car object.
Expected output:
Engine starting...
Car is ready to drive.

### Exercise 3
Predict the output:
class A:
    def show(self):
        print("A")

class B(A):
    def show(self):
        super().show()
        print("B")

obj = B()
obj.show()

## Level 2 — Intermediate
### Exercise 4
Create a parent class:
Person
With:
name
age
Create a child class:
Student
With extra attribute:
student_id
Use super().__init__() correctly.
Create a student and print all three attributes.

### Exercise 5
Create a parent class:
Account
With:
owner
balance
Add method:
def deposit(self, amount):
    self.balance += amount
Create a child class:
SavingsAccount
Override deposit:
def deposit(self, amount):
    super().deposit(amount)
    print("Bonus added")
    super().deposit(10)
Test it.

### Exercise 6
Why does this fail?
class Parent:
    def __init__(self, value):
        self.value = value

class Child(Parent):
    def __init__(self, value, extra):
        super().__init__()
        self.extra = extra
Explain in your own words.

## Level 3 — Challenge
### Exercise 7
Create a class:
Employee
With:
name
salary
Add method:
def work(self):
    print("Doing general work")
Create a child class:
Developer
Add:
programming_language
Use super().__init__() to initialize parent attributes.
Override work:
def work(self):
    super().work()
    print("Writing code")
Create a developer and call work().
Expected output:
Doing general work
Writing code

### Exercise 8
Create a class:
Shape
With:
color
Create a child class:
Rectangle
With:
width
height
Use super().__init__(color) correctly.
Add method:
def area(self):
    return self.width * self.height
Create a rectangle and print color and area.

# 26. Interview Questions

## Question 1
What does super() do in Python?
Expected answer:
super() gives access to methods from a parent class inside a child class.

## Question 2
Why do we use super().__init__()?
Expected answer:
To call the parent class’s constructor so the parent’s attributes are initialized properly.

## Question 3
Why is super() better than calling the parent class name directly?
Expected answer:
It avoids hardcoding the parent class name and works better with inheritance hierarchies, especially multiple inheritance.

## Question 4
What is wrong with this code?
class Child(Parent):
    def __init__(self, name):
        super().__init__(self, name)
Expected answer:
You should not pass self manually when using super(). It should be super().__init__(name).

## Question 5
Can super() be used outside __init__?
Expected answer:
Yes. It can be used in any method to call a parent method.

## Question 6
What happens if a child class overrides __init__ and does not call super().__init__()?
Expected answer:
The parent class’s constructor will not run, so parent attributes may not be initialized.

## Question 7
Does super() always mean the direct parent class?
Expected answer:
In simple inheritance, it usually refers to the direct parent. In complex inheritance, it follows Python’s Method Resolution Order (MRO).

# End of Part 27
You now understand:
super()
super().__init__()
calling parent methods
extending parent behavior
why super() is better than hardcoding parent names
common super() mistakes

