---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH06-L03
title: "Computer Networking Fundamentals: How Computers Talk"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH06
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 40
order: 3
tags: "networking,lan,wan,internet,ip-address,mac-address,router,switch,modem,dns,dhcp,ports,protocols,packets,client-server,request-response"
original_slug: "computer-networking-fundamentals"
---

**Summary.** Until now, every computer in this course has been alone: processing, storing, and displaying its own data. This part changes everything. We connect machines together and build the vocabulary of networks: LANs and WANs, switches, routers, and modems, MAC and IP addresses, packets, protocols, ports, DHCP, and DNS. By the end, you will be able to trace exactly what happens when you type a website address into a browser — one of the most important walkthroughs in this entire course.
**Prerequisites.** label: Part 11 — the network interface card (NIC); subjectSlug: computer-science-foundations; tutorialSlug: motherboard-buses-pcie-usb-sata-bios-uefi; label: Part 21 — file systems and paths; subjectSlug: computer-science-foundations; tutorialSlug: files-and-file-systems-paths-permissions

**Learning objectives.** By the end of this lesson you should be able to:
- What networks are and why they exist
- LAN, WAN, and the Internet
- Switches, routers, modems — the hardware of connection
- MAC addresses vs IP addresses
- Packets and packet switching
- Protocols — the rules of communication
- Ports — finding the right application
- DHCP — how devices get addresses automatically
- DNS — how names become addresses
- Clients, servers, requests, and responses
- The complete journey of a website request

---

# Computer Networking Fundamentals: How Computers Talk

## 22.1 What Is a Network — and Why Do Computers Communicate?

**Computer network:** Two or more computing devices connected so they can exchange data with each other.

The network interface card (NIC) you met in Part 11 is the doorway; this part is about everything beyond the door.

Why connect computers at all? Five reasons dominate:

1. Sharing resources: one printer, one internet connection, one file server — serving many machines.
1. Communication: email, messages, video calls — humans connecting through machines.
1. Access to remote data: your bank balance does not live on your phone; it lives on a bank's computers, fetched on demand.
1. Distributed computation: huge jobs split across many machines (Part 32 explores this deeply).
1. Reliability: copies of data on multiple machines survive failures that would destroy a lone one.

> important: Key idea: A computer alone is a calculator with memory. A computer on a network is a portal to the world's information, services, and people. Connection is what turned machines into infrastructure.

## 22.2 Networks by Scale: LAN, WAN, and the Internet

Networks come in different sizes, and each size has a name:

- **LAN — Local Area Network** — A network covering a small area: one room, one home, one office building. Your home Wi-Fi network is a LAN. LANs are fast, privately owned, and fully under your control.
- **WAN — Wide Area Network** — A network spanning cities, countries, or continents. A company connecting its London and Tokyo offices runs a WAN — usually by renting long-distance links from telecom providers.
- **The Internet** — The worldwide network of networks — millions of LANs, WANs, and provider networks, all agreeing to speak the same protocols and forwarding traffic for each other. Nobody owns the Internet; everybody participates in it.

*Networks by scale*
| Type | Coverage | Ownership | Example |
|---|---|---|---|
| LAN | A room to a building | You or your organization | Home Wi-Fi, office network |
| WAN | Cities to continents | Organizations, via rented links | Corporate links between branches |
| Internet | The planet | No single owner | The global network everyone shares |

> info: Note: The Internet and the World Wide Web are related but not the same thing. The Internet is the network; the Web is one service running on it. Part 23 unpacks this carefully.

## 22.3 The Hardware of Connection: NIC, Switch, Router, Modem

Let us build a home network from scratch and meet every device along the way.

```text
[ Phone ]   [ Laptop ]   [ Smart TV ]
    │           │             │
    └───── Wi-Fi / cables ────┘
                │
           [ Router ]  ← runs your LAN, directs traffic
                │
           [ Modem ]   ← translates to the ISP's line
                │
        ═══════════════════
        To your ISP and the Internet
        ═══════════════════
```

### NIC — Network Interface Card

Part 11's component: the hardware in every device that sends and receives signals, wired (Ethernet) or wireless (Wi-Fi). Every NIC on Earth carries a unique factory identifier — the MAC address, which we meet in 22.4.

