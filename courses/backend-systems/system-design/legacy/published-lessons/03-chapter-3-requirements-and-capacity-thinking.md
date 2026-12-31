---
lesson_id: SYSTEM-DESIGN-CH01-L03
title: "Chapter 3 — Requirements and Capacity Thinking"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 61
order: 3
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-3-requirements-and-capacity-thinking"
---

**Summary.** Imagine a product manager says: “Build us a task management app.” That sentence is not enough.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should be able to:
- distinguish between functional and non-functional requirements,
- identify users and actors in a system,
- estimate traffic from user counts,
- calculate requests per second,
- estimate storage requirements,
- estimate bandwidth requirements,
- understand read-heavy and write-heavy systems,
- understand latency, throughput, scalability, availability, and reliability,
- use peak traffic factors,
- avoid common estimation mistakes,
- make reasonable assumptions and state them clearly,

---

# Chapter 3 — Requirements and Capacity Thinking

In Chapter 2, you learned how a request travels from a client to a server and back.

You now understand a basic path like this:

```text
User
  ↓
Client
  ↓
DNS / Network
  ↓
Server
  ↓
Database
  ↓
Response

```

That gives you the mechanical picture.

But real system design does not begin with mechanics.

It begins with questions:

What are we building?

Who will use it?

How many users?

How much traffic?

How much data?

How fast must it be?

How reliable must it be?

What happens when things fail?

This chapter teaches you how to translate vague product ideas into concrete engineering constraints.

This skill is called requirements thinking and capacity thinking.

It is one of the most important skills in system design.

## Why This Matters

Imagine a product manager says:

“Build us a task management app.”

That sentence is not enough.

You need to know:

- Will 10 people use it or 10 million?

- Will users create 1 task per day or 100?

- Do we need real-time collaboration?

- Must tasks be searchable?

- How quickly must the app respond?

- Can the system be down for one hour per month?

- Do we need mobile apps?

- Are tasks private or shared?

- Do we need file attachments?

- Must we keep data for 7 years?

- Is this internal or public?

- What countries will users be in?

The answers change the design dramatically.

A system for 10 users can be simple.

A system for 10 million users needs careful planning.

A system with strict reliability needs redundancy.

A system with heavy reads may need caching.

A system with heavy writes may need partitioning or queues.

A system with large files may need object storage.

A system with global users may need multi-region deployment.

Without requirements and capacity thinking, architecture is guesswork.

## Prerequisites

You should understand from earlier chapters:

- what a client is,

- what a server is,

- what a request and response are,

- what a database is,

- what a basic backend architecture looks like,

- how a request travels over the web.

No advanced mathematics is required.

We will use simple multiplication and division.

The important skill is not calculation speed.

The important skill is choosing reasonable assumptions.

# Start With a Real-World Problem

Suppose you are asked to design a system called TaskTracker.

The basic idea is:

Users can create tasks, view tasks, update tasks, and delete tasks.

A beginner may immediately think:

“I will use a server and a database.”

That is not wrong, but it is too vague.

Now consider two different versions of TaskTracker.

## Version A: Small Internal Tool

Used by:

- one company,

- 200 employees,

- mostly during work hours,

- low traffic,

- data is not public,

- occasional downtime is acceptable.

A simple architecture may be enough:

- [Browser]

- |

- v

- [One Server]

- |

- v

- [One Database]

This is cheap, simple, and easy to maintain.

## Version B: Global Public Product

Used by:

- 10 million registered users,

- 1 million daily active users,

- users across many countries,

- mobile and web clients,

- high expectations for speed,

- downtime is very costly,

- tasks may include attachments,

- data must be durable and secure.

Now the same simple architecture may fail:

- one server may not handle traffic,

- one database may become a bottleneck,

- users far away may experience high latency,

- a single failure may make the product unavailable,

- storage may grow quickly,

- bandwidth may become expensive,

- security and privacy requirements become more serious.

The product description is the same:

A task management app.

But the system design is very different.

This is why requirements matter.

# Intuition

Requirements are constraints.

They tell you what the system must satisfy.

Capacity thinking is the process of converting vague statements into numbers.

For example:

Vague:

“The system should be fast.”

Better:

“95% of task-list requests should complete within 300 milliseconds.”

Vague:

“We expect many users.”

Better:

“We expect 100,000 daily active users, each making about 20 requests per day.”

Vague:

“We need to store a lot of data.”

Better:

“We expect 100,000 new tasks per day, each about 1 KB, so about 100 MB of new task data per day.”

You do not need perfect numbers.

You need reasonable numbers.

System design interviews and real engineering discussions reward clear assumptions more than false precision.

# Core Concept

We will build this chapter around a simple sequence:

```text
Purpose
  ↓
Users
  ↓
Functional Requirements
  ↓
Non-Functional Requirements
  ↓
Traffic Estimation
  ↓
Storage Estimation
  ↓
Bandwidth Estimation
  ↓
Bottlenecks
  ↓
Architectural Implications

```

Let us go step by step.

## 1. Functional Requirements

### Simple explanation

Functional requirements describe what the system must do.

### Formal term

Functional requirement.

### Example

For TaskTracker:

- Users can register.

- Users can log in.

- Users can create tasks.

- Users can view their tasks.

- Users can update tasks.

- Users can delete tasks.

- Users can mark tasks as done.

- Users can assign tasks to teammates.

### Practical use

Functional requirements define the features of the system.

They answer:

What operations must the system support?

In system design, functional requirements influence:

- APIs,

- data models,

- services,

- permissions,

- workflows,

- background jobs,

- integrations.

But functional requirements alone are not enough.

You also need to know how well the system must perform these functions.

## 2. Non-Functional Requirements

### Simple explanation

Non-functional requirements describe how the system should behave while doing its job.

### Formal term

Non-functional requirement, often abbreviated as NFR.

### Example

For TaskTracker:

- The system should support 100,000 daily active users.

- Task creation should usually complete within 300 milliseconds.

- The system should be available 99.9% of the time.

- Committed tasks must not be lost during ordinary server failures.

- Users must only see their own tasks unless shared.

- The system should handle peak traffic 5 times higher than average.

- Data should be encrypted in transit.

### Practical use

Non-functional requirements often drive the real architecture.

Features can often be added later.

But changing a system from:

- low traffic to high traffic,

- single region to multi-region,

- weak consistency to strong consistency,

- best-effort storage to durable storage,

can be much harder.

This is why interviews focus heavily on non-functional requirements.

## 3. Users and Actors

Before estimating traffic, identify who uses the system.

### Types of users

For TaskTracker, possible users include:

- regular users,

- team admins,

- guests,

- mobile app users,

- web browser users,

- internal support staff,

- automated integrations,

- analytics systems.

### Actors are not always humans

An actor is anything that interacts with the system.

Examples:

- a human using a browser,

- a mobile app,

- a cron job,

- another service,

- an admin dashboard,

- a webhook from a third-party system.

### Why this matters

Different actors create different traffic patterns.

For example:

- Humans may make bursts of requests.

- Mobile apps may make periodic sync requests.

- Automated systems may make steady high-volume requests.

- Admin tools may make rare but powerful operations.

So when you ask:

Who uses the system?

you are also asking:

What kind of load will the system see?

## 4. Scale: Registered Users, Active Users, Concurrent Users

Beginners often confuse different kinds of user counts.

Let us define them clearly.

### Registered users

Total number of accounts created.

Example:

`1,000,000 registered users`

This does not mean all of them are using the system right now.

### Daily active users, DAU

Number of distinct users who use the system at least once per day.

Example:

`100,000 DAU`

This is usually more useful than registered users.

### Monthly active users, MAU

Number of distinct users who use the system at least once per month.

Example:

`500,000 MAU`

### Concurrent users

Number of users actively using the system at the same moment.

Example:

`5,000 concurrent users`

This is harder to estimate directly, but it matters for connections, sessions, and real-time systems.

### Important lesson

Do not design only from registered users.

A system with 10 million registered users may only have 100,000 daily active users.

Or it may have 5 million daily active users.

The difference is enormous.

