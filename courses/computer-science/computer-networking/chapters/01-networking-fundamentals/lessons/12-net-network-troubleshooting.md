---
lesson_id: COMPUTER-NETWORKING-CH01-L12
title: "Network Troubleshooting"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 12
tags: "networking,network,troubleshooting"
original_slug: "net-network-troubleshooting"
---

**Summary.** Chapter 14: Network Troubleshooting
**Prerequisites.** None recorded.

---

In production, things break. Not in the clean, predictable way they break in textbooks. They break at 2 AM, under load, across three cloud regions, with a vague alert that says "API latency spike."
Your manager pings you: "The website is down for some users. Fix it."
Now what?
This chapter teaches you the commands, the reasoning framework, and the mental models to go from "something is broken" to "here's the root cause" in minutes. These are the exact skills interviewers probe when they ask scenario-based troubleshooting questions.

### 1. The Troubleshooting Mindset [MUST KNOW]

Before you type a single command, you need a strategy. The biggest mistake beginners make is jumping straight into random commands without a plan.

#### The Golden Rule: Start at the Bottom, Work Your Way Up

Remember the OSI model from Chapter 3? Troubleshooting follows the same layers, bottom to top.
Layer 1: Is the cable plugged in? Is the Wi-Fi connected?
Layer 2: Does the device have a local connection? (ARP, MAC)
Layer 3: Can we reach the gateway? Can we reach an IP? (ping, route)
Layer 4: Is the port open? Is the service listening? (TCP/UDP)
Layer 7: Is the application responding correctly? (HTTP, DNS)
If Layer 1 is broken, there's no point debugging DNS. Fix the foundation first.

#### The Diagnostic Flowchart

1. Can I reach the local network?
   → ipconfig / ifconfig / ip
   → ping the default gateway

2. Can I reach the internet?
   → ping 8.8.8.8 (bypasses DNS)

3. Can I resolve names?
   → nslookup / dig

4. Can I reach the target server?
   → ping target IP
   → traceroute target IP

5. Is the specific port open?
   → telnet / curl / nc

6. Is the application responding correctly?
   → curl -v https://example.com
   → Check status codes, headers, response body
Each step eliminates a layer. By the time you reach step 6, you know the problem is in the application, not the network.

### 2. ping — Is It Alive? [MUST KNOW]


#### The 8-Point Breakdown

What is it? A command that sends ICMP Echo Request packets to a target host and waits for ICMP Echo Reply packets.
Why do we need it? It's the fastest way to answer: "Can my machine reach that IP address at all?"
How does it work?
ping 8.8.8.8
Output:
PING 8.8.8.8 (8.8.8.8): 56 data bytes
64 bytes from 8.8.8.8: icmp_seq=0 ttl=117 time=14.2 ms
64 bytes from 8.8.8.8: icmp_seq=1 ttl=117 time=13.8 ms
64 bytes from 8.8.8.8: icmp_seq=2 ttl=117 time=14.5 ms
Where is it used? First step in almost every troubleshooting session. Check local connectivity, check internet connectivity, check server reachability.
What to look for:
Important caveat: Many firewalls block ICMP. A failed ping does not always mean the server is down. It might just mean ICMP is filtered. Always verify with a Layer 4 or Layer 7 check before concluding a host is unreachable.
Beginner mistakes: Pinging a domain name when you should ping an IP. Correction: If you ping example.com and it fails, you don't know if the problem is DNS or the server. Ping the IP directly first to isolate the issue.
Interviewer ask: "A user says the website is down. You ping the server and get no response. What do you conclude?"
Strong Answer: "Not much yet. The server might be down, but it's equally possible that a firewall is blocking ICMP. I would next try to connect on the specific port using curl or telnet to see if the application layer is responding. If the server responds on port 443 but not to ICMP, the server is up and the firewall is just blocking ping."

#### Useful ping Variations

# Ping a specific IP (bypasses DNS)
ping 8.8.8.8

# Ping a domain name (tests DNS + connectivity)
ping example.com

# Send exactly 5 packets (Linux)
ping -c 5 example.com

# Send exactly 5 packets (Windows)
ping -n 5 example.com

# Set packet size (test MTU issues)
ping -s 1472 example.com

### 3. traceroute / tracert — Where Does It Break? [MUST KNOW]


#### The 8-Point Breakdown

