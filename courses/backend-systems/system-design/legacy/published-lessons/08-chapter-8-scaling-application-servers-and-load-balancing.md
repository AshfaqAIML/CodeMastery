---
lesson_id: SYSTEM-DESIGN-CH01-L08
title: "Chapter 8 — Scaling Application Servers and Load Balancing"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 63
order: 8
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-8-scaling-application-servers-and-load-balancing"
---

**Summary.** Most beginner systems start like this: [Client] | v [One Server] | v [Database] That is perfectly fine for small traffic.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what an application server is,
- what limits a single application server has,
- why traffic growth creates bottlenecks,
- what vertical scaling is,
- what horizontal scaling is,
- what application state is,
- what a stateless server is,
- what a stateful server is,
- why stateless architecture is easier to scale,
- what a load balancer is,
- where a load balancer sits in the architecture,

---

# Chapter 8 — Scaling Application Servers and Load Balancing

In Chapter 7, you learned how caching can reduce repeated database reads and make read-heavy systems faster.

But caching does not solve every scaling problem.

Suppose your application server itself becomes too slow.

Maybe it spends too much time:

- authenticating users,

- validating requests,

- parsing JSON,

- calling multiple services,

- rendering responses,

- handling file uploads,

- maintaining many open connections,

- running expensive computations.

In that case, even if the database is healthy and the cache is working well, users may still experience slow responses.

This chapter teaches you how to scale the application server layer.

You will learn:

- what an application server does,

- why one server eventually becomes insufficient,

- what vertical scaling means,

- what horizontal scaling means,

- why statelessness matters,

- how load balancers work,

- what reverse proxies do,

- how health checks help,

- how sessions complicate scaling,

- what sticky sessions are,

- how autoscaling works conceptually,

- and what trade-offs appear when you move from one server to many servers.

This is one of the most important chapters for understanding real backend architecture.

## Why This Matters

Most beginner systems start like this:

- [Client]

- |

- v

- [One Server]

- |

- v

- [Database]

That is perfectly fine for small traffic.

But real systems grow.

A product may start with:

`100 users`

Then:

`10,000 users`

Then:

`1,000,000 users`

At some point, one application server cannot handle all incoming requests quickly enough.

You need more servers.

But adding more servers is not as simple as copying the same program onto another machine.

You must answer questions like:

- How does a client know which server to contact?

- How do requests get distributed?

- What happens if one server fails?

- What happens if a user logs in on one server and the next request goes to another server?

- Where is session data stored?

- How do you know a server is healthy?

- How do you add servers during traffic spikes?

- How do you remove servers when traffic drops?

- How do you deploy new code without downtime?

- Does adding more application servers overload the database?

These are core system design questions.

Understanding application server scaling prepares you for almost every real backend architecture.

## Prerequisites

Before reading this chapter, you should understand:

- what a client is,

- what a server is,

- what a request and response are,

- what an API is,

- what HTTP is,

- what a database is,

- what caching is,

- basic traffic estimation,

- basic database scaling ideas.

If you have read Chapters 1–7, you are ready.

# Start With a Real-World Problem

Imagine TaskTracker again.

At first, it runs on one server:

- [Browser]

- |

- v

- [Task Server]

- |

- v

- [Database]

For a small team, this works.

Then the product grows.

Suppose TaskTracker now has:

- 1 million registered users

- 100,000 daily active users

- 20 requests per active user per day

From Chapter 3:

- Daily requests = 100,000 × 20

- = 2,000,000 requests/day

Average requests per second:

`2,000,000 / 86,400 ≈ 23 requests/sec`

With a peak factor of 5:

`Peak requests/sec ≈ 115`

At first glance, 115 requests per second may not sound enormous.

But each request may require work:

- authenticate user,

- parse JSON,

- validate input,

- check permissions,

- query database,

- check cache,

- serialize response,

- log metrics,

- maybe call another service.

If each request takes 100 ms of CPU time, then 115 requests per second may require:

`115 × 0.1 CPU-seconds = 11.5 CPU-seconds per second`

That means more than 11 CPU cores running continuously just for request processing.

If the server has only 4 CPU cores, it is overloaded.

Users see:

- slow responses

- timeouts

- failed saves

- spinning loaders

Now what?

One option is to make the server bigger.

Another option is to add more servers.

But if you add more servers, new problems appear.

For example:

- User logs in on Server 1.

- Server 1 creates a session in its local memory.

- Next request goes to Server 2.

- Server 2 does not know the session.

- User appears logged out.

This is why scaling application servers requires more than just adding machines.

You need:

- a way to distribute requests,

- a way to manage state,

- a way to detect failure,

- a way to scale safely.

That is what this chapter teaches.

# Intuition

Imagine a small coffee shop with one cashier.

One cashier can handle a few customers per minute.

But during rush hour, a line forms.

Customers wait longer.

Some leave.

The shop has two main options.

## Option 1: Make the cashier faster

Give the cashier:

- a better register,

- more help,

- faster equipment.

This is like vertical scaling.

## Option 2: Add more cashiers

Open multiple checkout counters.

This is like horizontal scaling.

But if you add multiple cashiers, you need someone or something to direct customers to an available counter.

That director is like a load balancer.

Now suppose each cashier keeps customer orders written on paper in their own pocket.

If a customer starts an order at Cashier 1 and then moves to Cashier 2, Cashier 2 has no idea what the customer ordered.

That is like server-local session state.

To make multiple cashiers work well, the shop needs:

- a shared order system,

- or a ticket that the customer carries,

- or a rule that the same cashier handles the same customer.

The first two options are usually better for scaling.

The last option can work, but it creates problems when a cashier leaves or the shop gets busy.

This is the core idea of application server scaling:

Multiple servers can handle more traffic, but only if requests can be distributed and state is managed correctly.

# Core Concept

Let us build the concept step by step.

## 1. What Does an Application Server Do?

An application server is the backend component that receives client requests and performs application work.

For TaskTracker, an application server may:

- receive HTTP requests,

- authenticate the user,

- validate input,

- enforce business rules,

- read from cache,

- read from or write to database,

- call other services,

- generate responses,

- log events,

- emit metrics.

Conceptually:

- [Client]

- |

- | request

- v

- [Application Server]

- |

- | reads/writes

- v

- [Data Stores / Services]

The application server is where much of the business logic lives.

It is not just a passive messenger between client and database.

It makes decisions.

## 2. Limits of One Application Server

A single server has finite resources.

Important limits include:

| Resource | What It Affects |
| --- | --- |
| CPU | Request parsing, authentication, serialization, computation |
| Memory | Active requests, local caches, connection buffers, application objects |
| Network bandwidth | Amount of data sent/received per second |
| Network connections | Number of simultaneous client connections |
| Disk I/O | Logging, temporary files, local storage |
| Thread/process limits | How many requests can be handled concurrently |
| File descriptor limits | How many open sockets/files the process can have |
| Database connection pool | How many simultaneous database connections the server can use |

A server may appear “healthy” on one metric but fail on another.

Example:

- CPU is low,

- memory is low,

- but all database connections are busy.

Then requests wait for connections, and latency increases.

So when scaling application servers, you must measure what is actually saturated.

## 3. Signs That the Application Server Is the Bottleneck

Suppose users complain that the app is slow.

You check metrics.

Possible signs of application server bottleneck:

| Symptom | Possible Meaning |
| --- | --- |
| CPU usage near 100% | Server is computationally saturated |
| Memory usage near limit | Too many active requests or memory leak |
| Request queue grows | Server cannot accept work fast enough |
| Latency rises while database latency is normal | App server is the bottleneck |
| Connection timeouts to app server | Server cannot accept new connections |
| Thread pool exhausted | Not enough worker threads/processes |
| High error rate from app server | Server overload or crash |

Important beginner lesson:

If the database is slow, adding more application servers may make things worse.

If the application server is slow, adding more application servers may help.

You must know which one is the bottleneck.

# Vertical Scaling

## 4. What Is Vertical Scaling?

### Simple explanation

Vertical scaling means making one server bigger.

### Formal term

Vertical scaling, scale up.

