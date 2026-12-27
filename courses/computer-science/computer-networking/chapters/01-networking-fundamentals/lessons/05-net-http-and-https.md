---
lesson_id: COMPUTER-NETWORKING-CH01-L05
title: "HTTP and HTTPS"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 5
tags: "networking,http,and,https"
original_slug: "net-http-and-https"
---

**Summary.** Chapter 9: HTTP and HTTPS
**Prerequisites.** None recorded.

---

In the previous chapters, we built the foundation:
DNS finds the IP address.
TCP creates a reliable connection.
Ports identify the application.
HTTPS adds encryption.
Now we reach the language that most web systems speak:
HTTP
If you are preparing for software engineering, backend, full-stack, cloud, or system design interviews, HTTP is unavoidable.
You will be asked questions like:
What happens when you enter a URL?
What is the difference between GET and POST?
What does a 401 Unauthorized mean?
How does a login session work?
What is the difference between HTTP and HTTPS?
How does TLS work at a high level?
What are cookies and sessions?
This chapter gives you the interview-ready version of all of those topics.

### 1. What Is HTTP? [MUST KNOW]


#### 1. What is it?

HTTP, or HyperText Transfer Protocol, is an application-layer protocol used to exchange data between clients and servers.
In simple terms:
Client sends request -> Server sends response
Most of the time, the client is:
a browser
a mobile app
a backend service
a command-line tool like curl Here is Chapter 9 of Computer Networks for Interviews — From Zero to Interview Ready.

In the previous chapters, we built the foundation:
DNS finds the IP address.
TCP creates a reliable connection.
Ports identify the application.
HTTPS adds encryption.
Now we reach the language that most web systems speak:
HTTP
If you are preparing for software engineering, backend, full-stack, cloud, or system design interviews, HTTP is unavoidable.
You will be asked questions like:
What happens when you enter a URL?
What is the difference between GET and POST?
What does a 401 Unauthorized mean?
How does a login session work?
What is the difference between HTTP and HTTPS?
How does TLS work at a high level?
What are cookies and sessions?
This chapter gives you the interview-ready version of all of those topics.

### 1. What Is HTTP? [MUST KNOW]


#### 1. What is it?

HTTP, or HyperText Transfer Protocol, is an application-layer protocol used to exchange data between clients and servers.
In simple terms:
Client sends request -> Server sends response
Most of the time, the client is:
a browser
a mobile app
a backend service
a command-line tool like curl
The server may be:
a web server
an API server
a microservice
a cloud function
a load balancer fronting other services

#### 2. Why do we need it?

Computers need a standard way to ask for resources and return results.
HTTP defines:
how requests are formatted
how methods like GET and POST work
how headers describe metadata
how status codes report results
how bodies carry data
Without HTTP, every web service would invent its own request/response format.

#### 3. How does it work?

HTTP works as a request-response protocol.
The client sends an HTTP request:
GET /products/42 HTTP/1.1
Host: api.example.com
Accept: application/json
The server sends an HTTP response:
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 42,
  "name": "Wireless Mouse",
  "price": 25.99
}

#### 4. Where is it used?

HTTP is used everywhere:
websites
REST APIs
GraphQL APIs
mobile app backends
microservice communication
cloud control planes
webhooks
authentication systems
browser-to-server communication

#### 5. Real-world example

HTTP is like ordering food at a restaurant.
You, the client, say:
"Please give me menu item 42."
The kitchen, the server, processes the request and returns:
"Here is menu item 42."
If something goes wrong, the waiter gives you a reason:
"Sorry, item 42 is unavailable."
That reason is like an HTTP status code.

#### 6. Technical look

HTTP usually runs on top of:
TCP port 80
For plain HTTP.
HTTPS usually runs on:
TCP port 443
For encrypted HTTP.
Modern HTTP/3 can also run over QUIC, which uses UDP, but for most interview explanations, saying HTTP over TCP is acceptable unless the interviewer asks about HTTP/3.

#### 7. Beginner mistakes

A common beginner mistake is thinking HTTP is secure by default.
It is not.
Plain HTTP sends data in readable text. If someone intercepts it, they may see:
URLs
headers
cookies
request bodies
response bodies
That is why HTTPS exists.
Another mistake is thinking HTTP is only for websites.
HTTP is also heavily used for APIs and backend service communication.

