---
lesson_id: PYTHON-ENGINEERING-CH04-L03
title: "Flask from Scratch"
chapter_id: PYTHON-ENGINEERING-CH04
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 3
tags: "python-mastery"
original_slug: "chapter-39-flask-from-scratch"
---

**Summary.** Flask is a lightweight Python web framework used to build web applications and APIs.
**Prerequisites.** None recorded.

---

# Flask from Scratch

## Concept Explanation

Flask is a lightweight Python web framework used to build web applications and APIs.

### A framework provides tools that simplify web development, such as:

RoutingHandling HTTP requestsReturning responsesWorking with JSONConnecting to databases

Flask is called a microframework because it provides only the essential components and allows developers to add additional features as needed.

### Flask is commonly used for:

- REST APIs

- backend services

- microservices

- small web applications

## Installing Flask

Flask can be installed using pip.

### pip install flask

### Import Flask in Python:

### from flask import Flask

## Creating a Basic Flask Application

### Example:

from flask import Flaskapp = Flask(__name__)@app.route("/")def home(): return "Hello, Flask!"if __name__ == "__main__": app.run(debug=True)

### Explanation:

## Running the Flask Server

### When you run the program:

### python app.py

Flask starts a development server.

### Example output:

```py
Running on http://127.0.0.1:5000
```

Opening this URL in a browser shows the webpage.

## Routing

Routing connects a URL path to a Python function.

### Example:

### @app.route("/about")def about(): return "About Page"

### Now visiting:

```py
http://127.0.0.1:5000/about
```

displays the about page.

## Dynamic Routes

Flask allows dynamic URLs.

### Example:

```py
@app.route("/user/<name>")def user(name): return f"Hello {name}"
```

### Visiting:

### /user/Ali

### Response:

### Hello Ali

Dynamic routes allow flexible endpoints.

## Handling HTTP Methods

Flask supports different HTTP request methods.

### Example:

### @app.route("/login", methods=["GET","POST"])def login(): return "Login page"

### Methods supported include:

### GETPOSTPUTDELETE

These methods are essential for building REST APIs.

## Returning JSON Responses

APIs often return JSON data.

### Example:

```py
from flask import jsonify@app.route("/users")def get_users(): users = [ {"id":1,"name":"Ali"}, {"id":2,"name":"Sara"} ] return jsonify(users)
```

### Output:

```py
[ {"id":1,"name":"Ali"}, {"id":2,"name":"Sara"}]
```

JSON responses are commonly used in APIs.

## Request Data Handling

Flask can read data sent by clients.

### Example:

```py
from flask import request@app.route("/data", methods=["POST"])def receive_data(): data = request.json return {"received": data}
```

### Example request body:

```py
{ "name":"Ali"}
```

## URL Parameters

Flask can read query parameters.

### Example:

```py
@app.route("/search")def search(): query = request.args.get("q") return f"Search results for {query}"
```

### Example request:

### /search?q=laptop

### Response:

### Search results for laptop

## Error Handling

Flask allows custom error pages.

### Example:

### @app.errorhandler(404)def not_found(error): return "Page not found", 404

This improves user experience.

## Project Structure

Professional Flask projects follow structured layouts.

### Example:

### project/│├── app.py├── routes/├── models/├── services/├── templates/└── static/

Organized structure improves maintainability.

## Connecting Flask to Database

Flask can connect to databases.

### Example using SQLite:

```py
import sqlite3conn = sqlite3.connect("data.db")
```

This allows applications to store and retrieve data.

## Example API

Simple product API.

```py
from flask import Flask, jsonifyapp = Flask(__name__)products = [ {"id":1,"name":"Laptop"}, {"id":2,"name":"Phone"}]@app.route("/products")def get_products(): return jsonify(products)
```

### Request:

### GET /products

### Response:

```py
[ {"id":1,"name":"Laptop"}, {"id":2,"name":"Phone"}]
```

## Flask Development vs Production

Flask development server is used only for testing.

### In production environments, Flask apps are run using servers such as:

### GunicornuWSGINginx

These servers handle high traffic and ensure reliability.

## Common Mistakes

Running Flask development server in production.

Not organizing project structure.

Ignoring input validation.

Returning raw data instead of JSON.

## Interview Questions

### Common questions include:

- What is Flask?

- What is routing in Flask?

- How do you return JSON in Flask?

- What is the difference between GET and POST?

- How do you handle request data?

### Example question:

### Why is Flask called a microframework?

### Answer:

Because it provides only essential features and allows developers to add extensions as needed.

## Practice Questions

- Create a simple Flask application.

- Define a route /hello.

- Create a dynamic route /user/<name>.

- Return JSON response from an endpoint.

- Handle POST request data.

## Mini Project

## Product API

### Example:

```py
from flask import Flask, jsonifyapp = Flask(__name__)products = [ {"id":1,"name":"Laptop","price":1200}, {"id":2,"name":"Phone","price":800}]@app.route("/products")def products_list(): return jsonify(products)
```

### Endpoint:

### GET /products

Returns product data.

## Key Takeaways

Flask is a lightweight Python framework used to build web applications and REST APIs.

### Important concepts include:

### RoutingHTTP methodsJSON responsesRequest handlingProject structure

Flask provides the foundation for building backend services and APIs in Python.

## Summary

Flask is a lightweight Python web framework used to build web applications and REST APIs. It is called a microframework because it provides only the core tools required for web development, allowing developers to add additional libraries and extensions as needed. (Wikipedia)

Flask simplifies backend development by providing features such as URL routing, request handling, response generation, and template rendering. Developers can map specific URLs to Python functions using routes, which determine how the server responds when a user accesses a particular endpoint. (DEV Community)

A basic Flask application begins by creating a Flask application instance and defining routes using decorators like @app.route(). When a user visits a URL, Flask executes the associated function and returns a response, which may be text, HTML, or JSON data. (Wikipedia)

Flask supports handling different HTTP request methods such as GET, POST, PUT, and DELETE, which are commonly used when building APIs. It can also process input data from clients and return responses in JSON format, making it suitable for modern web services and microservices. (flask.palletsprojects.com)

Another advantage of Flask is its flexibility. Because it does not enforce a strict project structure, developers can design applications according to their needs and integrate additional components such as databases, authentication systems, and third-party extensions. (cybrosys.com)

In real-world applications, Flask is often used to create backend APIs that communicate with databases and serve data to frontend applications. Although it includes a built-in development server for testing, production deployments typically use servers such as Gunicorn or Nginx to handle larger traffic loads.

Overall, Flask provides a simple yet powerful foundation for building web backends, REST APIs, and microservices in Python, making it a popular framework among backend developers, data engineers, and machine learning engineers who need to deploy applications quickly.

