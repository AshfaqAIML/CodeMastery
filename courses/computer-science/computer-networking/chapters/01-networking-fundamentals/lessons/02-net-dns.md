---
lesson_id: COMPUTER-NETWORKING-CH01-L02
title: "DNS"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 2
tags: "networking,dns"
original_slug: "net-dns"
---

**Summary.** Chapter 8: DNS
**Prerequisites.** None recorded.

---

Imagine you want to call your favorite restaurant. You probably do not memorize their phone number. You open your contacts, type the name, and your phone finds the number for you.
The internet works the same way.
Computers use IP addresses, like:
93.184.216.34
Humans prefer names, like:
example.com
DNS is the system that converts the human-friendly name into the machine-friendly IP address.
This chapter is extremely important for interviews because DNS appears inside many bigger questions:
What happens when you type a URL?
Why is a website down?
Why did a domain migration take hours?
How does HTTPS work?
How does email routing work?
How do cloud load balancers work?
If you understand DNS clearly, many other interview topics become easier.

### 1. What Is DNS? [MUST KNOW]


#### 1. What is it?

DNS, or Domain Name System, is a distributed naming system that translates domain names into IP addresses.
In simple terms:
Domain Name -> IP Address
Example:
example.com -> 93.184.216.34

#### 2. Why do we need it?

Because humans are bad at remembering long numbers, and computers need IP addresses to route traffic.
Without DNS, you would have to type things like:
https://142.250.183.206
instead of:
https://google.com
DNS makes the internet usable.

#### 3. How does it work?

When you type a domain name into a browser:
Your computer checks local caches.
If not found, it asks a DNS resolver.
The resolver asks root servers, TLD servers, and authoritative servers if needed.
The answer returns with an IP address.
Your browser connects to that IP address.

#### 4. Where is it used?

DNS is used whenever a hostname needs to be converted to an IP address.
Examples:
opening a website
calling an API by domain name
connecting to a cloud service
sending email
verifying domain ownership
mobile apps connecting to backend servers

#### 5. Real-world example

DNS is like the contacts app on your phone.
You know the name:
"Mom"
Your phone finds the number:
+1-555-0100
You do not need to memorize the number.
DNS does the same thing for the internet.

#### 6. Technical look

A basic DNS query may look conceptually like this:
Question: What is the IPv4 address of example.com?
Answer:   93.184.216.34
Technically, DNS usually uses:
UDP port 53
For normal queries.
It may use:
TCP port 53
for larger responses, zone transfers, and some DNS security features.

#### 7. Beginner mistakes

A common beginner mistake is thinking DNS serves the website.
DNS does not return the HTML page.
DNS only answers:
"What IP address should I connect to?"
After DNS gives the IP address, the browser connects to that IP and sends the actual HTTP request.

#### 8. Interview focus

Interview question:
Does DNS give the browser the website content?
Strong answer:
No. DNS only resolves the domain name to an IP address. The actual website content is fetched later using HTTP/HTTPS after the browser connects to that IP address.

### 2. Domain Names [MUST KNOW]

A domain name is a human-readable address used to identify a resource on the internet.
Example:
www.example.com

#### Reading a domain name correctly

Domain names are read from right to left in terms of hierarchy.
www.example.com
Breakdown:
Another example:
api.shop.example.com
Breakdown:

#### Fully Qualified Domain Name

A Fully Qualified Domain Name, or FQDN, is the complete domain name.
Examples:
example.com
www.example.com
api.example.com
mail.example.com

#### Interview focus

Interview question:
In api.shop.example.com, what is the top-level domain?
Strong answer:
The top-level domain is .com. The registered domain is example.com. The rest are subdomains.

### 3. DNS Hierarchy [MUST KNOW]

DNS is not one giant database. It is a globally distributed hierarchy.
The hierarchy has three main levels you need to know:
Root Servers
   ↓
TLD Servers
   ↓
Authoritative Servers

#### 1. Root Servers

Root servers are the starting point of DNS resolution.
They do not know the final IP address for example.com. Instead, they know where to find the servers responsible for top-level domains like:
.com
.org
.net
.uk
.in

#### 2. TLD Servers

TLD servers are responsible for one top-level domain.
For example, the .com TLD servers know the authoritative name servers for domains ending in .com.
So for:
example.com
the .com TLD server knows where to find the authoritative DNS servers for example.com.

#### 3. Authoritative Servers

Authoritative servers contain the actual DNS records for a domain.
They can answer questions like:
What is the IP address of example.com?
What is the mail server for example.com?
What is the IPv6 address of example.com?

