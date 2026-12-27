---
lesson_id: COMPUTER-NETWORKING-CH01-L09
title: "Network Devices"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 9
tags: "networking,network,devices"
original_slug: "net-network-devices"
---

**Summary.** Chapter 11: Network Devices
**Prerequisites.** None recorded.

---

In previous chapters, we learned the rules of networking: how IP addresses route traffic, how MAC addresses deliver it locally, and how TCP guarantees delivery.
But rules need enforcers. The internet is built on physical and virtual hardware that reads these rules and moves data accordingly.
In software engineering and system design interviews, you won't be asked to configure a physical Cisco router. But you will be asked to design architectures using Load Balancers, Reverse Proxies, Firewalls, and API Gateways. You must know exactly what each device does, what layer it operates on, and how they differ.
Let’s walk through the networking hardware closet, from the dumbest cables to the smartest traffic managers.

### 1. The Local Network Devices (Layer 1 & 2) [MUST KNOW]

These devices operate inside a single local network (like your home or a single data center rack). They do not know about the global internet.

#### The Hub (Layer 1 - Physical)

What it does: Receives an electrical signal on one port and blindly copies it out to all other ports.
The Vibe: A megaphone.
Interview Reality: Hubs are obsolete. You only need to know them to explain why Switches were invented. Hubs create massive collision domains and waste bandwidth.

#### The Switch (Layer 2 - Data Link)

What it does: Connects devices on the same local network. It reads MAC addresses and intelligently forwards frames only to the specific port where the destination device is plugged in.
The Vibe: A smart mailroom clerk who knows exactly which desk every employee sits at.
Interview Reality: Switches break up Collision Domains (every port is its own domain) but they do not break up Broadcast Domains.

#### The Access Point (AP) (Layer 2 - Data Link)

