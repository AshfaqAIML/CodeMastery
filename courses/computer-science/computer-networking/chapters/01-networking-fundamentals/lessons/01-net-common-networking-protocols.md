---
lesson_id: COMPUTER-NETWORKING-CH01-L01
title: "Common Networking Protocols"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 1
tags: "networking,common,networking,protocols"
original_slug: "net-common-networking-protocols"
---

**Summary.** Chapter 13: Common Networking Protocols
**Prerequisites.** None recorded.

---

By now, you have learned the core mechanics of networking: how data moves locally, how it routes globally, how TCP guarantees delivery, and how HTTP powers the web.
But the internet doesn't run on just four or five protocols. It runs on dozens, each solving a specific problem. In interviews, you won't be asked to configure every one of them, but you will be asked questions like:
"How does a computer find the MAC address of another device on the same network?"
"What protocol does the ping command use?"
"How does email actually get delivered?"
"What is the difference between SSH and FTP?"
"What is ICMP and why do we need it?"
This chapter is your protocol encyclopedia. We will cover every major protocol you need for interviews, grouped by what problem they solve.

### The Protocol Map

Before diving in, let's see where every protocol lives in the stack. This single diagram answers half the interview questions in this chapter.
Layer 7 (Application)
   HTTP, HTTPS, DNS, SMTP, IMAP, FTP, SSH

Layer 4 (Transport)
   TCP, UDP

Layer 3 (Network)
   IP, ICMP, ARP*

Layer 2 (Data Link)
   Ethernet, ARP*

*ARP sits between Layer 2 and Layer 3.
Now let's go through each protocol, starting with the ones you haven't seen yet.

### 1. ARP — Address Resolution Protocol [MUST KNOW]


#### The Problem ARP Solves

You know a device's IP address (Layer 3). But to actually deliver an Ethernet frame on the local network, you need its MAC address (Layer 2).
How do you translate IP → MAC?
You ask. Loudly. To everyone.

#### The 8-Point Breakdown

What is it? A protocol that maps a known IP address to the corresponding MAC address of a device on the same local network.
Why do we need it? Ethernet frames are delivered using MAC addresses. But applications and routers work with IP addresses. ARP bridges the gap between Layer 3 (IP) and Layer 2 (MAC).
How does it work?
When your laptop wants to send a packet to 192.168.1.50, it checks its local ARP table (a small cache of IP-to-MAC mappings).
If the mapping isn't there, your laptop broadcasts an ARP request to every device on the local network:
"Who has IP 192.168.1.50? Tell 192.168.1.20."
The device with that IP responds:
"I have 192.168.1.50. My MAC is AA:BB:CC:DD:EE:FF."
Your laptop saves this mapping in its ARP table and sends the frame.
Where is it used? Every single time a device needs to send data to another device on the same local network. It happens silently in the background, thousands of times a day.
Real-world example: You're in a large conference room and need to hand a note to someone named "Alice." You don't know where she's sitting. So you shout: "Is Alice here?" Alice raises her hand and says, "I'm Alice, I'm in row 5." Now you know exactly where to walk. That shout is the ARP broadcast. Alice raising her hand is the ARP reply.
Technical look:
ARP request (broadcast):
Source MAC:  11:22:33:44:55:66 (your laptop)
Dest MAC:    FF:FF:FF:FF:FF:FF (everyone)
Message:     Who has 192.168.1.50?
ARP reply (unicast):
Source MAC:  AA:BB:CC:DD:EE:FF (target device)
Dest MAC:    11:22:33:44:55:66 (your laptop)
Message:     192.168.1.50 is at AA:BB:CC:DD:EE:FF
Beginner mistakes: Thinking ARP works across the internet. Correction: ARP only works on the local network segment. Broadcasts don't cross routers. If you need to reach an IP on a different network, you ARP for the router's MAC address instead, and let the router handle forwarding.
Interviewer ask: "What happens if ARP fails?"
Strong Answer: If ARP fails, the device cannot find the target's MAC address, so it cannot build an Ethernet frame. The packet is dropped. Common causes include the target device being offline, a VLAN misconfiguration, or an ARP spoofing attack poisoning the ARP table with fake MAC addresses.

#### ARP Table (ARP Cache)

Your operating system keeps a cache of recent ARP lookups so it doesn't have to broadcast every time.
You can view it on your machine:
# Linux / macOS
arp -a

# Windows
arp -a
Output looks like:
? (192.168.1.1) at aa:bb:cc:11:22:33 [ether] on eth0
? (192.168.1.50) at dd:ee:ff:44:55:66 [ether] on eth0

