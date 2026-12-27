---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH06-L04
title: "Internet Fundamentals: The Internet, the Web, and How Pages Travel"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH06
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 40
order: 4
tags: "internet,world-wide-web,http,https,url,domains,dns,browser,web-server,tcp,udp,status-codes,tls,cookies,html,css,javascript"
original_slug: "internet-fundamentals-web-http-https-url"
---

**Summary.** Part 22 built the roads: networks, packets, IP addresses, DNS, and ports. This part climbs one layer higher to the services that run on those roads. You will learn the exact difference between the Internet and the World Wide Web, how websites, browsers, and servers work together, what a URL really contains, how HTTP conversations unfold, what HTTPS secures, and how TCP and UDP deliver everything underneath.
**Prerequisites.** label: Part 22 — networking fundamentals (packets, IP addresses, ports, DNS, clients and servers); subjectSlug: computer-science-foundations; tutorialSlug: computer-networking-fundamentals

**Learning objectives.** By the end of this lesson you should be able to:
- Internet vs World Wide Web — the vital distinction
- Websites, web pages, browsers, and web servers
- HTML, CSS, and JavaScript: the three roles of a page
- Domains and their structure
- URL anatomy, piece by piece
- HTTP: methods, headers, and status codes
- HTTPS, TLS, and certificates
- TCP vs UDP: reliability versus speed
- A complete page load through all layers

---

# Internet Fundamentals: The Internet, the Web, and How Pages Travel

## 23.1 The Internet Is Not the Web

This is the most common confusion in computing, so we settle it first and settle it completely.

- **The Internet** — The physical and logical infrastructure: the worldwide network of networks — cables, routers, protocols, and addresses — that connects billions of machines. It grew out of the research network ARPANET (1969, Part 2) and speaks the TCP/IP protocol family.
- **The World Wide Web (the Web)** — One particular service that runs on top of the Internet: a system of interlinked documents (web pages) accessed with browsers using the HTTP protocol. It was invented in 1989–1991 by Tim Berners-Lee.

> analogy: Real-World Analogy The Internet is the road system. The Web is the trucking company that delivers one kind of cargo on those roads. Other cargo runs on the same roads too: email, voice calls, video streams, online games, and file transfers all use the Internet without being part of the Web.

*Internet vs Web*
| Aspect | Internet | World Wide Web |
|---|---|---|
| What it is | The global network infrastructure | A service running on that infrastructure |
| Born | Late 1960s onward | 1989–1991 |
| Core protocol | IP (with TCP/UDP on top) | HTTP/HTTPS |
| Accessed with | Any networked software | Browsers |
| Contains | The Web, email, streaming, games, more | Web pages and websites only |

From here on, when we say "the Web" we mean the page-based service; when we say "the Internet" we mean the underlying global network.

## 23.2 The Building Blocks of the Web

### Web Pages

**Web page:** A document, written primarily in HTML, that a browser can request, receive, and display. Pages contain text, images, and — crucially — links to other pages.

Two terms inside that definition need unpacking:

- **HTML (HyperText Markup Language)** — The language that describes a page's structure: headings, paragraphs, images, buttons, and links. It is not programming (no logic); it is markup — labels that tell the browser what each piece of content is.
- **Hyperlink (link)** — A reference embedded in a page that points to another resource — another page, an image, or any addressable item. Clicking one triggers a new request. Links are what make the Web a *web*.

Modern pages combine three technologies, each with a distinct job:

*The three roles of a web page*
| Technology | Role | Analogy |
|---|---|---|
| HTML | Structure and content | The skeleton and organs |
| CSS (Cascading Style Sheets) | Appearance: colors, layout, fonts | The skin and clothing |
| JavaScript | Behavior: interactivity and logic in the browser | The muscles |

### Websites

**Website:** A collection of related web pages, usually under a single domain name, managed as one unit. A news site, a shop, a university portal — each is one website made of thousands of pages.

### Browsers

**Browser:** A client application that requests web pages from servers, receives the HTML/CSS/JavaScript, and **renders** (draws) them on your screen.

