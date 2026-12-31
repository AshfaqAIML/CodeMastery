---
lesson_id: SQL-CH23-L01
chapter_id: SQL-CH23
course_id: SQL
title: "Define Requirements, Entities, Grain, and Acceptance Criteria"
status: completed
difficulty: advanced
estimated_minutes: 150
order: 1
tags: [sql, postgresql, capstone, requirements, data-modelling, grain, acceptance-criteria]
---

# Define Requirements, Entities, Grain, and Acceptance Criteria

![Capstone project context and boundaries](../assets/01-capstone-project-context.svg)

## Lesson purpose

A professional database project should not begin with `CREATE TABLE`. It should begin with a shared understanding of the problem, the people who need an answer, the decisions the database must support, and the evidence that will prove the solution works.

This lesson starts the course's final capstone: a small but realistic retail operations database. You will translate a business brief into requirements, define the entities that need to be represented, state the grain of each important table and report, and write acceptance criteria that can later become SQL tests.

The project will continue through the remaining four lessons. The goal is not to design the largest possible database. The goal is to build a coherent, reproducible, secure, tested, and explainable solution whose scope is clear.

The examples use PostgreSQL. The business and records are fictional teaching examples; they do not describe a real retailer or real customers.

## Learning Objectives

By the end of this lesson, you should be able to:

- Turn a vague business request into specific, prioritised requirements.
- Separate functional requirements from quality and operational requirements.
- Identify entities, relationships, attributes, and candidate keys.
- State the grain of each table before deciding how it should be joined or aggregated.
- Distinguish order value, merchandise sales, and payment cash flow.
- Define business rules for dates, status, currency, optional customers, and refunds.
- Write acceptance criteria that can be checked using SQL and documented evidence.
- Establish the capstone's scope, assumptions, exclusions, and deliverables.

## Prerequisites

Learners should have completed the preceding SQL lessons on relational tables, keys and constraints, joins, aggregation, date/time values, data loading, CTEs, transactions, security, and production query engineering. The capstone is an integration exercise and assumes familiarity with these topics, but the project brief explains the specific business rules used here.

## The capstone brief

Imagine that **Northstar Retail** operates several stores. Each store exports order, product, customer-reference, and payment records from its point-of-sale system. Managers currently combine spreadsheets to answer basic questions. Different teams use slightly different definitions of a completed order, a sale, and a refund. Reports sometimes disagree because records are duplicated, dates are interpreted in different time zones, and an order can have several product lines or several payment events.

The business wants one dependable SQL database and a documented reporting layer.

The first request from the manager is deliberately vague:

> “Build us a database where we can see sales by store, understand which products are selling, check customer activity, and make sure payment records match the orders. It should be reliable and easy to update every month.”

This is a starting point, not a specification. It leaves unanswered questions:

- What does “sales” mean: order totals, item totals after discount, or money collected?
- Are cancelled orders included?
- How are refunds represented?
- Can a customer place an order without being identified?
- Can one order contain many products?
- Can one order have more than one payment attempt?
- Which time zone determines a reporting month?
- What should happen to an invalid source record?
- How will anyone know that the database is correct?

The engineer's task is to resolve these questions before implementation. A reasonable assumption must be written down and approved; it should not remain hidden inside a query.

## Turn the brief into requirements

A **requirement** describes something the solution must do or a quality it must satisfy. Keep requirements specific enough to review and test.

### Identify stakeholders and decisions

For this project, assume the main users are:

| Stakeholder | Decision or task | Information needed |
|---|---|---|
| Store manager | Compare store performance | Completed sales by store and reporting month |
| Merchandising manager | Review product performance | Units and net merchandise sales by product and category |
| Customer operations | Understand repeat activity | Order counts and recent purchase dates by customer reference |
| Finance reviewer | Reconcile payment activity | Successful captures, refunds, reversals, and net payment activity |
| Data engineer | Refresh the dataset | Import outcomes, rejected rows, duplicate handling, and reconciliation evidence |
| Database administrator | Control access and reliability | Roles, privileges, migrations, tests, and operational monitoring |

A useful requirements conversation asks what decision each report supports. “Show everything” is not a stable requirement. A well-defined question leads to a useful data model and a testable query.

### Functional requirements

