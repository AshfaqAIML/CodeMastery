# Cybersecurity — Chapter Outline

> Course ID `CYBERSECURITY` · domain `cybersecurity` · 14 chapters · 54 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master cybersecurity fundamentals: threats and attackers, cryptography, network and application security, identity, and incident response. Protecting systems, data, and people from threats. The course is designed as a complete beginner-to-competency journey: What Cybersecurity Is → Thinking Like a Defender → Cryptography Practitioners Use → Authentication Done Right → Web Security → Network Security → Endpoint and Operating System Security → The Human Layer → Privacy and Data Protection → Security Operations → Security at Work → Practice Safely, Attack Ethically → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain the security mindset: threats, vulnerabilities and risks, and the economics that drive attackers.
- Apply the defences that matter: cryptography used correctly, authentication done right and the web attack classes prevented.
- Secure systems at every layer: network, endpoint, people (social engineering) and data protection.
- Operate security: monitoring, incident response, safe practice labs and an honest risk assessment.

## Complete Chapter Index

### Chapter 1 — What Cybersecurity Is

- **Directory:** `chapters/01-what-cybersecurity-is`
- **Purpose:** Frame security as risk management with an adversary in the room: the three goals, the attacker's economics and the course's ethical rules.
- **Learning objectives:**
  - Explain what cybersecurity is and why everyone who ships software owns part of it.
  - Explain the classic CIA triad with everyday examples of each.
  - Explain why attacks happen and why making yourself harder than the neighbour works.
  - Adopt the safe-labs and legality rules that govern every practical exercise.
- **Concepts:** the three goals (CIA); attacker economics; security as trade-off; ethics and legality.
- **Lessons:**
  - 1. Introduction to Cybersecurity *(published)*
  - 2. The Three Goals: Confidentiality, Integrity, Availability *(planned)*
  - 3. The Attacker's Economics *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners risk-assess their own digital life in one page and prioritise three fixes by risk reduction per effort.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what cybersecurity is and why everyone who ships software owns part of it?

### Chapter 2 — Thinking Like a Defender

- **Directory:** `chapters/02-thinking-like-a-defender`
- **Purpose:** Build the analytical core: threats versus vulnerabilities versus risks, attack surfaces and the trade-offs that make security a judgement discipline.
- **Learning objectives:**
  - Use the three terms precisely and never interchangeably again.
  - Map every way into a system and how attackers actually get in.
  - Reason adversarially to find weaknesses before attackers do.
  - Weigh security against usability, cost and the actual threat model.
- **Concepts:** threats, vulnerabilities, risks; attack surface; adversarial thinking; risk management.
- **Lessons:**
  - 1. Threats, Vulnerabilities and Risks, Sorted *(planned)*
  - 2. Attack Surfaces and Attack Vectors *(planned)*
  - 3. Thinking like an Attacker, Ethically *(planned)*
  - 4. Security Is a Trade-off *(planned)*
- **Practical work:** Learners threat-model a simple login feature on paper and rank the risks they find by real-world likelihood.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Cybersecurity Is)
- **Expected competencies:** Can you, in your own words and without notes, use the three terms precisely and never interchangeably again?

### Chapter 3 — Cryptography Practitioners Use

- **Directory:** `chapters/03-cryptography-practitioners-use`
- **Purpose:** Demystify the maths that protects daily life: what encryption and hashing really do and the mistakes that break them.
- **Learning objectives:**
  - Separate the two for good with examples people finally remember.
  - Explain shared-key encryption and where it fits in real protocols.
  - Explain key pairs and how the web's padlock actually works.
  - Explain fingerprints, password storage and why salts defeat rainbow tables.
- **Concepts:** encoding vs encryption; symmetric and asymmetric crypto; TLS; hashing and salting.
- **Lessons:**
  - 1. Encoding Is Not Encryption *(planned)*
  - 2. Symmetric Encryption *(planned)*
  - 3. Asymmetric Encryption and TLS *(planned)*
  - 4. Hashing and Salting *(planned)*
- **Practical work:** Learners hash and verify a file, swap keys with a classmate and watch an HTTPS handshake decode into plain steps.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Thinking Like a Defender)
- **Expected competencies:** Can you, in your own words and without notes, separate the two for good with examples people finally remember?

### Chapter 4 — Authentication Done Right