## 5. Requests Per User Per Day

Traffic is not determined only by user count.

You also need to know how much each user does.

Example:

- 100,000 daily active users

- Each user makes 20 requests per day

Total daily requests:

`100,000 × 20 = 2,000,000 requests/day`

This is a basic capacity calculation.

The number of requests per user per day depends on the product.

A social media app may have very high request counts.

A tax filing app may have very low request counts.

A chat app may have many small requests or persistent connections.

A video streaming app may have relatively few API requests but huge bandwidth usage.

So you must ask:

What does a typical user do in the system?

## 6. Average Requests Per Second

Once you know daily requests, convert to requests per second.

There are:

- 24 hours/day

- 60 minutes/hour

- 60 seconds/minute

So:

`24 × 60 × 60 = 86,400 seconds/day`

If the system receives:

`2,000,000 requests/day`

Then average requests per second is:

`2,000,000 / 86,400 ≈ 23.1 requests/second`

This is called average RPS, where RPS means requests per second.

### Important warning

Average RPS is often misleading.

Traffic is not evenly spread across the day.

People use systems more during certain hours.

For a work tool, traffic may spike during office hours.

For a entertainment app, traffic may spike in the evening.

For a global product, spikes may happen in different regions at different times.

Therefore, we also estimate peak traffic.

## 7. Peak Traffic and Peak Factor

### Simple explanation

Peak traffic is the highest expected load during busy periods.

### Formal term

Peak load, peak QPS/RPS.

A common beginner method is to use a peak factor.

For example:

`Peak RPS = Average RPS × Peak Factor`

Possible peak factors:

| System Type | Reasonable Peak Factor |
| --- | --- |
| Global consumer app | 2x to 5x |
| Work-hour business app | 3x to 10x |
| Flash sale / event system | 10x or more |
| Internal low-traffic tool | 2x to 3x |

This is not a universal law.

It is an assumption.

You should state it.

Example:

“I assume peak traffic is 5 times average traffic.”

For TaskTracker:

- Average RPS ≈ 23

- Peak factor = 5

- Peak RPS ≈ 115

So the system should be designed to handle around 100–120 requests per second at peak, at least initially.

Again, these numbers are not magical.

They are reasoning tools.

## 8. Read Traffic vs Write Traffic

Not all requests are equal.

Some requests only read data.

Some requests change data.

### Read request

A request that retrieves data without modifying it.

Examples:

- View task list

- View task details

- Search tasks

- View profile

### Write request

A request that changes data.

Examples:

- Create task

- Update task

- Delete task

- Add comment

- Upload attachment

### Why this matters

Reads and writes often have different costs.

Reads may be cacheable.

Writes usually must be handled carefully to preserve correctness.

Many systems are read-heavy.

For example:

`90% reads, 10% writes`

Some systems are write-heavy:

- log ingestion

- metrics collection

- IoT sensor data

- clickstream analytics

If you ignore the read/write ratio, you may design the wrong system.

### Example

Suppose TaskTracker has:

- 2,000,000 requests/day

- 90% reads

- 10% writes

Then:

- Reads/day = 1,800,000

- Writes/day = 200,000

Average RPS:

- Reads/sec = 1,800,000 / 86,400 ≈ 20.8

- Writes/sec = 200,000 / 86,400 ≈ 2.3

Peak RPS with factor 5:

- Peak reads/sec ≈ 104

- Peak writes/sec ≈ 11.6

This tells you something important:

Reads may dominate the load.

That may make caching useful later.

But writes still need durability and correctness.

## 9. Latency

### Simple explanation

Latency is delay.

It is the time between when something starts and when it finishes.

### Formal term

Latency.

### Example

If a user clicks “Save Task” and the system responds in 200 milliseconds, the request latency is 200 ms.

### Common units

- 1 second = 1,000 milliseconds

- 1 millisecond = 1,000 microseconds

Backend systems often care about:

- 10 ms,

- 50 ms,

- 100 ms,

- 300 ms,

- 1 second,

- several seconds.

### Average latency is not enough

Suppose 100 requests have these latencies:

- 99 requests take 10 ms

- 1 request takes 10,000 ms

Average latency:

- (99 × 10 + 1 × 10,000) / 100

- = (990 + 10,000) / 100

- = 10,990 / 100

- = 109.9 ms

The average looks okay.

But one user waited 10 seconds.

That may be unacceptable.

This is why engineers use percentiles.

## 10. Percentiles: p50, p95, p99

A percentile describes how many requests are faster than a given latency.

### p50, median

50% of requests are faster than this value.

Example:

`p50 = 50 ms`

Meaning:

Half of requests complete in 50 ms or less.

### p95

95% of requests are faster than this value.

Example:

`p95 = 300 ms`

Meaning:

95 out of 100 requests complete in 300 ms or less.

### p99

99% of requests are faster than this value.

Example:

`p99 = 1,000 ms`

Meaning:

99 out of 100 requests complete in 1 second or less.

### Why percentiles matter

Tail latency often matters more than average latency.

A system may feel broken if 1% of requests take 10 seconds, even if the average is fine.

In interviews and real systems, it is better to say:

“We target p95 latency under 300 ms.”

than:

“The system should be fast.”

## 11. Throughput

### Simple explanation

Throughput is how much work the system can do per unit of time.

### Formal term

Throughput.

### Examples

- 1,000 requests per second

- 500 MB per second

- 10,000 events per minute

- 200 database writes per second

### Latency vs throughput

Latency is time per request.

Throughput is number of requests per time.

They are related but not the same.

Example:

A coffee shop may serve one customer in 2 minutes.

That is latency.

If it serves 30 customers per hour, that is throughput.

A system can have:

- low latency but low throughput,

- high latency but high throughput,

- both good,

- both bad.

### Why this matters

If you only ask “How fast is one request?”, you may miss capacity limits.

You must also ask:

How many requests can the system handle at the same time?

## 12. Capacity

### Simple explanation

Capacity is the maximum load a system can handle while still meeting requirements.

### Formal term

Capacity.

Example:

`The service can handle 500 requests per second with p95 latency under 300 ms.`

Capacity is not just “maximum possible load.”

It is maximum acceptable load under constraints.

A system might technically accept 1,000 RPS, but if latency becomes terrible or errors increase, its useful capacity may be lower.

## 13. Scalability

### Simple explanation

Scalability is the ability of a system to handle growth by adding resources.

### Formal term

Scalability.

### Example

If traffic doubles, can the system continue working by adding more servers, more database capacity, or better distribution of load?

### Vertical scaling

Vertical scaling means making one machine bigger.

Example:

`1 server with 2 CPUs → 1 server with 16 CPUs`

Simple, but limited.

### Horizontal scaling

Horizontal scaling means adding more machines.

Example:

`1 server → 10 servers`

More complex, but often more flexible.

You will study this deeply later.

For now, understand:

Scalability is about growth, not just speed.

## 14. Availability

### Simple explanation

Availability means the system is usable when users expect it to be usable.

### Formal term

Availability.

It is often expressed as a percentage.

Examples:

| Availability | Meaning |
| --- | --- |
| 99% | Down about 3.65 days/year |
| 99.9% | Down about 8.76 hours/year |
| 99.99% | Down about 52.6 minutes/year |
| 99.999% | Down about 5.26 minutes/year |

### How to calculate

If availability is 99.9%, downtime fraction is:

`100% - 99.9% = 0.1%`

As a decimal:

`0.1% = 0.001`

Downtime per year:

`0.001 × 365 × 24 hours ≈ 8.76 hours`

Downtime per day:

`0.001 × 24 × 60 minutes ≈ 1.44 minutes`

1.44 minutes is about 86 seconds.

### Why this matters

A small internal tool may tolerate 99% availability.

A payment system may require 99.99% or higher.

Availability requirements influence:

- redundancy,

- failover,

- health checks,

- deployment strategy,

- disaster recovery,

- monitoring.

## 15. Reliability

### Simple explanation

Reliability means the system behaves correctly and consistently over time.

### Formal term

Reliability.

### Availability vs reliability

