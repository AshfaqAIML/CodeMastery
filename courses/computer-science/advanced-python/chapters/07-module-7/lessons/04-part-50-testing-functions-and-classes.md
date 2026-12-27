---
lesson_id: ADVANCED-PYTHON-CH07-L04
title: "Part 50: TESTING FUNCTIONS AND CLASSES"
chapter_id: ADVANCED-PYTHON-CH07
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 4
original_slug: "part-50-testing-functions-and-classes"
---

**Prerequisites.** None recorded.

---


We will cover:
- Why manual testing (`print` and checking) is dangerous
- The `assert` statement
- Introduction to `pytest`
- Testing functions, methods, and classes
- Testing for Exceptions
- Test-Driven Development (TDD) concepts

Reply with:

```text
Next
```








..# PART 50 — TESTING FUNCTIONS AND CLASSES


## 1. Concept

You have designed your classes, applied SOLID principles, and written clean, readable code.

But how do you know it actually works?

Most beginners test their code by running it, typing some input, and looking at the output:

```python
Result = add(2, 3)
Print(result)  # I hope this prints 5!
```

This is called **Manual Testing**.

In simple English:

**Automated Testing** means writing code that checks if your other code works correctly, automatically, without you needing to type or look at anything.


# 2. Why Testing Exists

Imagine you build a banking app. You manually test the `withdraw()` function. It works perfectly.

Three months later, you change the code for a new “savings account” feature. You didn’t touch the `withdraw()` function. But because of the new changes, `withdraw()` is now broken.

Because you tested it *manually* three months ago, you have no idea it’s broken until a customer calls you screaming that their balance went negative.

**Testing exists to catch bugs the moment they are created.**

When you write automated tests:
1. You run a single command.
2. The computer checks **every single function and method** in your app in seconds.
3. If something broke, it tells you exactly which line failed.

**Tests are your safety net. They allow you to refactor and add features with zero fear.**


# 3. Real-World Analogy

Think of a **car crash test**.

Before a car is sold, engineers put crash-test dummies inside and slam the car into a concrete wall. They check: Did the airbags deploy? Did the doors stay shut? Did the engine catch fire?

They don’t just drive it around the parking lot and say, “Feels fine.”

Automated tests are your crash-test dummies. You write the crash test once. Then, every time you change the engine (your code), you run the crash test again to make sure the doors still stay shut.


# 4. The `assert` Statement

Python has a built-in keyword for testing: `assert`.

### Syntax:
```python
Assert condition, “Error message if condition is False”
```

### How it works:
- If the condition is **True**, Python does absolutely nothing and moves to the next line.
- If the condition is **False**, Python immediately crashes the program and throws an `AssertionError` with your message.

### Smallest Example:

```python
Def add(a, b):
    Return a + b

# Testing the function
Result = add(2, 3)

Assert result == 5, “Addition failed for 2 + 3”

Print(“Test passed!”)
```

**Output:**
```text
Test passed!
```

Now let’s break it:

```python
Def add(a, b):
    Return a – b  # Bug introduced!

Result = add(2, 3)
Assert result == 5, “Addition failed for 2 + 3”
```

**Output:**
```text
AssertionError: Addition failed for 2 + 3
```


# 5. Line-by-Line Explanation

```python
Assert result == 5
```

1. Python evaluates `result == 5`.
2. If it evaluates to `True`, Python silently continues.
3. If it evaluates to `False`, Python stops execution and raises an error.

This is perfect for quick checks, but for professional applications, we use a tool called **`pytest`**.


# 6. Introduction to `pytest`

`pytest` is the most popular testing framework in Python. It makes writing and running tests incredibly easy.

### Step 1: Install pytest
Open your terminal and run:
```bash
Pip install pytest
```

### Step 2: Create your code file
Create a file called `math_utils.py`:
```python
# math_utils.py
Def multiply(a, b):
    Return a * b
```

### Step 3: Create your test file
Create a file called `test_math_utils.py`.
*(Note: Test files must always start with `test_`)*

```python
# test_math_utils.py
From math_utils import multiply

Def test_multiply_positive_numbers():
    Assert multiply(2, 3) == 6

Def test_multiply_by_zero():
    Assert multiply(5, 0) == 0

Def test_multiply_negative_numbers():
    Assert multiply(-2, 3) == -6
```

### Step 4: Run the tests
In your terminal, simply type:
```bash
Pytest
```

**Output:**
```text
============================= test session starts ==============================
Collected 3 items

Test_math_utils.py …                                                     [100%]

============================== 3 passed in 0.01s ===============================
```

`pytest` automatically found every function starting with `test_`, ran the `assert` statements, and reported that all 3 passed.


# 7. Testing Classes and Methods

Testing Object-Oriented code follows the exact same pattern.

### The Code:
```python
# bank.py
Class BankAccount:
    Def __init__(self, starting_balance: float = 0):
        Self.balance = starting_balance

    Def deposit(self, amount: float):
        If amount <= 0:
            Raise ValueError(“Deposit amount must be positive”)
        Self.balance += amount
```

### The Test File:
```python
# test_bank.py
Import pytest
From bank import BankAccount

Def test_initial_balance():
    Account = BankAccount(100)
    Assert account.balance == 100

Def test_deposit_increases_balance():
    Account = BankAccount(0)
    Account.deposit(50)
    Assert account.balance == 50
```

**Execution Flow:**
1. `pytest` runs `test_initial_balance()`.
2. It creates a fresh `BankAccount` object.
3. It checks the state.
4. It throws the object away.
5. It moves to the next test.

**Crucial Rule:** Every test function must be **independent**. Tests should never rely on data or state created by a previous test.


# 8. Testing for Exceptions