- **Directory:** `chapters/04-authentication-done-right`
- **Purpose:** Master the front door: passwords stored and checked correctly, multi-factor authentication and session security.
- **Learning objectives:**
  - Explain hashing, salting, rate limiting and what never to store.
  - Explain the factor families and why one more factor stops most account takeovers.
  - Manage login state with tokens or cookies and their classic attacks.
  - Explain delegation protocols at a survey level.
- **Concepts:** password storage; multi-factor authentication; session security; identity protocols.
- **Lessons:**
  - 1. Passwords, Stored and Checked Correctly *(planned)*
  - 2. Multi-Factor Authentication *(planned)*
  - 3. Session Security *(planned)*
  - 4. Single Sign-On and Identity Protocols *(planned)*
- **Practical work:** Learners audit a deliberately weak login implementation, fix every flaw and add a second factor.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Cryptography Practitioners Use)
- **Expected competencies:** Can you, in your own words and without notes, explain hashing, salting, rate limiting and what never to store?

### Chapter 5 — Web Security

- **Directory:** `chapters/05-web-security`
- **Purpose:** Learn the attack classes every web developer must prevent, taught through exploitation in safe labs and then defence.
- **Learning objectives:**
  - Use the community's top-risks method to prioritise web defences.
  - Exploit then prevent SQL and command injection with parameterisation.
  - Exploit then prevent XSS with escaping and content policies.
  - Exploit then prevent request forgery in its two common forms.
- **Concepts:** OWASP-style thinking; injection; XSS; CSRF and SSRF.
- **Lessons:**
  - 1. The OWASP Way of Thinking *(planned)*
  - 2. Injection, Prevented *(planned)*
  - 3. Cross-Site Scripting, Prevented *(planned)*
  - 4. CSRF and SSRF, Prevented *(planned)*
- **Practical work:** Learners exploit each class in the local lab, then patch it and write the prevention rule.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Authentication Done Right)
- **Expected competencies:** Can you, in your own words and without notes, use the community's top-risks method to prioritise web defences?

### Chapter 6 — Network Security

- **Directory:** `chapters/06-network-security`
- **Purpose:** Secure the roads between systems: how traffic really flows, firewalls and filtering, VPNs and wireless risks.
- **Learning objectives:**
  - Read a packet capture and see credentials in cleartext.
  - Design allow-list rules that deny by default.
  - Explain what a VPN does and does not protect against.
  - Explain the Wi-Fi attack classes and the habits that neutralise them.
- **Concepts:** traffic fundamentals; firewalls; VPNs; wireless security.
- **Lessons:**
  - 1. How Traffic Actually Flows *(planned)*
  - 2. Firewalls and Filtering *(planned)*
  - 3. VPNs and Tunnels *(planned)*
  - 4. Wireless Security *(planned)*
- **Practical work:** Learners capture their own traffic in the lab, read it as an attacker would, and design the filtering that stops it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Web Security)
- **Expected competencies:** Can you, in your own words and without notes, read a packet capture and see credentials in cleartext?

### Chapter 7 — Endpoint and Operating System Security

- **Directory:** `chapters/07-endpoint-and-operating-system-security`
- **Purpose:** Defend the machine itself: malware families, patching discipline, least privilege and the monitoring that notices.
- **Learning objectives:**
  - Classify viruses, worms, ransomware, spyware and their modern packaging.
  - Run updates as a discipline and strip a system of what it does not need.
  - Separate admin from daily use and explain why it stops whole attack families.
  - Explain what monitoring tools watch for and their blind spots.
- **Concepts:** malware families; patching and hardening; least privilege; endpoint monitoring.
- **Lessons:**
  - 1. Malware Families *(planned)*
  - 2. Patching and Hardening *(planned)*
  - 3. Least Privilege on Your Machine *(planned)*
  - 4. Endpoint Detection Basics *(planned)*
- **Practical work:** Learners harden a virtual machine against a published checklist and score it before and after.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Network Security)
- **Expected competencies:** Can you, in your own words and without notes, classify viruses, worms, ransomware, spyware and their modern packaging?

### Chapter 8 — The Human Layer

- **Directory:** `chapters/08-the-human-layer`
- **Purpose:** Face the attack class no firewall stops: social engineering, phishing and building the reporting culture that recovers.
- **Learning objectives:**
  - Dissect the pressure, pretext and payload of a real-style phish.
  - Recognise vishing and smishing scripts and the red flags in them.
  - Train judgement without blaming people for professional deception.
  - Make reporting fast, blameless and visibly acted upon.
