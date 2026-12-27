---
lesson_id: PYTHON-ENGINEERING-CH05-L05
title: "pytest & Test-Driven Development"
chapter_id: PYTHON-ENGINEERING-CH05
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 5
tags: "python-mastery"
original_slug: "chapter-53-pytest-test-driven-development"
---

**Summary.** In professional software development, writing code is not enough. Developers must also ensure that the code works correctly and continues to work after future changes.
**Prerequisites.** None recorded.

---

# pytest & Test-Driven Development

## Concept Explanation

In professional software development, writing code is not enough. Developers must also ensure that the code works correctly and continues to work after future changes.

This is done using automated testing.

Automated tests are programs that check whether other programs behave as expected.

### Example idea:

### Function written → Test checks result → Pass or Fail

Testing helps developers build reliable and maintainable software systems.

## What is pytest

pytest is one of the most popular testing frameworks in Python.

### It is used to:

### Write automated testsRun tests easilyDetect bugs earlyEnsure code reliability

### pytest is preferred because it is:

### SimplePowerfulReadableFlexible

Many professional Python projects use pytest for testing.

## Installing pytest

pytest can be installed using pip.

### pip install pytest

### To run tests:

### pytest

pytest automatically detects test files and executes them.

## Writing a Simple Test

### Example function:

```py
def add(a, b): return a + b
```

### Test using pytest:

```py
def test_add(): assert add(2, 3) == 5
```

If the condition is correct, the test passes.

If not, the test fails.

## Test File Naming Convention

pytest automatically finds test files using naming rules.

### Typical pattern:

### test_*.py

### Example:

### test_math.pytest_api.py

### Test functions should start with:

### test_

### Example:

```py
def test_login():
```

This allows pytest to discover tests automatically.

## Running Tests

### Run all tests:

### pytest

### Run specific file:

### pytest test_math.py

### Example output:

### passed in 0.02s

This indicates successful testing.

## Assertions in pytest

Assertions check expected behavior.

### Example:

```py
def test_square(): assert 4 * 4 == 16
```

pytest reports errors clearly if assertions fail.

### Example failure message:

### Expected 16 but got 15

Assertions make debugging easier.

## Testing Exceptions

Sometimes programs should raise errors.

### Example function:

```py
def divide(a, b): return a / b
```

### Test for exception:

```py
import pytestdef test_divide_by_zero(): with pytest.raises(ZeroDivisionError): divide(10, 0)
```

This confirms correct error handling.

## Fixtures in pytest

Fixtures provide reusable setup for tests.

### Example:

```py
import pytest@pytest.fixturedef sample_data(): return [1,2,3]
```

### Use fixture:

```py
def test_length(sample_data): assert len(sample_data) == 3
```

Fixtures improve test organization.

## Parameterized Tests

pytest allows testing multiple inputs easily.

### Example:

```py
import pytest@pytest.mark.parametrize("a,b,result", [ (2,3,5), (4,5,9), (1,1,2)])def test_add(a,b,result): assert a + b == result
```

This runs the test multiple times with different inputs.

## Testing APIs

pytest can test API endpoints.

### Example using FastAPI:

from fastapi.testclient import TestClientclient = TestClient(app)def test_home(): response = client.get("/") assert response.status_code == 200

This verifies that the API works correctly.

## What is Test-Driven Development (TDD)

Test-Driven Development (TDD) is a development methodology where tests are written before the actual code.

### Workflow:

### Write test ↓Test fails ↓Write code ↓Test passes ↓Refactor code

This approach ensures that software is always tested.

## Benefits of TDD

TDD provides several advantages.

Improves code qualityReduces bugsEncourages modular designProvides documentation through tests

Tests act as a safety net for future code changes.

## Real-World Development Workflow

### Typical development process:

Developer writes feature ↓Write automated tests ↓Run pytest ↓Tests pass ↓Code deployed

Testing ensures reliability before deployment.

## Continuous Integration with pytest

Modern development pipelines automatically run tests.

### Example workflow:

Developer pushes code to GitHub ↓CI pipeline runs pytest ↓If tests pass → deployment continues

This prevents broken code from reaching production.

## Code Coverage

Code coverage measures how much of the code is tested.

### Example tool:

### pytest-cov

### Install:

### pip install pytest-cov

### Run:

### pytest --cov

Higher coverage improves reliability.

## Common Mistakes

Not writing tests for important features.

Writing overly complex tests.

Ignoring failing tests.

Testing implementation instead of behavior.

## Interview Questions

### Common interview questions include:

- What is pytest?

- What are fixtures?

- What is TDD?

- Why are automated tests important?

- What is code coverage?

### Example question:

### Why do professional teams use automated testing?

### Answer:

To detect bugs early and ensure code reliability during future changes.

## Practice Questions

- What is pytest?

- How do you write a basic test in pytest?

- What is a fixture?

- What is parameterized testing?

- What is Test-Driven Development?

## Mini Project

## Testing a Calculator

### Example:

```py
def multiply(a, b): return a * b
```

### Test:

```py
def test_multiply(): assert multiply(3,4) == 12
```

### Run:

### pytest

The test verifies the function works correctly.

## Key Takeaways

pytest is a powerful framework for writing automated tests in Python.

### Important concepts include:

### AssertionsFixturesParameterized testsAPI testingCode coverage

Test-driven development helps create robust, maintainable, and reliable software systems.

## Summary

pytest is a popular Python testing framework used to write and run automated tests that verify whether a program behaves as expected. Automated testing helps developers detect bugs early, maintain code quality, and ensure that new changes do not break existing functionality.

In pytest, tests are written as simple functions that use assert statements to check whether the output of a program matches the expected result. pytest automatically discovers test files and functions based on naming conventions such as files starting with test_ and functions beginning with test_.

pytest also provides advanced features such as fixtures, which allow developers to create reusable test setups, and parameterized tests, which enable the same test to run with multiple input values. These features help make tests more organized and efficient.

Testing frameworks like pytest are also used to verify API endpoints, database operations, and application logic, ensuring that complex systems function correctly under different conditions.

The chapter also introduces Test-Driven Development (TDD), a development approach where developers write tests before writing the actual program code. The typical TDD workflow involves writing a test that initially fails, implementing the code required to pass the test, and then improving or refactoring the code while ensuring the tests continue to pass.

Automated tests are often integrated into Continuous Integration (CI) pipelines, where tests run automatically whenever new code is added to the project. This ensures that errors are detected quickly and prevents faulty code from being deployed.

By using pytest and following TDD practices, developers can create more reliable, maintainable, and well-tested Python applications, which is a critical requirement in professional software development.

