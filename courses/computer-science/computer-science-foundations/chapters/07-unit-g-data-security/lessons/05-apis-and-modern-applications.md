---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH07-L05
title: "APIs and Modern Applications: The Contracts That Let Software Talk"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH07
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 45
order: 5
tags: "api,endpoint,request,response,json,rest,http-methods,crud,client-server,frontend-backend-database,api-keys,jwt,api-versioning,fastapi-preview"
original_slug: "apis-and-modern-applications"
---

**Summary.** Part 27 taught that interfaces — contracts — are what make software changeable. This part takes interfaces across the network. An API is how a phone app reaches a server, how a website reaches its database, and how one company's software reaches another's. You will meet endpoints, requests, responses, JSON, and REST — and then trace one complete journey from a button click all the way to the database and back.
**Prerequisites.** label: Part 22 — clients, servers, ports; subjectSlug: computer-science-foundations; tutorialSlug: computer-networking-fundamentals; label: Part 23 — HTTP methods and status codes; subjectSlug: computer-science-foundations; tutorialSlug: internet-fundamentals-web-http-https-url; label: Part 24 — CRUD operations; subjectSlug: computer-science-foundations; tutorialSlug: databases-fundamentals-sql-nosql; label: Part 27 — interfaces as contracts; subjectSlug: computer-science-foundations; tutorialSlug: abstraction-software-architecture

**Learning objectives.** By the end of this lesson you should be able to:
- What an API is — in both senses of the word
- Clients, servers, endpoints, and resources
- Requests and responses in the API world
- HTTP methods mapped to CRUD
- JSON: structure, syntax, and why it won
- REST: the dominant API design style
- The full frontend → API → backend → database journey
- API authentication: keys and tokens
- Documentation and versioning
- Why modern applications are compositions of APIs

---

# APIs and Modern Applications: The Contracts That Let Software Talk

## 28.1 What Is an API?

**API (Application Programming Interface):** A defined set of rules specifying how one piece of software can request services or data from another — what operations are available, how to ask for them, and what answers to expect. An API is a contract between two pieces of software.

The word is actually used in two related senses:

- **API as any software contract** — In the broad sense, any boundary through which code talks to other code is an API. The functions a library offers you are its API. The operating system's system calls (Part 20) are an API. When Part 27 said "interfaces are contracts," it was describing APIs in this general sense.
- **API as a network service (web API)** — In everyday usage, "API" usually means a **web API**: a service reachable over HTTP that accepts requests and returns data — typically JSON. This is the sense used in this part.

> analogy: Real-World Analogy A restaurant. You — the customer, the client — do not walk into the kitchen and start cooking. You interact through a contract: the menu lists exactly what you may order. The waiter carries your request to the kitchen, the kitchen prepares it, and the waiter brings back your food. You never needed to know how the kitchen works — only the menu and the rules of ordering. The menu is the API's documentation. The waiter is the API. The kitchen is the backend. The pantry is the database.

APIs matter because they turn software capabilities into services anyone can consume. The same backend API can serve a website, an iPhone app, an Android app, a smartwatch, and a partner company's system — all at once, through one contract.

## 28.2 Endpoints: Where Operations Live

A web API exposes its capabilities at specific addresses called **endpoints**.

**Endpoint:** A specific URL where an API can be contacted to perform one particular operation or access one particular resource.

An endpoint is built from a base address plus a path — exactly like the URLs from Part 23:

```text
https://api.bookstore.com  /books/42/reviews
└──────────┬───────────┘  └────────┬────────┘
        base URL                 path
   (where the API lives)   (which operation/resource)
```

The things an API manages are called **resources**:

**Resource:** A thing the API provides access to — a user, a book, an order, a review. Resources are the nouns of an API, and endpoints are their addresses.

For our bookstore, the resources and endpoints might be:

```text
/books            → the collection of all books
/books/42         → the one book whose ID is 42
/books/42/reviews → the reviews belonging to book 42
/cart             → the current user's shopping cart
/orders           → the current user's orders
```

Notice the pattern: collections are plural (`/books`), individual items are addressed by identifier (`/books/42`), and relationships nest (`/books/42/reviews`). This naming style belongs to REST, which we formalize in 28.5.

