---
lesson_id: SYSTEM-DESIGN-CH01-L01
title: "Chapter 1 — What Is System Design?"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 49
order: 1
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-1-what-is-system-design"
---

**Summary.** Many beginners think system design means: “Learn Redis, Kafka, Kubernetes, microservices, load balancers, and draw fancy architecture diagrams.” That is a misunderstanding.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should be able to explain:
- What a system is.
- What a software system is.
- What system design actually means.
- What a client is.
- What a server is.
- What a request and response are.
- What a database is.
- What a service is.
- What an API is.
- What architecture means.
- Why small programs and large systems are different.

---

# Chapter 1 — What Is System Design?

## Why This Matters

Many beginners think system design means:

“Learn Redis, Kafka, Kubernetes, microservices, load balancers, and draw fancy architecture diagrams.”

That is a misunderstanding.

Those technologies may be useful, but they are not the core skill.

The core skill is reasoning:

Given a problem, users, data, traffic, failures, and constraints, what structure should the software have?

System design matters because real software rarely runs in a perfect world.

In the real world:

- Many users may arrive at the same time.

- Networks may become slow or fail.

- Servers may crash.

- Databases may become bottlenecks.

- Data may need to be protected.

- Features may need to change without breaking everything.

- The system must remain understandable, operable, and affordable.

A program that works on your laptop is not the same as a system that serves thousands or millions of users.

System design teaches you how to bridge that gap.

## Prerequisites

For this chapter:

No prior System Design knowledge is required.

Basic programming knowledge is helpful but not mandatory.

You should ideally understand simple ideas such as:

- variables,

- functions,

- data structures,

- reading input,

- producing output,

- storing data somewhere.

If you do not know those yet, you can still read this chapter, but some examples will become clearer after basic programming practice.

# Start With a Real-World Problem

Imagine you build a small application called TaskTracker.

TaskTracker lets a user create tasks.

Example:

- Tasks:

- 1. Buy milk

- 2. Study system design

- 3. Call friend

At first, the application runs only on your laptop.

You store the tasks in a local file.

For personal use, this is fine.

It is simple.

It works.

It does not need complicated infrastructure.

Now suppose your friends want to use it.

Then your college club wants to use it.

Then a small company wants to use it for employee tasks.

Suddenly, your simple program faces new problems.

## Problem 1: Many Users Need Access at the Same Time

Your original program was designed for one user on one computer.

Now ten, hundred, or thousand users may want to use it at the same time.

Can your program handle that?

Maybe not.

## Problem 2: Data Must Be Shared Correctly

Suppose two users edit the same task list at the same time.

User A marks task 1 as done.

User B edits the title of task 1.

What should happen?

Should one change overwrite the other?

Should both changes survive?

Should the system prevent simultaneous edits?

These are system design questions.

## Problem 3: Data Must Not Disappear

If your laptop crashes, are the tasks lost?

If the file becomes corrupted, can users recover their data?

If the application restarts, does the data remain?

A real system needs durable storage.

## Problem 4: Users Are Not Sitting Next to Your Laptop

Your friends use their own phones or computers.

They are not directly running your local program.

Your program must be reachable from outside your machine.

That means something must listen for incoming requests over a network.

## Problem 5: Security Matters

Not everyone should see everyone else’s tasks.

You need to know:

- Who is the user?

- Is this user allowed to view this task?

- Is this user allowed to delete this task?

- Is this user allowed to assign this task to someone else?

Security cannot be an afterthought.

## Problem 6: Performance Matters

If opening the task list takes 10 seconds, users will complain.

If creating a task takes 5 seconds, the system feels broken.

You need to understand where delays come from.

## Problem 7: Failure Is Normal

Computers crash.

Networks disconnect.

Disks fill up.

External services fail.

Software bugs appear.

A system that works only when everything is perfect is not a robust system.

## The Main Lesson

Your original question was:

“How do I write a function to add a task?”

The new question becomes:

“How do I build a system that many users can rely on safely, quickly, and continuously?”

That is system design.

# Intuition

A system is a collection of parts that work together to achieve a goal.

Examples:

- A car is a system.

- A school is a system.

- A restaurant kitchen is a system.

- A website backend is a system.

A software system is a system where the important parts are:

- programs,

- data,

- computers,

- networks,

- storage systems,

- communication protocols.

System design is the process of deciding:

- What parts the system should have.

- What each part is responsible for.

- How the parts communicate.

- Where data is stored.

- How the system behaves when traffic grows.

- How the system handles failure.

- What trade-offs are acceptable.

A useful beginner definition:

System design is the art and discipline of organizing software components so that a system can meet its goals reliably, efficiently, and maintainably.

Another way to say it:

Programming tells a computer what to do.

System design decides how many computers, what data, and what rules are needed to do it reliably for many users.

# Core Concept

Let us build the vocabulary slowly.

We will introduce each term using this pattern:

Simple explanation → formal term → example → practical use

## 1. What Is an Application?

### Simple explanation

An application is software that does something for a user.

### Formal term

Application, or app.

### Example

A todo app, chat app, banking app, video streaming app, food delivery app.

### Practical use

When designing a system, the application defines the user-facing purpose.

But an application is not always the whole system.

For example, a chat application may include:

- the mobile app on your phone,

- the server that stores messages,

- the database that keeps conversation history,

- the notification service that alerts other users.

So the application is the product, but the system includes all supporting parts.

## 2. What Is a Component?

### Simple explanation

A component is a part of the system with a specific job.

### Formal term

Component, module, or subsystem.

### Example

In a food delivery system, components may include:

- user interface,

- order processing,

- payment processing,

- restaurant notification,

- delivery tracking,

- database.

### Practical use

System design often begins by dividing a large problem into smaller components.

But division must be meaningful.

A component should have a clear responsibility.

Bad example:

“Put everything in one giant component called `Main`.”

That may work for a tiny program, but it becomes difficult to maintain, scale, and debug.

Better example:

“Separate user authentication from order processing because they change for different reasons and have different security needs.”

However, separation has costs.

More components mean:

- more communication,

- more deployment complexity,

- more things that can fail,

- more operational overhead.

This is one of the first major lessons of system design:

Every architectural decision has benefits and costs.

## 3. What Is a Client?

### Simple explanation

A client is the part that asks for something.

### Formal term

Client.

### Example

Your web browser is a client.

Your mobile app is a client.

Another internal service asking for data can also be a client.

### Practical use

In backend system design, the client is often the user’s device or application.

But “client” does not always mean human-facing software.

A server can be a client when it asks another server for something.

Example:

`Order Service asks Payment Service to charge a card.`

Here:

- Order Service is the client.

- Payment Service is the server.

So client and server are roles, not fixed types of software.

## 4. What Is a Server?

This term confuses many beginners because people use “server” in two different ways.

### Meaning 1: Server as a computer

A server can be a physical or virtual computer that provides services to other computers.

Example:

A powerful computer in a data center running a website.

### Meaning 2: Server as software

A server can also be a program that listens for requests and responds to them.

Example:

A web server program that handles incoming requests.

### Formal definition for system design

In system design, when we say “server,” we usually mean:

A software component, running on one or more computers, that receives requests from clients and performs work.

### Example

A backend server may:

- receive a request to create a task,

- check that the user is logged in,

- validate the task text,

- save the task in a database,

- return a success response.

### Practical use

Servers are where much of the backend logic lives.

But a server is not magical.

It is just a program running on hardware with limits:

- CPU limit,

- memory limit,

- disk limit,

- network limit,

- operating system limits.

When we scale a system, we often care about whether the server program, the server machine, or both need more capacity.

## 5. What Is a Request?

### Simple explanation

A request is a message asking the system to do something.

### Formal term

Request.

### Example

When you click “Save Task,” your app may create a request like:

- Create a new task:

- Title: Study system design

- Priority: High

- Owner: user_123

### Practical use

In web systems, requests often use HTTP, but for now you can think of a request more generally:

A request is an instruction sent from a client to a server.

A good request usually contains enough information for the server to understand what to do.

For example:

- Which user is making the request?

- What action is requested?

- What data is needed?

- Is the request allowed?

Later, we will study web requests in detail.

For Chapter 1, remember:

Clients send requests. Servers process requests.

## 6. What Is a Response?

### Simple explanation

A response is the answer sent back after processing a request.

### Formal term

Response.

### Example

After saving the task, the server may respond:

- Success:

- Task ID: 987

- Created at: 2026-10-05 10:30:00

Or:

- Error:

- Task title cannot be empty.

### Practical use

Responses are not only data.

They also communicate status.

Did the request succeed?

Was it rejected?

Was there a server error?

Was the user not authorized?

A well-designed system gives clear responses so clients know what happened.

## 7. What Is a Service?

### Simple explanation

A service is a part of the system that provides a specific capability.

### Formal term

Service.

### Example

In a ride-sharing system, services may include:

- user service,

- ride service,

- driver service,

- payment service,

- location service,

- notification service.

### Practical use

The word “service” is often used when we want to emphasize business capability.

For example:

“The payment service is responsible for charging users.”

A service may be:

- a small part inside one application,

- a separate program running on its own server,

- a group of servers working together.

Do not confuse “service” with “microservice” yet.

A microservice is one architectural style of building services.

For now:

A service is a functional part of the system that does a specific job.

## 8. What Is a Database?

### Simple explanation

A database is a system for storing and retrieving data reliably.

### Formal term

Database.

### Example

A user table may store:

| user_id | email | created_at |
| --- | --- | --- |
| 1 | alice@example.com | 2026-01-01 |
| 2 | bob@example.com | 2026-01-02 |

A task table may store:

| task_id | user_id | title | status |
| --- | --- | --- | --- |
| 10 | 1 | Buy milk | open |
| 11 | 1 | Study system design | open |

### Practical use

Applications often need data to survive restarts.

If you store tasks only in memory, they disappear when the program stops.

A database helps with:

- persistence, meaning data survives restarts,

- structured querying, meaning you can ask for specific data,

- concurrency control, meaning multiple users can access data safely,

- durability, meaning data is not easily lost,

- relationships, meaning data can refer to other data.

A database is not just a file.

It is a specialized system for managing data.

However, not all data belongs in a traditional database.

For example:

- videos may be stored in object storage,

- temporary session data may be stored in a cache,

- logs may be stored in a log system,

- search indexes may be stored in a search engine.

So the broader term is data store.

A database is one type of data store.

## 9. What Is an API?

We will study APIs deeply later, but you need a basic definition now.

### Simple explanation

An API is a contract that defines how one part of a system can talk to another part.

### Formal term

Application Programming Interface, or API.

### Example

A task app may expose an API endpoint:

`POST /tasks`

Meaning:

Send a request to create a task.

The API defines:

- the endpoint,

- the method,

- the input format,

- the output format,

- the errors,

- the authentication rules.

### Practical use

APIs are boundaries.

They allow components to communicate without knowing each other’s internal details.

For example, the mobile app does not need to know exactly how the server stores tasks in the database.

It only needs to know the API.

This separation is powerful.

It allows you to change internals without breaking clients, as long as the API remains compatible.

## 10. What Is Architecture?

### Simple explanation

Architecture is the arrangement of system components and the rules for how they interact.

### Formal term

System architecture, software architecture, backend architecture.

### Example

A simple architecture:

`Client → Server → Database`

A slightly larger architecture:

```text
Mobile App → API Server → Database
                  ↓
            Notification Service


```
### Practical use

Architecture is not just boxes.

It answers:

- Which component owns which responsibility?

- Where is data stored?

- How do components communicate?

- What happens when traffic grows?

- What happens when a component fails?

- Which parts are critical?

- Which parts can be delayed or degraded?

A good architecture makes the system easier to understand, operate, scale, and evolve.

A bad architecture may work initially but become painful as the system grows.

## 11. What Are Functional Requirements?

A functional requirement describes what the system must do.

### Example

For TaskTracker:

- Users can create tasks.

- Users can update tasks.

- Users can delete tasks.

- Users can mark tasks as done.

- Users can assign tasks to other users.

Functional requirements define features.

## 12. What Are Non-Functional Requirements?

A non-functional requirement describes how well the system must behave.

### Example

For TaskTracker:

- Task creation should complete within 300 milliseconds for most requests.

- The system should remain available 99.9% of the time.

- The system should support 10,000 concurrent users.

- User data must be protected.

- Committed tasks must not be lost due to ordinary server failures.

Non-functional requirements are extremely important in system design.

Many beginners focus only on features.

But real systems and interviews care deeply about behavior under pressure.

## 13. Important System Qualities

Here are some terms you will hear often.

| Quality | Simple meaning | Example question |
| --- | --- | --- |
| Scalability | Can the system handle growth? | What happens when users increase from 1,000 to 1,000,000? |
| Availability | Is the system usable when needed? | What percentage of time is the app working? |
| Reliability | Does it behave correctly over time? | Does it avoid data loss and strange errors? |
| Performance | How fast and efficient is it? | How long does a request take? |
| Latency | Delay before response | Does the user wait 100ms or 2 seconds? |
| Throughput | Amount of work done per time | How many requests per second can it handle? |
| Fault tolerance | Can it survive failures? | If one server dies, does the whole system die? |
| Security | Is data and access protected? | Can one user see another user’s private tasks? |
| Maintainability | Can engineers change it safely? | Can we add a feature without breaking everything? |
| Observability | Can we understand what is happening inside? | Can we find why requests became slow? |
| Cost | Is the design economically reasonable? | Do we need expensive hardware for a tiny app? |

Do not memorize these yet.

Just understand that system design is not only about functionality.

It is about behavior, limits, and trade-offs.

# Important Terminology

Here is a compact terminology table for Chapter 1.

| Term | Plain explanation |
| --- | --- |
| System | A set of parts working together toward a goal |
| Software system | A system made of programs, data, computers, and communication |
| Application | Software that provides functionality to users |
| Component | A part of the system with a specific responsibility |
| Client | The part that sends a request |
| Server | The part that receives and processes requests |
| Request | A message asking the system to do something |
| Response | The answer returned after processing a request |
| Service | A system part that provides a specific capability |
| Database | A system for storing and retrieving data reliably |
| Data store | Any place where data is stored |
| API | A defined way for components to communicate |
| Architecture | The structure and interaction rules of system components |
| Backend | Server-side systems that handle logic, data, and integration |
| Frontend | User-facing interface, such as a web page or mobile app |
| Scale | Growth in users, traffic, data, or complexity |
| Bottleneck | The part that limits overall system performance |
| Failure | A component or process not working as expected |
| Trade-off | Losing one benefit to gain another |

# Mental Model

A useful beginner mental model is:

```text
User Action
    ↓
Client creates Request
    ↓
Server processes Request
    ↓
Server reads/writes Data
    ↓
Server sends Response
    ↓
Client shows Result

```

This is the heartbeat of many backend systems.

Let us expand it slightly.

- +------------------+

- User ---> | Client           |

- +------------------+

- |

- | request

- v

- +------------------+

- | Server           |

- +------------------+

- |

- | read/write

- v

- +------------------+

- | Data Store       |

- +------------------+

- |

- | result

- v

- +------------------+

- | Response         |

- +------------------+

- |

- v

- User

This model is simple, but extremely important.

Almost every backend system can be understood by asking:

- Who is the user or caller?

- What client sends the request?

- What server processes it?

- What data does it need?

- What response does it return?

- What can fail along the way?

# Architecture Diagram

Let us start with the smallest serious backend architecture.

## Minimal Backend Architecture

- [Client]

- |

- | request

- v

- [Server]

- |

- | query

- v

- [Database]

This diagram has three parts.

## 1. Client

The client is what the user interacts with.

Examples:

- web browser,

- mobile app,

- desktop application,

- another service.

Its job is to:

- collect user input,

- send requests,

- display responses.

## 2. Server

The server receives requests and applies business logic.

Business logic means the rules of the application.

For TaskTracker, business logic includes:

- a task must belong to a user,

- a task title cannot be empty,

- a user can only edit their own tasks,

- completed tasks may be archived.

The server is a good place for these rules because clients cannot be trusted.

A malicious or buggy client might send invalid data.

The server must protect the system.

## 3. Database

The database stores durable data.

For TaskTracker, it may store:

- users,

- tasks,

- task status,

- timestamps.

Its job is to make data retrieval and updates reliable.

# Why Each Component Exists

A diagram is meaningless unless you understand why each box exists.

Let us ask:

What happens if we remove a component?

## What If We Remove the Server?

Suppose clients talk directly to the database.

`[Client] → [Database]`

This seems simple, but it is dangerous.

Problems:

- Every client needs database credentials.

- Anyone could run arbitrary queries.

- Business rules are duplicated in every client.

- Security becomes extremely difficult.

- Changing the database schema breaks all clients.

- You cannot easily control access, rate limits, validation, or auditing.

So the server acts as a controlled gateway.

## What If We Remove the Database?

Suppose the server stores tasks only in memory.

`[Client] → [Server with in-memory data]`

Problems:

- If the server restarts, data is lost.

- If there are multiple servers, they may have different data.

- Querying large datasets becomes inefficient.

- Durability is poor.

