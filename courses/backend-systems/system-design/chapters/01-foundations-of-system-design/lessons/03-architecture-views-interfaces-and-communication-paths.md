---
lesson_id: SYSTEM-DESIGN-CH01-L03
title: "Architecture Views, Interfaces and Communication Paths"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "beginner"
estimated_minutes: 75
order: 3
tags: "system-design,architecture-diagrams,interfaces,communication"
---

# Architecture Views, Interfaces and Communication Paths

## Lesson summary

An architecture diagram is useful when it answers a clear question. A diagram for a product manager may show users and external systems. A diagram for a backend engineer may show applications, databases and interfaces. A diagram for an operations engineer may show machines, networks and deployment locations.

This lesson introduces several architecture views and teaches you how to trace requests and data across component boundaries. You will also learn what an interface or contract should communicate and why a request-response interaction differs from an event.

## Why this lesson matters

A vague diagram can create the illusion that a design is understood.

Consider this drawing:

    App → Backend → Database

It is not wrong, but it leaves many questions unanswered:

- What is the app responsible for?
- What happens inside the backend?
- Does the backend own the data?
- Which requests are sent?
- Is the database an external dependency or part of the deployed application?
- What happens if the backend cannot reach the database?

A useful architecture view adds only the detail needed to answer the question being investigated. More detail is not automatically better.

## Learning objectives

By the end of this lesson, you should be able to:

1. Explain why one system may need several architecture views.
2. Distinguish a context view, container view, component view and deployment view.
3. Draw clear components, boundaries and labelled relationships.
4. Explain an interface as an agreement between communicating parts.
5. Trace a simple request-response path.
6. Distinguish request-response communication from event-based communication.
7. Identify common diagramming mistakes.

## A diagram should answer a question

Before drawing, write the question that the diagram must answer.

Examples:

- Which people and external systems interact with this product?
- What are the main applications and data stores?
- Which component owns the enrolment rule?
- How does a browser request reach the database?
- Which processes run in each deployment environment?
- What happens if the payment provider is unavailable?

Each question requires a different level of detail.

A diagram that tries to answer every question at once often becomes crowded and confusing.

## Four useful architecture views

### Context view: where does the system sit?

A **system context view** shows the system being designed, the people or systems that interact with it, and the important external dependencies.

For a clinic-booking system:

    Patient ─────────────┐
                        v
    Clinic Staff ───> [Clinic Booking System] <── Identity Provider
                        |
                        v
                   Email Provider

The diagram tells a reader:

- patients and staff use the system;
- the system depends on an identity provider;
- the system may send messages through an email provider.

It does not explain internal modules or database tables. That is not its purpose.

Use a context view when discussing system scope, stakeholders and external dependencies.

### Container view: what are the main runnable parts?

A **container view** shows the major applications, processes and data stores that make up the system. Here, the word container is a logical architecture term for a separately running application or data store; it does not necessarily mean a Docker container.

A simple arrangement might be:

    Patient / Staff browser
             |
             v
       Web application
             |
             v
       Backend application
          /       \
         v         v
    Booking DB   Identity provider
          |
          v
    Notification worker
          |
          v
     Email provider

The purpose is to show the larger technical building blocks and how they communicate.

This view is useful when choosing where major responsibilities live. It still does not need to show every class or function.

### Component view: what happens inside one application?

A **component view** opens one application and shows its main internal responsibilities.

For example, a backend application might contain:

    Backend application
       |
       +-- Identity / access module
       |
       +-- Appointment module
       |
       +-- Availability module
       |
       +-- Notification module
       |
       +-- Data-access module

The components may be modules inside one deployable application. The diagram does not imply that each module runs on a separate machine.

Use this view when discussing separation of concerns, ownership and internal dependencies.

### Deployment view: where does software run?

A **deployment view** maps software to the infrastructure where it runs.

For example:

    User device
        |
        | Internet
        v
    Public entry point
        |
        v
    Application host
        |
        +------ Database host
        |
        +------ External identity provider

A more detailed deployment diagram might show multiple application instances, network zones, regions or availability zones. Those details belong to later chapters.

Use a deployment view when the question concerns hosting, network placement, redundancy, access or operational responsibility.

### Choose the view by the question

| View | Main question | Typical contents |
|---|---|---|
| Context | Who and what interacts with the system? | System, people, external systems |
| Container | What are the major running parts? | Web app, backend process, database, broker |
| Component | What responsibilities exist inside one part? | Modules, interfaces, internal dependencies |
| Deployment | Where does each part run? | Hosts, network zones, regions, deployed processes |

The views describe the same system at different levels. They should agree with one another, but they do not need to contain the same information.

## Components and connectors

A diagram needs a small, consistent visual language.

A **component box** represents a part of the system. Label it with a meaningful name and, when necessary, a short responsibility.

An **arrow** represents a relationship or flow. Do not assume that every arrow means the same thing. Label it when the meaning is important.

