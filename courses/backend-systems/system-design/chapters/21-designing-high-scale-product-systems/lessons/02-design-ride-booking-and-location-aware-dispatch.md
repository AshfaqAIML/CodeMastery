---
lesson_id: SYSTEM-DESIGN-CH21-L02
title: "Design Ride Booking and Location-Aware Dispatch"
chapter_id: SYSTEM-DESIGN-CH21
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 55
order: 2
tags: "system-design,ride-booking,geospatial,dispatch,location-streams,concurrency"
---

# Design Ride Booking and Location-Aware Dispatch

## Lesson Summary

A ride-booking system connects a rider who needs a journey with a suitable driver who can reach the pickup point. It must find nearby drivers quickly, account for road networks and traffic, keep driver locations fresh without exhausting devices or backend infrastructure, and coordinate offers and acceptances without assigning the same ride or driver twice.

The central design pattern is **geospatial candidate discovery followed by controlled assignment**. A spatial index or geographic cell grid narrows a city-wide search to a manageable set of nearby drivers. The system then checks whether those drivers are genuinely available, estimates practical pickup time, ranks a bounded candidate set and sends offers. A transactional state transition decides which acceptance wins.

The location stream and the ride state machine have different durability needs. Frequent GPS updates are replaceable observations: a newer position supersedes an older one. A confirmed ride assignment is a business decision and must be durable, idempotent and recoverable. Treating both as ordinary messages creates either unnecessary storage and queue pressure or dangerous lost assignments.

## Why This Lesson Matters

Location-aware dispatch appears in ride-hailing, delivery, roadside assistance, field-service scheduling, emergency response and mobile workforce systems. The product is geographically constrained, time-sensitive and highly concurrent.

A driver who is close in a straight line may be separated from the rider by a river, motorway, mountain, one-way street or restricted road. A coordinate can also be old, inaccurate or reported after the driver has moved elsewhere. Several requests may compete for the same available driver. Several drivers may accept one request at nearly the same moment. A driver may go offline immediately after an offer is sent.

The system therefore needs more than a "find nearest point" query. It needs a sequence of bounded decisions with explicit correctness rules:

- spatial indexing finds a broad candidate set;
- freshness and eligibility checks remove unusable candidates;
- route-time estimation improves pickup decisions;
- ranking balances rider wait, driver efficiency and marketplace outcomes;
- atomic assignment protects ownership;
- timeouts, retries and reconciliation recover from partial failure.

## Prerequisites

You should understand APIs, relational data modelling, indexes, queues, cache expiry, transactions, optimistic concurrency, idempotency and basic networking. Earlier chapters introduced partial failure, event-driven processing and observability.

A **geospatial index** helps search records by geographic position. A **cell grid** divides a region into named areas so a system can query nearby areas instead of scanning every coordinate. **ETA** means estimated time of arrival. An **invariant** is a condition that must remain true even when requests race or services fail.

## Learning Objectives

By the end of this lesson, learners should be able to:

- model rider requests, driver availability, current locations, offers and ride states;
- explain geospatial cells, neighboring-cell search and exact distance filtering;
- compare H3/geohash-style cell indexes, PostGIS spatial indexes and Redis geospatial search;
- choose location update behavior based on driver state, freshness, accuracy and battery cost;
- separate current location from durable trip and assignment state;
- rank candidates using route ETA and product constraints rather than straight-line distance alone;
- describe batch matching and when a short matching window is useful;
- prevent two drivers from winning the same ride and one driver being assigned twice;
- design timeouts, cancellations, retries, location-stream recovery and operational metrics.

## Start With the Product Contract

A dispatch design begins with promises to riders and drivers, not a choice of map index.

A reasonable first product contract might be:

| Question | Example product decision |
|---|---|
| Who can request? | An authenticated rider with a valid pickup, destination and supported service type. |
| Which drivers qualify? | Online, available, service-compatible drivers with sufficiently fresh locations. |
| What does nearby mean? | A bounded geographic search followed by route-aware pickup-time estimation. |
| How is a driver selected? | A ranking policy balances pickup ETA, reliability, driver utilization and marketplace-wide wait. |
| How long can an offer remain open? | A bounded offer lease with a clear expiry and cancellation rule. |
| Can multiple drivers accept? | Offers may be sent to one or a small batch, but only one assignment transaction can commit. |
| What if a driver location is stale? | Do not treat stale coordinates as current availability; use a documented exclusion or fallback rule. |
| What if dispatch is unavailable? | Keep the ride request durable, show a truthful searching state and retry within a bounded policy. |

The actual latency, freshness and service-area targets must come from product research and load testing. The values in this lesson are teaching assumptions rather than universal thresholds.

Distinguish three different forms of correctness:

1. **Location correctness:** the coordinate is a recent, plausible observation, not necessarily the driver's exact current location.
2. **Marketplace correctness:** the selected driver satisfies service, region, status and product constraints at the time of assignment.
3. **Ownership correctness:** one ride has at most one active assigned driver, and one driver cannot hold incompatible active rides.

A nearby-search result is only a candidate. It is not proof that the driver is still available, eligible or assigned.

## Model the Domain Before the Map

### Core entities

| Entity | Responsibility |
|---|---|
| Rider | Identity, preferences, eligibility and communication channels. |
| Driver | Identity, vehicle/service capabilities, operational status and eligibility. |
| Driver location | Latest accepted coordinate, accuracy, heading, speed, observation time and version. |
| Ride request | Pickup, destination, requested product, rider and current lifecycle state. |
| Dispatch attempt | Search radius, candidate set, ranking version and attempt outcome. |
| Driver offer | A time-limited offer to one driver for one ride. |
| Assignment | The authoritative relationship between one ride and one driver. |
| Trip events | Durable milestones such as pickup, trip start, completion and cancellation. |

Do not put every field into one large table. Current driver location changes frequently; a trip record changes comparatively rarely and must be retained according to business, safety and legal requirements. Separate the write paths and retention policies.

### Ride and driver state machines

~~~text
REQUESTED
    |
    v
SEARCHING
    |
    +---- no eligible driver ----> SEARCHING / EXPIRED
    |
    v