- Concurrent updates are harder to manage safely.

So the database provides reliable storage.

## What If Everything Runs on One Computer?

You can run client, server, and database on the same machine during development.

That is fine.

But in production, separating responsibilities often helps with:

- security,

- scaling,

- maintenance,

- failure isolation,

- team ownership.

However, separation is not automatically good.

It adds complexity.

This is your first major lesson:

Architecture is about choosing boundaries that reduce pain more than they add complexity.

# Step-by-Step Request Flow

Let us trace a real request.

Suppose a user creates a task in TaskTracker.

## User Action

The user types:

`Study system design`

and clicks Save.

## Request

The client sends a request to the server.

Conceptually:

- Create task

- User: alice

- Title: Study system design

In a real web system, this might be an HTTP request, but we do not need details yet.

## Routing

The request reaches the server.

The server identifies:

- which operation is being requested,

- which user sent it,

- whether the request is valid.

## Processing

The server applies business rules.

Example checks:

- Is Alice logged in?

- Is the title non-empty?

- Is the title too long?

- Does Alice have permission to create tasks?

- Should the task be assigned an ID?

- Should the creation timestamp be added?

## Data Access

The server asks the database to store the task.

Conceptual database operation:

- INSERT task

- task_id = generated

- user_id = alice

- title = "Study system design"

- status = "open"

- created_at = now

The database saves the data and returns confirmation.

## Response

The server sends a response to the client:

- Success

- Task ID: 123

The client updates the UI and shows the new task.

## Failure Case

Many things can fail.

### Client fails to send request

The user may have no network.

The client should show a friendly error and allow retry.

### Server receives invalid request

The title may be empty.

The server should reject it with a clear error.

### Server crashes while processing

The task may not be saved.

The client should retry safely.

This raises an important question:

If the user retries, will the task be created twice?

That is a system design problem involving idempotency, which we will study later.

### Database fails

The server cannot save the task.

It should return an error, not pretend success.

### Database saves but response is lost

The server may save the task, but the client never receives confirmation.

The user may retry.

Now the system must avoid duplicates.

This is why failure analysis is central to system design.

# Simple Example

Let us compare three versions of TaskTracker.

## Version 1: Local Program

`[User] → [Local App] → [Local File]`

Good for:

- personal use,

- learning,

- prototypes.

Bad for:

- multiple users,

- remote access,

- security,

- reliability,

- scale.

## Version 2: Simple Web App

`[Browser] → [Web Server] → [Database]`

Good for:

- small teams,

- hundreds of users,

- centralized data,

- easier updates.

Still limited when:

- traffic grows,

- features become complex,

- reliability requirements increase.

## Version 3: Growing System

- [Mobile App / Browser]

- |

- v

- [API Server]

- |     |

- |     v

- |  [Notification Service]

- v

- [Database]

Now the system has more components.

Why?

Because new needs appeared.

Maybe users want push notifications when a task is assigned.

So a notification service is introduced.

But notice:

We did not start with notifications.

We added it because a requirement demanded it.

This is important.

Do not add components just because they look impressive.

Add them because they solve real problems.

# Practical Example: Photo Sharing System

Let us look at a more realistic system.

Imagine a simple photo-sharing application.

Users can:

- upload photos,

- add captions,

- view their own photos,

- share photos with friends.

A basic architecture might look like this:

- [Mobile App]

- |

- v

- [API Server]

- |

- +----> [Metadata Database]

- |

- +----> [Image Storage]

- |

- +----> [Notification Service]

Let us explain each component.

## Mobile App

The client.

It allows users to:

- pick a photo,

- write a caption,

- press upload,

- view photos.

## API Server

The backend entry point.

It handles requests such as:

- upload photo,

- get photo feed,

- delete photo,

- follow friend.

It enforces rules:

- user must be authenticated,

- photo size must be acceptable,

- user can only delete their own photos.

## Metadata Database

Stores information about photos, not necessarily the photo files themselves.

Example:

| photo_id | user_id | caption | created_at | storage_path |
| --- | --- | --- | --- | --- |
| 1001 | alice | Sunset beach | 2026-10-05 | /images/a/1001.jpg |

Why separate metadata from image files?

Because images can be large.

Databases are excellent for structured records and queries, but storing huge binary files inside a traditional database may not always be ideal.

This is a design decision with trade-offs.

## Image Storage

A data store optimized for files.

It stores the actual image bytes.

Examples of generic categories:

- object storage,

- file storage,

- block storage.

We will not focus on vendor names yet.

The important idea:

Choose the data store based on the shape and access pattern of the data.

## Notification Service

When Alice shares a photo with Bob, Bob may need a notification.

The API server may tell the notification service:

`Send notification to Bob: Alice shared a photo.`

Why separate it?

Because sending notifications may involve:

- mobile push services,

- email providers,

- retry logic,

- rate limits,

- templates.

That is a different responsibility from handling photo uploads.

But again, separation adds complexity.

For a tiny app, you might initially do notifications inside the API server.

Later, if it becomes complex, you extract it.

# Small Systems vs Large Systems

A beginner must understand that small systems and large systems fail in different ways.

## Small System

Characteristics:

- few users,

- one server,

- one database,

- simple deployment,

- limited failure scenarios.

Main concerns:

- correctness,

- simplicity,

- development speed.

## Large System

Characteristics:

- many users,

- many servers,

- multiple data stores,

- asynchronous workflows,

- partial failures,

- complex operations.

Main concerns:

- scalability,

- availability,

- reliability,

- security,

- observability,

- cost,

- maintainability.

The danger is not that large systems are impossible.

The danger is treating a small system like a large one too early, or treating a large system like a small one too late.

# Scaling Example

Now let us think about growth.

Suppose TaskTracker starts with 10 users.

One server may be enough.

Then it grows to 10,000 users.

