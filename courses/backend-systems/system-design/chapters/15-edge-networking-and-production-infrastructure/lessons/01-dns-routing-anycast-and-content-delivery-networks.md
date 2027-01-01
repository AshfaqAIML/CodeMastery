---
lesson_id: SYSTEM-DESIGN-CH15-L01
title: "DNS Routing, Anycast and Content Delivery Networks"
chapter_id: SYSTEM-DESIGN-CH15
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 55
order: 1
tags: "system-design,dns,anycast,cdn,caching,edge-networking"
---

# DNS Routing, Anycast and Content Delivery Networks

## Lesson Summary

This lesson explains how a client finds a service, how a globally distributed network chooses an edge location, and how a content delivery network (CDN) decides whether to serve a cached response or contact the origin. You will trace the path from a hostname lookup to an edge point of presence and then to the origin, calculate the effect of a cache-hit ratio on origin load, and design separate policies for public versioned assets and private account data.

The central design decision is not simply whether to use a CDN. It is deciding which requests may be shared, how routing behaves when an endpoint is unhealthy, how quickly changes propagate, and which protections keep cached content correct and private.

## Why This Lesson Matters

A web request often depends on several independent systems before it reaches application code. DNS may return a regional service address. Internet routing carries packets toward a network location. A CDN may answer from an edge cache. If the edge misses, it contacts an origin service or an origin shield.

Each layer solves a different problem:

- DNS maps names to records and may apply traffic-steering policy.
- Anycast allows the same network address to be announced from multiple locations.
- A CDN serves eligible content from distributed edge caches.
- Cache keys and HTTP caching rules determine which responses can be reused safely.
- An origin shield can reduce repeated cache misses reaching the application or storage origin.

Confusing these responsibilities causes poor failover, unnecessary origin traffic or data leakage. For example, a cache key that ignores the user identity can return one customer's account response to another customer. A DNS health check that only tests whether a server responds may continue directing users to an application that cannot safely serve requests.

## Prerequisites

You should be comfortable with the basic request lifecycle, hostnames, IP addresses, HTTP requests and responses, and the cache key/TTL concepts introduced earlier in the course. A **resolver** is a DNS component that obtains records for a client. An **authoritative name server** serves the records for a DNS zone. A **point of presence (POP)** is a network location where an edge provider accepts or serves traffic. The **origin** is the service or storage location from which a CDN obtains content when it cannot safely serve a cached copy.

## Learning Objectives

By the end of this lesson, you should be able to:

- trace a DNS lookup through a recursive resolver to an authoritative answer;
- explain how TTL and cached DNS answers affect migrations and failover;
- compare DNS-based traffic steering with Anycast routing;
- trace a CDN hit and miss from browser to edge, shield and origin;
- design cache keys and response policies for public and identity-specific content;
- estimate how a cache-hit ratio changes origin request volume;
- identify failure modes involving stale DNS, unhealthy POPs, cache poisoning, origin overload and private-response leakage.

## DNS Resolution and Routing Policy

### A DNS answer is a cached record, not a live location query

When an application requests a hostname, the operating system or local DNS forwarder may first check its cache. If no usable answer exists, a recursive resolver obtains the answer. It may consult root, top-level-domain and authoritative name servers, then cache the result according to the record's time to live (TTL).

A record's TTL is the period for which a compliant cache may reuse that answer. Common record types include:

- A: maps a name to an IPv4 address.
- AAAA: maps a name to an IPv6 address.
- CNAME: aliases one name to another name.
- TXT: carries text data used for verification and other DNS purposes.

The TTL is not a universal timer that instantly moves every client when a value changes. A resolver may hold an answer until the cached TTL expires; clients and applications may also maintain their own connection pools or DNS caches. Negative answers can also be cached for a period defined by DNS behavior and zone configuration.

### Traffic steering is a policy applied to DNS answers

A DNS provider may choose among several endpoints using a policy such as:

| Policy | Decision input | Useful when | Important limitation |
|---|---|---|---|
| Simple/weighted | Static records or configured weights | Gradual rollout or traffic split | Resolver caching means observed distribution may differ from configured percentages. |
| Geographic | Resolver or estimated client location | Broad regional placement | Resolver location can differ from user location, especially with VPNs and mobile networks. |
| Latency-oriented | Provider measurements or routing data | Choosing a responsive region | Measurements are approximations; a region can become overloaded after the decision. |
| Health-aware failover | Health checks and priority | Avoiding a known-unhealthy endpoint | DNS cannot instantly replace answers already cached or move existing connections. |

A health check must test the capability required for the traffic being routed. A TCP port opening does not prove that the application can read its database, validate identity or serve a correct response. Health checks also need hysteresis or other protection against rapid flapping, where an endpoint repeatedly moves between healthy and unhealthy.

### A safe DNS migration

Suppose a retailer moves its public image origin from one provider to another.

1. Provision the new origin and verify that it serves the exact content and headers expected.
2. Test TLS certificates, origin access restrictions and cache behavior.
3. Reduce the DNS TTL in advance, allowing previously cached longer TTLs to age out.
4. Change the record or traffic policy.
5. Monitor both origins for residual traffic, error rate, latency and unexpected cache misses.
6. Keep the old origin available until the observed traffic and rollback window justify retiring it.

Changing a DNS record does not drain existing HTTP connections. It also does not guarantee that every resolver has discarded an older answer. DNS is a steering and naming system, not a complete application failover protocol.

## Anycast and Proximity

Anycast allows the same IP prefix to be announced from multiple network locations. Internet routing, commonly through the Border Gateway Protocol (BGP), selects a route according to routing policy and topology. A client sends traffic to the shared address; the network routes the packets toward one of the locations announcing it.

Anycast is common in global DNS and edge networks because the same service address can be reached through multiple POPs. If one location stops announcing a route and the network converges on another, new traffic may reach a different location without the client needing a new DNS answer.

However, “nearest” means best according to routing policy, not necessarily the shortest geographical distance or the lowest measured application latency. A route can be reachable while the application behind it is unhealthy. Route convergence takes time, and existing stateful connections may not survive a path change. Stateful applications therefore need an explicit strategy for session state, reconnects and request retries.

DNS steering and Anycast can coexist. DNS can choose a service name or region, while Anycast directs packets to an edge POP within the provider's network.

## CDN Request Paths and Cache Correctness

### Cache hit and cache miss

A simplified public asset request follows this path:

    Browser
      |
      | 1. Resolve assets.example.com
      v
    DNS answer / Anycast address
      |
      | 2. Connect to an edge POP
      v
    CDN edge cache
      |
      +-- HIT: return eligible cached response
      |
      +-- MISS: request the object from origin or origin shield
                       |
                       v
                   Origin storage
                       |
                       v
                 Cacheable response

An edge cache can reduce repeated origin work and improve latency for content that is reusable across requests. It does not make every request cacheable. Dynamic, personalized or write-oriented endpoints may continue to reach the origin.

### The cache key defines who may share a response

A cache key identifies requests that are considered equivalent for reuse. A key may include the URL path, selected query parameters and selected request headers. Cookies and authorization identity can also affect whether a response is safe to share.

The rule is:

> If two requests can receive different correct responses, they must not collide in a shared cache entry.

For public versioned assets, a URL such as **/assets/catalog-v7.webp** can use a long lifetime because a changed image receives a new URL. A typical policy might be:

~~~http
Cache-Control: public, max-age=31536000, immutable
~~~

This policy is appropriate only when the asset is genuinely immutable at that URL. Changing the file contents while keeping the same versioned URL would allow stale content to persist.

For private account data, use a deliberately private or non-storage policy. For example, a response may use:

~~~http
Cache-Control: private, no-store
~~~

This is a conservative policy for sensitive data. Other authenticated responses can sometimes be privately cached under carefully designed rules, but shared edge caching must not be assumed safe. Verify the exact behavior of the CDN, origin headers, cookies, authorization handling and custom cache-key rules. Do not assume that an Authorization header by itself protects every provider-specific cache configuration.

The Vary response header and provider-specific cache-key configuration can partition representations by request headers. Including too many dimensions reduces the hit ratio and increases cache cardinality; omitting a meaningful dimension risks serving the wrong representation. A cache-key review is therefore both a performance and a security review.

### Origin shield and request collapsing

