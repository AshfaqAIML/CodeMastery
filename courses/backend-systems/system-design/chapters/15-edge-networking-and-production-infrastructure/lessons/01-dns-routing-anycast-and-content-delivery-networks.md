---
lesson_id: SYSTEM-DESIGN-CH15-L01
title: "DNS Routing, Anycast and Content Delivery Networks"
chapter_id: SYSTEM-DESIGN-CH15
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,backend,networking,infrastructure"
---

# DNS Routing, Anycast and Content Delivery Networks

## Lesson Summary

DNS Routing, Anycast and Content Delivery Networks — a complete lesson on the chapter's specified concepts, worked scenario and design task.

## Prerequisites

Review the preceding System Design chapters and the concepts named in this lesson's outline. Specialist terms are explained before use.

## Learning Objectives

By the end, learners can explain the listed concepts, trace the relevant request/data/control path, apply the technique to the worked scenario, identify trade-offs and diagnose a failure mode.

## Concept Coverage and Teaching Notes

DNS maps hostnames to address and service records. A recursive resolver obtains answers from authoritative DNS and may cache them. The record TTL controls how long a compliant cache may reuse an answer. A DNS provider may steer answers using geography, resolver location, health, weights or measured latency. This is policy, not a guarantee of physical proximity: the resolver may be far from the user, and VPNs/mobile networks complicate location. Cached answers persist after changes. Lowering TTL before migration does not flush answers already cached with a longer TTL.

Example: a retailer moves its origin from region A to B. Some resolvers may continue returning A until their cached answer expires. Health-aware DNS can stop returning an unhealthy region to new lookups, but existing connections and cached answers may persist. Keep both origins safe during transition and monitor residual traffic. DNS alone is not a complete failover protocol.

With Anycast, multiple network locations announce the same IP prefix. Internet routing directs packets toward one announcement according to routing policy and topology. Nearest means best according to routing, not necessarily shortest geographic distance or lowest application latency. Routes change; a POP may be reachable while its application is unhealthy; Anycast does not make stateful sessions portable. It is useful for stateless edge services, DNS and DDoS absorption. DNS steering and Anycast can coexist: DNS selects a service address or region, while Anycast routes packets to an edge site.

A CDN operates distributed edge locations. The origin is the source service or storage; an edge is a nearby cache that may answer eligible requests. A hit returns a stored response. A miss fetches from origin, may store it, then returns it. The path is browser → DNS → edge POP → cache decision → origin on miss. CDNs reduce repeated origin work and often latency, but dynamic and personalized requests may still reach origin. Origin availability, edge-to-origin TLS, purge mechanisms and origin access restrictions remain important.

A cache key identifies which requests may safely share a response. It commonly includes URL path and selected query parameters, and may include headers or cookies. Every dimension included can reduce hit ratio; every meaningful dimension omitted can leak or mix responses. Versioned public assets such as /assets/item.v7.webp support long-lived caching because changed files get new URLs. Private account data should use explicit private/no-store policy unless identity partitioning is rigorously justified. Verify actual provider behaviour; do not assume an Authorization header automatically prevents caching.

An origin shield is a shared cache between edge POPs and origin. It can collapse repeated misses and protect origin concurrency, but adds a hop and may become a concentration point. Measure hit ratio, latency and regional effects. A cache stampede occurs when many requests miss or expire together. Request coalescing, staggered expiry, stale-while-revalidate, prewarming and origin rate limits can help, subject to freshness and privacy rules.

## Worked Example

 assume 8 million image requests/day and 400,000 authenticated account API requests. Images are identical for all users; account responses vary by identity. Put versioned images behind a CDN with long TTL; keep account endpoints uncached at shared edges; prevent origin bypass; add a shield if regional misses overload origin; monitor hit ratio, origin errors, stale responses and cache-key cardinality. If 90% of image requests hit cache, 7.2 million are served at edge and 800,000 reach origin, ignoring revalidation. This is an illustration, not a guaranteed hit rate.

## Practical Activity

 draw browser, resolver, DNS policy, edge POP, optional shield and origin. Add a policy table for path, audience, key dimensions, TTL, invalidation and privacy. Explain rollout of a new asset version and detection of accidental public caching.

## Common Mistakes and Misconceptions

 geo-DNS always picks nearest (measure real-user latency); cache private content publicly (test with multiple identities); TTL is a hard cutover timer (cached answers persist); every CDN request is a hit (dynamic paths consume origin capacity).

## Knowledge Check With Answer Guidance

 CDN reduces origin load by serving eligible reusable responses; cacheability depends on response directives, method, status, cookies, authorization, query parameters, headers and key design; Anycast follows routing policy rather than map distance; DNS failover is not instantaneous because resolvers cache and clients keep connections.

## Assessment and Expected Learning Outcome

 submit edge diagram and cache-policy table. Distinguish name resolution, packet routing and HTTP caching; protect identity-specific data; explain hit/miss and identify DNS or origin failure. Score correctness 40%, privacy 30%, failure handling 20%, clarity 10%.

## Glossary

 authoritative DNS is source of zone records; recursive resolver obtains answers for a client; TTL is permitted reuse period; Anycast is one prefix announced at multiple locations; POP is point of presence; origin is source service/storage; cache key identifies reusable response; origin shield is shared cache; cache stampede is a burst of origin fetches.

## Further Reading

 [Cloudflare CDN architecture](https://developers.cloudflare.com/reference-architecture/architectures/cdn/), [RFC 1034](https://www.rfc-editor.org/rfc/rfc1034), [RFC 1035](https://www.rfc-editor.org/rfc/rfc1035), [RFC 9111 HTTP Caching](https://www.rfc-editor.org/rfc/rfc9111), [CloudFront cache keys](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html).

## Topic-Specific Visual

![DNS Routing, Anycast and Content Delivery Networks.](../assets/svg/01-dns-routing-anycast-and-content-delivery-networks.svg)

**Figure 15.1:** Dedicated chapter diagram. Use it alongside the request-flow explanation above.

## Status

- Specification: in-progress.
- Learner-facing manuscript: drafted; awaiting subject-matter and technical review.
- Publication: false.
- Website integration and live verification: not performed.
