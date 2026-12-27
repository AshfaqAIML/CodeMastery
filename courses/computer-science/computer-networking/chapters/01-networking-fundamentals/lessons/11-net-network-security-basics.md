---
lesson_id: COMPUTER-NETWORKING-CH01-L11
title: "Network Security Basics"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 11
tags: "networking,network,security,basics"
original_slug: "net-network-security-basics"
---

**Summary.** Chapter 10: Network Security Basics
**Prerequisites.** None recorded.

---

Networking is powerful, but the internet is not a friendly place by default.
Data travels through many devices:
Your laptop
Your Wi-Fi router
Your ISP
Backbone routers
Cloud routers
The destination server
At any point, someone or something could try to:
read your data
pretend to be someone else
modify your traffic
overwhelm a service
steal credentials
redirect you to a fake site
This chapter teaches the security fundamentals that appear constantly in interviews, especially for backend, full-stack, cloud, and system design roles.
We will cover:
encryption
authentication
certificates
TLS
firewalls
VPNs
proxies
man-in-the-middle attacks
DDoS attacks
spoofing
why HTTPS matters
The goal is not to make you a security specialist. The goal is to make you interview-safe.

### 1. Security Goals: CIA Triad [IMPORTANT]

Before learning tools and attacks, learn the basic goals of security.
A common mental model is the CIA triad:
Authentication is closely related:
Authentication = proving who you are
Authorization = deciding what you can do

#### Interview focus

Interview question:
What is the difference between confidentiality and integrity?
Strong answer:
Confidentiality means keeping data secret from unauthorized readers. Integrity means ensuring data is not tampered with or corrupted. TLS helps provide both.

### 2. Encryption [MUST KNOW]


#### 1. What is it?

Encryption converts readable data into unreadable data so that only authorized parties can understand it.
Readable data is called:
plaintext
Encrypted data is called:
ciphertext

#### 2. Why do we need it?

Without encryption, anyone on the network path may be able to read your traffic.
For example, on public Wi-Fi, plain HTTP traffic could expose:
URLs
cookies
passwords
tokens
API payloads
response data
Encryption protects the content of the communication.

#### 3. How does it work?

Encryption uses algorithms and keys.
Simplified:
plaintext + key -> ciphertext
ciphertext + key -> plaintext

#### 4. Where is it used?

Encryption is used in:
HTTPS
VPNs
SSH
password managers
encrypted databases
encrypted backups
secure messaging
TLS connections between services

#### 5. Real-world example

Imagine sending a locked box through the mail.
If someone opens the package during delivery, they cannot read the contents because they do not have the key.
That is encryption.

#### 6. Technical look

There are two major categories:
Symmetric encryption
Asymmetric encryption

#### Symmetric encryption

The same key is used to encrypt and decrypt.
Key A encrypts
Key A decrypts
Examples:
AES
ChaCha20
Strengths:
fast
efficient for large data
Weakness:
both sides must securely share the same key

#### Asymmetric encryption

Two keys are used:
Public key encrypts
Private key decrypts
Example:
Public key  -> anyone can use it to encrypt data
Private key -> only the owner can decrypt
Strengths:
easier to establish trust over an insecure network
useful for authentication and key exchange
Weakness:
slower than symmetric encryption

#### How TLS uses both

TLS usually combines both:
Asymmetric encryption -> establish trust and exchange keys
Symmetric encryption  -> encrypt the actual data transfer
This gives good security and good performance.

#### 7. Beginner mistakes

A common mistake is thinking encryption automatically proves identity.
Encryption can hide data, but authentication is still needed to prove you are talking to the correct server.
Another mistake is thinking hashing is encryption.
Encryption is reversible with a key.
Hashing is one-way.

#### 8. Interview focus

Interview question:
What is the difference between symmetric and asymmetric encryption?
Strong answer:
Symmetric encryption uses the same key for encryption and decryption and is fast. Asymmetric encryption uses a public/private key pair and is useful for secure key exchange and authentication. TLS typically uses asymmetric cryptography to establish a shared symmetric key, then uses symmetric encryption for the actual data.

