---
lesson_id: ADVANCED-PYTHON-CH05-L02
title: "Part 31: SPECIAL / MAGIC / DUNDER METHODS"
chapter_id: ADVANCED-PYTHON-CH05
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 2
original_slug: "part-31-special---magic---dunder-methods"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

Python classes can contain special methods that start and end with double underscores.

Examples:

```python
__init__
__str__
__repr__
__len__
__eq__
__lt__
__add__
__getitem__
__iter__
```

These are called:

```text
special methods
magic methods
dunder methods
```

The word **dunder** comes from:

```text
double underscore
```

So:

```text
__init__ = dunder init
__str__ = dunder str
__len__ = dunder len
```

---

# 2. Why Dunder Methods Exist

Dunder methods allow your custom objects to work naturally with Python’s built-in syntax.

For example, when you write:

```python
len(my_list)
```

Python internally uses:

```python
my_list.__len__()
```

When you write:

```python
print(obj)
```

Python internally uses:

```python
obj.__str__()
```

When you write:

```python
a == b
```

Python internally uses:

```python
a.__eq__(b)
```

When you write:

```python
a + b
```

Python internally uses:

```python
a.__add__(b)
```

Dunder methods let you customize what these operations mean for your own objects.

---

# 3. Real-World Analogy

Think of a smartphone.

You use simple actions:

```text
swipe
tap
pinch
```

But inside the phone, many hidden methods run:

```text
detect_touch()
calculate_zoom()
refresh_screen()
```

Dunder methods are like hidden wiring inside your objects.

You do not usually touch them directly.

Python uses them automatically when you use normal syntax like:

```python
print(obj)
len(obj)
obj[0]
obj == other
obj + other
```

---

# 4. Important Rule

Usually, you **define** dunder methods, but you do not call them directly.

Define:

```python
def __str__(self):
    return "Something"
```

Use normally:

```python
print(obj)
```

You usually do not write:

```python
obj.__str__()
```

Python handles it behind the scenes.

---

# 5. Quick Mapping Table

| Normal Python Syntax | Dunder Method Python Uses |
|---|---|
| `obj = MyClass()` | `__init__` |
| `print(obj)` | `__str__` |
| `repr(obj)` | `__repr__` |
| `len(obj)` | `__len__` |
| `obj == other` | `__eq__` |
| `obj < other` | `__lt__` |
| `obj + other` | `__add__` |
| `obj[index]` | `__getitem__` |
| `for x in obj:` | `__iter__` |

---

# 6. `__init__`

You already know this one.

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks
```

`__init__` runs when an object is created.

Example:

```python
student = Student("Kamraan", [80, 90, 70])
```

Python calls:

```python
__init__
```

to set up the object.

---

# 7. The Problem Without `__str__`

Create a simple object:

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

student = Student("Kamraan", [80, 90, 70])

print(student)
```

Output:

```text
<__main__.Student object at 0x7f...>
```

This is ugly.

It tells you the memory location, but it is not useful.

We can fix this with `__str__`.

---

# 8. `__str__`

`__str__` controls how an object is converted to a string.

It is used by:

```python
print(obj)
str(obj)
```

Example:

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __str__(self):
        return f"Student: {self.name}, Marks: {self.marks}"

student = Student("Kamraan", [80, 90, 70])

print(student)
```

Output:

```text
Student: Kamraan, Marks: [80, 90, 70]
```

Much better.

---

# 9. Line-by-Line Explanation

## Class

```python
class Student:
```

Defines a class.

---

## Constructor

```python
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks
```

Stores the student’s data.

---

## String Method

```python
    def __str__(self):
        return f"Student: {self.name}, Marks: {self.marks}"
```

This tells Python:

> If someone tries to print this object or convert it to a string, return this readable text.

---

## Object Creation

```python
student = Student("Kamraan", [80, 90, 70])
```

Creates the object.

---

## Print

```python
print(student)
```

Python sees:

```python
print(student)
```

It needs a string.

So it calls:

```python
student.__str__()
```

which returns:

```text
Student: Kamraan, Marks: [80, 90, 70]
```

---

# 10. `__repr__`

`__repr__` is another string method.

It is meant to give a more developer-focused representation.

It is used by:

```python
repr(obj)
```

It is also used when objects appear inside lists, dictionaries, or interactive debugging.

Example:

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __repr__(self):
        return f"Student(name={self.name!r}, marks={self.marks!r})"

student = Student("Kamraan", [80, 90, 70])

print(repr(student))
```

Output:

```text
Student(name='Kamraan', marks=[80, 90, 70])
```

The `!r` part means:

```text
use repr() of the value
```

For strings, this adds quotes.

---

# 11. Difference Between `__str__` and `__repr__`

Simple rule:

```text
__str__  -> for users
__repr__ -> for developers
```

`__str__` should be readable.

`__repr__` should be clear and unambiguous.

---

# 12. What Happens If You Have Both?

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __str__(self):
        return f"Student: {self.name}"

    def __repr__(self):
        return f"Student(name={self.name!r}, marks={self.marks!r})"

student = Student("Kamraan", [80, 90, 70])

print(student)
print(repr(student))
```

Output:

```text
Student: Kamraan
Student(name='Kamraan', marks=[80, 90, 70])
```

`print()` uses `__str__`.

`repr()` uses `__repr__`.

---

# 13. What If You Only Define `__repr__`?

If `__str__` is missing, Python may fall back to `__repr__`.

```python
class Student:

    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return f"Student(name={self.name!r})"

student = Student("Kamraan")

print(student)
```

Output:

```text
Student(name='Kamraan')
```

But if you define `__str__`, Python uses that for `print()`.

---

# 14. `__len__`

`__len__` controls what happens when someone calls:

```python
len(obj)
```

Example:

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __len__(self):
        return len(self.marks)

student = Student("Kamraan", [80, 90, 70])

print(len(student))
```

Output:

```text
3
```

---

# 15. Execution Flow of `len()`

When you write:

```python
len(student)
```

Python calls:

```python
student.__len__()
```

Inside:

```python
return len(self.marks)
```

Since:

```python
self.marks = [80, 90, 70]
```

the length is:

```text
3
```

---

# 16. Important Rule for `__len__`

`__len__` must return an integer.

Incorrect:

```python
def __len__(self):
    return "three"
```

Error:

```text
TypeError: __len__() should return an integer
```

Correct:

```python
def __len__(self):
    return len(self.marks)
```

---

# 17. `__eq__`

`__eq__` controls equality.

It is used when you write:

```python
obj1 == obj2
```

Without `__eq__`, Python compares object identity.

That means two objects are equal only if they are literally the same object in memory.

Example:

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

student1 = Student("Kamraan", [80, 90])
student2 = Student("Kamraan", [80, 90])

print(student1 == student2)
```

Output:

```text
False
```

Why?

Because they are two different objects in memory.

Even though their data is the same.

---

# 18. Fixing Equality with `__eq__`

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __eq__(self, other):
        return self.name == other.name and self.marks == other.marks

student1 = Student("Kamraan", [80, 90])
student2 = Student("Kamraan", [80, 90])

print(student1 == student2)
```

Output:

```text
True
```

Now Python compares the data.

---

# 19. Line-by-Line Explanation

```python
def __eq__(self, other):
    return self.name == other.name and self.marks == other.marks
```

When you write:

```python
student1 == student2
```

Python effectively calls:

```python
student1.__eq__(student2)
```

Inside:

```text
self = student1
other = student2
```

Then Python compares:

```python
self.name == other.name
self.marks == other.marks
```

If both match, it returns:

```python
True
```

Otherwise:

```python
False
```

---

# 20. Safer `__eq__`

What if you compare a `Student` with something else?

```python
student == "Kamraan"
```

Your `__eq__` may try:

```python
other.name
```

But strings do not have `name`.

Better:

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __eq__(self, other):
        if not isinstance(other, Student):
            return NotImplemented

        return self.name == other.name and self.marks == other.marks
```

`NotImplemented` tells Python:

> I do not know how to compare these two types.

This is the professional way.

---

# 21. `__lt__`

`__lt__` controls the less-than operator:

```python
obj1 < obj2
```

It stands for:

```text
less than
```

Example:

```python
class Student:

    def __init__(self, name, total):
        self.name = name
        self.total = total

    def __lt__(self, other):
        return self.total < other.total

student1 = Student("Ali", 80)
student2 = Student("Sara", 95)

print(student1 < student2)
```

Output:

```text
True
```

Because:

```text
80 < 95
```

---

# 22. Why `__lt__` Is Useful

Many Python functions use comparison.

Examples:

```python
sorted()
min()
max()
```

If your objects define `__lt__`, they can be sorted.

Example:

```python
class Student:

    def __init__(self, name, total):
        self.name = name
        self.total = total

    def __lt__(self, other):
        return self.total < other.total

    def __repr__(self):
        return f"Student({self.name!r}, {self.total})"

students = [
    Student("Ali", 80),
    Student("Sara", 95),
    Student("Kamraan", 70)
]

