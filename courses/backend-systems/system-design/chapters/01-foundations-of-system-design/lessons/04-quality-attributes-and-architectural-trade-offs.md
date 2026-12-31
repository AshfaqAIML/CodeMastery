---
lesson_id: SYSTEM-DESIGN-CH01-L04
title: "Quality Attributes and Architectural Trade-offs"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "beginner"
estimated_minutes: 80
order: 4
tags: "system-design,quality-attributes,trade-offs,reliability"
---

# Quality Attributes and Architectural Trade-offs

## Lesson summary

A system is not successful merely because it has the correct features. It must also deliver those features with an acceptable level of speed, reliability, security, consistency, recoverability and operating cost.

These characteristics are often called **quality attributes**. This lesson introduces the most important ones and shows why they can conflict. You will learn how to turn vague expectations into measurable goals and record an architecture decision with its assumptions and risks.

## Why this lesson matters

Suppose two designs both allow a student to register for a course.

- Design A is simple and inexpensive, but becomes unavailable when one machine fails.
- Design B uses more than one application instance and a replicated database, but costs more and requires additional operational work.

Which design is better?

There is no universal answer. The right decision depends on how important availability is, how much downtime is acceptable, how much the organisation can spend and whether the team can operate the more complex design.

System design is not about making every quality attribute as large as possible. It is about understanding what matters, choosing acceptable targets and explaining the consequences of a design.

## Learning objectives

By the end of this lesson, you should be able to:

1. Explain functional requirements and quality attributes.
2. Distinguish reliability, availability, performance and scalability.
3. Explain consistency, durability, security and maintainability.
4. Describe why quality attributes can conflict.
5. Turn vague words such as “fast” and “reliable” into clearer expectations.
6. Write a simple architecture decision record (ADR).

## Functional requirements and quality attributes

A **functional requirement** describes what the system must do.

Examples for a clinic-booking system:

- A patient can search available appointment slots.
- A patient can reserve a slot.
- Staff can view the daily schedule.
- A patient can cancel a permitted reservation.

A **quality attribute** describes a characteristic of how well the system must provide its capabilities.

Examples:

- Appointment search should return results quickly.
- A confirmed appointment must not be lost after an application restart.
- Unauthorised users must not view another patient's records.
- The system should recover from a failed application instance.
- The software should be understandable enough for the team to change safely.

The distinction is useful because features and qualities often require different evidence.

A functional requirement can be checked by asking whether the action works. A performance requirement needs a measurement. A security requirement needs an access-control test or threat review. A recovery requirement needs a tested recovery process.

## Performance: how quickly and how much work?

Performance is not one number. Three concepts are particularly important.

### Latency

**Latency** is the time taken for an operation to complete from the perspective being measured.

For a patient, it may be the time between requesting available slots and seeing the result.

A statement such as “the system must be fast” is incomplete. A clearer requirement identifies the operation, the measurement point and the acceptable time.

For example:

“Most appointment-search requests should return within the agreed response-time target under the expected weekday workload.”

A later chapter introduces percentiles such as p50 and p95. They help describe how normal and slower requests behave instead of relying only on an average.

### Throughput

**Throughput** is the amount of work a system completes per unit of time.

For example, an API may process a certain number of booking requests per second. Throughput depends on the work being performed and the resources available.

Latency and throughput are related but not identical. A system might process many small requests per second while taking longer to complete a complex request.

### Concurrency

**Concurrency** describes work that is in progress at the same time.

If many patients search or book simultaneously, the system handles concurrent activity. Concurrency can expose shared-data conflicts and resource limits.

A slow response does not always mean the server needs more CPU. The system may be waiting for a database, external provider or another request to finish.

## Scalability: what happens as demand grows?

**Scalability** is the ability of a system to handle increased demand by changing its resources or design while maintaining acceptable behavior.

Demand can grow in different ways:

- more registered users;
- more active users;
- more requests per user;
- larger files or records;
- more simultaneous work;
- more regions or locations.

A design that works for a small clinic may not work for a national booking service. The system may need additional application capacity, a different data access pattern or a new way to handle peak demand.

Scaling is not free. Additional resources cost money and can introduce more failure cases and operational work.

A key lesson is to measure the bottleneck before changing the architecture. Chapter 4 develops the workload-estimation skills needed for this.