### Switch — The LAN's Internal Post Office

**Switch:** A device that connects many machines inside one LAN and forwards data only to the specific machine it is addressed to.

Early networks used cruder devices that broadcast every message to every machine. A switch is smarter: it learns which machine is plugged into which of its ports, and delivers each frame directly to its destination port. This keeps the LAN fast and private.

> analogy: Real-World Analogy A switch is the mailroom inside an office building. It only handles internal deliveries, and it knows exactly which desk belongs to whom — it never dumps everyone's mail in the lobby.

### Router — The Gateway Between Networks

**Router:** A device that connects different networks together and decides where to send each piece of traffic — either into the local network or onward toward its destination across the world.

Your home router connects your LAN to your Internet Service Provider's network. Inside it keeps a **routing table** — a map of directions: "to reach this range of addresses, send the packet that way." The entire Internet is a web of routers forwarding packets hop by hop toward their destination.

Home "Wi-Fi routers" are actually several devices in one box: a router, a switch (the LAN ports on the back), and a wireless access point.

### Modem — The Translator to the Outside Line

**Modem (modulator–demodulator):** A device that converts your network's digital data into signals your provider's physical line can carry (and converts incoming signals back to digital data).

The line from your provider might be a phone line, a coaxial cable, or fiber optics — each carrying signals differently. The modem adapts your bits to that medium.

*Switch vs router vs modem*
| Device | Job | Scope | Analogy |
|---|---|---|---|
| Switch | Delivers data inside one LAN | Local | Office mailroom |
| Router | Connects networks; chooses the path for traffic | Between networks | Postal sorting hub with maps |
| Modem | Translates signals for the provider's line | Edge of your network | The translator at the border |

One more term for the companies on the other side of the modem:

**ISP (Internet Service Provider):** The company that sells you access to the Internet — the owner of the lines and equipment connecting your home to the wider network. Examples vary by country, but every home internet subscription is with an ISP.

## 22.4 Addresses: MAC vs IP

Every delivery needs an address. Networking uses two kinds, at two different layers — and beginners mix them up constantly, so let us be precise.

### MAC Address — Who You Are

**MAC (Media Access Control) address:** A unique identifier burned into a network card at the factory, identifying the device itself within a local network. Written as six pairs of hexadecimal digits, such as `A4:83:E7:0F:2B:C1`.

MAC addresses matter only inside a LAN. A switch uses them to deliver frames to the right physical port. Your MAC address travels with your laptop wherever it goes — it is tied to the hardware, not to any location.

### IP Address — Where You Are

**IP (Internet Protocol) address:** A logical address identifying a device's current location on a network, structured so routers can work out how to reach it. The common version today, IPv4, is written as four numbers from 0 to 255, such as `192.168.1.25`.

The structure of an IP address is what makes global routing possible: the first part identifies the network, the second part identifies the specific device on that network — like a postal address naming a city first, then a street, then a house.

Two ranges you will see everywhere:

- **Private IP address** — An address used inside a LAN, from reserved ranges such as `192.168.x.x` or `10.x.x.x`. Routers on the Internet never deliver to these directly.
- **Public IP address** — An address visible and reachable on the Internet, assigned to your network by your ISP. The whole home LAN typically shares one public IP.

How can dozens of devices at home share one public IP? Your router performs a trick called **NAT (Network Address Translation)**: it rewrites outgoing packets so they appear to come from the router's public IP, remembers which internal device asked for what, and routes each reply back to the right device. NAT is one reason the Internet has not run out of addresses despite billions of devices.

*MAC address vs IP address*
| Aspect | MAC | IP |
|---|---|---|
| Identifies | The device itself (hardware) | The device's location (network position) |
| Assigned by | The manufacturer | The network (via DHCP or manually) |
| Changes? | Essentially never | Yes — new network, new address |
| Used where | Inside a LAN | Across networks, worldwide |
| Analogy | A car's chassis number | The car's current street address |

> important: Key idea: MAC says who is receiving; IP says where to deliver. Deliveries across the Internet follow IP addresses network by network; once a packet arrives inside the destination LAN, the final hop uses the MAC address to reach the exact machine.

## 22.5 Packets: How Data Actually Travels