An **origin shield** is an additional shared cache layer between edge POPs and the origin. When many edge locations miss for the same object, the shield may reduce the number of origin fetches. Request collapsing or coalescing can combine simultaneous misses for the same cache key so that a burst does not create one origin fetch per client.

A shield adds another network hop and can become a concentration point. Measure whether it reduces origin pressure enough to justify its latency and cost. Confirm that it preserves the same privacy and cache-key rules as the edge.

Cache invalidation also matters. Purge mechanisms can remove stale objects, but purging a very large keyspace can create a wave of misses. Versioned asset URLs, staged TTLs, prewarming, request collapsing and controlled refresh windows can reduce that risk.

## Worked Example — Global Product Images and Private Account APIs

Assume the following workload:

- 8,000,000 public product-image requests per day;
- 400,000 authenticated account API requests per day;
- the product-image CDN hit ratio is expected to be 90%;
- account responses differ by authenticated user.

The average image request rate is:

    8,000,000 / 86,400 ≈ 92.6 requests/second

At a 90% cache-hit ratio:

    Edge hits = 8,000,000 × 0.90 = 7,200,000/day
    Origin misses = 8,000,000 × 0.10 = 800,000/day
    Average origin image load ≈ 9.3 requests/second

If image traffic reaches a ten-times burst and the hit ratio remains 90%, the average burst-rate estimate for misses is approximately 93 requests/second. This is a planning estimate, not a capacity guarantee; the hit ratio may fall during cold starts, asset releases or cache purges.

The 400,000 account API requests should not be included in the public-image cache-hit calculation. They have user-specific authorization and data. The design keeps those routes outside shared public caching, applies account authorization at the origin, and verifies that error responses and redirects do not accidentally become shared cache objects.

### Failure analysis

| Failure | User impact | Design response |
|---|---|---|
| Stale DNS answer | Some clients still reach the old origin. | Keep old origin safe during migration; observe residual traffic. |
| CDN cache key omits a meaningful header/cookie | Wrong representation may be served. | Review key dimensions and test with different identities and variants. |
| Cache purge creates an origin burst | Origin latency and errors rise. | Stagger refresh, prewarm hot objects and collapse concurrent misses. |
| POP is reachable but application is unhealthy | Requests fail despite network reachability. | Combine edge and application health signals; use graceful origin fallback where safe. |
| Private response enters shared cache | Cross-user disclosure. | Set explicit privacy policy and run multi-identity cache tests. |

## Practical Activity — Design a Public/Private Edge Policy

Create an edge diagram containing a browser, recursive resolver, DNS policy, Anycast address or regional target, edge POP, origin shield and origin. Use two paths: a versioned public image and an authenticated account API.

For each request class, record:

| Field | Public image | Account API |
|---|---|---|
| Audience | Shared | Authenticated individual |
| Cache policy | Public, long-lived if versioned | Private/no-store by default |
| Cache key | Versioned path and required variants | No shared cache key |
| Origin access | Restricted to CDN or trusted edge | Authenticated API path |
| Invalidation | New versioned URL or controlled purge | Application state and policy |
| Main risk | Stale asset or miss burst | Cross-user response disclosure |

**Acceptance criteria:** The diagram distinguishes DNS resolution from packet routing; the policy prevents account data from entering a shared cache; the capacity calculation shows how hit ratio affects origin load; and the failure analysis covers stale DNS and a cache-miss burst.

## Common Mistakes and Misconceptions

### Assuming geographic DNS selects the physically closest data centre

DNS policies may use resolver location or an approximate client location. The chosen endpoint is not guaranteed to be geographically closest or fastest. Measure real-user latency and errors.

### Treating DNS TTL as an exact failover deadline

Resolvers and clients cache answers, and existing connections continue independently of a new DNS lookup. Keep migration and failover procedures safe during the transition period.

### Treating Anycast as application-level health checking

Routing reachability is not the same as application readiness. Combine network routing with application health and safe reconnect behavior.

### Caching every GET response publicly

GET describes request semantics; it does not prove that the representation is safe to share. Account, tenant and permission-specific data require privacy-aware cache rules.

### Assuming a CDN eliminates origin capacity planning

Misses, dynamic requests, revalidation, purges and cache-key fragmentation still create origin traffic. Model the miss path, not just the hit ratio.