- **Concepts:** phishing anatomy; voice and SMS scams; human defences; reporting culture.
- **Lessons:**
  - 1. Phishing, Anatomised *(planned)*
  - 2. Voice and SMS Scams *(planned)*
  - 3. The Honest Human Firewall *(planned)*
  - 4. Reporting Culture *(planned)*
- **Practical work:** Learners autopsy three real (sanitised) phishing emails, then write the team guidance that would have caught each.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Endpoint and Operating System Security)
- **Expected competencies:** Can you, in your own words and without notes, dissect the pressure, pretext and payload of a real-style phish?

### Chapter 9 — Privacy and Data Protection

- **Directory:** `chapters/09-privacy-and-data-protection`
- **Purpose:** Protect the asset behind everything: personal data — its handling principles, minimisation and breach response.
- **Learning objectives:**
  - Identify personal data and its sensitivity levels in real systems.
  - Apply purpose limitation, minimisation and retention limits to a real design.
  - Explain de-identification and famous re-identification lessons.
  - Run the detect-contain-notify sequence and practise the hard conversations.
- **Concepts:** personal data; data protection principles; minimisation; breach response.
- **Lessons:**
  - 1. What Counts as Personal Data *(planned)*
  - 2. Handling Principles *(planned)*
  - 3. Anonymisation and Its Limits *(planned)*
  - 4. Breach Response *(planned)*
- **Practical work:** Learners classify a real application's data, apply minimisation and run a tabletop breach response.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (The Human Layer)
- **Expected competencies:** Can you, in your own words and without notes, identify personal data and its sensitivity levels in real systems?

### Chapter 10 — Security Operations

- **Directory:** `chapters/10-security-operations`
- **Purpose:** Run security as a practice: monitoring and alerting, detection engineering instincts, incident response steps and light forensics.
- **Learning objectives:**
  - Collect the right events and make them searchable.
  - Turn events into detections with as few false positives as possible.
  - Work the preparation-to-lessons lifecycle on a simulated incident.
  - Preserve evidence and reconstruct a timeline without destroying the trail.
- **Concepts:** monitoring and SIEM ideas; detection and alerting; incident response; forensics basics.
- **Lessons:**
  - 1. Monitoring for Security *(planned)*
  - 2. Detection and Alerting *(planned)*
  - 3. Incident Response, Step by Step *(planned)*
  - 4. Forensics, Gently *(planned)*
- **Practical work:** Learners operate a small monitoring setup for a week, triage the alerts and write the false-positive lessons.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Privacy and Data Protection)
- **Expected competencies:** Can you, in your own words and without notes, collect the right events and make them searchable?

### Chapter 11 — Security at Work

- **Directory:** `chapters/11-security-at-work`
- **Purpose:** Bring the craft into daily practice: secure development touches, cloud security basics and the policies that make it stick.
- **Learning objectives:**
  - Integrate security habits into design, code review and testing.
  - Apply the shared-responsibility model to real cloud configurations.
  - Write short, enforceable rules with clear owners.
  - Build practice-based awareness people remember.
- **Concepts:** secure development practices; cloud security basics; security policy; awareness.
- **Lessons:**
  - 1. Secure Development Touches *(planned)*
  - 2. Cloud Security Basics *(planned)*
  - 3. Policy That Gets Followed *(planned)*
  - 4. Awareness That Isn't a Slideshow *(planned)*
- **Practical work:** Learners write the one-page security policy a small team would actually follow.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Security Operations)
- **Expected competencies:** Can you, in your own words and without notes, integrate security habits into design, code review and testing?

### Chapter 12 — Practice Safely, Attack Ethically

- **Directory:** `chapters/12-practice-safely-attack-ethically`
- **Purpose:** Learn the way real defenders do: safe labs, capture-the-flag habits, a home lab and the ethics and law that bound it all.
- **Learning objectives:**
  - Build isolated environments to experiment without collateral damage.
  - Use CTFs as a safe gym for offensive and defensive skills.
  - Build a small, cheap, reusable personal lab.
  - State exactly where practice ends and crime begins in your jurisdiction.
