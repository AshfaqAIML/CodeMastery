---
lesson_id: SYSTEM-DESIGN-CH01-L01
title: "What Is a Software System and Why Design It?"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "beginner"
estimated_minutes: 65
order: 1
tags: "system-design,software-systems,architecture,requirements"
---

# What Is a Software System and Why Design It?

## Lesson summary

System design is the work of deciding how the parts of a software product should fit together so that the product can meet its goals. It is not a contest to use the largest number of technologies, and it is not simply the act of drawing boxes and arrows.

In this lesson, we begin with a small task-list program and gradually turn it into a shared product. Along the way, we define a software system, identify its boundary and external actors, distinguish requirements from implementation choices, and introduce the qualities that make a system useful in real conditions.

## Why this lesson matters

A beginner can write a function that saves a task. A system designer must ask a larger set of questions:

- Who is allowed to create, read, update or delete that task?
- Where is the task stored, and will it still exist after a restart?
- What happens when two people edit the same task?
- How does a phone communicate with the software running elsewhere?
- What should happen if the network, application or storage system is unavailable?
- How can the product be changed without breaking existing users?

These questions are not extra decoration around programming. They influence the structure of the software itself.

## Learning objectives

By the end of this lesson, you should be able to:

1. Explain what a system and a software system are.
2. Distinguish an application, a system, a component and an external dependency.
3. Draw a basic system boundary and identify actors.
4. Explain the client, server, request and response roles at an introductory level.
5. Separate a requirement from a technology choice.
6. Explain why reliability, performance, security and maintainability matter.

## Start with a familiar problem: TaskTracker

Imagine that you write a small program called TaskTracker. It allows one person to record a few tasks:

| Task | Status |
|---|---|
| Study system design | Not started |
| Complete an assignment | In progress |
| Buy groceries | Complete |

The program runs on your laptop. It stores the tasks in a local file.

For one person, this may be enough. You open the program, add a task, and view the list later. The program has a limited environment: one user, one computer and a small amount of data.

Now imagine that your friends want to use TaskTracker. Then a college club wants to use it. Later, a company wants every employee to use it.

The purpose has not changed: people still want to manage tasks. But the environment has changed substantially.

### What changes when the product becomes shared?

**More users.** Many people may use the product at the same time. The design must decide how each person's tasks are identified and protected.

**Shared data.** Two users may look at the same task or edit a shared project. The system needs rules for handling simultaneous changes.

**Persistent storage.** A laptop restart must not erase the company's task records. The product needs a reliable way to store and retrieve data.

**Remote access.** Users may be in different buildings, cities or countries. Their devices need a communication path to the software that processes their requests.

**Security.** A user should not be able to read another user's private tasks merely by changing an identifier in a request.

**Performance.** A task list that takes several seconds to open may be frustrating, especially when many users are active.

**Failure handling.** A server can stop, a network can disconnect, storage can become unavailable, and an external service can reject a request.

The original program answered the question, “How can one person save a task?” The larger product must answer, “How can many authorised people manage their tasks safely and dependably?”

That change in the question is the reason system design exists.

## What is a system?

A **system** is a collection of related parts that work together to achieve a purpose.

A school is a system: students, teachers, classrooms, schedules, administration and learning materials contribute to an overall purpose.

A restaurant is a system: customers, cooks, ingredients, payment, orders and delivery or service all work together.

A software system follows the same broad idea, but its parts include software, data, computers, networks, storage and people who operate or use the product.

A useful definition is:

> A software system is an organised set of software components, data and supporting resources that work together to provide a defined capability to users or other systems.

The important words are **work together** and **provide a defined capability**. A collection of unrelated scripts is not automatically one system. The parts must contribute to a shared purpose and have some way to coordinate.

### Application versus system

An **application** is software that provides a user-facing or business capability. A mobile banking app, a learning website and a task manager are applications.

The **system** includes the application and the supporting parts required to make its capability work.

For example, a chat application may depend on:

- a mobile or web interface;
- backend software that receives and processes messages;
- storage that keeps message history;
- a notification mechanism;
- identity and access-control capabilities;
- network and hosting infrastructure;
- monitoring and operational procedures.

A user may see only the chat screen. The system designer must consider the complete arrangement that makes the screen work.

### Component, subsystem and service

A **component** is a part of a system with a recognisable responsibility. A component might validate a request, manage a user's profile or store uploaded files.

