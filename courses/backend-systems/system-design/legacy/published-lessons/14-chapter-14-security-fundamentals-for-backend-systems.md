---
lesson_id: SYSTEM-DESIGN-CH01-L14
title: "Chapter 14 — Security Fundamentals for Backend Systems"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 48
order: 14
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-14-security-fundamentals-for-backend-systems"
---

**Summary.** Because the failures are architectural, not cosmetic.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- security as a requirement: confidentiality, integrity, availability, plus authentication, authorization, auditability,
- trust boundaries and why "internal" does not mean "trusted",
- authentication factors, MFA, SSO, and the authN vs authZ distinction,
- how to store passwords correctly (slow, salted KDFs) and why fast hashes fail,
- session security: cookie flags, rotation, fixation, logout/revocation,
- tokens: opaque vs JWT, claims, signing, expiry, refresh rotation, revocation, theft,
- OAuth 2.0 / OIDC conceptually: delegation, authorization code + PKCE, scopes,
- authorization models: ownership, RBAC, ABAC; deny-by-default; least privilege,
- IDOR and why opaque IDs are not authorization,
- the API security checklist: validation, mass assignment, data exposure, errors, headers,
- injection, XSS, CSRF, SSRF — conceptually, and their architectural defenses,

---

# Chapter 14 — Security Fundamentals for Backend Systems

In Chapter 13, you learned where to draw service boundaries, who owns which data, and how services talk to each other. You ended with a question hanging over every boundary you drew:

Who is allowed to cross this boundary, with what identity, and what protects the data on the other side?

That is security. And notice where it lives: in the boundaries, the data ownership, the contracts, the edge, the caches, the queues, the logs. Security is not a scan you run at the end. It is a property of the architecture, the same way reliability was a property of the architecture in Chapter 11.

This chapter teaches security at the level a backend/system designer needs: how identity flows, how permissions are enforced, how secrets and data are protected, how abuse is contained, and how all of that shows up in your diagrams and decisions. It does not teach exploitation. You will learn what attacks are, conceptually, so you can design against them — not how to perform them.

One refrain for the whole chapter:

Never trust the client. Verify identity server-side. Authorize every object access. Protect data at rest, in transit, and in use. Assume breach, and design so one leak stays small.

## Why This Matters

Because the failures are architectural, not cosmetic.

A missing WHERE user_id = ? is an authorization bug that exposes every user's data. A 30-day JWT with no revocation turns one stolen token into a month-long breach. A log line containing an Authorization header turns your log vendor into an attack surface. A "private" backup bucket that is actually public defeats encryption-at-rest marketing. A fast password hash turns a leaked database into cracked passwords in hours, which then unlock other sites via credential stuffing.

None of these are exotic exploits. They are design decisions — about identity lifetime, about where authorization is enforced, about what crosses trust boundaries, about what you store and log. That is exactly the level this course operates at.

And the stakes compound: breaches destroy trust, trigger legal duties, and — per Chapter 11 — are availability incidents too. Security and reliability share tools (rate limits, blast radius, least privilege, drills) because they share a mindset: assume something will go wrong; make the damage small.

## Prerequisites

You should be comfortable with:

- HTTP, cookies, headers, TLS, status codes (Chapters 2, 4, 12),

- sessions and statelessness (Chapter 8),

- APIs, idempotency, mass assignment hints (Chapter 4),

- databases, password_hash columns, PII minimization (Chapter 5),

- caching dangers for authZ (Chapter 7),

- rate limiting, fail-open/closed, certs, blast radius (Chapters 11–12),

- service boundaries, gateway coarse vs service fine authZ, data ownership (Chapters 12–13).

This chapter connects those into a security architecture.

# Start With a Real-World Problem

ShareBox is a file-sharing startup. Users upload files, get a link, share it. Six engineers, moving fast. Let us walk one incident, link by link, and map each link to a section of this chapter.

Link 1 — Enumeration + missing ownership. Files have sequential IDs: /files/1001, /files/1002. The endpoint checks login but not ownership: any logged-in user can fetch any ID. An attacker writes a loop over IDs and downloads thousands of private files. (§8–9: object-level authorization; IDOR.)