Availability means:

Is the system up?

Reliability means:

Does it work correctly when up?

A system can be available but unreliable.

Example:

The website loads quickly, but sometimes loses user data.

That is available but not reliable.

A reliable system should:

- avoid data loss,

- handle failures gracefully,

- return correct results,

- avoid corrupt state,

- recover from errors,

- behave predictably under load.

## 16. Performance

### Simple explanation

Performance describes how well the system uses time and resources.

### Formal term

Performance.

It includes:

- latency,

- throughput,

- resource utilization,

- response time,

- efficiency.

### Performance vs scalability

Performance is often about current behavior.

Scalability is about behavior under growth.

Example:

The system currently handles 100 RPS with 100 ms latency.

That is performance.

If traffic grows to 10,000 RPS, can it still meet acceptable latency by adding resources?

That is scalability.

## 17. Durability

### Simple explanation

Durability means data survives failures.

### Formal term

Durability.

### Example

If a user creates a task and the system confirms success, that task should not disappear because one server restarted.

Durability concerns include:

- disk failures,

- database crashes,

- backup loss,

- corruption,

- accidental deletion,

- region failure.

Durability is especially important for:

- financial data,

- medical data,

- user accounts,

- messages,

- orders,

- legal records.

## 18. Consistency, Introduced Lightly

You will study consistency deeply later, but you need a beginner intuition now.

### Simple explanation

Consistency describes how up-to-date and synchronized data appears to users.

### Example

Suppose Alice updates her profile.

Bob views Alice’s profile one second later.

Does Bob see the new data immediately?

Or may he see old data for a while?

Different systems make different choices.

A banking system may require strong consistency.

A social media like counter may tolerate temporary inconsistency.

For now, just understand:

Consistency is a non-functional requirement, and it affects architecture.

## 19. Security and Privacy Requirements

Security is also part of requirements.

Ask:

- Who can access the system?

- What data is sensitive?

- Must data be encrypted?

- Can users access other users’ data?

- Are there compliance rules?

- Do we need audit logs?

- Are there rate limits to prevent abuse?

Examples:

For TaskTracker:

- users must log in,

- passwords must be stored securely,

- API traffic should use HTTPS,

- users must only access their own tasks,

- admin actions should be audited.

For a healthcare system:

- stricter privacy rules,

- encryption at rest,

- detailed access logging,

- data retention policies.

Security requirements are not optional details.

They shape architecture.

## 20. Cost

A real system design must consider cost.

Ask:

- How many servers are needed?

- How much storage is needed?

- How much bandwidth is needed?

- Do we need expensive high-availability infrastructure?

- Can we use cheaper storage for old data?

- Do we need multi-region support?

- What operational effort is required?

A perfectly scalable but unnecessarily expensive design may be a bad design.

Good engineering balances:

- performance,

- reliability,

- complexity,

- cost,

- time to build.

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| Functional requirement | What the system must do |
| Non-functional requirement | How well the system must do it |
| DAU | Daily active users |
| MAU | Monthly active users |
| Concurrent users | Users active at the same moment |
| Request | One call to the system |
| RPS | Requests per second |
| QPS | Queries per second, often similar to RPS |
| Average RPS | Requests per second over a whole day |
| Peak RPS | Requests per second during busy periods |
| Read request | Retrieves data |
| Write request | Changes data |
| Read/write ratio | Proportion of reads versus writes |
| Latency | Delay of a request |
| Throughput | Amount of work per time |
| Capacity | Maximum acceptable load |
| Scalability | Ability to handle growth |
| Availability | Percentage of time system is usable |
| Reliability | Correct and dependable behavior |
| Durability | Data survives failures |
| Consistency | How synchronized data appears |
| Payload | Data sent in request or response body |
| Bandwidth | Data transfer capacity per time |
| Storage estimation | How much disk space data will need |
| Back-of-the-envelope calculation | Quick approximate engineering estimate |
| Assumption | A stated belief used to make calculations |
| Percentile | Value below which a given percentage of observations fall |
| p95 | 95% of requests are faster than this |
| p99 | 99% of requests are faster than this |

# Mental Model

A powerful beginner mental model is:

```text
Product Goal
   ↓
Users
   ↓
Actions per User
   ↓
Requests per Day
   ↓
Requests per Second
   ↓
Reads vs Writes
   ↓
Data Size per Request
   ↓
Storage and Bandwidth
   ↓
Latency and Availability Targets
   ↓
Architectural Choices

```

You should not jump directly to:

- Use Redis

- Use Kafka

- Use microservices

- Use Kubernetes

First pass through the model above.

Architecture should be a response to requirements.

# Architecture Diagram: Requirements Driving Design

Here is a conceptual diagram.

It is not a deployment diagram.

It shows how requirements influence components.

- +----------------------+

- | Product Requirements |

- +----------------------+

- |

- +------------------+------------------+

- |                  |                  |

- v                  v                  v

- Functional Req.    Non-Functional Req.   Scale Estimates

- |                  |                  |

- |                  v                  |

- |          +----------------+         |

- |          | Constraints    |         |

- |          | latency        |         |

- |          | availability   |         |

- |          | durability     |         |

- |          | security       |         |

- |          | cost           |         |

- |          +----------------+         |

- |                  |                  |

- +------------------+------------------+

- |

- v

- +-------------------+

- | Architecture Ideas|

- +-------------------+

- | caching?          |

- | queues?           |

- | replicas?         |

- | shards?           |

- | multiple servers? |

- | object storage?   |

- +-------------------+

The lesson:

Components are not chosen because they are popular.

They are chosen because requirements create problems they solve.

# Step-by-Step Capacity Estimation Method

Let us build a repeatable method.

## Step 1: Define the System

Example:

TaskTracker allows users to create, view, update, and delete tasks.

## Step 2: Identify Users

Example:

1 million registered users.

## Step 3: Estimate Active Users

Assumption:

10% of registered users are daily active.

Calculation:

- DAU = 1,000,000 × 10%

- = 100,000 users/day

## Step 4: Estimate Requests per User per Day

Assumption:

Each active user makes 20 requests per day.

Calculation:

- Total requests/day = 100,000 × 20

- = 2,000,000 requests/day

## Step 5: Convert to Average RPS

- Seconds/day = 86,400

- Average RPS = 2,000,000 / 86,400

- ≈ 23 RPS

## Step 6: Estimate Peak RPS

Assumption:

Peak traffic is 5 times average.

- Peak RPS = 23 × 5

- ≈ 115 RPS

## Step 7: Split Reads and Writes

Assumption:

90% reads, 10% writes.

- Reads/day = 2,000,000 × 90%

- = 1,800,000

- Writes/day = 2,000,000 × 10%

- = 200,000

Average:

- Read RPS = 1,800,000 / 86,400 ≈ 20.8

- Write RPS = 200,000 / 86,400 ≈ 2.3

Peak:

- Peak read RPS ≈ 104

- Peak write RPS ≈ 11.6

## Step 8: Estimate Payload Size

Assumption:

Average read response is 5 KB.

Average write request is 1 KB.

Read bandwidth/day:

`1,800,000 × 5 KB = 9,000,000 KB`

Convert to GB:

`9,000,000 KB / 1,000,000 = 9 GB/day`

Write bandwidth/day:

- 200,000 × 1 KB = 200,000 KB

- = 0.2 GB/day

Total approximate API bandwidth:

`9.2 GB/day`

Average bandwidth:

- 9.2 GB/day / 86,400 seconds/day

- ≈ 0.106 MB/s

Peak bandwidth with 5x factor:

`≈ 0.53 MB/s`

These numbers are small, but the method matters.

If payload were 100 KB instead of 5 KB, bandwidth would be 20 times larger.

## Step 9: Estimate Storage Growth

Assumption:

Each active user creates 1 task per day.

`New tasks/day = 100,000`

Assume each task row is about 1 KB.

- Storage/day = 100,000 × 1 KB

- = 100,000 KB

- = 100 MB/day

Per month:

- 100 MB × 30 = 3,000 MB

- = 3 GB/month

Per year:

- 100 MB × 365 = 36,500 MB

- ≈ 36.5 GB/year

If each task has comments, attachments, history, or metadata, storage may grow much faster.

## Step 10: Identify Likely Bottlenecks

From these estimates:

- Peak RPS is modest: around 115.

- Writes are low: around 12 per second at peak.

- Reads dominate.

- Storage growth is manageable.

- Bandwidth is not huge unless payloads grow.

Possible bottlenecks:

- Inefficient database queries.

- One application server if requests are expensive.

- Lock contention if many users update shared tasks.

- Large payloads if task lists include too much data.

- Missing indexes if queries filter by user, status, or date.

At this scale, a simple architecture may still be enough, but you should know where it may hurt.

# Simple Unit Conversions You Should Know

You do not need to memorize everything, but these help.

## Time

- 1 minute = 60 seconds

- 1 hour = 3,600 seconds

- 1 day = 86,400 seconds

- 1 week = 604,800 seconds

- 30 days ≈ 2,592,000 seconds

## Data Size

For rough estimates, using decimal units is often fine:

- 1 KB ≈ 1,000 bytes

- 1 MB ≈ 1,000 KB ≈ 1,000,000 bytes

- 1 GB ≈ 1,000 MB ≈ 1,000,000,000 bytes

- 1 TB ≈ 1,000 GB ≈ 1,000,000,000,000 bytes

In computing, binary units also exist:

- 1 KiB = 1,024 bytes

- 1 MiB = 1,024 KiB

- 1 GiB = 1,024 MiB

For back-of-the-envelope estimates, the difference is usually acceptable if you are consistent.

## Useful Approximations

- 1 million seconds ≈ 11.6 days

- 1 billion seconds ≈ 31.7 years

- 86,400 seconds/day ≈ 100,000 seconds/day for rough math

Using 100,000 seconds per day can make mental math easier:

`2,000,000 requests/day / 100,000 ≈ 20 RPS`

The exact value is 23 RPS, but 20 is fine for a quick estimate if you state the approximation.

# Example 1: TaskTracker, Detailed

Let us repeat the TaskTracker example in a clean interview-style format.

## Clarification

You are designing a task management system.

Assumptions:

- 1 million registered users.

- 100,000 daily active users.

- Each user makes 20 requests/day.

- 90% reads, 10% writes.

- Peak traffic is 5x average.

- Average read response is 5 KB.

- Average write request is 1 KB.

- Each user creates 1 task/day.

- Each task is about 1 KB.

- Target p95 latency: 300 ms.

- Target availability: 99.9%.

## Traffic

- Daily requests = 100,000 × 20 = 2,000,000

- Average RPS = 2,000,000 / 86,400 ≈ 23

- Peak RPS ≈ 23 × 5 = 115

## Reads/Writes

- Peak reads/sec ≈ 104

- Peak writes/sec ≈ 12

## Bandwidth

- Read bandwidth/day ≈ 1,800,000 × 5 KB = 9 GB/day

- Write bandwidth/day ≈ 200,000 × 1 KB = 0.2 GB/day

- Total ≈ 9.2 GB/day

## Storage

- New tasks/day = 100,000

- Task storage/day = 100 MB/day

- Task storage/year ≈ 36.5 GB/year

## Architectural Implications

Possible implications:

- One well-designed server may handle 115 RPS if requests are cheap.

- Database indexing is important.

- Caching may help because reads dominate.

- Availability target of 99.9% suggests some redundancy.

- Storage growth is not alarming yet.

- Bandwidth is not the main concern unless payloads grow.

This does not give a full architecture.

But it gives constraints.

# Example 2: Photo Sharing System

Now consider a more media-heavy system.

## Product

Users can:

- upload photos,

- view photos,

- share photos with friends.

## Assumptions

- 10 million monthly active users.

- 20% are daily active: 2 million DAU.

- 1% of DAU upload one photo per day: 20,000 uploads/day.

- Average photo size: 3 MB.

- Each uploaded photo is viewed 50 times per day.

- Average peak factor: 5x.

- We initially ignore thumbnails and CDN caching.

## Upload Traffic

- Uploads/day = 20,000

- Average uploads/sec = 20,000 / 86,400 ≈ 0.23

- Peak uploads/sec ≈ 0.23 × 5 ≈ 1.15

Upload request count is small.

But upload data size is large.

`Upload storage/day = 20,000 × 3 MB = 60,000 MB = 60 GB/day`

Per month:

`60 GB × 30 = 1,800 GB = 1.8 TB/month`

Per year:

`60 GB × 365 = 21,900 GB ≈ 21.9 TB/year`

This is already a serious storage concern.

## View Traffic

- Views/day = 20,000 photos × 50 views = 1,000,000 views/day

- Average views/sec = 1,000,000 / 86,400 ≈ 11.6

- Peak views/sec ≈ 11.6 × 5 = 58

## View Bandwidth

If every view downloads the full 3 MB photo:

`Bandwidth/day = 1,000,000 × 3 MB = 3,000,000 MB = 3 TB/day`

Average bandwidth:

- 3 TB/day / 86,400 sec/day

- = 3,000 GB/day / 86,400

- ≈ 34.7 MB/s

Peak bandwidth:

`34.7 × 5 ≈ 173.5 MB/s`

This is much larger than TaskTracker.

## Lessons

For photo systems:

- request count may be modest,

- bandwidth may be huge,

- storage growth may be fast,

- full-size image delivery may be wasteful,

- thumbnails and resizing may be important,

- caching and CDN-like distribution may be valuable,

- object storage may be more appropriate than putting large files in a database.

This example shows why you must estimate both:

- requests per second

- bytes per second

A system can have low RPS but very high bandwidth.

# Example 3: Chat System

Now consider a chat application.

## Product

Users can:

- send messages,

- receive messages,

- view conversation history.

## Assumptions

- 1 million DAU.

- Each user sends 20 messages/day.

- Each message is delivered to 1 recipient on average.

- Each user opens the app 10 times/day.

- Each app open causes 5 API requests.

- Average message size: 200 bytes.

- Peak factor: 5x.

## Message Writes

- Messages/day = 1,000,000 × 20 = 20,000,000

- Average writes/sec = 20,000,000 / 86,400 ≈ 231

- Peak writes/sec ≈ 1,157

This is much write-heavier than TaskTracker.

## Message Delivery

If each message is delivered to one recipient:

`Deliveries/day = 20,000,000`

Depending on architecture, delivery may involve:

- pushing to online users,

- storing unread state,

- sending notifications,

- fetching history.

## API Requests from App Opens

- App opens/day = 1,000,000 × 10 = 10,000,000

- API requests/day = 10,000,000 × 5 = 50,000,000

- Average API RPS = 50,000,000 / 86,400 ≈ 579

- Peak API RPS ≈ 2,895

Total request load is significant.

## Storage

Message storage/day:

`20,000,000 × 200 bytes = 4,000,000,000 bytes = 4 GB/day`

Per year:

`4 GB × 365 ≈ 1.46 TB/year`

This does not include metadata, read receipts, attachments, or indexes.

## Lessons

Chat systems may be:

- write-heavy,

- delivery-heavy,

- sensitive to latency,

- dependent on online/offline state,

- requiring efficient history storage,

- requiring careful fan-out design.

“Fan-out” means delivering one message to many recipients.

You will study this later.

For now, notice how different this is from TaskTracker.

# Read-Heavy vs Write-Heavy Systems

## Read-Heavy System

Most requests retrieve data.

Examples:

- news site,

- product catalog,

- social feed,

- video metadata,

- documentation site.

Common concerns:

- caching,

- CDN,

- read replicas,

- efficient indexes,

- precomputation.

## Write-Heavy System

Most requests change data.

Examples:

- logs,

- metrics,

- IoT sensors,

- clickstream,

- chat messages,

- trading events.

Common concerns:

- durable writes,

- batching,

- queues,

- partitioning,

- storage efficiency,

- compaction,

- eventual consistency.

## Balanced System

Reads and writes are both significant.

Examples:

- e-commerce,

- ride booking,

