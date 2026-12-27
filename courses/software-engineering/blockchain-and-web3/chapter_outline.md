# Blockchain & Web3 — Chapter Outline

> Course ID `BLOCKCHAIN-AND-WEB3` · domain `software-engineering` · 10 chapters · 38 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Learn blockchain and Web3: cryptography, distributed consensus, smart contracts, wallets, and the patterns and tradeoffs of building decentralized applications. Distributed ledgers, smart contracts, and decentralized apps. The course is designed as a complete beginner-to-competency journey: What Blockchain Is → How the Chain Stays Honest → Bitcoin, Read Properly → Ethereum and Smart Contracts → Writing Safer Contracts → Applications That Talk to Chains → Tokens and Standards → Web3 Ecosystem, Critically Read → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what a blockchain is, how consensus and cryptographic hashing keep it honest, and what 'web3' claims to add.
- Read and write simple smart contracts and explain what happens when they run.
- Interact with a blockchain from an application: wallets, transactions, events and test networks.
- Evaluate blockchain proposals critically, separating genuine use cases from hype.

## Complete Chapter Index

### Chapter 1 — What Blockchain Is

- **Directory:** `chapters/01-what-blockchain-is`
- **Purpose:** Build the mental model from a shared notebook analogy to tamper-evident linked records, before any cryptocurrency talk.
- **Learning objectives:**
  - Explain what a blockchain is and where the term web3 came from.
  - Explain a ledger everyone can inspect and why copies agree.
  - Explain hash-linked records and demonstrate tamper detection by hand.
  - Apply honest criteria for needing decentralised, append-only shared state.
- **Concepts:** the shared ledger idea; hashes as tamper evidence; blockchains vs databases.
- **Lessons:**
  - 1. Introduction to Blockchain & Web3 *(published)*
  - 2. The Shared Notebook, Verified *(planned)*
  - 3. Hashes Make History Tamper-Evident *(planned)*
  - 4. When a Blockchain Beats a Database *(planned)*
- **Practical work:** Learners keep a paper 'ledger' in groups, attempt to back-edit an entry, and discover why the chain makes it obvious.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what a blockchain is and where the term web3 came from?

### Chapter 2 — How the Chain Stays Honest

- **Directory:** `chapters/02-how-the-chain-stays-honest`
- **Purpose:** Open the engine room: keys and signatures, mining and consensus, and the longest-chain rule — all at plain-language depth.
- **Learning objectives:**
  - Explain how a private key signs and a public key verifies, with everyday analogies.
  - Explain why strangers agreeing is hard and how consensus rules solve it.
  - Compare the two dominant consensus families and their trade-offs in plain language.
  - Explain reorganisation risk and when a transaction counts as settled.
- **Concepts:** public and private keys; digital signatures; proof of work and proof of stake; finality.
- **Lessons:**
  - 1. Keys and Signatures, Simply *(planned)*
  - 2. Agreeing without a Boss: Consensus *(planned)*
  - 3. Proof of Work and Proof of Stake *(planned)*
  - 4. The Longest Chain and Finality *(planned)*
- **Practical work:** Learners simulate a small network reaching consensus, with one participant trying to cheat and the class diagnosing why it fails.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Blockchain Is)
- **Expected competencies:** Can you, in your own words and without notes, explain how a private key signs and a public key verifies, with everyday analogies?

### Chapter 3 — Bitcoin, Read Properly

- **Directory:** `chapters/03-bitcoin-read-properly`
- **Purpose:** Read the original cryptocurrency the way an engineer does: addresses, transactions and UTXOs, without investing content.
- **Learning objectives:**
  - Explain what a wallet actually is and what ownership means in software terms.
  - Decode inputs, outputs and amounts in a real public transaction.
  - Explain unspent outputs and why change addresses exist.
  - Explain fee markets and how confirmations reduce double-spend risk.
- **Concepts:** addresses; transactions; UTXO model; fees.
- **Lessons:**
  - 1. Wallets, Addresses and Ownership *(planned)*
  - 2. Anatomy of a Transaction *(planned)*
  - 3. Change and the UTXO Model *(planned)*
  - 4. Fees and Confirmations *(planned)*
- **Practical work:** Learners decode a real (public, historical) Bitcoin transaction and trace where its inputs came from.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (How the Chain Stays Honest)
- **Expected competencies:** Can you, in your own words and without notes, explain what a wallet actually is and what ownership means in software terms?

