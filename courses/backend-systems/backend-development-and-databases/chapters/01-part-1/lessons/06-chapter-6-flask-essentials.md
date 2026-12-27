---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L06
title: "Flask Essentials"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "backend-development-and-databases"
original_slug: "chapter-6-flask-essentials"
---

**Summary.** So far, you learned FastAPI — modern and async.
**Prerequisites.** None recorded.

---

# Flask Essentials

### (App Factory, Blueprints, Project Structure, When to Use Flask)

## Introduction (Why This Matters in Backend)

So far, you learned FastAPI — modern and async.

But in real industry, you will also encounter Flask.

### 👉 Flask is:

- Lightweight

- Flexible

- Widely used in legacy + production systems

### 🔹 Why Learn Flask?

- Many companies still use Flask

- Great for understanding backend fundamentals

- Gives you control over architecture

### 🔹 FastAPI vs Flask

### 👉 Interview Insight:

- Knowing both gives you an advantage

### 👉 If you master Flask:

- You understand backend fundamentals deeply

- You can work on existing production systems

## Core Concepts

## What is Flask?

Flask is a micro web framework.

### 👉 Micro means:

- Minimal features

- You add what you need

### Basic Example:

from flask import Flaskapp = Flask(__name__)@app.route("/")def home(): return "Hello Flask"

### Running Flask App:

### flask run

## Routing in Flask

### Example:

### @app.route("/users")def get_users(): return "Users"

### Methods:

### @app.route("/users", methods=["POST"])def create_user(): return "Created"

## Request & Response Handling

### Access Request Data:

from flask import request@app.route("/data", methods=["POST"])def data(): return request.json

### Return JSON Response:

```sql
from flask import jsonify@app.route("/")def home(): return jsonify({"message": "Hello"})
```

## Application Structure (Problem)

### ❌ Bad (Single File)

### # everything in one file

### Problems:

- Hard to scale

- Hard to maintain

### 👉 Solution:

### App Factory Pattern

## App Factory Pattern (Very Important)

### 🔹 What is App Factory?

### Instead of creating app globally:

### 👉 Create app inside a function

### Example:

from flask import Flaskdef create_app(): app = Flask(__name__) @app.route("/") def home(): return "Hello" return app

### 🔹 Why Use It?

- Better structure

- Easier testing

- Supports multiple configurations

### Backend Insight:

- Used in production-level Flask apps

## Blueprints (Very Important)

### 🔹 What is Blueprint?

### Blueprint = modular component of app

### 👉 Splits large app into smaller parts

### Example:

from flask import Blueprintuser_bp = Blueprint("user", __name__)@user_bp.route("/users")def get_users(): return "Users"

### Register Blueprint:

### app.register_blueprint(user_bp)

### 🔹 Why Blueprints?

- Organize code

- Separate modules

- Scalable architecture

### Example Structure:

### app/├── user/│ ├── routes.py│ └── models.py

## Flask Project Structure (Best Practice)

### Recommended Structure:

project/│├── app/│ ├── __init__.py│ ├── routes.py│ ├── models.py│ ├── services.py│├── config.py├── run.py

### 🔹 Explanation:

- routes.py → endpoints

- models.py → database models

- services.py → business logic

### 👉 Separation of concerns

## Flask Extensions

### Flask is minimal, so we use extensions:

### Common Extensions:

- Flask-SQLAlchemy → database

- Flask-JWT → authentication

- Flask-Migrate → migrations

### Example:

### from flask_sqlalchemy import SQLAlchemydb = SQLAlchemy()

## Flask vs FastAPI (When to Use)

### Use Flask When:

- Small projects

- Full control needed

- Legacy systems

### Use FastAPI When:

- High-performance APIs

- Async required

- Modern systems

## Real-World Examples

### Example 1: Simple API

### @app.route("/users")def users(): return "Users"

### Example 2: JSON API

```sql
@app.route("/data")def data(): return jsonify({"key": "value"})
```

### Example 3: Blueprint Usage

### user_bp = Blueprint("user", __name__)

### Example 4: App Factory

### app = create_app()

## Code Examples (Important Patterns)

### Pattern 1: Modular Structure

### app.register_blueprint(user_bp)

### Pattern 2: Clean Route

### @app.route("/")def home(): return "Home"

### Pattern 3: JSON Response

```sql
return jsonify({"status": "ok"})
```

### Pattern 4: App Factory

```py
def create_app(): return Flask(__name__)
```

## Common Mistakes

### ❌ Writing everything in one file

### ❌ Not using blueprints

### ❌ Hardcoding configurations

### ❌ Mixing business logic in routes

### ❌ Not using app factory

## Interview Questions with Answers

### Q1: What is Flask?

### Lightweight Python web framework

### Q2: What is app factory?

### Function that creates app instance

### Q3: What is blueprint?

### Modular part of Flask app

### Q4: Why Flask is called micro?

### Minimal features

### Q5: Flask vs FastAPI?

- Flask → flexible

- FastAPI → fast + modern

### Q6: Why use blueprints?

### Organize large apps

### Q7: What are Flask extensions?

### Libraries to add features

### Q8: When to use Flask?

### Small or legacy systems

## Summary (Quick Revision)

- Flask = lightweight backend framework

- Routing using @app.route()

- Use:

- App factory

- Blueprints

- Follow:

- clean structure

- separation of concerns

- Use extensions for features

### 👉 Master Flask =

### ✔ Strong backend fundamentals

### ✔ Ability to work on real systems

### ✔ Better interview performance 🚀

## 🔹 PART 2: Databases