Suppose you send a 10 MB photo to a friend. The network does not push the whole file through as one giant stream. It chops the data into small pieces called **packets**.

**Packet:** A small, self-contained unit of network data consisting of a **header** (control information) and a **payload** (a chunk of the actual data).

```text
┌────────────────────────────────────────────┐
│                  PACKET                    │
├──────────────────────┬─────────────────────┤
│       HEADER         │      PAYLOAD        │
│ • source IP          │                     │
│ • destination IP     │  a chunk of the     │
│ • sequence number    │  actual data        │
│ • size, checks…      │                     │
└──────────────────────┴─────────────────────┘
```

The header answers the questions every delivery needs:

- Where from? — the source IP address.
- Where to? — the destination IP address.
- Which piece is this? — a sequence number, so the receiver can reassemble pieces in order.
- Is it intact? — checking values that reveal corruption in transit.

> analogy: Real-World Analogy Imagine mailing a long novel by tearing it into chapters and sending each chapter in its own envelope. Every envelope carries the same sender and recipient addresses (the header) plus a chapter number (the sequence). The chapters may arrive out of order or via different delivery trucks — the recipient uses the numbers to reassemble the book.

Why split data this way? Three powerful reasons:

1. Fairness: no single huge transfer can monopolize a link; everyone's packets take turns.
1. Reliability: if one packet is lost or corrupted, only that packet is retransmitted — not the whole file.
1. Flexibility: packets of one file can take different routes around congestion or failures.

This design is called **packet switching**, and it is why the Internet survived its earliest stress tests: there is no single central path whose destruction breaks communication. Traffic simply flows around the damage.

## 22.6 Protocols: The Rules of the Conversation

**Protocol:** An agreed set of rules defining how devices format, send, receive, and acknowledge data — so that machines from different manufacturers, running different software, can still understand each other.

> analogy: Real-World Analogy Two people meeting for the first time follow an unspoken protocol: greet, introduce yourself, speak one at a time, say goodbye before leaving. If one person starts shouting in the middle of a sentence, the conversation breaks. Networking protocols are the same etiquette — written down precisely, so a phone from one company can talk to a server from another.

Networking works in **layers**: each protocol handles one concern and relies on the layer beneath it. At a high level:

```text
Application protocols      HTTP (web), DNS (names), DHCP (addresses)
        ↓  use
Transport protocols        TCP (reliable delivery), UDP (fast delivery)
        ↓  use
Internet protocol          IP (addressing and routing packets)
        ↓  use
Physical/link technology   Ethernet cables, Wi-Fi radio signals
```

The overall family is called **TCP/IP** — the protocol stack of the Internet. Transport protocols (TCP and UDP) get their full treatment in Part 23; for now, remember the layering principle:

> important: Key idea: Each layer solves one problem and offers a clean service to the layer above. The web protocol never worries about radio signals; the radio layer never worries about web pages. Layering is the same design principle as the software stack in Part 13 and the abstractions of Part 17.

## 22.7 Ports: Finding the Right Application

An IP address finds the machine. But one machine runs many network services at once: a web server, an email server, a game server. When a packet arrives, how does the machine know which application should receive it?

Answer: **ports**.

**Port:** A number (0–65535) that identifies a specific application or service on a machine. Together, an IP address plus a port pinpoints one exact destination: "this machine, this service."

> analogy: Real-World Analogy The IP address is an apartment building's street address. The port number is the individual apartment number. The postal service needs both to hand the letter to the right person.

Certain port numbers are reserved by convention for famous services. Servers listen on these; clients connect to them:

*Well-known ports*
| Port | Service | What it does |
|---|---|---|
| 80 | HTTP | Unencrypted web traffic |
| 443 | HTTPS | Encrypted web traffic |
| 22 | SSH | Secure remote command-line access to servers |
| 53 | DNS | Name-to-address translation |
| 25 / 587 | Email sending | Moving mail between servers |

The combination of an IP address and a port is called a **socket** — the exact endpoint of one side of a network conversation. A web server at address `93.184.216.34`, port 443, is written `93.184.216.34:443`.

## 22.8 DHCP: How Devices Get Addresses Automatically

Joining a network requires configuration: an IP address, the router's address, the DNS server's address. Imagine doing that by hand for every phone, laptop, and smart bulb, every time. Unworkable. The protocol that automates it is **DHCP**.