### 3. Authentication [MUST KNOW]


#### 1. What is it?

Authentication is the process of proving identity.
Examples:
username + password
one-time code
biometric login
API token
client certificate
SSH key

#### 2. Why do we need it?

The internet is anonymous by default.
Servers need to know:
"Are you really the user you claim to be?"
Without authentication, anyone could access private data or perform privileged actions.

#### 3. How does it work?

A client presents credentials.
The server verifies them.
If valid, the server grants access or issues a session/token.
Simplified:
Client: "I am alice. Here is my password."
Server: "Correct. You are authenticated."

#### 4. Where is it used?

Authentication is used in:
login systems
APIs
mobile apps
SSH
cloud consoles
databases
microservices
VPNs
TLS certificates

#### 5. Real-world example

An airport security check.
Your passport proves your identity before you are allowed into restricted areas.

#### 6. Technical look

Common authentication mechanisms:

#### Authentication vs Authorization

This distinction is extremely common in interviews.
Example:
Authentication: You are Alice.
Authorization: Alice can read orders but cannot delete users.

#### 7. Beginner mistakes

Beginners often say:
"The user is authorized."
when they mean:
"The user is authenticated."
Remember:
Authentication first.
Authorization second.

#### 8. Interview focus

Interview question:
What is the difference between authentication and authorization?
Strong answer:
Authentication verifies who a user or system is. Authorization decides what that authenticated identity is allowed to do. For example, logging in is authentication; checking whether the user can access an admin page is authorization.

### 4. Certificates [MUST KNOW]


#### 1. What is it?

A digital certificate is a credential used to prove identity over a network.
On the web, TLS certificates prove that a server is the legitimate owner of a domain.

#### 2. Why do we need it?

Encryption alone is not enough.
Imagine you connect to:
https://bank.example.com
How do you know you are not connected to a fake server controlled by an attacker?
A certificate helps prove the server’s identity.

#### 3. How does it work?

A certificate contains:
Domain name
Public key
Issuer
Validity dates
Digital signature
Simplified:
Certificate:
  Domain: bank.example.com
  Public Key: server-public-key
  Issuer: Trusted CA
  Signature: CA signature
The server presents this certificate during the TLS handshake.
The client verifies:
Is the certificate for the correct domain?
Is it expired?
Is it signed by a trusted Certificate Authority?
Does the certificate chain validate correctly?

#### 4. Where is it used?

Certificates are used in:
HTTPS websites
API servers
mobile app backends
microservice mutual TLS
VPNs
enterprise authentication
email security
code signing

#### 5. Real-world example

A passport.
The passport contains your identity information and is signed/stamped by a trusted government authority.
A TLS certificate is similar, but for servers and sometimes clients.

#### 6. Technical look

A certificate is usually signed by a Certificate Authority, or CA.
Common trusted CAs include commercial or organizational certificate authorities. Browsers and operating systems include lists of trusted CAs.
Certificate chain:
Root CA
  ↓
Intermediate CA
    ↓
Server certificate
The client validates the chain back to a trusted root.

#### 7. Beginner mistakes

A common mistake is thinking a certificate makes a website safe.
A certificate means:
"The connection is encrypted and the server proved ownership of the domain."
It does not guarantee:
"The website is honest."
"The website will not scam you."
"The website has no bugs."
A phishing site can also have a valid TLS certificate.

#### 8. Interview focus

Interview question:
What does a TLS certificate prove?
Strong answer:
A TLS certificate proves that the server controls the private key associated with the certificate and that the certificate was issued for the requested domain, usually verified through a trusted Certificate Authority. It does not guarantee that the website itself is trustworthy beyond that.

### 5. TLS [MUST KNOW]


#### 1. What is it?

TLS, or Transport Layer Security, is a protocol that secures network connections.
HTTPS is HTTP protected by TLS.
HTTPS = HTTP + TLS

#### 2. Why do we need it?

Plain HTTP can be read or modified by attackers.
TLS protects against:
eavesdropping
tampering
impersonation

#### 3. How does it work?

