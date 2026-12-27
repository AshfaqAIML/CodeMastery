---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH02-L01
title: "Flask"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH02
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-13-flask"
---

**Summary.** Flask is one of the most popular Python web frameworks used for building web applications and APIs.
**Prerequisites.** None recorded.

---

# Flask

Flask is one of the most popular Python web frameworks used for building web applications and APIs.

In AI/ML engineering, Flask is widely used to deploy machine learning models and expose them through APIs.

### Interviewers frequently ask:

- What is Flask?

- Why is Flask used?

- What are Routes?

- How does Flask work?

- How do you build APIs using Flask?

- How is Flask used for ML deployment?

- Difference between Flask and FastAPI?

## What is Flask?

## Definition

### Flask is a lightweight Python web framework used to build:

- Web Applications

- REST APIs

- Machine Learning APIs

- Backend Services

Flask is written in Python and is known for its simplicity.

## Why It Is Used

Flask allows developers to create web servers and APIs with very little code.

## Easy Example

### Without Flask:

### Complex Web Server Setup

### With Flask:

### Few Lines Of Python Code

## Important Interview Questions

- What is Flask?

- Why is Flask used?

## Short Interview Answer

Flask is a lightweight Python framework used to build web applications and APIs.

## Quick Revision Sheet

### Flask↓Python Web Framework

## Why is Flask Important for AI/ML Engineers?

## Uses

### Deploy Models

### Build Prediction APIs

### Connect Frontend and Models

### Serve ML Predictions

### Create Web Dashboards

## Example

### User↓Flask API↓ML Model↓Prediction

## Important Interview Questions

- Why do AI/ML engineers use Flask?

## Short Interview Answer

Flask helps AI/ML engineers deploy machine learning models as APIs and web services.

## Flask Architecture

## Definition

Flask follows a simple request-response architecture.

## Workflow

### Client↓Request↓Flask Server↓Response↓Client

## Example

### User requests:

### /predict

Flask processes the request and returns a prediction.

## Important Interview Questions

- Explain Flask architecture.

## Short Interview Answer

Flask receives requests, processes them, and returns responses to clients.

## Quick Revision Sheet

### Request↓Flask↓Response

## Installing Flask

## Command

### pip install flask

## Verify Installation

### pip show flask

## Important Interview Questions

- How do you install Flask?

## Short Interview Answer

Flask can be installed using pip install flask.

## Your First Flask Application

## Example

from flask import Flaskapp = Flask(__name__)@app.route("/")def home(): return "Hello World"app.run()

## Output

### Hello World

## Important Interview Questions

- Explain a simple Flask application.

## Short Interview Answer

A Flask app defines routes and functions that handle incoming requests.

## What are Routes?

## Definition

Routes define URLs that users can access.

## Example

### @app.route("/")

Home page.

### @app.route("/about")

About page.

## Workflow

### URL↓Route↓Function↓Response

## Important Interview Questions

- What are Routes in Flask?

## Short Interview Answer

Routes map URLs to Python functions.

## Quick Revision Sheet

### URL↓Route↓Function

## Request and Response in Flask

## Request

Information sent by the client.

### Examples:

- Form Data

- JSON Data

- URL Parameters

## Response

Information returned by Flask.

### Examples:

- Text

- JSON

- HTML

## Workflow

### Client↓Request↓Flask↓Response

## Important Interview Questions

- What is a request?

- What is a response?

## Short Interview Answer

A request is data sent by a client, while a response is data returned by Flask.

## Returning JSON Responses

## Example

```py
from flask import jsonify@app.route("/user")def user(): return jsonify({ "name":"Kamraan", "role":"AI Engineer" })
```

## Output

```py
{ "name":"Kamraan", "role":"AI Engineer"}
```

## Important Interview Questions

- How do you return JSON in Flask?

## Short Interview Answer

JSON responses are returned using the jsonify() function.

## Quick Revision Sheet

### Python Data↓jsonify()↓JSON Response

## Handling POST Requests

## Definition

POST requests send data to the server.

## Example

### @app.route("/submit", methods=["POST"])

## Why It Is Used

Used when sending data.

### Examples:

- User Forms

- ML Predictions

- Login Requests

## Important Interview Questions

- Why are POST requests used?

## Short Interview Answer

POST requests send data from clients to servers.

## Building an API Using Flask

## Example

### Prediction API:

### @app.route("/predict")def predict(): return "Prediction"

## Workflow

### Client↓API Request↓Flask↓Prediction↓Response

## Important Interview Questions

- Can Flask be used for APIs?

## Short Interview Answer

Yes, Flask is commonly used to build REST APIs.

## Flask for Machine Learning Deployment

This is one of the most important interview topics.