- collaboration tools.

Common concerns:

- transaction correctness,

- locking,

- cache invalidation,

- inventory consistency,

- state machines.

# Traffic Patterns Are Not Uniform

A critical beginner lesson:

Users do not arrive like a perfect faucet.

Traffic has shapes.

## Example: Work Tool

TaskTracker may see:

- Low traffic at night

- High traffic during office hours

- Spike at 9 AM

- Spike before deadlines

## Example: Entertainment App

A video app may see:

- Low traffic in morning

- High traffic in evening

- Weekend spikes

## Example: Global System

A global app may see:

- Asia peak while Europe sleeps

- Europe peak while America sleeps

- America peak while Asia sleeps

This can smooth global traffic, but local peaks still matter.

## Example: Event System

A ticket sales system may see:

- Almost no traffic

- Then huge spike when sales open

This is much harder than average traffic.

So always ask:

Is traffic steady, bursty, seasonal, event-driven, or regional?

# Peak Factor: How to Choose It

There is no single correct peak factor.

But you can reason.

## Low Variability

If usage is steady:

`Peak factor = 2x`

Example:

- internal monitoring,

- background data pipeline.

## Moderate Variability

`Peak factor = 3x to 5x`

Example:

- business app,

- consumer app with daily rhythm.

## High Variability

`Peak factor = 10x or more`

Example:

- flash sale,

- ticket release,

- breaking news,

- live sports voting.

## Important Interview Phrase

You can say:

“I assume average traffic is X RPS. Since usage may spike during peak hours, I will design for a peak factor of 5, giving about Y RPS. If the product expects event-driven spikes, we may need a higher factor or elastic scaling.”

This shows maturity.

# Storage Estimation in More Detail

Storage estimation is not only about raw data size.

You must consider:

- primary data,

- indexes,

- metadata,

- replicas,

- backups,

- logs,

- temporary files,

- thumbnails,

- deleted data,

- compression,

- growth over time.

## Example: Task Row

A task may contain:

- task_id: 8 bytes

- user_id: 8 bytes

- title: up to 200 bytes

- description: up to 2,000 bytes

- status: 20 bytes

- created_at: 8 bytes

- updated_at: 8 bytes

Raw data may be a few hundred bytes to a few KB.

But indexes and database overhead may increase storage.

A rough estimate of 1 KB per task is reasonable for simple tasks.

If descriptions are long, maybe 5 KB or more.

## Indexes

Indexes speed up queries but take space.

If you index:

- user_id,

- status,

- created_at,

- title search,

storage may increase significantly.

## Replicas

If you keep 2 replicas for durability, data may be stored multiple times.

Example:

- Base storage = 100 GB

- Replication factor = 2

- Effective storage = 200 GB

## Backups

Backups add more storage.

If you keep daily backups for 30 days:

- Backup storage may be tens or hundreds of times daily change,

- depending on full vs incremental backups.

## Compression

Compression can reduce storage.

Text data often compresses well.

Images and videos may already be compressed.

## Deletion

Deleted data may not disappear immediately.

Systems may keep:

- soft deletes,

- tombstones,

- version history,

- audit logs.

So storage estimates should be conservative.

# Bandwidth Estimation in More Detail

Bandwidth is often forgotten by beginners.

They estimate requests but not bytes.

Ask:

How many bytes does each request or response carry?

## Factors affecting bandwidth

- payload size,

- compression,

- caching,

- image/video size,

- API verbosity,

- polling frequency,

- number of clients,

- CDN usage,

- protocol overhead.

## Example: Verbose API

Suppose a task list returns 100 tasks.

Each task JSON is 1 KB.

Response size:

`100 KB`

If 1 million such requests/day:

`100 KB × 1,000,000 = 100,000,000 KB = 100 GB/day`

That is significant.

If the API returned only 20 fields but only 3 are needed, bandwidth is wasted.

This is why API design matters.

# Latency Budgets

When a user expects a response in 300 ms, you must divide that time among components.

Example:

- Total target: 300 ms

- Network: 50 ms

- Server processing: 50 ms

- Cache lookup: 5 ms

- Database query: 150 ms

- Serialization: 10 ms

- Remaining buffer: 35 ms

If the database query alone takes 250 ms, the target is impossible without optimization.

This is called a latency budget.

It helps you find where to improve.

## Common latency sources

- client rendering,

- DNS,

- TCP connection,

- TLS handshake,

- network round trips,

- load balancer,

- application code,

- cache lookup,

- database query,

- external API calls,

- serialization,

- queue waiting time.

In system design, you should think:

Where is time being spent?

# Availability Targets and Failure Thinking

If the system must be 99.9% available, you need to ask:

What failures can cause downtime?

Examples:

- server crash,

- database crash,

- disk full,

- network partition,

- bad deployment,

- dependency outage,

- region outage,

- traffic overload.

A single-server, single-database design may not meet high availability.

Why?

Because if either component fails, the system fails.

`[Client] → [One Server] → [One Database]`

This has single points of failure.

For 99.9% availability, you may need:

- multiple servers,

- health checks,

- automatic restarts,

- database failover,

- monitoring,

- careful deployments.

You do not need to design all of this now.

But requirements should trigger these thoughts.

# Reliability Targets and Data Loss

If the requirement is:

Committed tasks must not be lost.

Then you must think about:

- durable database writes,

- replication,

- backups,

- recovery testing,

- idempotent retries,

- transaction safety.

If the requirement is:

It is acceptable to lose a few recent analytics events.

Then you may choose cheaper, faster, less durable mechanisms.

Different data can have different reliability requirements.

Example:

| Data Type | Durability Need |
| --- | --- |
| Payment record | Very high |
| User task | High |
| Analytics event | Medium/low |
| Cache entry | Low |
| Temporary session | Low to medium |

This is an important architectural insight:

Not all data deserves the same cost and guarantees.

# Capacity Thinking for Different System Types

## 1. CRUD Web App

Examples:

- TaskTracker,

- blog,

- internal admin tool.

Estimate:

- DAU,

- requests/user/day,

- read/write ratio,

- row size,

- index overhead.

Likely concerns:

- database queries,

- authentication,

- caching,

- simple horizontal scaling.

## 2. Media System

Examples:

- photo sharing,

- video streaming,

- file storage.

Estimate:

- upload size,

- playback/download size,

- view counts,

- thumbnail generation,

- storage growth,

- bandwidth.

Likely concerns:

- object storage,

- CDN,

- transcoding,

- bandwidth cost,

- metadata database.

## 3. Chat/Messaging System

Estimate:

- messages/user/day,

- recipients per message,

- online users,

- history reads,

- delivery acknowledgements.

Likely concerns:

- write throughput,

- fan-out,

- real-time delivery,

- message storage,

- ordering,

- unread counts.

## 4. Notification System

Estimate:

- events/day,

- recipients/event,

- channels: push, email, SMS,

- provider rate limits,

- retry volume.

Likely concerns:

- queues,

- batching,

- throttling,

- delivery status,

- dead letters,

- idempotency.

## 5. Search System

Estimate:

- queries/day,

- documents indexed,

- document size,

- update frequency,

- result size.

Likely concerns:

- index size,

- query latency,

- relevance,

- incremental updates,

- hot queries.

## 6. Analytics/Event Pipeline

Estimate:

- events/sec,

- event size,

- retention period,

- aggregation queries,

- late events.

Likely concerns:

- ingestion throughput,

- storage format,

- batching,

- partitioning,

- query performance,

- cost.

# Trade-Offs Introduced by Requirements

Requirements force trade-offs.

Here are beginner-level examples.

## Trade-Off 1: Accuracy vs Speed of Estimation

### Fast estimate

Advantages:

- useful for early design,

- helps interviews,

- avoids paralysis.

Disadvantages:

- may be wrong,

- may miss edge cases.

### Detailed model

Advantages:

- more accurate,

- better for capacity planning.

Disadvantages:

- slower,

- requires real data,

- may be premature.

When to use:

- Early design: fast estimate.

- Production planning: measured data.

## Trade-Off 2: Overestimate vs Underestimate