TLS provides three major protections:
Encryption
Authentication
Integrity
Simplified TLS flow:
1. Client connects to server
2. Client says hello and supported options
3. Server responds and presents certificate
4. Client verifies certificate
5. Client and server establish secure session keys
6. Encrypted data transfer begins

#### 4. Where is it used?

TLS is used in:
HTTPS
secure APIs
database connections
SMTP submission
IMAPS
VPNs
gRPC
WebSocket Secure, or WSS
service-to-service encryption

#### 5. Real-world example

TLS is like a private, tamper-proof tunnel between your device and the server.
People outside the tunnel can see that a tunnel exists, but they cannot read or modify what passes through it.

#### 6. Technical look

HTTPS usually uses:
TCP port 443
Plain HTTP usually uses:
TCP port 80
TLS provides:

#### 7. Beginner mistakes

A common mistake is thinking TLS only encrypts data.
TLS also provides authentication and integrity.
Another mistake is thinking TLS protects against all attacks.
TLS does not automatically protect against:
SQL injection
XSS
bad passwords
phishing
application bugs
DDoS attacks
compromised servers

#### 8. Interview focus

Interview question:
What security properties does TLS provide?
Strong answer:
TLS provides confidentiality through encryption, authentication through certificates, and integrity through message authentication. This helps prevent eavesdropping, tampering, and impersonation.

### 6. Why HTTPS Matters [MUST KNOW]

Imagine you are in a coffee shop using public Wi-Fi.
You open:
http://example.com/login
Because HTTP is unencrypted, someone on the same network may be able to see:
The site you are visiting
The login page URL
The form fields
The password you typed
The session cookie afterward
Now compare:
https://example.com/login
With HTTPS:
the HTTP request is encrypted
the response is encrypted
cookies are protected in transit
attackers cannot easily modify the response
the browser verifies the server certificate

#### What HTTPS hides

HTTPS helps hide:
URL path
query parameters
headers
cookies
request body
response body

#### What HTTPS does not hide

HTTPS does not fully hide:
domain name
IP address
port
connection timing
data volume
For example, an observer may not know the exact page you visited, but they may know you visited:
example.com

#### Interview focus

Interview question:
Why should login pages and APIs use HTTPS?
Strong answer:
Because they transmit sensitive data such as credentials, tokens, cookies, and user information. Without HTTPS, this data can be intercepted or modified by attackers on the network path.

### 7. Firewalls [MUST KNOW]


#### 1. What is it?

A firewall is a security system that controls network traffic based on rules.
It decides:
What traffic is allowed?
What traffic is blocked?

#### 2. Why do we need it?

Not every service should be exposed to the internet.
For example, you may want to allow:
HTTPS traffic to a web server
but block:
direct database access from the internet
A firewall helps enforce that boundary.

#### 3. How does it work?

A firewall inspects traffic and applies rules.
Examples:
Allow inbound TCP port 443
Allow inbound TCP port 80
Block inbound TCP port 3306
Allow outbound traffic to the internet
Block traffic from suspicious IP ranges

#### 4. Where is it used?

Firewalls are used in:
personal computers
home routers
corporate networks
cloud environments
data centers
virtual private clouds
container platforms
perimeter security

#### 5. Real-world example

A security guard at the entrance of a building.
The guard checks who is allowed inside based on rules:
Employees: allowed
Delivery: allowed at loading dock
Random strangers: blocked

#### 6. Technical look

Common firewall types:
A WAF, or Web Application Firewall, can help protect against certain web attacks, such as SQL injection or cross-site scripting, though it is not a complete solution.

#### 7. Beginner mistakes

A common mistake is thinking a firewall prevents all attacks.
Firewalls help reduce exposure, but they do not fix:
weak passwords
vulnerable applications
phishing
insider threats
compromised dependencies
poor authentication design

#### 8. Interview focus

Interview question:
What does a firewall do?
Strong answer:
A firewall controls network traffic based on security rules. It can allow or block traffic based on factors such as IP address, port, protocol, connection state, or application-layer content.

### 8. VPN [IMPORTANT]


#### 1. What is it?