#### ARP Spoofing (Security Connection)

Remember spoofing from Chapter 10? ARP spoofing is one of the most common local-network attacks.
An attacker sends fake ARP replies:
"IP 192.168.1.1 (the router) is at MY MAC address."
Now all traffic meant for the router goes through the attacker first. This enables man-in-the-middle attacks on the local network.

### 2. ICMP — Internet Control Message Protocol [MUST KNOW]


#### The Problem ICMP Solves

IP delivers packets, but it has no way to report errors. If a packet is dropped because the TTL expired, or the destination is unreachable, nobody tells the sender.
ICMP is the error reporting and diagnostic protocol of the internet.

#### The 8-Point Breakdown

What is it? A Layer 3 protocol used by network devices to send error messages and diagnostic information. It does not carry application data.
Why do we need it? Without ICMP, you would have no idea why a packet failed to reach its destination. Was the TTL expired? Is the host down? Is the network unreachable? ICMP tells you.
How does it work? When a router or host encounters a problem with an IP packet, it generates an ICMP message and sends it back to the original sender.
Where is it used? The ping and traceroute commands are the most common uses. Network monitoring tools rely heavily on ICMP.
Real-world example: You mail a package to a friend. The postal service can't deliver it because the address doesn't exist. Instead of just silently throwing it away, they send you a note: "Undeliverable — address not found." That note is ICMP.
Technical look:
Common ICMP message types:
Beginner mistakes: Thinking ICMP carries user data like HTTP does. Correction: ICMP is purely for control and diagnostics. You can't build a web application on top of ICMP.
Interviewer ask: "How does the ping command work?"
Strong Answer: ping sends an ICMP Echo Request to the target host. If the host is reachable and configured to respond, it sends back an ICMP Echo Reply. The round-trip time between the request and reply gives you the network latency. If no reply comes back, the host may be down, or a firewall may be blocking ICMP.

#### ICMP and Traceroute

Remember TTL from Chapter 6? The traceroute command exploits TTL to map every router between you and a destination.
Send packet with TTL=1  → Router 1 drops it, sends ICMP "Time Exceeded"
Send packet with TTL=2  → Router 2 drops it, sends ICMP "Time Exceeded"
Send packet with TTL=3  → Router 3 drops it, sends ICMP "Time Exceeded"
...
Send packet with TTL=20 → Destination receives it, sends ICMP "Echo Reply"
By reading the source IP of each ICMP "Time Exceeded" message, traceroute builds a list of every hop.
traceroute example.com
 1  192.168.1.1     1.2 ms
 2  10.0.0.1        5.4 ms
 3  72.14.194.1     12.1 ms
 4  93.184.216.34   28.7 ms

#### ICMP and Firewalls

Many firewalls block ICMP by default to hide servers from reconnaissance. This is why ping sometimes fails even when a server is up and serving HTTP traffic. Blocking ICMP doesn't make a server invisible, but it raises the bar for casual scanning.

### 3. DHCP — Dynamic Host Configuration Protocol [MUST KNOW]

We covered DHCP in detail in Chapter 4. Here is a quick reference.

#### Quick Summary


#### When you'd be asked about DHCP in interviews

"A new device joins the Wi-Fi. How does it get an IP?" → DHCP DORA process.
"What is APIPA?" → If DHCP fails, the device self-assigns a 169.254.x.x address. This means DHCP is broken.
"How does a cloud VM get its IP?" → Cloud providers use DHCP internally within the VPC to assign private IPs to instances.

### 4. DNS — Domain Name System [MUST KNOW]

We covered DNS in depth in Chapter 8. Here is a quick reference.

#### Quick Summary


#### Interview connection to this chapter

DNS is the first step in almost every "what happens when you type a URL" question. If DNS fails, nothing else happens. The browser can't build a TCP connection because it doesn't have an IP address.

### 5. TCP and UDP [MUST KNOW]

We covered these extensively in Chapter 7. Here is a quick reference table.

#### Quick Comparison


#### Interview connection to this chapter

Every application-layer protocol in this chapter runs on top of either TCP or UDP. Knowing which transport each protocol uses is a common interview question.

### 6. HTTP and HTTPS [MUST KNOW]

We covered these in depth in Chapter 9. Quick reference:
HTTP is the foundation of REST APIs, web browsing, and most microservice communication. HTTPS is mandatory for any traffic carrying credentials, tokens, or user data.