### Overestimate

Advantages:

- safer for traffic spikes,

- better user experience during peaks.

Disadvantages:

- higher cost,

- wasted resources.

### Underestimate

Advantages:

- lower initial cost.

Disadvantages:

- slowdowns,

- outages,

- poor user experience.

Good engineers aim for reasonable estimates with headroom and monitoring.

## Trade-Off 3: Simplicity vs High Availability

A highly available system often has:

- multiple servers,

- replicas,

- failover,

- health checks,

- more complex deployments.

A simple system has:

- one server,

- one database,

- easier debugging.

If availability requirement is low, simplicity may win.

If availability requirement is high, complexity may be necessary.

## Trade-Off 4: Performance vs Cost

You can improve performance by adding:

- faster hardware,

- more replicas,

- caches,

- CDNs,

- better databases,

- more engineers.

All cost money.

Ask:

Is 50 ms improvement worth 2x infrastructure cost?

It depends on the business.

For ads or e-commerce, maybe yes.

For an internal tool, maybe no.

## Trade-Off 5: Strong Consistency vs Availability

This is advanced, but you can build intuition now.

Strong consistency means:

Once data is written, everyone sees the latest version immediately.

This can be harder when network failures happen.

Eventual consistency means:

Data may be temporarily outdated, but will become consistent later.

This can improve availability and scale.

Examples:

- Bank balance: strong consistency may be preferred.

- Social media like count: eventual consistency may be acceptable.

You will study this later.

For now, understand:

Consistency requirements affect architecture.

## Trade-Off 6: Synchronous Processing vs Asynchronous Processing

Synchronous means:

Wait for work to finish before responding.

Asynchronous means:

Accept work now, process later.

Trade-offs:

| Approach | Advantage | Disadvantage |
| --- | --- | --- |
| Synchronous | Simpler user expectation | Slower response, tighter coupling |
| Asynchronous | Faster acceptance, resilient | Status tracking, eventual visibility |

Requirements decide.

If the user must see the result immediately, synchronous may be needed.

If the task is heavy, asynchronous may be better.

# Common Beginner Mistakes

## Mistake 1: Jumping to Architecture Too Early

Beginners say:

Use microservices.

Use Kafka.

Use Redis.

But they have not answered:

- What problem exists?

- What scale?

- What latency?

- What failure model?

- What consistency?

- What cost?

Architecture should follow requirements.

## Mistake 2: Using Registered Users Instead of Active Users

10 million registered users does not mean 10 million active users.

Always ask:

What is DAU or MAU?

## Mistake 3: Assuming Traffic Is Even

Average RPS is rarely enough.

You must consider peaks.

## Mistake 4: Ignoring Payload Size

Two systems with the same RPS can have wildly different bandwidth needs.

One request may be 100 bytes.

Another may be 10 MB.

Always estimate bytes, not just requests.

## Mistake 5: Ignoring Read/Write Ratio

A read-heavy system and a write-heavy system scale differently.

If you do not know the ratio, ask.

## Mistake 6: Confusing Latency and Throughput

Latency is time per request.

Throughput is requests per time.

A system can be fast for one request but unable to handle many.

## Mistake 7: Confusing Availability and Reliability

Availability means up.

Reliability means correct and dependable.

A system can be up but wrong.

## Mistake 8: Not Stating Assumptions

If you say:

100 RPS.

The interviewer or teammate may ask:

Based on what?

Better:

Assuming 100,000 DAU and 20 requests/user/day, average RPS is about 23. With a 5x peak factor, peak is about 115 RPS.

## Mistake 9: False Precision

Do not say:

The system will need exactly 37.42 servers.

Unless you have strong data.

Better:

This suggests on the order of tens of servers, depending on per-server capacity.

## Mistake 10: Ignoring Growth

Today’s 100,000 DAU may become 1,000,000 DAU next year.

Ask:

What growth should we plan for?

You do not need to build for 100x today, but you should avoid designs that cannot grow.

## Mistake 11: Ignoring Operational Complexity

A design may be theoretically scalable but hard to operate.

Ask:

- How many components?

- How many failure modes?

- How do we deploy?

- How do we monitor?

- How do we recover?

- What skills does the team have?

## Mistake 12: Treating All Data as Equal

Some data is temporary.

Some data is critical.

Some data is large.

Some data is frequently accessed.

Different data may need different storage and reliability strategies.

# Deep Dive

Now we go a bit deeper, but still beginner-friendly.

## Deep Dive 1: How to Estimate Requests per User per Day

This is often the hardest assumption.

You can reason by user behavior.

Example for TaskTracker:

A user may:

- Open app: 1 request

- Load task list: 3 requests

- View task details: 5 requests

- Create task: 2 requests

- Update task: 4 requests

- Delete/archive: 1 request

- Search/filter: 4 requests

Total:

`20 requests/day`

This is not scientific.

It is a plausible model.

For interviews, say:

“I assume a typical active user makes around 20 requests per day, including app opens, list loads, and task mutations.”

That is enough.

## Deep Dive 2: Estimating Concurrent Connections

Sometimes you need to estimate how many users are connected at once.

A rough method:

`Concurrent users ≈ DAU × average session minutes/day / 1,440`

There are 1,440 minutes in a day.

Example:

- DAU = 100,000

- Average usage = 15 minutes/day

- Concurrent users ≈ 100,000 × 15 / 1,440

- ≈ 1,042

This is still average concurrency.

Peak concurrency may be several times higher.

For chat or real-time systems, concurrency matters more.

For simple request-response APIs, RPS often matters more.

## Deep Dive 3: Estimating Database Queries per API Request

One API request may cause multiple database queries.

Example:

`GET /tasks`

May cause:

- 1 query for user

- 1 query for tasks

- 1 query for project names

- 1 query for comments count

So:

`1 API request → 4 database queries`

If peak API RPS is 100, peak database query rate may be 400.

This is a common hidden bottleneck.

Always ask:

How many downstream operations does one user request trigger?

## Deep Dive 4: Estimating Cache Hit Rate

If caching is used, not every request reaches the database.

Example:

- Peak read RPS = 100

- Cache hit rate = 80%

Then:

- Cache reads/sec = 80

- Database reads/sec = 20

A high cache hit rate can dramatically reduce database load.

But cache hit rate depends on:

- data popularity,

- TTL,

- invalidation strategy,

- workload,

- cache size.

Do not assume 100% hit rate.

## Deep Dive 5: Hot Keys and Hot Partitions

Some data is accessed much more than other data.

Examples:

- a celebrity profile,

- a viral post,

- a popular product,

- a breaking news article,

- one large tenant in a multi-tenant system.

This can create hotspots.

A hotspot is a small piece of data or one shard receiving disproportionate traffic.

Even if average load is fine, a hot key can overload one cache node or database shard.

Beginner intuition:

Traffic is not always evenly distributed across data.

## Deep Dive 6: Estimating Message Queue Load

If asynchronous processing is used, estimate event volume.

Example:

- 100,000 task creations/day

- Each creation triggers:

- - notification event

- - analytics event

- - audit event

Total events/day:

`300,000 events/day`

Average:

`300,000 / 86,400 ≈ 3.5 events/sec`

Peak with 5x:

`≈ 17.5 events/sec`

If each event is 2 KB:

- Average data rate = 3.5 × 2 KB = 7 KB/s

- Peak data rate = 17.5 × 2 KB = 35 KB/s

Small, but the method matters.

At larger scale, queues must handle bursts and retries.

## Deep Dive 7: Storage Growth Formula

A general formula:

- Storage/day = new records/day × average record size

- + indexes overhead

- + replicas/backups

Simplified:

`Storage/day ≈ new records/day × record size × overhead factor`

Overhead factor might be:

- 1.2 for indexes

- 2 for one replica

- 3 for backups and replicas

Example:

- 100,000 tasks/day

- 1 KB/task

- overhead factor = 2

- Storage/day ≈ 100,000 × 1 KB × 2

- = 200,000 KB

- = 200 MB/day

## Deep Dive 8: Bandwidth Formula

