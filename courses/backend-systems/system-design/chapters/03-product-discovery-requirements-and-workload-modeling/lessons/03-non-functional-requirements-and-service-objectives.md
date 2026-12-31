---
lesson_id: SYSTEM-DESIGN-CH03-L03
title: "Non-Functional Requirements and Service Objectives"
chapter_id: SYSTEM-DESIGN-CH03
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 60
order: 3
tags: "system-design,nfr,slo,availability,privacy,recovery"
---

# Non-Functional Requirements and Service Objectives

## Introduction: what quality must the system deliver?

A feature list can tell us that a portal lets students view examination results. It does not tell us how quickly results should appear, how many students may use it at once, what happens during result publication, how long student records must be retained or how the system should recover from data loss.

These expectations are commonly called **non-functional requirements (NFRs)** or quality requirements. They describe constraints and characteristics that shape how the system must perform its functions.

NFRs are not optional polish to add after the application works. They often determine architecture, operational cost and the level of risk the organisation accepts.

## Why it matters

“Fast”, “secure”, “always available” and “reliable” are not testable requirements on their own. Different people interpret them differently. A designer needs a measure, a measurement boundary, a time window and an agreed target. Security and privacy also need explicit data-handling rules. Recovery expectations must state how much interruption and data loss the business can tolerate.

