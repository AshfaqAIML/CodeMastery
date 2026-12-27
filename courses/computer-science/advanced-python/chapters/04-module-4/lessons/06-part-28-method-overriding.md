---
lesson_id: ADVANCED-PYTHON-CH04-L06
title: "Part 28: METHOD OVERRIDING"
chapter_id: ADVANCED-PYTHON-CH04
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 6
original_slug: "part-28-method-overriding"
---

**Prerequisites.** None recorded.

---


## 1. Concept
Method Overriding happens when a child class provides its own specific version of a method that already exists in its parent class.
In simple English:
Overriding means the child class says: "I know my parent has a method for this, but I need to do it my own way."
When you call that method on a child object, Python ignores the parent's version and runs the child's version instead.

# 2. Why Method Overriding Exists
Inheritance is great for reusing code.
But sometimes, the parent’s behavior is too general.
Example: A parent class Vehicle has a method called start_engine(). For a normal car, it prints: "Vroom!" But what if the child class is ElectricCar? An electric car doesn't go "Vroom!". It silently turns on.
If we just inherit start_engine(), the electric car will make the wrong sound. We need to override the method to give the ElectricCar its own specific behavior.

# 3. Real-World Analogy
Think of a generic company policy for "Taking a Break".
Parent Company Policy (Parent Class):
take_break():
    "Go to the cafeteria and drink coffee."
IT Department Policy (Child Class):
take_break():
    "Play ping-pong in the break room."
When an IT employee takes a break, they don't follow the generic company policy. They follow the IT-specific policy. The IT department overrode the general rule.

# 4. Inherited Method vs Overridden Method
Let's clarify the vocabulary.
### Inherited Method
A method that the child class gets from the parent, and does not change.
class Animal:
    def sleep(self):
        print("Zzz...")

class Dog(Animal):
    pass # Dog inherits sleep() exactly as it is
### Overridden Method
A method that exists in the parent, but the child class rewrites it with the exact same name.
class Animal:
    def speak(self):
        print("Generic sound")

class Dog(Animal):
    def speak(self): # This overrides the parent's speak()
        print("Woof!")

# 5. Smallest Example
class Animal:
    def speak(self):
        print("Some generic animal sound...")

class Dog(Animal):
    def speak(self):
        print("Woof! Woof!")

class Cat(Animal):
    def speak(self):
        print("Meow!")

# Create objects
generic_animal = Animal()
my_dog = Dog()
my_cat = Cat()

# Call the methods
generic_animal.speak()
my_dog.speak()
my_cat.speak()
Output:
Some generic animal sound...
Woof! Woof!
Meow!

# 6. Line-by-Line Execution Flow
Let's look closely at what happens when we call my_dog.speak().
my_dog.speak()
Step 1: Python looks at the my_dog object. What class is it? It is a Dog. Step 2: Python looks inside the Dog class. Does Dog have a method named speak? Step 3: Yes! Dog has its own speak method. Step 4: Python runs the Dog version and stops looking. It never even checks the Animal class.
If we called generic_animal.speak(): Step 1: Python looks at the Animal class. Step 2: Does Animal have speak? Yes. Step 3: It runs the Animal version.

# 7. How Python Chooses the Method (Runtime Behavior)
This is a very important concept called Dynamic Dispatch (or runtime behavior).
Python doesn't decide which method to run based on the variable name. It decides based on the actual object in memory at the exact moment the code runs.
class Animal:
    def speak(self):
        print("Generic")

class Dog(Animal):
    def speak(self):
        print("Woof")

# Here, the variable type is just a reference
pet = Animal()
pet.speak() # Prints "Generic"

# Now we change what the variable points to
pet = Dog()
pet.speak() # Prints "Woof"
Even though the variable is named pet, Python looks at the actual object (Dog) to decide which speak() to run.

# 8. The "Typo" Trap: Accidental Non-Overriding
For overriding to work, the method name must be exactly the same.
Incorrect:
class Animal:
    def speak(self):
        print("Generic")

class Dog(Animal):
    def speek(self): # Typo! Extra 'e'
        print("Woof")

my_dog = Dog()
my_dog.speak()
Output:
Generic
Why? Because Dog does not have a method named speak. It has speek. So Python goes up to the parent class Animal, finds speak, and runs that.
Always double-check your spelling when overriding!

# 9. Extending vs Replacing (Using super())
When you override a method, you have two choices:
### Choice 1: Replace completely
Throw away the parent's logic and write entirely new logic.
class Dog(Animal):
    def speak(self):
        print("Woof!") # Parent's logic is gone
### Choice 2: Extend (Add to it)
Run the parent's logic first, then add your own. (This is where super() from Part 27 comes in!)
class Animal:
    def speak(self):
        print("I am an animal.")

class Dog(Animal):
    def speak(self):
        super().speak() # Run parent's version first
        print("And I say Woof!") # Then add child's version

my_dog = Dog()
my_dog.speak()
Output:
I am an animal.
And I say Woof!

# 10. Overriding Special (Dunder) Methods
One of the most common and useful places to use overriding is with Python's special "dunder" (double underscore) methods, like __str__.
By default, if you print an object, Python gives you an ugly memory address:
class Student:
    def __init__(self, name):
        self.name = name

