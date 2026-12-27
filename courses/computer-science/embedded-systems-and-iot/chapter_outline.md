# Embedded Systems & IoT — Chapter Outline

> Course ID `EMBEDDED-SYSTEMS-AND-IOT` · domain `computer-science` · 12 chapters · 46 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master embedded systems and IoT: microcontrollers, real-time constraints, sensors, actuators, communication protocols, and the unique challenges of software that touches hardware. Software for the physical world. The course is designed as a complete beginner-to-competency journey: The World of Embedded Systems → Hardware You Can Touch → Meet the Microcontroller → Embedded C → Sensors: How Devices Sense → Actuators: How Devices Act → Talking Between Chips → Connecting to Networks → The Cloud Side of IoT → Power and Security → Real Projects → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what embedded systems and IoT devices are, and how they differ from desktop and phone computing.
- Write, flash and debug simple embedded programs that read sensors and drive actuators on a microcontroller.
- Use the core communication building blocks — GPIO, interrupts, UART, I2C and SPI — with real components.
- Connect a small device to the internet safely and build a complete, working IoT project end to end.

## Complete Chapter Index

### Chapter 1 — The World of Embedded Systems

- **Directory:** `chapters/01-the-world-of-embedded-systems`
- **Purpose:** Orient the learner in invisible computing: the billions of small computers in appliances, vehicles and wearables, and what makes them special.
- **Learning objectives:**
  - Explain what embedded systems and IoT are and why they are everywhere.
  - Contrast resource, cost and reliability constraints between a laptop and a gadget.
  - Recognise the embedded computers inside familiar objects and their design drivers.
  - Label the parts of a connected device: microcontroller, sensors, radio and power.
- **Concepts:** embedded systems; IoT; constraints; smart device anatomy.
- **Lessons:**
  - 1. Introduction to Embedded Systems & IoT *(published)*
  - 2. Embedded versus Desktop Computers *(planned)*
  - 3. Devices Around You: A Survey *(planned)*
  - 4. The Anatomy of a Smart Device *(planned)*
- **Practical work:** Learners inventory every embedded device in their home and classify each by its inputs, outputs and connection.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what embedded systems and IoT are and why they are everywhere?

### Chapter 2 — Hardware You Can Touch

- **Directory:** `chapters/02-hardware-you-can-touch`
- **Purpose:** Give software people the minimum electrical literacy: what current is, what a signal is, and how to wire a prototype without fear.
- **Learning objectives:**
  - Explain the water-pipe analogy for electricity and calculate a safe resistor value.
  - Distinguish high/low from continuous values and identify each in real sensors.
  - Build a first working circuit on a breadboard and debug it systematically.
  - Extract the operating limits of a component from its datasheet.
- **Concepts:** voltage, current, resistance; digital and analog signals; breadboards; datasheets.
- **Lessons:**
  - 1. Voltage, Current and Resistance without a Physics Degree *(planned)*
  - 2. Digital versus Analog Signals *(planned)*
  - 3. Breadboards, LEDs and Resistors *(planned)*
  - 4. Reading a Component Datasheet *(planned)*
- **Practical work:** Learners wire an LED circuit on a breadboard, protect it with a resistor, and read the LED's datasheet.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (The World of Embedded Systems)
- **Expected competencies:** Can you, in your own words and without notes, explain the water-pipe analogy for electricity and calculate a safe resistor value?

### Chapter 3 — Meet the Microcontroller

- **Directory:** `chapters/03-meet-the-microcontroller`
- **Purpose:** Get hands-on with the course's hardware platform: what a microcontroller contains, how to set one up, and the first blink.
- **Learning objectives:**
  - Tour a microcontroller's CPU, memory, pins and peripherals on a real chip.
  - Identify every connector and onboard device of a common development board.
  - Install the board support, connect the device and upload your first firmware.
  - Write, flash and modify the blink program and explain every line of it.
- **Concepts:** microcontroller anatomy; dev boards; toolchain; first program.
- **Lessons:**
  - 1. What a Microcontroller Is *(planned)*
  - 2. Touring a Dev Board *(planned)*
  - 3. Setting Up the Toolchain *(planned)*
  - 4. Your First Blink Program *(planned)*
- **Practical work:** Learners set up their board and IDE and get an LED blinking — the embedded world's hello world.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Hardware You Can Touch)
- **Expected competencies:** Can you, in your own words and without notes, tour a microcontroller's CPU, memory, pins and peripherals on a real chip?

### Chapter 4 — Embedded C

- **Directory:** `chapters/04-embedded-c`
- **Purpose:** Adapt C to the bare metal: no operating system, direct hardware registers, interrupts and honest timing.
- **Learning objectives:**
  - Explain what disappears without an OS and what the code must now own.
  - Read and write GPIO registers to control pins directly.
  - Explain interrupts, write a minimal handler, and state what may not run inside one.
  - Replace blocking delays with non-blocking timing and explain why it matters.
