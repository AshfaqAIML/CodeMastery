---
lesson_id: ADVANCED-PYTHON-CH05-L03
title: "Part 33: COMPOSITION"
chapter_id: ADVANCED-PYTHON-CH05
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 3
original_slug: "part-33-composition"
---

**Prerequisites.** None recorded.

---


## 1. Concept

**Composition** is a way to build complex objects by putting simpler objects inside them.

In simple English:

Composition means an object **contains** other objects as parts of itself.

Instead of inheriting code from a parent class, your class simply creates or receives other objects as attributes and uses their methods.


# 2. Why Composition Exists

In Part 26, we learned about **Inheritance**.
Inheritance is great when there is a clear parent-child relationship.

But beginners often overuse inheritance. They try to use it just to reuse code, even when the relationship doesn’t make sense in the real world.

This leads to messy, confusing code.

Composition exists to give you a cleaner, more flexible way to reuse code by building objects like Lego blocks.


# 3. Real-World Analogy

Think about a **Car**.

Does a Car inherit from an Engine?
No. A Car is not a “type” of Engine.

Does a Car inherit from a Wheel?
No. A Car is not a “type” of Wheel.

Instead:
```text
A Car HAS AN Engine.
A Car HAS FOUR Wheels.
```

When you build a car in a factory, you don’t genetically mutate an engine to become a car. You take an engine, take some wheels, take a chassis, and **compose** them together into a Car.


# 4. The “IS-A” vs “HAS-A” Test

Before you write any OOP code, you should apply this simple English test to your classes.

### The IS-A Test (Inheritance)
Ask: *”Is the child a specific type of the parent?”*
- Is a Dog an Animal? **Yes.** -> Use Inheritance.
- Is a Manager an Employee? **Yes.** -> Use Inheritance.
- Is a Car an Engine? **No.** -> Do NOT use Inheritance.

### The HAS-A Test (Composition)
Ask: *”Does the first object contain the second object as a part?”*
- Does a Car have an Engine? **Yes.** -> Use Composition.
- Does a House have a Door? **Yes.** -> Use Composition.
- Does a Computer have a Keyboard? **Yes.** -> Use Composition.


# 5. The Problem with Inheritance (When used wrongly)

Let’s look at what happens when a beginner wrongly uses inheritance to reuse code.

```python
Class Engine:
    Def start(self):
        Print(“Engine started!”)

    Def stop(self):
        Print(“Engine stopped.”)

# WRONG: A car is NOT a type of engine!
Class Car(Engine):
    Def drive(self):
        Print(“Driving the car.”)

My_car = Car()
My_car.start()
My_car.drive()
```

**Why is this bad?**
1. It breaks real-world logic. If you pass a `Car` object to a mechanic, the mechanic expects an `Engine` object. But your `Car` *is* an engine, which makes no sense.
2. What if the car also needs a `Radio` class and a `GPS` class? Python allows multiple inheritance, but inheriting from 10 different classes just to get their methods creates a nightmare called the ”Diamond Problem” and makes your code impossible to maintain.


# 6. The Solution: Composition

Instead of the Car *being* an Engine, the Car *has* an Engine.

```python
Class Engine:
    Def start(self):
        Print(“Engine started!”)

    Def stop(self):
        Print(“Engine stopped.”)

Class Car:
    Def __init__(self):
        # Composition: Car HAS-A Engine
        Self.engine = Engine()

    Def drive(self):
        Print(“Driving the car.”)

    Def start_car(self):
        # The car delegates the work to its engine
        Self.engine.start()
```

Usage:
```python
My_car = Car()
My_car.start_car()
My_car.drive()
```

Output:
```text
Engine started!
Driving the car.
```


# 7. Line-by-Line Explanation

## The Part Class
```python
Class Engine:
    Def start(self):
        Print(“Engine started!”)
```
This is a standalone class. It knows how to be an engine. It doesn’t care about cars.

## The Whole Class
```python
Class Car:
    Def __init__(self):
        Self.engine = Engine()
```
Inside the Car’s constructor, we create an `Engine` object and assign it to the attribute `self.engine`.
The Car now **owns** an Engine.

## Delegation
```python
    Def start_car(self):
        Self.engine.start()
```
When you tell the Car to start, the Car doesn’t know the complex physics of combustion. It simply **delegates** the task to its engine by calling `self.engine.start()`.