- **Concepts:** safe practice labs; CTF habits; home labs; ethics and legality.
- **Lessons:**
  - 1. Safe Practice Labs *(planned)*
  - 2. Capture-the-Flag Habits *(planned)*
  - 3. A Home Lab for Security Work *(planned)*
  - 4. The Line: Ethics and Law *(planned)*
- **Practical work:** Learners solve three beginner CTF challenges and document their home-lab setup.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Security at Work)
- **Expected competencies:** Can you, in your own words and without notes, build isolated environments to experiment without collateral damage?

### Chapter 13 — Capstone Project

- **Directory:** `chapters/13-capstone-project`
- **Purpose:** Assess and harden a real small-business scenario end to end — the closest safe approximation of professional security work.
- **Learning objectives:**
  - Threat-model a realistic scenario and produce a prioritised risk register.
  - Implement the top mitigations and verify each with tests.
  - Present what changed, what remains and what it costs.
- **Concepts:** risk assessment; hardening; honest reporting.
- **Lessons:**
  - 1. Assess a Real Small Business *(planned)*
  - 2. Harden It *(planned)*
  - 3. Report the Residual Risk Honestly *(planned)*
- **Practical work:** Learners deliver a written risk assessment, a hardening implementation and a follow-up re-assessment.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 12 (Practice Safely, Attack Ethically)
- **Expected competencies:** Can you, in your own words and without notes, threat-model a realistic scenario and produce a prioritised risk register?

### Chapter 14 — Final Assessment and Next Steps

- **Directory:** `chapters/14-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner to DevSecOps, network security or security-operations depth.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose DevSecOps, network security or security operations with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Security Skills Take You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and present their capstone risk assessment.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 13 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Cybersecurity Is
  ↓ 2. Thinking Like a Defender
  ↓ 3. Cryptography Practitioners Use
  ↓ 4. Authentication Done Right
  ↓ 5. Web Security
  ↓ 6. Network Security
  ↓ 7. Endpoint and Operating System Security
  ↓ 8. The Human Layer
  ↓ 9. Privacy and Data Protection
  ↓ 10. Security Operations
  ↓ 11. Security at Work
  ↓ 12. Practice Safely, Attack Ethically
  ↓ 13. Capstone Project
  ↓ 14. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners risk-assess their own digital life in one page and prioritise three fixes by risk reduction per effort.
- Chapter 2: Learners threat-model a simple login feature on paper and rank the risks they find by real-world likelihood.
- Chapter 3: Learners hash and verify a file, swap keys with a classmate and watch an HTTPS handshake decode into plain steps.
- Chapter 4: Learners audit a deliberately weak login implementation, fix every flaw and add a second factor.
- Chapter 5: Learners exploit each class in the local lab, then patch it and write the prevention rule.
- Chapter 6: Learners capture their own traffic in the lab, read it as an attacker would, and design the filtering that stops it.
- Chapter 7: Learners harden a virtual machine against a published checklist and score it before and after.
- Chapter 8: Learners autopsy three real (sanitised) phishing emails, then write the team guidance that would have caught each.
- Chapter 9: Learners classify a real application's data, apply minimisation and run a tabletop breach response.
- Chapter 10: Learners operate a small monitoring setup for a week, triage the alerts and write the false-positive lessons.
- Chapter 11: Learners write the one-page security policy a small team would actually follow.
- Chapter 12: Learners solve three beginner CTF challenges and document their home-lab setup.
- Chapter 13: Learners deliver a written risk assessment, a hardening implementation and a follow-up re-assessment.
- Chapter 14: Learners complete the consolidated assessment and present their capstone risk assessment.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Cybersecurity terminology (for example: the three goals (CIA), attacker economics, security as trade-off, ethics and legality, threats, vulnerabilities, risks, attack surface, adversarial thinking, risk management) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Security Engineering, by Ross Anderson — the free online classic (cl.cam.ac.uk/~rja14/book.html).
- The OWASP Top 10 and OWASP Cheat Sheet Series (owasp.org) — practical, free, continuously updated.
- Professor Messer's free CompTIA Security+ video series (professormesser.com) — for certification-aligned study.
- The Cybersecurity and Infrastructure Security Agency's free guides (cisa.gov) — practical public-sector material.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches security fundamentals for practitioners. Security inside delivery pipelines belongs to the DevSecOps course; deep crypto mathematics and formal proofs belong to university-level cryptography programmes.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **14** (programme limit is 25 — within limit).
