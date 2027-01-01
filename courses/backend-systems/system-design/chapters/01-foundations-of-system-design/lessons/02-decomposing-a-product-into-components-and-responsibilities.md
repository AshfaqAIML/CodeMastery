---
lesson_id: SYSTEM-DESIGN-CH01-L02
title: "Decomposing a Product into Components and Responsibilities"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "beginner"
estimated_minutes: 70
order: 2
tags: "system-design,components,modularity,architecture"
---

# Decomposing a Product into Components and Responsibilities

## Lesson summary

A system can become difficult to understand when every part is responsible for everything. Decomposition is the process of dividing a product into smaller responsibilities and deciding how those parts cooperate.

This lesson teaches you how to identify components, distinguish logical responsibilities from deployment units, use separation of concerns, recognise cohesion and coupling, and assign clear ownership of important data.

We will use a course-registration platform as the main example.

## Why this lesson matters

Imagine a registration application where one large function handles sign-in, course search, seat availability, payment, enrolment and email notifications.

The first version might work. But as the product grows, a change to payment could accidentally affect course search. A notification failure could prevent a student from registering. Engineers may struggle to identify which part is responsible for an incorrect enrolment.

The problem is not simply that the code is long. The deeper problem is that responsibilities are mixed together.

A well-decomposed system makes responsibilities easier to understand, test, change and operate. However, dividing a system into too many parts also creates communication and operational costs. Good decomposition is deliberate, not automatic.

## Learning objectives

By the end of this lesson, you should be able to:

1. Explain component, module, subsystem and service.
2. Apply separation of concerns to a product problem.
3. Explain cohesion and coupling in practical language.
4. Group responsibilities around capabilities that belong together.
5. Assign clear ownership of important data and business rules.
6. Recognise when creating a separate service is unnecessary.

## The basic idea: give each part a clear job

A component is a part of a system that performs a recognisable responsibility.

For example, a course-registration product may need to:

- identify students;
- display course information;
- check whether a course has open seats;
- create an enrolment;
- collect or record payment;
- send a confirmation notification.

At first, these are product capabilities rather than technology components. We should understand what the product does before deciding how to organise its software.

A simple responsibility list might look like this:

| Responsibility | Question it answers |
|---|---|
| Identity | Who is making the request? |
| Course catalogue | Which courses can be viewed? |
| Enrolment | Is the student registered for a course? |
| Payment | Has the required payment been accepted or recorded? |
| Notification | What confirmation should be sent? |

The purpose of this list is not to force five separate servers. It is to make the work visible.

## Component, module, subsystem and service

These words are related, but they describe different levels or aspects of organisation.

**Module:** A named part of code that groups related functions, data or types. A module may exist inside one application and may not be independently deployable.

**Component:** A part of a system that has a defined responsibility and communicates through an interface. It may contain one or more modules.

**Subsystem:** A larger group of related components that collectively provide a major capability.

**Service:** A capability offered to another part of the system through an interface. A service may run inside one application or as a separately deployed process.

For example, an enrolment module inside a single backend application may provide an enrolment service to other modules. It does not have to be a microservice.

A common beginner mistake is to assume that every responsibility needs its own server. That is not true. Logical separation and physical deployment are separate decisions.

## Separation of concerns

**Separation of concerns** means keeping responsibilities that serve different purposes understandable and appropriately distinct.

Consider a registration operation.

The application may need to verify the student's identity, check course eligibility, reserve a seat and record enrolment. Sending an email is another responsibility.

It is helpful to separate these concerns because they have different rules and may change for different reasons.

For example:

- Eligibility rules may change when the university updates its policy.
- Course descriptions may change when the catalogue team updates information.
- Payment integration may change when the payment provider changes.
- Email templates may change when the communication team updates wording.

If all of these responsibilities are tangled together, a change in one area can create accidental effects elsewhere.

Separation does not mean that the parts never communicate. They must communicate to deliver the overall product. The goal is to make those interactions explicit and manageable.

