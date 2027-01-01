---
lesson_id: SYSTEM-DESIGN-CH04-L03
title: "Storage, Bandwidth and Data-Growth Estimation"
chapter_id: SYSTEM-DESIGN-CH04
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 60
order: 3
tags: "system-design,storage,bandwidth,data-growth,capacity"
---

# Storage, Bandwidth and Data-Growth Estimation

## Introduction: count bytes, not just requests

Two systems can receive the same number of requests per second and require very different infrastructure. One may return a 2 KB JSON response. Another may deliver a 12 MB image or video segment. Request count alone does not reveal storage growth, network usage or cost.

Capacity estimation therefore needs at least two views:
- how much data the system stores over time;
- how many bytes it receives and sends over the network.

This lesson develops simple models for record size, object size, retention, replicas, backups, ingress and egress.

## Why it matters

Underestimating media storage can make a product unexpectedly expensive. Underestimating egress can lead to bandwidth bottlenecks or cloud-transfer charges. Ignoring indexes, metadata and replicas can make a raw data estimate look far smaller than the deployed footprint.

An estimate does not need to be exact at the beginning. It should show the source of each number and distinguish logical data from physical capacity and transfer volume.

## Prerequisites

You should understand workload volumes from Lesson 4.1 and the data-retention, privacy and recovery requirements from Chapter 3.

## Learning objectives

By the end of this lesson, you should be able to:

1. Estimate raw data volume from event count and average record or object size.
2. Calculate daily, monthly and annual growth using consistent units.
3. Include retention, metadata, indexes, replicas and backup policy.
4. Estimate ingress, egress, average bandwidth and peak bandwidth.
5. Identify which assumptions dominate a storage or network estimate.

## Understand the units first

For decimal planning estimates:

| Unit | Decimal value |
|---|---:|
| 1 KB | 1,000 bytes |
| 1 MB | 1,000 KB |
| 1 GB | 1,000 MB |
| 1 TB | 1,000 GB |

Binary units are different:
- 1 KiB = 1,024 bytes;
- 1 MiB = 1,024 KiB;
- 1 GiB = 1,024 MiB;
- 1 TiB = 1,024 GiB.

Cloud providers and storage tools may report GiB/TiB even when a rough estimate uses GB/TB. State which convention you use and do not mix them in a single calculation without conversion.

Network rates are commonly measured in bits per second, whereas file sizes are often expressed in bytes. There are 8 bits in one byte.

~~~text
Megabytes/second × 8 = Megabits/second
~~~

For example, 60 MB/s is approximately 480 Mb/s, before protocol overhead.

## Record size and object size

A **record** is a structured unit such as a database row or event. An **object** may be a file such as an image, video or document. Their sizes include different kinds of overhead.

A database row may include:
- field values;
- row headers and null maps;
- identifiers and timestamps;
- index entries;
- transaction or version information;
- page and storage-format overhead.

An object may include:
- original bytes;
- thumbnails or resized variants;
- metadata;
- object headers or tags;
- versions;
- replicas and backup copies.

The size of the visible business data is not always the size consumed on disk. Measure representative records or objects when possible. For early planning, use an average size and document the range and uncertainty.

## Retention and growth

**Retention** describes how long records or objects remain stored. If data is appended continuously and nothing is removed, storage grows with time.

A basic formula:

~~~text
Daily storage growth = New items per day × Average stored bytes per item
~~~

For a fixed number of new items every day:

~~~text
Cumulative raw storage = Daily growth × Number of retained days
~~~

This assumes no deletion, compression, deduplication or updates to older records. Real systems may need a more detailed model.

A retention policy changes the long-term footprint. If a system creates 100 GB of new data per day and retains only 30 days, the steady logical dataset may approach 3 TB rather than growing by 36.5 TB every year. The actual amount depends on deletion timing, backups, replicas and late-arriving data.

![Separate calculation paths show how event count, object size and retention estimate storage, while view count and response size estimate egress.](../assets/svg/03-storage-bandwidth-and-data-growth-estimation.svg)

**Figure 4.3:** Storage capacity and network transfer are distinct estimates and should be calculated separately.

## Worked example: photo storage and monthly delivery bandwidth