student = Student("Kamraan")
print(student)
Output:
<__main__.Student object at 0x7f8b9c0...>
We can override the __str__ method to tell Python how to represent our object as a string!
class Student:
    def __init__(self, name):
        self.name = name

    # Overriding the built-in __str__ method
    def __str__(self):
        return f"Student named {self.name}"

student = Student("Kamraan")
print(student)
Output:
Student named Kamraan
This is incredibly powerful. You are overriding a method that belongs to the ultimate parent class (object) to change how your custom class behaves with built-in Python functions like print().

# 11. Overriding vs Overloading (A Common Confusion)
Beginners often confuse Overriding with Overloading.
Overriding: Same method name, different class (Parent vs Child). Python fully supports this.
Overloading: Same method name, same class, but different parameters (e.g., add(a, b) vs add(a, b, c)).
Important: Python does not support traditional method overloading like Java or C++. If you define two methods with the same name in the same class, the second one just overwrites the first one.
class Math:
    def add(self, a, b):
        return a + b
        
    def add(self, a, b, c): # This overwrites the first add!
        return a + b + c

m = Math()
m.add(2, 3) # ERROR! Missing 1 required positional argument: 'c'
Stick to Overriding (Parent/Child) for now. To handle different numbers of arguments in Python, we use default parameters or *args (which you learned in Part 7).

# 12. Real-World Usage
## 1. Custom Exceptions
class InsufficientFundsError(Exception):
    # Overriding the __init__ of the base Exception class
    def __init__(self, balance, amount):
        self.message = f"Tried to withdraw {amount}, but balance is {balance}"
        super().__init__(self.message)
## 2. Web Frameworks (like Django or Flask)
class UserProfileView(View):
    # Overriding the default 'get' method of the base View class
    def get(self, request):
        return render(request, "profile.html")
## 3. Game Development
class Enemy:
    def take_damage(self, amount):
        self.health -= amount

class Boss(Enemy):
    # Boss has armor, so we override take_damage to reduce the hit
    def take_damage(self, amount):
        actual_damage = amount / 2
        super().take_damage(actual_damage)

# 13. Common Beginner Mistakes
### Mistake 1: Misspelling the method name
As shown in section 8, if you misspell the method, you aren't overriding it; you are just creating a brand new method. The parent's method will still run.
### Mistake 2: Changing the parameters incorrectly
If the parent method takes (self, amount), and you override it with (self), you might break the code that expects to call it with an amount.
class Account:
    def deposit(self, amount): ...

class WeirdAccount(Account):
    def deposit(self): # Bad override! Where did amount go?
        ...
Rule of thumb: When overriding, keep the parameters the same as the parent, or make new parameters optional with default values.
### Mistake 3: Forgetting self
class Dog(Animal):
    def speak(): # Missing self!
        print("Woof")
This will crash when called on an object.

# 14. Practice
Attempt these to master overriding.
## Level 1 — Beginner
### Exercise 1
Create a parent class Bird with a method fly() that prints "Flying in the sky". Create a child class Ostrich that inherits from Bird. Override the fly() method in Ostrich to print "Ostriches can't fly, they run!". Create one of each and call fly().
### Exercise 2
Create a class Employee with a method work() that prints "Doing general tasks". Create a child class Programmer that overrides work() to print "Writing code". Test it.

## Level 2 — Intermediate
### Exercise 3 (Using super())
Create a parent class Payment with a method process(amount) that prints "Processing payment of ${amount}". Create a child class CreditCardPayment. Override process(amount). Inside it, first call the parent's process method using super(), then print "Adding 2% credit card fee."
### Exercise 4 (Overriding __str__)
Create a class Book with __init__(self, title, author). Override the __str__ method so that when you print(book), it outputs: "Title by Author". Create a book and print it.

## Level 3 — Challenge
### Exercise 5
Create a base class Shape with a method area() that returns 0. Create two child classes: Rectangle (with width, height) and Circle (with radius). Override the area() method in both child classes to calculate and return the correct mathematical area. (Hint: For circle, use 3.14 * radius * radius). Create a list containing one Rectangle and one Circle. Loop through the list and print the area of each.

# 15. Interview Questions
### Question 1
What is method overriding? Expected Answer:
Method overriding occurs when a child class provides its own specific implementation of a method that is already defined in its parent class. The child's method must have the exact same name and parameters.
### Question 2
How does Python decide which overridden method to run? Expected Answer:
Python looks at the actual class of the object at runtime. It checks the child class first. If the method exists there, it runs it. If not, it moves up the inheritance chain to the parent class.
### Question 3
What is the difference between overriding and overloading? Expected Answer:
Overriding happens between a parent and child class (same method name, different class). Overloading happens within the same class (same method name, different parameters). Python does not support traditional method overloading.
### Question 4
Why would you use super() inside an overridden method? Expected Answer:
To call the parent class's version of the method. This allows the child class to extend the parent's behavior rather than completely replacing it.
### Question 5
Can you override special methods like __str__ or __init__? Expected Answer:
Yes, overriding dunder methods is very common. Overriding __str__ changes how the object is represented as a string (e.g., when using print()), and overriding __init__ allows the child class to customize object creation.

# End of Part 28
You now understand:
Inherited vs Overridden methods
Runtime method resolution
Extending parent behavior with super()
Overriding special methods like __str__
The difference between overriding and overloading
Now that you know how objects can inherit and override methods, we are ready for one of the most powerful concepts in all of Object-Oriented Programming.

