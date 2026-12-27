---
lesson_id: COMPUTER-NETWORKING-CH01-L07
title: "IP Addresses and Networking Basics"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 7
tags: "networking,ip,addresses,and,networking,basics"
original_slug: "net-ip-addresses-and-networking-basics"
---

**Summary.** Chapter 4: IP Addresses and Networking Basics
**Prerequisites.** None recorded.

---

In Chapter 1, we learned that an IP address is like a street address for your computer. But if you look closely at an IP address, it’s actually doing two jobs at the exact same time.
It identifies the Network (the street you live on) and the Host (your specific house number on that street).
In this chapter, we are going to look under the hood of IP addresses. We will cover how networks are divided (subnetting), how computers automatically get their addresses (DHCP), and the clever trick that kept the internet from collapsing in the 2010s (NAT). If you are interviewing for Backend, Cloud, or DevOps roles, subnetting and NAT are guaranteed to come up.

### 1. IPv4 vs. IPv6 [MUST KNOW]

There are two versions of the Internet Protocol in use today.

#### IPv4 (Internet Protocol version 4)

What is it? The standard addressing system that built the modern internet.
Technical look: It is a 32-bit address written in dotted-decimal format. Example: 192.168.1.15.
The Problem: 32 bits means there are only $2^{32}$ possible addresses. That equals roughly 4.3 billion addresses. With over 20 billion connected devices on Earth today, we completely ran out of public IPv4 addresses years ago.

#### IPv6 (Internet Protocol version 6)

What is it? The successor to IPv4, created to solve the address exhaustion problem.
Technical look: It is a 128-bit address written in hexadecimal. Example: 2001:0db8:85a3:0000:0000:8a2e:0370:7334.
The Scale: 128 bits provides $2^{128}$ addresses. That is roughly 340 undecillion addresses—enough to give every grain of sand on Earth its own IP address.
Interviewer ask: "If IPv6 is so much better and we ran out of IPv4 addresses, why is the whole internet not using IPv6 yet?"
Strong Answer: Migrating the entire global internet to a new protocol is incredibly expensive and complex. Instead of switching immediately, engineers invented NAT (Network Address Translation), which allowed thousands of devices to share a single public IPv4 address. NAT essentially put life-support on IPv4, delaying the absolute necessity of IPv6.

### 2. Network Address vs. Host Address & Subnet Masks [MUST KNOW]

How does a router know which part of 192.168.1.15 is the "Street" (Network) and which part is the "House" (Host)? It uses a Subnet Mask.

#### The Subnet Mask

What is it? A 32-bit number that acts as a filter, separating the IP address into the Network portion and the Host portion.
Why do we need it? Routers need to know if a packet is destined for a computer on the local network (which it can deliver directly) or a computer on the internet (which it must send to the default gateway).
How does it work? A subnet mask is made of contiguous 1s followed by contiguous 0s.
The 1s cover the Network part.
The 0s cover the Host part.
Real-world example: A Zip Code. The Zip Code (Network) tells the post office what city to send the mail to. The street address (Host) tells the local mail carrier which specific house gets the package.
Technical look:
IP: 192.168.1.15
Subnet Mask: 255.255.255.0 (In binary: 11111111.11111111.11111111.00000000)
Because the first three octets are 255 (all 1s), 192.168.1 is the Network. .15 is the Host.
Beginner mistakes: Thinking the subnet mask is sent across the internet. Correction: Subnet masks are only used locally by the device and the local router to make forwarding decisions.
Interviewer ask: "What is the Network Address and the Broadcast Address?"
Strong Answer: In any subnet, the very first IP address (where all host bits are 0, e.g., 192.168.1.0) is the Network Address—it identifies the network itself and cannot be assigned to a computer. The very last IP address (where all host bits are 1, e.g., 192.168.1.255) is the Broadcast Address—used to send a message to everyone on that local network. Neither can be assigned to a host.

### 3. CIDR and Basic Subnetting [MUST KNOW]

Writing 255.255.255.0 is tedious. Engineers invented CIDR (Classless Inter-Domain Routing) notation to make it shorter. CIDR simply counts the number of 1s in the subnet mask and puts a slash after the IP address.
255.255.255.0 has twenty-four 1s. So, it becomes /24.
192.168.1.0 with a mask of 255.255.255.0 is written as 192.168.1.0/24.

#### How to calculate Subnets in an Interview (The Cheat Code)

