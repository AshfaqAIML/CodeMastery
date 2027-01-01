---
lesson_id: SYSTEM-DESIGN-CH01-L02
title: "Chapter 2 — How the Web and Backend Systems Work"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 54
order: 2
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-2-how-the-web-and-backend-systems-work"
---

**Summary.** Backend systems exist to receive and process requests.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what a network is,
- what the internet is,
- what a client is in a real web system,
- what a server is in a real web system,
- what an IP address is,
- what a domain name is,
- what DNS does,
- what a URL is,
- what a port is,
- what HTTP is,
- what HTTPS is,

---

# Chapter 2 — How the Web and Backend Systems Work

In Chapter 1, you learned the basic mental model:

`Client → Server → Database`

That model is correct, but it is still too abstract.

Now we need to answer a more concrete question:

When a user opens a website or mobile app, what actually happens between their device and the backend system?

This chapter explains how the web and backend systems work from a beginner’s perspective.

You will learn how a request travels from a browser or mobile app, through the internet, to a server, and back again.

We will cover:

- the internet,

- clients and servers,

- IP addresses,

- domain names,

- DNS,

- URLs,

- ports,

- HTTP,

- HTTPS,

- TCP at a conceptual level,

- requests and responses,

- what happens when you type a URL,

- common failure points,

- and how this understanding helps you design backend systems.

This chapter is not meant to make you a networking expert.

It is meant to give you the mental model needed to understand backend architecture.

## Why This Matters

Backend systems exist to receive and process requests.

If you do not understand how requests reach a backend, you cannot properly design or debug the backend.

For example, consider these problems:

- A user says: “The website is slow.”

- A user says: “I cannot log in.”

- A user says: “The app shows a network error.”

- A user says: “The page returns 404.”

- A user says: “The SSL certificate warning appeared.”

- A user says: “The API works locally but not in production.”

To answer these, you need to know where the request is failing.

Is it:

- DNS?

- network connectivity?

- TLS/HTTPS?

- the web server?

- the application server?

- the database?

- the client app?

- a firewall?

- a timeout?

System design becomes much easier when you can trace the path of a request.

## Prerequisites

You should have read Chapter 1 and understand:

- client,

- server,

- request,

- response,

- database,

- API,

- architecture,

- basic system design vocabulary.

No networking background is required.

# Start With a Real-World Problem

Suppose you have a simple web application called TaskTracker.

A user opens their browser and types:

The browser shows a list of tasks.

That seems simple.

But many things had to happen:

- The browser had to understand the URL.

- It had to find the server’s IP address.

- It had to open a network connection.

- It had to establish a secure HTTPS connection.

- It had to send an HTTP request.

- The server had to receive the request.

- The server had to check whether the user is logged in.

- The server had to fetch tasks from a database or cache.

- The server had to send an HTTP response.

- The browser had to render the tasks.

If any one of these steps fails, the user sees an error.

Now suppose the page takes 8 seconds to load.

Where is the problem?

It could be:

- DNS is slow,

- the network is slow,

- the server is overloaded,

- the database query is slow,

- the response payload is too large,

- the browser is doing heavy rendering,

- or a third-party service is delaying the response.

Without understanding the request path, you are guessing.

With understanding, you can investigate systematically.

# Intuition

The internet is a huge network of connected computers.

For two computers to communicate, they need several things:

- An address

They need to know where to send the message.

- A route

The message must travel through networks.

- A reliable delivery mechanism

Messages may be lost, reordered, or duplicated.

- A shared language

Both sides must understand the message format.

- Security, if needed

The message should not be readable or modifiable by attackers.

A useful analogy is sending a physical letter.

| Letter Analogy | Internet Equivalent |
| --- | --- |
| Recipient address | IP address |
| Human-readable name like “Alice’s house” | Domain name |
| Phonebook that maps name to address | DNS |
| Postal system | Internet/network routing |
| Numbered envelopes and delivery confirmation | TCP |
| Language of the letter | HTTP |
| Sealed envelope | HTTPS/TLS |
| Contents of the letter | Request/response body |

System design does not require you to know every detail of the postal system.

But you do need to know that letters can be lost, delayed, misdelivered, opened, or forged.

Similarly, network requests can fail, become slow, be intercepted, or be rejected.

# Core Concept

We will now build the concepts one by one.

Each term will follow this pattern:

Simple explanation → formal term → example → practical use

## 1. What Is a Network?

### Simple explanation

A network is a group of computers that can communicate with each other.

### Formal term

Computer network.

### Example

Your home Wi-Fi network connects:

- your laptop,

- your phone,

- your smart TV,

- your router.

The internet is a global network of networks.

### Practical use

Backend systems communicate over networks.

A mobile app on a user’s phone may talk to a server in a data center thousands of kilometers away.

Networks introduce:

- delay, called latency,

- limited capacity, called bandwidth,

- packet loss,

- routing failures,

- firewalls,

- security risks.

This is why system design must account for network behavior.

## 2. What Is the Internet?

### Simple explanation

The internet is the global system of interconnected computer networks that use standard communication rules.

### Formal term

Internet.

### Example

When your browser loads a webpage, it communicates with servers around the world using the internet.

### Practical use

In system design, “the internet” is often treated as an unreliable medium.

Requests may:

- take time,

- fail,

- be retried,

- be blocked,

- be intercepted,

- arrive out of order,

- or never arrive.

A robust backend assumes the network is not perfect.

## 3. What Is a Client in a Web System?

### Simple explanation

A client is the software that asks for something.

### Formal term

Client.

### Example

In a web system, the client is often:

- a browser,

- a mobile app,

- a desktop app,

- a command-line tool,

- or another service.

### Practical use

The client initiates requests.

For example:

`Browser asks server for the task list.`

The client is usually outside your full control.

Users may:

- use old browsers,

- have slow networks,

- modify requests,

- use automated scripts,

- or go offline.

Therefore, the backend must never blindly trust the client.

## 4. What Is a Server in a Web System?

### Simple explanation

A server is the software or machine that receives requests and responds to them.

### Formal term

Server.

### Example

A TaskTracker backend server may receive this request:

`Give me the tasks for user Alice.`

It may respond:

`Here are Alice's tasks.`

### Practical use

Servers are where backend logic lives.

They may:

- authenticate users,

- validate input,

- enforce permissions,

- query databases,

- call other services,

- generate responses,

- log activity,

- and handle errors.

A server is not just hardware.

It is a program running on hardware.

That program has limits:

- CPU,

- memory,

- disk,

- network,

- open connections,

- threads/processes,

- database connections.

System design often begins by asking whether these limits are sufficient.

## 5. What Is an IP Address?

### Simple explanation

An IP address is a numeric address that identifies a device on a network.

### Formal term

IP address, Internet Protocol address.

### Example

An IPv4 address looks like:

`192.0.2.15`

An IPv6 address looks like:

`2001:db8::1`

### Practical use

Computers route messages using IP addresses.

When your browser wants to contact `tasktracker.example`, it eventually needs an IP address.

For example:

`tasktracker.example → 198.51.100.24`

Important beginner points:

- IP addresses are not usually memorable.

- A server’s IP address can change.

- One domain name may map to multiple IP addresses.

- One IP address may serve multiple domain names.

- Private IP addresses are used inside networks.

- Public IP addresses are reachable over the internet.

There is also a special address:

`localhost`

or:

`127.0.0.1`

This refers to your own machine.

It is extremely useful during development.

Example:

This means:

Connect to port 8080 on my own computer.

## 6. What Is a Domain Name?

### Simple explanation

A domain name is a human-readable name for a website or service.

### Formal term

Domain name.

### Example:

- tasktracker.example

- google.com

- api.mycompany.com

### Practical use

Domain names make systems easier to use and easier to operate.

Instead of telling users:

`Visit 198.51.100.24`

you tell them:

`Visit tasktracker.example`

Domain names also give flexibility.

If your server IP changes, users can still use the same domain name.

You only update DNS.

## 7. What Is DNS?

### Simple explanation

DNS is like a phonebook for the internet.

It converts domain names into IP addresses.

### Formal term

Domain Name System, or DNS.

### Example:

`tasktracker.example → 198.51.100.24`

### Practical use

Before a browser can connect to a server, it usually needs to know the server’s IP address.

DNS provides that mapping.

## How DNS Works Conceptually

Suppose your browser wants to visit:

The browser may not know the IP address of `tasktracker.example`.

So it asks a DNS resolver.

A DNS resolver is a service that helps find DNS records.

Conceptual flow:

- Browser

- |

- v

- DNS Resolver

- |

- v

- DNS System

- |

- v

- Returns IP address

- |

- v

- Browser connects to IP address

A simplified DNS lookup:

- 1. Browser asks: "What is the IP address of tasktracker.example?"

- 2. Resolver checks its cache.

- 3. If not cached, resolver asks DNS servers.

- 4. DNS system returns an IP address.

- 5. Resolver returns the IP address to the browser.

- 6. Browser connects to that IP address.

DNS can also return multiple IP addresses.

For example:

- tasktracker.example → 198.51.100.24

- tasktracker.example → 198.51.100.25

This can be used for:

- redundancy,

- load distribution,

- geographic routing.

You do not need to master DNS internals yet.

For system design, remember:

DNS translates human-friendly names into machine-friendly addresses.

## Important DNS Record Types

You may hear these terms:

| Record Type | Simple Meaning |
| --- | --- |
| A record | Maps a domain name to an IPv4 address |
| AAAA record | Maps a domain name to an IPv6 address |
| CNAME record | Maps one domain name to another domain name |
| TXT record | Stores arbitrary text, often used for verification or policies |
| MX record | Mail exchange record, used for email routing |

For backend web systems, the most common ones are:

- A,

- AAAA,

- CNAME.

Example:

- A    tasktracker.example    198.51.100.24

- CNAME api.tasktracker.example  tasktracker.example

This means:

`api.tasktracker.example points to tasktracker.example`

## DNS Caching

DNS results are often cached.

Caching makes repeated lookups faster.

But caching can also cause delays when DNS records change.

For example, if you move your service to a new IP address, some clients may still use the old IP until their DNS cache expires.

This is important in system design because:

DNS changes are not instantly visible everywhere.

## 8. What Is a URL?

### Simple explanation

A URL is an address that points to a resource on the web.

### Formal term

Uniform Resource Locator, or URL.

### Example:

### Practical use

A URL tells the client:

- what protocol to use,

- which host to contact,

- which port to use, if not default,

- which path to request,

- what query parameters to send,

- and optionally which fragment to focus on.

## Parts of a URL

Consider this URL:

Breakdown:

| Part | Value | Meaning |
| --- | --- | --- |
| Scheme | https | Use HTTPS protocol |
| Host | tasktracker.example | Domain name of the server |
| Port | 8443 | Specific service endpoint on the server |
| Path | /tasks | Resource being requested |
| Query | status=open&page=2 | Extra parameters |
| Fragment | today | Client-side section identifier |

The fragment is usually not sent to the server.

It is used by the browser.

For example:

The browser may scroll to the section with ID `installation`.

## Default Ports

If the port is not specified, default ports are used.

For HTTP:

means port 80.

For HTTPS:

means port 443.

So these are equivalent:

and:

## 9. What Is a Port?

### Simple explanation

A port is like a door number on a computer.

A computer can run many services at the same time.

Ports help separate them.

### Formal term

Port.

### Example:

- IP address: 198.51.100.24

- Port: 443

Together:

`198.51.100.24:443`

This identifies a specific service on that machine.

### Practical use

Common ports:

| Port | Common Use |
| --- | --- |
| 22 | SSH |
| 80 | HTTP |
| 443 | HTTPS |
| 3306 | MySQL |
| 5432 | PostgreSQL |
| 6379 | Redis |
| 8080 | Common development HTTP server |

Important beginner distinction:

An IP address identifies a machine.

A port identifies a service on that machine.

Example:

- 198.51.100.24:80

- 198.51.100.24:443

- 198.51.100.24:22

These are three different services on the same machine.

## 10. What Is TCP?

### Simple explanation

TCP is a protocol that helps two computers exchange data reliably over a network.

### Formal term

Transmission Control Protocol, or TCP.

### Example

When your browser connects to a web server over HTTPS, it usually creates a TCP connection first.

### Practical use

The internet sends data in small chunks called packets.

Packets can be:

- lost,

- delayed,

- duplicated,

- or received out of order.

TCP helps solve these problems by providing:

- ordered delivery,

- error detection,

- retransmission of lost data,

- flow control,

- connection management.

A simple analogy:

IP is like writing an address on an envelope.

TCP is like a postal service that ensures pages arrive in order and missing pages are resent.

## TCP Connection Conceptually

Before HTTP data is exchanged, TCP usually establishes a connection.

Simplified idea:

- Client: "Can we talk?"

- Server: "Yes."

- Client: "Okay, starting now."

This is often called a three-way handshake, but you do not need to memorize the exact packet names.

What matters is:

TCP creates a reliable stream between two endpoints.

Once the TCP connection exists, HTTP messages can be sent over it.

## TCP Timeouts

TCP connections can fail or stall.

For example:

- the server may be down,

- a firewall may block the connection,

- the network may drop packets,

- the server may be overloaded.

If no response arrives, the client or server may eventually time out.

Timeouts are extremely important in system design.

A request that waits forever is worse than a request that fails clearly.

Later, you will learn how to design with:

- timeouts,

- retries,

- circuit breakers,

- backpressure,

- graceful degradation.

For now, understand:

Network calls are not instantaneous and not guaranteed.