**DHCP (Dynamic Host Configuration Protocol):** The protocol by which a device automatically obtains its network configuration — most importantly an IP address — from a DHCP server (usually your router).

The process has four steps, remembered as DORA:

### The DORA handshake

1. **1. Discover** The new device broadcasts to the LAN: "Is there a DHCP server here? I need an address."
1. **2. Offer** The DHCP server replies: "I can lend you 192.168.1.25, plus the router and DNS settings."
1. **3. Request** The device responds: "I accept that offer — please make it official."
1. **4. Acknowledge** The server confirms: "Done. The address is yours for a set period." The device is now configured.

The address is a **lease**, not a gift: it expires and is renewed, so addresses of devices that leave the network are recycled. This is why your laptop's home IP changes occasionally — it received a new lease.

## 22.9 DNS: The Internet's Phone Book

Humans are terrible at memorizing addresses like `93.184.216.34`. We remember names: `example.com`. But routers only understand IP addresses. Someone must translate. That someone is **DNS**.

**DNS (Domain Name System):** A worldwide, distributed directory that translates human domain names into IP addresses.

When you type a website name, your computer asks a **DNS resolver** (usually provided by your ISP or a public service). The resolver hunts down the answer through a hierarchy of DNS servers:

```text
Looking up:  www.example.com

1. Root servers
   "I don't know 'example.com', but here is the server
    responsible for '.com'."
        ↓
2. .com TLD servers   (TLD = top-level domain)
   "I don't know 'example', but here is example.com's
    own authoritative server."
        ↓
3. Authoritative server for example.com
   "www.example.com is 93.184.216.34."
        ↓
Answer cached and returned to your computer.
```

Notice the pattern from Part 19: DNS is a tree, searched level by level. Each level only knows who is responsible for the next level — no single server holds the whole Internet's directory. That distribution is what lets the system scale to billions of names.

Answers are **cached** (stored temporarily) at every level, so popular names resolve in milliseconds without repeating the whole hunt. Your OS also caches recent answers locally — visiting the same site twice makes the second lookup nearly instant.

> tip: Tip: When a site "won't load" but its IP works, the culprit is often DNS. The classic first fix — flushing the DNS cache or switching to a public resolver — follows directly from this section.

## 22.10 Clients, Servers, Requests, and Responses

With addressing and naming solved, we can describe how network applications actually interact. Nearly all of the Internet follows one pattern:

- **Client** — The program (or device) that initiates a conversation by asking for something — your browser, your email app, a game on your phone.
- **Server** — A program (running on a machine) that waits for requests and responds to them — a web server, a database server, a mail server. Servers are designed to stay running and handle many clients at once.
- **Request** — The client's message: "give me this resource" or "do this action."
- **Response** — The server's reply: the requested resource, or an error explaining why not.

```text
Client (browser)                      Server (web site)
     │  Request: "GET /index.html"        │
     │ ─────────────────────────────────→ │
     │                                    │  (finds the page,
     │                                    │   builds a reply)
     │  Response: the HTML of the page    │
     │ ←───────────────────────────────── │
```

"Client" and "server" describe *roles in a conversation*, not types of machines. The laptop serving files to your home printer is acting as a server; the same laptop browsing a website is acting as a client. Big internet companies simply run thousands of dedicated, powerful machines whose only job is being servers.

## 22.11 The Full Journey: What Happens When You Type a Website Address?

Time for the payoff. You type `www.example.com` into a browser and press Enter. Here is everything that happens, in order — using every concept from this part.

### Step by step, key press to pixels