### Example

You change your application server from:

`2 CPU cores, 4 GB RAM`

to:

`16 CPU cores, 64 GB RAM`

Architecture before:

- [Clients]

- |

- v

- [Small App Server]

- |

- v

- [Database]

Architecture after:

- [Clients]

- |

- v

- [Bigger App Server]

- |

- v

- [Database]

### Advantages

- simple,

- no major code changes,

- no request distribution needed,

- no shared session problem,

- often quick to implement.

### Disadvantages

- limited by maximum hardware size,

- single point of failure remains,

- can become expensive,

- may require restart/downtime,

- does not solve all scalability problems.

### When vertical scaling is useful

Vertical scaling is useful when:

- the system is still small,

- the server is underpowered,

- you need a quick fix,

- the application is difficult to make stateless,

- you are not ready for distributed complexity.

### When vertical scaling is not enough

Vertical scaling may not be enough when:

- traffic continues to grow,

- availability requirements are high,

- one machine cannot handle peak load,

- you need fault tolerance,

- you need geographic distribution,

- you need independent scaling of components.

Important lesson:

Vertical scaling buys time, but it does not remove architectural limits.

# Horizontal Scaling

## 5. What Is Horizontal Scaling?

### Simple explanation

Horizontal scaling means adding more servers and distributing work among them.

### Formal term

Horizontal scaling, scale out.

### Example

Instead of one server, you use three:

- [Clients]

- |

- v

- [Load Balancer]

- |

- +--> [App Server 1]

- +--> [App Server 2]

- +--> [App Server 3]

- |

- v

- [Database]

### Advantages

- can handle more traffic,

- can improve fault tolerance,

- can scale incrementally,

- can use cheaper commodity machines,

- can support autoscaling.

### Disadvantages

- more complex,

- requires request distribution,

- requires state management,

- requires health checks,

- requires deployment strategy,

- can increase load on database/cache,

- more things can fail.

### Key idea

Horizontal scaling is powerful, but it forces you to solve new problems:

- Where does session state live?

- How do requests reach the right server?

- How do you detect failed servers?

- How do you add/remove servers safely?

- How do you avoid overloading downstream systems?

This is why statelessness and load balancing are so important.

# Application State

## 6. What Is State?

### Simple explanation

State is information the system remembers between requests.

### Formal term

Application state, session state, server state.

### Examples

For a web application, state may include:

- logged-in session,

- shopping cart,

- partially completed form,

- user preferences,

- temporary upload progress,

- CSRF token,

- in-memory cache,

- local file uploads,

- active WebSocket connection,

- rate limit counters.

HTTP itself is stateless.

That means each HTTP request is independent unless the application adds context.

So backends create state by using:

- cookies,

- tokens,

- session IDs,

- database records,

- cache entries,

- client storage,

- service-to-service context.

## 7. Stateful vs Stateless Servers

This is one of the most important concepts in backend scaling.

### Stateful server

A stateful server stores information locally in memory or on local disk that is needed for future requests.

Example:

- Server 1 memory:

- session_id_abc → user_id 42

If the next request from that user goes to Server 2, Server 2 may not know the session.

This makes horizontal scaling harder.

### Stateless server

A stateless server does not require local memory from previous requests to handle a new request.

Any server can handle any request, as long as the request contains enough information or the server can access shared state.

Example:

- Client sends token

- Any server validates token

- Server reads user data from database/cache

- Server responds

The server itself does not need to remember the user between requests.

Important clarification:

Stateless does not mean the system has no state.

It means the application server does not rely on local state between requests.

The state still exists somewhere:

- database,

- cache,

- object storage,

- token,

- external service.

## 8. Why Stateless Architecture Is Easier to Scale

Stateless servers are easier to scale because:

- any server can handle any request,

- failed servers can be replaced,

- new servers can be added easily,

- load balancers can distribute traffic freely,

- deployments can roll servers one by one,

- autoscaling becomes simpler.

Compare:

### Stateful architecture problem

- User logs in

- Server 1 stores session locally

- Next request

- Load balancer sends to Server 2

- Server 2 does not know session

- Failure

### Stateless architecture solution

- User logs in

- Server issues token or stores session in shared store

- Next request

- Any server validates token or reads shared session

- Success

This is a major architectural advantage.

## 9. Common Ways to Handle State

There are several common patterns.

### Pattern 1: Store state in the database

Example:

- sessions

- --------

- session_id

- user_id

- created_at

- expires_at

- data

Advantages:

- durable,

- shared across servers,

- easy to reason about.

Disadvantages:

- database load,

- latency,

- not ideal for very frequent short-lived state.

Use for:

- important session data,

- auditability,

- long-lived state.

### Pattern 2: Store state in a distributed cache

Example:

- session:abc123 → { user_id: 42, csrf_token: "..." }

- TTL: 30 minutes

Advantages:

- fast,

- shared,

- natural expiration.

Disadvantages:

- cache may lose data,

- operational complexity,

- not always durable.

Use for:

- sessions,

- temporary tokens,

- rate limit counters,

- short-lived workflow state.

### Pattern 3: Store state on the client

Example:

- JWT,

- signed cookie,

- client-side token.

Advantages:

- server does not store session,

- scales well,

- reduces shared state dependency.

Disadvantages:

- hard to revoke,

- token size,

- security complexity,

- client may tamper if not signed/encrypted properly.

Use for:

- stateless APIs,

- mobile apps,

- short-lived access tokens.

### Pattern 4: Sticky sessions

Force the same user to always go to the same server.

Advantages:

- can keep local session state,

- easy migration from single-server app.

Disadvantages:

- server failure logs users out,

- scaling and rebalancing become harder,

- load may become uneven,

- deployment is harder.

Use sparingly.

Sticky sessions are often a workaround, not a long-term solution.

# Load Balancers

## 10. What Is a Load Balancer?

### Simple explanation

A load balancer is a component that receives client requests and distributes them across multiple servers.

### Formal term

Load balancer.

### Basic architecture

- [Clients]

- |

- v

- [Load Balancer]

- |

- +--> [App Server 1]

- +--> [App Server 2]

- +--> [App Server 3]

The load balancer provides a single entry point.

Clients do not need to know how many servers exist.

They connect to:

`api.tasktracker.example`

DNS points that name to the load balancer.

The load balancer forwards requests to healthy backend servers.

## 11. Problems a Load Balancer Solves

A load balancer helps with:

### 1. Distribution

It spreads traffic across servers.

Without it, clients would need to know server addresses.

### 2. Fault tolerance

If one server fails, the load balancer can stop sending traffic to it.

### 3. Health checking

It can detect unhealthy servers.

### 4. Single stable entry point

Clients use one domain/IP even if backend servers change.

### 5. TLS termination

It can handle HTTPS certificates and decrypt traffic before forwarding internally.

### 6. Routing

It can route different paths to different services.

Example:

- /api/tasks → Task Service

- /api/payments → Payment Service

### 7. Session affinity

It can optionally send the same client to the same server when needed.

### 8. Observability

It can log requests, metrics, and errors at the edge.

## 12. What a Load Balancer Does Not Solve

A load balancer is not magic.

It does not solve:

- slow database queries,

- bad application code,

- missing indexes,

- improper caching,

- stateful session problems,

- downstream service overload,

- traffic spikes beyond total backend capacity.

If all app servers are slow because the database is saturated, the load balancer cannot fix that.

It only distributes requests.

## 13. Load Balancing Algorithms

A load balancer must choose which server receives each request.

Common algorithms include:

### Round Robin

Send requests to servers in order.

```text
Request 1 → Server 1
Request 2 → Server 2
Request 3 → Server 3
Request 4 → Server 1

```

Advantages:

- simple,

- fair for equal-sized requests.

Disadvantages:

- ignores server load,

- ignores request cost,

- may overload a server with expensive requests.

Use when:

- servers are similar,

- request cost is roughly equal.

### Weighted Round Robin

Assign weights based on server capacity.

Example:

- Server 1 weight 5

- Server 2 weight 3

- Server 3 weight 2

More capable servers receive more traffic.

Advantages:

- supports mixed server sizes.

Disadvantages:

- still does not react dynamically to current load.

Use when:

- servers have different capacities.

### Least Connections

Send new requests to the server with the fewest active connections.

Advantages:

- adapts to current load,

- useful when requests have varying durations.

Disadvantages:

- requires connection tracking,

- may not account for CPU/memory saturation.

Use when:

- request durations vary significantly.

### Least Response Time

Send requests to servers with lowest recent latency.

Advantages:

- responsive to real performance.

Disadvantages:

- more complex,

- may create feedback loops if not tuned.

Use when:

- latency matters and load balancer can measure it safely.

### IP Hash

Use client IP to decide which server receives the request.

Example:

`hash(client_ip) % number_of_servers`

Advantages:

- same client often reaches same server.

Disadvantages:

- NAT/proxies can make many clients appear from one IP,

- load may be uneven,

- server changes can disrupt mappings.

Use carefully.

### Consistent Hashing

A more advanced hashing method where adding/removing servers affects only a small portion of mappings.

Used often in:

- distributed caches,

- sharding,

- some load balancing scenarios.

You do not need to master it now.

The important idea:

Consistent hashing reduces disruption when the set of servers changes.

## 14. Sticky Sessions

### Simple explanation

Sticky sessions mean the load balancer tries to send all requests from the same user to the same server.

### Why used

Because that server may have local session state.

### Example

```text
User logs in → Server 1
Server 1 stores session locally
Load balancer sticks user to Server 1


```
### Advantages

- allows legacy stateful applications to scale somewhat,

- easy to enable in some load balancers.

### Disadvantages

- if Server 1 fails, user session may be lost,

- load balancing becomes less flexible,

- scaling out/in becomes harder,

- deployments become harder,

- hot servers possible.

### Beginner rule

Prefer stateless design or shared session storage over sticky sessions.

Sticky sessions may be acceptable temporarily, but they often become an architectural smell.

# Layer 4 vs Layer 7 Load Balancing

## 15. What Is Layer 4 Load Balancing?

Layer 4 refers to the transport layer, such as TCP or UDP.

A Layer 4 load balancer makes decisions based on:

- source IP,

- destination IP,

- source port,

- destination port.

It usually does not understand HTTP paths or headers.

### Advantages

- fast,

- simple,

- low overhead.

### Disadvantages

- cannot route by URL path,

- cannot inspect HTTP headers,

- limited health checking beyond connection success.

### Example

- Client connects to load balancer port 443

- Load balancer forwards TCP connection to backend server port 8080

## 16. What Is Layer 7 Load Balancing?

Layer 7 refers to the application layer, such as HTTP.

A Layer 7 load balancer understands:

- HTTP method,

- URL path,

- headers,

- cookies,

- host name,

- response status codes.

### Advantages

- route by path/host,

- better health checks,

- TLS termination,

- request rewriting,

- header injection,

- rate limiting,

- can retry certain requests,

- can serve error pages.

### Disadvantages

- more CPU/memory overhead,

- more complex.

### Example

```text
/api/tasks → Task Service
/api/payments → Payment Service
/admin → Admin Service

```

Many modern cloud load balancers and reverse proxies support Layer 7 features.

# Reverse Proxies

## 17. What Is a Reverse Proxy?

### Simple explanation

A reverse proxy is a server that sits in front of backend servers and receives client requests on their behalf.

### Formal term

Reverse proxy.

### Basic diagram

- [Clients]

- |

- v

- [Reverse Proxy]

- |

- +--> [Backend Server 1]

- +--> [Backend Server 2]

- +--> [Backend Server 3]

A reverse proxy appears to clients as the server.

Clients do not directly contact backend servers.

## 18. Forward Proxy vs Reverse Proxy

This distinction confuses beginners.

### Forward proxy

Sits on the client side.

It represents clients.

Example:

`[Client] → [Forward Proxy] → [Internet]`

Used for:

- corporate filtering,

- client anonymity,

- bypassing restrictions,

- caching outbound traffic.

### Reverse proxy

Sits on the server side.

It represents servers.

Example:

`[Internet] → [Reverse Proxy] → [Backend Servers]`

Used for:

- load balancing,

- TLS termination,

- routing,

- caching static assets,

- hiding backend details,

- request logging.

For backend system design, reverse proxies are much more common.

## 19. What a Reverse Proxy Can Do

A reverse proxy may:

- terminate TLS,

- compress responses,

- cache static files,

- route requests by path,

- add/remove headers,

- enforce rate limits,

- provide basic authentication,

- hide backend server identities,

- log requests,

- return standard error pages.

Example headers added:

- X-Forwarded-For: client_ip

- X-Forwarded-Proto: https

- X-Request-ID: req_12345

These headers help backend servers understand the original request context.

## 20. Load Balancer vs Reverse Proxy

These terms overlap.

A simple way to think:

| Component | Primary Focus |
| --- | --- |
| Load balancer | Distribute traffic across multiple servers |
| Reverse proxy | Receive requests on behalf of servers and forward them |

Many systems use a device/service that does both.

For example:

`Client → Reverse proxy/load balancer → App servers`

Conceptually:

- If the main job is distribution, call it a load balancer.

- If the main job is routing/edge handling, call it a reverse proxy.

- In practice, the same software may do both.

# Health Checks

## 21. What Is a Health Check?

### Simple explanation

A health check is a test used to determine whether a server is able to handle traffic.

### Formal term

Health check.

### Example

A load balancer periodically asks each app server:

- GET /health HTTP/1.1

- Host: app-server-1

If the server returns:

`200 OK`

it is considered healthy.

If it times out or returns an error, it may be marked unhealthy.

## 22. Liveness vs Readiness

These terms are common in modern systems.

### Liveness

Is the process running?

Example:

`Can the server respond at all?`

If liveness fails, the system may restart the server.

### Readiness

Is the server ready to accept traffic?

Example:

- Has it loaded configuration?

- Can it connect to required dependencies?

- Is it warmed up?

If readiness fails, the load balancer should not send traffic to it.

## 23. What Should a Health Check Include?

This depends on the system.

A basic health check may verify:

- process is running,

- HTTP server responds,

- required configuration loaded.

A readiness check may verify:

- database connection works,

- cache connection works,

- critical dependencies available,

- migration state is compatible.

But be careful.

If a health check depends on every downstream service, a minor dependency issue may remove all servers from rotation and cause a larger outage.

Common pattern:

- /health/live

- - very lightweight

- - does not check dependencies

- /health/ready

- - checks dependencies needed to serve traffic

## 24. Health Check Failure Modes

Health checks can cause problems if poorly configured.

### Too aggressive

Servers are marked unhealthy during temporary spikes.

Effect:

- flapping,

- reduced capacity,

- cascading failures.

### Too slow

Failed servers remain in rotation for too long.

Effect:

- users see errors.

### Too heavy

Health check itself overloads server.

Effect:

- health checks cause performance problems.

Good health checks are:

- fast,

- meaningful,

- appropriately timed,

- separated by purpose.

# Sessions and Scaling

## 25. What Is a Session?

A session is a way for a server to recognize a user across multiple requests.

Example:

- User logs in.

- Server creates session_id = abc123.

- Browser stores session_id in a cookie.

- Future requests include cookie.

- Server looks up abc123 and knows the user.

Conceptual:

`session:abc123 → { user_id: 42, logged_in_at: ... }`

## 26. Why Sessions Complicate Horizontal Scaling

If session data lives only in one server’s memory, then requests must go to that same server.

Problem:

- [Client]

- |

- v

- [Load Balancer]

- |

- +--> [Server 1] stores session locally

- +--> [Server 2] does not know session

If the load balancer sends the next request to Server 2, the user may appear logged out.

This is why horizontal scaling requires shared or client-held state.

## 27. Session Storage Options

Let us compare common approaches.

### Option A: In-memory session on one server

- Server memory:

- session_id → user data

Advantages:

- simple,

- fast.

Disadvantages:

- does not scale horizontally,

- server failure loses sessions,

- deployment disrupts sessions.

Use only for single-server systems or development.