## 11. What Is HTTP?

### Simple explanation

HTTP is the standard language used by clients and servers to exchange requests and responses on the web.

### Formal term

HyperText Transfer Protocol, or HTTP.

### Example

A browser may send:

- GET /tasks HTTP/1.1

- Host: tasktracker.example

The server may respond:

```text
HTTP/1.1 200 OK
Content-Type: application/json

{"tasks": []}


```
### Practical use

HTTP defines:

- request methods,

- request headers,

- request bodies,

- response status codes,

- response headers,

- response bodies.

HTTP is a request-response protocol.

That means:

The client sends a request.

The server sends a response.

Usually, the server does not spontaneously send data unless using special mechanisms such as WebSockets or server-sent events.

Those are advanced topics.

For standard backend design, start with request-response thinking.

## HTTP Methods

HTTP methods describe the desired action.

Common methods:

| Method | Simple Meaning |
| --- | --- |
| GET | Read data |
| POST | Create data or submit data |
| PUT | Replace data |
| PATCH | Update part of data |
| DELETE | Remove data |

Examples:

- GET /tasks

- POST /tasks

- PUT /tasks/123

- PATCH /tasks/123

- DELETE /tasks/123

For now, just understand that the method is part of the request.

You will study APIs more deeply later.

## HTTP Headers

Headers are extra metadata sent with a request or response.

Examples of request headers:

- Host: tasktracker.example

- Authorization: Bearer abc123

- Accept: application/json

- User-Agent: Mozilla/5.0

Examples of response headers:

- Content-Type: application/json

- Content-Length: 128

- Cache-Control: no-store

- Set-Cookie: session=xyz; Secure; HttpOnly

Headers can carry:

- authentication information,

- content type,

- caching instructions,

- cookies,

- request identifiers,

- CORS information,

- compression information.

In system design, headers often matter for:

- security,

- caching,

- observability,

- API versioning,

- load balancing,

- tracing.

## HTTP Body

The body is the main payload of a request or response.

For example, a POST request may have a JSON body:

```text
{
  "title": "Study system design",
  "priority": "high"
}

```

A response may have a JSON body:

```text
{
  "task_id": 123,
  "status": "created"
}

```

Not every request has a body.

For example, a simple GET request often has no body.

## HTTP Status Codes

Status codes tell the client what happened.

They are grouped by first digit.

| Range | General Meaning |
| --- | --- |
| 1xx | Informational |
| 2xx | Success |
| 3xx | Redirection |
| 4xx | Client error |
| 5xx | Server error |

Common status codes:

| Code | Meaning |
| --- | --- |
| 200 OK | Request succeeded |
| 201 Created | Resource created |
| 204 No Content | Success, but no response body |
| 301 Moved Permanently | Resource permanently moved |
| 302 Found | Temporary redirect |
| 400 Bad Request | Invalid request |
| 401 Unauthorized | Authentication required or failed |
| 403 Forbidden | Authenticated but not allowed |
| 404 Not Found | Resource not found |
| 409 Conflict | Conflict with current state |
| 429 Too Many Requests | Rate limited |
| 500 Internal Server Error | Server failed unexpectedly |
| 502 Bad Gateway | Upstream server invalid response |
| 503 Service Unavailable | Server temporarily unable to handle request |
| 504 Gateway Timeout | Upstream server timed out |

Beginners often confuse these.

Important distinctions:

- 401 means “who are you?” or “login failed.”

- 403 means “I know who you are, but you are not allowed.”

- 404 means “that thing does not exist or is not visible.”

- 500 means “the server had a problem.”

- 503 often means “temporarily overloaded or under maintenance.”

Status codes are part of the contract between client and server.

Good status codes make systems easier to debug and operate.

## 12. What Is HTTPS?

### Simple explanation

HTTPS is HTTP secured with encryption.

### Formal term

HyperText Transfer Protocol Secure, or HTTPS.

HTTPS is HTTP running inside TLS.

### Simple formula:

`HTTPS = HTTP + TLS`

### Practical use

HTTPS protects data in transit.

It provides:

- Confidentiality

Eavesdroppers cannot easily read the data.

- Integrity

Attackers cannot easily modify the data without detection.

- Authentication

The client can verify it is talking to the intended server.

## Why HTTP Alone Is Dangerous

Suppose a user sends this over plain HTTP:

`password: secret123`

Anyone who can intercept the network traffic may see:

`secret123`

This is unacceptable for real systems.

HTTPS encrypts the communication so that passive observers cannot easily read the contents.

## What Is TLS?

### Simple explanation

TLS is a protocol that encrypts communication between two endpoints.

### Formal term

Transport Layer Security, or TLS.

Older name: SSL.

You may hear both, but TLS is the modern term.

### Practical use

TLS is used for:

- HTTPS websites,

- secure API calls,

- encrypted database connections,

- secure service-to-service communication,

- email security,

- and many other network protocols.

## TLS Certificates

For HTTPS, the server presents a certificate.

A certificate helps prove:

This public key belongs to this domain.

Certificates are issued by Certificate Authorities, or CAs.

Conceptually:

- Certificate Authority says:

- "I verify that this certificate belongs to tasktracker.example."

Browsers trust many well-known CAs.

If the certificate is invalid, expired, mismatched, or untrusted, the browser shows a warning.

Common TLS errors:

- certificate expired,

- certificate name mismatch,

- self-signed certificate not trusted,

- incomplete certificate chain,

- system clock wrong.

For system design, the important point is:

HTTPS requires correct certificate management.

## TLS Handshake Conceptually

Before encrypted HTTP data is sent, the client and server perform a TLS handshake.

Simplified:

- Client: Hello, here are my supported encryption options.

- Server: Hello, here is my certificate and chosen option.

- Client: I verify your certificate and generate a shared secret.

- Server: Okay.

- Both: Now we can encrypt HTTP traffic.

You do not need to memorize the cryptographic details.

What matters:

- TLS adds setup time,

- TLS provides security,

- certificate mistakes cause failures,

- HTTPS is usually worth the overhead.

## 13. What Is JSON?

### Simple explanation

JSON is a common text format for exchanging structured data.

### Formal term

JavaScript Object Notation, or JSON.

### Example:

```text
{
  "task_id": 123,
  "title": "Study system design",
  "status": "open",
  "tags": ["learning", "backend"]
}


```
### Practical use

Many web APIs use JSON because:

- it is readable,

- it supports nested data,

- it is widely supported,

- it works well with HTTP.

Other formats exist, such as XML, Protocol Buffers, MessagePack, and CSV.

The best format depends on the system.