## Cohesion and coupling

Two useful ideas help us evaluate a component boundary.

### Cohesion: how well the responsibilities belong together

**Cohesion** describes how closely the work inside a component relates to its main purpose.

A course-catalogue component that manages course titles, descriptions, schedules and published catalogue information has a reasonably clear purpose.

A component that manages course descriptions, sends emails, calculates payroll and processes refunds has unrelated responsibilities. It is difficult to explain what that component is primarily for.

A useful question is:

> Can I describe the component's responsibility in one clear sentence?

The sentence should be meaningful. “This component does many backend things” is not a clear responsibility.

### Coupling: how strongly components depend on one another

**Coupling** describes the degree of dependency between components.

Some coupling is necessary. An enrolment component must know which course a student is attempting to join. But unnecessary coupling makes changes harder.

Suppose the catalogue component directly reads and modifies internal tables owned by the enrolment component. A change to the enrolment table may unexpectedly break catalogue behavior.

A clearer arrangement is for the enrolment component to expose a defined interface or data contract. Other components use that contract instead of relying on internal implementation details.

The goal is not zero coupling. A useful system is made of cooperating parts. The goal is to keep dependencies clear, limited and intentional.

### A practical comparison

| Design | Cohesion | Coupling | Likely consequence |
|---|---|---|---|
| One component handles unrelated registration, billing and email work | Low | Often high | Changes are difficult to isolate |
| Separate responsibilities with clear interfaces | Higher | More controlled | Easier to reason about and test |
| Every small function becomes a remote service | May be high locally | Network coupling becomes high | Deployment and operations become expensive |

The final row is important. Splitting code into many services does not automatically create a better design. The communication between services may become more difficult than the original problem.

## A repeatable method for decomposing a product

Use the following method before drawing a detailed architecture.

### Step 1: List the user-visible capabilities

Start with what the product must do, not with the tools you want to use.

For course registration:

- sign in;
- browse courses;
- check eligibility;
- register for a course;
- pay a fee when required;
- receive confirmation;
- view registration status.

### Step 2: Identify the rules behind those capabilities

Look for business rules that must remain correct.

Examples:

- A student cannot register for a course if the prerequisites are not satisfied.
- A course cannot accept more students than its allowed capacity.
- A student must not have duplicate active registrations for the same course.
- A payment failure must not be treated as a successful paid registration.

These rules help reveal which responsibilities belong together.

### Step 3: Group related responsibilities

Group work that shares the same purpose, rules or data.

A possible grouping is:

| Candidate component | Main responsibilities |
|---|---|
| Identity integration | Obtain identity information and establish the signed-in user context |
| Course catalogue | Publish and retrieve course information |
| Enrolment | Apply eligibility and capacity rules; maintain enrolment state |
| Payment integration | Create payment attempts and record provider outcomes |
| Notification | Prepare and deliver confirmation messages |

This is a logical responsibility map. A first version may implement these as modules inside one backend application.

### Step 4: Give every important piece of data an owner

Data ownership means deciding which component is responsible for the authoritative version of a particular fact.

For example:

- The catalogue component owns published course information.
- The enrolment component owns registration status and seat allocation.
- The payment integration records payment outcomes from the payment provider.
- The notification component tracks its delivery attempts, but it should not become the authority for whether enrolment exists.

Why is this important?

Suppose the notification component says, “Registration confirmed,” but the enrolment record does not exist. Which information should the system trust?

The notification is a message about the result. The enrolment record is the authoritative business state for registration.

A component may store a copy of information for performance or reporting, but a copy should not silently become a second source of truth.

### Step 5: Define how components communicate

A component should not require another component to understand all of its private implementation details.

It should provide a clear interface. The interface might be a function boundary inside an application, an API over a network, or an event that announces something has happened.

For example:

- The enrolment component asks the catalogue component whether the course is open.
- The enrolment component records a successful registration.
- The notification component receives a registration-confirmed event and prepares a message.