#### 8. Interview focus

Interview question:
Is HTTP stateful or stateless?
Strong answer:
HTTP is stateless by default. Each request is independent. The server does not automatically remember previous requests unless the application adds state mechanisms such as cookies, sessions, tokens, or database records.

### 2. HTTP Request and Response Structure [MUST KNOW]

Every HTTP interaction has a request and a response.

#### HTTP request structure

An HTTP request usually contains:
Request line
Headers
Optional body
Example:
POST /orders HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer token123

{
  "productId": 42,
  "quantity": 1
}
Breakdown:

#### HTTP response structure

An HTTP response usually contains:
Status line
Headers
Optional body
Example:
HTTP/1.1 201 Created
Content-Type: application/json
Location: /orders/1001

{
  "orderId": 1001,
  "status": "created"
}
Breakdown:

#### Interview focus

Interview question:
What are the main parts of an HTTP request?
Strong answer:
An HTTP request usually contains a request line with the method, path, and HTTP version, followed by headers and an optional body.

### 3. HTTP Methods [MUST KNOW]

HTTP methods describe the intended action.
The most important ones for interviews are:
GET
POST
PUT
PATCH
DELETE

#### Core method table


### 4. GET [MUST KNOW]

GET asks the server to retrieve a resource.
Example:
GET /users/123 HTTP/1.1
Host: api.example.com
Expected response:
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 123,
  "name": "Alice"
}

#### Important rules for GET

GET should be used for reading data.
GET should not change server state.
GET requests can be cached.
GET requests can be bookmarked.
GET parameters often appear in the URL.
Example:
GET /products?category=laptop&page=2 HTTP/1.1

#### Beginner mistake

Do not use GET to perform actions like:
DELETE /user? Really no.
POST /payment? Not as GET.
GET should be safe and read-only.

#### Interview focus

Interview question:
Should a GET request modify data?
Strong answer:
No. GET should be safe and idempotent in the HTTP sense. It is intended to retrieve data, not cause side effects like creating, deleting, or modifying resources.

### 5. POST [MUST KNOW]

POST is used to send data to the server, often to create a resource or trigger an action.
Example:
POST /orders HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "productId": 42,
  "quantity": 2
}
Expected response:
HTTP/1.1 201 Created
Location: /orders/1001

{
  "orderId": 1001,
  "status": "created"
}

#### Common uses of POST

create a new user
submit a form
place an order
upload a file
trigger a workflow
call an API action that does not fit simple CRUD

#### Interview focus

Interview question:
What is POST commonly used for?
Strong answer:
POST is commonly used to create resources or trigger server-side processing. It usually includes a request body, such as JSON or form data.

### 6. PUT [MUST KNOW]

PUT is used to replace a resource at a specific URL.
Example:
PUT /users/123 HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "id": 123,
  "name": "Alice Smith",
  "email": "alice@example.com",
  "active": true
}

#### Important idea

PUT usually means:
"Here is the complete representation of this resource. Replace it."
If the client omits fields, the server may treat missing fields as empty or default values, depending on API design.

#### Interview focus

Interview question:
What is the difference between PUT and POST?
Strong answer:
POST is commonly used to create a new resource or trigger processing, often letting the server decide the new resource’s URL. PUT is commonly used to create or replace a resource at a specific client-known URL. PUT is generally idempotent, while POST is not necessarily idempotent.

### 7. PATCH [IMPORTANT]

PATCH is used for partial updates.
Example:
PATCH /users/123 HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "active": false
}
This means:
"Update only the active field."

#### PUT vs PATCH


#### Interview focus

Interview question:
What is the difference between PUT and PATCH?
Strong answer:
PUT is usually used to replace an entire resource. PATCH is used to apply partial modifications. For example, PUT might replace the whole user object, while PATCH might update only the email address.

### 8. DELETE [MUST KNOW]

DELETE asks the server to remove a resource.
Example:
DELETE /users/123 HTTP/1.1
Host: api.example.com
Expected response:
HTTP/1.1 204 No Content
Or sometimes:
HTTP/1.1 200 OK

{
  "status": "deleted"
}

#### Interview focus