For beginner web backend design, JSON is the most common starting point.

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| Network | Connected computers that can communicate |
| Internet | Global network of networks |
| Client | The side that sends a request |
| Server | The side that receives and responds to requests |
| IP address | Numeric address of a device on a network |
| Domain name | Human-readable name for a service |
| DNS | System that maps domain names to IP addresses |
| URL | Address of a resource on the web |
| Port | Service endpoint on a machine |
| TCP | Reliable transport protocol |
| HTTP | Request-response protocol for web communication |
| HTTPS | HTTP secured using TLS |
| TLS | Encryption and authentication protocol |
| Request | Message asking the server to do something |
| Response | Answer returned by the server |
| Header | Metadata attached to a request or response |
| Body | Main data payload of a request or response |
| Status code | Numeric result of a request |
| JSON | Common structured data format |
| localhost | Special address referring to your own machine |
| Packet | Small unit of data sent over a network |
| Latency | Delay before data arrives or response completes |
| Bandwidth | Amount of data that can be transferred per time |

# Mental Model

A useful mental model is layered communication.

Conceptually:

```text
User intention
    ↓
Browser or mobile app creates an HTTP request
    ↓
HTTPS/TLS secures the message
    ↓
TCP provides reliable delivery
    ↓
IP routes packets across networks
    ↓
Server receives the request
    ↓
Application logic processes it
    ↓
Database or other data store is accessed
    ↓
Response travels back through the layers
    ↓
Client displays result

```

A simpler stack:

```text
HTTP / HTTPS
    ↓
TCP
    ↓
IP
    ↓
Network hardware

```

You do not need to implement these layers.

But when debugging, it helps to know which layer may be failing.

Example:

| Symptom | Likely Layer |
| --- | --- |
| Cannot resolve domain | DNS |
| Connection refused | TCP/port/firewall/server |
| SSL certificate warning | TLS |
| 404 Not Found | HTTP/application routing |
| 500 Internal Server Error | Application/server |
| Slow database response | Backend/data layer |
| App crashes before request | Client |

# Architecture Diagram

Let us start with the simplest real web architecture.

## Local Development Architecture

- [Browser]

- |

- |

- v

- [Server Running on Same Computer]

- |

- v

- [Database]

This is common during development.

The browser and server run on the same machine.

`localhost` means “this computer.”

Port `8080` identifies the server process.

No public internet is required.

## Internet-Facing Architecture

- [User Browser]

- |

- | 1. DNS lookup

- v

- [DNS System]

- |

- | returns IP address

- v

- [User Browser]

- |

- | 2. HTTPS request

- v

- [Server at IP:443]

- |

- | 3. Query

- v

- [Database]

This is closer to production.

The browser first resolves the domain name, then connects to the server’s IP address over HTTPS.

## More Realistic Request Path

- [Client]

- |

- | HTTPS request

- v

- [Network / Internet]

- |

- v

- [Firewall / Security Group]

- |

- v

- [Web Server / API Server]

- |

- +--> [Authentication]

- |

- +--> [Business Logic]

- |

- +--> [Database]

- |

- +--> [Cache]

- |

- v

- [HTTP Response]

You do not need to understand every component yet.

The important idea is:

A request passes through multiple stages, and each stage can add delay, security checks, or failure modes.

# Step-by-Step Request Flow

Let us trace a concrete request.

Suppose a user visits:

## Step 1: User Action

The user opens the browser and enters the URL.

Or the user clicks a link.

Or the mobile app requests the task list.

## Step 2: Browser Parses the URL

The browser extracts:

- Scheme: https

- Host: tasktracker.example

- Path: /tasks

- Query: status=open

- Port: default 443

## Step 3: Browser Checks DNS Cache

The browser may already know the IP address.

If not, it asks the operating system or a DNS resolver.

## Step 4: DNS Lookup

The DNS system returns an IP address:

`tasktracker.example → 198.51.100.24`

If DNS fails, the browser cannot connect.

Typical error:

- Server not found

- DNS probe failed

## Step 5: Browser Opens a TCP Connection

The browser connects to:

`198.51.100.24:443`

TCP establishes a reliable connection.

If the server is down or firewall blocks the port, this may fail.

Typical errors:

- Connection refused

- Connection timed out

- Network unreachable

## Step 6: TLS Handshake

Because the scheme is HTTPS, the browser and server perform a TLS handshake.

The server presents its certificate.

The browser verifies:

- the certificate is valid,

- it belongs to tasktracker.example,

- it is not expired,

- it is issued by a trusted authority,

- the connection parameters are secure.

If TLS fails, the browser shows a security warning.

Typical errors:

- SSL certificate has expired

- Hostname mismatch

- Unable to establish secure connection

## Step 7: Browser Sends HTTP Request

Now encrypted HTTP traffic can be sent.

Conceptual request:

- GET /tasks?status=open HTTP/1.1

- Host: tasktracker.example

- Authorization: Bearer eyJhbGciOi...

- Accept: application/json

- User-Agent: Mozilla/5.0

The request says:

Give me the open tasks for the authenticated user.

## Step 8: Server Receives the Request

The server accepts the connection and reads the HTTP request.

It may:

- decode the path,

- parse query parameters,

- inspect headers,

- check authentication,

- enforce rate limits,

- create a request ID for logging.

## Step 9: Server Applies Business Logic

The server determines what to do.

For this request, it may:

- identify the user from the authentication token,

- check that the user is allowed to view tasks,

- decide which tasks to return,

- apply filters such as status=open,

- prepare pagination,

- choose whether to read from cache or database.

## Step 10: Server Accesses Data

The server may query the database.

Conceptual SQL:

```text
SELECT task_id, title, status, created_at
FROM tasks
WHERE user_id = 42
  AND status = 'open'
ORDER BY created_at DESC
LIMIT 50;

```

The database returns rows.

The server converts them into a response format, often JSON.

## Step 11: Server Sends HTTP Response

Conceptual response:

```text
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: private, max-age=0

{
  "tasks": [
    {
      "task_id": 101,
      "title": "Buy milk",
      "status": "open"
    },
    {
      "task_id": 102,
      "title": "Study system design",
      "status": "open"
    }
  ]
}

```

## Step 12: Browser Receives Response

The browser:

- checks the status code,

- parses headers,

- reads the body,

- hands data to the web application,

- renders the task list.

## Step 13: Connection May Be Reused

Modern HTTP often reuses connections for multiple requests.

This avoids repeating TCP and TLS setup for every asset or API call.

This is an optimization, but it also means connection management becomes part of system behavior.

# Failure Cases in the Request Flow

Let us examine what can fail at each step.

## DNS Failure

Symptom:

- Site cannot be reached

- Server not found

Possible causes:

- domain typo,

- DNS record missing,

- DNS resolver outage,

- stale DNS cache,

- network DNS blocked.

System design lesson:

DNS is a dependency. If DNS fails, users may not reach your system even if your servers are healthy.

## TCP Connection Failure

Symptom:

- Connection refused

- Connection timed out

Possible causes:

- server down,

- wrong port,

- firewall blocking,

- security group misconfigured,

- server overloaded,

- network route failure.