Interviewers love asking: "How many usable IP addresses are in a /28 subnet?"
Do not try to do complex binary math in your head. Memorize this rule and this sequence.
The Formula: Total IPs in a subnet = $2^{(32 - \text{CIDR number})}$ Usable Host IPs = Total IPs - 2 (Remember, we subtract the Network Address and the Broadcast Address).
The Sequence (Memorize This!):
/32 = 1 IP (Used for a single specific host)
/31 = 2 IPs (Used for point-to-point router links)
/30 = 4 IPs (2 usable hosts)
/29 = 8 IPs (6 usable hosts)
/28 = 16 IPs (14 usable hosts)
/27 = 32 IPs (30 usable hosts)
/26 = 64 IPs (62 usable hosts)
/25 = 128 IPs (126 usable hosts)
/24 = 256 IPs (254 usable hosts) <- The standard home/office network
/16 = 65,536 IPs
/8 = 16,777,216 IPs
Example Scenario: Interviewer: "I need to set up a new cloud VPC for a database cluster. I need exactly 14 servers. What CIDR block should I use to waste the fewest IP addresses?"
Your thought process: I need 14 usable hosts. Looking at my sequence, a /28 gives 16 total IPs (14 usable). A /27 gives 32 total IPs (30 usable), which is too big.
Strong Answer: "I would use a /28 subnet. It provides exactly 16 total IP addresses, leaving 14 usable for the servers after accounting for the network and broadcast addresses."

### 4. NAT (Network Address Translation) [MUST KNOW]

This is the magic that saved IPv4.
What is it? A technique where a router modifies the IP address information in packet headers while in transit, allowing multiple devices on a private network to share a single public IP address.
Why do we need it? Because we ran out of public IPv4 addresses. It also provides a layer of security by hiding internal private IP addresses from the public internet.
How does it work?
Your laptop (192.168.1.50) sends a packet to Google (8.8.8.8).
The packet hits your home router.
The router strips off your private source IP (192.168.1.50) and replaces it with the router's Public IP (e.g., 74.125.24.100).
The router writes this translation down in a NAT Table so it remembers who asked for what.
When Google replies to 74.125.24.100, the router checks its table, swaps the destination IP back to 192.168.1.50, and sends it to your laptop.
Where is it used? Every home router, corporate firewall, and AWS Cloud NAT Gateway.
Real-world example: A corporate receptionist. When you call a company, you dial one public phone number. The receptionist answers, looks at a directory, and forwards your call to the specific internal extension of the employee you want to reach. The outside world only ever sees the main company number.
Technical look: The router uses PAT (Port Address Translation). It assigns a random, unique "Source Port" to your outbound packet to keep track of which internal device it belongs to.
Beginner mistakes: Thinking NAT is a routing protocol. Correction: NAT is an address manipulation function performed by routers/firewalls.
Interviewer ask: "If I have a private web server inside my home network, how can my friend on the internet access it through NAT?"
Strong Answer: Standard NAT only allows outbound connections (from inside to outside). To allow inbound connections to a private server, you must configure Port Forwarding (or Static NAT) on the router. This tells the router: "Any traffic hitting your public IP on Port 80 should be forwarded directly to the private IP of my web server."

### 5. DHCP (Dynamic Host Configuration Protocol) [MUST KNOW]

When you walk into a Starbucks and connect to the Wi-Fi, you don't manually type an IP address, subnet mask, and router IP into your phone. It happens automatically. That is DHCP.
What is it? A network management protocol used to automatically assign IP addresses and network configuration parameters to devices on a network.
Why do we need it? Manual IP assignment is impossible at scale and leads to IP conflicts (two devices accidentally getting the same IP).
How does it work? It uses the DORA process:
Discover: The new device broadcasts a shout: "I am new! I need an IP!"
Offer: The DHCP server hears it and replies: "I have 192.168.1.50 available. Want it?"
Request: The device replies: "Yes, I will take 192.168.1.50."
Acknowledge: The server finalizes it: "Great, it's yours for the next 24 hours (the Lease Time)."
Where is it used? Home routers, enterprise networks, and Cloud VPCs (like AWS EC2 instance auto-assignment).
Real-world example: Getting a valet ticket at a restaurant. You don't pick your parking spot; the valet (DHCP server) assigns you a specific spot (IP) for a specific duration (Lease time). When you leave, the spot is given to someone else.
Beginner mistakes: Thinking DHCP assigns MAC addresses. Correction: MAC addresses are physical and permanent. DHCP only assigns logical IP addresses.
Interviewer ask: "What happens if a device's DHCP lease expires?"
Strong Answer: The device will attempt to request a renewal from the DHCP server before it expires. If the server is unreachable and the lease fully expires, the device loses its network connectivity. In modern OSs, it will often assign itself an APIPA (Automatic Private IP Addressing) address in the 169.254.x.x range, which only allows communication on the immediate local link, not the internet.

### 6. Localhost and Loopback [IMPORTANT]