print(sorted(students))
```

Output:

```text
[Student('Kamraan', 70), Student('Ali', 80), Student('Sara', 95)]
```

Python sorted the objects using `__lt__`.

---

# 23. `__add__`

`__add__` controls the plus operator:

```python
obj1 + obj2
```

Example using points:

```python
class Point:

    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

p1 = Point(2, 3)
p2 = Point(5, 7)

p3 = p1 + p2

print(p3)
```

Output:

```text
Point(7, 10)
```

---

# 24. Execution Flow of `p1 + p2`

When Python sees:

```python
p1 + p2
```

it calls:

```python
p1.__add__(p2)
```

Inside:

```python
self = p1
other = p2
```

Then:

```python
self.x + other.x = 2 + 5 = 7
self.y + other.y = 3 + 7 = 10
```

Then it returns:

```python
Point(7, 10)
```

---

# 25. `__getitem__`

`__getitem__` allows your object to support indexing.

Example:

```python
obj[0]
obj[1]
```

Code:

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __getitem__(self, index):
        return self.marks[index]

student = Student("Kamraan", [80, 90, 70])

print(student[0])
print(student[1])
print(student[2])
```

Output:

```text
80
90
70
```

---

# 26. Execution Flow of Indexing

When you write:

```python
student[0]
```

Python calls:

```python
student.__getitem__(0)
```

Inside:

```python
return self.marks[0]
```

So:

```text
student[0] becomes 80
```

---

# 27. Why `__getitem__` Is Useful

It allows your object to behave like a sequence.

Examples:

```python
playlist[0]
cart[2]
students[5]
```

This makes custom containers feel natural.

---

# 28. `__iter__`

`__iter__` allows your object to be used in a `for` loop.

Example:

```python
for item in obj:
    print(item)
```

Code:

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __iter__(self):
        return iter(self.marks)

student = Student("Kamraan", [80, 90, 70])

for mark in student:
    print(mark)
```

Output:

```text
80
90
70
```

---

# 29. Explanation

When you write:

```python
for mark in student:
```

Python calls:

```python
student.__iter__()
```

Our method returns:

```python
iter(self.marks)
```

This gives Python an iterator over the internal marks list.

Then the loop can go through each mark.

---

# 30. Full Example Combining Many Dunder Methods

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __str__(self):
        return f"Student: {self.name}"

    def __repr__(self):
        return f"Student(name={self.name!r}, marks={self.marks!r})"

    def __len__(self):
        return len(self.marks)

    def __eq__(self, other):
        if not isinstance(other, Student):
            return NotImplemented

        return self.name == other.name and self.marks == other.marks

    def __getitem__(self, index):
        return self.marks[index]

    def __iter__(self):
        return iter(self.marks)
```

Usage:

```python
student1 = Student("Kamraan", [80, 90, 70])
student2 = Student("Kamraan", [80, 90, 70])

print(student1)
print(repr(student1))

print(len(student1))

print(student1 == student2)

print(student1[0])

for mark in student1:
    print(mark)
```

Output:

```text
Student: Kamraan
Student(name='Kamraan', marks=[80, 90, 70])
3
True
80
80
90
70
```

---

# 31. Why These Are Called “Magic”

They feel magical because you write normal Python syntax:

```python
print(student)
len(student)
student[0]
student1 == student2
```

But Python secretly calls special methods.

You do not have to call:

```python
student.__str__()
student.__len__()
student.__getitem__(0)
student1.__eq__(student2)
```

Python does it for you.

---

# 32. Common Beginner Mistake 1

## Mistake

Calling dunder methods manually all the time.

Unnecessary:

```python
print(student.__str__())
print(student.__len__())
```

Usually better:

```python
print(student)
print(len(student))
```

Define the dunder methods, then use normal Python syntax.

---

# 33. Common Beginner Mistake 2

## Mistake

Returning the wrong type from a dunder method.

Incorrect:

```python
def __len__(self):
    return "many"
```

Correct:

```python
def __len__(self):
    return len(self.marks)
```

`__len__` must return an integer.

Similarly:

```text
__str__ must return a string
__repr__ must return a string
```

---

# 34. Common Beginner Mistake 3

## Mistake

Defining only `__str__` and wondering why lists of objects still look ugly.

Example:

```python
class Student:

    def __init__(self, name):
        self.name = name

    def __str__(self):
        return f"Student: {self.name}"

students = [Student("Ali"), Student("Sara")]

print(students)
```

Output may still show:

```text
[<__main__.Student object at 0x...>, <__main__.Student object at 0x...>]
```

Why?

Because containers often use `__repr__` for their contents.

Add:

```python
def __repr__(self):
    return f"Student(name={self.name!r})"
```