## Knowledge Check With Answer Guidance

**Why does reducing DNS TTL before a migration not guarantee that all clients move immediately?**

Answer guidance: Existing resolver answers may have been cached under a longer prior TTL; clients and applications may have additional caches or open connections. The new TTL influences subsequent caching behavior, but does not retroactively erase old answers.

**What is the difference between DNS steering and Anycast?**

Answer guidance: DNS steering selects records or endpoints during name resolution. Anycast announces the same IP prefix from multiple network locations and lets internet routing select a path to one location. They can be combined.

**A public CDN cache reports 95% hit ratio. Does that prove an authenticated account response is safe to cache?**

Answer guidance: No. Hit ratio is a performance measure, not a privacy guarantee. Cache keys and response policy must ensure that different users or tenants cannot share a response incorrectly.

**What is the purpose of an origin shield?**

Answer guidance: It provides a shared cache layer that can reduce duplicate edge misses reaching the origin. It adds a hop and must be evaluated for latency, capacity, failure concentration and privacy behavior.

**What is the first response when an asset release causes origin load to spike?**

Answer guidance: Inspect cache hit ratio, key fragmentation, purge timing and request-collapsing behavior. Consider staged invalidation, prewarming or versioned assets. Do not simply increase origin capacity without understanding why edge reuse fell.

## Assessment and Expected Learning Outcome

Submit an edge architecture diagram, cache policy table, traffic calculation and failure analysis. A successful submission must distinguish name resolution from routing, public reusable content from identity-specific responses, and edge cache behavior from origin behavior.

Suggested scoring: request-path correctness 25%; cache privacy and key design 25%; capacity reasoning 20%; DNS/Anycast trade-offs 15%; failure handling and clarity 15%.

## Glossary

- **Authoritative name server:** DNS server that serves records for a zone.
- **CDN:** Content Delivery Network; a distributed edge network that serves eligible content near users.
- **Cache key:** Request attributes that determine whether a stored response can be reused.
- **Origin:** Source service or storage from which an edge obtains content.
- **Origin shield:** Shared cache layer that can reduce repeated edge misses reaching origin.
- **POP:** Point of presence; a network location accepting or serving edge traffic.
- **Recursive resolver:** DNS component that obtains answers on behalf of a client.
- **TTL:** Time to live; the permitted caching lifetime of a DNS record or cached object.
- **Anycast:** Network addressing in which the same IP prefix is announced from multiple locations.
- **Cache stampede:** A burst of simultaneous misses or expirations that overloads the origin.

## Further Reading and References

- RFC 1034, *Domain Names — Concepts and Facilities*: https://www.rfc-editor.org/rfc/rfc1034
- RFC 1035, *Domain Names — Implementation and Specification*: https://www.rfc-editor.org/rfc/rfc1035
- RFC 9111, *HTTP Caching*: https://www.rfc-editor.org/rfc/rfc9111
- Cloudflare, *Time to Live (TTL)*: https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/
- Cloudflare, *Content Delivery Network Reference Architecture*: https://developers.cloudflare.com/reference-architecture/architectures/cdn/
- AWS CloudFront, *Understanding the Cache Key*: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html

Verify provider-specific cache-key and authorization behavior against the configured product and plan. A general CDN concept does not guarantee an identical implementation across providers.

## Topic-Specific Visual

![DNS Routing, Anycast and Content Delivery Networks: user region, DNS or Anycast, nearest edge POP, origin shield and origin service.](../assets/svg/01-dns-routing-anycast-and-content-delivery-networks.svg)

**Figure 15.1:** The diagram follows the request from the user region to the routing layer, the edge POP and—when required—the origin shield and origin service.

Read it from left to right. DNS or Anycast chooses how the client reaches the edge network. The edge POP attempts to serve a valid cache entry. A miss may pass through the origin shield before reaching the origin service. The figure represents a high-level path; DNS policy, Anycast routing and CDN cache behavior are separate mechanisms, not one combined decision.

## Status

- Manuscript: revised learner-facing lesson with a worked calculation, policy table, failure analysis, knowledge-check answer guidance and specific visual walkthrough.
- Review: subject-matter and technical review still required.
- Publication: unpublished; website integration and live verification not performed.
