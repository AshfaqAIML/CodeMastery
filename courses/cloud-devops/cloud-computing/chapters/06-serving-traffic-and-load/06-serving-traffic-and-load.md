---
chapter_id: CLOUD-COMPUTING-CH06
chapter_number: 6
title: "Serving Traffic and Load"
course_id: CLOUD-COMPUTING
status: planned
difficulty: "beginner"
order: 6
---

# Chapter 6 — Serving Traffic and Load

## Chapter Overview

Put the system in front of users: load balancers, DNS, content delivery and the firewalls that guard the door.

## Why This Chapter Matters

This chapter builds directly on Data in the Cloud (Chapter 5). Put the system in front of users: load balancers, DNS, content delivery and the firewalls that guard the door. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Distribute traffic across healthy instances and watch unhealthy ones leave rotation.
- Route users to the nearest edge and cache static content globally.
- Allow exactly the needed traffic and nothing more.
- Connect services privately and understand what never needs a public address.

## Prerequisites

Chapter 5 (Data in the Cloud). Each lesson below states its own starting point.

## Chapter Concepts

1. load balancing
2. DNS and CDN
3. security groups and firewalls
4. private connectivity

## Lessons

1. [Load Balancers](./lessons/01-load-balancers.md) — status: planned
2. [DNS and Content Delivery](./lessons/02-dns-and-content-delivery.md) — status: planned
3. [Firewalls and Security Groups](./lessons/03-firewalls-and-security-groups.md) — status: planned
4. [Private Connectivity](./lessons/04-private-connectivity.md) — status: planned

## Practical Activities

Learners stand a small service behind a load balancer with a CDN in front, then run a scripted traffic spike against it.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, distribute traffic across healthy instances and watch unhealthy ones leave rotation?
- Can you, in your own words and without notes, route users to the nearest edge and cache static content globally?
- Can you, in your own words and without notes, allow exactly the needed traffic and nothing more?
- Can you, in your own words and without notes, connect services privately and understand what never needs a public address?

## Key Takeaways

- load balancing — taught, practised and checked in this chapter.
- DNS and CDN — taught, practised and checked in this chapter.
- security groups and firewalls — taught, practised and checked in this chapter.
- private connectivity — taught, practised and checked in this chapter.

## Further Reading

- AWS Well-Architected Framework (docs.aws.amazon.com/wellarchitected) — provider-neutral in spirit and freely readable.
- Google Cloud Architecture Framework and Azure Well-Architected documentation — the sibling frameworks worth skimming.
- The official documentation of your chosen provider's core services — the hands-on reference.
- The DevOps course in this domain for the pipeline and operations layers that run on top of this foundation.