System design lesson:

A server must be reachable on the expected port and able to accept new connections.

## TLS Failure

Symptom:

- Certificate warning

- Secure connection failed

Possible causes:

- expired certificate,

- wrong domain in certificate,

- missing intermediate certificate,

- incorrect system clock,

- unsupported cipher suite.

System design lesson:

HTTPS requires certificate lifecycle management.

## HTTP 4xx Client Errors

Examples:

- 400 Bad Request

- 401 Unauthorized

- 403 Forbidden

- 404 Not Found

Possible causes:

- malformed request,

- missing authentication,

- insufficient permissions,

- wrong URL path,

- invalid parameter.

System design lesson:

Clear client errors help users and developers understand what went wrong.

## HTTP 5xx Server Errors

Examples:

- 500 Internal Server Error

- 502 Bad Gateway

- 503 Service Unavailable

- 504 Gateway Timeout

Possible causes:

- application bug,

- database failure,

- dependency timeout,

- server overload,

- deployment issue,

- upstream service unavailable.

System design lesson:

Server errors should be monitored, logged, and handled gracefully.

## Slow Response

Symptom:

`Page takes many seconds to load`

Possible causes:

- slow DNS,

- slow network,

- slow TLS handshake,

- slow server code,

- slow database query,

- large response body,

- too many requests,

- client-side rendering bottleneck.

System design lesson:

Latency has many sources. Measure each stage.

# Simple Example: Localhost Server

During development, you may run:

This bypasses public DNS and internet routing.

Flow:

- Browser

- |

- v

- Operating system loopback interface

- |

- v

- Server listening on port 8080

- |

- v

- Database

Why is this useful?

It lets you test backend behavior without deploying publicly.

But it hides some production issues:

- DNS,

- TLS certificates,

- firewalls,

- load balancers,

- multi-server state,

- real network latency,

- cloud networking.

So local success does not guarantee production success.

# Practical Example: Mobile App Login

Now consider a mobile app logging in.

The app sends:

```text
POST /v1/sessions HTTP/1.1
Host: api.tasktracker.example
Content-Type: application/json

{
  "email": "",
  "password": "secret123"
}

```

The server may respond:

```text
HTTP/1.1 200 OK
Content-Type: application/json

{
  "access_token": "eyJhbGciOi...",
  "expires_in": 3600
}

```

Then the app uses the token for future requests:

- GET /v1/tasks HTTP/1.1

- Host: api.tasktracker.example

- Authorization: Bearer eyJhbGciOi...

If the password is wrong:

```text
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": "invalid_credentials"
}

```

Important design points:

- The password should be sent only over HTTPS.

- The server should hash passwords, not store plain text.

- The response should not reveal whether the email exists, if that matters for security.

- Tokens should expire.

- Login attempts should be rate limited.

- All login events should be logged carefully, without logging passwords.

This example shows how web mechanics connect directly to security and API design.

# Practical Example: Browser Loading a Web Page

When a browser loads an HTML page, it may make many requests.

Example:

The server returns HTML:

- <html>

- <head>

- <link rel="stylesheet" href="/styles.css">

- </head>

- <body>

- <div id="app"></div>

- <script src="/app.js"></script>

- </body>

- </html>

The browser then requests:

- /styles.css

- /app.js

The JavaScript may then request API data:

So one user action can create many network requests.

This matters for system design because:

- static assets can be cached,

- API requests may be dynamic,

- too many requests can overload the server,

- DNS and TLS setup may happen multiple times,

- connection reuse can improve performance,

- CDNs can serve static files closer to users.

You do not need to master CDNs yet.

But understand:

A “page load” is often many requests, not one.

# Scaling Example

At small scale, the architecture may be:

`[Browser] → [Server] → [Database]`

At larger scale, the request path becomes longer.

Example:

- [Clients]

- |

- v

- [DNS]

- |

- v

- [Load Balancer]

- |

- +--> [Server 1]

- |

- +--> [Server 2]

- |

- +--> [Server 3]

- |

- v

- [Database]

Why do these components appear?

Because the simple system hits limits.

## Limit 1: One server cannot handle all traffic

Solution: use multiple servers.

But then clients need to know which server to contact.

A load balancer can distribute requests.

## Limit 2: One server failure takes down the system

Solution: redundancy.

If one server fails, others can continue serving requests.

## Limit 3: Users are geographically far from the server

Solution: edge caching, CDNs, regional deployments.

These reduce latency by serving content closer to users.

## Limit 4: Database becomes a bottleneck

Solution: caching, read replicas, partitioning, query optimization.

You will study these later.

For now, the key lesson is:

Scaling changes the request path. Components are added to solve specific bottlenecks or failure modes.

# Failure Scenario

Let us practice failure thinking.

Consider this architecture:

`[Browser] → [Server] → [Database]`

Ask:

What can fail?

## Failure 1: Browser Cannot Reach Server

Possible causes:

- user offline,

- DNS failure,

- firewall block,

- server IP wrong,

- server down.

Effect:

- no response.

Mitigation:

- clear error message,

- retry logic,

- health checks,

- monitoring from multiple locations.

## Failure 2: Server Is Running but Overloaded

Symptoms:

- slow responses,

- timeouts,

- 503 errors.

Causes:

- too many requests,

- expensive queries,

- thread pool exhaustion,

- memory pressure,

- CPU saturation.

Mitigation:

- autoscaling,

- rate limiting,

- caching,

- async processing,

- load shedding,

- better queries.

## Failure 3: Database Is Down

Effect:

- server cannot read or write data.

Possible server behavior:

- return 500,

- return 503,

- serve stale cached data if safe,

- disable write features but allow reads from cache.

Mitigation:

- database replication,

- failover,

- backups,

- circuit breakers,

- graceful degradation.

## Failure 4: Network Between Server and Database Fails

This is subtle.

The server may be alive.

The database may be alive.

But they cannot talk.

Effect:

- partial failure.

Mitigation:

- timeouts,

- retries where safe,

- health checks,

- observability,

- failover.

This is one of the most important lessons in distributed systems:

Just because a component is running does not mean it is reachable.

## Failure 5: Response Is Sent but Lost

The server may save data successfully, but the response never reaches the client.

The client may retry.

Now the system must avoid duplicate side effects.

This introduces the need for:

- idempotency,

- unique request IDs,

- deduplication,

- careful retry design.

You will study this later.

For now, remember:

A failed request does not always mean the operation did not happen.

# Trade-Offs

Every design choice has trade-offs.

Here are some relevant to web communication.

## Trade-Off 1: HTTP vs HTTPS

### HTTP

Advantages:

- simpler,

- no certificate management,

- slightly less handshake overhead.

Disadvantages:

- unencrypted,

- insecure,

- unsuitable for login, payments, personal data,

- often blocked or warned against by browsers.

### HTTPS

Advantages:

- encryption,

- integrity,

