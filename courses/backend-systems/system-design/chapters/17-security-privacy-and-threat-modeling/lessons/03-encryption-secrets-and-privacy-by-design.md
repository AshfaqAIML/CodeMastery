---
lesson_id: SYSTEM-DESIGN-CH17-L03
title: "Encryption, Secrets and Privacy by Design"
chapter_id: SYSTEM-DESIGN-CH17
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 3
tags: "system-design,security,cryptography,privacy"
---

# Encryption, Secrets and Privacy by Design

## Lesson Summary
Protecting data requires choosing the right mechanism and controlling the lifecycle of keys, secrets and personal information. Passwords need adaptive one-way hashing; documents may need authenticated encryption; network traffic needs TLS; service credentials belong in controlled secret storage.

## Prerequisites
Understand data stores, APIs, identity and threat modelling. Encryption transforms data using keys; hashing produces a one-way digest; a secret is a credential or value whose disclosure could enable access or compromise.

## Learning Objectives
- Explain encryption in transit and at rest.
- Distinguish encryption, hashing, tokenization and password hashing.
- Describe key generation, separation, rotation and recovery.
- Design secret retrieval and workload access.
- Classify data and apply minimisation and retention rules.

## Concept Coverage and Teaching Notes

### Encryption in transit and at rest
Encryption in transit protects data while it moves between parties. HTTPS uses TLS to authenticate the server and protect connection confidentiality and integrity. Service-to-service traffic also needs authenticated TLS; mutual TLS can authenticate both client and server when workload identity justifies it. Do not disable certificate validation to fix connection errors.

Encryption at rest protects database files, backups and object storage. It can reduce exposure from lost media or unauthorised raw-storage access. It does not stop a compromised application with legitimate decrypt permission. Storage-level, database-level and application-level encryption address different threats.

Authenticated encryption provides confidentiality and integrity/authenticity protection. Use reviewed library implementations and standard modes rather than designing primitives. Nonces/initialization vectors must meet algorithm requirements; reuse under the same key can be catastrophic for some modes.

### Password hashing and key management
Passwords are not ordinary data to decrypt later. Store a salted, adaptive password hash using a purpose-built scheme such as Argon2id, bcrypt or PBKDF2 according to current guidance and platform support. A unique random salt prevents identical passwords producing identical hashes and defeats precomputed tables. A slow, memory-hard work factor raises offline guessing cost. Plain SHA-256 is unsuitable for password storage.

Encryption keys have different purposes from password hashes. A data-encryption key (DEK) encrypts data; a key-encryption key (KEK) protects the DEK. Envelope encryption separates key-encryption authority from bulk data. Store key identifiers with ciphertext so rotation can identify which key was used. Never invent cryptographic algorithms.

### Secret managers, rotation and availability
Secrets include database passwords, API keys, signing keys, certificates and service credentials. A secret manager centralises storage, access policy, audit and rotation. Workloads should authenticate using workload identity or another controlled mechanism and receive only necessary secrets. Scope credentials to minimum permissions and assign an owner.

A safe rotation supports overlap: provision new credential, deploy consumers, verify use, revoke old credential and monitor. Emergency rotation after compromise may require faster revocation. Rotation without dependency inventory can cause outages. The secret manager itself is a critical dependency and needs availability, backup and recovery planning.

Do not commit secrets to source control, paste them into logs or expose them in client bundles. Deleting a secret in a later commit does not erase repository history or copies. Revoke and rotate it, then investigate access.

### Classification, minimisation and retention
Classify data by sensitivity and business impact. Public, internal, confidential and restricted are example labels, not a universal taxonomy. Apply controls according to classification. Minimise collection: do not collect fields the feature does not need. Minimise retention: define how long each category is required and delete or anonymise it when the purpose expires, subject to legal holds and obligations.