What it does: Bridges wireless devices (Wi-Fi) into a wired Ethernet network.
The Vibe: An invisible, wireless switch.
Technical note: An AP does not assign IP addresses (that’s the DHCP server's job) and it doesn't route traffic to the internet (that’s the router's job). It simply translates radio waves into Ethernet frames.

#### The Modem (Layer 1/2)

What it does: Modulates and Demodulates signals. It translates the digital 1s and 0s from your router into the analog/radio/light signals used by your ISP (Cable, DSL, Fiber).
The Vibe: A translator between your house's language and the telephone/cable company's language.

### 2. The Network Edge Devices (Layer 3) [MUST KNOW]

These devices connect different networks together. They are the gateways to the outside world.

#### The Router (Layer 3 - Network)

What it does: Connects different IP networks. It reads IP addresses, checks its routing table, and forwards packets toward their global destination.
The Vibe: An international airport hub. It doesn't care who you are inside the terminal; it just looks at your ticket (IP) and puts you on the right plane (Next Hop) to another city.
Interview Reality: Routers break up Broadcast Domains. A broadcast frame (FF:FF:FF:FF:FF:FF) hits a router and stops dead. It will not pass to the next network.

#### The Gateway (Layer 3 and above)

What it does: A gateway is not a specific physical box; it is a role. It is the "door" out of your current network.
The Vibe: The only bridge out of an island.
Technical note: In your home, your Router acts as the Default Gateway. In cloud environments (like AWS), a NAT Gateway or Internet Gateway serves this role. If a device doesn't know where to send a packet, it sends it to the Gateway.

### 3. Traffic Management & Security (Layer 4 to 7) [MUST KNOW]

This is where Backend, Cloud, and System Design interviews live. These devices sit at the edge of your application infrastructure to manage, secure, and distribute traffic.

#### The Firewall (Layer 3, 4, and 7)

What is it? A security device (hardware or software) that monitors and filters incoming and outgoing network traffic based on an organization's security policies.
Why do we need it? To prevent unauthorized access and block malicious traffic before it reaches your servers.
How does it work? It uses an Access Control List (ACL) or rules engine. Example: "Allow inbound TCP Port 443 from anywhere. Block inbound TCP Port 22 (SSH) except from the corporate IP."
Where is it used? Every cloud VPC (Security Groups), corporate edge, and personal OS.
Real-world example: A bouncer at a club checking IDs and dress codes against a VIP list.
Technical look:
Layer 3/4 Firewall: Filters by IP address and Port (Stateless/Stateful).
Layer 7 Firewall (WAF - Web Application Firewall): Inspects the actual HTTP payload to block SQL injection or XSS attacks.
Beginner mistakes: Thinking a firewall protects against bad code. Correction: A Layer 4 firewall cannot stop a valid HTTP request that triggers a bug in your application. You need a WAF or secure code for that.
Interviewer ask: "What is the difference between a stateless and stateful firewall?"
Strong Answer: A stateless firewall looks at each packet in isolation (e.g., "Is this IP allowed on this port?"). A stateful firewall tracks active connections. If an internal server makes an outbound request, a stateful firewall remembers this and automatically allows the inbound response back, without needing an explicit inbound rule.

#### The Load Balancer (Layer 4 and 7)

What is it? A device or software that distributes incoming network traffic across multiple backend servers to ensure no single server bears too much load.
Why do we need it? High availability, fault tolerance, and horizontal scaling. If one server crashes, the load balancer stops sending traffic to it.
How does it work? It uses algorithms like Round Robin, Least Connections, or IP Hash to pick a backend server for each incoming request. It also performs Health Checks (pinging the servers to see if they are alive).
Where is it used? Fronting web server fleets, microservices, and databases.
Real-world example: A supermarket with 10 checkout lanes. The greeter (Load Balancer) directs customers to the shortest line so no single cashier is overwhelmed.
Technical look:
Layer 4 LB: Routes based purely on IP and Port. Extremely fast, but blind to HTTP content.
Layer 7 LB: Routes based on HTTP headers, URLs, or cookies (e.g., "Send all /api traffic to Server Group A, and /images to Server Group B"). Smarter, but uses more CPU.
Beginner mistakes: Thinking Load Balancers only handle HTTP. Correction: They can balance any TCP/UDP traffic, including database connections and raw TCP sockets.
Interviewer ask: "If a backend server crashes, how does the Load Balancer know to stop sending it traffic?"
Strong Answer: Through active Health Checks. The Load Balancer periodically sends a lightweight request (like GET /health) to the backend servers. If a server fails to respond with a 200 OK within a timeout period, the LB marks it as "unhealthy" and removes it from the routing pool until it passes a check again.

#### The Proxy (Forward Proxy) (Layer 7)

What is it? An intermediary server that acts on behalf of clients to fetch resources from the internet.
Why do we need it? Privacy, bypassing geo-restrictions, corporate filtering, and caching.
How does it work? The client configures its browser to send all requests to the Proxy. The Proxy forwards the request to the internet, gets the response, and hands it back to the client. The destination server thinks the request came from the Proxy, not the client.
Real-world example: Sending your assistant to pick up your dry cleaning. The dry cleaner only interacts with your assistant.

#### The Reverse Proxy (Layer 7)

What is it? An intermediary server that acts on behalf of servers. It sits in front of web servers and receives all incoming client traffic.
Why do we need it? Security (hiding backend IPs), TLS termination, caching, compression, and load balancing.
How does it work? The client sends a request to the Reverse Proxy (e.g., Nginx). The Reverse Proxy decides which internal backend server should handle it, forwards the request, and returns the response to the client. The client has no idea how many backend servers exist.
Real-world example: A restaurant receptionist. You (the client) talk to the receptionist (Reverse Proxy). The receptionist assigns you to a waiter (Backend Server). You never walk directly into the kitchen to find a waiter yourself.
Technical look: Nginx, HAProxy, and Envoy are the most common Reverse Proxy softwares.
Beginner mistakes: Confusing Forward and Reverse proxies.
Memory Trick: Forward Proxy hides the Client. Reverse Proxy hides the Server.
Interviewer ask: "What is TLS Termination in a Reverse Proxy?"
Strong Answer: Decrypting HTTPS traffic at the Reverse Proxy so it can be sent as plain HTTP to the backend servers. This offloads the heavy CPU cost of encryption/decryption from the application servers to the proxy, simplifying certificate management since you only need the certificate on the proxy.

### 4. The Ultimate Device Comparison Table [MUST KNOW]

Memorize this table. It is the cheat sheet for networking and system design interviews.

### Visual Diagram: The Modern Web Architecture

How do these devices chain together in a real production environment?
[Internet User] 
      | (HTTPS)
[Cloud Firewall / WAF] (Blocks malicious IPs and SQL injections)
      |
[DNS / CDN] (Resolves domain, caches static assets)
      |
[Layer 7 Load Balancer / Reverse Proxy] (Terminates TLS, routes /api to backend)
      | (HTTP)
      +---> [Web Server 1] (App Logic)
      +---> [Web Server 2] (App Logic)
      +---> [Web Server 3] (App Logic)
               | (TCP Port 5432)
        [Internal Database Switch]
               |
        [Primary Database]

### Chapter 11 Review


#### Key Takeaways

Hubs are obsolete Layer 1 repeaters; Switches are smart Layer 2 devices that use MAC addresses.
Routers connect different networks using IP addresses and block broadcasts.
Gateways are the exit doors out of a network.
Firewalls enforce security rules based on IPs, Ports, or Application payloads (WAF).
Load Balancers distribute traffic across multiple servers for high availability.
Forward Proxies protect and represent clients. Reverse Proxies protect and represent servers.
In modern cloud architecture, Reverse Proxies and Load Balancers are often the same software (like Nginx or AWS ALB).

#### Common Mistakes

Mistake: Saying a Switch routes traffic to the internet. Correction: Switches only handle local LAN traffic. You must send traffic to a Router (Default Gateway) to leave the network.
Mistake: Confusing Forward and Reverse Proxies. Correction: Forward = Client's assistant. Reverse = Server's receptionist.
Mistake: Thinking Load Balancers only work at Layer 7 (HTTP). Correction: Layer 4 (TCP/UDP) load balancers are extremely common for databases and non-HTTP microservices because they are much faster.
Mistake: Believing a firewall prevents DDoS. Correction: Standard firewalls drop invalid packets, but a massive volumetric DDoS will still clog the network pipe before it even hits the firewall. You need upstream DDoS scrubbing for that.

#### Interview Questions

Q: What is the difference between a Layer 4 and Layer 7 Load Balancer?
A: A Layer 4 LB routes traffic based purely on IP addresses and TCP/UDP ports. It is very fast but cannot read the HTTP payload. A Layer 7 LB reads the actual HTTP headers, URLs, and cookies, allowing for smart routing (e.g., sending all /video requests to a specific server pool), but requires more CPU.
Q: Why would an architecture use a Reverse Proxy?
A: A Reverse Proxy hides the internal backend servers from the public internet, adding a layer of security. It can also handle TLS termination (offloading encryption costs from the app servers), compress responses, cache static files, and act as a load balancer.
Q: If I need to ensure my database is not accessible from the public internet, what devices do I use?
A: I would place the database in a private subnet behind a Firewall (or Cloud Security Group) that explicitly drops all inbound traffic from 0.0.0.0/0 on the database port. I would then use a Reverse Proxy or API Gateway at the public edge to handle user requests, which then securely communicates with the database over the internal private network.

#### Quick Revision

Hub: L1, Dumb, Broadcasts to all.
Switch: L2, MAC-based, Local delivery.
Router: L3, IP-based, Global routing, Stops broadcasts.
Gateway: The exit door of a network.
Firewall: The bouncer (IP/Port/Payload rules).
Load Balancer: The traffic distributor (Health checks, Round Robin).
Forward Proxy: Hides the Client.
Reverse Proxy: Hides the Server.

#### 8 Memory Points to Lock In

Switches use MACs. Routers use IPs.
Switches break Collision domains. Routers break Broadcast domains.
A Gateway is a role, usually played by a Router.
Forward Proxy = Client's shield. Reverse Proxy = Server's shield.
Load Balancers need Health Checks to know if a server is dead.
Layer 4 LB = Fast, Port-based. Layer 7 LB = Smart, URL-based.
TLS Termination happens at the Reverse Proxy to save backend CPU.
WAF (Web App Firewall) operates at Layer 7 to stop SQLi and XSS.
Are you ready for Chapter 12 — Performance and Reliability (Bandwidth, Latency, and keeping systems alive)?

