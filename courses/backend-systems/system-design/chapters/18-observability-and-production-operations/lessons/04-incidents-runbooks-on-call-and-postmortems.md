---
lesson_id: SYSTEM-DESIGN-CH18-L04
title: "Incidents, Runbooks, On-Call and Postmortems"
chapter_id: SYSTEM-DESIGN-CH18
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 4
tags: "system-design,operations,incident-response,postmortem"
---

# Incidents, Runbooks, On-Call and Postmortems

## Lesson Summary
Production incidents need coordinated response, not improvised debugging by disconnected engineers. A defined severity model and clear roles establish control; responders mitigate user impact before pursuing a complete root cause; runbooks make safe actions repeatable; and blameless postmortems turn incidents into measurable improvements.

## Prerequisites
Understand SLOs, alerts, queues, idempotency, payment state and service dependencies. An incident is an unplanned event that causes or threatens material service impact and requires coordinated response.

## Learning Objectives
- classify incidents using user impact and business risk;
- explain incident roles and communication responsibilities;
- prioritise mitigation and service restoration before exhaustive root-cause analysis;
- design actionable runbooks and escalation paths;
- write blameless postmortems with owned, tracked corrective actions.

## Concept Coverage and Teaching Notes

### Incident severity and roles
Severity describes impact and urgency, not how interesting or technically difficult a bug appears. Define a local severity scheme before an incident. Inputs may include affected users or tenants, critical journey availability, data integrity or confidentiality risk, financial impact, duration, geographic scope and existence of a safe workaround. A payment integrity incident may deserve high severity even if request latency looks normal.

A clear response structure prevents duplicated effort. Common roles include:
- **Incident Commander (IC):** owns coordination, severity, priorities, delegation and decision records; does not need to be the person writing the fix.
- **Operations or Technical Lead:** directs diagnosis and mitigation, delegates service specialists and reports technical status.
- **Communications Lead:** provides scheduled internal and customer updates using confirmed facts.
- **Scribe:** records timeline, decisions, hypotheses, changes and action owners.

Small teams may combine roles, but they should explicitly state who is doing what. The incident channel, bridge, status page and escalation contacts should be established in advance. A responder should be able to declare an incident without waiting for perfect certainty.

### Mitigation before root cause
The first operational objective is to reduce user harm and restore a safe service. Root cause analysis is important, but it can continue after the immediate impact is contained. Safe mitigation may include rollback, disabling a feature flag, routing away from an unhealthy region, rate limiting, pausing risky producers, reducing optional work or switching to a degraded mode.

The mitigation must respect data invariants. In a payment workflow, indiscriminately retrying an uncertain authorization can create duplicate charges. Preserve an idempotency key and order/payment state, query the payment provider or reconcile the operation before replaying it. A temporary “pending confirmation” state is safer than pretending the transaction failed or succeeded without evidence.

After each mitigation, verify the user outcome and check for secondary harm: queue backlog, stale data, duplicate events, lost writes or elevated load elsewhere. Record the decision and its expected effect. A mitigation that merely makes one dashboard green while corrupting orders is not a recovery.

### Runbooks and escalation
A runbook is a concise operational procedure for a known symptom or task. It should state purpose, impact signals, prerequisites and permissions, safe diagnostic queries, ordered actions, expected result, verification, rollback, escalation owner and links to dashboards or related procedures. Use exact service names and commands where appropriate, and identify dangerous steps that require approval.

A runbook must be tested. An obsolete command, missing permission or unowned dependency can increase incident duration. Keep instructions short enough to follow under pressure, but include safeguards and expected output. Distinguish a diagnostic step from a state-changing mitigation.

Escalation tells responders when and how to involve service owners, security, database, network, vendor or leadership teams. Define response time expectations and fallback contacts. Escalate early when the incident crosses a team boundary or involves suspected data exposure, payment inconsistency or safety/legal obligations. Do not wait for a runbook to exhaust itself when impact is growing.

### Blameless postmortems
A postmortem explains what happened, who and what was affected, how the incident was detected, how response unfolded, contributing conditions, what mitigated impact and what changes should follow. “Blameless” does not mean that actions have no owners or standards do not matter. It means the analysis seeks system and process conditions rather than attributing failure to an individual as the explanation.

Use a timeline with timestamps and evidence. Separate confirmed facts from hypotheses. Examine why safeguards did not prevent or detect the incident, why the chosen mitigation was or was not effective, and what made the system hard to understand. Include both technical and organisational contributors: alert quality, deployment design, test coverage, staffing, documentation, permissions and communication.

Actions should be specific, prioritised, assigned to an owner and given a due date or review point. Classify actions by prevention, detection, mitigation, recovery and learning. Track them in the normal planning system; an untracked action list is not improvement. Review recurring incidents and action-item completion to detect systemic issues.

## Worked Example
**Scenario:** Respond to a payment outage while preserving order integrity.