`Bandwidth/day = requests/day × average response/request size`

For bidirectional traffic:

- Total bandwidth/day =

- read responses/day × response size

- + write requests/day × request size

- + other payloads

Peak bandwidth:

`Peak bandwidth ≈ average bandwidth × peak factor`

But if caching or compression is used:

`Effective origin bandwidth = total bandwidth × miss rate × compression factor`

Example:

- Total view bandwidth = 3 TB/day

- CDN cache hit rate = 90%

- Origin bandwidth = 10% × 3 TB = 300 GB/day

This is why CDNs and caching can dramatically reduce backend load.

# Active Learning Checks

Pause and think before reading answers.

## Think About It

Question:

Why is “1 million users” not enough information for system design?

Answer direction:

Because it does not tell you:

- how many are active,

- what they do,

- how often,

- how much data they generate,

- whether traffic is read-heavy or write-heavy,

- what latency and availability targets are.

The same user count can mean very different system loads.

## Predict

Question:

A system has 10,000 DAU and each user makes 100 requests/day.

Is the average RPS likely closer to:

- 1 RPS

- 10 RPS

- 100 RPS

- 1,000 RPS

Answer direction:

- 10,000 × 100 = 1,000,000 requests/day

- 1,000,000 / 86,400 ≈ 11.6 RPS

So closer to 10 RPS.

## Find the Bottleneck

Question:

A photo app has only 50 uploads/sec at peak, but users complain that photos load slowly.

What might be the bottleneck?

Answer direction:

Possibly bandwidth or storage retrieval, not request count.

Large files, lack of caching, slow image processing, or distant storage can cause slowness even with modest RPS.

## Compare

Question:

Which system likely needs more write capacity?

System A:

- News website

- 99% reads

- 1% writes

System B:

- IoT sensor platform

- 95% writes

- 5% reads

Assume both have 1 million requests/day.

Answer direction:

System B.

- System A writes/day ≈ 10,000

- System B writes/day ≈ 950,000

Write-heavy systems often need different design concerns.

## Design This

Question:

You are building a simple internal wiki for 500 employees.

What requirements would you ask for before designing?

Answer direction:

Ask:

- daily active users,

- pages created/edited per day,

- page size,

- attachments,

- search needs,

- permissions,

- uptime expectations,

- backup requirements,

- authentication method,

- peak usage times.

# Architecture Exercise

## Weak Design

A startup builds a file-sharing service.

They say:

“We have 100,000 registered users.”

Their architecture:

- [Browser]

- |

- v

- [One Server]

- |

- v

- [One Database storing files as binary columns]

No caching.

No monitoring.

No backups.

No rate limiting.

No file size limits.

## Your Task

Identify problems using requirements and capacity thinking.

Ask:

- What is DAU?

- What is upload frequency?

- What is average file size?

- What is download frequency?

- What is storage growth?

- What happens if one large file upload saturates the server?

- What happens if the database stores huge files?

- What happens if the server or database fails?

- What happens if users upload malicious or enormous files?

## Hint 1: Requirements Hint

Before architecture, clarify:

- expected active users,

- file sizes,

- upload/download ratio,

- retention policy,

- availability target.

## Hint 2: Storage Hint

Storing large binary files directly in a traditional database may cause:

- bloated database,

- slow backups,

- memory pressure,

- poor scalability.

A separate file/object store is often better.

## Hint 3: Bandwidth Hint

File-sharing systems may be bandwidth-heavy, not request-heavy.

Estimate bytes per second, not just requests per second.

## Hint 4: Reliability Hint

If files are precious, one database with no backups is risky.

Ask:

- replication,

- versioning,

- durability,

- recovery.

## Improved Design Direction

A better high-level direction:

- [Browser]

- |

- v

- [API Server]

- |

- +--> [Metadata Database]

- |

- +--> [Object/File Storage]

- |

- +--> [Background Processing]

Add:

- file size limits,

- authentication,

- virus scanning if needed,

- bandwidth monitoring,

- storage lifecycle policies,

- backups,

- CDN or caching for downloads,

- asynchronous thumbnail/preview generation.

This is not the final design.

But it shows how requirements change architecture.

# Design Exercise: Estimate Capacity for a Pastebin-Like System

Now you practice.

We will design requirements and estimates for a simple system called CodeShare.

Users can:

- paste text,

- get a short link,

- view the pasted text,

- optionally set expiration.

Do not worry about full architecture yet.

Focus on requirements and capacity.

## Step 1: Clarify the Problem

Questions you might ask:

- Is this public or private?

- Do users need accounts?

- What is maximum paste size?

- How long are pastes stored?

- Are pastes frequently viewed?

- Do we need syntax highlighting?

- Do we need delete/edit?

- Is spam a concern?

For this exercise, assume:

- anonymous users can create pastes,

- pastes are public unless deleted,

- maximum paste size: 100 KB,

- default retention: 30 days,

- average paste size: 5 KB,

- 10,000 pastes created/day,

- average views per paste: 20/day,

- peak factor: 5x.

## Step 2: Functional Requirements

The system must:

- create a paste,

- return a short identifier,

- retrieve a paste by identifier,

- expire old pastes,

- optionally delete pastes.

## Step 3: Non-Functional Requirements

Possible targets:

- p95 read latency: 100 ms,

- p95 write latency: 200 ms,

- availability: 99.9%,

- storage: retain pastes for 30 days,

- abuse prevention: rate limiting,

- data durability: pastes should not be lost unexpectedly.

## Step 4: Traffic Estimation

Creates/day:

`10,000`

Views/day:

`10,000 pastes × 20 views = 200,000 views/day`

Total requests/day:

`210,000 requests/day`

Average RPS:

`210,000 / 86,400 ≈ 2.43 RPS`

Peak RPS:

`2.43 × 5 ≈ 12.15 RPS`

This is small.

But bandwidth may matter.

## Step 5: Bandwidth Estimation

Write bandwidth/day:

`10,000 × 5 KB = 50,000 KB = 50 MB/day`

Read bandwidth/day:

`200,000 × 5 KB = 1,000,000 KB = 1 GB/day`

Total:

`≈ 1.05 GB/day`

Average bandwidth:

`1.05 GB/day / 86,400 ≈ 12.5 KB/s`

Peak:

`≈ 62.5 KB/s`

Still small, but if average paste size were 100 KB, read bandwidth would be 20 GB/day.

So payload size matters.

## Step 6: Storage Estimation

Pastes created/day:

`10,000`

Average size:

`5 KB`

Raw storage/day:

`50 MB/day`

Retention:

`30 days`

Raw storage:

`50 MB × 30 = 1,500 MB = 1.5 GB`

Add metadata, indexes, and overhead:

`maybe 2–5 GB total`

This is very manageable.

## Step 7: Likely Bottlenecks

At this scale:

- database likely fine,

- server likely fine,

- bandwidth likely fine.

But possible issues:

- abusive large pastes,

- spam,

- hot pastes going viral,

- inefficient retrieval,

- lack of expiration cleanup,

- no rate limiting.

A simple architecture may be enough, but you should still think about abuse and expiry.

## Hint System if You Want to Try Yourself

If you prefer to solve before reading the solution, use these hints.

### Hint 1 — Requirements Hint

Ask:

- What is the maximum paste size?

- How long are pastes kept?

- Are reads much more common than writes?

### Hint 2 — Architecture Hint

A key-value store or simple database may be enough.

But consider expiration.

### Hint 3 — Scaling Hint

If one paste becomes viral, read traffic may spike.

Caching may help.

### Hint 4 — Reliability Hint

If pastes are important, avoid losing them on restart.

Use durable storage and backups.

## Final Solution Direction

A reasonable simple design:

- [Browser]

- |

- v

- [API Server]

- |

- v

- [Database or Key-Value Store]

With:

- rate limiting,

- maximum paste size,

- expiration job,

- durable storage,

- basic monitoring.

If traffic grows:

- [Browser]

- |

- v

- [Load Balancer]

- |

- +--> [API Server 1]

- +--> [API Server 2]

- |

- v