### Option B: Sticky sessions

Load balancer sends same user to same server.

Advantages:

- allows local session memory,

- easier migration.

Disadvantages:

- server failure loses session,

- uneven load,

- scaling/deployment harder.

Use as a temporary measure.

### Option C: Shared session store

Sessions stored in database or distributed cache.

- App Server 1 --\

- App Server 2 ---+--> [Session Store]

- App Server 3 --/

Advantages:

- any server can handle request,

- server failure does not necessarily lose session,

- easier horizontal scaling.

Disadvantages:

- extra network hop,

- session store becomes dependency,

- needs expiration/cleanup.

Common choice for browser sessions.

### Option D: Client-side token

Server gives client a token. Client sends token with each request.

Example:

`Authorization: Bearer token_value`

Advantages:

- server can be stateless,

- scales well,

- no shared session store required for validation if token is self-contained.

Disadvantages:

- revocation is harder,

- tokens can be large,

- security design matters,

- logout may require additional mechanisms.

Common for APIs and mobile apps.

### Option E: Hybrid

Short-lived access token plus refresh token or server-side session record.

Example:

- Access token: 15 minutes

- Refresh token/session record: stored server-side

Advantages:

- scalable,

- revocable,

- good security balance.

Disadvantages:

- more complex.

Many real systems use hybrid approaches.

# Autoscaling

## 28. What Is Autoscaling?

### Simple explanation

Autoscaling means automatically adding or removing servers based on load.

### Formal term

Autoscaling.

### Example

During low traffic:

`2 app servers`

During peak traffic:

`10 app servers`

After peak:

`scale back to 2 or 3 servers`

## 29. Why Autoscaling Is Useful

Autoscaling helps with:

- traffic spikes,

- cost efficiency,

- fault tolerance,

- operational automation,

- predictable capacity management.

Without autoscaling, you must manually predict peak capacity and keep servers running all the time.

That may be expensive or insufficient.

## 30. Scaling Metrics

Autoscalers need signals.

Common metrics:

| Metric | Meaning |
| --- | --- |
| CPU utilization | How busy processors are |
| Memory utilization | How full memory is |
| Requests per second | Incoming load |
| Average latency | Response slowdown |
| p95/p99 latency | Tail slowdown |
| Queue length | Backlog of pending work |
| Connection count | Active client connections |
| Custom application metric | Domain-specific load |

CPU is common but not always best.

A server may have low CPU but be blocked waiting for database responses.

In that case, latency or connection count may be better scaling signals.

## 31. Scale-Out and Scale-In

### Scale-out

Add more servers.

Used when load increases.

### Scale-in

Remove servers.

Used when load decreases.

Scale-in must be careful.

If you remove servers too aggressively, the next traffic spike may overload the remaining servers.

## 32. Cold Starts

A cold start happens when a new server begins handling traffic but is not yet ready.

Possible causes:

- application startup time,

- loading configuration,

- connecting to databases,

- warming caches,

- compiling JIT code,

- loading models,

- establishing connection pools.

During cold start, the server may be slow.

Mitigations:

- readiness checks,

- warm pools,

- pre-warming,

- gradual traffic shifting,

- minimum instance count.

## 33. Autoscaling Does Not Fix Everything

Autoscaling can add more application servers, but it cannot fix:

- a saturated database,

- a slow external API,

- missing indexes,

- memory leaks,

- inefficient algorithms,

- hot keys,

- connection pool exhaustion.

If the bottleneck is downstream, autoscaling app servers may make the problem worse.

Example:

- Database is slow.

- Autoscaler adds 20 app servers.

- Each app server opens database connections.

- Database collapses.

So autoscaling must be designed with downstream capacity in mind.

# Mental Model

A useful mental model is:

- Clients

- |

- v

- DNS

- |

- v

- Load Balancer / Reverse Proxy

- |

- +--> App Server 1

- +--> App Server 2

- +--> App Server 3

- |

- +--> Cache

- |

- +--> Database

- |

- +--> Other Services

The application tier becomes a pool of interchangeable workers.

Each server should be able to handle any request, assuming it can access shared state and dependencies.

# Architecture Diagram

Let us evolve the architecture step by step.

## Stage 1: Single Server

- [Client]

- |

- v

- [App Server]

- |

- v

- [Database]

Good for:

- development,

- tiny systems,

- low traffic.

Problems:

- single point of failure,

- limited capacity.

## Stage 2: Vertical Scaling

- [Client]

- |

- v

- [Bigger App Server]

- |

- v

- [Database]

Good for:

- quick growth,

- simple systems.

Problems:

- still single point of failure,

- limited maximum size.

## Stage 3: Multiple Servers Without Load Balancer

- [Client]

- |

- +--> [App Server 1]

- |

- +--> [App Server 2]

This is usually bad.

Problems:

- clients need to know server addresses,

- no central health checking,

- no easy failover,

- session state becomes difficult.

## Stage 4: Load Balanced Servers

- [Client]

- |

- v

- [Load Balancer]

- |

- +--> [App Server 1]

- +--> [App Server 2]

- +--> [App Server 3]

- |

- v

- [Database]

Now:

- clients use one entry point,

- traffic is distributed,

- failed servers can be removed,

- capacity can grow.

But if servers are stateful, session problems remain.

## Stage 5: Stateless Servers with Shared State

- [Client]

- |

- v

- [Load Balancer]

- |

- +--> [App Server 1] --\

- +--> [App Server 2] ---+--> [Cache / Session Store]

- +--> [App Server 3] --/          |

- v

- [Database]

Now any app server can handle any request.

This is a robust horizontal scaling pattern.

## Stage 6: With Caching and Monitoring

- [Client]

- |

- v

- [Load Balancer / Reverse Proxy]

- |

- +--> [App Server 1]

- +--> [App Server 2]

- +--> [App Server 3]

- |

- +--> [Distributed Cache]

- |

- +--> [Database]

- |

- +--> [Metrics / Logs / Traces]

This resembles a realistic production system.

# Step-by-Step Request Flow

Let us trace a request in a load-balanced stateless architecture.

Suppose a user requests:

`GET /v1/tasks?status=open`

## Step 1: Client Resolves DNS

The client resolves:

`api.tasktracker.example`

DNS returns the load balancer IP address.

## Step 2: Client Opens HTTPS Connection

The client connects to the load balancer over HTTPS.

TCP and TLS handshakes happen.

The load balancer may terminate TLS.

## Step 3: Load Balancer Selects a Healthy Server

The load balancer checks which backend servers are healthy.

It chooses one using its algorithm, for example:

- least connections,

- round robin,

- weighted routing.

## Step 4: Load Balancer Forwards Request

The load balancer forwards the HTTP request to the selected app server.

It may add headers:

- X-Forwarded-For: client_ip

- X-Forwarded-Proto: https

- X-Request-ID: req_12345

These headers help the backend understand the original client and correlate logs.

## Step 5: App Server Authenticates Request

The app server reads the authentication token or session reference.

Example:

`Authorization: Bearer token123`

It validates the token or looks up session data in a shared store.

## Step 6: App Server Applies Business Logic

The server checks:

- is the user allowed to view tasks?

- what filters are requested?

- what pagination is needed?

- what fields should be returned?

## Step 7: App Server Reads Cache

The server may check:

`tasks:user:42:status:open:cursor:xyz`

If cache hit, it returns quickly.

If cache miss, it continues to database.

## Step 8: App Server Reads Database

The server queries the database using an appropriate index.

Example:

```text
SELECT task_id, title, status, created_at
FROM tasks
WHERE owner_user_id = 42
  AND status = 'open'
  AND deleted_at IS NULL
ORDER BY created_at DESC
LIMIT 20;

```

## Step 9: App Server Builds Response

The server serializes data to JSON.

Example:

```text
{
  "items": [
    {
      "task_id": "123",
      "title": "Study system design",
      "status": "open"
    }
  ],
  "next_cursor": "abc",
  "has_more": true
}

```

## Step 10: Response Travels Back

The app server sends the response to the load balancer.

The load balancer sends it to the client.