Then to 1,000,000 users.

What changes?

## Level 1: Tiny System

- 10 users

- 1 server

- 1 database

Questions:

- Is the server busy?

- Is the database slow?

- Are there errors?

- Is the code simple enough?

At this level, simplicity is valuable.

Do not overengineer.

## Level 2: Growing System

- 10,000 users

- possibly more capable server

- possibly separate database server

- monitoring becomes useful

You may ask:

- Are requests taking longer?

- Is the database doing too many reads?

- Are we running out of memory?

- Are peak hours causing slowdowns?

Here, measurement matters.

You cannot scale wisely without knowing where the bottleneck is.

## Level 3: Large System

- 1,000,000 users

- many servers

- replicated database

- caching

- asynchronous work

- observability

- security controls

- failure handling

At this level, the system is no longer just “an app.”

It is a distributed platform.

But you do not jump here immediately.

You evolve toward it as requirements demand.

## A Simple Capacity Thought Experiment

Suppose your app has:

`100,000 daily users`

Each user creates:

`10 requests per day`

Total requests per day:

`100,000 × 10 = 1,000,000 requests/day`

There are:

`24 × 60 × 60 = 86,400 seconds/day`

Average requests per second:

`1,000,000 / 86,400 ≈ 11.6 requests/second`

But traffic is not perfectly smooth.

People use the app more during certain hours.

Suppose peak traffic is 5 times average:

`11.6 × 5 ≈ 58 requests/second`

This does not mean your system must be perfect at 58 requests/second forever.

But it gives you a starting point.

You can ask:

- Can one server handle 58 requests/second?

- Can the database handle the associated reads and writes?

- What if peak is 10x?

- What if users double next year?

This is capacity thinking.

For now, understand:

System design begins with numbers, not logos.

# Failure Scenario

A mature system designer asks:

What can fail?

Let us list common failures in a simple client-server-database system.

`[Client] → [Server] → [Database]`

## Failure 1: Client Cannot Reach Server

Possible causes:

- no internet,

- DNS problem,

- server down,

- firewall blocking,

- mobile network issue.

Effect:

- user sees loading error.

Design responses:

- retry with backoff,

- show cached data if available,

- provide clear error message.

## Failure 2: Server Crashes

Possible causes:

- bug,

- out of memory,

- unhandled exception,

- hardware failure.

Effect:

- requests fail.

Design responses:

- automatic restart,

- multiple server instances,

- health checks,

- monitoring and alerting.

## Failure 3: Database Becomes Slow

Possible causes:

- too many queries,

- missing indexes,

- lock contention,

- large tables,

- inefficient schema.

Effect:

- API responses become slow.

Design responses:

- query optimization,

- indexing,

- caching,

- read replicas,

- partitioning.

Again, do not worry about these terms yet.

The important thing is to recognize that slowness has causes and mitigations.

## Failure 4: Database Loses Data

Possible causes:

- disk failure,

- corruption,

- bad migration,

- accidental deletion.

Effect:

- users lose tasks or photos.

Design responses:

- backups,

- replication,

- write-ahead logging,

- recovery procedures,

- testing restores.

## Failure 5: Network Partition

Sometimes one component can talk to some parts but not others.

Example:

- Server can talk to Client

- Server cannot talk to Database

Effect:

- partial failure.

This is especially important in distributed systems.

A single computer failure is bad.

A partial network failure is trickier because some parts appear alive while others are unreachable.

## Single Point of Failure

A single point of failure is a component whose failure stops the whole system.

Example:

`[Client] → [One Server] → [One Database]`

If the one server fails, the system fails.

If the one database fails, the system fails.

That may be acceptable for a small internal tool.

It may be unacceptable for a banking system.

So reliability requirements determine how much redundancy you need.

# Trade-Offs

System design is not about finding the perfect architecture.

It is about choosing acceptable trade-offs.

A trade-off means:

To gain something, you give up something else.

Let us look at beginner-friendly examples.

## Trade-Off 1: One Server vs Multiple Servers

### One server

Advantages:

- simple,

- cheap,

- easy to debug,

- easy to deploy.

Disadvantages:

- limited capacity,

- single point of failure,

- harder to scale during traffic spikes.

When useful:

- small apps,

- early prototypes,

- low traffic internal tools.

When not useful:

- high availability requirements,

- large traffic,

- mission-critical systems.

### Multiple servers

Advantages:

- more capacity,

- better fault tolerance,

- can handle traffic growth.

Disadvantages:

- more complex,

- requires request distribution,

- may require shared state handling,

- more operational overhead.

When useful:

- growing traffic,

- availability requirements,

- load isolation.

When not useful:

- tiny system where complexity outweighs benefit.

## Trade-Off 2: Store Data in Database vs Store Files Separately

### Store everything in database

Advantages:

- simpler transactional behavior,

- one system to manage,

- easier consistency in some cases.

Disadvantages:

- large binary data may bloat database,

- backup/restore may become heavy,

- database may become a bottleneck.

### Store metadata in database and files in object/file storage

Advantages:

- database stays lightweight,

- file storage can scale independently,

- better for large media.

Disadvantages:

- two systems to coordinate,

- possible inconsistency if file upload succeeds but metadata insert fails.

This is a classic system design issue:

When data lives in multiple places, keeping them consistent becomes harder.

## Trade-Off 3: Do Work Immediately vs Do Work Later

Some operations can be done synchronously.

Synchronous means:

The system waits for the work to finish before responding.

Example:

`User uploads photo → server saves photo → server responds`

Some operations can be done asynchronously.

Asynchronous means:

The system accepts the work and processes it later.

Example:

- User uploads photo → server accepts upload → server responds

- Later, background process creates thumbnail

### Immediate processing

Advantages:

- simpler user expectation,

- result is ready sooner,

- easier to return errors immediately.