#### Real-world analogy

Imagine you are trying to find a specific person’s phone number.
You first ask the main phone directory office.
This is like the root server.
The main office says:
“For people with the last name .com, ask this other office.”
This is like the TLD server.
The .com office says:
“For the family example.com, ask their local directory.”
This is like the authoritative server.
The local directory gives you the exact number.

### 4. The DNS Resolver [MUST KNOW]

Your computer usually does not directly ask root servers, TLD servers, and authoritative servers every time.
That would be slow and inefficient.
Instead, your device asks a DNS resolver.

#### What is a DNS resolver?

A DNS resolver is a server that performs DNS lookups on your behalf.
Examples:
your ISP’s DNS resolver
your company’s internal DNS resolver
your router’s DNS resolver
public resolvers like:8.8.8.8
1.1.1.1
9.9.9.9

#### Recursive vs Authoritative

This is a very common interview distinction.
A simple way to remember:
Resolver = detective
Authoritative server = official record office

#### How the resolver helps

The resolver:
checks its cache
asks root servers if needed
asks TLD servers if needed
asks authoritative servers if needed
returns the final answer to your computer

#### Interview focus

Interview question:
What is the difference between a recursive resolver and an authoritative DNS server?
Strong answer:
A recursive resolver performs the lookup process for the client. It queries root, TLD, and authoritative servers as needed and returns the final answer. An authoritative server stores the actual DNS records for a domain and provides answers about that domain.

### 5. The DNS Lookup Journey [MUST KNOW]

Let’s walk through what happens when you visit:
https://example.com
We will focus only on the DNS part.

#### Step-by-step DNS lookup

Step 1: Browser cache
The browser first checks:
"Do I already know the IP address for example.com?"
If yes, it uses the cached IP.
If no, continue.
Step 2: Operating system cache
The browser asks the OS:
"Do you know the IP address for example.com?"
The OS may have its own DNS cache.
If yes, it returns the IP.
If no, continue.
Step 3: DNS resolver
The OS sends a DNS query to the configured DNS resolver.
The resolver checks its cache.
If the answer is cached and still valid, it returns the IP.
If not, the resolver starts the full lookup.
Step 4: Root server
The resolver asks a root server:
"Where can I find the DNS servers for example.com?"
The root server replies:
"Ask the .com TLD servers."
Step 5: TLD server
The resolver asks a .com TLD server:
"Where can I find the DNS servers for example.com?"
The TLD server replies:
"Ask the authoritative name servers for example.com."
For example:
ns1.example-dns-provider.com
ns2.example-dns-provider.com
Step 6: Authoritative server
The resolver asks the authoritative server:
"What is the IP address for example.com?"
The authoritative server replies:
"93.184.216.34"
Step 7: Resolver caches and returns answer
The resolver stores the answer according to its TTL and returns it to your OS.
Your browser now knows the IP address and can connect.

#### Visual diagram

Browser
  |
  | 1. Check browser cache
  v
Operating System
  |
  | 2. Check OS cache
  v
DNS Resolver
  |
  | 3. Check resolver cache
  |
  | If not cached:
  v
Root Server
  |
  | "Ask .com TLD"
  v
TLD Server
  |
  | "Ask example.com authoritative servers"
  v
Authoritative Server
  |
  | "example.com is 93.184.216.34"
  v
DNS Resolver
  |
  | Returns IP
  v
Operating System
  |
  v
Browser
  |
  | Connects to 93.184.216.34 using HTTP/HTTPS

### 6. DNS Records [MUST KNOW]

DNS does not only store IP addresses. It stores different types of records.
For interviews, you should know these five very well:
A
AAAA
CNAME
MX
TXT

#### DNS record table


### 7. A Record [MUST KNOW]

An A record maps a domain name to an IPv4 address.
Example:
example.com -> 93.184.216.34

#### When is it used?

When a browser needs the IPv4 address of a hostname.

#### Example

If you own shop.example.com and want it to point to a server at 203.0.113.10, you create:
shop.example.com  A  203.0.113.10

#### Interview focus

Interview question:
What is an A record?
Strong answer:
An A record maps a domain name to an IPv4 address. For example, example.com may have an A record pointing to 93.184.216.34.

### 8. AAAA Record [MUST KNOW]

An AAAA record maps a domain name to an IPv6 address.
Example:
example.com -> 2606:2800:220:1:248:1893:25c8:1946

#### Why does it exist?

IPv4 addresses are limited. IPv6 solves the address shortage. AAAA records are the IPv6 version of A records.