We will study architecture views and communication paths in the next lesson. APIs and events receive their own detailed chapters later.

### Step 6: Trace success and failure

Do not stop after drawing the normal path.

Ask:

- What happens if the payment provider is unavailable?
- What happens if the email provider rejects a message?
- What happens if a student submits the registration request twice?
- What happens if two students attempt to take the final seat?

A good component boundary makes it easier to identify which part must enforce each rule and which part reports the result.

## Worked example: course registration

Consider a student registering for a course with limited seats.

### A first responsibility map

    Student
       |
       v
    Registration application
       |
       +------ Identity check
       |
       +------ Course catalogue
       |
       +------ Enrolment rules and records
       |
       +------ Payment integration
       |
       +------ Notification

The map tells us which responsibilities are involved. It does not claim that each line is a separate machine.

### Trace the successful registration

1. The student selects a course.
2. The application obtains the student's identity context.
3. The enrolment responsibility checks eligibility.
4. The system checks whether a seat can be reserved.
5. If a fee is required, the payment process is started and its outcome is recorded.
6. The enrolment state is confirmed according to the product's business rules.
7. A notification is requested.
8. The student sees the registration result.

This list is deliberately simplified. A production design must define exactly when a seat is held, when payment is authorised or captured, what happens after a timeout and how an unsuccessful registration releases a reservation. Those deeper questions are studied in later chapters.

### Trace two failure cases

**Failure A: email delivery fails.**

The registration may still be valid. The system should record that the notification failed or needs retry rather than silently deleting the enrolment. This suggests that notification delivery is not the authority for registration state.

**Failure B: two students request the last seat.**

Both requests may initially observe one seat remaining. If the system only checks the number and then separately writes a registration, both could be accepted. The capacity rule must be protected by an appropriate atomic operation or coordination mechanism. The enrolment responsibility is the natural place to own that invariant.

### Should every responsibility become a microservice?

No. A small university application maintained by one team may be easier to build as one backend with well-separated modules.

A separately deployed service may be justified later if a capability needs independent scaling, security isolation, release ownership or a distinct operational lifecycle. But the team must also pay for network communication, deployment, monitoring, testing and failure handling.

Start by designing clear logical boundaries. Decide deployment boundaries only after understanding the workload and constraints.

## Boundary tests: is this a good component?

Use these questions when reviewing a proposed component:

1. **Purpose test:** Can its responsibility be explained clearly?
2. **Change test:** Do the things inside it tend to change for related reasons?
3. **Ownership test:** Is it clear which important data or business rules it owns?
4. **Interface test:** Can other components use it without depending on its private details?
5. **Failure test:** Is it clear what happens if this component becomes unavailable?
6. **Cost test:** Does separating it create enough benefit to justify communication and operational overhead?

A boundary is a design hypothesis, not a law. Real systems evolve, and boundaries should be revisited when evidence shows they are causing problems.

## Topic-specific visual

![A layered decomposition of interface, domain responsibilities, owned data and external dependencies.](../assets/svg/02-decomposing-a-product-into-components-and-responsibilities.svg)

**Figure 1.2:** A product is decomposed into interface, domain responsibilities, data ownership and external dependencies. The layers represent logical responsibilities, not necessarily separate servers.

Use this diagram as a teaching aid. Explain every label and relationship. In particular, distinguish logical responsibility from deployment, and distinguish design trade-offs from measured performance results.

## Practical activity: decompose a booking application

Design a simple appointment-booking product for a clinic.

Users should be able to:

- view available appointment slots;
- book an appointment;
- cancel an appointment;
- receive a confirmation;
- allow staff to view the daily schedule.

Create a table with these columns:

| Component | Responsibility | Data it owns | Other parts it depends on |
|---|---|---|---|
| Example: Appointment management | Enforces booking and cancellation rules | Appointment state | Availability information |

Your table should contain between four and six logical components. Do not create a component solely because a noun appears in the product description.

