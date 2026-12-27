---
lesson_id: COMPUTER-NETWORKING-CH01-L15
title: "Performance and Reliability"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 15
tags: "networking,performance,and,reliability"
original_slug: "net-performance-and-reliability"
---

**Summary.** Chapter 12: Performance and Reliability
**Prerequisites.** None recorded.

---

You can build a network that works perfectly in your local testing environment, but completely falls apart in production. Why? Because the real world is messy. Cables get cut, routers get overwhelmed, and signals degrade over long distances.
In software engineering and system design interviews, you aren't just expected to know how to connect A to B. You are expected to know how to make that connection fast, efficient, and resilient.
If a user in Tokyo is downloading a file from a server in New York, how long will it take? If your backend API is making 1,000 database queries per second, why is the database crashing?
This chapter bridges the gap between "the network works" and "the network performs."

### 1. The Big Three: Bandwidth, Latency, and Throughput [MUST KNOW]

These three terms are constantly confused by beginners, but interviewers use them to filter out candidates who don't understand system performance.

#### The 8-Point Breakdown

What are they?
Bandwidth: The theoretical maximum capacity of a network link (how much data could flow).
Latency: The time it takes for a single packet to travel from source to destination (the delay).
Throughput: The actual amount of data successfully transferred over a period of time.
Why do we need to distinguish them? Because upgrading your bandwidth (buying a bigger internet pipe) will not fix your performance problem if your issue is high latency (the speed of light).
How do they work together?
Bandwidth is measured in bits per second (e.g., 1 Gbps).
Latency is measured in milliseconds (ms).
Throughput is the real-world result of Bandwidth minus the penalties of Latency, Congestion, and Packet Loss.
Where are they used? Every performance tuning scenario, CDN selection, database replication setup, and API optimization.
Real-world example (The Water Pipe):
Bandwidth is the width of the water pipe. A wider pipe can hold more water at once.
Latency is the time it takes for a single drop of water to travel from the reservoir to your faucet.
Throughput is how many gallons actually fill your bucket per minute. If the pipe is wide (high bandwidth) but there is a leak (packet loss) or a clog (congestion), your throughput drops.
Technical look:
Ping (Latency): 64 bytes from 8.8.8.8: time=14.2 ms
Speedtest (Bandwidth/Throughput): Download: 500 Mbps
Beginner mistakes: Thinking that a 10 Gbps connection (massive bandwidth) means a file will transfer instantly across the world. Correction: If the latency is 200ms (e.g., New York to Sydney), the speed of light and TCP's congestion control mechanisms will limit your actual throughput, regardless of how wide the pipe is.
Interviewer ask: "Users in Europe are complaining that our US-based API is slow. We just upgraded our servers to have 10 Gbps network cards. Why didn't this fix the problem?"
Strong Answer: "The issue is likely latency, not bandwidth. The physical distance between Europe and the US introduces a minimum delay (speed of light) of around 80-100ms round-trip. Furthermore, TCP requires acknowledgments for every window of data. High latency means the sender spends a lot of time waiting for ACKs before sending more data. Upgrading bandwidth doesn't reduce the physical distance. To fix this, we need to deploy a CDN, use edge caching, or deploy a regional API server closer to the European users."

### 2. The Real-Time Killers: Jitter and Packet Loss [IMPORTANT]

When you are downloading a file, you only care about Throughput. But when you are on a Zoom call or playing a multiplayer game, Latency, Jitter, and Packet Loss become your worst enemies.

#### Jitter

What is it? The variation in latency.
How it works: If every packet takes exactly 50ms to arrive, latency is 50ms, and jitter is 0. If packets take 20ms, then 80ms, then 40ms, your average latency might still be 50ms, but your jitter is high.
Real-world impact: In a video call, high jitter causes the audio to stutter and the video to freeze and speed up, because the receiver's buffer is constantly emptying and overflowing.

#### Packet Loss

What is it? The percentage of packets that are sent but never arrive at the destination.
Why it happens: Network congestion (routers dropping packets because their buffers are full), faulty cables, or Wi-Fi interference.
Real-world impact: In TCP, packet loss triggers Retransmission, which drastically increases latency. In UDP (like a voice call), packet loss results in robotic, clipped audio.

### 3. Handling Failure: Timeouts and Retries [MUST KNOW]

Networks fail. Packets drop. Servers crash. As a backend engineer, your code must expect failure and handle it gracefully.

#### Timeouts

