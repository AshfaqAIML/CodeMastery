---
chapter_id: DBMS-CH02
chapter_number: 2
title: "How Databases Store Data"
course_id: DBMS
status: completed
difficulty: "beginner"
order: 2
---

# Chapter 2 — How Databases Store Data

## Chapter Overview

Open the storage engine: pages, records and the buffer pool — the machinery behind every query you will ever write.

## Why This Chapter Matters

This chapter builds directly on What a DBMS Is (Chapter 1). Open the storage engine: pages, records and the buffer pool — the machinery behind every query you will ever write. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain the page model and why databases never read 'a row' from disk.
- Explain record layout, headers and the cost of variable-length fields.
- Connect CREATE TABLE to the files and pages it creates.
- Explain how a database caches pages and why repeated reads are much faster.

## Prerequisites

Chapter 1 (What a DBMS Is). Each lesson below states its own starting point.

## Chapter Concepts

1. pages and files
2. record layout
3. disk vs memory
4. buffering

## Lessons

1. [From Files to Pages](./lessons/01-from-files-to-pages.md) — status: completed
2. [Rows and Records on Disk](./lessons/02-rows-and-records-on-disk.md) — status: completed
3. [How Tables Live on Disk](./lessons/03-how-tables-live-on-disk.md) — status: completed
4. [The Buffer Pool, Gently](./lessons/04-the-buffer-pool-gently.md) — status: completed

## Practical Activities

Learners calculate rows per page, predict page reads for a scan, trace table definitions to product-specific storage, and simulate cache hits, misses, evictions and dirty-page flushing.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain the page model and why databases never read 'a row' from disk?
- Can you, in your own words and without notes, explain record layout, headers and the cost of variable-length fields?
- Can you, in your own words and without notes, connect CREATE TABLE to the files and pages it creates?
- Can you, in your own words and without notes, explain how a database caches pages and why repeated reads are much faster?

## Key Takeaways

- Database pages group records into storage units; a query can return one row while the engine works with a whole page.
- Stored records can include headers, null indicators, variable-length metadata and values stored outside the main record.
- SQL tables and indexes map to product-specific files, relation structures and tablespaces; they are not universally one file each.
- Buffer pools keep reusable page copies in memory; hits, misses and eviction affect the work needed to access data.
- Dirty pages contain changes that must be safely written before their buffers can be reused.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