A VPN, or Virtual Private Network, creates an encrypted tunnel between your device and another network.

#### 2. Why do we need it?

VPNs are commonly used to:
securely connect to a corporate network
access internal resources remotely
encrypt traffic on untrusted networks
connect two office networks together

#### 3. How does it work?

Your device creates an encrypted tunnel to a VPN gateway.
Your traffic is encrypted before it leaves your device.
The VPN gateway decrypts it and sends it onward.
Simplified:
Your device
   ↓ encrypted tunnel
VPN gateway
   ↓ normal traffic
Internet or corporate network

#### 4. Where is it used?

VPNs are used for:
remote work
secure access to internal systems
site-to-site cloud connections
connecting offices
accessing private networks over the internet

#### 5. Real-world example

A private armored tunnel from your house to your office.
People outside can see that a tunnel exists, but they cannot see what is inside.

#### 6. Technical look

Common VPN concepts:

#### 7. Beginner mistakes

A common mistake is thinking a VPN makes you fully anonymous.
A VPN can encrypt your traffic and hide it from your local network or ISP, but the VPN provider or gateway may still see your traffic.
Also, HTTPS already encrypts much of your web traffic. A VPN adds network-level privacy and routing benefits, but it is not magic invisibility.

#### 8. Interview focus

Interview question:
What is the main purpose of a VPN?
Strong answer:
A VPN creates an encrypted tunnel over an untrusted network, allowing a device to securely access a private network or send traffic more securely. In enterprise environments, it is commonly used for remote access and site-to-site connectivity.

### 9. Proxy [IMPORTANT]


#### 1. What is it?

A proxy is an intermediate server that forwards requests between clients and other servers.

#### 2. Why do we need it?

Proxies can be used for:
caching
filtering
logging
privacy
access control
load balancing
security inspection
hiding internal servers

#### 3. How does it work?

Instead of contacting the destination directly, the client sends its request to the proxy.
Client -> Proxy -> Destination Server
The proxy forwards the request and returns the response.

#### 4. Where is it used?

Proxies are used in:
corporate networks
schools
content filtering
caching layers
security inspection
API gateways
reverse proxies
CDNs

#### 5. Real-world example

A receptionist who accepts your request and forwards it to the correct department.
You do not walk directly into the office. The receptionist handles the request on your behalf.

#### 6. Technical look

There are two major directions to understand:
Forward proxy
Reverse proxy

#### Forward proxy

A forward proxy acts on behalf of clients.
Client -> Forward Proxy -> Internet
Example:
A company may require employees to browse through a proxy for filtering and logging.

#### Reverse proxy

A reverse proxy acts on behalf of servers.
Internet -> Reverse Proxy -> Backend Servers
Example:
User -> Nginx reverse proxy -> API server 1
                             -> API server 2
                             -> API server 3
Reverse proxies are extremely common in backend and system design interviews.
They can provide:
TLS termination
load balancing
caching
rate limiting
request routing
compression
security filtering

#### 7. Beginner mistakes

A common mistake is thinking every proxy encrypts traffic.
A proxy can forward traffic, but encryption depends on the protocol and configuration.
Another mistake is confusing a forward proxy with a reverse proxy.
Simple memory:
Forward proxy represents clients.
Reverse proxy represents servers.

#### 8. Interview focus

Interview question:
What is the difference between a forward proxy and a reverse proxy?
Strong answer:
A forward proxy sits in front of clients and forwards their requests to the internet. A reverse proxy sits in front of servers and forwards client requests to backend services. Reverse proxies are commonly used for load balancing, TLS termination, caching, and routing.

### 10. Man-in-the-Middle Attacks [MUST KNOW]


#### 1. What is it?

A man-in-the-middle attack, or MITM, happens when an attacker secretly intercepts and possibly modifies communication between two parties.

#### 2. Why do we need to know it?

MITM is one of the main reasons HTTPS and TLS exist.
Without authentication and encryption, attackers can impersonate servers or alter traffic.

#### 3. How does it work?

