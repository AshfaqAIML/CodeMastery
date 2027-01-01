---
lesson_id: SYSTEM-DESIGN-CH21-L04
title: "Design Flash Sales, Ticketing and Inventory Reservation"
chapter_id: SYSTEM-DESIGN-CH21
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 55
order: 4
tags: "system-design,architecture,backend,scalability,inventory,ticketing,payments"
---

# Design Flash Sales, Ticketing and Inventory Reservation

## Lesson Summary

A flash sale creates an unusual workload: a very large audience arrives at nearly the same moment, but the product has a fixed and often tiny amount of inventory. A design must protect the inventory invariant while limiting pressure on databases and payment providers. It must also recover correctly when a browser disconnects, a payment call times out, an expiry worker runs late or two customers attempt to claim the final ticket.

This lesson develops an end-to-end design for a ticket sale. It explains atomic inventory allocation, seat-level and quantity-based reservation models, temporary holds, admission queues, payment idempotency, webhook processing, timeout reconciliation, operational controls and failure recovery.

## Why This Lesson Matters

A system can return fast responses and still be incorrect. In a ticketing system, selling one seat twice is a business failure even if every API request returned HTTP 200. A cache that displays a stale count is inconvenient; a database that commits two orders for one seat is unacceptable.

A flash sale also makes a normal traffic spike more dangerous. Hundreds of thousands of browsers may retry, refresh, poll, open several tabs or submit the same purchase more than once. If every request reaches the inventory database, contention can overload the exact component that must preserve correctness.

The design therefore has two separate jobs:

1. **Protect scarce inventory.** Only one transaction may claim a particular seat or the final available unit.
2. **Shape demand.** Admission controls how quickly requests reach inventory and payment services, while keeping the waiting experience understandable and fair.

These responsibilities must not be confused. A queue can reduce load, but it cannot guarantee that stock is not oversold. A payment provider can report that money was collected, but it does not decide which customer owns a ticket. The authoritative reservation transaction and the payment reconciliation process must cooperate through explicit state transitions.

## Learning Objectives

By the end of this lesson, you should be able to:

- define the inventory invariant and identify where it must be enforced;
- prevent overselling with a conditional atomic update or a seat-level claim transaction;
- explain how reservation holds, expiry, retries and cancellation interact;
- design an admission queue that controls origin load without pretending to reserve inventory;
- make reservation and payment operations idempotent;
- handle ambiguous payment outcomes, duplicate webhooks and late payment success;
- trace a purchase through databases, queues, payment providers and reconciliation workers;
- estimate a flash-sale workload and identify its likely hotspots;
- explain operational signals and safe fallback behavior during an incident.

## Prerequisites and Vocabulary

The design uses several earlier system-design ideas. A transaction groups database changes into one all-or-nothing unit. A unique constraint prevents duplicate values in the database. A conditional update changes a row only when a stated condition is true. Idempotency means that repeating the same logical operation does not repeat its side effect. A webhook is an HTTP event notification sent by an external service to your application. A reconciliation job compares local records with an external system and resolves differences.

A **flash sale** is a sale whose demand is concentrated into a short interval. **Inventory** is the finite quantity available for sale. A **reservation** is a temporary or final allocation of inventory to an order. A **hold** is a reservation with an expiry time: it prevents another buyer from claiming the same stock while the first buyer completes checkout. **Admission control** decides which visitors may enter the expensive purchase flow and at what rate. A **payment attempt** is one logical attempt to collect or authorise money; it is not the same thing as an order or reservation.

The examples use PostgreSQL-like SQL and a generic payment provider. Exact SQL, locking behavior, transaction isolation and payment API details must be checked against the actual database and provider selected for a product.

## Start With the Business Invariant

Before drawing components, write down what must never become false.

For quantity-based inventory, let:

- total quantity be the amount intentionally made available for sale;
- held quantity be the amount temporarily reserved by active holds;
- sold quantity be the amount committed to completed orders;
- available quantity be the amount still claimable.

The core invariant is:

**available + held + sold = total**

All four values must be non-negative. If inventory can be quarantined, refunded, cancelled or removed from sale, model those categories explicitly rather than silently changing the meaning of total.

For assigned seats, the more precise invariant is:

**each seat can belong to at most one active reservation or one confirmed order**

A seat must never be both available and sold, or held by two reservations. The database should enforce uniqueness and legal state transitions wherever possible.

Why is this stronger than checking a number on a page? Imagine there is one ticket left. Two application servers both read available = 1. Both decide that a ticket exists. Both decrement a value in their own memory and both send a payment request. The problem is not that the read was stale by a few milliseconds. The problem is that the decision and the mutation were not one atomic operation.

The correct question is not, “Did a previous read show enough stock?” It is, “Can this transaction claim the stock now, under a database-enforced condition?”

### What is authoritative?

A useful ownership model is:

| Information | Authority | Other copies |
|---|---|---|
| Sale configuration and sale window | Catalogue or event service | Cached display copy |
| Available/held/sold quantity | Inventory database transaction | Read cache and search index |
| Seat ownership | Seat rows plus constraints in the inventory database | Cached seat map |
| Reservation state | Reservation/order database | Queue and notification events |
| Payment outcome | Payment provider record, reconciled into a local payment ledger | Webhook queue and UI status |
| Admission position | Queue/admission service | Signed browser token or cookie |
| Ticket delivery entitlement | Confirmed order/ticket record | Email, wallet and mobile app copy |

A cache is useful for displaying approximate availability. It is not allowed to allocate the final unit. A queue token proves admission to a purchase flow, not ownership of a seat. A payment success page proves that the browser reached a page, not that the order is durably confirmed.

## Requirements and Assumptions

### Functional requirements

A buyer should be able to discover an event, view a price and availability summary, join a waiting room, enter checkout, select a quantity or specific seats, receive a temporary hold, pay, and obtain a confirmed ticket. A buyer should be able to inspect the state of an order after refreshing or reopening the application.

The seller or event organiser should be able to configure inventory, sale windows, price categories, per-customer purchase limits, hold duration and sale status. Support staff should be able to inspect an order and reconcile a payment without manually editing inventory counters.

### Quality requirements

The most important requirement is inventory correctness. The system must not oversell. It should also provide understandable admission behavior, protect the origin from sudden request floods, avoid duplicate charges, recover from provider and network failures, and produce an audit trail for disputes.

Availability is important, but it must not be achieved by weakening the inventory invariant. During a database incident, temporarily telling customers that checkout is unavailable is preferable to selling the same seat twice.

### Explicit assumptions for the worked example

Use these illustrative inputs:

| Input | Assumption |
|---|---:|
| Tickets released for one event | 4,000 |
| Visitors arriving near release | 200,000 |
| Visitor-to-ticket competition | 50 visitors per ticket |
| Initial admission target | 75 checkout sessions/second |
| Reservation hold duration | 6 minutes |
| Maximum tickets per order | 4 |
| Primary inventory database | One transactional relational database for the event |
| Payment integration | External provider with idempotent payment operations and status lookup |