Interview question:
What status code is commonly returned after a successful DELETE?
Strong answer:
Often 204 No Content if there is no response body, or 200 OK if the server returns a confirmation body.

### 9. Safe and Idempotent Methods [IMPORTANT]

Interviewers love these terms.

#### Safe methods

A safe method should not change server state.
Example:
GET
GET is considered safe because it is meant only to read data.

#### Idempotent methods

An idempotent method can be repeated multiple times and produce the same final state.
Examples:
GET
PUT
DELETE
If you call:
DELETE /users/123
twice, the final state should still be:
user 123 does not exist
The second call may return 404 Not Found, but the state is still the same.

#### Is POST idempotent?

Usually no.
If you send the same POST /orders request twice, you may create two orders.

#### Is PATCH idempotent?

Not guaranteed.
Some PATCH operations are idempotent, but the HTTP specification does not require it.

#### Interview focus

Interview question:
Which HTTP methods are idempotent?
Strong answer:
GET, PUT, and DELETE are generally considered idempotent. POST is not necessarily idempotent. PATCH may or may not be idempotent depending on how the operation is designed.

### 10. HTTP Headers [MUST KNOW]

Headers are key-value pairs that carry metadata about the request or response.
Example:
Content-Type: application/json
Headers can describe:
content format
authentication
caching
cookies
client information
server information
redirects
security policies

### 11. Common Request Headers [MUST KNOW]

Example request:
GET /profile HTTP/1.1
Host: api.example.com
Authorization: Bearer token123
Accept: application/json
Cookie: session_id=abc123

### 12. Common Response Headers [MUST KNOW]

Example response:
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{
  "id": 123,
  "name": "Alice"
}

### 13. Content-Type Header [IMPORTANT]

The Content-Type header tells the receiver how to interpret the body.
Common values:
Example:
POST /login HTTP/1.1
Content-Type: application/json

{
  "username": "alice",
  "password": "secret"
}

#### Interview focus

Interview question:
Why is Content-Type important?
Strong answer:
It tells the server how to parse the request body. If a client sends JSON but sets Content-Type as form data, the server may fail to parse it correctly.

### 14. HTTP Body [IMPORTANT]

The body carries the actual payload.
Request bodies are common with:
POST
PUT
PATCH
Response bodies are common with:
200 OK
201 Created
400 Bad Request
404 Not Found
500 Internal Server Error
Some responses do not need a body.
Example:
HTTP/1.1 204 No Content
204 means success, but there is no response body.

### 15. HTTP Status Codes [MUST KNOW]

Status codes summarize the result of an HTTP request.
They are grouped into five classes:

### 16. Important 2xx Status Codes [MUST KNOW]


#### Examples

GET success:
HTTP/1.1 200 OK
POST creating an order:
HTTP/1.1 201 Created
Location: /orders/1001
DELETE success with no body:
HTTP/1.1 204 No Content

#### Interview focus

Interview question:
When should an API return 201 instead of 200?
Strong answer:
201 Created is appropriate when the request successfully creates a new resource. 200 OK is more general and can be used when the request succeeds but no new resource is created.

### 17. Important 3xx Status Codes [IMPORTANT]


#### 301 vs 302


#### Interview focus

Interview question:
What is the difference between 301 and 302?
Strong answer:
A 301 Moved Permanently tells clients and search engines that the resource has permanently moved to a new URL. A 302 Found indicates a temporary redirect. Browsers and caching systems may treat them differently.

### 18. Important 4xx Status Codes [MUST KNOW]

These are client errors.

#### 401 vs 403

This is a classic interview question.
Example:
User is not logged in -> 401
User is logged in but not admin -> 403

#### Interview focus

Interview question:
What is the difference between 401 and 403?
Strong answer:
401 Unauthorized means the client is not authenticated or provided invalid authentication. 403 Forbidden means the client is authenticated but does not have permission to access the resource or perform the action.

### 19. Important 5xx Status Codes [MUST KNOW]

These are server errors.

#### 502 vs 504


#### Real-world scenario

You have:
Client -> Load Balancer -> API Server -> Database
If the API server crashes and the load balancer gets a broken response, the client may see:
502 Bad Gateway
If the API server is too slow and the load balancer times out, the client may see:
504 Gateway Timeout