#### Easy memory trick

A    = IPv4
AAAA = IPv6
AAAA has four A’s, and IPv6 is much longer than IPv4.

#### Interview focus

Interview question:
What is the difference between A and AAAA records?
Strong answer:
An A record maps a domain to an IPv4 address. An AAAA record maps a domain to an IPv6 address.

### 9. CNAME Record [MUST KNOW]

A CNAME record maps one domain name to another domain name.
It creates an alias.
Example:
www.example.com -> example.com
This means:
"If someone asks for www.example.com, treat it like example.com."

#### Important detail

A CNAME does not point directly to an IP address.
This is wrong:
www.example.com  CNAME  93.184.216.34
This is correct:
www.example.com  CNAME  example.com
example.com      A      93.184.216.34

#### Real-world example

A company may have:
example.com
www.example.com
shop.example.com
All of them can point to the same final hostname.

#### Interview focus

Interview question:
What is the difference between an A record and a CNAME record?
Strong answer:
An A record maps a domain name directly to an IPv4 address. A CNAME record maps a domain name to another domain name, which is then resolved further.

### 10. MX Record [MUST KNOW]

An MX record, or Mail Exchange record, tells the internet where to deliver email for a domain.
Example:
example.com  MX  mail.example.com
Or with a provider:
example.com  MX  aspmx.l.google.com

#### Why do MX records matter?

When someone sends an email to:
alice@example.com
the sender’s mail system checks the MX records for:
example.com
The MX record tells it which mail server should receive the email.

#### Important detail

MX records should point to a hostname, not directly to an IP address.
Preferred:
MX mail.example.com
Then mail.example.com has an A or AAAA record.

#### Interview focus

Interview question:
What DNS record is used for email routing?
Strong answer:
The MX record. It specifies the mail server responsible for accepting email for a domain.

### 11. TXT Record [MUST KNOW]

A TXT record stores arbitrary text data associated with a domain.
TXT records are commonly used for:
domain ownership verification
SPF records
DKIM records
DMARC policies
security policies
service verification
Example:
example.com  TXT  "v=spf1 include:_spf.google.com ~all"

#### Why do interviewers care?

Because TXT records are commonly used in:
email security
domain verification
cloud service setup
SaaS onboarding
DNS-based authentication

#### Real-world example

When you connect a custom domain to a cloud provider, the provider may say:
Add this TXT record to prove you own the domain.
You add the TXT record in your DNS settings, and the provider checks it.

#### Interview focus

Interview question:
What is a TXT record used for?
Strong answer:
A TXT record stores text data about a domain. It is commonly used for domain verification and email security mechanisms such as SPF, DKIM, and DMARC.

### 12. Other DNS Records [GOOD TO KNOW]

You do not need deep knowledge of every DNS record for most software interviews, but these are useful.

#### NS Record

An NS record says:
"These are the authoritative DNS servers for this domain."
Example:
example.com  NS  ns1.dnsprovider.com
example.com  NS  ns2.dnsprovider.com

#### PTR Record

A PTR record does the opposite of an A record.
A record:   domain -> IP
PTR record: IP -> domain
PTR records are used in reverse DNS lookups, often for email reputation and diagnostics.

### 13. DNS Caching and TTL [IMPORTANT]

DNS answers are cached to make lookups faster and reduce load on DNS servers.
But cached answers can cause confusion.

#### What is TTL?

Every DNS record has a TTL, or Time To Live.
TTL tells caches how long they may store the answer.
Example:
example.com  A  93.184.216.34  TTL 300
This means:
"Caches may store this answer for 300 seconds."
After 300 seconds, the cache should ask again.

#### Where does DNS caching happen?

DNS caching can happen in multiple places:
Browser cache
Operating System cache
Router cache
DNS resolver cache
Corporate DNS cache
ISP DNS cache

#### Why TTL matters in interviews

TTL is important because it affects how quickly DNS changes propagate.
If you change a DNS record from:
old-server.example.com
to:
new-server.example.com
some users may still see the old IP address until cached records expire.

#### Real-world example

You migrate a website to a new server.
You update DNS.
But some users still see the old server.
Why?
Their resolver or browser still has the old DNS answer cached.

#### Interview focus

Interview question:
Why do DNS changes sometimes take time to appear globally?
Strong answer:
DNS answers are cached at multiple levels, such as browsers, operating systems, resolvers, and ISPs. Each cached entry has a TTL. Until those cached entries expire, some users may continue receiving the old DNS response.