Link 2 — Long-lived bearer token. The mobile app uses a JWT valid for 30 days, with no revocation list. A token stolen from one device works for a month, even after the user "logs out" (logout only clears the app's local copy). (§6: token lifetime and revocation.)

Link 3 — Secrets in logs. Debug logging records full request headers, including Authorization: Bearer …. Logs ship to a third-party vendor with broad access. The attacker who phished one engineer's log account now harvests live tokens. (§16: never log secrets; §15: least-privilege access.)

Link 4 — "Encrypted at rest," public backups. The database disk is encrypted. Nightly dumps go to an object-storage bucket that — through one misconfiguration — is public. Encryption at rest did not help: the dumps were plaintext files in a public bucket. (§14: encryption scope; §17: backup access control; Chapter 11's isolated backups.)

Link 5 — Fast password hashes. Passwords were stored as unsalted SHA-256. The leaked dump is cracked at billions of guesses/second. Reused passwords unlock users' email and banking via credential stuffing. (§4: slow salted KDFs; §20: stuffing defenses.)

Five links, one breach. Every link is a design choice, and every fix in this chapter is architectural: where authorization runs, how long credentials live, what crosses trust boundaries, what you store and log, who can reach backups.

ShareBox will return as the design exercise. By the end, you will be able to draw its security architecture and defend every line.

# Intuition

Think of a secure office building.

- Getting a badge at reception after showing ID = authentication: proving who you are.

- Each door checking your badge for that room = authorization: proving you may enter here, every time, at the door — not once at reception.

- The guard does not trust you shouting "I'm the CEO!" = never trust the client; identity is verified, not claimed.

- Visitor logs and cameras = audit: who went where, when; tamper-evident.

- The vault for sensitive files = encryption; the vault key is itself kept in a bigger vault = key management / envelope encryption.

- Need-to-know access, even for staff = least privilege; a cleaner's badge opens closets, not the server room.

- Staff corridors are not "trusted" just because they're inside = zero trust: internal doors still check badges.

- Shredding old records on schedule = retention and deletion.

- And when a badge is reported lost, reception deactivates it now = revocation — the thing ShareBox's 30-day JWT could not do.

Notice: none of this is "a scanner at the end." It is how the building is designed. Same for software.

# Core Concept

## 1. Security as a Requirement

### The classic triad, plus three

| Property | Meaning | Example violation |
| --- | --- | --- |
| Confidentiality | Only authorized parties read data | IDOR leaks private files |
| Integrity | Data/actions are not tampered with | Mass assignment sets is_admin=true |
| Availability | System usable when needed (Ch 11) | DDoS / abuse takes it down |
| Authentication (authN) | Verifying who | Forged identity |
| Authorization (authZ) | Verifying may they | Logged-in user reads others' data |
| Auditability | Proving what happened | No logs; breach undetectable |

### Threat modeling, in four questions (keep it simple)

- What are we building? (data flows, trust boundaries — draw them)

- What can go wrong? (per flow: spoofing, tampering, disclosure, DoS, elevation)

- What are we going to do about it? (a control per threat, placed in the architecture)

- Did we do a good job? (tests, drills, review — Ch 11's "prove it" habit)

You do not need a formal methodology. You need the habit of asking these per flow, at design time. That is the exercise at the end.

### Practical use

Write security NFRs next to performance NFRs (Ch 3): "authZ on every object access," "access tokens ≤ 15 min," "no secrets in logs," "backups isolated + encrypted," "audit all admin actions." Requirements drive design; "we'll do security later" is how ShareBox happened.

## 2. Trust Boundaries: Never Trust the Client

### Simple explanation

A trust boundary is a line where data/control crosses from less-trusted to more-trusted. Every crossing must be validated and authorized.

- [Browser/App]  ──boundary──▶ [Edge/Gateway] ──boundary──▶ [Service] ──boundary──▶ [DB]

- untrusted                  coarse checks                fine authZ            least-priv creds

### Rules

- Identity is derived server-side from a verified session/token — never from a client-supplied user_id, role, or is_admin (Ch 4 mass assignment).

- Validate everything crossing a boundary: schema, types, lengths, ranges, allowlists (§10–11).

- Internal ≠ trusted. A compromised service or a spoofed internal call must not get god-mode. Authenticate and authorize every hop (zero trust, §18) — this is why Chapter 13's per-service data ownership matters: blast radius.

- Assume breach: design so one leaked credential/token/service stays small (least privilege, short lifetimes, segmentation).

## 3. Authentication Overview

### Factors

| Factor | Example |
| --- | --- |
| Something you know | password, PIN |
| Something you have | phone (TOTP), hardware key, passkey |
| Something you are | biometric (device-local) |

MFA = two or more factors. It defeats password-only attacks (stuffing, phishing of passwords) because the attacker lacks the second factor. Step-up auth = require MFA only for sensitive actions (change email, payout) — usability trade-off (§Trade-offs).

SSO: one identity provider authenticates; many apps trust it (via OIDC/SAML, §7). Reduces password sprawl; concentrates risk — protect the IdP like Tier-1 (Ch 11).

### authN vs authZ, the distinction that matters most

|  | authN | authZ |
| --- | --- | --- |
| Question | Who are you? | May you do this to this object? |
| Where | Edge/gateway (coarse) + service | Service, per request, per object |
| Failure | 401 | 403 (or 404 to hide existence, Ch 4) |
| Common bug | none | "authenticated ⇒ allowed" (ShareBox Link 1) |

Being logged in is not permission. This single sentence prevents the most common API breach.

## 4. Password Storage

### Threat model

Assume the user table will leak (ShareBox Link 5). Password storage must make a leak useless: attackers must not recover passwords, and must not use them elsewhere.

### The rules

- Never plaintext. Never reversible encryption. You never need to read a password, only verify it.

- Never fast hashes (MD5/SHA-1/SHA-256), salted or not. GPUs do billions/sec.

- Use a slow, salted password KDF: Argon2id (preferred), scrypt, or bcrypt.

- Salt: random per-user value, stored with the hash → defeats rainbow tables and makes identical passwords hash differently.

- Work factor: tuned so one hash ≈ 100–300 ms on your hardware. Legit login: one hash. Attacker: billions of guesses × 100 ms each = economically hopeless.

- Memory-hard (Argon2/scrypt) also defeats GPU/ASIC parallelism.

- Pepper (optional): a server-side secret key mixed in, stored in KMS not the DB → a DB-only leak is offline-uncrackable without the pepper. Defense in depth.

- Verify by re-hashing the candidate with the stored salt/params and constant-time comparing.

- On parameter upgrade, re-hash transparently at next successful login.

- Breach response: force reset, invalidate sessions, notify (§20).

### Login-side defenses (the other half)

- Rate limit per account + per IP + global (Ch 11 token bucket); exponential backoff / lockout-with-care (avoid DoS-locking victims).

- Generic errors: "invalid email or password" — no user enumeration (§20).

- Breached-password check at signup/reset (k-anonymity range lookup concept) → reject known-compromised passwords.

- MFA / passkeys → password alone insufficient.

- Credential stuffing defense: device/IP signals, step-up challenges, breached-password rejection (§20).

### Practical use

users.password_hash stores the KDF output string (algorithm + params + salt + hash). Never log it, never return it in any API response (Ch 4 DTO allowlist).

## 5. Sessions (Server-Side)

### How it works (recap Ch 8, now security lens)

Login verifies credentials → server creates a session record in a shared store → issues a random session ID (≥ 128 bits entropy) in a cookie → each request the server looks up the session → identity derived server-side.

### Cookie flags (non-negotiable for browser sessions)

| Flag | Purpose |
| --- | --- |
| Secure | only sent over HTTPS |
| HttpOnly | JavaScript cannot read it → blunts XSS token theft |
| SameSite=Lax (or Strict) | not sent on cross-site requests → blunts CSRF (§12) |
| Path/Domain scoped | minimal scope |

### Lifecycle rules

- Rotate the session ID on login and on privilege change → defeats session fixation (attacker pre-sets a known ID; if you keep it post-login, their ID becomes authenticated).

- Idle timeout + absolute timeout (e.g., 30 min idle / 12 h absolute).

- Logout = delete the server-side session (not just clear the cookie). This is revocation — the thing JWTs struggle with (§6).

- On password change/reset: invalidate all other sessions.

- Session store is now Tier-1 (Ch 11): replicate, timeout, degrade honestly (force re-login) — never "fail open" to anonymous.

### CSRF note

Cookies are auto-sent by the browser → cross-site forged requests (§12). SameSite + CSRF tokens + Origin checks are the defense. Bearer-header APIs are less CSRF-prone but more XSS-exposed if tokens live in JS-readable storage (§6).

## 6. Tokens: Opaque, JWT, Refresh, Revocation

### Opaque vs self-contained

|  | Opaque token | JWT (self-contained) |
| --- | --- | --- |
| Looks like | random string | header.payload.signature (base64url) |
| Validation | lookup at auth server / store | verify signature locally + claims |
| Revocation | easy (delete record) | hard (valid until exp unless extra machinery) |
| Scaling | store dependency (Ch 8/11) | CPU-local, no per-request store hop |
| Contents | none client-readable | payload is readable by anyone — never put secrets in it |

JWT = signed, not encrypted. Signature proves issuer + integrity, not confidentiality. Treat the payload as public.

### Claims to verify (every request)

iss (expected issuer), aud (this API), exp/nbf (time, small clock skew), sub (user), signature with pinned algorithm allowlist and the issuer's key (JWKS by kid). Never accept alg=none; never let the token choose the algorithm (algorithm-confusion attacks). Cache JWKS with rotation (Ch 7 TTL discipline).

### Lifetime pattern (the ShareBox Link 2 fix)

- Access token: 5–15 minutes. Short blast radius if stolen.

- Refresh token: days–weeks, rotating. Stored securely (HttpOnly cookie for web; Keychain/Keystore for mobile). Each use issues a new refresh and invalidates the old.

- Reuse detection: if an old refresh is presented again → theft signal → revoke the whole token family, force re-login.

- Revocation strategies for access tokens: short life (primary); denylist jti until exp for logout/ban (tiny: rate × TTL); or per-user token_version claim checked against a store (hybrid: local verify + one cheap lookup when needed).

- Logout must actually revoke (refresh family + denylist), not just clear client storage.

### Storage & theft

Bearer = whoever bears it. Web: prefer HttpOnly cookie (or BFF, Deep Dive 3); if SPA holds tokens, keep access in memory, refresh via HttpOnly cookie — not localStorage (XSS reads it). Mobile: OS secure storage. Bind tokens to client where possible (mTLS-bound / DPoP concept) so a stolen token alone is insufficient. Detect anomalies (impossible travel, device change) → step-up.

## 7. OAuth 2.0 / OIDC, Conceptually

### The problem it solves

Delegation without sharing passwords. "Let this app read my photos" should not mean giving it your Google password. OAuth is the valet key: limited scope, limited life, revocable.

### Roles

Resource owner (user), client (the app), authorization server (IdP), resource server (the API). OIDC adds an ID token (who the user is) on top of OAuth's access token (what the app may do) — that is "Login with Google."

### Authorization Code + PKCE (the flow to know)

- 1. Client generates code_verifier (random); challenge = hash(verifier).

- 2. Redirect user to IdP: /authorize?client_id&redirect_uri&scope&state&code_challenge

- (state = CSRF protection; redirect_uri must EXACTLY match registered allowlist)

- 3. User authenticates at IdP (client never sees the password); consent to scopes.

- 4. IdP redirects back: ?code=…&state=…  (client verifies state)

- 5. Client POSTs code + code_verifier to /token (back channel).

- 6. IdP returns access_token (+ id_token for OIDC, + refresh if allowed).

Why PKCE: the front-channel code could be intercepted (e.g., mobile custom scheme); without the verifier it is useless. Public clients (mobile/SPA) cannot keep a secret, so PKCE replaces it. Use code+PKCE always; never implicit; never password grant.

### Scopes & machine clients

Scopes limit what the access token may do (photos.read, not photos.delete). For server-to-server with no user: client credentials grant, ideally with mTLS-bound tokens (§18). Validate aud/iss/scopes at the API; coarse at gateway, fine at service (Ch 12–13).

## 8. Authorization: Ownership, RBAC, ABAC

### The rule

Authorize every request, at the resource, deny by default. Gateway does coarse gates (valid token? scope? quota?); the service does the precise check because only it owns the object (Ch 13 data ownership).

### Models, in evolution order

| Model | Rule | Use when |
| --- | --- | --- |
| Ownership | object.owner_id == caller.id | user-owned resources (tasks, files) |
| RBAC | role → permissions (admin may delete any) | staff/admin tiers; coarse |
| ABAC | attributes/context (dept, time, device, resource tags) | fine, contextual policies |
| ReBAC (brief) | relationships (editor of folder containing file) | sharing/collaboration graphs |

Start with ownership; add RBAC for staff; add ABAC/ReBAC when sharing/context demands. Least privilege: default deny; grant the minimum; per-service DB credentials scoped to their schema (Ch 13) so a compromised service cannot read others' tables.

### Caching authZ (Ch 7 danger, recap)

Cache roles/attributes with short TTL if needed; check resource ownership at action time (or cache with version/invalidation on grant changes). Never cache "allowed" for long — revoked permissions must take effect fast (ShareBox-class risk).

## 9. IDOR: The #1 API Bug

Insecure Direct Object Reference: the API takes an object ID and forgets the ownership/permission check. ShareBox Link 1.

GET /files/1002   → authenticated ✓, ownership ✗ → leak

Fix: WHERE id = ? AND owner_id = ? (or a grant-table check) on every read/write/list. Opaque IDs (UUIDs) reduce enumeration but are NOT authorization — a leaked/shared ID still must be checked. Test explicitly: can user A read/modify B's object by swapping IDs? Add it to your test suite; alert on 403/404 spikes (enumeration signal, §20).

## 10. The API Security Checklist

Per endpoint (Ch 4 contracts, now security):

- HTTPS only + HSTS; certs automated (Ch 11–12).

- authN verified server-side; identity derived, not claimed.

- authZ per object (§8–9), deny by default.

- Input validation: schema, types, lengths, ranges, allowlists; reject unknown fields or ignore explicitly.

- Mass assignment prevention: bind only allowlisted fields; server derives user_id, role, created_at, status transitions. Never let the body set is_admin.

- Response allowlist (DTO): never return password_hash, internal notes, tokens, other users' fields. Excessive data exposure is a breach even with authZ.

- Rate limits/quotas per user/IP/key/endpoint (Ch 11); expensive endpoints tighter.

- Safe errors: no stack traces/SQL; generic auth errors; correlation ID for support (Ch 11).

- Security headers (browser): Content-Security-Policy, X-Content-Type-Options: nosniff, Referrer-Policy, frame-ancestors; CORS is not auth — it controls browser read access, the server must still authZ.

- Audit security-relevant events (§16).

## 11. Injection: Never Concatenate Untrusted into Interpreters

### Concept

Attacker-supplied data becomes code in an interpreter: SQL, shell, OS path, template, log, NoSQL query.

### Defenses (architectural)

- SQL: parameterized queries / prepared statements always; ORM safely. Values are parameters, never string-built. Identifiers (ORDER BY column, table names) cannot be parameterized → allowlist them. (ShareBox-class bug: ORDER BY ${req.sort}.)

- Shell: avoid shell; use argument arrays; never interpolate user input into commands.

- Path: allowlist + canonicalize; reject ...

- NoSQL/LDAP/template: same principle — structured APIs, not string building.

- Log injection: encode newlines/control chars; structured logs (§16).

- Defense in depth: WAF (Ch 12) as seatbelt, not brakes; least-priv DB user so even a successful injection reads little (Ch 13).

Principle: untrusted data is data, never code. Parameterize values; allowlist identifiers.

## 12. XSS and CSRF, Conceptually

### XSS (Cross-Site Scripting)

Attacker script runs in your origin in a victim's browser (stored in a comment, or reflected in a page). It can read JS-readable tokens, act as the user.

Defenses: output encoding by context (HTML/attr/JS/URL); CSP to restrict script sources; HttpOnly cookies so tokens aren't JS-readable; sanitize rich text with a proven allowlist sanitizer; never innerHTML untrusted.

### CSRF (Cross-Site Request Forgery)

Browser auto-sends cookies cross-site → a malicious page triggers a state-changing request as the logged-in user.

Defenses: SameSite=Lax/Strict; CSRF token (synchronizer or double-submit) on state-changing cookie-auth requests; check Origin/Referer; use GET safely (Ch 4). Bearer-header APIs are less CSRF-prone (header not auto-sent) but shift risk to XSS token theft — hence storage rules (§6).

## 13. SSRF: When Your Server Fetches Attacker URLs

### Concept

Your server fetches a user-supplied URL (image fetch, PDF render, webhook delivery — Ch 4!). Attacker points it at internal targets: cloud metadata (169.254.169.254), admin panels, databases. Metadata can return instance credentials → full compromise.

### Defenses (layers)

- Allowlist destinations where possible (webhook hosts registered/verified).

- Block private/link-local/loopback ranges (RFC1918, 169.254.0.0/16, ::1, etc.) after DNS resolution (rebinding defense: resolve then check, pin the IP).

- Egress proxy with policy; no arbitrary outbound from app subnets (Ch 12 NAT/SG).

- Harden metadata (session-token style, IMDSv2-like) so a bare GET can't steal creds.

- Least-priv instance role so even stolen creds are small (Ch 11 blast radius).

- Presigned direct uploads (Ch 4/9) avoid server-side arbitrary fetch entirely.

## 14. Encryption: In Transit, At Rest, Field-Level

### Hashing vs encryption vs encoding (the table people get wrong)

|  | Reversible? | Key? | Use |
| --- | --- | --- | --- |
| Encoding (base64) | yes, no key | no | representation, not security |
| Hashing / KDF | no | (pepper optional) | passwords, integrity, IDs |
| Encryption | yes, with key | yes | confidentiality of data you must read back |

### Layers

- In transit: TLS everywhere external; internal per Ch 12 pattern (A/B/D). mTLS for service identity (§18).

- At rest: disk/DB/storage encryption protects stolen media, not a public bucket or an over-privileged app. Access control still required (ShareBox Link 4).

- Field-level: encrypt high-sensitivity fields (SSN, bank details, reset tokens at rest as hashes) in the app before storage. Trade-off: breaks querying/indexing on those fields; use deterministic encryption or blind indexes only when needed, carefully.

### Envelope encryption + KMS (the scalable pattern)

- DEK (data key) encrypts the data.

- KEK (master key, in KMS/HSM) encrypts the DEK.

- Store encrypted DEK beside ciphertext.

- Decrypt: KMS unwrap DEK (cache it) → decrypt data.

- Rotate KEK = re-wrap DEKs only (not re-encrypt all data).

- Crypto-shred = delete a user's DEK → their data (incl. backups) unreadable (§17).

KMS gives audit, access control, rotation, and keeps keys out of app code/DB. Cache DEKs to avoid a KMS call per read (scaling, below).

## 15. Secrets Management

### Rules

- No secrets in code, repos, images, URLs, logs, client bundles. Env vars are a delivery mechanism, not a vault; committed .env is a breach.

- Secret manager / KMS as source of truth; apps fetch at runtime with workload identity (no static bootstrap secret where possible).

- Short-lived, issued credentials (DB creds issued per service/session, Ch 13 least privilege) beat long-lived static passwords.

- Rotation with dual-key/dual-credential windows (accept old+new, then retire old) → zero-downtime (Deep Dive 8).

- Least privilege per secret: service A's DB user reads only A's schema; CI can deploy but not read prod secrets.

- Leak detection: secret scanning in repos/CI/logs; on leak → rotate immediately, purge, audit usage (ShareBox Link 3).

- CI/CD: mask secrets, no secrets in build args/images, pin actions, least-priv deploy roles (§19).

## 16. Audit and Security Logging

### What to log (security events, full fidelity)

authN success/failure, authZ denials, privilege/role changes, admin actions, data exports/deletions, secret access, config changes, token issuance/refresh/reuse-detection. Fields: who (verified identity), what (action + object), when, where (IP/device), result, correlation/trace ID (Ch 11/13).

### What NEVER to log

Passwords, tokens, Authorization/Cookie headers, session IDs, reset tokens, full PII, payment data. Redact at the logging library, allowlist fields, test it. ShareBox Link 3 is this rule violated.

### Tamper evidence & access

Append-only, hash-chained entries (each includes hash of previous) shipped to a separate account with write-only ingest and restricted read; retention per policy; alert on gaps. Audit logs are themselves sensitive → least-privilege access, encryption.

### Volume

Security events: full. High-volume reads: sample for ops, but keep security-relevant denials/admin full. Cost is a trade-off (§Trade-offs).

## 17. Privacy and Data Protection

- PII inventory: know what personal data you hold, where, why (data map across services/copies, Ch 13).

- Minimization & purpose limitation: collect only what you need; don't store full card numbers — use provider tokens (Ch 5).

- Retention schedules + deletion pipelines: soft→hard delete (Ch 5); the backup problem: backups can't be selectively edited → crypto-shred per-user DEK (§14) or backup expiry + tombstone replay on restore.

- Anonymization vs pseudonymization: anonymized = irreversibly non-identifiable (out of scope); pseudonymized = still personal data (key exists). Don't confuse them.

- Rights as APIs: access/export/delete endpoints with authZ + audit; compliance (GDPR-style) is a requirement (Ch 3), not legal advice here.

- Copies: every event-carried copy/read-model/warehouse (Ch 13) inherits retention/deletion duties — track them in the data map.

## 18. Network and Service-to-Service Security

- Recap Ch 12: private subnets, SG allow-lists, NAT egress, origin hiding, TLS patterns, cert automation.

- Zero trust east–west: every service call authenticated (mTLS service identity) and authorized (service allow-list + user context). Gateway verifies user token → passes identity context; service A calls B with its own mTLS identity + user context (token exchange / on-behalf-of); B authorizes both the service and the user. No "internal therefore trusted."

- Per-service DB credentials scoped to schema (Ch 13) → compromised service reads little.

- Egress control (SSRF, exfiltration); admin access via bastion/VPN + MFA; no public DB.

- Segmentation = blast radius (Ch 11): cells/tenants so one compromise stays small.

## 19. Supply Chain and Secure Deployment

- Dependencies: lockfiles, pinned versions, automated vuln scanning + patch SLAs (patching is reliability, Ch 11); SBOM (inventory of components) so you can answer "are we affected?" in minutes.

- Images/artifacts: minimal base images, scan, sign/verify provenance; no secrets in layers.

- CI/CD: least-priv roles, masked secrets, protected branches, review for infra/config changes; rollback ready (Ch 11).

- Config as code: review security-relevant config (bucket policies, SG rules, CORS, cookie flags) like code — ShareBox Link 4 was a config bug.

- Secure defaults: frameworks' safe defaults on; debug off in prod; error pages generic.

## 20. Abuse and Availability Security

- Rate limiting (Ch 11 algorithms) per user/IP/key/endpoint; fail-open vs closed per endpoint (public reads open+alert; payments/auth closed).

- Credential stuffing: breached-password rejection, MFA/passkeys, device/IP signals, step-up challenges, generic errors + uniform timing.

- Enumeration: generic auth/reset responses ("if an account exists, we sent email"); opaque IDs plus authZ; alert on 403/404 spikes.

- Password reset design (a classic weak point):

- token: ≥128-bit random, single-use, TTL ~15 min, stored as a hash (like a password),

- rate limit per account+IP; generic response; notify the user of the change;

- on success: invalidate all other sessions/tokens; audit.

- Scraping/DoS: WAF/bot rules + CDN absorption + shedding (Ch 11–12); security and reliability share these tools.

- Webhooks out (Ch 4): SSRF defenses (§13), signatures, retries, idempotency (Ch 9).

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| authN / authZ | who you are / what you may do |
| Trust boundary | line where validation/authZ must occur |
| MFA / step-up | multiple factors; extra factor for sensitive acts |
| SSO / IdP | one provider authenticates many apps |
| KDF / salt / pepper | slow password hash; per-user random; server-side secret |
| Session fixation | attacker pre-sets session ID; fix = rotate on login |
| Cookie flags | Secure/HttpOnly/SameSite protections |
| Opaque token / JWT | random lookup token / signed self-contained token |
| Claims / JWKS / kid | token fields / issuer key set / key ID |
| Refresh rotation / reuse detection | new refresh each use; old reuse ⇒ revoke family |
| Denylist / token_version | revocation machinery for short-lived tokens |
| OAuth / OIDC / PKCE / scopes | delegation / identity layer / code-binding / permissions |
| RBAC / ABAC / ReBAC | role / attribute / relationship authorization |
| IDOR | missing object-level authZ |
| Mass assignment | client binds forbidden fields |
| DTO / response allowlist | shape responses to expose only intended fields |
| Injection / parameterize / allowlist identifiers | data-as-code bug; values as params; identifiers allowlisted |
| XSS / CSP / output encoding | script in your origin; script policy; context encoding |
| CSRF / SameSite / CSRF token | forged cookie request; cookie policy; synchronizer |
| SSRF / metadata hardening | server fetches attacker URL; protect instance creds |
| Envelope encryption / DEK / KEK / KMS | data key wrapped by master key in key service |
| Crypto-shred | delete key ⇒ data unreadable incl backups |
| Secret manager / workload identity / rotation | vault; no static bootstrap; dual-key rollover |
| Audit hash chain / WORM | tamper-evident append-only logs |
| PII / minimization / retention / anonymization | personal data; collect less; delete on schedule; irreversible |
| Zero trust / mTLS / token exchange | verify every hop; mutual TLS; pass user context |
| SBOM / provenance / signing | component inventory; origin proof; artifact verification |
| Credential stuffing / enumeration | reused breached creds; probing existence |
| Fail-open / fail-closed | limiter/auth failure posture per endpoint |

# Mental Model

- Per request:

- TLS → edge coarse (authN, scope, quota, WAF) → service:

- verify identity → validate input (allowlist) → authZ per object (deny default)

- → least-priv data access → DTO response → audit → safe errors

- Per credential:

- short life → rotate → revoke on logout/change/theft → detect reuse/anomaly

- Per datum:

- classify → minimize → encrypt (transit/rest/field) → least-priv access

- → retention + deletion (crypto-shred for backups) → track copies

- Per boundary:

- never trust client; internal ≠ trusted; mTLS + authZ every hop; least-priv creds

- Per secret:

- vault → workload identity → short-lived → rotate → never log

- Prove it:

- tests (IDOR, mass assignment, headers), drills (leak, reset abuse), review (config)

Refrain: security is where identity, permission, data, and secrets cross boundaries — design those crossings.

# Architecture Diagram

## Trust-boundary map

- [Browser/App] ──TLS──▶ [CDN/WAF/Gateway]

- untrusted            coarse: authN, scope, quota, bot

- │ identity context (verified)

- ▼

- [Service] ── fine authZ per object ──▶ [DB: per-service creds]

- │  validate allowlist                least privilege

- │  DTO response

- ├──▶ [KMS/Secrets] (workload identity, short-lived)

- ├──▶ [Audit sink: separate acct, hash-chain, redacted]

- └──mTLS+authZ──▶ [Other service] (zero trust)

## Session login flow

- POST /login (HTTPS) → verify KDF → rotate session ID → store session (shared store)

- → Set-Cookie: Secure; HttpOnly; SameSite=Lax → CSRF token issued

- → each request: lookup session → identity → authZ per object → audit

- logout: DELETE session server-side (+ CSRF token invalid)

## JWT + refresh rotation

- login → access(10m, signed) + refresh(rotating, HttpOnly/secure storage)

- request → verify sig(alg allowlist, JWKS kid) + iss/aud/exp → service authZ

- expiry → POST /refresh (old refresh) → new access + NEW refresh; old invalidated

- old refresh reused ⇒ THEFT ⇒ revoke family + denylist jti + force re-login + audit

- logout ⇒ revoke refresh family + denylist access jti until exp

## OAuth code + PKCE

- client: verifier→challenge; redirect /authorize(state, challenge, exact redirect_uri)

- user authenticates at IdP (client never sees password); consent scopes

- IdP → redirect ?code&state (client checks state)

- client → /token (code + verifier, back channel) → access(+id_token)

- API validates iss/aud/scope; gateway coarse, service fine

## Envelope encryption

- data ──DEK──▶ ciphertext ; DEK ──KEK(KMS)──▶ wrapped DEK (stored beside)

- read: KMS unwrap (cache DEK) → decrypt

- rotate KEK: re-wrap DEKs ; crypto-shred: delete user DEK → unreadable incl backups

# Step-by-Step Request Flow

## Flow A — Browser session: login → request → logout (failure notes per step)

1. POST /login over HTTPS. Rate limit per acct+IP; generic error; breached-pw check.
   ✗ stuffing → step-up/MFA; ✗ enumeration → uniform response/timing.
2. Verify Argon2id (constant-time). ✗ wrong → generic 401, audit failure.
3. ROTATE session ID (fixation defense); store session (idle+absolute TTL).
4. Set-Cookie Secure/HttpOnly/SameSite=Lax; issue CSRF token.
5. GET /tasks/123: lookup session → identity=42 (server-derived).
   ✗ no session → 401. CSRF token required on state-changing cookie requests.
6. authZ: WHERE id=123 AND owner_id=42 (or grant). ✗ → 403/404 + audit denial + alert spike.
7. DTO response (no password_hash/internal fields). Audit read if sensitive.
8. POST /logout: DELETE server session; clear cookie. ✗ store down → fail closed (re-login), never anonymous.
9. Password change elsewhere ⇒ invalidate all other sessions.

## Flow B — Mobile JWT: refresh rotation + reuse detection

- 1. Login → access 10m + refresh R1 (secure storage).

- 2. API: verify alg allowlist + JWKS(kid) + iss/aud/exp/nbf; sub=42; service authZ per object.

- 3. exp → POST /refresh with R1 → access' + R2; R1 invalidated (stored hash).

- 4. Attacker replays R1 (stolen earlier) → reuse detected → revoke family {R1,R2,…},

- denylist active access jti, force re-login, audit + notify user.

- 5. Logout → revoke family + denylist. Stolen access dies within ≤10m even if refresh missed.

## Flow C — "Login with Google" (OIDC code+PKCE)

- 1. App: verifier/challenge; state; redirect to Google (exact registered redirect_uri).

- 2. User authenticates at Google; consent. App never sees password.

- 3. Redirect ?code&state; app verifies state (CSRF). ✗ mismatch → abort.

- 4. Back-channel /token with code+verifier → access + id_token.

- 5. Validate id_token (iss/aud/exp/nonce) → create local session (Flow A) or issue own tokens.

- ✗ redirect_uri misconfig / open redirect → code theft; allowlist exact URIs.

# Simple Example

TaskTracker endpoints, before → after:

| Before (ShareBox-class) | After |
| --- | --- |
| GET /tasks/{id} login-only, sequential id | opaque id + owner_id check; 403/404 + audit |
| POST /tasks binds body user_id,is_admin | DTO allowlist; server derives owner/role |
| returns full row incl password_hash join | DTO response allowlist |
| no rate limit | token bucket per user/IP; 429+Retry-After |
| logs full headers | redacted structured logs; correlation ID |
| 30-day JWT, client-side logout | 10m access + rotating refresh; server revocation |
| SHA-256 passwords | Argon2id + salt (+pepper in KMS); breached-pw check |

Each row is a boundary crossing fixed. That is the chapter in one table.

# Practical Example

Multi-service e-commerce (Ch 13), security lens:

- Edge: TLS+HSTS, WAF count→block, gateway verifies user JWT (alg/iss/aud/exp), coarse scope+quota, injects verified identity context; strips client-supplied identity headers.

- Services: fine authZ per object (Orders checks owner; Payments checks order linkage); DTO responses; per-service DB creds scoped to schema; input allowlists; mass-assignment-safe.

- East–west: mTLS service identity + token exchange (user context); B authorizes service and user; no implicit internal trust; egress proxy (SSRF).

- Secrets: vault + workload identity; short-lived DB creds; dual-key rotation; CI masked, least-priv.

- Data: field-level encrypt bank details (envelope/KMS); backups isolated+encrypted, separate account; retention + crypto-shred for deletion rights; data map tracks event copies.

- Audit: hash-chained sink, separate account, redacted; alert on authZ-denial spikes, refresh reuse, admin actions, secret access.

- Abuse: rate limits per endpoint; fail-closed on payments/auth; credential-stuffing defenses; password reset per §20.

Every Ch 13 boundary now has an identity, a permission, a secret posture, and an audit trail. That is security in the architecture.

# Scaling Example

Security costs at 10k rps, and how to pay them:

- Session lookups: 10k/s on the session store → Tier-1 dependency (Ch 8/11): replicate, timeout, fail closed. JWT local verify shifts cost to CPU (µs–ms) + cached JWKS; revocation via short life + tiny denylist.

- Denylist size = logout/ban rate × access TTL. 5k logouts/hour × 10 min ⇒ ~833 live entries — trivial. Short access life makes revocation cheap.

- authZ data: ownership check is one indexed query (Ch 6); cache roles short-TTL; never cache "allowed" long (Ch 7). Grant changes invalidate.

- KMS: per-read KMS call is expensive → envelope + cached DEKs; rotate KEK re-wraps DEKs only.

- Audit: security events full (~1% of traffic); ops reads sampled; hash-chain ingest append-only; retention tiers.

- Rate limiting: distributed counter (Ch 11) or approximate local + global; per-endpoint postures.

- BFF/token-handler for web: keeps tokens server-side, cookie session at edge → revocation easy, XSS can't read tokens; one extra hop, worth it for first-party web.

# Failure Scenario

Detect / mitigate / recover / degrade:

1. Stolen access token. Detect: anomaly (device/geo), user report. Mitigate: denylist jti, revoke refresh family, step-up. Recover: re-login; audit. Degrade: short TTL already bounds damage. 2. Refresh replay. Reuse detection ⇒ family revoke + notify + audit. Never "just issue another." 3. Session fixation. Rotate on login/privilege change; test it. 4. IDOR enumeration. authZ per object; opaque IDs; rate limit; alert 403/404 spikes; audit denials. 5. SQLi via ORDER BY ${sort}. Allowlist identifiers; parameterize values; least-priv DB user; WAF seatbelt. 6. Mass assignment is_admin. DTO allowlist; server-derived fields; audit role changes; test it. 7. Secrets in logs. Redaction at library + tests; scanning; on leak: rotate, purge, restrict log access, audit usage. 8. Public backup bucket. Block-public-access + encryption + separate account + inventory scans; config-as-code review. 9. SSRF webhook → metadata. Allowlist/block private after resolve; egress proxy; IMDSv2-style; least-priv instance role; rotate creds. 10. Expired cert. Automation + T-30/T-7 alerts (Ch 11 scheduled failure). 11. Rate limiter fail-open abuse. Per-endpoint posture; auth/payments fail closed; alert on limiter errors. 12. OAuth redirect misconfig. Exact allowlist; no open redirects; state+PKCE; monitor.

# Trade-Offs

1. Security vs usability. MFA everywhere = friction; step-up for sensitive acts balances. Passkeys reduce friction and raise security — prefer when possible. 2. Sessions vs JWTs (the big one). Sessions: easy revocation, store dependency. JWT: stateless scale, hard revocation. Hybrid (short access + rotating refresh + denylist) or BFF for web gets most of both. Choose by revocation needs, not fashion. 3. Short vs long token life. Short = small blast radius + refresh churn; long = ShareBox Link 2. Short access + rotating refresh is the default. 4. Encryption scope vs performance/queryability. Field-level protects sensitive fields but breaks indexing; encrypt what must be read back, hash what must only be verified, minimize what you store. 5. Audit completeness vs privacy/cost. Full security events, sampled ops reads; redact PII; retention tiers; audit logs are sensitive too. 6. Least privilege vs velocity. Per-service creds/policies slow initial setup; platform paved road (Ch 13) pays the toll so teams keep moving. 7. Fail-open vs closed. Public reads open+alert; auth/payments closed. Per endpoint, written down. 8. Opaque IDs vs enumeration. Opaque reduces probing but is not authZ; never substitute one for the other. 9. Central policy vs per-service enforcement. Central authoring/audit, service-side enforcement (only owner knows the object). Gateway-only fine authZ = IDOR factory.

# Common Beginner Mistakes

- "We have HTTPS, so we're secure." Transport only; authZ/secrets/at-rest remain.

- JWT as a 30-day session with client-side logout (ShareBox Link 2).

- Tokens in localStorage with XSS present; use HttpOnly cookie/BFF or memory+cookie-refresh.

- authN at gateway, no object authZ in service → IDOR.

- Sequential IDs as "security"; opaque IDs without ownership checks.

- SHA-256/fast hashes for passwords; no salt; no work factor.

- Rolling your own crypto; accepting token-chosen algorithms / alg=none.

- Trusting the internal network; no mTLS/authZ east–west; shared god DB creds.

- Secrets in committed env files, images, URLs, logs.

- Logging Authorization/Cookie/PII (ShareBox Link 3).

- CORS treated as authorization; client-side role checks.

- Mass assignment: binding user_id/role/is_admin from body.

- Security as a final pen-test instead of per-boundary design.

- Password reset: long-lived reusable tokens stored plaintext, no rate limit, enumerable responses.

- "Encrypted at rest" with public buckets / over-privileged apps.

# Deep Dive

## Deep Dive 1 — JWT verification checklist

Pin alg allowlist; fetch JWKS by kid with cached rotation; verify signature before reading claims; check iss, aud, exp, nbf (small skew); require sub; reject alg=none/confusion; never trust unverified payload; denylist jti for revocation; log verification failures (attack signal).

## Deep Dive 2 — Refresh rotation, concretely

Store hash(refresh) + family id + device meta. On refresh: mark old used, issue new in same family. If a used refresh appears ⇒ theft ⇒ revoke family + denylist access + notify. Bind to device where possible; absolute family expiry; audit every rotation/reuse.

## Deep Dive 3 — Sessions vs JWT vs BFF matrix

| Client | Prefer | Why |
| --- | --- | --- |
| First-party web/SPA | BFF: tokens server-side, HttpOnly cookie session | revocation easy; XSS can't read tokens; CSRF handled |
| Native mobile | short JWT + rotating refresh in Keychain/Keystore | offline verify; secure storage |
| Partner/server | OAuth client-credentials + mTLS-bound tokens | machine identity, scopes, rotation |
| Internal service | mTLS + token exchange (user context) | zero trust, least priv |

## Deep Dive 4 — Envelope + crypto-shred, steps

Per-user (or per-object) DEK; wrap with KMS KEK; store wrapped DEK; cache unwrapped DEK with TTL. Delete request ⇒ delete DEK ⇒ ciphertext (incl backups) unreadable; tombstone metadata; audit. Solves Ch 5/11 backup-deletion problem elegantly.

## Deep Dive 5 — Password reset, full design

128-bit random token; store hash; single-use; 15-min TTL; rate limit acct+IP; generic response; notify email; on success invalidate all sessions/refresh families; audit; SSRF-safe email links; no token in logs/URLs beyond the one necessary (prefer POST form for the actual reset).

## Deep Dive 6 — SSRF defense layers

Register/verify webhook hosts; resolve-then-check-and-pin IP; block private/link-local/loopback; egress proxy policy; IMDSv2-style metadata; least-priv instance role; presigned uploads avoid fetch; alert on blocked egress.

## Deep Dive 7 — authZ evolution

Ownership → RBAC (staff) → ABAC (context) → ReBAC (sharing graphs). Central policy authoring + service enforcement; cache attributes short-TTL, check object at action time; invalidate on grant change; test A→B swaps; audit denials.

## Deep Dive 8 — Zero-downtime secret rotation

Dual-accept window: issue new cred/key, accept old+new, migrate clients, retire old, audit. KMS KEK rotation re-wraps DEKs; DB creds issued short-lived via workload identity (no static secret to rotate). CI masked; scanning catches regressions.

## Deep Dive 9 — Audit hash chain schema

{seq, ts, actor, action, object, ip, result, trace_id, prev_hash, hash}; append-only ingest to separate account; alert on gaps; restricted read; retention tiers; redaction tested. Tamper-evident, not tamper-proof — pair with access control.

# Active Learning Checks

## Think About It

Q: Why is "we use HTTPS" not a security architecture? A: It protects transport only. authZ, secrets, at-rest access, token lifetime, logging, abuse remain — ShareBox had HTTPS and still breached.

## Predict

Q: 30-day JWT, user clicks logout (client clears storage). Token stolen earlier. What happens? A: Still valid for up to 30 days; logout didn't revoke. Fix: short access + rotating refresh + server revocation/denylist.

## Find the Failure

Q: GET /files/1002 returns another user's file to a logged-in attacker. Name the bug and the one-line fix. A: IDOR / missing object authZ. WHERE id=? AND owner_id=? (or grant check) on every access.

## Find the Bottleneck

Q: 10k rps, every request does a session-store lookup; store latency spikes. Effect and two fixes? A: Tier-1 dependency cascade (Ch 11). Replicate/timeout/fail-closed; or JWT local verify + cached JWKS + tiny denylist; or BFF with cached session.

## Compare

Q: First-party web: cookie session vs JWT in localStorage? A: Cookie session (or BFF): HttpOnly blocks XSS theft, revocation easy, CSRF handled via SameSite+token. localStorage JWT is XSS-readable and hard to revoke.

## Design This

Q: Password reset flow. A: §20/Deep Dive 5: random single-use 15-min token stored hashed; rate limit; generic response; notify; invalidate sessions on success; audit; no enumeration.

# Architecture Exercise

## Weak Design

- GET /users/{id}/orders      → login-only, sequential id, no ownership, no rate limit

- POST /users/{id}/profile    → binds body {role, is_admin, user_id}

- POST /login                 → SHA-256, distinct "user not found" vs "wrong password"

- Logs                        → full request headers incl Authorization

- Tokens                      → 30-day JWT, client-side logout

- Backups                     → "encrypted DB" dumps in public bucket

Task: fix per boundary, prioritized.

## Hints

H1 Requirements: authZ per object; short credentials; no secrets in logs; isolated backups; slow KDFs. H2 Architecture: gateway coarse + service fine authZ; DTO allowlists; server-derived identity/role; session or short-JWT+refresh with revocation. H3 Data/secrets: Argon2id+salt(+pepper/KMS); vault+workload identity; backups private+encrypted+separate account; field-level for sensitive. H4 Abuse/audit: rate limits (fail-closed auth); generic errors; reset per §20; redacted hash-chained audit; tests for IDOR/mass assignment/headers.

## Improved Direction

The Simple Example table + Practical Example architecture, applied endpoint-by-endpoint, with tests proving each fix. Prioritize: object authZ + mass assignment (active leak) → credential lifetime/revocation → secrets/logging → backups → KDF upgrade at next login → abuse/audit.

# Design Exercise: Secure ShareBox (Threat Model + Architecture)

Problem: redesign ShareBox security end-to-end. Users upload/share files; web + mobile + partner API; sensitive documents; 6 engineers. Produce: assets, attackers, trust boundaries, per-flow controls, auth choices, data protection, abuse/audit.

## Steps

1. Four questions. Building: upload/store/share/download, accounts, sharing. Wrong: enumeration/IDOR, token theft, secrets in logs, public backups, cracked passwords, SSRF via preview/webhooks, abuse/scraping. Do: controls below. Good: tests + drills + review.

2. Assets & attackers. Assets: file contents, share links, credentials/tokens, PII, backups, secrets. Attackers: anonymous scanners, malicious logged-in user, token thief, compromised engineer/log account, malicious partner. Boundaries: client→edge, edge→service, service→storage/DB, service→service, CI→prod, backups.

3. Auth choices (the compare exercise).

| Client | Choice | Why |
| --- | --- | --- |
| Web | BFF + HttpOnly cookie session | revocation, XSS-safe, CSRF handled |
| Mobile | 10-min JWT + rotating refresh (secure storage) | offline verify, reuse detection |
| Partner | OAuth client-credentials + mTLS-bound tokens, scopes | machine identity, least priv |

4. Per-flow controls.

- Upload: presigned PUT (Ch 4/9), short TTL, size/type limits, server derives owner; async malware scan (Ch 9) before "ready".

- IDs: opaque; ownership/grant check on every access (IDOR fix).

- Share links: capability tokens — ≥128-bit random, expiring, revocable, optional password, no listing; download via short-lived presigned GET after grant check.

- Download: authZ → presigned GET (minutes); audit sensitive reads.

- Preview/webhooks: SSRF layers (§13).

5. Data protection. Envelope encryption per-user DEK (KMS); backups encrypted, private, separate account, isolated creds; retention + crypto-shred for deletion rights; data map tracks copies; DTO responses; no secrets in logs (redaction tested).

6. Secrets/ops. Vault + workload identity; short-lived storage/DB creds; dual-key rotation; CI least-priv, masked, scanning; config-as-code review (bucket policies!); cert automation.

7. Abuse/audit. Rate limits per endpoint (fail-closed auth); credential-stuffing defenses; generic errors; reset per §20; hash-chained audit sink separate account; alert on denial spikes, refresh reuse, admin actions, secret access, blocked egress.

8. Prove it. Tests: A→B IDOR swaps, mass assignment, cookie flags, JWT alg/claims, reset single-use/TTL, SSRF blocks, log redaction. Drills: token leak, log-account compromise, public-bucket detection. Review: config diffs.

## Hints (if solving first)

H1: assets + boundaries first; controls attach to crossings. H2: opaque IDs ≠ authZ; capability links are bearer secrets — treat like tokens. H3: short lifetimes everywhere (access, presign, share, reset) make revocation cheap. H4: the backup/public-bucket and log-leak links are access control failures, not encryption failures.

Final solution: the above, with the auth table and per-flow controls. The senior parts: capability-link treatment, crypto-shred for backups, redaction tested, and proof per control.

# Practice Questions

## Conceptual

- CIA + authN/authZ/audit? 2. Trust boundary rules? 3. authN vs authZ table? 4. Why slow salted KDFs; salt vs pepper? 5. Cookie flags and purposes? 6. Session fixation fix? 7. Opaque vs JWT trade-offs? 8. JWT claims to verify; why payload is public? 9. Access/refresh lifetimes; rotation; reuse detection? 10. Revocation strategies? 11. OAuth roles; code+PKCE why; scopes? 12. OIDC vs OAuth? 13. Ownership/RBAC/ABAC/ReBAC when? 14. IDOR fix; opaque IDs role? 15. Mass assignment fix? 16. API checklist (name 6)? 17. Injection principle; identifier allowlist? 18. XSS vs CSRF defenses? 19. SSRF layers? 20. Hashing vs encryption vs encoding? 21. Envelope DEK/KEK/KMS; crypto-shred? 22. Secrets rules; rotation? 23. Audit what/never; hash chain? 24. Privacy: minimization/retention/deletion incl backups? 25. Zero trust east–west; fail-open/closed?

## Scenario

S1. 30-day JWT, client logout, stolen token. Fix? (short access + rotating refresh + denylist/family revoke; server logout.) S2. GET /files/{id} login-only. Bug + fix + test? (IDOR; owner/grant check; A→B swap test; alert spikes.) S3. Logs contain Authorization headers; vendor account phished. Immediate + permanent? (rotate/revoke tokens, purge, restrict; redaction at library + tests + scanning.) S4. "Encrypted DB" but public plaintext dumps. Why encryption didn't help + fix? (access control failure; private+encrypted+separate account+config review.) S5. Webhook fetch hits metadata, creds stolen. Layers? (allowlist/block private after resolve, egress proxy, IMDSv2, least-priv role, rotate.)

## Calculations

C1. 5k logouts/hour, access TTL 10 min ⇒ live denylist entries? (~833; short life makes revocation cheap.) C2. KDF tuned 100 ms/hash ⇒ guesses/s/core vs SHA-256 (billions)? (~10/s/core; attacker economics collapse; memory-hard defeats GPUs.)

# Interview Questions

Q1. "authN vs authZ?" Who vs may; where each runs; 401 vs 403/404; "logged in ≠ allowed." Q2. "Sessions vs JWT — choose and defend." Revocation vs stateless; hybrid short+refresh+denylist; BFF for web; storage rules; scaling math. Q3. "How do you store passwords?" Argon2id/scrypt/bcrypt, salt, work factor ~100–300 ms, pepper/KMS, constant-time, upgrade at login, breached check, rate limit, MFA. Q4. "Explain OAuth code+PKCE." Roles, delegation, front/back channels, state, PKCE binding, exact redirect allowlist, scopes; OIDC id_token; never implicit/password grant. Q5. "Prevent IDOR?" Object authZ per request at owner service; opaque IDs辅助; tests; audit/alert; gateway-only authZ is the bug. Q6. "Design secure password reset." Random single-use 15-min hashed token; rate limit; generic; notify; invalidate sessions; audit; no enumeration. Q7. "Secrets management?" Vault, workload identity, short-lived, dual-key rotation, least priv, never in code/logs/images/URLs, scanning, CI masking. Q8. "Service-to-service security?" mTLS identity + authZ + token exchange user context; per-service creds; zero trust; egress control; segmentation. Q9. "Encryption at rest vs field-level vs hashing?" Layers; envelope/KMS; crypto-shred; hash passwords; encryption≠access control (public bucket). Q10. "How do you threat model?" Four questions; assets/boundaries; per-flow controls; proof (tests/drills/review); ShareBox walkthrough. Q11. "Rate limiting & credential stuffing?" Algorithms/postures; breached check, MFA, signals, generic errors/timing; enumeration alerts; reset design.

# Self-Check

Can you:

- place authN/authZ on a diagram and say where each runs and why?

- defend a password-storage scheme with salt/work-factor/pepper and login-side defenses?

- walk session login with rotation/flags/revocation and JWT refresh with reuse detection?

- explain code+PKCE and why implicit/password grants are out?

- fix an IDOR and a mass-assignment endpoint and write the tests?

- list SSRF layers and the injection principle?

- draw envelope encryption and explain crypto-shred for deletion rights?

- specify secrets rotation with zero downtime and log redaction with tests?

- design a password-reset flow end-to-end?

- choose auth per client (web BFF / mobile JWT / partner client-creds) and defend it?

- run the four threat-model questions on ShareBox and attach a control per crossing?

Weak spots → reread: §4–7 (credentials), §8–10 (authZ/API), §13–17 (SSRF/data/secrets/audit/privacy), Deep Dives 1–5.

# DSA/Backend/Coding Connection

| Programming Concept | Security Connection |
| --- | --- |
| Slow KDF / work factor | attacker economics (10/s vs billions/s) |
| Constant-time compare | timing-safe verification |
| HMAC / signature verify | JWT/session/share-link integrity |
| Allowlist validation / schema | input boundaries, identifier allowlists |
| Typed DTOs / serialization allowlist | mass-assignment & exposure prevention |
| State machine | OAuth flow, refresh rotation, reset single-use |
| TTL caches | JWKS, denylist, DEK cache, share links |
| Token bucket | rate limiting / abuse (Ch 11) |
| Append-only hash chain | tamper-evident audit |
| Key hierarchy (envelope) | DEK/KEK, rotation, crypto-shred |
| Capability references (unguessable) | share links, presigned URLs, reset tokens |
| Idempotency | refresh rotation, reset single-use, webhook retries |
| Parameterized queries as typed interfaces | injection prevention |

Implement: a token-bucket limiter; a refresh-rotation store with reuse detection; a redaction middleware with tests; an envelope-encrypt/decrypt helper with DEK caching. Four small programs that make this chapter permanent.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- security as a requirement: confidentiality, integrity, availability, plus authentication, authorization, auditability,
- trust boundaries and why "internal" does not mean "trusted",
- authentication factors, MFA, SSO, and the authN vs authZ distinction,
- how to store passwords correctly (slow, salted KDFs) and why fast hashes fail,
- session security: cookie flags, rotation, fixation, logout/revocation,
- tokens: opaque vs JWT, claims, signing, expiry, refresh rotation, revocation, theft,
- OAuth 2.0 / OIDC conceptually: delegation, authorization code + PKCE, scopes,
- authorization models: ownership, RBAC, ABAC; deny-by-default; least privilege,
- IDOR and why opaque IDs are not authorization,
- the API security checklist: validation, mass assignment, data exposure, errors, headers,
- injection, XSS, CSRF, SSRF — conceptually, and their architectural defenses,

## Key Takeaways (recorded)

- Security is a property of the architecture, placed at boundaries: where identity, permission, data, and secrets cross.
- Requirements & boundaries: CIA + authN/authZ/audit; four-question threat modeling; never trust the client; internal ≠ trusted.
- Identity: slow salted KDFs; session rotation + cookie flags + server revocation; short JWTs + rotating refresh + reuse detection + denylist; OAuth code+PKCE/OIDC for delegation; MFA/step-up/SSO.
- Permission: deny by default; ownership→RBAC→ABAC/ReBAC; object authZ in the owning service; opaque IDs are not authZ; cache attributes, not "allowed."
- API surface: validation allowlists, mass-assignment-safe binding, DTO responses, rate limits, safe errors, headers; injection/XSS/CSRF/SSRF defenses are architectural (parameterize, encode, SameSite+tokens, egress policy).
- Data & secrets: hashing vs encryption vs encoding; transit/rest/field layers; envelope+KMS+crypto-shred; vault+workload identity+rotation; never log secrets; privacy minimization/retention/deletion incl backups.
- Network/supply chain: private subnets, mTLS zero trust, per-service creds, egress control; dependencies/SBOM/signing/CI least-priv; config-as-code.
- Abuse & proof: rate limits/postures, stuffing/enumeration defenses, reset design; hash-chained audit; tests/drills/review per control.
- ShareBox's five links are five boundary failures; the fixes are five boundary designs. That is the whole chapter.
- Verify identity server-side. Authorize every object. Keep credentials short and revocable. Protect data and secrets at every crossing. Assume breach; keep the damage small. Prove it.

