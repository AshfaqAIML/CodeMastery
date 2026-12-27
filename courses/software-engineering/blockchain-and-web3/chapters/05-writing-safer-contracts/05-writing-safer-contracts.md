---
chapter_id: BLOCKCHAIN-AND-WEB3-CH05
chapter_number: 5
title: "Writing Safer Contracts"
course_id: BLOCKCHAIN-AND-WEB3
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Writing Safer Contracts

## Chapter Overview

Learn why contract code is a different discipline: immutability, failure modes and the security mindset every web3 developer needs.

## Why This Chapter Matters

This chapter builds directly on Ethereum and Smart Contracts (Chapter 4). Learn why contract code is a different discipline: immutability, failure modes and the security mindset every web3 developer needs. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain deployment finality and how upgrade patterns respond honestly.
- Reproduce and explain the famous failure classes with tiny vulnerable examples.
- Add role checks and input validation as the default posture.
- Write automated tests and run them against a local chain before any deployment.

## Prerequisites

Chapter 4 (Ethereum and Smart Contracts). Each lesson below states its own starting point.

## Chapter Concepts

1. immutability
2. reentrancy-style bugs
3. access control
4. testing contracts

## Lessons

1. [Code That Cannot Be Patched](./lessons/01-code-that-cannot-be-patched.md) — status: planned
2. [Classic Contract Bugs](./lessons/02-classic-contract-bugs.md) — status: planned
3. [Access Control and Validation](./lessons/03-access-control-and-validation.md) — status: planned
4. [Testing Contracts Locally](./lessons/04-testing-contracts-locally.md) — status: planned

## Practical Activities

Learners break a deliberately vulnerable contract on a local chain, then harden it and prove the exploit fails.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain deployment finality and how upgrade patterns respond honestly?
- Can you, in your own words and without notes, reproduce and explain the famous failure classes with tiny vulnerable examples?
- Can you, in your own words and without notes, add role checks and input validation as the default posture?
- Can you, in your own words and without notes, write automated tests and run them against a local chain before any deployment?

## Key Takeaways

- immutability — taught, practised and checked in this chapter.
- reentrancy-style bugs — taught, practised and checked in this chapter.
- access control — taught, practised and checked in this chapter.
- testing contracts — taught, practised and checked in this chapter.

## Further Reading

- Bitcoin: A Peer-to-Peer Electronic Cash System (Nakamoto's original paper) — short, readable, foundational.
- Ethereum.org developer documentation (ethereum.org/en/developers) — for smart-contract hands-on material.
- Solidity documentation (docs.soliditylang.org) — the contract language used in hands-on chapters.
- Mastering Bitcoin, by Andreas Antonopoulos — for the ledger and transaction chapters.