What is it? A command that maps every router (hop) between your machine and the destination, showing the latency at each hop.
Why do we need it? ping tells you if you can reach a destination. traceroute tells you where the path breaks if it can't, or where the latency spikes if it's slow.
How does it work?
As we covered in Chapter 13, traceroute exploits TTL. It sends packets with TTL=1, then TTL=2, then TTL=3, and so on. Each router along the path decrements the TTL. When TTL hits zero, the router drops the packet and sends back an ICMP "Time Exceeded" message. Traceroute reads the source IP of each ICMP response to build the hop list.
Command syntax:
# Linux / macOS
traceroute example.com

# Windows
tracert example.com
Reading the output:
traceroute example.com
 1  192.168.1.1      1.2 ms  1.1 ms  1.3 ms    ← Your router
 2  10.0.0.1         5.4 ms  5.2 ms  5.5 ms    ← ISP gateway
 3  72.14.194.1     12.1 ms 11.8 ms 12.3 ms    ← ISP backbone
 4  142.250.65.36   18.2 ms 17.9 ms 18.1 ms    ← Google infra
 5  93.184.216.34   28.7 ms 28.3 ms 28.5 ms    ← Destination
Each line shows:
Hop number
IP address (or hostname if reverse DNS resolves)
Three round-trip time measurements
What to look for:
Beginner mistakes: Panicking when you see * * *. Correction: Many backbone routers are configured to not respond to traceroute probes. An asterisk at an intermediate hop doesn't mean the path is broken. Look at whether subsequent hops still respond.
Interviewer ask: "Users report the API is slow. You run traceroute and see latency jump from 15ms to 200ms at hop 4. What does that tell you?"
Strong Answer: "The bottleneck is at or near hop 4. That's likely a router or link within the ISP's backbone or at a peering point. The problem is not in our application or our local network. It's upstream. We should contact the ISP or consider using a CDN or alternate routing path to work around that bottleneck."

### 4. nslookup and dig — Can We Resolve Names? [MUST KNOW]


#### The Problem They Solve

You can reach 8.8.8.8 but you can't reach example.com. That points to a DNS problem. These tools let you query DNS directly.

#### nslookup — The Quick Check

nslookup example.com
Output:
Server:   8.8.8.8
Address:  8.8.8.8#53

Non-authoritative answer:
Name:     example.com
Address:  93.184.216.34
What this tells you:
Which DNS server was used (8.8.8.8)
The resolved IP address (93.184.216.34)
Whether the answer came from cache or an authoritative source

#### dig — The Detailed Check

dig gives you far more detail. It's the preferred tool for serious DNS debugging.
dig example.com
Output (simplified):
;; QUESTION SECTION:
;example.com.                   IN      A

;; ANSWER SECTION:
example.com.            300     IN      A       93.184.216.34

;; Query time: 12 msec
;; SERVER: 8.8.8.8#53(8.8.8.8)
;; WHEN: Thu Jan 15 10:30:00 UTC 2026
What to look for:

#### Useful dig Variations

# Query a specific record type
dig example.com MX       # Mail records
dig example.com TXT      # TXT records (SPF, DKIM, verification)
dig example.com AAAA     # IPv6 records
dig example.com NS       # Authoritative name servers
dig example.com CNAME    # Alias records

# Query a specific DNS server (bypass local resolver)
dig @8.8.8.8 example.com
dig @1.1.1.1 example.com

# Trace the full DNS resolution path
dig +trace example.com

# Short output (just the IP)
dig +short example.com

#### Interview focus

Interview question: "Some users can access the website but others can't. How do you use dig to investigate?"
Strong Answer: "I'd run dig against multiple resolvers to see if the answer differs. For example, dig @8.8.8.8 example.com and dig @1.1.1.1 example.com. If one resolver returns the correct IP and another returns a stale or wrong IP, it's a DNS caching or propagation issue. I'd also check the TTL value — if it's very high, stale records will persist longer. If the authoritative servers return different IPs, there may be a misconfigured DNS record or a partial migration."

### 5. ipconfig / ifconfig / ip — What's My Local Config? [MUST KNOW]


#### The Problem They Solve

Before you can debug the internet, you need to know your own machine's network configuration. Do you even have an IP? Is the gateway correct? Is the subnet mask right?

#### Commands by OS


#### What to Look For

