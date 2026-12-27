---
lesson_id: AIML-ENGINEER-CH01-L02
title: "Python Fundamentals"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 23
order: 2
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-2-python-fundamentals"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Python Fundamentals

### Learning Objectives

By the end of this chapter you will be able to:

- Understand variables and how Python manages memory

- Work confidently with all core Python data types

- Perform type conversion and type checking

- Use all categories of Python operators

- Format output professionally using f-strings

- Handle user input safely

- Solve beginner-to-intermediate Python problems

### Introduction

Python fundamentals are the atoms of everything you will build. Every neural network, every RAG pipeline, every data cleaning script is ultimately built from variables, data types, and operators. Engineers who have a shaky foundation spend hours debugging trivial issues. Engineers who know this material cold move fast and think clearly.

This chapter goes deeper than most beginner resources. You will not just learn what these things are — you will understand how Python manages them in memory, why certain behaviors exist, and how professionals use them in real AI/ML code.

### Variables and the Python Memory Model

### What is a Variable?

A variable is a named reference to an object stored in memory. This is a crucial distinction from languages like C where a variable is a memory location. In Python, variables are labels that point to objects.

age = 25

What actually happens:

- Python creates an integer object 25 somewhere in memory

- Python creates a name age in the current namespace

- age is bound to (points to) that object

### The Python Memory Model

x = 42
y = x       # y points to the SAME object as x
z = 42      # z also points to the same object (Python caches small ints)

print(id(x)) # id() returns the memory address of the object
print(id(y)) # Same as x
print(id(z)) # Same as x (Python interns small integers -5 to 256)
 # Demonstrating that variables are references
a = [1, 2, 3]
b = a           # b points to the SAME list object

b.append(4)
print(a)        # [1, 2, 3, 4] — a is affected!
print(b)        # [1, 2, 3, 4]

# This surprises beginners but makes perfect sense once you understand
# that a and b are both labels pointing to the same list in memory

This behavior — called aliasing — is one of the most common sources of bugs in AI/ML code, especially when manipulating DataFrames and arrays.

### Variable Naming Rules

# VALID variable names
learning_rate = 0.001       # snake_case (Python standard)
max_epochs = 100
model_v2 = None
_private_var = "internal"
CONSTANT_VALUE = 3.14       # ALL_CAPS for constants (convention)

# INVALID variable names
2nd_model = None    # Cannot start with a digit
my-model = None     # Hyphens not allowed
class = "NLP"       # 'class' is a reserved keyword

# Check reserved keywords
import keyword
print(keyword.kwlist)

### Multiple Assignment

```py
# Assign multiple variables in one line
x, y, z = 1, 2, 3

# Swap variables (Python does this elegantly)
x, y = y, x
print(x, y)   # 2, 1

# Assign same value to multiple variables
a = b = c = 0

# Augmented assignment
count = 0
count += 1      # count = count + 1
count -= 1
count *= 2
count /= 2
count **= 2     # exponentiation
count //= 3     # floor division
count %= 3      # modulo
```

### Data Types

Python is dynamically typed — you do not declare the type of a variable. Python infers it from the value assigned. However, Python is also strongly typed — it will not silently convert between incompatible types.

x = 10
x = "hello"    # Perfectly valid — x now points to a string
x = [1, 2, 3]    # Now x points to a list

### The Core Built-in Types

# Integer
age = 28
year = 2026
big_number = 1_000_000    # Underscores for readability (Python 3.6+)
negative = -42
binary = 0b1010           # Binary literal = 10
hexadecimal = 0xFF        # Hex literal = 255
octal = 0o17              # Octal literal = 15

print(type(age))          # <class 'int'>

# Float
pi = 3.14159
learning_rate = 0.001
scientific = 1.5e-4       # 0.00015 (scientific notation)
negative_exp = 2.5E10     # 25000000000.0

print(type(pi))           # <class 'float'>