Now the list looks better.

---

# 35. Common Beginner Mistake 4

## Mistake

Forgetting to handle different types in `__eq__`.

Risky:

```python
def __eq__(self, other):
    return self.name == other.name
```

If `other` is a string, number, or unrelated object, it may crash.

Safer:

```python
def __eq__(self, other):
    if not isinstance(other, Student):
        return NotImplemented

    return self.name == other.name
```

---

# 36. Common Beginner Mistake 5

## Mistake

Thinking dunder methods are required for every class.

They are not.

Only add dunder methods when they make sense.

For example:

```text
Add __len__ if length makes sense.
Add __iter__ if looping makes sense.
Add __getitem__ if indexing makes sense.
Add __add__ if adding objects makes sense.
```

Do not add them just because they exist.

---

# 37. Real-World Usage

Dunder methods are used everywhere.

## Data classes and models

```python
user == other_user
print(user)
```

## Collections

```python
len(cart)
for item in cart:
    ...
product = cart[0]
```

## Math/geometry libraries

```python
point1 + point2
vector1 - vector2
```

## Sorting systems

```python
sorted(products)
```

using:

```python
__lt__
```

---

# 38. Mental Model

```text
Your object
    ↓
defines special methods
    ↓
Python built-in syntax works naturally
```

Examples:

```text
print(obj)       -> __str__
len(obj)         -> __len__
obj == other     -> __eq__
obj < other      -> __lt__
obj + other      -> __add__
obj[index]       -> __getitem__
for x in obj     -> __iter__
```

---

# 39. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Create a class:

```python
Book
```

It should have:

```text
title
author
pages
```

Add:

```python
__str__
```

so this:

```python
print(book)
```

prints something like:

```text
"Python Basics" by Kamraan
```

---

### Exercise 2

Add:

```python
__len__
```

to your `Book` class so that:

```python
len(book)
```

returns the number of pages.

---

### Exercise 3

Predict the output:

```python
class Product:

    def __init__(self, name):
        self.name = name

    def __str__(self):
        return f"Product: {self.name}"

p = Product("Laptop")
print(p)
```

---

## Level 2 — Intermediate

### Exercise 4

Create a class:

```python
Money
```

It should store:

```text
amount
```

Add:

```python
__add__
```

so that:

```python
total = Money(100) + Money(50)
print(total.amount)
```

prints:

```text
150
```

---

### Exercise 5

Create a class:

```python
Student
```

It should store:

```text
name
total_marks
```

Add:

```python
__lt__
```

so students can be sorted by `total_marks`.

Create three students and sort them.

---

### Exercise 6

Create a class:

```python
Student
```

It should store:

```text
name
marks
```

Add:

```python
__eq__
```

so two students are equal if both `name` and `marks` are equal.

Test with two objects having the same data.

---

## Level 3 — Challenge

### Exercise 7

Create a class:

```python
Playlist
```

It should store:

```text
songs
```

where `songs` is a list.

Add:

```python
__len__
__getitem__
__iter__
__repr__
```

So that this works:

```python
playlist = Playlist(["Song A", "Song B", "Song C"])

print(len(playlist))
print(playlist[0])

for song in playlist:
    print(song)

print(playlist)
```

Expected behavior:

```text
3
Song A
Song A
Song B
Song C
Playlist(songs=['Song A', 'Song B', 'Song C'])
```

---

### Exercise 8

Create a class:

```python
Vector
```

It should store:

```text
x
y
```

Add:

```python
__add__
__repr__
```

so that:

```python
v1 = Vector(2, 3)
v2 = Vector(5, 7)

v3 = v1 + v2

print(v3)
```

prints:

```text
Vector(7, 10)
```

---

# 40. Interview Questions

---

## Question 1

What are dunder methods?

Expected answer:

> Dunder methods are special methods in Python that start and end with double underscores, such as `__init__`, `__str__`, and `__len__`. Python calls them automatically to support built-in syntax and operations.

---

## Question 2

Why are they called magic methods?

Expected answer:

> Because they allow objects to work with Python syntax like `print()`, `len()`, `+`, `==`, and indexing without calling the methods directly.

---

## Question 3

What is the difference between `__str__` and `__repr__`?

Expected answer:

> `__str__` is meant to be readable for users. `__repr__` is meant to be unambiguous and useful for developers.

---

## Question 4

What does `len(obj)` call internally?

Expected answer:

> It calls `obj.__len__()`.

---

## Question 5

What does `obj1 == obj2` call internally?

Expected answer:

> It usually calls `obj1.__eq__(obj2)`.

---

## Question 6