### Chapter 4 — Ethereum and Smart Contracts

- **Directory:** `chapters/04-ethereum-and-smart-contracts`
- **Purpose:** Meet the world computer: accounts, gas, and programs that hold money — then write the first safe ones.
- **Learning objectives:**
  - Contrast account balances with UTXOs and follow funds between accounts.
  - Explain gas costs and estimate a contract call's price before running it.
  - Write, compile and deploy a minimal contract to a public test network.
  - Call functions, emit events and inspect state changes in a block explorer.
- **Concepts:** Ethereum accounts; gas and metering; smart contracts; Solidity first steps.
- **Lessons:**
  - 1. Ethereum's Account Model *(planned)*
  - 2. Gas: Metering Every Computation *(planned)*
  - 3. Your First Smart Contract *(planned)*
  - 4. Reading and Writing Contract State *(planned)*
- **Practical work:** Learners deploy a storage contract and a simple voting contract to a test network and interact with both.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Bitcoin, Read Properly)
- **Expected competencies:** Can you, in your own words and without notes, contrast account balances with UTXOs and follow funds between accounts?

### Chapter 5 — Writing Safer Contracts

- **Directory:** `chapters/05-writing-safer-contracts`
- **Purpose:** Learn why contract code is a different discipline: immutability, failure modes and the security mindset every web3 developer needs.
- **Learning objectives:**
  - Explain deployment finality and how upgrade patterns respond honestly.
  - Reproduce and explain the famous failure classes with tiny vulnerable examples.
  - Add role checks and input validation as the default posture.
  - Write automated tests and run them against a local chain before any deployment.
- **Concepts:** immutability; reentrancy-style bugs; access control; testing contracts.
- **Lessons:**
  - 1. Code That Cannot Be Patched *(planned)*
  - 2. Classic Contract Bugs *(planned)*
  - 3. Access Control and Validation *(planned)*
  - 4. Testing Contracts Locally *(planned)*
- **Practical work:** Learners break a deliberately vulnerable contract on a local chain, then harden it and prove the exploit fails.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Ethereum and Smart Contracts)
- **Expected competencies:** Can you, in your own words and without notes, explain deployment finality and how upgrade patterns respond honestly?

### Chapter 6 — Applications That Talk to Chains

- **Directory:** `chapters/06-applications-that-talk-to-chains`
- **Purpose:** Build the front door: browser wallets, signed transactions, reading events and building a small dApp end to end.
- **Learning objectives:**
  - Explain how a browser wallet identifies the user without ever seeing their key.
  - Request, review and send transactions from a web application.
  - React to on-chain events and keep the UI in sync with the chain.
  - Assemble a complete decentralised application on a test network.
- **Concepts:** wallet connection; signed transactions; reading events; dApp structure.
- **Lessons:**
  - 1. Connecting a Wallet *(planned)*
  - 2. Sending Signed Transactions *(planned)*
  - 3. Listening to Events *(planned)*
  - 4. A Small dApp, End to End *(planned)*
- **Practical work:** Learners build a small web page that connects a wallet, reads contract state and sends a test transaction.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Writing Safer Contracts)
- **Expected competencies:** Can you, in your own words and without notes, explain how a browser wallet identifies the user without ever seeing their key?

### Chapter 7 — Tokens and Standards

- **Directory:** `chapters/07-tokens-and-standards`
- **Purpose:** Understand the interfaces that make chains composable: token standards, minting and what NFTs actually are.
- **Learning objectives:**
  - Explain why shared interfaces make tokens usable by every application.
  - Explain how new tokens are created and who is allowed to create them.
  - Explain non-fungible tokens and what data they do and do not store.
  - Explain what standards buy and what happens outside them.
- **Concepts:** fungible tokens; token standards; minting; NFTs explained.
- **Lessons:**
  - 1. Fungible Tokens and Standards *(planned)*
  - 2. Minting and Supply Rules *(planned)*
  - 3. What an NFT Actually Is *(planned)*
  - 4. Interoperability in Practice *(planned)*
- **Practical work:** Learners deploy a standard token and a tiny NFT collection on a test network and trade both in class.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Applications That Talk to Chains)
- **Expected competencies:** Can you, in your own words and without notes, explain why shared interfaces make tokens usable by every application?

### Chapter 8 — Web3 Ecosystem, Critically Read

