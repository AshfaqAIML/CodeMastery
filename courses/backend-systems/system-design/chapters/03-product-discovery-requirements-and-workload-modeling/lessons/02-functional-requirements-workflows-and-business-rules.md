---
lesson_id: SYSTEM-DESIGN-CH03-L02
title: "Functional Requirements, Workflows and Business Rules"
chapter_id: SYSTEM-DESIGN-CH03
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 55
order: 2
tags: "system-design,functional-requirements,workflows,business-rules"
---

# Functional Requirements, Workflows and Business Rules

## Introduction: describe what the system must do

A requirement such as “users can book appointments” sounds understandable, but it leaves many questions unanswered. Can two people book the same time? Is a booking confirmed immediately? Does the clinic need to approve it? Can a patient cancel? What happens if payment succeeds but confirmation fails? Can a receptionist move a booking after the doctor becomes unavailable?

A functional requirement describes observable system behavior. A workflow explains how the behavior unfolds. Business rules define conditions that must remain true. Acceptance criteria make the expected behavior testable.

Together, these tools turn a broad product idea into an implementable and verifiable contract.

## Why it matters

Ambiguous requirements create inconsistent assumptions. A developer may treat a booking as confirmed when it is merely requested. A tester may check only the happy path. An operator may have no way to correct a booking that entered an unexpected state.

Explicit workflows and rules reduce these gaps. They also reveal where data integrity, concurrency and external services matter.

## Prerequisites

You should understand actors, journeys and system boundaries from Lesson 3.1.

## Learning objectives

By the end, you should be able to:

1. Write functional requirements around an actor, action and observable outcome.
2. Describe a workflow with preconditions, main path and alternative paths.
3. Model valid state transitions and identify prohibited transitions.
4. Express business rules and invariants without hiding them inside vague prose.
5. Write acceptance criteria that a tester can execute, including concurrent booking cases.

## Functional requirements and use cases

A **functional requirement** states a capability or behavior the system must provide. It should be clear enough that a reader can determine whether the system satisfies it.

Weak:
> The system should have a good booking experience.

Stronger:
> A patient can view available appointment slots for a selected clinic and date.

More testable:
> Given a clinic, date and clinician filter, the system returns only slots that are available for booking at the time of the request and displays the local appointment time.

The requirement names the actor's goal and the behavior. The testable version also describes a condition that can be checked.

A requirement should not prescribe internal design unless an implementation constraint is genuinely part of the need. “The system must use Redis” is usually a proposed design choice, not a product requirement. “The available-slot list must reflect a confirmed booking within two seconds” is an observable behavior that can later influence the design.

### A practical requirement template

Use this structure as a starting point:

| Field | Question |
|---|---|
| ID | How will we refer to this requirement? |
| Actor | Who or what needs this behavior? |
| Requirement | What must the system do? |
| Trigger | What event starts the behavior? |
| Preconditions | What must already be true? |
| Outcome | What observable result must follow? |
| Exceptions | What invalid, unavailable or failure cases matter? |
| Priority | How important is it for the agreed release? |
| Evidence | How will we verify it? |

A requirement that has no testable outcome is difficult to confirm. A requirement with no actor or context can be difficult to prioritise.

## Workflow: the path through a business process

A **workflow** is a sequence of steps and decisions that moves work toward an outcome. It can cross people, software and manual operations.

Consider creating an appointment:

1. Patient selects a clinic, doctor and date.
2. System displays available slots.
3. Patient selects a slot.
4. System checks that the slot is still available.
5. System creates a temporary hold or reservation according to the business policy.
6. Patient completes any required confirmation or payment step.
7. System confirms the appointment and informs the patient and clinic.

Alternative paths are equally important:
- slot is taken before the patient confirms;
- required patient information is invalid;
- payment is declined;
- payment result is delayed or uncertain;
- the clinic becomes unavailable;
- confirmation notification cannot be delivered.

A workflow diagram should show decisions, branches, hand-offs and failure recovery. A linear list that contains only successful steps is incomplete.

## States and transitions

A **state** describes the meaningful condition of an entity at a point in its lifecycle. A **state transition** is a permitted change from one state to another after an event or condition.

For a simple appointment reservation, possible states are:

| State | Meaning |
|---|---|
| Available | Slot can be selected |
| Held | Temporarily reserved while the patient completes confirmation |
| Confirmed | The appointment is booked |
| Cancelled | A confirmed appointment has been cancelled |
| Expired | A temporary hold ended without confirmation |

A simplified lifecycle:

~~~text
Available
   |
   | patient selects slot
   v
Held
   |    |   hold expires
   |   v
   |  Expired
   |
   | confirmation succeeds
   v
