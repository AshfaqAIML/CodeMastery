---
lesson_id: COMPUTER-NETWORKING-CH01-L16
title: "Routers and Routing"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 16
tags: "networking,routers,and,routing"
original_slug: "net-routers-and-routing"
---

**Summary.** Chapter 6: Routers and Routing
**Prerequisites.** None recorded.

---

In Chapter 5, we learned that a Switch connects devices inside the same building (the same local network). But what happens when you want to send an email from your laptop in New York to a server in Tokyo? A switch is useless here; it only knows about local MAC addresses.
To cross the globe, we need to connect entirely different networks together. We need the highway system of the internet. We need Routers.
In this chapter, we will break down how routers make split-second decisions to guide your packets across millions of miles of fiber optic cables, and the clever mechanisms that prevent the internet from collapsing into an infinite loop.

### 1. The Router and Packet Forwarding [MUST KNOW]

What is it? A Layer 3 (Network Layer) device that connects different IP networks together and forwards packets based on their logical IP addresses.
Why do we need it? Switches only deliver data locally. Routers act as the gateways that allow data to leave your local network and travel across the global internet.
How does it work? A router receives a frame, strips off the Layer 2 MAC header, and looks at the Layer 3 IP header. It checks its Routing Table to find the best path to the destination IP, wraps the packet in a new Layer 2 frame, and sends it out the correct interface toward the next router (the "Next Hop").
Where is it used? The edge of your home network (your home router), corporate firewalls, and the massive core backbone of the internet.
Real-world example: A highway interchange or an international airport hub. A local road (Switch) gets you to the airport. The airport (Router) looks at your ticket (IP Address) and puts you on a specific plane (Next Hop) heading toward your destination city.
Technical look: When a packet passes through a router, the Source and Destination IP addresses stay exactly the same, but the Source and Destination MAC addresses change at every single hop.
Beginner mistakes: Thinking routers change the destination IP address to route the packet. Correction: Pure routing never changes the destination IP. It only changes the MAC addresses to get the packet to the next physical device in the chain. (Note: NAT changes IPs, but NAT is a separate function from pure routing).
Interviewer ask: "As a packet travels from New York to London through 20 different routers, what happens to the MAC and IP addresses?"
Strong Answer: The Source and Destination IP addresses remain unchanged from start to finish because they represent the ultimate endpoints. However, the MAC addresses are rewritten at every single router hop. Router 1 strips the original MACs and writes its own MAC and Router 2's MAC. Router 2 strips those and writes its own MAC and Router 3's MAC, and so on.

### 2. The Routing Table & The Default Gateway [MUST KNOW]

How does a router know which physical cable to send a packet down? It consults its internal map, called the Routing Table.
Every router, from the cheap one in your house to the massive ones at Google, has a routing table. It generally contains three main pieces of information for every route:
Destination Network: The target IP range (e.g., 192.168.2.0/24).
Next Hop / Gateway: The IP address of the very next router in the chain that is closer to the destination.
Interface: The physical port on the router to send the data out of.

#### Longest Prefix Match (The Golden Rule of Routing)

What happens if a router has two overlapping routes in its table?
Route A: 10.0.0.0/8 (Matches any IP starting with 10)
Route B: 10.1.5.0/24 (Matches IPs starting with 10.1.5)
If a packet arrives for 10.1.5.99, which route does the router use? It uses Longest Prefix Match. The router will always choose the most specific route (the one with the largest subnet mask / highest CIDR number). Route B (/24) is more specific than Route A (/8), so the packet takes Route B. Interviewers love testing this concept.

#### The Default Gateway (0.0.0.0/0)

What if a packet arrives at your home router destined for 8.8.8.8 (Google), but your router's table doesn't have a specific entry for Google? It uses the Default Route (often written as 0.0.0.0/0). This is the "catch-all" rule. It essentially says: "If you don't know exactly where this packet goes, hand it to the Default Gateway." For your home network, the Default Gateway is your ISP's massive router.

