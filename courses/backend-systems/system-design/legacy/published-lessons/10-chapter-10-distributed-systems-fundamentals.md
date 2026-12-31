---
lesson_id: SYSTEM-DESIGN-CH01-L10
title: "Chapter 10 — Distributed Systems Fundamentals"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 64
order: 10
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-10-distributed-systems-fundamentals"
---

**Summary.** A beginner often imagines a backend system like this: [Client] | v [Server] | v [Database] That is a useful starting model.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what a distributed system is,
- what a node is,
- what a cluster is,
- what a network partition is,
- why distributed systems are harder than single-machine systems,
- what partial failure means,
- why “the server is up” is not enough,
- what latency is and why it matters,
- what timeouts are and how to choose them,
- why retries can help or hurt,
- why idempotency is essential in distributed systems,

---

# Chapter 10 — Distributed Systems Fundamentals

In Chapter 9, you learned how asynchronous systems and message queues allow one part of a system to hand work to another part and continue without waiting forever.

That was an important step away from thinking about a single program running on a single computer.

Now we take an even bigger step.

Most large backend systems are not one computer.

They are many computers working together.

Those computers may be:

- application servers,

- database servers,

- cache servers,

- message queue brokers,

- workers,

- storage nodes,

- search nodes,

- authentication services,

- payment services,

- notification services.

They communicate over networks.

Networks are useful, but they are not perfect.

Messages can be delayed.

Messages can be lost.

Messages can arrive out of order.

Messages can be duplicated.

A computer can be alive but unreachable.

A service can be healthy for some users and broken for others.

This is the world of distributed systems.

This chapter teaches you the fundamentals needed to reason about such systems.

You will learn:

- what makes a system distributed,

- why systems become distributed,

- what problems appear when many machines cooperate,

- what partial failure means,

- why network calls are different from local function calls,

- how latency, timeouts, retries, and idempotency affect design,

- how services discover each other,

- how coordination works conceptually,

- what consistency means,

- what availability means,

- what a network partition is,

- how to think about CAP without drowning in theory,

- and how to avoid common beginner mistakes in distributed systems.

This chapter is not meant to make you a distributed systems researcher.

It is meant to give you the mental model required to design, explain, and critique real backend systems.

## Why This Matters

A beginner often imagines a backend system like this:

- [Client]

- |

- v

- [Server]

- |

- v

- [Database]

That is a useful starting model.

But real production systems often look more like this:

- [Client]

- |

- v

- [Load Balancer]

- |

- +--> [API Server 1]

- +--> [API Server 2]

- +--> [API Server 3]

- |

- +--> [Auth Service]

- +--> [Task Service]

- +--> [Cache Cluster]

- +--> [Database Primary]

- +--> [Database Replica]

- +--> [Message Queue]

- +--> [Object Storage]

- +--> [Search Service]

Now many components must cooperate.

Suppose the Task Service calls the Database.

The request times out.

Did the database receive the write?

Did it commit?

Did it fail before writing?

Is the response just delayed?

If the Task Service retries, will the user get a duplicate task?

If the database is available to one app server but not another, what should the system do?

If a cache node is slow, should requests bypass it?

If two services disagree about the current state, which one is right?

These are distributed systems questions.

You do not need to solve every distributed systems problem perfectly.

But you must understand the categories of problems so you can design systems that fail in controlled ways instead of collapsing mysteriously.

## Prerequisites

Before this chapter, you should understand:

- clients and servers,

- requests and responses,

- APIs,

- databases,

- caching,

- load balancing,

- message queues,

- retries and idempotency at a basic level.

If you have read Chapters 1–9, you are ready.

# Start With a Real-World Problem

Imagine TaskTracker has grown.

It no longer runs on one server.

It now has:

- multiple API servers,

- a database primary,

- database replicas,

- a distributed cache,

- a notification service,

- a search service.

A user creates a task.

The request goes like this:

- Browser

- ↓

- Load Balancer

- ↓

- API Server

- ↓

- Task Service

- ↓

- Database Primary

The database writes the task successfully.

But before the response reaches the API server, the network between the Task Service and API Server becomes slow.

The API server times out.

It returns an error to the user:

Could not create task. Please try again.

The user clicks again.

Now the system may create a second task.

From the user’s perspective, the first attempt failed.

From the database’s perspective, the first task may already exist.

This is a distributed systems problem.

It is not just a bug in one program.

It is caused by multiple machines cooperating over an unreliable network.

To design around this, you need to understand:

- timeouts,

- retries,

- idempotency,

- partial failure,

- consistency,

- and failure detection.

That is what this chapter builds.

# Intuition

A distributed system is a collection of independent computers that cooperate to provide a service.

To users, it should feel like one system.

Internally, it is many machines talking to each other.

A useful analogy is a company with employees in different offices.

If everyone sits in one room, communication is easy.

You can speak, point at a whiteboard, and immediately know whether someone heard you.

But if employees are in different cities and communicate by email or phone, new problems appear:

- messages may be delayed,

- messages may be lost,

- someone may not answer,

- someone may be unreachable but still working,

- two people may have different information,

- decisions may conflict,

- coordination becomes slower,

- partial failure becomes normal.

A distributed system is like that company.

The machines are employees.

The network is email/phone.

The application behavior is the company’s output.

The challenge is making many independent machines behave like one reliable system.

# Core Concept

Let us build distributed systems thinking step by step.

## 1. What Is a Distributed System?

### Simple explanation

A distributed system is a system made of multiple computers that communicate and coordinate to appear as one coherent system to users.

### Formal term

Distributed system.

### Example

A web application with:

- multiple app servers,

- replicated databases,

- distributed cache,

- message queues,

is a distributed system.

### Practical use

You should think of a distributed system as:

- Many independent machines

- + unreliable network

- + shared goal

- = distributed system

The key phrase is independent machines.

They do not share memory.

They do not share a perfect clock.

They do not instantly know what other machines are doing.

They communicate by sending messages.

## 2. What Is a Node?

### Simple explanation

A node is one computer or one running instance participating in the system.

### Formal term

Node.

### Example

A node may be:

- one app server VM,

- one database server,

- one cache server,

- one container,

- one worker process,

- one Kafka broker,

- one load balancer instance.

### Practical use

When discussing distributed systems, you often talk about nodes failing, nodes communicating, nodes replicating data, or nodes electing a leader.

A node is not necessarily a physical machine.

In cloud systems, a node may be a virtual machine or container.

## 3. What Is a Cluster?

### Simple explanation

A cluster is a group of nodes working together.

### Formal term

Cluster.

### Example

A Redis cluster, a Kafka cluster, a database cluster, or a Kubernetes cluster.

### Practical use

Clusters can provide:

- more capacity,

- fault tolerance,

- geographic distribution,

- independent scaling.

But clusters also introduce coordination and consistency problems.

## 4. Why Do Systems Become Distributed?

Distributed systems are not adopted because they are fun.

They are adopted because single machines reach limits.

Common reasons:

### Reason 1: Scale

One machine cannot handle all traffic.

If you need more throughput, you add more machines.

Example:

- 1 app server → 10 app servers

- 1 database → replicated/sharded database

### Reason 2: Fault tolerance

If one machine fails, the system can continue.

Example:

- Server 1 dies

- Server 2 and Server 3 keep serving users

### Reason 3: Geography

Users are in different regions.

Serving users from nearby machines reduces latency.

Example:

- Users in Europe → European data center

- Users in Asia → Asian data center

### Reason 4: Independent scaling

Different parts of a system have different loads.

Example:

- read API may need many servers,

- video transcoding may need CPU-heavy workers,

- search may need specialized nodes.

Distributed components can scale separately.

### Reason 5: Organizational scaling

Large teams may need services that can be developed and deployed independently.

This is one motivation for microservices, but we will discuss that carefully later.

## 5. The Fundamental Difficulty: No Shared Truth Instantly

In a single computer, components can often share memory.

If one part of a program updates a variable, another part can usually see it according to the programming language’s memory rules.