Why might two objects with the same data compare as not equal by default?

Expected answer:

> By default, Python compares object identity. Two different objects in memory are not considered equal unless `__eq__` is defined to compare their data.

---

## Question 7

What is `__getitem__` used for?

Expected answer:

> It allows an object to support indexing, such as `obj[0]`.

---

## Question 8

What is `__iter__` used for?

Expected answer:

> It allows an object to be iterated over, such as in a `for` loop.

---

# End of Part 31

You now understand:

```text
dunder methods
__init__
__str__
__repr__
__len__
__eq__
__lt__
__add__
__getitem__
__iter__
how Python uses them automatically
when to define them
common mistakes
```



PART 32 — OPERATOR OVERLOADING

---

## 1. Concept

**Operator overloading** means:

> Giving custom behavior to Python operators like `+`, `-`, `*`, `==`, `<`, `>` for your own objects.

In simple English:

> Operator overloading lets your objects use normal operators in a way that makes sense for your class.

Example:

```python
p1 + p2
```

For numbers, `+` means addition.

For strings, `+` means joining.

For lists, `+` means combining.

For your own objects, `+` can mean whatever you define.

---

# 2. Why Operator Overloading Exists

Python operators are designed to work naturally with objects.

Without operator overloading, adding two custom objects would look awkward.

Example without overloading:

```python
p3 = p1.add(p2)
```

With operator overloading:

```python
p3 = p1 + p2
```

The second version is cleaner and more natural.

---

# 3. Real-World Analogy

Think about the plus symbol:

```text
+
```

It can mean different things in different situations.

```text
2 + 3           -> mathematical addition
"Hi" + "Ali"    -> joining text
[1] + [2]       -> combining lists
```

The symbol is the same.

The behavior depends on the objects using it.

Operator overloading lets your objects join this system.

---

# 4. Another Real-World Analogy

Imagine a universal remote button:

```text
Power button
```

When pressed:

```text
TV turns on
AC turns on
Sound system turns on
```

The button is the same.

The response depends on the device.

Python operators work similarly.

```text
+ is the button.
Each class decides what happens.
```

---

# 5. How Python Translates Operators

Python operators are shortcuts for special method calls.

For example:

```python
a + b
```

is translated by Python into something like:

```python
a.__add__(b)
```

Similarly:

```python
a - b
```

becomes:

```python
a.__sub__(b)
```

And:

```python
a * b
```

becomes:

```python
a.__mul__(b)
```

---

# 6. Common Operator to Dunder Method Table

| Operator | Dunder Method |
|---|---|
| `+` | `__add__` |
| `-` | `__sub__` |
| `*` | `__mul__` |
| `/` | `__truediv__` |
| `//` | `__floordiv__` |
| `%` | `__mod__` |
| `**` | `__pow__` |
| `==` | `__eq__` |
| `!=` | `__ne__` |
| `<` | `__lt__` |
| `<=` | `__le__` |
| `>` | `__gt__` |
| `>=` | `__ge__` |

You do not need to memorize all of them now.

Start with the most common ones.

---

# 7. Smallest Example: Point Class

```python
class Point:

    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)

    def __repr__(self):
        return f"Point({self.x}, {self.y})"
```

Usage:

```python
p1 = Point(2, 3)
p2 = Point(5, 7)

p3 = p1 + p2

print(p3)
```

Output:

```text
Point(7, 10)
```

---

# 8. Line-by-Line Explanation

## Class Definition

```python
class Point:
```

Creates a class called `Point`.

---

## Constructor

```python
    def __init__(self, x, y):
        self.x = x
        self.y = y
```

Stores the coordinates.

---

## Operator Overloading Method

```python
    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)
```

This tells Python:

> If someone uses `+` between two Point objects, run this method.

---

## Representation

```python
    def __repr__(self):
        return f"Point({self.x}, {self.y})"
```

This makes the object print nicely.

---

## Object Creation

```python
p1 = Point(2, 3)
p2 = Point(5, 7)
```

Creates two points:

```text
p1 = Point(2, 3)
p2 = Point(5, 7)
```

---

## Addition

```python
p3 = p1 + p2
```

Python sees the `+` operator.

It calls:

```python
p1.__add__(p2)
```

Inside:

```python
self = p1
other = p2
```

Then:

```python
self.x + other.x = 2 + 5 = 7
self.y + other.y = 3 + 7 = 10
```

It returns:

```python
Point(7, 10)
```

So:

```python
p3 = Point(7, 10)
```

---

# 9. Execution Flow Diagram