# String
name = "GPT-4o"
framework = 'LangChain'
multiline = """
This is a
multi-line string
"""
raw_string = r"C:\Users\name\file"   # Raw string — backslashes are literal

print(type(name))         # <class 'str'>

# Boolean
is_trained = True
has_converged = False

print(type(is_trained))   # <class 'bool'>
print(isinstance(True, int))  # True — bool is a subclass of int!
print(True + True)            # 2 — this is valid Python

# NoneType
model = None              # Represents absence of value
result = None

print(type(model))        # <class 'NoneType'>
print(model is None)    # True — always use 'is' not '==' for None

### Integers: Unlimited Precision

# Python integers have unlimited precision — no overflow!
factorial_100 = 1
for i in range(1, 101):
    factorial_100 *= i

print(factorial_100)
# Prints all 158 digits — this would overflow in C, Java, or JavaScript

### Floats: Precision Pitfalls

# Float precision issues — critical for ML loss calculations
print(0.1 + 0.2)          # 0.30000000000000004
print(0.1 + 0.2 == 0.3)   # False!

# The right way to compare floats
import math
print(math.isclose(0.1 + 0.2, 0.3))   # True

# For financial/precise calculations use Decimal
from decimal import Decimal
print(Decimal('0.1') + Decimal('0.2')) # 0.3 exactly

### Strings: Deep Dive

Strings are immutable sequences of Unicode characters.

```py
text = "Machine Learning Engineer"

# Indexing — zero-based
print(text[0])      # M
print(text[-1])     # r (negative indexing from the end)

# Slicing — [start:stop:step]
print(text[0:7])    # Machine
print(text[8:])     # Learning Engineer
print(text[:7])     # Machine
print(text[::2])    # Mcieerig nier (every 2nd character)
print(text[::-1])   # reenignE gninraeL enihcaM (reversed)

# String methods
print(text.upper())           # MACHINE LEARNING ENGINEER
print(text.lower())           # machine learning engineer
print(text.split())           # ['Machine', 'Learning', 'Engineer']
print(text.replace("Learning", "Deep Learning"))
print(text.strip())           # removes leading/trailing whitespace
print(text.startswith("Mac")) # True
print(text.endswith("eer"))   # True
print(text.count("e"))        # counts occurrences
print(text.find("Learning"))  # returns starting index
print(",".join(["a", "b", "c"]))  # "a,b,c"

# String formatting approaches
name = "Claude"
score = 98.567

# f-string (recommended — Python 3.6+)
print(f"Model: {name}, Accuracy: {score:.2f}%")

# format() method
print("Model: {}, Accuracy: {:.2f}%".format(name, score))

# % formatting (old style — avoid in new code)
print("Model: %s, Accuracy: %.2f%%" % (name, score))
```

### String Immutability in Practice

text = "hello"
# text[0] = "H"  # This raises TypeError: 'str' object does not support item assignment

# To modify a string, create a new one
text = "H" + text[1:]
print(text)  # Hello

# In AI/ML this matters because heavy string operations
# inside loops create many temporary objects — use list + join instead

# Slow (creates new string each iteration)
result = ""
for word in ["large", "language", "model"]:
    result += word + " "

# Fast (recommended pattern)
result = " ".join(["large", "language", "model"])

### Boolean Logic

```py
# Truthy and Falsy values — critical for writing clean conditions
# Falsy values in Python:
falsy_values = [False, 0, 0.0, "", [], {}, set(), None, 0j]

for val in falsy_values:
    if not val:
        print(f"{repr(val)} is falsy")

# Truthy: everything else
if "non-empty string":
    print("This runs")

if [1, 2, 3]:
    print("Non-empty list is truthy")

# Practical use in ML code
model_results = []

# Pythonic check
if not model_results:
    print("No results yet — model has not been evaluated")

# Short-circuit evaluation
x = None
value = x or "default_value"   # Returns "default_value" because x is falsy
print(value)

threshold = 0.5
score = 0.87
label = "positive" if score > threshold else "negative"  # Ternary expression
```

