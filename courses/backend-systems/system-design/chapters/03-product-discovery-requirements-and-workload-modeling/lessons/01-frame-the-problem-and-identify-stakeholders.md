---
lesson_id: SYSTEM-DESIGN-CH03-L01
title: "Frame the Problem and Identify Stakeholders"
chapter_id: SYSTEM-DESIGN-CH03
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 55
order: 1
tags: "system-design,product-discovery,stakeholders,requirements"
---

# Frame the Problem and Identify Stakeholders

## Introduction: do not design the first sentence you hear

A product manager says, “Build a food delivery app.” A developer opens an editor and starts listing screens: sign-up, restaurant list, cart, payment and order tracking.

That is a solution outline, not yet a problem definition.

Before choosing databases, services or cloud products, a system designer needs to understand who is trying to achieve what, why the outcome matters, what prevents it today and what evidence will show that the problem has been solved. The same phrase can hide very different needs. A neighbourhood restaurant may want more direct orders. A customer may want reliable delivery estimates. A courier may need clear pickup instructions. A support team may need to resolve disputed orders. These groups do not have identical goals.

Product discovery is the structured work of reducing uncertainty about users, outcomes, constraints and the problem worth solving. It does not guarantee that every assumption will be correct. It makes uncertainty visible early enough to test it before expensive architecture decisions are made.

## Why it matters

A technically polished system can still fail if it solves the wrong problem. Teams can spend months building recommendation algorithms when the first users mainly need accurate opening hours and an honest delivery estimate. They can optimise a customer screen while ignoring the restaurant's ability to accept or reject orders. They can launch a feature that works in a demonstration but cannot be supported when a payment is disputed.

Requirements begin with evidence about people and work, not with a list of fashionable technologies.

## Prerequisites

You should know the Chapter 1 idea of a system boundary and the Chapter 2 request path.

## Learning objectives

By the end of this lesson, you should be able to:

1. Identify stakeholders, system actors and their different interests.
2. Convert a broad solution request into a problem statement and measurable outcome.
3. Describe a user journey and one or more use cases.
4. Set a clear system boundary and identify external dependencies.
5. Turn an ambiguous product brief into a bounded first release.

## Stakeholders, actors and users

A **stakeholder** is a person or organisation that affects, is affected by, funds, operates, regulates or depends on a system. A stakeholder may never log in.

An **actor** is an entity that interacts with the system to achieve a goal. Actors can be people, other software systems, scheduled jobs or devices. A **user** is usually a human who directly uses an interface, although teams sometimes use “user” more broadly.

These terms overlap, but they are not synonyms:

| Example | Stakeholder? | Actor? | Why |
|---|---|---|---|
| Customer placing an order | Yes | Yes | Uses the product to order food |
| Restaurant staff accepting an order | Yes | Yes | Uses an operational interface |
| Courier receiving a delivery | Yes | Yes | Interacts with the delivery workflow |
| Customer support agent | Yes | Maybe | Uses internal tools when resolving an issue |
| Payment provider | Yes | Yes, as an external system | Exchanges payment requests and results |
| Business owner funding the product | Yes | Not necessarily | Influences goals and budget but may never use it |
| Cloud provider | Often | Usually not a direct product actor | Supplies infrastructure the product depends on |

The stakeholder map helps prevent the team from designing only for the person who requested the feature. It also reveals conflicting goals. A customer may prefer free delivery; a restaurant may prefer low commissions; a courier may need a fair payment for distance and waiting time.

### How to discover stakeholder needs

Use interviews, observation, support-ticket analysis, workflow walkthroughs and existing business data. Ask about a recent real example rather than only asking what someone would like in an imaginary future.

Useful questions include:

- Show me the last time you completed this task.
- What were you trying to achieve?
- What took the most time or created uncertainty?
- What did you do when something went wrong?
- Which information did you need but could not find?
- How do you decide whether the task was successful?
- Who else becomes involved before the task is complete?

Avoid leading questions such as “Would you like an AI-powered recommendation feature?” A person may agree politely without having that need. Ask about behavior and evidence first.

## Separate the problem from the proposed solution

A **problem statement** describes an unmet need, the people affected and the consequences. A solution statement describes a proposed way to address it.

Weak statement:

> Build a food delivery app with live tracking, AI recommendations, chat and loyalty points.

This assumes the solution before proving the need. It also mixes core behavior with optional features.

A more useful problem statement is:

> People in the launch neighbourhood have difficulty discovering which nearby restaurants are accepting orders and whether those restaurants can deliver to their location. They often contact restaurants manually or abandon the purchase because availability and delivery expectations are unclear.

This statement is still a hypothesis. The team must verify it through interviews, observation and data. But it is specific enough to investigate.