Disadvantages:

- user waits longer,

- server resources tied up,

- slow external dependencies hurt response time.

### Later processing

Advantages:

- faster response,

- better resilience to slow tasks,

- work can be retried,

- heavy processing isolated.

Disadvantages:

- user may not see result immediately,

- more complex status tracking,

- possible duplicate processing,

- eventual consistency.

For now, understand:

Doing work later can improve responsiveness, but it makes the system harder to reason about.

## Trade-Off 4: Simplicity vs Scalability

A simple system is easier to build.

A scalable system is easier to grow.

But scalability often adds complexity.

Example:

A single-server app is simple.

A multi-region, multi-database, event-driven system is scalable but complex.

The mistake is not complexity itself.

The mistake is unnecessary complexity.

Ask:

What problem does this component solve today?

What problem might it solve tomorrow?

What new failure modes does it introduce?

What is the cost of adding it now versus adding it later?

## Trade-Off 5: Performance vs Cost

You can often make a system faster by adding resources.

More CPUs.

More memory.

Faster disks.

More replicas.

Better networking.

But resources cost money.

A good designer asks:

Is this performance improvement worth the cost?

For a small internal tool, maybe not.

For a global e-commerce platform during holiday traffic, maybe yes.

# Common Beginner Mistakes

Let us explicitly name mistakes that new learners often make.

## Mistake 1: Thinking System Design Is Only Diagrams

Diagrams help communicate, but they are not the design itself.

The design is the reasoning behind the boxes.

## Mistake 2: Starting with Technology Names

Beginners often say:

Use Kafka.

Use Redis.

Use Kubernetes.

Use microservices.

But the correct first question is:

What problem are we solving?

Technology is a solution, not a requirement.

## Mistake 3: Ignoring Requirements

If you do not know:

- number of users,

- read/write pattern,

- data size,

- latency needs,

- availability needs,

you cannot choose a good architecture.

## Mistake 4: Overengineering Early

Building a system for 100 million users when you have 100 users is usually wasteful.

It slows development and introduces unnecessary failure modes.

## Mistake 5: Assuming One Machine Can Grow Forever

You can upgrade a machine, but there are limits.

Eventually, you need to distribute work.

## Mistake 6: Forgetting Failure

Beginners design happy paths.

Experienced designers design for:

- timeouts,

- retries,

- crashes,

- partial failures,

- data corruption,

- network partitions.

## Mistake 7: Confusing Scalability with Performance

Scalability is about handling growth.

Performance is about speed and efficiency.

A system can be fast for 100 users but not scalable to 10 million.

A system can be scalable but poorly optimized and expensive.

## Mistake 8: Confusing Availability with Reliability

Availability means the system is usable.

Reliability means it behaves correctly and predictably.

A system can be available but wrong.

Example:

It responds quickly, but loses user data.

That is available but not reliable.

## Mistake 9: Ignoring Data Modeling

Many system problems are actually data problems.

If your data model is poor, scaling becomes harder.

## Mistake 10: Copying Famous Architectures

Just because a large company uses an architecture does not mean it is right for your system.

Their scale, team size, history, and constraints may be completely different.

# Deep Dive: What Does a System Designer Actually Do?

A system designer does not simply “know many technologies.”

A system designer translates goals into structure.

Here is a practical thinking sequence.

## Step 1: Understand the Purpose

Ask:

What is the system for?

Example:

TaskTracker helps users create, organize, and complete tasks.

Without purpose, architecture has no direction.

## Step 2: Identify Users and Actors

Ask:

Who uses the system?

Possible actors:

- end users,

- admins,

- mobile apps,

- web browsers,

- internal services,

- third-party systems.

Example:

For TaskTracker:

- regular users,

- team admins,

- notification service,

- analytics service.

## Step 3: Define Functional Requirements

Ask:

What must the system do?

Examples:

- create task,

- update task,

- delete task,

- list tasks,

- assign task,

- mark task complete.

## Step 4: Define Non-Functional Requirements

Ask:

How well must it do it?

Examples:

- support 100,000 users,

- 99.9% availability,

- p95 latency under 300ms,

- no loss of committed tasks,

- role-based access control.

## Step 5: Estimate Scale

Ask:

How much traffic and data are we talking about?

Examples:

- daily active users,

- requests per second,

- storage per user,

- growth rate,

- read/write ratio.

## Step 6: Design the Data Model

Ask:

What entities exist?

How are they related?

How will they be accessed?

For TaskTracker:

- User,

- Task,

- Project,

- Assignment,

- Comment.

Example relationship:

- User has many Tasks

- Task belongs to User

- Task may belong to Project

- Task may have many Comments

Data modeling is foundational.

A weak data model can make everything else harder.

## Step 7: Define APIs

Ask:

What operations does the system expose?

Examples:

```text
POST /tasks
GET /tasks
PATCH /tasks/{task_id}
DELETE /tasks/{task_id}

```

APIs define boundaries between components.

## Step 8: Draw High-Level Architecture

Ask:

What components are needed?

How do they interact?

Start simple.

Only add complexity when justified.

## Step 9: Trace Request Flows

Ask:

What happens step by step for important operations?

Examples:

- create task,

- list tasks,

- delete task,

- receive notification.

Request flow reveals hidden problems.

## Step 10: Find Bottlenecks

Ask:

Which component will fail first under load?

Common bottlenecks:

- database,

- single server,

- network,

- disk I/O,

- external APIs,

- locks,

- hot data items.

## Step 11: Plan for Failure

Ask:

What if this component dies?

What if the network delays?

What if a dependency returns errors?

What if data becomes inconsistent?

## Step 12: Evaluate Trade-Offs

Ask:

Why this design instead of another?

What do we gain?

What do we lose?

What is the simplest design that satisfies requirements?

# The System Design Question Checklist