- [Cache]

- |

- v

- [Database]

But only add complexity when needed.

For the estimated scale, a simple design is appropriate.

# Practice Questions

Try answering these without rereading.

## Conceptual Questions

- What is the difference between functional and non-functional requirements?

- Why are daily active users often more useful than registered users?

- What does RPS mean?

- How do you convert requests/day to requests/second?

- Why is peak traffic important?

- What is a peak factor?

- What is the difference between reads and writes?

- Why is read/write ratio important?

- What is latency?

- What is throughput?

- What is the difference between average latency and p95 latency?

- What is availability?

- What is reliability?

- What is durability?

- Why must you estimate payload size?

- What is bandwidth?

- What is storage estimation?

- Why can a system have low RPS but high bandwidth?

- What is a bottleneck?

- Why should you state assumptions clearly?

## Calculation Questions

### Question 1

A system has 50,000 DAU.

Each user makes 12 requests/day.

What is average RPS?

Direction:

- 50,000 × 12 = 600,000 requests/day

- 600,000 / 86,400 ≈ 6.94 RPS

### Question 2

If peak factor is 4, what is peak RPS?

Direction:

`6.94 × 4 ≈ 27.8 RPS`

### Question 3

The system has 80% reads and 20% writes.

What are peak read and write RPS?

Direction:

- Peak total ≈ 27.8

- Peak reads ≈ 22.2

- Peak writes ≈ 5.6

### Question 4

Average read response is 4 KB.

What is read bandwidth/day?

Direction:

- Reads/day = 600,000 × 80% = 480,000

- 480,000 × 4 KB = 1,920,000 KB = 1.92 GB/day

### Question 5

The system creates 10,000 records/day.

Each record is 2 KB.

How much storage per day?

Direction:

`10,000 × 2 KB = 20,000 KB = 20 MB/day`

### Question 6

If retention is 90 days, how much raw storage?

Direction:

`20 MB × 90 = 1,800 MB = 1.8 GB`

### Question 7

A service has 99.9% availability.

How much downtime per day?

Direction:

- 0.1% of day

- 0.001 × 24 × 60 = 1.44 minutes

### Question 8

A service has 99.99% availability.

How much downtime per year?

Direction:

- 0.01% of year

- 0.0001 × 365 × 24 ≈ 52.6 minutes

# Interview Questions

These are common beginner-to-intermediate system design interview questions.

## Question 1

Interviewer: Before designing a system, what do you do first?

Good answer direction:

I clarify the problem and requirements. I ask about users, scale, core features, latency, availability, data size, read/write pattern, and constraints. Then I make explicit assumptions and estimate capacity before proposing architecture.

## Question 2

Interviewer: How would you estimate traffic for a URL shortener?

Good answer direction:

You might say:

Assume some number of daily active users or daily created links. Estimate average requests per user or per link. Compute total requests/day, convert to average RPS, then apply a peak factor. Also estimate storage from number of links and average metadata size. For a URL shortener, reads are likely much heavier than writes.

Example:

- 1 million new links/day

- 10 clicks per link/day

- Total reads/day = 10 million

- Average RPS ≈ 116

- Peak with 5x ≈ 580

This is enough for an initial estimate.

## Question 3

Interviewer: What is the difference between scalability and performance?

Good answer direction:

Performance describes how fast or efficient the system is under current load. Scalability describes how well the system can handle increasing load by adding resources or changing structure. A system can be performant at small scale but fail to scale.

## Question 4

Interviewer: Why do you care about p95 latency instead of only average latency?

Good answer direction:

Average latency can hide bad tail experiences. p95 tells us what most users experience near the slower end. For user-facing systems, tail latency often matters because a small percentage of very slow requests can make the product feel unreliable.

## Question 5

Interviewer: A system has low RPS but users complain it is slow. What could be wrong?

Good answer direction:

Possible causes:

- large payloads,

- slow database queries,

- expensive computation,

- external dependency latency,

- network distance,

- lock contention,

- insufficient resources,

- cold caches,

- inefficient serialization.

Low RPS does not guarantee low latency.

## Question 6

Interviewer: How do you know whether to add caching?

Good answer direction:

Look for:

- read-heavy workload,

- repeated access to same data,

- expensive database queries,

- latency requirements,

- backend bottlenecks.

But caching introduces:

- invalidation complexity,

- stale data,

- memory cost,

- hot key risk.

So caching is useful when read patterns and freshness requirements allow it.

## Question 7

Interviewer: What assumptions would you make for a chat system?

Good answer direction:

Ask or assume:

- DAU,

- messages per user per day,

- average message size,

- average recipients per message,

- online vs offline users,

- history retention,

- read receipts,

- peak concurrency,

- delivery latency target.

Then estimate writes, reads, fan-out, storage, and bandwidth.

## Question 8

Interviewer: Why is it dangerous to design only for average traffic?

Good answer direction:

Because real systems experience spikes. If you only handle average load, peak traffic can cause queueing, timeouts, errors, or cascading failures. You need headroom, autoscaling, rate limiting, or graceful degradation depending on requirements.

# Self-Check

Ask yourself honestly:

- Can I explain the difference between functional and non-functional requirements?

- Can I estimate daily requests from DAU and requests per user?

- Can I convert daily requests to average RPS?

- Can I apply a peak factor and explain why?

- Can I distinguish reads from writes and explain why the ratio matters?

- Can I explain latency, throughput, and capacity in simple words?

- Can I explain why p95 latency matters?

- Can I estimate storage from records per day and record size?

- Can I estimate bandwidth from requests and payload size?

- Can I identify likely bottlenecks from estimates?

- Can I explain why jumping to Redis or Kafka without requirements is a mistake?

If you can answer most of these, you are ready to continue.

If not, practice the calculation examples again.

The goal is not memorization.

The goal is comfort with reasoning.

# DSA/Backend/Coding Connection

Capacity thinking connects strongly to data structures, algorithms, and backend coding.

| Programming Concept | System Design Connection |
| --- | --- |
| Big-O complexity | Expensive algorithms become bottlenecks at scale |
| Hash maps | Key-value stores, caching, fast lookups |
| Arrays/lists | Ordered records, pagination |
| Trees/indexes | Database indexes, search structures |
| Graphs | Social networks, dependencies, routes |
| Queues | Background jobs, buffering, async processing |
| Serialization | JSON payloads, request/response bodies |
| Memory usage | Server capacity, cache size |
| I/O operations | Database and disk bottlenecks |
| Concurrency | Handling many simultaneous requests |
| Timeouts | Network and dependency limits |
| Retries | Failure handling |
| Rate limiting | Protecting capacity |

For example, an algorithm that is fine for 100 items may be terrible for 10 million items.

In system design, that becomes:

A query that is fine for one user may become a bottleneck when millions of users execute it every day.

Similarly, a data structure choice in code often mirrors a storage choice in architecture:

- fast lookup by key → hash map / key-value store,

- range queries → sorted structure / database index,

- relationships → graph or relational model,

- append-heavy events → log structure / queue,

- hierarchical data → tree or nested document model.

System design is large-scale programming.

The same principles of efficiency, correctness, and resource limits apply.

## Learning Objectives (recorded)

- By the end of this chapter, you should be able to:
- distinguish between functional and non-functional requirements,
- identify users and actors in a system,
- estimate traffic from user counts,
- calculate requests per second,
- estimate storage requirements,
- estimate bandwidth requirements,
- understand read-heavy and write-heavy systems,
- understand latency, throughput, scalability, availability, and reliability,
- use peak traffic factors,
- avoid common estimation mistakes,
- make reasonable assumptions and state them clearly,

## Key Takeaways (recorded)

- This chapter taught you how to begin system design with requirements and capacity thinking.
- The main idea is:
- Do not start with technology. Start with the problem, users, scale, and constraints.
- You learned:
- functional requirements describe what the system does,
- non-functional requirements describe how well it must do it,
- user counts must be converted into active users and requests,
- average RPS is calculated from daily requests,
- peak RPS requires a peak factor assumption,
- reads and writes often have different scaling characteristics,