### Type Conversion

### Implicit vs Explicit Conversion

```py
# Implicit conversion (Python does it automatically when safe)
result = 10 + 3.5       # int + float → float (42 → 13.5)
print(type(result))     # <class 'float'>

result = True + 5       # bool + int → int
print(result)           # 6

# Explicit conversion (you control it)
# int()
print(int(3.9))         # 3 — truncates, does NOT round
print(int("42"))        # 42
print(int(True))        # 1
print(int("0xFF", 16))  # 255 — parse hex string

# float()
print(float("3.14"))    # 3.14
print(float(42))        # 42.0
print(float("inf"))     # inf

# str()
print(str(42))          # "42"
print(str(3.14))        # "3.14"
print(str(True))        # "True"

# bool()
print(bool(0))          # False
print(bool(1))          # True
print(bool(""))         # False
print(bool("hello"))    # True
print(bool([]))         # False
print(bool([0]))        # True — list with one element

# list(), tuple(), set()
print(list("hello"))    # ['h', 'e', 'l', 'l', 'o']
print(tuple([1,2,3]))   # (1, 2, 3)
print(set([1,1,2,3]))   # {1, 2, 3} — removes duplicates
```

### Safe Type Conversion

```py
def safe_int_convert(value, default=0):
    """
    Safely convert a value to int.
    Used when processing user input or dirty data.
    """
    try:
        return int(value)
    except (ValueError, TypeError):
        return default

# Real-world usage: parsing a dataset with missing/corrupt values
raw_ages = ["25", "30", "not_available", None, "42.5", "28"]

cleaned_ages = [safe_int_convert(age, default=-1) for age in raw_ages]
print(cleaned_ages)  # [25, 30, -1, -1, 42, 28]
```

### Type Checking

```py
x = 42
text = "hello"
items = [1, 2, 3]

# type() — exact type check
print(type(x))              # <class 'int'>
print(type(x) == int)       # True
print(type(x) == float)     # False

# isinstance() — preferred in professional code
# Checks if object is an instance of a class OR its subclasses
print(isinstance(x, int))          # True
print(isinstance(True, int))       # True (bool subclasses int)
print(isinstance(x, (int, float))) # True — check against multiple types

# Why isinstance() over type()
class Animal:
    pass

class Dog(Animal):
    pass

dog = Dog()
print(type(dog) == Animal)          # False
print(isinstance(dog, Animal))      # True — Dog IS an Animal

# In ML code this matters when functions need to accept multiple types
def process_input(data):
    if isinstance(data, str):
        return data.split()
    elif isinstance(data, list):
        return data
    elif isinstance(data, (int, float)):
        return [data]
    else:
        raise TypeError(f"Unsupported type: {type(data)}")
```

### Operators

### Arithmetic Operators

```py
a, b = 17, 5

print(a + b)    # 22  — addition
print(a - b)    # 12  — subtraction
print(a * b)    # 85  — multiplication
print(a / b)    # 3.4 — true division (always returns float)
print(a // b)   # 3   — floor division (rounds down)
print(a % b)    # 2   — modulo (remainder)
print(a ** b)   # 1419857 — exponentiation

# Important: / always returns float in Python 3
print(10 / 2)   # 5.0 not 5

# Floor division with negatives (surprises many people)
print(-17 // 5)  # -4 (rounds toward negative infinity, not toward zero)
print(-17 % 5)   # 3  (result has same sign as divisor)

# Practical AI/ML use of modulo
# Check if epoch is a logging checkpoint
for epoch in range(1, 101):
    if epoch % 10 == 0:
        print(f"Epoch {epoch}: logging metrics...")
```

### Comparison Operators

x, y = 10, 20