In a distributed system, there is no shared memory across machines.

If Node A updates data, Node B only learns about it when a message arrives.

That message may be delayed.

It may be lost.

It may be duplicated.

It may arrive after other messages.

So distributed systems must answer:

When can we say all nodes agree on the current state?

What happens if some nodes have new data and others have old data?

What happens if some nodes cannot talk to each other?

This is the heart of consistency and coordination.

# Network Reality

To understand distributed systems, you must understand the network.

The network is not a magical instant wire.

It is a physical and logical infrastructure with limits and failures.

## 6. What Is Latency?

### Simple explanation

Latency is delay.

It is the time between sending a message and receiving a response.

### Formal term

Latency.

### Example

If an API server calls a database and the database responds in 20 milliseconds, the network/database call latency is 20 ms.

### Why it matters

In a single-machine program, a function call may take nanoseconds or microseconds.

A network call may take milliseconds or more.

That is often thousands or millions of times slower.

So remote calls are expensive.

If one user request causes 50 remote calls, each taking 20 ms, the total added latency may be:

50 × 20 ms = 1,000 ms

That is one second before any local processing or database query time.

This is why distributed systems must minimize unnecessary network chatter.

## 7. What Is Bandwidth?

### Simple explanation

Bandwidth is how much data can be sent per second.

### Formal term

Bandwidth.

### Example

A network link may support 100 Mbps.

That means it can transfer up to about 100 megabits per second under ideal conditions.

### Latency vs bandwidth

Latency is delay.

Bandwidth is capacity.

A connection can have:

- low latency but low bandwidth,

- high latency but high bandwidth,

- both good,

- both bad.

Example:

- A satellite link may have high latency but decent bandwidth.

- A congested local network may have low latency but very little available bandwidth.

System design must consider both.

## 8. Packets

### Simple explanation

Data sent over a network is broken into small chunks called packets.

### Formal term

Packet.

### Example

An HTTP request may be split into multiple packets.

Each packet travels through the network independently.

### Why this matters

Packets can be:

- delayed,

- lost,

- duplicated,

- reordered.

Higher-level protocols like TCP handle many of these problems, but they do not make the network perfect.

A distributed system still must handle timeouts, connection failures, and partial delivery.

## 9. Packet Loss

### Simple explanation

Packet loss means some network packets never reach their destination.

### Causes

- network congestion,

- faulty hardware,

- wireless interference,

- firewall drops,

- buffer overflow,

- misconfiguration.

### Effect

A request may appear to hang.

A response may never arrive.

A connection may reset.

### Design response

Use:

- timeouts,

- retries where safe,

- idempotency,

- backoff,

- circuit breakers,

- monitoring.

## 10. Reordering and Duplication

Even if packets arrive, they may not arrive in the order sent.

Or the same logical message may be delivered twice.

Example:

- Client sends request

- Server processes it

- Server sends response

- Response is delayed

- Client retries request

- Server processes retry

- Original response finally arrives

Now the client may receive two responses.

Or:

- Worker sends event A

- Worker sends event B

- Network reorders them

- Consumer receives B before A

This matters for state machines, logs, and updates.

Design responses:

- version numbers,

- timestamps,

- sequence numbers,

- idempotent operations,

- ordering keys,

- conflict resolution.

## 11. Timeouts

### Simple explanation

A timeout is a limit on how long a component waits for another component.

### Formal term

Timeout.

### Example

An API server calls a payment service.

If the payment service does not respond within 2 seconds, the API server stops waiting and returns an error.

### Why timeouts are necessary

Without timeouts, a request can hang forever.

That consumes:

- threads,

- memory,

- database connections,

- user patience,

- system capacity.

A hanging request is often worse than a clearly failed request.

### Timeout trade-off

Too short:

- many false failures,

- unnecessary retries,

- degraded user experience.

Too long:

- resources tied up,

- cascading delays,

- poor tail latency.

### Beginner rule

Every network call should have a timeout.

No exceptions in production systems.

## 12. Deadline Propagation

Imagine a user request has a total budget of 500 ms.

The API server calls Service A.

Service A calls Service B.

Service B calls the database.

If each component uses its own independent timeout, the total time may exceed the user’s budget.

Example:

- API timeout: 2s

- Service A timeout: 2s

- Service B timeout: 2s

- Database timeout: 2s

The user may wait 8 seconds in the worst case.

Better systems propagate a deadline.

Example:

- Total request deadline: 500 ms

- API has 450 ms left

- Calls Service A with deadline 400 ms

- Service A calls Service B with deadline 300 ms

This is called deadline propagation.

You do not need to implement it now, but understand the idea:

Distributed systems should manage end-to-end latency budgets, not just individual call timeouts.

## 13. Retries

### Simple explanation

A retry means sending the same request again after a failure.

### Why retries help

Many failures are temporary:

- brief network glitch,

- momentary overload,

- leader failover,

- transient database timeout.

A retry may succeed.

### Why retries hurt

If the failure is not temporary, retries waste resources.

If many clients retry at once, retries can amplify overload.

This is called a retry storm.

Example:

- Database slows down

- 100 app servers timeout

- All retry immediately

- Database becomes even slower

- More timeouts

- More retries

- System collapses

### Retry policy

A good retry policy defines:

- which errors are retryable,

- how many retries,

- how long to wait,

- maximum total time,

- whether the operation is idempotent.

Example:

- Retry on timeout and 5xx errors

- Max 3 retries

- Initial backoff 100 ms

- Multiply by 2 each retry

- Add jitter

- Do not retry 400 validation errors

## 14. Exponential Backoff

### Simple explanation

Wait longer after each retry.

Example:

- Retry 1 after 100 ms

- Retry 2 after 200 ms

- Retry 3 after 400 ms

- Retry 4 after 800 ms

This gives the failing service time to recover.

## 15. Jitter

If many clients retry after exactly the same delay, they may hit the service together.

Jitter adds randomness.

Example:

delay = base_delay + random(0, base_delay)

So instead of all retries at 400 ms, they spread across 400–800 ms.

This reduces synchronized load.

## 16. Idempotency in Distributed Systems

You learned idempotency in API design and queues.

In distributed systems, it becomes even more important.

### Simple explanation

An idempotent operation can be applied multiple times with the same effect as applying it once.

### Why it matters

In distributed systems, you often cannot know whether a failed request actually failed or just timed out.

Example:

- Client sends POST /payments

- Server charges card

- Response is lost

- Client retries

- Server may charge again unless idempotent

### Idempotency mechanisms

- idempotency keys,

- unique constraints,

- state machines,

- version numbers,

- deduplication tables,

- upserts,

- provider-side idempotency.

### Distributed systems mindset

Assume messages can be duplicated. Design operations so duplicates do not break correctness.

# Partial Failure

This is one of the most important distributed systems concepts.

## 17. What Is Partial Failure?

### Simple explanation

Partial failure means some parts of the system are working while other parts are not.

### Formal term

Partial failure.

### Example

- API servers are healthy

- Database primary is healthy

- One database replica is unreachable

- Cache node 2 is slow

- Notification worker pool is overloaded

The system is not completely up.

It is not completely down.

It is partially failed.

### Why it is hard

In a single-machine system, failure is often simpler:

- process crashes,

- disk fails,

- machine reboots.

In a distributed system, components can be:

- alive,

- dead,

- slow,

- unreachable by some nodes but not others,

- partially functional,

- inconsistent with other nodes.

Example:

- App Server 1 can talk to Database Primary

- App Server 2 cannot talk to Database Primary

- Database Primary thinks it is healthy

Now App Server 1 serves requests successfully.

App Server 2 fails.

Users may experience random errors depending on which server handles them.

This is much harder to debug than total failure.

## 18. “Up” Is Not Enough

Beginners often ask:

Is the server up?

In distributed systems, that question is too simple.

Better questions:

- Is the process running?

- Is it accepting connections?

- Is it responding within latency targets?

- Can it reach its dependencies?

- Are its dependencies healthy?