The browser is one of the most sophisticated programs on your computer: it speaks HTTP, manages connections, caches resources, runs JavaScript code, and paints pixels dozens of times per second. Famous examples include Chrome, Firefox, Safari, and Edge.

### Web Servers

**Web server:** Software that listens for HTTP requests (typically on port 80 or 443, Part 22) and responds with the requested resources. The term also refers to the machine running that software.

When a request arrives, the web server decides what to return: a stored file for simple pages, or a freshly generated response built by application code — perhaps after querying a database (the world of Part 24).

## 23.3 Domains: Names People Can Remember

**Domain name:** A human-readable name registered to identify resources on the Internet, such as `example.com`. Domains exist because humans remember names far better than IP addresses.

Domains are structured right to left, from general to specific:

```text
www  .  example  .  com
 │       │           │
 │       │           └── TLD (top-level domain): the category
 │       └────────────── registered name: the identity
 └────────────────────── subdomain: a subdivision of the site
```

- **TLD (Top-Level Domain)** — The last segment of a domain. Generic TLDs include `.com` (commercial), `.org` (organizations), `.edu` (education), and `.net`. Country-code TLDs include `.uk`, `.jp`, and `.de`.
- **Registered name** — The unique name an owner registers, like `example`. Worldwide, no two organizations can hold the same name under the same TLD.
- **Subdomain** — A prefix the owner creates freely, like `www`, `mail`, or `shop`. Subdomains can point to entirely different servers.

Domains are rented through companies called **registrars**, typically by the year. Because names are unique worldwide, a central registry must track who owns what — and every resolver on Earth relies on the DNS hierarchy (Part 22) to turn those names into IP addresses.

## 23.4 URL Anatomy: The Complete Address

A domain names a site. A **URL** pinpoints one exact resource on it.

**URL (Uniform Resource Locator):** The complete address of a resource on the Web, specifying the protocol to use, the host to contact, and the exact location of the resource on that host.

Let us dissect a full example:

```text
https://shop.example.com:443/products/list?category=books&page=2#reviews
└─┬──┘   └────────┬────────┘└┬┘└────┬─────┘ └────────┬────────┘ └─┬──┘
scheme         host         port   path          query string    fragment
```

- **Scheme** — The protocol to use — `http` or `https` for web pages. It tells the browser how to speak to the server.
- **Host** — The domain (or IP) of the server to contact. DNS turns it into an IP address.
- **Port** — The service number on that host. Usually omitted because defaults apply: `http` implies port 80, `https` implies port 443.
- **Path** — The location of the resource on the server — like a file path (Part 21), but interpreted by the web server, not necessarily a real file.
- **Query string** — Optional parameters after a `?`, as `name=value` pairs joined by `&`. Used to pass data in the request: filters, search terms, page numbers.
- **Fragment** — The piece after `#`, pointing to a section within the page. Important detail: the fragment is used only by the browser — it is never sent to the server.

> tip: Tip: Query strings are visible in the address bar, stored in browser history, and recorded in server logs. Never put secrets — passwords, tokens — in a query string. How data should travel is partly what POST (below) is for.

## 23.5 HTTP: The Conversation of the Web

**HTTP (HyperText Transfer Protocol):** The application-layer protocol of the Web: the rules for how browsers request resources and how servers respond. It works strictly as request → response.

### The Request

An HTTP request contains three main ingredients:

- A method — what kind of action is requested.
- A target — the URL of the resource.
- Headers — extra information: the browser type, accepted formats, authentication tokens, cookies.

The most important methods:

*Core HTTP methods*
| Method | Purpose | Everyday trigger |
|---|---|---|
| GET | Fetch a resource without changing it | Opening a page, loading an image |
| POST | Send new data to the server to process | Submitting a signup form, posting a comment |
| PUT / PATCH | Update an existing resource | Editing your profile |
| DELETE | Remove a resource | Deleting a post |

### The Response and Status Codes

Every HTTP response starts with a three-digit **status code** summarizing the outcome, followed by headers and usually the content itself. The codes group by first digit:

*HTTP status code groups and famous members*
| Group | Meaning | Famous codes |
|---|---|---|
| 2xx | Success | **200** OK — the normal "here it is" |
| 3xx | Redirection — go somewhere else | **301** moved permanently, **302** moved temporarily |
| 4xx | Client error — the request is wrong | **404** not found, **403** forbidden, **401** not authenticated |
| 5xx | Server error — the request was fine, the server failed | **500** internal error, **503** service unavailable |

> tip: A debugging superpower: When anything on the web misbehaves, check the status code first (browsers expose this in their developer tools). A 4xx means your request is the problem; a 5xx means their server is. That split alone resolves endless confusion.

### HTTP Is Stateless — and Cookies Compensate

One crucial property: HTTP is **stateless**. Each request is a stranger — the server does not automatically remember anything about previous requests, even from the same browser a moment ago.

Yet websites remember you: logins persist, shopping carts survive. The classic mechanism is the **cookie**:

**Cookie:** A small piece of data a server asks your browser to store. The browser sends it back automatically with every later request to the same site, letting the server recognize you across requests.

Cookies power login sessions and preferences — and also tracking across the web, which is why browsers now manage them with increasing care. Sessions, tokens, and their security implications return in Part 25.

## 23.6 HTTPS: The Web, Encrypted

Plain HTTP travels in readable form. Every router between you and the server could see your passwords, messages, and bank details. That is unacceptable, so the modern Web runs on **HTTPS**.

**HTTPS (HTTP Secure):** HTTP wrapped in an encrypted tunnel provided by a protocol called **TLS (Transport Layer Security)**. It protects three things: **confidentiality** (outsiders cannot read the traffic), **integrity** (the traffic cannot be tampered with undetected), and **authentication** (you are really talking to the intended server).

How does your browser know it is really talking to the right server? Through **certificates**:

**Certificate:** A digital identity document a website obtains from a trusted certification authority, binding its domain name to an encryption key. During the TLS handshake, your browser checks the certificate — if it is valid and matches the domain, the secure connection proceeds.

The padlock icon in your address bar reports this check.

> warning: What the padlock does NOT mean: The padlock guarantees the connection is encrypted and the domain is who it claims to be. It says nothing about whether the site itself is honest. A beautifully encrypted phishing site still shows a padlock. Encryption protects the journey; it cannot vouch for the destination. (This becomes central in Part 25.)

## 23.7 TCP and UDP: The Delivery Engines Beneath