Functional requirements describe behaviour the system must provide.

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Record stores, products, customer references, orders, and order lines with stable identifiers. | Must |
| FR-02 | Record the store and order timestamp for every order. A customer reference may be absent for a guest purchase. | Must |
| FR-03 | Preserve quantity, unit selling price, and line discount as they applied when the order was placed. | Must |
| FR-04 | Record payment events separately from order lines, including event type, outcome, amount, and event time. | Must |
| FR-05 | Produce monthly completed-order merchandise sales and units by store and product. | Must |
| FR-06 | Produce customer activity summaries without exposing unnecessary personal details. | Should |
| FR-07 | Reconcile successful payment captures with successful refunds and reversals. | Must |
| FR-08 | Retain import outcomes so accepted, rejected, and duplicate source records can be explained. | Must |

Priorities matter. If a project has no agreed priority, every request becomes urgent and scope becomes impossible to control. “Must” requirements define the minimum acceptable capstone. “Should” requirements are valuable but can be postponed if they threaten the core deliverable.

### Quality and operational requirements

Non-functional requirements describe how the solution should behave, rather than adding another business report.

| ID | Quality requirement | Evidence |
|---|---|---|
| NFR-01 | The build and refresh process must be repeatable. | A documented run order and repeatable import/reconciliation results |
| NFR-02 | Relational integrity must be enforced in the database. | Primary keys, foreign keys, unique constraints, checks, and tests |
| NFR-03 | The design must avoid unnecessary customer personal information. | Documented field inventory and access model |
| NFR-04 | Analysts must not be able to modify operational source tables. | Read-only role test |
| NFR-05 | Important reports must have documented definitions and test evidence. | Data dictionary, query descriptions, expected results |
| NFR-06 | The design must support review and diagnosis. | Migration history, query plans, and a short monitoring note |

Avoid vague requirements such as “the database must be fast” or “the data must be clean”. Define the workload or data rule that matters and decide what evidence will demonstrate it. Performance targets should reflect the eventual workload and environment; this lesson does not invent a universal response-time limit.

## Set the project boundary

A capstone becomes manageable when its exclusions are explicit.

### Included in this project

- A fictional, multi-store retail dataset.
- One reporting currency: INR. Currency conversion is outside this project's scope.
- Store, customer-reference, product, sales-order, order-line, and payment-event data.
- Order and payment status handling.
- CSV staging, profiling, cleaning, quarantine, and reconciliation in Lesson 3.
- Versioned PostgreSQL schema migrations in Lesson 2.
- Analytical reports and a documented query portfolio in Lesson 4.
- Roles, tests, review, and a stakeholder-facing presentation in Lesson 5.

### Not included

- Live point-of-sale integration or payment-gateway connectivity.
- Real customer names, phone numbers, addresses, or card details.
- Inventory replenishment, supplier purchasing, payroll, tax filing, or accounting-ledger replacement.
- Foreign-exchange conversion or multi-currency consolidation.
- A web application, dashboard frontend, or business-intelligence deployment.
- Claims of regulatory certification or production readiness based only on completing this educational project.

These exclusions do not imply that the topics are unimportant. They prevent the learner from quietly turning a SQL capstone into several unrelated software projects.

## Identify the entities

An **entity** is a kind of thing about which the system needs to store facts. A table will often represent an entity, while a row represents one instance of that entity.

The core model uses six entities:

| Entity | What it represents | Example identifier |
|---|---|---|
| Store | One retail location | `store_id` |
| Customer | One customer reference used by the retailer | `customer_id` |
| Product | One product in the catalogue | `product_id` |
| Sales order | One checkout/order transaction | `order_id` |
| Sales order item | One product line within an order | `order_item_id` |
| Payment event | One capture, refund, reversal, or attempted payment event | `payment_event_id` |

This list is deliberately small. It is enough to answer the agreed questions while keeping the relationships understandable.

### Understand the relationships

- One store can be associated with many sales orders. Each sales order belongs to one store.
- A customer can place many sales orders. An order may have no identified customer when it is a guest purchase.
- One sales order contains one or more order-item rows when it is a completed sale.
- Each order-item row refers to one product. A product can appear on many order-item rows.
- One sales order can have zero or many payment events. A payment attempt can fail, a capture can succeed, and a later refund or reversal can be recorded as another event.

A payment event is not an order line. A single order may contain several products and may also have multiple payment events. Joining these two one-to-many relationships in one raw query can multiply rows. Lesson 4 will use this model to show why order lines and payment events should be aggregated at their own grains before their totals are combined.