print(x == y)   # False — equality
print(x != y)   # True  — inequality
print(x < y)    # True  — less than
print(x > y)    # False — greater than
print(x <= y)   # True  — less than or equal
print(x >= y)   # False — greater than or equal

# Chained comparisons (unique to Python)
score = 0.87
print(0.5 < score < 1.0)   # True — very readable!
print(0 <= score <= 1)     # True

# Identity operators
a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)    # True  — same content
print(a is b)    # False — different objects in memory
print(a is c)    # True  — same object

# Membership operators
model_types = ["classification", "regression", "clustering"]
print("regression" in model_types)      # True
print("reinforcement" not in model_types) # True

### Logical Operators

```py
# and, or, not
accuracy = 0.95
loss = 0.05
epochs_run = 50

# and — both must be True
if accuracy > 0.90 and loss < 0.10:
    print("Model is performing well")

# or — at least one must be True
if accuracy > 0.95 or loss < 0.01:
    print("Excellent performance")

# not — inverts the boolean
is_overfitting = False
if not is_overfitting:
    print("Model is generalizing well")

# Short-circuit evaluation
# 'and' stops at first False
# 'or' stops at first True
def expensive_check():
    print("Expensive check running...")
    return True

x = None
# The expensive_check() never runs because x is None (falsy)
result = x and expensive_check()
print(result)   # None

# Practical use: default values
config = {}
timeout = config.get("timeout") or 30   # Use 30 if not in config
```

### Bitwise Operators

# Less common in high-level ML code but appear in systems/optimization
a = 0b1010   # 10
b = 0b1100   # 12

print(a & b)   # 0b1000 = 8  — AND
print(a | b)   # 0b1110 = 14 — OR
print(a ^ b)   # 0b0110 = 6  — XOR
print(~a)      # -11          — NOT (inverts all bits)
print(a << 1)  # 0b10100 = 20 — left shift (multiply by 2)
print(a >> 1)  # 0b0101 = 5  — right shift (divide by 2)

# Real use in ML: flags and masks
# Setting model configuration flags
READ_DATA   = 1 << 0   # 0001
PREPROCESS  = 1 << 1   # 0010
TRAIN       = 1 << 2   # 0100
EVALUATE    = 1 << 3   # 1000

pipeline_flags = READ_DATA | TRAIN | EVALUATE   # 1101

if pipeline_flags & TRAIN:
    print("Training step is enabled")

### User Input and Output Formatting

### Input Handling

# Basic input — always returns string
name = input("Enter your name: ")
age_str = input("Enter your age: ")
age = int(age_str)   # Must convert manually

# Safe input with validation
def get_positive_float(prompt):
    """Get a positive float from user with validation"""
    while True:
        try:
            value = float(input(prompt))
            if value > 0:
                return value
            else:
                print("Please enter a positive number.")
        except ValueError:
            print("Invalid input. Please enter a number.")

learning_rate = get_positive_float("Enter learning rate: ")

### Output Formatting

```py
# f-strings — the professional standard
name = "ResNet-50"
accuracy = 0.9542
params = 25_557_032
training_time = 3.756

# Basic
print(f"Model: {name}")

# Number formatting
print(f"Accuracy: {accuracy:.2%}")          # 95.42%
print(f"Accuracy: {accuracy:.4f}")          # 0.9542
print(f"Parameters: {params:,}")            # 25,557,032
print(f"Parameters: {params:_}")            # 25_557_032
print(f"Training time: {training_time:.1f}s") # 3.8s

# Width and alignment
print(f"{'Metric':<15} {'Value':>10}")
print(f"{'Accuracy':<15} {accuracy:>10.4f}")
print(f"{'Parameters':<15} {params:>10,}")

# Output:
# Metric               Value
# Accuracy            0.9542
# Parameters      25,557,032

# Padding with zeros
epoch = 7
print(f"Epoch {epoch:03d}/100")   # Epoch 007/100

# Conditional expressions in f-strings
status = "converged" if loss < 0.01 else "training"
print(f"Model status: {status}")

# Calling methods inside f-strings
model_name = "  bert-base-uncased  "
print(f"Model: {model_name.strip().upper()}")  # BERT-BASE-UNCASED

# Multi-line f-strings
report = f"""
=== Training Report ===
Model:     {name}
Accuracy:  {accuracy:.2%}
Params:    {params:,}
Time:      {training_time:.2f}s
=======================
"""
print(report)
```

