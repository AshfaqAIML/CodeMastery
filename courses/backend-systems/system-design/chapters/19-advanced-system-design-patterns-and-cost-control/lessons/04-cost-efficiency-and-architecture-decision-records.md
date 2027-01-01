---
lesson_id: SYSTEM-DESIGN-CH19-L04
title: "Cost, Efficiency and Architecture Decision Records"
chapter_id: SYSTEM-DESIGN-CH19
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 40
order: 4
tags: "system-design,cost-optimization,architecture-decisions,tco"
---

# Cost, Efficiency and Architecture Decision Records

## Lesson Summary
Cost is an architectural quality attribute, alongside reliability, latency, security and maintainability. A useful comparison measures the cost of delivering a business outcome, not just the hourly price of infrastructure. Compute, memory, storage, backups, network transfer, licensing, support and engineering effort all matter. Architecture Decision Records (ADRs) preserve the reasoning, assumptions and conditions under which a decision should be revisited.

## Prerequisites
Understand capacity estimation, utilization, queues, storage, networking, managed services and operational ownership. Total Cost of Ownership (TCO) includes direct service charges and the people, risk and lifecycle costs required to operate a solution.

## Learning Objectives
- estimate compute, memory, storage, backup and network cost drivers;
- compare utilisation and efficiency without sacrificing headroom or reliability;
- evaluate managed and self-managed services using TCO;
- calculate a simple unit-cost measure;
- write an ADR with alternatives, consequences and revisit triggers.

## Concept Coverage and Teaching Notes

### Compute and memory utilisation
Compute cost depends on instance or container shape, count, duration, scaling policy, licensing and pricing model. Memory affects instance sizing, cache capacity, garbage collection, concurrency and the number of replicas required. CPU utilisation alone is not a complete efficiency measure: low average CPU can coexist with memory pressure, expensive idle capacity, high network charges or poor user latency.

Track demand and supply over time. Measure requests per second, CPU time per request, memory per active request, concurrency, queue depth, autoscaling delay and peak headroom. Right-sizing can reduce idle spend, but running too close to saturation can increase tail latency and failure risk. A cheaper smaller instance may need more replicas and create more network or coordination overhead.

Use a unit metric, such as cost per 1,000 successful checkout transactions, cost per GB processed, or cost per active tenant-month. Pair it with user outcomes and SLOs. Cost per request can look better when a system returns failures cheaply, so define the unit around successful, valuable work.

### Storage, backup and egress
Storage cost includes primary data, indexes, replicas, snapshots, backups, logs, caches, temporary files and retained versions. Retention and replication multiply stored bytes. Estimate growth, average object size, write amplification, backup frequency, retention, restore requirements and lifecycle tiering.

Network cost includes inter-region replication, outbound egress, cross-zone traffic, internet delivery, third-party APIs and data processing paths. A design that stores data cheaply in one region may become expensive when every request crosses regions. CDN caching, regional reads, compression, batching and locality can reduce transfer, but cache consistency, invalidation and operational complexity must be counted.

Backups are not optional waste. They support recovery objectives. Reducing backup retention without reviewing RPO, RTO and compliance can make recovery impossible. Include restore tests and recovery storage in the cost model.

### Managed versus self-managed total cost
A managed queue or database may have a higher visible service price but includes provider-operated patching, upgrades, replication, monitoring and parts of availability engineering. A self-managed broker may have a lower infrastructure invoice yet require compute, storage, backups, monitoring, upgrades, on-call response, incident handling, security patches and capacity planning.

Compare equivalent service levels and workload sizes. Include engineering hours, specialist skills, maintenance windows, licensing, support, migration effort, failure risk and vendor lock-in. Avoid assuming a managed service removes all operational work: the application still owns schema, access policy, retry semantics, monitoring, cost control and recovery testing.

The best choice depends on team size, workload stability, service requirements and strategic differentiation. A small team may reasonably pay for managed infrastructure to focus on product features. A large organization with specialist staff and a unique scale profile may justify self-management. Recalculate as volume, prices and team capabilities change.

### Architecture Decision Records and revisit triggers
An ADR is a short, version-controlled record of a significant architecture choice. A useful format includes:
- Title, date, status and decision owner.
- Context: problem, constraints, workload, quality goals and assumptions.
- Decision drivers: latency, reliability, cost, privacy, skills and delivery time.
- Options considered, including the simplest viable alternative.
- Decision and rationale.
- Consequences: benefits, trade-offs, risks and operational obligations.
- Validation plan: metrics, experiments, migration and rollback.
- Revisit triggers: measurable events that would make the choice invalid.

An ADR is not a claim that a decision is permanently correct. It records why the choice was reasonable with the evidence available. Revisit when workload growth, SLO misses, unit cost, provider pricing, regulatory requirements, team skills or dependency failure changes the decision context.

## Worked Example
**Scenario:** Compare a managed queue with a self-hosted broker for a small team.