# 8. Visual Diagram

```text
Inheritance (IS-A):
[ Engine ] -inherits--- [ Car ]
(Car gets all Engine methods directly)

Composition (HAS-A):
[ Car ]
   └── contains ──► [ Engine ]
(Car uses Engine via the self.engine attribute)
```


# 9. Why Composition is More Flexible

This is the biggest advantage of composition.

Imagine you want to upgrade your car to an **Electric Engine**.

### With Inheritance (Rigid)
If `Car` inherits from `GasEngine`, you have to rewrite the whole `Car` class to inherit from `ElectricEngine` instead. You are stuck.

### With Composition (Flexible)
Because the engine is just an attribute, you can swap it out easily!

```python
Class GasEngine:
    Def start(self):
        Print(“Vroom! Gas engine started.”)

Class ElectricEngine:
    Def start(self):
        Print(“Silent hum… Electric engine started.”)

Class Car:
    Def __init__(self, engine):
        # We pass the engine in from the outside!
        Self.engine = engine

    Def start_car(self):
        Self.engine.start()

# Now we can build different cars easily!
Gas_car = Car(GasEngine())
Electric_car = Car(ElectricEngine())

Gas_car.start_car()
Electric_car.start_car()
```

Output:
```text
Vroom! Gas engine started.
Silent hum… Electric engine started.
```

Notice how the `Car` class didn’t need to change at all? It just calls `self.engine.start()`. It doesn’t care if the engine is gas or electric, as long as it has a `start()` method. (This is Polymorphism working together with Composition!)


# 10. When to Use Composition Over Inheritance

There is a famous rule in software design:

**”Favor object composition over class inheritance.”**

Use **Inheritance** when:
1. There is a strict “IS-A” relationship.
2. You want to create a specialized version of a base class (e.g., `BadRequestError` is a type of `HTTPError`).
3. You are using a framework that forces you to inherit from its base classes (like Django Views).

Use **Composition** when:
1. There is a “HAS-A” relationship.
2. You just want to reuse code from another class.
3. You want the flexibility to change parts of the object at runtime.
4. The parent class has many methods, but the child class only needs a few of them.


# 11. Full Practical Example: A Computer

Let’s build a Computer using composition.

```python
Class CPU:
    Def process(self, task):
        Return f”CPU processing: {task}”

Class RAM:
    Def load(self, data):
        Return f”RAM loaded: {data}”

Class Storage:
    Def save(self, file):
        Return f”Saved {file} to disk.”

Class Computer:
    Def __init__(self):
        # A computer HAS-A cpu, ram, and storage
        Self.cpu = CPU()
        Self.ram = RAM()
        Self.storage = Storage()

    Def run_program(self, program_name):
        Print(f”Booting {program_name}…”)

        # Delegate tasks to the components
        Self.ram.load(program_name)
        Result = self.cpu.process(program_name)
        Print(result)
        Self.storage.save(f”{program_name}_state”)
        Print(“Program running smoothly.”)

My_pc = Computer()
My_pc.run_program(“Python IDE”)
```

Output:
```text
Booting Python IDE…
RAM loaded: Python IDE
CPU processing: Python IDE
Saved Python IDE_state to disk.
Program running smoothly.
```

The `Computer` class is clean and easy to read. The complex logic of processing, loading, and saving is hidden inside the smaller, specialized classes.


# 12. Common Beginner Mistakes

### Mistake 1: Using Inheritance for “HAS-A”
```python
Class Database:
    Def connect(self): pass

Class User(Database): # WRONG! A user is not a database.
    Pass
```
**Correction:**
```python
Class User:
    Def __init__(self):
        Self.db = Database() # CORRECT. User HAS-A database connection.
```

### Mistake 2: Creating “God Classes”
Beginners often put all methods into one giant class instead of breaking them into smaller composed objects.
Instead of one `GameManager` class with 2,000 lines of code, use composition:
```python
Class GameManager:
    Def __init__(self):
        Self.score_tracker = ScoreTracker()
        Self.physics_engine = PhysicsEngine()
        Self.audio_player = AudioPlayer()
```

