---
lesson_id: COMPUTER-NETWORKING-CH01-L08
title: "MAC Addresses, Ethernet and Switching"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 8
tags: "networking,mac,addresses,ethernet,and,switching"
original_slug: "net-mac-addresses-ethernet-and-switching"
---

**Summary.** Chapter 5: MAC Addresses, Ethernet and Switching
**Prerequisites.** None recorded.

---

In Chapter 4, we learned how IP addresses act as the global GPS system to route packets across the entire internet (Layer 3). But an IP address alone cannot deliver a packet to your specific laptop sitting on your desk.
Think of the IP address as the Zip Code and Street Name. It gets the mail to your local post office. But once the mail is at the local post office, how does it get to your specific apartment or desk? That is the job of Layer 2 (The Data Link Layer).
In this chapter, we will explore the physical identity of your network card, the language of local networks (Ethernet), and the device that makes local traffic possible (the Switch).

### 1. MAC Addresses (The Physical Identity) [MUST KNOW]

We briefly touched on MAC addresses in Chapter 1. Now we look under the hood.
What is it? A Media Access Control (MAC) address is a unique, 48-bit hardware identifier assigned to a Network Interface Card (NIC) by its manufacturer.
Why do we need it? To uniquely identify devices on the same local network segment (Layer 2). IP addresses change when you move networks; MAC addresses stay with the hardware forever.
How does it work? It is hardcoded into the ROM of the network card. When a device wants to send data locally, it puts its own MAC address in the "Source" field and the target's MAC address in the "Destination" field.
Where is it used? Local Area Networks (LANs), Wi-Fi networks, and Switch forwarding tables.
Real-world example: Your Social Security Number or Fingerprint. It identifies you, regardless of what house you currently live in.
Technical look: 48 bits (6 bytes) represented in Hexadecimal.
Format: 00:1A:2B:3C:4D:5E
The first 3 bytes (00:1A:2B) are the OUI (Organizationally Unique Identifier), which identifies the manufacturer (e.g., Apple, Dell).
The last 3 bytes (3C:4D:5E) are the unique serial number assigned by that manufacturer.
Beginner mistakes: Thinking MAC addresses are used by routers to send data across the internet. Correction: Routers strip off the MAC header at every single hop. MAC addresses only travel from one device to the immediate next device (one "hop").
Interviewer ask: "Why don't we just use MAC addresses to route the entire internet instead of IP addresses? They are already globally unique!"
Strong Answer: MAC addresses have a "flat" hierarchy. There is no geographical grouping. If the internet ran on MAC addresses, every router in the world would need a massive table storing the exact location of all 20+ billion MAC addresses. IP addresses are hierarchical (Network ID + Host ID), allowing routers to group millions of IPs under a single route (like a Zip Code), making global routing mathematically possible.

### 2. Ethernet and Frames [MUST KNOW]

If MAC addresses are the "names" of the devices, Ethernet is the set of rules for how they talk, and a Frame is the actual envelope they put the data in.
What is it? Ethernet is the dominant family of networking technologies for wired Local Area Networks (LANs). A Frame is the Protocol Data Unit (PDU) of Layer 2.
Why do we need it? Without a standard format, a Dell computer couldn't talk to an Apple computer. Ethernet defines exactly how bits are formatted, timed, and checked for errors on a wire.
How does it work? The Transport layer hands down a Segment. The Network layer wraps it in an IP Packet. The Data Link layer wraps that packet in an Ethernet Frame and hands it to the Physical layer to be turned into electrical signals.
Where is it used? Almost every wired network connection in the world (from your home router to massive cloud data centers).
Technical look (The Frame Structure):
Preamble: Wakes up the receiving device.
Destination MAC: (6 bytes) Who is this for?
Source MAC: (6 bytes) Who sent this?
EtherType: (2 bytes) What is inside? (e.g., 0x0800 means IPv4, 0x0806 means ARP).
Payload: The actual IP Packet (Data).
FCS (Frame Check Sequence): (4 bytes) A mathematical checksum (CRC) used to detect if the frame was corrupted in transit. If the math fails, the frame is silently dropped.