#### Interview focus

Interview question:
What is the difference between 502 and 504?
Strong answer:
502 Bad Gateway means a gateway or proxy received an invalid response from an upstream server. 504 Gateway Timeout means the gateway or proxy did not receive a response from the upstream server within the expected time.

### 20. HTTP Is Stateless [MUST KNOW]

HTTP is stateless by default.
This means each request is independent.
If you do this:
GET /profile
GET /orders
the server does not automatically know both requests came from the same user.
The application must add state using mechanisms such as:
cookies
sessions
tokens
databases
custom headers

#### Real-world analogy

Imagine a receptionist who has perfect manners but no memory.
Every time you approach the desk, you must prove who you are again.
Cookies, sessions, and tokens are like giving the receptionist a name badge or membership card.

### 21. Cookies [MUST KNOW]


#### What are cookies?

A cookie is a small piece of data stored by the browser and sent back to the server with future requests.
Cookies help solve HTTP’s stateless nature.

#### How cookies work

Step 1: User logs in.
POST /login
Step 2: Server verifies credentials and creates a session.
Step 3: Server sends a Set-Cookie header.
HTTP/1.1 200 OK
Set-Cookie: session_id=abc123; HttpOnly; Secure; SameSite=Strict
Step 4: Browser stores the cookie.
Step 5: Browser sends the cookie automatically on future requests.
GET /profile HTTP/1.1
Host: example.com
Cookie: session_id=abc123
Step 6: Server reads the cookie and recognizes the user.

#### Visual diagram

Browser                         Server
  |                               |
  |--------- POST /login -------->|
  |                               | verifies username/password
  |<-------- Set-Cookie ----------|
  |                               |
  | stores cookie                 |
  |                               |
  |--------- GET /profile ------->|
  | Cookie: session_id=abc123     |
  |                               | looks up session
  |<-------- 200 OK --------------|

### 22. Important Cookie Flags [IMPORTANT]

Cookies can have security flags.

#### HttpOnly

If a cookie is HttpOnly, browser JavaScript cannot read it.
This helps protect against some attacks, such as cross-site scripting, or XSS.

#### Secure

If a cookie is Secure, the browser should send it only over HTTPS.

#### SameSite

SameSite helps control whether cookies are sent on cross-site requests.
Common values:
Strict
Lax
None
For interviews, you usually only need the high-level idea:
SameSite helps reduce cross-site request forgery risk.

#### Interview focus

Interview question:
What does the HttpOnly cookie flag do?
Strong answer:
HttpOnly prevents client-side JavaScript from accessing the cookie. This reduces the risk of session cookies being stolen through XSS attacks.

### 23. Sessions [MUST KNOW]

A session is server-side state associated with a user.
Often, the session is represented by a session ID stored in a cookie.

#### Cookie vs session

This distinction is very important.
A common pattern:
Browser stores session ID cookie
Server stores session data
Example server-side session storage:
session_id=abc123 -> user_id=42, role=user, cart_id=77

#### Login flow with session

User submits username and password.
Server validates credentials.
Server creates a session record.
Server sends session ID cookie to browser.
Browser sends session cookie on later requests.
Server uses session ID to load user state.

#### Interview focus

Interview question:
What is the difference between a cookie and a session?
Strong answer:
A cookie is stored on the client side and sent with HTTP requests. A session is usually stored on the server side. A common design uses a cookie to store a session ID while the server stores the actual session data.

### 24. Token-Based Authentication [IMPORTANT]

Another common approach is token-based authentication.
Instead of storing session state on the server, the server gives the client a signed token.
Example:
HTTP/1.1 200 OK

{
  "access_token": "eyJhbGciOi..."
}
The client sends it using the Authorization header:
GET /profile HTTP/1.1
Authorization: Bearer eyJhbGciOi...

#### Session vs token

For interviews, do not overcomplicate it.
Simple version:
Session: server remembers the user.
Token: client carries proof.

### 25. What Is HTTPS? [MUST KNOW]


#### 1. What is it?

HTTPS is HTTP encrypted using TLS.
HTTPS = HTTP + TLS

#### 2. Why do we need it?

