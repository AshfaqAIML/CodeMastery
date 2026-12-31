---
lesson_id: SYSTEM-DESIGN-CH04-L01
title: "Traffic, Active Users and Requests per Second"
chapter_id: SYSTEM-DESIGN-CH04
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 55
order: 1
tags: "system-design,capacity,traffic,qps,workload"
---

# Traffic, Active Users and Requests per Second

## Introduction: start with user behavior

Before choosing servers, databases or caches, estimate the work that the product will ask the system to perform. The most useful starting point is not a machine count. It is a model of user behavior.

A photo-sharing product may have millions of registered accounts but only a fraction of those people open the application today. Those who do open it may browse many photos, upload a small number and trigger background work such as thumbnail generation and notifications. A traffic estimate must distinguish those activities.

This lesson builds a simple model from users to requests per second. The numbers are estimates, not promises. Their value comes from making assumptions visible so that the team can measure and revise them.

## Why it matters

Designing from the wrong user count can produce two costly outcomes. If you use registered users as if they were all active at once, you may overprovision. If you assume all demand is evenly spread across a day, you may underestimate a launch spike or a deadline-driven surge.

A useful workload model answers:
- who uses the product and how often;
- which actions they perform;
- how many API or service requests each action creates;
- which operations are reads and which are writes;
- when demand peaks;
- how retries and background jobs add work.

## Prerequisites

You should understand the measurable NFRs and workload profiles from Chapter 3.

## Learning objectives

By the end of this lesson, you should be able to:

1. Distinguish registered accounts, MAU, DAU, concurrent users and in-flight requests.
2. Convert user actions into daily request volumes and average QPS/RPS.
3. Separate read and write traffic and include supporting operations.
4. Estimate peak demand using an explicit peak factor or time-window model.
5. Identify seasonality, retries, scheduled tasks and background jobs that add load.

## User counts are not interchangeable

A **registered user** has an account. It says little about how often the person uses the product.

A **monthly active user (MAU)** is a distinct user who meets the product's activity definition during a month. A **daily active user (DAU)** is a distinct user who meets that definition during a day. The definition must be consistent: does opening the app count, or must the person perform a meaningful action?

A **concurrent user** is a user active during the same time interval. It may mean an open session, a person performing an action right now or a user generating requests at that instant. The team must state which definition it uses.

An **in-flight request** is a request that has arrived but has not yet completed. It is a system-work measure, not necessarily a count of humans.

| Measure | What it counts | Why it is useful |
|---|---|---|
| Registered accounts | All created accounts | Product reach and potential audience |
| MAU | Distinct active people in a month | Monthly adoption and reach |
| DAU | Distinct active people in a day | Daily workload starting point |
| Concurrent users | People active in the same period | Sessions, sockets and interaction load |
| In-flight requests | Requests currently being processed or waiting | Application concurrency and resource pressure |

Example: a service may have 5 million registered users, 1.2 million MAU and 300,000 DAU. It would be inaccurate to size the service as though 5 million users were sending requests simultaneously.

A simple engagement ratio is DAU divided by MAU. With 300,000 DAU and 1.2 million MAU, the ratio is 25%. Teams sometimes call this a stickiness measure. It is useful for product analysis but does not reveal peak RPS by itself.

## Convert user behavior into request volume

A **request** is a call to an API or another service endpoint. One screen or user action can create several requests. For example, opening a photo feed might request the feed page, user profile details, image metadata and notification count. Do not assume one click equals one backend request.

Start with a behavior table:

| User action | Frequency per active user per day | Requests per action | Requests per user per day |
|---|---:|---:|---:|
| Open feed | 8 | 1 feed request | 8 |
| Refresh / next page | 6 | 1 feed request | 6 |
| Open photo details | 4 | 1 metadata request | 4 |
| Upload a photo | 1 | 1 upload-initiation request | 1 |
| Create a comment | 1 | 1 write request | 1 |
| **Total** | | | **20** |

This is only an illustrative model. The image upload itself may use a separate object-storage upload rather than sending all bytes through the application API. Image processing and notification work may also happen asynchronously. Record these as separate operations rather than hiding them inside one “upload” number.

The core formula is:

~~~text
Daily requests = Daily active users × Requests per active user per day
~~~

When different user groups behave differently, calculate them separately and add their totals. For example, ordinary users, administrators and automated clients may have very different request rates.

![Traffic funnel from registered accounts through active and concurrent users to daily request volume, average RPS and peak estimates.](../assets/svg/01-traffic-active-users-and-requests-per-second.svg)