- authentication,

- required for modern web security.

Disadvantages:

- certificate management,

- TLS handshake overhead,

- more operational complexity.

Recommendation:

Use HTTPS almost always.

Plain HTTP is mostly acceptable only for local development or very special internal cases.

## Trade-Off 2: Domain Name vs Direct IP Address

### Domain name

Advantages:

- human-friendly,

- flexible,

- supports DNS changes,

- supports multiple IPs,

- enables TLS certificates more naturally.

Disadvantages:

- depends on DNS,

- requires DNS management.

### Direct IP

Advantages:

- avoids DNS lookup.

Disadvantages:

- hard to remember,

- inflexible,

- bad for TLS,

- difficult to migrate,

- exposes infrastructure details.

Recommendation:

Use domain names for production services.

Hardcoding IP addresses is usually a bad idea.

## Trade-Off 3: TCP vs UDP

This is conceptual, not a deep networking lesson.

### TCP

Advantages:

- reliable,

- ordered,

- widely used for HTTP.

Disadvantages:

- connection setup overhead,

- head-of-line blocking in some cases,

- can be slower for real-time traffic.

### UDP

Advantages:

- lower overhead,

- faster for some real-time use cases.

Disadvantages:

- unreliable,

- unordered,

- application must handle loss and ordering if needed.

Examples:

- web pages, APIs, databases: usually TCP.

- live video, VoIP, games: sometimes UDP.

- DNS queries: often UDP, though TCP can be used.

For beginner backend system design, most web APIs use TCP/HTTP/HTTPS.

## Trade-Off 4: Connection Reuse vs New Connection Per Request

### New connection per request

Advantages:

- simpler mental model.

Disadvantages:

- repeated TCP/TLS setup,

- higher latency,

- more resource usage.

### Connection reuse

Advantages:

- faster,

- lower overhead.

Disadvantages:

- more complex connection management,

- idle connections consume resources.

Modern systems often reuse connections.

## Trade-Off 5: Caching DNS vs Fresh DNS

### Caching

Advantages:

- faster lookups,

- less DNS load.

Disadvantages:

- stale records after changes.

### No caching

Advantages:

- always fresh.

Disadvantages:

- slower,

- more DNS traffic,

- more DNS failure exposure.

Recommendation:

Use caching with reasonable TTL values.

TTL means time to live.

It tells clients how long they may cache a DNS record.

# Common Beginner Mistakes

## Mistake 1: Thinking the Internet Is Magic

Beginners often say:

The request goes to the server.

But they cannot explain:

- how the server is found,

- how the connection is made,

- how data is secured,

- where failures happen.

You should be able to trace the path at a high level.

## Mistake 2: Confusing Domain Name and Server

A domain name is not a server.

It is a label.

DNS maps that label to one or more IP addresses.

The IP address points to a machine or network endpoint.

The server software runs on that endpoint.

## Mistake 3: Thinking HTTP Is Secure Because It Works

HTTP sends data in plain text.

If you need confidentiality or integrity, use HTTPS.

## Mistake 4: Ignoring Ports

A service may be running but unreachable because:

- wrong port,

- firewall,

- security group,

- bound to localhost instead of all interfaces.

Example:

A server listening only on:

`127.0.0.1:8080`

may not be reachable from another machine.

It may need to listen on:

`0.0.0.0:8080`

depending on the environment.

## Mistake 5: Assuming Localhost Behavior Matches Production

Localhost avoids many production concerns:

- DNS,

- TLS,

- firewalls,

- load balancers,

- multiple servers,

- cloud networking,

- real latency.

Always test in an environment close to production.

## Mistake 6: Thinking 404 Means the Server Is Down

A 404 means the server responded, but the requested resource was not found.

If the server were down, you would usually see:

- connection refused,

- timeout,

- DNS error,

- 502/503/504 from a proxy.

## Mistake 7: Confusing Latency and Bandwidth

Latency is delay.

Bandwidth is capacity.

A connection can have:

- high bandwidth but high latency,

- low bandwidth but low latency,

- both good,

- both bad.

Example:

- Satellite link may have high bandwidth but high latency.

- A congested local network may have low latency but very little available bandwidth.

System design must consider both.

## Mistake 8: Forgetting That Clients Can Be Malicious

Browsers and mobile apps can be modified.

Attackers can:

- replay requests,

- change parameters,

- forge headers,

- scan endpoints,

- overload the system.

The server must validate and authorize everything.

## Mistake 9: Thinking HTTPS Encrypts Everything Forever

HTTPS protects data in transit between client and server.

It does not automatically protect:

- data stored on the server,

- data in database backups,

- data accessed by malicious insiders,

- data on the user’s compromised device,

- data logged incorrectly.

Security is broader than transport encryption.

## Mistake 10: Ignoring Timeouts

A request without a timeout can hang.

That can consume:

- server threads,

- database connections,

- memory,

- user patience.

Production systems need explicit timeouts.

# Deep Dive

Now we go slightly deeper, but still beginner-friendly.

## Deep Dive 1: URL Anatomy in More Detail

Example:

Parts:

| Component | Value |
| --- | --- |
| Scheme | https |
| User info | alice:secret |
| Host | tasktracker.example |
| Port | 8443 |
| Path | /projects/42/tasks |
| Query | status=open&page=2 |
| Fragment | today |

User info in URLs is rarely used in modern APIs and is generally discouraged for sensitive credentials.

Do not put passwords in URLs.

Reasons:

- URLs may be logged,

- URLs may appear in browser history,

- URLs may be leaked via referrer headers,

- query strings are often cached.

Use request bodies and headers for sensitive data.

## Deep Dive 2: Query Parameters vs Path Parameters

Path parameter:

`/tasks/123`

Meaning:

Get task with ID 123.

Query parameter:

`/tasks?status=open&page=2`

Meaning:

Get tasks, filtered by status and paginated.

General guideline:

- Use path parameters for identifying a specific resource.

- Use query parameters for filtering, sorting, pagination, and optional options.

Examples:

- GET /users/42

- GET /users?active=true&sort=created_at

- GET /tasks/123/comments?page=2

This is introductory. You will study API design more formally later.

## Deep Dive 3: HTTP Request Example

A more complete GET request:

- GET /tasks?status=open HTTP/1.1

- Host: tasktracker.example

- Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

- Accept: application/json

- User-Agent: TaskTrackerMobile/2.1

- X-Request-ID: 7f9c2d6a-3b5e-4a91-9f2c-123456789abc

- Connection: keep-alive

Important headers:

| Header | Purpose |
| --- | --- |
| Host | Tells the server which domain is being requested |
| Authorization | Carries authentication credentials |
| Accept | Tells server what response format client prefers |
| User-Agent | Identifies client software |
| X-Request-ID | Custom header often used for tracing |
| Connection | Controls connection reuse |

The `Host` header is especially important because many servers host multiple domains on the same IP address.