- Is it returning correct data?

- Is it serving stale data?

- Is it part of the cluster?

- Can other nodes see it?

- Is it ready to receive traffic?

A server can be “up” and still useless.

Example:

- Web server process is running

- But database connection pool is exhausted

- All requests time out

The server is up.

The service is broken.

## 19. Failure Detection

### Simple explanation

Failure detection is how a system notices that a node or dependency is unhealthy.

### Common mechanisms

- heartbeats,

- health checks,

- timeouts,

- error rate monitoring,

- latency monitoring,

- lease expiration.

### Example

A load balancer sends:

GET /health/ready

every 5 seconds.

If three consecutive checks fail, it removes the server from rotation.

### Difficulty

Failure detection is imperfect.

A node may be:

- actually dead,

- alive but overloaded,

- alive but network-isolated,

- alive but slow,

- falsely suspected dead.

Distributed systems must handle suspicion carefully.

If you remove a healthy but slow node too aggressively, you may reduce capacity and make overload worse.

# Remote Calls Are Not Local Calls

A major beginner mistake is treating a network call like a function call in the same program.

## 20. Local Function Call

A local function call:

result = calculate_price(order)

usually:

- happens in the same process,

- is fast,

- either returns or raises an exception,

- does not suffer from network packet loss,

- does not have ambiguous timeouts in the same way.

## 21. Remote Call

A remote call:

result = payment_service.charge(order)

may:

- take milliseconds or seconds,

- time out,

- return an error,

- return success but response is lost,

- be retried by infrastructure,

- be duplicated,

- hit a different version of the service,

- depend on service discovery,

- be affected by network partitions.

The crucial difference:

A remote call can fail in ways where you do not know whether the operation happened.

Examples:

| Outcome | What you know |
| --- | --- |
| Success response | Operation probably happened |
| Clear error response | Operation probably did not happen |
| Timeout | Unknown: may or may not have happened |
| Connection reset | Unknown: may or may not have happened |
| Duplicate response | Operation may have happened more than once |

This uncertainty is why idempotency and careful retry design matter.

## 22. Remote Procedure Call, Conceptually

### Simple explanation

A remote procedure call, or RPC, is a way for one program to ask another program on a different machine to execute something.

### Formal term

Remote Procedure Call.

### Example

An order service calls a payment service:

charge_payment(user_id, amount, currency)

The caller may write code that looks like a local function call, but underneath it sends a network request.

### Important caution

RPC frameworks can make remote calls look too much like local calls.

That can hide latency, failure, and partial-failure problems.

Good engineers remember:

This is still a network call.

# Service Discovery

When you have many machines, one service must know where another service is.

## 23. What Is Service Discovery?

### Simple explanation

Service discovery is how components find the network addresses of other components they need to call.

### Formal term

Service discovery.

### Example

The API server needs to call the Payment Service.

It must know:

payment-service.example:8080

or a set of IP addresses:

- 10.0.1.11:8080

- 10.0.1.12:8080

- 10.0.1.13:8080

### Why it matters

In dynamic systems, servers are added, removed, restarted, or moved.

Hardcoding addresses becomes fragile.

## 24. Simple Service Discovery Options

### Option 1: Static configuration

Store addresses in config files.

Example:

payment_service_hosts = 10.0.1.11,10.0.1.12

Advantages:

- simple,

- easy to understand.

Disadvantages:

- manual updates,

- error-prone,

- poor for autoscaling.

### Option 2: DNS

Use domain names:

payment-service.internal

DNS returns one or more IP addresses.

Advantages:

- widely understood,

- simple,

- works with many tools.

Disadvantages:

- DNS caching,

- limited health awareness unless integrated,

- slower to react to changes.

### Option 3: Service registry

A dedicated system tracks healthy service instances.

Services register themselves when they start.

Clients query the registry to find available instances.

Conceptual diagram:

- [Payment Service instances]

- |

- | register/heartbeat

- v

- [Service Registry]

- ^

- | lookup

- |

- [API Server]

Advantages:

- health-aware,

- dynamic,

- works with autoscaling.

Disadvantages:

- registry becomes important infrastructure,

- more operational complexity.

### Option 4: Platform-based discovery

Cloud or orchestration platforms provide built-in discovery.

For example, Kubernetes services and DNS can route to healthy pods.

You do not need to master Kubernetes now.

The architectural idea is:

The platform maintains a mapping from service name to healthy instances.

## 25. Service Discovery Failure Modes

Service discovery can fail or become stale.

Examples:

- registry says a dead instance is healthy,

- DNS cache points to removed servers,

- new server is not registered yet,

- health check lag causes traffic to unhealthy nodes,

- split network causes different services to see different registries.

Design responses:

- client-side retries,

- circuit breakers,

- health checks,

- TTLs,

- graceful degradation,

- monitoring.

# Coordination

Distributed systems often need nodes to agree on something.

## 26. What Is Coordination?

### Simple explanation

Coordination is how multiple nodes make joint decisions or avoid conflicting actions.

### Formal term

Distributed coordination.

### Examples

Nodes may need to agree on:

- which node is the leader,

- which node owns a shard,

- which lock is held,

- what configuration version is current,

- which member is alive,

- what the next ID should be,

- whether a transaction committed.

## 27. Leader Election

### Simple explanation

Leader election is how a group of nodes chooses one node to act as coordinator.

### Formal term

Leader election.

### Example

A database cluster may have:

- Primary node: accepts writes

- Replica nodes: follow primary

If the primary fails, the cluster may elect a new primary.

### Why leader election is useful

A single leader can simplify:

- write ordering,

- coordination,

- consistency,

- failure handling.

### Why leader election is hard

The system must avoid:

- two leaders at once,

- stale leaders,

- split brain,

- frequent unnecessary elections,

- leaders that are unreachable by some nodes.

## 28. Split Brain

### Simple explanation

Split brain happens when a distributed system mistakenly believes there are two active leaders or two accepted truths at the same time.

### Example

- Network partition separates Node A and Node B

- Node A thinks it is primary

- Node B thinks it is primary

- Both accept writes

- Data conflicts

This is dangerous.

### Mitigations

- quorum-based leadership,

- fencing tokens,

- leases,

- majority voting,

- careful failover policies.

You do not need to implement these now, but understand the risk:

Distributed coordination must prevent conflicting authorities.

## 29. Locks in Distributed Systems

### Simple explanation

A distributed lock is a mechanism that allows one node to claim exclusive rights to do something.

### Example

Only one worker should process a particular job.

A lock can prevent multiple workers from doing it simultaneously.

### Why distributed locks are tricky

A lock must handle:

- holder crash,

- network partition,

- lock expiration,

- clock skew,

- stale lock holders,

- contention.

If a lock holder is paused and the lock expires, another node may acquire it.

Then the original node resumes and thinks it still owns the lock.

This can cause double execution.

## 30. Leases

### Simple explanation

A lease is a lock with an expiration time.

The holder must renew it to keep ownership.

### Example

- Worker acquires lease for job_123 for 30 seconds

- Worker renews every 10 seconds

- If worker dies, lease expires

- Another worker can take over

### Fencing tokens

A fencing token is a monotonically increasing number attached to each lease acquisition.

Example:

- Lease 1 token = 17

- Lease 2 token = 18

If an old lease holder tries to write with token 17 after token 18 has been granted, the storage system can reject it.

This helps prevent stale lock holders from causing damage.

Beginner takeaway:

Distributed locks are hard. Prefer designs that avoid locks when possible.

# Replication and Consistency

Many distributed systems replicate data across nodes.

Replication introduces consistency questions.

## 31. What Is Replication?

### Simple explanation

Replication means storing copies of data on multiple nodes.

### Formal term

Replication.

### Why replicate?

- availability,

- durability,

- read scaling,

- geographic proximity,

- fault tolerance.

### Example

- Database Primary has task 123

- Database Replica 1 also has task 123

- Database Replica 2 also has task 123

## 32. What Is Consistency?

### Simple explanation