Confirmed
   |
   | permitted cancellation
   v
Cancelled
~~~

Not every transition is valid. A cancelled appointment should not silently become confirmed through a delayed duplicate message. A hold that has expired should not be confirmed unless the system successfully re-establishes availability.

The state model gives developers and testers a shared vocabulary. It also makes it easier to decide which events need an audit record and which actions should be rejected.

## Business rules and invariants

A **business rule** expresses a policy governing the business process. An **invariant** is a condition that must remain true across every valid system state and operation.

Example business rules:
- A patient may not book a slot that has already been confirmed for someone else.
- A temporary hold expires after a defined interval.
- Only an authorised clinic role can cancel a confirmed appointment on behalf of a patient.
- A cancellation inside a specified window may require a different refund policy.
- A doctor cannot be assigned to overlapping appointments unless the clinic explicitly allows a defined capacity.

Example invariant:
> For a single-capacity appointment slot, the number of active confirmed bookings must never exceed one.

This is more precise than saying “avoid double booking”. It gives a condition that can be tested under concurrent activity.

### The final-slot race

Imagine one remaining appointment slot. Patient A and Patient B both request it at almost the same time. If the system simply checks availability and then writes a booking as two unrelated operations, both requests might observe the slot as available.

The requirement must state what happens under the race:
- only one request may obtain the slot;
- the other request receives a clear unavailable outcome;
- the system does not create two active confirmed bookings;
- the user can select another time.

The implementation may use a database transaction, uniqueness constraint, atomic reservation operation or another concurrency-control mechanism. Those implementation choices are studied in later chapters. At this stage, your responsibility is to state the business invariant and observable outcome clearly.

## Acceptance criteria: make the requirement testable

**Acceptance criteria** are conditions that must be satisfied for a requirement or work item to be accepted. They should cover normal behavior and important alternatives.

A popular readable format is **Given / When / Then**:

- **Given** a known starting context;
- **When** an actor performs an action;
- **Then** the observable result should occur.

Example:

**Scenario: patient confirms an available slot**
- Given the patient is eligible to book and the slot is available,
- When the patient confirms the booking within the hold period,
- Then the appointment is marked confirmed and a booking reference is returned.

**Scenario: slot has already been taken**
- Given the last slot has been confirmed by another patient,
- When a second patient attempts to confirm it,
- Then the system rejects the second booking, leaves the first booking unchanged and displays alternative availability.

**Scenario: hold expires**
- Given a patient's temporary hold has expired,
- When the patient submits the old confirmation,
- Then the system does not confirm the expired hold and asks the patient to choose an available slot again.

Acceptance criteria should avoid implementation-specific details unless the technology is part of a constraint. “Show a clear unavailable message” is observable. “Call function reserveSlotV2()” is an implementation detail.

### Make errors part of the contract

For every important action, ask:
- What if input is missing or invalid?
- What if the actor lacks permission?
- What if the resource changes while the user is deciding?
- What if an external provider is unavailable?
- What if the response is lost after the operation succeeds?
- What must be recorded for support and audit?

A requirement is not complete simply because its happy path can be demonstrated once.

![Appointment reservation lifecycle showing available, held, confirmed, cancelled and expired states with valid and rejected transitions.](../assets/svg/02-functional-requirements-workflows-and-business-rules.svg)

**Figure 3.2:** Explicit states and transitions make business rules testable and expose prohibited outcomes.

## Worked example: booking, payment and cancellation rules

Assume a clinic allows a patient to choose an appointment. Some clinics collect a booking fee; others do not. We will write the behavior without assuming one payment policy applies everywhere.

**Appointment requirements**
1. Patient can search available slots by clinic, doctor and date.
2. Patient can request a temporary hold on one available slot.
3. A hold has an expiry time communicated to the patient.
4. Patient can confirm before the hold expires.
5. The system records whether payment is not required, pending, authorised, failed or refunded according to the clinic's policy.
6. Patient can view appointment status and reference.
7. Patient can request cancellation subject to the clinic's stated policy.
8. Clinic staff can manage permitted changes and the system records who made them.

Notice that payment and appointment lifecycle are related but distinct. A payment provider can return an uncertain result while the appointment hold expires. The system must define a reconciliation path rather than assuming that payment and booking always succeed together.

### A small business-rule table

| Rule ID | Rule | Failure behavior |
|---|---|---|
| BR-01 | One active confirmed booking per single-capacity slot | Reject competing confirmation |
| BR-02 | Holds expire after the stated hold interval | Mark hold expired and release the slot |
| BR-03 | Only permitted roles may change a confirmed appointment | Reject and record unauthorised action |
| BR-04 | Cancellation follows the clinic's policy | Display fee/refund outcome before final confirmation |
| BR-05 | A repeated submission with the same request identity must not create duplicate bookings | Return or reconcile the original result |