## Reliability and availability

These terms are related, but they are not identical.

**Reliability** is the ability of a system to perform its required function correctly over time and under expected conditions.

A reliable booking system should not randomly assign two patients to the same slot or lose a confirmed appointment.

**Availability** describes whether a service is usable when it is needed. Availability is often discussed as the proportion of eligible time during which the service is able to provide its intended function.

A simple conceptual calculation is:

    Availability =
      eligible available time
      ----------------------- × 100%
          total eligible time

For example, suppose a service is expected to operate for 100 hours in a measurement period and is unavailable for 2 of those hours. Its availability for that period is:

    (100 - 2) / 100 × 100% = 98%

This is an illustration, not a universal service target. A real availability definition must say what counts as an eligible request, how partial service is treated, which time window is used and how measurements are collected.

A service can be available but unreliable. It may respond to every request but sometimes return incorrect data. Likewise, an individual feature may be unavailable while other parts of the system continue to work.

## Durability and consistency

### Durability

**Durability** is the property that accepted data remains stored according to the system's stated guarantees.

If the booking system confirms an appointment, the record should not disappear simply because the application restarts.

Durability depends on storage design, persistence behavior, backups, replication and recovery procedures. A later database chapter studies these mechanisms.

### Consistency

**Consistency** describes what readers can observe about data as it changes.

Suppose a patient successfully books an appointment and immediately opens the schedule again. Should the new booking appear immediately? Or is a short delay acceptable?

For a reservation system, a stale view could cause confusion or lead to conflicting decisions. For an analytics report, a small delay may be acceptable.

Consistency needs are therefore related to the meaning of the data and the action being performed. It is not correct to say that every part of every application must always use the same consistency level.

## Security and privacy

**Security** protects systems and information from unauthorised access, changes and disruption.

A simple introductory model considers:

- **Confidentiality:** Information is visible only to authorised parties.
- **Integrity:** Information is protected against unauthorised or incorrect changes.
- **Availability:** The system and its information remain accessible to authorised users when required.

For the booking product:

- a patient should see only records they are allowed to access;
- a patient should not change another patient's appointment;
- staff should have permissions appropriate to their role;
- sensitive information should not appear in public logs or URLs;
- administrative actions should be traceable.

**Privacy** concerns the appropriate collection, use, sharing and retention of personal information. A system should not collect or retain personal data without a valid product or operational reason.

Security and privacy influence architecture from the beginning. They cannot be solved merely by adding a login screen at the end.

## Maintainability and operability

**Maintainability** is how easily the system can be understood, corrected and changed.

A maintainable design has clear responsibilities, understandable interfaces, limited unnecessary dependencies and useful tests or documentation.

**Operability** is how well the system can be deployed, monitored, diagnosed, recovered and managed in practice.

A design may look elegant but be difficult to operate if nobody knows how to detect a failed background worker or restore its data.

A useful system design considers the people who will run the software as well as the people who use it.

## Cost and simplicity

Every architectural choice has a cost.

Costs include:

- infrastructure and provider bills;
- engineering time;
- deployment and monitoring effort;
- testing and incident-response work;
- the risk created by additional dependencies.

A simple system is not automatically under-engineered. It may be the best design when its workload and requirements are modest.

A sophisticated distributed system is not automatically better. It may create complexity that the product does not need.

The aim is **fit for purpose**: meet the important requirements without introducing unjustified cost and complexity.

## Quality attributes can conflict

A trade-off occurs when improving one quality makes another quality or constraint harder to satisfy.

Examples:

| Design choice | Potential benefit | Potential cost or risk |
|---|---|---|
| Add more application instances | More compute capacity and instance redundancy | More infrastructure and shared-state concerns |
| Add a cache | Lower latency and reduced database load | Stale data and invalidation complexity |
| Replicate data across regions | Better regional access and recovery options | Replication delay, conflict handling and cost |
| Add strict checks to a request | Stronger validation and protection | Additional processing and dependency latency |
| Split a large application into services | Independent deployment or scaling for selected capabilities | Network failures, distributed tracing and more operations |

A trade-off is not a reason to avoid a technique. It is a reason to understand why the technique is being selected and what new problems it introduces.

## Worked example: collaborative notes

Imagine a notes application used by people in several countries.

