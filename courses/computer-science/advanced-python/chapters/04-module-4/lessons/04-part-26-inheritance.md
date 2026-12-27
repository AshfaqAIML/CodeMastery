---
lesson_id: ADVANCED-PYTHON-CH04-L04
title: "Part 26: INHERITANCE"
chapter_id: ADVANCED-PYTHON-CH04
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 4
original_slug: "part-26-inheritance"
---

**Prerequisites.** None recorded.

---


## 1. Concept
Inheritance is a mechanism that allows you to create a new class based on an existing class.
In simple English:
Inheritance lets a new class automatically get the attributes and methods of an existing class.
The existing class is called the Parent class (or Base class or Superclass). The new class is called the Child class (or Derived class or Subclass).
Parent Class (Existing)
      ↓
Child Class (New)
The Child class inherits (receives) everything the Parent class has, and can also add its own new features or change existing ones.

# 2. Why Inheritance Exists
Imagine you are building a game with different types of enemies:
Goblin
Orc
Dragon
All of them share some basic features:
health
position
move()
take_damage()
Without inheritance, you would have to write the exact same move() and take_damage() code three separate times.
If you find a bug in take_damage(), you have to fix it in three different places.
With inheritance, you create one general class:
class Enemy:
    # health, move(), take_damage()
Then you create specific classes that inherit from it:
class Goblin(Enemy):
    # special goblin things

class Dragon(Enemy):
    # special dragon things
This gives you:
1. Code reuse (write once, use many times)
2. Logical organization (groups related things together)
3. Easier maintenance (fix the parent, all children get the fix)

# 3. The "IS-A" Relationship
Inheritance is used when there is an IS-A relationship between two things.
Ask yourself:
Is a Dog an Animal?       -> Yes. (Dog can inherit from Animal)
Is a Car a Vehicle?       -> Yes. (Car can inherit from Vehicle)
Is a Student a Person?    -> Yes. (Student can inherit from Person)
Is a Wheel a Car?         -> No.  (Do NOT use inheritance here)
If the answer is "Yes", inheritance is usually a good choice.
If the answer is "No" (like a Wheel and a Car), it is a "HAS-A" relationship. We will cover that later in Composition.

# 4. Real-World Analogy: Genetics
Think of a child inheriting traits from their parents.
Parent:
    eye_color = "Brown"
    hair_color = "Black"
    can_walk()

Child:
    (Automatically gets brown eyes, black hair, and can walk)
    (Can also learn new things, like can_play_piano())
The child doesn't have to learn how to walk from scratch; they inherit the biological capability.

# 5. Real-World Analogy: Business Hierarchy
Employee (Parent)
    name
    salary
    work()

Manager (Child of Employee)
    (inherits name, salary, work)
    team_size
    conduct_meeting()
A Manager IS-A Employee, but with extra responsibilities.

# 6. Basic Syntax
To make a child class inherit from a parent class, you put the parent class name in parentheses when defining the child class.
class ParentClass:
    # parent code

class ChildClass(ParentClass):
    # child code

# 7. Smallest Example
class Animal:
    def eat(self):
        print("This animal is eating.")

class Dog(Animal):
    def bark(self):
        print("Woof!")

my_dog = Dog()

my_dog.eat()
my_dog.bark()
Output:
This animal is eating.
Woof!

# 8. Line-by-Line Explanation
## Lines 1-3: The Parent Class
class Animal:
    def eat(self):
        print("This animal is eating.")
This is the base class. It defines a general behavior: eat().
## Lines 5-7: The Child Class
class Dog(Animal):
The (Animal) part is the magic. It tells Python:
"Create a class called Dog, and make it inherit everything from Animal."
   def bark(self):
        print("Woof!")
This is a new behavior that only Dogs have.
## Lines 9-12: Using the Object
my_dog = Dog()
We create a Dog object.
my_dog.eat()
Wait, we never wrote eat() inside the Dog class! But because Dog inherits from Animal, Python looks at Dog, doesn't find eat(), then looks up at Animal, finds it, and runs it.
my_dog.bark()
Python finds bark() directly inside Dog and runs it.

# 9. Reusing Functionality
The main power of inheritance is that the child class gets all public and protected attributes and methods of the parent class for free.
class Vehicle:
    def __init__(self, brand, speed):
        self.brand = brand
        self.speed = speed

    def show_info(self):
        print(f"{self.brand} going at {self.speed} km/h")

class Car(Vehicle):
    pass  # We don't add anything new yet