- **Directory:** `chapters/08-web3-ecosystem-critically-read`
- **Purpose:** Read the movement the way an engineer should: DAOs, DeFi patterns, scaling and the field's documented failure history.
- **Learning objectives:**
  - Explain on-chain governance and its real coordination limits.
  - Explain the basic lending and swap patterns without endorsing them.
  - Compare rollups and bridges at a survey level, with their documented risks.
  - Study published failures and extract engineering lessons, not price talk.
- **Concepts:** DAOs; DeFi mechanics; layer-2 scaling; documented failures.
- **Lessons:**
  - 1. DAOs: Governance as Code *(planned)*
  - 2. DeFi Patterns, Gently *(planned)*
  - 3. Scaling: Layers and Bridges *(planned)*
  - 4. Learning from Real Incidents *(planned)*
- **Practical work:** Learners pick one documented web3 incident and write a technical post-mortem of what failed and why.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Tokens and Standards)
- **Expected competencies:** Can you, in your own words and without notes, explain on-chain governance and its real coordination limits?

### Chapter 9 — Capstone Project

- **Directory:** `chapters/09-capstone-project`
- **Purpose:** Build one complete, honest web3 application on a test network, from concept to demo with a written limits page.
- **Learning objectives:**
  - Choose a bounded use case where shared state genuinely helps and define its contracts.
  - Implement, test and deploy the contracts and interface to a test network.
  - Present the dApp and write honestly what should never be trusted to it.
- **Concepts:** application design; test-network deployment; honest presentation.
- **Lessons:**
  - 1. Design Your dApp *(planned)*
  - 2. Build and Deploy *(planned)*
  - 3. Demo and Document the Limits *(planned)*
- **Practical work:** Learners ship a dApp with wallet connection, contract interaction and a written design-and-risks document.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Web3 Ecosystem, Critically Read)
- **Expected competencies:** Can you, in your own words and without notes, choose a bounded use case where shared state genuinely helps and define its contracts?

### Chapter 10 — Final Assessment and Next Steps

- **Directory:** `chapters/10-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and let the learner decide, with evidence, whether web3 belongs in their career.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose security, protocol engineering or application work with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Blockchain Skills Take You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Blockchain Is
  ↓ 2. How the Chain Stays Honest
  ↓ 3. Bitcoin, Read Properly
  ↓ 4. Ethereum and Smart Contracts
  ↓ 5. Writing Safer Contracts
  ↓ 6. Applications That Talk to Chains
  ↓ 7. Tokens and Standards
  ↓ 8. Web3 Ecosystem, Critically Read
  ↓ 9. Capstone Project
  ↓ 10. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners keep a paper 'ledger' in groups, attempt to back-edit an entry, and discover why the chain makes it obvious.
- Chapter 2: Learners simulate a small network reaching consensus, with one participant trying to cheat and the class diagnosing why it fails.
- Chapter 3: Learners decode a real (public, historical) Bitcoin transaction and trace where its inputs came from.
- Chapter 4: Learners deploy a storage contract and a simple voting contract to a test network and interact with both.
- Chapter 5: Learners break a deliberately vulnerable contract on a local chain, then harden it and prove the exploit fails.
- Chapter 6: Learners build a small web page that connects a wallet, reads contract state and sends a test transaction.
- Chapter 7: Learners deploy a standard token and a tiny NFT collection on a test network and trade both in class.
- Chapter 8: Learners pick one documented web3 incident and write a technical post-mortem of what failed and why.
- Chapter 9: Learners ship a dApp with wallet connection, contract interaction and a written design-and-risks document.
- Chapter 10: Learners complete the consolidated assessment and grade it against written answer guidance.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Blockchain & Web3 terminology (for example: the shared ledger idea, hashes as tamper evidence, blockchains vs databases, public and private keys, digital signatures, proof of work and proof of stake, finality, addresses) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Bitcoin: A Peer-to-Peer Electronic Cash System (Nakamoto's original paper) — short, readable, foundational.
- Ethereum.org developer documentation (ethereum.org/en/developers) — for smart-contract hands-on material.
- Solidity documentation (docs.soliditylang.org) — the contract language used in hands-on chapters.
- Mastering Bitcoin, by Andreas Antonopoulos — for the ledger and transaction chapters.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches how blockchains and web3 work, with hands-on contracts on test networks only — no investment content, no trading strategies, no financial advice. Cryptography internals live in the Cybersecurity course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **10** (programme limit is 25 — within limit).