Then answer:

- Which component must prevent two patients from taking the same slot?
- Should the email component decide whether an appointment is booked?
- Could the first version run as one backend application with separate modules?
- What would justify splitting one module into its own deployed service later?

### Worked answer guidance

A reasonable decomposition includes identity/access, appointment management, schedule/availability, patient records or profile, and notification.

Appointment management should own appointment state and enforce the rule that a slot cannot be confirmed twice. The notification component should own delivery attempts, not appointment truth. A single backend application can contain these modules. Independent deployment might become useful if a component has a distinct scaling, security or ownership requirement, but it should be justified with evidence.

Different decompositions can be acceptable. The important criteria are clear responsibility, data ownership, interfaces and failure behavior.

## Common mistakes and how to correct them

**Mistake: one component per noun.** A product brief may contain the words user, task, project and comment. That does not prove that four independent services are needed. Group responsibilities based on behavior, ownership and change.

**Mistake: one giant component.** Putting every rule in one place makes changes and testing difficult. Separate concerns logically even when they remain in one application.

**Mistake: too many network services too early.** Each remote boundary introduces latency, deployment and failure concerns. Begin with the simplest deployment shape that can support clear internal boundaries.

**Mistake: shared ownership of critical data.** If two components can independently modify the authoritative status of an enrolment, disagreements become likely. Assign an owner and expose a controlled interface.

**Mistake: drawing only the happy path.** A design that has no explanation for payment failure, duplicate requests or unavailable dependencies is incomplete.

## Knowledge check with answer guidance

**Why is separation of concerns useful?**

It keeps different responsibilities understandable and reduces accidental interference when one area changes. It does not require every concern to run on a separate machine.

**What is cohesion?**

It is how strongly the responsibilities inside a component relate to its main purpose. A component with one clear purpose generally has better cohesion than a component handling unrelated work.

**What is coupling?**

It is the degree to which one component depends on another. Some coupling is required, but unnecessary dependency on internal details makes change and failure harder to manage.

**Does a service always mean a microservice?**

No. A service describes a provided capability. It can exist inside a single application or be deployed independently.

**Why should one component own an important business rule?**

Clear ownership reduces conflicting decisions and gives the team a place to enforce, test and observe the rule.

## Lesson summary

- Decomposition makes a system easier to understand by grouping related responsibilities.
- Modules, components, subsystems and services describe different forms or levels of organisation.
- Separation of concerns keeps different kinds of work distinct.
- Cohesion asks whether responsibilities belong together; coupling asks how strongly parts depend on one another.
- Logical component boundaries do not require separate servers.
- Important data and business rules need clear ownership.
- A good boundary has a purpose, a clear interface and understood failure behavior.
- Microservices are a deployment and architecture decision, not the automatic result of decomposition.

## Key terminology

| Term | Meaning |
|---|---|
| Module | A named grouping of related code or data |
| Component | A part of a system with a defined responsibility |
| Subsystem | Related components providing a larger capability |
| Service | A capability made available through an interface |
| Separation of concerns | Keeping different responsibilities appropriately distinct |
| Cohesion | How closely the responsibilities inside a part belong together |
| Coupling | How strongly one part depends on another |
| Data ownership | Responsibility for the authoritative version of important data |
| Source of truth | The authoritative place or component for a fact |
| Business invariant | A rule that must remain true for the product to be correct |
| Microservice | A separately deployable service in a microservice architecture |

## Further study

Review the next lesson on architecture views and interfaces. It shows how to communicate the boundaries created here. The later chapters on databases, API contracts, microservices and distributed systems will deepen the concepts without requiring you to use those technologies prematurely.

## Further reading and references

- [C4 Model — Abstractions](https://c4model.com/abstractions): explains the relationships among software systems, containers, components and code elements.
- [C4 Model — Component Diagrams](https://c4model.com/diagrams/component): shows how to describe the responsibilities inside one application or container.
