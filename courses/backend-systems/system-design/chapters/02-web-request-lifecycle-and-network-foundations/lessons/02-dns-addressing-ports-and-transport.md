---
lesson_id: SYSTEM-DESIGN-CH02-L02
title: "DNS, Addressing, Ports and Transport"
chapter_id: SYSTEM-DESIGN-CH02
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 55
order: 2
tags: "system-design,architecture,backend,networking,dns,tcp,ip"
---

# DNS, Addressing, Ports and Transport

## Introduction: how does a name become a connection?

A user enters a familiar name such as api.example.com. A computer cannot send a network packet to a phrase in the same way that a person reads it. It needs a network destination, a route and a way to identify the service that should receive the communication.

This lesson builds that path in order:

**Domain name → DNS answer → IP destination → network route → port → transport connection.**

We will concentrate on DNS, IP addressing, routing, ports, sockets and TCP. We will also distinguish TCP from UDP and explain why HTTP/3 uses QUIC over UDP.

![DNS hierarchy and transport path: resolver roles, IP address and port, followed by the TCP connection handshake.](../assets/svg/02-dns-addressing-ports-and-transport.svg)

**Figure 2.2:** DNS resolution returns an address; routing and transport then attempt to reach the service endpoint.

## Why it matters

Many backend incidents are described imprecisely as “the API is down”. A more useful diagnosis asks:

- Did the name resolve?
- Was the returned address the expected one?
- Could packets reach that address?
- Was the destination port reachable?
- Did the transport connection become established?
- Did the application actually respond?

These are different questions. A successful answer at one stage does not prove that every later stage works.

## Prerequisites

You should understand the request lifecycle from Lesson 2.1.

## Learning objectives

By the end of this lesson, you should be able to:

1. Explain how a recursive DNS lookup obtains and caches records.
2. Distinguish a domain name, IP address, route, port and socket.
3. Describe the TCP three-way handshake and the meaning of retransmission and timeout.
4. Interpret common DNS and connection symptoms without claiming more than the evidence shows.
5. Draw a DNS-to-transport path for an API endpoint.

## DNS: the distributed naming system

The **Domain Name System (DNS)** is a distributed, hierarchical naming system. It stores records about names. A common web lookup asks for an IP address associated with a host name, but DNS also contains information used for email routing, service discovery, verification and other purposes.

A DNS answer is not necessarily a direct mapping to one physical server. A name can have more than one address, and the address may represent an edge network or load balancer. Different clients can receive different answers because of location, policy, health or deployment design.

### The main participants in a lookup

A normal application usually asks a local **stub resolver** to resolve a name. The stub resolver sends the question to a **recursive resolver**, often operated by an internet service provider, organisation or public DNS service.

When the recursive resolver does not have a usable cached answer, it can follow the DNS hierarchy:

1. A **root server** directs the resolver toward the relevant top-level domain.
2. A **top-level domain (TLD) server** directs it toward the name's authoritative DNS servers.
3. An **authoritative name server** returns the record for which it is responsible.
4. The recursive resolver returns the answer to the client and may cache it.

For example, a lookup for api.example.com can involve the root zone, the .com zone and the authoritative servers for example.com. The resolver performs the sequence on behalf of the client. The browser does not normally contact every DNS authority itself.

### Common DNS record types

| Record | Purpose | Example shape |
|---|---|---|
| A | Maps a name to an IPv4 address | api.example.com → 203.0.113.42 |
| AAAA | Maps a name to an IPv6 address | api.example.com → 2001:db8::42 |
| CNAME | Makes one name an alias of another name | www.example.com → edge.example.net |
| MX | Identifies mail exchangers for a domain | example.com → mail host |
| TXT | Stores text data used for verification and policies | A domain ownership or email policy value |
| NS | Identifies authoritative name servers for a zone | example.com → ns host |