Plain HTTP is insecure.
If HTTP is not encrypted, attackers on the network path may be able to:
read the traffic
steal cookies
steal authentication tokens
modify requests
modify responses
inject malicious content
HTTPS protects against many of these risks.

#### 3. How does it work?

HTTPS wraps HTTP inside an encrypted TLS connection.
First, the client and server establish a secure TLS connection. Then they send HTTP over that encrypted channel.
Simplified:
TCP connection
   ↓
TLS handshake
   ↓
Encrypted HTTP request/response

#### 4. Where is it used?

HTTPS should be used for almost all modern web traffic:
websites
APIs
mobile apps
authentication systems
payment systems
admin dashboards
internal service-to-service traffic in many architectures

#### 5. Real-world example

Plain HTTP is like sending a postcard. Anyone handling it can read it.
HTTPS is like sending a sealed, tamper-evident letter that only the intended recipient can open.

#### 6. Technical look

Plain HTTP default port:
80
HTTPS default port:
443
Example:
http://example.com   -> port 80
https://example.com  -> port 443

#### 7. Beginner mistakes

A common mistake is thinking HTTPS encrypts everything on the internet.
HTTPS encrypts the HTTP traffic between client and server, including:
request path
query parameters
headers
body
But some information may still be visible to network observers, such as:
domain name
IP address
port
timing
amount of data transferred
DNS may also reveal the domain unless encrypted DNS is used.

#### 8. Interview focus

Interview question:
What does HTTPS protect that HTTP does not?
Strong answer:
HTTPS encrypts HTTP traffic using TLS. This provides confidentiality, integrity, and server authentication. Plain HTTP can be read or modified by attackers on the network path.

### 26. TLS: Encryption, Authentication, Integrity [MUST KNOW]

TLS provides three major security properties.

#### 1. Encryption

Data is hidden from eavesdroppers.

#### 2. Authentication

The client can verify it is talking to the real server, not an impostor.

#### 3. Integrity

The data cannot be silently modified without detection.

#### Simple memory model

Encryption     -> privacy
Authentication -> trust
Integrity      -> no tampering

### 27. TLS Certificates [MUST KNOW]

TLS authentication usually depends on certificates.
A TLS certificate contains information such as:
the domain name
the server’s public key
the issuing Certificate Authority, or CA
validity dates
a digital signature
Simplified certificate example:
Certificate:
  Domain: example.com
  Public Key: server-public-key
  Issuer: Trusted CA
  Valid From: 2026-01-01
  Valid To: 2027-01-01
  Signature: CA signature

#### What is a Certificate Authority?

A Certificate Authority, or CA, is a trusted organization that signs certificates.
Browsers and operating systems ship with lists of trusted CAs.
If a certificate is signed by a trusted CA and matches the domain name, the browser usually trusts it.

#### Chain of trust

Certificates often use a chain:
Root CA
  ↓ signs
Intermediate CA
    ↓ signs
example.com certificate
The browser verifies the chain back to a trusted root.

#### Interview focus

Interview question:
How does a browser verify a TLS certificate?
Strong answer:
The browser checks that the certificate is valid for the requested domain, has not expired, and is signed by a trusted Certificate Authority, usually through a certificate chain. It also participates in the TLS handshake to establish secure keys.

### 28. Simplified TLS Handshake [IMPORTANT]

You do not need cryptographic details for most interviews, but you should know the high-level flow.

#### Basic HTTPS connection flow

1. DNS resolves domain to IP
2. Client opens TCP connection to port 443
3. Client and server perform TLS handshake
4. Server presents certificate
5. Client verifies certificate
6. Client and server derive session keys
7. Encrypted HTTP begins

#### Visual diagram

Client                                Server
  |                                     |
  |----------- TCP connect ------------>|
  |                                     |
  |----------- TLS ClientHello -------->|
  |                                     |
  |<---------- ServerHello -------------|
  |<---------- Certificate -------------|
  |                                     |
  | verifies certificate                |
  | establishes session keys            |
  |                                     |
  |========= Encrypted HTTP ===========|

#### Interview focus

Interview question:
Does TLS happen before or after HTTP?
Strong answer:
In traditional HTTPS over TCP, the TCP connection is established first, then the TLS handshake happens, and then HTTP requests are sent over the encrypted TLS connection.