my_car = Car("Toyota", 120)
my_car.show_info()
Output:
Toyota going at 120 km/h
Even though Car is empty (pass), it inherited __init__ and show_info from Vehicle.

# 10. Adding New Functionality
A child class isn't just a copy of the parent. It can add its own unique attributes and methods.
class Vehicle:
    def __init__(self, brand):
        self.brand = brand

    def start(self):
        print("Engine started.")

class Car(Vehicle):
    # Adding a new method only for Cars
    def play_music(self):
        print("Playing music in the car.")

class Bicycle(Vehicle):
    # Adding a new method only for Bicycles
    def ring_bell(self):
        print("Ring ring!")

car = Car("Ford")
bike = Bicycle("Giant")

car.start()
car.play_music()

bike.start()
bike.ring_bell()
Output:
Engine started.
Playing music in the car.
Engine started.
Ring ring!
Notice that car cannot ring_bell(), and bike cannot play_music(). They only get what belongs to them and their parent.

# 11. Overriding Methods
Sometimes, the parent's method is too general, and the child needs to do it differently.
When a child class defines a method with the exact same name as a method in the parent class, it overrides it.
class Animal:
    def speak(self):
        print("Some generic animal sound...")

class Dog(Animal):
    def speak(self):
        print("Woof! Woof!")

class Cat(Animal):
    def speak(self):
        print("Meow!")

animal = Animal()
dog = Dog()
cat = Cat()

animal.speak()
dog.speak()
cat.speak()
Output:
Some generic animal sound...
Woof! Woof!
Meow!
### How Python decides which method to run:
Python looks at the object's actual class (e.g., Dog).
Does Dog have a speak() method? Yes. Run it. Stop looking.
If Dog did NOT have speak(), Python would look up at Animal and run that one.
Because Dog has its own speak(), the parent's speak() is hidden (overridden) for Dog objects.

# 12. Overriding Attributes in __init__
You can also override __init__. But be careful!
If you override __init__ in the child class, the parent's __init__ is NOT called automatically.
class Employee:
    def __init__(self, name):
        self.name = name
        print("Employee created.")

class Manager(Employee):
    def __init__(self, department):
        self.department = department
        print("Manager created.")

manager = Manager("IT")
Output:
Manager created.
Notice that "Employee created." was NEVER printed. And worse, manager.name does not exist!
print(manager.name)
Error:
AttributeError: 'Manager' object has no attribute 'name'
To fix this, we need a way to call the parent's __init__ from inside the child's __init__. We will learn exactly how to do this in the very next part using super(). For now, just understand that overriding __init__ replaces the parent's setup completely unless you manually call it.

# 13. Checking Relationships
Python gives you two built-in functions to check inheritance.
### isinstance(object, Class)
Checks if an object was created from a specific class OR any of its parent classes.
class Animal: pass
class Dog(Animal): pass

my_dog = Dog()

print(isinstance(my_dog, Dog))    # True
print(isinstance(my_dog, Animal)) # True (Because a Dog IS-A Animal)
### issubclass(ChildClass, ParentClass)
Checks if one class is a child of another class.
print(issubclass(Dog, Animal)) # True
print(issubclass(Animal, Dog)) # False

# 14. Multiple Levels of Inheritance
Inheritance can go deeper than one level.
Grandparent
    ↓
Parent
    ↓
Child
Example:
class LivingThing:
    def breathe(self):
        print("Breathing...")

class Animal(LivingThing):
    def eat(self):
        print("Eating...")

class Dog(Animal):
    def bark(self):
        print("Barking...")

dog = Dog()

dog.breathe() # From Grandparent
dog.eat()     # From Parent
dog.bark()    # From Child
Output:
Breathing...
Eating...
Barking...
Python will keep looking up the chain until it finds the method or runs out of parents.

# 15. The object Class
In Python 3, every class automatically inherits from a hidden base class called object.
When you write:
class Animal:
    pass
Python secretly treats it as:
class Animal(object):
    pass
This is why all your custom objects have built-in methods like __init__, __str__, and __dict__. They inherited them from the ultimate parent: object.

# 16. Common Beginner Mistake 1
## Mistake
Using inheritance for "HAS-A" relationships.
Incorrect:
class Engine:
    def start(self): pass

class Car(Engine): # A car IS NOT an engine. A car HAS an engine.
    pass
Correct:
class Engine:
    def start(self): pass

class Car:
    def __init__(self):
        self.engine = Engine() # Composition (HAS-A)