### 3. Switches and the MAC Address Table [MUST KNOW]

A Switch is the brain of a local network. It connects multiple devices (computers, printers, servers) together on the same LAN.
Unlike a router, a switch does not know anything about IP addresses. It only looks at MAC addresses.

#### How a Switch Learns and Forwards

When you plug a switch in, its memory (the MAC Address Table or CAM Table) is completely empty. It learns dynamically by watching traffic.
The 3 Rules of a Switch:
Learning: When a frame enters a port, the switch looks at the Source MAC and records it in its table against that Port number. ("Ah, MAC A is on Port 1").
Forwarding (Known): When a frame needs to be sent, the switch looks at the Destination MAC. If it is in the table, it sends the frame only out of that specific port.
Flooding (Unknown): If the Destination MAC is not in the table, the switch panics and sends (floods) the frame out of ALL ports except the one it came in on.

#### Visual Diagram: The Switch in Action

[PC A (MAC-A)] --(Port 1)--> [ SWITCH ] <--(Port 2)-- [PC B (MAC-B)]
                              |      |
                           (Port 3)  (Port 4)
                              |      |
                           [PC C]  [PC D]

Step 1: PC A sends a frame to PC B. 
        Switch receives on Port 1. 
        Table learns: MAC-A = Port 1.
Step 2: Switch looks for MAC-B in table. It's empty! 
        Switch FLOODS frame to Ports 2, 3, and 4.
Step 3: PC B receives it and replies to PC A.
        Switch receives reply on Port 2.
        Table learns: MAC-B = Port 2.
Step 4: Next time PC A talks to PC B, the switch sends it DIRECTLY to Port 2. No flooding!
Beginner Mistake: Thinking switches route traffic between different networks (like your home network to the internet). Correction: Switches only move traffic within the same network. You need a Router to leave the LAN.

### 4. Unicast, Multicast, and Broadcast [IMPORTANT]

How does a device talk to others on the local network? It uses three types of transmission.

#### Unicast (1-to-1)

What is it? A frame sent from one single source to one single specific destination.
MAC Example: 00:1A:2B... -> 00:5C:8D...
Use Case: Downloading a webpage, sending an email.

#### Broadcast (1-to-All)

What is it? A frame sent to every single device on the local network.
MAC Example: The destination MAC is set to all Fs: FF:FF:FF:FF:FF:FF. When a switch sees this, it floods it out of all ports.
Use Case: DHCP (When your phone joins Wi-Fi, it doesn't know the DHCP server's IP, so it broadcasts a "Discover" message to everyone asking for an IP) and ARP (Asking "Who has this IP address?").

#### Multicast (1-to-Many-Subscribed)

What is it? A frame sent from one source to a specific group of devices that have opted in to receive it.
Use Case: Video conferencing, live streaming on a local network, or routing protocols sharing updates. It saves bandwidth compared to sending individual Unicasts to 50 people.

### 5. Hubs vs. Switches & Collision Concepts [IMPORTANT]

To truly appreciate the Switch, you must understand the dinosaur it replaced: the Hub.

#### The Hub (Layer 1 - Physical)

A Hub is a "dumb" device. It does not look at MAC addresses. When a Hub receives an electrical signal on Port 1, it blindly copies and repeats that signal out of ALL other ports.
The Problem: If two computers try to talk at the exact same millisecond, their electrical signals crash into each other on the wire. This is called a Collision.
Collision Domain: A Hub creates a single, massive collision domain. If PC A talks to PC B, PC C and PC D must stay completely silent, or they will cause a collision. It operates in Half-Duplex (like a walkie-talkie; only one person can talk at a time).

#### The Switch (Layer 2 - Data Link)

