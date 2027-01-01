---
lesson_id: SYSTEM-DESIGN-CH17-L01
title: "Security Goals, Assets, Trust Boundaries and Threat Modeling"
chapter_id: SYSTEM-DESIGN-CH17
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 1
tags: "system-design,security,threat-modeling,architecture"
---

# Security Goals, Assets, Trust Boundaries and Threat Modeling

## Lesson Summary
Security design begins by identifying what must be protected, who may threaten it, where trust changes and which failures cause unacceptable harm. This lesson introduces the CIA goals, assets, threat actors, trust boundaries, attack surfaces, STRIDE and risk prioritisation.

## Prerequisites
Understand the request lifecycle, APIs, data stores and service communication. A trust boundary is a point where data or control crosses between components with different trust assumptions.

## Learning Objectives
- Distinguish confidentiality, integrity and availability.
- Inventory assets and realistic threat actors.
- Draw data flows and mark trust boundaries.
- Use STRIDE prompts and prioritise threats.
- Connect each threat to a mitigation and verification method.

## Concept Coverage and Teaching Notes

### Security goals: confidentiality, integrity and availability
Confidentiality means information is disclosed only to authorised parties. A private document exposed through a predictable URL is a confidentiality failure. Integrity means data and operations cannot be changed improperly; changing a document owner without permission violates integrity. Availability means authorised users can access a service when needed; upload floods or expensive previews threaten availability.

These goals overlap but are not interchangeable. Encryption at rest may reduce exposure from stolen disks, but it does not stop an authenticated endpoint returning another tenant's document. Rate limits help availability but do not prove ownership. For each feature, name the asset, goal at risk, likely impact and control.

### Assets and threat actors
Assets include document contents, account credentials, share links, tenant membership, audit records, encryption keys, service capacity and billing integrity. Metadata such as filenames, access patterns and collaborator relationships can also be sensitive.

Threat actors may include anonymous internet users, malicious account holders, compromised devices, insiders, compromised dependencies and automated bots. A signed-in user may legitimately upload a file but still try to read another tenant's file by changing an identifier. Record asset owner, sensitivity, integrity requirement, retention need and consequence of loss.

### Trust boundaries and attack surface
A trust boundary separates components that do not share assumptions: browser to public API, API to identity provider, API to object storage, one tenant to another, or application to external preview provider. Data crossing a boundary must be authenticated, validated and authorised according to the receiving component's policy.

The attack surface is the set of reachable interfaces and behaviours an attacker can influence: upload endpoints, share-link resolution, preview workers, webhooks, admin APIs, file parsers and outbound network calls. A background worker fetching a URL supplied in a document expands the attack surface even if it adds no public route.

Draw a data-flow diagram showing external entities, processes, data stores, labelled flows and trust boundaries. Mark sensitive data and security decisions. Infrastructure boxes alone are insufficient; show what data moves and which identity is evaluated.

### Threat identification and STRIDE
STRIDE provides six prompts: Spoofing (pretending to be another identity); Tampering (unauthorised changes); Repudiation (inability to establish what happened); Information disclosure (exposure); Denial of service (loss of availability); Elevation of privilege (gaining excessive rights).

Apply these prompts to components and flows. A share-link threat may involve token theft, altered object identifiers, disclosure of private files or repeated expensive downloads. STRIDE helps discover possibilities; it does not prove exploitability or calculate risk by itself.

### Prioritising threats
A first-pass register records threat, affected asset, attacker capability, preconditions, impact, likelihood, existing controls, residual risk, owner and verification. Prioritise using exploitability, exposure, business impact, affected population and recoverability. Numeric scores can help compare items but can create false precision. A low-likelihood catastrophic event may deserve attention.

Mitigations may remove an endpoint, enforce object-level authorization, isolate file parsing, restrict outbound access, add quotas or improve audit evidence. Assign an owner and a test. “Use a WAF” is not a complete mitigation unless the threat, rule, bypass conditions and test are defined.

## Worked Example
**Scenario:** A service accepts public uploads, stores private documents and creates share links.

Assume users belong to tenants, documents have an owning tenant, collaborators receive explicit grants, share links are bearer capabilities, object storage is private and a preview worker extracts text.

| Threat | Goal at risk | Mitigation | Verification |
|---|---|---|---|
| User changes document ID | Confidentiality | Object-level authorization on every read | Cross-tenant negative test |
| Stolen share token | Confidentiality | High-entropy token, expiry, revocation, no token logging | Revoke then replay |
| Malicious parser input | Integrity/availability | Isolated worker, limits, patched parser | Fuzz and resource tests |
| Upload flood | Availability | Per-tenant quotas and admission control | Load and quota tests |
| Privileged change without evidence | Integrity/repudiation | Append-only audit trail and alerts | Audit completeness test |

Keep object storage private and expose files only through an authorization service or narrowly scoped, expiring download capability. A public bucket with obscure filenames is not access control. A signed URL is a bearer credential: anyone who obtains it may use it until expiry or revocation takes effect.

## Practical Activity
Create a threat register for a multi-tenant project application. Include a context/data-flow diagram, at least eight threats, affected assets, trust boundaries, severity rationale, mitigations, owners and test cases. Include an abuse case involving a legitimate user acting outside their tenant.

## Common Mistakes and Misconceptions
- **Start from tools, not assets:** begin with assets, flows and harms before selecting products.
- **Trust the internal network automatically:** internal services can be compromised; authenticate service identities and authorise operations.
- **Treat STRIDE as compliance:** categories prompt questions but do not replace system-specific reasoning.
- **Record threats without tests:** a mitigation is incomplete until its effectiveness can be checked.

## Knowledge Check With Answer Guidance
1. **Which asset has the highest impact?** There is no universal answer. Private documents, tenant permissions and signing keys are candidates; justify using impact and exposure.
2. **Where does untrusted input cross a boundary?** Upload, API parameters, share-link resolution, file parsing and any URL fetched by a worker.
3. **Why is a private bucket insufficient?** Application credentials may still be overbroad and authorization may be defective.

## Assessment and Expected Learning Outcome
Submit a data-flow diagram and prioritised threat register. A competent submission identifies meaningful assets, marks boundaries, distinguishes threat from vulnerability and risk, maps mitigations to threats and defines repeatable tests.

## Glossary
- **Asset:** Data, capability or resource with value.
- **Attack surface:** Reachable interfaces and behaviours an attacker may influence.
- **Threat actor:** Person, group or system capable of causing harm.
- **Trust boundary:** Transition between components with different trust assumptions.
- **STRIDE:** Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege.
- **Residual risk:** Risk remaining after controls.

## Further Reading
- OWASP Threat Modeling Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- NIST SP 800-30 Rev. 1: https://doi.org/10.6028/NIST.SP.800-30r1
- NIST CSRC Threat Modeling glossary: https://csrc.nist.gov/glossary/term/threat_modeling
- OWASP Threat Dragon: https://owasp.org/projects/threat-dragon

## Topic-Specific Visual
![Security Goals, Assets, Trust Boundaries and Threat Modeling: Threat-modelling flow from assets to actors, boundaries, threats and mitigations.](../assets/svg/01-security-goals-assets-trust-boundaries-and-threat-modeling.svg)

**Figure 17.1:** Follow the flow from assets and actors to boundaries, threats, mitigations and verification. The diagram is instructional, not decorative.

## Status
Manuscript drafted; technical review, link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