## Deep Dive 4: HTTP Response Example

```text
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 256
Cache-Control: private, no-store
X-Request-ID: 7f9c2d6a-3b5e-4a91-9f2c-123456789abc
Date: Mon, 05 Oct 2026 10:30:00 GMT

{
  "tasks": [
    {"task_id": 101, "title": "Buy milk"},
    {"task_id": 102, "title": "Study system design"}
  ],
  "next_page": null
}

```

Important response headers:

| Header | Purpose |
| --- | --- |
| Content-Type | Format of response body |
| Content-Length | Size of body |
| Cache-Control | Caching instructions |
| Set-Cookie | Instructs browser to store cookie |
| X-Request-ID | Helps correlate logs and traces |

## Deep Dive 5: Cookies vs Authorization Headers

Browsers often use cookies for session authentication.

Example response:

`Set-Cookie: session=abc123; Secure; HttpOnly; SameSite=Lax`

Mobile apps and many APIs often use headers:

`Authorization: Bearer token123`

Conceptual differences:

| Mechanism | Common Use | Notes |
| --- | --- | --- |
| Cookie | Browser sessions | Automatically sent by browser for matching domain |
| Authorization header | APIs, mobile apps | Explicitly set by client |
| JWT | Token-based auth | Often sent in Authorization header or cookie |

You do not need to master authentication yet.

But understand:

The backend must know who the user is and what they are allowed to do.

## Deep Dive 6: TCP Three-Way Handshake Conceptually

Simplified:

```text
Client → Server: SYN
Server → Client: SYN-ACK
Client → Server: ACK

```

You do not need to memorize the abbreviations.

The point is:

- TCP establishes state before data transfer.

- This setup takes time.

- If many new connections are created, the server may spend resources managing them.

- Connection reuse reduces overhead.

In system design, connection behavior affects:

- latency,

- throughput,

- resource usage,

- load balancer configuration,

- database connection pooling,

- timeout tuning.

## Deep Dive 7: TLS Certificate Chain

A server certificate may not be directly trusted by the browser.

Instead, it may be signed by an intermediate certificate authority, which is signed by a root certificate authority.

Conceptual chain:

- Root CA

- |

- v

- Intermediate CA

- |

- v

- Server Certificate for tasktracker.example

The browser verifies the chain.

If the server sends an incomplete chain, TLS may fail even if the certificate itself is valid.

Operational lesson:

Certificate deployment is not just about the certificate file. It also about the chain and private key.

## Deep Dive 8: Why HTTPS Has Overhead

HTTPS adds:

- DNS lookup,

- TCP handshake,

- TLS handshake,

- encryption/decryption,

- certificate verification.

This increases latency, especially for first connection.

However, the security benefits are usually worth it.

Optimizations include:

- HTTP/2 or HTTP/3,

- connection reuse,

- session resumption,

- OCSP stapling,

- TLS 1.3,

- edge caching,

- keep-alive.

You do not need to understand all of these now.

The key idea:

Security has cost, but modern systems usually accept that cost.

# Active Learning Checks

Pause and think before reading answers.

## Think About It

Question:

Why does a browser need DNS before connecting to a web server?

Answer direction:

Because the browser needs an IP address to route network packets. Domain names are human-friendly, but networks route using IP addresses.

## Predict

Question:

If a user sees:

`DNS probe failed`

is the web server definitely down?

Answer direction:

No.

The server may be healthy, but DNS resolution failed.

Possible causes:

- bad DNS record,

- resolver issue,

- local network DNS block,

- typo in domain name.

## Find the Failure

Question:

A user sees:

`Your connection is not private`

What layer is likely failing?

Answer direction:

TLS.

Possible causes:

- expired certificate,

- hostname mismatch,

- untrusted certificate authority,

- captive portal,

- wrong system clock.

## Find the Bottleneck

Question:

A page load has these timings:

- DNS: 10 ms

- TCP connect: 20 ms

- TLS handshake: 40 ms

- Waiting for server response: 2,500 ms

- Download response: 50 ms

- Browser rendering: 100 ms

Where is the main bottleneck?

Answer direction:

Waiting for server response: 2,500 ms.

This suggests the backend is slow, possibly due to:

- database query,

- external API call,

- inefficient code,

- lock contention,

- resource saturation.

## Compare

Question:

Which is better for production?

Architecture A:

`Mobile app hardcoded to connect to 198.51.100.24:443`

Architecture B:

`Mobile app connects to api.tasktracker.example over HTTPS`

Answer direction:

Architecture B is better.

It allows:

- IP changes,

- load balancing,

- TLS certificates,

- DNS-based failover,

- easier operations.

Hardcoding IPs is fragile.

# Architecture Exercise

## Weak Design

A beginner builds an internal API and tells clients:

`Connect to 10.0.1.15:8080`

There is no domain name.

There is no HTTPS.

The server runs on one machine.

The database runs on the same machine.

There is no monitoring.

## Your Task

Identify the problems.

Ask:

- What happens if the IP changes?

- What happens if the machine fails?

- What happens if traffic grows?

- What happens if someone intercepts traffic?

- What happens if the server crashes silently?

- What happens if clients need to know whether the service is healthy?

## Hint 1

Think about addressing.

Hardcoded IPs are brittle.

## Hint 2

Think about security.

Internal traffic may still need encryption.

## Hint 3

Think about failure detection.

If no monitoring exists, you may learn about failure from users.

## Improved Design Direction

A better starting design:

- Clients

- |

- | HTTPS

- v

- api.internal.example

- |

- v

- DNS / service discovery

- |

- v

- Load Balancer or reverse proxy

- |

- +--> App Server 1

- +--> App Server 2

- |

- v

- Database

- |

- v

- Backups / replication

Add:

- TLS certificates,

- health checks,

- logs,

- metrics,

- alerts,

- database backups,

- configuration management.

This is more complex, but it removes several single points of failure and operational blind spots.

For a tiny internal tool, some of this may be overkill.

The correct answer depends on requirements.

# Design Exercise

## Problem

Design the request flow for a user posting a comment in a blog system.

Requirements:

- User is logged in.

- User submits comment text.

- Comment is saved.

- Other users can later view the comment.

- Use a simple architecture.

Do not worry about massive scale yet.

## Step 1: Clarify

Questions you might ask:

- Is the user authenticated by session cookie or token?

- Can users edit comments?

- Are comments moderated?

- How long is the comment?

- Do we need real-time updates?

For this exercise, assume:

- authenticated user,

- plain text comment,

- no moderation,

- no real-time updates.

## Step 2: Functional Requirements

The system must:

- accept a comment,

- associate it with a user and blog post,

- validate the comment,

- store it,

- return success or error.

## Step 3: Non-Functional Requirements

For this small system:

- comment submission should be reasonably fast,

- comments should persist,

- users should not be able to comment as someone else,