## 28.3 Requests and Responses: The API Conversation

Every API interaction is one HTTP request followed by one HTTP response — the model from Part 23, now with structure.

### The Request

```text
POST /cart/items HTTP/1.1          ← method + endpoint
Host: api.bookstore.com            ← headers
Content-Type: application/json
Authorization: Bearer eyJhbGci...

{                                  ← body (JSON)
  "book_id": 42,
  "quantity": 1
}
```

- Method: what kind of action is requested (GET, POST, …).
- Endpoint: which resource and operation.
- Headers: metadata — the data format, authentication credentials, and more.
- Body: the data being sent (present in some methods, absent in others).

### The Response

```text
HTTP/1.1 201 Created               ← status code
Content-Type: application/json

{                                  ← body (JSON)
  "cart_item_id": 918,
  "book_id": 42,
  "quantity": 1,
  "added_at": "2026-02-11T09:30:00Z"
}
```

- Status code: the outcome in one number — Part 23's groups (2xx success, 4xx client error, 5xx server error) apply exactly.
- Headers: metadata about the response.
- Body: the data returned — the created item, the requested list, or an error explanation.

### Methods Meet CRUD

Here is where Part 23 (HTTP methods) and Part 24 (CRUD) join hands. Each HTTP method maps naturally to a CRUD operation on a resource:

*HTTP methods as CRUD on resources*
| HTTP method | CRUD operation | Example | Meaning | Typical success code |
|---|---|---|---|---|
| GET | Read | `GET /books/42` | Fetch book 42; change nothing | 200 OK |
| POST | Create | `POST /orders` | Create a new order | 201 Created |
| PUT / PATCH | Update | `PATCH /users/7` | Modify user 7's details | 200 OK |
| DELETE | Delete | `DELETE /cart/items/918` | Remove item 918 from the cart | 204 No Content |

> important: Key idea: The method says what to do ; the endpoint says to what . This division is why one URL can support four different operations, and why APIs read so uniformly once you learn the pattern.

A few API-specific status codes worth memorizing:

- 201 Created — a POST succeeded and made something new.
- 204 No Content — success with nothing to return (common for DELETE).
- 400 Bad Request — the request itself is malformed or invalid.
- 401 Unauthorized — "I don't know who you are." Authentication missing or failed.
- 403 Forbidden — "I know you, but you may not do that." Authorization failed.
- 404 Not Found — no such resource at that endpoint.
- 429 Too Many Requests — the caller is being rate-limited.

Note how 401 and 403 mirror Part 25 exactly: authentication (who you are) before authorization (what you may do).

## 28.4 JSON: The Language of API Data

Requests and responses need a data format both sides can write and read, regardless of programming language. The winner is **JSON**.

**JSON (JavaScript Object Notation):** A lightweight text format for structured data, built from two structures: **objects** (key–value pairs in curly braces) and **arrays** (ordered lists in square brackets). Despite its name, JSON is language-independent — every major language can read and produce it.

An object — one resource:

```json
{
  "id": 42,
  "title": "The Structure of Scientific Revolutions",
  "author": "Thomas Kuhn",
  "price": 18.5,
  "in_stock": true
}
```

An array — a list of resources:

```json
[
  { "id": 42, "title": "The Structure of Scientific Revolutions" },
  { "id": 57, "title": "Clean Architecture" },
  { "id": 89, "title": "Designing Data-Intensive Applications" }
]
```

The rules are few:

- Keys are strings in double quotes.
- Values can be strings, numbers, booleans, objects, arrays, or null .
- Objects nest inside objects and arrays freely.

Why did JSON win? Three reasons:

1. Human-readable: you can look at it and understand it — unlike binary formats.
1. Machine-parseable: every language has a built-in JSON parser; converting text into objects is one line of code.
1. Universal: it became the common tongue — a Python backend, a JavaScript frontend, and a Java mobile app all exchange JSON without ceremony.

The conversion between in-memory objects and transmitted text has a name: **serialization** (objects to text) and **deserialization** (text back to objects). Every API does this constantly, on both ends.

## 28.5 REST: The Style That Organized APIs

