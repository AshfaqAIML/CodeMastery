---
lesson_id: SQL-CH22-L04
chapter_id: SQL-CH22
course_id: SQL
title: "SQL Review, Monitoring, and Regression Control"
status: completed
difficulty: intermediate
estimated_minutes: 125
order: 4
tags: [sql, postgresql, code-review, monitoring, explain, performance, regression]
---

# SQL Review, Monitoring, and Regression Control

## Lesson purpose

A SQL change is not ready for production merely because it is readable and its tests pass. A reviewer must understand its effect on data, security, workload, and the application. After release, the team must also know whether the database behaves as expected. Monitoring helps reveal what is happening now; regression control helps detect when a previously acceptable query or transformation becomes worse.

This lesson brings those practices together. You will learn how to review SQL changes systematically, investigate performance with PostgreSQL's monitoring tools, establish meaningful baselines, and control regressions without relying on fragile tests or arbitrary thresholds.

The examples use PostgreSQL. Monitoring permissions, configuration, extension availability, and exact metrics can vary with the server version and hosting provider.

## Learning Objectives

By the end of this lesson, you should be able to:

- Review a SQL change for correctness, maintainability, data safety, security, and operational impact.
- Read an execution plan and investigate a performance concern with evidence.
- Use `pg_stat_activity` to inspect active sessions and wait events.
- Use `pg_stat_statements` to identify query patterns consuming database time or I/O.
- Explain the purpose and risks of slow-query logging and `auto_explain`.
- Build a baseline using workload-relevant measures rather than one timing result.
- Distinguish a performance regression from normal variation.
- Plan post-release verification and a feedback loop into future reviews.

## Prerequisites

Learners should understand joins, indexes, query plans, application SQL, transactions, and database security. The earlier lessons in this chapter establish the review, migration, and testing practices used here.

## SQL review is more than formatting

A code review is an independent check that a proposed change meets its requirement and can be operated safely. Formatting and naming help a reviewer understand the query, but they do not prove that it returns the right rows.

A useful review examines five connected areas:

| Review area | Questions to ask |
|---|---|
| Correctness | Does the query answer the stated business question? Are joins, filters, NULLs, grouping, and duplicates handled correctly? |
| Data safety | Could the change update or delete more rows than intended? Are constraints and transaction boundaries appropriate? |
| Security | Does it expose sensitive columns or rows? Are parameters safe? Are privileges limited? |
| Performance | Is the access path reasonable for representative data sizes? Are estimates, actual rows, I/O, and repeated work understood? |
| Operability | Can the change be deployed, monitored, diagnosed, and recovered? Is its behaviour documented? |

The reviewer should read the requirement before reading the implementation. Otherwise, a query can look plausible simply because its author has already shaped the question around the query they wrote.

### Review the result's meaning

For every non-trivial query, state what one output row represents. This is the result's **grain**. Then check that every join preserves the intended grain or changes it deliberately.

Suppose one order has three line items. Joining the order to its items produces three joined rows. If an order-level total is summed after that join, the total may be counted three times. A review should ask whether the query aggregates at the correct level before combining different grains.

Check the following details:

- Join keys: are they unique on the side that is expected to be one-to-one?
- Filters: should a condition belong in `WHERE`, `ON`, or `HAVING`?
- Outer joins: does a later filter accidentally remove unmatched rows?
- NULL behaviour: is unknown treated differently from zero or an empty string?
- Aggregates: is the count measuring rows, non-NULL values, or distinct entities?
- Time ranges: are the reporting time zone and boundary rules explicit?
- Sorting and pagination: is the order deterministic where the application depends on it?

A useful review comment identifies the risk and gives a reproducible example. “This join may duplicate the order total because one order can have multiple items; test an order with three items” is more actionable than “check the join”.

## Review data-changing SQL with extra care

A data-changing statement needs a clear target and a safe way to prove its effect before committing.

For an update, inspect the target rows with the same predicate:

```sql
SELECT
    customer_id,
    status
FROM customer
WHERE status = 'pending'
  AND updated_at < TIMESTAMPTZ '2026-01-01 00:00:00+00'
ORDER BY customer_id
LIMIT 50;
```

Then review the intended update and the expected number of affected rows. In a controlled environment, a transaction can make it possible to inspect the result and roll back:

```sql
BEGIN;

UPDATE customer
SET status = 'inactive'
WHERE status = 'pending'
  AND updated_at < TIMESTAMPTZ '2026-01-01 00:00:00+00';

-- Inspect the affected data and compare it with the expected target set.

ROLLBACK;
```

Do not copy this pattern blindly into a deployment script that must commit. It is a review technique for a controlled test or rehearsal. In production, use an approved execution plan with appropriate backups, batching, verification, and recovery steps.

For `DELETE`, review dependent foreign keys, cascades, retention rules, and downstream consumers. For `INSERT` and `UPSERT`, review uniqueness assumptions and conflict behaviour. For migrations, use the compatibility and recovery principles from Lesson 2.

## Establish a performance baseline

A performance baseline describes how a known workload behaves under a known set of conditions. Without a baseline, “the query is slow” is difficult to assess, and “the new query is faster” may be based on one lucky run.

A useful baseline records:

- The query or workload being measured and its purpose.
- Representative data volume and distribution.
- Relevant database version, configuration, and indexes.
- Parameter shapes, such as small and large date ranges or common and rare customer IDs.
- Call volume and the number of rows returned or affected.
- Planning and execution time where available.
- I/O or buffer activity and any relevant waits.
- The measurement window and deployment version.

### Measure a distribution, not one run

A query that usually completes quickly but occasionally takes several seconds may be more disruptive than a query that consistently takes slightly longer. For application-facing work, teams often monitor percentiles:

- **p50:** the median; half the observations are at or below this value.
- **p95:** 95% of observations are at or below this value.
- **p99:** 99% of observations are at or below this value.

Also track throughput and error rate. A low average response time does not help if requests are failing or the database is running out of connection capacity.

Targets should come from the application's service-level objectives and user impact. Do not invent a universal rule such as “every SQL statement must be under 100 milliseconds”. A back-office report, a checkout lookup, and a nightly warehouse transformation have different expectations.

## Investigate plans with EXPLAIN

PostgreSQL's `EXPLAIN` displays the plan chosen by the query planner. The plan is a tree of operations such as sequential scans, index scans, joins, sorts, and aggregates.

Start with an estimated plan:

```sql
EXPLAIN
SELECT
    sales_order.order_id,
    sales_order.created_at,
    sales_order.total_amount
FROM sales_order
WHERE sales_order.customer_id = 42
  AND sales_order.created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
ORDER BY sales_order.created_at DESC;
```

This shows estimated row counts and costs. Planner cost units are not milliseconds; they are internal estimates used to compare alternative plans.

When it is safe to execute the statement, use:

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT
    sales_order.order_id,
    sales_order.created_at,
    sales_order.total_amount
FROM sales_order
WHERE sales_order.customer_id = 42
  AND sales_order.created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
ORDER BY sales_order.created_at DESC;
```

`ANALYZE` runs the statement and reports actual row counts and execution times. `BUFFERS` adds information about shared, local, and temporary blocks used. Compare estimated rows with actual rows, inspect loops, sorts, temporary I/O, rows removed by filters, and whether the plan processes far more data than the result needs.

**Important:** `EXPLAIN ANALYZE` really executes the statement. For an `UPDATE`, `DELETE`, or other data-changing statement, effects occur as they normally would. A transaction followed by `ROLLBACK` can undo ordinary transactional database changes in a controlled test, but it does not undo external effects caused by triggers, extensions, or application code outside the transaction. Never use it casually against production data.

A sequential scan is not automatically a defect. It can be the best choice for a small table or a query that reads a large fraction of a table. An index scan is not automatically better. Interpret the plan in the context of table size, selectivity, cache state, and the rows required.

<escape>![SQL review quality gates](../assets/13-sql-review-quality-gates.svg)</escape>

## Inspect live database activity

The `pg_stat_activity` view provides a row for each server process and information about its current activity. It helps investigate long-running queries, idle-in-transaction sessions, and sessions waiting on locks or other events.

Example:

```sql
SELECT
    pid,
    usename,
    application_name,
    state,
    wait_event_type,
    wait_event,
    query_start,
    now() - query_start AS query_age,
    LEFT(query, 160) AS query_sample