### 29. Self-Signed Certificates [GOOD TO KNOW]

A self-signed certificate is signed by itself, not by a trusted CA.
It can still encrypt traffic, but browsers usually do not trust it automatically.
Why?
Because anyone can create a self-signed certificate for any domain.
Example:
Attacker creates certificate for bank.example.com
Without a trusted CA signature, the browser cannot verify that the certificate is legitimate.

#### Interview focus

Interview question:
Can a self-signed certificate provide encryption?
Strong answer:
Yes, it can provide encryption, but it does not provide the same level of trust as a CA-signed certificate unless the client explicitly trusts it. Browsers will usually warn users because the certificate cannot be verified against a trusted CA.

### 30. HTTP vs HTTPS [MUST KNOW]


#### Simple memory

HTTP  = plain text
HTTPS = encrypted and authenticated

### 31. HTTP Versions [GOOD TO KNOW]

Interviewers may ask about HTTP versions, especially for full-stack or performance-focused roles.

#### HTTP/1.1

Introduced persistent connections:
Keep-Alive
This allows multiple requests over the same TCP connection.
But HTTP/1.1 can suffer from head-of-line blocking at the application level.

#### HTTP/2

HTTP/2 adds:
binary framing
multiplexing
header compression
request prioritization
Multiplexing allows multiple requests and responses over the same connection simultaneously.

#### HTTP/3

HTTP/3 is built on QUIC, which runs over UDP.
It improves connection setup and reduces some head-of-line blocking problems.

#### Simple comparison


#### Interview focus

Interview question:
Why does HTTP/3 use UDP?
Strong answer:
HTTP/3 uses QUIC over UDP because QUIC implements reliability, encryption, and multiplexing at the application/transport level while avoiding some TCP limitations, especially head-of-line blocking and slower connection setup.

### 32. Practical Scenario: Login Flow

Let’s combine HTTP, cookies, sessions, and HTTPS.

#### Step 1: User submits login form

POST /login HTTP/1.1
Host: example.com
Content-Type: application/json

{
  "username": "alice",
  "password": "secret"
}
This should happen over HTTPS.

#### Step 2: Server verifies credentials

The server checks the username and password against its authentication system.

#### Step 3: Server creates session

Server stores session data:
session_id=abc123 -> user_id=42

#### Step 4: Server sends cookie

HTTP/1.1 200 OK
Set-Cookie: session_id=abc123; HttpOnly; Secure; SameSite=Strict

#### Step 5: Browser stores cookie

The browser saves the cookie.

#### Step 6: User visits protected page

GET /dashboard HTTP/1.1
Host: example.com
Cookie: session_id=abc123

#### Step 7: Server verifies session

Server finds:
session_id=abc123
and allows access.

### 33. Practical Scenario: REST API Request

A mobile app calls a backend API.
Request:
GET /api/orders/1001 HTTP/1.1
Host: api.example.com
Authorization: Bearer token123
Accept: application/json
Response:
HTTP/1.1 200 OK
Content-Type: application/json

{
  "orderId": 1001,
  "status": "shipped",
  "items": [
    {
      "productId": 42,
      "name": "Wireless Mouse",
      "quantity": 1
    }
  ]
}
This is a typical backend interview example.

### 34. Common Interview Comparisons


#### GET vs POST


#### PUT vs PATCH


#### 401 vs 403


#### 502 vs 504


#### HTTP vs HTTPS


### Chapter 9 Review


#### Key Takeaways

HTTP is the main application-layer protocol for web communication.
HTTP works as a request-response protocol.
HTTP is stateless by default.
Methods describe the intended action: GET, POST, PUT, PATCH, DELETE.
GET is for reading; POST is for creating or processing.
PUT replaces a resource; PATCH partially updates it.
Headers carry metadata such as authentication, content type, and cookies.
Status codes summarize the result: 2xx success, 3xx redirect, 4xx client error, 5xx server error.
Cookies store small state on the client.
Sessions store state on the server, often referenced by a session cookie.
HTTPS is HTTP secured with TLS.
TLS provides encryption, authentication, and integrity.
Certificates prove the server’s identity using trusted Certificate Authorities.
HTTP default port is 80; HTTPS default port is 443.

#### Common Mistakes