# Linux example
ip addr show
 2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
    inet 192.168.1.50/24 brd 192.168.1.255 scope global eth0
Key fields:
ip route show
 default via 192.168.1.1 dev eth0
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.50
Key fields:

#### What to Check First

Do you have an IP address? If the interface shows no inet address, DHCP failed. You might see 169.254.x.x (APIPA), which means DHCP couldn't assign an IP.
Is the default gateway correct? If the gateway IP is wrong, you can reach the local network but not the internet.
Is the interface UP? If it says DOWN, the cable is unplugged or the interface is disabled.

#### Interview focus

Interview question: "A server can reach other machines on the same subnet but can't reach the internet. What do you check first?"
Strong Answer: "I'd check the default gateway with ip route show. If the default route is missing or pointing to the wrong IP, the server can communicate locally (same subnet) but has no path to external networks. I'd also verify the gateway itself is reachable with ping."

### 6. netstat and ss — What's Listening? What's Connected? [MUST KNOW]


#### The Problem They Solve

Your application says it can't connect to a service. But is the service actually running and listening on the right port? These tools show you every active network connection and every port that's waiting for connections.

#### Commands

# Linux (modern, preferred)
ss -tuln

# Linux (legacy)
netstat -tuln

# Windows
netstat -an

#### Reading the Output

ss -tuln
 Netid  State   Recv-Q  Send-Q  Local Address:Port  Peer Address:Port
tcp    LISTEN  0       128     0.0.0.0:22          0.0.0.0:*
tcp    LISTEN  0       128     0.0.0.0:80          0.0.0.0:*
tcp    LISTEN  0       128     0.0.0.0:443         0.0.0.0:*
tcp    LISTEN  0       128     127.0.0.1:5432      0.0.0.0:*
tcp    ESTAB   0       0       192.168.1.50:44218  93.184.216.34:443
Key fields:

#### What to Look For


#### Interview focus

Interview question: "Your web server returns 'Connection refused' when you try to connect from another machine. But the service is running. What do you check?"
Strong Answer: "I'd run ss -tuln on the server and check what address the service is bound to. If it's listening on 127.0.0.1:8080, it only accepts connections from localhost. To accept connections from other machines, it needs to bind to 0.0.0.0:8080 or the specific server IP. I'd also check the firewall to make sure the port isn't blocked."

### 7. curl — The Swiss Army Knife [MUST KNOW]


#### The Problem It Solves

You need to test an HTTP endpoint, inspect headers, check TLS certificates, measure timing, or debug an API. curl does all of it from the command line.

#### Basic Usage

# Simple GET request
curl https://example.com

# See response headers
curl -I https://example.com

# Verbose output (see the full handshake and headers)
curl -v https://example.com

# Follow redirects
curl -L http://example.com

# Send a POST request with JSON
curl -X POST https://api.example.com/orders \
  -H "Content-Type: application/json" \
  -d '{"productId": 42, "quantity": 1}'

# Send with authentication
curl -H "Authorization: Bearer token123" https://api.example.com/profile

#### The -v Flag Is Your Best Friend

curl -v https://example.com
This shows you everything:
* Trying 93.184.216.34:443...
* Connected to example.com (93.184.216.34) port 443
* TLSv1.3 (OUT), TLS handshake, Client hello
* TLSv1.3 (IN), TLS handshake, Server hello
* TLSv1.3 (IN), TLS handshake, Certificate
* Server certificate:
*  subject: CN=example.com
*  issuer: C=US, O=Let's Encrypt, CN=R3
*  expire date: 2026-04-15
* SSL connection using TLSv1.3
> GET / HTTP/1.1
> Host: example.com
> User-Agent: curl/7.88.0
>
< HTTP/1.1 200 OK
< Content-Type: text/html; charset=UTF-8
< Content-Length: 1256
This single command tells you:
Did DNS resolve? (The "Trying" line shows the IP)
Did TCP connect? ("Connected to...")
Did TLS handshake succeed? (Certificate details)
Is the certificate valid and for the right domain?
What HTTP status code came back?
What headers were sent and received?

#### Measuring Timing