If TLS was terminated at the load balancer, the internal connection may be plain HTTP or encrypted separately, depending on design.

## Step 11: Failure During Request

If the selected app server fails mid-request:

- the client may see a timeout or error,

- the load balancer may mark the server unhealthy,

- future requests go to other servers,

- retry behavior depends on method and idempotency.

For safe GET requests, retry may be acceptable.

For POST requests, retry must be careful to avoid duplicates.

# Simple Example: Two App Servers and Shared Session Store

Suppose a small web app has:

`50,000 daily users`

One app server is becoming slow.

The team adds a second server.

But the app stores login sessions in local memory.

Problem:

- User logs in on Server 1.

- Next request goes to Server 2.

- Server 2 says: not logged in.

Solution:

Move sessions to a shared store.

Architecture:

- [Browser]

- |

- v

- [Load Balancer]

- |

- +--> [App Server 1]

- +--> [App Server 2]

- |

- v

- [Session Store / Cache]

- |

- v

- [Database]

Now either server can handle the request.

This is a simple but important scaling step.

# Practical Example: Mobile App API

Mobile apps often use token-based authentication.

Example login:

```text
POST /v1/auth/login
{
  "email": "",
  "password": "secret"
}

```

Response:

```text
{
  "access_token": "eyJ...",
  "expires_in": 900
}

```

Future requests:

- GET /v1/tasks

- Authorization: Bearer eyJ...

The API servers can be stateless because the token carries or references identity.

Architecture:

- [Mobile App]

- |

- v

- [Load Balancer]

- |

- +--> [API Server 1]

- +--> [API Server 2]

- +--> [API Server 3]

- |

- +--> [Cache]

- |

- +--> [Database]

Benefits:

- any server can handle any request,

- servers can be added/removed,

- mobile clients can retry safely if APIs are idempotent,

- deployments can roll servers gradually.

Concerns:

- token revocation,

- token expiry,

- refresh tokens,

- secure storage on device,

- rate limiting.

But from a scaling perspective, stateless tokens are powerful.

# Practical Example: E-Commerce Checkout

E-commerce systems often have stateful workflows:

- shopping cart,

- shipping address,

- payment step,

- order confirmation.

A naive design may store cart state in app server memory.

That does not scale well.

Better options:

## Option 1: Store cart in database/cache

`cart:user:42 → items`

Any server can read/update the cart.

## Option 2: Store cart ID on client

Client has:

`cart_id=cart_987`

Any server loads cart from shared store.

## Option 3: Use checkout session service

A dedicated service manages checkout state.

Architecture:

- [Browser]

- |

- v

- [Load Balancer]

- |

- +--> [Web Server 1]

- +--> [Web Server 2]

- |

- +--> [Cart Service / Session Store]

- |

- +--> [Payment Service]

- |

- +--> [Database]

Important:

Checkout must avoid duplicate orders.

That requires idempotency, which you learned in API design.

Scaling app servers does not remove the need for safe retries.

# Scaling Example

Suppose TaskTracker grows significantly.

## Initial State

- 100,000 DAU

- 23 average RPS

- 115 peak RPS

- 1 app server

- 1 database

One app server may be enough if requests are cheap.

## Growth Stage

- 1,000,000 DAU

- 230 average RPS

- 1,150 peak RPS

Now one app server may struggle, especially if each request causes multiple database queries or external calls.

You add load balancer and multiple app servers:

- [Client]

- |

- v

- [Load Balancer]

- |

- +--> [App Server 1]

- +--> [App Server 2]

- +--> [App Server 3]

- |

- v

- [Database]

But now the database may receive more concurrent connections.

If each app server has a connection pool of 20 connections:

`3 servers × 20 connections = 60 database connections`

If you scale to 30 servers:

`30 × 20 = 600 database connections`

The database may not handle that many connections efficiently.

So app server scaling must be coordinated with:

- database connection limits,

- connection pooling,

- caching,

- read replicas,

- query optimization.

This is a crucial lesson:

Scaling one layer can expose bottlenecks in another layer.

# Failure Scenario

Let us examine failures in a load-balanced application tier.

## Failure 1: One App Server Crashes

Architecture:

```text
[Client]
   |
   v
[Load Balancer]
   |
   +--> [App Server 1]  ← crashes
   +--> [App Server 2]
   +--> [App Server 3]

```

Effect:

- requests already on Server 1 may fail,

- new requests can be routed to Server 2 and 3.

Mitigation:

- health checks,

- automatic removal from pool,

- retry safe requests,

- monitoring/alerting,

- replacement server launched.

If the app is stateless, recovery is easier.

## Failure 2: Load Balancer Crashes

Architecture:

```text
[Client]
   |
   v
[Load Balancer] ← single point of failure
   |
   +--> [App Server 1]
   +--> [App Server 2]

```

Effect:

- entire system becomes unreachable even if app servers are healthy.

Mitigation:

- redundant load balancers,

- cloud-managed load balancer with high availability,

- DNS failover,

- multiple entry points.

Important lesson:

Adding a load balancer improves backend server resilience, but the load balancer itself can become a single point of failure.

## Failure 3: App Server Is Slow but Not Dead

A server may respond to health checks but be overloaded.

Symptoms:

- high latency,

- timeouts,

- queue buildup.

Mitigation:

- readiness checks based on load,

- least-connections routing,

- circuit breaking at dependency level,

- autoscaling,

- rate limiting,

- load shedding.

This is harder than detecting a completely dead server.

## Failure 4: Session Store Fails

Architecture:

`App Servers → Session Store`

If session store fails:

- users may appear logged out,

- requests may fail,

- system may become unusable.

Mitigation:

- replicate session store,

- use durable backing store where needed,

- fallback to re-authentication,

- short-lived tokens,

- monitoring and failover.

This shows why shared state introduces new dependencies.

## Failure 5: Sticky Session Server Fails

If users are stuck to Server 1 and Server 1 fails:

- all users on that server lose sessions,

- traffic shifts unevenly,

- recovery may cause login storm.

Mitigation:

- avoid sticky sessions,

- use shared session store,

- use client tokens,

- gradual rebalancing.

## Failure 6: Autoscaling Adds Servers Too Slowly

Traffic spikes suddenly.

Autoscaler takes minutes to launch new servers.

During that time:

- existing servers overload,

- latency rises,

- errors increase.

Mitigation:

- maintain headroom,

- scheduled scaling for known events,

- warm pools,

- faster startup images,

- rate limiting/queueing.

## Failure 7: Autoscaling Adds Servers Too Quickly and Overloads Database

New app servers open database connections and issue queries.

Database becomes bottleneck.

Mitigation:

- connection pool limits,

- database proxy/pooler,

- gradual traffic shifting,

- scale based on downstream health,

- cache warmup.

## Failure 8: Health Check Flapping

Servers alternate between healthy and unhealthy.

Effect:

- traffic keeps moving,

- requests fail,

- load balancer instability.

Causes:

- health check too strict,

- temporary GC pauses,

- dependency blips,

- network jitter.

Mitigation:

- tune thresholds,

- use consecutive failure counts,

- separate liveness/readiness,

- make health checks lightweight.

# Trade-Offs

Application server scaling is full of trade-offs.

## Trade-Off 1: Vertical Scaling vs Horizontal Scaling

### Vertical scaling

Advantages:

- simple,

- no distributed state problem,

- quick.

Disadvantages:

- limited,

- single point of failure,

- expensive at high end.

When to use:

- small systems,

- early growth,

- legacy stateful apps,

- quick emergency fix.

### Horizontal scaling

Advantages:

- more scalable,

- better fault tolerance,

- supports autoscaling.

Disadvantages:

- complex,

- requires load balancing,

- requires state management.

When to use:

- growing traffic,

- high availability requirements,

- modern stateless services.

## Trade-Off 2: Statelessness vs Statefulness

### Stateless

Advantages:

- easy scaling,

- easier failover,

- simpler deployment.

Disadvantages:

- may require shared stores or tokens,

- some workflows become more complex.

### Stateful

Advantages:

- can be simpler for some local workflows,

- may reduce external lookups.

Disadvantages:

- hard to scale,