A Switch is "smart". It reads the MAC address and sends the frame only to the destination port.
The Solution: Because traffic is isolated to specific ports, PC A can talk to PC B on Port 1, while simultaneously PC C talks to PC D on Port 3.
Collision Domain: A Switch creates a separate collision domain for every single port. It operates in Full-Duplex (like a telephone; both sides can talk and listen at the same time).
Interviewer ask: "What is the difference between a Collision Domain and a Broadcast Domain?"
Strong Answer: A Collision Domain is the set of devices where a packet collision will occur if they transmit simultaneously. Hubs share one; Switches break them up per port. A Broadcast Domain is the set of devices that will receive a Broadcast frame (FF:FF:FF:FF:FF:FF). Switches forward broadcasts, so all ports are in the same broadcast domain. Only a Router (or VLAN) breaks up a Broadcast Domain.

### Chapter 5 Review


#### Key Takeaways

MAC Addresses are 48-bit physical hardware identifiers used strictly for local (Layer 2) delivery.
Ethernet is the standard protocol for wired LANs, packaging data into Frames.
Switches build a MAC Address Table by learning which MAC addresses live on which physical ports.
Switches forward known Unicast traffic directly, but Flood Unknown Unicast and Broadcast traffic.
Hubs are dumb Layer 1 repeaters that cause collisions. Switches are smart Layer 2 forwarders that eliminate collisions.
Routers break up Broadcast Domains; Switches break up Collision Domains.

#### Common Mistakes

Mistake: Confusing an IP Packet with an Ethernet Frame. Correction: The IP Packet is the payload (the letter inside). The Ethernet Frame is the envelope (with MAC addresses on the outside).
Mistake: Believing a switch routes data to the internet. Correction: If a switch receives a frame destined for an IP outside the local network, it sends it to the Default Gateway (the local router's MAC address). The router takes over from there.
Mistake: Thinking MAC addresses cross the internet. Correction: When your packet hits your home router, the router strips off your computer's MAC address and replaces it with the router's MAC address before sending it to the ISP.

#### Interview Questions

Q: A switch receives a frame with a Destination MAC address that is NOT in its MAC table. What does it do?
A: It performs "Unknown Unicast Flooding". It will forward the frame out of all active ports except the port it was received on. Once the destination device replies, the switch will learn its MAC address and port, and future frames will be sent directly.
Q: Explain the difference between a Hub and a Switch.
A: A Hub is a Layer 1 device that blindly repeats incoming signals to all ports, creating a single collision domain and operating in half-duplex. A Switch is a Layer 2 device that reads MAC addresses, maintains a MAC table, and forwards frames only to the specific destination port, creating separate collision domains per port and allowing full-duplex communication.
Q: Why does a network need ARP (Address Resolution Protocol) if we have switches and MAC addresses?
A: Your computer knows the destination IP address (Layer 3), but to build an Ethernet Frame, it needs the destination MAC address (Layer 2). ARP is the protocol used to broadcast a request on the local network asking, "Who has this IP address? Tell me your MAC address." (We will deep dive into ARP in Chapter 13).

#### Quick Revision

MAC Address: 48-bit, Hexadecimal, Physical, Local-only.
Ethernet Frame: Dest MAC, Src MAC, EtherType, Payload, FCS.
Switch: Learns Source MACs, Forwards Dest MACs, Floods Unknowns.
Broadcast MAC: FF:FF:FF:FF:FF:FF.
Hub: Layer 1, Dumb, 1 Collision Domain, Half-Duplex.
Switch: Layer 2, Smart, Many Collision Domains, Full-Duplex.
Router: Layer 3, Breaks up Broadcast Domains.

#### 8 Memory Points to Lock In

IP is the GPS; MAC is the physical license plate.
MAC addresses are 6 bytes (48 bits). First 3 = Maker, Last 3 = Serial.
Switches only care about Layer 2 (MACs). They are blind to Layer 3 (IPs).
Switches learn by looking at the Source MAC of incoming frames.
Switches forward by looking at the Destination MAC of outgoing frames.
If a Switch doesn't know the destination, it FLOODS everyone.
Hubs = 1 big collision domain. Switches = 1 collision domain per port.
Routers stop Broadcasts. Switches pass Broadcasts along.
Are you ready for Chapter 6 — Routers and Routing (How packets navigate the global internet)?
Here is Chapter 6 of Computer Networks for Interviews — From Zero to Interview Ready.