curl -o /dev/null -s -w "DNS: %{time_namelookup}s\nConnect: %{time_connect}s\nTLS: %{time_appconnect}s\nTotal: %{time_total}s\n" https://example.com
Output:
DNS: 0.012s
Connect: 0.028s
TLS: 0.065s
Total: 0.089s
This tells you exactly where time is spent. If DNS takes 2 seconds, that's your problem. If TLS takes 1 second, there's a certificate or handshake issue.

#### Interview focus

Interview question: "How would you debug an HTTPS connection that's failing?"
Strong Answer: "I'd use curl -v to see the full handshake. It will show me whether DNS resolved, whether TCP connected, whether the TLS handshake completed, and whether the certificate is valid. If the certificate is expired or the domain doesn't match, curl will report that. If the connection times out before TLS, it's likely a firewall or routing issue."

### 8. telnet — Is the Port Open? [IMPORTANT]


#### The Problem It Solves

You know the IP is reachable (ping works), but you need to check if a specific port is open and accepting connections. Maybe the web server is down but the machine is up.

#### The Concept

Telnet was originally a remote terminal protocol (like SSH but insecure). But the telnet command is still used as a quick port checker.
# Try to connect to port 443
telnet example.com 443
If the port is open:
Trying 93.184.216.34...
Connected to example.com.
Escape character is '^]'.
If the port is closed or filtered:
Trying 93.184.216.34...
telnet: Unable to connect to remote host: Connection refused

#### Modern Alternative: nc (netcat)

Many engineers prefer nc because it's faster and more scriptable.
# Check if port 443 is open
nc -zv example.com 443

# Output if open
Connection to example.com 443 port [tcp/https] succeeded!

# Output if closed
nc: connect to example.com port 443 (tcp) failed: Connection refused

#### Interview focus

Interview question: "A service is running on the server but clients get 'Connection refused.' Ping works fine. What's happening?"
Strong Answer: "Ping confirms the host is up at Layer 3, but 'Connection refused' means the TCP SYN is reaching the server and the server is actively rejecting it. This usually means either the service isn't listening on that port, it's listening on localhost only instead of all interfaces, or a firewall rule is rejecting the connection. I'd check ss -tuln to verify the listening address and port."

### 9. The Complete Diagnostic Flowchart [MUST KNOW]

Here is the step-by-step process for diagnosing any network problem. Memorize this flow.
STEP 1: Check local configuration
   Command: ipconfig /all  (Windows)
            ip addr show   (Linux)
   Question: Do I have an IP? Is it valid? Is the interface UP?
   If no IP → DHCP problem. Check cable, Wi-Fi, DHCP server.

STEP 2: Check local gateway
   Command: ping 192.168.1.1  (your gateway IP)
   Question: Can I reach my router?
   If fails → Local network problem. Check switch, ARP, cable.

STEP 3: Check internet connectivity (bypass DNS)
   Command: ping 8.8.8.8
   Question: Can I reach an external IP?
   If fails → Routing or ISP problem. Check default gateway, ISP.

STEP 4: Check DNS resolution
   Command: nslookup example.com
            dig example.com
   Question: Does the domain resolve to the correct IP?
   If fails → DNS problem. Check resolver, TTL, DNS records.

STEP 5: Trace the path
   Command: traceroute example.com
   Question: Where does the path break or slow down?
   If breaks at hop N → Problem is at or after that router.

STEP 6: Check the specific port
   Command: nc -zv example.com 443
            telnet example.com 443
   Question: Is the service listening on the expected port?
   If refused → Service not running or bound to wrong interface.
   If timeout → Firewall blocking the port.

STEP 7: Check the application
   Command: curl -v https://example.com
   Question: What HTTP status code? What headers? What response?
   If 5xx → Server-side application error.
   If 4xx → Client request error.
   If timeout → Application is hanging or overloaded.

### 10. Troubleshooting Scenarios [MUST KNOW]

This is where interviews get real. Let's walk through common scenarios and apply the framework.

#### Scenario 1: "The website is down for some users but not others"

Step-by-step diagnosis:
Check DNS from multiple resolvers.
dig @8.8.8.8 example.com
dig @1.1.1.1 example.com
dig @208.67.222.222 example.com
If different resolvers return different IPs, it's a DNS propagation or caching issue. Some users are hitting a stale record.
Check the TTL.
dig example.com +noall +answer
If TTL is 86400 (24 hours), stale records will persist for a long time.
Check both IPs.
curl -v https://old-ip.example.com
curl -v https://new-ip.example.com
If the old IP returns errors and the new IP works, the migration is incomplete.
Root cause: DNS caching. Some resolvers still have the old IP. Wait for TTL to expire, or lower the TTL before future migrations.