```text
p1 + p2
   ↓
p1.__add__(p2)
   ↓
self.x + other.x
self.y + other.y
   ↓
Point(7, 10)
   ↓
p3 stores new Point object
```

---

# 10. What Happens If `__add__` Is Missing?

Example:

```python
class Point:

    def __init__(self, x, y):
        self.x = x
        self.y = y

p1 = Point(2, 3)
p2 = Point(5, 7)

p3 = p1 + p2
```

Error:

```text
TypeError: unsupported operand type(s) for +: 'Point' and 'Point'
```

Why?

Because Python does not know how to add two `Point` objects.

You must define:

```python
__add__
```

---

# 11. Returning a New Object

Usually, operator methods should return a new object.

Example:

```python
def __add__(self, other):
    return Point(self.x + other.x, self.y + other.y)
```

This creates a new `Point`.

It does not change `p1` or `p2`.

This is similar to how numbers work:

```python
a = 5
b = 3
c = a + b
```

`a` and `b` are not changed.

`c` gets the result.

---

# 12. Mutating Instead of Returning

You could modify the object instead:

```python
def __add__(self, other):
    self.x = self.x + other.x
    self.y = self.y + other.y
    return self
```

But this is usually not expected for `+`.

Users expect:

```python
p3 = p1 + p2
```

to create a result, not secretly change `p1`.

Best practice:

```text
For normal +, return a new object.
```

---

# 13. Operator Overloading with Subtraction

Example:

```python
class Point:

    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __sub__(self, other):
        return Point(self.x - other.x, self.y - other.y)

    def __repr__(self):
        return f"Point({self.x}, {self.y})"
```

Usage:

```python
p1 = Point(10, 20)
p2 = Point(3, 5)

print(p1 - p2)
```

Output:

```text
Point(7, 15)
```

Explanation:

```text
p1 - p2
   ↓
p1.__sub__(p2)
   ↓
10 - 3 = 7
20 - 5 = 15
   ↓
Point(7, 15)
```

---

# 14. Operator Overloading with Multiplication

Example:

```python
class Point:

    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __mul__(self, factor):
        return Point(self.x * factor, self.y * factor)

    def __repr__(self):
        return f"Point({self.x}, {self.y})"
```

Usage:

```python
p = Point(2, 3)

print(p * 4)
```

Output:

```text
Point(8, 12)
```

Here:

```text
p * 4
```

means:

```text
multiply both coordinates by 4
```

---

# 15. Important Idea: The Right Side Does Not Have to Be the Same Class

In:

```python
p * 4
```

the left side is a `Point`.

The right side is an `int`.

Your dunder method can decide what to do with different types.

Example:

```python
def __mul__(self, factor):
    return Point(self.x * factor, self.y * factor)
```

This supports:

```python
Point * number
```

---

# 16. Practical Example: Money

Operator overloading is very useful for business logic.

```python
class Money:

    def __init__(self, amount, currency="USD"):
        self.amount = amount
        self.currency = currency

    def __add__(self, other):
        if self.currency != other.currency:
            raise ValueError("Cannot add different currencies")

        return Money(self.amount + other.amount, self.currency)

    def __repr__(self):
        return f"Money({self.amount} {self.currency})"
```

Usage:

```python
m1 = Money(100)
m2 = Money(50)

total = m1 + m2

print(total)
```

Output:

```text
Money(150 USD)
```

---

# 17. Why This Is Useful

Now your code reads naturally:

```python
total = price + tax
```

Instead of:

```python
total = price.add(tax)
```

This makes your classes easier to use.

---

# 18. Comparison Operators Are Also Operator Overloading

You learned these in Part 31, but they belong here too.

Example:

```python
class Student:

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def __eq__(self, other):
        if not isinstance(other, Student):
            return NotImplemented

        return self.marks == other.marks

    def __lt__(self, other):
        return self.marks < other.marks
```

Usage:

```python
s1 = Student("Ali", 80)
s2 = Student("Sara", 90)

print(s1 == s2)
print(s1 < s2)
```

Output:

```text
False
True
```

Python translates:

```text
s1 == s2   ->   s1.__eq__(s2)
s1 < s2    ->   s1.__lt__(s2)
```

---

# 19. Sorting with Overloaded Operators

```python
students = [
    Student("Ali", 80),
    Student("Sara", 90),
    Student("Kamraan", 70)
]

sorted_students = sorted(students, key=lambda student: student.marks)

for student in sorted_students:
    print(student.name, student.marks)
```

Output:

```text
Kamraan 70
Ali 80
Sara 90
```

If you define comparison methods, Python can sometimes sort objects directly:

```python
sorted(students)
```

But for beginners, using `key=` is often clearer.