### Real-World Applications in AI/ML

### Type Handling in Data Pipelines

```py
import datetime

# Realistic messy data from a CSV
raw_records = [
    {"age": "25", "salary": "75000.50", "active": "True", "joined": "2023-01-15"},
    {"age": "N/A", "salary": "82000",   "active": "False","joined": "2022-06-30"},
    {"age": "31", "salary": None,       "active": "1",    "joined": "2024-03-01"},
]

def clean_record(record):
    """Clean and type-convert a raw data record"""
    return {
        "age": int(record["age"]) if record["age"] not in ("N/A", None) else None,
        "salary": float(record["salary"]) if record["salary"] is not None else 0.0,
        "active": record["active"] in ("True", "1", "true", "yes", True),
        "joined": datetime.date.fromisoformat(record["joined"])
    }

cleaned = [clean_record(r) for r in raw_records]
for record in cleaned:
    print(record)
```

### Common Mistakes

Confusing = with ==

x = 10      # Assignment
x == 10     # Comparison (returns True/False)
if x = 10:  # SyntaxError — cannot assign inside if

Mutable default arguments

# WRONG — the list is created once and shared across all calls
def append_to(element, target=[]):
    target.append(element)
    return target

print(append_to(1))   # [1]
print(append_to(2))   # [1, 2] — not [2]!

# CORRECT
def append_to(element, target=None):
    if target is None:
        target = []
    target.append(element)
    return target

Integer division surprises

```py
total = 7
count = 2
average = total / count    # 3.5 in Python 3
average = total // count   # 3 (floor division)
```

Comparing floats with ==

# WRONG
if 0.1 + 0.2 == 0.3:  # False due to floating point

# CORRECT
import math
if math.isclose(0.1 + 0.2, 0.3):  # True

### Interview Questions

### Beginner Level

What is the difference between is and == in Python?

== compares the values of two objects. is compares their identity — whether they are the exact same object in memory (same id()). Use == for value comparison. Use is only for comparing to None, True, or False singletons.

What are truthy and falsy values in Python?

```py
Falsy values are: False, 0, 0.0, "" (empty string), [] (empty list), {} (empty dict), set() (empty set), None, and 0j (zero complex). Everything else is truthy. This matters when writing conditions without explicit comparisons: if my_list: is cleaner than if len(my_list) > 0:.
```

```py
What is the difference between / and // in Python?
```

```py
/ is true division and always returns a float (7/2 = 3.5). // is floor division and returns the floor of the result as an integer when both operands are integers (7//2 = 3).
```

### Intermediate Level

Why is 0.1 + 0.2 != 0.3 in Python?

Floating point numbers are stored in binary (IEEE 754 standard). 0.1 and 0.2 cannot be represented exactly in binary, so small rounding errors accumulate. The result of 0.1 + 0.2 is 0.30000000000000004. Always use math.isclose() for float comparisons.

What is the difference between mutable and immutable types? Give examples.

Immutable types cannot be changed after creation: int, float, str, tuple, frozenset, bool. Mutable types can be modified in place: list, dict, set. This matters because immutable objects can be used as dictionary keys and are safe to share across functions, while mutable objects passed to functions can be modified by those functions (aliasing).

Explain Python's memory model for integers from -5 to 256.

CPython pre-allocates (interns) integer objects from -5 to 256 at startup. Any time your code creates an integer in this range, Python returns the same cached object rather than creating a new one. This is why id(256) == id(256) is True but id(257) == id(257) may be False. This is a CPython implementation detail and should not be relied upon in production code.