Sometimes, correct code is supposed to crash. If a user tries to deposit `-50`, your code *should* raise an error.

How do you test that an error happens?

You use `pytest.raises()`.

### The Test:
```python
Def test_deposit_negative_amount_raises_error():
    Account = BankAccount(100)

    # We expect a ValueError to be raised inside this block
    With pytest.raises(ValueError, match=”must be positive”):
        Account.deposit(-50)
```

**How it works:**
- If `account.deposit(-50)` raises a `ValueError`, the test **passes**.
- If `account.deposit(-50)` does NOT raise an error, the test **fails**.
- The `match=` parameter checks that the error message contains specific text.


# 9. Visualizing the Test Lifecycle

```text
Developer writes code
        ↓
Developer writes test
        ↓
Run `pytest`
        ↓

 │ Test 1: Create Object       │
 │ Test 2: Call Method         │
 │ Test 3: Check State         │

        ↓
 All Passed?
   YES → Safe to deploy
   NO  → Fix code, run again
```


# 10. Test-Driven Development (TDD)

Professional developers often use a workflow called **TDD**. It flips the normal process upside down.

Instead of:
1. Write Code
2. Test it manually
3. Hope it works

TDD follows three steps:
1. **Red:** Write a test that fails (because the code doesn’t exist yet).
2. **Green:** Write the minimum amount of code to make the test pass.
3. **Refactor:** Clean up the code while keeping the test green.

This ensures you never write code that isn’t necessary, and every single feature has a test from birth.


# 11. Common Beginner Mistakes

### Mistake 1: Testing private methods
**Bad:**
```python
Def test_internal_helper():
    Account = BankAccount()
    Assert account._calculate_tax_rate() == 0.08
```
**Why it’s bad:** You should test **public behavior**, not internal implementation. If you change how `_calculate_tax_rate` works later, your test breaks even if the final balance is still correct.
**Good:** Test `account.get_final_balance()`.

### Mistake 2: Writing tests that depend on each other
**Bad:**
```python
Def test_step_1_create_user():
    Global user
    User = create_user()

Def test_step_2_login_user():
    Assert user.login() == True
```
**Why it’s bad:** If `pytest` runs tests in a different order, or if `test_step_1` fails, `test_step_2` will crash for no reason.
**Good:** Create the user inside `test_step_2_login_user`.

### Mistake 3: Using `print()` to verify test results
**Bad:**
```python
Def test_addition():
    Result = add(2, 2)
    Print(result)
    # I will visually check if it printed 4
```
**Why it’s bad:** That’s manual testing. The computer should verify it.
**Good:** Use `assert result == 4`.


# 12. Practice

### Level 1 — Beginner

**Exercise 1:**
Write a function called `is_even(number)` that returns `True` if a number is even, and `False` otherwise.
Write three `assert` statements to test it:
- Test an even number.
- Test an odd number.
- Test zero.

**Exercise 2:**
Create a test file called `test_string_utils.py`.
Write a function in a separate file called `capitalize_first_letter(text)`.
Write a `pytest` test function to verify that `”hello”` becomes `”Hello”`.


### Level 2 — Intermediate

**Exercise 3:**
Create a class called `ShoppingCart` with a method `add_item(item, price)` and a property `total`.
Write a `pytest` function that:
1. Creates a cart.
2. Adds two items.
3. Asserts that the total is correct.

**Exercise 4:**
Add a method to `ShoppingCart` called `apply_discount(percentage)`.
If the percentage is greater than 100 or less than 0, it should raise a `ValueError`.
Write a test using `pytest.raises` to verify this error is thrown.


### Level 3 — Challenge

**Exercise 5 (TDD Practice):**
1. Write a test for a function called `calculate_grade(score)`.
   - Score >= 90 → “A”
   - Score >= 80 → “B”
   - Score >= 70 → “C”
   - Score < 70 → “F”
   - Score < 0 or > 100 → Raise `ValueError`
2. Run the test and watch it fail (Red).
3. Write the function to make the test pass (Green).
4. Refactor your function to be as clean as possible.


# 13. Interview Questions

### Question 1
What is the difference between manual testing and automated testing?
**Expected Answer:**
Manual testing requires a human to run the program, input data, and visually check the results. It is slow and prone to human error. Automated testing uses code to verify that other code produces the expected results, running hundreds of checks in milliseconds.

### Question 2
What does the `assert` statement do in Python?
**Expected Answer:**
It evaluates a condition. If the condition is True, execution continues normally. If the condition is False, it immediately halts the program and raises an AssertionError.

### Question 3
How do you test that a function correctly raises an exception?
**Expected Answer:**
In pytest, you use the `pytest.raises()` context manager. You wrap the function call inside `with pytest.raises(ExceptionType):` and the test passes if the exception is thrown, and fails if it isn’t.

### Question 4
What is Test-Driven Development (TDD)?
**Expected Answer:**
TDD is a development workflow where you write a failing test first (Red), write the minimum code required to make the test pass (Green), and then refactor the code while keeping the tests passing.

### Question 5
Should you test private methods (methods starting with `_`)?
**Expected Answer:**
Generally, no. You should test the public interface of a class. If the public methods work correctly, the private helper methods must be working. Testing private methods makes your tests fragile and tightly coupled to internal implementation details.


# End of Part 50

You now know how to prove your code works using **Automated Testing**.

You understand:
- The `assert` statement
- How to install and use `pytest`
- How to test functions, methods, and classes
- How to test for expected exceptions
- The TDD workflow

Testing is what separates hobbyists from professional engineers.

Now, it is time for the final challenge. We are going to combine everything you have learned in this entire 51-part journey into one complete, production-ready application.