1. **1. The browser checks its own cache** Has it looked up this name recently? If a fresh answer is cached, the browser skips straight to step 4. Otherwise it continues.
1. **2. The DNS lookup** The browser asks the operating system, which asks the configured DNS resolver. If nobody has the answer cached, the resolver walks the DNS hierarchy (root → .com → authoritative) exactly as shown in 22.9. Result: the server's IP address.
1. **3. The browser now knows where to go** It has a destination IP and a destination port — for a normal website, port 443 (secure web). That pair is the socket it will talk to.
1. **4. A connection is established** Before sending the request, the browser and server set up a reliable connection (using TCP) and then secure it with encryption (the "S" in HTTPS). Part 23 explains both mechanisms in detail; for now, understand that both sides formally "shake hands" first.
1. **5. The request is built and sent** The browser creates an HTTP request — "please send me the page at this address" — and hands it to the network stack. The message is chopped into packets, each with your address as source and the server's IP as destination.
1. **6. Through your home network** The packets cross your LAN (via Wi-Fi or cable, using MAC addresses for the local hop), reach your router, which applies NAT — replacing your private IP with the home's public IP — and sends them to the modem.
1. **7. Across the Internet, hop by hop** The modem converts the signals to your ISP's line. From there, each router along the path inspects the destination IP, consults its routing table, and forwards the packet one hop closer — through the ISP's network, across backbone links, possibly across oceans.
1. **8. Arrival at the data center** The packets reach the company's data center. A load-balancing device (a traffic director — Part 32's topic) chooses a specific web server, and the packets are delivered to it.
1. **9. The server processes the request** The web server receives the packets, reassembles them into the original request, and handles it — perhaps fetching data from a database and building the page on the fly.
1. **10. The response travels back** The server sends its HTTP response — the page's HTML, plus references to images, styles, and scripts — again as packets, again hop by hop, but possibly along a completely different route.
1. **11. Your machine reassembles** Your computer receives the packets, checks them, reorders any that arrived out of sequence, reassembles the response, and acknowledges receipt.
1. **12. The browser renders the page** The browser interprets the HTML, fetches the additional resources it references (each triggering its own smaller request cycle), paints the screen — and you see the website. Often in well under a second.

```text
Browser → DNS lookup → connection setup → request packets
    → home router (NAT) → modem → ISP → Internet routers
    → data center → web server → response packets
    → back across the Internet → reassembly → rendering
```

> important: Key idea: This single sequence — name lookup, connection, request, response — is the skeleton of nearly everything you do online: browsing, apps, games, streaming, and the APIs we study in Part 28. Master this walkthrough and half of backend engineering becomes familiar territory.

## Where This Knowledge Is Used Later

- Part 23 — Internet Fundamentals — the Web layer on top of everything here: HTTP, HTTPS, URLs, TCP/IP.
- Dedicated Networking subject — this part is its foundation; that course goes far deeper into every protocol.
- Backend engineering (Parts 26–28) — building servers, choosing ports, configuring DNS records, and debugging requests are daily work.
- Cloud computing (Part 29) — cloud platforms are rented networks, IPs, and DNS as services.
- Distributed systems (Part 32) — load balancers, replication, and fault tolerance all presume this part.
- Interviews — "What happens when you type a URL into a browser?" is one of the most famous questions in the industry. You can now answer it.

## Common Beginner Mistakes

1. Mistake: Confusing IP addresses and MAC addresses. **Why it happens:** Both are called "addresses." **Better approach:** MAC = identity of the hardware, used only inside a LAN. IP = current location on a network, used for global delivery. Chassis number vs street address.
1. Mistake: Believing Wi-Fi and the Internet are the same thing. **Why it happens:** Phones say "Wi-Fi" and "internet" interchangeably. **Better approach:** Wi-Fi is a wireless technology for your local network. The Internet is the global network beyond your router. You can have Wi-Fi with no Internet (router unplugged from the modem) — the local network still works; the outside world does not.
1. Mistake: Thinking one device gets one IP address, forever. **Why it happens:** That is how it feels from the inside. **Better approach:** Devices get addresses by lease (DHCP) and change them when networks change. Whole homes often share one public IP through NAT. Addresses are temporary labels, not permanent identities.
1. Mistake: Assuming packets travel in order along one fixed route. **Why it happens:** Files arrive complete, so the journey looks orderly. **Better approach:** Packets can take different paths and arrive out of order; sequence numbers and acknowledgments handle the reassembly. This flexibility is a feature, not a bug.
1. Mistake: Treating "the server" as one physical box. **Why it happens:** Diagrams draw one machine. **Better approach:** Real services run on fleets of machines behind load balancers, with DNS and routing spreading the work. The "server" in this part's walkthrough is really a coordinated team — fully explored in Part 32.

## Check Your Understanding

### Practical Questions