- **Concepts:** bare-metal programming; registers and GPIO; interrupts; timing.
- **Lessons:**
  - 1. Bare-Metal C: No Operating System Here *(planned)*
  - 2. Registers, Ports and Pins *(planned)*
  - 3. Interrupts: Reacting to the World *(planned)*
  - 4. Timing without delay() *(planned)*
- **Practical work:** Learners control pins from code, blink without delay(), and react to a button press with an interrupt.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Meet the Microcontroller)
- **Expected competencies:** Can you, in your own words and without notes, explain what disappears without an OS and what the code must now own?

### Chapter 5 — Sensors: How Devices Sense

- **Directory:** `chapters/05-sensors-how-devices-sense`
- **Purpose:** Teach the input side of embedded systems: how sensors work, how to read them, and how to trust their data.
- **Learning objectives:**
  - Classify real sensors by their output style and wire each correctly.
  - Explain analog-to-digital conversion and turn raw readings into real units.
  - Explain button bounce and sensor noise and fix both in software.
  - Build a small multi-sensor sketch and validate its readings against a reference.
- **Concepts:** digital and analog sensors; analog-to-digital conversion; debouncing; noise.
- **Lessons:**
  - 1. Digital versus Analog Sensors *(planned)*
  - 2. Reading Analog Values: ADC *(planned)*
  - 3. Debouncing and Noise *(planned)*
  - 4. A Sensor Practicum *(planned)*
- **Practical work:** Learners read a light sensor and a temperature sensor, graph the raw data, and clean a noisy signal.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Embedded C)
- **Expected competencies:** Can you, in your own words and without notes, classify real sensors by their output style and wire each correctly?

### Chapter 6 — Actuators: How Devices Act

- **Directory:** `chapters/06-actuators-how-devices-act`
- **Purpose:** Teach the output side: making things move, switch, light up and beep, with the power lessons that keep them alive.
- **Learning objectives:**
  - Drive position-controlled and continuous motors and explain their signals.
  - Switch higher-power loads safely through a relay module.
  - Drive a simple character display and an LED strip with a library.
  - Generate tones and brief sounds from a small speaker.
- **Concepts:** servo and DC motors; relays; displays; power control.
- **Lessons:**
  - 1. Servo and DC Motors *(planned)*
  - 2. Relays and Power Control *(planned)*
  - 3. Displays and Indicators *(planned)*
  - 4. Sound Output *(planned)*
- **Practical work:** Learners sweep a servo, click a relay safely and drive a small display with a wiring diagram.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Sensors: How Devices Sense)
- **Expected competencies:** Can you, in your own words and without notes, drive position-controlled and continuous motors and explain their signals?

### Chapter 7 — Talking Between Chips

- **Directory:** `chapters/07-talking-between-chips`
- **Purpose:** Unlock the protocols every circuit board speaks: why serial exists, and how UART, I2C and SPI really behave.
- **Learning objectives:**
  - Explain how chips share few wires by agreeing on timing and format.
  - Send and receive text between two boards over UART and debug mismatches.
  - Connect devices over both shared-bus protocols and compare their trade-offs.
  - Diagnose a silent bus using address scans, pull-ups and a logic analyser.
- **Concepts:** serial communication; UART; I2C and SPI; bus debugging.
- **Lessons:**
  - 1. Why Serial Communication Exists *(planned)*
  - 2. UART in Practice *(planned)*
  - 3. I2C and SPI *(planned)*
  - 4. Debugging a Bus *(planned)*
- **Practical work:** Learners wire an I2C sensor, scan the bus, read its registers and debug a missing device with a logic trace.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Actuators: How Devices Act)
- **Expected competencies:** Can you, in your own words and without notes, explain how chips share few wires by agreeing on timing and format?

### Chapter 8 — Connecting to Networks

- **Directory:** `chapters/08-connecting-to-networks`
- **Purpose:** Take the device online: WiFi basics, device-friendly protocols and moving small data reliably.
- **Learning objectives:**
  - Explain the paths a device can take to the internet and their trade-offs.
  - Connect, reconnect and survive connection loss gracefully.
  - Choose between request-response and publish-subscribe for device data.
  - Pack and parse small JSON payloads within tight memory limits.
- **Concepts:** WiFi on a microcontroller; HTTP for devices; MQTT; payloads on small devices.
- **Lessons:**
  - 1. How Things Get Online *(planned)*
  - 2. WiFi on a Microcontroller *(planned)*
  - 3. HTTP and MQTT for Devices *(planned)*
  - 4. JSON on Small Devices *(planned)*
- **Practical work:** Learners connect a board to WiFi, publish sensor readings to an MQTT broker and subscribe from a laptop.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Talking Between Chips)
- **Expected competencies:** Can you, in your own words and without notes, explain the paths a device can take to the internet and their trade-offs?

### Chapter 9 — The Cloud Side of IoT

- **Directory:** `chapters/09-the-cloud-side-of-iot`
- **Purpose:** Understand what happens after the device speaks: platforms, dashboards, device state and automation rules.
- **Learning objectives:**
  - Explain the platform's responsibilities between device and user.
  - Visualise live telemetry and explain desired-versus-reported state.
  - Turn telemetry into notifications and automatic actions.
  - Evaluate platforms on cost, lock-in and protocol support.
