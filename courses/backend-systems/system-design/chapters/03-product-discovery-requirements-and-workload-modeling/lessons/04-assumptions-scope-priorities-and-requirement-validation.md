---
lesson_id: SYSTEM-DESIGN-CH03-L04
title: "Assumptions, Scope, Priorities and Requirement Validation"
chapter_id: SYSTEM-DESIGN-CH03
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 55
order: 4
tags: "system-design,assumptions,mvp,prioritisation,validation"
---

# Assumptions, Scope, Priorities and Requirement Validation

## Introduction: make uncertainty visible

At the beginning of a design, some things are known and many things are not. A product owner may say that thousands of people will use a new marketplace. The team may not know how many will be active at once, whether sellers will update inventory reliably, which payment methods are required or how often customers will cancel.

Designers still need to make progress. The answer is not to pretend that unknown facts are known. Record assumptions, estimate the risk of being wrong, choose a small scope that tests the important ideas and validate requirements with stakeholders and evidence.

This lesson explains assumption and risk registers, minimum viable products, prioritisation, constraints, dependencies and requirement traceability.

## Why it matters

Unrecorded assumptions become invisible architecture decisions. A team may build around a provider that cannot serve the launch region, a delivery model that sellers cannot support or a privacy expectation that users never agreed to. Scope can also expand one feature at a time until the release no longer tests a coherent outcome.

A disciplined scope makes the product testable, keeps estimates meaningful and shows which decisions still need evidence.

## Prerequisites

You should understand stakeholders and problem framing from Lesson 3.1, functional workflows from Lesson 3.2 and measurable quality requirements from Lesson 3.3.

## Learning objectives

By the end of this lesson, you should be able to:

1. Separate known facts, assumptions, constraints and open questions.
2. Record assumptions with an owner, risk, confidence and validation method.
3. Define a useful MVP and prioritise requirements transparently.
4. Identify dependencies and constraints that can affect delivery or operation.
5. Trace requirements from a user need through acceptance criteria, metrics and tests.
6. Validate requirements and manage changes without treating the original brief as permanent truth.

## Facts, assumptions, constraints and questions

These terms should not be mixed together.

| Term | Meaning | Example |
|---|---|---|
| Fact | Evidence currently supported by a reliable source | Three local sellers have signed pilot agreements |
| Assumption | Belief used for planning but not yet verified | Most buyers will prefer home delivery to pickup |
| Constraint | A condition that limits the solution space | Launch must use the existing payment provider |
| Dependency | Something needed from another party or component | Seller inventory must be supplied before checkout |
| Open question | An issue that needs a decision or evidence | Can a seller reject an order after accepting it? |

A fact can become outdated, so important facts still need dates and sources. An assumption should not be written as a fact merely because the team repeats it.

## The assumption and risk register

An **assumption register** captures the beliefs on which the design currently depends. A **risk register** records uncertain events that could harm the project or product and the response planned for them.

A useful combined table:

| ID | Assumption or risk | Evidence / confidence | Impact if wrong | Owner | Validation or response |
|---|---|---|---|---|---|
| A-01 | Sellers can keep inventory reasonably current | Low; only two interviews | High: overselling and cancellations | Product owner | Pilot with daily stock reconciliation |
| A-02 | Buyers will accept a delivery fee shown before payment | Medium; interview feedback | Medium: checkout abandonment | Research lead | Prototype price disclosure and measure completion |
| R-01 | Payment provider may return an uncertain outcome | Known integration behavior; impact high | High: duplicate or missing orders | Engineering lead | Reconciliation workflow and failure test |
| A-03 | Sellers can fulfil orders within one neighbourhood | Low; no operating data | High: missed delivery expectations | Operations lead | Run a limited pilot and record fulfilment time |

Use a simple risk score if it helps compare items. For example, rate likelihood and impact from 1 to 5 and multiply them. The resulting score is a prioritisation aid, not an accurate prediction of reality. A low-probability event with catastrophic impact may still deserve attention even if the multiplication produces a moderate number.

Prioritise assumptions that are both uncertain and consequential. A small experiment can test a high-risk assumption before the team commits to an expensive implementation.

## MVP: test the most important hypothesis

A **minimum viable product (MVP)** is the smallest coherent product or experiment that allows a team to learn whether a key product hypothesis is true with real users or realistic conditions.

It is not simply the smallest amount of code, nor a random set of incomplete features. A useful MVP must still provide a meaningful end-to-end outcome and enough quality to avoid misleading the team or harming users.

Suppose a local marketplace hypothesis is:

> Buyers will place repeat orders when they can find available local sellers, see the full price and receive a reliable fulfilment update.

A suitable first release might include:
- a limited launch area;
- a small group of participating sellers;
- a catalogue with visible availability;
- a basket and checkout with transparent fees;
- seller accept/reject workflow;
- order status and a basic notification;
- support lookup and a refund/cancellation process.

