---
lesson_id: COMPUTER-NETWORKING-CH01-L04
title: "How the Internet Works"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 4
tags: "networking,how,the,internet,works"
original_slug: "net-how-the-internet-works"
---

**Summary.** Chapter 2: How the Internet Works
**Prerequisites.** None recorded.

---

If there is one question that defines software engineering, backend, and system design interviews, it is this:
"What happens when you type https://example.com into your browser and press Enter?"
This question is the holy grail of networking interviews. It tests your ability to connect all the moving parts of the internet into a single, cohesive story.
In this chapter, we will break down this exact journey step-by-step. We won't just memorize the steps; we will understand the why behind every hop.

### Step 1: The Browser and Local Cache

Before your computer sends anything over the network, it checks its memory.
The Browser Cache: Has it visited example.com recently? If yes, and the cache hasn't expired, it just loads the page instantly.
The OS/Router Cache: If the browser doesn't know the IP address, it asks your Operating System. If the OS doesn't know, it asks your local router.
If nobody knows the IP address, we must go out to the internet to find it. This brings us to the DNS.

### Step 2: DNS Resolution (Finding the Address)

Computers don't understand the words "example.com". They only understand IP addresses (like 93.184.216.34). We need a translator.

#### DNS (Domain Name System) [MUST KNOW]

What is it? The hierarchical, distributed phonebook of the internet that translates human-readable domain names into machine-readable IP addresses.
Why do we need it? Humans are good at remembering words (google.com), but computers need numerical IP addresses to route packets.
How does it work? Your computer asks a DNS Resolver (usually provided by your ISP). If the resolver doesn't know, it asks the Root Server, which points to the TLD Server (.com), which points to the Authoritative Server (which actually holds the IP for example.com).
Where is it used? Every single time you visit a website, call a third-party API, or connect to a cloud database.
Real-world example: Looking up a restaurant's name in your phone's contacts to find their phone number before calling them.
Technical look: A DNS query returns an A Record (IPv4 address) or AAAA Record (IPv6 address).
Beginner mistakes: Thinking DNS is just one giant, centralized server. It is actually a massively distributed global network of servers.
Interviewer ask: "What happens if a DNS server goes down?"
Strong Answer: If an authoritative server goes down, the website becomes unreachable by its domain name, even if the actual web servers are running perfectly. However, intermediate resolvers might still have the IP cached, so some users might still reach it temporarily. This is why high-availability DNS architectures are critical.

### Step 3: Establishing the Connection (TCP & Ports)

Now your browser has the IP address (93.184.216.34). But a server runs many applications at once (a web server, an email server, an SSH terminal). How does the browser know which application to talk to? It uses Ports.

#### Ports [MUST KNOW]

What is it? A 16-bit number (ranging from 0 to 65535) that identifies a specific application or process running on a device.
Why do we need it? An IP address gets the data to the correct building. The Port gets the data to the correct apartment inside that building.
How does it work? The destination port is included in the TCP/UDP header. The server's operating system reads the port and hands the data to the listening application.
Where is it used? Every network connection. Web traffic uses ports 80 (HTTP) and 443 (HTTPS). Databases use 5432 (PostgreSQL) or 3306 (MySQL). SSH uses 22.
Real-world example: The apartment number in a large residential building.
Technical look: 192.168.1.5:443 (IP address combined with port).
Beginner mistakes: Thinking a port is a physical hole you plug a cable into. A port is purely a logical software concept.
Interviewer ask: "Can I run two different web servers on the exact same IP address?"
Strong Answer: Yes, as long as they are listening on different ports. For example, one web server can listen on port 8080, and another on port 8081 on the same machine.
Once the browser knows the IP and the Port (usually 443 for HTTPS), it must establish a reliable connection before sending the actual webpage request. It uses TCP for this.

#### TCP 3-Way Handshake [MUST KNOW]