### Define an outcome and a measure

A **success measure** is an observable signal that helps determine whether the product improved the situation. A useful measure has a clear definition, a data source, a baseline and a target or decision threshold.

Possible measures for the food delivery example:

| Desired outcome | Candidate measure | Important definition |
|---|---|---|
| Customers find a suitable restaurant | Search-to-restaurant-selection rate | Selected restaurants divided by qualifying search sessions |
| Customers complete orders | Checkout completion rate | Successful orders divided by checkouts started |
| Delivery expectations become clearer | Estimate error | Difference between estimated and actual delivery time |
| Restaurants receive manageable orders | Restaurant acceptance rate | Accepted valid orders divided by orders delivered to the restaurant |
| Support problems decline | Order-related contact rate | Support contacts per 100 completed orders |

A measure can be misleading when used alone. A team could raise checkout completion by hiding fees until the last step. The conversion number might improve temporarily while complaints and refunds increase. Add **guardrail measures** that reveal harmful side effects, such as cancellation rate, refund rate, customer complaints or courier waiting time.

Do not call every number a KPI. A metric becomes useful when the team understands what it measures, why it matters and what decision it can inform.

## User journeys and use cases

A **user journey** describes the steps a person takes to reach an outcome, including actions, decisions, information needs and points of friction. It may cover activities outside the software.

A **use case** describes a goal-oriented interaction between an actor and a system, usually with a trigger, preconditions, main flow and alternative or failure flows.

For a customer ordering lunch:

| Journey step | Customer action | System or other party response | Possible friction |
|---|---|---|---|
| Discover | Enters delivery location | Shows eligible restaurants | Location cannot be resolved |
| Compare | Opens restaurant menus | Shows items, prices and availability | Out-of-date menu |
| Choose | Adds an item to basket | Calculates subtotal and fees | Item becomes unavailable |
| Checkout | Confirms address and payment | Validates order and payment | Payment rejected or uncertain |
| Follow | Checks order status | Shows accepted, preparing and dispatched | Restaurant does not respond |
| Receive | Confirms delivery | Records completion | Courier cannot locate address |

This journey shows that “place an order” is not a single database insert. It involves multiple actors and hand-offs.

The team should also map the restaurant journey and courier journey. Otherwise, the customer-facing design may make promises the operating process cannot fulfil.

### Use-case description

**Use case:** Place a food order.

- Primary actor: customer.
- Supporting actors: restaurant, payment provider and notification service.
- Trigger: customer confirms the basket.
- Preconditions: restaurant is open, delivery address is serviceable and basket contains available items.
- Main flow: validate basket, calculate total, request payment authorisation, submit order to restaurant, record decision and show status.
- Alternative flows: payment declined, restaurant rejects order, item unavailable, payment result is delayed, delivery location is outside service area.
- Desired outcome: customer receives a truthful order state and a clear next step.

Use cases are not implementation designs. They describe behavior so that the design team can later decide how to implement it.

## System boundary and external dependencies

A **system boundary** separates the capabilities the team is designing and operating from the people, organisations and services outside that responsibility. The boundary is a modelling decision; it does not mean that external systems are unimportant.

For a first food delivery release, the product team might own:
- customer ordering interface and order API;
- restaurant order acceptance interface;
- courier assignment workflow;
- order state and operational records;
- support view and audit history.

It may depend on external providers for:
- card or digital payment processing;
- maps, geocoding and route estimates;
- SMS, email or push delivery;
- identity verification or sign-in;
- cloud hosting and monitoring.

For each dependency, ask what information crosses the boundary, who is responsible for failures, whether a manual fallback exists, what the dependency costs and what data it receives.

Do not draw an external payment provider as if the product team controls its internal processing. Your system can request payment and handle the result, but the provider owns its own network and payment-processing behavior.

A dependency inventory should record an owner, purpose, data exchanged, availability expectation, cost model, contractual or operational dependency and failure behavior.

![Stakeholder discovery from a broad product brief through stakeholder needs, user journeys and system boundaries to a measurable outcome hypothesis.](../assets/svg/01-frame-the-problem-and-identify-stakeholders.svg)

**Figure 3.1:** Discovery turns a vague request into a bounded problem and a testable outcome.

## Worked example: scope “build a food delivery app”

Start by listing the key parties and the outcome they need.

| Stakeholder | Main need | First-release concern |
|---|---|---|
| Customer | Find a restaurant and receive the order | Clear availability, total and status |
| Restaurant | Accept and prepare valid orders | Accurate menu, capacity and order details |
| Courier | Receive a feasible delivery assignment | Pickup address, destination and status |
| Support operator | Resolve failed or disputed orders | Searchable order history and audit trail |
| Product owner | Test whether local ordering is viable | Completion, repeat use and operating cost |
| Payment provider | Process authorised payment operations | Correct payment requests and reconciliation |
| Map provider | Supply address and route information | Coverage, accuracy and service limits |