At 09:10, checkout requests begin timing out after the payment provider becomes intermittently unavailable. Orders are created as pending, but some payment authorizations have unknown outcomes because requests timed out after being sent. Queue age rises and customer support receives duplicate-payment questions.

The on-call responder declares a high-severity incident under the local policy. The IC opens the incident channel, assigns technical operations, communications and scribe roles, and confirms the affected journey and start time. The technical lead checks payment dependency errors, order-state transitions, idempotency records and queue age.

A safe response sequence:
1. Stop new unsafe retry behaviour while preserving idempotency keys and original payment references.
2. Keep affected orders in a pending/reconciliation state; do not mark them paid or failed without authoritative evidence.
3. Disable optional payment-dependent work or apply admission control if it protects the core checkout path.
4. Query provider status and webhook/reconciliation records to determine which authorizations succeeded.
5. Route only safe retryable operations through the established idempotent workflow; isolate uncertain or poison messages for review.
6. Communicate known impact and next update time without claiming all payments failed or succeeded.
7. Verify no duplicate captures, lost orders or unbounded queue growth remain before declaring recovery.

The root cause may later be identified as a connection-timeout change that caused the client to retry with a new idempotency key. The postmortem should not stop at “engineer used the wrong key.” Investigate why the client generated a new key, why tests did not simulate a timeout after provider acceptance, why alerting missed duplicate authorization signals and why the runbook did not cover uncertain payment outcomes.

## Practical Activity
Create a queue-backlog runbook and a postmortem for a simulated checkout event. The runbook should identify queue age, arrival and consumption rates, retry count, dead-letter count, downstream capacity, safe pause/scale options, verification and escalation. The postmortem should include user impact, timeline, confirmed facts, contributing conditions, response quality and at least five tracked actions across prevention, detection and mitigation.

## Common Mistakes and Misconceptions
- **Debug before mitigating:** exhaustive analysis can prolong user harm. Contain impact with a safe reversible action, then investigate.
- **Retry uncertain payments blindly:** timeout does not prove the provider rejected the operation. Preserve idempotency and reconcile state.
- **Leave incident roles implicit:** responders duplicate work or omit communication. Name the IC and leads.
- **Write a runbook with unsafe commands:** specify preconditions, expected results, rollback and approval boundaries.
- **Use “human error” as root cause:** explain the conditions that made the action possible or likely.
- **Create actions without owners:** learning is lost unless improvements are prioritised and tracked.
- **Declare recovery when dashboards look normal:** verify customer journeys, data integrity and backlog drain.

## Knowledge Check With Answer Guidance
1. **What does the Incident Commander do?** Coordinates the response, maintains priorities and communication, delegates roles and ensures a working record; the IC need not perform technical debugging.
2. **Why mitigate before root cause?** The immediate priority is reducing customer impact. Investigation can continue once the system is safe, provided mitigations preserve critical invariants.
3. **What should a queue-backlog runbook measure?** Queue age, depth, ingress/egress rate, retry and dead-letter counts, consumer health and downstream capacity.
4. **What makes a postmortem actionable?** Evidence-based timeline, contributing factors, clear impact, specific corrective actions with owners and tracking.
5. **Why not automatically retry a timed-out payment?** The provider may have accepted it even if the response was lost. Reconcile using the original idempotency identity before retrying.

## Assessment and Expected Learning Outcome
Submit the queue-backlog runbook, incident timeline and postmortem action plan. A successful response assigns roles, states user impact, chooses a safe mitigation, preserves order/payment invariants, verifies recovery and converts contributing conditions into tracked improvements.

## Glossary
- **Incident:** Unplanned event causing or threatening material service impact.
- **Severity:** Classification of impact and urgency.
- **Incident Commander:** Person coordinating incident response.
- **Mitigation:** Action that reduces impact or restores safe operation.
- **Runbook:** Tested operational procedure for a known symptom or task.
- **Escalation:** Involving an owner or specialist when defined criteria are met.
- **Postmortem:** Evidence-based review of an incident and improvement actions.
- **Blameless:** Focused on system conditions and learning rather than individual blame.
- **Dead-letter queue:** Queue for messages that cannot be processed under normal retry policy.

## Further Reading
- Google SRE Workbook, Incident Response: https://sre.google/workbook/incident-response/
- Google SRE Incident Management Guide: https://sre.google/resources/practices-and-processes/incident-management-guide/
- Google SRE Postmortem Culture: https://sre.google/workbook/postmortem-culture/
- Google SRE Book, Postmortem Culture: https://sre.google/sre-book/postmortem-culture/
- Google SRE Book, Effective Troubleshooting: https://sre.google/sre-book/effective-troubleshooting/

## Topic-Specific Visual
![Incidents, Runbooks, On-Call and Postmortems: Incident lifecycle through detection, coordination, mitigation, recovery and learning.](../assets/svg/04-incidents-runbooks-on-call-and-postmortems.svg)

**Figure 18.4:** Trace the incident from detection through coordination and mitigation to verified recovery. The postmortem feeds actions back into design, tests, alerts and runbooks.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