The victim thinks they are talking directly to the server.
But the attacker sits between them.
Victim -> Attacker -> Server
The attacker can:
read traffic
modify requests
modify responses
steal cookies
steal tokens
redirect login attempts
inject malicious content

#### 4. Where is it used?

This is an attack, not a legitimate feature, but it can happen on:
public Wi-Fi
compromised routers
ARP spoofing attacks
DNS hijacking
malicious proxies
fake access points

#### 5. Real-world example

Imagine you are sending notes to a friend through a classmate.
If the classmate is malicious, they can:
read the note
change the note
pretend to be your friend
pretend to be you
That is a man-in-the-middle.

#### 6. Technical look

Example without HTTPS:
Client sends HTTP login request
Attacker intercepts it
Attacker reads password
Example with fake HTTPS:
Client tries HTTPS
Attacker presents fake certificate
Client should detect invalid certificate
If the client ignores certificate warnings, HTTPS protection fails.

#### 7. Beginner mistakes

A common mistake is thinking encryption alone prevents MITM.
TLS prevents MITM only if the client properly verifies the server’s certificate.
If a user ignores browser warnings or installs a malicious trusted root, MITM may still be possible.

#### 8. Interview focus

Interview question:
How does HTTPS help prevent man-in-the-middle attacks?
Strong answer:
HTTPS uses TLS encryption to prevent eavesdropping and tampering, and certificate verification to authenticate the server. If the server certificate is invalid, expired, mismatched, or untrusted, the browser warns the user. This makes it difficult for an attacker to impersonate the real server.

### 11. DDoS Attacks [MUST KNOW]


#### 1. What is it?

A DDoS attack, or Distributed Denial of Service attack, tries to make a service unavailable by overwhelming it with traffic from many sources.

#### 2. Why do we need to know it?

Availability is one of the core security goals.
DDoS attacks target availability.

#### 3. How does it work?

Instead of one attacker sending requests, many compromised machines send traffic at the same time.
Botnet -> Target Server
The target may become slow or unavailable for legitimate users.

#### 4. Where is it used?

This is an attack against websites, APIs, game servers, DNS providers, cloud services, or network infrastructure.

#### 5. Real-world example

A restaurant entrance blocked by thousands of fake customers.
Real customers cannot get inside, even though the restaurant itself may still be functioning.

#### 6. Technical look

Common DDoS categories:
Examples:
UDP flood
SYN flood
HTTP GET flood
DNS amplification
For interviews, you usually do not need deep packet-level details unless applying for a security or network engineering role.

#### DDoS vs normal high traffic

Important distinction:
High traffic = many legitimate users
DDoS = malicious attempt to overwhelm service

#### Mitigation

Common defenses:
CDN
rate limiting
load balancing
auto-scaling
anomaly detection
IP reputation filtering
WAF rules
upstream DDoS protection services

#### 7. Beginner mistakes

A common mistake is thinking DDoS means the attackers stole data.
Not necessarily.
DDoS usually targets availability, not confidentiality.

#### 8. Interview focus

Interview question:
What is a DDoS attack and how can systems defend against it?
Strong answer:
A DDoS attack attempts to make a service unavailable by overwhelming it with traffic from many sources. Defenses include load balancing, rate limiting, CDN or upstream DDoS protection, autoscaling, anomaly detection, and filtering malicious traffic.

### 12. Spoofing [MUST KNOW]


#### 1. What is it?

Spoofing means pretending to be something or someone else.
In networking, spoofing can involve:
IP address
MAC address
ARP messages
DNS responses
email sender
website identity

#### 2. Why do we need to know it?

Many attacks begin with impersonation.
If an attacker can pretend to be a trusted device, they can redirect, intercept, or disrupt traffic.

#### 3. How does it work?

The attacker forges identity information.
Examples:
Fake source IP address
Fake MAC address
Fake DNS answer
Fake ARP reply
Fake email sender

#### 4. Where is it used?

Spoofing appears in:
ARP spoofing
DNS spoofing
IP spoofing
email spoofing
phishing
fake websites
session hijacking attempts

#### 5. Real-world example

Someone wearing a delivery uniform to enter a building without authorization.
They are impersonating a trusted role.