Now set a provisional boundary for a pilot in one neighbourhood:

**Included**
- customer can browse participating restaurants;
- customer can view menu and total before submitting;
- customer can place an order and receive a clear status;
- restaurant can accept or reject an order;
- courier assignment is handled through a simple operational workflow;
- support can inspect the order history and resolve basic disputes.

**Not included in the first release**
- personalised recommendation models;
- multi-country tax and currency support;
- complex loyalty programmes;
- automated courier route optimisation;
- restaurant advertising marketplace;
- multi-restaurant baskets.

This is not a claim that the excluded features are unimportant. It is a decision to validate the core ordering operation before adding further complexity.

A useful initial hypothesis might be: “In the pilot area, customers will complete orders more often when restaurant availability, full cost and expected delivery information are clear before checkout.” The team could run a limited pilot and compare the defined measures against a baseline.

The hypothesis should be revised when evidence contradicts it. Product discovery is not a ceremony for defending the original idea.

## Practical activity: appointment-booking stakeholder map and journey

Imagine a clinic appointment system. Create a stakeholder map with at least:
- patient;
- doctor or clinician;
- receptionist;
- clinic manager;
- support or operations staff;
- SMS/email provider;
- payment provider, if fees are collected;
- identity or records system, if integrated.

For each, write the goal, interaction, information needed and likely failure or conflict.

Then draw the patient's journey from finding a clinic to receiving an appointment confirmation. Include at least one alternative path, such as no available slot or a failed notification.

**Expected artefact:** A stakeholder table, a one-page user journey and a short system-boundary diagram. Label assumptions that still require evidence.

## Common misconceptions

**“The person requesting the feature is the only stakeholder.”** The requester may understand one part of the workflow. Operators, customers, external providers and people affected by data handling can expose needs that were missed.

**“A user journey is just a list of screens.”** A journey includes actions and decisions outside the interface, including phone calls, waiting, manual work and failure recovery.

**“A dependency is inside our system because our code calls it.”** A software integration does not give the team ownership of the provider's internals or availability.

**“A solution statement is a problem statement.”** “Add live tracking” describes a feature. “Customers cannot tell whether an order has been accepted or delayed” describes a problem that can be investigated.

**“Success means more feature usage.”** More clicks can coexist with worse outcomes. Measure the actual user or business result and add guardrails.

## Knowledge check with answer guidance

1. **Can a payment provider be a stakeholder without being a human user?**  
   Yes. It is an external organisation that participates in the system and has operational, contractual and technical interests. Its software integration can also be modelled as an actor.

2. **What is the difference between a problem statement and a solution statement?**  
   A problem statement explains the unmet need, affected people and consequences. A solution statement proposes a feature or system intended to address it.

3. **Why should a user journey include alternative paths?**  
   Real processes contain unavailable resources, failed payments, delays and corrections. Omitting them produces incomplete requirements and brittle systems.

4. **Does drawing a payment provider outside the system boundary mean ignoring it?**  
   No. It means making ownership clear. The team still documents the interface, exchanged data, service expectations and failure handling.

5. **Why use guardrail measures?**  
   A single success metric can be improved while harming another outcome. Guardrails reveal side effects, such as higher cancellation or refund rates.

## Expected competency

You can turn an unbounded product request into an evidence-based problem statement, identify the full stakeholder landscape, model a primary journey and state what your team owns versus what it depends on.

## Glossary

| Term | Meaning |
|---|---|
| Product discovery | Work that reduces uncertainty about users, problems and valuable outcomes |
| Stakeholder | Person or organisation affected by, influencing, funding or operating a system |
| Actor | Human or non-human entity that interacts with a system |
| Problem statement | Description of the unmet need and its consequences |
| Success measure | Observable metric used to assess whether an outcome improved |
| Guardrail metric | Measure that detects harmful side effects while optimising another outcome |
| User journey | Steps, decisions and friction involved in reaching a user goal |
| Use case | Description of an actor's goal-oriented interaction with a system |
| System boundary | Modelled separation between the system's responsibilities and its environment |
| Dependency | External or internal capability needed for the system to work |
| Hypothesis | A statement that can be tested against evidence |

## Further reading

- [Atlassian — Product requirements and PRDs](https://www.atlassian.com/agile/product-management/requirements)
- [Google SRE — Service Level Objectives](https://sre.google/sre-book/service-level-objectives/) (for connecting user outcomes to service measurements)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
