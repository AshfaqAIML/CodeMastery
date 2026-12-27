---
lesson_id: ADVANCED-PYTHON-CH06-L01
title: "Part 38: OBJECT LIFECYCLE"
chapter_id: ADVANCED-PYTHON-CH06
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 1
original_slug: "part-38-object-lifecycle"
---

**Prerequisites.** None recorded.

---


## 1. Concept

Every object in Python has a **lifecycle**.

In simple English:

The lifecycle is the journey of an object from the moment it is born (created) to the moment it dies (destroyed and removed from memory).

The main stages are:

```text
1. Creation
2. Initialization
3. Usage
4. Reference Counting
5. Garbage Collection
6. Destruction
```


# 2. Why the Lifecycle Matters

When you create an object, Python takes up a small piece of your computer’s RAM (memory) to store it.

If you create millions of objects and never delete them, your computer will run out of memory and the program will crash.

In languages like C or C++, the programmer has to manually destroy objects.
If you forget, you get a **memory leak**.

In Python, you do not manually destroy objects. Python does it for you automatically.
But to write professional, bug-free code, you must understand *how* Python decides when an object is ready to die.


# 3. Real-World Analogy: The Hotel Guest

Think of your computer’s memory as a **Hotel**.
An object is a **Guest**.

```text
1. Creation:      The guest arrives at the hotel and is given a room (Memory allocation).
2. Initialization: The guest unpacks their bags and sets up their room (__init__).
3. Usage:         The guest uses the pool, eats at the restaurant, sleeps (Calling methods).
4. Reference:     The guest is given a room key. As long as someone holds the key, the guest stays.
5. Destruction:   The guest checks out and returns the key. The room is cleaned and freed for the next guest.
```


# 4. Stage 1: Creation and Initialization

When you write this:

```python
Student = Student(“Kamraan”)
```

Two hidden steps happen.

### Step A: Creation (`__new__`)
Python asks the operating system for a tiny piece of memory. It creates an empty, raw object in that space.
*(You almost never need to write or worry about `__new__` as a beginner).*

### Step B: Initialization (`__init__`)
Python immediately calls your `__init__` method to set up the object’s initial data.

```python
Class Student:
    Def __init__(self, name):
        Self.name = name
```

Now the object is fully “born” and ready to use.


# 5. Stage 2: Usage

During its life, the object is used by your program.

```python
Student.study()
Student.add_mark(90)
Print(student.name)
```

The object lives in memory, holding its state and performing actions.


# 6. Stage 3: Reference Counting (The Heart of Python Memory)

How does Python know when an object is no longer needed?

Python uses a system called **Reference Counting**.

In Python, variables are not “boxes” that hold objects.
Variables are **name tags** attached to objects.

```python
Student1 = Student(“Ali”)
```

Here, the object `Student(“Ali”)` exists in memory.
The variable `student1` is a **reference** (a tag) pointing to it.

The object keeps a secret internal counter: **Reference Count**.
Right now, the count is `1` (because `student1` points to it).


# 7. Increasing the Reference Count

What if we do this?

```python
Student1 = Student(“Ali”)
Student2 = student1
```

We did not create a new object. We just attached a second name tag (`student2`) to the exact same object.

Now the object’s reference count is `2`.

Visual:

```text
Student1 ──┐
           ├──► [ Student Object: “Ali” ]  (Ref Count: 2)
Student2 ──┘
```


# 8. Decreasing the Reference Count

What if a variable is deleted or reassigned?

```python
Student1 = Student(“Ali”)
Student2 = student1

Del student1
```

The `del` keyword does **not** destroy the object.
It only removes the `student1` name tag.

The object is still alive because `student2` is still pointing to it.
The reference count drops from `2` to `1`.

```text
           ┌──► [ Student Object: “Ali” ]  (Ref Count: 1)
Student2 ──┘
```


# 9. Reaching Zero: The Trigger for Death

What happens when the reference count hits `0`?

```python
Student1 = Student(“Ali”)
Student2 = student1

Del student1
Del student2
```

When `del student2` runs, the last name tag is removed.
The reference count drops to `0`.

Python immediately says:
“No one in the program can ever reach this object again. It is garbage. Destroy it.”

The memory is freed. The object dies.


# 10. Stage 4: Garbage Collection (The Cleanup Crew)

Reference counting is fast and works 99% of the time.
But it has one fatal flaw: **Circular References**.

Imagine two objects pointing to each other, but no outside variables pointing to them.

```python
Class Node:
    Def __init__(self):
        Self.partner = None

A = Node()
B = Node()

a.partner = b
b.partner = a

# Now delete the outside tags
Del a
Del b
```

Let’s look at the reference counts:
- `a` is referenced by `b`. (Count = 1)
- `b` is referenced by `a`. (Count = 1)

Neither count is zero!
But your program can no longer reach them. They are an isolated “island” of memory.

To fix this, Python has a background **Garbage Collector**.
Periodically, the Garbage Collector wakes up, looks for isolated islands of objects that only reference each other, and destroys them to free up memory.


# 11. Stage 5: Destruction and `__del__`

When an object’s reference count hits zero (or the garbage collector destroys it), Python calls a special dunder method before deleting it from memory:

```python
__del__
```

This is called the **destructor**.

Example:

```python
Class Student:
    Def __init__(self, name):
        Self.name = name
        Print(f”{self.name} is born.”)

    Def __del__(self):
        Print(f”{self.name} is destroyed.”)

Student = Student(“Kamraan”)
Print(“Program running…”)
Del student
Print(“Program ending…”)
```