Privacy is broader than encryption. Metadata, access logs, search indexes, analytics events, backups and support exports may reveal behaviour. Restrict access, avoid logging document contents or tokens, set retention periods and document processing purposes. Tokenization replaces sensitive values with references; it reduces exposure only if the token vault is protected.

## Worked Example
**Scenario:** Protect a password, a private document and a payment token using distinct methods.

| Data | Suitable protection | Important limitation |
|---|---|---|
| Account password | Argon2id/bcrypt/PBKDF2 with unique salt and tuned work factor | Does not stop online guessing; rate-limit authentication |
| Private document | Authenticated encryption with managed DEK; TLS in transit | Application with decrypt permission can read plaintext |
| Payment token | Provider-issued token; store only required reference | Token permissions and provider account still need protection |
| Database credential | Secret manager, workload identity, least privilege, rotation | Secret manager availability and bootstrap need design |

A reasonable file flow: browser uploads over TLS; API authenticates and authorises; service encrypts with a DEK; DEK is wrapped by a separately managed KEK; ciphertext and key identifier are stored; download checks authorization before decrypting; audit events omit content and secrets. Backups preserve ciphertext and key-recovery metadata under separate access controls.

Disk encryption alone is simpler but may not protect a database export or compromised application account. Application-level encryption can reduce some risks but complicates search, previews, key recovery and sharing. Choose based on sensitivity and threat model.

## Practical Activity
Create a data-classification and secret-rotation plan. For each data type record purpose, sensitivity, location, access identities, protection method, retention, backup treatment, key owner and deletion method. Write a rotation runbook for a database credential and an encryption key, including rollback and verification.

## Common Mistakes and Misconceptions
- **Encrypt passwords reversibly:** authentication needs verification, not recovery; use adaptive password hashing.
- **Use fast hashes for passwords:** attackers can test guesses rapidly.
- **Store keys beside ciphertext without separation:** one storage compromise may expose both.
- **Commit secrets in code:** history, forks, logs and build artefacts can retain them; revoke and rotate.
- **Assume encryption solves privacy:** minimisation, access policy, retention and metadata controls remain necessary.
- **Rotate without a rollout plan:** consumers may fail when old credentials are revoked too early.

## Knowledge Check With Answer Guidance
1. **Why is hashing different from encryption?** Hashing is designed to be one-way; encryption is reversible with the key.
2. **Where should application secrets live?** A managed secret store or secure platform mechanism with least-privilege access, audit and rotation.
3. **What does TLS protect?** Data in transit and peer authentication when configured correctly; it does not authorise document access.
4. **Why separate DEK and KEK?** It limits key exposure and supports controlled wrapping, rotation and access separation.

## Assessment and Expected Learning Outcome
Submit a data inventory, protection mapping and rotation runbook. A competent design uses distinct mechanisms for passwords, documents and credentials; explains key lifecycle and recovery; minimises collection; and specifies retention and verification.

## Glossary
- **Ciphertext:** Encrypted data.
- **DEK:** Data-encryption key used to encrypt data.
- **KEK:** Key-encryption key used to protect another key.
- **Envelope encryption:** Data encrypted with a DEK while the DEK is protected by a KEK.
- **Salt:** Random per-password value stored with a password hash.
- **Tokenization:** Replacing sensitive data with a controlled reference.
- **Secret rotation:** Replacing a credential/key and retiring the old value.

## Further Reading
- OWASP Cryptographic Storage: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html
- OWASP Password Storage: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- OWASP Secrets Management: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- NIST Key Management Guidelines: https://csrc.nist.gov/projects/key-management/key-management-guidelines
- OWASP User Privacy Protection: https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html

## Topic-Specific Visual
![Encryption, Secrets and Privacy by Design: Protection layers from classification through identity/key management to lifecycle.](../assets/svg/03-encryption-secrets-and-privacy-by-design.svg)

**Figure 17.3:** Read the visual as a lifecycle: classify data, choose protection, control identities and keys, then govern retention, rotation and deletion.

## Status
Manuscript drafted; technical review, link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
