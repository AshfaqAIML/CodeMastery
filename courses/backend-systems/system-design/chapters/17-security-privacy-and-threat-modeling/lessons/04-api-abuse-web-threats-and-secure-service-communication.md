---
lesson_id: SYSTEM-DESIGN-CH17-L04
title: "API Abuse, Web Threats and Secure Service Communication"
chapter_id: SYSTEM-DESIGN-CH17
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 4
tags: "system-design,security,api,web-security"
---

# API Abuse, Web Threats and Secure Service Communication

## Lesson Summary
Public APIs accept attacker-controlled input and often act with privileged access to data and internal services. This lesson explains injection, IDOR, XSS, CSRF, SSRF, service identity and abuse limits, then applies layered controls to a document-preview endpoint.

## Prerequisites
Understand HTTP, API contracts, identity and authorization, private networks, queues and object storage. An API is a security boundary, not merely a route that accepts JSON.

## Learning Objectives
- Explain how untrusted input becomes dangerous in interpreters.
- Distinguish IDOR, XSS and CSRF.
- Identify SSRF paths and restrict outbound requests.
- Design workload identity and least-privilege service communication.
- Combine rate limits, quotas, validation and monitoring against abuse.

## Concept Coverage and Teaching Notes

### Injection and untrusted input
Injection occurs when untrusted data changes the meaning of a command interpreted by another component. SQL injection occurs when user-controlled text becomes SQL syntax. Similar problems occur with shell commands, templates, LDAP, XPath and document parsers. Keep command structure separate from values: use parameterized SQL, safe APIs and allow-lists for structural choices that cannot be parameterized. Validate type, size, format and business constraints server-side, but do not rely on validation instead of parameterization or contextual output encoding.

A document search endpoint should bind the search phrase as a value, not concatenate it into SQL. The database account should have only required privileges. Even parameterized queries cannot compensate for an application account with unnecessary administrator privileges.

### IDOR, XSS and CSRF
Insecure direct object reference (IDOR) is an authorization failure in which a caller changes an object identifier and accesses an object they are not permitted to use. Random IDs make guessing harder but do not replace authorization. Check the principal's relationship to the object for every operation.

Cross-site scripting (XSS) occurs when attacker-controlled content executes as script in another user's browser. Use context-aware output encoding, safe templating, sanitization only where rich HTML is intentionally allowed, and a restrictive Content Security Policy as defence in depth. Avoid unsafe DOM sinks.

Cross-site request forgery (CSRF) tricks a browser with an authenticated session into sending an unwanted request. It is relevant when browsers automatically attach credentials such as cookies. Use anti-CSRF tokens or framework protections, SameSite cookies, origin checks where appropriate and reauthentication for sensitive actions. CORS is not a general CSRF defence. APIs using explicit bearer tokens not automatically attached by browsers have a different CSRF profile, but token theft and XSS remain concerns.

### SSRF and outbound restrictions
Server-side request forgery (SSRF) occurs when an attacker influences a server to make a request to a destination the attacker cannot reach directly. A preview service that fetches arbitrary URLs may reach cloud metadata endpoints, private admin services, internal databases or loopback interfaces. Blocking a few textual IP patterns is insufficient: DNS resolution, redirects, IPv6 and DNS rebinding can bypass simplistic filters.

Prefer not to fetch arbitrary URLs. If fetching is required, allow-list destinations and schemes, resolve and validate addresses, block private/link-local/loopback/reserved ranges, re-check redirects and DNS changes, enforce egress firewall policy, use an isolated fetcher and apply strict time, size and content-type limits. Do not pass ambient cloud credentials to a fetch worker.

### Service identity and abuse limits
A service should authenticate the workload calling it and authorise that workload for the requested operation. Use platform workload identity, short-lived credentials or mutual TLS where appropriate; avoid shared static secrets across services. Apply least privilege to database, storage and queue permissions. Separate service identity from end-user identity: a worker trusted to parse files is not automatically allowed to change tenant membership.