The addresses in this table use documentation ranges; they are examples, not real service endpoints. A CNAME is an alias in DNS, not a redirect sent to the browser. DNS aliases and HTTP redirects solve different problems.

### DNS caching and TTL

A **time-to-live (TTL)** is the time interval for which a DNS resource record may be cached before the information should be consulted again. If a record has a TTL of 300 seconds, a compliant cache can normally reuse the cached record for up to five minutes from the time it was received.

Caching reduces lookup delay and the load placed on DNS infrastructure. The trade-off is that a record change may not be observed by every client immediately. Some clients and resolvers may still have an older answer in their cache while its TTL remains valid. Negative answers can also be cached under DNS rules.

TTL is not a promise that a service will remain healthy for that duration. It controls record caching, not application availability. DNS also does not continuously test whether the application behind an address can serve a request.

## IP addressing and routing

An **Internet Protocol (IP) address** identifies a network interface or endpoint in an IP network. IPv4 addresses are 32 bits and are commonly written as four decimal numbers, such as 203.0.113.42. IPv6 addresses are 128 bits and are written using hexadecimal groups, such as 2001:db8::42.

A domain name is chosen for people and operations. An IP address is used by network protocols to identify a destination. A host may have several addresses, and one address may serve many domain names.

### Private, public and loopback addresses

A public address is globally routable under internet routing policy. Private address ranges are intended for use inside private networks and are not globally routed across the public internet. A loopback address refers to the local machine. Developers commonly use 127.0.0.1 or the name localhost when testing a server running on their own computer.

Do not confuse localhost on your laptop with a production server. In a browser or command line running on your laptop, localhost means that laptop itself.

### Routing: how packets find a path

IP routing is the process of forwarding packets toward a destination network. Your laptop may send traffic to the home router, which forwards it to an upstream network. Routers examine destination information and their forwarding tables to choose a next hop.

A route is not the same as a DNS record. DNS helps discover a destination address. Routing moves packets toward that address. A valid DNS answer does not guarantee that the route is available, and a valid route does not guarantee that a service is listening.

Network address translation (NAT) can translate addresses or ports as traffic crosses a network boundary. Firewalls and security groups can permit or reject traffic according to rules. These mechanisms are common in cloud and enterprise networks, but their presence does not change the basic separation between name resolution, packet routing and service access.

## Ports, sockets and endpoints

A computer can run multiple network services. A **port number** helps transport protocols deliver incoming traffic to the intended service. For common web traffic, TCP port 443 is used for HTTPS over TCP, and TCP port 80 is commonly used for HTTP/1.1 over TCP. HTTP/3 typically uses QUIC over UDP, usually on UDP port 443.

Port numbers are associated with a transport protocol. TCP port 443 and UDP port 443 are not the same transport endpoint. The port registry is maintained by IANA, but a registered or familiar port number does not prove that the expected software is listening there.

A **socket** is a software endpoint used by an application to communicate through a transport protocol. For a TCP connection, the local and remote IP addresses and port numbers, together with the transport protocol, identify the connection. For example:

~~~text
Protocol: TCP
Client:   192.0.2.25:53120
Server:   203.0.113.42:443
~~~

The client-side port may be an automatically selected temporary port. The server listens on a configured destination port. This is why saying “the server is reachable” is incomplete: we must ask which address, which transport protocol and which port.

## TCP: establishing a reliable byte stream

The **Transmission Control Protocol (TCP)** provides a connection-oriented, reliable, ordered byte stream between two endpoints. It handles sequencing and acknowledgements, retransmits data when necessary, and applies flow and congestion control.

TCP is useful because IP packets can be delayed, dropped or delivered in an order different from the order in which they were sent. TCP provides applications with a more dependable stream rather than making every application solve those transport problems itself.

### The three-way handshake

A typical TCP connection begins with three messages:

1. **SYN:** the client asks to begin a connection and proposes initial sequence information.
2. **SYN-ACK:** the server acknowledges the request and provides its own initial sequence information.
3. **ACK:** the client acknowledges the server's response.

