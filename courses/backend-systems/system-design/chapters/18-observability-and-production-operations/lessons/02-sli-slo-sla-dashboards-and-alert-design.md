---
lesson_id: SYSTEM-DESIGN-CH18-L02
title: "SLI, SLO, SLA, Dashboards and Alert Design"
chapter_id: SYSTEM-DESIGN-CH18
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 2
tags: "system-design,observability,sre,slo,alerting"
---

# SLI, SLO, SLA, Dashboards and Alert Design

## Lesson Summary
Service objectives translate product expectations into measurable reliability targets. A Service Level Indicator measures an outcome, a Service Level Objective sets the target, and a Service Level Agreement is an external commitment that may carry contractual consequences. Error budgets and burn-rate alerts help teams act when reliability is being consumed too quickly.

## Prerequisites
Understand metrics, histograms, request outcomes and basic availability. A good indicator measures an outcome that matters to users, not merely a machine statistic.

## Learning Objectives
- distinguish SLI, SLO and SLA;
- design availability and latency indicators with precise eligibility rules;
- calculate an error budget and burn rate;
- use golden signals, RED and USE to design dashboards;
- distinguish actionable pages from lower-urgency tickets.

## Concept Coverage and Teaching Notes

### Availability and latency indicators
An SLI is a measured fraction or distribution representing a user-visible service outcome. An availability indicator could be good eligible requests divided by all eligible requests. A latency indicator could be the fraction of eligible requests completed below a defined threshold. Define what counts as eligible, good and bad before writing a query.

Do not count every HTTP 200 as user success if the response body says checkout failed. Define success at the user journey or business transaction boundary. Decide how to treat client errors, cancellations, planned maintenance and dependency failures. These exclusions must be consistent and not hide genuine service failures.

Latency needs a threshold and a population. “Fast” is not an indicator. “At least 99% of successful product-search requests complete within 500 ms over the rolling 30-day window” is testable. The threshold is an example target; it must be validated against user needs and measurement quality. Percentile dashboards help understand distribution, while a threshold-based latency SLI can be computed as a ratio of good requests to eligible requests.

### SLO, SLA and error budget
An SLO is an internal target for an SLI over a stated window. An SLA is an agreement with customers or partners defining service commitments, measurement conditions, remedies and exclusions. The SLO is commonly more ambitious than the contractual SLA to provide room for operational response, but the correct relationship is an organizational decision.

For an event-based availability SLO of 99.9%, the allowed bad-event ratio is 0.1%. If one million eligible checkouts occur during the window, the error budget is 1,000 bad eligible checkouts. It is not automatically 43.2 minutes: that conversion is valid only for a time-based availability model with assumptions about traffic and outage distribution. Event-based SLIs should use event counts.

An error budget is the allowed unreliability implied by the SLO. It helps make a trade-off between shipping changes and protecting reliability. A policy might slow risky releases when the budget is nearly exhausted, prioritise reliability work during a breach, or permit normal development when reliability is healthy. The policy should be agreed in advance and should not punish teams for accurately measuring user harm.

Burn rate expresses how quickly the current error rate consumes budget relative to the permitted rate. For a 99.9% SLO, the error ratio is 0.001. If the observed error ratio is 0.0144 over a window, the burn rate is 0.0144 / 0.001 = 14.4. At a constant burn rate of 14.4, one hour consumes approximately 2% of a 30-day budget: 14.4 × 1 hour / 720 hours = 0.02. This makes burn rate more actionable than paging on every short spike.

### Golden signals, RED and USE
The golden signals describe latency, traffic, errors and saturation. They help identify whether users are experiencing slow responses, unusual load, failed requests or exhausted capacity.

RED focuses on Rate, Errors and Duration for request-driven services. USE focuses on Utilization, Saturation and Errors for resources such as CPU, memory, disk, network and connection pools. They are complementary views: RED reports service behaviour; USE helps explain resource constraints. Neither replaces a product-level SLI.

A useful dashboard starts with user-visible symptoms and supports drill-down: service and endpoint, region, version, tenant cohort where privacy-safe, dependency, then a correlated trace or log. Include deploy/configuration markers and a visible runbook link. A dashboard with dozens of unrelated graphs may be comprehensive but still slow incident response.

### Page versus ticket
A page interrupts a responder and should be reserved for a condition that needs timely human action, has user impact or rapidly threatens an SLO, and has a clear first response. A ticket or dashboard warning can be reviewed during normal work when the issue is not urgent, is recoverable without immediate intervention or is an early signal.

Alert on symptoms and user impact, not every possible cause. A CPU increase might be expected during a batch job; an SLO burn indicates users are receiving bad outcomes. Resource alerts remain useful for capacity management, but should not all wake an on-call engineer. Group related alerts, suppress duplicates during a known incident and attach a runbook. A page that has no action, owner or runbook is likely noise.

