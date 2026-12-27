---
lesson_id: PYTHON-ENGINEERING-CH04-L02
title: "How the Web Works"
chapter_id: PYTHON-ENGINEERING-CH04
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 13
order: 2
tags: "python-mastery"
original_slug: "chapter-38-how-the-web-works"
---

**Summary.** Every time you open a website, a complex process happens behind the scenes. Understanding this process is essential for backend developers because it explains how clients, servers, and networks communicate. Modern applications rarely work in isolation.…
**Prerequisites.** None recorded.

---

# How the Web Works

## Concept Explanation

Every time you open a website, a complex process happens behind the scenes. Understanding this process is essential for backend developers because it explains how clients, servers, and networks communicate.

The web works using a client–server architecture.

- Client → The user's device (browser or mobile app)

- Server → The machine that stores and processes website data

When a user enters a website address in a browser, the browser sends a request to a server, and the server sends back a response containing the requested content.

This communication happens using the HTTP protocol.

## What Happens When You Type a URL

### Example URL:

```py
https://www.example.com
```

### Several steps occur:

- Browser checks cache for the website.

- Browser sends request to DNS server to find the IP address.

- DNS returns the IP address of the web server.

- Browser sends an HTTP request to the server.

- Server processes the request.

- Server sends an HTTP response.

- Browser renders the webpage.

This entire process happens in milliseconds.

## URL Structure

A URL contains multiple components.

### Example:

```py
https://www.example.com/products
```

### Parts of a URL:

The protocol tells the browser how to communicate with the server.

## DNS (Domain Name System)

### Humans use domain names such as:

### google.comamazon.com

### But servers use IP addresses such as:

### 142.250.190.14

DNS acts like a phone directory that converts domain names into IP addresses.

### Example process:

### google.com → DNS lookup → 142.250.190.14

Without DNS, users would need to remember numeric IP addresses.

## HTTP Protocol

HTTP stands for Hypertext Transfer Protocol.

It defines how browsers and servers communicate.

### Example request:

### GET /index.html HTTP/1.1Host: example.com

### The server responds with:

### HTTP/1.1 200 OKContent-Type: text/html

HTTP is the foundation of web communication.

## HTTPS (Secure HTTP)

HTTPS is the secure version of HTTP.

It uses encryption (SSL/TLS) to protect data transmitted between the browser and server.

### Example uses of HTTPS:

- online banking

- login systems

- e-commerce transactions

HTTPS prevents attackers from intercepting sensitive data.

## HTTP Request Methods

HTTP provides several request methods.

### Example:

### GET /users

This request retrieves a list of users.

## HTTP Response Codes

Servers return status codes indicating the result of a request.

### Common response codes:

### Example:

### HTTP/1.1 404 Not Found

This means the requested resource does not exist.

## Client–Server Architecture

The web uses a client–server model.

### Client (Browser) ↓Internet ↓Web Server ↓Database

### Example workflow:

- User requests product page.

- Server queries database.

- Server returns product data.

- Browser displays webpage.

## Web Servers

A web server processes requests from clients.

### Common web servers:

### ApacheNginxGunicorn

These servers host web applications and deliver content to users.

## Backend Application Role

A backend application sits between the client and the database.

### Example architecture:

### Browser ↓API Server (Flask / FastAPI) ↓Database

### The backend application:

- processes requests

- applies business logic

- retrieves data from database

- sends response to client

## Example Request Flow

Example: user opens a product page.

### User → Browser → Server → Database

### Steps:

- User visits /products.

- Browser sends request.

- Server queries product database.

- Server returns JSON data.

- Browser displays products.

## Real-World Example

### Example request:

```py
GET https://api.shop.com/products
```

### Server response:

```py
[ {"id":1,"name":"Laptop","price":1000}, {"id":2,"name":"Phone","price":700}]
```

The frontend then displays this information.

## Caching

To improve speed, browsers and servers use caching.

Caching stores frequently used data so it can be reused without contacting the server again.

### Example cached items:

### ImagesStylesheetsJavaScript files

Caching significantly improves website performance.

## Load Balancing

Large websites receive millions of requests.

To handle this load, requests are distributed across multiple servers using load balancers.

### Architecture example:

### Users ↓Load Balancer ↓ ↓ ↓Server1 Server2 Server3

This ensures high availability and performance.

## Common Mistakes Beginners Make

Confusing frontend and backend roles.

Thinking websites directly connect to databases.

Ignoring HTTP request methods.

Not understanding client-server architecture.

## Interview Questions

### Common interview questions include:

- What happens when you type a URL in a browser?