**REST (Representational State Transfer):** An architectural style for designing web APIs, defined in 2000 by Roy Fielding. REST APIs organize everything around resources, use URLs to identify them, HTTP methods to act on them, and standard status codes to report results.

The core REST principles, in plain terms:

1. Resources, identified by URLs: every thing of interest has an address — /books/42 , not an action.
1. Verbs come from HTTP: the URL stays a noun; the method supplies the verb. You do not write /getBook or /deleteBook — you write GET /books/42 and DELETE /books/42 .
1. Stateless: every request carries all the information needed to understand it — usually a token proving who is calling. The server keeps no memory between requests (Part 23's statelessness, applied by design).
1. Representations: the server sends a representation of the resource — typically JSON — not the resource itself.

A complete RESTful picture of one resource:

*CRUD on the books resource, REST style*
| Goal | Request | Success code |
|---|---|---|
| List all books | `GET /books` | 200 |
| Get one book | `GET /books/42` | 200 |
| Add a book | `POST /books` (body: the new book) | 201 |
| Update a book | `PUT /books/42` (body: new values) | 200 |
| Delete a book | `DELETE /books/42` | 204 |

> tip: Reading a REST API: Once you know REST, you can guess an unfamiliar API's shape before reading its documentation. See /users ? Expect GET /users to list, POST /users to create, GET /users/7 to fetch, and so on. Uniformity is REST's gift to every developer.

## 28.6 The Full Journey: Frontend → API → Backend → Database

Time to connect every layer. Back to Part 27's bookstore: Alice clicks **"Add to Cart"** on book 42.

```text
┌──────────────┐   JSON over HTTPS   ┌──────────────┐
│   Frontend   │ ──────────────────→ │     API      │
│ (browser /   │                     │  (contract:  │
│  mobile app) │ ←────────────────── │  endpoints)  │
└──────────────┘    JSON response    └──────┬───────┘
                                            │
                                     ┌──────┴───────┐
                                     │   Backend    │
                                     │ (business    │
                                     │  logic)      │
                                     └──────┬───────┘
                                            │ SQL
                                     ┌──────┴───────┐
                                     │   Database   │
                                     └──────────────┘
```

### Step by step: the add-to-cart journey

1. **1. The frontend acts** The browser app reacts to the click. It knows the API contract: to add an item, send `POST /cart/items` with the book and quantity in JSON. It builds that request, attaches Alice's authentication token, and sends it over HTTPS.
1. **2. The API receives and checks** The API layer receives the request at its endpoint. First questions: Is the token valid? (authentication — who is calling). Is this Alice's own cart? (authorization — what may she touch). Is the JSON well-formed and complete? (validation). Any failure stops here with a 4xx status.
1. **3. Business logic runs** The backend applies the rules: Does book 42 exist? Is it in stock? Is there a per-customer quantity limit? This is the business layer from Part 27 doing its job.
1. **4. The database writes** The backend issues SQL (Part 24): insert a cart item row linked to Alice's user ID and book 42. The DBMS enforces keys and integrity.
1. **5. The response returns** The backend builds a JSON response — the new cart item with its ID — and returns it with status `201 Created`.
1. **6. The frontend updates** The browser receives the response, updates the cart icon's count, and perhaps shows "Added to cart." Alice sees instant feedback — though a request crossed four layers and came back.

> important: Key idea: Every modern application is this diagram, repeated thousands of times per minute. Social feeds, banking apps, games, streaming services — all of them are frontends having structured JSON conversations with backends that guard databases behind APIs. Master this one journey and you understand the skeleton of the software industry.

## 28.7 Authentication for APIs: Keys and Tokens

A website remembers you with cookies (Part 23). But APIs serve many kinds of clients — apps, servers, partner systems — and need explicit, portable proof of identity. Two dominant mechanisms:

- **API key** — A long secret string identifying the calling application — like a password for a program. Simple and common for service-to-service calls. The key says *which application* is calling; rates and permissions attach to it.
- **Token (JWT — JSON Web Token)** — A signed piece of data issued after a user logs in, containing claims about that user (their ID, roles, expiration time) and a cryptographic signature. The API verifies the signature on every request — proving the token is genuine and untampered, without asking the login system again.

The request carries its credentials in a header:

```text
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

Notice the security concepts from Part 25 at work: authentication proves identity (valid token), authorization checks rights (can this user delete that resource?), signatures provide integrity (tampering breaks the token), and HTTPS provides confidentiality (tokens cannot be stolen in transit).

> warning: Warning: A token or API key is a password in disguise. Never place keys in URLs (they leak into logs and history), never publish them in public code, and treat leaked keys as compromised — revoke and rotate them immediately.

## 28.8 Documentation and Versioning

An API's users are developers — so its documentation is its user interface. Good API docs show every endpoint, its methods, parameters, request and response examples, and possible errors. Teams that publish clear docs see their APIs adopted; teams that don't, field endless questions instead.

APIs also face the change problem from Part 26 at the contract level. When a breaking change is unavoidable, professional APIs **version** themselves:

```text
https://api.bookstore.com/v1/books   ← current contract
https://api.bookstore.com/v2/books   ← new contract,
                                       old one kept alive
```

Old clients keep talking to `v1`; new clients adopt `v2`. This is semantic versioning's MAJOR-bump logic (Part 26) applied to whole services: breaking changes get a new version, never a silent surprise.

## 28.9 A World Built of APIs

Finally, zoom out. Modern applications are rarely built entirely from scratch — they are **compositions of APIs**:

- A weather app composes a location API with a forecast API.
- A shop composes a payments API, a shipping API, and an email API.
- "Log in with Google" is one app consuming another's authentication API.
- An AI assistant sends text to an LLM API and receives generated language back — the pattern at the heart of modern AI engineering, explored in Parts 33 and 34.

The frontend → API → backend → database diagram of 28.6 is fractal: each box can itself be another team's API, and another's beneath that. The software world is a web of contracts — which is exactly why the interface ideas of Part 27 matter so much.

## Where This Knowledge Is Used Later

- Dedicated API / FastAPI course — this part's concepts become hands-on construction: building real endpoints, validation, and docs.
- Backend engineering — designing, securing, and scaling APIs is the core of the job.
- Full-stack development — the frontend/backend boundary is always an API.
- System design (Part 32) — services communicate through APIs; contracts define system boundaries.
- AI engineering (Parts 33–34) — LLMs are consumed through APIs; RAG systems and agents are API compositions.
- Interviews — "Design a REST API for X" is a standard question; knowing methods, status codes, and resource design is expected.

## Common Beginner Mistakes

1. Mistake: Putting verbs in endpoints: /getUsers , /createOrder . **Why it happens:** It reads like a function name. **Better approach:** URLs name resources; HTTP methods supply the action. `GET /users`, `POST /orders`. This keeps the API uniform and predictable.
1. Mistake: Using GET for actions that change data. **Why it happens:** GET is easy to trigger — even by accident. **Better approach:** GET must be safe: fetch only, change nothing. Changes belong to POST/PUT/PATCH/DELETE — because GET requests get cached, prefetched, retried, and crawled. A GET that deletes something *will* delete something someday.
1. Mistake: Returning 200 for everything, with errors hidden in the body. **Why it happens:** It is quicker to implement. **Better approach:** Status codes are the API's universal diagnostic language (Part 23). 404 for missing, 401/403 for identity problems, 400 for invalid input, 500 for internal failure. Clients — and monitoring systems — rely on them.
1. Mistake: Treating "the API" and "the backend" as synonyms. **Why it happens:** They live in the same place. **Better approach:** The API is the contract — the surface. The backend is what stands behind it: business logic, databases, queues. One backend can expose several APIs; one API can route to many backends.
1. Mistake: Changing a live API's contract silently. **Why it happens:** The change looks small from the inside. **Better approach:** An API is a promise to every client. Rename a field and every client breaks. Add fields freely; remove or rename them only through a new version with notice and migration time.

## Check Your Understanding

### Practical Questions

1. Define an API in one sentence, using the word "contract."
1. In the restaurant analogy, match: client, API, documentation, backend, database.
1. What are the four parts of an HTTP request?
1. Why did JSON become the language of APIs?
1. Name the four REST principles in your own words.
1. What status code should a successful creation return? A forbidden action? A missing resource?
1. What is the difference between an API key and a JWT?
1. Why do APIs version themselves instead of changing in place?

### Exercises (answers below)

1. Design REST endpoints for a music app with artists and albums (albums belong to artists): list all artists, get artist 7, list artist 7's albums, add an album.
1. Write a JSON object for a user: id 5, name "Priya", email, member since 2024, premium status true, and an array of two favorite genres.
1. Match each client goal to method + endpoint: (a) remove a review with id 99, (b) update the quantity of cart item 918, (c) fetch all reviews of book 42, (d) create a review for book 42.
1. A client receives 401. A second client receives 403 on the same endpoint. Explain the difference in their situations.

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>
                        <code>GET /artists</code>,
                        <code>GET /artists/7</code>,
                        <code>GET /artists/7/albums</code>,
                        <code>POST /artists/7/albums</code> (or
                        <code>POST /albums</code> with artist id in the
                        body — both are defensible REST).
                    </li>
                    <li>
                        <pre><code class="language-json">
{
  "id": 5,
  "name": "Priya",
  "email": "priya@example.com",
  "member_since": 2024,
  "premium": true,
  "favorite_genres": ["jazz", "classical"]
}
                        </code></pre>
                    </li>
                    <li>
                        (a) <code>DELETE /reviews/99</code>,
                        (b) <code>PATCH /cart/items/918</code>,
                        (c) <code>GET /books/42/reviews</code>,
                        (d) <code>POST /books/42/reviews</code>.
                    </li>
                    <li>
                        401: the API does not know who the first client
                        is — missing, expired, or invalid credentials.
                        403: the API knows the second client perfectly,
                        but their identity lacks the rights for this
                        action. Authentication failed vs authorization
                        failed — Part 25's distinction in action.
                    </li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Find a public API (a weather or facts API works well). Send a GET request from your browser and read the raw JSON. Identify the endpoint, the resource, and the status code.
1. Take the bookstore journey from 28.6 and rewrite it for "Alice places her order" — naming the method, endpoint, request body, the checks the API performs, the SQL involved, and the response code.
1. Sketch the API composition of an app you use daily: which boxes are its own backend, and which are external APIs (payments, maps, login, notifications)?

## Summary

- An API is a contract: what operations a piece of software offers, how to request them, and what to expect back.
- Endpoints are the addresses of operations; resources are the nouns they act upon.
- Requests carry a method, endpoint, headers, and optional body; responses return a status code, headers, and body.
- HTTP methods map cleanly to CRUD: GET reads, POST creates, PUT/PATCH updates, DELETE removes.
- JSON is the universal data language of APIs: readable, parseable, language-independent.
- REST organizes APIs around resources, standard methods, stateless requests, and standard status codes.
- Every modern application is the same journey: frontend → API → backend → database, and back.
- APIs authenticate with keys and signed tokens; the padlock of identity and permission from Part 25 applies fully.
- Documentation is the API's user interface; versioning protects its promises.
- The software world is a composition of APIs — including the LLM APIs that power modern AI.

## Learning Objectives (recorded)

- What an API is — in both senses of the word
- Clients, servers, endpoints, and resources
- Requests and responses in the API world
- HTTP methods mapped to CRUD
- JSON: structure, syntax, and why it won
- REST: the dominant API design style
- The full frontend → API → backend → database journey
- API authentication: keys and tokens
- Documentation and versioning
- Why modern applications are compositions of APIs

## Key Takeaways (recorded)

- URLs are nouns; HTTP methods are verbs — together they form the grammar of REST.
- Status codes are the API's honest report card; never lie with 200.
- The frontend → API → backend → database pipeline is the skeleton of the modern software industry.
- An API is a promise. Add freely; break only by version.

## Self-Assessment (recorded)

- Define an API and explain the waiter analogy completely?
- Design REST endpoints for a new resource?
- Read and write JSON fluently?
- Map every CRUD operation to its method and expected status code?
- Trace a user action through all four layers and back?
- Explain how API keys and JWTs differ and where each fits?
- Explain why APIs version instead of changing in place?