### Advanced Level

What is the difference between id(), hash(), and ==?

id() returns the memory address of the object (unique identity). hash() returns an integer computed from the object's value (used in dict keys and sets). == uses __eq__() to compare values. Two objects can have the same hash() and satisfy == without having the same id(). Objects that compare equal must have equal hashes. Mutable objects like lists are unhashable because their hash would change when their content changes.

### Practical Exercises

Exercise 1: Without running the code, predict the output:

```py
x = 5
y = 2
print(x / y, x // y, x % y, x ** y)
```

Exercise 2: Write a function that takes a temperature in Celsius and returns it in Fahrenheit, formatted to 2 decimal places using an f-string.

Exercise 3: Given the string " Hello, World! ", write code to: strip whitespace, convert to uppercase, replace the comma with an exclamation mark, and print the word count.

Exercise 4: Write a safe type conversion function that converts any input to a float, returning 0.0 for invalid inputs. Test it with: "3.14", "abc", None, 42, True.

Exercise 5: Create a mini ML training log: simulate 10 epochs where loss decreases by 15% each epoch starting from 2.5. Print each epoch with the epoch number padded to 3 digits and the loss formatted to 6 decimal places.

### Mini Project: Data Type Inspector for ML Datasets

```py
# data_type_inspector.py
# Inspects a raw dataset record and produces a type analysis report

def inspect_record(record: dict) -> None:
    """
    Analyzes a dictionary record and reports:
    - Data type of each field
    - Whether the value is truthy/falsy
    - Suggested conversion for ML use
    """
    TYPE_SUGGESTIONS = {
        str: "Encode (Label/OneHot) or use NLP pipeline",
        int: "Ready for ML — consider scaling",
        float: "Ready for ML — consider normalization",
        bool: "Convert to int (0/1) for ML",
        type(None): "Missing value — needs imputation strategy",
        list: "Aggregate or extract features",
        dict: "Flatten or extract relevant keys"
    }

    print("\n" + "=" * 60)
    print(f"{'FIELD':<20} {'TYPE':<15} {'TRUTHY':<8} {'SUGGESTION'}")
    print("=" * 60)

    for field, value in record.items():
        field_type = type(value)
        type_name = field_type.__name__
        is_truthy = bool(value)
        suggestion = TYPE_SUGGESTIONS.get(field_type, "Unknown type")

        print(f"{field:<20} {type_name:<15} {str(is_truthy):<8} {suggestion}")

    print("=" * 60)

    # Summary statistics
    none_count = sum(1 for v in record.values() if v is None)
    total = len(record)
    missing_pct = (none_count / total) * 100

    print(f"\nTotal fields:   {total}")
    print(f"Missing values: {none_count} ({missing_pct:.1f}%)")

    numeric_types = (int, float, bool)
    numeric_count = sum(1 for v in record.values()
                       if isinstance(v, numeric_types) and v is not None)
    print(f"Numeric fields: {numeric_count}")
    print(f"Needs encoding: {total - numeric_count - none_count}")


# Sample usage with realistic ML dataset record
sample_record = {
    "customer_id": 10042,
    "age": 34,
    "income": 75000.50,
    "is_premium": True,
    "city": "Mumbai",
    "last_purchase": "2026-01-15",
    "purchase_count": 0,
    "rating": None,
    "tags": ["loyal", "frequent"],
    "preferences": {"category": "electronics", "budget": "medium"}
}

inspect_record(sample_record)
```

Expected Output:

============================================================
FIELD                TYPE            TRUTHY   SUGGESTION
============================================================
customer_id          int             True     Ready for ML — consider scaling
age                  int             True     Ready for ML — consider scaling
income               float           True     Ready for ML — consider normalization
is_premium           bool            True     Convert to int (0/1) for ML
city                 str             True     Encode (Label/OneHot) or use NLP pipeline
last_purchase        str             True     Encode (Label/OneHot) or use NLP pipeline
purchase_count       int             False    Ready for ML — consider scaling
rating               NoneType        False    Missing value — needs imputation strategy
tags                 list            True     Aggregate or extract features
preferences          dict            True     Flatten or extract relevant keys
============================================================