### 14. Negative Caching [GOOD TO KNOW]

DNS can also cache failures.
If a DNS query returns:
"No such domain"
or:
"No such record"
a resolver may cache that negative answer for a short time.
This is called negative caching.

#### Why it matters

If you create a new DNS record and immediately query it, you may still get a “not found” response if a resolver cached the negative answer.
This is a common troubleshooting issue.

### 15. DNS and HTTPS [IMPORTANT]

When you visit:
https://example.com/login
DNS only resolves:
example.com
DNS does not care about:
https://
and it does not care about:
/login
Those parts are handled later by the browser and HTTP protocol.

#### Interview focus

Interview question:
If I visit https://api.example.com/users/123, what part does DNS resolve?
Strong answer:
DNS resolves the hostname api.example.com. It does not resolve the protocol, path, query string, or port. The browser connects to the resolved IP address and then sends the full HTTP request.

### 16. DNS Load Balancing [GOOD TO KNOW]

DNS can be used for basic load balancing.
A domain may return multiple IP addresses.
Example:
example.com  A  203.0.113.10
example.com  A  203.0.113.11
example.com  A  203.0.113.12
The resolver or client may receive different IP addresses on different queries.
This is sometimes called:
round-robin DNS

#### Why this matters

DNS-based load balancing is simple, but not perfect.
Limitations:
clients may cache the IP
DNS does not know if a server is healthy unless integrated with health checks
DNS does not control user sessions by itself
Modern systems often combine DNS with:
cloud load balancers
CDNs
anycast routing
health checks
global traffic management

#### Interview focus

Interview question:
Can DNS be used for load balancing?
Strong answer:
Yes. DNS can return multiple IP addresses for a domain, distributing clients across servers. However, DNS-based load balancing is limited because of caching and lack of real-time health awareness. Production systems usually combine DNS with proper load balancers or global traffic management systems.

### 17. DNS Troubleshooting Concepts [IMPORTANT]

You do not need deep command-line mastery yet, but you should know these tools conceptually.

#### Common DNS problems

Problem 1: Domain does not resolve
Possible causes:
DNS record missing
DNS not propagated yet
resolver issue
firewall blocking DNS
typo in domain name
Problem 2: Domain resolves to wrong IP
Possible causes:
wrong A record
wrong CNAME target
stale cache
split DNS configuration
Problem 3: Website works on one network but not another
Possible causes:
different DNS resolvers
different caches
corporate DNS filtering
ISP DNS issue

#### Interview focus

Interview question:
A user says a website is down, but you can access it fine. What DNS-related things would you check?
Strong answer:
I would check whether the user is resolving the domain to the same IP address as me. I would consider DNS caching, resolver differences, corporate DNS filters, and recent DNS changes. I might use tools like nslookup or dig from different networks to compare results.

### 18. DNS Security Concerns [GOOD TO KNOW]

We will cover security more deeply in Chapter 10, but DNS has a few important security concepts.

#### DNS spoofing

An attacker gives a fake DNS answer, causing users to connect to a malicious IP address.
Example:
example.com -> attacker-ip

#### Cache poisoning

A resolver is tricked into caching a fake DNS answer.
Then many users receive the fake answer until the cache expires.

#### DNSSEC

DNSSEC helps verify that DNS responses are authentic.
For interviews, you usually only need the high-level idea:
DNSSEC adds cryptographic signatures to help prevent forged DNS data.

#### Why HTTPS still matters

Even if DNS is correct, attackers could still intercept traffic after DNS resolution. HTTPS helps protect the connection itself.

### 19. Complete DNS Lookup Example

Let’s combine everything.
You type:
https://www.example.com

#### DNS part

Browser checks cache.
OS checks cache.
Resolver checks cache.
Resolver asks root server.
Root server points to .com TLD servers.
Resolver asks .com TLD server.
TLD server points to authoritative servers for example.com.
Resolver asks authoritative server.
Authoritative server returns:www.example.com CNAME example.com
example.com A 93.184.216.34
Resolver returns: ```text
93.184.216.34
11. Browser connects to that IP address over TCP/TLS/HTTP.

### Important interview detail

If the DNS lookup returns a CNAME, the resolver must continue resolving the CNAME target until it gets an A or AAAA record.

Example:

```text
www.example.com CNAME example.com
example.com     A       93.184.216.34
Final IP:
93.184.216.34

### Chapter 8 Review


#### Key Takeaways

