---
lesson_id: SYSTEM-DESIGN-CH02-L03
title: "HTTP, HTTPS and the Request/Response Contract"
chapter_id: SYSTEM-DESIGN-CH02
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 60
order: 3
tags: "system-design,architecture,backend,http,https,tls,api"
---

# HTTP, HTTPS and the Request/Response Contract

## Introduction: a shared language for clients and servers

A browser and a backend may be written in different programming languages and run on different operating systems. They can still communicate because they agree on a protocol. For the web, that protocol family is HTTP: Hypertext Transfer Protocol.

HTTP defines how a client asks for a resource or requests an action and how a server describes the result. It does not require the server to use a particular programming language, database or internal architecture. That separation makes HTTP useful for browsers, mobile applications, command-line tools and service-to-service APIs.

This lesson examines the request and response contract, common methods and status codes, then explains what HTTPS and TLS add.

![An HTTP request and response travel through a TLS-protected channel; the diagram distinguishes transport protection from application permissions.](../assets/svg/03-http-https-and-the-request-response-contract.svg)

**Figure 2.3:** HTTP defines the message contract; TLS protects communication between its connection endpoints.

## Why it matters

Poorly designed HTTP interfaces create confusion between clients and servers. A client may not know whether a request created a resource, whether authentication is required, whether the input is invalid or whether a server is temporarily unavailable. An unclear contract also makes retries dangerous: repeating a request to create an order may create a duplicate unless the API explicitly handles that possibility.

A well-designed HTTP interface communicates intent, outcome and constraints in a standard form.

## Learning objectives

By the end of this lesson, you should be able to:

1. Read a URL target and distinguish method, path and query parameters.
2. Explain request and response headers and message bodies.
3. Select an appropriate HTTP method and interpret common status-code families.
4. Explain the security properties of HTTPS and the role of a TLS certificate.
5. Identify what HTTPS does not provide, especially application authorisation.

## HTTP as an application protocol

HTTP is an application-layer request/response protocol. The client initiates a request, and a server or intermediary sends a response. The protocol defines shared semantics and message structures while leaving the internal application implementation to the system designer.

HTTP is commonly described as stateless: the meaning of one request is not automatically dependent on hidden connection state from a previous request. Applications can still maintain user sessions using cookies, tokens or server-side session records. Stateless protocol semantics do not mean that the business application has no state.

HTTP can also pass through intermediaries such as forward proxies, reverse proxies, gateways and caches. An intermediary may forward, inspect or cache a message according to its configured role and the protocol rules.

## Methods, paths and query strings

A URL identifies the destination and resource target. The **path** usually selects a resource or application route. The **query string** carries additional parameters such as filtering, pagination or representation choices.

Consider:

~~~text
https://api.shop.example.test/v1/products/42?currency=INR
~~~

- Scheme: https
- Host: api.shop.example.test
- Path: /v1/products/42
- Query: currency=INR

The host participates in destination selection. The path and query are interpreted by the HTTP service. The fragment, if present, is usually client-side and is not part of the HTTP request target.

An HTTP **method** communicates the purpose of the request. A method is not merely a verb chosen for style; it carries standard semantics that clients, proxies and servers can understand.

| Method | Typical purpose | Important property |
|---|---|---|
| GET | Retrieve a representation | Safe; designed not to request a state change |
| HEAD | Retrieve response metadata without the response content | Safe |
| POST | Submit data for processing or resource creation | Not generally idempotent |
| PUT | Create or replace the state of a target resource | Idempotent by HTTP semantics |
| PATCH | Apply a partial modification | Not guaranteed to be idempotent |
| DELETE | Request removal of a target resource | Idempotent by HTTP semantics |

**Safe** means that the client is not requesting a state-changing operation. A server may still record access logs or update operational metrics when handling a GET; those incidental effects do not make a properly designed GET operation a request to change business state.

**Idempotent** means that repeating the same request has the same intended effect as performing it once. It does not require identical response bytes or prevent every logging side effect. A PUT that sets a profile field to a given value should leave the same intended state if sent again. A POST that creates a new order may create two orders when repeated unless the application defines duplicate protection.

Choose a method based on the intended operation, not on which method happens to be easiest to implement.