### Mistake 3: Forgetting to pass `self` to the inner object
```python
Class Car:
    Def __init__(self):
        Self.engine = Engine()

    Def start(self):
        Engine.start() # ERROR! Missing self.
```
**Correction:**
```python
        Self.engine.start()
```


# 13. Real-World Usage

Composition is the backbone of modern software architecture.

- **Web Frameworks:** A `Request` object *has* a `User` object and a `Session` object.
- **GUI Applications:** A `Window` object *has* `Button` objects and `TextBox` objects.
- **E-Commerce:** An `Order` object *has* a `Customer` object, a `ShippingAddress` object, and a list of `Product` objects.


# 14. Mental Model

```text
Inheritance:
    Genetics. You inherit DNA from your parents. You cannot change your DNA at runtime.

Composition:
    Lego Blocks. You snap pieces together to build something complex. You can swap a red block for a blue block whenever you want.
```


# 15. Practice

Attempt these to master composition.

## Level 1 — Beginner

### Exercise 1
Create a class `Battery` with a method `charge()`.
Create a class `Phone` that **has a** `Battery`.
Add a method to `Phone` called `plug_in()` that calls the battery’s `charge()` method.

### Exercise 2
Create a class `Chef` with a method `cook_pizza()`.
Create a class `Restaurant` that **has a** `Chef`.
Add a method to `Restaurant` called `order_pizza()` that tells the chef to cook.


## Level 2 — Intermediate

### Exercise 3 (Swapping parts)
Create two classes: `GasHeater` and `ElectricHeater`. Both must have a `heat()` method.
Create a `SmartHome` class that takes a heater object in its `__init__`.
Create a method `winter_mode()` in `SmartHome` that turns on the heater.
Test it by passing a GasHeater to one home, and an ElectricHeater to another.

### Exercise 4
Create a class `Author` with `name` and `write_book()` method.
Create a class `Book` with `title` and an `Author` object as an attribute.
Create a Book object and print the book’s title and the author’s name using dot notation (e.g., `my_book.author.name`).


## Level 3 — Challenge

### Exercise 5
Build a mini RPG game system using composition.
1. Create a `Weapon` class with `name` and `damage`. Add a method `attack()`.
2. Create an `Armor` class with `defense` rating.
3. Create a `Player` class that **has a** `Weapon` and **has an** `Armor`.
4. Add a method to `Player` called `fight()`. The player should use their weapon to attack.
5. Add a method `swap_weapon(new_weapon)` that allows the player to change their weapon at runtime.
Create a player with a Sword, make them fight, then swap to a Bow and fight again.


# 16. Interview Questions

### Question 1
What is composition in OOP?
**Expected Answer:**
Composition is a design principle where a class contains instances of other classes as attributes. It represents a “HAS-A" relationship, allowing complex objects to be built from simpler ones.

### Question 2
What is the difference between Inheritance and Composition?
**Expected Answer:**
Inheritance represents an “IS-A” relationship (e.g., Dog is an Animal), where the child class inherits behavior from a parent. Composition represents a “HAS-A” relationship (e.g., Car has an Engine), where an object contains other objects and delegates tasks to them.

### Question 3
Why do experienced developers say “Favor composition over inheritance”?
**Expected Answer:**
Inheritance can lead to rigid, deeply nested hierarchies that are hard to change. Composition is more flexible because you can swap out components at runtime, avoid the fragile base class problem, and keep classes small and focused on a single responsibility.

### Question 4
How does composition relate to polymorphism?
**Expected Answer:**
They work beautifully together. If a `Car` has an `Engine` attribute, you can pass any type of engine (Gas, Electric, Hybrid) into the Car, as long as they all share the same method names (like `start()`). The Car doesn’t need to know the specific class of the engine.

### Question 5
Give a real-world example where using inheritance would be wrong, but composition is right.
**Expected Answer:**
A `User` and a `Database`. A User is not a type of Database (IS-A fails). But a User might need to save data, so a User object can *have* a Database connection object (HAS-A succeeds).


# End of Part 33

You now understand:
```text
Composition (HAS-A)
Inheritance (IS-A)
Delegation
Swapping components at runtime
Why composition is often safer and more flexible than inheritance
```

Next, we will zoom in slightly on the different “strengths” of these relationships. Not all “HAS-A” relationships are exactly the same.