OFFERED
    |
    +---- all offers expire ----> SEARCHING
    |
    v
ASSIGNED
    |
    v
DRIVER_ARRIVING
    |
    v
PICKED_UP
    |
    v
IN_PROGRESS
    |
    +----> COMPLETED

Any permitted active state may transition to CANCELLED,
with explicit rules for fees, driver release and notifications.
~~~

A driver has a separate operational state:

- **OFFLINE:** not participating in dispatch.
- **AVAILABLE:** online and eligible for a new assignment.
- **OFFERED:** has one or more outstanding offers, depending on product policy.
- **RESERVED:** accepted and temporarily owns an assignment.
- **TO_PICKUP:** travelling to the rider.
- **ON_TRIP:** carrying out the ride.
- **PAUSED:** online but not available for new requests.

Do not infer driver availability solely from a recent GPS coordinate. The driver may be on another trip, paused, outside the service area, using an incompatible vehicle or responding to an existing offer.

State transitions should be explicit. For example, a driver must not move from ON_TRIP directly to AVAILABLE merely because a location update arrived. Trip completion or an authorised operational action should make that transition.

### A compact data model

An illustrative relational model:

~~~sql
CREATE TABLE rides (
    ride_id            UUID PRIMARY KEY,
    rider_id           UUID NOT NULL,
    pickup_lat         DOUBLE PRECISION NOT NULL,
    pickup_lon         DOUBLE PRECISION NOT NULL,
    dropoff_lat        DOUBLE PRECISION NOT NULL,
    dropoff_lon        DOUBLE PRECISION NOT NULL,
    service_type       TEXT NOT NULL,
    status             TEXT NOT NULL,
    assigned_driver_id UUID,
    version            BIGINT NOT NULL DEFAULT 1,
    requested_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE driver_offers (
    offer_id            UUID PRIMARY KEY,
    attempt_id          UUID NOT NULL,
    ride_id             UUID NOT NULL REFERENCES rides(ride_id),
    driver_id           UUID NOT NULL,
    status              TEXT NOT NULL,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at          TIMESTAMPTZ NOT NULL,
    UNIQUE (attempt_id, driver_id)
);

CREATE INDEX driver_offers_by_ride_status
    ON driver_offers (ride_id, status, expires_at);

CREATE INDEX rides_by_rider_recent
    ON rides (rider_id, requested_at DESC);

CREATE TABLE driver_locations (
    driver_id          UUID PRIMARY KEY,
    location           geography(Point, 4326) NOT NULL,
    accuracy_m         REAL,
    heading_degrees    REAL,
    speed_mps          REAL,
    observed_at        TIMESTAMPTZ NOT NULL,
    received_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    driver_session_id  UUID NOT NULL,
    sequence_number    BIGINT NOT NULL,
    service_cell       TEXT,
    status             TEXT NOT NULL
);

CREATE INDEX driver_locations_geography_gix
    ON driver_locations USING GIST (location);
~~~

This example uses PostGIS geography for meter-based distance checks and a GiST spatial index. It is one possible implementation, not a requirement. A high-volume dispatch platform may put the latest location in a regional in-memory geospatial index and persist selected trip/location history separately.

For drivers, store the location observation time and a monotonically increasing sequence number or version. A late message must not overwrite a newer position. For example, update the current-location record only when the incoming version is newer than the stored version. A device wall clock alone is not a reliable ordering mechanism because clocks can be inaccurate or adjusted.

A production schema also needs constraints and lifecycle fields that are omitted here for readability. For example, service-specific vehicle capabilities, region, driver verification, offer ownership and cancellation reason belong in the domain model.

## Geospatial Cells and Nearby Search

### Why divide geography into cells?

A naive query scans every active driver in a city and calculates distance to the rider. That is wasteful when only a small local area is relevant. A geographic grid divides the world into cells. Each driver location maps to a cell identifier; a rider request identifies its own cell and nearby cells.

The search process becomes:

1. Convert the rider's pickup coordinate into a cell at a chosen resolution.
2. Query drivers in that cell and a suitable set of neighboring cells.
3. Expand to additional neighboring cells when the first search yields too few valid candidates.
4. Remove stale, unavailable or incompatible drivers.
5. Apply an exact geographic distance or radius filter.
6. Estimate practical road travel time for a bounded shortlist.

The cell grid is a **coarse pre-filter**, not the final answer. Cell centers are not drivers' exact coordinates, and a cell boundary can put two nearby points in adjacent cells. The search must include neighboring cells or an equivalent coverage strategy. A final distance or route calculation then refines the result.

### H3, geohash and square grids

H3 is a hierarchical global grid that partitions the Earth into mostly hexagonal cells, with twelve pentagons at each resolution. It maps a latitude/longitude point to a cell identifier and provides neighbor and hierarchy operations. H3 was developed at Uber for spatial analysis and marketplace workloads, including dispatch-related use cases. See the [official H3 documentation](https://h3geo.org/docs/) and [Uber's H3 engineering overview](https://www.uber.com/us/en/blog/h3/).

Other options include:

- **Geohash:** encodes a coordinate into a string whose prefixes represent progressively coarser rectangular regions. Adjacent points can fall on opposite sides of a cell boundary, so nearby search must consider neighboring geohashes.
- **S2:** uses a hierarchical global grid based on a sphere and square-like cells. It is another option when hierarchical spatial covering is useful.
- **Uniform city grid:** maps a bounded local operating area into square cells. This can be easy to reason about but may need special handling for boundaries and coordinate scaling.
- **Administrative zones:** uses named service areas, airport queues or manually defined operating regions. These align with business rules but are not always suitable for proximity search by themselves.

H3's parent/child hierarchy is logically exact, but its child hexagons do not geometrically fit perfectly inside a parent hexagon. Do not assume that truncating a child index gives a perfect polygonal containment test. Use a proper coverage operation or candidate expansion when geometric coverage matters. H3's [hierarchical containment notes](https://h3geo.org/docs/library/containment/) explain this distinction.

### Choose cell resolution from workload

A cell should be small enough to avoid returning most of a city, but large enough to contain a useful number of active drivers. The correct resolution depends on driver density, road layout, service radius, request rate and operational geography.

If cells are too coarse:
- each lookup returns too many candidates;
- busy areas become hot partitions;
- memory and filtering work increase.

If cells are too fine:
- a pickup search must query many neighboring cells;
- drivers near boundaries may be missed without careful expansion;
- frequent movement creates more cell transitions and index updates.

Tune resolution using measured candidate counts and p95/p99 search time, not by choosing the visually neatest map grid. Dense downtown areas and sparse outskirts may need different search radii or resolution policies. A hierarchical index lets the service adjust precision without changing the product's core semantics.

### Search neighboring cells safely

A robust search uses a bounded expansion strategy. For example:

1. Query the pickup cell and its immediate neighbors.
2. Apply freshness, availability and vehicle/service filters.
3. If fewer than the target number of eligible candidates remain, expand the cell ring or search radius.
4. Stop when enough candidates are found, the maximum radius is reached or the request's time budget is exhausted.
5. Apply exact distance or route-time estimates to the remaining candidates.

The ring/neighbor operation is an indexing aid. It is not equivalent to an exact circle. Some cells in a ring may only partially intersect the circle, while a circle may cross multiple cells. A final point-distance test is still required.

The search should be capped. Returning every driver in a large metropolitan region can turn one rider request into a large memory allocation, route-matrix call and ranking operation. Use a target candidate count, maximum geographic radius, deadline and per-cell limits.

### Spatial database and in-memory alternatives

**PostGIS:** A PostgreSQL geography column and GiST index support spatial predicates. ST_DWithin can use an index-aware bounding-box comparison and tests whether two geometries or geography points are within a distance. Geography distance is expressed in meters. See [PostGIS ST_DWithin](https://postgis.net/docs/ST_DWithin.html). This is useful when the team wants spatial filtering close to authoritative relational data.

A conceptual query:

~~~sql
SELECT driver_id,
       ST_Distance(
           location,
           ST_SetSRID(ST_MakePoint(:pickup_lon, :pickup_lat), 4326)::geography
       ) AS distance_m
FROM driver_locations
WHERE status = 'AVAILABLE'
  AND observed_at >= :freshness_cutoff
  AND ST_DWithin(
      location,
      ST_SetSRID(ST_MakePoint(:pickup_lon, :pickup_lat), 4326)::geography,
      :search_radius_m
  )
ORDER BY distance_m
LIMIT 100;
~~~

This returns a bounded set ordered by geographic distance. It does not calculate driving ETA, prove that the driver remains available at acceptance time or solve assignment races. Those checks happen later.

**Redis geospatial search:** Redis stores geospatial points in sorted sets and offers GEOSEARCH for a radius or rectangle query, optional distance output, sorting and bounded counts. See the [Redis GEOSEARCH reference](https://redis.io/docs/latest/commands/geosearch/). This is useful for an ephemeral current-location index with high read/write rates. The application still has to handle freshness, stale-member removal, authoritative driver status and atomic ride assignment elsewhere.

**Cell-key index:** H3 or geohash can map each location to one or more keys. The service queries selected cells and retrieves active drivers from a key-value or sorted-set store. This provides explicit control over regional partitioning and expansion. The cost is maintaining the mapping, neighbor lookup, stale location cleanup and cell hot-spot protection.

Do not assume one store must handle every concern. A common design uses a fast, regional location index for current candidates, an authoritative relational store for ride and assignment state, and an event stream for location and trip updates.

## Location Update Frequency and Freshness

### A coordinate is an observation, not the truth

A GPS coordinate arrives with uncertainty. It may be delayed by mobile networking, inaccurate in dense streets, affected by tunnels or multipath, or reported after the driver has moved elsewhere. Store at least:

- latitude and longitude;
- reported horizontal accuracy;
- device-observation timestamp;
- server-received timestamp;
- sequence or version;
- speed and heading when available;
- current driver state and service region;
- source/device identifier where needed for diagnostics and abuse prevention.

The server should validate coordinate ranges, authenticated driver identity, plausible movement and message order. A location report must not be allowed to update another driver's record. Do not use a client timestamp alone to decide which update is newest.

### Update frequency is a product and systems trade-off

Sending a GPS update every second may improve movement visibility, but increases battery use, mobile data, network traffic, ingestion load and storage churn. Sending updates too rarely makes a nearby driver appear far away or still available after leaving the area.

Use a state-dependent policy rather than one fixed interval:

| Driver state | Location behavior | Reason |
|---|---|---|
| Offline | No routine dispatch updates | Driver is not eligible for matching. |
| Online and stationary/available | Lower-frequency heartbeat or meaningful-movement updates | Preserve availability while limiting battery and network cost. |
| Online and moving/available | More frequent updates or distance/time threshold updates | Nearby search needs a fresher position. |
| Offer pending | Maintain freshness and monitor connection/acceptance state | Driver may accept; stale location can invalidate the estimate. |
| Travelling to pickup | Higher-frequency tracking within product and privacy policy | Rider and dispatch need useful arrival estimates. |
| Trip in progress | Tracking cadence set by navigation, safety and product needs | Trip progress and ETA require timely observations. |
| Paused/background/offline transition | Reduce or stop updates according to permission and platform behavior | Avoid implying active availability when the app is not participating. |

The exact interval is not universal. A reasonable implementation combines:
- a maximum heartbeat interval;
- a minimum movement threshold;
- event-triggered updates when status or trip state changes;
- adaptive frequency based on speed, accuracy, network and battery;
- server-side staleness thresholds that determine whether a driver is still eligible.

A stationary driver need not transmit the same volume as a moving driver. A moving driver in a dense city may need more frequent updates than one travelling predictably on a highway. Product safety and navigation requirements may impose stricter rules than dispatch alone.

### Event time, receive time and out-of-order updates

Mobile clients may retry or buffer updates during network loss. The server might receive position sequence 108 after sequence 109. If the old event overwrites the new one, the driver jumps backwards on the map.

Use an ordered update rule. For example, each accepted driver location can carry a monotonic sequence number scoped to the driver session. The location service stores the last accepted sequence and ignores older or duplicate values. A new driver session should use a session ID or epoch so sequence numbers from an old app session cannot overwrite a new one.

Keep the observed timestamp and received timestamp separate:
- **observed_at** says when the device measured the coordinate;
- **received_at** says when the backend accepted it.

The difference estimates ingestion delay. Device clocks are imperfect, so use server receipt time and session sequence for ordering safeguards, while retaining observation time for freshness calculations and diagnostics.

### Stale locations and stale availability

A location may remain in a geo index after a driver loses connectivity. A TTL or lease should determine how long that driver remains eligible. When heartbeats stop beyond the allowed freshness window:
- mark the driver stale or unavailable for new matching;
- remove or expire the driver from the active location index;
- stop dispatch offers that depend on the old location;
- retain durable trip state separately if the driver is already on a trip;
- recover availability only after a valid new heartbeat and state check.

Do not make the location cache the only record of whether a driver is assigned. Cache loss must not make an ON_TRIP driver look AVAILABLE.

### Location privacy and retention

Precise location is sensitive. Collect it only for a stated purpose, restrict access to services that need it, encrypt in transit and at rest, define retention periods and avoid retaining raw high-frequency traces indefinitely. Expose a rider's pickup and trip-related information only to the relevant participants and authorised operational roles. Avoid logging precise coordinates in ordinary application logs.

For analytics, aggregate or coarsen location where exact paths are not necessary. Provide understandable permission and availability controls. A driver who has gone offline should not continue to appear as a dispatch candidate merely because a cached coordinate remains.

## Candidate Ranking and Assignment

### Discovery is not assignment

The candidate service returns drivers who appear nearby. The dispatch service must then verify that they can perform the requested service and estimate the cost of assigning them.

Candidate filters may include:
- fresh and plausible location;
- available operational state;
- vehicle and service-type compatibility;
- driver eligibility and operating region;
- current offer/assignment commitments;
- pickup radius and access restrictions;
- airport, venue or queue rules;
- product-specific accessibility or other requested needs.

Apply inexpensive filters before expensive route-time calls. A driver who is offline or in an incompatible service class should not consume routing budget.

### Straight-line distance is only a pre-filter

Great-circle or projected distance answers how far apart two points are geographically. It does not measure how a vehicle travels through a street network. A river, motorway, one-way system, mountain road, restricted gate or traffic jam can make the closest point slower to reach.

Use a two-stage estimate:

1. Use geographic distance and cells to reduce thousands of available drivers to a bounded candidate set.
2. Estimate road travel time for the top candidates using a routing engine, route matrix or a learned ETA model calibrated against observed travel.

A route matrix calculates travel distances and durations for multiple origin/destination pairs. Google's current Routes API documentation describes Compute Route Matrix for multiple route combinations and notes use cases such as dispatch scheduling. See [Compute Route Matrix overview](https://developers.google.com/maps/documentation/routes/compute-route-matrix-over). A routing API is one example; a service can use its own routing engine or another provider.

Avoid requesting a full route for every available driver in the city. First reduce the candidate set spatially, then calculate the more expensive estimates for a small shortlist. Route matrices can reduce round trips for a batch, but quotas, pricing, latency, traffic freshness and provider availability still matter.

### Ranking is a policy, not a nearest-neighbor sort

A simple first implementation might rank by predicted pickup ETA, then use deterministic tie-breakers. A mature marketplace may also consider:
- rider pickup time;
- driver's expected empty travel and idle time;
- vehicle/service compatibility;
- driver acceptance probability;
- cancellation and reliability estimates;
- accessibility or other explicitly requested needs;
- airport or venue queue policy;
- fairness and driver utilization;
- effects on other pending riders and nearby supply.

A useful conceptual objective is to minimise marketplace-wide expected waiting and unnecessary travel subject to service constraints. The best driver for one request is not always the driver who is geometrically closest to that rider. A batch assignment may serve several riders better than greedy first-come matching.

Do not hide policy choices inside an opaque score. Record the scoring version and meaningful decision reasons so the team can audit performance and diagnose disparities. Do not use protected or sensitive personal characteristics as proxies for dispatch quality.

### Batch matching versus immediate greedy dispatch

A purely greedy dispatcher offers the nearest available driver to each new ride immediately. This is simple and may produce low latency at low load. Under high demand, however, two nearby requests may compete for the same driver. A short batching window can collect a small group of requests and drivers, then choose a set of pairings that reduces total wait or empty travel.

For example:

| Pairing | Request A pickup ETA | Request B pickup ETA | Total |
|---|---:|---:|---:|
| Greedy nearest per request | 2 min | 7 min | 9 min |
| Alternative pairing | 4 min | 3 min | 7 min |

These numbers are illustrative. The second pairing gives each rider a slightly different individual outcome but reduces total waiting time. The dispatch objective must reflect the marketplace's product promise; it should not sacrifice a rider's agreed service limit merely to improve an aggregate metric.

A batch process can:
1. collect eligible ride requests during a small, bounded interval;
2. collect eligible drivers in the corresponding geographic area;
3. generate feasible driver/ride edges using service, ETA and policy constraints;
4. solve a bounded matching or assignment problem;
5. create time-limited offers or reservations;
6. revalidate availability and commit accepted assignments.

The matching algorithm may use a weighted bipartite matching, min-cost flow, greedy heuristic or another bounded optimiser. A perfect global optimum is not always worth its computation time. Measure the effect of batch size and waiting window on rider latency, driver utilization and cancellation.

Uber's public [Marketplace Matching explanation](https://www.uber.com/in/en/marketplace/matching/) describes evaluating nearby riders and drivers in a batch and considering factors beyond simple proximity. Treat this as a public product explanation, not a disclosure of every internal implementation detail.

### Offer and acceptance workflow

A candidate ranking should not directly assign a ride. The dispatch service creates an offer with a bounded expiry and sends it to the driver. The offer may be delivered over push notification, WebSocket or another channel, but delivery is not proof of acceptance.

A safe workflow:

1. Create an offer record with ride ID, driver ID, offer ID, expiry and status PENDING.
2. Notify the driver with an opaque offer ID and the minimum information needed to decide.
3. The driver accepts or rejects using an authenticated API request.
4. The acceptance handler validates that the offer is still pending and unexpired.
5. A database transaction attempts to reserve the ride and driver atomically.
6. The winner receives confirmation; losing or expired offers are closed.
7. The rider receives a status update after the assignment commits.

The offer expiry is a lease, not a permanent reservation. If the driver does not respond before expiry, the dispatcher can retry with another candidate. A delayed acceptance after expiry must be rejected, even if the notification was delivered late.

## Atomic Assignment and Concurrency Races

### The two critical invariants

A dispatch system must preserve at least these invariants:

1. **One active driver per ride:** a ride cannot be assigned to two drivers at once.
2. **One active ride per driver:** a driver cannot be simultaneously reserved for incompatible rides.

The first protects the rider from conflicting drivers arriving. The second protects a driver from being sent to multiple pickup points. Both must hold under concurrent requests, retries, duplicated messages and service restarts.

### Why a check-then-write sequence fails

Imagine one ride is offered to drivers A and B. Both tap Accept at nearly the same time.

An unsafe implementation does this:

1. Read the ride and observe that no driver is assigned.
2. Read the driver and observe that the driver is available.
3. Write the assignment.

Both requests can complete step 1 before either writes. Without an atomic condition or lock, both may believe they won. The final row might contain one driver, but notifications, reservation records or payment logic may already have treated the other driver as assigned.

The same pattern occurs when one driver receives offers for two different rides. Two transactions may each read the driver as available before either updates the status.

### Protect the transition with a transaction

A relational database can make the assignment decision atomic. One simplified conditional update is:

~~~sql
UPDATE rides
SET status = 'ASSIGNED',
    assigned_driver_id = :driver_id,
    version = version + 1,
    updated_at = now()
WHERE ride_id = :ride_id
  AND status = 'OFFERED'
  AND assigned_driver_id IS NULL
RETURNING ride_id, assigned_driver_id, version;
~~~

If exactly one row is returned, this transaction won the ride-level condition. If no row is returned, the ride was already assigned, expired or moved to another state. The offer's own expiry and PENDING status must already have been rechecked under lock in the same transaction. Expiry belongs to each driver-offer record, not to one ride-wide timestamp, because different drivers may receive offers at different times. This conditional ride update alone does not protect the driver against another ride assignment; driver ownership must be protected in the same database transaction or by an equivalent strongly consistent reservation mechanism.

One relational pattern is an active assignment table:

~~~sql
CREATE TABLE active_driver_assignments (
    driver_id   UUID PRIMARY KEY,
    ride_id     UUID NOT NULL UNIQUE,
    assigned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    lease_until TIMESTAMPTZ
);
~~~

The primary key prevents one driver from owning two active assignments in this table. The unique ride ID prevents two drivers from owning the same active ride. In a full schema, completed assignments move to history or the active row is deleted after a valid terminal transition; do not delete it before the ride is safely released.

A transaction can:
- lock the ride row;
- lock the driver row using a consistent lock order;
- verify the offer is pending, the ride is still offerable and the driver remains eligible;
- insert the active assignment row;
- update ride and driver states;
- mark the winning offer accepted and other offers invalid;
- write notification/outbox events;
- commit.

If any step fails, the transaction rolls back. All code paths that acquire both ride and driver locks should follow the same lock order to reduce deadlock risk. Keep the transaction short; do not call a push service or routing API while holding database locks.

PostgreSQL row-level locks such as SELECT FOR UPDATE protect rows from concurrent modifications until the transaction ends. Review the [PostgreSQL explicit locking documentation](https://www.postgresql.org/docs/current/explicit-locking.html). A conditional update and uniqueness constraints are also useful correctness tools. Choose the mechanism that matches the data store and make the invariant enforceable at the authoritative write boundary.

### Acceptance pseudocode

~~~text
acceptOffer(offerId, authenticatedDriver):
    begin transaction

    offer = read offer identity to discover ride_id
    lock ride row
    lock driver row
    lock this offer row

    re-check offer.driver_id == authenticatedDriver
    re-check offer.status == PENDING
    re-check offer.expires_at > current_database_time
    verify ride.status is still OFFERED
    verify ride has no active driver
    verify driver.status is still AVAILABLE or OFFERED
    verify driver has no active assignment
    verify latest location and service eligibility are acceptable

    insert active_driver_assignments(driver_id, ride_id)
        -- uniqueness is the final guard

    update ride to ASSIGNED with this driver
    update driver to RESERVED
    mark this offer ACCEPTED
    mark competing offers CLOSED
    write RideAssigned event to transactional outbox

    commit

    return assignment confirmation
~~~

The application should treat unique-constraint conflict, stale version and state mismatch as ordinary losing outcomes, not as server crashes. It should return a clear response such as "this offer is no longer available" and refresh the driver's offer list.

### Duplicate requests and idempotency

A driver may tap twice, the mobile client may retry after a timeout, or an API gateway may replay a request. Use an idempotency key scoped to the driver and logical acceptance attempt. Store the operation result so a retry returns the original outcome rather than creating another assignment.

The offer ID should be unique and bound to a ride, driver and expiry. An idempotency key must not allow one driver to accept another driver's offer. The transaction should write the assignment and the outbox event together, so notification delivery can be retried independently from the state change.

### Two different races to test

**Race A — Two drivers accept the same ride**

- Driver A and driver B both hold valid offers.
- Both send acceptance requests.
- The ride row lock/conditional transition and unique ride ownership allow one transaction to commit.
- The other transaction observes that the ride is no longer offerable and returns a losing result.
- Only the winner's assignment event is published.

**Race B — One driver accepts two rides**

- The same driver has two outstanding offers.
- Both acceptance requests arrive concurrently for different rides.
- The driver row lock or unique active assignment key allows only one assignment to commit.
- The second transaction sees that the driver is no longer available and fails safely.

Do not rely on disabling buttons in the mobile application. Client-side controls improve user experience; only server-side transactional enforcement protects the invariant.

## End-to-End Architecture

A conceptual architecture separates location ingestion, geographic discovery, decision-making and durable ride state:

~~~text
DRIVER LOCATION PATH
Driver app
    |
    | authenticated, sequenced location events
    v
Regional location gateway
    |
    v
Validate / deduplicate / reject out-of-order updates
    |
    +----> Latest-location geo index (TTL / freshness)
    |
    +----> Location event stream (selected history/analytics)

RIDER REQUEST PATH
Rider app
    |
    v
Ride API -> validate pickup/destination/service
    |
    v
Ride database: REQUESTED + dispatch outbox
    |
    v
Dispatch coordinator
    |
    +--> Nearby cell / spatial index
    |        |
    |        v
    |    Candidate drivers
    |
    +--> Freshness, status and capability filters
    |
    +--> Route ETA / candidate ranking / optional batch matching
    |
    v
Time-limited driver offers
    |
    v
Driver acceptance API
    |
    v
Atomic ride + driver assignment transaction
    |
    +--> Assignment outbox / notifications
    +--> Rider and driver status updates
    +--> Trip lifecycle and support operations
~~~

Location updates are high-volume and replaceable. Ride creation, offer outcome, assignment, cancellations and trip lifecycle events are durable business state. The location path should be able to shed or coalesce superseded position updates during overload; it must not silently drop an accepted assignment or trip-state transition.

### Core APIs

An illustrative API contract:

| Method and path | Purpose | Important behavior |
|---|---|---|
| POST /v1/driver/location | Submit latest driver position | Authenticated driver; session sequence; accuracy and freshness validation |
| POST /v1/drivers/availability | Change online/paused/available state | Authorised state transition; update dispatch eligibility |
| POST /v1/rides | Create ride request | Idempotency key; validate pickup, destination and service |
| GET /v1/rides/{rideId} | Read ride state | Rider/driver/authorised operations access only |
| POST /v1/offers/{offerId}/accept | Accept a driver offer | Offer owner, expiry and atomic assignment verification |
| POST /v1/offers/{offerId}/reject | Reject an offer | Idempotent state transition |
| POST /v1/rides/{rideId}/cancel | Cancel a ride | State-specific policy, reason and compensation rules |
| POST /v1/rides/{rideId}/events | Record pickup/start/complete milestone | Authorised actor, idempotent event ID and valid transition |

Do not trust a client-submitted driver ID in place of the authenticated identity. A rider can request a pickup coordinate, but the server must validate that the requested area and service are supported. A location update should not be accepted merely because the JSON contains a plausible latitude and longitude.

## Worked Example: Nearby Driver Matching With a Grid Index

### Assumptions

Consider a city service with 30,000 drivers currently online. For this exercise, assume each moving and available driver sends an accepted location update every four seconds on average. Assume that the system receives one ride request and must find a small set of compatible drivers within an initial pickup radius.

These are teaching assumptions, not measured traffic for a real company.

The average location ingestion rate is:

`30,000 / 4 = 7,500 location updates per second`

If peak traffic is 2.5 times the average:

`7,500 × 2.5 = 18,750 updates per second`

The location service must handle this event rate without making every update a slow synchronous write to the primary ride database. A regional in-memory index or partitioned current-location store can absorb high-frequency writes, while durable ride and trip transitions use a separate path. The system still needs durability for selected location history where required for safety, disputes or legal obligations, subject to retention policy.

### Step-by-step matching

1. The rider submits pickup and destination coordinates plus a service type.
2. The Ride API validates the request, creates a durable ride row in REQUESTED and writes a dispatch event in the same transaction.
3. The dispatch coordinator changes the ride to SEARCHING and maps the pickup coordinate to a cell at the selected resolution.
4. It queries that cell and neighboring cells for online driver IDs.
5. It filters candidates by location freshness, accuracy, availability, vehicle/service compatibility, region and active-offer commitments.
6. If the result set is too small, it expands the cell coverage or search radius within a bounded deadline.
7. It applies an exact distance filter and requests route-time estimates for a small top set.
8. The ranking service orders candidates under the product policy. It may choose one driver or a small batch of offers.
9. The Offer service writes expiring offer records and notifies the drivers.
10. A driver accepts. The Assignment service locks the relevant ride and driver state, checks the offer expiry and commits the active assignment atomically.
11. The winning driver and rider receive the committed assignment. Competing offers are closed, and late acceptances are rejected.
12. Driver location and trip progress continue through the trip lifecycle; completion releases the active assignment and returns the driver to eligible availability only after the required transition.

### A candidate-ranking illustration

Suppose the spatial index returns 120 drivers. Status and freshness filters leave 42. Service compatibility and pickup-radius checks leave 24. A route-time estimate is calculated for the best 10 candidates. The ranking policy chooses a driver whose predicted pickup ETA is 4.5 minutes, while another driver has a slightly shorter straight-line distance but a 7-minute route ETA due to road layout.

The numbers are illustrative. The decision rule is more important: cheap geographic retrieval first, then exact eligibility, then bounded route-time estimation. Do not call a routing provider for all 30,000 drivers.

### Search expansion and no-match outcome

If the first cell ring contains no eligible driver, do not return "no drivers" immediately. Expand to neighboring cells or a larger radius while respecting:
- a maximum search radius;
- an overall request deadline;
- the requested product's pickup promise;
- service-area boundaries;
- the cost of additional candidate and route lookups.

If the maximum search boundary is reached, keep the ride in a truthful searching or unmatched state according to product policy. Offer a rider a clear cancellation or retry path. Do not fabricate a driver or assign an out-of-service vehicle merely to return a result.

## Failure Handling and Operational Design

### Failure scenarios

| Failure | Unsafe behavior | Safer handling |
|---|---|---|
| Driver loses connectivity | Keep treating old coordinate as current | Expire freshness lease and remove from new dispatch candidates |
| Location events arrive out of order | Move driver backwards on map | Enforce session sequence/version and ignore stale updates |
| Geo index is unavailable | Scan every driver in the city | Use a bounded regional fallback or pause dispatch attempts; protect database |
| Routing/ETA service times out | Block all offers indefinitely | Use a bounded approximate ETA or deterministic fallback with degraded flag |
| Driver accepts after offer expiry | Assign an already reallocated ride | Recheck expiry using authoritative database time inside transaction |
| Two drivers accept one ride | Send two assignment confirmations | Atomic ride state transition and unique active ride ownership |
| One driver accepts two rides | Overwrite driver state | Unique active driver assignment and transactional state check |
| Notification is duplicated | Create duplicate offers or assignments | Stable offer ID, idempotent client and server operations |
| Assignment commits but notification fails | Roll back or forget the assignment | Transactional outbox and notification retry |
| Dispatch workers crash | Lose requests that were in memory | Durable dispatch event and resumable attempt state |

### Location index recovery

The current-location index is derived state. If it is lost, rebuild it from valid recent location events or wait for online drivers to send fresh heartbeats. Do not rebuild active driver availability from old coordinates alone. Reconcile with the authoritative driver and assignment state before making a driver eligible.

A driver's location may be fresh while the assignment store is temporarily unavailable. In that case, the system can display a last-known map position where permitted, but it must not create a new assignment without the authoritative ownership check.

### Queueing and backpressure

Location events and dispatch events have different priority:
- location updates can often be coalesced so only the newest useful observation is retained;
- stale position events can be discarded after freshness expiry;
- ride requests, offers, acceptances, cancellations and trip-state transitions need durable processing and idempotency.

Partition location streams by driver or region to spread load. Avoid a single global hot partition. A regional index helps keep candidate search close to the service area, but regions need boundary overlap so a driver near a region edge can still match a rider across that boundary where policy allows.

If the location pipeline falls behind, measure event age and drop obsolete updates rather than building an unbounded backlog of old coordinates. If dispatch demand exceeds supply, use admission controls or truthful wait states rather than overwhelming the matching system with repeated retries.

### Metrics and alerts

Track metrics that describe both technical health and rider/driver outcomes:

- age of the latest accepted driver location by driver state;
- location ingestion rate, rejection rate and out-of-order event rate;
- candidate count before and after eligibility filtering;
- spatial search latency and cell expansion count;
- route ETA lookup latency, timeout rate and fallback rate;
- request-to-first-offer and request-to-assignment latency;
- offer acceptance, rejection, expiry and cancellation rates;
- assignment conflict/unique-constraint outcomes;
- active driver count and unmatched request age by region;
- rider pickup ETA error versus actual pickup time.

Useful alerts are tied to user impact. For example, alert when the p95 age of the location used for matching exceeds the product's freshness budget in a region, or when the p95 time from ride request to first valid offer breaches its objective. A high raw update rate is not itself an incident; a low freshness level or delayed matching that harms users is.

## Security, Privacy and Abuse Controls

Location dispatch processes sensitive, real-time movement data. Apply controls at each stage:

- authenticate driver and rider sessions and scope each operation to the identity;
- validate coordinate ranges, reported accuracy, session version and plausible movement;
- rate-limit location updates without suppressing safety-critical events;
- prevent clients from choosing arbitrary driver or ride IDs during acceptance;
- restrict access to precise coordinates to services and staff with a defined operational need;
- encrypt location and trip data in transit and at rest;
- separate routine operational logs from precise location history;
- minimise raw-location retention and aggregate data for long-term analytics where feasible;
- audit privileged access and dispatch overrides;
- protect APIs against forged offers, replay, GPS spoofing and automated abuse.

A sudden impossible jump can be a sign of device error, poor GPS or spoofing. Do not automatically accuse a driver on one anomaly. Use multiple signals, risk thresholds, review procedures and a safe fallback. A location feed helps matching, but it should not be treated as unquestionable evidence.

## Practical Activity

Design a location-aware dispatch service for a city with the following exercise assumptions:

- 30,000 drivers online during the busy period;
- 20% stationary and 80% moving;
- moving drivers report a valid location every 4 seconds on average;
- riders create 1,500 ride requests per minute at peak;

With 30,000 online drivers and 80% moving, the moving cohort contains 24,000 drivers. At one update per four seconds, that cohort contributes about 6,000 updates per second on average (24,000 ÷ 4), before stationary heartbeats, retries and peak multipliers. State your heartbeat assumption for the stationary 20%.
- the initial search should return a bounded shortlist, not every driver;
- a ride may be offered to a small batch, but only one driver can be assigned;
- a driver may hold at most one active ride.

These are exercise inputs, not real market statistics.

### Deliverables

1. Draw the driver-location ingestion path and the rider-dispatch path separately.
2. Choose H3, geohash, PostGIS, Redis geospatial search or a combination. State why.
3. Define the cell resolution or search-radius policy and describe neighboring-cell expansion.
4. Define the driver location event schema, including observed time, server receive time, accuracy, session and sequence.
5. Set state-dependent update policies and stale-location thresholds. Explain battery, freshness and backend-load trade-offs.
6. Define candidate filters and explain why route ETA is different from straight-line distance.
7. Choose greedy or batch matching and justify the latency/marketplace trade-off.
8. Draw the ride and driver state machines and identify the authoritative assignment transaction.
9. Explain how the design prevents both two-drivers/one-ride and one-driver/two-rides races.
10. Write tests for stale location, late acceptance, duplicate acceptance, concurrent offers, location reordering, geo-index outage and notification failure.
11. Identify at least six metrics and one user-impact alert.

### Review Questions

- Why is a cell index only a coarse pre-filter?
- Why can the nearest driver by distance have the worst pickup ETA?
- What should happen if a driver's position is fresh but their assignment state is unavailable?
- Why should location updates sometimes be coalesced while assignment events are durable?
- What does a unique active-driver key protect that a ride-level conditional update does not?
- When can a short batch window improve the whole marketplace, and when would it harm rider experience?

## Common Mistakes and Misconceptions

- **Search all drivers globally.** This wastes CPU, memory, network and routing capacity. Use spatial partitioning and bounded candidate expansion.
- **Treat cell centers as exact positions.** A cell represents an area. Search neighboring cells and apply an exact distance or route-time refinement.
- **Choose the nearest coordinate as the winner.** Road layout and traffic determine practical pickup time. Use route ETA for a bounded shortlist.
- **Use one GPS interval for every state.** Stationary, moving, offered and on-trip drivers have different freshness needs. Use adaptive policy and server-side staleness checks.
- **Trust device timestamps.** Clocks drift and buffered messages arrive late. Use session-scoped sequence/version plus server receive time.
- **Treat a current-location cache as driver availability.** Availability and active assignment belong to authoritative state; a coordinate alone cannot reserve a driver.
- **Assume sending an offer assigns a ride.** Offers can be ignored, rejected, duplicated or delivered late. Assignment occurs only after a valid acceptance transaction.
- **Use client-side button disabling as concurrency control.** Two devices or retries can race. Enforce invariants in the authoritative database or strongly consistent reservation service.
- **Lock rows while calling external services.** Routing and push calls can be slow. Compute candidates before a short assignment transaction.
- **Retain every GPS point forever.** High-frequency location is sensitive and costly. Define purpose-specific retention and aggregate where possible.
- **Retry location updates without bounds.** Old coordinates can clog the pipeline and overwrite fresh state. Deduplicate, sequence and discard obsolete updates.

## Knowledge Check With Answer Guidance

1. **Why use spatial cells?** They narrow a city-wide search to nearby geographic partitions. They are a candidate pre-filter, not an exact proximity or road-time calculation.
2. **Why query neighboring cells?** A rider and driver can be physically close but lie on opposite sides of a cell boundary. A single-cell lookup can miss nearby drivers.
3. **What is the difference between H3 cell matching and exact proximity?** H3 maps positions into hierarchical cells and helps select partitions; exact distance or route estimation refines the candidates. Cell hierarchy should not be mistaken for perfect geometric containment.
4. **Why is route ETA more useful than straight-line distance?** It accounts for reachable roads, one-way streets, barriers and traffic. A geographically close point may require a long drive.
5. **Why should location updates carry a sequence number?** A delayed or retried older event must not overwrite a newer position. A session/epoch also prevents old-session events from replacing current data.
6. **Why update location more frequently while on a trip?** Trip progress and arrival estimates may need fresher movement data. Stationary or idle states can often use lower-frequency heartbeats to conserve battery and backend capacity.
7. **What does a stale-location lease do?** It prevents a disconnected driver with an old coordinate from remaining eligible indefinitely.
8. **Why is an offer not an assignment?** The driver may reject, ignore or accept after expiry. The assignment must be decided by an authoritative transaction.
9. **How do you prevent two drivers accepting the same ride?** Use an atomic ride-state transition and a unique active ride ownership constraint; only one transaction can commit.
10. **How do you prevent one driver taking two active rides?** Lock or atomically reserve driver state and enforce a unique active assignment per driver in the same transaction.
11. **Why separate location and assignment durability?** Position updates are frequent replaceable observations; assignment and trip transitions are business facts that must survive retries and recovery.
12. **What is the trade-off in batch matching?** A short delay can improve overall assignment efficiency across several requests, but it increases initial wait and may violate an individual rider's latency promise.

## Assessment and Expected Learning Outcome

Submit a design package with:
- a component diagram for location ingestion, geospatial search, candidate ranking, routing and assignment;
- a location event schema and state-dependent update policy;
- geospatial index choice, cell expansion and exact-filter design;
- ride and driver state machines;
- a data model with authoritative assignment constraints;
- a worked dispatch flow and concurrency-race analysis;
- a failure/recovery plan and user-impact monitoring.

A strong submission can explain why geospatial lookup is only the first stage, quantify the location event load, choose an appropriate update policy, justify route-aware ranking and demonstrate that no concurrent acceptance can violate ride or driver ownership.

## Glossary

- **Geospatial index:** A data structure that supports queries based on geographic positions or shapes.
- **Cell grid:** A partition of geography into named regions used to narrow search.
- **H3:** A hierarchical global grid that uses mostly hexagonal cells with twelve pentagons at each resolution.
- **Geohash:** A string encoding of a coordinate in a hierarchical rectangular grid.
- **Neighbor ring:** A set of adjacent cells around a cell used to expand a spatial search.
- **Spatial index:** An index, such as GiST, that accelerates geometric or geographic predicates.
- **ETA:** Estimated time of arrival.
- **Candidate:** A driver who passes initial search and eligibility filters but is not yet assigned.
- **Fan-out:** Distribution of one event or task to multiple recipients; in dispatch, one request may generate multiple driver offers.
- **Location freshness:** How recently the server received a valid location observation.
- **Sequence number:** A monotonic value used to reject duplicate or out-of-order events within a defined session.
- **Lease:** A time-limited right or eligibility state that expires unless renewed.
- **Batch matching:** Collecting a bounded group of requests and drivers before selecting assignments.
- **Invariant:** A condition that must remain true across all valid states and concurrent operations.
- **Optimistic concurrency:** Updating a record only if its version or expected state still matches.
- **Row-level lock:** A database lock that protects selected rows from conflicting updates until transaction completion.
- **Idempotency key:** A stable identifier that makes retries of one logical operation return the same outcome.
- **Transactional outbox:** A database table written in the same transaction as business state, allowing events to be published reliably after commit.
- **Backpressure:** Limiting incoming work when downstream components cannot keep up.

## Further Reading

- Uber, *H3: Uber's Hexagonal Hierarchical Spatial Index*: https://www.uber.com/us/en/blog/h3/
- H3, *Introduction and API overview*: https://h3geo.org/docs/
- H3, *Hierarchical containment*: https://h3geo.org/docs/library/containment/
- Uber, *Marketplace Matching*: https://www.uber.com/in/en/marketplace/matching/
- PostGIS, *ST_DWithin*: https://postgis.net/docs/ST_DWithin.html
- Redis, *GEOSEARCH*: https://redis.io/docs/latest/commands/geosearch/
- PostgreSQL, *Explicit Locking*: https://www.postgresql.org/docs/current/explicit-locking.html
- Google Maps Platform, *Compute Route Matrix overview*: https://developers.google.com/maps/documentation/routes/compute-route-matrix-over

## Topic-Specific Visual

![Design Ride Booking and Location-Aware Dispatch: Dispatch from nearby-cell lookup to atomic assignment and tracking.](../assets/svg/02-design-ride-booking-and-location-aware-dispatch.svg)

**Figure 21.2:** Start with the rider request and geographic cell lookup. Follow candidate drivers through freshness and eligibility checks, then separate location updates from atomic assignment. Nearby discovery does not reserve a driver: ride and driver ownership must be committed together.

## Status

Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection, repository checks and preview integration remain outstanding. Unpublished.