Assume a photo-sharing service has:
- 25,000 new photo uploads per day;
- average original photo size: 3.5 MB;
- thumbnail A: 0.25 MB;
- thumbnail B: 0.05 MB;
- 365-day online retention for the estimate;
- 10 photo views per uploaded photo per day, averaged over the chosen workload window;
- average delivered image size across those views: 0.35 MB;
- 30 days in the planning month.

All sizes are decimal MB/GB/TB. These are teaching assumptions, not a measured workload.

### Step 1: calculate stored bytes per upload

~~~text
Stored bytes per upload
= 3.5 MB + 0.25 MB + 0.05 MB
= 3.8 MB
~~~

### Step 2: calculate daily logical storage growth

~~~text
25,000 uploads/day × 3.8 MB
= 95,000 MB/day
= 95 GB/day
~~~

This is the logical object volume before metadata, indexes, replication or backup copies.

### Step 3: monthly and annual raw growth

~~~text
30-day growth = 95 GB/day × 30 = 2,850 GB = 2.85 TB

365-day growth = 95 GB/day × 365
               = 34,675 GB
               = 34.675 TB
~~~

A system with a 365-day retention window and steady uploads will hold approximately 34.675 TB of logical objects before overhead, once the window is full. If retention is unlimited, the dataset continues to grow beyond this amount.

### Step 4: add a planning allowance for metadata

Assume an additional 10% allowance for metadata and storage overhead. This is a planning assumption to test, not a universal rule:

~~~text
Metadata allowance = 34.675 TB × 10%
                    = 3.4675 TB

Logical footprint with allowance
= 34.675 + 3.4675
= 38.1425 TB
~~~

A database index overhead is not normally calculated as an image-object percentage unless the system stores media metadata or separate index structures. Measure those separately where possible.

### Step 5: consider replication and backup separately

If three copies are maintained for availability or durability, a simplified physical object footprint is:

~~~text
38.1425 TB × 3 = 114.4275 TB
~~~

This assumes three full equivalent copies. Actual provider replication may use erasure coding, cross-zone placement, deduplication or other mechanisms, so this multiplication is a rough model only.

Backups should be modelled separately. A full backup may add another large copy; incremental backups may store only changed data but can accumulate over time. Include backup frequency, retention, restore requirements and immutability policy rather than blindly multiplying by another fixed number.

### Step 6: estimate daily and monthly egress

Each uploaded photo receives 10 views per day on average. Each delivered view transfers an average of 0.35 MB:

~~~text
Views/day = 25,000 photos × 10 views/photo
          = 250,000 views/day

Egress/day = 250,000 × 0.35 MB
           = 87,500 MB
           = 87.5 GB/day

30-day egress = 87.5 GB × 30
              = 2,625 GB
              = 2.625 TB/month
~~~

This assumes the average image delivered for a view is 0.35 MB. If many users download full-resolution images, egress may be much higher. If a CDN cache serves many requests, origin traffic may be lower, but user-facing delivery bytes still exist.

### Step 7: convert to average and peak network rate

One GB contains approximately 8 gigabits in decimal units:

~~~text
Average egress rate
= 87.5 GB/day × 8,000 Mb/GB ÷ 86,400 seconds/day
≈ 8.10 Mb/s
~~~

With a peak factor of 5:

~~~text
Estimated peak egress ≈ 8.10 × 5
                      ≈ 40.5 Mb/s
~~~

This is an average transfer-rate estimate for the chosen daily volume. A true peak model should use the busiest minute or hour and account for concurrency, protocol overhead and regional distribution.

## Ingress and egress

**Ingress** is data entering a system or network boundary. **Egress** is data leaving that boundary.

For a photo application:
- upload bytes are ingress to object storage or the API;
- image downloads are egress from the storage/CDN boundary;
- replication traffic may cross zones or regions;
- backups may move data to another storage location;
- database logs and analytics streams add internal or external traffic.

Cloud billing defines billable boundaries differently. Some transfer may be free within a location, while cross-region or internet egress may be charged. Always check the chosen provider's current pricing and network policy rather than assuming that all traffic costs the same.

## Storage footprint is not the same as raw data

Common additions to the raw data estimate include:

| Component | Why it adds capacity |
|---|---|
| Metadata | Describes owner, timestamps, dimensions, tags and permissions |
| Indexes | Support search and query patterns |
| Replicas | Keep additional copies for availability or durability |
| Backups | Support point-in-time or disaster recovery |
| Versions | Preserve earlier object or record states |
| Logs and audit events | Record activity and operational history |
| Temporary files | Support uploads, transformations and exports |
| Deleted-data retention | Soft deletes, tombstones or legal holds delay removal |

Do not apply every allowance to every system. Identify which component stores it and whether it belongs in the logical footprint, physical capacity or backup footprint.

## Practical activity: one year of chat-message storage and bandwidth

Estimate one year of data for a chat service. State assumptions for:
- daily active users;
- messages sent per user per day;
- average message bytes;
- recipient fan-out or delivery copies;
- message retention period;
- metadata and index allowance;
- replica count and backup policy;
- average history reads per user;
- bytes returned per history read.

Keep message storage distinct from delivery bandwidth. A single message may be stored once but delivered to several recipients. Conversely, a history query may return many previously stored messages.

**Expected artefact:** A storage and bandwidth worksheet with daily, 30-day and annual totals, unit conversions and separate logical, physical and network estimates.

## Common misconceptions

**“A database row size equals the storage consumed.”** Rows have page, index, transaction and metadata overhead. Measure or estimate these separately.

**“Replication and backup mean the same thing.”** Replication maintains additional copies, often for availability. Backups preserve recoverable historical data. A replica may copy accidental deletion or corruption.

**“Ingress and egress are interchangeable.”** Ingress enters the chosen boundary; egress leaves it. The cost and bottlenecks can differ.

**“MB/s and Mb/s are the same.”** One byte is eight bits. Forgetting this creates an eightfold network-rate error.

**“Every view downloads the original object.”** A CDN or image transformation service may deliver a smaller thumbnail. Model the actual response mix.

**“Retention only changes the logical data total.”** Retention also affects indexes, backups, replicas, deletion workflows and recovery cost.

## Knowledge check with answer guidance

1. **What is daily storage growth if 40,000 records of 2 KB each are created each day?**  
   (40,000 × 2 KB = 80,000 KB = 80 MB) using decimal units.

2. **Why do replicas and backups need separate lines in the worksheet?**  
   Replicas support availability or durability, while backups support recovery from historical loss or corruption. Their retention and cost models differ.

3. **If 100,000 downloads each transfer 0.5 MB, what is the total egress?**  
   (100,000 × 0.5 MB = 50,000 MB = 50 GB).

4. **Convert 12 MB/s to Mb/s.**  
   (12 × 8 = 96) Mb/s, before network overhead.

5. **Why can an image-sharing service have modest RPS but large bandwidth?**  
   Each request can transfer a large object. Request count and byte volume measure different resource demands.

6. **What information is needed to estimate retention capacity?**  
   New data volume per period, retention duration, deletion behavior, updates, replicas, backups and storage overhead.

## Expected competency

You can estimate storage and bandwidth from item counts and sizes, apply retention and overhead assumptions, distinguish replication from backups and convert bytes into network transfer rates correctly.

## Glossary

| Term | Meaning |
|---|---|
| Record | Structured data item, often stored as a database row |
| Object | Stored file or binary data item such as an image |
| Retention | Period or rule describing how long data is kept |
| Logical storage | Data volume before physical copy and infrastructure overhead |
| Physical storage | Capacity consumed after indexes, replicas and storage overhead |
| Metadata | Data describing another data item |
| Replication | Maintaining additional copies of data |
| Backup | Recoverable copy retained according to a recovery policy |
| Ingress | Data entering a defined system or network boundary |
| Egress | Data leaving a defined system or network boundary |
| Throughput | Actual volume transferred per unit time |
| Egress bandwidth | Rate at which data leaves a network or service boundary |

## Further reading

- [Google Cloud Storage — Product and storage concepts](https://cloud.google.com/storage)
- [Google Cloud Well-Architected — Performance optimization](https://docs.cloud.google.com/architecture/framework/performance-optimization)
- [AWS Well-Architected — Performance efficiency](https://docs.aws.amazon.com/wellarchitected/latest/framework/performance-efficiency.html)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