#### 6. Technical look

Common spoofing types:

#### ARP spoofing simple idea

On a local network, devices use ARP to map IP addresses to MAC addresses.
An attacker can send fake ARP replies:
"IP 192.168.1.1 has MAC attacker-MAC"
Then traffic meant for the gateway may go to the attacker.

#### DNS spoofing simple idea

An attacker provides a fake DNS response:
bank.example.com -> attacker IP
The user connects to the attacker instead of the real bank.

#### 7. Beginner mistakes

A common mistake is thinking spoofing and hacking are the same thing.
Spoofing is specifically impersonation. It may be used as part of a larger attack.

#### 8. Interview focus

Interview question:
What is spoofing?
Strong answer:
Spoofing is forging identity information to impersonate another device or entity. Examples include IP spoofing, MAC spoofing, ARP spoofing, DNS spoofing, and email spoofing.

### 13. Eavesdropping, Tampering, and Impersonation [IMPORTANT]

These three ideas help explain many network attacks.
TLS helps protect against all three:
Encryption     -> prevents eavesdropping
Integrity      -> prevents tampering
Certificates   -> prevents impersonation

### 14. Security Device Comparison [IMPORTANT]

This comparison is very useful for interviews.

#### Simple mental model

Firewall      = security guard at the gate
VPN           = encrypted tunnel
Forward proxy = assistant for clients
Reverse proxy = front desk for servers
WAF           = web traffic security inspector

### 15. Practical Scenario: Public Wi-Fi Login

Imagine you connect to airport Wi-Fi and visit your bank website.

#### Without HTTPS

An attacker on the same Wi-Fi may see:
http://bank.example.com/login
username=alice
password=secret
This is dangerous.

#### With HTTPS

The attacker may see:
Connection to bank.example.com
But they cannot easily see:
/login
username
password
session cookie
response data
This is why HTTPS is essential.

#### But remember

HTTPS does not mean the website is automatically safe.
A fake phishing site can also use HTTPS.
So users and systems still need:
certificate awareness
strong authentication
secure coding
monitoring
user education

### 16. Practical Scenario: Protecting a Web Service

Suppose you deploy a web application.
A reasonable basic security setup may look like:
Internet
  ↓
DDoS protection / CDN
  ↓
Firewall / security groups
  ↓
Reverse proxy / load balancer
  ↓
Application servers
  ↓
Private database subnet
Security details:
HTTPS/TLS for client traffic
firewall rules blocking direct database access
private subnet for database
authentication for users and services
rate limiting on login endpoints
monitoring for suspicious traffic
secrets stored securely, not in code
This is not a complete security architecture, but it is a strong interview-level mental model.

### 17. HTTPS and Network Attacks Summary [MUST KNOW]

Let’s connect security concepts to common threats.
But HTTPS does not fully prevent:
DDoS
phishing
SQL injection
XSS
weak passwords
compromised servers
application bugs
Security is layered.

### Chapter 10 Review


#### Key Takeaways

Security is commonly understood through confidentiality, integrity, and availability.
Encryption protects data from unauthorized readers.
Authentication proves identity.
Authorization decides what an authenticated identity can do.
Certificates bind a domain name to a public key and are signed by trusted CAs.
TLS provides encryption, authentication, and integrity.
HTTPS is HTTP secured with TLS.
Firewalls allow or block traffic based on rules.
VPNs create encrypted tunnels over untrusted networks.
Forward proxies represent clients; reverse proxies represent servers.
Man-in-the-middle attacks intercept communication between two parties.
DDoS attacks overwhelm services and target availability.
Spoofing means impersonating another device or identity.
HTTPS does not make a website automatically safe, but it protects the connection.

#### Common Mistakes

Thinking encryption automatically proves identity.
Thinking authentication and authorization are the same.
Thinking hashing is encryption.
Thinking HTTPS guarantees the website is trustworthy.
Thinking a firewall prevents all attacks.
Thinking a VPN makes you completely anonymous.
Thinking every proxy encrypts traffic.
Thinking DDoS attacks always involve data theft.
Thinking TLS protects against application bugs like SQL injection.
Ignoring certificate warnings in security explanations.