What is it? The initial process TCP uses to establish a reliable, two-way connection between a client and a server before any actual data is sent.
Why do we need it? To ensure both devices are online, ready to receive data, and agree on starting sequence numbers (so packets can be ordered correctly).
How does it work?
SYN: Client sends a "Synchronize" packet to the server ("I want to connect").
SYN-ACK: Server replies with "Synchronize-Acknowledge" ("I hear you, and I am ready").
ACK: Client sends an "Acknowledge" packet ("Great, let's start talking").
Where is it used? Every HTTP, HTTPS, SSH, and Database connection.
Real-world example: A formal phone call.
You: "Can you hear me?" (SYN)
Them: "Yes I can hear you, can you hear me?" (SYN-ACK)
You: "Yes, I hear you perfectly." (ACK) -> Now the actual conversation begins.
Technical look: The TCP header contains flag bits: SYN=1, ACK=1.
Beginner mistakes: Thinking the actual HTTP request (like GET /index.html) is sent during the handshake. The handshake only sets up the pipe; the HTTP request is sent after the ACK.
Interviewer ask: "Why is it 3 steps and not 2?"
Strong Answer: A 2-way handshake could lead to "half-open" connections. If the client's initial SYN packet was delayed and the server sent a SYN-ACK, but the client never received it, the server would think the connection is open and allocate memory for it. The 3rd step (ACK) confirms to the server that the client actually received the SYN-ACK and is genuinely ready.
(Note: If the URL is https://, a TLS Handshake happens immediately after the TCP handshake to set up encryption. We will cover this deeply in Chapter 9).

### Step 4: The Journey (Packets and Routing)

The connection is open. The browser now sends the HTTP GET / request. But it doesn't send the whole request as one giant block of data. It chops it up into Packets.

#### Packets and IP [MUST KNOW]

What is it? A small, formatted chunk of data sent across a network.
Why do we need it? If we sent a 5GB movie as one single stream of data, a single error would corrupt the whole thing, and it would clog up the network for everyone else. Chopping data into packets allows multiple users to share the same cables and allows routers to easily route and recover lost chunks.
How does it work? The Transport layer breaks the data into segments. The Network layer wraps each segment in an IP Header (containing Source IP, Destination IP, and TTL).
Where is it used? All internet traffic is packet-switched.
Real-world example: Sending a 1,000-piece jigsaw puzzle through the mail. Instead of shipping one giant, fragile box, you put the pieces into 10 small, padded envelopes. If one envelope gets lost, you only ask the sender to re-mail that specific envelope, not the whole puzzle.
Technical look: [ MAC Header | IP Header (Src IP, Dest IP) | TCP Header (Src Port, Dest Port) | Payload (Actual Data) | FCS ]
Beginner mistakes: Thinking a file travels across the internet in one solid piece. It is always fragmented into packets that might even take different physical routes to the destination.
Interviewer ask: "What happens if a packet gets lost in transit?"
Strong Answer: The receiver notices a gap in the sequence numbers. It does not acknowledge the missing packet. The sender's TCP protocol will eventually time out, realize the ACK wasn't received, and retransmit that specific packet.
These packets travel out of your computer, through your local switch, to your router. Your router looks at the Destination IP, consults its routing table, and passes it to your ISP. From there, the packet bounces through dozens of Routers across the globe, guided purely by IP addresses, until it reaches the server's network.

### Step 5: The Server and The Response

The packets arrive at the example.com server.
The server's network card reads the MAC address to ensure it's the right physical machine.
It reads the IP address to ensure it's the right network.
It reads the Port (443) and hands the packets to the Web Server software (like Nginx or Apache).
The web server reassembles the packets, reads the HTTP GET request, fetches the HTML file from its storage or database, and wraps the HTML into new Response Packets.
The server sends the response packets back across the internet. They arrive at your browser, which renders the HTML into the webpage you see on your screen!

### Visual Diagram: The End-to-End Journey

[Your Browser] 
      |
      |-- (1) Checks local cache. Not found.
      |
[DNS Resolver] <---- (2) "Where is example.com?"
      |
      |-----> Returns IP: 93.184.216.34
      |
[Your Browser] 
      |
      |-- (3) TCP 3-Way Handshake (SYN -> SYN-ACK -> ACK) to Port 443
      |
      |-- (4) HTTP GET Request chopped into Packets
      |
[Local Router] ---> [ISP Router] ---> [Internet Backbone] ---> [Server Router]
                                                                   |
                                                             [Web Server]
                                                                   |
      <--- (5) HTTP Response (HTML/CSS) sent back in Packets <-----|
      |
[Your Browser] Renders the screen!

### Chapter 2 Review


#### Key Takeaways

"What happens when you type a URL?" is the ultimate test of your end-to-end networking knowledge.
DNS translates names to IPs using a distributed hierarchy.
Ports allow a single IP address to run multiple network services simultaneously.
The TCP 3-Way Handshake guarantees a reliable pipe is open before data is sent.
Packets allow large files to be sent efficiently and reliably across shared networks.

#### Common Mistakes

Mistake: Saying "The browser sends the HTTP request to the DNS server." Correction: The browser only asks DNS for the IP address. The actual HTTP request is sent to the Web Server at that IP address.
Mistake: Confusing the TCP Handshake with the HTTP Request. Correction: TCP is the transport pipe. HTTP is the language spoken inside the pipe. TCP connects first; then HTTP speaks.
Mistake: Forgetting the TLS Handshake. Correction: If the URL is https://, a cryptographic TLS handshake happens after TCP connects, but before the HTTP request is sent.

#### Interview Questions

Q: Walk me through what happens when I type https://google.com and press enter.
A: (Structure your answer chronologically): First, the browser checks its cache. If missed, it queries DNS to resolve google.com to an IP address. Then, the browser initiates a TCP 3-way handshake with the server on port 443. Because it's HTTPS, a TLS handshake occurs to establish encryption keys. Finally, the browser sends an HTTP GET request. The server processes it and sends back an HTTP response containing the HTML, which the browser renders.
Q: Why do we use packet switching instead of sending a continuous stream of data?
A: Packet switching allows network links to be shared among many users simultaneously (multiplexing). It also allows for error recovery; if one packet is corrupted, only that small packet needs to be retransmitted, rather than the entire file. Furthermore, routers can dynamically route individual packets around congested or broken network paths.
Q: What is the difference between a port and an IP address?
A: An IP address identifies a specific device on a network, like a street address for a house. A port identifies a specific application or service running on that device, like a specific apartment number inside that house.

#### Quick Revision

DNS: Domain Name -> IP Address.
Port: IP Address -> Specific App.
TCP Handshake: SYN, SYN-ACK, ACK.
Packet: Small chunk of data with headers (IP + TCP).
HTTP: The actual request/response data sent inside the TCP connection.

#### 8 Memory Points to Lock In

DNS is the phonebook of the internet.
IP gets it to the computer; Port gets it to the app.
HTTP Port = 80, HTTPS Port = 443, SSH Port = 22.
TCP Handshake: "Hi" -> "Hi, I hear you" -> "Great, let's talk".
TLS Handshake happens after TCP, before HTTP.
Data is chopped into packets to prevent network clogging and allow error recovery.
Routers look at IP headers; Switches look at MAC headers.
The web server doesn't know what a browser is; it just processes an HTTP text request and sends an HTTP text response back.
Are you ready for Chapter 3 — Network Models (OSI vs TCP/IP)?
Here is Chapter 3 of Computer Networks for Interviews — From Zero to Interview Ready.

