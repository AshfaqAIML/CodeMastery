---
lesson_id: COMPUTER-NETWORKING-CH01-L14
title: "Networking Interview Questions"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 40
order: 14
tags: "networking,networking,interview,questions"
original_slug: "net-networking-interview-questions"
---

**Summary.** Chapter 17: Networking Interview Questions
**Prerequisites.** None recorded.

---

This is the ultimate test. In a technical interview, the interviewer isn't just looking for textbook definitions. They are looking for mental models, troubleshooting logic, and production experience.
When you answer a networking question, a junior engineer recites a Wikipedia definition. A senior engineer explains why the technology exists, how it breaks in the real world, and what it means for system architecture.
Below are the most frequently asked networking questions in Software Engineering, Backend, Full-Stack, and System Design interviews. For each, we will look at the interviewer's true intent, the "Junior" answer to avoid, and the "Strong" answer that gets you hired.

### 1. The Holy Grail: "What happens when you type google.com into your browser and press Enter?" [MUST KNOW]

Why they are asking: This is the ultimate end-to-end test. It checks if you understand how DNS, TCP, TLS, HTTP, and rendering all chain together.
The Junior Answer: "The browser asks DNS for the IP address, connects to the server, downloads the HTML, and shows the page." (Too vague, misses critical steps).
The Strong Answer: "First, the browser checks its local cache for the IP address. If it’s not there, it queries a DNS resolver, which recursively checks the Root, TLD, and Authoritative servers to resolve google.com to an IP address. Once the IP is found, the browser initiates a TCP 3-way handshake (SYN, SYN-ACK, ACK) with the server on port 443. Because it's HTTPS, a TLS handshake immediately follows to negotiate encryption keys and verify the server's certificate. Once the secure tunnel is established, the browser sends an HTTP GET request for the root path. The server processes the request and sends back an HTTP response containing the HTML, CSS, and JavaScript. The browser then parses the DOM, fetches any linked sub-resources (reusing the TCP connection via HTTP/2 multiplexing), and renders the page."

### 2. "Explain the difference between TCP and UDP. When would you use each?" [MUST KNOW]

Why they are asking: They want to know if you understand the trade-off between reliability and speed, and if you know how to choose the right transport protocol for a specific application feature.
The Junior Answer: "TCP is reliable and UDP is unreliable. TCP is for websites and UDP is for ping." (Too simplistic, misses modern use cases).
The Strong Answer: "TCP is connection-oriented and guarantees reliable, ordered delivery using sequence numbers, acknowledgments, and retransmissions. It also handles flow and congestion control. It’s perfect for applications where data loss is unacceptable, like REST APIs, web browsing, and database queries. UDP is connectionless and fire-and-forget. It doesn't guarantee delivery or order, but it has virtually no overhead. It’s ideal for real-time applications where speed matters more than perfection, like live video streaming, VoIP, or multiplayer gaming. A great modern example is HTTP/3, which uses QUIC over UDP to bypass TCP's head-of-line blocking, giving us the reliability of TCP with the speed of UDP."

### 3. "A user reports your API is returning a 502 Bad Gateway. How do you troubleshoot this?" [MUST KNOW]

Why they are asking: This tests your practical debugging skills and your understanding of modern proxy/load balancer architectures.
The Junior Answer: "502 means the server is broken, so I would restart the server." (Incorrect assumption, misses the concept of a gateway).
The Strong Answer: "A 502 Bad Gateway means the reverse proxy or load balancer (like Nginx or an AWS ALB) received an invalid or empty response from the upstream backend servers. The proxy itself is working fine, but it can't talk to the app. I would troubleshoot in this order:
Check the backend health: Are the application servers actually running, or did they crash/OOM?
Check the ports: Is the backend listening on the correct port, or is it bound to 127.0.0.1 instead of 0.0.0.0?
Check timeouts: If the backend is just very slow, the proxy might be timing out (though that usually results in a 504 Gateway Timeout, some proxies return 502 on connection resets).
Check the logs: I'd look at the proxy's error logs to see the exact TCP error (e.g., 'Connection refused' vs 'Connection reset by peer')."

### 4. "Why do we need both IP addresses and MAC addresses?" [IMPORTANT]