# 17. Common Beginner Mistake 2
## Mistake
Creating deep, complicated inheritance trees when simple code would work.
If you have 6 levels of inheritance, your code becomes very hard to read and debug. Usually, 1 or 2 levels of inheritance are enough for most beginner/intermediate projects.

# 18. Common Beginner Mistake 3
## Mistake
Forgetting to pass self in the child's methods.
Incorrect:
class Dog(Animal):
    def bark(): # Missing self!
        print("Woof")
Correct:
class Dog(Animal):
    def bark(self):
        print("Woof")

# 19. Common Beginner Mistake 4
## Mistake
Overriding __init__ and forgetting to initialize the parent's attributes.
As we saw in section 12, if you write a new __init__ in the child, the parent's __init__ is skipped. You must use super() (Part 27) to fix this.

# 20. Real-World Usage
Inheritance is used heavily in Python frameworks.
## Web Development (Django/Flask)
class User(AbstractUser): # Inherits from Django's built-in User class
    phone_number = models.CharField(...)
## Exceptions (Errors)
class InsufficientFundsError(ValueError): # Inherits from standard ValueError
    pass
## GUI Applications (Tkinter/PyQt)
class MyCustomButton(Button): # Inherits from standard Button
    def on_click(self): ...

# 21. Mental Model
Parent Class
 ├── Attributes (State)
 └── Methods (Behavior)
       ↓ (Inherits)
Child Class
 ├── Gets all Parent Attributes
 ├── Gets all Parent Methods
 ├── Can ADD new Attributes/Methods
 └── Can OVERRIDE existing Methods

# 22. Practice
Attempt these before moving forward.
## Level 1 — Beginner
### Exercise 1
Create a parent class Shape with a method get_name() that returns "Generic Shape". Create a child class Circle that inherits from Shape. Create a Circle object and call get_name().
### Exercise 2
Create a parent class Device with an attribute brand and a method turn_on(). Create a child class Smartphone that inherits from Device and adds a method make_call(). Test both methods on a Smartphone object.

## Level 2 — Intermediate
### Exercise 3
Create a parent class Employee with __init__(self, name, salary). Create a child class Developer that inherits from Employee. Add a method to Developer called write_code() that prints "{name} is writing code." Create a Developer and test it.
### Exercise 4 (Overriding)
Create a parent class Bird with a method fly() that prints "Flying high!". Create a child class Penguin that inherits from Bird. Override the fly() method in Penguin to print "Penguins cannot fly, they swim!". Create a Bird and a Penguin, and call fly() on both.

## Level 3 — Challenge
### Exercise 5
Create a base class Weapon with __init__(self, damage) and a method attack(). Create two child classes: Sword and Bow.
Sword overrides attack() to print "Slashing for {damage} damage!"
Bow overrides attack() to print "Shooting arrow for {damage} damage!" Create a list containing one Sword and one Bow. Use a for loop to call attack() on each weapon in the list.
(This is an early glimpse of Polymorphism, which we will cover deeply later!)

# 23. Interview Questions
### Question 1
What is inheritance in OOP? Expected Answer:
Inheritance is a mechanism where a new class (child) acquires the attributes and methods of an existing class (parent), promoting code reuse and establishing an IS-A relationship.
### Question 2
What is the difference between a Parent class and a Child class? Expected Answer:
The Parent (base) class provides the common attributes and methods. The Child (derived) class inherits those features and can add new ones or override existing ones.
### Question 3
What does it mean to "override" a method? Expected Answer:
Overriding happens when a child class provides its own specific implementation of a method that is already defined in its parent class, using the exact same method name.
### Question 4
If a child class overrides __init__, does the parent's __init__ run automatically? Expected Answer:
No. If the child defines its own __init__, it completely replaces the parent's __init__. To run the parent's setup, you must explicitly call it (usually using super()).
### Question 5
What is the "IS-A" relationship? Expected Answer:
It is a test to determine if inheritance is appropriate. If the child "is a" type of the parent (e.g., a Car is a Vehicle), inheritance makes sense. If it "has a" parent (e.g., a Car has an Engine), composition should be used instead.

# End of Part 26
You now understand:
Parent and Child classes
Code reuse through inheritance
Adding new functionality to child classes
Overriding parent methods
The IS-A relationship
Multi-level inheritance
In Part 22 and Part 26, we saw a big problem: When a child class overrides __init__, the parent's __init__ is skipped. How do we initialize the parent's attributes and add new child attributes at the same time?