## Headers and message bodies

A request contains metadata in **headers**. Headers can describe the host, accepted representation formats, authentication credentials, content type, caching rules and other request details. A response has headers too; they can describe content type, caching, location, content length and security policy.

The **message body** carries the representation or data associated with a request or response. A GET request commonly has no body. A POST request that creates an order often carries JSON data.

A simplified HTTP/1.1 request may look like this:

~~~http
POST /v1/orders HTTP/1.1
Host: api.shop.example.test
Accept: application/json
Content-Type: application/json
Authorization: Bearer <access-token>
Idempotency-Key: order-request-7f2d

{
  "product_id": 42,
  "quantity": 2,
  "currency": "INR"
}
~~~

This example uses a placeholder credential. Never place a real token or password in public documentation, screenshots or source control.

The server can reply:

~~~http
HTTP/1.1 201 Created
Content-Type: application/json
Location: /v1/orders/9001
Cache-Control: no-store

{
  "order_id": 9001,
  "status": "created",
  "quantity": 2,
  "currency": "INR"
}
~~~

The response status indicates that a resource was created. The Location header identifies the new resource. The body contains an application representation. A different API may choose another response format, but it should document that choice.

### Content type and validation

The Content-Type header tells the receiver how to interpret the message body. A server that expects JSON should validate that the request body is valid JSON and that required fields have the expected types and values.

For example, quantity should be a positive integer within the business limit. A syntactically valid JSON document can still be invalid for the application. Transport parsing, JSON parsing and business validation are separate steps.

### Headers are not automatically trusted

A client can send arbitrary ordinary header values. The server must validate and interpret them according to the protocol and its security design. A user-supplied X-Forwarded-For value should not be trusted as proof of source address unless a trusted proxy has set or sanitised it. An Authorization header must be checked; its presence alone does not establish a valid identity.

## Status codes: communicate the outcome

An HTTP response includes a three-digit status code. The first digit identifies a broad response class.

| Family | Meaning | Examples |
|---|---|---|
| 1xx | Informational | 100 Continue |
| 2xx | Successful handling | 200 OK, 201 Created, 202 Accepted, 204 No Content |
| 3xx | Redirection or further action | 301 Moved Permanently, 302 Found, 304 Not Modified |
| 4xx | Client-side request or access problem | 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 429 Too Many Requests |
| 5xx | Server-side failure while handling a valid-looking request | 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout |

Use a status code that reflects the outcome:

- **200 OK:** the request succeeded and a representation is returned.
- **201 Created:** the request created a resource. A Location header is often useful.
- **202 Accepted:** the request was accepted for processing, but processing may not be complete.
- **204 No Content:** the request succeeded and there is no response content to send.
- **400 Bad Request:** the server cannot process the request because of a client-side issue such as malformed syntax.
- **401 Unauthorized:** valid authentication credentials are absent or not accepted. HTTP uses this status in an authentication challenge context.
- **403 Forbidden:** the server understood the request but refuses to fulfil it. A user may be authenticated and still lack permission.
- **404 Not Found:** the target resource was not found, or the server chooses not to disclose its existence.
- **409 Conflict:** the request conflicts with the current state of the resource.
- **429 Too Many Requests:** the client exceeded a rate limit; a Retry-After header may help explain when to try again.
- **500 Internal Server Error:** an unexpected server-side condition prevented completion.
- **502 Bad Gateway:** a gateway or proxy received an invalid response from an upstream service.
- **503 Service Unavailable:** the service is temporarily unable to handle the request.
- **504 Gateway Timeout:** a gateway did not receive a timely upstream response.

Do not return 200 for every outcome and put the real result only in a custom JSON field. Clients, proxies, monitoring systems and caches use HTTP status semantics to make decisions. A status code is not a complete diagnosis, but it is an important part of the contract.

## HTTPS and TLS: protect the communication channel

HTTPS is HTTP communication protected using TLS. TLS is a security protocol that can provide:

- **Confidentiality:** an observer on the network should not be able to read the protected application data.
- **Integrity:** an attacker should not be able to silently modify protected traffic without detection.
- **Server authentication:** the client can verify that the server controls the identity represented by a trusted certificate, subject to correct validation.