Sometimes, a computer needs to talk to itself.
What is it? The Loopback address is a special IP address range (127.0.0.0/8 in IPv4, usually 127.0.0.1, and ::1 in IPv6) that routes traffic back to the same device.
Why do we need it? For testing and development. If you are writing a web server on your laptop, you can test it by pointing your browser to http://127.0.0.1:8080 or http://localhost:8080 without ever sending data out to your physical network card.
Where is it used? Local software development, database connections (e.g., connecting a backend app to a database running on the same server), and health checks.
Technical look: Pinging 127.0.0.1 is the fastest way to verify that your computer's internal TCP/IP stack is functioning correctly.

### Visual Diagram: The Subnetting & NAT Journey

[Internal Network: 192.168.1.0/24]
   |
   |-- [Laptop A: 192.168.1.10] -- sends packet to Google (8.8.8.8)
   |                                 Source IP: 192.168.1.10
   |
[Home Router / NAT Gateway]
   | 1. Checks routing table. Destination is Internet.
   | 2. NAT Table: Map (192.168.1.10, Port 54321) -> (Public IP, Port 9000)
   | 3. Rewrites packet header!
   |
   |--> [Packet leaves Router] 
         Source IP: 74.125.24.100 (Public IP)
         Source Port: 9000
         Dest IP: 8.8.8.8 (Google)
         |
         V
     [THE INTERNET]

### Chapter 4 Review


#### Key Takeaways

IPv4 is 32-bit (we ran out); IPv6 is 128-bit (the future).
Subnet Masks divide an IP into a Network ID (street) and Host ID (house).
CIDR (/24) is shorthand for subnet masks. Memorize the powers of 2 for quick interview math.
Always subtract 2 from total subnet IPs (Network Address and Broadcast Address).
NAT allows thousands of private devices to share one public IP, keeping IPv4 alive.
DHCP automatically hands out IPs using the DORA process.
127.0.0.1 (Localhost) is how a computer talks to itself.

#### Common Mistakes

Mistake: Saying a /24 network has 256 usable hosts. Correction: It has 256 total IPs, but only 254 usable hosts (minus network and broadcast).
Mistake: Thinking NAT changes the MAC address. Correction: NAT operates at Layer 3 and only modifies IP addresses and Layer 4 Ports. MAC addresses are stripped and rewritten at every router hop anyway.
Mistake: Confusing the "Network Address" with the "Router's IP". Correction: The Network Address (e.g., 192.168.1.0) identifies the network itself and cannot be used. The router usually takes the first usable host address (e.g., 192.168.1.1).

#### Interview Questions

Q: Explain the DORA process in DHCP.
A: It stands for Discover, Offer, Request, Acknowledge. A client broadcasts a Discover message to find a DHCP server. The server responds with an Offer of an IP. The client sends a Request to accept that specific IP, and the server sends an Acknowledge to finalize the lease.
Q: What is the difference between a public and private IP address? Why do we use private IPs?
A: Public IPs are globally routable on the internet. Private IPs (like 192.168.x.x or 10.x.x.x) are reserved for internal local networks and are dropped by internet routers. We use them to conserve the limited public IPv4 address space and to add a layer of security by hiding internal network topology from the outside world.
Q: I have a /26 subnet. How many subnets can I carve out of a /24 network, and how many hosts per subnet?
A: A /24 has 256 total IPs. A /26 has 64 total IPs. Therefore, I can carve exactly four /26 subnets out of a /24. Each /26 subnet will have 62 usable host IPs (64 total minus 2 for network and broadcast).

#### Quick Revision

IPv4: 32-bit, dotted decimal.
IPv6: 128-bit, hexadecimal.
Subnet Mask: Defines Network vs Host bits.
CIDR: /X notation (counts the 1s in the mask).
NAT: Translates Private IP <-> Public IP.
DHCP: D.O.R.A. (Dynamic IP assignment).
Localhost: 127.0.0.1 (Loopback).
Subnet Math: $2^{(32 - \text{CIDR})} - 2$.

#### 10 Memory Points to Lock In

IPv4 = 32 bits. IPv6 = 128 bits.
Subnet Mask = The filter that separates Street from House Number.
/24 = 256 IPs (254 usable). The gold standard for local networks.
Always subtract 2 from total IPs (Network ID + Broadcast ID).
NAT is the reason IPv4 hasn't died yet.
PAT (Port Address Translation) allows NAT to track multiple devices using Ports.
DHCP uses DORA (Discover, Offer, Request, Acknowledge).
APIPA (169.254.x.x) means your DHCP server is broken.
127.0.0.1 is the loopback address (Localhost).
A /32 represents exactly one single IP address.
Are you ready for Chapter 5 — MAC Addresses, Ethernet and Switching (How local networks actually move data)?
Here is Chapter 5 of Computer Networks for Interviews — From Zero to Interview Ready.