Consistency describes how copies of data relate to each other and what readers see.

### Formal term

Consistency model.

### Important beginner clarification

Consistency does not only mean “correctness” in everyday language.

In distributed systems, consistency is about visibility and ordering of updates across replicas.

Example:

- Alice updates her profile on Primary

- Bob reads Alice’s profile from Replica

- Does Bob see the new version immediately?

Different systems answer differently.

## 33. Strong Consistency

### Simple explanation

Strong consistency means that once a write is confirmed, subsequent reads see the latest write.

### Example

- User updates task status to done

- System confirms success

- Immediately after, any user reads the task and sees done

### Advantages

- easier reasoning,

- safer for critical data,

- avoids surprising stale reads.

### Disadvantages

- may reduce availability,

- may increase latency,

- may limit scaling,

- harder during network partitions.

### Good uses

- payments,

- account balances,

- inventory reservation,

- password changes,

- permission changes,

- critical order state.

## 34. Eventual Consistency

### Simple explanation

Eventual consistency means that if no new writes occur, replicas will eventually converge to the same value.

Until then, readers may see old data.

### Example

- User updates profile

- Primary confirms success

- Some replicas may still show old profile for a short time

- Later they update and show new profile

### Advantages

- better availability,

- lower latency,

- easier scaling,

- tolerant of network partitions.

### Disadvantages

- stale reads,

- more complex user experience,

- conflict handling may be needed,

- not suitable for all data.

### Good uses

- social likes,

- view counts,

- product catalogs where slight staleness is okay,

- feeds,

- analytics,

- non-critical profile fields.

## 35. Read-Your-Own-Writes Consistency

### Simple explanation

Read-your-own-writes consistency means:

If a user writes something, that same user should see their own write in later reads.

### Example

User updates display name.

User reloads profile.

User should see the new name.

### Why it matters

Even if the system is eventually consistent for other users, it feels broken if a user cannot see their own change.

### How to support it

- read from primary after recent writes,

- use version tokens,

- session affinity to consistent replicas,

- client-side caching of just-written data,

- wait for replica freshness.

## 36. Monotonic Reads

### Simple explanation

Monotonic reads means:

A reader should not see older data after seeing newer data.

### Example

Bad:

- Read 1: version 10

- Read 2: version 8

- Read 3: version 12

The reader saw version 10, then went backward to version 8.

This can be confusing.

Monotonic reads prevent going backward.

## 37. Session Consistency

### Simple explanation

Session consistency means a particular user session sees consistent data according to chosen rules, such as read-your-own-writes and monotonic reads.

### Example

Within Alice’s session:

- she sees her own updates,

- she does not see data go backward,

- other users may still see stale data temporarily.

This is a practical middle ground.

# CAP Theorem, Intuitively

CAP is often misunderstood.

Let us build intuition carefully.

## 38. What CAP Stands For

| Letter | Meaning | Simple explanation |
| --- | --- | --- |
| C | Consistency | All nodes see the same data at the same time, or more precisely, reads see the latest committed writes |
| A | Availability | Every request receives a non-error response, even if some nodes are down |
| P | Partition tolerance | The system continues to operate despite network partitions between nodes |

A network partition means some nodes cannot communicate with other nodes.

## 39. The Intuitive Statement

During a network partition, a distributed system cannot simultaneously guarantee both:

- strong consistency,

- full availability.

It must choose.

Why?

Imagine two nodes, A and B, that can no longer talk.

A client writes new data to A.

Another client reads from B.

If B returns old data, the system is available but not strongly consistent.

If B refuses to answer until it can confirm the latest state from A, the system is consistent but not fully available.

So during a partition:

- Choose consistency → maybe sacrifice availability

- Choose availability → maybe sacrifice consistency

## 40. CAP Does Not Mean “Pick Two Always”

A common oversimplification is:

You can only have two of CAP.

That is too vague.

Better beginner understanding:

Under normal operation, you can often have consistency and availability. Under network partitions, you must trade off consistency and availability.

Partition tolerance is not optional in distributed systems.

Network partitions can happen.

So the real choice is how the system behaves when partitions occur.

## 41. CP and AP Systems, Lightly

Some systems are often described as CP or AP.

### CP-leaning systems

Prefer consistency during partitions.

May reject requests or block writes if they cannot confirm the latest state.

Examples conceptually:

- financial ledgers,

- strongly consistent databases,

- coordination services.

### AP-leaning systems

Prefer availability during partitions.

May return stale data or allow writes that later need reconciliation.

Examples conceptually:

- DNS,

- some NoSQL stores,

- social feeds,

- caching layers.

Do not memorize categories.

Understand the trade-off.

## 42. PACELC, Lightly

PACELC extends CAP:

- If there is a Partition:

- choose Availability or Consistency

- Else:

- choose Latency or Consistency

In plain language:

- During network trouble, choose between availability and consistency.

- During normal operation, choose between low latency and strong consistency.

Example:

A strongly consistent global database may require waiting for distant replicas, increasing latency.

An eventually consistent system may reply faster but with stale data.

Again, do not over-index on acronyms.

The lesson is:

Distributed systems constantly trade latency, consistency, availability, and durability.

# Quorum Reads and Writes, Lightly

Replicated systems often use quorums.

## 43. What Is a Quorum?

### Simple explanation

A quorum is a subset of nodes that must participate in a read or write to make a decision.

### Example

Suppose data is replicated on 3 nodes:

N = 3

A write may require acknowledgment from:

W = 2 nodes

A read may require checking:

R = 2 nodes

If:

R + W > N

then read and write sets overlap.

That overlap helps ensure reads see the latest write.

Example:

- N = 3

- W = 2

- R = 2

- R + W = 4 > 3

At least one node in the read set is also in the write set.

### Why this matters

Quorums are one way to reason about consistency in replicated systems.

You do not need to design a database now.

But the idea is useful:

Requiring agreement from enough replicas can trade availability for consistency.

# Clocks and Ordering

Distributed systems have no perfect global clock.

## 44. Why Clocks Are Unreliable

Each machine has its own clock.

Clocks can drift.

They can be corrected by NTP, causing jumps.

They can be wrong due to hardware or configuration.

So if Node A says:

event happened at 10:00:00.100

and Node B says:

event happened at 10:00:00.090

you cannot automatically trust the order.

## 45. Why Ordering Is Hard

In a single thread, operations happen in sequence.

In distributed systems, multiple nodes may generate events concurrently.

You may need to answer:

- Which update happened first?

- Which write should win?

- Did event A cause event B?

- Are two messages truly concurrent?

Techniques include:

- sequence numbers,

- vector clocks,

- logical clocks,

- leader-based ordering,

- timestamps with caution,

- conflict resolution rules.

Beginner takeaway:

Do not rely on wall-clock time alone to order distributed events.

# Distributed System Smells

A “smell” is a warning sign that a design may have distributed systems problems.

## Smell 1: Assuming the Network Is Reliable

If code has no timeouts, no retries, no error handling, and no idempotency, it assumes reliability.

The network is not reliable.

## Smell 2: Treating Remote Calls Like Local Calls

If a service call is expected to be as fast and safe as a function call, the design ignores latency and partial failure.

## Smell 3: No Idempotency for Retries

If retries can create duplicate side effects, the system is fragile.

## Smell 4: Global Locks Everywhere

If many operations require distributed locks, the system may have poor scalability and high failure risk.

## Smell 5: Distributed Monolith

If services are split into many components but must all be deployed together or fail together, you have the complexity of distributed systems without the benefits.

## Smell 6: Ignoring Clock Skew

If correctness depends on precise timestamps from multiple machines, beware.

## Smell 7: No Observability

If you cannot trace a request across nodes, debugging distributed failures becomes nearly impossible.

## Smell 8: Over-Coordination

If every small operation requires consensus, the system may be slow and brittle.

## Smell 9: Under-Coordination Where Needed

If multiple nodes can act as leaders or write conflicting truth without protection, the system may corrupt state.