- failure loses state,

- sticky sessions may be needed.

Beginner rule:

Make the application tier stateless unless you have a strong reason not to.

## Trade-Off 3: Sticky Sessions vs Shared Session Store

### Sticky sessions

Advantages:

- easy to enable,

- works with local memory sessions.

Disadvantages:

- failure-sensitive,

- scaling inflexible,

- load imbalance.

### Shared session store

Advantages:

- any server can handle request,

- better fault tolerance,

- easier autoscaling.

Disadvantages:

- extra dependency,

- network latency,

- store must be highly available.

Preferred:

Shared session store or token-based statelessness.

## Trade-Off 4: Client Tokens vs Server Sessions

### Client tokens

Advantages:

- scalable,

- no server session lookup required if self-contained.

Disadvantages:

- revocation hard,

- token size,

- security complexity.

### Server sessions

Advantages:

- easy revocation,

- smaller client identifier.

Disadvantages:

- session store dependency,

- extra lookup.

Many systems use hybrid:

`short-lived access token + server-side refresh/session record`

## Trade-Off 5: Load Balancer vs DNS Round Robin

### DNS round robin

DNS returns multiple server IPs.

Advantages:

- simple,

- no dedicated load balancer.

Disadvantages:

- no real health checking,

- clients cache DNS,

- hard to failover quickly,

- no request-level routing.

### Load balancer

Advantages:

- health checks,

- dynamic routing,

- TLS termination,

- better operational control.

Disadvantages:

- extra component,

- possible single point of failure if not made highly available.

For production systems, load balancers are usually preferable.

## Trade-Off 6: Layer 4 vs Layer 7 Load Balancing

### Layer 4

Advantages:

- fast,

- simple.

Disadvantages:

- less routing intelligence.

### Layer 7

Advantages:

- HTTP-aware routing,

- better health checks,

- header manipulation,

- TLS termination.

Disadvantages:

- more resource usage.

Use Layer 7 when you need application-aware routing.

Use Layer 4 when raw transport distribution is enough.

## Trade-Off 7: Autoscaling vs Fixed Capacity

### Fixed capacity

Advantages:

- predictable,

- simpler,

- no cold start surprises.

Disadvantages:

- may waste money during low traffic,

- may fail during unexpected spikes.

### Autoscaling

Advantages:

- cost efficient,

- handles variable load,

- improves resilience.

Disadvantages:

- complexity,

- cold starts,

- may amplify downstream bottlenecks.

Use autoscaling when traffic varies and the system is stateless enough to benefit.

# Common Beginner Mistakes

## Mistake 1: Adding App Servers When Database Is the Bottleneck

If the database is slow, more app servers can increase load.

Symptom:

- App servers have free CPU

- Database CPU/I/O saturated

- Latency increases when adding app servers

Fix:

- optimize queries,

- add indexes,

- cache,

- replicas,

- connection pooling.

## Mistake 2: Storing Sessions in Local Memory and Scaling Horizontally

This causes random logout behavior.

Fix:

- shared session store,

- tokens,

- database-backed sessions.

## Mistake 3: Using Sticky Sessions as the Main Scaling Strategy

Sticky sessions may hide statelessness problems.

They make failure and deployment harder.

Fix:

- externalize state.

## Mistake 4: No Health Checks

Load balancer sends traffic to dead or broken servers.

Fix:

- add liveness/readiness checks.

## Mistake 5: Health Check Is Too Heavy

Health check itself overloads servers.

Fix:

- make health checks lightweight.

## Mistake 6: Ignoring Connection Limits

Each app server may open many database connections.

Scaling app servers can exhaust database connections.

Fix:

- connection pools,

- database proxy,

- limit pool sizes,

- monitor connections.

## Mistake 7: Assuming JWT Means Completely Stateless

JWT may reduce server session storage, but the system may still have state:

- refresh tokens,

- revocation lists,

- user data,

- permissions,

- rate limits.

Be precise.

## Mistake 8: Autoscaling Based Only on CPU

A server may be blocked on I/O while CPU is low.

Fix:

- use latency, queue length, connection count, or custom metrics.

## Mistake 9: No Load Shedding or Rate Limiting

During overload, accepting all requests can cause collapse.

Fix:

- rate limit,

- return 429/503,

- prioritize critical endpoints,

- shed low-priority work.

## Mistake 10: Not Testing Failure

Teams add load balancers and autoscaling but never test server failure.

Fix:

- kill a server in staging,

- verify traffic shifts,

- verify sessions/tokens still work,

- verify database connections do not explode.

# Deep Dive

Now we go deeper into important concepts.

## Deep Dive 1: What “Stateless” Really Means

A stateless service does not store client-specific state in local memory between requests.

But it may still:

- read/write database,

- use cache,

- call other services,

- emit logs,

- maintain metrics.

Example:

- Request includes user token.

- Server validates token.

- Server loads user data from database.

- Server returns response.

- Server forgets the request.

The server did stateful work, but it did not rely on local memory from previous requests.

This distinction is important.

## Deep Dive 2: Thread-Per-Request and Concurrency

Many simple servers use a thread or process per request.

Conceptual:

`Incoming request → assign worker thread → process → respond`

Limits:

- too many threads consume memory,

- context switching costs CPU,

- thread pool exhaustion causes queuing.

Modern servers may use:

- worker pools,

- event loops,

- async I/O,

- green threads/coroutines.

You do not need to implement these now.

The system design lesson:

Application servers have concurrency limits. Scaling horizontally often means increasing total concurrency capacity.

## Deep Dive 3: Connection Draining

When removing a server from service, you should not kill it immediately if it is processing requests.

Connection draining means:

- stop sending new requests to the server,

- allow existing requests to finish,

- then shut down.

This is important during:

- deployments,

- autoscale-in,

- maintenance.

Without draining, users may see abrupt errors.

## Deep Dive 4: TLS Termination at Load Balancer

A load balancer may terminate TLS:

`Client --HTTPS--> Load Balancer --HTTP--> App Server`

Advantages:

- certificates managed in one place,

- less CPU on app servers,

- easier routing.

Disadvantages:

- internal traffic may be unencrypted unless protected separately.

More secure pattern:

`Client --HTTPS--> Load Balancer --HTTPS/mTLS--> App Server`

or use private network plus internal encryption.

Security details come later, but understand the architectural choice.

## Deep Dive 5: X-Forwarded Headers

When a load balancer forwards requests, the app server may see the load balancer IP as the client IP.

To preserve original client information, proxies add headers:

- X-Forwarded-For: client_ip, proxy_ip

- X-Forwarded-Proto: https

- X-Forwarded-Host: api.tasktracker.example

App servers and logs can use these headers.

But be careful:

- only trust these headers from known proxies,

- otherwise attackers may spoof them.

## Deep Dive 6: Request IDs and Observability

A good load balancer or reverse proxy can generate a request ID:

`X-Request-ID: req_12345`

This ID is passed to app servers, logs, traces, and responses.

It helps answer:

Which log lines belong to this user request?

In distributed systems, request IDs are extremely valuable.

## Deep Dive 7: Health Check Endpoints

Example:

- GET /health/live

- GET /health/ready

Live:

```text
{
  "status": "ok"
}

```

Ready:

```text
{
  "status": "ready",
  "checks": {
    "database": "ok",
    "cache": "ok"
  }
}

```

Do not expose sensitive dependency details publicly.

Internal readiness may include more detail.

## Deep Dive 8: Load Balancer as a Single Point of Failure

A load balancer can become the new bottleneck or SPOF.

Mitigations:

- use cloud-managed highly available LB,

- run redundant load balancers,

- use DNS failover,

- use anycast or multiple entry points,

- monitor LB capacity.

But note:

High availability of the LB does not make the whole system highly available if backend servers or database are single points of failure.

## Deep Dive 9: Warm Pools and Pre-Warming

If new servers take time to become ready, keep a warm pool of initialized servers.

Example:

- Minimum 3 ready servers

- Burst capacity pre-initialized but not receiving full traffic

This reduces cold-start impact during spikes.

## Deep Dive 10: Scaling Based on Latency