DNS translates domain names into IP addresses.
DNS does not serve website content.
Domain names are hierarchical and read from right to left.
DNS lookup involves root servers, TLD servers, and authoritative servers.
A DNS resolver performs the lookup work for the client.
Recursive resolvers query other servers; authoritative servers store official records.
A records map names to IPv4 addresses.
AAAA records map names to IPv6 addresses.
CNAME records map names to other names.
MX records route email.
TXT records store text, often for verification and email security.
DNS caching reduces load but can delay changes.
TTL controls how long DNS answers may be cached.
DNS usually uses UDP port 53, but can use TCP port 53.

#### Common Mistakes

Thinking DNS returns the website HTML.
Thinking DNS resolves the full URL path.
Thinking DNS changes happen instantly everywhere.
Confusing A records and CNAME records.
Thinking CNAME points to an IP address.
Thinking MX records should point directly to an IP address.
Thinking DNS always uses TCP.
Forgetting that resolvers, browsers, and operating systems cache DNS answers.
Thinking DNS failure means the server is down. It may simply mean name resolution failed.

#### Interview Questions

1. What is DNS?
Strong answer:
DNS is the Domain Name System. It translates human-readable domain names like example.com into IP addresses like 93.184.216.34, allowing clients to locate and connect to servers.
2. What happens during a DNS lookup?
Strong answer:
The client first checks local caches. If the answer is not cached, it asks a recursive DNS resolver. The resolver checks its cache, and if needed queries root servers, then TLD servers, then authoritative name servers. Finally, it returns the IP address to the client.
3. What is the difference between a recursive resolver and an authoritative server?
Strong answer:
A recursive resolver performs the lookup process for the client, querying multiple DNS servers if needed. An authoritative server stores the actual DNS records for a domain and provides the official answers for that domain.
4. What is the difference between an A record and an AAAA record?
Strong answer:
An A record maps a domain name to an IPv4 address. An AAAA record maps a domain name to an IPv6 address.
5. What is a CNAME record?
Strong answer:
A CNAME record maps one domain name to another domain name. It creates an alias. The DNS resolver then continues resolving the target name until it gets an IP address.
6. What is an MX record?
Strong answer:
An MX record specifies the mail server responsible for receiving email for a domain. It is used in email routing.
7. What is a TXT record?
Strong answer:
A TXT record stores arbitrary text associated with a domain. It is commonly used for domain verification and email security configurations such as SPF, DKIM, and DMARC.
8. Why do DNS changes take time to propagate?
Strong answer:
DNS responses are cached by browsers, operating systems, resolvers, and ISPs. Each record has a TTL. Until cached records expire, some users may continue using the old answer.
9. Does DNS use TCP or UDP?
Strong answer:
DNS usually uses UDP port 53 for small queries because it is faster and has lower overhead. TCP port 53 is used for larger responses, zone transfers, and some DNS security features.
10. If DNS fails, can the website still be working?
Strong answer:
Yes. DNS failure means the domain name cannot be resolved to an IP address. The actual web server may still be running correctly. If clients connect directly using the correct IP address, the service might still work.
11. What part of https://api.example.com/users/123 does DNS resolve?
Strong answer:
DNS resolves only the hostname api.example.com. The protocol, path, and other URL parts are handled later by the browser and HTTP.
12. Can DNS be used for load balancing?
Strong answer:
Yes. DNS can return multiple IP addresses for one domain. However, DNS-based load balancing has limitations because of caching and limited health awareness, so production systems often combine DNS with dedicated load balancers or global traffic management.

#### Quick Revision

DNS = domain name -> IP address

Lookup path:
Browser cache
OS cache
Resolver cache
Root server
TLD server
Authoritative server

Hierarchy:
Root -> TLD -> Authoritative

Important records:
A      -> IPv4
AAAA   -> IPv6
CNAME  -> alias to another domain
MX     -> mail server
TXT    -> text, verification, SPF/DKIM

Important concepts:
TTL controls caching
Resolver does the lookup work
Authoritative server holds official records
DNS usually uses UDP port 53
DNS does not resolve URL paths

#### 10 Memory Points

DNS converts names into IP addresses.
DNS does not return website content.
Domain hierarchy reads right to left.
Root servers point to TLD servers.
TLD servers point to authoritative servers.
Recursive resolver does the lookup work for the client.
A record = IPv4 address.
AAAA record = IPv6 address.
CNAME = alias to another domain.
TTL controls DNS caching.
Are you ready for Chapter 9 — HTTP and HTTPS?
Here is Chapter 9 of Computer Networks for Interviews — From Zero to Interview Ready.