#### Scenario 2: "The API returns 502 Bad Gateway intermittently"

Step-by-step diagnosis:
Check if the load balancer can reach backends.
# From the load balancer, check each backend
curl -v http://backend-1:8080/health
curl -v http://backend-2:8080/health
Check backend logs. Look for crashes, OOM kills, or restart events.
Check connection counts.
ss -s  # Summary of socket states
If you see a massive number of TIME-WAIT or CLOSE-WAIT connections, the backends may be running out of file descriptors or connection slots.
Check load balancer health checks. If the health check is flapping (alternating between healthy and unhealthy), the backend may be slow to respond under load.
Root cause: One or more backend servers are intermittently crashing or timing out. The load balancer routes traffic to a dead backend, gets no response, and returns 502. Fix: investigate backend crashes, adjust health check thresholds, add more backends.

#### Scenario 3: "A new deployment broke connectivity to the database"

Step-by-step diagnosis:
Check if the database port is listening.
ss -tuln | grep 5432
If nothing shows, the database isn't running or crashed during deployment.
Check the bind address. If it shows 127.0.0.1:5432, the database is only accepting local connections. The deployment may have changed the bind address from 0.0.0.0 to 127.0.0.1.
Check firewall rules.
iptables -L -n  # Linux
A new deployment might have reset firewall rules, blocking port 5432.
Check security groups (cloud). In AWS/GCP/Azure, check that the security group still allows inbound TCP 5432 from the application subnet.
Test the connection.
nc -zv db-server 5432
Root cause: The deployment changed the database bind address or reset firewall rules. Fix: update config to bind to the correct interface and restore firewall rules.

#### Scenario 4: "Users in Europe report slow API responses"

Step-by-step diagnosis:
Measure latency from different locations.
# From a European monitoring node
curl -o /dev/null -s -w "Total: %{time_total}s\n" https://api.example.com/health
Run traceroute from Europe.
traceroute api.example.com
Look for where latency jumps. If it jumps at a transatlantic hop, the physical distance is the bottleneck.
Check if a CDN or edge server is in play.
dig api.example.com
If the DNS returns a US IP directly, there's no CDN. European users are crossing the Atlantic for every request.
Check API response time vs network time. Use curl timing flags to separate DNS, connect, TLS, and server processing time. If server processing is fast but network time is high, it's a latency problem, not an application problem.
Root cause: No regional endpoint or CDN for European users. All traffic crosses the Atlantic. Fix: deploy a CDN, add a regional load balancer, or use anycast DNS.

#### Scenario 5: "SSH connection works but HTTPS doesn't on the same server"

Step-by-step diagnosis:
Verify SSH works (port 22).
nc -zv server.com 22
If this succeeds, the host is up and reachable.
Check HTTPS port (443).
nc -zv server.com 443
If this fails with "Connection refused," the web server isn't running or isn't listening on 443. If it times out, a firewall is blocking port 443.
Check what's listening.
ss -tuln | grep -E ':22|:443'
Check firewall rules. SSH (port 22) might be allowed but HTTPS (port 443) might be blocked.
Root cause: Firewall allows port 22 but blocks port 443, or the web server process isn't running. Fix: open port 443 in the firewall and verify the web server is running.

### 11. Quick Command Reference Card [MUST KNOW]


### Chapter 14 Review


#### Key Takeaways

Always troubleshoot bottom-up: Layer 1 → Layer 2 → Layer 3 → Layer 4 → Layer 7.
ping tests basic IP reachability using ICMP. A failed ping doesn't always mean the host is down (firewalls block ICMP).
traceroute maps every hop and reveals where latency spikes or where the path breaks.
dig and nslookup test DNS resolution. Use dig @resolver to test specific DNS servers.
ipconfig / ip addr show your local network configuration. Check IP, subnet, gateway, and interface status.
ss / netstat show which ports are listening and which connections are active. Critical for debugging "connection refused" errors.
curl -v is the most powerful single command for debugging HTTP/HTTPS. It shows DNS, TCP, TLS, and HTTP in one output.
telnet and nc test whether a specific port is open and accepting connections.
The most common production issues are DNS caching, firewall misconfiguration, services bound to localhost, and connection pool exhaustion.