The correct targets depend on the service's purpose. A search suggestion, an order confirmation and a notification delivery do not necessarily need the same latency, availability or recovery objective. Google Cloud's current reliability guidance recommends defining measurable SLOs for individual workloads and identifying critical operating periods. See [Assess reliability requirements for cloud workloads](https://docs.cloud.google.com/architecture/infra-reliability-guide/requirements).

## Prerequisites

You should understand the request lifecycle, latency and service dependencies from Chapter 2, and functional requirements from Lesson 3.2.

## Learning objectives

By the end of this lesson, you should be able to:

1. Convert vague quality statements into measurable NFRs.
2. Distinguish a service-level indicator, objective and agreement.
3. Use percentiles, denominators, measurement windows and service boundaries correctly.
4. Specify data sensitivity, access, minimisation and retention needs.
5. Define recovery time and recovery point expectations.
6. Compare quality targets across different workloads without assuming every endpoint needs the same design.

## Functional and non-functional requirements work together

A functional requirement says what a system does. A non-functional requirement describes a quality, constraint or operating condition under which that function must work.

Example:

| Functional requirement | Related quality requirement |
|---|---|
| Student can view a published result | 95% of valid result-view requests complete within 500 ms during the defined peak period |
| Student can download a marksheet | A successful download must contain the complete official record and be accessible only to the authorised student |
| Administrator can publish results | Publishing must preserve the integrity of the approved result set and produce an audit record |
| Student can recover a forgotten account | Recovery messages must be delivered within the stated target and must not reveal whether an unregistered email is present |

Quality requirements should be linked to the function they protect. “System must be secure” is too broad to test. “A student can only view the result associated with their own authenticated identity unless an authorised administrative role grants access” is much more actionable.

## Turn vague quality words into measurable statements

A measurable requirement usually identifies:
- the population or operation being measured;
- the indicator and unit;
- the target or threshold;
- the measurement window;
- the measurement location or boundary;
- relevant exclusions and assumptions.

Consider the vague statement “search should be fast”.

A clearer version:

> During the published-results peak period, 95% of successful student search requests measured at the public API boundary should return the first page within 400 milliseconds over each rolling 30-minute window, excluding client-side rendering but including application and database work.

This statement can be measured. It also exposes decisions that need discussion: whether failed requests count, whether the target includes identity-provider latency, how pagination is defined and whether the measurement is taken in every region or aggregated globally.

### Latency and percentiles

Latency is the time taken for an operation to complete. An average can hide slow experiences for a portion of users. Percentiles describe the distribution:

- p50: the median; 50% of measured requests are at or below the value.
- p95: 95% of measured requests are at or below the value.
- p99: 99% of measured requests are at or below the value.

For example, p50 of 120 ms and p95 of 480 ms means the middle request is faster than the 95th-percentile request. A target should state whether it applies to p50, p95 or p99. Avoid writing “95% under 400 ms” without defining which requests are included and where they are measured.

### Availability

Availability is whether a service is usable when needed. It can be measured from the user's perspective or from a defined service boundary.

A request-based SLI might be:

~~~text
Good valid requests
-------------------  × 100%
Total eligible requests
~~~

The team must define what qualifies as a good request. For example, a 200 response containing an empty or incorrect result may not be good from a student's perspective. Measuring only server process uptime may also miss failures in authentication, browser access or an upstream dependency.

A time-based availability percentage can be translated into a downtime allowance for a stated period. For a 30-day month:

| Time-based target | Unavailable fraction | Approximate monthly downtime |
|---|---:|---:|
| 99% | 1% | 7 hours, 12 minutes |
| 99.9% | 0.1% | 43 minutes, 12 seconds |
| 99.99% | 0.01% | 4 minutes, 19 seconds |

This conversion assumes continuous time-based measurement across a 30-day month. It is not interchangeable with a request-based availability SLI. State the measurement model before using a downtime calculation.

### Workload characteristics matter

A workload description explains how a service is actually used. Include:
- expected active users and user roles;
- important operations and requests per user;
- read/write mix;
- data volume and payload size;
- average and peak traffic periods;
- bursts such as exam-result publication or a flash sale;
- concurrency and long-running operations;
- geography and device/network conditions;
- third-party calls and background processing.

These characteristics are the bridge between product requirements and capacity estimation. For now, identify and document the shape of the workload. Detailed requests-per-second, storage and bandwidth calculations are developed in Chapter 4.

A student-results portal may have predictable low activity during ordinary weekdays but a sharp peak when results are published. Designing from the average day would miss the important load pattern.

## SLI, SLO and SLA

The terms **service-level indicator (SLI)**, **service-level objective (SLO)** and **service-level agreement (SLA)** are related but different.

| Term | Plain meaning | Example |
|---|---|---|
| SLI | A measured indicator of service behavior | Percentage of eligible result-view requests that return the correct result |
| SLO | An internal or published target for an SLI | At least 99.9% of eligible requests succeed in a rolling 30-day window |
| SLA | An agreement with users or customers that defines service commitments and possible consequences | Contract states a service credit may apply when a defined availability commitment is missed |

An SLI is the measurement. An SLO is the goal for that measurement. An SLA is an agreement and may include remedies or responsibilities. An SLO does not automatically become a contractual SLA.

### Design the indicator before choosing the target

Start with the user outcome, not merely with a metric that is easy to collect. For a result portal, a useful availability indicator might count a request as good only when an authorised student receives the correct published result. A server returning HTTP 200 with the wrong student's data must not count as good.

A latency SLI needs a start and end point. Is it measured from the browser click to visible result, from API request arrival to response, or from a service's internal handler? Each view is useful, but they answer different questions.

### Error budget

If an SLO is 99.9% success, the remaining 0.1% is the error budget for that measurement window. The budget is not permission to harm users; it is a way to make reliability trade-offs visible. Google SRE describes using error budgets to balance feature development and reliability work. See [Production Services Best Practices](https://sre.google/sre-book/service-best-practices/) and [Error Budget Policy](https://sre.google/workbook/error-budget-policy/).

A team may decide to reduce risky releases when it has spent most of its error budget. It should define this policy in advance rather than arguing about it during every incident.

![Search, checkout and notification are compared using different latency, correctness, availability and measurement targets; SLI, SLO and SLA are distinguished.](../assets/svg/03-non-functional-requirements-and-service-objectives.svg)

**Figure 3.3:** Quality targets depend on the workload and the user outcome being measured.

## Worked example: different targets for search, checkout and notification

Assume a fictional local marketplace. The following targets are teaching examples, not universal recommendations or promises.

| Workload | User outcome | Candidate SLI | Illustrative SLO |
|---|---|---|---|
| Search | User sees useful results quickly | p95 response time at public API boundary for valid search requests | p95 ≤ 350 ms during normal peak windows |
| Checkout | Customer receives a reliable order outcome | Ratio of eligible checkout attempts with a correct, reconciled outcome | ≥ 99.9% over a rolling 30-day window |
| Notification | Customer receives an important status update | Percentage of queued transactional notifications handed to provider within target and delivery confirmations observed | 99% handed to provider within 5 seconds; delivery tracked separately |

These operations are different:
- Search is latency-sensitive and may allow a graceful empty or cached result when a non-critical feature fails.
- Checkout is correctness-sensitive. Returning quickly is not useful if the order or payment state is wrong.
- Notifications can often be queued and delivered asynchronously. A short API response does not prove that the message reached the recipient.

Define the denominator carefully. For the checkout SLI, specify which eligible attempts count and how uncertain payment outcomes are reconciled. For notification delivery, distinguish accepted-by-provider from delivered-to-device; the team may not control the final carrier or device.

Targets should be tested against real traffic and user expectations. A target that is too strict can force unnecessary complexity and cost. A target that is too loose can hide unacceptable user harm.

## Data sensitivity, privacy and retention

Quality requirements must include how information is collected, used, protected and eventually removed.

A useful first step is to classify data according to the impact of unauthorised disclosure or modification. A simple organisation might use:
- **Public:** intended for public viewing.
- **Internal:** not intended for public release but low sensitivity.
- **Confidential:** business or personal information that requires controlled access.
- **Restricted:** highly sensitive data requiring stronger controls and carefully limited access.

The exact labels should match the organisation's policy. Do not assume this example is a universal legal classification scheme.

Ask:
- What data is necessary to provide the function?
- What purpose is it used for?
- Who can access it and under what role?
- Is it shared with an external provider?
- Does it need encryption in transit or at rest?
- How long is it retained, and why?
- What happens when an account is closed or a retention period ends?
- Which operations require audit evidence?
- Can the same outcome be achieved with less personal information?

**Data minimisation** means collecting and retaining only the information needed for a defined purpose. A retention requirement should state the data category, duration or deletion trigger, responsible owner and treatment of backups or legal holds where applicable. Do not write “keep data forever” without understanding the cost and risk.

Privacy and security overlap but are not identical. Security protects systems and data against unauthorised access or changes. Privacy also concerns whether data is collected and used appropriately for a legitimate and clearly described purpose. NIST's [Privacy Framework](https://www.nist.gov/privacy-framework) provides a risk-management approach for identifying and managing privacy risks. This lesson is not legal advice; applicable laws and contractual duties depend on the service's users, location and data.

## Recovery requirements: RTO and RPO

A system should state what happens after serious failure or data loss.

**Recovery Time Objective (RTO)** is the maximum acceptable time to restore a service after a disruption. **Recovery Point Objective (RPO)** is the maximum acceptable amount of data loss measured in time.

Example:
- RTO: restore the student-results portal within two hours after a site failure.
- RPO: lose no more than five minutes of newly recorded administrative changes.

An RTO of two hours does not say how much data can be lost. An RPO of five minutes does not say how quickly the whole service must return. They answer different questions.

Recovery requirements should identify:
- which business functions are critical;
- what outage scenarios matter;
- what data must be restored and in what order;
- acceptable data loss and downtime;
- dependencies such as identity, DNS, payment or messaging providers;
- the people and permissions required to recover;
- how recovery will be tested.

A backup that has never been restored is an untested assumption. Google Cloud's reliability guidance recommends testing restoration and checking data integrity against RTO and RPO objectives. See [Perform testing for recovery from data loss](https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-data-loss).

## Practical activity: NFR table for a student-results portal

Create an NFR table for a portal that lets students view examination results, download marksheets and receive publication notifications.

Include at least:
- p95 latency target for viewing a result;
- request-based availability SLI and SLO with a clear denominator;
- peak workload period and expected burst shape;
- access-control and privacy requirement;
- data retention or deletion rule;
- RTO and RPO for published results and administrative changes;
- monitoring and test method.

For every target, record the owner and why the target matters. Mark invented values as assumptions that must be validated with the institution.

**Expected artefact:** A measurable NFR register with SLI/SLO definitions, privacy and retention notes, workload profile and recovery objectives.

## Common misconceptions

**“Non-functional means unimportant.”** NFRs can determine whether the system is usable, trustworthy and affordable. They often drive the largest architecture choices.

**“The average is enough.”** A mean can conceal poor tail latency. Use a percentile that reflects the user outcome and define its measurement boundary.

**“A 99.9% SLO always means 43 minutes of downtime.”** That conversion applies to a time-based measure over a 30-day month. A request-based SLI needs its own denominator and interpretation.

**“An SLA and SLO are the same.”** An SLO is a target. An SLA is an agreement that can define obligations and consequences.

**“Security and privacy can be added later.”** Data collected in an early version can create long-term exposure and migration work. Specify data purpose, access and retention early.

**“RTO and RPO are interchangeable.”** RTO is about restoration time. RPO is about acceptable data loss measured in time.

## Knowledge check with answer guidance

1. **What makes an NFR measurable?**  
   It identifies the operation or population, indicator, unit, target, measurement window and boundary, with relevant exclusions stated.

2. **What is the difference between an SLI and an SLO?**  
   The SLI is the measured indicator. The SLO is the target value or range for that indicator.

3. **Why is an HTTP 200 response not always a good availability event?**  
   The user may receive incorrect, incomplete or unauthorised data. The SLI should reflect successful user outcomes, not only transport-level success.

4. **Can a notification API be available while a message is delayed?**  
   Yes. The API may accept and queue the request quickly, while provider hand-off or final delivery happens later. Measure these stages separately.

5. **What does RPO describe?**  
   The maximum acceptable amount of data loss, expressed as a time interval before the disruption.

6. **Why do workload profiles matter for requirements?**  
   The average workload may not represent critical peaks, bursts or concurrent activity. The system needs targets for the periods when user outcomes are most at risk.

## Expected competency

You can express quality requirements as measurable statements, distinguish SLIs, SLOs and SLAs, document workload characteristics, define basic data-handling expectations and specify recovery objectives that can influence architecture and operations.

## Glossary

| Term | Meaning |
|---|---|
| NFR | Non-functional or quality requirement describing how a function must operate |
| SLI | Quantitative service-level indicator |
| SLO | Target for a service-level indicator |
| SLA | Service-level agreement defining commitments and possible consequences |
| Error budget | Allowed level of failure implied by an SLO over a measurement window |
| Availability | Degree to which a service is usable when needed |
| Percentile | Value below which a given percentage of observations fall |
| Workload profile | Description of users, operations, traffic shape, data and timing |
| Data minimisation | Limiting data collection and retention to what is necessary for a purpose |
| Retention | Period or condition for keeping data before deletion or archival |
| RTO | Maximum acceptable recovery time after disruption |
| RPO | Maximum acceptable data loss expressed as time |

## Further reading

- [Google SRE — Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
- [Google SRE — Production Services Best Practices](https://sre.google/sre-book/service-best-practices/)
- [Google Cloud — Assess reliability requirements for cloud workloads](https://docs.cloud.google.com/architecture/infra-reliability-guide/requirements)
- [Google Cloud — Testing recovery from data loss](https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-data-loss)
- [NIST Privacy Framework](https://www.nist.gov/privacy-framework)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