Output:
```text
Kamraan is born.
Program running…
Kamraan is destroyed.
Program ending…
```

When `del student` dropped the reference count to 0, Python automatically called `__del__` before wiping the object from memory.


# 12. The Big Warning: Do NOT Use `__del__`

Beginners often think:
“I should use `__del__` to close files, disconnect from databases, or clean up resources when the object dies!”

**This is a trap.**

You should almost **never** use `__del__` in real-world Python code.

Why?
1. **Unpredictable timing:** You never know exactly *when* the garbage collector will run. The file might stay open for hours.
2. **Ignored errors:** If an exception happens inside `__del__`, Python silently ignores it and just prints a warning to the console. Your program might fail silently.
3. **Circular references:** If objects reference each other, `__del__` might never be called at all.

### The Pythonic Alternative: Context Managers
If you need to guarantee cleanup (like closing a file), use the `with` statement or explicit `.close()` methods.

```python
# GOOD: Explicit cleanup
Class Database:
    Def connect(self): …
    Def close(self): print(“Connection closed.”)

Db = Database()
Db.connect()
# do work
Db.close()
```


# 13. Summary of the Lifecycle

```text
1. obj = MyClass()      -> __new__ allocates memory
2.                      -> __init__ sets up data
3. obj.do_something()   -> Object lives and is used
4. del obj              -> Reference count decreases
5. Count == 0           -> __del__ is called (if defined)
6.                      -> Memory is freed (Garbage Collection)
```


# 14. Common Beginner Mistakes

### Mistake 1: Thinking `del` destroys the object
```python
A = [1, 2, 3]
B = a
Del a
Print(b) # Still works! [1, 2, 3]
```
**Correction:** `del` only deletes the *variable name* (the reference). The object is only destroyed when the *last* reference is gone.

### Mistake 2: Relying on `__del__` to save data
```python
Class Game:
    Def __del__(self):
        Save_to_file(self.score) # BAD!
```
If the program crashes or the garbage collector doesn’t run in time, the score is lost. Always save data explicitly using a `save()` method.

### Mistake 3: Creating accidental memory leaks
If you put objects into a global list or dictionary and never remove them, their reference count will never hit zero. They will live forever and eat up your RAM.
**Correction:** Remember to `del` or `.remove()` items from global caches when you are done with them.


# 15. Practice

## Level 1 — Beginner
### Exercise 1
Create a class `Dog` with `__init__` that prints “Dog created” and `__del__` that prints “Dog destroyed”.
Create a dog, print “Hello”, then use `del` on the dog, and print “Goodbye”. Observe the order.

### Exercise 2
Predict the output:
```python
Class Item:
    Def __init__(self, name):
        Self.name = name
    Def __del__(self):
        Print(f”{self.name} deleted”)

I1 = Item(“Apple”)
I2 = i1
Del i1
Print(“Middle of code”)
Del i2
```


## Level 2 — Intermediate
### Exercise 3
Write a script where you create a list of 1,000,000 large objects (e.g., a class holding a large list of numbers).
Assign them to a variable, then reassign the variable to `None`.
Observe how Python’s memory usage drops (you can use your computer’s task manager, or just trust that the Garbage Collector freed it).


## Level 3 — Challenge
### Exercise 4 (The Island)
Create a `Node` class.
Create two nodes, `A` and `B`.
Make `A` point to `B`, and `B` point to `A`.
Delete the variables `A` and `B`.
Add a print statement in `__del__`.
Notice that `__del__` might not print immediately! This proves the cyclic garbage collector has to step in later to clean up the island.


# 16. Interview Questions

### Question 1
How does Python manage memory and know when to destroy an object?
**Expected Answer:**
Python primarily uses **Reference Counting**. Every object keeps track of how many variables (references) point to it. When the reference count drops to zero, the object is immediately destroyed and its memory is freed. Python also has a cyclic **Garbage Collector** to clean up isolated islands of objects that reference each other.

### Question 2
What does the `del` keyword actually do?
**Expected Answer:**
`del` does not destroy the object directly. It removes the variable name (the reference) from the current namespace. This decreases the object’s reference count by 1. The object is only destroyed if that count reaches zero.

### Question 3
What is the `__del__` method?
**Expected Answer:**
`__del__` is the destructor method. It is called automatically by Python right before an object is destroyed and its memory is reclaimed.

### Question 4
Why is it considered bad practice to use `__del__` for cleaning up resources like files or database connections?
**Expected Answer:**
Because the exact time `__del__` runs is unpredictable (especially with circular references or different Python implementations like PyPy). Exceptions inside `__del__` are also silently ignored. It is much safer to use explicit `.close()` methods or Context Managers (the `with` statement).

### Question 5
What is a circular reference, and how does Python handle it?
**Expected Answer:**
A circular reference happens when two or more objects reference each other, keeping their reference counts above zero even if no outside variables point to them. Python handles this using a background Garbage Collector that periodically searches for and destroys these unreachable reference cycles.


# End of Part 38

You now understand:
```text
The Object Lifecycle
Memory allocation and __init__
Variables as references (name tags)
Reference Counting
The Garbage Collector
The __del__ destructor (and why to avoid it)
```

In the lifecycle, we touched on the idea that variables are just “tags” pointing to objects in memory. This leads to one of the most important, and most confusing, topics for Python beginners.