These are teaching assumptions, not a production benchmark. The admission target must be load-tested against the complete path, including inventory writes, payment creation, fraud checks and support workflows. A real sale may require several admission tiers, a pre-queue, a lottery or a different policy.

## High-Level Architecture

Separate the system into a low-cost visitor path and a protected purchase path.

1. The edge layer serves static event information and applies bot controls, rate limits and a waiting-room policy.
2. The admission service issues a short-lived admission token when a visitor is allowed to proceed.
3. The purchase API verifies the token, user limits, sale window and idempotency key.
4. The reservation service performs the authoritative inventory transaction.
5. The payment coordinator creates a payment attempt and records its state.
6. The payment provider processes authorisation or collection outside the inventory transaction.
7. Webhook handlers and reconciliation workers update the local payment ledger and drive legal order transitions.
8. An outbox publisher sends durable events to ticket fulfilment, email, analytics and support systems.
9. Expiry workers release eligible holds through conditional database transitions.

A text view of the main path:

~~~text
Browser
  |
  v
Edge / bot protection / rate limit
  |
  +----> Event page and cached availability
  |
  v
Waiting room / admission token
  |
  v
Purchase API ----> Idempotency record
  |
  v
Reservation transaction ----> Inventory database
  |                                |
  |                         conditional claim
  |                         reservation + outbox
  v
Payment coordinator
  |
  v
Payment provider <----> Signed webhook endpoint
  |                         |
  |                         v
  +------------------> Payment ledger
                            |
                      reconciliation
                            |
                   confirm / release /
                   refund / manual review
                            |
                            v
                    Ticket fulfilment
~~~

![Design Flash Sales, Ticketing and Inventory Reservation: Admission, atomic inventory claim, temporary hold and the three payment outcomes.](../assets/svg/04-design-flash-sales-ticketing-and-inventory-reservation.svg)

**Figure 21.4 — Inventory and payment outcomes.** Read the diagram from left to right. Admission control limits the rate reaching checkout; the atomic inventory claim is the only step that allocates stock; the temporary hold prevents another buyer claiming it while checkout proceeds. A verified payment outcome then branches: confirmation moves held inventory to sold and triggers fulfilment; a definitive failure or eligible expiry releases held inventory; an unknown result enters reconciliation rather than being guessed. The diagram deliberately separates a queue token from a reservation and a payment result.

The reservation transaction is the point at which inventory is claimed. The external payment call is deliberately not inside that database transaction. Holding a database row lock while waiting on a payment network would keep scarce database resources occupied for an unpredictable amount of time. It would also create a false expectation that one database transaction can atomically commit a database change and an external card charge.

The workflow is instead a sequence of durable state transitions with idempotent retries and compensation for outcomes that cannot be rolled back.

## Admission Control: Protect the Origin Before Checkout

### Why admission is a separate problem

Suppose 200,000 visitors refresh at the same time. Even if the inventory database can correctly serialize the final ticket, forcing every visitor through the purchase API creates unnecessary work. Requests compete for application threads, database connections, cache capacity, fraud checks and provider rate limits.

Admission control shapes this inflow. It may be implemented by an edge waiting room, a queue service, a dedicated admission component or a combination of those options.

A virtual waiting room can keep most visitors away from the origin and release a controlled number of visitors as capacity becomes available. Commercial implementations commonly expose controls such as active-user limits, new-user-per-minute limits, session duration and queueing policy. Cloudflare's documentation is one concrete example: visitors can be queued when configured thresholds are reached, and queue methods can include FIFO or random selection. These are product-specific capabilities, not requirements that every system must copy. See [Cloudflare Waiting Room overview](https://developers.cloudflare.com/waiting-room/about/) and [queueing methods](https://developers.cloudflare.com/waiting-room/reference/queueing-methods/).

### FIFO, random selection and lottery admission

The queue policy is a product decision:

| Policy | How it works | When it may fit | Main risk |
|---|---|---|---|
| First in, first out (FIFO) | Earlier queue entry is released first | A sale promising arrival-order fairness | Bot farms or network advantage can dominate entry time |
| Random selection | Eligible visitors are selected without strict arrival order | A more equitable distribution during an announced sale | Users may distrust a result that feels unpredictable |
| Pre-queue lottery | Visitors who join before a deadline enter a randomised selection | Very high-demand releases where arrival milliseconds should not decide | Requires clear rules and an auditable draw |
| Rate-limited admission | Visitors are released at a configured rate | Protecting known downstream capacity | Does not by itself define fairness among the waiting users |

Do not describe FIFO as inherently fair. It is fair only according to the chosen definition of fairness. A visitor with a faster connection, earlier clock or automated bot may enter first. If a lottery is chosen, publish the eligibility window, selection method, anti-abuse rules and what happens to users who disconnect.

### Admission token design

After the queue releases a visitor, issue an admission token. The token should be either a random opaque identifier backed by server-side state or a cryptographically signed token containing narrowly scoped claims. A token may be bound to:

- the event or sale identifier;
- an admission session and its expiry;
- the permitted number of active checkout sessions;
- a user or account reference where the policy requires it;
- a nonce or token identifier that can be consumed once.

The browser must not be allowed to invent its own queue position. Do not trust a client-provided timestamp or a JavaScript variable that claims the user was admitted. Use secure, HttpOnly and appropriately SameSite cookies where cookies are suitable, protect token endpoints from cross-site request forgery, and keep personally identifying information out of a visible token payload.

A consumed token must not create a new unlimited admission every time a page is refreshed. Store its state or enforce a unique consumption rule. A retry with the same admission operation should return the same admitted session, not create more slots.

### Queue admission does not reserve inventory

This distinction prevents a common conceptual error.

- **Queue admission:** the visitor may enter the purchase system.
- **Reservation:** a database transaction has allocated inventory to that visitor's order for a limited time.
- **Confirmation:** the business workflow has committed the order and its ticket entitlement.

A queue token can expire while a user is still waiting. A reservation hold can expire while the buyer is on a payment page. A confirmed ticket can remain valid after the browser session ends. These are different states and should have different identifiers and expiry rules.

Admission should be rate-limited according to load-test results, not according to the number of tickets alone. If checkout capacity is 75 new sessions per second, releasing 10,000 sessions per second because the event has many tickets would overwhelm the protected path. Conversely, an admission rate that is too low may leave capacity idle. Monitor it and adjust deliberately.

### Prevent queue bypass and abuse

The system should combine controls rather than rely on one CAPTCHA or cookie:

- apply rate limits per IP range, account, device or other appropriate risk signal;
- enforce per-account and per-order purchase limits in the purchase service, not only in the interface;
- make admission tokens scoped, time-limited and resistant to replay;
- detect impossible token reuse and unusually high parallel sessions;
- avoid exposing an endpoint that reveals detailed seat availability to unauthenticated high-rate callers;
- provide an explicit policy for accessibility tools, shared networks and users who lose connectivity.

A queue is not a substitute for fraud detection. It only controls when visitors may reach the next stage.

## Atomic Inventory Allocation

### Why read-then-decrement fails