#### Common Mistakes

Pinging a domain name first instead of the IP. Always isolate DNS from connectivity.
Assuming a failed ping means the server is down. Firewalls block ICMP.
Forgetting to check if a service is bound to 127.0.0.1 instead of 0.0.0.0.
Not checking the firewall when a port appears closed.
Running commands without knowing what output to look for. Always have a hypothesis.
Skipping the local configuration check. Half of all "network problems" are local misconfigurations.

#### Interview Questions

1. A user reports they can't access the website. Walk me through your troubleshooting steps.
Strong answer:
"I'd start bottom-up. First, check their local config with ipconfig to verify they have a valid IP. Then ping the default gateway to confirm local network connectivity. Then ping a public IP like 8.8.8.8 to check internet access, bypassing DNS. If that works, I'd test DNS with dig example.com to see if the domain resolves correctly. If DNS works, I'd use traceroute to find where the path breaks. Finally, I'd use curl -v to test the actual HTTPS connection and inspect the response. Each step eliminates a layer and narrows down the problem."
2. You ping a server and get no response. Is the server down?
Strong answer:
"Not necessarily. Many firewalls block ICMP Echo Requests. A failed ping only tells you that ICMP is not getting through. The server could be perfectly healthy and serving HTTP traffic. I'd verify by trying to connect on the application port using nc -zv server 443 or curl -v https://server. If that works, the server is up and ICMP is just blocked."
3. What's the difference between 'Connection refused' and 'Connection timed out'?
Strong answer:
"'Connection refused' means the TCP SYN packet reached the server, but the server actively rejected it. This usually means no service is listening on that port, or the service is bound to localhost only. 'Connection timed out' means the SYN packet never got a response at all. This usually means a firewall is silently dropping the packet, or the host is unreachable. The distinction tells you whether to check the service configuration or the firewall rules."
4. How would you debug a slow API?
Strong answer:
"I'd use curl with timing flags to break down where time is spent: DNS lookup, TCP connect, TLS handshake, and server processing. If DNS is slow, I'd check the resolver and TTL. If TCP connect is slow, I'd run traceroute to find network bottlenecks. If TLS is slow, there might be certificate chain issues. If server processing is slow, the problem is in the application or database, not the network. This separation tells me whether to optimize the network or the application."
5. After a deployment, the application can't connect to the database. What do you check?
Strong answer:
"First, I'd verify the database is actually running and listening with ss -tuln | grep 5432. If it's not listening, the deployment may have crashed it. If it's listening on 127.0.0.1, the deployment changed the bind address and it's only accepting local connections. I'd also check firewall rules and cloud security groups to make sure port 5432 is still allowed from the application subnet. Finally, I'd test connectivity with nc -zv db-host 5432 from the application server."

#### Quick Revision

Troubleshooting order:
1. Local config    → ipconfig / ip addr
2. Gateway         → ping gateway
3. Internet        → ping 8.8.8.8
4. DNS             → dig example.com
5. Path            → traceroute
6. Port            → nc -zv host port
7. Application     → curl -v

Key commands:
ping       → Is it reachable? (ICMP)
traceroute → Where does it break?
dig        → Does DNS resolve?
ip addr    → What's my local config?
ss -tuln   → What ports are listening?
curl -v    → Full HTTP/TLS debug
nc -zv     → Is a port open?

Key distinctions:
Connection refused  → Service not listening or wrong bind
Connection timed out → Firewall dropping packets
Ping fails          → May be ICMP blocked, not host down

#### 10 Memory Points

Always troubleshoot bottom-up: cable → IP → DNS → port → app.
A failed ping doesn't mean the server is down. Check the port.
ping 8.8.8.8 bypasses DNS. Use it to isolate DNS from connectivity.
dig @resolver lets you test specific DNS servers.
ss -tuln shows what's listening. Check for 127.0.0.1 vs 0.0.0.0.
curl -v is the single most useful debugging command for HTTP/HTTPS.
"Connection refused" = service problem. "Connection timed out" = firewall problem.
traceroute reveals where latency spikes or where the path breaks.
DNS TTL determines how long stale records persist after a change.
The most common production network issues are DNS caching, firewall rules, and localhost binding.
Are you ready for Chapter 15 — Networking in Real Applications?

