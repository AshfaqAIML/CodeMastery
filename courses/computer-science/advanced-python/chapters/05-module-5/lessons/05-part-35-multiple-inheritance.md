---
lesson_id: ADVANCED-PYTHON-CH05-L05
title: "Part 35: MULTIPLE INHERITANCE"
chapter_id: ADVANCED-PYTHON-CH05
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 5
original_slug: "part-35-multiple-inheritance"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

**Multiple Inheritance** means:

> A class can inherit from more than one parent class.

In simple English:

> A child class can get attributes and methods from two or more parent classes at the same time.

In Python, this is written by putting multiple class names inside the parentheses.

```python
class Child(Parent1, Parent2):
    pass
```

---

# 2. Why Multiple Inheritance Exists

Sometimes, an object needs to combine completely different behaviors that don't naturally fit into a single parent-child chain.

Imagine you are building a game.

You have:

```text
Birds
Airplanes
FlyingPigs
```

They all need to fly. So you create a `Flyer` class.

Then you have:

```text
Fish
Submarines
Ducks
```

They all need to swim. So you create a `Swimmer` class.

Now, you want to create a `Duck`.

A Duck is not just a Bird, and it is not just a Fish. It needs to do **both**.

Multiple inheritance allows you to say:

```python
class Duck(Flyer, Swimmer):
    pass
```

Now the Duck gets the flying behavior and the swimming behavior without you having to copy-paste the code.

---

# 3. Real-World Analogy

Think about a **Smartphone**.

A smartphone is a combination of many different technologies.

```text
It has Phone capabilities.
It has Camera capabilities.
It has GPS capabilities.
It has Music Player capabilities.
```

In older phones, these were separate devices.

In a smartphone, the manufacturers took the "Phone" blueprint, the "Camera" blueprint, and the "GPS" blueprint, and combined them into one single device.

```python
class Smartphone(Phone, Camera, GPS):
    pass
```

---

# 4. Another Analogy: Genetics

A child inherits traits from two parents.

```text
Father: Has blue eyes, plays guitar.
Mother: Has brown hair, paints beautifully.
```

The child inherits from both.

```python
class Child(Father, Mother):
    pass
```

The child gets the guitar skill from the father and the painting skill from the mother.

---

# 5. Basic Syntax

```python
class ParentOne:
    def method_one(self):
        print("Method from Parent One")

class ParentTwo:
    def method_two(self):
        print("Method from Parent Two")

class Child(ParentOne, ParentTwo):
    pass
```

Usage:

```python
obj = Child()

obj.method_one()
obj.method_two()
```

Output:

```text
Method from Parent One
Method from Parent Two
```

---

# 6. Line-by-Line Explanation

## Lines 1-3
```python
class ParentOne:
    def method_one(self):
        print("Method from Parent One")
```
This is the first parent class. It provides `method_one`.

## Lines 5-7
```python
class ParentTwo:
    def method_two(self):
        print("Method from Parent Two")
```
This is the second parent class. It provides `method_two`.

## Line 9
```python
class Child(ParentOne, ParentTwo):
```
This creates the `Child` class.
Because we put both `ParentOne` and `ParentTwo` in the parentheses, `Child` inherits from both.

## Lines 12-14
```python
obj = Child()
obj.method_one()
obj.method_two()
```
We create an object of the `Child` class. Even though `Child` is completely empty (`pass`), it can use methods from both parents.

---

# 7. The Big Problem: Name Conflicts

Multiple inheritance sounds amazing, but it introduces a massive problem.

What happens if **both parents have a method with the exact same name**?

Let's test it.

```python
class Father:
    def greet(self):
        print("Hello from Father")

class Mother:
    def greet(self):
        print("Hello from Mother")

class Child(Father, Mother):
    pass

obj = Child()
obj.greet()
```

What will this print?

- "Hello from Father"?
- "Hello from Mother"?
- Will it crash?

---

# 8. How Python Solves Conflicts (Left-to-Right)

Python needs a rule to decide which parent wins.

The basic rule is:

> Python looks at the parents in the exact order you wrote them, from left to right.

In our code:

```python
class Child(Father, Mother):
```

`Father` is written **first** (on the left).
`Mother` is written **second** (on the right).

So Python checks `Father` first. It finds `greet()` in `Father`, runs it, and stops looking.

Output:
```text
Hello from Father
```

If we swapped the order:

```python
class Child(Mother, Father):
    pass
```

Then `Mother` would win.

Output:
```text
Hello from Mother
```

---

# 9. The Diamond Problem

The left-to-right rule is easy when parents are unrelated.

But what happens when the parents **inherit from the same grandparent**?

This creates a shape that looks like a diamond.

```text
        Grandparent
           /    \
          /      \
      Parent1   Parent2
          \      /
           \    /
            Child
```

This is called the **Diamond Problem**.

---

# 10. Diamond Problem Example

Let's build it in code.