A person edits a note on a phone. They expect the save operation to finish quickly. They may then open the same note on a laptop.

Two broad design goals appear:

**Goal A: immediate read-after-write behavior.** After a successful save, the same user should immediately see the updated note.

**Goal B: geographically responsive reading.** Users should be able to read nearby copies of data without always contacting a distant location.

These goals can influence data placement and replication. If updates take time to reach a distant copy, a user may briefly see an older version when reading from that copy.

The designer must decide what the product should promise:

- Should the client read its recent write from the authoritative location?
- Can a distant copy be slightly behind for some views?
- What should happen when a region cannot reach another region?
- Which operations must reject conflicting edits?
- How much additional cost and operational complexity is justified?

A poor design document might simply say, “Use multi-region replication because the application is global.”

A better design states the expected user behavior, the freshness requirement, the failure behavior and the cost that the team is willing to accept.

There is no single correct choice for every notes product. A personal notes app, shared editing tool and financial record system have different correctness requirements.

## Turn vague words into measurable expectations

A quality requirement should be specific enough to guide design and later verification.

| Vague statement | More useful statement |
|---|---|
| The app should be fast. | Define a response-time target for the booking-search operation and a representative workload. |
| The system should be reliable. | Define which user journeys must continue during a component failure and what recovery behavior is expected. |
| Data should be safe. | State which data must be protected, from whom, and which operations require authorisation. |
| The app should scale. | Define the expected growth in active users, request rate, data volume and peak concurrency. |
| The system should recover. | Define acceptable data loss and restoration time, then test the recovery procedure. |

A measurable target does not need to be perfect in the first draft. It should make assumptions visible so they can be discussed and revised.

A useful quality requirement identifies:

1. the user journey or system behavior;
2. the measurement or observable condition;
3. the expected workload and environment;
4. the acceptable target;
5. the measurement window and known limitations.

## Architecture decision records

An **architecture decision record**, often shortened to ADR, is a short document that records an important design decision and why it was made.

A good ADR does not only say what the team selected. It also records context, alternatives, consequences and assumptions.

A simple template:

| Field | What to write |
|---|---|
| Title | Short name for the decision |
| Status | Proposed, accepted, superseded or rejected |
| Context | The problem and constraints |
| Decision | What the team chose |
| Alternatives | Other reasonable options |
| Consequences | Benefits, costs and risks |
| Revisit condition | Evidence that would cause the team to review it |

### Sample ADR: read-after-write behavior for notes

**Context:** A user may update a note and immediately open it again from another device. Showing an older version could cause confusion. The first version has a modest workload and does not require every read to be served from a geographically local copy.

**Decision:** For the first version, route a user's immediate post-save read to the authoritative data path. Use other read optimisations only when they preserve the promised freshness behavior.

**Alternatives considered:**

- Always read from a potentially delayed replica. This may improve locality but can return stale data after a recent update.
- Use a more complex session-consistency mechanism. This may support more flexible routing but adds implementation and testing work.

**Consequences:** The decision keeps the first version easier to reason about. Some reads may use a less local path. The team should measure latency before introducing a more complex solution.

**Revisit condition:** Reconsider the decision if measured latency becomes unacceptable or the user base expands to regions where the current read path no longer meets its requirement.

This ADR is an example of reasoning, not a recommendation for every global application.

## Topic-specific visual

![A trade-off matrix relating user impact and quality targets to competing options.](../assets/svg/04-quality-attributes-and-architectural-trade-offs.svg)

**Figure 1.4:** A conceptual trade-off matrix. Place design options by their impact and fit against the requirements; do not treat the positions as measured values.

Use this diagram as a teaching aid. Explain every label and relationship. In particular, distinguish logical responsibility from deployment, and distinguish design trade-offs from measured performance results.

## Practical activity: write quality targets for an appointment system

Use the clinic-booking system from the previous lesson.

Write at least one requirement in each area:

| Area | Question to answer |
|---|---|
| Performance | How quickly should users receive available slots? |
| Availability | Which user journeys must remain usable during normal operating hours? |
| Reliability | Which booking rule must never be violated? |
| Durability | Which confirmed records must survive a restart or failure? |
| Security | Who may view, create, update or cancel each type of record? |
| Privacy | Which personal information is necessary, and how should it be protected? |
| Maintainability | How will the team change booking rules safely? |
| Operability | How will staff know that booking or notification processing is failing? |
| Cost | What level of infrastructure and operational effort is reasonable for the first release? |