Examples of labels include:

- submits reservation request;
- reads course details;
- publishes appointment-confirmed event;
- sends email through provider;
- stores appointment record.

A **system boundary** can be shown using a larger enclosing box. External actors and systems are placed outside it.

A diagram should not require a reader to guess whether an arrow means data access, a network request, a dependency or a sequence of events.

## Interfaces and contracts

An **interface** describes how one part of a system can use a capability provided by another part without needing to know every internal implementation detail.

A **contract** makes the expectations of that interaction explicit.

For a booking capability, an interface might specify:

| Contract item | Example |
|---|---|
| Purpose | Request an appointment booking |
| Input | Patient identifier and selected slot |
| Output | Booking identifier and current state |
| Rejection cases | Slot unavailable, invalid patient, duplicate request |
| Permission | Only an authorised patient or staff member |
| Timing | The caller receives a result or a clearly defined pending state |

The interface is more than a function or endpoint name. It includes the shape and meaning of the interaction.

A contract helps two parts evolve independently. The booking application can change its internal database representation as long as it continues to satisfy the contract expected by its clients.

However, an interface does not automatically make a system reliable. The designer must still define timeouts, authentication, compatibility, duplicate behavior and failure responses.

The API chapter later explains these concerns in detail.

## Request-response communication

A request-response interaction occurs when one component asks another component to do something or return information, and the second component sends a response.

For example, a browser requests a list of appointments:

    Browser
       |
       | Request: list available slots
       v
    Booking backend
       |
       | Query availability
       v
    Availability component
       |
       | Response: available slots
       v
    Booking backend
       |
       | Response to browser
       v
    Browser displays slots

This interaction is useful when the caller needs a result to continue its current work.

The response may be successful or unsuccessful. A well-designed contract communicates what happened.

A request can also fail before the caller receives a response. For example, the backend may finish an operation but the network may disconnect before the browser receives the result. The absence of a response does not always prove that the operation did not happen. Later chapters cover retry safety and idempotency.

## Event-based communication

An **event** is a record or message that announces something that has happened.

For example:

    Appointment confirmed
             |
             v
       Event published
          /       \
         v         v
    Notification  Analytics
       worker      consumer

The booking component may publish an appointment-confirmed event after the business state changes. A notification worker can react by preparing a message. An analytics process can update reporting data.

The original component does not necessarily wait for every consumer to finish before completing the user's request.

This can reduce direct dependencies, but it also introduces questions:

- Can the same event be delivered more than once?
- Can a consumer process it later?
- What if a consumer is unavailable?
- Does the event need ordering?
- How will the system identify a failed message?

These are not reasons to avoid events. They are reasons to understand their behavior before using them.

### Request-response and event comparison

| Aspect | Request-response | Event-based communication |
|---|---|---|
| Main meaning | Ask for an action or result now | Announce that something happened |
| Caller behavior | Often waits for a response | Publisher may continue after publishing |
| Coupling | Caller knows which interface it invokes | Publisher can be less aware of individual consumers |
| Timing | Often part of the immediate user interaction | Often processed later |
| Important risks | Timeout, dependency latency, retry ambiguity | Duplicate delivery, delay, ordering, consumer failure |

An architecture may use both styles. A booking request can receive an immediate response while a confirmation event triggers notification and reporting work.

## Worked example: two views of a learning platform

Imagine an online learning platform where students browse courses, enrol, read lessons and track progress.

### View A: context

    Student ───────────┐
                       v
    Instructor ───> [Learning Platform] <── Identity Provider
                       |
                       v
                 Email Provider

This view is suitable for a discussion with stakeholders. It shows who uses the platform and which external providers it depends on.

### View B: main technical parts

    Student browser
          |
          v
    Web application
          |
          v
    Backend application
       /       |        \
      v        v         v
    Course   Enrolment  Progress
    data      records    records
                         |
                         v
                   Event publisher
                         |
                         v
                 Notification worker

This view adds internal capabilities and the main data responsibilities.

### Trace a lesson-progress update

1. The student opens a lesson in the browser.
2. The browser requests the lesson and progress information.
3. The backend checks the student's access.
4. The backend returns the lesson and current progress.
5. The student marks the lesson complete.
6. The browser sends a progress-update request.
7. The backend validates the update and stores the new progress state.
8. If appropriate, the backend publishes a progress-completed event.
9. Other components may react to the event, for example updating a completion notification or reporting view.

A diagram is useful only when its arrows and labels match this actual behavior.

## Read a diagram critically

When someone gives you an architecture diagram, ask:

**What is the scope?** Is the diagram showing the whole product, one application or a single request?

**What do the boxes represent?** Are they modules, processes, databases or external systems?

**What do the arrows mean?** Do they represent requests, events, data access, deployment dependencies or something else?

**Who owns the data?** Does a box own a record, or is it reading a copy from somewhere else?

