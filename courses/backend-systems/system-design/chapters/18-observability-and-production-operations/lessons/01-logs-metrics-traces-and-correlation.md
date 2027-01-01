---
lesson_id: SYSTEM-DESIGN-CH18-L01
title: "Logs, Metrics, Traces and Correlation"
chapter_id: SYSTEM-DESIGN-CH18
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 1
tags: "system-design,observability,telemetry,distributed-tracing"
---

# Logs, Metrics, Traces and Correlation

## Lesson Summary
Observability is the ability to investigate system behaviour from the evidence a system emits, including questions that were not anticipated when a dashboard was built. Logs record individual events, metrics summarise behaviour over time, and traces show the path of work across components. Correlation connects these signals so that an engineer can move from a symptom to the specific request and operation that caused it.

## Prerequisites
Understand HTTP request lifecycles, service boundaries, asynchronous queues and databases. Telemetry is data emitted about a system's operation. Instrumentation is the code or agent that creates this data. A distributed request may cross many processes, machines and time boundaries.

## Learning Objectives
By the end of this lesson, learners should be able to:
- explain structured logs, metrics, histograms, traces and spans;
- select the signal that best answers a diagnostic question;
- correlate telemetry using trace context and carefully designed identifiers;
- propagate context across HTTP and message-queue boundaries;
- control cardinality, sampling, sensitive data exposure and telemetry cost.

## Concept Coverage and Teaching Notes

### Structured logs and context
A log record describes a discrete event: request accepted, payment declined, retry scheduled, job completed or permission denied. A structured log stores named fields with stable types rather than embedding everything in an unparseable sentence. For example, a record may contain timestamp, severity, service name, environment, event name, endpoint, status code, duration, deployment version, trace ID and span ID.

Structure makes filtering and aggregation reliable. A sentence such as “payment failed for user 18” is difficult to query consistently if every code path uses different wording. A structured event can use a stable event name and fields. The message should explain what happened; fields should carry machine-readable context.

Context allows an event to be interpreted: which service, version, tenant, request and operation were involved. Use an interaction or trace identifier to correlate events, but avoid placing secrets, access tokens, passwords, payment data or document contents in logs. User and tenant identifiers may be sensitive personal or business information; restrict access and consider pseudonymous identifiers. Redact at the logging boundary and test redaction. Logging less is often safer than trying to secure an unlimited record of everything.

Choose severity by operational meaning. Debug is detailed development evidence; info records normal meaningful events; warn indicates an unusual condition that may need attention; error identifies a failed operation or unexpected condition. Fatal or critical levels should be used sparingly and consistently. A log level is not an alert policy: an error event may be an expected business outcome, such as an invalid password, and not a service incident.

### Metrics, instruments and histograms
A metric is a numeric measurement recorded over time. Counters accumulate events, such as completed requests. Gauges represent a value that can rise or fall, such as queue depth or active connections. Histograms record a distribution of observations, such as request duration or payload size, using buckets or another aggregation representation.

Metrics answer questions about rate, volume, duration and resource state. They are well suited to dashboards and alerts because they aggregate many events efficiently. A request counter may be grouped by service, route template, method and status class. A duration histogram can show whether the slow tail is worsening.

Histograms matter because averages hide distributions. Consider 100 requests: 99 take 40 ms and one takes 2,000 ms. The mean is 59.6 ms, which looks modest, while one user waited two seconds. Percentiles describe the distribution: p50 is the median; p95 is the value at or below which 95% of observations fall; p99 is the equivalent 99th percentile. Percentiles are not additive and independently computed percentiles generally cannot be averaged across servers. Aggregate histogram buckets or raw observations before calculating a fleet-wide quantile.

Metric labels (also called dimensions or attributes) define separate time series. Use bounded values such as route template, method, status class, region and service version where useful. Do not use unbounded values such as user ID, trace ID, raw URL, request ID or arbitrary exception text as metric labels. Each unique combination can create another time series. Cardinality growth increases ingestion, storage, query and memory costs, and can make the metrics system itself unreliable. Put high-cardinality diagnostic details in controlled logs and traces instead.

### Traces and spans
A trace represents the causal path of one unit of work across components. A span is a timed operation within that trace, such as API handling, inventory lookup, database query, payment authorization or message processing. Spans may have parent-child relationships, attributes, events and status. A trace helps answer where time was spent and which dependency failed.

A trace should represent meaningful work rather than every function call. Instrument service entry points and important boundaries: incoming requests, outgoing HTTP calls, database operations, cache access, message publication and message consumption. Record useful bounded attributes while avoiding personal data and secrets. A trace backend may store only a sample, so absence of a trace is not proof that a request never occurred.

Logs and traces complement each other. Logs provide event detail; spans provide operation timing and causal structure. A log can contain the active trace and span identifiers so the operator can open the exact trace from a failed event. Metrics show whether the problem is widespread; exemplars can associate a specific measurement with a trace sample.

### Context across queues and asynchronous work
In synchronous HTTP, trace context is commonly propagated in request headers using the W3C Trace Context format. A downstream service extracts the context and creates a child span. OpenTelemetry instrumentation can perform this automatically when configured correctly.

A queue introduces a time and process boundary. The producer should inject trace context into message headers or message properties; the consumer extracts it and creates a processing span. The consumer may create a child span or a span link depending on the causal model. A link is useful when one batch or operation is caused by multiple messages, or when asynchronous processing should not be represented as a long parent-child duration. Do not confuse the time spent waiting in a queue with the consumer's processing time. Record enqueue time, dequeue time, processing duration and queue age separately.