What is it? A predefined limit on how long a client will wait for a response from a server before giving up and throwing an error.
Why do we need it? If you don't set a timeout, a client might wait forever for a dead server, tying up memory and threads until the entire client application crashes (a cascading failure).
How does it work? You configure two types of timeouts in backend code:
Connection Timeout: How long to wait just to establish the TCP handshake (e.g., 2 seconds).
Read/Request Timeout: How long to wait for the server to process the request and send data back (e.g., 5 seconds).
Beginner mistakes: Setting timeouts to infinity or extremely high values "just to be safe." Correction: This is dangerous. If a downstream database is hanging, your web servers will hold onto thousands of open threads waiting for the database, eventually crashing your web servers. Fail fast!

#### Retries and Exponential Backoff

If a request times out or fails with a 503 Service Unavailable, the client should retry. But if you retry immediately and aggressively, you might DDoS your own recovering server.
The Solution: Exponential Backoff.
Attempt 1: Fails. Wait 1 second.
Attempt 2: Fails. Wait 2 seconds.
Attempt 3: Fails. Wait 4 seconds.
Jitter: Add a random amount of milliseconds to the backoff time so thousands of clients don't all retry at the exact same millisecond (the "Thundering Herd" problem).

### 4. Application Performance: HTTP Keep-Alive [IMPORTANT]

In Chapter 7, we learned that TCP requires a 3-Way Handshake (SYN, SYN-ACK, ACK) to open a connection. If you are using HTTPS, you also need a TLS Handshake.
This setup takes time (1 to 3 Round Trip Times). If a web browser has to download an HTML page, plus 10 images, plus 3 CSS files, doing a full TCP+TLS handshake for every single file would make the website agonizingly slow.

#### HTTP Keep-Alive

What is it? A feature that allows multiple HTTP requests and responses to be sent over a single, persistent TCP connection.
How it works: The client sends a header Connection: keep-alive. The server agrees. The TCP connection stays open after the first HTML file is downloaded, and the browser immediately reuses it to request the images.
Interview Gotcha (HTTP vs TCP Keep-Alive):
HTTP Keep-Alive reuses the connection for multiple application requests.
TCP Keep-Alive is a lower-level mechanism that sends empty "probe" packets over an idle connection just to check if the other side is still alive and the router hasn't silently dropped the connection. Interviewers love to test if you know the difference.

### 5. Backend Gold: Connection Pooling [MUST KNOW]

If there is one performance concept that separates junior backend engineers from senior ones, it is Connection Pooling. This is a guaranteed topic in Backend, Cloud, and System Design interviews.

#### The 8-Point Breakdown

What is it? A design pattern where an application maintains a cache (a "pool") of pre-established, reusable network connections to a backend service (usually a database like PostgreSQL or MySQL, or an internal microservice).
Why do we need it? Creating a new TCP connection (and especially a TLS handshake) is computationally expensive and slow. If your API receives 1,000 requests per second, and each request opens and closes a new database connection, your database will spend more CPU time negotiating handshakes than actually executing queries. It will crash.
How does it work?
When the application starts, it opens, say, 20 connections to the database and keeps them open.
When User A makes a request, the app "borrows" Connection #1 from the pool, runs the SQL query, and returns Connection #1 to the pool.
When User B makes a request a millisecond later, it reuses Connection #1 instantly. No handshake required.
Where is it used? Every production backend application, ORMs (Prisma, Hibernate, SQLAlchemy), and API Gateways.
Real-world example: A taxi stand at an airport. Instead of every passenger calling a cab company, waiting 15 minutes for a car to be manufactured and driven to the airport (Opening a new TCP connection), there is a pool of 20 taxis already waiting (The Connection Pool). You get in, ride, and the taxi returns to the stand for the next passenger.
Technical look: In a Node.js/Postgres config:const pool = new Pool({
  user: 'dbuser',
  host: 'database.server.com',
  database: 'mydb',
  password: 'secretpassword',
  port: 5432,
  max: 20, // Maximum 20 connections in the pool
  idleTimeoutMillis: 30000, // Close idle connections after 30s
})
Beginner mistakes: Setting the pool size to 1000 because "more is better." Correction: Databases have a hard limit on concurrent connections (e.g., Postgres defaults to 100). If you have 5 backend servers, each with a pool of 50, you will open 250 connections and crash the database. Pool sizing requires careful math.
Interviewer ask: "We migrated our backend to AWS Lambda (Serverless) and suddenly our PostgreSQL database is throwing 'Too Many Clients' errors and crashing. Why?"
Strong Answer: "This is a classic serverless connection pool exhaustion problem. Traditional servers run continuously and share a single connection pool. Serverless functions spin up a new, isolated container for every concurrent user. If 500 users hit the API at once, AWS spins up 500 containers, and each one opens its own database connection pool, instantly overwhelming the database's max connection limit. The fix is to use a database proxy (like AWS RDS Proxy or PgBouncer) that sits between the Lambdas and the database to multiplex and manage the connections."