Then compare two candidate designs. One should be simpler and less expensive; the other may provide additional capacity or redundancy. Explain which requirements make the extra complexity worthwhile—or why it is not yet justified.

### Worked answer guidance

A strong answer might say that the system must prevent duplicate confirmed bookings for the same slot. This is a correctness requirement, not merely a performance target. Confirmed appointments must be durably stored. Patient records must be protected by server-side access checks. Notification failure should be visible but should not silently reverse a valid booking.

For the first release, one well-structured backend application and a persistent database may be sufficient. Additional application instances or regional replication should be considered when actual availability, traffic or recovery requirements justify them.

The answer should make assumptions explicit. A small private clinic and a national health service do not have identical operating requirements.

## Common mistakes and how to correct them

**Mistake: treating every quality attribute as equally important.** A product must prioritise. The most important quality depends on the user's task and the consequences of failure.

**Mistake: using averages as the whole performance story.** A good average can hide very slow requests. Later lessons introduce percentiles and workload measurement.

**Mistake: confusing availability with correctness.** A service can respond while returning incorrect or unauthorised data.

**Mistake: promising perfect availability.** Every architecture has failure modes and operating costs. State realistic objectives and recovery plans.

**Mistake: writing unmeasurable requirements.** “Fast, secure and scalable” does not tell engineers how to design or test the system.

**Mistake: recording a decision without alternatives.** Future engineers need to understand why the choice was made and when it should be revisited.

## Knowledge check with answer guidance

**How is a functional requirement different from a quality attribute?**

A functional requirement describes what the system does. A quality attribute describes a characteristic of how well or under what conditions it provides that behavior.

**What is the difference between latency and throughput?**

Latency measures how long an operation takes. Throughput measures how much work is completed in a unit of time.

**Can a service be available but unreliable?**

Yes. It may respond to requests while returning incorrect results or violating business rules.

**Why is durability important for a confirmed booking?**

Because the system promises that the accepted booking will remain recorded according to its stated storage and recovery guarantees.

**Why can a cache create a consistency problem?**

A cached copy may not reflect the latest update. The product must define which data may be stale and for how long, if at all.

**What should an ADR contain?**

The context, decision, alternatives, consequences and conditions under which the decision should be reconsidered.

## Key terminology

| Term | Meaning |
|---|---|
| Quality attribute | A characteristic of how well a system provides its capabilities |
| Latency | Time taken for an operation |
| Throughput | Amount of work completed per unit time |
| Concurrency | Work in progress at the same time |
| Scalability | Ability to handle growth in demand |
| Reliability | Ability to perform required behavior correctly over time |
| Availability | Whether a service is usable when required |
| Durability | Data persistence according to stated guarantees |
| Consistency | Rules governing what readers can observe about data |
| Maintainability | Ease of understanding and changing a system |
| Operability | Ease of deploying, observing, diagnosing and recovering a system |
| Trade-off | A decision where improving one concern affects another |
| ADR | A record explaining an architecture decision and its consequences |

## Chapter 1 review

You have now learned four foundational ideas:

1. A system is a set of related parts that work together to achieve a purpose.
2. A system becomes easier to reason about when responsibilities and data ownership are clear.
3. Architecture views and interfaces communicate how parts fit together and interact.
4. Quality attributes define the conditions under which a system is acceptable, and architecture requires explicit trade-offs.

You should now be able to look at a small product idea, identify its boundary and major responsibilities, trace one important interaction and explain which qualities its design must protect.

The next chapter follows a request across the web and network infrastructure. After that, the course will teach requirements analysis, workload estimation, APIs, data and the mechanisms needed to build dependable systems.

## Further reading and references

- [ISO/IEC 25010:2023 — Product Quality Model](https://www.iso.org/standard/25010): an international reference model for specifying, measuring and evaluating software product quality. The lesson introduces quality attributes at a beginner level; consult the standard for its formal model and definitions.
- [Google Site Reliability Engineering — Introduction](https://sre.google/sre-book/introduction/): describes production-service responsibilities including availability, latency, performance, efficiency, monitoring, emergency response and capacity planning.