CPU-based autoscaling may be too late.

Latency-based autoscaling can react earlier.

Example:

`If p95 latency > 500 ms for 2 minutes, scale out.`

But latency-based scaling must avoid oscillation.

Use:

- stabilization windows,

- cooldown periods,

- min/max bounds.

# Active Learning Checks

Pause and think before reading answers.

## Think About It

Question:

Why can adding more application servers sometimes make a system worse?

Answer direction:

If the bottleneck is downstream, such as the database, more app servers can create more concurrent queries and connections, increasing pressure and causing worse latency or failure.

## Predict

Question:

A system has two app servers behind a load balancer. Sessions are stored in local memory. User logs in and request lands on Server 1. Next request lands on Server 2. What happens?

Answer direction:

Server 2 does not know the session. The user may appear logged out or receive 401 Unauthorized.

## Find the Bottleneck

Question:

Metrics show:

- App server CPU: 95%

- Database CPU: 20%

- Cache hit rate: 95%

- Latency: high

Where is the bottleneck?

Answer direction:

Application server CPU is saturated. Horizontal scaling of app servers may help, assuming database and cache remain healthy.

## Find the Failure

Question:

A load balancer is the only entry point and it fails. Backend servers are healthy. What happens?

Answer direction:

Clients cannot reach the system. The load balancer is a single point of failure.

## Compare

Question:

Which is better for horizontal scaling?

Option A:

`Sessions stored in app server memory + sticky sessions`

Option B:

`Sessions stored in shared cache + stateless app servers`

Answer direction:

Option B is generally better. It allows any server to handle any request and survives individual server failure more gracefully.

## Design This

Question:

You have three app servers and a login system. How would you allow users to stay logged in regardless of which server handles the request?

Answer direction:

Use one of:

- shared session store,

- database-backed sessions,

- signed tokens,

- hybrid token system.

Avoid relying on local memory unless using sticky sessions as a temporary workaround.

# Architecture Exercise

## Weak Design

A startup deploys two app servers and uses DNS round robin:

- [Client]

- |

- v

- DNS returns Server 1 or Server 2 IP

- |

- +--> [App Server 1]

- +--> [App Server 2]

- |

- v

- [Database]

Sessions are stored in local memory.

There are no health checks.

There is no load balancer.

There is no monitoring.

## Your Task

Identify the problems.

Ask:

- What happens if Server 1 crashes?

- What happens if a user’s session is on Server 1 but DNS sends them to Server 2?

- How do clients know which server is healthy?

- What happens during deployment?

- What happens if one server is slow?

- Can you scale to five servers easily?

## Hint 1 — State Hint

Local sessions prevent free request distribution.

## Hint 2 — Health Hint

DNS round robin does not know whether a server is healthy.

Clients may keep trying failed servers.

## Hint 3 — Entry Point Hint

A load balancer or reverse proxy provides a single stable entry point and active health checking.

## Hint 4 — Observability Hint

Without monitoring, you will discover failures from users.

## Improved Design Direction

- [Client]

- |

- v

- [Load Balancer / Reverse Proxy]

- |

- +--> [App Server 1]

- +--> [App Server 2]

- +--> [App Server 3]

- |

- +--> [Shared Session Store / Cache]

- |

- +--> [Database]

- |

- +--> [Monitoring / Logs]

Add:

- health checks,

- stateless or shared-state sessions,

- connection pooling,

- autoscaling if traffic varies,

- request IDs,

- alerts.

This is more robust and scalable.

# Design Exercise: Scaling TaskTracker Application Tier

Let us practice a full application-tier scaling design.

## Problem

TaskTracker has:

- 10 million registered users

- 1 million daily active users

- 20 requests per active user per day

- 90% reads

- 10% writes

- Peak factor 5x

Estimate:

- Daily requests = 1,000,000 × 20 = 20,000,000

- Average RPS = 20,000,000 / 86,400 ≈ 231

- Peak RPS ≈ 231 × 5 = 1,157

Suppose each app server can comfortably handle 300 requests/sec with current code and dependencies.

How many app servers are needed for peak?

Rough estimate:

`1,157 / 300 ≈ 3.86`

So at least 4 servers, plus headroom.

Maybe 5 or 6 servers.

But the real design is not just counting servers.

You must design the application tier properly.

## Step 1: Clarify Requirements

Questions to ask:

- What availability target?

- Are sessions required?

- Do users upload files?

- Are there long-lived connections?

- What p95 latency target?

- Does the system experience spikes?

- Is it multi-region?

- What downstream dependencies exist?

Assume:

- 99.9% availability,

- p95 latency under 300 ms,

- browser and mobile clients,

- login sessions required,

- no real-time WebSocket in this exercise,

- single region initially,

- database and cache already scaled reasonably.

## Step 2: Functional Requirements

Application servers must handle:

- authentication,

- task CRUD,

- project CRUD,

- comments,

- user profile,

- notifications API,

- search API maybe.

## Step 3: Non-Functional Requirements

- handle peak 1,200 requests/sec,

- survive individual app server failure,

- allow zero-downtime deployments,

- maintain user sessions,

- protect database from connection overload,

- provide observability.

## Step 4: Make Application Servers Stateless

Move state out of local memory.

Options:

### Session handling

Use shared session store or token-based auth.

For browser sessions:

`session:{session_id} → user_id, csrf_token, expires_at`

stored in distributed cache.

For mobile/API:

`Authorization: Bearer access_token`

with short-lived access token and refresh token stored server-side if revocation is needed.

### File uploads

Do not store uploaded files on local app server disk.

Use object storage.

### Temporary workflow state

Store in cache/database, not local memory.

## Step 5: Add Load Balancer

Architecture:

- [Clients]

- |

- v

- [Load Balancer]

- |

- +--> [App Server 1]

- +--> [App Server 2]

- +--> [App Server 3]

- +--> [App Server 4]

- +--> [App Server 5]

- |

- +--> [Distributed Cache / Session Store]

- |

- +--> [Database]

Load balancer responsibilities:

- single entry point,

- TLS termination,

- health checks,

- request distribution,

- basic routing,

- request IDs.

## Step 6: Configure Health Checks

Add:

- GET /health/live

- GET /health/ready

Ready check may verify:

- app process running,

- config loaded,

- cache reachable,

- database reachable,

- connection pool initialized.

Use conservative thresholds to avoid flapping.

## Step 7: Tune Connection Pools

Each app server should have bounded database connection pool.

Example:

`5 app servers × 20 DB connections = 100 connections`

If autoscaling to 20 servers:

`20 × 20 = 400 connections`

Ensure database can handle that, or use a connection pooler/proxy.

Also limit:

- HTTP client connections to downstream services,

- thread pool sizes,

- request concurrency.

## Step 8: Add Autoscaling

Policy example:

- Minimum: 4 app servers

- Maximum: 20 app servers

- Scale out if:

- - CPU > 70% for 3 minutes, or

- - p95 latency > 500 ms for 2 minutes

- Scale in if:

- - CPU < 30% for 10 minutes

- Cooldown: 5 minutes

But also consider:

- database capacity,

- cache capacity,

- cold starts,

- scheduled events.

## Step 9: Handle Failure

If one app server fails:

- load balancer stops routing to it,

- remaining servers handle traffic,

- autoscaler may replace it.

If session store fails:

- users may need to re-login,

- critical APIs may degrade,

- alert immediately.

If database fails:

- app servers may become unhealthy,

- readiness checks may fail,

- system should degrade gracefully,

- do not let all servers crash-loop.

## Step 10: Add Observability

Monitor:

- RPS per server,

- latency p50/p95/p99,

- error rate,

- CPU/memory,

- connection pool usage,

- cache hit rate,

- database latency,

- health check failures,

- autoscaling events.

Use request IDs to trace requests across load balancer, app servers, cache, and database.

## Hint System

If you want to try before reading the solution:

### Hint 1 — Requirements Hint

Ask about sessions, latency, availability, and downstream limits.

### Hint 2 — Architecture Hint

Use load balancer + stateless app servers + shared session store.

### Hint 3 — Scaling Hint