This unsafe pattern looks simple:

~~~text
1. Read available quantity.
2. If quantity is at least the requested amount:
3.     Subtract the requested amount.
4.     Create a reservation.
~~~

The read and write are separate operations. Two requests can both read the same old quantity before either writes. If the last ticket is available, both requests may proceed.

Putting the read and write in one application function does not make them atomic. A transaction, database lock or conditional mutation must enforce the rule at the storage boundary.

### Quantity-based inventory: conditional update

For general admission or a product with fungible units, maintain a row per event and inventory bucket, such as event plus section plus price tier. A single conditional update can claim units only if enough remain.

The following is PostgreSQL-style illustrative SQL. The inventory mutation and reservation insertion must be in the same transaction:

~~~sql
BEGIN;

UPDATE event_inventory
SET available_qty = available_qty - :quantity,
    held_qty = held_qty + :quantity,
    version = version + 1,
    updated_at = CURRENT_TIMESTAMP
WHERE event_id = :event_id
  AND inventory_bucket_id = :bucket_id
  AND available_qty >= :quantity
RETURNING available_qty, held_qty, version;

-- Application checks that exactly one inventory row was returned.
-- If no row was returned, roll back and report sold out or unavailable.

INSERT INTO reservations (
    reservation_id,
    order_id,
    event_id,
    inventory_bucket_id,
    quantity,
    status,
    expires_at,
    created_at
)
VALUES (
    :reservation_id,
    :order_id,
    :event_id,
    :bucket_id,
    :quantity,
    'payment_pending',
    :expires_at,
    CURRENT_TIMESTAMP
);

INSERT INTO outbox_events (
    event_id,
    aggregate_id,
    event_type,
    payload,
    created_at
)
VALUES (
    :outbox_event_id,
    :reservation_id,
    'reservation.held',
    :payload,
    CURRENT_TIMESTAMP
);

COMMIT;
~~~

If the conditional update affects no row, the request did not acquire inventory. It must not continue to payment creation as though it succeeded. If a later insert fails, the transaction must roll back the inventory mutation as well.

The important part is the condition **available_qty >= requested quantity** inside the update statement. PostgreSQL's UPDATE command supports a WHERE condition and a RETURNING clause, allowing the application to act on the rows actually changed. See the [PostgreSQL UPDATE reference](https://www.postgresql.org/docs/19/sql-update.html).

Add database constraints as a second line of defence:

~~~sql
ALTER TABLE event_inventory
ADD CONSTRAINT inventory_non_negative
CHECK (available_qty >= 0 AND held_qty >= 0 AND sold_qty >= 0);

ALTER TABLE event_inventory
ADD CONSTRAINT inventory_conservation
CHECK (available_qty + held_qty + sold_qty = total_qty);
~~~

The exact schema may differ, and the conservation check is easiest to maintain when all changes update the same row in one transaction. If inventory adjustments, refunds or administrative holds exist, include those states in the model.

### Seat-specific inventory

A reserved-seating venue has a different problem. One buyer wants seat A-14 and another wants seat A-14. A single section-level counter cannot identify which seat is owned.

Represent each sellable seat as a row:

| seat_id | event_id | section | row | number | state | reservation_id |
|---|---|---|---|---|---|---|
| A-14 | E-2027 | A | 3 | 14 | held | R-101 |
| A-15 | E-2027 | A | 3 | 15 | available | null |
| A-16 | E-2027 | A | 3 | 16 | sold | R-088 |

The claim must update only seats that are currently available. The transaction should confirm that the number of rows changed equals the number of requested seats:

~~~sql
BEGIN;

UPDATE ticket_seats
SET state = 'held',
    reservation_id = :reservation_id,
    held_until = :expires_at,
    version = version + 1
WHERE event_id = :event_id
  AND seat_id = ANY(:requested_seat_ids)
  AND state = 'available'
RETURNING seat_id;

-- Application verifies returned row count equals requested seat count.
-- Otherwise, roll back the entire transaction and ask the buyer to choose again.

INSERT INTO reservations (...);
COMMIT;
~~~

A unique constraint on the seat identity within an event prevents duplicate seat rows. Add constraints and guarded state transitions so a seat cannot be marked sold by two reservations. The exact implementation may lock the seat rows first and then update them, or use a conditional update with a verified row count.

