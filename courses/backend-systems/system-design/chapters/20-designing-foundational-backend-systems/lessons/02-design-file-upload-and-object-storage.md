---
lesson_id: SYSTEM-DESIGN-CH20-L02
title: "Design File Upload and Object Storage"
chapter_id: SYSTEM-DESIGN-CH20
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 45
order: 2
tags: "system-design,file-upload,object-storage,security,async-processing"
---

# Design File Upload and Object Storage

## Lesson Summary
A file service stores large binary objects separately from the relational metadata used to find, authorize and manage them. Large uploads need resumability, integrity checks and controlled completion. Files should remain quarantined until validation and processing finish, and downloads must use authorization-aware, time-limited access rather than permanent public links.

## Prerequisites
Understand APIs, databases, object storage, queues, authentication and authorization. Object storage is designed for durable object retrieval by key, while a metadata database stores ownership, status, size, content type and lifecycle information.

## Learning Objectives
- explain object storage and metadata separation;
- design multipart or resumable uploads;
- use signed URLs as scoped temporary capabilities;
- model quarantine, scanning and preview processing;
- secure upload, download, revocation and cleanup paths.

## Concept Coverage and Teaching Notes

### Object storage and metadata
Object storage stores the file bytes as objects in a bucket or container, identified by a key. It is well suited to large blobs, durable storage, range reads and lifecycle policies. A relational database stores metadata: object ID, tenant, owner, object key, original display name, declared and detected media type, byte length, checksum, status, visibility, created time, expiry and scan result.

Keep metadata and content separate because their access patterns differ. Metadata needs indexed queries, transactions and authorization joins. File bytes need efficient streaming and object lifecycle management. Store opaque generated object keys rather than user-provided filenames. The original filename is presentation metadata and must be safely encoded when displayed.

The database and object store usually do not share a transaction. Design explicit states and reconciliation. Create a pending metadata record, upload to a quarantine key, verify completion, enqueue scanning, then mark available only after required checks. If object upload succeeds but metadata update fails, a reconciler can find orphaned objects; if metadata exists but upload never completes, expire the pending record and clean up multipart state.

### Multipart and resumable upload
A single HTTP request can fail after a large body has been transmitted. Multipart upload divides a file into parts that can be sent independently and retried without restarting the whole file. The client first requests an upload session, receives an upload identifier and permitted part instructions, uploads parts, then asks the service to complete the object. Providers differ in exact semantics, but the architecture should track part completion and final assembly.

Resumable upload is an application-level capability: the client can reconnect and continue using an upload session and acknowledged offsets or parts. It needs an expiry policy, ownership binding, maximum part count, total size limit, per-tenant storage quota and cleanup of abandoned sessions. Validate the final object size and checksum; do not assume the client-reported size is authoritative.

Multipart improves reliability for large objects and may increase parallel throughput, but it adds state and cleanup work. A small file may be cheaper and simpler as a single upload. Choose a threshold based on client network conditions, file sizes, storage provider constraints and measured failure rates.

### Signed URLs and access
A signed or presigned URL is a bearer capability that grants specific access to an object for a limited period, according to the signing service's policy. It can allow a browser to upload directly to object storage without routing the full byte stream through the application server. It can also provide temporary download access after authorization.

A presigned URL is not a user identity. Anyone who obtains it may use it until expiry or revocation takes effect. Keep expiry short, restrict method, object key and relevant headers, and avoid logging query-string credentials. Re-check user authorization before issuing a download URL. Use private buckets and narrowly scoped service credentials. If immediate revocation is required, proxy the download through an authorization-aware service or use a design that checks revocation at access time; a URL already issued may remain usable until its validity ends.

Do not build a permanent public URL for private files. Also consider whether the same signed upload URL can be used multiple times or overwrite the same key in the chosen provider. Use unique object keys, conditional writes or object versioning where required, and document provider-specific behaviour.

### Scanning, preview and safe file lifecycle
Treat all uploaded bytes as untrusted. Client MIME type and filename extension are claims, not proof. Validate file size, allowed extension, file signature and parser-specific structure. Content-type detection does not establish that a file is safe. Limit compressed archive expansion, nesting, processing time, memory and CPU. Isolate parsers and preview generators with minimum privileges and no unnecessary outbound network access.

A common state machine is:

- CREATED: metadata and upload intent exist.
- UPLOADING: one or more parts are in progress.
- QUARANTINED: final object exists but is not downloadable to ordinary users.
- SCANNING: malware and content checks are running.
- PROCESSING: thumbnail, text extraction or preview is being generated.
- AVAILABLE: required checks passed and access policy permits retrieval.
- REJECTED: content failed a policy or security check.
- EXPIRED/DELETED: retention or user action removes access and schedules cleanup.