You should eventually be able to look at any system and ask these questions automatically.

## Purpose

- What does the system need to do?

- Who uses it?

- What is out of scope?

## Requirements

- What are the functional requirements?

- What are the non-functional requirements?

- What is the expected traffic?

- What is the expected data size?

- What latency is acceptable?

- What availability is required?

## Data

- Where is data stored?

- What is the shape of the data?

- Is it relational, document-like, key-value, file-based, or event-based?

- How often is it read?

- How often is it written?

- Does it need strong consistency?

## Requests

- How does a request enter the system?

- Which component handles it?

- What downstream components are called?

- What happens on success?

- What happens on failure?

## Scaling

- Which component becomes a bottleneck first?

- Can it be scaled vertically?

- Can it be scaled horizontally?

- Can reads and writes be separated?

- Can heavy work be moved off the main request path?

## Reliability

- What single points of failure exist?

- What happens if a server fails?

- What happens if the database fails?

- What happens if a network call times out?

- How do we recover?

## Security

- Who is allowed to do what?

- How are users authenticated?

- How is data protected?

- Are inputs validated?

- Are secrets managed safely?

## Observability

- How do we know the system is healthy?

- What metrics matter?

- What logs matter?

- How do we debug a slow request?

- How do we detect failures quickly?

## Trade-offs

- Why this architecture?

- What alternatives were considered?

- What complexity did we accept?

- What risks remain?

This checklist is one of the most valuable things in this chapter.

Save it mentally.

You will use it repeatedly.

# Active Learning Checks

System design is learned by thinking, not only reading.

Pause and answer these before moving on.

## Think About It

Question:

You built an app that works perfectly on your laptop. Why might it fail when 10,000 users try to use it over the internet?

Think before reading the answer.

Answer direction:

Because the original app was designed for one local user. It may not handle:

- concurrent requests,

- remote access,

- authentication,

- durable shared storage,

- network failures,

- increased data volume,

- server resource limits.

The problem is not only “more users.”

The problem is a different operating environment.

## Predict

Question:

In this architecture:

`[Client] → [Server] → [Database]`

If the database becomes very slow, what will users observe?

Answer direction:

Users may see:

- loading spinners,

- timeouts,

- delayed saves,

- error messages,

- inconsistent UI states.

The server may also become backed up waiting for the database, causing more requests to fail.

## Find the Bottleneck

Question:

Consider this system:

- [All Clients]

- |

- v

- [One Application Server]

- |

- v

- [One Database]

Traffic increases 100x.

Which component is likely to become a bottleneck first?

Answer direction:

It depends on the workload, but common first bottlenecks are:

- The single application server, if CPU/memory/network saturates.

- The database, if queries become frequent or expensive.

Often, the database becomes a serious bottleneck because many application requests translate into many database reads/writes.

But you cannot know for sure without measuring.

## Find the Failure

Question:

What happens if the only server crashes?

`[Client] → [One Server] → [Database]`

Answer direction:

The system becomes unavailable.

All requests fail until the server is restarted or replaced.

This is a single point of failure.

## Compare

Question:

Which architecture is better?

Architecture A:

`[Client] → [One Server] → [Database]`

Architecture B:

```text
[Client] → [Load Balancer] → [Server 1]
                         ↘ [Server 2]
                              ↓
                          [Database]

```

Answer direction:

Neither is automatically better.

Architecture A is simpler and cheaper.

Architecture B can handle more traffic and survive one server failure, but it is more complex.

The right choice depends on requirements.

# Architecture Exercise

## Weak Design

You are asked to build a simple blog system.

A beginner proposes this architecture:

- [Browser]

- |

- v

- [Database]

The browser connects directly to the database.

Users run SQL queries from the browser to read and write blog posts.

## Your Task

Find the problems.

Ask yourself:

- Is this secure?

- Can we enforce business rules?

- What happens if many users connect at once?

- What happens if the database schema changes?

- Can we easily add authentication?

- Can we easily rate-limit abusive users?

## Hint 1

Ask:

Who should trust whom?

A browser is outside your control.

It may be modified, automated, or malicious.

## Hint 2

Ask:

Where should business rules live?

Rules such as:

- only authors can publish posts,

- posts must have titles,

- users cannot delete other users’ posts,

should not depend on every browser behaving correctly.

## Hint 3

Ask:

What component can sit between the client and database?

A server can validate, authenticate, authorize, throttle, log, and coordinate.

## Improved Architecture

- [Browser]

- |

- v

- [Blog Server]

- |

- v

- [Database]

Now the server:

- receives requests from browsers,

- checks authentication,

- validates input,

- enforces permissions,

- queries the database safely,

- returns structured responses.

This is still simple, but much safer and more maintainable.

# Design Exercise

## Problem

Design a very simple system called SharedNotes.

Users can:

- create a note,

- view their own notes,

- edit their own notes,

- delete their own notes.

Assume:

- 1,000 users,

- low traffic,

- data must survive restarts,

- users must log in.

Do not worry about advanced scaling yet.

## Step 1: Clarify Requirements

Ask:

- Is there collaboration?

- Are notes public or private?

- Do we need search?

- Do we need version history?

- What devices are used?

For this exercise, assume:

- notes are private,

- no collaboration,

- no search,

- no version history,

- web browser clients.

## Step 2: Functional Requirements

The system must:

- register users,

- log in users,

- create notes,

- list notes for a user,

- edit notes,

- delete notes.

## Step 3: Non-Functional Requirements

For this small system:

- data must persist,

- users must only access their own notes,

- response time should be reasonable,

- system should be simple to operate.

## Step 4: Data Model

Possible entities:

### User

| field | example |
| --- | --- |
| user_id | 1 |
| email | alice@example.com |
| password | hashed value |
| created_at | 2026-10-05 10:00:00 |

### Note