### Visual Diagram: Connection Pooling vs. No Pooling

SCENARIO A: NO POOLING (The Junior Way)
User 1 Req -> [Open TCP] -> [TLS Handshake] -> [Auth DB] -> [Query] -> [Close TCP] (Takes 150ms)
User 2 Req -> [Open TCP] -> [TLS Handshake] -> [Auth DB] -> [Query] -> [Close TCP] (Takes 150ms)
Result: High latency, DB CPU spikes from handshakes.

SCENARIO B: CONNECTION POOLING (The Senior Way)
App Startup -> [Opens 10 TCP/TLS Connections] -> Keeps them alive in memory.

User 1 Req -> [Borrow Conn #1] -> [Query] -> [Return Conn #1] (Takes 10ms)
User 2 Req -> [Borrow Conn #1] -> [Query] -> [Return Conn #1] (Takes 10ms)
Result: Lightning fast, DB CPU focuses purely on queries.

### Chapter 12 Review


#### Key Takeaways

Bandwidth is capacity (pipe width); Latency is delay (travel time); Throughput is the actual real-world speed.
High bandwidth does not fix high latency. You cannot beat the speed of light.
Jitter (inconsistent latency) destroys real-time applications like VoIP and gaming.
Always set Timeouts on network calls to prevent cascading failures. Use Exponential Backoff for retries.
HTTP Keep-Alive allows multiple requests over one TCP connection, saving handshake overhead.
Connection Pooling is mandatory for backend performance. It reuses expensive database connections instead of opening a new one for every user request.
Serverless architectures require special database proxies (like RDS Proxy) to prevent connection pool exhaustion.

#### Common Mistakes

Mistake: Confusing Bandwidth with Throughput. Correction: You can have a 10 Gbps link (Bandwidth), but if the network is congested, you might only get 10 Mbps of actual data transfer (Throughput).
Mistake: Confusing HTTP Keep-Alive with TCP Keep-Alive. Correction: HTTP Keep-Alive reuses the connection for multiple web requests. TCP Keep-Alive sends empty pings to keep an idle connection from being dropped by firewalls.
Mistake: Setting database connection pool sizes to massive numbers. Correction: Every open connection consumes RAM and CPU on the database server. Too many connections will cause the database to spend all its time context-switching instead of executing queries.
Mistake: Retrying failed network requests immediately in a tight loop. Correction: This creates a DDoS attack against your own downstream services. Always use exponential backoff with jitter.

#### Interview Questions

Q: A user in Australia says our US-hosted website is slow. We have a 10 Gbps server. How do we fix the latency?
A: Upgrading server bandwidth won't help because the latency is caused by the physical distance (speed of light) and TCP round-trip times. To fix this, we should implement a CDN (Content Delivery Network) to cache static assets in Australia, or deploy a regional edge server/database closer to the user.
Q: What is the difference between a Connection Timeout and a Read Timeout?
A: A Connection Timeout is the maximum time the client will wait just to establish the initial TCP handshake. A Read Timeout is the maximum time the client will wait for the server to process the request and send back the payload after the connection is already established.
Q: Why do we use Connection Pooling for databases?
A: Establishing a new TCP and TLS connection to a database is computationally expensive and slow. Connection pooling maintains a set of pre-established, open connections that application threads can borrow and return. This drastically reduces latency and prevents the database from being overwhelmed by handshake overhead.
Q: What is the "Thundering Herd" problem in networking, and how do you prevent it?
A: It happens when a server recovers from an outage, and thousands of clients that were failing simultaneously all retry their requests at the exact same millisecond, instantly crashing the server again. It is prevented by implementing Exponential Backoff with random Jitter in the client's retry logic.

#### Quick Revision

Bandwidth: Theoretical max capacity.
Latency: Time for one packet to travel (Delay).
Throughput: Actual successful data transferred.
Jitter: Variation in latency.
Timeout: Failsafe to prevent infinite waiting.
Backoff: Waiting progressively longer before retrying.
HTTP Keep-Alive: Reusing TCP for multiple HTTP requests.
Connection Pool: Caching open DB connections for reuse.

#### 8 Memory Points to Lock In

Bandwidth is the pipe size; Latency is the travel time.
High bandwidth cannot fix high latency (Speed of light limit).
Jitter kills video calls; Packet loss kills TCP throughput.
Never make a network call without a Timeout.
Always use Exponential Backoff + Jitter for retries.
HTTP Keep-Alive saves TCP handshake overhead.
Connection Pooling is mandatory for database performance.
Serverless + Databases = Connection exhaustion (Use a Proxy).
Are you ready for Chapter 13 — Common Networking Protocols (The alphabet soup of the internet)?