1. What is the difference between a LAN and a WAN? Give one example of each.
1. Which device forwards traffic between your home network and the Internet — the switch or the router?
1. Why does networking need both MAC addresses and IP addresses?
1. What are the two main parts of a packet, and what does each contain?
1. What problem does DHCP solve, and what are its four steps?
1. Why is DNS described as hierarchical and distributed?
1. What is a port, and why does a machine need many of them?
1. In the client-server model, who starts the conversation?

### Exercises (answers below)

1. Match each device to its job: modem, switch, router, NIC. Jobs: (a) connects devices inside a LAN and delivers frames to the right port, (b) translates signals for the provider's line, (c) chooses paths between networks, (d) sends and receives signals for one device.
1. A home has 9 devices online, all with addresses like 192.168.1.x, but websites see only one source address. Name the mechanism responsible.
1. Put these in the order they occur when you open a website: (a) the browser renders the page, (b) DNS returns the server's IP, (c) the request is built, (d) response packets are reassembled, (e) a connection is established.
1. A web server listens at IP 203.0.113.10 on the standard secure-web port. Write its socket.
1. Your colleague says: "DNS is the Internet's GPS." A better analogy was used in this part — which one, and why is it more accurate?

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>
                        (a) switch, (b) modem, (c) router, (d) NIC.
                    </li>
                    <li>
                        NAT (Network Address Translation) — the router
                        rewrites outgoing packets to share one public IP.
                    </li>
                    <li>
                        (b) DNS returns the IP → (e) connection
                        established → (c) request built → (d) response
                        reassembled → (a) page rendered.
                    </li>
                    <li>
                        <code>203.0.113.10:443</code>
                    </li>
                    <li>
                        The phone book is better: DNS translates a name
                        to an address (like looking up a number); GPS
                        would imply continuous position tracking, which
                        DNS does not do.
                    </li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Find your own machine's private IP address (on most systems, a command like ipconfig or ifconfig shows it). Then search "what is my IP" in a browser to see your network's public IP. Notice they differ — explain why, using NAT.
1. Draw your own home network diagram from memory: devices, router, modem, ISP. Compare it with the diagram in 22.3.
1. Retell the full website journey from 22.11 aloud in your own words, without looking. Count how many of the 12 steps you remember; re-read the ones you missed.

## Summary

- A network connects computers so they can share resources, communicate, and reach remote data.
- LANs cover small areas; WANs span great distances; the Internet is the network of all networks.
- Switches deliver within a LAN; routers connect networks and choose paths; modems translate signals for the provider's line.
- MAC addresses identify hardware inside a LAN; IP addresses identify locations globally. Both are needed at different layers.
- Data travels in packets — headers plus payloads — enabling fairness, reliability, and flexible routing.
- Protocols are agreed rules, organized in layers, letting any devices interoperate.
- Ports direct arriving traffic to the right application on a machine; IP plus port forms a socket.
- DHCP configures devices automatically through the Discover–Offer–Request–Acknowledge handshake.
- DNS translates names to IPs through a hierarchical, cached, distributed directory.
- Clients request; servers respond. Every web visit is DNS lookup, connection, request, response, and rendering.

## Learning Objectives (recorded)

- What networks are and why they exist
- LAN, WAN, and the Internet
- Switches, routers, modems — the hardware of connection
- MAC addresses vs IP addresses
- Packets and packet switching
- Protocols — the rules of communication
- Ports — finding the right application
- DHCP — how devices get addresses automatically
- DNS — how names become addresses
- Clients, servers, requests, and responses
- The complete journey of a website request

## Key Takeaways (recorded)

- Who you are (MAC) and where you are (IP) are different questions with different answers.
- Packets make networks robust — loss of one piece never loses the whole.
- Layering is everywhere: each protocol solves one problem and trusts the layer below.
- The URL-to-pixels journey is the single most valuable walkthrough in networking. Own it.

## Self-Assessment (recorded)

- Explain LAN, WAN, and the Internet in one sentence each?
- Compare switch, router, and modem by job and scope?
- Explain why both MAC and IP addresses exist?
- Describe a packet's anatomy and why data is packetized?
- Walk through DHCP's DORA process and DNS's hierarchy?
- Define client, server, request, response, and port?
- Trace all twelve steps from typing a URL to seeing the page?