## Workflow

### Train Model↓Save Model↓Load Model In Flask↓API Endpoint↓Prediction

## Example

### User sends:

### AgeSalary

Flask passes data to model.

### Model returns:

### Approved

## Important Interview Questions

- How is Flask used for ML deployment?

## Short Interview Answer

Flask exposes machine learning models through API endpoints that return predictions.

## Quick Revision Sheet

### Model↓Flask API↓Prediction

## Loading a Trained Model

## Example

```py
import joblibmodel = joblib.load("model.pkl")
```

## Why It Is Used

Loads a trained model into memory.

## Important Interview Questions

- How do you load a trained model?

## Short Interview Answer

Models are commonly loaded using joblib or pickle.

## Typical Flask ML Workflow

### Train Model↓Save Model↓Flask API↓Deploy↓Users

## Important Interview Questions

- Explain Flask deployment workflow.

## Short Interview Answer

Train and save a model, load it in Flask, expose an API endpoint, and deploy it.

## Flask vs Django

A common interview question.

## Important Interview Questions

- Difference between Flask and Django?

## Short Interview Answer

Flask is lightweight and flexible, while Django provides many built-in features.

## Quick Revision Sheet

### Flask↓SimpleDjango↓Feature Rich

## Flask vs FastAPI

Another important interview question.

## Important Interview Questions

- Difference between Flask and FastAPI?

## Short Interview Answer

FastAPI offers better performance and automatic validation, while Flask is simpler and widely used.

## Quick Revision Sheet

### Flask↓SimpleFastAPI↓Fast

## Advantages of Flask

## Definition

Benefits of Flask.

### Easy To Learn

### Lightweight

### Flexible

### Large Community

### ML Deployment Friendly

## Important Interview Questions

- Advantages of Flask?

## Short Interview Answer

Flask is lightweight, flexible, easy to learn, and well-suited for ML deployment.

## Quick Revision Sheet

### ✓ Simple✓ Flexible✓ Lightweight

## Limitations of Flask

## Definition

Challenges of Flask.

### Fewer Built-In Features

### More Manual Setup

### Less Scalable For Very Large Applications

## Important Interview Questions

- Limitations of Flask?

## Short Interview Answer

Flask requires more manual configuration compared to larger frameworks.

## Quick Revision Sheet

### ✗ Less Built-In✗ Manual Setup

## Frequently Asked Interview Questions

## Q1. What is Flask?

### Answer

A lightweight Python web framework.

## Q2. Why is Flask used?

### Answer

To build web applications and APIs.

## Q3. What are Routes?

### Answer

Mappings between URLs and Python functions.

## Q4. What is a Request?

### Answer

Data sent from a client to a server.

## Q5. What is a Response?

### Answer

Data returned by the server.

## Q6. How do you return JSON in Flask?

### Answer

Using jsonify().

## Q7. Can Flask build APIs?

### Answer

Yes, Flask is commonly used for REST APIs.

## Q8. How is Flask used in ML deployment?

### Answer

It exposes trained models through API endpoints.

## Q9. Difference between Flask and Django?

### Answer

Flask is lightweight; Django is feature-rich.

## Q10. Difference between Flask and FastAPI?

### Answer

FastAPI is faster and more modern, while Flask is simpler.

## Chapter 10.5 Quick Revision Sheet

Flask↓Python Web FrameworkCore Concepts:RoutesRequestsResponsesJSON APIsWorkflow:Client↓Request↓Flask↓ResponseML Deployment:Model↓Flask API↓PredictionComparison:Flask:SimpleFastAPI:Fast

## Ultimate Interview Cheat Sheet

FlaskDefinition:Lightweight Python FrameworkPurpose:Build APIs And Web AppsKey Components:RouteRequestResponseJSONML Workflow:Train Model↓Save Model↓Load In Flask↓Create API↓DeployAdvantages:SimpleFlexibleLightweightInterview Tip:Route=URL → Python Function

## Top Interview Questions from Chapter 10.5

- What is Flask?

- Why is Flask used?

- What are Routes?

- What is a Request?

- What is a Response?

- How do you return JSON in Flask?

- Can Flask build APIs?

- How is Flask used in ML deployment?

- Difference between Flask and Django?

- Difference between Flask and FastAPI?

### Model Answer

### How is Flask used in Machine Learning deployment?

A trained machine learning model is loaded into a Flask application. Flask creates API endpoints that accept input data, pass it to the model, and return predictions to users or applications.

### Progress Check

✓ Chapter 10.1 Git Fundamentals✓ Chapter 10.2 GitHub Fundamentals✓ Chapter 10.3 Docker✓ Chapter 10.4 APIs✓ Chapter 10.5 Flask