It might defer:
- personalised recommendations;
- advertising auctions;
- loyalty tiers;
- multiple-country operations;
- complex seller analytics;
- automated route optimisation.

The first release still needs essential privacy, security, correctness and support capabilities. “MVP” is not permission to skip access control, payment reconciliation, data protection or error handling.

## Prioritisation: explain why this is in or out

A prioritisation method helps stakeholders discuss trade-offs. One simple vocabulary is **MoSCoW**:

- **Must have:** needed for the release to achieve its minimum goal or meet a critical obligation.
- **Should have:** important, but a workable release can proceed without it.
- **Could have:** useful when time and capacity permit.
- **Won't have now:** deliberately deferred from this release.

“Won't have now” does not mean never. It protects the current scope from unplanned expansion.

Example:

| Requirement | Priority | Reason |
|---|---|---|
| Buyer can browse currently available sellers | Must | Core discovery hypothesis |
| Buyer sees full price before checkout | Must | Trust and conversion guardrail |
| Seller can accept or reject order | Must | Required operating workflow |
| Buyer receives basic order status | Must | Core fulfilment visibility |
| Support can locate and cancel an order | Must | Minimum recovery and service operation |
| Buyer can save favourite sellers | Should | Useful repeat-use improvement |
| Seller analytics dashboard | Could | Helpful but not required to test the hypothesis |
| Personalised recommendation model | Won't have now | Adds complexity before core demand is validated |

Do not let every stakeholder label their preferred feature as “Must”. Ask: what happens if we remove it from the first release? Does the central user outcome fail, or does the feature simply become less convenient?

Other methods can be useful. A team may score reach, impact, confidence and effort, or compare cost of delay. No scoring model replaces a clear discussion of user value, risk and constraints. Treat numerical scores as aids rather than objective truth.

## Constraints and dependencies

A **constraint** restricts what can be built or how it must operate. Examples:
- a fixed launch date;
- a limited engineering team;
- a required identity provider;
- a data residency or contractual condition;
- a supported set of client devices;
- a maximum operating budget.

A **dependency** is a capability, decision, resource or service required for a feature or milestone. Examples:
- payment provider credentials and test environment;
- seller catalogue data;
- legal or privacy review;
- SMS sender registration;
- a location service with coverage in the launch area;
- another team delivering an API.

For each important dependency, record the owner, due date or readiness condition, interface, failure mode and fallback. “We depend on the payment provider” is not enough. Which payment operation? What response indicates success? How are delayed outcomes reconciled? Who handles support escalation?

A project plan is only realistic when dependencies are visible. A feature that is technically simple can still be blocked by an external agreement or data-quality issue.

## Requirement validation

Requirement validation asks whether the documented requirement is correct, complete, feasible, understandable and valuable to the people affected.

Useful validation methods include:
- stakeholder review and walkthrough;
- prototype or clickable design;
- observation of the current workflow;
- small pilot with real data and representative users;
- acceptance-test review;
- operational tabletop exercise for failure handling;
- privacy and security review for sensitive data flows.

Ask reviewers to confirm not just the wording but also the assumptions, excluded cases, data access, success measure and operational ownership. A signature on a document does not prove that the requirement is feasible or that users actually need the feature.

## Traceability: link the requirement to proof

**Traceability** means being able to follow a requirement through the work that implements and verifies it. It helps teams understand the effect of a change and identify missing tests.

A simple chain is:

~~~text
User need
   ↓
Requirement ID
   ↓
Workflow / business rule
   ↓
Acceptance criteria
   ↓
Implementation component
   ↓
Test evidence
   ↓
Operational metric
~~~

For example:

| Link | Example |
|---|---|
| User need | Buyer should know whether an order was accepted |
| Requirement | ORD-04: seller decision is recorded and visible to buyer |
| Rule | An order must not show “accepted” before the seller decision is recorded |
| Acceptance criteria | Given seller has not responded, when buyer views order, then status is “awaiting seller” |
| Implementation area | Order workflow API and seller interface |
| Test evidence | Automated transition tests and end-to-end pilot |
| Operational metric | Percentage of orders with no seller response within the agreed window |

If a stakeholder changes “seller has 10 minutes to respond” to “seller has 5 minutes”, traceability reveals which acceptance criteria, timers, tests, dashboards and support procedures may need an update.

![Facts, assumptions and constraints flow through validation, MVP prioritisation and requirement traceability to test evidence.](../assets/svg/04-assumptions-scope-priorities-and-requirement-validation.svg)

**Figure 3.4:** Record uncertainty, prioritise scope and connect every requirement to evidence.

## Worked example: prioritise a local marketplace MVP

Assume a marketplace is launching in one town with a small seller group. The business wants to validate whether customers will place repeat orders and whether sellers can fulfil them reliably.