## Smell 10: “Use Kafka/Redis/Microservices” Without a Problem Statement

Technology names are not distributed systems understanding.

Always ask:

What problem does this solve?

What failure modes does it introduce?

# Mental Model

A useful distributed systems mental model is:

- Independent nodes

- +

- Unreliable network

- +

- Partial failure

- +

- No perfect clock

- +

- Replicated state

- =

- Need for timeouts, retries, idempotency, consistency choices, coordination, and observability

Another compact model:

- Every remote interaction has three possible outcomes:

- 1. Success

- 2. Failure

- 3. Unknown

Beginners often design for success and failure.

Experienced designers design for unknown.

# Architecture Diagram

Let us compare single-machine and distributed architectures.

## Single-Machine System

- [Client]

- |

- v

- [Server Process]

- |

- v

- [Database]

Communication is mostly local.

Failure is simpler.

Capacity is limited.

## Distributed Application Tier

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

Now multiple app nodes share a database.

Questions appear:

- Where is session state?

- What if one app server fails?

- What if the database is slow?

- Are all app servers seeing the same data?

## Distributed Services

- [Client]

- |

- v

- [API Gateway]

- |

- +--> [User Service]

- +--> [Order Service]

- +--> [Payment Service]

- +--> [Notification Service]

- |

- +--> [Databases]

- +--> [Caches]

- +--> [Message Queue]

Now services communicate over the network.

Questions appear:

- How does Order Service find Payment Service?

- What if Payment Service times out?

- What if Notification Service consumes duplicate events?

- What if one service is old version and another is new version?

- What if a network partition separates services?

## Replicated Data with Partition

- [Client A] → [Node 1]

- |

- | network partition

- v

- [Node 2] ← [Client B]

Node 1 and Node 2 cannot communicate.

Both may still receive client requests.

Now the system must decide:

- allow writes on both and reconcile later?

- block writes on one side?

- serve stale reads?

- refuse service to preserve consistency?

This is the core CAP intuition.

# Step-by-Step Request Flow

Let us trace a request through a distributed system and examine uncertainty.

## Scenario: Create Task

API:

POST /v1/tasks

Architecture:

- [Client]

- |

- v

- [Load Balancer]

- |

- v

- [API Server]

- |

- v

- [Task Service]

- |

- +--> [Database Primary]

- +--> [Cache]

- +--> [Message Queue]

## Step 1: Client Sends Request

Client sends:

- {

- "title": "Study distributed systems"

- }

with an idempotency key:

Idempotency-Key: task_create_987

## Step 2: Load Balancer Routes Request

Load balancer chooses API Server 2.

If API Server 2 is unhealthy, it should choose another server.

## Step 3: API Server Validates Auth

API Server calls Auth Service or validates token.

If Auth Service times out:

- API Server should not assume auth failed forever,

- it should retry if safe,

- or return a clear error,

- and protect downstream load.

## Step 4: API Server Calls Task Service

Task Service receives request.

It checks idempotency key.

If key already exists, return previous result.

If not, continue.

## Step 5: Task Service Writes to Database Primary

Database commit succeeds.

Now the task exists.

## Step 6: Task Service Tries to Invalidate Cache

Cache invalidation may fail.

If it fails:

- some reads may be stale,

- TTL may eventually fix it,

- event-based invalidation may retry.

## Step 7: Task Service Publishes Event

Task Service publishes:

TaskCreated

to a message queue.

If publish fails:

- task exists but downstream systems may not know,

- outbox pattern can help,

- retry/event reconciliation may be needed.

## Step 8: Task Service Responds to API Server

Response may be lost.

API Server times out.

API Server retries with same idempotency key.

Task Service sees key already processed and returns original success.

No duplicate task is created.

## Step 9: API Server Responds to Client

Client sees task created.

If the original response had arrived, no retry occurs.

If not, idempotency saved the system.

## Key Lesson

At several steps, the system faced unknown outcomes:

- Auth timeout,

- cache invalidation failure,

- event publish failure,

- response loss.

Distributed systems design is about handling those unknowns safely.

# Simple Example: Two-Node Key-Value Store

Let us build a tiny distributed system mentally.

Suppose we have two nodes, A and B, storing the same key:

user:42:name

Initially:

- A: "Alice"

- B: "Alice"

Now a client updates the name to “Alice Smith” on A.

- A: "Alice Smith"

- B: "Alice"

If replication is asynchronous, B may lag.

A read from B may return old data.

Possible policies:

- Read only from A:

- strong consistency,

- A is single point of failure.

- Read from A or B:

- higher availability,

- possible stale reads.

- Require both A and B to acknowledge write:

- stronger durability/consistency,

- if B fails, write may fail.

- Read from majority:

- with more nodes, can balance consistency and availability.

This tiny example contains many real distributed database trade-offs.

# Practical Example: Distributed Session Store

Recall Chapter 8: multiple app servers need shared session state.

A distributed session store is a distributed system.

Suppose sessions are stored in a cache cluster with replicas.

Architecture:

- [App Server 1] --\

- [App Server 2] ---+--> [Session Store]

- [App Server 3] --/          |

- +--> [Replica]

Questions:

- If a session is written to one node, can another app server read it immediately?

- What if the session store node fails?

- What if replication lags?

- What if a user logs out but a stale replica still has the session?

- What if the session store is partitioned?

Possible choices:

- strong consistency for login/logout,

- short TTL for sessions,

- versioned session records,

- revocation list,

- fallback to re-authentication.

This shows that even a “simple” session store has distributed systems trade-offs.

# Practical Example: Global User Profile Service

Suppose users are served from multiple regions.

A user in Europe updates their profile.

A user in Asia reads it shortly after.

Options:

- Single global primary:

- simpler consistency,

- higher latency for distant reads/writes,

- region failure affects everyone.

- Regional replicas:

- lower latency,

- replication lag,

- stale reads possible,

- conflict resolution needed if concurrent writes.

- Strongly consistent global database:

- safer,

- potentially higher latency,

- complex operations.

- Eventual consistency with user-specific routing:

- route a user’s reads/writes to their home region,

- replicate to other regions,

- tolerate temporary staleness elsewhere.

There is no universally correct answer.

Requirements decide.

# Scaling Example

Distributed systems often scale by adding nodes.

But scaling changes the problems.

## Scale 1: One Node

[Node]

Simple.

Single point of failure.

Limited capacity.

## Scale 2: Two Nodes

[Node A] <--> [Node B]

Now questions appear:

- Who is primary?

- How do they detect failure?

- What if network between them fails?

- Do both accept writes?

- How is data replicated?

## Scale 3: Cluster of Many Nodes

[Node 1] [Node 2] [Node 3] [Node 4] [Node 5]

Now you may need:

- service discovery,

- leader election,

- partitioning,

- replication,

- quorums,

- failure detectors,

- monitoring,

- operational tooling.

Scaling adds capacity, but also adds distributed systems complexity.

## Important Scaling Insight

Adding nodes does not automatically make a system scalable.

The data model, consistency requirements, and coordination strategy must support distribution.

Example:

If all nodes must lock a single global row for every request, adding nodes may increase contention.

# Failure Scenario

Let us examine common distributed failures.

## Failure 1: Network Partition

Architecture:

[Node Group A]   X   [Node Group B]

Group A cannot talk to Group B.

Possible behaviors:

- Group A continues, Group B blocks writes:

- availability for A, consistency risk for B.

- Both groups block writes:

- consistency preserved, availability reduced.

- Both groups accept writes and reconcile later:

- high availability, conflict resolution required.

The right choice depends on data criticality.

## Failure 2: Slow Dependency

A service is not down, but it is slow.

Example:

Payment Service latency rises from 100 ms to 5 s

Effects:

- API threads wait longer,

- connection pools fill,

- timeouts increase,

- retries may amplify load,

- user experience degrades.

Mitigations:

- timeouts,

- circuit breakers,

- load shedding,

- fallbacks,

- rate limiting,

- separate thread/connection pools.

We will study these deeply in reliability chapters, but the distributed intuition is:

Slow is often more dangerous than dead.

A dead server can be removed.

A slow server can hold resources while pretending to work.

## Failure 3: Duplicate Request

Client retries after timeout.

Server may process twice.

Mitigation:

- idempotency keys,

- unique constraints,

- state machines,

- deduplication stores.

## Failure 4: Stale Service Discovery

A service registry still lists an old instance.

Client calls dead node.

Mitigation:

- health checks,

- short TTLs,

- client retries to another instance,

- circuit breaking,

- registry failover.

## Failure 5: Clock Skew

Two nodes assign timestamps.

Due to clock drift, order appears wrong.

Mitigation:

- use logical clocks or sequence numbers,

- leader-based ordering,

- version vectors,

- avoid relying solely on wall-clock time.

## Failure 6: Split Brain

Two nodes think they are primary.

Both accept writes.

Mitigation:

- quorum-based leadership,

- fencing tokens,

- majority requirements,

- manual intervention policies,

- careful failover design.

## Failure 7: Retry Storm

A dependency fails.

Many clients retry simultaneously.

Load multiplies.

Mitigation:

- exponential backoff,

- jitter,

- retry budgets,

- circuit breakers,

- load shedding.

## Failure 8: Partial Write

A system writes to database and cache.

Database succeeds, cache fails.

Now copies disagree.

Mitigation:

- TTL safety net,

- event-based invalidation,

- reconciliation jobs,

- outbox pattern,

- avoid unnecessary copies.

# Trade-Offs

Distributed systems are a collection of trade-offs.

Let us make them explicit.

## Trade-Off 1: Consistency vs Availability

Strong consistency:

- safer,

- easier reasoning,

- may reject requests during partitions,

- may increase latency.

High availability:

- serves more requests,

- may return stale data,

- may require conflict resolution.

Ask:

What is worse: showing old data or refusing service?

For payments, refusing or carefully blocking may be better.

For social likes, showing stale data may be fine.

## Trade-Off 2: Latency vs Consistency

A strongly consistent global system may need to wait for distant replicas.

That increases latency.

An eventually consistent local replica can respond faster but may be stale.

Ask:

Can users tolerate slightly old data for faster response?

## Trade-Off 3: Simplicity vs Scale

A single primary database is simpler.

A sharded, replicated, multi-region system is more scalable but much more complex.

Do not distribute prematurely.

But do not ignore future scale if requirements make it likely.

## Trade-Off 4: Coordination vs Autonomy

More coordination:

- safer agreement,

- less conflict,

- slower,

- more failure dependencies.

Less coordination:

- faster,

- more autonomous,

- higher risk of inconsistency.

Example:

Leader-based writes are easier to reason about but create a leader dependency.

Multi-primary writes are more available but require conflict resolution.

## Trade-Off 5: Synchronous Replication vs Asynchronous Replication

Synchronous replication:

- stronger durability/consistency,

- higher write latency,

- replica failures may block writes.

Asynchronous replication:

- lower write latency,

- better availability,

- possible data loss/lag.

## Trade-Off 6: Retries vs Fail Fast

Retries:

- can recover from transient failures,

- can amplify load.

Fail fast:

- protects system,

- gives clear errors,

- may reduce successful completions.

Good systems combine:

- limited retries,

- backoff,

- circuit breakers,

- clear failure responses.

## Trade-Off 7: Idempotency Cost vs Safety

Making operations idempotent may require:

- extra storage,

- unique constraints,

- status checks,

- complexity.

But without idempotency, retries can cause duplicate side effects.

For important operations, the cost is usually worth it.

# Common Beginner Mistakes

## Mistake 1: Thinking Distributed Means Automatically Better

Distributed systems can improve scale and availability, but they add complexity.

They are not free.

## Mistake 2: Ignoring Partial Failure

Beginners imagine:

Server is up or down

Real systems have:

up, down, slow, unreachable by some nodes, stale, overloaded, misconfigured

## Mistake 3: No Timeouts

No timeout means a request can hang and consume resources.

## Mistake 4: Blind Retries

Retrying without backoff, jitter, or idempotency can make failures worse.

## Mistake 5: Assuming Response Loss Means Failure

A timeout does not prove the operation failed.

It means the outcome is unknown.

## Mistake 6: Using Wall-Clock Time as Truth

Clocks drift.

Use sequence numbers or leader ordering when correctness depends on order.

## Mistake 7: Overusing Distributed Locks

Locks become bottlenecks and failure sources.

Prefer designs that reduce contention.

## Mistake 8: Creating a Distributed Monolith

If every service must be deployed together and failure in one stops all, distribution gave you complexity without benefit.

## Mistake 9: Ignoring Observability

Distributed systems are hard to debug without request IDs, logs, metrics, and traces.

## Mistake 10: Copying Big Tech Architectures

Large companies solve problems at massive scale with large teams.

Your system may not need multi-region active-active consistency.

Understand the problem first.

# Deep Dive

Now we go deeper into a few essential distributed concepts.

## Deep Dive 1: The Three-State Outcome Model

For any remote operation, think in three outcomes:

- 1. Success

- 2. Failure

- 3. Unknown

Examples:

| Event | Interpretation |
| --- | --- |
| 200 OK | Success |
| 400 Bad Request | Failure, do not retry |
| 500 Internal Server Error | Maybe failure, maybe retry depending |
| Timeout | Unknown |
| Connection reset | Unknown |
| Duplicate response | Possibly success happened more than once |

Beginners often design binary success/failure.

Distributed engineers design for unknown.

## Deep Dive 2: Timeout Budgets

Suppose total user-facing latency target is 300 ms.

You can allocate a budget:

- Client to edge: 30 ms

- Edge to API: 20 ms

- API processing: 30 ms

- Auth call: 30 ms

- Task service call: 80 ms

- Database call: 80 ms

- Response serialization: 20 ms

- Buffer: 30 ms

If one component consumes too much budget, the end-to-end target fails.

Timeout budgets help prevent:

- nested timeouts that are too long,

- uncontrolled latency,

- retry amplification.

## Deep Dive 3: Deadline Propagation in Practice

A request carries a deadline:

Deadline = start_time + 300 ms

Each service checks remaining time before doing expensive work.

If remaining time is too small, it may:

- fail fast,

- skip non-critical work,

- use cached data,

- return partial result,

- defer to async processing.

This is how large systems protect tail latency.

## Deep Dive 4: Idempotency Keys Across Services

An idempotency key should be:

- unique per logical operation,

- generated by client or upstream service,

- stored with request hash,

- scoped to user/tenant/API,

- expired after some time.

Example:

Idempotency-Key: usr_42_task_create_2026_10_05_001

Server stores:

key → response

Retry returns stored response.

If same key arrives with different body, return conflict.

## Deep Dive 5: Circuit Breaker Intuition

A circuit breaker stops calling a failing dependency for a while.

States:

- Closed:

- normal calls

- Open:

- dependency failing, fail fast

- Half-open:

- test with limited traffic

You will study circuit breakers deeply in reliability chapters, but distributed intuition is:

If a dependency is slow or failing, repeatedly calling it can make the whole system worse.

## Deep Dive 6: Bulkhead Intuition

A bulkhead isolates resources so one failure does not consume everything.

Example:

Payment calls get separate thread pool from analytics calls

If analytics is slow, payments can continue.

Again, deeper treatment later.

## Deep Dive 7: Eventual Consistency and Convergence

Eventual consistency does not mean “never consistent.”

It means:

If updates stop, replicas will eventually converge.

Convergence can happen through:

- replication,

- anti-entropy repairs,

- version vectors,

- last-writer-wins,

- CRDTs,

- application reconciliation.

Beginners should not promise eventual consistency for data where temporary divergence harms users.

## Deep Dive 8: Conflict Resolution

If two nodes accept writes concurrently, conflicts appear.

Common strategies:

- last-writer-wins using timestamps,

- version vectors,

- application-specific merge,

- CRDTs,

- manual resolution,