Everything above rides on the transport layer (Part 22's stack), where two protocols dominate.

- **TCP (Transmission Control Protocol)** — The reliable delivery protocol. Before any data flows, TCP establishes a connection with a three-way handshake ("ready?" — "ready!" — "starting"). During transfer it numbers every segment, acknowledges receipt, and retransmits anything lost, delivering data complete and in order.
- **UDP (User Datagram Protocol)** — The fast, no-frills protocol. No connection, no acknowledgments, no retransmission. Packets are sent and hoped for; some may arrive late, out of order, or not at all.

> analogy: Real-World Analogy TCP is registered mail: the sender confirms delivery, missing items are resent, and pages arrive in order. UDP is throwing postcards: fast and cheap, but if one blows away, it is simply gone.

*TCP vs UDP*
| Aspect | TCP | UDP |
|---|---|---|
| Connection | Established first (handshake) | None — just send |
| Reliability | Guaranteed, ordered delivery | Best effort only |
| Speed | Slower (overhead) | Faster (minimal overhead) |
| Typical uses | Web pages, email, file transfers | Live video, voice calls, online games |

Why does the Web choose TCP? Because a web page with a missing chunk of HTML or a dropped order is broken — pages demand completeness. A live video call has the opposite priority: a late frame is useless, so UDP's speed wins over guaranteed delivery. The right protocol depends on what failure would cost.

## 23.8 One Page Load, Every Layer

Let us watch a single page load travel through the whole stack — the layering of Part 22 and the Web of this part, together.

```text
Your click: "open the page"
   ↓
[ Browser ]        builds the request
   ↓
[ HTTP/HTTPS ]     formats: method, URL, headers (+ TLS encryption)
   ↓
[ TCP ]            connects to the server's port 443,
                   splits data into reliable segments
   ↓
[ IP ]             adds source and destination addresses;
                   packets are routed hop by hop (Part 22)
   ↓
[ Wi-Fi / Ethernet ]  carries bits as radio waves or voltages
   ↓
────── the Internet ──────
   ↓
[ Web server ]     receives, reassembles, decrypts, handles
                   the request, and sends the response
   ↓
The same layers, in reverse, back to your browser.
```

And the timeline of a typical page load:

### What the browser actually fetches

1. **1. The HTML arrives first** One GET request returns the page's HTML. The browser parses it immediately and discovers the page references many other resources: CSS files, JavaScript files, images, fonts.
1. **2. A storm of follow-up requests** The browser issues additional requests — often several at once — for each referenced resource, reusing the open connection where possible.
1. **3. Rendering begins mid-flight** The browser paints content as soon as it can, rather than waiting for everything — which is why pages appear gradually.
1. **4. Caching shortens the next visit** Resources are stored locally so later visits skip many requests entirely. This is the second page visit feeling instant.

One click of "open" may quietly produce thirty or more HTTP requests. Understanding this explains slow pages, the value of caching, and why performance engineering is a real profession.

## Where This Knowledge Is Used Later

- Frontend development — HTML, CSS, and JavaScript become the full craft, starting from the roles defined here.
- APIs (Part 28) — APIs are HTTP conversations in machine-to-machine form: the same methods, status codes, and headers.
- Backend engineering — building web servers, handling requests, and returning correct status codes is the core of the job.
- Security (Part 25) — HTTPS, certificates, sessions, and cookies all get their deep treatment there.
- Dedicated Networking course — TCP congestion control, routing, and protocol internals, far beyond this overview.
- System design (Part 32) — CDNs, load balancers, and caching layers exist to speed up exactly the page-load sequence above.

## Common Beginner Mistakes

1. Mistake: Saying "the Internet" when meaning "the Web," or vice versa. **Why it happens:** Everyday speech blurs them. **Better approach:** Infrastructure vs service: roads vs one trucking company. Email and video calls use the Internet without touching the Web.
1. Mistake: Confusing the browser with a search engine. **Why it happens:** The browser's address bar often searches by default. **Better approach:** The browser (Chrome, Firefox…) requests and renders pages. A search engine (Google, Bing…) is a website that indexes other pages. You use one to visit the other.
1. Mistake: Trusting a site because it has a padlock. **Why it happens:** The padlock looks like a seal of approval. **Better approach:** The padlock means encrypted connection and correct domain identity — nothing more. Scammers buy certificates too. Judge the site itself: the domain spelling, the sender, the request being made.
1. Mistake: Sending sensitive data through query strings. **Why it happens:** `?password=...` is technically easy. **Better approach:** Query strings are logged everywhere — browser history, server logs, analytics. Secrets belong in request bodies and headers over HTTPS, handled with proper authentication (Part 25).
1. Mistake: Assuming UDP is "worse" than TCP. **Why it happens:** "Reliable" sounds strictly better. **Better approach:** They optimize different goals. In a live call, a perfect-but-late stream is worse than a mostly-complete immediate one. Engineers choose by cost of loss, not by prestige.

## Check Your Understanding

### Practical Questions

1. State the difference between the Internet and the Web in one sentence.
1. What are the three technologies of a web page and each one's role?
1. In the domain mail.university.edu , identify the TLD, the registered name, and the subdomains.
1. What is the default port for HTTPS, and why is it usually not written in URLs?
1. What does it mean that HTTP is stateless, and what mechanism compensates?
1. Name the three protections HTTPS provides.
1. Why does the Web use TCP while voice calls often use UDP?

### Exercises (answers below)

1. Dissect this URL completely: https://store.example.org/items/search?query=laptop&sort=price#results
1. Match each situation to its HTTP status code group: (a) the page you requested does not exist, (b) the server crashed while handling your request, (c) your request succeeded, (d) the page moved permanently.
1. Match each application to TCP or UDP and justify: (a) downloading a software installer, (b) a live soccer stream, (c) submitting a bank transfer form, (d) a fast-paced online shooter game.
1. A website "remembers" you after you close the browser. Name the mechanism and explain the round trip that makes it work.

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>
                        Scheme: <code>https</code>. Host:
                        <code>store.example.org</code>. Port: implied
                        443. Path: <code>/items/search</code>. Query:
                        <code>query=laptop</code> and
                        <code>sort=price</code>. Fragment:
                        <code>results</code> (browser-only).
                    </li>
                    <li>
                        (a) 4xx — typically 404. (b) 5xx — typically
                        500. (c) 2xx — typically 200. (d) 3xx —
                        typically 301.
                    </li>
                    <li>
                        (a) TCP — a corrupted installer is useless;
                        completeness is mandatory. (b) UDP — freshness
                        beats perfection in live video. (c) TCP — a lost
                        or reordered transfer is unacceptable. (d) UDP —
                        split-second freshness matters more than every
                        packet arriving.
                    </li>
                    <li>
                        Cookies. The server sent a cookie when you logged
                        in; your browser stored it and now returns it
                        automatically with each request, letting the
                        server recognize you despite HTTP's stateless
                        nature.
                    </li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Open the developer tools of your browser (usually with F12 or a right-click "Inspect"), switch to the Network panel, and reload this page. Count how many requests one "page load" produced. Check the status codes and spot the query strings.
1. Visit a site and click its padlock. View the certificate: who issued it, and which domain does it cover? Then find a deliberately outdated HTTP-only site and observe the browser's warning.
1. Take any URL from your history and label all six components from memory. Note which components are missing and why (no query? no fragment?).

## Summary

- The Internet is the global infrastructure; the Web is one service on it, alongside email, streaming, and more.
- Web pages are HTML documents enhanced by CSS and JavaScript, grouped into websites, requested by browsers from web servers.
- Domains name sites in a right-to-left hierarchy; DNS resolves them to IPs.
- A URL specifies scheme, host, port, path, query string, and fragment — each with a precise role.
- HTTP is a stateless request–response protocol with methods (GET, POST, PUT/PATCH, DELETE) and status codes grouped by first digit.
- Cookies give stateless HTTP a memory.
- HTTPS wraps HTTP in TLS, providing confidentiality, integrity, and authentication via certificates — the padlock verifies the connection, not the honesty of the site.
- TCP guarantees ordered, complete delivery for the Web; UDP trades reliability for speed in live media.
- Every page load is a multi-layer journey and usually dozens of requests, smoothed by caching.

## Learning Objectives (recorded)

- Internet vs World Wide Web — the vital distinction
- Websites, web pages, browsers, and web servers
- HTML, CSS, and JavaScript: the three roles of a page
- Domains and their structure
- URL anatomy, piece by piece
- HTTP: methods, headers, and status codes
- HTTPS, TLS, and certificates
- TCP vs UDP: reliability versus speed
- A complete page load through all layers

## Key Takeaways (recorded)

- Roads and trucks: the Internet carries many services; the Web is one of them.
- URLs are precise addresses — six components, each meaningful.
- Status codes are the Web's universal diagnostic language: 4xx is your fault, 5xx is theirs.
- Encryption protects the journey; judgment must still evaluate the destination.
- TCP for completeness, UDP for immediacy — choose by what failure costs.

## Self-Assessment (recorded)

- Explain Internet vs Web using the roads analogy?
- Describe the roles of HTML, CSS, and JavaScript?
- Dissect any URL into all six components?
- Name the core HTTP methods and explain when each is used?
- Interpret any status code by its first digit?
- Explain what HTTPS guarantees and what it does not?
- Compare TCP and UDP and justify a choice for a given application?
- Trace a page load through browser, HTTP, TCP, IP, and the physical link?