### 3. TTL (Time To Live) [MUST KNOW]

Imagine a routing table gets misconfigured, and Router A thinks the path to Google is through Router B, but Router B thinks the path to Google is through Router A. The packet will bounce back and forth between them forever, creating a Routing Loop and eventually crashing the network.
What is it? An 8-bit field in the IPv4 header designed to prevent packets from looping infinitely.
Why do we need it? To ensure that misconfigured packets eventually die and are discarded rather than clogging up the internet forever.
How does it work? When a packet is created, the sender assigns it a TTL value (commonly 64, 128, or 255). Every time the packet passes through a router, the router subtracts 1 from the TTL. If the TTL reaches 0, the router immediately drops the packet and sends an "ICMP Time Exceeded" error message back to the sender.
Where is it used? Every IP packet in existence. (This is also how the traceroute command works, which we will cover in Chapter 14).
Real-world example: An expiration date on a physical letter. If the letter gets lost in the postal system and bounces around sorting facilities, the postmaster will eventually see the expiration date has passed and throw it in the recycling bin rather than delivering it 10 years late.
Technical look:
Packet leaves Laptop: TTL = 64
Passes Router 1: TTL = 63
Passes Router 2: TTL = 62
...
Passes Router 64: TTL = 0 -> DROP PACKET.
Beginner mistakes: Thinking TTL is measured in seconds or milliseconds. Correction: It is measured in "hops" (router jumps), not time.
Interviewer ask: "If I ping a server and the ping fails, how does TTL help me figure out what went wrong?"
Strong Answer: If I get a "Request Timed Out", the packet might have been dropped by a firewall silently. But if I get a "TTL Expired in Transit" error, I know the packet successfully traveled through the network but got caught in a routing loop, or the destination is simply too many hops away (greater than 255 hops).

### 4. Static vs. Dynamic Routing [IMPORTANT]

How do routers build their routing tables? Do network engineers type them all in manually?

#### Static Routing

What is it? A network administrator manually types the routes into the router's configuration.
Pros: Highly secure, uses zero CPU overhead, completely predictable.
Cons: Terrible for scaling. If a cable gets cut across the country, a static router won't know about it and will keep sending packets into a black hole until a human fixes it.
Use Case: Small home networks, or a "Default Route" pointing to an ISP.

#### Dynamic Routing

What is it? Routers run special protocols that allow them to "gossip" with neighboring routers, automatically sharing their routing tables and discovering the best paths in real-time.
Pros: Self-healing. If a fiber cable is cut, dynamic routers instantly realize the path is dead and recalculate a new route around the outage in seconds.
Cons: Consumes CPU and network bandwidth.
Use Case: Corporate networks and the entire global Internet.

#### The Two Flavors of Dynamic Routing (Conceptual)

IGP (Interior Gateway Protocols): Used inside a single company's network. OSPF is the most popular. It maps out every single link inside the company and calculates the mathematically shortest path.
EGP (Exterior Gateway Protocols): Used to connect different companies and ISPs together. BGP (Border Gateway Protocol) is the undisputed king here. BGP is the protocol that glues the entire internet together. It doesn't just look for the shortest path; it looks for paths based on business contracts and policies between ISPs.

### 5. Router vs. Switch (The Ultimate Comparison) [MUST KNOW]

Interviewers will almost always ask you to compare these two. Memorize this distinction.

### Visual Diagram: The 3-Router Journey

Watch how the IP stays the same, but the MAC changes at every hop.
[Laptop] (Src IP: 192.168.1.10, Src MAC: AA) 
   | sends packet to Google (Dest IP: 8.8.8.8)
   | sends to Default Gateway (Router 1 MAC: BB)
   V
[Router 1] 
   | 1. Strips MAC AA and BB.
   | 2. Checks Routing Table for 8.8.8.8. Next Hop is Router 2.
   | 3. Wraps packet in NEW frame: (Src MAC: CC, Dest MAC: DD)
   V