![Core entity relationship model](../assets/02-capstone-entity-relationship.svg)

## State the grain before designing columns

The **grain** of a table is the precise meaning of one row. It is not merely a description of the table's subject. It tells a reader what a row represents and helps prevent double counting.

Write the grain in a sentence before creating the table.

| Table | Grain statement | Example |
|---|---|---|
| `store` | One row per retail store | Store 03 |
| `customer` | One row per stable customer reference | Customer 104 |
| `product` | One row per product catalogue item | Product 501 |
| `sales_order` | One row per checkout transaction | Order 9001 |
| `sales_order_item` | One row per distinct line on one order | Order 9001, line 2 |
| `payment_event` | One row per recorded payment event or attempt | Capture event 7701 |

The order-item grain is not “one row per order”. An order with four lines has four rows in `sales_order_item`. The payment-event grain is not “one row per order” either. Several events can relate to the same order.

This difference matters when calculating measures:

- Order count should count orders, not order-item rows.
- Units sold should sum item quantities.
- Merchandise sales should sum the defined net line amount.
- Net payment activity should be calculated from payment events using the event rules.

![Table grains and measure ownership](../assets/03-capstone-grain-and-measures.svg)

### Separate facts that belong to different grains

An order-level value repeated on every order-item row can be accidentally summed several times. A payment amount repeated across product lines can be multiplied by the number of items. A product's current catalogue price should not replace the price charged on a historical order.

For this reason:

- Store order-level attributes such as order timestamp, store, customer reference, and status on `sales_order`.
- Store item-level attributes such as quantity, unit price at sale, and discount on `sales_order_item`.
- Store each payment attempt or financial event on `payment_event`.
- Store current catalogue descriptions and categories on `product`.

The price recorded on the order item is a snapshot of the selling price at the time of sale. The product table's current catalogue price can change later; historical sales must not silently change when the catalogue is updated.

## Define the business rules

A business rule gives a consistent meaning to data. It should be written in ordinary language first and translated into constraints or queries in the following lessons.

### Order status and merchandise sales

For this project, the allowed order statuses are:

- `completed`: a checkout transaction considered a completed sale.
- `cancelled`: an order cancelled before it qualifies as a completed sale.

The capstone's **net merchandise sales** measure is defined as:

`SUM(quantity × unit_price_at_sale − line_discount_amount)`

for order items belonging to completed orders in the selected reporting period.

The measure is based on the order's item lines, not on payment events. Refund activity is tracked separately. This distinction allows a report to show sales activity and payment cash movement without pretending they are the same measure.

### Payment event rules

Each payment event has:
- An event type: `capture`, `refund`, or `reversal`.
- An outcome: `succeeded` or `failed`.
- A positive event amount.
- An event timestamp and a link to its order.

A successful capture increases net payment activity. A successful refund or reversal reduces it. Failed events do not change the net amount. A refund is recorded as a positive amount with a refund event type; do not store it as a negative amount as well, or it will be subtracted twice.

This simplified model records financial events for reconciliation. It is not a bank settlement ledger and does not claim to model every payment-provider workflow.

### Time and reporting period

All order and payment event timestamps are stored as `timestamptz`. The capstone uses UTC as its reporting calendar to keep the example unambiguous. A report for January 2026 uses the half-open interval:

```sql
WHERE created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
  AND created_at <  TIMESTAMPTZ '2026-02-01 00:00:00+00'
```

The lower bound is included and the upper bound is excluded. Do not use an invented “last second” of a month. A future local-time-zone report would need to state the business time zone and convert its calendar boundaries explicitly.

### Currency and numeric values

The project uses INR only. Monetary fields use fixed-precision `numeric`, not approximate floating-point types. The order-item quantity must be greater than zero. Unit selling price and discount amount cannot be negative. The discount cannot exceed the line's gross amount.

A line's gross amount is `quantity × unit_price_at_sale`; its net amount subtracts the line discount. The design must define how many decimal places are allowed for monetary values and apply one consistent rounding policy.

### Customer identification and privacy

A customer reference may be absent for a guest purchase. Reports should not require a name, phone number, email, or street address to analyse sales. This capstone uses stable customer IDs only. The final security lesson will create a restricted reporting role and demonstrate that analyst access does not imply access to operational write permissions.

## Write acceptance criteria

An **acceptance criterion** states a condition that must be true before a requirement is accepted. It should be observable and testable.