Estimate server count from peak RPS and per-server capacity, but add headroom.

### Hint 4 — Reliability Hint

Health checks, redundant LB, connection limits, and monitoring are necessary.

## Final Solution Direction

A reasonable application-tier design:

- [Clients]

- |

- v

- [Highly Available Load Balancer / Reverse Proxy]

- |

- +--> [App Server 1]

- +--> [App Server 2]

- +--> [App Server 3]

- +--> [App Server 4]

- +--> [App Server 5]

- |

- +--> [Distributed Cache / Session Store]

- |

- +--> [Database]

- |

- +--> [Object Storage for files]

- |

- +--> [Monitoring / Logs / Traces]

Key properties:

- stateless app servers,

- shared session/cache,

- health checks,

- bounded connection pools,

- autoscaling with guardrails,

- request IDs,

- graceful degradation,

- monitoring and alerts.

This design can handle individual app server failures and traffic growth, provided the database and cache are also scaled appropriately.

# Practice Questions

Try answering without rereading.

## Conceptual Questions

- What is an application server?

- What resources can bottleneck an application server?

- What is vertical scaling?

- What is horizontal scaling?

- What is application state?

- What does stateless mean?

- Why are stateless servers easier to scale?

- What is a load balancer?

- What problems does a load balancer solve?

- What problems does a load balancer not solve?

- What is a reverse proxy?

- How is a reverse proxy different from a forward proxy?

- What is a health check?

- What is the difference between liveness and readiness?

- What are sticky sessions?

- Why are sticky sessions problematic?

- What is a session store?

- What is autoscaling?

- What is a cold start?

- Why can adding app servers overload a database?

## Scenario Questions

### Question 1

A system has high app server CPU and low database CPU.

What scaling option is likely useful?

Answer direction:

Horizontal scaling of app servers, possibly vertical scaling, after confirming code efficiency.

### Question 2

A system has low app server CPU but high database CPU.

Will adding app servers help?

Answer direction:

Usually no. It may worsen database load.

### Question 3

Users randomly appear logged out.

What is a likely cause?

Answer direction:

Session state stored in local server memory while requests go to different servers.

### Question 4

A load balancer marks a server unhealthy, then healthy, then unhealthy repeatedly.

What is this called?

Answer direction:

Health check flapping.

### Question 5

Traffic spikes at 9 AM every weekday.

What scaling strategy may help?

Answer direction:

Scheduled scaling or autoscaling with headroom.

# Interview Questions

These are common beginner-to-intermediate system design interview questions.

## Question 1

Interviewer: What is the difference between vertical and horizontal scaling?

Good answer direction:

Vertical scaling means making one server bigger. Horizontal scaling means adding more servers and distributing work across them. Vertical scaling is simpler but limited and often remains a single point of failure. Horizontal scaling is more complex but usually more flexible and resilient.

## Question 2

Interviewer: Why is statelessness important for scaling application servers?

Good answer direction:

Stateless servers do not rely on local memory between requests, so any server can handle any request. This makes load balancing, failover, autoscaling, and deployments easier. State still exists, but it is stored in shared systems like databases, caches, or tokens.

## Question 3

Interviewer: What does a load balancer do?

Good answer direction:

A load balancer provides a single entry point and distributes requests across healthy backend servers. It can perform health checks, terminate TLS, route traffic, and improve fault tolerance. It does not fix bottlenecks in backend services or databases.

## Question 4

Interviewer: What are sticky sessions and why are they usually not ideal?

Good answer direction:

Sticky sessions route the same client to the same server, often because session state is stored locally. They can work temporarily, but they make failover, scaling, and deployments harder because server failure can lose session state and load distribution becomes less flexible.

## Question 5

Interviewer: How would you handle user sessions across multiple app servers?

Good answer direction:

I would externalize session state into a shared session store such as a distributed cache or database, or use token-based authentication. For browser apps, shared sessions are common. For APIs/mobile, short-lived tokens with refresh mechanisms may be better.

## Question 6

Interviewer: What is the difference between a load balancer and a reverse proxy?

Good answer direction:

A load balancer focuses on distributing traffic across multiple servers. A reverse proxy receives requests on behalf of backend servers and forwards them, often adding routing, TLS termination, header manipulation, and caching. In practice, the same component may perform both roles.

## Question 7

Interviewer: What health checks would you configure for app servers?

Good answer direction:

I would separate liveness and readiness. Liveness checks whether the process is running. Readiness checks whether the server can safely accept traffic, including dependencies like database/cache if appropriate. Checks should be lightweight and tuned to avoid flapping.

## Question 8

Interviewer: Can autoscaling solve all performance problems?

Good answer direction:

No. Autoscaling can add capacity, but if the bottleneck is a slow database, bad queries, hot keys, or an overloaded dependency, adding app servers may make things worse. Autoscaling works best when the application tier is stateless and downstream systems have capacity.

## Question 9

Interviewer: A system becomes slower after adding more app servers. What might be happening?

Good answer direction:

The bottleneck may be downstream, such as the database. More app servers can increase concurrent connections and queries, exhausting database resources. I would check database latency, connection counts, lock contention, and cache hit rate.

## Question 10

Interviewer: What is the difference between Layer 4 and Layer 7 load balancing?

Good answer direction:

Layer 4 load balancing works at the transport level, routing TCP/UDP connections based on IP/port. Layer 7 load balancing understands application protocols like HTTP and can route by path, host, headers, or cookies. Layer 7 is more flexible but may use more resources.

# Self-Check

Ask yourself honestly:

- Can I explain why one server becomes insufficient?

- Can I compare vertical and horizontal scaling?

- Can I explain what stateless means?

- Can I explain why local sessions break horizontal scaling?

- Can I describe what a load balancer does?

- Can I explain sticky sessions and their drawbacks?

- Can I describe health checks and why they matter?

- Can I explain how sessions can be shared across servers?

- Can I describe autoscaling and its risks?

- Can I explain why adding app servers may overload a database?

- Can I design a basic load-balanced stateless application tier?

- Can I identify failure scenarios in a multi-server architecture?

If you can answer most of these, you are ready to continue.

If not, review:

- stateless vs stateful,

- load balancing algorithms,

- session storage options,

- health checks,

- and autoscaling trade-offs.

# DSA/Backend/Coding Connection

Application server scaling connects to programming and backend development in several ways.

| Programming Concept | System Design Connection |
| --- | --- |
| Function statelessness | Stateless services |
| Thread pools | Server concurrency limits |
| Queues | Request buffering, backpressure |
| Hash maps | Session stores, caches |
| TTL | Session expiration |
| Locks | Concurrency and shared state |
| Serialization | Request/response handling |
| Connection pools | Database/client resource limits |
| Load balancing | Distributing work across workers |
| Health checks | Monitoring and readiness |
| Big-O complexity | Expensive endpoints saturate servers |

For example, a backend function that stores user session data in a local dictionary is like a stateful server.

If you move that dictionary to Redis or a database, you are externalizing state.

If you make multiple workers read from the same store, you are simulating horizontal scaling.

System design often feels large, but many ideas mirror concurrency, state management, and resource limits from programming.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what an application server is,
- what limits a single application server has,
- why traffic growth creates bottlenecks,
- what vertical scaling is,
- what horizontal scaling is,
- what application state is,
- what a stateless server is,
- what a stateful server is,
- why stateless architecture is easier to scale,
- what a load balancer is,
- where a load balancer sits in the architecture,

## Key Takeaways (recorded)

- This chapter taught you how to scale the application server layer.
- You learned:
- an application server processes requests and applies business logic,
- single servers have CPU, memory, network, connection, and concurrency limits,
- vertical scaling makes one server bigger,
- horizontal scaling adds more servers,
- horizontal scaling requires request distribution and state management,
- stateless application servers are easier to scale,
- state should be externalized to databases, caches, tokens, or object storage,
- load balancers distribute traffic and improve fault tolerance,

## Self-Assessment (recorded)

- Distribution
- Fault tolerance
- Health checking
- Single stable entry point
- TLS termination
- Routing
- Session affinity
- Observability