**What is missing?** Are identity, permissions, external providers and failure paths relevant to the question?

**What is not shown?** A simplified diagram may intentionally omit details. That is acceptable when the omission is clear.

## Common diagramming mistakes

- **One giant diagram:** It contains users, classes, cloud resources, tables, protocols and deployment details at the same time. Split it into views.
- **Unlabelled arrows:** Readers cannot tell what is communicated. Label important interactions.
- **Ambiguous boxes:** The diagram does not say whether a box is a module, application, database or external service. Add a type or responsibility.
- **Missing system boundary:** Readers cannot distinguish owned parts from dependencies.
- **False deployment assumptions:** A component diagram is interpreted as proof that every component runs on a separate server.
- **Only the happy path:** A design review cannot identify what happens when a critical dependency fails.

## Topic-specific visual

![A labelled request path across browser, API, domain component, data interface and external service.](../assets/svg/03-architecture-views-interfaces-and-communication-paths.svg)

**Figure 1.3:** A labelled interaction path from the browser through the API and domain component to data and an external dependency.

Use this diagram as a teaching aid. Explain every label and relationship. In particular, distinguish logical responsibility from deployment, and distinguish design trade-offs from measured performance results.

## Practical activity: draw two views of the same system

Use a small appointment-booking platform.

The platform allows a patient to search available appointments, reserve a slot, cancel a reservation and receive confirmation. Staff can view the daily appointment schedule.

Create two diagrams.

**Diagram A — Context view**

Include:
- patients;
- clinic staff;
- the booking system;
- identity provider, if external;
- notification provider, if external.

**Diagram B — Main technical view**

Include:
- browser or mobile interface;
- backend application;
- appointment/availability responsibility;
- appointment data store;
- notification worker or provider.

Label the important interactions. Use a different visual style or a legend to distinguish request-response from event-based communication.

Then write a short paragraph that answers:

1. What question does each diagram answer?
2. Which responsibilities are inside the system?
3. Which dependencies are external?
4. What happens if the notification provider is unavailable after a booking succeeds?

### Worked answer guidance

The context view shows patients and staff using the system and identifies external identity or notification providers. The technical view shows the web client, backend, appointment responsibility, data store and notification path.

A notification provider failure should not automatically erase a valid appointment. The system should preserve appointment state and track notification delivery separately. This illustrates why a diagram should reflect responsibilities and ownership, not just the order of boxes.

## Knowledge check with answer guidance

**What question does a context view answer?**

It explains the system's purpose and the people or external systems that interact with it. It is not intended to show every internal module.

**Does a container view mean that every part must be a Docker container?**

No. In architecture discussions, a container may mean a logical runnable application or data store. It is not necessarily a particular packaging technology.

**When should you use a component view?**

When you need to understand internal responsibilities and dependencies inside one application or major part of the system.

**What should an arrow communicate?**

It should show a relationship or flow. If the type of interaction matters, label it, for example as a request, event, query or data transfer.

**How does an event differ from a request?**

A request asks for an action or response. An event announces that something has happened. Consumers may process an event later.

**Can two diagrams of one system show different information?**

Yes. They are different views with different purposes. They should remain consistent, but do not need identical detail.

## Key terminology

| Term | Meaning |
|---|---|
| Architecture view | A representation focused on a particular question |
| Context view | Shows a system and its users/external dependencies |
| Container view | Shows major runnable applications and data stores |
| Component view | Shows internal responsibilities and dependencies |
| Deployment view | Shows where software runs |
| Interface | The way one part exposes a capability to another |
| Contract | The agreed behavior, inputs, outputs and constraints of an interface |
| Request-response | A communication pattern where a requester receives a response |
| Event | A message announcing that something happened |
| Consumer | A component that receives or processes a message or event |
| Dependency | A part or service needed by another part |

## Lesson summary

- A diagram should answer a specific question.
- Context, container, component and deployment views represent different levels of detail.
- Boxes, boundaries and arrows need clear meanings.
- Interfaces define how components use capabilities without depending on private implementation details.
- Request-response is useful when a caller needs a result; events announce facts that consumers may process later.
- One system can use several views and several communication styles.
- Good diagrams make assumptions and responsibilities visible rather than hiding them.

## Further study

The course outline points to architecture resources and protocol standards for later chapters. Continue to the next lesson to study quality attributes and how they influence architectural choices.

## Further reading and references

- [C4 Model — Introduction](https://c4model.com/introduction): overview of the architecture-diagramming approach.
- [C4 Model — System Context Diagram](https://c4model.com/diagrams/system-context): guidance for the broad system view.
- [C4 Model — Container Diagram](https://c4model.com/diagrams/container): guidance for applications and data stores inside a system.
- [C4 Model — Component Diagram](https://c4model.com/diagrams/component): guidance for zooming into a container when extra detail is useful.