A scanning worker should consume a durable job. A duplicate scan event must not create duplicate metadata or publish an unsafe file. Record scan result, scanner version and processing status. If the scanner is unavailable, keep the file quarantined rather than silently marking it safe. A preview is derived data and should inherit the source file's access restrictions.

## Worked Example
**Scenario:** Design document upload with virus scanning and preview generation.

A user requests an upload for a document in tenant T. The API authenticates the user, checks tenant quota and permission, creates a metadata row with status UPLOADING and generates an unpredictable object key. The API returns a short-lived signed multipart upload capability for that key. The browser uploads parts directly to private object storage and retries failed parts. The client calls completion; the service verifies ownership of the upload session, expected size and checksum, then marks the record QUARANTINED and enqueues a scan job.

A worker reads the quarantined object in an isolated environment, performs file-type and malware checks, and generates a preview only if policy allows. On success, it marks the document AVAILABLE and stores preview metadata. On failure, it marks REJECTED, prevents download and records a reason suitable for the user. The worker does not have broad permission to list or delete every tenant's objects.

| Failure | Safe behaviour |
|---|---|
| Browser disconnects mid-upload | Resume acknowledged parts before session expiry |
| Completion request repeated | Idempotently return current upload status |
| File uploaded but database update fails | Reconciler finds object by upload/session metadata |
| Scanner unavailable | Keep file quarantined and retry/alert |
| Access revoked after URL issued | Stop issuing new URLs; allow only bounded existing expiry or use proxy authorization |
| Multipart session abandoned | Expire and abort parts to release storage |

## Practical Activity
Draw upload and download sequence diagrams with failed upload and revoked access. Specify metadata schema, object key strategy, upload-session state machine, multipart threshold, checksum validation, tenant quota, signed URL scope and expiry, scan pipeline, preview access control, abandoned-upload cleanup and reconciliation. Include negative tests for MIME spoofing, oversized files, decompression bombs, cross-tenant object IDs and expired/revoked links.

## Common Mistakes and Misconceptions
- **Trust client MIME type:** clients can lie; inspect content using appropriate validation and isolated parsers.
- **Issue permanent public links:** use private storage and short-lived scoped access.
- **Store file bytes in every metadata query path:** separate object streaming from metadata lookup.
- **Mark files available immediately after upload:** quarantine and complete required checks first.
- **Skip abandoned multipart cleanup:** incomplete parts consume resources and may incur storage cost.
- **Assume signed URL is user-bound:** it is a bearer capability; possession may be enough to use it.
- **Assume scanner failure means clean:** fail closed for high-risk content and keep the file unavailable.

## Knowledge Check With Answer Guidance
1. **Why separate metadata and content?** Metadata needs relational querying and authorization; content needs efficient durable object storage and streaming.
2. **What does a signed URL grant?** A time-limited capability for a specified object operation, not a general authenticated identity.
3. **Why quarantine before scanning?** A successful upload only proves bytes arrived, not that they are safe to expose or process.
4. **How should a failed multipart session be handled?** Resume while valid or abort it after expiry; reconcile metadata and remove abandoned parts.

## Assessment and Expected Learning Outcome
Submit the state machine, upload/download sequences, storage and metadata model, security policy and failure table. A successful design separates content from metadata, provides resumable transfer, verifies integrity, keeps files quarantined until safe, and explains how revocation and cleanup work.

## Glossary
- **Object storage:** Durable storage of objects addressed by keys.
- **Metadata:** Information describing an object and its ownership or state.
- **Multipart upload:** Upload of an object as multiple independently transferred parts.
- **Resumable upload:** Upload that can continue after interruption using recorded progress.
- **Presigned URL:** Time-limited bearer capability for an object operation.
- **Quarantine:** Restricted state in which a file is not yet available to ordinary users.
- **Checksum:** Digest used to detect accidental or malicious content changes.
- **Reconciliation:** Process that detects and repairs inconsistency between systems.

## Further Reading
- OWASP File Upload Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
- Amazon S3 Multipart Upload Overview: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html
- Amazon S3 Presigned URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
- AWS Well-Architected, Data Protection: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec-06.html
- Google Cloud Storage, Resumable Uploads: https://cloud.google.com/storage/docs/resumable-uploads

## Topic-Specific Visual
![Design File Upload and Object Storage: File lifecycle separates authorization, upload, processing and retrieval.](../assets/svg/02-design-file-upload-and-object-storage.svg)

**Figure 20.2:** Trace authorization before upload, multipart transfer into quarantine, asynchronous scanning and preview generation, then policy-checked retrieval. Failure paths must leave the file unavailable until reconciliation or successful processing.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