### 7. SMTP — Simple Mail Transfer Protocol [IMPORTANT]


#### The Problem SMTP Solves

Email doesn't work like HTTP. When you send an email, the recipient's mail server might be busy, offline, or on a completely different network. Email needs a store-and-forward model.
SMTP is the protocol that pushes email from sender to recipient through a chain of mail servers.

#### The 8-Point Breakdown

What is it? The standard protocol for sending email between mail servers.
Why do we need it? Email requires asynchronous delivery. The sender and recipient are never online at the same time. SMTP handles the relay chain from sender's mail server to recipient's mail server.
How does it work?
Alice writes email to Bob@company-b.com
     ↓
Alice's email client → Alice's SMTP server (mail.company-a.com)
     ↓
Alice's SMTP server looks up MX record for company-b.com
     ↓
Alice's SMTP server → Bob's SMTP server (mail.company-b.com)
     ↓
Bob's SMTP server stores the email in Bob's mailbox
     ↓
Bob uses IMAP/POP3 to retrieve it
Where is it used? Every email you've ever sent. SMTP is used for sending and relaying. It is not used for reading email. That's IMAP or POP3.
Real-world example: SMTP is the postal service sorting facility. You drop your letter in a mailbox (your email client sends via SMTP). The postal service looks up the destination address (MX record lookup), routes the letter through sorting centers (SMTP relays), and delivers it to the recipient's local post office (recipient's mail server). The recipient then goes to their mailbox to pick it up (IMAP/POP3).
Technical look:
SMTP uses TCP port 25 for server-to-server relay, and TCP port 587 for authenticated submission from email clients.
Client → SMTP Server (Port 587): "I want to send an email"
SMTP Server → SMTP Server (Port 25): Relay to destination
Beginner mistakes: Thinking SMTP is used to read email. Correction: SMTP only sends and relays. Reading email uses IMAP or POP3.
Interviewer ask: "How does an email get from Gmail to Outlook?"
Strong Answer: "The Gmail SMTP server looks up the MX record for the recipient's Outlook domain. It finds Microsoft's mail servers, establishes a TCP connection on port 25, and transfers the email using SMTP. Microsoft's server stores it in the recipient's mailbox. The recipient then uses IMAP or a web client to read it."

#### SMTP and Security

Plain SMTP sends email in plaintext. Modern email uses:
STARTTLS / SMTPS: Encrypts the SMTP connection.
SPF: Verifies the sending server is authorized to send for the domain.
DKIM: Digitally signs email headers to prevent tampering.
DMARC: Policy that tells receiving servers what to do if SPF/DKIM fail.
These are the same SPF, DKIM, and DMARC records stored as TXT records in DNS (Chapter 8).

### 8. IMAP — Internet Message Access Protocol [IMPORTANT]


#### The Problem IMAP Solves

SMTP delivers email to the server. But how does the user read it?
IMAP lets you access and manage email on the server, syncing across all your devices.

#### Quick Breakdown


#### IMAP vs POP3

You'll often be asked to compare these.

#### Interview focus

Interview question: "What's the difference between SMTP and IMAP?"
Strong Answer: "SMTP is for sending and relaying email between servers. IMAP is for retrieving and reading email from a server. SMTP pushes; IMAP pulls. They use different ports and serve opposite directions of the email flow."

#### The Complete Email Flow

SENDER                          RECIPIENT
  |                                |
  |-- SMTP (send) --> Mail Server A
  |                      |
  |                      |-- SMTP (relay) --> Mail Server B
  |                                            |
  |                                            |-- IMAP (read) --> Recipient's phone

### 9. FTP — File Transfer Protocol [GOOD TO KNOW]


#### Quick Breakdown


#### How FTP Works

FTP uses two separate TCP connections:
Control connection (port 21): Sends commands like "upload this file" or "delete that file."
Data connection (port 20): Actually transfers the file content.
This dual-connection design is unique and sometimes asked about in interviews.

#### Why FTP Is Mostly Legacy

Plain FTP sends usernames, passwords, and file contents in plaintext. This is unacceptable for modern security.

#### SFTP and FTPS

In modern backend and cloud engineering, SFTP is far more common than FTP because it reuses the SSH protocol you already trust for server access.

#### Interview focus

Interview question: "Would you use FTP to transfer files in a modern system?"
Strong Answer: "No. Plain FTP transmits credentials and data in plaintext. I would use SFTP for server-to-server file transfers, or HTTPS-based APIs and cloud storage services like S3 for application-level file uploads."