Abuse controls include per-account and per-tenant quotas, rate limits, concurrency caps, upload-size limits, pagination bounds, timeouts, circuit breakers, bot detection and anomaly alerts. Apply limits at multiple layers because one edge rule can be bypassed through another route. Rate limiting should consider identity and cost, not only source IP; NAT can put many legitimate users behind one address.

## Worked Example
**Scenario:** A document-preview endpoint accepts a URL, fetches it and returns extracted data.

Unsafe design: any authenticated user submits a URL; the API worker fetches it with broad network access and cloud credentials; redirects are followed; the response is parsed and returned. An attacker may target internal services, metadata endpoints, oversized responses or malicious parsers.

Safer design:
1. Prefer a document identifier referencing an uploaded object rather than a caller-provided URL.
2. Authorize the user for that document and tenant before scheduling work.
3. Send a narrowly scoped job containing object ID and tenant context, not arbitrary network authority.
4. Run parsing in an isolated worker with no unnecessary outbound access, minimal filesystem permissions and CPU, memory and time limits.
5. If external import is essential, use a separate fetch service with strict destination allow-lists, DNS/IP checks, redirect restrictions and egress firewall controls.
6. Store extracted output as untrusted content and encode it safely when rendered.
7. Record actor, object, decision, result and correlation ID without logging secrets or document contents.
8. Enforce per-tenant quotas and alert on unusual failures, volume or destination patterns.

A WAF in front of the same unrestricted fetcher does not close the network trust boundary. A WAF may block known request patterns but cannot guarantee every dangerous destination or parser behaviour is recognised.

## Practical Activity
Create a security checklist for a file-sharing API. Cover upload, download, share-link creation/revocation, preview, search, export and admin actions. For each route list input validation, authentication, object authorization, output handling, CSRF relevance, rate/size limits, service identity, audit evidence and negative tests. Add SSRF and cross-tenant IDOR scenarios.

## Common Mistakes and Misconceptions
- **Rely on a WAF alone:** edge filtering does not replace safe query construction, authorization or egress controls.
- **Allow arbitrary server-side fetch:** user URLs can turn the service into a network proxy.
- **Treat random identifiers as authorization:** identifiers can leak; still check policy.
- **Use CORS as access control:** CORS controls browser cross-origin response access, not server authorization.
- **Trust internal service calls:** authenticate workloads and validate end-user context where required.
- **Apply only IP-based limits:** combine identity, tenant, resource and cost limits.

## Knowledge Check With Answer Guidance
1. **What causes IDOR?** Missing object-level authorization: the server accepts an identifier without verifying the caller's relationship to that object.
2. **Why can SSRF reach private services?** The server has network reachability and may possess credentials unavailable to the attacker.
3. **Why is parameterized SQL safer?** Query structure remains separate from untrusted values.
4. **When is CSRF relevant?** When a browser automatically attaches ambient credentials, commonly cookies, to a state-changing request.

## Assessment and Expected Learning Outcome
Submit the route security checklist and threat analysis for the preview flow. A successful design removes unnecessary arbitrary fetch, enforces object-level authorization, separates service identities, uses safe interpreter APIs and defines layered abuse limits with testable controls.

## Glossary
- **Injection:** Untrusted data changes the meaning of an interpreted command.
- **IDOR:** Access to an object caused by missing object-level authorization.
- **XSS:** Attacker-controlled content executes in another user's browser context.
- **CSRF:** A browser is tricked into issuing an unwanted authenticated request.
- **SSRF:** A server is induced to make attacker-influenced network requests.
- **Egress:** Outbound network traffic from a workload.
- **Workload identity:** Verifiable identity assigned to a running service or job.

## Further Reading
- OWASP Injection Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html
- OWASP SQL Injection Prevention: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- OWASP XSS Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- OWASP CSRF Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
- OWASP SSRF Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
- OWASP Authorization: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html

## Topic-Specific Visual
![API Abuse, Web Threats and Secure Service Communication: Security topology from untrusted ingress through policy to protected data.](../assets/svg/04-api-abuse-web-threats-and-secure-service-communication.svg)

**Figure 17.4:** Trace the request from untrusted ingress through validation and identity checks to a restricted service boundary and protected data. Constrain outbound paths separately.

## Status
Manuscript drafted; technical review, link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