- What is DNS?

- Difference between HTTP and HTTPS?

- What is client–server architecture?

- What are HTTP status codes?

### Example question:

Explain the complete flow of loading a webpage.

Expected answer includes DNS lookup, HTTP request, server processing, and browser rendering.

## Practice Questions

- What is DNS and why is it needed?

- Explain HTTP request and response.

- What is the difference between HTTP and HTTPS?

- What is a web server?

- Explain client–server architecture.

## Mini Project Idea

Create a simple diagram explaining web architecture.

### Browser ↓API Server ↓Database

Write a short explanation of how data flows through the system.

## Key Takeaways

The web works through communication between clients and servers using HTTP.

### Important concepts include:

URL structureDNS resolutionHTTP protocolClient–server architectureWeb serversBackend applications

Understanding how the web works is fundamental for backend development, as it explains how applications deliver data and services over the internet.

## Summary

The web operates using a client–server architecture, where a client (such as a web browser or mobile app) sends requests to a server, and the server processes those requests and returns responses. This communication allows users to access websites, applications, and online services.

When a user types a URL into a browser, several steps occur behind the scenes. First, the browser checks its cache to see if the page has already been stored locally. If not, the browser contacts a DNS (Domain Name System) server to convert the domain name into an IP address, which identifies the web server hosting the site.

After receiving the IP address, the browser sends an HTTP request to the server. The server processes the request, often interacting with a database or backend application to retrieve the necessary data. The server then sends an HTTP response back to the browser containing the requested content, such as HTML, JSON data, images, or other resources.

The HTTP protocol defines how these requests and responses are structured. It includes methods such as GET, POST, PUT, and DELETE, which specify the type of operation being performed. Servers also return status codes such as 200 (success), 404 (not found), or 500 (server error) to indicate the outcome of a request.

For security, many websites use HTTPS, which encrypts communication between the browser and server using SSL/TLS to protect sensitive data like passwords and payment information.

In modern web systems, backend applications handle the logic between the client and the database. These applications process requests, apply business rules, retrieve or update data in databases, and send responses back to the client.

Technologies such as web servers, caching mechanisms, and load balancers help ensure that websites can handle large numbers of users efficiently while maintaining fast performance.

Understanding how the web works is essential for backend developers because it explains how requests travel across the internet, how servers process them, and how web applications deliver content to users.

## Chapter 34

## REST & API Design Principles

## Introduction

Modern applications rarely work in isolation.

Websites, mobile apps, and software systems constantly communicate with servers to send and receive data.

This communication is usually done through APIs (Application Programming Interfaces).

A REST API is the most common architecture used to build web services that allow clients to interact with servers.

Example:

Mobile App → API → DatabaseWebsite → API → Server

REST APIs allow applications to request data, send data, update data, and delete data.

## What is an API

An API (Application Programming Interface) is a set of rules that allows different software systems to communicate.

### Example analogy:

### Restaurant

- Customer → Client

- Waiter → API

- Kitchen → Server

### Process:

Customer orders food↓Waiter sends order to kitchen↓Kitchen prepares food↓Waiter delivers food

### Similarly:

### Client sends request↓API processes request↓Server returns response

## What is REST

REST (Representational State Transfer) is an architectural style used to design web APIs.

### REST APIs follow simple principles:

Use HTTP methodsUse URLs to identify resourcesReturn structured responses (JSON)Remain stateless

### REST APIs are popular because they are:

### SimpleScalableEasy to understandWidely supported

## REST Architecture

### Typical REST architecture:

### Client ↓HTTP Request ↓API Server ↓Database ↓HTTP Response ↓Client

### Example flow:

User opens product page↓Website sends API request↓Server retrieves product data↓API returns JSON response

## URL Structure

Every REST API uses URLs to represent resources.

### Example:

```py
https://example.com/products
```

### Breakdown:

### Explanation:

Protocol → Communication methodDomain → Server addressPath → Resource being accessed

## Resources in REST APIs

A resource is any data entity accessible through the API.

### Examples:

### UsersProductsOrdersPayments

### Example endpoints:

### /users/products/orders

Each endpoint represents a collection of resources.

## HTTP Methods

REST APIs use HTTP methods to perform operations on resources.

## Example API Operations

### Example resource:

### /products

### Operations:

### GET /products

Retrieve all products.

### POST /products

Create a new product.

### PUT /products/5

Update product with ID 5.

### DELETE /products/5

Remove product with ID 5.

## HTTP Status Codes

Servers respond with status codes that indicate request results.

### Example response:

### HTTP/1.1 200 OK

