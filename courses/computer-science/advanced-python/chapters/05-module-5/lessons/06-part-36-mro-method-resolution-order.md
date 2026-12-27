---
lesson_id: ADVANCED-PYTHON-CH05-L06
title: "Part 36: MRO (METHOD RESOLUTION ORDER)"
chapter_id: ADVANCED-PYTHON-CH05
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 6
original_slug: "part-36-mro-method-resolution-order"
---

**Prerequisites.** None recorded.

---


## 1. Concept

In the last part, you learned that Python uses a hidden map to decide which method to run when a class has multiple parents.

This map is called the **MRO**, which stands for:

**Method Resolution Order**

In simple English:

The MRO is the exact, step-by-step path Python follows to search for a method or attribute in an inheritance hierarchy.

When you call `obj.method()`, Python doesn’t just guess where the method is. It looks at the MRO list and checks the classes one by one, from left to right, until it finds the method.


# 2. Why MRO Exists

In single inheritance, finding a method is easy. It is a straight line.

```text
Child -> Parent -> Grandparent -> object
```

But in multiple inheritance, the hierarchy looks like a web or a diamond.

If `Child` inherits from `Parent1` and `Parent2`, and both of those inherit from `Grandparent`, Python needs strict mathematical rules to decide:
1. Which parent do I check first?
2. Do I check the grandparent before the second parent?
3. How do I make sure I don’t check the grandparent twice?

The MRO algorithm (specifically called **C3 Linearization**) solves all these problems and creates one single, flat, predictable list of classes to search.


# 3. How to View the MRO

Every class in Python has its MRO already calculated. You can view it in two ways.

### Way 1: The `.mro()` method
This returns a list of the classes in order.

```python
Class A: pass
Class B(A): pass

Print(B.mro())
```

Output:
```text
[<class ‘__main__.B’>, <class ‘__main__.A’>, <class ‘object’>]
```

### Way 2: The `__mro__` attribute
This returns a tuple of the classes in order.

```python
Print(B.__mro__)
```

Output:
```text
(<class ‘__main__.B’>, <class ‘__main__.A’>, <class ‘object’>)
```

**Difference:**
- `.mro()` is a method that returns a **list**.
- `__mro__` is an attribute that holds a **tuple**.
Both show the exact same order. Most developers use `.mro()` because it is easier to read.


# 4. The 3 Golden Rules of MRO

Python uses a complex mathematical algorithm called **C3 Linearization** to build the MRO.

You do not need to learn the math. You only need to understand the **3 Golden Rules** that the algorithm follows.

### Rule 1: Children before Parents
Python will always check a subclass before it checks its parent class.
```text
Child -> Parent (Correct)
Parent -> Child (Impossible)
```

### Rule 2: Left before Right
If a class inherits from multiple parents, Python checks the parents in the exact order they are written in the parentheses, from left to right.
```python
Class Child(LeftParent, RightParent):
```
Search order: `Child` -> `LeftParent` -> `RightParent`

### Rule 3: The “No Skipping Ahead” Rule (Monotonicity)
Python will not check a parent class until **all** of its subclasses in the current hierarchy have been checked.
This prevents a parent from being evaluated before its own children.


# 5. Visualizing the Diamond MRO

Let’s apply the 3 rules to the classic Diamond Problem.

```python
Class A:
    Pass

Class B(A):
    Pass

Class C(A):
    Pass

Class D(B, C):
    Pass
```

Visual Hierarchy:
```text
      A
     / \
    B   C
     \ /
      D
```

Let’s calculate the MRO for `D` using our rules:
1. Start at `D`.
2. `D` inherits from `B` (left) and `C` (right). So we go to `B`.
3. `B` inherits from `A`. Should we go to `A` next?
   **NO!** Rule 3 says we cannot check `A` yet, because `C` is also a child of `A`, and `C` hasn’t been checked yet.
4. So we move across to `C`.
5. Now both `B` and `C` have been checked. Now we can safely go up to `A`.
6. Finally, we reach the root: `object`.

Let’s prove it with Python:

```python
Print(D.mro())
```