**Step 1 — state the hypothesis.** Buyers will place repeat orders if they can discover available local sellers, see the total cost and receive credible order-status updates.

**Step 2 — list the critical assumptions.** Sellers can keep stock current; payment outcomes can be reconciled; delivery coverage is limited but known; customer support can handle a small number of disputes.

**Step 3 — record high-risk unknowns.** Inventory accuracy and seller response time have high impact. Validate them in a pilot before automating complex seller ranking.

**Step 4 — select MVP requirements.** Include browse, availability, transparent checkout, seller accept/reject, order state, customer notification and support lookup. Defer loyalty, recommendation and advertising.

**Step 5 — validate.** Observe a complete order with a buyer and seller. Test an out-of-stock item, a declined payment, an uncertain provider response and a seller who does not respond. Measure checkout completion, seller response and cancellation.

**Step 6 — decide what to change.** If inventory data is unreliable, the next iteration may invest in seller stock updates rather than recommendation features. If customers abandon after seeing delivery fees, investigate price communication and the value proposition before changing the payment technology.

The MVP produces learning. It is not a promise that every future release will keep the same boundary.

## Practical activity: assumption register and MoSCoW scope

For an appointment-booking system, produce:

1. A list of at least eight facts, assumptions, constraints, dependencies or open questions.
2. A register with owner, confidence, impact and validation approach.
3. A Must/Should/Could/Won't scope for the first release.
4. A traceability table connecting at least five requirements to acceptance criteria, test evidence and a metric.
5. A change example: explain what must be revisited if the clinic changes the appointment hold period from 10 minutes to 3 minutes.

**Expected artefact:** A requirements brief with a clear scope boundary, assumption/risk register and traceability matrix.

## Common misconceptions

**“An assumption becomes a fact when everyone agrees.”** Agreement does not create evidence. Keep the item labelled as an assumption until it is validated.

**“The MVP should be unsafe or incomplete.”** An MVP still needs the minimum quality and operational capability for a valid, responsible test.

**“Won't have now means the feature is rejected forever.”** It means the feature is deferred from the current release, not necessarily removed from the product direction.

**“A scoring formula can decide priorities automatically.”** Scores help compare options, but stakeholder judgment, user evidence, risk and mandatory constraints still matter.

**“Once requirements are signed off, they must never change.”** New evidence and changing conditions can justify updates. Trace the impact and agree the change rather than silently expanding scope.

**“A requirement is complete once it is written.”** It must also be understood, feasible, testable, linked to evidence and owned by the people responsible for delivery and operation.

## Knowledge check with answer guidance

1. **What is the difference between a fact and an assumption?**  
   A fact is supported by evidence available to the team. An assumption is a belief used to proceed that still needs validation.

2. **What belongs in an assumption register?**  
   The assumption, evidence or confidence, impact if wrong, owner and validation method. A risk register can also include response and status.

3. **Does an MVP mean excluding security and support?**  
   No. The smallest viable test must still protect users and handle the core operation responsibly.

4. **How does MoSCoW help?**  
   It makes release trade-offs explicit by distinguishing essential, important, optional and deliberately deferred requirements.

5. **Why record dependency owners?**  
   Someone needs responsibility for readiness, integration details, failures and escalation. An unnamed dependency can block a release without warning.

6. **What is requirement traceability?**  
   The ability to connect a user need to a requirement, workflow, acceptance criteria, implementation, test evidence and operational measure.

7. **What should happen when a requirement changes?**  
   Identify affected workflows, acceptance criteria, design components, tests, metrics, dependencies and estimates; then agree and record the revised scope.

## Expected competency

You can distinguish evidence from uncertainty, prioritise high-risk assumptions, create a coherent MVP scope, identify constraints and dependencies, and connect requirements to validation and operational proof.

## Glossary

| Term | Meaning |
|---|---|
| Assumption | Belief used in planning that is not yet verified |
| Constraint | Condition that limits design or delivery choices |
| Dependency | External or internal capability needed to deliver an outcome |
| Risk register | Record of uncertain events, their impact and planned response |
| MVP | Smallest coherent product or experiment that tests an important hypothesis |
| MoSCoW | Prioritisation categories: Must, Should, Could and Won't have now |
| Prioritisation | Choosing work based on value, risk, constraints and effort |
| Validation | Checking that requirements reflect real needs and are feasible |
| Traceability | Linking a requirement to its implementation and evidence |
| Scope | The work and capabilities included in a defined release |
| Change impact | The work and risk affected by modifying a requirement |

## Further reading

- [Atlassian — Product requirements and PRDs](https://www.atlassian.com/agile/product-management/requirements)
- [Google SRE — Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
- [NIST Privacy Framework](https://www.nist.gov/privacy-framework)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
