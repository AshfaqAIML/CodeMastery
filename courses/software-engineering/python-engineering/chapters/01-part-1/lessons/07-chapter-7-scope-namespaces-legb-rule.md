---
lesson_id: PYTHON-ENGINEERING-CH01-L07
title: "Scope, Namespaces & LEGB Rule"
chapter_id: PYTHON-ENGINEERING-CH01
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 7
tags: "python-mastery"
original_slug: "chapter-7-scope-namespaces-legb-rule"
---

**Summary.** In Python, scope determines where a variable can be accessed in a program. It defines the visibility and lifetime of variables.
**Prerequisites.** None recorded.

---

# Scope, Namespaces & LEGB Rule

## Concept Explanation

In Python, scope determines where a variable can be accessed in a program. It defines the visibility and lifetime of variables.

A namespace is a container that stores mappings between variable names and the objects they refer to.

### Example:

### x = 10

### Namespace representation:

### "x" → 10

Python maintains different namespaces for different parts of a program. These namespaces help avoid name conflicts and ensure variables are accessed correctly.

Understanding scope and namespaces is essential for writing predictable and well-structured Python programs.

## Real-World Analogy

Imagine a large office building with multiple departments.

Each department may have an employee named "Ali".

### HR Department → AliFinance Department → AliIT Department → Ali

Although the names are the same, they belong to different departments.

Similarly, Python allows variables with the same name in different scopes, but they exist in separate namespaces.

## What is a Namespace?

A namespace is a mapping between variable names and objects.

### Example:

### name = "Python"

### Namespace representation:

### "name" → "Python"

Python has several types of namespaces.

### Important namespaces include:

### • Built-in namespace

### • Global namespace

### • Local namespace

### • Enclosing namespace

Each namespace stores variable names and their associated objects.

## Types of Scope

Python defines four main scopes.

### LocalEnclosingGlobalBuilt-in

This hierarchy forms the LEGB rule.

## Local Scope

Local scope contains variables defined inside a function.

### Example:

```py
def func(): x = 10 print(x)
```

Here x exists only inside the function.

### Memory view:

### func() │ └── x → 10

Outside the function, x does not exist.

## Global Scope

Global scope contains variables defined outside functions.

### Example:

### x = 5def show(): print(x)

Here x is accessible inside the function because it is global.

### Namespace representation:

### Global Namespacex → 5

## Enclosing Scope

The enclosing scope exists when a function is defined inside another function.

### Example:

```py
def outer(): x = 10 def inner(): print(x) inner()
```

### Structure:

### outer() │ ├── x → 10 │ └── inner()

The inner function can access variables from its enclosing function.

## Built-in Scope

Built-in scope contains functions and variables provided by Python.

### Examples include:

```py
print()len()sum()type()
```

### Example:

```py
print(len("Python"))
```

Python searches built-in functions only if the name is not found in other scopes.

## LEGB Rule

Python resolves variable names using the LEGB rule.

### L → LocalE → EnclosingG → GlobalB → Built-in

When Python encounters a variable, it searches in this order.

### Example:

### x = 5def func(): x = 10 print(x)func()

### Output:

### 10

Python first finds x in the local scope, so it uses that value.

## Global Keyword

Sometimes a function needs to modify a global variable.

### Example:

### x = 5def change(): global x x = 10

### After calling the function:

### x → 10

The global keyword allows modification of global variables inside functions.

## Nonlocal Keyword

The nonlocal keyword allows modification of variables in the enclosing scope.

### Example:

```py
def outer(): x = 5 def inner(): nonlocal x x = 10 inner() print(x)
```

### Output:

### 10

Here the inner function modifies the variable from the outer function.

## Namespace Lifetime

Different namespaces exist during different stages of program execution.

Built-in namespace → exists during entire programGlobal namespace → exists while program runsLocal namespace → exists during function execution

After a function finishes execution, its local namespace is destroyed.

## Common Mistakes

### Accidentally modifying global variables

Changing global variables inside functions can cause unexpected behavior.

### Confusing local and global variables

### Example mistake:

### x = 5def func(): x = x + 1

This causes an error because Python treats x as a local variable.

### Shadowing built-in functions

### Example:

### list = [1,2,3]

This overrides Python’s built-in list() function.

## Interview Questions

- What is a namespace in Python?

- What is variable scope?

- Explain the LEGB rule.

- What is the difference between global and nonlocal?

- What happens to a local variable after a function finishes?

## Practice Questions

- Write a program demonstrating local and global variables.

- Create nested functions and access variables from outer functions.

- Use the global keyword to modify a variable.

- Use nonlocal inside nested functions.

- Demonstrate the LEGB rule using examples.

## Mini Exercise

### Predict the output:

### x = 10def outer(): x = 20 def inner(): print(x) inner()outer()

### Output:

### 20

### Explanation:

Python finds x in the enclosing scope.

## Key Takeaways

Scope and namespaces determine where variables exist and how Python finds them.

### Python resolves variable names using the LEGB rule:

### Local → Enclosing → Global → Built-in

Understanding scope is important for avoiding bugs and writing clean, modular, and maintainable Python programs.

### Summary

In Python, scope determines where a variable can be accessed in a program, while a namespace is a mapping between variable names and the objects they refer to.

### Example:

### x = 10

### Namespace representation:

### "x" → 10

Python uses different namespaces to organize variables and avoid name conflicts.

## Types of Scope

Python defines four levels of scope that determine how variable names are resolved.

### LocalEnclosingGlobalBuilt-in

These form the LEGB rule, which is the order Python follows when searching for a variable.

## Local Scope

Local scope contains variables defined inside a function.

### Example:

```py
def func(): x = 10 print(x)
```

The variable x exists only inside the function.

## Global Scope

Global scope contains variables defined outside functions.

### Example:

### x = 5def show(): print(x)

Here x is accessible inside the function because it is global.

## Enclosing Scope

Enclosing scope occurs when a function is defined inside another function.

### Example:

```py
def outer(): x = 10 def inner(): print(x) inner()
```

The inner function can access variables from the outer function.

## Built-in Scope

### The built-in scope contains Python’s predefined functions and objects such as:

```py
print()len()sum()type()
```

These are available in every Python program.

## LEGB Rule

### When Python searches for a variable, it checks scopes in this order:

### Local → Enclosing → Global → Built-in

Python stops searching once the variable is found.

## Global and Nonlocal Keywords

The global keyword allows a function to modify a global variable.

### Example:

### x = 5def change(): global x x = 10

The nonlocal keyword allows an inner function to modify variables from its enclosing function.

## Key Idea

Scope and namespaces control how variables are stored and accessed in a Python program. The LEGB rule ensures that Python searches for variables in a structured order, preventing conflicts and helping organize large programs.