If a trace ends at message publication, inspect the producer instrumentation, propagation format, broker header mapping and consumer extraction. Do not copy an arbitrary trace ID into a custom field and assume the tracing system will reconstruct parentage. Use the supported propagator and preserve trace context across retries and dead-letter flows where doing so is meaningful.

## Worked Example
**Scenario:** Diagnose checkout spanning API, inventory, payment and broker.

Assume checkout receives 1,000 requests per minute. A dashboard shows p99 latency increased from 450 ms to 2.4 seconds, while the overall error rate remains stable. The checkout API calls inventory and payment, writes an order state, then publishes an order-confirmed event. A worker later sends confirmation.

Start with metrics: slice latency by route, region, version and status. Avoid a user ID metric label. The increase appears only on checkout version 2.8 in one region. A deployment marker shows version 2.8 was released shortly before the change.

Use an exemplar or a sampled slow trace. The trace shows API validation 8 ms, inventory 25 ms, payment 180 ms, database transaction 1,950 ms and broker publication 20 ms. The database span includes waiting for a connection. Logs with the same trace and span context show the pool-wait event and deployment version. The queue consumer trace begins after propagation and reveals no additional delay.

| Signal | Example observation | Question answered |
|---|---|---|
| Metric | Checkout p99 and DB pool wait rose | How widespread and when did it change? |
| Trace | A slow request spends most time waiting for a DB connection | Where is time spent? |
| Structured log | Pool acquisition timeout and version 2.8 | What happened in this operation? |
| Change marker | Version 2.8 deployed at 10:02 | What changed near the start? |

The first hypothesis is connection-pool contention introduced by a new transaction scope. Compare healthy version 2.7 and affected version 2.8, then inspect pool usage, transaction duration and query spans. Do not jump directly to increasing the pool size: the database may already be saturated, and a larger pool could make it worse. A reversible mitigation might roll back version 2.8 or disable the newly introduced path. Verify p99 and pool wait recover after mitigation.

## Practical Activity
Design privacy-aware telemetry fields for one customer checkout request. Define:
- at least five structured events with stable names and redacted fields;
- counters, gauges and histograms with units and bounded labels;
- spans at API, inventory, payment, database, broker and consumer boundaries;
- the trace propagation path through the queue;
- sampling and retention assumptions;
- a cardinality budget and a list of fields that must never enter telemetry.

Include one failure example where context is lost and explain how an operator would detect it.

## Common Mistakes and Misconceptions
- **Use IDs as metric labels:** unbounded identifiers multiply time series. Keep request and user identifiers in access-controlled logs or traces.
- **Log secrets:** logs are copied, indexed and retained widely. Redact before export and test the policy.
- **Use averages only:** a small slow population can disappear inside the mean. Use histograms and tail percentiles.
- **Assume a trace is always complete:** sampling, instrumentation gaps and propagation failures create partial views.
- **Create one span for every function:** excessive detail increases overhead and noise. Instrument boundaries that answer operational questions.
- **Treat queue time as worker execution time:** record enqueue age and processing duration separately.
- **Assume a trace ID is a user ID:** trace IDs are correlation identifiers, not stable identity or authorization credentials.

## Knowledge Check With Answer Guidance
1. **Which signal traces a request path?** A distributed trace, built from spans, shows the path and timing across services. Logs and metrics can link to it.
2. **Why are user IDs high cardinality?** Each distinct user can create another series for every label combination. A large user population can overwhelm a metrics backend.
3. **Why use a histogram?** It preserves a distribution that can be aggregated to estimate latency percentiles; an average hides the tail.
4. **How should a trace cross a queue?** Inject supported trace context into message metadata and extract it at consumption, creating a child or linked span appropriate to the workflow.

## Assessment and Expected Learning Outcome
Submit a telemetry design and a short diagnosis of the checkout scenario. The learner must choose useful signals, identify the slow dependency from evidence, correlate logs and traces, explain asynchronous context propagation and avoid sensitive or high-cardinality fields. The assessment is not passed by listing tool names without explaining the questions those tools answer.

## Glossary
- **Telemetry:** Data emitted about system behaviour.
- **Structured log:** Event record represented with named fields.
- **Metric:** Numeric measurement aggregated over time.
- **Counter:** Cumulative event measurement.
- **Gauge:** Measurement that can increase or decrease.
- **Histogram:** Distribution of observed values represented in aggregatable form.
- **Trace:** Causal view of one unit of work across components.
- **Span:** Timed operation within a trace.
- **Cardinality:** Number of distinct time series or attribute combinations.
- **Exemplar:** Measurement sample associated with trace context.

## Further Reading
- OpenTelemetry Observability Primer: https://opentelemetry.io/docs/concepts/observability-primer/
- OpenTelemetry Context Propagation: https://opentelemetry.io/docs/concepts/context-propagation/
- OpenTelemetry Logs Data Model: https://opentelemetry.io/docs/specs/otel/logs/data-model/
- OpenTelemetry Metrics Data Model: https://opentelemetry.io/docs/specs/otel/metrics/data-model/
- OpenTelemetry Trace Data Model: https://opentelemetry.io/docs/specs/otel/trace/data-model/
- W3C Trace Context: https://www.w3.org/TR/trace-context/

## Topic-Specific Visual
![Logs, Metrics, Traces and Correlation: One request ID connects metrics, structured events and trace.](../assets/svg/01-logs-metrics-traces-and-correlation.svg)

**Figure 18.1:** Read from service instrumentation to the three signals, then follow correlation identifiers across HTTP and queue boundaries. The same request can be explored as a metric anomaly, a trace and a set of structured events.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