- **Concepts:** IoT platforms; dashboards; device twins and state; automation.
- **Lessons:**
  - 1. What an IoT Platform Does *(planned)*
  - 2. Dashboards and Device State *(planned)*
  - 3. Rules, Alerts and Automation *(planned)*
  - 4. Choosing a Platform Wisely *(planned)*
- **Practical work:** Learners stand up a free-tier IoT platform, register their device and build a live dashboard from its data.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Connecting to Networks)
- **Expected competencies:** Can you, in your own words and without notes, explain the platform's responsibilities between device and user?

### Chapter 10 — Power and Security

- **Directory:** `chapters/10-power-and-security`
- **Purpose:** Face the two constraints that decide whether a device ships: running on a battery for months, and surviving a hostile internet.
- **Learning objectives:**
  - Estimate battery life from a current draw budget.
  - Cut average power with sleep modes and sensible wake schedules.
  - Apply the minimum security baseline: secrets, TLS and no open debug ports.
  - Explain over-the-air updates and why rollback matters.
- **Concepts:** power budgets; sleep modes; device security; firmware updates.
- **Lessons:**
  - 1. Batteries and Power Budgets *(planned)*
  - 2. Sleep and Duty Cycles *(planned)*
  - 3. Securing a Small Device *(planned)*
  - 4. Updating Firmware in the Field *(planned)*
- **Practical work:** Learners measure a board's current in active and sleep modes and estimate battery life for a duty cycle.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (The Cloud Side of IoT)
- **Expected competencies:** Can you, in your own words and without notes, estimate battery life from a current draw budget?

### Chapter 11 — Real Projects

- **Directory:** `chapters/11-real-projects`
- **Purpose:** Integrate the course into complete, working devices, planned and debugged like real products.
- **Learning objectives:**
  - Build a WiFi weather station that reports temperature, humidity and pressure.
  - Build a battery-aware motion light with a documented power budget.
  - Review both projects against the course checklists and plan extensions.
- **Concepts:** project planning; integration; field testing.
- **Lessons:**
  - 1. Project: A Weather Station *(planned)*
  - 2. Project: A Motion-Activated Light *(planned)*
  - 3. Project Retrospective and Extension Ideas *(planned)*
- **Practical work:** Learners build, document and demo both projects with wiring diagrams and a short README each.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Power and Security)
- **Expected competencies:** Can you, in your own words and without notes, build a WiFi weather station that reports temperature, humidity and pressure?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner deeper into embedded practice or IoT product work.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose an informed follow-on — robotics, RTOS work or IoT products — with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Embedded Skills Take You Next *(planned)*
- **Practical work:** Learners complete the course-wide assessment and demo one project as the practical component.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Real Projects)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. The World of Embedded Systems
  ↓ 2. Hardware You Can Touch
  ↓ 3. Meet the Microcontroller
  ↓ 4. Embedded C
  ↓ 5. Sensors: How Devices Sense
  ↓ 6. Actuators: How Devices Act
  ↓ 7. Talking Between Chips
  ↓ 8. Connecting to Networks
  ↓ 9. The Cloud Side of IoT
  ↓ 10. Power and Security
  ↓ 11. Real Projects
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners inventory every embedded device in their home and classify each by its inputs, outputs and connection.
- Chapter 2: Learners wire an LED circuit on a breadboard, protect it with a resistor, and read the LED's datasheet.
- Chapter 3: Learners set up their board and IDE and get an LED blinking — the embedded world's hello world.
- Chapter 4: Learners control pins from code, blink without delay(), and react to a button press with an interrupt.
- Chapter 5: Learners read a light sensor and a temperature sensor, graph the raw data, and clean a noisy signal.
- Chapter 6: Learners sweep a servo, click a relay safely and drive a small display with a wiring diagram.
- Chapter 7: Learners wire an I2C sensor, scan the bus, read its registers and debug a missing device with a logic trace.
- Chapter 8: Learners connect a board to WiFi, publish sensor readings to an MQTT broker and subscribe from a laptop.
- Chapter 9: Learners stand up a free-tier IoT platform, register their device and build a live dashboard from its data.
- Chapter 10: Learners measure a board's current in active and sleep modes and estimate battery life for a duty cycle.
- Chapter 11: Learners build, document and demo both projects with wiring diagrams and a short README each.
- Chapter 12: Learners complete the course-wide assessment and demo one project as the practical component.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Embedded Systems & IoT terminology (for example: embedded systems, IoT, constraints, smart device anatomy, voltage, current, resistance, digital and analog signals, breadboards, datasheets) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- The Arduino official documentation and built-in tutorials (arduino.cc) — practical, beginner-friendly reference.
- Barr Group's Embedded C Coding Standard (barrgroup.com) — professional embedded coding practice.
- RP2040 and ESP32 official datasheets and programming guides — for real-device reference material.
- The C Programming course in this repository — the language this course uses throughout.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches devices and connectivity. It assumes the C taught by the C Programming course and defers networking internals to the Computer Networking course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