### 10. SSH — Secure Shell [MUST KNOW]

If there's one protocol every backend, cloud, or DevOps engineer must know cold, it's SSH.

#### The 8-Point Breakdown

What is it? A cryptographic network protocol for securely accessing and managing remote machines over an unsecured network.
Why do we need it? Before SSH, remote access used protocols like Telnet, which sent everything (including passwords) in plaintext. SSH encrypts the entire session, making remote administration safe.
How does it work?
SSH uses public-key cryptography for authentication and symmetric encryption for the session.
Authentication flow:
Client connects to server on TCP port 22.
Server presents its public host key.
Client verifies the host key (to prevent MITM).
Client authenticates using a password or, more commonly, an SSH key pair.
Encrypted session begins.
Where is it used?
Logging into remote servers: ssh user@server.com
Running commands on remote machines: ssh user@server.com "restart service"
Secure file transfer: scp or sftp
Port forwarding / tunneling
Git operations: git@github.com:user/repo.git
Real-world example: SSH is like having a private, encrypted phone line directly into a secure building. Only you and the building can hear the conversation. Nobody in between can listen or tamper.
Technical look:
# Basic SSH connection
ssh alice@192.168.1.100

# SSH with a specific key file
ssh -i ~/.ssh/my_key.pem alice@192.168.1.100

# SSH port forwarding (tunnel)
ssh -L 8080:localhost:5432 alice@db-server.com
The last command forwards local port 8080 through the SSH tunnel to port 5432 on the remote server. This lets you securely access a remote database as if it were running locally.
Beginner mistakes: Thinking SSH and HTTPS are interchangeable. Correction: SSH is for remote shell access and command execution. HTTPS is for web traffic and APIs. They serve different purposes, even though both are encrypted.
Interviewer ask: "How does SSH key-based authentication work?"
Strong Answer: "The user generates a key pair: a private key (kept secret on their machine) and a public key (copied to the server's ~/.ssh/authorized_keys file). When the user connects, the server sends a challenge encrypted with the user's public key. The user's client decrypts it with the private key and sends the response back. If it matches, the server grants access. The private key never leaves the user's machine."

#### SSH vs Telnet

Interview tip: If an interviewer asks about Telnet, the answer is almost always: "Telnet is insecure and obsolete. We use SSH instead."

#### SSH Tunneling (Port Forwarding)

This is a powerful concept that comes up in backend and DevOps interviews.
Your Laptop (port 8080)
    |
    | SSH encrypted tunnel
    v
Remote Server (port 5432 - PostgreSQL)
You can access a remote database securely without exposing port 5432 to the public internet. The SSH tunnel encrypts everything in transit.

### 11. The Complete Protocol Reference Table [MUST KNOW]

This is the table to memorize before your interview.

### 12. Protocol Flow Diagrams


#### What happens when you load a website?

1. ARP       → Find router's MAC address (local)
2. DHCP      → Get IP address (if not already assigned)
3. DNS       → Resolve example.com → 93.184.216.34
4. TCP       → 3-way handshake to port 443
5. TLS       → Certificate verification, key exchange
6. HTTP      → GET / → 200 OK → HTML page rendered

#### What happens when you send an email?

1. SMTP      → Client submits email to outgoing mail server (port 587)
2. DNS       → Look up MX record for recipient's domain
3. SMTP      → Outgoing server relays to recipient's mail server (port 25)
4. IMAP      → Recipient's email client reads from incoming server (port 993)

#### What happens when you SSH into a server?

1. DNS       → Resolve server hostname to IP
2. TCP       → 3-way handshake to port 22
3. SSH       → Host key verification, key-based authentication
4. SSH       → Encrypted shell session begins

### Chapter 13 Review


#### Key Takeaways

ARP bridges Layer 2 and Layer 3 by mapping IP addresses to MAC addresses on the local network.
ICMP is the diagnostic and error-reporting protocol. It powers ping and traceroute.
DHCP automatically assigns IP addresses using the DORA process.
DNS translates domain names to IP addresses.
TCP provides reliable delivery; UDP provides fast, best-effort delivery.
HTTP/HTTPS power the web and REST APIs.
SMTP sends email; IMAP reads email. They work in opposite directions.
FTP is legacy file transfer. SFTP (over SSH) is the modern, secure alternative.
SSH is the standard for secure remote server access, file transfer, and tunneling.

#### Common Mistakes