Rule BR-05 is an application-level duplicate protection requirement. It does not automatically happen because a request uses HTTP POST. The API and storage design must later implement it.

## Worked example: ticket reservation with the final seat

A ticket site has one seat remaining. Write criteria:

**First request wins**
- Given seat A12 is available,
- When two different customers attempt to reserve A12 concurrently,
- Then at most one active reservation is created.

**Losing request**
- Given another customer has reserved A12,
- When the second customer confirms,
- Then the system reports that A12 is no longer available and offers other seats.

**Duplicate retry**
- Given a customer submitted a reservation and the response was lost,
- When the same request is safely retried with the same idempotency identity,
- Then the system does not create a second reservation.

**Payment uncertain**
- Given payment authorization has an unknown outcome,
- When the booking workflow cannot yet determine whether payment succeeded,
- Then the system records a recoverable pending or reconciliation state rather than falsely reporting payment success or failure.

The criteria expose edge cases before implementation begins.

## Practical activity: ticket-reservation acceptance criteria

Write requirements for a ticket-reservation service. Include:
- search events and view seat availability;
- select and temporarily hold a seat;
- confirm a reservation;
- handle payment approval, decline and uncertain response;
- cancel within the allowed policy;
- prevent two customers from purchasing the final seat.

Write at least six Given/When/Then scenarios. Include one normal path, one invalid input, one permission failure, one final-seat race, one duplicate retry and one downstream payment failure.

**Expected artefact:** Requirement register, reservation state diagram, business-rule table and acceptance criteria.

## Common misconceptions

**“A requirement is a feature name.”** “Booking” does not define who can book, what counts as confirmation or how failure is handled. A requirement needs observable behavior.

**“A workflow is only the happy path.”** The system must also describe unavailable slots, failed payments, timeouts and cancellation.

**“A state label is the same as an event.”** “Confirmed” is a state. “AppointmentConfirmed” is an event that may communicate that a transition occurred.

**“The UI can prevent double booking.”** The UI can reduce accidental attempts, but concurrent requests can arrive from multiple clients. The business invariant must hold at the system level.

**“Acceptance criteria should prescribe the database.”** Usually they should describe externally observable behavior. Internal implementation belongs in design documents unless a real constraint says otherwise.

## Knowledge check with answer guidance

1. **How does a functional requirement differ from a business rule?**  
   A functional requirement specifies a capability or behavior. A business rule constrains how that behavior is allowed to operate.

2. **What is the difference between a state and a transition?**  
   A state describes the current condition of an entity. A transition is a permitted movement between states triggered by an event or condition.

3. **Why is “avoid double booking” too vague?**  
   It does not define the capacity invariant or the outcome under simultaneous attempts. A clearer rule states the maximum active bookings and how the losing request is handled.

4. **Why should acceptance criteria include a duplicate retry?**  
   A client may not receive the response even if the operation succeeded. Criteria must prevent the same logical submission from creating duplicate side effects.

5. **Should a payment status and appointment status always be one field?**  
   Not necessarily. They describe related but different processes and may change at different times. A design should represent their relationship without hiding uncertain intermediate outcomes.

6. **What should happen when a hold expires?**  
   The system should no longer treat that hold as a valid confirmation right. It should release or otherwise make the capacity available according to the defined policy.

## Expected competency

You can express system behavior as functional requirements, describe workflow states and transitions, state business invariants and write acceptance criteria that cover success, failure and concurrent activity.

## Glossary

| Term | Meaning |
|---|---|
| Functional requirement | Statement of behavior or capability a system must provide |
| Use case | Goal-oriented interaction between actor and system |
| Workflow | Ordered activities and decisions that move work toward an outcome |
| State | Meaningful condition of an entity during its lifecycle |
| State transition | Permitted change from one state to another |
| Business rule | Policy or condition governing business behavior |
| Invariant | Condition that must remain true across valid operations |
| Acceptance criteria | Testable conditions for accepting a requirement |
| Preconditions | Conditions that must be true before an operation starts |
| Idempotency | Property where repeating the same logical operation does not multiply its intended effect |
| Concurrency | Multiple operations progressing during overlapping periods |
| Reconciliation | Process for resolving an outcome that is uncertain or inconsistent |

## Further reading

- [Atlassian — Product requirements](https://www.atlassian.com/agile/product-management/requirements)
- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html) (for method semantics and request behavior referenced in API examples)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