A **subsystem** is a group of related components that work together to provide a larger capability. A payment subsystem might include payment-intent handling, provider communication and payment-status tracking.

A **service** is a capability provided through an interface. The word is used in different ways in software engineering. It may describe a logical part inside one application or a separately deployed network process. At this stage, do not assume that every service must be a microservice or run on a different computer. Deployment choices come later.

These terms are related, but they are not interchangeable:

| Term | Beginner-friendly meaning | Example |
|---|---|---|
| Application | The software product or user-facing program | TaskTracker |
| System | All cooperating parts needed to deliver the product | TaskTracker plus backend, storage and supporting infrastructure |
| Component | A part with a defined responsibility | Task validation |
| Subsystem | Related components grouped into a larger capability | Task management |
| Service | A capability made available through an interface | Notification service |

## Define the system boundary

A **system boundary** describes what is included in the system being designed and what is outside it.

A boundary is not necessarily a physical wall or a single server. It is a scope decision.

For TaskTracker, the boundary might include:

- the web interface maintained by the product team;
- the backend application;
- the task database;
- the notification worker.

External actors and dependencies might include:

- people using the product;
- an identity provider used for sign-in;
- an email provider;
- the public internet;
- an organisation's existing employee directory.

A context view can be written as:

    Employees ───────┐
                     v
    Administrators → TaskTracker System ← Identity Provider
                     |
                     v
               Email Provider

This simple diagram tells us who interacts with TaskTracker and which external systems it relies on. It does not yet explain internal implementation. That is intentional.

### Why boundaries matter

A designer needs to know what they can change and what they must integrate with.

Suppose TaskTracker uses an external identity provider. The product team may control how TaskTracker checks permissions, but it may not control how the provider stores passwords or operates its authentication infrastructure.

The identity provider is therefore an external dependency. Its availability, latency, limits and security behavior still affect TaskTracker.

A boundary also prevents a design from expanding without control. When someone asks to add payroll, messaging, video meetings and accounting to a task manager, the team should reconsider the product's purpose and scope rather than automatically adding every requested feature.

### Boundary questions

Before drawing a detailed architecture, ask:

1. Who uses the system?
2. What outcomes does the system provide?
3. Which software and data are maintained by the team?
4. Which capabilities are supplied by external organisations?
5. Which responsibilities are explicitly outside the current design?

A clear boundary makes later architecture decisions easier to discuss.

## Actors, clients, servers, requests and responses

An **actor** is a person, organisation or external system that interacts with the system. Actors have goals and permissions.

In TaskTracker, an employee may create and complete tasks. An administrator may manage team membership. An identity provider may confirm a user's identity. An email provider may receive a notification request.

A **client** is the part that asks another part to perform work or provide information. A browser or mobile application is commonly a client. An internal backend component can also act as a client when it calls another service.

A **server** is the software role that receives a request and provides a response. The word can also refer to the computer that runs the software. Context tells us which meaning is intended.

Client and server are roles in a particular interaction, not permanent labels for a whole organisation or computer. When the TaskTracker backend asks an email service to send a message, the backend is the client for that interaction and the email service is the server.

A **request** is a message asking for information or an action. A request might say, “Create a task with this title.”

A **response** is the result returned to the requester. It may contain the new task's identifier, the requested information, or an explanation that the request was rejected.

A basic interaction looks like this:

    User
      |
      | asks to save a task
      v
    Browser / mobile app (client)
      |
      | request
      v
    TaskTracker backend (server)
      |
      | stores task
      v
    Database
      |
      | saved result
      v
    TaskTracker backend
      |
      | response
      v
    Browser / mobile app
      |
      v
    User sees confirmation

This is a simplified picture. Real web requests involve network protocols, identity checks, validation and other steps. Chapter 2 studies the request lifecycle in more detail.

## Requirements are not technology choices

A **requirement** describes something the system must do or a condition it must satisfy.

An **implementation choice** describes one way the team might build the system.

Consider these examples:

| Requirement | Possible implementation choice |
|---|---|
| Employees must access their tasks from different devices. | Provide a web application and a backend API. |
| Private tasks must not be visible to other employees. | Enforce access checks in the backend and data layer. |
| Tasks must survive an application restart. | Store them in persistent storage. |
| A user should see confirmation after saving a task. | Return a response after the required save succeeds. |