For automatic seat selection, the database may find candidate seats and use row locks. PostgreSQL supports locking clauses such as FOR UPDATE and SKIP LOCKED. SKIP LOCKED can be useful for queue-like consumers, but it intentionally skips rows that are locked and does not provide a consistent general-purpose view. It is not a universal fairness mechanism for seat selection. Read the [PostgreSQL SELECT locking-clause documentation](https://www.postgresql.org/docs/current/sql-select.html) before relying on it.

### Lock ordering and hot rows

If an order claims multiple inventory buckets, update them in a deterministic order, for example by event ID and bucket ID. Consistent lock order reduces deadlocks. Keep transactions short: do not call a payment API, send an email, generate a PDF or wait on a queue while holding an inventory lock.

One hot inventory row can become a throughput bottleneck because every successful claim for that bucket must coordinate. Start with the simplest correct model and measure lock wait time before adding complexity.

Possible scaling approaches include:

- partition inventory by independently sellable sections or price buckets;
- allocate bounded inventory blocks to regional or worker partitions, with explicit accounting for unallocated stock;
- use seat-level rows when individual seats are the product;
- use a serialised command stream for a truly narrow hot key if the throughput and ordering requirements justify it.

Do not split a single quantity into independent counters without a conservation protocol. If ten partitions each believe they have the right to sell the final unit, the system has only moved the oversell race.

A cache, Redis counter or distributed lock may support admission, display or coordination, but it must not become a second source of truth unless the whole inventory design intentionally makes it authoritative and provides durable atomicity, failover and reconciliation. A fast counter that can disagree with the committed order ledger is not a safe inventory system.

## Reservation Holds and Expiry

### Why a temporary hold exists

If inventory were decremented only after payment, two buyers could both pay before the system decided who receives the last item. A hold gives one buyer temporary priority while they complete checkout.

A hold must contain at least:

- a unique reservation ID;
- the order and customer reference;
- the event, seat or inventory bucket;
- the quantity or exact seat IDs;
- a state;
- an expiry timestamp;
- a creation timestamp and version;
- the associated payment attempt IDs, where applicable.

Use a server-generated random identifier. The browser may receive a reservation token to retrieve its own state, but it must not be able to change quantity, price, event or owner by editing a request.

### A reservation state machine

A useful starting state machine is:

| Current state | Event | Next state | Inventory effect |
|---|---|---|---|
| created | Inventory claim succeeds | payment_pending | available decreases; held increases |
| payment_pending | Payment confirmed before policy deadline | confirmed | held decreases; sold increases |
| payment_pending | Payment definitively fails | released | held decreases; available increases |
| payment_pending | Buyer cancels and provider outcome is safe | cancelled | held decreases; available increases |
| payment_pending | Expiry is reached with no unresolved payment | expired | held decreases; available increases |
| payment_pending | Provider outcome is ambiguous | reconciliation_pending | keep inventory held during the defined reconciliation policy |
| reconciliation_pending | Provider confirms success and reservation remains eligible | confirmed | held decreases; sold increases |
| reconciliation_pending | Provider confirms failure/cancellation | released | held decreases; available increases |
| expired/released | A late payment success arrives | refund_or_manual_review | do not silently reassign the old reservation |

The exact states depend on payment methods and the seller's policy. The critical rule is that state transitions are conditional and monotonic where possible. A delayed event must not move a released reservation backwards into a live hold without an explicit recovery workflow.

### Expiry is a database transition, not a timer in the browser

A browser countdown is a display. It is not authoritative because the user can change the device clock, close the page or keep sending requests after the countdown reaches zero.

A background worker scans for candidates whose expiry has passed. It then performs a conditional state transition inside a database transaction. In simplified form:

~~~sql
BEGIN;

UPDATE reservations
SET status = 'expired',
    updated_at = CURRENT_TIMESTAMP,
    version = version + 1
WHERE reservation_id = :reservation_id
  AND status = 'payment_pending'
  AND expires_at <= CURRENT_TIMESTAMP
RETURNING event_id, inventory_bucket_id, quantity;

-- Only if the transition returned a row:
UPDATE event_inventory
SET held_qty = held_qty - :quantity,
    available_qty = available_qty + :quantity,
    version = version + 1,
    updated_at = CURRENT_TIMESTAMP
WHERE event_id = :event_id
  AND inventory_bucket_id = :bucket_id;

INSERT INTO outbox_events (... 'reservation.expired' ...);

COMMIT;
~~~

The real implementation must ensure the reservation and inventory rows are locked and updated consistently, and must verify that the inventory release matches the reservation transition. If the guarded reservation update returns no row, another worker may already have confirmed, released or extended it; this worker must not release inventory again.

Expiry workers should be safe to run more than once. They can claim small batches, use leases or queue partitions, and retry failed work. They should not depend on one in-memory timer per reservation. Monitor expiry lag: a hold that remains active for ten minutes after its deadline reduces sellable stock and creates a poor experience.

### Expiry policy and payment ambiguity

A subtle issue appears when the payment provider has received a request but your application has not received a response. A timeout does not prove that payment failed. The provider may have completed the operation and the network response may have been lost.

Therefore, do not write this unsafe rule:

**HTTP timeout = payment failed = release the ticket.**

Instead, distinguish a definite failure from an unknown result. An unknown result should enter a reconciliation path. The product must define a bounded policy for how long to keep inventory held while checking the provider. There is a trade-off:

- holding inventory longer protects against selling an item after a successful but delayed payment;
- releasing inventory quickly improves stock utilisation but may require refunding a late successful payment.

A robust workflow records the attempt before making the external call, reuses the same provider idempotency key for a retry of that same logical attempt, and queries the provider using its payment ID or merchant reference when the result remains uncertain. When the provider confirms a success but the reservation is no longer eligible, the system must not assign the ticket to both the original and a later buyer. It should initiate a refund or route the case to a clearly defined support process.

If a payment method has a long asynchronous processing period, a six-minute hold may be incompatible with that method. Options include excluding delayed methods from high-contention flash sales, using a payment authorisation/capture flow where the provider and method support it, or defining a longer reservation policy with a clear capacity cost. The system must not promise instant confirmation for a payment method that can remain pending for minutes or days.

### Hold extension

Allowing customers to extend a hold can improve conversion but introduces abuse and starvation. Do not let each browser refresh extend the deadline. Define a narrow policy, such as one extension after a verified payment step, and update the expiry with a conditional version check.

A hold extension should be auditable and bounded. It should not allow a customer to keep scarce seats indefinitely by opening multiple tabs.

## Payment Coordination: Keep Money and Inventory Consistent

### Order, reservation and payment are different records

An order represents the customer's purchase intent and commercial terms. A reservation represents temporary or final inventory allocation. A payment attempt represents one request to a payment provider. One order can have several payment attempts, but only one successful fulfilment outcome should be applied to the order.

A minimal relationship might be:

~~~text
Order
  |-- Reservation (one active allocation for this order)
  |-- Payment attempt 1
  |-- Payment attempt 2 (only after policy allows)
  |-- Payment provider references
  |-- Fulfilment / ticket entitlement
~~~

Store the price, currency, tax calculation version, quantity and terms agreed at the time of purchase. Recomputing a price from a current catalogue row after the sale may produce a different amount. The client should not be trusted to submit the final price.

### Idempotency at each boundary

An operation is idempotent when repeating the same logical request does not repeat its side effect. A client may submit a purchase, lose the HTTP response, and retry because it cannot tell whether the server committed the first request.

Require an idempotency key on mutating purchase operations. Persist:

- the key and customer or session scope;
- a hash of the canonical request parameters;
- the operation status;
- the resource ID created by the first successful attempt;
- the response or enough data to reproduce it;
- a retention period that covers the supported retry window.

If the same key arrives with the same request body, return the existing outcome. If the same key is reused with different event, quantity, seat IDs or price terms, reject it rather than interpreting it as a new request.

Use separate keys for separate logical operations. The client-to-purchase-API idempotency key is not necessarily the payment-provider key. The local reservation ID, order ID and provider payment ID should be linked in durable records.

For the payment provider, use its documented idempotency feature where available. Stripe describes idempotency keys as a way to safely retry a mutating request after an ambiguous network failure; its explanation also describes returning the stored result for a repeated operation. The general principle is provider-independent, but key format, retention and error behavior are provider-specific. See [Stripe's idempotency design explanation](https://stripe.com/blog/idempotency).

### Do not hold a database transaction open during payment

The recommended sequence is:

1. Accept the purchase request and persist the idempotency record.
2. Create the order and claim inventory in a short database transaction.
3. Persist a payment-attempt record and an outbox command to start payment.
4. Commit the transaction.
5. A worker calls the payment provider using the stored provider idempotency key.
6. Record the provider response or unknown outcome.
7. Process verified payment events and reconcile the provider's current state.
8. Transition the reservation and order through guarded database updates.
9. Publish fulfilment events through an outbox after the correct state is committed.

This avoids holding locks across a network call. It also ensures a process crash after the inventory transaction does not erase the fact that a payment operation must still be attempted: the outbox publisher can retry the durable command.

### Payment state is not a boolean

A payment attempt may be:

- created;
- submitted;
- requires customer action;
- processing;
- authorised;
- succeeded or captured;
- failed;
- cancelled;
- unknown pending reconciliation;
- refunded or partially refunded.

Do not reduce this to a single paid=true/false value. A boolean cannot explain whether the provider has not been contacted, is processing, has authorised but not captured, has failed, or succeeded while the local response was lost.

The buyer interface should show truthful states such as “Payment processing” or “We are checking your payment.” It must not show “Payment failed” merely because your own request timed out.

### Authorisation and capture

Some card flows allow the system to authorise funds first and capture them later. An authorisation reserves the ability to collect funds under provider rules; it is not the same as a completed capture, and it can expire or fail.

One possible flow is:

1. Create an authorisation for the active reservation.
2. When authorisation is confirmed, atomically transition the reservation and inventory to the confirmed/sold state.
3. Capture the authorised amount.
4. If capture fails, follow an explicit compensation path, such as releasing inventory if still safe and voiding the authorisation.

This can reduce the risk of capturing money before a ticket has been committed, but it adds states and provider-specific constraints. The application must understand authorisation expiry, capture deadlines, partial capture and whether the selected payment method supports this flow. It is not a universal solution.

For immediate-capture or asynchronous payment methods, the product may need a different policy. Never assume every provider and payment method supports the same sequence.

## Payment Webhooks and Reconciliation

### Webhooks are notifications, not your only record

A payment provider may notify your server that a payment succeeded or failed. Your webhook endpoint should verify the provider's signature using the raw request body and the configured endpoint secret. It should durably record the provider event ID and enqueue work before returning a success response.

Do not make ticket delivery depend on a browser redirect. Customers close browsers, lose network connectivity or return to the site in another tab. Stripe's Checkout documentation explicitly recommends listening for server-side post-payment events rather than relying on a return page to trigger fulfilment. See [Stripe's post-payment event guidance](https://docs.stripe.com/payments/existing-customers).

A safe handler has a small responsibility:

1. receive the raw request;
2. verify its signature and timestamp according to provider guidance;
3. insert the event ID into a table with a uniqueness constraint;
4. persist the payload or an authenticated reference;
5. enqueue processing through a durable outbox or queue;
6. return the expected success response after durable acceptance.

If the same event is delivered again, the unique event ID reveals the duplicate. The handler should not perform the same side effect twice.

### Events may arrive more than once or out of order

A webhook can be retried after a timeout, so duplicates are normal in distributed integrations. Two different event types about the same payment may also arrive in an unexpected order.

Do not implement logic such as:

~~~text
If event says payment succeeded:
    mark order paid
Else:
    mark order unpaid
~~~

That can allow an older failure event to overwrite a newer success. Instead:

- deduplicate the event ID;
- associate the event with the stored payment attempt;
- retrieve the provider's current payment object when the outcome is uncertain or ordering matters;
- validate that the reservation and order are in a legal state for the proposed transition;
- record the state transition and any outbox event in one local transaction.

A provider event is evidence that something changed. Your system should resolve the current payment state and apply an allowed business transition.

### Reconciliation is a first-class service

A scheduled or continuously running reconciliation worker should find records that remain in uncertain states beyond a threshold. It compares local payment attempts and reservations with the provider's current records.

For each uncertain attempt:

1. load the local order, reservation, payment attempt and provider reference;
2. query the provider using its supported lookup API;
3. compare amount, currency, order reference, merchant account and current payment status;
4. if the provider says the attempt failed or was cancelled, mark it terminal and release eligible inventory;
5. if the provider says it succeeded and the reservation is still valid, confirm according to the order state machine;
6. if it succeeded after inventory was released or sold elsewhere, do not reassign the old reservation—refund or escalate;
7. record the reconciliation result and emit a durable audit event.

The worker must be idempotent. It can run repeatedly against the same order without creating duplicate tickets or refunds. Payment-provider lookups can fail, so retries need backoff, jitter and a maximum operational alert threshold.

### Late success after expiry

Consider a concrete failure:

- Customer A receives the final ticket as a six-minute hold.
- A payment request reaches the provider.
- The provider succeeds, but the response to your service is lost.
- The local system does not receive a webhook in time.
- The hold reaches its expiry policy and the ticket is released.
- Customer B later reserves and pays for the same ticket.
- A delayed success notification for Customer A arrives.

The system must not mark Customer A's old reservation as confirmed. The seat now belongs to Customer B. Customer A's payment requires a refund or manual compensation under the published sale terms. The order and payment ledger should record why the refund happened.

This is why payment timeout handling is a business-state problem, not merely an HTTP retry problem. The invariant protecting the ticket and the invariant protecting the customer's money are both important, but neither can be repaired by pretending a distributed transaction exists across your database and an external payment provider.

## Data Model and API Contracts

### Illustrative schema

The following logical schema is deliberately compact. A production implementation needs indexes, foreign keys, privacy controls, audit columns, currency representation and provider-specific fields.

~~~sql
CREATE TABLE event_inventory (
    event_id TEXT NOT NULL,
    inventory_bucket_id TEXT NOT NULL,
    total_qty INTEGER NOT NULL CHECK (total_qty >= 0),
    available_qty INTEGER NOT NULL CHECK (available_qty >= 0),
    held_qty INTEGER NOT NULL CHECK (held_qty >= 0),
    sold_qty INTEGER NOT NULL CHECK (sold_qty >= 0),
    version BIGINT NOT NULL DEFAULT 0,
    PRIMARY KEY (event_id, inventory_bucket_id),
    CHECK (available_qty + held_qty + sold_qty = total_qty)
);

CREATE TABLE reservations (
    reservation_id UUID PRIMARY KEY,
    order_id UUID NOT NULL,
    event_id TEXT NOT NULL,
    inventory_bucket_id TEXT NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    status TEXT NOT NULL,
    expires_at TIMESTAMPTZ,
    version BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE payment_attempts (
    payment_attempt_id UUID PRIMARY KEY,
    order_id UUID NOT NULL,
    reservation_id UUID NOT NULL,
    provider_name TEXT NOT NULL,
    provider_payment_id TEXT,
    provider_idempotency_key TEXT NOT NULL,
    amount_minor BIGINT NOT NULL CHECK (amount_minor >= 0),
    currency CHAR(3) NOT NULL,
    status TEXT NOT NULL,
    last_checked_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL,
    UNIQUE (provider_name, provider_idempotency_key)
);

CREATE TABLE processed_payment_events (
    provider_name TEXT NOT NULL,
    provider_event_id TEXT NOT NULL,
    received_at TIMESTAMPTZ NOT NULL,
    processed_at TIMESTAMPTZ,
    PRIMARY KEY (provider_name, provider_event_id)
);

CREATE TABLE idempotency_operations (
    scope_key TEXT NOT NULL,
    idempotency_key TEXT NOT NULL,
    request_hash TEXT NOT NULL,
    resource_id UUID,
    status TEXT NOT NULL,
    response_json JSONB,
    created_at TIMESTAMPTZ NOT NULL,
    PRIMARY KEY (scope_key, idempotency_key)
);
~~~

For assigned seating, create a ticket-seat table with a unique key for event plus seat identity and a guarded state. A reservation-seat join table should record exactly which seats a hold owns. For ticket delivery, create a separate ticket entitlement record with a unique relationship to the confirmed order line. This prevents duplicate fulfilment events from creating duplicate ticket entitlements.

### API sketch

| Endpoint | Purpose | Important rule |
|---|---|---|
| POST /events/{event_id}/admissions | Join waiting room or request admission | Rate-limited; token cannot create stock |
| GET /admissions/{admission_id} | Read queue/admission state | Safe to poll within an explicit limit |
| POST /events/{event_id}/reservations | Create a hold | Requires admission proof and idempotency key |
| GET /reservations/{reservation_id} | Read current hold state | Verify owner access |
| POST /orders/{order_id}/payment-attempts | Start one logical payment attempt | Stable provider idempotency key |
| GET /orders/{order_id} | Read order and payment status | Do not infer success from browser return |
| POST /webhooks/{provider} | Receive payment events | Verify signature and deduplicate |

The reservation request should contain an event or inventory bucket, quantity or seat IDs, and a stable idempotency key. It should not contain an authoritative price. The server verifies the sale window, purchase limit, token scope, price version and inventory state.

For a successful hold, return the reservation ID, expiry timestamp, order ID, payment next step and a safe status URL. If the request is repeated with the same key and same parameters, return the same reservation. If stock is gone, return a clear sold-out response. If a seat selection became unavailable, return a conflict and ask the user to choose again; do not silently substitute a different seat unless the product has explicitly promised automatic substitution.

## Worked Example: Selling the Final Ticket

### Step 1 — Establish the starting state

The event has one ticket left in its final price bucket:

| Quantity | Value |
|---|---:|
| Total | 4,000 |
| Sold | 3,999 |
| Held | 0 |
| Available | 1 |

Two customers, A and B, reach the reservation service at nearly the same time. Each requests one ticket and uses a different idempotency key.

### Step 2 — Understand the unsafe interleaving

A naive implementation may execute:

~~~text
Time       Request A                 Request B
----       ---------                 ---------
t1         Read available = 1
t2                                   Read available = 1
t3         Decide stock exists
t4                                   Decide stock exists
t5         Write available = 0
t6                                   Write available = 0
t7         Create reservation A
t8                                   Create reservation B
~~~

The final counter looks plausible because it is zero, but two reservations now exist for one ticket. The counter alone cannot reveal the oversell.

### Step 3 — Use one conditional allocation

Both requests execute the conditional inventory update. The database serializes conflicting writes to the same row. One transaction changes available from one to zero. The other transaction evaluates the condition against the current row and updates no row because available is no longer at least one.

The exact interleaving can vary:

~~~text
Request A                         Request B
---------                         ---------
BEGIN                             BEGIN
UPDATE where available >= 1
  returns one row
                                  UPDATE where available >= 1
                                    waits for conflicting row
INSERT reservation A
COMMIT
                                  condition is checked against
                                  the current row
                                  returns no row
                                  ROLLBACK
                                  return SOLD_OUT
~~~

Only Customer A receives a hold. Customer B does not start a payment attempt for an unallocated ticket. The invariant remains true:

| Quantity | Before | After A commits |
|---|---:|---:|
| Total | 4,000 | 4,000 |
| Sold | 3,999 | 3,999 |
| Held | 0 | 1 |
| Available | 1 | 0 |

The conservation check still holds: 0 + 1 + 3,999 = 4,000.

### Step 4 — Payment succeeds

Customer A's payment attempt is durably created. A worker sends the request with a stable provider idempotency key. The provider confirms success and the local system verifies the payment amount and currency.

A guarded reservation transition confirms the hold. In the same transaction, the inventory row moves one unit from held to sold, the order becomes confirmed, and a ticket-fulfilment event is written to the outbox.

The fulfilment worker creates the ticket entitlement once and sends a notification. If it receives the same event again, the unique order/ticket relationship or idempotency record prevents a duplicate ticket.

### Step 5 — Payment fails or remains unknown

If the provider returns a definitive failure, the reservation can be released using a conditional state transition and the inventory can move from held back to available.

If the provider times out, the system does not treat the timeout as a definite failure. It records an unknown state, retries safely with the same provider key or queries the provider, and applies the published hold/reconciliation policy. If a late success arrives after the ticket has been released and sold to another buyer, the system refunds or escalates the first payment. It never creates a second ticket for the same seat.

## Capacity and Load Estimation

The objective of estimation is not to claim that a particular database can handle a fixed number of requests. It is to expose which component is likely to become hot and identify what must be measured.

### Visitor competition

With 200,000 visitors competing for 4,000 tickets:

[
rac{200{,}000}{4{,}000} = 50
]

There are 50 visitors per ticket. This does not imply that exactly 4,000 visitors will reach checkout. Some visitors abandon the queue, fail eligibility, request more than one ticket or encounter payment failure.

### Admission rate

Assume a tested initial admission target of 75 checkout sessions per second.

[
75 	imes 60 = 4{,}500 	ext{ sessions/minute}
]

If every admitted session successfully held one ticket, 4,000 tickets could be allocated in approximately:

[
rac{4{,}000}{75} approx 53.3 	ext{ seconds}
]

This is a simplifying upper-bound illustration. Real admission should be set after load tests across database writes, payment-provider limits, fraud checks, network timeouts and application CPU. The system should stop admitting purchase attempts or show sold out when inventory is exhausted.

### Hold occupancy

At 75 successful holds per second, a six-minute expiry window could theoretically span:

[
75 	imes 360 = 27{,}000 	ext{ attempted holds}
]

But only 4,000 tickets exist in the worked event. If every successful hold consumes one ticket, the inventory invariant limits successful active holds to 4,000. The 27,000 figure is not extra sellable stock; it indicates why a hold duration and admission rate interact with the number of customers waiting and the time that inventory can remain locked.

The system should track:
- new reservation attempts per second;
- successful and rejected inventory claims;
- current held quantity and oldest active hold;
- payment attempts started and completed per second;
- payment provider latency and rate-limit responses;
- expiry and reconciliation backlog.

### Retry amplification

A sale may overload itself if every client retries immediately after a timeout. If 75 requests per second each retry four times, the downstream service may receive up to 300 attempts per second for the same logical work. Idempotency prevents duplicate side effects, but it does not make retry traffic free.

Use bounded retries with exponential backoff and random jitter. A client should poll a reservation status endpoint rather than create a fresh reservation on every refresh. Apply server-side rate limits and return a retry hint when work is delayed.

## Failure Scenarios and Recovery

| Failure | Risk | Safe response |
|---|---|---|
| Two buyers request the last unit | Oversell | Conditional inventory update or seat row claim; one succeeds |
| Browser loses response after hold commits | Duplicate reservation on retry | Return original result for same idempotency key |
| Application crashes after inventory commit | Hold exists but payment command is missing | Persist command in transactional outbox |
| Payment call times out | Payment may still have succeeded | Mark unknown; query provider or await verified event |
| Webhook is delivered twice | Duplicate fulfilment or refund | Unique provider event ID and idempotent transition |
| Webhooks arrive out of order | Older state overwrites newer state | Retrieve current provider state and apply guarded transition |
| Expiry worker runs twice | Inventory released twice | Conditional state transition; release only if one row changed |
| Expiry worker is delayed | Stock appears unavailable after deadline | Monitor expiry lag; process in bounded batches |
| Cache says one ticket remains after sell-out | User sees stale availability | Treat cache as advisory; final database claim decides |
| Queue provider fails | Origin may receive a traffic flood | Fail closed or use a conservative edge rate limit; communicate status |
| Payment provider is unavailable | Checkout cannot determine payment result | Keep bounded pending state; reduce admission; do not blindly create new payment attempts |
| Inventory database is unavailable | Cannot safely allocate stock | Disable purchase and show retryable maintenance state |
| Late payment success follows release | Payment without available ticket | Refund or manual compensation; never duplicate ticket |

### Queue or admission service outage

The safest fallback is not always to send everyone directly to checkout. If the inventory or payment path is already saturated, bypassing the queue can turn a recoverable queue incident into a database outage.

Choose a policy before the sale:
- fail closed and keep visitors in a waiting state;
- allow a conservative, statically configured admission rate if origin health is confirmed;
- pause checkout and preserve existing reservation/payment workflows;
- publish status updates from a separate low-cost path.

The fallback should be reversible and observable. Operators need a clear switch and a runbook that explains when it is safe to reopen admission.

### Database failover and uncertain commits

A connection failure during COMMIT may leave the caller unsure whether the transaction committed. Do not immediately issue a brand-new reservation with a new idempotency key. Query by the original operation key or order reference. If the transaction committed, return its existing result. If it did not, retry the same logical operation safely.

This is another reason the idempotency record must be durable and scoped to the customer or session. A process-local map is lost on restart and cannot prevent cross-instance duplicates.

## Security, Privacy and Abuse Controls

A high-demand sale attracts automated traffic and attempts to manipulate seat ownership. Apply controls at more than one layer:

- authenticate accounts where the business requires it and enforce purchase limits server-side;
- validate sale start/end time, event status and price version on every reservation;
- keep provider secrets and webhook secrets in a managed secret store, never in browser code or logs;
- verify webhook signatures against the exact raw payload according to the provider's documented method;
- use HTTPS, secure cookies and CSRF protections for browser-authenticated mutations;
- scope admission and reservation tokens to the event, owner, operation and expiry;
- avoid exposing other customers' reservation IDs or payment details;
- redact card data, secrets and personally identifying data from logs;
- record privileged inventory adjustments and support overrides in an audit trail;
- apply abuse detection without treating shared IP addresses as proof of wrongdoing.

If ticket transfer or resale is allowed, model it as a separate ownership-transfer workflow with its own audit record and anti-fraud checks. Do not allow a client to change the email address or ticket owner by editing a reservation payload after confirmation.

## Observability and Operational Readiness

The system needs both business and technical metrics.

### Business metrics

- visitors admitted and visitors still waiting;
- queue abandonment and conversion rates;
- reservation success, sold-out and eligibility rejection rates;
- tickets held, confirmed, expired and refunded;
- duplicate purchase attempts prevented;
- payment success, failure, unknown and late-success counts;
- average time from admission to reservation and from reservation to final outcome.

### Technical metrics

- API requests and latency by route and status code;
- admission rate, queue depth and wait-time estimate error;
- database connection-pool saturation, lock waits, deadlocks and transaction retries;
- conditional inventory update failures and hot-bucket contention;
- outbox age, unpublished event count and consumer lag;
- payment-provider latency, timeouts, rate limits and reconciliation age;
- expiry worker lag and number of reservations past deadline;
- webhook signature failures, duplicate event IDs and processing errors;
- cache age and divergence from the authoritative inventory snapshot.

Set alerts on business invariants, not only CPU. Any negative available quantity, duplicate active seat ownership, mismatch in the inventory conservation equation or duplicate ticket entitlement is a high-severity correctness incident.

### Operational runbook outline

Before the sale:

1. verify event inventory and price configuration;
2. rehearse admission thresholds and queue fallback;
3. load-test the complete reservation and payment flow;
4. verify idempotency and duplicate webhook handling;
5. test the expiry and reconciliation workers;
6. verify payment-provider credentials, webhook signatures and alert routes;
7. prepare customer-support instructions for pending, failed and refunded orders.

During the sale:

1. watch admitted request rate and queue depth;
2. monitor inventory lock contention and database pool saturation;
3. compare held, sold and available counts;
4. watch payment unknown-state and webhook backlogs;
5. pause admission before the origin becomes unstable;
6. communicate sold-out status from the authoritative inventory state.

After the sale:

1. reconcile all payment attempts and reservations;
2. inspect holds past expiry and webhook failures;
3. verify ticket entitlements are unique;
4. account for refunds and administrative adjustments;
5. export an audit summary and record the incident learnings.

## Trade-offs and Design Decisions

| Decision | Simpler option | More controlled option | Choose based on |
|---|---|---|---|
| Inventory model | One counter per price bucket | One row per assigned seat | Fungible units versus named seats |
| Allocation | Conditional update | Row-level locking or serialised command stream | Workload, database semantics and hotspot evidence |
| Queue | Direct rate limit | Virtual waiting room or lottery | Audience size and fairness policy |
| Hold | Fixed expiry | Bounded extension and reconciliation grace | Payment method and user journey |
| Payment | Immediate capture | Authorise then capture | Provider capability and compensation complexity |
| Event delivery | Direct synchronous calls | Transactional outbox and async workers | Need for durability and failure isolation |
| Availability display | Live database query | Cached approximate count | Freshness requirement and read load |
| Hot inventory | One authoritative row | Bounded inventory allocation across partitions | Measured write contention and conservation design |

Prefer the simplest design that protects the invariant and meets a measured throughput target. A more complex architecture is not automatically safer. Sharding inventory without a clear conservation protocol can make the system harder to reason about than one transactional row.

## Practical Activity: Design Admission, Reservation Tokens and Payment Reconciliation

### Scenario

A concert releases 2,500 reserved seats. Up to 150,000 visitors may arrive during the first few minutes. Each customer can buy at most four seats. The venue supports named seats, some payment methods may remain pending, and the payment provider can deliver duplicate or delayed webhook events.

Produce a design document with the following artefacts.

**Admission policy**
- Choose FIFO, lottery or another documented admission policy.
- Define when visitors enter the queue and when tokens expire.
- Explain how tokens are scoped, consumed and protected from replay.
- Set a provisional admission rate and explain which load-test results would change it.

**Reservation design**
- Define the reservation state machine.
- Show the seat data model and uniqueness constraints.
- Write the transaction that claims all requested seats or none.
- Define a hold expiry policy and how repeated expiry jobs remain safe.
- Explain how you enforce the four-seat limit across multiple tabs and devices.

**Payment reconciliation**
- Define payment-attempt states and provider references.
- Show how the same logical payment retry reuses an idempotency key.
- Explain webhook signature verification and duplicate-event handling.
- Define what happens when payment times out, when a late success arrives, and when a refund fails.
- Identify when human support must intervene.

**Operational plan**
- List at least five business metrics and five technical metrics.
- Define a safe admission pause and restart procedure.
- Include tests for concurrent claims, duplicate requests, expiry races, late payment success and provider outage.

### Expected artefact

Submit:
1. a labelled architecture and sequence diagram;
2. a reservation and payment state-transition table;
3. SQL or pseudocode for atomic seat allocation;
4. API contracts and idempotency rules;
5. a capacity estimate with explicit assumptions;
6. a failure matrix and operational runbook;
7. an architecture decision record explaining the trade-offs.

### Evaluation rubric

| Criterion | Weight | Evidence |
|---|---:|---|
| Inventory correctness | 25% | No double allocation under concurrent requests |
| Reservation and expiry | 15% | Conditional transitions; no double release |
| Admission and abuse control | 15% | Scoped token, capacity limit and clear fairness policy |
| Payment idempotency and reconciliation | 20% | Unknown outcome, webhook duplicate and late-success handling |
| Operations and recovery | 15% | Metrics, alerts, pause/restart and audit trail |
| Communication | 10% | Clear diagrams, assumptions and justified trade-offs |

A design that uses a queue but still performs an unguarded read-then-decrement does not pass the correctness criterion.

## Common Mistakes and Misconceptions

### “Read the stock, then decrement it”

This is tempting because it resembles ordinary application logic. It fails when two transactions read the same old value. Detect it with concurrency tests and prevent it with a conditional database mutation, a row lock or an equivalent atomic mechanism.

### “A Redis lock guarantees that a ticket is safe”

A distributed lock can expire, be delayed or be used incorrectly during a network partition. A process may continue after its lease expires. Unless the lock system and inventory store share a carefully designed fencing protocol, the lock is not a replacement for the authoritative inventory transaction. Put the final ownership rule in the system of record.

### “The queue guarantees no overselling”

The queue reduces how many visitors reach checkout at once. It cannot stop two admitted requests, retries or internal workers from racing on the last unit. The inventory database still needs atomic allocation.

### “A payment timeout means the customer was not charged”

The server may have lost the response after the provider completed the charge. Query the payment provider and reconcile the attempt. Do not ask the customer to pay again using a new payment operation until the original outcome is understood.

### “A successful redirect means the order is complete”

A browser redirect can be interrupted, forged or replayed. Confirm fulfilment from verified provider state and the local order state machine. Stripe recommends server-side event processing rather than relying on the Checkout success redirect to trigger fulfilment.

### “An expired hold can always be released immediately”

The payment request may still be in progress. The system needs an explicit unknown-payment policy and bounded reconciliation workflow. Otherwise it may release inventory and later discover that a payment succeeded.

### “Exactly-once delivery removes the need for idempotency”

Message brokers and payment providers have different delivery and deduplication guarantees. Your own business operation still needs a unique key and guarded transition. A duplicate notification must not create a second ticket or refund.

## Knowledge Check

### 1. Why is the inventory invariant critical?

**Answer guidance:** The inventory invariant expresses the business promise that a seat or unit cannot be allocated twice. A page can show a stale count without violating the invariant, but two committed reservations for one seat do violate it. The allocation decision must therefore be atomic and authoritative in the database or another deliberately designed source of truth.

### 2. How should the system handle a payment timeout?

**Answer guidance:** Treat the outcome as unknown, not automatically failed. Persist the payment attempt and provider idempotency key, retry the same logical operation safely or query the provider, and wait for verified current state. Keep or release inventory according to a documented bounded hold/reconciliation policy. If payment later succeeds after the reservation is no longer eligible, refund or escalate; never create a duplicate ticket.

### Additional reasoning questions

3. Why is it unsafe to keep a database transaction open while waiting for the payment provider?

4. What does a queue token prove, and what does it not prove?

5. Why should the expiry worker update reservation state before releasing inventory in the same transaction?

6. Why can a cached availability count be stale while the inventory system remains correct?

7. Under what conditions would seat-level rows be preferable to one section-level quantity counter?

8. What should happen when the same idempotency key is submitted with a different seat list?

## Self-Assessment

You should be able to explain the design without relying on memorised product names. Use these prompts:

- Can you state the invariant in one sentence?
- Can you show exactly which database statement prevents the final ticket being allocated twice?
- Can you explain how a hold becomes confirmed, released or expired?
- Can you separate admission, reservation and payment states?
- Can you describe the difference between a definite payment failure and an unknown result?
- Can you show how a duplicate webhook is prevented from issuing a second ticket?
- Can you explain the late-payment-success compensation path?
- Can you identify the metrics that would make you pause admission?

If you cannot answer one of these questions, return to that section and redraw the state transition in your own words.

## Glossary

| Term | Meaning |
|---|---|
| Admission control | A mechanism that limits which requests enter a protected service and at what rate |
| Atomic update | A database mutation that is applied as one indivisible operation |
| Conditional update | An update that proceeds only when a predicate is true |
| Inventory invariant | A rule that allocated, held and available quantities never exceed or lose track of the total |
| Reservation | A temporary or final allocation of inventory to an order |
| Hold | A time-limited reservation while checkout is completed |
| Expiry worker | A background process that transitions eligible holds after their deadline |
| Idempotency key | A stable identifier for one logical operation, reused on safe retries |
| Webhook | An HTTP notification sent by an external service to an application |
| Reconciliation | Comparing local records with an external system and resolving differences |
| Transactional outbox | A durable record written in the same transaction as a business change and published asynchronously |
| Compensation | A new action, such as a refund, used to address an already-committed external side effect |
| FIFO | First in, first out; a queueing policy based on arrival order |
| Fencing token | A monotonically increasing value used to reject work from an older lock holder or lease |
| Unknown payment outcome | A state where the caller cannot tell whether the provider completed the operation |

## Further Study and References

Use primary documentation to verify behavior for the actual database, queue, edge platform and payment provider used in a project.

1. PostgreSQL 19, [UPDATE command](https://www.postgresql.org/docs/19/sql-update.html) — conditional row updates and RETURNING.
2. PostgreSQL 19, [SELECT command and locking clauses](https://www.postgresql.org/docs/current/sql-select.html) — row locks, NOWAIT and SKIP LOCKED semantics.
3. Cloudflare, [Waiting Room overview](https://developers.cloudflare.com/waiting-room/about/) — a practical example of queueing at the edge with traffic thresholds and session controls.
4. Cloudflare, [Queueing methods](https://developers.cloudflare.com/waiting-room/reference/queueing-methods/) — FIFO and random waiting-room behavior.
5. Stripe, [Designing robust and predictable APIs with idempotency](https://stripe.com/blog/idempotency) — safe retries after ambiguous network outcomes.
6. Stripe, [Payments for existing customers](https://docs.stripe.com/payments/existing-customers) — server-side post-payment events and why fulfilment should not depend on a browser redirect.
7. Amazon SQS, [FIFO queue identifiers](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-fifo-queue-message-identifiers.html) — message deduplication IDs and message groups. Queue-level deduplication is not a substitute for application-level idempotency.

## Status

- Specification: complete.
- Learner-facing manuscript: drafted; awaiting subject-matter and technical review.
- Existing dedicated SVG: referenced once and not duplicated.
- Publication: not published.
- Website integration, deployment seed and live-site update: not performed.
- Completion still requires technical review, full SVG XML parsing and rendered inspection, link validation, repository checks, preview integration and live-site verification.
