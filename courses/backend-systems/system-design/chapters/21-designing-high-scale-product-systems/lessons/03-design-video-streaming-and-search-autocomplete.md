---
lesson_id: SYSTEM-DESIGN-CH21-L03
title: "Design Video Streaming and Search/Autocomplete"
chapter_id: SYSTEM-DESIGN-CH21
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 60
order: 3
tags: "system-design,video-streaming,transcoding,cdn,search,autocomplete,indexing"
---

# Design Video Streaming and Search/Autocomplete

## Lesson Summary

This lesson studies two products that look different to users but share an important architectural pattern: a durable source of truth is transformed into a representation that can be served quickly.

A video platform accepts a large media file, validates it, creates several encoded renditions, packages them into streaming formats, stores the resulting objects and delivers them through a content delivery network (CDN). The player chooses an appropriate rendition as network conditions and its playback buffer change.

A search platform accepts catalogue changes, transforms records into searchable documents, indexes terms and prefixes, and serves short, low-latency suggestions while a user types. The search index is derived data: the canonical catalogue remains the source of truth. Updates must propagate reliably, but a search index is not necessarily current at the exact instant a database transaction commits.

The two systems have different hot paths. Video streaming is dominated by large bytes, storage, encoding and network egress. Autocomplete is dominated by small responses, query latency, index fan-out, ranking and freshness. They should not be forced into one shared storage or processing pipeline simply because both use asynchronous ingestion.

## Why This Lesson Matters

Video is expensive to process and move. Serving every viewer from one application server or object-store origin can overload bandwidth and produce inconsistent playback. Serving only one encoded quality may waste bandwidth for some viewers and fail to play smoothly for others. A reliable platform separates upload, processing, packaging, storage and delivery.

Search has the opposite visible shape: the user enters a few characters and expects suggestions immediately. A catalogue may contain millions of records, but the service should return a handful of relevant matches without scanning the entire catalogue on every keystroke. Search indexes, prefix representations and bounded ranking make this practical.

Both systems must tolerate partial failure:
- an upload may finish while a processing job fails;
- a transcode worker may retry and write duplicate outputs;
- a CDN may have an old manifest or missing segment;
- a catalogue update may commit while event publication fails;
- a search consumer may receive the same event more than once;
- an older update may arrive after a newer one;
- a search result may be stale or no longer visible to the current user.

A professional design identifies which state is authoritative, which representations can be rebuilt, how lag is measured and how a safe degraded mode behaves.

## Prerequisites

You should understand object storage, APIs, database transactions, queues, caches, indexes, idempotency, retries and basic HTTP behavior. Earlier lessons introduced file upload, asynchronous processing, CDN caching, data ownership and transactional outbox patterns.

A **rendition** is one encoded version of a media asset, often at a particular resolution and bitrate. **Adaptive bitrate streaming** (ABR) allows a compatible player to switch among renditions. A **manifest** describes available streams or segments. A **search index** is a derived structure optimized for retrieval, rather than the authoritative record store. A **prefix** is the beginning of a term, such as “sys” in “system design”.

## Learning Objectives

By the end of this lesson, learners should be able to:

- design a durable video upload and asynchronous processing workflow;
- explain transcoding, renditions, packaging, manifests and adaptive bitrate selection;
- distinguish HLS and MPEG-DASH at an architectural level;
- separate source media, derived media, metadata and delivery concerns;
- explain how object storage and a CDN reduce application/origin load;
- design safe, cacheable and access-controlled media delivery;
- estimate storage and egress from assumed upload and playback workloads;
- design a catalogue-to-search-index ingestion path with retries and version protection;
- compare prefix matching, edge n-grams, search-as-you-type and completion suggesters;
- rank a small suggestion set and handle stale or restricted results;
- measure processing lag, search-index freshness and user-facing latency;
- identify failure modes, cost drivers and recovery strategies for both pipelines.

## Two Different Workloads, One Shared Design Discipline

| Dimension | Video streaming | Search/autocomplete |
|---|---|---|
| Main input | Large source media file | Small catalogue or content records |
| Derived representation | Encoded renditions, manifests, segments, thumbnails | Tokenized documents, prefix terms, completion structures |
| Expensive work | Decode, encode, package, store and transfer bytes | Analyze, index, refresh, retrieve and rank |
| Main read pattern | Sequential segment downloads and range requests | Many short text queries |
| Primary scale pressure | Storage, encoding capacity, egress and regional delivery | Query rate, shard/index size, refresh cost and tail latency |
| Freshness concern | When a processed video becomes playable | When a committed catalogue change becomes searchable |
| Typical safe fallback | Lower quality rendition or retryable playback | Small cached/lexical suggestion set or clear no-result response |

The common lesson is to avoid doing expensive transformation in the user-facing request. Accept a durable input, record the work to be done, transform asynchronously, publish a versioned derived result and measure the lag between source acceptance and user visibility.

## Part One — Video Upload, Transcoding and Adaptive Streaming

## Start With the Video Product Contract

Before selecting codecs or cloud services, decide what the platform promises.

An example video-on-demand contract:

| Question | Example design decision |
|---|---|
| Who may upload? | An authenticated user with an active account and upload quota. |
| What is accepted? | A bounded list of media containers/codecs and a maximum duration/size. |
| Is upload synchronous? | No. The API creates an upload session; the client transfers directly to object storage. |
| When is a video playable? | Only after validation, processing, packaging and required quality checks succeed. |
| How is quality selected? | A compatible player chooses among available renditions based on device and observed network/buffer conditions. |
| Where are bytes served? | From a CDN with object storage as origin. |
| Can content be private? | Yes. Manifests and segments require an authorised delivery path. |
| What happens when processing fails? | Preserve a visible failed/retryable state; do not label the video READY. |

These are example decisions. A live-streaming product, a private education platform and a public short-video app will have different latency, retention, moderation and protection requirements.

Do not confuse upload completion with playback readiness. A file can be safely stored while transcode jobs are still queued. The API should communicate these states honestly.

## Video Domain Model and Lifecycle

### Separate source, metadata and generated outputs

A video record should not contain its binary file. Store media bytes in object storage and keep a durable metadata record that references the object key and its processing state.

An illustrative metadata table:

~~~sql
CREATE TABLE videos (
    video_id            UUID PRIMARY KEY,
    owner_id            UUID NOT NULL,
    title               TEXT NOT NULL,
    description         TEXT,
    visibility          TEXT NOT NULL,
    processing_status   TEXT NOT NULL,
    source_object_key   TEXT,
    source_version      BIGINT NOT NULL DEFAULT 1,
    published_version   BIGINT,
    duration_ms         BIGINT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE video_renditions (
    video_id            UUID NOT NULL REFERENCES videos(video_id),
    video_version       BIGINT NOT NULL,
    profile_name        TEXT NOT NULL,
    codec               TEXT NOT NULL,
    width_px            INTEGER NOT NULL,
    height_px           INTEGER NOT NULL,
    average_bitrate_bps BIGINT NOT NULL,
    manifest_or_prefix  TEXT NOT NULL,
    status              TEXT NOT NULL,
    PRIMARY KEY (video_id, video_version, profile_name)
);
~~~

The metadata database owns the business record, visibility, processing lifecycle and published version. Object storage owns the source and derived byte objects. A processing database or job table may track attempts, worker leases and individual outputs. Do not make a CDN cache or a search index authoritative for video ownership or publication.

A simple processing state machine:

~~~text
UPLOAD_CREATED
      |
      v
UPLOADING
      |
      v
UPLOAD_FINALIZED
      |
      v
QUARANTINED / VALIDATING
      |
      +------ rejected ------> REJECTED
      |
      v
QUEUED_FOR_PROCESSING
      |
      v
TRANSCODING
      |
      v
PACKAGING_AND_QC
      |
      +------ permanent failure ------> FAILED
      |
      v
READY
      |
      v
PUBLISHED
~~~

The exact state names are product-specific. The important boundaries are:
- bytes are not trusted merely because an upload session finished;
- the system validates size, checksum, file signature and permitted media characteristics;
- media processing is retryable and idempotent;
- the service publishes only when the required outputs are complete and validated;
- a new video version must not accidentally mix old and new segments or manifests.

### Upload directly to object storage

A large video should usually not pass through a general application server as a single long request. The API creates an upload session and returns short-lived, scoped upload authorization. The client uploads bytes directly to object storage, often in multiple parts for large or unstable transfers.

A robust workflow:

1. The client requests an upload session.
2. The API authenticates the owner, checks quota and creates a video metadata row in UPLOADING.
3. The API creates a multipart upload or resumable upload session and returns narrowly scoped part-upload URLs.
4. The client uploads parts independently and retries only failed parts.
5. The client asks the API to finalize the upload, supplying the required part identifiers.
6. The backend verifies that the completed object exists and checks its size, checksum and metadata.
7. The source is placed in a quarantine or validation state until file inspection and malware/policy checks complete.
8. A database transaction changes the video state and writes a processing event to an outbox.
9. A relay publishes the event to the durable processing queue.

Multipart upload is useful because parts can be transferred independently and a failed part can be retried without restarting the whole object. Amazon S3's official guidance describes this behavior and recommends considering multipart uploads for objects around 100 MB or larger. That recommendation is specific to S3 guidance, not a universal threshold for all providers. See [S3 multipart upload overview](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html).

The authorization should be scoped to one object or upload session, a limited set of operations and a short validity period. Do not place permanent storage credentials in browser or mobile applications. A client-provided filename is untrusted metadata: generate a storage key and validate content independently.

### Why the outbox matters

Suppose the metadata transaction commits but publishing the transcode event fails. The video remains in UPLOAD_FINALIZED or QUEUED, yet no worker is told to process it. The reverse failure is also possible: an event is sent but the database transaction rolls back.

Write the video-state transition and an outbox event in the same database transaction. A relay publishes the event after commit. The relay may publish more than once, so the worker must be idempotent. A stable job key can include video ID, source version and processing profile.

Do not hold a database transaction open while transferring a multi-gigabyte file or running a long transcode. The database records state and durable intent; object storage and workers handle the bytes.

## Transcoding and Renditions

### What transcoding does

Transcoding decodes a source media stream and encodes it into a target representation. It can change codec, bitrate, resolution, frame rate, audio settings, container and other properties.

One uploaded video may need multiple renditions:
- a low-resolution, low-bitrate option for constrained networks;
- one or more middle-quality options for common devices and bandwidths;
- a higher-resolution option for capable screens and connections;
- audio-only or alternate audio tracks where the product supports them;
- subtitles, captions and thumbnails as separate outputs.

A single original file is not a good delivery format for every device and connection. A very high-bitrate original can use excessive bandwidth; a low-bitrate encode can look poor on a large display. Multiple renditions let the player choose an appropriate quality.

### A rendition ladder is a product decision

A simple illustrative ladder:

| Profile | Resolution | Average video bitrate assumption | Typical purpose |
|---|---:|---:|---|
| Low | 426 × 240 | 0.3 Mb/s | Constrained connection or small device |
| Standard | 854 × 480 | 0.8 Mb/s | Lower-bandwidth playback |
| HD | 1280 × 720 | 1.5 Mb/s | Common HD playback |
| Full HD | 1920 × 1080 | 3.0 Mb/s | Larger screens and stronger networks |
| High quality | 1920 × 1080 | 5.0 Mb/s | Higher-quality encode at the same resolution |

These rates are only teaching assumptions. A real ladder depends on source complexity, codec efficiency, frame rate, device support, quality targets, content type and cost. Two videos at the same resolution can require different bitrates to achieve similar perceived quality.

Encoding every source into every possible resolution and codec can multiply compute and storage costs. Start with the formats that the supported playback devices need. Measure playback failures, rebuffering, quality selection and per-minute encode cost before expanding the ladder.

### Codecs and compatibility

A codec compresses and decompresses media. Common video codec families include AVC/H.264, HEVC/H.265, VP9 and AV1. Audio uses separate codec choices. A codec that produces smaller files may require more encoding time or may not be supported by every target device.

The architecture should separate:
- the source media format;
- the video/audio codec of each output;
- the media container or segment format;
- the streaming protocol and manifest;
- device capability and playback selection.

Do not equate “MP4” with a codec. MP4 is a container format; it can carry different encoded streams. Likewise, a streaming manifest does not itself contain all video bytes.

### Keyframes and alignment

A keyframe is a frame that can be decoded without requiring earlier frames in the same way as dependent frames. Segment boundaries and rendition switching need compatible timing and random-access points. If rendition timelines are misaligned, a player may experience visible jumps, gaps or decoding errors when it changes quality.

The processing pipeline should verify:
- consistent duration and timestamps across renditions;
- decodable segment boundaries;
- expected codec and container metadata;
- audio/video synchronization;
- manifest references to existing segments;
- required captions, audio tracks and thumbnails;
- quality-control results before publication.

Transcode jobs should write to versioned output prefixes. If a job is retried, it must not leave a mixture of old and new outputs under a path that a published manifest already references.

## Packaging: HLS, DASH and Manifests

### What packaging adds

After encoding, a packager organizes the renditions into a streaming package. It creates media segments and a manifest that describes what the player can request.

**HTTP Live Streaming (HLS)** uses playlists to describe media and available variants. **MPEG-DASH** uses a Media Presentation Description (MPD) and segment information. Both enable delivery over ordinary HTTP infrastructure and can use CDNs. The current ISO/IEC 23009-1:2026 edition specifies DASH media presentation descriptions and segment formats for adaptive streaming over HTTP. See [ISO/IEC 23009-1:2026](https://www.iso.org/standard/23009-1).

Apple's HLS documentation describes playlists/index files and media segments, with a client selecting and downloading the relevant media resources. HLS supports live and prerecorded content and alternate bitrates. See [Apple's HLS overview](https://developer.apple.com/documentation/http-live-streaming) and [HLS authoring specification](https://developer.apple.com/streaming/hls-authoring-specification-for-apple-devices.html).

The package typically contains:
- a master or multivariant manifest listing available renditions;
- a media playlist or representation metadata for each rendition;
- ordered media segments;
- initialization data where required by the package format;
- optional audio, subtitle and caption tracks;
- encryption/key references when content protection is enabled.

A manifest is a control document. The media segments are the actual video and audio data. A player retrieves the manifest, selects a representation, downloads segments and continues as playback progresses.

### Adaptive bitrate selection

ABR is a feedback loop between the player and the media package. The player estimates available throughput, observes how much media is buffered and decides whether to request a higher or lower rendition for upcoming segments.

A simplified decision:
- if measured throughput and buffer health are comfortably above the selected rendition's needs, the player may step up;
- if throughput falls or the buffer is shrinking, it may step down;
- if the network recovers, it can increase quality gradually;
- if a rendition is unavailable or incompatible, it must select another supported representation.

Do not choose the highest bitrate on every request. A higher-quality segment that arrives too late can cause rebuffering, which is worse than a lower-quality segment that plays smoothly. The player, not the upload API, makes moment-to-moment playback choices.

ABR is not magic. A sudden bandwidth collapse can still cause stalls. Poorly aligned renditions, inaccurate bandwidth estimation, oversized segments, slow CDN misses or bad buffer policy can make quality switching unstable.

### Segment duration and latency trade-offs

Shorter segments can reduce the amount of media a player must wait for before it can request the next portion, and they can help reduce live latency. But they increase request frequency, manifest and packaging overhead and can affect encoding efficiency and CDN request cost. Longer segments reduce request overhead but can increase startup and switching delay and may be less suitable for low-latency live delivery.

Choose segment and part duration based on:
- whether the product is live or video-on-demand;
- startup and live-latency targets;
- player/device support;
- network variability;
- request overhead and CDN pricing;
- encoding and packaging constraints.

Do not copy one segment duration as a universal best practice.

## Object Storage and CDN Delivery

### Separate durable storage from hot delivery

Object storage is suitable for large source and derived media objects because it stores data by key and scales independently from application compute. The metadata database stores identifiers, versions, access policy and references to those object keys.

A CDN places or caches objects at edge locations closer to viewers. A cache hit serves the object from the edge; a cache miss retrieves it from the configured origin and may cache the object for later requests. Amazon CloudFront documentation describes this edge-to-origin flow and regional edge caches. See [How CloudFront delivers content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html).

The video player should request the manifest and segments from the delivery domain, not from a general-purpose application API that streams every byte. The application handles authorization and playback metadata; object storage and CDN carry the media bytes.

### Cache design and immutable names

Video segments are usually good CDN objects because the same bytes may be requested by many viewers. A robust strategy uses immutable, versioned object keys. For example, a video version could publish segments under a path that includes video ID and processing version. If the encoding changes, the version changes; cached old segments remain distinct and cannot accidentally satisfy a new manifest.

Use cache policies deliberately:
- immutable segments can have long cache lifetimes when their keys never change;
- manifests may need shorter lifetimes or versioned names depending on whether the content is live or on-demand;
- thumbnails can often be cached for a long time when versioned;
- access-control data must not be accidentally made public by a cache rule.

Cache keys affect correctness and hit ratio. Adding a unique viewer token to every object URL can fragment the CDN cache if the token becomes part of the cache key. But removing authorization from the cache key without enforcing access at an appropriate edge/origin boundary can expose private content. Design authorization and caching together: validate access using signed URLs/cookies, edge authorization or a controlled origin path, and ensure that only safe objects are shared across viewers.

Do not put secrets in public manifests. If the platform uses signed delivery, tokens must be scoped to the permitted asset or path and expire as intended. A cached object must not remain accessible to an unauthorised viewer merely because the first request was valid.

### Seeking, ranges and cache misses

Video players may request byte ranges or jump to a timestamp. The package and origin must support the playback format's access pattern. Segmented ABR generally requests selected media segments; a progressive download may use HTTP range requests against a larger object. These patterns have different caching and seeking behavior.

A cold segment miss may travel to the origin. Popular content can create a sudden origin request surge. CDN cache hit ratio, origin shield or equivalent regional cache, origin capacity and request coalescing can reduce pressure. Measure **byte hit ratio** as well as request hit ratio: a million small metadata hits do not offset a few large uncached media objects.

### Authorization and private media

Public media and private media should not use the same access policy by default. A user may be permitted to watch a private course video but not share its source URL publicly. Check access before issuing playback authorization and consider whether every manifest and segment request must be signed or otherwise validated.

A design should address:
- who can create a playback session;
- whether authorization expires during a long playback;
- whether signed URLs/cookies are scoped to one asset or collection;
- whether media is encrypted and whether a DRM system is required;
- how revoked users and deleted content are handled;
- whether cached objects can be reached only through the authorized delivery path.

CDN delivery is a performance architecture, not an authorization system by itself.

## Worked Example: Video Upload and Adaptive Playback

### Assumptions

Assume a platform receives 50,000 videos per day. Each source is four minutes long. The example rendition ladder has these average bitrates:

- 0.3 Mb/s
- 0.8 Mb/s
- 1.5 Mb/s
- 3.0 Mb/s
- 5.0 Mb/s

The sum of these rendition bitrates is 10.6 Mb/s. This simplified estimate assumes that all five full-duration video renditions are stored. It excludes audio, subtitles, thumbnails, packaging overhead, replication and storage metadata.

### Estimate derived storage

For a four-minute video:

\[
10.6 \text{ Mb/s} \times 240 \text{ s} \div 8 = 318 \text{ MB}
\]

This is about 318 MB of combined video rendition data per uploaded video using decimal units.

For 50,000 uploads per day:

\[
318 \text{ MB} \times 50{,}000 = 15{,}900{,}000 \text{ MB}
\]

That is approximately **15.9 TB per day** of derived video rendition data. A 30-day retention window would contain about:

\[
15.9 \text{ TB/day} \times 30 = 477 \text{ TB}
\]

This is not a complete storage forecast. Add source media, audio, subtitles, thumbnails, replicated copies, unfinished uploads, failed/retried outputs, packaging overhead and retention/expiry policies. The calculation simply shows why a seemingly small average upload can create large derived storage.

### Estimate delivery egress

Assume 500,000 viewers are concurrently receiving media at an average selected bitrate of 2 Mb/s:

\[
500{,}000 \times 2 \text{ Mb/s} = 1{,}000{,}000 \text{ Mb/s}
\]

That is approximately **1 Tb/s** of aggregate viewer delivery bandwidth before protocol overhead and traffic distribution effects.

If the CDN achieves a 95% **byte** hit ratio for this workload, roughly 5% of those bytes would need to be fetched from origin:

\[
1 \text{ Tb/s} \times 0.05 = 50 \text{ Gb/s}
\]

This 50 Gb/s is an illustrative origin egress estimate under the stated byte-hit assumption. It is not a provider guarantee or a complete network plan. Cache misses may be bursty, regional distribution may be uneven and the cache hit ratio for one title may differ from the overall platform.

### End-to-end workflow

1. The uploader requests a video session and receives scoped upload authorization.
2. The client transfers the source file directly to object storage, retrying failed parts.
3. The upload-finalization API validates object identity, size and checksum, then moves the video into quarantine/validation.
4. A media inspection worker checks the file signature, duration, codecs and supported constraints.
5. The video metadata transaction writes a processing event to the outbox.
6. A processing worker claims the job using an idempotent key based on video ID, source version and profile.
7. The worker transcodes the source into the selected bitrate/resolution ladder.
8. A packager produces HLS and/or DASH manifests and segments, plus required audio, caption and thumbnail outputs.
9. A quality-control stage checks that manifests refer to existing, correctly versioned segments and that the expected profiles are present.
10. The metadata state changes to READY/PUBLISHED only when the product's required outputs are complete.
11. The playback API authorizes the viewer and returns a manifest URL or playback session.
12. The player downloads the manifest and segments from the CDN, switching renditions as network and buffer conditions change.

### Failure analysis

- **Upload stops midway:** keep the upload session resumable within its expiry policy; clean up abandoned multipart uploads.
- **Upload finalization is retried:** the upload session ID and source version make finalization idempotent.
- **Transcode worker crashes:** release/reclaim the job lease; retry with the same idempotent job key and versioned outputs.
- **One rendition fails:** either retry that profile or publish only if the product explicitly allows a reduced minimum ladder. Do not point the manifest at a missing object.
- **Manifest is published before segments exist:** publication must wait for output validation; a manifest should never reference incomplete paths.
- **CDN miss overloads origin:** use origin capacity limits, regional shield/cache, request coalescing and workload-aware rollout.
- **Private access is revoked:** reject new playback sessions and ensure delivery authorization expires or is invalidated according to the product's security model.
- **A new video version is processed:** publish a new immutable path and update metadata; do not overwrite keys that old manifests still reference.

## Part Two — Search Index Ingestion and Autocomplete

## Search Has a Source of Truth and a Derived Index

### Why not query the primary database on every keystroke?

A video catalogue may have millions of titles, descriptions, tags, creators and categories. Searching the primary transactional database for every partial input can add CPU load to a system whose main job is creating and updating the catalogue. It can also make ranking, typo handling, language analysis and prefix matching harder.

A search engine stores a derived representation optimized for retrieval. It may include normalized text, tokens, prefixes, synonyms, popularity features and filters. The primary catalogue database remains authoritative for ownership, visibility and canonical metadata.

A search result can be stale. The index may not yet contain the latest title, or it may still contain a record that was just hidden or deleted. The system must treat search as a discovery layer and revalidate critical permissions and current state before returning protected content or opening it.

### Search indexing pipeline

A robust ingestion flow:

1. A creator creates, edits, publishes, hides or deletes a catalogue record.
2. The catalogue database transaction updates the canonical record and writes an outbox event.
3. A relay publishes the event to a durable stream or queue.
4. Search consumers normalize and transform the record into a search document.
5. Consumers write the document to the search index using a stable document ID and source version.
6. Deletes and visibility changes produce tombstones or explicit deletion events.
7. The search engine refreshes its index so updates become visible to queries.
8. The service measures source-to-search visibility lag and retries failed events.

The pipeline should support replay and rebuild. If the index is lost, it should be possible to re-create it from canonical records and a consistent change stream or snapshot plus changes. Search documents are derived, not the sole copy of the content.

### A catalogue document model

A simplified search document for a video might contain:

~~~json
{
  "video_id": "video-123",
  "title": "System Design Foundations",
  "title_suggest": "System Design Foundations",
  "description": "An introduction to scalable systems",
  "creator_id": "creator-42",
  "category_ids": ["backend", "architecture"],
  "language": "en",
  "visibility": "public",
  "status": "published",
  "popularity_score": 0.82,
  "updated_at": "2027-01-01T10:00:00Z",
  "source_version": 17
}
~~~

The search document contains fields needed for discovery and ranking. Avoid indexing every field in the transactional record. Index only the fields required for search and filtering, and minimize personal or sensitive information.

A search engine mapping should distinguish:
- exact IDs and category/status filters;
- analyzed full text for title/description;
- a prefix or autocomplete field;
- numeric/date features used for ranking;
- version and deletion state used during ingestion.

A stable document ID (such as video ID) makes update operations target one document rather than creating duplicates. A monotonic source version helps prevent an older event from overwriting a newer representation.

## Search Index Ingestion and Freshness

### The search index is near-real-time, not necessarily transactionally current

Many search engines buffer documents and make them visible to search after a refresh. In OpenSearch, indexing writes data to a translog and in-memory buffers; refresh makes those operations searchable. The documented default refresh behavior is generally periodic rather than requiring the application to force a refresh for every write. See the [OpenSearch Refresh API documentation](https://docs.opensearch.org/latest/api-reference/index-apis/refresh/).

This creates a freshness window:
- the canonical database transaction may commit;
- the outbox relay may take time to publish;
- the search consumer may wait behind a backlog;
- the search index may wait for refresh before the new document is searchable.

Measure the total time from canonical update to searchable visibility. Do not assume a successful index-write response means that every search request can already see the change.

Frequent explicit refreshes can consume resources and reduce indexing efficiency. Use automatic refresh where possible. If one workflow truly needs to wait for a document to become searchable, use the search engine's documented wait-for-refresh mechanism or a bounded application strategy rather than forcing a cluster-wide refresh after every catalogue event.

### Duplicate and out-of-order events

At-least-once delivery means a consumer may process the same catalogue event more than once. Use stable document IDs and idempotent index operations.

More subtly, event 17 may be processed before delayed event 16. If event 16 blindly overwrites the search document, the index moves backwards. Include a source version and reject stale updates. For deletes, store a tombstone/version or use a deletion policy that prevents a delayed old update from resurrecting the document.

When an event fails repeatedly:
- retry with bounded backoff;
- route poison records to a dead-letter queue;
- preserve enough event identity to replay safely;
- alert on oldest event age and per-partition lag;
- provide an operator-controlled replay or rebuild procedure.

Do not silently drop a catalogue event because the search cluster was unavailable for a few minutes.

### Reindexing and index aliases

Search mappings and analyzers sometimes need to change. Rebuilding a live index in place can create downtime or inconsistent search behavior.

A safer migration:
1. Create a new versioned index with the new mapping/analyzer.
2. Take a canonical snapshot or reindex from the existing source.
3. Replay changes that occurred during the snapshot.
4. Validate document counts, sample queries, ranking, filters and freshness.
5. Switch a stable read alias to the new index after validation.
6. Keep the old index temporarily for rollback.
7. Delete the old index only after the rollback window and operational checks.

OpenSearch index aliases can provide a stable logical name while the backing index changes, including for no-downtime reindexing workflows. See [OpenSearch index aliases](https://docs.opensearch.org/latest/im-plugin/index-alias/).

## Prefix Lookup and Autocomplete

### What autocomplete is trying to do

Autocomplete returns a small set of likely completions while the user is still typing. If a user types "sys", the UI may suggest "System Design Foundations", "System Design Interview" and "Systems Programming".

Autocomplete is not the same as full-text search:
- autocomplete emphasizes prefixes, completion and short response lists;
- full-text search handles multiple terms, ranking, filters, phrase matching and broader information retrieval.

The UI should not call a full expensive search workflow for every keystroke without limits. It should debounce input, require a useful minimum prefix where appropriate, cancel or ignore stale requests and render only the latest response.

### Four common prefix approaches

OpenSearch documents several autocomplete approaches, including prefix matching, edge n-gram matching, completion suggesters and search-as-you-type. Prefix matching works at query time; the other options prepare structures at index time. See [OpenSearch autocomplete methods](https://docs.opensearch.org/latest/search-plugins/searching-data/autocomplete/).

| Method | How it works | Strength | Cost or limitation |
|---|---|---|---|
| Prefix matching | Query-time prefix operation on an indexed field | Simpler data model and no extra prefix tokens | Query expansion can be expensive for very broad prefixes |
| Edge n-grams | Index beginning substrings such as s, sy, sys | Fast partial-token retrieval | Larger index and analyzer configuration complexity |
| Search-as-you-type | Specialized field creates prefix/infix subfields | Convenient for multiword partial input | Extra index structures and storage |
| Completion suggester | Prepares suggestion inputs for completion lookup | Useful for curated phrase suggestions and weighted entries | Less flexible for arbitrary filtering and full document retrieval |

An **edge n-gram** is a token formed from the beginning of a word. For "system", example edge prefixes could include "sy", "sys", "syst" and "system", depending on configured minimum and maximum lengths. It does not need to store every arbitrary substring.

The search_as_you_type field type creates additional subfields for matching partial terms and phrase-like input. A completion suggester is useful when a product maintains a curated suggestion vocabulary. Choose based on query shape, language, index size, typo requirements, filtering and ranking—not just whichever feature name sounds fastest.

### Example OpenSearch mapping

An illustrative mapping:

~~~json
PUT videos-v1
{
  "mappings": {
    "properties": {
      "video_id": { "type": "keyword" },
      "title": {
        "type": "text",
        "fields": {
          "suggest": {
            "type": "search_as_you_type",
            "max_shingle_size": 3
          }
        }
      },
      "category_ids": { "type": "keyword" },
      "visibility": { "type": "keyword" },
      "status": { "type": "keyword" },
      "popularity_score": { "type": "float" },
      "updated_at": { "type": "date" },
      "source_version": { "type": "long" }
    }
  }
}
~~~

This example uses the search_as_you_type field as the primary autocomplete representation. It does not also build an edge-ngram field; these are alternative indexing strategies. If query patterns or measurements justify a custom edge-ngram field, define a separate analyzer and attach it to an explicit text field. Do not maintain overlapping prefix indexes without measuring their additional storage, merge work and refresh cost.

### Query and ranking

A query for "sys des" may match a document titled "System Design Foundations". A query can use a bool-prefix style multi-field match or a prefix query, then apply filters and a ranking policy.

An illustrative search-as-you-type query:

~~~json
GET videos-v1/_search
{
  "size": 8,
  "query": {
    "bool": {
      "must": [
        {
          "multi_match": {
            "query": "system des",
            "type": "bool_prefix",
            "fields": [
              "title.suggest",
              "title.suggest._2gram",
              "title.suggest._3gram"
            ]
          }
        }
      ],
      "filter": [
        { "term": { "visibility": "public" } },
        { "term": { "status": "published" } }
      ]
    }
  }
}
~~~

The visibility and status filters are only an example for a public catalogue. A private or tenant-scoped product needs its own authorization filters, and a search hit may still require a current canonical authorization check before the user is given a playback URL.

A practical ranking approach could:
1. boost exact title prefix matches;
2. boost matches at the start of a title over matches later in the description;
3. apply category/language/visibility filters;
4. use a bounded popularity or quality signal;
5. decay stale popularity so an old trend does not dominate forever;
6. return a small number of suggestions, such as 5–10;
7. use a stable tie-breaker so the result order does not jump unnecessarily.

The ranker should not be popularity-only. A popular title that barely matches a prefix should not always outrank an exact title match. A highly relevant but private result must not be shown to an unauthorized user.

Use query normalization carefully: case folding, whitespace and punctuation handling, language-specific tokenization, diacritics and transliteration can affect matching. Do not assume one analyzer works equally well for every language. For a multilingual product, choose language-aware analyzers and test with real query samples.

### UI behavior is part of the system

Autocomplete's latency includes network round trips, query processing, rendering and any debounce delay. A reasonable product might wait around 150–250 ms after the last keystroke before issuing a request, but this is an initial tuning value, not a standard. The best debounce depends on typing speed, mobile networks and the latency objective.

Useful client behavior:
- wait until the query has a useful minimum length;
- debounce rapid keystrokes;
- cancel or ignore responses for an older query sequence;
- avoid sending duplicate normalized queries;
- cap the number of results;
- show a loading or no-results state clearly;
- support keyboard and screen-reader navigation;
- do not expose query histories or personal suggestions to other users.

A result for "sys" can arrive after the user has already typed "system design". The client should compare a request/query sequence or exact normalized query before displaying a response. The latest query wins.

## End-to-End Architecture

Video processing and search indexing can be represented as two separate pipelines:

~~~text
VIDEO PIPELINE
Uploader
   |
   v
Upload API -> scoped upload session
   |
   v
Object storage: source media
   |
   v
Finalize / validate / quarantine
   |
   v
Metadata DB + transactional outbox
   |
   v
Processing queue -> probe -> transcode -> package -> quality checks
   |
   v
Versioned renditions + manifests + segments in object storage
   |
   v
READY / PUBLISHED metadata
   |
   v
Playback authorization -> manifest URL
   |
   v
CDN edge cache -> player selects and downloads segments


SEARCH PIPELINE
Catalogue API
   |
   v
Canonical catalogue DB + transactional outbox
   |
   v
Change stream / durable queue
   |
   v
Normalize -> transform -> version check -> bulk index
   |
   v
Search index refresh
   |
   v
Autocomplete / full-text query API
   |
   v
Filter -> rank -> bounded suggestions -> client
~~~

Do not share one consumer group or queue partition across video transcoding and search indexing merely because both are asynchronous. Transcoding is resource-intensive CPU/GPU/media work and can run for a long time. Search indexing is a high-volume document transformation and refresh workload. Separate resource pools, priorities, retries and scaling metrics prevent one from starving the other.

### Core APIs

An illustrative API contract:

| Method and path | Purpose | Important behavior |
|---|---|---|
| POST /v1/videos/upload-sessions | Start upload | Authenticate, check quota and create scoped upload session |
| POST /v1/videos/{videoId}/complete | Finalize upload | Verify completed object, checksum and source version |
| GET /v1/videos/{videoId}/status | Read processing state | Owner or authorized operator; do not claim READY prematurely |
| GET /v1/videos/{videoId}/playback | Create playback session | Recheck visibility and return authorized manifest access |
| GET /v1/search/suggest?q=... | Autocomplete | Normalize, debounce client-side, enforce query/result limits |
| GET /v1/search?q=... | Full-text search | Apply authorization filters, ranking and pagination |
| POST /v1/catalogue/{id}/publish | Publish catalogue record | Update canonical DB and transactional outbox in one transaction |

The API should not return raw storage credentials. It should not expose private search documents or allow a client to select another owner's video by guessing an ID. Search-result visibility should be revalidated where a stale index could otherwise reveal a hidden record.

### Failure ownership

| Component | Owns | Must not become |
|---|---|---|
| Catalogue/video metadata DB | Canonical ownership, visibility and lifecycle state | A store for large media bytes |
| Object storage | Source and generated media objects | The authority for user permissions |
| Transcode workers | Encoded renditions and packaging outputs | The synchronous upload request path |
| CDN | Cached delivery of authorized media objects | The system of record for publication state |
| Outbox and event stream | Durable work propagation and replay | Proof that processing/search is complete |
| Search index | Derived documents optimized for retrieval | The authority for canonical content or access |
| Search API | Filtering, ranking and bounded result responses | An unbounded direct database scan on every keypress |

## Search Worked Example: Prefix Index and Update Propagation

### Assumptions

A learning-video catalogue contains 8 million published records. The product receives 30,000 autocomplete requests per second at peak. Catalogue changes occur continuously, but it is acceptable for ordinary title changes to become searchable within a measured short freshness window. Restricted or deleted content must not remain visible just because the search index is lagging.

These numbers are teaching assumptions, not measured traffic for a real service.

### Ingestion design

1. The canonical catalogue transaction updates a video title, visibility or publication status and writes a versioned outbox event.
2. The relay publishes the event to the catalogue-search stream.
3. Search consumers batch compatible operations and transform the record into a compact search document.
4. The consumer checks the source version and uses a stable document ID to create or update the document.
5. The search engine refresh makes the indexed change visible to subsequent queries.
6. The service records event-to-searchable lag and alerts when the freshness budget is breached.
7. A deletion or privacy change writes a versioned tombstone/deletion event; stale events cannot resurrect an earlier public version.

### Query path

A client types "sys":
1. The UI waits for its debounce interval and sends the normalized prefix.
2. The API authenticates the user and applies locale/region/product context.
3. The search engine retrieves prefix candidates from the autocomplete field.
4. Visibility/status filters remove non-public or unauthorized candidates.
5. Ranking boosts exact title prefixes and sensible quality/popularity signals.
6. The service returns at most a small suggestion list with stable IDs and display-safe fields.
7. The client ignores the response if a newer query has already been sent.

A later query "system des" should yield narrower results. It should not require scanning all 8 million catalogue documents in application code.

### Back-of-the-envelope query load

At 30,000 requests per second, each request returning 8 results:

\[
30{,}000 \times 8 = 240{,}000
\]

The service returns up to 240,000 suggestion records per second at peak, before cache hits and result-size variations. This is not the same as 240,000 unique catalogue documents; the same popular suggestion may appear repeatedly.

A small response count does not mean the backend performs only eight units of work. It may search shards, evaluate filters, merge candidates and rank a larger internal set. Load testing should use realistic prefixes: very common one- or two-character prefixes are often more expensive than selective longer prefixes.

### What to measure

- autocomplete p50/p95/p99 latency and timeout rate;
- query volume by prefix length and language;
- candidate count before and after visibility filters;
- search shard CPU, memory, queue and merge pressure;
- cache hit ratio by normalized query;
- index ingestion lag from database commit to searchable visibility;
- event retries, stale-version rejection and dead-letter count;
- index document count compared with canonical published records;
- empty-result, click-through and reformulation rates;
- privacy/deletion propagation delay.

A high cache hit rate is not always good if it returns stale or unauthorized results. Measure usefulness and safety alongside latency.

## Failure Handling and Recovery

### Video pipeline failures

| Failure | Unsafe response | Safer design |
|---|---|---|
| Source upload incomplete | Treat the partial object as complete | Finalization checks and upload-session state |
| File passes extension check but is malformed | Start expensive transcode blindly | Inspect file signature, probe media and validate limits |
| Duplicate transcode event | Create competing output versions | Idempotent job key and versioned output prefix |
| One output profile fails | Publish manifest with a missing rendition | Retry profile or apply an explicitly allowed minimum ladder |
| Worker crashes during packaging | Leave a partially written manifest as current | Write temporary/versioned outputs and publish manifest only after validation |
| CDN cache miss overloads origin | Let every request overload origin | Regional cache/origin shielding, request coalescing and origin limits |
| Content is made private | Leave old public delivery path indefinitely usable | Revoke/expire authorization and update delivery policy; version and purge where required |

### Search pipeline failures

| Failure | Unsafe response | Safer design |
|---|---|---|
| Outbox relay is unavailable | Lose the catalogue change | Durable outbox and relay retry |
| Duplicate event | Duplicate search document | Stable document ID and idempotent update |
| Old event arrives late | Overwrite newer title/visibility | Source-version check or external versioning |
| Search cluster is unavailable | Block catalogue writes | Commit canonical DB state; queue indexing work |
| Index refresh is delayed | Claim an update is immediately searchable | Expose/measure search freshness and tolerate bounded lag |
| Index mapping needs change | Rebuild live index in place | New versioned index, validate and switch alias |
| Delete event is delayed | Show deleted/restricted item | Revalidate sensitive visibility on read and use versioned tombstones |
| Poison document repeatedly fails | Block the whole consumer partition forever | Bounded retry, dead-letter and controlled replay |

### Safe degraded behavior

For video:
- preserve the uploaded source and processing state;
- retry failed jobs from a known stage;
- expose READY only when required outputs pass checks;
- allow a lower supported rendition if the product policy explicitly permits partial availability;
- return a clear playback-unavailable state when no valid manifest exists.

For search:
- serve a small, safe cached suggestion set only if its visibility rules remain valid;
- fall back to simpler title-prefix retrieval if the main ranking component is unavailable and the fallback is bounded;
- return a clear empty or temporarily unavailable response rather than an unbounded primary database scan;
- apply current visibility authorization before returning a protected result.

Do not let a search outage block catalogue writes. Do not let a CDN outage cause the application API to read every segment from the primary metadata database. Protect the authoritative systems from failure amplification.

## Security, Privacy and Abuse Controls

### Video security

- Authenticate upload owners and check quota before issuing upload sessions.
- Use scoped, short-lived upload authorization; never expose long-lived storage keys.
- Validate media content independently from filename and extension.
- Quarantine untrusted sources; apply malware and content-policy checks appropriate to the product.
- Prevent arbitrary public object listing and keep storage buckets private by default.
- Authorize playback sessions and protect manifests, segments and keys.
- Use TLS for upload and delivery.
- Define retention and deletion for source, rendition, thumbnail and abandoned multipart objects.
- Rate-limit uploads and playback-session creation; protect processing queues against abuse.
- Keep access tokens and private media URLs out of logs.

### Search security

- Index only the fields needed for retrieval and ranking.
- Do not index sensitive profile data merely because the search engine supports it.
- Apply visibility, moderation, tenant and locale filters.
- Revalidate current authorization before returning a protected record or issuing a playback URL.
- Prevent query abuse using request limits, minimum prefix lengths where appropriate, per-user quotas and result caps.
- Escape or safely render user-controlled titles and snippets in the UI.
- Protect index-management APIs and restrict direct access to the search cluster.
- Define retention and deletion propagation for removed catalogue records.

Search relevance must not override access rules. A private video that scores highly is still not eligible for a public suggestion.

## Practical Activity

Design both a video platform and a video-catalogue autocomplete service under these exercise assumptions:

**Video workload**
- 50,000 uploads per day;
- average duration 4 minutes;
- total encoded rendition bitrate 10.6 Mb/s per video across the selected ladder;
- 500,000 concurrent viewers at an average selected bitrate of 2 Mb/s;
- CDN byte hit ratio target used for estimation: 95%.

**Search workload**
- 8 million published catalogue records;
- 30,000 autocomplete requests per second at peak;
- at most 8 suggestions per response;
- catalogue updates must become searchable within a defined freshness objective;
- deletion and privacy changes must not remain publicly visible because of a stale index.

These are teaching assumptions, not service benchmarks.

### Deliverables

1. Draw the upload, validation, processing, packaging and playback paths.
2. Define video lifecycle states and identify when a video becomes READY.
3. Choose a rendition ladder and explain device, bandwidth, quality and cost trade-offs.
4. Choose HLS, DASH or both for the target device ecosystem and explain the role of manifests and segments.
5. Estimate daily rendition storage, 30-day storage and peak aggregate egress.
6. Explain CDN byte hit ratio, cache keys, immutable object paths and private-media authorization.
7. Draw the canonical catalogue-to-search-index pipeline, including outbox, consumer, version check and refresh.
8. Choose an autocomplete method: prefix matching, edge n-gram, search-as-you-type or completion suggester. Explain the index-size and query-cost trade-off.
9. Define ranking signals, filtering and stale-result handling.
10. Write failure tests for duplicate transcode jobs, missing segments, late catalogue events, deleted videos, slow index refresh and CDN origin overload.
11. Identify at least six user-impact metrics for each pipeline and one freshness alert for search.

### Review Questions

- Why is an uploaded source not automatically a playable video?
- Why does a streaming player need multiple renditions?
- Why should media segments use immutable versioned object names?
- How can a CDN improve both origin load and viewer latency?
- What is the difference between a request cache-hit ratio and a byte cache-hit ratio?
- Why must the search index be rebuildable from canonical data?
- Why can an index write succeed while the new document is still not searchable?
- What is the trade-off between query-time prefix matching and index-time edge n-grams?
- How can a deleted document reappear if old events are processed out of order?
- Why must current visibility be checked even when a search index already filtered results?

## Common Mistakes and Misconceptions

- **Serve the original upload directly to every viewer.** Devices and networks differ. Produce a tested set of renditions and let a compatible player adapt.
- **Confuse transcoding with packaging.** Transcoding encodes media; packaging creates streaming manifests and segments. Both are needed in a segmented ABR workflow.
- **Publish a manifest before its segments exist.** A valid playlist that references missing objects still fails playback. Validate all required outputs before publication.
- **Store all media through the application server.** This wastes application bandwidth and request capacity. Transfer directly to object storage using scoped upload authorization.
- **Use one mutable object key for every processing attempt.** A retry can overwrite outputs that an older manifest still references. Use immutable versioned paths.
- **Assume a CDN makes private content private.** A CDN is a cache and delivery layer. Authorization must be designed into the manifest/segment access path.
- **Optimize only request cache-hit ratio.** A byte hit ratio better reflects the impact of large media objects on origin bandwidth.
- **Treat a search index as the source of truth.** Indexes can lag or be rebuilt. Canonical catalogue records own content and permissions.
- **Force a search refresh after every update.** Frequent refreshes can consume resources. Use normal refresh behavior and an explicit wait mechanism only where needed.
- **Index every possible text field and every prefix.** This increases index size, merge work and memory pressure. Index the query shapes that the product actually uses.
- **Rank only by popularity.** Exact relevance, freshness, quality and visibility matter. A popular but weakly matching result should not automatically win.
- **Trust stale search filters for access control.** A record can be hidden or deleted after indexing. Revalidate protected visibility before disclosure.
- **Send one old event after a new event and overwrite the document.** Use source versions or equivalent ordering controls to prevent search state moving backward.

## Knowledge Check With Answer Guidance

1. **Why separate source media from metadata?** The media is large binary data with a different access pattern and scaling requirement. Metadata holds ownership, status, visibility, versions and object references.
2. **What does transcoding create?** Encoded outputs such as different resolutions, bitrates or codecs. It does not by itself produce the complete streaming manifest/package.
3. **What does a manifest do?** It describes available media variants and/or segments so a player can request the appropriate resources.
4. **How does ABR help?** A player can choose among encoded renditions based on measured network throughput, buffer health and device capability, reducing the chance that one fixed bitrate fails for everyone.
5. **Why use a CDN?** It serves cached objects closer to viewers and reduces repeated origin requests and origin bandwidth.
6. **Why version media object keys?** Immutable paths prevent cached old bytes from being confused with new processing output and allow safe manifest cutover.
7. **What is a search index?** A derived structure optimized for retrieval. The canonical database remains the authority for content and access rules.
8. **Why is search freshness not immediate?** Events need to propagate and the index may need a refresh before the new document becomes searchable.
9. **What is the main edge n-gram trade-off?** It can make prefix lookup fast by preparing partial tokens at index time, but increases index size and requires careful analyzer configuration.
10. **How should out-of-order search updates be handled?** Use stable IDs and source versions so an older event cannot overwrite a newer document or resurrect a deleted record.
11. **Why not force refresh after each catalogue change?** Refresh operations have resource cost and can reduce cluster efficiency. Use periodic refresh or wait-for-refresh behavior for bounded workflows that need it.
12. **Can a high-ranked search result bypass access policy?** No. Visibility and authorization rules take precedence over relevance and should be rechecked for protected content.

## Assessment and Expected Learning Outcome

Submit a design package containing:
- a video upload and processing state machine;
- source/derived object storage layout and versioning policy;
- rendition ladder and packaging/manifest decision;
- playback/CDN architecture and private-content authorization;
- storage and egress estimates with explicit assumptions;
- catalogue source-of-truth model and search-index ingestion flow;
- idempotent update/delete handling with source versions;
- autocomplete method, query contract and ranking/filter policy;
- failure analysis, recovery plan and operational metrics.

A strong submission explains why video delivery and autocomplete need separate pipelines, identifies which data is authoritative, estimates the dominant capacity costs and protects playback/search correctness under retries, stale caches and partial failure.

## Glossary

- **Transcoding:** Decoding and re-encoding media into a target format or profile.
- **Rendition:** One encoded representation of a media asset, often at a specific resolution and bitrate.
- **Adaptive bitrate streaming:** Playback method in which a compatible client can switch among renditions as network and buffer conditions change.
- **HLS:** HTTP Live Streaming, an HTTP-based streaming protocol that uses playlists and media segments.
- **MPEG-DASH:** Dynamic Adaptive Streaming over HTTP, an international standard describing media presentation information and segments.
- **Manifest:** A playlist or description that tells a player which streams or media segments are available.
- **Segment:** A bounded media object that carries a portion of a stream.
- **Codec:** An encoder/decoder technology used to compress and decompress audio or video.
- **Container:** A file/media packaging format that can contain encoded audio, video and metadata streams.
- **CDN:** Content delivery network that caches and serves content from edge locations closer to viewers.
- **Origin:** The authoritative storage or service from which a CDN retrieves an object on a cache miss.
- **Byte hit ratio:** The proportion of requested bytes served by cache rather than origin.
- **Search index:** A derived data structure optimized for text and filter retrieval.
- **Autocomplete:** A query experience that returns likely completions while a user types.
- **Prefix matching:** Matching a query's incomplete final term against the beginning of indexed terms.
- **Edge n-gram:** A token created from the beginning of a term to support partial-word matching.
- **Search-as-you-type:** A specialized field representation that supports partial query matching using additional indexed subfields.
- **Completion suggester:** A specialized search structure for returning prepared suggestion phrases.
- **Refresh:** An index operation that makes newly indexed documents visible to search.
- **Index alias:** A stable logical name that can point to one or more versioned backing indexes.
- **Source version:** A monotonic canonical-record version used to prevent stale events overwriting newer indexed state.
- **Transactional outbox:** A durable event record written in the same database transaction as a business-state change.
- **Idempotent consumer:** A worker that can process the same logical event more than once without creating additional logical effects.

## Further Reading

- Apple Developer Documentation, *HTTP Live Streaming*: https://developer.apple.com/documentation/http-live-streaming
- Apple, *HTTP Live Streaming Authoring Specification for Apple Devices*: https://developer.apple.com/streaming/hls-authoring-specification-for-apple-devices.html
- ISO, *ISO/IEC 23009-1:2026 — Dynamic Adaptive Streaming over HTTP (DASH)*: https://www.iso.org/standard/23009-1
- MPEG, *MPEG-DASH standard overview*: https://www.mpeg.org/standards/MPEG-DASH/
- Amazon S3, *Uploading and Copying Objects Using Multipart Upload*: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html
- Amazon CloudFront, *How CloudFront Delivers Content*: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html
- Amazon CloudFront, *Caching and Availability*: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ConfiguringCaching.html
- AWS Elemental MediaConvert, *Output Groups and Adaptive Bitrate Packages*: https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html
- OpenSearch, *Autocomplete*: https://docs.opensearch.org/latest/search-plugins/searching-data/autocomplete/
- OpenSearch, *Refresh Index API*: https://docs.opensearch.org/latest/api-reference/index-apis/refresh/
- OpenSearch, *Index Aliases*: https://docs.opensearch.org/latest/im-plugin/index-alias/

## Topic-Specific Visual

![Design Video Streaming and Search/Autocomplete: Media and search pipelines before fast delivery/retrieval.](../assets/svg/03-design-video-streaming-and-search-autocomplete.svg)

**Figure 21.3:** Follow the media path from source ingestion through processing, rendition storage and edge delivery. The same figure also introduces the search path: an ingestion step prepares a derived index before the playback or query path serves the user. The two branches share asynchronous transformation and derived-state concepts, but should retain separate compute, storage and freshness policies.

## Status

Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection, repository checks and preview integration remain outstanding. Unpublished.
