---
lesson_id: SYSTEM-DESIGN-CH17-L02
title: "Authentication, Authorization, Sessions and Tokens"
chapter_id: SYSTEM-DESIGN-CH17
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 2
tags: "system-design,security,identity,authorization"
---

# Authentication, Authorization, Sessions and Tokens

## Lesson Summary
Authentication establishes which user or workload makes a request. Authorization decides whether that identity may perform a particular action on a particular resource. Sessions and tokens carry or reference authentication state, but do not grant universal access.

## Prerequisites
Understand HTTP, APIs, users, tenants and trust boundaries. A principal is the identity under which an operation is evaluated.

## Learning Objectives
- Distinguish identity proofing, authentication and authorization.
- Explain authentication factors and session lifecycle.
- Compare opaque tokens and signed JWTs.
- Design RBAC, ABAC and object-ownership checks.
- Identify token theft, fixation, replay and IDOR risks.

## Concept Coverage and Teaching Notes

### Identity and authentication factors
Authentication verifies a claimant's control of one or more authenticators. Factor categories include something known (password), something possessed (security key or authenticator device) and something inherent (biometric characteristic). Two passwords are not two independent factor categories. Multi-factor authentication combines distinct categories.

Match assurance to risk. Reading public help may need no login; changing recovery details or exporting sensitive documents may justify step-up authentication. A successful login proves the claimant passed configured checks; it does not prove ownership of every resource identifier submitted.

Federated identity lets an identity provider authenticate a user and issue an assertion to an application. The application must validate issuer, audience, signature, expiry and protocol state, then map the subject to local permissions.

### Session lifecycle and cookies
HTTP requests are independent unless state is carried between them. A session associates later requests with an authenticated interaction. Commonly, the browser stores a random session identifier in a cookie and the server maps it to a user and expiry.

A secure lifecycle includes creation after authentication, rotation after login or privilege changes, idle and absolute expiry, logout invalidation, revocation after compromise and safe recovery. Regenerate identifiers after login to reduce session fixation. Protect cookies with Secure, HttpOnly and an appropriate SameSite policy, and use HTTPS. These attributes reduce exposure but do not replace authorization or CSRF controls.

The server must invalidate a session at logout or expiry. Deleting only the browser cookie leaves a stolen copy usable if the server still accepts it. High-risk actions may require reauthentication.

### Opaque tokens and JWTs
An opaque token is a random reference whose meaning is stored server-side. It supports central revocation but may require a lookup. A JSON Web Token (JWT) contains claims protected by a signature or MAC. A verifier checks the algorithm policy, signature, issuer, audience and expiry.

A JWT is normally signed, not encrypted; its payload may be readable. Never put passwords or secrets inside it. Short expiry limits exposure but does not provide immediate revocation. Revocation lists, key rotation or token-version checks may be needed. Never accept arbitrary algorithms or skip issuer/audience checks.

Choose opaque tokens when central revocation and simple policy dominate. JWTs can help when multiple services need verifiable claims without a central lookup, but add key distribution, claim design, clock-skew and revocation complexity. Token format is not a security strategy.

### Authorization: RBAC, ABAC and ownership
Authorization evaluates whether a principal may perform an action on a resource. Role-based access control (RBAC) maps users to roles and roles to permissions. Attribute-based access control (ABAC) evaluates attributes such as tenant, resource classification, time or device posture. Ownership checks verify a resource-specific relationship, such as document ownership or a collaboration grant.

A role such as member is often too broad for object access. The server should evaluate the action, principal, resource tenant and ownership/collaboration policy. Enforce policy at the service or data-access boundary, not only in the interface. Deny by default and check downloads, previews, exports, background jobs and administrative endpoints.

Avoid the confused deputy: a privileged service must not use broad storage credentials just because a caller supplied an object key. First establish that the caller is authorised for that object.

## Worked Example
**Scenario:** Authorize a document only for its owner or an approved collaborator.

For GET document 742, validate the session, resolve the principal, load document metadata using a tenant-safe query, and evaluate policy. Access is allowed only if the principal owns the document or has an active grant for the requested permission. Do not trust a tenant ID or user ID in the request body as proof of membership.

| Principal | Relationship | Read | Edit | Share |
|---|---|---:|---:|---:|
| Owner | Owner | Yes | Yes | Yes |
| Collaborator A | Read grant | Yes | No | No |
| Collaborator B | Edit grant | Yes | Yes | No |
| Other tenant member | No grant | No | No | No |
| Anonymous visitor | No identity | No* | No | No |

*An anonymous visitor may read only when a separate active public-share capability permits it.*

Decision sequence: validate session/token; identify principal; load resource under tenant-safe constraints; evaluate action-specific policy; perform operation; record security-relevant outcome.

## Practical Activity
Build an authorization matrix for tenant roles and API clients. Include read, edit, delete, invite, share, export and admin actions. Define ownership and collaborator grants, then write positive and negative tests for cross-tenant access, revoked grants, expired sessions and role changes.

## Common Mistakes and Misconceptions
- **Treat a valid token as resource permission:** identity is an input to policy, not a substitute.
- **Check only in the UI:** clients are under user control; enforce permissions server-side.
- **Use long-lived bearer tokens without revocation:** stolen credentials remain useful.
- **Assume JWT payload is secret:** signatures protect integrity, not confidentiality.
- **Forget background jobs:** workers need trusted actor context and appropriate permission checks.

## Knowledge Check With Answer Guidance
1. **What does authentication prove?** That the claimant satisfied configured authenticator checks; it does not prove ownership of a requested object.
2. **Why is object-level authorization necessary?** Attackers can change identifiers while signed in; each object operation needs a relationship/policy check.
3. **When prefer an opaque token?** When immediate central revocation and server-controlled state matter.
4. **Why rotate a session ID after login?** To prevent an attacker-chosen pre-authentication identifier becoming the authenticated session.

## Assessment and Expected Learning Outcome
Submit the authorization matrix, a request decision sequence and test cases. A successful design separates AuthN from AuthZ, handles expiry/revocation, validates token claims and blocks cross-tenant object access.

## Glossary
- **Authentication:** Verification of a claimed identity.
- **Authorization:** Decision that a principal may perform an action on a resource.
- **Session:** Server-managed state associated with requests.
- **Opaque token:** Random reference whose state is held by the issuer.
- **JWT:** Signed or MAC-protected claims format; not inherently encrypted.
- **RBAC:** Authorization based on assigned roles.
- **ABAC:** Authorization based on subject, resource, action and environmental attributes.
- **Bearer token:** Credential usable by whoever possesses it.

## Further Reading
- OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- OWASP Authorization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- OWASP Session Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- NIST SP 800-63B-4: https://pages.nist.gov/800-63-4/sp800-63b.html

## Topic-Specific Visual
![Authentication, Authorization, Sessions and Tokens: Identity verification is separated from resource authorization.](../assets/svg/02-authentication-authorization-sessions-and-tokens.svg)

**Figure 17.2:** Trace identity verification separately from the resource authorization decision. A session or token is an input to policy, not a replacement for it.

## Status
Manuscript drafted; technical review, link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