Output:
```text
[<class ‘D’>, <class ‘B’>, <class ‘C’>, <class ‘A’>, <class ‘object’>]
```

The path is: **D -> B -> C -> A -> object**.


# 6. Step-by-Step Execution with `super()`

Because `super()` simply means “call the next class in the MRO”, the MRO dictates exactly how `super()` behaves.

```python
Class A:
    Def greet(self):
        Print(“A”)

Class B(A):
    Def greet(self):
        Print(“B”)
        Super().greet()

Class C(A):
    Def greet(self):
        Print(“C”)
        Super().greet()

Class D(B, C):
    Def greet(self):
        Print(“D”)
        Super().greet()

Obj = D()
Obj.greet()
```

Let’s trace the execution using the MRO: `[D, B, C, A, object]`.

1. `obj.greet()` calls `D.greet()`.
2. `D` prints `”D”`.
3. `D` calls `super().greet()`. The next class in MRO is `B`.
4. `B` prints `”B”`.
5. `B` calls `super().greet()`. The next class in MRO is `C` (NOT `A`, because of Rule 3!).
6. `C` prints `”C”`.
7. `C` calls `super().greet()`. The next class in MRO is `A`.
8. `A` prints `”A”`.

Output:
```text
D
B
C
A
```

If Python just went “straight up” the left side, it would print D, B, A. But the MRO ensures that the right side (`C`) gets its turn before the grandparent (`A`).


# 7. MRO Errors (Contradictory Hierarchies)

Sometimes, you can write inheritance code that is logically impossible. When this happens, Python refuses to create the class and throws an **MRO Error**.

Let’s create a contradiction.

```python
Class X: pass
Class Y: pass

# Class A says: X must come before Y
Class A(X, Y): pass

# Class B says: Y must come before X
Class B(Y, X): pass

# Class C tries to inherit from both A and B
Class C(A, B): pass
```

Error:
```text
TypeError: Cannot create a consistent method resolution
Order (MRO) for bases X, Y
```

### Why did this happen?

Let’s look at the rules:
- Because of `A(X, Y)`, the MRO for `A` requires `X` to be searched before `Y`.
- Because of `B(Y, X)`, the MRO for `B` requires `Y` to be searched before `X`.
- Now `C` tries to combine them.
- Rule 2 says `C` must check `A`’s rules before `B`’s rules. So `X` must come before `Y`.
- But `C` also inherits from `B`, which demands `Y` comes before `X`.

Python says: *”I cannot put X before Y, and I cannot put Y before X. This is a paradox. I quit.”*

**Takeaway:** If you get a `TypeError` about MRO when defining a class, it means your inheritance hierarchy has a logical contradiction. You need to redesign your classes.


# 8. Real-World Analogy: The Chain of Command

Imagine you are an employee (`Child`) in a company.
You have two managers: `Manager_Left` and `Manager_Right`.
Both of them report to the `CEO` (`Grandparent`).

If you need approval for something, you follow the company policy (the MRO):
1. You ask `Manager_Left`.
2. If they don’t know, you ask `Manager_Right`.
3. Only after both managers have been asked, do you escalate to the `CEO`.

You would never skip `Manager_Right` and go straight to the `CEO` just because `Manager_Left` didn’t know the answer. That would break the chain of command. The MRO enforces this exact chain of command in Python.


# 9. Common Beginner Mistakes

### Mistake 1: Thinking MRO is strictly “Depth-First”
Beginners often think Python goes all the way up the left side before moving to the right side (Depth-First Search).
*Incorrect:* D -> B -> A -> C
*Correct:* D -> B -> C -> A (Breadth-First/Monotonic approach).

### Mistake 2: Hardcoding parent names instead of using `super()`
```python
Class B(A):
    Def greet(self):
        A.greet(self) # BAD! Breaks the MRO chain.
```
If you hardcode `A.greet(self)`, you bypass the MRO. If this class is later used in a Diamond inheritance, `C` will be completely skipped. Always use `super()`.

### Mistake 3: Creating deep, tangled hierarchies
If your `.mro()` output has 12 classes in it, your design is too complex. Multiple inheritance should be used sparingly (mostly for Mixins). If you need complex combinations, use **Composition** (Part 33).