**Figure 4.1:** Convert user behavior into a workload model, then estimate average and peak request rates.

## Worked example: feed reads and posts for 500,000 DAU

Assume a social photo feed has:

- 500,000 daily active users;
- 20 feed-read requests per active user per day;
- 1 post-creation request per active user per day;
- 86,400 seconds in a day;
- a peak factor of 4 for the initial estimate.

These are planning assumptions, not measured facts.

### Step 1: calculate daily reads

~~~text
Feed reads/day
= 500,000 users × 20 reads/user/day
= 10,000,000 reads/day
~~~

### Step 2: calculate daily writes

~~~text
Post requests/day
= 500,000 users × 1 post/user/day
= 500,000 writes/day
~~~

### Step 3: split the workload

Total foreground requests:

~~~text
10,000,000 + 500,000 = 10,500,000 requests/day
~~~

Read proportion:

~~~text
10,000,000 / 10,500,000 ≈ 95.24%
~~~

Write proportion:

~~~text
500,000 / 10,500,000 ≈ 4.76%
~~~

The workload is read-heavy in request count. That does not mean writes are unimportant: post creation may require durable storage, media processing, feed distribution and notifications.

### Step 4: calculate average QPS

**Queries per second (QPS)** and **requests per second (RPS)** are often used similarly for API traffic. Strictly, QPS can refer to database queries, while RPS refers to incoming requests. State which layer you are measuring.

~~~text
Seconds/day = 24 × 60 × 60 = 86,400

Average read RPS
= 10,000,000 / 86,400
≈ 115.74

Average write RPS
= 500,000 / 86,400
≈ 5.79

Average foreground RPS
= 10,500,000 / 86,400
≈ 121.53
~~~

### Step 5: estimate peak RPS

Using an assumed peak factor of 4:

~~~text
Peak read RPS ≈ 115.74 × 4 ≈ 463
Peak write RPS ≈ 5.79 × 4 ≈ 23
Peak foreground RPS ≈ 121.53 × 4 ≈ 486
~~~

The result is approximately 486 incoming foreground requests per second at the assumed peak. This is a starting estimate for load testing, not a final capacity number.

### Step 6: add work hidden behind an API request

One feed request may perform several internal operations:
- authenticate the request;
- read feed entries;
- fetch author details;
- check visibility rules;
- resolve media URLs;
- increment analytics or emit events.

If each feed API request causes three database reads on average, 463 feed requests per second could imply approximately 1,389 database reads per second before caching or batching. This is why request rate at the public API boundary is not the same as database query rate.

Document fan-out and downstream operations explicitly.

## Concurrency: how many people are active at once?

A rough average concurrency estimate can be made from daily usage time:

~~~text
Average concurrent users
≈ DAU × Average active minutes per user per day / 1,440
~~~

Assume each of the 500,000 DAU uses the app for an average of 12 minutes per day:

~~~text
500,000 × 12 / 1,440 ≈ 4,167 average concurrent users
~~~

This is an average over the full day. Actual concurrency may be much higher during popular evening hours or a special event. The estimate also depends on how “active minutes” are measured. An app left open in the background should not necessarily count as an actively engaged user.

Do not use this rough session calculation as an estimate of in-flight HTTP requests. A person can have an open app without a request currently running. In-flight request concurrency is calculated from request arrival rate and time in the system; that is the subject of Little's Law in Lesson 4.2.

## Average traffic hides peaks

Traffic is rarely uniform. Different products have different shapes:

| Product or event | Likely traffic pattern |
|---|---|
| Workplace tool | Morning log-in and deadline bursts |
| Entertainment app | Evening and weekend peaks |
| Ticket release | Sudden sharp spike at sale opening |
| Tax or exam portal | Deadline or result-publication surge |
| Global collaboration tool | Regional peaks that move through time zones |
| IoT ingestion | Large numbers of devices sending periodic events |

A peak factor is a quick ratio between peak and average traffic:

~~~text
Peak RPS = Average RPS × Peak factor
~~~

There is no universal peak factor. A value of 2 may be reasonable for a steady internal workload; 4 or 5 may be a starting assumption for a consumer workload; an event-driven ticket launch may need a completely different model.

A stronger method uses a time series. Estimate requests in each minute or five-minute interval during a normal day, launch and seasonal event. This reveals whether a single factor is hiding a very short but severe burst.

## Background jobs, retries and automated clients