- invalid input should be rejected.

## Step 4: API Design

Possible endpoint:

`POST /posts/{post_id}/comments`

Request body:

```text
{
  "body": "Great article!"
}

```

Response:

```text
{
  "comment_id": 77,
  "post_id": 12,
  "user_id": 42,
  "body": "Great article!",
  "created_at": "2026-10-05T10:30:00Z"
}

```

## Step 5: Data Model

Comment table:

| Field | Example |
| --- | --- |
| comment_id | 77 |
| post_id | 12 |
| user_id | 42 |
| body | Great article! |
| created_at | 2026-10-05 10:30:00 |

Relationships:

- Post has many Comments

- Comment belongs to Post

- Comment belongs to User

## Step 6: High-Level Architecture

- [Browser]

- |

- | HTTPS POST

- v

- [Blog Server]

- |

- | INSERT

- v

- [Database]

## Step 7: Request Flow

```text
User types comment and clicks Submit
   ↓
Browser sends POST /posts/12/comments
   ↓
Blog server receives request
   ↓
Server checks authentication
   ↓
Server validates comment body
   ↓
Server inserts comment into database
   ↓
Database confirms save
   ↓
Server returns 201 Created with comment JSON
   ↓
Browser displays comment

```

## Step 8: Failure Cases

| Failure | Result |
| --- | --- |
| User not logged in | 401 Unauthorized |
| Comment empty | 400 Bad Request |
| Post does not exist | 404 Not Found |
| Database down | 500 or 503 |
| Response lost after save | Client may retry; server should handle duplicates carefully |
| Comment too long | 400 or 413 depending on design |

## Final Simple Design

- [Browser]

- |

- v

- [Blog Server]

- |

- +--> Auth check

- |

- +--> Validation

- |

- v

- [Database]

This is appropriate for a small blog.

If traffic grows, you may add:

- caching,

- rate limiting,

- spam detection,

- asynchronous moderation,

- database replicas,

- observability.

But you should not add all of these without a reason.

# Practice Questions

Try answering these without rereading.

## Conceptual Questions

- What is the difference between an IP address and a domain name?

- What does DNS do?

- What is a URL?

- What is a port?

- What is TCP responsible for?

- What is HTTP responsible for?

- What is HTTPS?

- What is TLS?

- What is the difference between a request header and a request body?

- What does status code 404 mean?

- What does status code 500 mean?

- What does status code 503 mean?

- Why is localhost useful?

- Why should clients not talk directly to databases?

- What can fail between a browser and a server?

## Short Answer Direction

Example:

Question: What is DNS?

Acceptable answer:

DNS maps domain names to IP addresses.

Better answer:

DNS is a distributed naming system that translates human-readable domain names into machine-routable IP addresses, allowing clients to locate servers.

# Interview Questions

These are common beginner-to-intermediate questions.

## Question 1

Interviewer: What happens when you type a URL into a browser?

Good answer direction:

You should give a structured answer:

- Browser parses URL.

- Browser performs DNS lookup if needed.

- Browser opens TCP connection to server IP and port.

- If HTTPS, browser performs TLS handshake.

- Browser sends HTTP request.

- Server processes request, possibly accessing database or other services.

- Server sends HTTP response.

- Browser renders response.

- Connection may be reused or closed.

Then mention failure points:

- DNS failure,

- TCP timeout,

- TLS certificate error,

- HTTP error status,

- slow backend,

- client rendering issues.

## Question 2

Interviewer: What is the difference between HTTP and HTTPS?

Good answer direction:

HTTP is plain text and does not encrypt data in transit. HTTPS uses TLS to provide encryption, integrity, and authentication. Modern backend systems should generally use HTTPS.

## Question 3

Interviewer: What is the difference between an IP address and a domain name?

Good answer direction:

An IP address is a numeric network address used for routing. A domain name is a human-readable label mapped to one or more IP addresses through DNS. Domain names provide flexibility and usability.

## Question 4

Interviewer: What is a port?

Good answer direction:

A port identifies a specific service or endpoint on a machine. For example, HTTPS commonly uses port 443, while HTTP commonly uses port 80.

## Question 5

Interviewer: Why do we need TCP if IP already delivers packets?

Good answer direction:

IP provides addressing and routing, but packets can be lost, duplicated, or reordered. TCP provides reliable, ordered, connection-oriented communication on top of IP.

## Question 6

Interviewer: A user says the website is down. How do you begin diagnosing it?

Good answer direction:

Start from the request path:

- Can other users reach it?

- Is it DNS?

- Is the server accepting connections?

- Is TLS working?

- Is the application returning errors?

- Is the database healthy?

- Are logs and metrics showing failures?

- Is it client-specific or widespread?

This shows systematic thinking.

# Self-Check

Ask yourself:

- Can I explain what happens when a user enters a URL?

- Can I explain the difference between DNS, TCP, TLS, and HTTP?

- Can I explain why HTTPS is important?

- Can I read a URL and identify its parts?

- Can I explain what a port is?

- Can I distinguish between client errors and server errors?

- Can I identify possible failure points in a basic web request?

- Can I explain why a backend server is needed instead of direct database access?

- Can I trace a simple POST request from browser to database and back?

If yes, you are ready to build on this foundation.

If not, review:

- DNS,

- URL anatomy,

- HTTP request/response structure,

- HTTPS/TLS,

- and the step-by-step request flow.

# DSA/Backend/Coding Connection

The concepts in this chapter connect directly to programming and backend development.

| Programming Concept | System Design Connection |
| --- | --- |
| Serialization/deserialization | Converting objects to JSON for HTTP bodies |
| State machines | TCP/TLS connection states |
| Queues | Request buffering, backpressure |
| Timeouts | Network and database call limits |
| Retries | Handling transient failures |
| Hashing | Password storage, tokens, cache keys |
| Parsing | URL parsing, header parsing |
| Buffers | Network read/write handling |
| Concurrency | Handling many simultaneous requests |
| Logging | Request IDs, error tracking |
| Data structures | Representing requests, responses, routes |

For example, when your backend receives JSON, it must deserialize it into program objects.

When it sends a response, it serializes objects back into JSON.

When it makes an external API call, it must handle timeouts and retries.

When it accepts many requests, it must manage concurrency and resource limits.

So system design is not separate from coding.

It is coding extended to networks, machines, and failure.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what a network is,
- what the internet is,
- what a client is in a real web system,
- what a server is in a real web system,
- what an IP address is,
- what a domain name is,
- what DNS does,
- what a URL is,
- what a port is,
- what HTTP is,
- what HTTPS is,

## Key Takeaways (recorded)

- This chapter explained how web and backend systems actually communicate.
- The key path is:
- User action
- ↓
- Client creates request
- DNS resolves domain to IP
- TCP connection is established
- TLS handshake secures HTTPS
- HTTP request is sent
- Server processes request