[Router 2]
   | 1. Strips MAC CC and DD.
   | 2. Decrements TTL by 1.
   | 3. Checks Table. Next Hop is Router 3.
   | 4. Wraps packet in NEW frame: (Src MAC: EE, Dest MAC: FF)
   V
[Router 3] -> Sends to [Google Server] (Dest IP: 8.8.8.8)

Notice: The IP addresses (192.168.1.10 -> 8.8.8.8) NEVER changed.
Notice: The MAC addresses changed 3 times!

### Chapter 6 Review


#### Key Takeaways

Routers connect different IP networks and route packets based on Layer 3 IP addresses.
Switches connect devices on the same network and forward frames based on Layer 2 MAC addresses.
Routing Tables tell the router where to send packets. If no specific route matches, the packet goes to the Default Gateway.
Longest Prefix Match ensures the router always picks the most specific route available.
TTL (Time To Live) prevents infinite routing loops by dropping packets that have passed through too many routers.
Dynamic Routing (like OSPF and BGP) allows the internet to automatically heal itself when cables break.

#### Common Mistakes

Mistake: Thinking routers change the destination IP address to route traffic. Correction: Pure routing only changes the MAC addresses. The IP header is sacred and stays intact from source to destination (unless NAT is explicitly applied).
Mistake: Saying TTL is measured in seconds. Correction: It is measured in "hops". A TTL of 64 means the packet can pass through 64 routers before dying.
Mistake: Believing switches and routers are the same thing because modern home Wi-Fi boxes do both. Correction: A home "router" is actually a 3-in-1 device: a Switch (for your LAN ports), a Router (to connect to the ISP), and a Wireless Access Point. In enterprise and interviews, they are strictly separate concepts.

#### Interview Questions

Q: What is the difference between a Switch and a Router regarding Broadcasts?
A: A switch forwards broadcast frames (FF:FF:FF:FF:FF:FF) out of all its ports, meaning all connected devices share one Broadcast Domain. A router does not forward broadcasts. It stops them at the interface, meaning every port on a router is its own separate Broadcast Domain. This is crucial for preventing network-wide storms.
Q: Explain Longest Prefix Match.
A: When a router looks up a destination IP in its routing table, it might find multiple overlapping routes. Longest Prefix Match dictates that the router will always choose the route with the most specific subnet mask (the highest CIDR number, like /24 over /16), because it represents the most precise path to the destination.
Q: Why is BGP so important to the internet?
A: BGP (Border Gateway Protocol) is the Exterior Gateway Protocol that connects different Autonomous Systems (like Comcast, AT&T, and AWS) together. While OSPF finds the fastest path inside a single company, BGP routes traffic between companies based on business policies and peering agreements. It is the routing protocol that makes the global internet function.

#### Quick Revision

Router: Layer 3, uses IP, connects different networks.
Switch: Layer 2, uses MAC, connects devices on the same network.
Routing Table: The map the router uses to find the Next Hop.
Default Gateway: The "catch-all" exit door (0.0.0.0/0).
Longest Prefix Match: Most specific route wins.
TTL: Decrements by 1 per hop. Prevents infinite loops.
Static Routing: Manual. Dynamic Routing: Automatic (OSPF/BGP).

#### 8 Memory Points to Lock In

Routers route between networks (IP). Switches switch within a network (MAC).
IP addresses stay the same across the internet; MAC addresses change at every router.
Routers block broadcasts. Switches pass them.
Longest Prefix Match means /24 beats /16.
The Default Gateway is the route of last resort (0.0.0.0/0).
TTL is measured in hops, not seconds.
When TTL hits 0, the router drops the packet and sends an ICMP error.
BGP is the protocol that connects the entire global internet.
Are you ready for Chapter 7 — TCP and UDP (The Transport Layer: Reliability vs. Speed)?
Here is Chapter 7 of Computer Networks for Interviews — From Zero to Interview Ready.