| field | example |
| --- | --- |
| note_id | 101 |
| user_id | 1 |
| title | Meeting notes |
| body | Discuss project plan |
| created_at | 2026-10-05 10:05:00 |
| updated_at | 2026-10-05 10:05:00 |

Relationship:

- User has many Notes

- Note belongs to User

## Step 5: API Design

Possible endpoints:

```text
POST   /users/register
POST   /users/login
POST   /notes
GET    /notes
GET    /notes/{note_id}
PATCH  /notes/{note_id}
DELETE /notes/{note_id}

```

## Step 6: High-Level Architecture

- [Browser]

- |

- v

- [Note Server]

- |

- v

- [Database]

## Step 7: Request Flow for Creating a Note

```text
User fills note form
   ↓
Browser sends create-note request
   ↓
Note Server checks login
   ↓
Note Server validates title/body
   ↓
Note Server inserts note into Database
   ↓
Database confirms save
   ↓
Note Server returns success response
   ↓
Browser shows saved note

```

## Step 8: Failure Cases

What can fail?

- User not logged in.

- Note title empty.

- Database unavailable.

- Response lost after save.

- Server crashes during insert.

The system should handle these with clear errors and safe retries.

## Sample Final Design

- [Browser]

- |

- v

- [Note Server]

- |

- +--> Authentication check

- |

- +--> Validation

- |

- v

- [Database]

- |

- v

- Saved notes

This design is intentionally simple.

It is appropriate for the stated scale.

If traffic grows to 100,000 users, you would revisit bottlenecks and reliability.

But for 1,000 users, simplicity is a strength.

# Practice Questions

Try answering these without rereading the chapter.

## Conceptual Questions

- What is the difference between a program and a system?

- What is a client?

- What is a server?

- What is a request?

- What is a response?

- What is a database?

- What is an API?

- What is architecture?

- What is a functional requirement?

- What is a non-functional requirement?

- What is a bottleneck?

- What is a single point of failure?

- What is a trade-off?

- Why is failure analysis important?

- Why should you not start system design by choosing technologies?

## Short Answer Direction

You do not need perfect wording.

You need correct understanding.

Example:

Question: What is a server?

Acceptable answer:

A server is a program or computer that receives requests from clients and processes them.

Even better:

In system design, a server is a component that receives requests, applies business logic, accesses data stores, and returns responses.

# Interview Questions

These are beginner-to-intermediate questions you may hear.

## Question 1

Interviewer: What does system design mean to you?

Good answer direction:

System design is the process of deciding how software components, data stores, and communication paths should be arranged so that a system meets functional and non-functional requirements reliably and efficiently.

## Question 2

Interviewer: Why do we need a server instead of letting clients talk directly to the database?

Good answer direction:

A server enforces business rules, authentication, authorization, validation, rate limiting, and security. It also provides a stable API so clients do not depend directly on database internals.

## Question 3

Interviewer: What is the difference between scalability and performance?

Good answer direction:

Performance is how fast or efficient the system is under a given load. Scalability is how well the system handles increasing load. A system can be performant at small scale but fail to scale.

## Question 4

Interviewer: What is a single point of failure?

Good answer direction:

A component whose failure causes the whole system to fail. For example, one server or one database with no redundancy.

## Question 5

Interviewer: When would you keep a system simple instead of making it highly scalable?

Good answer direction:

When current requirements do not justify complexity. Early-stage systems often benefit from simplicity because it reduces development cost, operational burden, and failure modes. You scale when measurements and requirements show the need.

# Self-Check

Ask yourself honestly:

- Can I explain what a client is?

- Can I explain what a server is?

- Can I explain what a request and response are?

- Can I explain why a database is needed?

- Can I explain what an API is?

- Can I explain what architecture means?

- Can I distinguish functional from non-functional requirements?

- Can I explain what a bottleneck is?

- Can I explain what a single point of failure is?

- Can I explain why trade-offs matter?

- Can I trace a simple request from user to database and back?

- Can I identify what can fail in a basic client-server-database system?

If you answered yes to most of these, you are ready to move deeper.

If not, reread the sections on clients, servers, requests, responses, databases, and the step-by-step request flow.

# DSA/Backend/Coding Connection

System design connects strongly to data structures and algorithms.

At a small scale, you choose data structures for a program.

At a large scale, you choose data stores and communication patterns for a system.

Examples:

| Programming Concept | System Design Analogy |
| --- | --- |
| Array | Ordered storage, sequential access |
| Hash map | Key-value store, fast lookup by key |
| Linked list | Chains of records or events |
| Tree | Hierarchical data, indexes, organizational structures |
| Graph | Social networks, routes, dependencies |
| Queue | Background jobs, message buffers |
| Stack | Call chains, undo history |
| Sorting/searching algorithms | Indexing, query optimization, ranking |
| Big-O complexity | Bottleneck analysis, scalability reasoning |

For example, if you need fast lookup by user ID, a hash-map-like key-value store may be natural.

If you need relationships and transactions, a relational database may be more appropriate.

If you need to process tasks later, a queue-like mechanism may be useful.

The underlying idea is similar:

Choose the structure that matches the access pattern and constraints.

System design is, in many ways, data structures and algorithms applied at the scale of machines, networks, and organizations.

## Learning Objectives (recorded)

- By the end of this chapter, you should be able to explain:
- What a system is.
- What a software system is.
- What system design actually means.
- What a client is.
- What a server is.
- What a request and response are.
- What a database is.
- What a service is.
- What an API is.
- What architecture means.
- Why small programs and large systems are different.

## Key Takeaways (recorded)

- System design is the discipline of organizing software components so that a system can meet its goals reliably, efficiently, and maintainably.
- A software system is more than a program.
- It includes:
- clients,
- servers,
- data stores,
- communication paths,
- business rules,
- failure handling,
- security,