Total fields:   10
Missing values: 1 (10.0%)
Numeric fields: 4
Needs encoding: 5

### Chapter Summary

- Variables in Python are references to objects, not memory locations — this causes aliasing behavior with mutable types

- Core data types: int (unlimited precision), float (IEEE 754), str (immutable Unicode), bool (subclass of int), NoneType

- Python is dynamically typed (no declaration) but strongly typed (no silent coercion)

- Floats have precision issues — never compare with ==, use math.isclose()

- f-strings are the modern standard for string formatting with powerful format specifiers

- Falsy values: False, 0, 0.0, "", [], {}, set(), None — everything else is truthy

- is checks identity (same object), == checks value equality — never use is for value comparison

- Type conversion: int(), float(), str(), bool() — always validate when converting user/external input

### Cheat Sheet

```py
# Data Types
x = 42          # int
x = 3.14        # float
x = "text"      # str
x = True        # bool
x = None        # NoneType

# Type Checking
type(x)                     # exact type
isinstance(x, int)          # includes subclasses
isinstance(x, (int, float)) # multiple types

# Type Conversion
int("42")       # 42
float("3.14")   # 3.14
str(42)         # "42"
bool(0)         # False

# Operators
7 / 2   # 3.5   true division
7 // 2  # 3     floor division
7 % 2   # 1     modulo
2 ** 8  # 256   exponentiation

# f-strings
f"{value:.2f}"    # 2 decimal places
f"{value:.2%}"    # percentage
f"{value:,}"      # thousands separator
f"{value:>10}"    # right-align in 10 chars
f"{value:03d}"    # zero-pad to 3 digits

# Identity vs Equality
x is None     # correct way to check None
x == None     # works but not recommended
x is y        # same object in memory
x == y        # same value
```

### Revision Notes

- int in Python 3 has unlimited precision — no integer overflow

- float follows IEEE 754 — expect precision issues at ~15-16 significant digits

- bool is a subclass of int — True == 1 and False == 0

- Strings are immutable — modifying them creates a new string object

- None is a singleton — use is None not == None

- // floors toward negative infinity: -7 // 2 = -4 not -3

- Mutable default arguments are a classic Python bug — use None as default

- id() returns memory address, hash() returns hash value for dict/set use

### Further Reading

- Python Data Model: https://docs.python.org/3/reference/datamodel.html

- Float Arithmetic: https://docs.python.org/3/tutorial/floatingpoint.html

- PEP 498 — f-strings: https://peps.python.org/pep-0498/

- Real Python — Variables: https://realpython.com/python-variables/

### Assignment

Task: Build a Mini Type-Safe Configuration Parser for an ML training script.

Write a function parse_config(raw_config: dict) -> dict that:

- Accepts a dictionary of raw string values (as you'd get from a config file or environment variables)

- Converts learning_rate, dropout_rate, weight_decay to float

- Converts epochs, batch_size, num_workers to int

- Converts use_gpu, shuffle_data, save_checkpoints to bool (accept "true"/"false"/"1"/"0")

- Keeps model_name and optimizer as strings, stripped and lowercased

- Raises a descriptive ValueError if any required key is missing

- Returns a clean typed configuration dictionary

Test with this raw config:

```py
raw = {
    "learning_rate": "0.001",
    "epochs": "50",
    "batch_size": "32",
    "use_gpu": "true",
    "model_name": "  ResNet50  ",
    "optimizer": "ADAM",
    "dropout_rate": "0.3",
    "num_workers": "4",
    "shuffle_data": "1",
    "save_checkpoints": "false",
    "weight_decay": "1e-4"
}
```