## Worked Example
**Scenario:** Define objectives for checkout and product search.

Assumptions for the example: checkout is a critical transaction; one million eligible checkout attempts occur in a rolling 30-day period; a good checkout is one that reaches the defined confirmed state without a service-side failure; product search is read-heavy and its user experience is strongly affected by latency.

| Journey | Example SLI | Example SLO | Why this measure |
|---|---|---|---|
| Checkout | Good eligible checkouts / eligible checkouts | 99.9% over 30 days | Captures completion, not just HTTP response |
| Product search | Requests completed within 500 ms / eligible requests | 99% over 30 days | Captures latency experience |
| Checkout latency | Successful checkouts below 2 seconds / successful eligible checkouts | 95% over 30 days | Keeps slow tail visible without hiding success SLI |

For checkout, the 99.9% target permits 1,000 bad eligible attempts out of 1,000,000. If a one-hour window has a 1.44% bad-event ratio, its burn rate is 14.4× the allowed ratio. One hour at this rate consumes about 2% of a 30-day budget. A short-window plus long-window alert can reduce false pages: require a fast signal and a sustained signal before paging, while a slower sustained burn may create a ticket. Exact thresholds depend on the service's risk, traffic and response capability.

A dashboard should show checkout success and latency SLIs first, error-budget remaining, burn-rate alerts and traffic volume. Then show endpoint/region/version breakdown, payment and inventory dependencies, DB pool saturation, queue age and recent changes. Product search should have its own latency and availability objectives; do not combine search and checkout into one average that hides the more critical journey.

The SLA might promise a different availability target or exclude specified planned maintenance according to the contract. Do not present an internal SLO as a customer guarantee unless the contract says so.

## Practical Activity
Build an SLO sheet and alert policy for latency and errors. For two user journeys, define good/eligible events, time window, objective, data source, exclusions and owner. Calculate the event budget and a sample burn rate. Create one page rule and one ticket rule, each with a runbook, severity, notification route and validation test.

## Common Mistakes and Misconceptions
- **Use CPU as user health:** CPU is a resource signal, not a direct measure of successful user journeys.
- **Page on every transient spike:** very short spikes may not threaten the budget; use suitable windows and burn-rate policies.
- **Confuse SLI, SLO and SLA:** measurement, internal target and external agreement are distinct.
- **Use vague success definitions:** ambiguous eligibility makes a dashboard easy to game or impossible to trust.
- **Average unlike journeys:** checkout and search have different criticality and user expectations.
- **Set an SLO without a policy:** the number has little value unless teams know how to respond to budget consumption.

## Knowledge Check With Answer Guidance
1. **How does an SLI differ from an SLO?** The SLI is the measured indicator; the SLO is the target for that indicator over a defined window.
2. **When should an alert create a ticket rather than a page?** When the issue is not immediately user-impacting or does not require urgent intervention, but needs planned investigation.
3. **What is the error budget for 99.9% over one million eligible events?** 0.1% × 1,000,000 = 1,000 bad events.
4. **What is the burn rate if the observed bad ratio is 1.44% against a 0.1% budget ratio?** 0.0144 / 0.001 = 14.4×.
5. **Why is an SLA not the same as an SLO?** An SLA is an external agreement with defined contractual terms; an SLO is an internal engineering target.

## Assessment and Expected Learning Outcome
Submit a two-journey SLO specification, budget calculation, dashboard layout and alert policy. A strong submission contains measurable eligibility rules, justified targets, separate user and resource views, useful drill-down and alerts that correspond to actionable impact.

## Glossary
- **SLI:** Service Level Indicator, a measure of user-relevant service behaviour.
- **SLO:** Service Level Objective, a target for an SLI over a period.
- **SLA:** Service Level Agreement, an external service commitment.
- **Error budget:** Allowed unreliability implied by an SLO.
- **Burn rate:** Speed of error-budget consumption relative to the allowed rate.
- **Golden signals:** Latency, traffic, errors and saturation.
- **RED:** Rate, Errors and Duration.
- **USE:** Utilization, Saturation and Errors.

## Further Reading
- Google SRE Workbook, Alerting on SLOs: https://sre.google/workbook/alerting-on-slos/
- Google SRE Book, Service Level Objectives: https://sre.google/sre-book/service-level-objectives/
- Google SRE Book, Monitoring Distributed Systems: https://sre.google/sre-book/monitoring-distributed-systems/
- OpenTelemetry Metrics Data Model: https://opentelemetry.io/docs/specs/otel/metrics/data-model/

## Topic-Specific Visual
![SLI, SLO, SLA, Dashboards and Alert Design: SLO loop connecting user journey, measure, target and action.](../assets/svg/02-sli-slo-sla-dashboards-and-alert-design.svg)

**Figure 18.2:** Follow the loop from user journey to indicator, target, dashboard and operational action. A measurement without a defined objective cannot create a meaningful error budget.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