Why they are asking: They are testing your understanding of Layer 2 vs. Layer 3 and why the OSI model is designed the way it is.
The Junior Answer: "MAC is for the hardware and IP is for the software." (Meaningless buzzwords).
The Strong Answer: "We need both because they solve two completely different routing problems. MAC addresses are physical and flat. They identify the specific hardware, but they have no geographical hierarchy. If we routed the internet using MAC addresses, every router would need a table of billions of individual devices, which is computationally impossible. IP addresses are logical and hierarchical. They act like Zip Codes, allowing routers to group millions of devices under a single routing rule. So, IP addresses get the packet across the globe to the correct local network, and the MAC address handles the final 'last-mile' delivery to the specific device on that local switch."

### 5. "How does a browser know it's talking to the real bank.com and not an attacker?" [MUST KNOW]

Why they are asking: This tests your understanding of TLS, Certificates, and the Chain of Trust.
The Junior Answer: "Because it uses HTTPS, which encrypts the data so the attacker can't read it." (Encryption doesn't prevent impersonation; authentication does).
The Strong Answer: "HTTPS provides encryption, but the authentication is what prevents impersonation. This is done via TLS Certificates and the Chain of Trust. When the browser connects, the server presents its certificate. The browser checks three things:
Is the certificate issued for the exact domain I requested?
Is the certificate expired?
Is it signed by a trusted Certificate Authority (CA)? The browser has a built-in list of trusted Root CAs. If the server's certificate chains back to one of those trusted roots, the browser trusts the server. An attacker cannot forge this because they don't possess the private key of the trusted CA."

### 6. "What is the difference between a Forward Proxy and a Reverse Proxy?" [MUST KNOW]

Why they are asking: This is a foundational System Design question. You cannot design scalable architectures without understanding reverse proxies.
The Junior Answer: "A forward proxy goes forward and a reverse proxy goes backward." (Nonsense).
The Strong Answer: "The difference is who they represent and who they hide. A Forward Proxy sits in front of clients. It acts on behalf of the user to fetch data from the internet. It hides the client's IP address from the server. It's used for corporate web filtering, bypassing geo-blocks, or scraping. A Reverse Proxy sits in front of servers. It acts on behalf of the backend fleet. It hides the internal server IPs and topology from the client. It's used for load balancing, TLS termination, caching, and acting as a Web Application Firewall (WAF). Nginx and AWS ALBs are classic reverse proxies."

### 7. "What is the difference between HTTP Keep-Alive and TCP Keep-Alive?" [ADVANCED]

Why they are asking: This is a "gotcha" question used to filter out senior engineers from mid-level engineers. The names sound identical, but they do completely different things.
The Junior Answer: "They are the same thing; they keep the connection open." (Fails the filter).
The Strong Answer: "They are completely different mechanisms operating at different layers. HTTP Keep-Alive (Layer 7) allows a client to send multiple HTTP requests over a single, persistent TCP connection, rather than doing a full TCP/TLS handshake for every single image or API call. It saves massive amounts of latency. TCP Keep-Alive (Layer 4) is a mechanism where the OS sends empty 'probe' packets over an idle TCP connection just to verify the other side hasn't silently dropped the connection (like a router timing out the NAT table). It doesn't send application data; it just keeps the underlying pipe alive."

### 8. "We have users in Europe and our servers are in the US. The API feels slow. How do you fix the network latency?" [IMPORTANT]

Why they are asking: This tests your knowledge of performance optimization, CDNs, and the physical limitations of the speed of light.
The Junior Answer: "I would upgrade the server's network bandwidth to 10 Gbps." (Bandwidth does not fix latency).
The Strong Answer: "Upgrading bandwidth won't help because the bottleneck is latency caused by the physical distance (the speed of light) and TCP round-trip times. Every TCP handshake and TLS negotiation requires multiple trips across the Atlantic. To fix this, I would implement a multi-tiered approach:
For static assets: Put a CDN (like Cloudflare) in front to cache content at edge nodes in Europe.
For dynamic API data: Deploy a regional API server or Edge Function in Europe.
For the database: If the API needs to read data, deploy a Read-Replica database in Europe. If it needs to write, we might need to accept the latency for the write, but optimize the read paths."

### 9. "Why does my frontend get a CORS error when calling my backend API, but it works fine in Postman?" [MUST KNOW]

Why they are asking: Every full-stack and frontend engineer hits this. The interviewer wants to know if you understand where security is enforced.
The Junior Answer: "My backend is blocking Postman, so I need to change my backend code to allow Postman." (Fundamental misunderstanding of CORS).
The Strong Answer: "CORS (Cross-Origin Resource Sharing) is a security feature enforced strictly by the web browser, not the server. It prevents malicious websites from using the browser's cookies to make unauthorized cross-origin requests to your API (CSRF). Postman is not a browser, so it doesn't enforce the Same-Origin Policy, which is why the request succeeds there. To fix the browser error, I need to configure my backend (or API Gateway) to return the correct Access-Control-Allow-Origin headers, and ensure it properly handles the browser's OPTIONS preflight request."

### 10. "How does DNS load balancing work, and what are its limitations?" [IMPORTANT]

Why they are asking: Tests your understanding of how traffic is distributed before it even hits your load balancers.
The Junior Answer: "You put multiple IP addresses in the DNS record and it sends traffic to all of them equally." (Misses the critical flaws of this approach).
The Strong Answer: "DNS load balancing works by returning multiple A records (IP addresses) for a single domain name. The client or resolver picks one, often using Round-Robin. However, it has severe limitations for production systems:
Caching: DNS responses are cached based on TTL. If a server dies, users with cached DNS will still try to connect to the dead IP until the TTL expires.
No Health Checks: Standard DNS doesn't know if your server is actually healthy; it just hands out the IPs blindly.
Client Retries: Some browsers will just aggressively retry the first IP they get and ignore the others. Because of this, modern architectures use DNS to route traffic to a smart Layer 7 Load Balancer or CDN, which then handles the actual health checking and traffic distribution."

### Chapter 17 Review


#### Key Takeaways

End-to-End: Always structure your "URL" answer chronologically: DNS $\rightarrow$ TCP $\rightarrow$ TLS $\rightarrow$ HTTP $\rightarrow$ Render.
TCP vs UDP: Focus on the trade-off. TCP sacrifices speed for correctness; UDP sacrifices correctness for speed.
Troubleshooting: A 5xx error means the server/gateway failed. Break it down by checking the proxy, the backend health, and the network ports.
Architecture: Know exactly where your proxies sit. Forward = Client side. Reverse = Server side.
Security: Encryption hides data; Certificates prove identity. CORS is a browser restriction, not a server firewall.
Performance: You cannot upgrade your way out of latency. You must move the data closer to the user (CDNs, Edge, Read-Replicas).

#### Common Mistakes in Interviews

Mistake: Rambling without structure on the "What happens when..." question. Correction: Use bullet points in your head. DNS, TCP, TLS, HTTP. Pause between each to let the interviewer interrupt if they want to deep-dive.
Mistake: Confusing 502 (Bad Gateway) with 504 (Gateway Timeout). Correction: 502 means the proxy got a bad/invalid response (like a connection reset). 504 means the proxy waited and got no response at all (timeout).
Mistake: Saying "UDP is bad because it drops packets." Correction: UDP is highly optimized for its specific use cases. Dropping packets is a feature when you are streaming live video and can't afford to pause for retransmissions.
Mistake: Thinking CORS protects your backend database from hackers. Correction: CORS only protects browser users from malicious websites. Hackers using curl or Python scripts bypass CORS entirely. You still need proper API authentication.

#### Quick Revision (The "Cheat Sheet" for your brain)

DNS: Name $\rightarrow$ IP.
TCP: Reliable, Ordered, Heavy.
UDP: Fast, Unordered, Light.
HTTP: The language of the web.
HTTPS: HTTP + TLS (Encryption + Auth).
Proxy: Forward hides Client, Reverse hides Server.
502: Proxy got a bad response from backend.
504: Proxy timed out waiting for backend.
CORS: Browser security for cross-origin requests.
Latency: Fixed by distance (CDNs). Bandwidth: Fixed by pipe size.

#### 10 Memory Points to Lock In

Always answer the "URL" question in chronological order (DNS $\rightarrow$ TCP $\rightarrow$ TLS $\rightarrow$ HTTP).
TCP guarantees delivery; UDP guarantees speed.
A 502 Bad Gateway means the Load Balancer can't talk to your App Server.
IP addresses route globally (hierarchy); MAC addresses deliver locally (flat).
TLS Certificates prove identity via the Chain of Trust.
Forward Proxy = Client's shield. Reverse Proxy = Server's shield.
HTTP Keep-Alive reuses connections; TCP Keep-Alive sends idle pings.
You cannot fix latency by buying more bandwidth.
CORS is enforced by the browser, not the server.
DNS Load Balancing is flawed because of caching and lack of health checks.
Are you ready for Chapter 18 — Final Networking Revision (The ultimate book wrap-up)?