# 10. Mental Model

```text
The MRO is a flat, ordered list.
When Python needs a method, it reads the list from index 0 to the end.
The first class in the list that has the method wins.

[ Child, Left_Parent, Right_Parent, Grandparent, object ]
   0         1             2             3           4
```


# 11. Practice

Attempt these to master MRO tracing.

## Level 1 — Beginner

### Exercise 1
Create a simple single inheritance chain: `Grandparent`, `Parent`, `Child`.
Print `Child.mro()`. Verify the order.

### Exercise 2
Create two unrelated classes: `Flyer` and `Swimmer`.
Create a class `Duck(Flyer, Swimmer)`.
Print `Duck.mro()`. Which one comes first?


## Level 2 — Intermediate

### Exercise 3 (Tracing the Diamond)
Write the Diamond code from Section 5 (Classes A, B, C, D).
Add a `greet()` method to ALL FOUR classes that just prints their name (e.g., `print(“A”)`).
Do NOT use `super()`.
Create an object of `D` and call `greet()`. Which one prints? Why?

### Exercise 4 (Using super)
Take the same code from Exercise 3, but add `super().greet()` inside the `greet()` method of D, B, and C.
Run it and verify that it prints D, B, C, A in that exact order.


## Level 3 — Challenge

### Exercise 5 (The MRO Error)
Recreate the contradictory MRO error from Section 7.
Read the error message carefully.
Then, fix the error by changing the inheritance of class `B` so that it agrees with class `A`’s order. Verify that `C` can now be created and print its `.mro()`.

### Exercise 6 (Complex Web)
Try to trace the MRO for this hierarchy on paper before running it in Python:
```python
Class O: pass
Class X(O): pass
Class Y(O): pass
Class A(X, Y): pass
Class B(Y, X): pass # Wait, is this allowed?
```
*Hint: Think about the contradiction. If it crashes, fix `B` to `class B(X, Y): pass` and then calculate the MRO for a class `C(A, B)`.*


# 12. Interview Questions

### Question 1
What is MRO in Python?
**Expected Answer:**
MRO stands for Method Resolution Order. It is the sequence (or path) that Python follows to look up methods and attributes in a class hierarchy, especially when multiple inheritance is involved.

### Question 2
How can you check the MRO of a class?
**Expected Answer:**
You can use the `.mro()` method which returns a list, or the `.__mro__` attribute which returns a tuple.

### Question 3
What are the basic rules Python uses to calculate the MRO?
**Expected Answer:**
1. Subclasses are checked before parent classes. 2. Left parents are checked before right parents. 3. A parent class is not checked until all of its subclasses in the current hierarchy have been checked (monotonicity).

### Question 4
Why does Python use the C3 Linearization algorithm instead of a simple Depth-First Search?
**Expected Answer:**
A simple Depth-First Search would check a grandparent before checking the right-side parent in a diamond hierarchy. This could cause the grandparent’s methods to override the right-side parent’s methods unexpectedly. C3 Linearization ensures a consistent, monotonic order where children always precede their parents.

### Question 5
What causes a `TypeError: Cannot create a consistent method resolution order`?
**Expected Answer:**
This error occurs when the inheritance hierarchy contains a logical contradiction. For example, if one parent class requires Class X to be searched before Class Y, but another parent class requires Class Y to be searched before Class X. Python cannot satisfy both rules, so it refuses to create the class.

### Question 6
How does `super()` interact with the MRO?
**Expected Answer:**
`super()` does not simply call the direct parent class. It looks at the MRO of the instance’s actual class and calls the *next* class in that sequence. This ensures that method calls flow correctly through complex multiple inheritance hierarchies.


# End of Part 36

You now understand:
```text
What MRO is and why it exists
How to view the MRO using .mro() and __mro__
The 3 Golden Rules of MRO calculation
How to trace the Diamond Problem
How super() relies on the MRO
Why and how MRO Errors (TypeErrors) happen
```

Now that you have mastered the deep internals of how classes inherit and resolve methods, we are going to look at a modern Python feature that removes a lot of the boilerplate code you have to write when creating data-heavy classes.

```