#### Interview Questions

1. What is encryption?
Strong answer:
Encryption converts readable data into unreadable data using algorithms and keys. It protects confidentiality. Symmetric encryption uses one shared key, while asymmetric encryption uses public/private key pairs.
2. What is the difference between symmetric and asymmetric encryption?
Strong answer:
Symmetric encryption uses the same key to encrypt and decrypt and is fast. Asymmetric encryption uses a public key and private key and is useful for authentication and secure key exchange. TLS commonly combines both.
3. What is authentication?
Strong answer:
Authentication is the process of verifying identity. Examples include passwords, tokens, SSH keys, certificates, and MFA.
4. What is the difference between authentication and authorization?
Strong answer:
Authentication verifies who you are. Authorization determines what you are allowed to do. Logging in is authentication; accessing an admin page after permission checks is authorization.
5. What is a TLS certificate?
Strong answer:
A TLS certificate binds a domain name to a public key and is signed by a trusted Certificate Authority. It allows clients to verify that they are communicating with the intended server.
6. What does TLS provide?
Strong answer:
TLS provides encryption, authentication, and integrity. It helps prevent eavesdropping, tampering, and impersonation.
7. How does HTTPS prevent man-in-the-middle attacks?
Strong answer:
HTTPS uses TLS to encrypt traffic and verify the server’s certificate. If the certificate is valid and trusted, the client can be confident it is communicating with the intended server. If the certificate is invalid, the browser warns the user.
8. What is a firewall?
Strong answer:
A firewall controls network traffic based on rules. It can allow or block traffic by IP address, port, protocol, connection state, or application-layer content.
9. What is a VPN?
Strong answer:
A VPN creates an encrypted tunnel between a device and another network. It is commonly used for secure remote access and site-to-site connectivity.
10. What is the difference between a forward proxy and a reverse proxy?
Strong answer:
A forward proxy acts on behalf of clients and forwards their requests to the internet. A reverse proxy acts on behalf of servers and forwards client requests to backend services.
11. What is a man-in-the-middle attack?
Strong answer:
A man-in-the-middle attack occurs when an attacker intercepts communication between two parties. The attacker may read, modify, or inject traffic while the victims believe they are communicating directly.
12. What is a DDoS attack?
Strong answer:
A DDoS attack attempts to make a service unavailable by overwhelming it with traffic from many sources. It targets availability.
13. What is spoofing?
Strong answer:
Spoofing is impersonating another device or identity by forging information such as IP address, MAC address, DNS response, ARP message, or email sender.
14. Does HTTPS protect against DDoS?
Strong answer:
Not directly. HTTPS protects the confidentiality, integrity, and authentication of the connection, but DDoS attacks target availability. DDoS defense requires rate limiting, scaling, CDN protection, filtering, and upstream mitigation.
15. Does HTTPS guarantee a website is safe?
Strong answer:
No. HTTPS means the connection is encrypted and the server proved control of the domain. It does not guarantee the website is honest, phishing-free, or free of application vulnerabilities.

#### Quick Revision

CIA:
Confidentiality
Integrity
Availability

Authentication = who are you?
Authorization = what can you do?

Encryption:
Symmetric = one key
Asymmetric = public/private key pair

TLS:
Encryption + Authentication + Integrity

HTTPS:
HTTP + TLS
Port 443

Certificate:
Domain + public key + CA signature

Firewall:
Allow/block rules

VPN:
Encrypted tunnel

Proxy:
Forward proxy = client side
Reverse proxy = server side

Attacks:
MITM = interception
DDoS = overwhelm availability
Spoofing = impersonation

#### 10 Memory Points

Encryption hides data.
Authentication proves identity.
Authorization controls permissions.
TLS provides encryption, authentication, and integrity.
Certificates prove server identity through trusted CAs.
HTTPS is HTTP over TLS.
Firewalls filter traffic.
VPNs encrypt tunnels.
MITM intercepts communication.
DDoS attacks target availability.
Are you ready for Chapter 11 — Network Devices?