Notice that the requirement does not dictate a particular vendor or technology.

“Use Redis” is not a meaningful user requirement by itself. It is a proposed implementation choice. The designer should first understand the problem the choice is intended to solve.

The difference matters because several designs may satisfy the same requirement. The best option depends on workload, cost, reliability needs, team experience and other constraints.

## Why a working program is not automatically a dependable system

A program can work correctly in one test and still fail as a product.

Imagine that TaskTracker stores all tasks in the memory of one running process. Adding a task appears to work. But when the process restarts, the tasks disappear.

The program performed the immediate operation, but the system did not meet the requirement that tasks remain available later.

Or imagine that the backend checks whether a user is signed in but does not check whether that user owns the requested task. The request may succeed technically while exposing another user's information.

This gives us a useful distinction:

- **Functional correctness:** Does the software perform the requested behavior?
- **System suitability:** Does the complete arrangement meet the users' requirements under realistic conditions?

A system designer considers both.

## Four qualities to recognise from the beginning

Later chapters study quality attributes in detail. For now, learn why these four areas matter.

**Reliability** is the ability of a system to perform its required function correctly over time and under expected conditions. A reliable task manager should not randomly lose saved tasks or return another person's data.

**Performance** describes how efficiently the system responds and processes work. A user may care about how long a task list takes to open, while an operator may care about how many requests the system can process.

**Security** protects systems and information from unauthorised access, modification and misuse. TaskTracker must distinguish which employee can view or change each task.

**Maintainability** is the ease with which a system can be understood, corrected and changed. If every feature is tangled into one huge block of code, even a small change may become risky.

These qualities influence design, but they can compete. A security check may add processing work. A highly distributed architecture may improve independent scaling but make operations harder. A simple design may be easier to maintain but may not meet a future availability requirement.

The goal is not to maximise every quality regardless of cost. The goal is to satisfy the important requirements with a design that the team can operate.

## A beginner's system-design method

You do not need to know a list of technologies before you can begin designing. Use this simple sequence:

1. **Understand the purpose.** State what users are trying to achieve.
2. **Identify actors.** List people and external systems that interact with the product.
3. **Set the boundary.** Decide what belongs to the system and what is outside it.
4. **Write requirements.** Describe required behavior and important quality expectations.
5. **Identify responsibilities.** Determine what major parts of the system must do.
6. **Trace a normal interaction.** Follow one user action from request to result.
7. **Consider failure.** Ask what happens when a dependency is unavailable or an operation is repeated.
8. **Compare options.** Choose a design that fits the requirements and record important trade-offs.

This is an introductory method, not the complete professional process. We will add capacity estimates, data models, APIs, reliability and security analysis in later chapters.

## Worked example: from a local task list to a shared product

### Starting assumptions

Suppose the first version has these characteristics:

| Item | Initial version |
|---|---|
| Users | One person |
| Devices | One laptop |
| Data | A small local file |
| Access | Local program only |
| Main action | Add, complete and list tasks |

The program is small because its requirements are small.

Now the product must support a team:

| New need | Design question |
|---|---|
| Many people sign in | How are users identified? |
| Each person has private tasks | Where are ownership rules checked? |
| Several people work on a shared project | How are concurrent edits handled? |
| Data must survive restart | Which persistent storage is suitable? |
| Phones and browsers connect remotely | How do clients communicate with the backend? |
| Users expect useful error messages | How are failures represented in responses? |
| The service is used during working hours | What availability and recovery expectations exist? |

The table does not tell us to use a specific database, cloud provider or architecture style. It tells us which problems the design must solve.

### One possible high-level design

    Employee browser or mobile app
                |
                v
          Backend application
            /          \
           v            v
      Task data       Identity provider
        store
           |
           v
      Saved task records

This is one possible logical arrangement. It is not yet a deployment specification. The backend and database could initially run on one machine or on separate managed infrastructure. That choice depends on the workload and constraints.

### What happens when a dependency fails?

Suppose a user submits a task while the database is unavailable.

A careless design might show “Task saved” even though no durable save occurred. The product would mislead the user.

A better design reports that the operation could not be confirmed, avoids claiming success, and allows a safe retry. Later chapters will teach the transaction and idempotency mechanisms that make such behavior dependable.

### Conclusion from the example

The product's purpose stayed the same, but the number of actors, data-sharing rules, communication paths and failure cases changed. System design is the process of making those responsibilities and decisions explicit.