### Meaning:

### Request processed successfully

## Request and Response

Communication between client and server happens through requests and responses.

### Example request:

### GET /products HTTP/1.1Host: example.com

### Example response:

```py
[ {"id":1,"name":"Laptop","price":1000}, {"id":2,"name":"Phone","price":700}]
```

Responses are usually returned in JSON format.

## JSON Format

JSON (JavaScript Object Notation) is the most common API data format.

### Example JSON:

```py
{ "id": 1, "name": "Laptop", "price": 1000}
```

### Benefits of JSON:

### LightweightEasy to readLanguage independentWidely supported

## Stateless Communication

REST APIs are stateless.

### This means:

Each request contains all necessary information.The server does not store client session state.

### Example:

### Request 1 → IndependentRequest 2 → Independent

This improves scalability.

## REST Endpoint Design

Good REST endpoints follow clear naming conventions.

### Good example:

### /users/users/10/products/orders

### Avoid:

### /getUsers/createProduct

REST APIs should use nouns instead of verbs.

## Example REST API

### Example: E-commerce API

### Endpoints:

### GET /productsGET /products/5POST /productsPUT /products/5DELETE /products/5

These operations manage the product resource.

## Example Using Python

### Example API using Flask:

```py
from flask import Flask, jsonifyapp = Flask(__name__)products = [ {"id":1,"name":"Laptop"}, {"id":2,"name":"Phone"}]@app.route("/products")def get_products(): return jsonify(products)app.run()
```

This API returns a list of products.

## Security in APIs

APIs must protect sensitive data.

### Common security methods include:

### API keysAuthentication tokensOAuthJWT

### Example protected endpoint:

### GET /user/profileAuthorization: Bearer token

## Versioning APIs

APIs may evolve over time.

Versioning prevents breaking existing applications.

### Example:

### /api/v1/products/api/v2/products

This allows new features without affecting old clients.

## Best Practices for REST APIs

### Good API design principles include:

Use clear resource namesUse appropriate HTTP methodsReturn meaningful status codesUse JSON responsesFollow consistent naming conventions

These practices improve maintainability and usability.

## Common Mistakes

### Common API design mistakes include:

Using verbs in URLsReturning unclear error messagesIgnoring status codesInconsistent endpoint naming

Good API design improves developer experience.

## Interview Questions

- What is a REST API?

- What are HTTP methods?

- What is the difference between GET and POST?

- What does HTTP status code 404 mean?

- Why are REST APIs stateless?

## Practice Questions

- Design an API for managing users.

- Write REST endpoints for an e-commerce system.

- Explain the role of HTTP methods in REST APIs.

- What are the advantages of JSON responses?

- Why is API versioning important?

## Mini Project

## Simple Product API

### Example:

```py
from flask import Flask, jsonifyapp = Flask(__name__)products = [ {"id":1,"name":"Laptop"}, {"id":2,"name":"Phone"}]@app.route("/products")def get_products(): return jsonify(products)app.run()
```

This simple API returns product data.

## Key Takeaways

REST APIs are the foundation of modern backend systems.

### Key concepts include:

HTTP methodsResource-based URLsJSON responsesStateless communicationHTTP status codes

Understanding REST APIs is essential for backend developers and data engineers.

## Summary

REST (Representational State Transfer) is a design approach used to build web APIs that allow different systems to communicate over the internet. A REST API enables applications such as web browsers, mobile apps, and other services to send requests to a server and receive responses, usually in JSON format.

REST APIs operate over the HTTP protocol and use standard request methods to perform actions on resources. The most common HTTP methods are GET for retrieving data, POST for creating new data, PUT or PATCH for updating data, and DELETE for removing data.

In REST architecture, data entities such as users, products, or orders are treated as resources, each accessible through a specific URL called an endpoint. For example, /users might return a list of users, while /users/10 returns details of a specific user.

REST APIs follow several important principles. They maintain client–server separation, where the frontend and backend operate independently. They are also stateless, meaning each request contains all information needed for the server to process it. This design makes APIs easier to scale and maintain.

Responses from REST APIs include HTTP status codes that indicate the result of the request, such as 200 for success, 404 for a resource not found, or 500 for server errors.

REST APIs commonly use JSON (JavaScript Object Notation) because it is lightweight, easy to read, and compatible with most programming languages.

Good API design also includes practices such as clear endpoint naming, versioning of APIs, proper error handling, and secure authentication methods such as API keys or JWT tokens.

Because modern applications rely heavily on communication between services, REST APIs form the foundation of web development, cloud services, mobile applications, and microservice architectures.