Use explicit teaching assumptions rather than current provider prices. Assume both options must support the same message throughput, durability, retention and recovery objectives. The managed option costs $18,000 per year in service charges and consumes 40 engineering hours per year for integration and operations. The self-hosted option costs $7,000 per year in infrastructure and licensing, but consumes 300 engineering hours per year for patching, upgrades, monitoring, capacity and incidents. Assume fully loaded engineering time costs $100 per hour.

| Cost item | Managed queue | Self-hosted broker |
|---|---:|---:|
| Direct annual service/infrastructure | $18,000 | $7,000 |
| Engineering effort | 40 × $100 = $4,000 | 300 × $100 = $30,000 |
| Illustrative annual TCO | $22,000 | $37,000 |

Under these assumptions, the managed queue is $15,000 less per year even though its headline service price is higher. This is not a universal price comparison; actual workloads, provider charges, contract terms and staff costs must replace the assumptions. Also compare recovery guarantees, support, access controls, data transfer, scaling limits, outage history and exit costs.

Next calculate unit cost. If the system processes 20 million messages per month, annual volume is 240 million messages. The illustrative managed TCO is about $0.0000917 per message ($22,000 / 240,000,000). A unit cost is useful for forecasting, but it should be paired with delivery success, latency, retention and recovery objectives. A cheap message that is lost or delivered twice may not be an acceptable outcome.

## Practical Activity
Write an ADR for adding a cache and read replica to a service. Include current workload, measured bottleneck, proposed architecture, monthly compute/memory/storage/backup/egress estimates, engineering effort, expected savings, latency and availability effects, failure modes, rollback and monitoring. State a threshold—such as sustained p95 latency, replica lag or cost per successful operation—that would trigger a revisit. Explain why the simplest option was accepted or rejected.

## Common Mistakes and Misconceptions
- **Ignore engineering cost:** infrastructure savings can be outweighed by patching, upgrades and on-call work.
- **Ignore egress:** cross-region replication and user downloads can dominate a low storage bill.
- **Optimise utilisation to 100%:** removing all headroom can increase latency, throttling and outage risk.
- **Compare unlike service levels:** compare equivalent durability, retention, support, recovery and security.
- **Treat managed as zero-operations:** integration, monitoring, access control, retry and recovery remain application responsibilities.
- **Use cost per request without outcome quality:** failed requests can make unit economics look artificially attractive.
- **Write an ADR without a revisit trigger:** the decision becomes institutional memory rather than an evidence-based choice.

## Knowledge Check With Answer Guidance
1. **Which cost grows with requests?** It depends on the architecture: request-based compute, message/API charges, storage writes, data transfer and third-party calls may all vary with request volume.
2. **What makes an ADR useful later?** It records the context, assumptions, alternatives, consequences and conditions that would justify changing the decision.
3. **Why can self-hosted infrastructure be more expensive overall?** Infrastructure invoices omit engineering, on-call, security, upgrades, backup, incident and capacity work.
4. **Why is egress easy to miss?** Data movement occurs across zones, regions and to users or vendors, often outside the primary storage or compute line item.
5. **Why retain headroom?** Peak demand, failures and autoscaling delay require spare capacity to keep latency and availability within objectives.

## Assessment and Expected Learning Outcome
Submit a cost model and ADR for the cache/read-replica decision. A competent submission includes explicit assumptions, a full TCO comparison, unit cost tied to a successful outcome, operational risks, a rollback plan and measurable revisit triggers.

## Glossary
- **Utilisation:** Portion of a resource's capacity in use.
- **Headroom:** Spare capacity reserved for peaks, failures and scaling delay.
- **Egress:** Data transferred out of a service, region or network boundary.
- **TCO:** Total Cost of Ownership, including direct and operational costs.
- **Unit cost:** Cost divided by a defined unit of valuable output.
- **Managed service:** Provider-operated service with defined service boundaries and responsibilities.
- **ADR:** Architecture Decision Record.
- **Revisit trigger:** Measurable condition that prompts reassessment of a decision.

## Further Reading
- AWS Well-Architected, Cost Optimization Design Principles: https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-design-principles.html
- AWS Well-Architected, Evaluate Cost When Selecting Services: https://docs.aws.amazon.com/wellarchitected/latest/framework/cost05.html
- AWS Well-Architected, Cost Optimization Pillar: https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html
- Microsoft Azure Well-Architected, Cost Optimization: https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/
- Architecture Decision Records: https://adr.github.io/

## Topic-Specific Visual
![Cost, Efficiency and Architecture Decision Records: Cost matrix covers compute, storage, network and human operations.](../assets/svg/04-cost-efficiency-and-architecture-decision-records.svg)

**Figure 19.4:** Use the cost matrix to check direct infrastructure, data movement and engineering operations together. The ADR loop preserves the decision and identifies the evidence that should trigger a review.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