Thinking HTTP is secure by default.
Thinking HTTP remembers users automatically.
Using GET for actions that change data.
Thinking PUT and PATCH are the same.
Thinking POST is always idempotent.
Confusing 401 and 403.
Confusing 502 and 504.
Thinking cookies and sessions are the same thing.
Thinking HTTPS encrypts everything on the internet, including DNS.
Thinking a 200 status always means the business operation succeeded.

#### Interview Questions

1. What is HTTP?
Strong answer:
HTTP is an application-layer request-response protocol used by clients and servers to exchange data on the web. It defines methods, headers, status codes, and message formats.
2. Is HTTP stateful or stateless?
Strong answer:
HTTP is stateless by default. Each request is independent. Applications add state using cookies, sessions, tokens, or server-side storage.
3. What is the difference between GET and POST?
Strong answer:
GET is used to retrieve data and should not change server state. POST is used to create resources or trigger processing and often includes a request body.
4. What is the difference between PUT and PATCH?
Strong answer:
PUT is usually used to replace an entire resource. PATCH is used for partial updates.
5. What does idempotent mean in HTTP?
Strong answer:
An idempotent method can be repeated multiple times and still produce the same final state. GET, PUT, and DELETE are generally considered idempotent. POST is not necessarily idempotent.
6. What is the difference between 401 and 403?
Strong answer:
401 means the client is not authenticated. 403 means the client is authenticated but not authorized to access the resource.
7. What is the difference between 502 and 504?
Strong answer:
502 means a gateway received an invalid response from an upstream server. 504 means a gateway did not receive a response from an upstream server in time.
8. How do cookies work?
Strong answer:
The server sends a Set-Cookie header. The browser stores the cookie and sends it back in future requests using the Cookie header. This allows the server to recognize the client across requests.
9. What is the difference between a cookie and a session?
Strong answer:
A cookie is stored on the client side. A session is usually stored on the server side. A common pattern is to store a session ID in a cookie while the server stores the actual session data.
10. What is HTTPS?
Strong answer:
HTTPS is HTTP over TLS. It encrypts HTTP traffic, provides integrity protection, and authenticates the server using certificates.
11. What does TLS provide?
Strong answer:
TLS provides encryption, authentication, and integrity. Encryption hides data from eavesdroppers. Authentication verifies the server’s identity. Integrity ensures data is not tampered with.
12. What is a TLS certificate?
Strong answer:
A TLS certificate binds a domain name to a public key and is signed by a Certificate Authority. It allows clients to verify that they are communicating with the intended server.
13. What is the difference between HTTP and HTTPS?
Strong answer:
HTTP sends data in plain text and usually uses port 80. HTTPS encrypts HTTP using TLS and usually uses port 443. HTTPS provides confidentiality, integrity, and authentication.
14. What status code should be returned when a resource is successfully created?
Strong answer:
Usually 201 Created, especially when a new resource is created and the response includes information about it.
15. What does Content-Type: application/json mean?
Strong answer:
It means the request or response body is formatted as JSON.

#### Quick Revision

HTTP = request/response protocol
HTTPS = HTTP + TLS

Request parts:
method + path + version
headers
optional body

Response parts:
status code
headers
optional body

Methods:
GET    = read
POST   = create/process
PUT    = replace
PATCH  = partial update
DELETE = remove

Status groups:
2xx success
3xx redirect
4xx client error
5xx server error

Important codes:
200, 201, 204
301, 302, 304
400, 401, 403, 404, 429
500, 502, 503, 504

State:
HTTP is stateless
Cookies = client-side state
Sessions = server-side state

Security:
HTTP port 80
HTTPS port 443
TLS = encryption + authentication + integrity
Certificates = trusted identity

#### 10 Memory Points

HTTP is stateless.
GET reads; POST creates or processes.
PUT replaces; PATCH partially updates.
401 means not authenticated.
403 means not authorized.
502 means bad upstream response.
504 means upstream timeout.
Cookies live in the browser; sessions usually live on the server.
HTTPS = HTTP + TLS.
TLS provides encryption, authentication, and integrity.
Are you ready for Chapter 10 — Network Security Basics?
Here is Chapter 10 of Computer Networks for Interviews — From Zero to Interview Ready.