After the handshake, both sides consider the connection established and can exchange application data. This procedure is defined by TCP specifications; the labels are useful because they help explain connection traces and packet captures.

### A connection is not the same as a healthy application

A successful TCP connection indicates that a transport connection was established to the endpoint. It does not prove that the application can authenticate a user, read a database, process an order or return a valid HTTP response.

For example, a web server can accept TCP connections on port 443 while the application behind its reverse proxy is unhealthy. A separate health check or application request is required to establish application-level health.

### Retransmission, flow control and timeout

TCP uses acknowledgements to track received data. If expected acknowledgements do not arrive in time, TCP can retransmit data. The retransmission timeout is adjusted to network conditions; it is not one fixed universal delay. TCP also uses flow control to avoid overwhelming the receiving endpoint and congestion control to respond to network congestion.

A **timeout** is an upper bound applied by a component while waiting for an event. A client may set a connect timeout while establishing a TCP connection and a different response timeout while waiting for application data. The TCP retransmission timer is a transport mechanism and should not be confused with every application or user-facing timeout.

## TCP versus UDP and the HTTP/3 distinction

**User Datagram Protocol (UDP)** is a simpler datagram transport. It does not establish a TCP-style reliable ordered byte stream. Applications using UDP must decide what reliability, congestion control, security and ordering behavior they need.

QUIC is a modern transport protocol carried in UDP datagrams. It provides connection management, streams, flow control and integrated cryptographic protection. HTTP/3 maps HTTP semantics onto QUIC. This is why a current web request is not always a TCP connection. HTTP/1.1 and HTTP/2 commonly use TCP; HTTP/3 uses QUIC over UDP.

The design lesson is not that one transport is always faster. The correct choice depends on protocol support, deployment, network behavior, compatibility and operational requirements.

## Worked example: reachable IP, failing host name

Suppose a developer reports that the API works when they connect directly to a test IP address, but fails when they use api.example.com.

Do not immediately change application code. Test the layers in order:

| Test | Example tool | Question |
|---|---|---|
| Resolve the name | nslookup api.example.com or dig api.example.com | Does the resolver return an expected A or AAAA answer? |
| Check the intended destination | Compare with the approved DNS configuration | Is the answer current and correct for this environment? |
| Test TCP reachability | Test-NetConnection api.example.com -Port 443 on Windows | Can the client establish TCP to that host and port? |
| Test the HTTP/TLS path | curl -v https://api.example.com/health | Can TLS be established and does an HTTP response arrive? |
| Inspect application evidence | Server logs, trace and health endpoint | Did the request reach the application and what did it do? |

If DNS returns an incorrect address, investigate the record, resolver cache, split-horizon DNS or deployment configuration. If the hostname resolves correctly but TCP to the port fails, investigate routing, firewall rules and whether the service is listening. If TCP succeeds but TLS fails, investigate certificates and TLS configuration. If TLS succeeds and the server returns a 503, the network path reached an HTTP-speaking component; now inspect edge and application health.

### A second case: the host is reachable but the port is closed

A developer can reach the machine but cannot connect to port 8443. A TCP connection attempt may receive a reset or refusal, time out because traffic is filtered or dropped, or fail because there is no route. These observations suggest different possibilities, but none should be treated as a perfect diagnosis without more evidence.

A refusal often indicates that the destination or an intermediary actively rejected the connection. A timeout means the expected response did not arrive within the configured period; it does not identify why. Check the service listener, local firewall, cloud security group, network firewall and route.

## Practical activity: draw DNS to TCP for an API

Use a made-up endpoint such as api.example.com:443. Draw:

1. Application requesting a name lookup.
2. Stub resolver asking a recursive resolver.
3. Root, TLD and authoritative DNS roles when the answer is not cached.
4. A or AAAA answer returning to the client.
5. Client routing packets toward the returned IP address.
6. Client source port and server destination port.
7. TCP SYN, SYN-ACK and ACK.
8. A note that HTTPS then negotiates TLS before protected HTTP data is exchanged.

Label at least two cache points and three failure points. Explain how an incorrect DNS answer differs from a blocked port, a refused connection and an application error.

## Common misconceptions

**“DNS sends the request to the application.”** DNS resolves names to records. It does not decide which application handler processes an HTTP path. That is a later routing concern.

**“An IP address identifies one permanent server.”** An address can belong to an interface, load balancer or edge network, and mappings can change. A DNS answer may contain multiple addresses.

**“Port 443 means HTTPS must be working.”** Port numbers are conventions. A listener, certificate, protocol negotiation and application behavior still have to work.

**“A successful TCP handshake means the API is healthy.”** It proves a transport connection was established, not that the application or its dependencies are healthy.

**“UDP is simply broken TCP.”** UDP provides a different transport interface. Protocols such as QUIC build additional connection and security behavior above UDP.

**“A timeout proves the server never received the request.”** The request may have reached the server while the response was delayed or lost. The outcome can be uncertain.

## Knowledge check with answer guidance

1. **What does a DNS TTL control?**  
   It controls how long a DNS resource record may be reused from cache before the information should be consulted again. It does not control how long a server remains healthy.

2. **What is the difference between a domain name and an IP address?**  
   The domain name is a hierarchical name used for discovery and human-friendly addressing. The IP address is used by IP networking to identify a destination interface or endpoint.

3. **What does the TCP three-way handshake establish?**  
   It synchronises connection state and sequence information between the two endpoints so that a TCP connection can be used.

4. **A TCP connection to port 443 succeeds. Does that prove the product API can read the database?**  
   No. It proves transport connectivity to a listener. TLS, HTTP handling, application logic and database access are separate stages.

5. **What is the practical difference between a connection refusal and a timeout?**  
   A refusal is an explicit rejection observed by the client. A timeout means no expected response arrived before the timer expired. The underlying causes require further investigation.

6. **Why is TCP port 443 not identical to UDP port 443?**  
   Port numbers are interpreted within a transport protocol. TCP and UDP provide different transport behavior and separate endpoint spaces.

## Expected competency

You can draw a correct DNS-to-transport path, explain the role of each participant and use evidence to distinguish name resolution, routing, port reachability, transport establishment and application health.

## Glossary

| Term | Meaning |
|---|---|
| DNS | Distributed system for storing and looking up records associated with names |
| Stub resolver | Local resolver component used by an application or operating system |
| Recursive resolver | DNS service that obtains an answer on behalf of a client |
| Authoritative server | Server that provides records for a DNS zone it serves |
| TTL | Time interval for which a DNS record may be cached |
| A / AAAA | DNS records containing IPv4 / IPv6 address data |
| IP routing | Forwarding packets toward a destination network |
| NAT | Network address translation across a network boundary |
| Port | Number used by a transport protocol to identify an application endpoint |
| Socket | Software endpoint for network communication |
| TCP | Reliable, ordered, connection-oriented byte-stream transport |
| UDP | Connectionless datagram transport |
| QUIC | Secure transport protocol carried in UDP datagrams and used by HTTP/3 |
| Retransmission | Sending data again when delivery has not been acknowledged |
| Connect timeout | Limit on the time spent establishing a connection |

## Further reading

- [RFC 1034 — Domain Names: Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034.html)
- [RFC 1035 — Domain Names: Implementation and Specification](https://www.rfc-editor.org/rfc/rfc1035.html)
- [RFC 9293 — Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293.html)
- [RFC 9000 — QUIC: A UDP-Based Multiplexed and Secure Transport](https://www.rfc-editor.org/rfc/rfc9000.html)
- [IANA — Service Name and Transport Protocol Port Number Registry](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires technical review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