## Topic-specific visual

![A framing path from user goal through boundary definition and components to dependable outcome.](../assets/svg/01-what-is-a-software-system-and-why-design-it.svg)

**Figure 1.1:** A system-design framing path: understand the user goal, define the boundary, identify cooperating components and define the dependable outcome.

Use this diagram as a teaching aid. Explain every label and relationship. In particular, distinguish logical responsibility from deployment, and distinguish design trade-offs from measured performance results.

## Practical activity: define the boundary of a library-booking system

A library-booking product lets members search a catalogue, reserve an available book, view their reservations and receive a notification when a reservation is ready.

Create a one-page design brief containing:

| Section | Your answer should include |
|---|---|
| Purpose | What outcome does the product provide? |
| Actors | Members, librarians and any external systems |
| Inside the boundary | Software and data managed by this product |
| Outside the boundary | External identity, email or catalogue systems, if used |
| Main actions | Search, reserve, cancel and notify |
| Important constraints | Privacy, availability, correct reservation state and useful response time |
| Exclusions | Capabilities not included in the first version |

Do not select a database or cloud provider yet. The purpose of this activity is to define the problem before choosing the implementation.

### Worked answer guidance

A reasonable first boundary includes the booking website or app, the backend booking capability and the reservation records. Members and librarians are actors. If an external university identity system handles sign-in, it is outside the product boundary but remains a dependency. A notification provider may also be external.

One important requirement is that the same copy of a book should not be confirmed for two members at the same time. That requirement will later influence the data model and transaction design.

There can be more than one acceptable boundary. The answer is strong when it makes responsibilities and exclusions clear and explains its assumptions.

## Knowledge check with answers

**Question: What makes a collection of programs a system?**

Answer: The programs have related responsibilities, communicate or coordinate, and work together to provide a defined capability. Merely placing unrelated programs in one repository does not make them one system.

**Question: Is the mobile application the whole software system?**

Answer: Usually not. It is one part of the product. The complete system may also include backend processing, data storage, identity, notifications and infrastructure.

**Question: Is “use a particular database” a user requirement?**

Answer: Usually it is an implementation proposal. The underlying requirement may be that data is persistent, queryable, protected or available within a particular response time.

**Question: Why is a database failure a system-design concern?**

Answer: Because it changes whether the requested operation can succeed and whether the user receives an honest result. The system must define how it behaves when required dependencies are unavailable.

**Question: Can the client and server roles change?**

Answer: Yes. They describe who requests and who provides a capability in a particular interaction. A backend component can be a server to a browser and a client to an email provider.

## Key terminology

| Term | Meaning |
|---|---|
| System | Related parts working together to achieve a purpose |
| Software system | Software, data and supporting resources delivering a capability |
| Application | A software product or program |
| Component | A part with a defined responsibility |
| Subsystem | Related components grouped into a larger capability |
| Actor | A person or external system that interacts with the product |
| Client | A participant that requests a capability |
| Server | A participant that receives a request and provides a response |
| Request | A message asking for an action or information |
| Response | The result returned to the requester |
| Requirement | A behavior or condition the system must satisfy |
| Dependency | Another component or system needed for an operation |
| System boundary | The scope separating the system from its environment |

## Lesson summary

- System design is about organising cooperating parts to meet user and business goals.
- A software system is larger than the screen or application a user sees.
- A system boundary makes ownership and external dependencies visible.
- Client and server are roles in a communication, not permanent labels.
- Requirements describe what the system must achieve; technologies are possible ways to achieve it.
- Reliability, performance, security and maintainability are important from the beginning.
- A useful design starts with the problem, actors and constraints—not a technology list.

## Further study

The course outline lists the standards and primary documentation used throughout the programme. At this stage, focus on understanding the system boundary and explaining the purpose of each part before moving into network protocols or database implementation.

## Further reading and references

- [C4 Model — System Context Diagram](https://c4model.com/diagrams/system-context): use this reference to practise drawing a system boundary, people and external software dependencies.
- [C4 Model — Introduction](https://c4model.com/introduction): explains architecture diagrams as maps that can be viewed at different levels of detail.
- [Google Site Reliability Engineering — Introduction](https://sre.google/sre-book/introduction/): introduces production-service concerns such as availability, latency, performance, monitoring and capacity.