Thinking ARP works across the internet. It only works on the local network segment.
Thinking ICMP carries application data. It only carries control and diagnostic messages.
Confusing SMTP and IMAP. SMTP sends; IMAP reads.
Thinking FTP is secure. Plain FTP sends everything in plaintext. Use SFTP.
Thinking SSH and HTTPS are interchangeable. SSH is for remote access; HTTPS is for web traffic.
Forgetting that DNS uses UDP for normal queries but TCP for large responses and zone transfers.
Thinking ping uses TCP. It uses ICMP.

#### Interview Questions

1. How does ARP work?
Strong answer:
ARP maps IP addresses to MAC addresses on the local network. A device broadcasts an ARP request asking "Who has this IP?" The device with that IP responds with its MAC address. The sender caches this mapping in its ARP table for future use.
2. What is ICMP and what is it used for?
Strong answer:
ICMP is a Layer 3 protocol used for network diagnostics and error reporting. It powers the ping command (Echo Request/Reply) and traceroute (Time Exceeded messages). It does not carry application data.
3. How does traceroute work?
Strong answer:
Traceroute sends packets with incrementally increasing TTL values. Each router along the path decrements the TTL. When TTL hits zero, the router drops the packet and sends back an ICMP Time Exceeded message. Traceroute reads the source IP of each ICMP response to build a list of every hop between source and destination.
4. What is the difference between SMTP and IMAP?
Strong answer:
SMTP is used for sending and relaying email between mail servers. IMAP is used for reading and managing email stored on a server. SMTP pushes email out; IMAP pulls email in. They use different ports: SMTP on 25/587, IMAP on 143/993.
5. Why is FTP considered insecure?
Strong answer:
Plain FTP transmits usernames, passwords, and file contents in plaintext. Anyone on the network path can intercept the credentials and data. Modern systems use SFTP (SSH File Transfer Protocol) or FTPS (FTP over TLS) instead.
6. How does SSH key-based authentication work?
Strong answer:
The user generates a public/private key pair. The public key is placed on the server. When connecting, the server encrypts a challenge with the user's public key. The user's client decrypts it with the private key and sends the response. If it matches, access is granted. The private key never leaves the user's machine.
7. What protocol does ping use?
Strong answer:
Ping uses ICMP, specifically ICMP Echo Request and Echo Reply messages. It does not use TCP or UDP.
8. Why does DNS use UDP instead of TCP?
Strong answer:
DNS queries are typically small and follow a simple request/response pattern. UDP avoids TCP's connection setup overhead, making DNS lookups faster. TCP is used when responses are large, such as with DNSSEC or zone transfers.
9. What is SSH port forwarding?
Strong answer:
SSH port forwarding creates an encrypted tunnel between a local port and a remote port through the SSH connection. For example, you can forward local port 8080 to a remote database on port 5432, allowing secure access without exposing the database to the public internet.
10. A user can't reach a website. Walk me through which protocols might be involved in the failure.
Strong answer:
I'd check in order: First, DHCP — does the device have an IP? Second, ARP — can it reach the local gateway? Third, DNS — does the domain resolve to the correct IP? Fourth, TCP — can it establish a connection to port 443? Fifth, TLS/HTTP — is the certificate valid and the server responding? Each step narrows down where the failure is.

#### Quick Revision

ARP    → IP to MAC (local network)
ICMP   → ping, traceroute, error messages
DHCP   → auto-assign IPs (DORA)
DNS    → name to IP (UDP 53)
TCP    → reliable delivery
UDP    → fast delivery
HTTP   → web (port 80)
HTTPS  → secure web (port 443)
SMTP   → send email (port 25/587)
IMAP   → read email (port 143/993)
FTP    → insecure file transfer (port 20/21)
SFTP   → secure file transfer (port 22)
SSH    → secure remote access (port 22)

#### 10 Memory Points

ARP answers: "Who has this IP? Tell me your MAC."
ICMP is the internet's error reporter. Ping and traceroute use it.
DHCP gives you an IP. DNS gives you an IP from a name.
SMTP sends email. IMAP reads email. They go in opposite directions.
FTP is plaintext. SFTP is encrypted. Never use plain FTP.
SSH is TCP port 22. It's for remote access, file transfer, and tunneling.
DNS uses UDP for speed, TCP for big responses.
ping uses ICMP, not TCP or UDP.
SSH key auth: public key on server, private key on your machine. Never share the private key.
When troubleshooting, check protocols bottom-up: ARP → IP → DNS → TCP → HTTP.
Are you ready for Chapter 14 — Network Troubleshooting?