Not all requests originate from a person clicking a button.

Background demand can include:
- scheduled reports;
- feed fan-out and thumbnail generation;
- search indexing;
- notification delivery;
- mobile synchronization;
- health checks;
- analytics collection;
- data exports and backups;
- retries after temporary failures.

Suppose a background system schedules 1.2 million jobs per day. Spread evenly across the day, this is:

~~~text
1,200,000 / 86,400 ≈ 13.9 jobs/second
~~~

But if a job scheduler releases the whole daily batch in 10 minutes:

~~~text
1,200,000 / 600 = 2,000 jobs/second
~~~

The daily volume is the same; the instantaneous demand is radically different. Scheduling and rate limits can smooth work, but they may increase processing delay.

Retries also add traffic. If 2% of 10.5 million logical requests require exactly one additional attempt, the number of attempts becomes:

~~~text
10,500,000 × 1.02 = 10,710,000 attempts/day
~~~

This simple average must not be used to assume retries are harmless. During a failure, many clients can retry together and create a retry storm. Retry traffic is often correlated with overload, so model failure periods separately.

## Practical activity: normal-day and launch-day traffic model

Create a traffic model for a photo-sharing launch. Include:
- registered users, MAU and DAU;
- average actions per DAU;
- requests per action;
- read/write split;
- normal-day average RPS;
- launch-day peak assumptions;
- background processing and scheduled jobs;
- retry allowance and how it is bounded.

Calculate each request category separately before adding them. State which assumptions need analytics or pilot evidence.

**Expected artefact:** A spreadsheet-style table with formulas, normal-day and launch-day values, and a short note explaining the largest uncertainty.

## Common misconceptions

**“Registered users are concurrent users.”** Registered accounts describe total account creation. Daily and concurrent activity require separate behavior data.

**“One screen equals one request.”** A screen may call several APIs, and each API may cause additional downstream operations.

**“Average RPS is enough.”** Peaks, bursts and background scheduling can exceed average demand by a large factor.

**“Read traffic is the only important traffic if reads dominate.”** A small number of writes may trigger expensive storage, indexing, fan-out or consistency work.

**“Retries are included automatically in the user's request count.”** Count logical requests and physical attempts separately so that retry amplification is visible.

**“A peak factor is a measured capacity guarantee.”** It is an assumption applied to a workload estimate. Load tests and production telemetry must validate it.

## Knowledge check with answer guidance

1. **What is the difference between DAU and concurrency?**  
   DAU counts distinct users active during a day. Concurrency counts users active during the same moment or defined interval.

2. **Why can one user action create several backend requests?**  
   A screen may load several resources or call multiple APIs, and the server may fan out to databases or other services.

3. **For the worked example, what is average foreground RPS?**  
   10.5 million requests divided by 86,400 seconds, approximately 121.53 RPS.

4. **What is the estimated peak foreground RPS with a 4× factor?**  
   Approximately 486 RPS, assuming the same peak factor applies to reads and writes.

5. **Why should background jobs be modelled separately?**  
   They can create substantial demand and may run in concentrated bursts even when human traffic is low.

6. **Why is a retry factor of 2% not a complete overload model?**  
   Failures can cause retries to become correlated. During an outage, retry attempts may rise sharply just as service capacity falls.

## Expected competency

You can translate user behavior into a defensible request-rate estimate, distinguish the major user and request counts, calculate average and peak rates, and identify workload sources that are hidden by a simple DAU multiplier.

## Glossary

| Term | Meaning |
|---|---|
| Registered user | Account created in a product |
| MAU | Distinct monthly active users under a defined activity rule |
| DAU | Distinct daily active users under a defined activity rule |
| Concurrency | Number of users or operations active during the same interval |
| In-flight request | Request that has arrived but has not completed |
| RPS | Requests per second at a specified system boundary |
| QPS | Queries per second, often used for database query rate |
| Read/write mix | Proportion of operations that retrieve versus change data |
| Peak factor | Ratio used to estimate peak load from average load |
| Fan-out | One incoming operation creating work for multiple downstream recipients or services |
| Background job | Work performed outside the immediate user request |
| Retry amplification | Additional load created when failed operations are attempted again |

## Further reading

- [Google SRE — Demand Forecasting and Capacity Planning](https://sre.google/sre-book/introduction/)
- [Google SRE — Production Services Best Practices](https://sre.google/sre-book/service-best-practices/)
- [AWS Well-Architected — Analyze workload demand](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost08-bp01.html)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