FROM pg_stat_activity
WHERE state <> 'idle'
ORDER BY query_start NULLS LAST;
```

Interpret the state and wait information together. A session with a lock wait may be blocked by another transaction. A long-running query may be actively reading or sorting data. An idle-in-transaction session is not executing a statement at that instant, but it may still hold locks or prevent cleanup of old row versions.

Avoid terminating sessions without understanding the business operation and transaction state. First identify the blocking relationship, the owner of the session, and the effect of cancellation. Monitoring access to other users' query text and details is restricted; administrators or appropriately privileged monitoring roles may be needed.

## Find expensive query patterns with pg_stat_statements

`pg_stat_statements` groups statements by a query identifier and records planning and execution statistics. It helps answer questions such as:

- Which statement patterns consume the most total database execution time?
- Which statements run frequently?
- Which statements read many shared blocks?
- Did a workload's call count or execution time change after a release?

The extension requires configuration. In PostgreSQL, it must be included in `shared_preload_libraries`, which requires a server restart when changed. Query identifier calculation must be enabled, and the extension must be created in each database where its view is to be queried.

After the administrator has configured and restarted the server as required:

```sql
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;
```

An example query for reviewing the workload:

```sql
SELECT
    queryid,
    calls,
    ROUND(total_exec_time::numeric, 2) AS total_exec_ms,
    ROUND(mean_exec_time::numeric, 2) AS mean_exec_ms,
    rows,
    shared_blks_hit,
    shared_blks_read,
    LEFT(query, 180) AS query_sample
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 20;
```

Use total execution time to find statements that consume a large share of database time. Use call count and mean execution time to distinguish frequent small queries from rare expensive queries. Block statistics provide additional clues about data access.

This view is not a per-request tracing system. It aggregates executions of a normalised query identity; it does not preserve every parameter value and individual call duration. Averages can hide a slow tail. Pair it with application telemetry or tracing when you need per-request latency and parameter context.

Statistics are also counters over a measurement period. Resets, server restarts, workload changes, and configuration changes can affect comparisons. Record when the observation period began and avoid comparing counters from mismatched windows.

<escape>![Query monitoring sources and diagnostic workflow](../assets/14-observe-and-diagnose-query-performance.svg)</escape>

## Slow-query logging and automatic plans

Server logs can show statements that cross a configured duration threshold. A threshold that is too low can generate excessive log volume; one that is too high may hide issues that matter to users. Choose it according to the workload and operational capacity, and review log retention and access controls.

The PostgreSQL `auto_explain` module can automatically log plans for statements that exceed a configured duration. This can help diagnose a slow query that is difficult to reproduce manually. It also introduces overhead, particularly when per-node timing is enabled. Configure it deliberately and test the overhead before broad use.

Logs may contain SQL text, identifiers, or parameter values that expose sensitive business or personal information. Apply data-minimisation, redaction, access controls, and retention rules to database telemetry just as you would to application logs. Be especially careful with parameter logging.

## Regression control in code review and CI

A **regression** occurs when a change makes previously correct behaviour or an acceptable quality measure worse. Regressions can affect results, performance, security, or operational reliability.

A dependable regression process combines different types of evidence:

1. **Correctness checks:** compare expected and actual results, including duplicates and NULL behaviour.
2. **Schema checks:** verify constraints, indexes, views, permissions, and function definitions.
3. **Migration checks:** test clean installation and upgrades from a supported prior version.
4. **Performance checks:** compare representative workloads with a known baseline.
5. **Operational checks:** confirm logging, monitoring, recovery steps, and release compatibility.

Run deterministic correctness and migration tests on every relevant change. Performance checks can also run in CI, but shared runners and variable hardware can make small timing differences noisy. Use stable data, repeated measurements, and meaningful tolerances. For significant performance decisions, reproduce the workload in a controlled environment.

### Do not overfit tests to one execution plan

The planner can legitimately choose a different plan as table size, statistics, PostgreSQL version, hardware, or data distribution changes. A test that insists on one exact plan tree can become brittle even when user-visible performance remains acceptable.

Instead, test the business result and measure the performance properties that matter. You might check that a query does not unexpectedly scan a huge relation for a selective lookup, but confirm that expectation against representative data and a supported database version. Treat plan-shape assertions as targeted diagnostics, not a universal substitute for workload measurement.

### Compare like with like

A valid before-and-after comparison should keep the following stable:

- Dataset size and distribution.
- PostgreSQL version and important configuration.
- Cache and warm-up conditions, where practical.
- Query parameters and result size.
- Concurrent workload.
- Number of repetitions and measurement window.

Record the result even when the new version is slower. A review should explain whether the difference is acceptable, expected, or a release blocker. Do not select only the fastest run from either version.

<escape>![Regression control compares a change with its baseline](../assets/15-regression-baseline-comparison.svg)</escape>

## Monitor after deployment

Tests and staging reduce risk, but production has real traffic, concurrency, and data distributions. Every material SQL release should have a post-deployment verification plan.

Before deployment, decide:
- Which application endpoint, report, or job depends on the changed SQL.
- Which query fingerprint or dashboard will show its workload.
- Which latency, throughput, error, lock, or resource signals matter.
- What comparison window and previous baseline will be used.
- Who will investigate an alert and who can approve a rollback or fix.

After deployment:
1. Confirm the migration and application release completed.
2. Check the expected schema and data invariants.
3. Observe the relevant query patterns and application latency.
4. Compare the new measurement window with a comparable baseline.
5. Investigate material changes in calls, rows, time, buffers, or waits.
6. Record the outcome and any corrective action.

Do not declare success solely because there are no error messages. A query can return incorrect data without raising an exception. Use business reconciliation checks for important financial, inventory, or operational totals.

A release process becomes stronger when observations feed back into future work. If a query repeatedly causes lock waits, update the review checklist. If a transformation breaks on a boundary case, add that fixture to the regression suite. If monitoring cannot identify the responsible application, improve the application name or query observability.

<escape>![Release, monitor, learn, and improve](../assets/16-release-monitor-feedback-loop.svg)</escape>

## Practical lab: review and monitor a customer-order report

Assume the application uses the following business rule:

> Return each customer's paid-order count and paid-order total for a requested time window. Include customers with zero paid orders only if the report specification asks for them. The reporting time zone must be explicit.

### Part A — Review for correctness

Use the report from Lesson 1 or Lesson 3. Write down its output grain and check:
- Whether a customer with several orders appears once or once per order.
- Whether cancelled orders are excluded.
- Whether a zero-value paid order is counted.
- Whether the time range has explicit boundaries.
- Whether a customer with no paid orders should appear.

Create one deliberately incorrect join or filter and describe the test case that exposes it.

### Part B — Inspect its plan

Run `EXPLAIN` first. In a controlled database with representative data, run `EXPLAIN (ANALYZE, BUFFERS)`. Record:
- Estimated and actual rows.
- Scan and join operations.
- Shared buffer hits and reads.
- Sort or temporary work.
- Planning and execution time.

Explain one plan detail that deserves attention and one detail that is not automatically a problem.

### Part C — Inspect the workload

If `pg_stat_statements` is available, locate the query pattern and record calls, total execution time, mean execution time, affected or returned rows, and shared block reads. If it is not enabled, explain the administrative configuration that would be needed.

Use `pg_stat_activity` to identify active or waiting sessions in a test environment. Do not terminate a session as part of the exercise.

### Part D — Write a regression note

Compare the new query with its previous version using the same fixture and database conditions. Record the correctness-test result, performance evidence, any trade-off, and the decision: accept, revise, or investigate further.

Your evidence pack should include the business rule, SQL under review, expected result, test output, plan summary, observation window, and reviewer decision.

## Common review and monitoring mistakes

| Mistake | Why it is risky | Better practice |
|---|---|---|
| Approving SQL because it runs | Successful execution does not prove correct results | Review the requirement and test edge cases |
| Assuming every sequential scan is bad | It may be the cheapest plan for the workload | Interpret plans against table size and selectivity |
| Treating planner cost as milliseconds | Cost is a relative estimate | Measure actual execution when safe |
| Running `EXPLAIN ANALYZE` on production writes casually | It executes the statement | Use a controlled test or approved safe procedure |
| Watching only average latency | Tail delays can be hidden | Track percentiles and workload volume |
| Comparing counters across different windows | Resets and load changes distort comparison | Record time windows and configuration |
| Enforcing one exact plan in CI | Plans legitimately change | Test results and measure important performance properties |
| Logging all parameter values | Logs can expose sensitive data | Minimise, redact, restrict, and retain carefully |
| Killing a slow session immediately | It may interrupt important work | Inspect waits, blockers, and transaction state first |

## Knowledge check

**1. What five areas should a SQL review consider?**

Correctness, data safety, security, performance, and operability.

**2. Does a sequential scan always indicate a missing index?**

No. It can be the best plan for a small table or a query that reads a large proportion of the rows.

**3. What does `EXPLAIN (ANALYZE, BUFFERS)` add?**

It executes the statement and reports actual row counts and timing, along with buffer activity.

**4. What is the difference between `pg_stat_activity` and `pg_stat_statements`?**

`pg_stat_activity` shows live server-process activity; `pg_stat_statements` aggregates planning and execution statistics for query identities.

**5. Why is mean execution time not enough to describe user experience?**

It can hide occasional very slow calls and does not describe the latency distribution.

**6. Why can exact plan-tree assertions be fragile?**

The planner may choose a different valid plan when data, statistics, configuration, hardware, or database versions change.

**7. What should be checked after deployment in addition to errors?**

Schema and data invariants, application behaviour, query latency, workload volume, waits, and reconciliation results.

## Lesson takeaways

- A SQL review begins with the business requirement and the meaning of each output row.
- Review correctness, data safety, permissions, query cost, migration risk, and operational support together.
- Use `EXPLAIN` to inspect a plan and `EXPLAIN ANALYZE` only when actually executing the statement is safe.
- Use live activity views to investigate sessions and aggregated query statistics to identify expensive patterns.
- Build performance baselines from representative data, workload, and measurement windows.
- Control regressions with correctness tests, migration tests, reproducible performance comparisons, and post-release verification.
- Treat logs and query telemetry as potentially sensitive data.
- Feed production observations back into tests, reviews, and future design decisions.

## Further reading

- [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) — planner output and measured execution plans.
- [PostgreSQL monitoring statistics](https://www.postgresql.org/docs/current/monitoring-stats.html) — activity, waits, and cumulative database statistics.
- [pg_stat_statements](https://www.postgresql.org/docs/current/pgstatstatements.html) — statement-level planning and execution statistics.
- [auto_explain](https://www.postgresql.org/docs/current/auto-explain.html) — automatic logging of slow statement plans.
- [PostgreSQL ANALYZE](https://www.postgresql.org/docs/current/sql-analyze.html) — refreshing planner statistics after data changes.