- prevent concurrent writes with leader/quorum.

Example:

Two users edit the same document offline.

When they reconnect, the system must merge or choose.

Conflict resolution is a data modeling and product design problem, not just a database problem.

## Deep Dive 9: Two-Phase Commit, Lightly

Two-phase commit, or 2PC, is a protocol for making distributed transactions atomic.

Simplified:

- Prepare phase:

- Coordinator asks participants: can you commit?

- Commit phase:

- If all say yes, coordinator tells all to commit.

- If any says no, coordinator tells all to abort.

Advantages:

- strong atomicity across nodes.

Disadvantages:

- coordinator can become bottleneck,

- blocking during failures,

- complexity,

- latency.

Beginner takeaway:

Distributed transactions are possible but expensive. Prefer designs that avoid them when possible.

## Deep Dive 10: Sagas, Lightly

A saga breaks a multi-step workflow into local transactions with compensating actions.

Example:

- Reserve inventory

- Charge payment

- Ship order

If payment fails:

Release inventory

Sagas are useful in microservices and distributed workflows.

You will see them again in service architecture chapters.

For now, understand:

When you cannot use one database transaction, you may need explicit compensation logic.

# Active Learning Checks

Pause and think before reading answers.

## Think About It

Question:

Why is a timeout different from an error response?

Answer direction:

An error response usually tells you the operation failed.

A timeout means you do not know whether the operation failed, succeeded but response was lost, or is still running.

The outcome is unknown.

## Predict

Question:

A service calls a database. The database commits the write. The response is lost. The service retries.

If the operation is not idempotent, what may happen?

Answer direction:

The retry may create a duplicate record or duplicate side effect.

## Find the Failure

Question:

Two app servers can both reach the database primary.

One app server cannot reach the cache cluster.

What kind of failure is this?

Answer direction:

Partial failure.

The system is not fully down, but one dependency path is broken for one node.

## Find the Bottleneck

Question:

A distributed system has:

- low CPU,

- low memory,

- high latency,

- many timeouts to a downstream service,

- downstream service error rate high.

Where is the likely bottleneck?

Answer direction:

The downstream service or network path to it.

Adding more upstream app servers may worsen the problem by increasing retries and load.

## Compare

Question:

Which is better for a payment service during a network partition?

Option A:

Continue accepting payments from both sides and reconcile later

Option B:

Block payments unless consensus can be reached

Answer direction:

For payments, Option B is often safer because duplicate or conflicting charges are harmful.

Option A may be acceptable for non-critical data like social likes.

The answer depends on requirements.

## Design This

Question:

You have three nodes storing a user’s session.

The user logs out on Node 1.

Node 2 and Node 3 may not know yet.

What problem can occur?

Answer direction:

A request routed to Node 2 or Node 3 may still see the old session and treat the user as logged in.

This is a consistency and revocation problem.

Mitigations:

- strong consistency for logout,

- versioned sessions,

- revocation list,

- short TTL,

- route session reads to authoritative node.

# Architecture Exercise

## Weak Design

A beginner designs a distributed order system:

- [API Server]

- |

- v

- [Order Service]

- |

- +--> [Payment Service]

- +--> [Inventory Service]

- +--> [Notification Service]

Rules:

- no timeouts,

- no retries,

- no idempotency,

- no circuit breakers,

- no request IDs,

- synchronous calls to all services,

- if Notification Service fails, order fails,

- if Payment Service is slow, API server waits indefinitely.

## Your Task

Identify the distributed systems problems.

Ask:

- What happens if Payment Service times out?

- What happens if API retries after timeout?

- What happens if Notification Service is down?

- What happens if one service becomes slow?

- How do you debug a failed order?

- What happens during a network partition?

## Hint 1 — Requirements Hint

Clarify:

- Which operations must succeed together?

- Which side effects can happen later?

- What is acceptable latency?

- What is unacceptable duplication?

## Hint 2 — Architecture Hint

Separate critical synchronous work from asynchronous side effects.

Payment and inventory may need immediate coordination.

Notification and analytics can be asynchronous.

## Hint 3 — Reliability Hint

Add:

- timeouts,

- retries with backoff/jitter,

- idempotency keys,

- circuit breakers,

- dead-letter queues,

- request IDs,

- monitoring.

## Hint 4 — Consistency Hint

Avoid pretending all services can update in one perfect transaction.

Use sagas, outbox events, status states, and reconciliation.

## Improved Design Direction

- [Client]

- |

- v

- [API Gateway]

- |

- v

- [Order Service]

- |

- +--> [Payment Service]  (sync, timeout, idempotent)

- +--> [Inventory Service] (sync or reserve via saga)

- +--> [Message Queue]

- |

- +--> [Notification Worker]

- +--> [Analytics Worker]

Order state machine:

- created

- reserved_inventory

- payment_pending

- paid

- fulfillment_pending

- completed

- failed

- cancelled

Add:

- idempotency key for order creation,

- payment idempotency,

- timeouts,

- circuit breakers,

- outbox events,

- request IDs,

- alerts.

This is more robust, though still not complete.

# Design Exercise: Distributed Counter

Design a simple counter service that supports:

- increment(counter_id)

- get_count(counter_id)

Requirements:

- high read traffic,

- high write traffic,

- occasional lost messages are acceptable for analytics,

- exact count is nice but not legally critical,

- system uses multiple nodes.

Explore consistency trade-offs.

## Step 1: Clarify Requirements

Questions:

- Does count need to be exact at all times?

- Can reads be stale?

- Can increments be duplicated?

- Can increments be lost?

- What is acceptable latency?

- How many nodes?

- Is there a leader?

Assume:

- eventual accuracy is acceptable,

- duplicates are harmful but not catastrophic,

- high throughput matters,

- stale reads are okay for a few seconds.

## Step 2: Naive Single-Node Design

[Client] → [Counter Node]

Simple.

But single point of failure and capacity limit.

## Step 3: Replicated Leader Design

- [Client]

- |

- v

- [Load Balancer]

- |

- +--> [Leader Counter Node]

- +--> [Follower Counter Node 1]

- +--> [Follower Counter Node 2]

Writes go to leader.

Reads can go to leader or followers.

Leader replicates increments to followers.

Advantages:

- simpler ordering,

- easier exactness,

- read scaling via followers.

Disadvantages:

- leader bottleneck,

- leader failure requires election,

- follower reads may be stale.

## Step 4: Partitioned Counter Design

For very high write throughput, shard counter updates.

Example:

- counter:page_views:article_123:bucket_0

- counter:page_views:article_123:bucket_1

- ...

- counter:page_views:article_123:bucket_9

Increment chooses a bucket.

Read sums buckets.

Advantages:

- spreads write load,

- avoids one hot key.

Disadvantages:

- reads more expensive,

- duplicates still matter,

- eventual consistency.

## Step 5: Idempotency

If duplicate increments are harmful, include event IDs:

- {

- "event_id": "evt_123",

- "counter_id": "article_123",

- "delta": 1

- }

Consumers store processed event IDs or use deduplication windows.

If exactness is not critical, duplicates may be tolerated.

## Step 6: Failure Cases

| Failure | Effect | Mitigation |
| --- | --- | --- |
| Leader dies | Writes pause | elect new leader |
| Follower lag | stale reads | read leader for critical views, or accept staleness |
| Duplicate message | count too high | idempotency/deduplication |
| Lost message | count too low | at-least-once delivery, reconciliation |
| Hot counter | one node overloaded | bucketing/sharding |
| Network partition | replicas diverge | choose CP or AP policy |

## Hint System

If you want to try before reading further:

### Hint 1 — Requirements Hint

Ask whether exact count is required.

### Hint 2 — Architecture Hint

Use leader for ordering or buckets for throughput.

### Hint 3 — Scaling Hint

Hot counters need partitioning/bucketing.

### Hint 4 — Reliability Hint

Duplicates and losses must be explicitly handled.

## Final Solution Direction

A reasonable design for high-throughput non-critical counter:

- Clients

- |

- v

