---
lesson_id: PYTHON-BACKEND-FOUNDATION-CH01-L08
title: "Testing with Pytest"
chapter_id: PYTHON-BACKEND-FOUNDATION-CH01
course_id: PYTHON-BACKEND-FOUNDATION
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 8
tags: "python-backend-foundation"
original_slug: "chapter-8-testing-with-pytest"
---

**Summary.** In backend development, writing code is not enough.
**Prerequisites.** None recorded.

---

# Testing with Pytest

### (Fixtures, Mocking, Testing Async Code)

## Introduction (Why This Matters in Backend)

In backend development, writing code is not enough.

### You must ensure your code:

- Works correctly

- Handles edge cases

- Does not break when updated

👉 This is where testing comes in.

### Real Backend Problems Without Testing:

- API breaks after small change

- Bugs reach production

- Difficult to debug issues

- No confidence in code

### With Testing:

### ✔ Detect bugs early

### ✔ Ensure reliability

### ✔ Improve code quality

### ✔ Build confidence during deployment

👉 Companies expect backend developers to know testing.

👉 Pytest is the most popular testing framework in Python.

## Core Concepts

## What is Testing?

Testing means verifying that your code works as expected.

### Simple Example:

```py
def add(a, b): return a + bdef test_add(): assert add(2, 3) == 5
```

### Key Idea:

- assert checks correctness

- If condition fails → test fails

## Why Pytest?

### Pytest is preferred because:

- Simple syntax

- Powerful features

- Easy to write tests

- Supports fixtures and mocking

### Running Tests:

### pytest

## Writing Basic Tests

### Example:

```py
def multiply(a, b): return a * bdef test_multiply(): assert multiply(2, 3) == 6
```

### Multiple Tests:

```py
def test_case1(): assert 1 + 1 == 2def test_case2(): assert 2 * 2 == 4
```

## Fixtures (Very Important)

Fixtures provide setup data for tests.

### Example:

```py
import pytest@pytest.fixturedef sample_user(): return {"name": "Ali", "age": 25}def test_user(sample_user): assert sample_user["name"] == "Ali"
```

### Key Idea:

- Reusable setup

- Cleaner code

### Fixture Scope:

### @pytest.fixture(scope="module")

### Types:

- function (default)

- module

- session

### Backend Use:

- Database setup

- API client

- Test data

## Parametrized Tests

Run same test with multiple inputs.

### Example:

```py
import pytest@pytest.mark.parametrize("a,b,result", [ (1, 2, 3), (2, 3, 5), (5, 5, 10)])def test_add(a, b, result): assert a + b == result
```

### Benefit:

- Covers multiple cases

- Reduces code duplication

## Mocking (Very Important in Backend)

Mocking is used to simulate external dependencies.

### Why Needed?

- Avoid real DB calls

- Avoid external APIs

- Faster tests

### Example:

from unittest.mock import Mockdef test_mock(): mock_func = Mock(return_value=10) assert mock_func() == 10

### Mocking API:

```py
def fetch_data(api): return api()def test_fetch(): mock_api = Mock(return_value="data") assert fetch_data(mock_api) == "data"
```

### Backend Use:

- Mock database

- Mock HTTP calls

- Mock services

## Testing Async Code

Async code needs special handling.

### Example:

```py
import pytestimport asyncioasync def fetch(): return "data"@pytest.mark.asyncioasync def test_fetch(): result = await fetch() assert result == "data"
```

### Key Point:

- Use @pytest.mark.asyncio

- Use await

## Testing Exceptions

### Example:

```py
import pytestdef divide(a, b): return a / bdef test_divide_error(): with pytest.raises(ZeroDivisionError): divide(10, 0)
```

### Backend Use:

- Validate error handling

- Ensure proper exceptions

## Test Structure (Best Practice)

### Project Structure:

### project/│├── app/│ └── main.py│├── tests/│ └── test_main.py

### Naming Rules:

- Test file → test_*.py

- Test function → test_*

## Code Coverage (Advanced)

Check how much code is tested.

### Command:

### pytest --cov=app

### Goal:

- Cover critical logic

- Avoid untested code

## Real-World Examples

### Example 1: API Testing

```py
def get_user(): return {"name": "Ali"}def test_get_user(): assert get_user()["name"] == "Ali"
```

### Example 2: Database Mock

```py
def get_data(db): return db.query()def test_db(): mock_db = Mock() mock_db.query.return_value = [1, 2] assert get_data(mock_db) == [1, 2]
```

### Example 3: Validation Testing

```py
def validate(age): if age < 0: raise ValueErrordef test_validate(): with pytest.raises(ValueError): validate(-1)
```

### Example 4: Async API Test

@pytest.mark.asyncioasync def test_api(): result = await fetch() assert result == "data"

## Code Examples (Important Patterns)

### Pattern 1: Setup Fixture

```py
@pytest.fixturedef db(): return {"data": []}
```

### Pattern 2: Dependency Injection Testing

```py
def service(repo): return repo.get()def test_service(): mock_repo = Mock() mock_repo.get.return_value = "data" assert service(mock_repo) == "data"
```

### Pattern 3: Edge Case Testing

```py
def test_zero(): assert add(0, 0) == 0
```

### Pattern 4: Error Handling Test

```py
def test_error(): with pytest.raises(Exception): raise Exception("error")
```

## Common Mistakes

### ❌ Not writing tests

### ❌ Testing only happy path

### ❌ Not mocking external services

### ❌ Ignoring edge cases

### ❌ Mixing test and production code

### ❌ Not testing async properly

## Interview Questions with Answers

### Q1: What is pytest?

### Python testing framework

### Q2: What is fixture?

### Reusable setup for tests

### Q3: What is mocking?

### Simulating dependencies

### Q4: How to test async code?

### Use pytest.mark.asyncio

### Q5: What is assert?

### Checks expected result

### Q6: Why testing is important?

- Reliability

- Bug detection

- Confidence

### Q7: What is parametrization?

### Run test with multiple inputs

### Q8: What is code coverage?

### Measure of tested code

## Summary (Quick Revision)

- Testing ensures code correctness

- Pytest = simple + powerful

- Use:

- assert

- fixtures

- mocking

- Test:

- normal cases

- edge cases

- error cases

- Async testing → use @pytest.mark.asyncio

- Mock external systems