Avoid writing “the import should be correct”. State what correct means.

| ID | Acceptance criterion | How it will be checked |
|---|---|---|
| AC-01 | Every store, product, customer reference, order, order item, and payment event has a stable primary key. | Inspect schema and test primary-key constraints. |
| AC-02 | Every order references exactly one existing store. | Foreign-key constraint and orphan-row query. |
| AC-03 | A guest order may have no customer reference; a non-null reference must identify an existing customer. | Nullable foreign key and test cases. |
| AC-04 | Every order item references one existing order and one existing product. | Foreign-key constraints and negative tests. |
| AC-05 | Item quantity is positive; unit price and discount are non-negative; discount does not exceed gross line value. | Check constraints and boundary tests. |
| AC-06 | Completed orders have at least one order-item line. | Data-quality query or controlled validation rule. |
| AC-07 | A product's later catalogue price change does not rewrite the selling price saved on an earlier order item. | Historical-price fixture and regression test. |
| AC-08 | Cancelled orders are excluded from completed-order merchandise sales. | Expected-versus-actual report test. |
| AC-09 | Successful captures increase net payment activity; successful refunds and reversals reduce it; failed events contribute zero. | Payment-event test fixture and reconciliation query. |
| AC-10 | An order with multiple items and multiple payment events is not double-counted in either measure. | Multi-row join fixture and separate-grain aggregation test. |
| AC-11 | Monthly reports use the documented UTC half-open time interval. | Rows exactly at both boundaries. |
| AC-12 | Imported invalid rows are retained in a rejected-record path with a reason; they are not silently discarded. | Import reconciliation and quarantine inspection. |
| AC-13 | An analyst role can read approved reporting objects but cannot modify operational source tables. | Permission tests executed as that role. |
| AC-14 | A clean database build and an upgrade from the previous supported schema produce the same intended final schema. | Migration tests from both starting states. |

Acceptance criteria provide the bridge between a business request and the test suite. In later lessons, some criteria become constraints, some become transformation tests, and some become review or permission checks. Not every rule belongs in one table constraint: for example, “completed orders have at least one item” involves more than one table and must be validated through a suitable transaction workflow, deferred mechanism, or data-quality test.

![Requirements to acceptance evidence](../assets/04-requirement-to-acceptance-matrix.svg)

## Create a traceability map

A traceability map connects each requirement to the model, implementation, test, and final evidence. It helps prevent a common project failure: a report is built because it is interesting, while a requirement that someone actually needs remains unimplemented.

Example:

| Requirement | Entities involved | Later implementation | Evidence |
|---|---|---|---|
| FR-05 Monthly sales by store | `store`, `sales_order`, `sales_order_item` | Monthly store sales query | Known fixture total and boundary tests |
| FR-05 Product performance | `product`, `sales_order_item`, `sales_order` | Units and net sales by product | Expected product totals |
| FR-07 Payment reconciliation | `sales_order`, `payment_event` | Payment event roll-up by order | Captures less refunds and reversals |
| FR-08 Import transparency | Staging and rejected-record structures | Controlled load and quarantine process | Source count = accepted + rejected, with duplicate treatment documented |
| NFR-04 Read-only analyst | Roles and reporting views | Least-privilege role and grants | Denied write attempt and successful read |

A requirement with no implementation path is not yet covered. A report with no acceptance criterion is difficult to approve. A test with no requirement may still be useful, but the team should know what risk it protects against.

## Scope the eventual deliverables

By the end of the five-lesson capstone, the learner should be able to provide a reviewable project package:

- A short requirements and assumptions document.
- An entity relationship diagram and grain definitions.
- A PostgreSQL schema with constraints and versioned migrations.
- Repeatable source-data staging, cleaning, rejection, and reconciliation.
- A documented portfolio of analytical and advanced SQL queries.
- A controlled database access model.
- A test pack with expected results and acceptance evidence.
- A concise review and monitoring note.
- A stakeholder summary explaining the questions answered, important findings, limitations, and suggested next steps.

The capstone is complete only when the package can be rebuilt and its important claims can be checked. A folder of SQL statements is not enough if no one can tell what they mean or whether their results are reliable.

## Common planning mistakes