TLS 1.3 uses a handshake to negotiate cryptographic parameters and establish shared keys. The peers then use the keys to protect application traffic. The exact messages and cryptographic details are beyond this beginner lesson; the important point is that TLS setup occurs before ordinary HTTPS application data is exchanged.

### What a certificate does

A server certificate binds a public key to an identity such as a domain name. A trusted certificate authority signs a certificate chain. The client validates the chain and checks that the certificate is appropriate for the host name and current validity rules.

A certificate does not prove that the organisation is honest, that the application is secure, that a user is logged in or that the user is allowed to access a particular record. It is one component of server identity verification.

Certificate-related failures can arise from an expired or not-yet-valid certificate, a name mismatch, an incomplete or untrusted chain, a wrong system clock or a TLS configuration problem.

### Where HTTPS protection ends

TLS protection applies between the peers of a TLS connection. In a common deployment, the browser establishes TLS with a CDN or reverse proxy. That proxy decrypts the request so it can inspect or route it. The proxy may then establish another TLS connection to the origin server, or it may use a different internal security arrangement.

Do not casually describe this as end-to-end encryption from browser to application if TLS terminates at an intermediary. Map the trust boundaries. Decide how traffic is protected between the edge and origin, which systems can see decrypted data and how credentials and personal information are handled.

HTTPS also does not automatically protect information from the endpoint itself. The browser and server need to process the data. URLs and headers may be recorded in logs; sensitive values should not be placed in query parameters without a very strong reason.

## HTTP versions: same semantics, different transport details

HTTP semantics such as methods and status codes are shared across versions, but the way messages are framed and transported differs.

| Version | Typical transport arrangement | Key idea |
|---|---|---|
| HTTP/1.1 | TCP, often protected by TLS for HTTPS | Text-based message syntax and connection reuse |
| HTTP/2 | TCP, commonly with TLS | Binary framing and multiple concurrent streams on a connection |
| HTTP/3 | QUIC over UDP, with TLS integrated into QUIC | Stream multiplexing and different connection behavior |

HTTP/2 allows multiple concurrent exchanges on one TCP connection. However, packet loss in TCP can still delay delivery across that connection. HTTP/3 uses QUIC streams, which change some transport behavior. This does not mean HTTP/3 removes all latency, server bottlenecks or network failure.

The application-level contract still needs correct methods, headers, status codes, validation and authentication regardless of the HTTP version.

## Worked example: read a product, then create an order

A product page may request:

~~~http
GET /v1/products/42?currency=INR HTTP/1.1
Host: api.shop.example.test
Accept: application/json
~~~

Expected response:

~~~http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 42,
  "name": "Notebook",
  "price": 120,
  "currency": "INR"
}
~~~

This is a read operation. A repeated GET should not be designed to create an order or change the product's price.

When the shopper submits an order, the client sends POST:

~~~http
POST /v1/orders HTTP/1.1
Host: api.shop.example.test
Content-Type: application/json
Idempotency-Key: checkout-2026-00042

{
  "product_id": 42,
  "quantity": 2
}
~~~

If the order is created, a 201 Created response is appropriate. If the request is valid but queued for asynchronous processing, 202 Accepted may be appropriate. If the requested quantity is invalid, a 400 or a documented validation-specific 4xx response may be appropriate. If the item is no longer available, 409 Conflict can communicate the state conflict.

The Idempotency-Key shown is an application-level example. It is not a magic HTTP guarantee. The server must store and enforce the key according to a documented policy. It should scope the key to the right user or operation, define an expiry period and return a consistent result for a duplicate submission.

### Interpret the response rather than guessing

Suppose the browser sends the POST request and then times out. The server may have created the order but the response may have been lost. Sending the POST again without duplicate protection could create another order. A safe client needs a way to reconcile the uncertain result, such as retrying with the same idempotency key or checking the order status.

This is why HTTP methods and their semantics matter to system design. They influence caching, retries, client behavior and correctness.

## Practical activity: write three HTTP exchanges

Write a request and expected response for each case:

1. Read product 42.
2. Create an order for two units.
3. Submit an invalid quantity of zero.