```python
class Grandparent:
    def greet(self):
        print("Hello from Grandparent")

class Parent1(Grandparent):
    def greet(self):
        print("Hello from Parent1")

class Parent2(Grandparent):
    def greet(self):
        print("Hello from Parent2")

class Child(Parent1, Parent2):
    pass
```

Now we create the child and call `greet()`.

```python
obj = Child()
obj.greet()
```

What happens?

Let's trace it.
1. Python looks in `Child`. No `greet()`.
2. Python looks in `Parent1` (first parent). It finds `greet()`.
3. It prints: `"Hello from Parent1"`.

But what if `Parent1` did **not** have a `greet()` method?

```python
class Grandparent:
    def greet(self):
        print("Hello from Grandparent")

class Parent1(Grandparent):
    pass # No greet method

class Parent2(Grandparent):
    def greet(self):
        print("Hello from Parent2")

class Child(Parent1, Parent2):
    pass
```

Now trace it:
1. Look in `Child`. Nothing.
2. Look in `Parent1`. Nothing.
3. Look in `Grandparent` (Parent1's parent). It finds `greet()`!
4. It prints: `"Hello from Grandparent"`.

Wait! `Parent2` also has a `greet()` method. Why didn't Python check `Parent2` before going up to `Grandparent`?

This is where the simple "left-to-right" rule gets complicated. Python actually goes **up** the chain before moving **across** to the next parent.

To solve this perfectly, Python uses an algorithm called **MRO** (Method Resolution Order).

---

# 11. Introduction to MRO (Method Resolution Order)

Every class in Python has a hidden list that tells Python exactly which path to follow when searching for a method.

You can see this list by calling `.mro()` on the class.

Let's check the MRO for our Diamond example.

```python
class Grandparent:
    pass

class Parent1(Grandparent):
    pass

class Parent2(Grandparent):
    pass

class Child(Parent1, Parent2):
    pass

print(Child.mro())
```

Output:
```text
[<class '__main__.Child'>,
 <class '__main__.Parent1'>,
 <class '__main__.Parent2'>,
 <class '__main__.Grandparent'>,
 <class 'object'>]
```

Read the list from left to right. This is the exact path Python will search.

1. `Child`
2. `Parent1`
3. `Parent2`
4. `Grandparent`
5. `object` (The hidden root of all Python classes)

Notice that Python checks `Parent1`, then goes across to `Parent2`, and **then** goes up to `Grandparent`.

This prevents the `Grandparent` from being checked too early, and it prevents the `Grandparent` from being checked twice.

*(We will dive extremely deep into how Python calculates this exact order in Part 36. For now, just know that `.mro()` shows you the search path.)*

---

# 12. Using `super()` with Multiple Inheritance

In Part 27, you learned that `super()` calls the parent class.

But in multiple inheritance, a class has **two** parents. Which one does `super()` call?

`super()` does not just mean "parent".
`super()` means: **"The next class in the MRO list."**

Let's look at an example.

```python
class A:
    def greet(self):
        print("Hello from A")

class B(A):
    def greet(self):
        print("Hello from B")
        super().greet() # Calls next in MRO

class C(A):
    def greet(self):
        print("Hello from C")
        super().greet() # Calls next in MRO

class D(B, C):
    def greet(self):
        print("Hello from D")
        super().greet() # Calls next in MRO

obj = D()
obj.greet()
```

Output:
```text
Hello from D
Hello from B
Hello from C
Hello from A
```

Notice that it printed D, then B, then C, then A.
It followed the MRO perfectly. It did not go D -> B -> A -> C. It went D -> B -> C -> A.

This is why `super()` is so powerful. It handles the complex diamond path automatically.

---

# 13. Mixins: The Best Use Case for Multiple Inheritance

Because multiple inheritance can get complicated, professional Python developers usually use it in a very specific way called **Mixins**.

A **Mixin** is a small class that provides one specific feature, but is not meant to be used on its own.

Think of them like "add-ons" or "plugins" for your classes.

Example:

```python
class JSONSerializableMixin:
    def to_json(self):
        import json
        return json.dumps(self.__dict__)

class LoggableMixin:
    def log(self, message):
        print(f"[LOG]: {message}")

class User:
    def __init__(self, name, age):
        self.name = name
        self.age = age

# Combine the base class with the mixins
class AppUser(User, JSONSerializableMixin, LoggableMixin):
    pass
```

Usage:
```python
user = AppUser("Kamraan", 22)

user.log("User created successfully")
print(user.to_json())
```

Output:
```text
[LOG]: User created successfully
{"name": "Kamraan", "age": 22}
```

The `AppUser` class is completely empty, but it inherited logging and JSON serialization from the mixins.

This is clean, safe, and highly reusable.

---

# 14. When to Use Multiple Inheritance

Use it when:
1. You are using **Mixins** to add small, reusable features.
2. You are modeling something that genuinely has multiple distinct capabilities (like a `FlyingCar` inheriting from `Car` and `Airplane`).
3. You are using a framework that requires it.

---

# 15. When to Avoid Multiple Inheritance

Avoid it when:
1. You just want to reuse code. (Use **Composition** instead).
2. Your class hierarchy is getting deeper than 2 or 3 levels.
3. You are confused about which method will be called.

If you find yourself drawing a complicated diamond diagram just to figure out how your code works, you should probably use Composition.

---

# 16. Common Beginner Mistakes

### Mistake 1: Assuming both parents' methods will run automatically.
```python
class A:
    def greet(self): print("A")
class B:
    def greet(self): print("B")
class C(A, B): pass

C().greet() # Only prints "A". It does NOT print both!
```
To run both, you must use `super()` inside the parents, or call them explicitly.

### Mistake 2: Creating "Fat" parent classes.
If your parents have huge amounts of code, combining them with multiple inheritance creates a massive, unpredictable child class. Keep parents small and focused.

### Mistake 3: Forgetting the `object` base class.
In Python 3, every class inherits from `object`. You don't need to write it, but it is always at the end of the MRO. Don't be surprised when you see `<class 'object'>` in your `.mro()` output.

---

# 17. Real-World Usage

- **Django Framework:** Django uses multiple inheritance heavily. Views are often built by combining `TemplateResponseMixin`, `ContextMixin`, and `View`.
- **Logging:** Adding logging capabilities to various unrelated classes.
- **Serialization:** Adding `to_json()` or `to_xml()` methods to database models.

---

# 18. Mental Model

```text
Single Inheritance:
    A straight line.
    Child -> Parent -> Grandparent

Multiple Inheritance:
    A network or web.
    Child looks at Parent1, then Parent2, then Grandparents.
    Python uses the MRO map to navigate the web safely.
```

---

# 19. Practice

Attempt these to understand multiple inheritance mechanics.

## Level 1 — Beginner

### Exercise 1
Create two classes: `CanFly` with method `fly()`, and `CanSwim` with method `swim()`.
Create a class `Duck` that inherits from both.
Create a Duck object and call both methods.

### Exercise 2
Create two classes: `Mother` with method `cook()`, and `Father` with method `fix_car()`.
Create a class `Child` that inherits from both.
Test that the child can do both.

### Exercise 3
Predict the output:
```python
class A:
    def show(self): print("A")
class B:
    def show(self): print("B")
class C(A, B): pass

C().show()
```
Explain why it prints that specific letter.

---

## Level 2 — Intermediate

### Exercise 4 (The Diamond)
Create the Diamond structure from Section 10.
Print `Child.mro()` and verify the order.
Then call the conflicting method and see which parent wins.

### Exercise 5 (Mixins)
Create a mixin class `TimestampMixin` with a method `get_timestamp()` that returns the current time (you can just return a fake string like `"2023-10-25 12:00:00"`).
Create a class `Document` with a `title`.
Create a class `Report(Document, TimestampMixin)`.
Create a Report object and call `get_timestamp()`.

---

## Level 3 — Challenge

### Exercise 6
Create a class `A` with method `greet()`.
Create classes `B` and `C` that inherit from `A`. Both should override `greet()` and use `super().greet()` to call the next class in the MRO.
Create a class `D` that inherits from `B` and `C`. Override `greet()` and use `super().greet()`.
Run `D().greet()` and observe the exact order of execution.
Then, change the order of parents in `D` to `class D(C, B)` and run it again. Notice how the MRO changed the output!

---

# 20. Interview Questions

### Question 1
What is multiple inheritance in Python?
**Expected Answer:**
> Multiple inheritance allows a class to inherit attributes and methods from more than one parent class by listing them in the class definition parentheses.

### Question 2
What is the Diamond Problem?
**Expected Answer:**
> The Diamond Problem occurs when a child class inherits from two parents that both inherit from the same grandparent. This creates ambiguity about which parent's method should be called if both override the grandparent's method.

### Question 3
How does Python resolve method conflicts in multiple inheritance?
**Expected Answer:**
> Python uses the Method Resolution Order (MRO). It searches for methods following a specific path, generally from left to right in the class definition, and uses the C3 linearization algorithm to ensure parents are checked before their children and no class is checked twice.

### Question 4
What does `super()` do in multiple inheritance?
**Expected Answer:**
> In multiple inheritance, `super()` does not simply refer to the parent class. It refers to the next class in the MRO sequence, ensuring that the method resolution follows the correct path through the inheritance hierarchy.

### Question 5
What is a Mixin?
**Expected Answer:**
> A Mixin is a small, specialized class that provides specific functionality to other classes but is not intended to be instantiated on its own. Mixins are commonly used with multiple inheritance to add reusable features to classes.

### Question 6
How can you view the Method Resolution Order of a class?
**Expected Answer:**
> You can view it by calling the `.mro()` method on the class (e.g., `MyClass.mro()`) or by accessing the `__mro__` attribute.

---

# End of Part 35

You now understand:
```text
Multiple inheritance syntax
Why it exists
The Diamond Problem
Basic MRO pathfinding
super() following the MRO
Mixins
```

In the last part, I mentioned that Python uses a secret algorithm to calculate the exact MRO path. It doesn't just guess. It follows strict mathematical rules.