| Mistake | Why it creates risk | Better approach |
|---|---|---|
| Creating tables before clarifying the business question | The schema may preserve the wrong facts | Write requirements and decisions first |
| Treating every row as an order | Order lines and payment events have different grains | State a grain for each table |
| Calling payment captures “sales” | Cash events and merchandise activity answer different questions | Define separate measures |
| Using a product's current price for historical orders | Catalogue updates rewrite the interpretation of past sales | Store the selling-price snapshot on each order line |
| Making customer identity mandatory | Guest purchases may be lost or misrepresented | Allow a missing customer reference |
| Hiding assumptions in query filters | Different analysts produce different results | Document status, time-zone, and refund rules |
| Writing vague acceptance criteria | Reviewers cannot prove completion | Define observable expected outcomes |
| Expanding the scope to a full retail platform | The capstone stops being a focused SQL project | Record exclusions and prioritise the must-have requirements |

## Practical lab: complete the project definition

Before starting Lesson 2, prepare a short project definition using the Northstar Retail brief.

### Task A — Requirements

Write at least six functional requirements and four quality or operational requirements. Give every requirement an ID and a priority. At least one requirement must cover sales reporting, one payment reconciliation, and one import-quality concern.

### Task B — Entities and relationships

Draw the six core entities and label the relationships with their one-to-many or optional cardinality. State which relationship permits a missing customer reference and why.

### Task C — Grain

Write one sentence describing the grain of every table. Then answer: why should order-item rows and payment-event rows not be joined and summed without first considering their separate grains?

### Task D — Business definitions

Document:
- What qualifies as a sale?
- How are discounts applied?
- How are successful refunds and reversals represented?
- Which time zone defines a reporting month?
- How are guest purchases represented?
- Which currency is in scope?

### Task E — Acceptance criteria

Choose at least eight acceptance criteria from the table, rewrite them in your own words, and state the exact SQL test, constraint, or inspection that will provide evidence.

### Task F — Scope and approval

List three features explicitly excluded from the capstone. Write a one-paragraph scope statement that a manager could approve before implementation.

**Deliverable:** a requirements brief, entity/grain table, relationship diagram, business-rule list, and acceptance-criteria checklist. Keep these artefacts; Lessons 2–5 will use them as the specification for the database build.

## Knowledge check

**1. Why should requirements be written before creating tables?**

Because the model should represent agreed business facts and decisions. Starting with tables can lock the project into assumptions that have not been discussed or tested.

**2. What is the grain of a sales-order-item table?**

One row represents one distinct product line within one order, not the entire order.

**3. Why are payment events separate from order items?**

They represent different business events and different grains. An order can contain multiple product lines and multiple payment events, so combining both one-to-many sets can multiply rows.

**4. Why store unit price on the order item if the product already has a catalogue price?**

The order item needs the selling price that applied when the transaction occurred. The current catalogue price can change later.

**5. What is the difference between net merchandise sales and net payment activity in this capstone?**

Net merchandise sales is calculated from eligible order-item values after line discounts. Net payment activity is calculated from successful payment captures less successful refunds and reversals.

**6. Why is a half-open time interval useful for monthly reporting?**

It includes the month's start and excludes the next month's start, avoiding fragile assumptions about the final instant of a month.

**7. What makes an acceptance criterion useful?**

It states an observable condition and identifies how the team can check that the condition is true.

**8. Does every acceptance criterion need to become a table constraint?**

No. Some rules involve multiple tables, a workflow, a report, or an operational permission and are better tested at those levels.

## Lesson takeaways

- Start with stakeholders, decisions, and requirements—not table creation.
- Keep the capstone's scope and exclusions explicit.
- Model the six core entities needed for the retail questions.
- State each table's grain before designing joins and measures.
- Keep merchandise sales and payment-event activity as separate definitions.
- Preserve historical selling prices on order lines.
- Make time-zone, status, refund, currency, and guest-customer rules explicit.
- Turn business expectations into acceptance criteria and trace each one to implementation and evidence.
- Treat the project brief as the contract for the remaining capstone lessons.

## Further reading

- [PostgreSQL data definition](https://www.postgresql.org/docs/current/ddl.html) — tables, constraints, and relational structure.
- [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — primary keys, foreign keys, unique constraints, and checks.
- [PostgreSQL date/time types](https://www.postgresql.org/docs/current/datatype-datetime.html) — timestamps and time-zone-aware values.
- [PostgreSQL numeric types](https://www.postgresql.org/docs/current/datatype-numeric.html) — exact numeric storage for financial values.