Still, operator overloading gives you the foundation.

---

# 20. Handling Invalid Types with `NotImplemented`

Suppose someone writes:

```python
p = Point(2, 3)
result = p + "hello"
```

What should happen?

A good `__add__` should check the type.

Example:

```python
class Point:

    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        if not isinstance(other, Point):
            return NotImplemented

        return Point(self.x + other.x, self.y + other.y)

    def __repr__(self):
        return f"Point({self.x}, {self.y})"
```

Usage:

```python
p = Point(2, 3)

print(p + Point(4, 5))
```

Output:

```text
Point(6, 8)
```

But:

```python
p + "hello"
```

Error:

```text
TypeError: unsupported operand type(s) for +: 'Point' and 'str'
```

This is good.

It tells the user the operation does not make sense.

---

# 21. Why Return `NotImplemented` Instead of Raising Error Yourself?

Returning:

```python
NotImplemented
```

is a special Python signal.

It means:

> I do not know how to handle this operation with this type.

Python may then try other approaches.

For example, it may ask the right-side object if it knows how to handle the operation.

This makes your code more flexible.

---

# 22. In-Place Operators

You may use:

```python
p += Point(1, 1)
```

Python first looks for:

```python
__iadd__
```

which means:

```text
in-place add
```

If `__iadd__` is not defined, Python usually falls back to:

```python
__add__
```

and then assigns the result back.

Example:

```python
p = Point(1, 2)
p = p + Point(3, 4)
```

If you want to support:

```python
p += Point(3, 4)
```

you can define:

```python
def __iadd__(self, other):
    self.x += other.x
    self.y += other.y
    return self
```

For beginners, defining `__add__` is usually enough.

---

# 23. Full Point Example

```python
class Point:

    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        if not isinstance(other, Point):
            return NotImplemented

        return Point(self.x + other.x, self.y + other.y)

    def __sub__(self, other):
        if not isinstance(other, Point):
            return NotImplemented

        return Point(self.x - other.x, self.y - other.y)

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented

        return self.x == other.x and self.y == other.y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"
```

Usage:

```python
p1 = Point(2, 3)
p2 = Point(5, 7)
p3 = Point(2, 3)

print(p1 + p2)
print(p2 - p1)
print(p1 == p3)
print(p1 == p2)
```

Output:

```text
Point(7, 10)
Point(3, 4)
True
False
```

---

# 24. Operator Overloading Should Make Sense

Do not overload operators just because you can.

Good:

```python
Point + Point
Money + Money
Vector * number
Fraction + Fraction
```

Bad:

```python
Student + Student
Employee - Manager
Database * File
```

Ask:

```text
Would a normal developer understand what this operator means?
```

If not, use a normal method instead.

Example:

```python
student.merge(student2)
```

may be clearer than:

```python
student + student2
```

---

# 25. Operator Overloading vs Normal Methods

Sometimes a normal method is better.

Instead of:

```python
account1 + account2
```

This may be clearer:

```python
account1.transfer_from(account2, amount)
```

Operators are best when the action is obvious.

Use methods when the action needs explanation.

---

# 26. Common Beginner Mistake 1

## Mistake

Forgetting to return a value.

Incorrect:

```python
def __add__(self, other):
    print(self.x + other.x)
```

Then:

```python
p3 = p1 + p2
print(p3)
```

Output:

```text
None
```

Correct:

```python
def __add__(self, other):
    return Point(self.x + other.x, self.y + other.y)
```

---

# 27. Common Beginner Mistake 2

## Mistake

Returning the wrong type.

Example:

```python
def __add__(self, other):
    return self.x + other.x
```

If `Point + Point` returns only a number, it may confuse users.

Usually:

```python
Point + Point -> Point
```

Better:

```python
return Point(self.x + other.x, self.y + other.y)
```

---

# 28. Common Beginner Mistake 3

## Mistake

Mutating objects unexpectedly.

Unexpected:

```python
def __add__(self, other):
    self.x += other.x
    self.y += other.y
    return self
```

This changes `p1`.

Better:

```python
return Point(self.x + other.x, self.y + other.y)
```

This leaves `p1` and `p2` unchanged.

---

# 29. Common Beginner Mistake 4

## Mistake

Not checking types.

Risky:

```python
def __add__(self, other):
    return Point(self.x + other.x, self.y + other.y)
```

If someone writes:

```python
p + 10
```

or:

```python
p + "hello"
```

you may get confusing errors.

Safer:

```python
if not isinstance(other, Point):
    return NotImplemented
```

---

# 30. Common Beginner Mistake 5

## Mistake

Overloading too many operators.