- Ingestion Layer

- |

- v

- Message Queue / Event Log

- |

- +--> Counter Workers by bucket

- |

- v

- Distributed Cache / DB

Reads:

- GET /counters/article_123

- |

- v

- API sums bucket counts from cache

Properties:

- eventual consistency,

- high write throughput,

- hot-key mitigation via buckets,

- idempotent or deduplicated events if needed,

- monitoring for drift and lag.

If exact count is required, use a strongly consistent leader or transactional store, accepting lower scale and higher complexity.

# Practice Questions

Try answering without rereading.

## Conceptual Questions

- What is a distributed system?

- What is a node?

- What is a cluster?

- What is a network partition?

- What is partial failure?

- Why are remote calls different from local calls?

- What is latency?

- What is bandwidth?

- What is a timeout?

- What is deadline propagation?

- What is a retry storm?

- What is exponential backoff?

- What is jitter?

- What is idempotency?

- What is service discovery?

- What is leader election?

- What is split brain?

- What is a distributed lock?

- What is a lease?

- What is fencing token?

- What is consistency?

- What is strong consistency?

- What is eventual consistency?

- What is read-your-own-writes?

- What is monotonic reads?

- What does CAP stand for?

- What is PACELC, lightly?

- What is a quorum?

- Why are clocks unreliable?

- What is a distributed monolith?

## Scenario Questions

### Question 1

A service times out calling a database.

Can you conclude the write failed?

Answer direction:

No. The outcome is unknown. The write may have succeeded but response was lost.

### Question 2

A system has many nodes. One node can reach the database, another cannot.

What is this?

Answer direction:

Partial failure or network partition affecting one node.

### Question 3

A dependency is slow, not down. Why is this dangerous?

Answer direction:

It can hold threads, connections, and memory, causing resource exhaustion and cascading delays.

### Question 4

Clients retry a non-idempotent POST after timeout.

What risk appears?

Answer direction:

Duplicate side effects, such as double payment or duplicate order.

### Question 5

During a network partition, a system chooses to keep serving stale reads.

Is it prioritizing consistency or availability?

Answer direction:

Availability, at the cost of strong consistency.

## Design Questions

### Question 1

Why might global ordering reduce throughput?

Answer direction:

Global ordering often prevents parallel processing because all messages must follow one sequence.

### Question 2

How can you preserve ordering while scaling?

Answer direction:

Partition by entity key, such as user_id or order_id, so messages for the same entity are ordered but different entities can be processed in parallel.

### Question 3

Why should you avoid distributed locks unless necessary?

Answer direction:

They create bottlenecks, failure modes, contention, and complexity. Prefer designs with ownership, idempotency, queues, or single-writer patterns.

# Interview Questions

These are common beginner-to-intermediate system design interview questions.

## Question 1

Interviewer: What makes a system distributed?

Good answer direction:

A system is distributed when multiple independent machines communicate over a network to provide a service. They do not share memory or a perfect clock, and they can fail partially.

## Question 2

Interviewer: What is partial failure?

Good answer direction:

Partial failure means some components are healthy while others are slow, unreachable, or broken. Unlike single-machine failure, the system may continue running with degraded or inconsistent behavior.

## Question 3

Interviewer: Why are timeouts important?

Good answer direction:

Timeouts prevent requests from hanging indefinitely and consuming resources. They also help define latency budgets and allow the system to retry, fail fast, or degrade gracefully.

## Question 4

Interviewer: What is the danger of retrying a timed-out request?

Good answer direction:

A timeout means the outcome is unknown. The operation may have succeeded. Retrying a non-idempotent operation can create duplicate side effects, such as double payments.

## Question 5

Interviewer: Explain CAP theorem simply.

Good answer direction:

During a network partition, a distributed system cannot simultaneously provide strong consistency and full availability. It must choose whether to block some requests to preserve consistency or serve possibly stale data to remain available.

## Question 6

Interviewer: What is eventual consistency?

Good answer direction:

Eventual consistency means replicas may temporarily diverge but will converge if no new writes occur. It improves availability and scale but allows stale reads.

## Question 7

Interviewer: When is eventual consistency acceptable?

Good answer direction:

When users can tolerate slightly stale data and the benefits of availability/latency/scale outweigh correctness risks. Examples: likes, view counts, feeds, non-critical catalog data.

## Question 8

Interviewer: When is strong consistency necessary?

Good answer direction:

When stale or conflicting data can cause harm, such as payments, account balances, inventory reservation, permission changes, or legal records.

## Question 9

Interviewer: What is service discovery?

Good answer direction:

Service discovery is how components find healthy network addresses of other components. It can use static config, DNS, registries, or platform-provided mechanisms. It is important because distributed systems have dynamic nodes.

## Question 10

Interviewer: Why are distributed locks difficult?

Good answer direction:

They must handle holder crashes, network partitions, expiration, clock skew, and stale holders. Poorly designed locks can become bottlenecks or allow multiple holders to act simultaneously.

## Question 11

Interviewer: What is a distributed monolith?

Good answer direction:

A system split into multiple services that still must be deployed or fail together. It has the complexity of distributed systems without the benefits of independent scalability or deployment.

## Question 12

Interviewer: How do you design for unknown outcomes in distributed systems?

Good answer direction:

Use idempotency, status tracking, retries with backoff, timeouts, reconciliation, observability, and clear state machines. Assume messages can be delayed, lost, or duplicated.

# Self-Check

Ask yourself honestly:

- Can I explain what makes a system distributed?

- Can I explain partial failure with an example?

- Can I explain why a timeout is different from a failure response?

- Can I explain why retries need idempotency?

- Can I describe service discovery?

- Can I explain leader election at a high level?

- Can I compare strong and eventual consistency?

- Can I explain CAP intuitively without memorizing slogans?

- Can I explain why distributed locks are difficult?

- Can I identify a distributed monolith?

- Can I reason about success, failure, and unknown outcomes?

- Can I choose between consistency and availability for a given use case?

If you can answer most of these, you have the foundation needed for reliability and fault tolerance.

If not, review:

- partial failure,

- timeouts and retries,

- idempotency,

- consistency models,

- and CAP intuition.

# DSA/Backend/Coding Connection

Distributed systems connect to many programming and algorithmic ideas.

| Programming Concept | Distributed Systems Connection |
| --- | --- |
| Function call | Remote call, but with latency and unknown outcomes |
| Exception handling | Failure handling, timeouts, retries |
| Hash map | Distributed hash tables, key-value stores |
| Queue | Message brokers, work distribution |
| Lock/mutex | Distributed locks, contention |
| State machine | Order workflows, saga states |
| Graph | Service dependencies, network topology |
| Trees/indexes | Distributed databases, partitioning |
| Consistent hashing | Load balancing, sharding, cache distribution |
| Vector clocks/logical clocks | Ordering concurrent events |
| Producer-consumer | Queues and event-driven systems |
| Memoization/caching | Distributed caches, stale data trade-offs |

For example, a local lock protects shared memory in one process.

A distributed lock attempts to protect shared state across machines, but now the lock service itself can fail, network messages can delay, and clock skew can cause surprises.

A local queue passes objects between threads.

A distributed message queue passes serialized messages across machines with retries, duplicates, ordering partitions, and dead-letter handling.

System design often takes familiar programming concepts and asks:

What happens when this crosses an unreliable network?

That question changes everything.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what a distributed system is,
- what a node is,
- what a cluster is,
- what a network partition is,
- why distributed systems are harder than single-machine systems,
- what partial failure means,
- why “the server is up” is not enough,
- what latency is and why it matters,
- what timeouts are and how to choose them,
- why retries can help or hurt,
- why idempotency is essential in distributed systems,

## Key Takeaways (recorded)

- This chapter introduced the fundamentals of distributed systems.
- A distributed system is many independent machines cooperating over unreliable networks to appear as one system.
- The core challenges are:
- latency,
- packet loss,
- reordering,
- duplication,
- timeouts,
- partial failure,
- no shared memory,