For every exchange, include the method, path, relevant headers, body where appropriate, status code and short explanation. Add an example of an unauthenticated request and distinguish it from an authenticated user who lacks permission.

**Expected artefact:** A small HTTP contract containing at least three request/response pairs and a table explaining the chosen status codes.

## Common misconceptions

**“HTTPS means the user is logged in.”** HTTPS authenticates the server endpoint and protects the connection. User authentication is an application concern.

**“A 2xx code always means the work is finished.”** 202 Accepted means processing has been accepted, not necessarily completed.

**“POST and PUT are interchangeable.”** Their defined semantics differ. POST is not generally idempotent; PUT is idempotent by definition.

**“401 and 403 mean the same thing.”** 401 relates to missing or unacceptable authentication credentials. 403 indicates that the server refuses the request even though it understands it; a user may already be authenticated.

**“A certificate proves a website is trustworthy.”** A valid certificate supports verification of the server's domain identity and the TLS channel. It does not certify the application's business practices or authorise the user.

**“HTTP/3 is HTTP over TCP with a newer version number.”** HTTP/3 uses QUIC over UDP. HTTP semantics remain familiar, but the transport model differs.

## Knowledge check with answer guidance

1. **What is the difference between a path and a query string?**  
   The path identifies the target route or resource. The query string supplies additional parameters for selecting or shaping the requested representation.

2. **Why is GET a safe method?**  
   It is defined as a retrieval operation that does not request a change to the target resource's state. Incidental logging does not turn it into a business-state mutation.

3. **Why is repeating a POST potentially dangerous?**  
   The server may create a new resource or perform a side effect each time. The API needs duplicate protection or a reconciliation strategy when retries are possible.

4. **What is the difference between 401 and 403?**  
   401 indicates that valid authentication credentials are absent or not accepted. 403 indicates that the server refuses the operation, commonly because the identity does not have permission.

5. **What does a valid server certificate tell the client?**  
   When validation succeeds, it supports the claim that the server controls the certified host identity and allows the TLS handshake to establish protected communication. It does not prove user authorisation.

6. **Does TLS protect data after a reverse proxy decrypts it?**  
   Not automatically. The proxy becomes a TLS endpoint. A separate protected connection or other suitable controls are needed for the proxy-to-origin segment.

7. **Which transport does HTTP/3 use?**  
   HTTP/3 maps HTTP semantics onto QUIC, which carries QUIC packets in UDP datagrams.

## Expected competency

You can write and interpret ordinary HTTP request/response exchanges, select methods and status codes according to their semantics, explain the purpose and limits of HTTPS, and identify the trust boundaries created by TLS termination.

## Glossary

| Term | Meaning |
|---|---|
| HTTP | Application-layer protocol for exchanging requests and responses |
| Method | Token that communicates the purpose and semantics of an HTTP request |
| Resource | The target identified by a URI and interpreted by the server |
| Header | Metadata field in an HTTP request or response |
| Message body | Data representation carried with an HTTP message |
| Status code | Three-digit result classification in an HTTP response |
| Safe method | Method whose defined semantics do not request a state change |
| Idempotent method | Method intended to have the same effect when repeated |
| TLS | Protocol for protecting communication with cryptography |
| Certificate | Signed data that binds a public key to an identity |
| Certificate authority | Entity trusted to issue or sign certificates |
| TLS termination | Point at which a TLS connection is decrypted and handled |
| Reverse proxy | Intermediary that receives client traffic and forwards it to services |
| Idempotency key | Application-level identifier used to recognise duplicate submissions |

## Further reading

- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 9112 — HTTP/1.1](https://www.rfc-editor.org/rfc/rfc9112.html)
- [RFC 9931 — Security Considerations for Optimistic Protocol Transitions in HTTP/1.1](https://www.rfc-editor.org/rfc/rfc9931.html)
- [RFC 9113 — HTTP/2](https://www.rfc-editor.org/rfc/rfc9113.html)
- [RFC 9114 — HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html)
- [RFC 8446 — TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html)
- [RFC 9000 — QUIC](https://www.rfc-editor.org/rfc/rfc9000.html)
- [MDN — HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires technical review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