Do not add:

```python
__add__
__sub__
__mul__
__truediv__
__mod__
__pow__
```

unless they truly make sense.

Keep your class simple and predictable.

---

# 31. Real-World Usage

Operator overloading is common in professional Python.

## Geometry

```python
point1 + point2
vector - vector
```

## Game development

```python
position + movement
health - damage
```

## Finance

```python
money + money
price * quantity
```

## Data science libraries

Libraries like NumPy heavily use operator overloading:

```python
array1 + array2
```

This adds millions of numbers element by element.

---

# 32. Mental Model

```text
Operator
   ↓
Python sees symbol
   ↓
Python calls matching dunder method
   ↓
Your class decides what happens
```

Examples:

```text
a + b    ->    a.__add__(b)
a - b    ->    a.__sub__(b)
a == b   ->    a.__eq__(b)
a < b    ->    a.__lt__(b)
```

---

# 33. Practice

Attempt these before moving forward.

---

## Level 1 — Beginner

### Exercise 1

Create a class:

```python
Point
```

with:

```text
x
y
```

Add:

```python
__add__
```

so that:

```python
Point(1, 2) + Point(3, 4)
```

returns:

```text
Point(4, 6)
```

---

### Exercise 2

Add:

```python
__sub__
```

to your `Point` class so that:

```python
Point(10, 10) - Point(2, 3)
```

returns:

```text
Point(8, 7)
```

---

### Exercise 3

Predict the output:

```python
class NumberBox:

    def __init__(self, value):
        self.value = value

    def __add__(self, other):
        return NumberBox(self.value + other.value)

    def __repr__(self):
        return f"NumberBox({self.value})"

a = NumberBox(10)
b = NumberBox(20)

print(a + b)
```

---

## Level 2 — Intermediate

### Exercise 4

Create a class:

```python
Money
```

with:

```text
amount
currency
```

Add:

```python
__add__
```

Rules:

```text
If currencies match, add amounts.
If currencies do not match, raise ValueError.
```

Test with same and different currencies.

---

### Exercise 5

Create a class:

```python
Vector
```

with:

```text
x
y
```

Add:

```python
__mul__
```

so this works:

```python
v = Vector(2, 3)
print(v * 5)
```

Expected:

```text
Vector(10, 15)
```

---

### Exercise 6

Create a class:

```python
Temperature
```

Store temperature in Celsius.

Add:

```python
__eq__
```

so two temperatures are equal if their Celsius values are equal.

Test it.

---

## Level 3 — Challenge

### Exercise 7

Create a class:

```python
Fraction
```

with:

```text
numerator
denominator
```

Add:

```python
__add__
```

so that:

```python
Fraction(1, 2) + Fraction(1, 4)
```

returns a fraction representing:

```text
3/4
```

You do not need to simplify it unless you want extra challenge.

---

### Exercise 8

Create a class:

```python
ShoppingCart
```

with:

```text
items
```

`items` should be a list.

Add:

```python
__add__
```

so that adding two carts returns a new cart containing all items from both carts.

Do not modify the original carts.

---

# 34. Interview Questions

---

## Question 1

What is operator overloading?

Expected answer:

> Operator overloading allows custom classes to define how operators like `+`, `-`, `==`, and `<` behave with their objects.

---

## Question 2

What method does Python call for `a + b`?

Expected answer:

> Python usually calls `a.__add__(b)`.

---

## Question 3

What happens when you write `p1 + p2`?

Expected answer:

> Python calls the `__add__` method of `p1`, passing `p2` as the argument. The method returns the result of the addition.

---

## Question 4

Why would you define `__add__` in a class?

Expected answer:

> To allow objects of that class to be added using the `+` operator in a meaningful way.

---

## Question 5

What should `__add__` usually return?

Expected answer:

> Usually a new object representing the result, without modifying the original objects.

---

## Question 6

What is `NotImplemented` used for in operator methods?

Expected answer:

> It tells Python that the operation is not supported for the given type, allowing Python to try other possibilities or raise an appropriate error.

---

## Question 7

Should every class overload operators?

Expected answer:

> No. Operators should only be overloaded when the operation is natural and clear, such as adding numbers, vectors, points, or money.

---

## Question 8

What is the difference between `__add__` and `__iadd__`?

Expected answer:

> `__add__` supports the normal `+` operator and usually returns a new object. `__iadd__` supports the in-place `+=` operator and may modify the object.

---

# End of Part 32

You now understand:

```text
operator overloading
how Python translates operators into dunder methods
__add__
__sub__
__mul__
__eq__
__lt__
NotImplemented
best practices
common mistakes
```

