---
lesson_id: COMPUTER-NETWORKING-CH01-L17
title: "TCP and UDP"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 17
tags: "networking,tcp,and,udp"
original_slug: "net-tcp-and-udp"
---

**Summary.** Chapter 7: TCP and UDP
**Prerequisites.** None recorded.

---

Up to this point, we have looked at how data gets from one machine to another machine:
MAC addresses move frames locally.
IP addresses move packets across networks.
Routers choose the path.
But there are two big problems left:
A single machine runs many apps at once.
Your browser, Spotify, SSH session, and database may all be using the network simultaneously. How does the network know which app should receive which data?
The internet is not perfectly reliable.
Packets can be lost, arrive out of order, or arrive too fast for the receiver. Some applications need guaranteed delivery. Others care more about speed.
This is the job of the Transport Layer.
In this chapter, you will learn the two main transport protocols:
TCP — reliable, ordered, connection-oriented
UDP — fast, lightweight, best-effort
This is one of the most important chapters in the entire book. TCP and UDP come up constantly in software engineering, backend, full-stack, cloud, and system design interviews.

### 1. The Transport Layer and Ports [MUST KNOW]


#### 1. What is it?

The Transport Layer is Layer 4 of the OSI model. It is responsible for delivering data from a specific application on one machine to a specific application on another machine.
IP gets the data to the correct computer.
The Transport Layer gets the data to the correct application.

#### 2. Why do we need it?

An IP address identifies a machine, but a machine can run many network applications at once.
For example, your laptop may be running:
a web browser
an SSH session
a database client
a video call
a background sync process
If all of them use the same IP address, how does the operating system know which incoming packet belongs to which app?
It uses ports.

#### 3. How does it work?

The Transport Layer adds a header containing:
source port
destination port
protocol-specific fields, such as sequence numbers for TCP
The destination port tells the receiving operating system which application should receive the data.

#### 4. Where is it used?

Every networked application uses the Transport Layer.
Examples:

#### 5. Real-world example

Think of an IP address as the address of an apartment building.
The port is the apartment number.
The mail carrier gets the package to the building using the street address. But to deliver it to the correct person, they need the apartment number.
So:
IP address   -> building
Port number  -> apartment inside the building

#### 6. Technical look

A port is a 16-bit number, so ports range from:
0 to 65535
Common port categories:
When your browser connects to https://example.com, it usually connects to destination port 443.
Your own machine assigns your browser a random temporary source port, like 52431.
So the connection may look like:
Source IP:      192.168.1.20
Source Port:    52431
Destination IP: 93.184.216.34
Destination Port: 443
This combination uniquely identifies the connection.

#### 7. Beginner mistakes

Beginners often confuse IP addresses and ports.
Wrong thinking:
"The IP address sends data to the browser."
Better thinking:
The IP address sends data to the machine.
The port sends data to the application.
Another common mistake is thinking a port is a physical plug. A port is purely logical.

#### 8. Interview focus

Interview question:
Can two applications listen on the same port?
Strong answer:
Usually no, not on the same IP address and transport protocol. Two processes cannot normally bind to the same TCP port on the same IP. However, two applications can use the same port number if they use different protocols, such as TCP and UDP, or if they bind to different IP addresses.

### 2. UDP: Fast, Simple, No Guarantees [MUST KNOW]


#### 1. What is it?

UDP, or User Datagram Protocol, is a lightweight transport protocol. It sends data without establishing a connection and without guaranteeing delivery, ordering, or retransmission.

#### 2. Why do we need it?

TCP is reliable, but reliability adds overhead.
Sometimes you do not want overhead. You want speed.
For example, in a live video call, if one frame is lost, you do not want to pause the entire call and retransmit that frame. You want the call to keep moving. A slightly blurry frame is better than a frozen call.
UDP is useful when:
speed matters more than perfect reliability
small messages are sent frequently
the application can handle loss itself
connection setup delay is unacceptable

#### 3. How does it work?

UDP just sends datagrams.
A datagram is an independent message. UDP does not:
establish a connection first
guarantee the message arrives
guarantee messages arrive in order
automatically retransmit lost messages
manage congestion the way TCP does
It basically says:
"Here is the data. Good luck."

#### 4. Where is it used?

UDP is used in performance-sensitive or simple request/response systems.
Common UDP use cases:

#### 5. Real-world example

UDP is like sending postcards.
You write the postcard, put the address on it, and send it. You do not call the receiver first. You do not get a signed receipt. The postcard may arrive quickly, slowly, out of order, or not at all.
But sending a postcard is fast and simple.

#### 6. Technical look

The UDP header is very small: only 8 bytes.
It contains:
Source Port
Destination Port
Length
Checksum
Simplified:
[ UDP Header ] [ Data ]
Because the header is tiny and there is no connection setup, UDP has lower overhead and lower initial latency than TCP.

#### 7. Beginner mistakes

A common beginner mistake is thinking UDP is “bad” or “broken.”
UDP is not bad. It is simply optimized for different goals.
UDP is preferred when:
low latency > perfect reliability
TCP is preferred when:
correctness and ordering > low latency
Another mistake is thinking UDP has no ports. UDP absolutely has ports. DNS uses UDP port 53.

#### 8. Interview focus

Interview question:
Why does DNS often use UDP?
Strong answer:
DNS queries are usually very small and follow a simple request/response pattern. UDP avoids TCP’s connection setup overhead, making it faster. If a DNS response is lost, the client can simply retry. TCP is used for DNS when responses are large or for zone transfers.

### 3. TCP: Reliable, Ordered, Connection-Oriented [MUST KNOW]


#### 1. What is it?

TCP, or Transmission Control Protocol, is a connection-oriented transport protocol that provides reliable, ordered delivery of data between two applications.

#### 2. Why do we need it?

Some applications cannot tolerate missing or scrambled data.
For example:
a web page must not lose part of the HTML
an API response must not lose characters from the JSON
a file upload must not lose bytes
a database command must not arrive corrupted or incomplete
an SSH session must preserve every keystroke
For these applications, TCP provides guarantees.

#### 3. How does it work?

TCP makes communication reliable by using several mechanisms:
Connection establishment
Sequence numbers
Acknowledgements
Retransmission
Flow control
Congestion control
At a high level:
The sender breaks data into TCP segments.
Each segment is numbered.
The receiver acknowledges what it got.
The sender retransmits anything that seems lost.
The receiver reassembles the data in the correct order.

#### 4. Where is it used?

TCP is used when correctness matters.
Common TCP use cases:

#### 5. Real-world example

TCP is like sending a package with tracking and delivery confirmation.
Before sending a large object, you:
establish delivery instructions
number the boxes
ask for confirmation when each box arrives
resend any box that did not arrive
slow down if the receiver says they are overwhelmed
That is TCP.

#### 6. Technical look

A TCP segment includes important fields:
Source Port
Destination Port
Sequence Number
Acknowledgement Number
Flags: SYN, ACK, FIN, RST
Window Size
Checksum
The most important fields for interviews:

#### 7. Beginner mistakes

A common beginner mistake is thinking TCP guarantees instant delivery.
It does not.
TCP guarantees reliable delivery within the rules of the protocol, but packets can still be delayed, retransmitted, or dropped by the network. TCP hides much of that complexity, but it cannot make a bad network perfect.
Another mistake is thinking TCP preserves message boundaries.
TCP is a byte stream, not a message stream.
If you send:
"hello"
"world"
TCP may deliver:
"helloworld"
or even:
"hello"
"world"
or split differently.
The application must define its own framing, such as:
message length
delimiters
JSON structure
HTTP headers/body rules

#### 8. Interview focus

Interview question:
What makes TCP reliable?
Strong answer:
TCP uses sequence numbers to track bytes, acknowledgements to confirm receipt, retransmission timers to resend lost data, checksums to detect corruption, flow control to avoid overwhelming the receiver, and congestion control to avoid overwhelming the network. Together, these mechanisms provide reliable, ordered delivery over an unreliable IP network.

### 4. Sequence Numbers and Acknowledgements [MUST KNOW]

This is the heart of TCP reliability.

#### The problem

The internet can lose packets. It can also deliver packets out of order.
Example:
You send 5 packets:
1, 2, 3, 4, 5
The network may deliver:
1, 2, 5, 3
Packet 4 may be lost.
TCP must detect this and recover.

#### Sequence numbers

TCP numbers each byte of data.
For example:
Segment 1: bytes 1–1000
Segment 2: bytes 1001–2000
Segment 3: bytes 2001–3000
The sequence number tells the receiver where this chunk belongs in the overall byte stream.

#### Acknowledgements

The receiver sends back an ACK.
TCP ACKs usually mean:
"I have received everything up to this point. Send me the next byte starting here."
Example:
Sender sends bytes 1–1000.
Receiver replies: ACK 1001.
That means:
I received bytes 1 through 1000.
I am expecting byte 1001 next.

#### Retransmission

If the sender does not receive an ACK within a certain time, it assumes the data was lost and retransmits it.
Simplified:
Sender: Here is data 1–1000.
Sender: Waiting for ACK...
Sender: Still waiting...
Sender: Timeout. Resending data 1–1000.
Modern TCP also uses smarter mechanisms, like detecting duplicate ACKs, but for interviews the core idea is:
sequence numbers + ACKs + retransmission = reliability

#### Real-world analogy

Imagine mailing numbered pages of a book.
Each page has a number:
Page 1
Page 2
Page 3
Page 4
If the receiver gets page 1, 2, and 4, they know page 3 is missing. They ask for page 3 again. When page 3 arrives, they can put the pages in the correct order.
That is TCP.

### 5. Ordering [MUST KNOW]

Because TCP uses sequence numbers, the receiver can reorder data correctly.
Example:
Packets arrive out of order:
Segment A: bytes 2001–3000
Segment B: bytes 1–1000
Segment C: bytes 1001–2000
TCP reorders them:
bytes 1–1000
bytes 1001–2000
bytes 2001–3000
Then it hands the correct byte stream to the application.

#### Interview focus

Interview question:
How does TCP handle out-of-order packets?
Strong answer:
TCP assigns sequence numbers to each byte. If segments arrive out of order, the receiver buffers them and uses the sequence numbers to reassemble the byte stream correctly before delivering it to the application.

### 6. Flow Control [IMPORTANT]


#### What is it?

Flow control prevents the sender from overwhelming the receiver.
The receiver may be slow because:
its application is busy
its memory buffer is full
it is processing data slowly
TCP allows the receiver to tell the sender:
"Slow down. I can only accept this much data right now."

#### How does it work?

TCP uses a window size.
The receiver advertises a window:
Window: 64 KB
That means:
"You may send up to 64 KB before I need to acknowledge more data."
If the receiver’s buffer fills up, it can advertise a smaller window:
Window: 10 KB
Or even:
Window: 0
A zero window means:
"Stop sending. I am full."

#### Real-world analogy

Imagine a waiter taking orders to a kitchen.
If the kitchen is busy, the chef says:
"Stop sending new orders for two minutes."
That is flow control.

#### Interview focus

Interview question:
What is the difference between TCP flow control and congestion control?
Strong answer:
Flow control protects the receiver from being overwhelmed by the sender. Congestion control protects the network from being overwhelmed by too much traffic. Flow control uses the receiver’s advertised window. Congestion control adjusts the sending rate based on network conditions.

### 7. Congestion Control [IMPORTANT]


#### What is it?

Congestion control prevents the sender from overwhelming the network.
Even if the receiver is fast, the network between sender and receiver may be congested.
Routers may have:
full queues
packet loss
high delay
limited bandwidth
If every sender keeps transmitting at maximum speed, the network collapses.

#### How does TCP handle congestion?

TCP tries to discover how much data it can safely send.
The basic idea:
Start slowly.
Increase the sending rate gradually.
If packet loss happens, assume congestion.
Reduce the sending rate.

#### Simplified TCP congestion phases

You do not need deep academic detail for most interviews, but you should know these terms conceptually.

#### Real-world analogy

Imagine entering a dark tunnel by car.
You do not immediately drive at 200 km/h.
You start slower, test the conditions, and increase speed if the road seems clear. If you see traffic jam ahead, you slow down.
That is congestion control.

#### Interview focus

Interview question:
Why does TCP reduce its sending rate when packet loss occurs?
Strong answer:
In many networks, packet loss is a signal that routers are congested and buffers are full. If TCP keeps sending at the same rate, it makes congestion worse. By reducing its sending rate, TCP allows the network to recover and improves overall throughput.

### 8. TCP 3-Way Handshake [MUST KNOW]

Before TCP sends application data, it establishes a connection.
This connection setup is called the 3-way handshake.

#### The steps

Client -> Server: SYN
Server -> Client: SYN-ACK
Client -> Server: ACK

#### Step-by-step

Step 1: SYN
The client sends a SYN packet.
SYN means:
"I want to establish a connection. Here is my initial sequence number."
Example:
Client sends SYN, sequence number = 1000
Step 2: SYN-ACK
The server responds with SYN-ACK.
This means:
"I received your SYN. I agree to connect. Here is my sequence number."
Example:
Server sends SYN-ACK, sequence number = 5000, ACK = 1001
Step 3: ACK
The client sends ACK.
This means:
"I received your SYN-ACK. The connection is established."
Example:
Client sends ACK = 5001
After this, application data can flow.

#### Visual diagram

Client                          Server
  |                               |
  |-------------- SYN ----------->|
  |                               |
  |<---------- SYN-ACK ----------|
  |                               |
  |-------------- ACK ----------->|
  |                               |
  |========== Data Flow ==========|

#### Why 3 steps?

TCP is full-duplex. That means both sides need to know they can send and receive.
The handshake confirms:
Client can send to server.
Server can receive from client.
Server can send to client.
Client can receive from server.
It also synchronizes initial sequence numbers for both directions.

#### Interview focus

Interview question:
Why does TCP use a 3-way handshake instead of a 2-way handshake?
Strong answer:
A 3-way handshake confirms that both sides can send and receive, and it synchronizes initial sequence numbers in both directions. With only two steps, one side could not be sure the other side received its acknowledgment. The third step also helps prevent old duplicate connection requests from being mistakenly treated as new connections.

### 9. TCP Connection Termination [MUST KNOW]

TCP closes connections using a handshake too.
Because TCP is full-duplex, each direction must be closed separately.
This is often called a 4-way handshake.

#### The basic termination steps

Side A -> Side B: FIN
Side B -> Side A: ACK
Side B -> Side A: FIN
Side A -> Side B: ACK

#### Step-by-step

Step 1: FIN
One side wants to close.
It sends:
FIN
Meaning:
"I have no more data to send."
Step 2: ACK
The other side acknowledges the FIN.
ACK
Meaning:
"I know you are closing your sending direction."
But the other side may still have data left to send.
Step 3: FIN
When the other side is also done, it sends:
FIN
Step 4: ACK
The first side acknowledges:
ACK
Then the connection is closed.

#### Visual diagram

Client                          Server
  |                               |
  |-------------- FIN ----------->|
  |                               |
  |<-------------- ACK -----------|
  |                               |
  |<-------------- FIN -----------|
  |                               |
  |-------------- ACK ----------->|
  |                               |

#### TIME_WAIT

The side that actively closes the connection often enters a state called TIME_WAIT.
This is normal.
TIME_WAIT exists to:
ensure the final ACK reaches the other side
allow delayed duplicate packets to expire
prevent old packets from confusing a new connection
If the final ACK is lost, the other side may resend FIN. TIME_WAIT gives the closing side time to respond.

#### Interview focus

Interview question:
Why does TCP termination use four steps instead of three?
Strong answer:
TCP is full-duplex, so each direction is closed independently. When one side sends FIN, it only means that side is done sending. The other side may still have data to send, so it first acknowledges the FIN. Later, when it is also done, it sends its own FIN. This often results in four messages: FIN, ACK, FIN, ACK.
Interview question:
What is TIME_WAIT?
Strong answer:
TIME_WAIT is a TCP state entered by the side that actively closes the connection. It waits for a period of time to ensure the final ACK is received and to allow any delayed packets from the old connection to disappear. This helps prevent old packets from being misinterpreted as part of a new connection.

### 10. TCP vs UDP Comparison [MUST KNOW]

This comparison is extremely common in interviews.

#### Simple mental model

TCP = reliable phone call with confirmation
UDP = fast postcard with no confirmation
Or:
TCP = correctness first
UDP = speed first

### 11. When Applications Use TCP vs UDP [MUST KNOW]


#### Use TCP when:

You need complete, ordered data.
Examples:
web pages
REST APIs
GraphQL APIs
file uploads
email
SSH
database connections
payment systems
authentication flows
If losing one byte would break the application, use TCP.

#### Use UDP when:

You need low latency and can tolerate some loss.
Examples:
live video
voice calls
online games
DNS queries
real-time telemetry
service discovery in some systems
HTTP/3 through QUIC
If old data is useless once delayed, UDP may be better.

#### Important modern note

HTTP/3 uses QUIC, which runs over UDP.
This is a great interview detail.
QUIC adds reliability, flow control, congestion control, and encryption on top of UDP, but does it in a way that avoids some TCP weaknesses, especially head-of-line blocking.

### 12. Head-of-Line Blocking [IMPORTANT]

This is a very useful interview concept.
TCP guarantees ordered delivery. But that can cause a problem.
Imagine TCP sends packets:
1, 2, 3, 4, 5
Packet 2 is lost.
Even if packets 3, 4, and 5 arrive, TCP cannot deliver them to the application yet, because packet 2 is missing and the byte stream must be ordered.
This is called head-of-line blocking.

#### Why this matters

For a file download, waiting is fine.
For a video call, waiting is bad.
If a video frame is late, it is often better to skip it and show the next frame.
That is why real-time systems often prefer UDP or UDP-based protocols like QUIC.

### 13. Practical Scenario: Streaming vs File Download


#### Scenario A: File download

You download a ZIP file.
Requirements:
every byte must arrive
bytes must be in order
corruption is unacceptable
Best choice:
TCP

#### Scenario B: Live football stream

You watch a live match.
Requirements:
low delay
continuous playback
occasional lost frame is acceptable
Best choice:
UDP or UDP-based streaming protocol

#### Scenario C: REST API

A mobile app sends JSON to a backend API.
Requirements:
complete request
complete response
no missing fields
no corrupted JSON
Best choice:
TCP

#### Scenario D: Multiplayer shooter game

Requirements:
player positions update constantly
old position data is useless
low latency is critical
Best choice:
UDP

### 14. Visual Summary: TCP vs UDP

TCP:
[Connection Setup] -> [Reliable Ordered Data] -> [Connection Teardown]

Features:
- SYN / SYN-ACK / ACK
- Sequence numbers
- ACKs
- Retransmission
- Flow control
- Congestion control

UDP:
[Send Datagram] -> [Maybe it arrives, maybe not]

Features:
- No connection
- No guaranteed delivery
- No guaranteed order
- Low overhead

### Chapter 7 Review


#### Key Takeaways

The Transport Layer delivers data to the correct application, not just the correct machine.
Ports identify applications.
TCP is reliable, ordered, and connection-oriented.
UDP is fast, simple, and connectionless.
TCP uses sequence numbers, ACKs, retransmission, flow control, and congestion control.
UDP does not guarantee delivery, ordering, or retransmission.
TCP is used when correctness matters.
UDP is used when speed matters and some loss is acceptable.
The TCP 3-way handshake is: SYN, SYN-ACK, ACK.
TCP termination usually uses FIN, ACK, FIN, ACK.
Flow control protects the receiver.
Congestion control protects the network.
TCP can suffer from head-of-line blocking.
HTTP/3 uses QUIC over UDP.

#### Common Mistakes

Thinking UDP is “bad.” UDP is the right tool for real-time and low-latency systems.
Thinking TCP always delivers instantly. TCP delivers reliably, but delay and retransmission can happen.
Thinking TCP preserves message boundaries. TCP is a byte stream.
Thinking UDP has no ports. UDP has ports.
Thinking all HTTP uses TCP. HTTP/3 uses QUIC over UDP.
Confusing flow control with congestion control.
Thinking FIN and RST are the same. FIN closes gracefully; RST aborts immediately.
Thinking the 3-way handshake transfers application data. Normally, it only establishes the connection.

#### Interview Questions

1. What is the difference between TCP and UDP?
Strong answer:
TCP is connection-oriented and provides reliable, ordered delivery using sequence numbers, acknowledgements, retransmission, flow control, and congestion control. UDP is connectionless and provides best-effort delivery with low overhead. TCP is used when correctness matters, such as HTTP, SSH, APIs, and file transfers. UDP is used when low latency matters, such as DNS, gaming, video calls, and live streaming.
2. Why does TCP need a 3-way handshake?
Strong answer:
The 3-way handshake establishes a reliable full-duplex connection. It lets both sides confirm they can send and receive, and it synchronizes initial sequence numbers. The steps are SYN, SYN-ACK, and ACK.
3. How does TCP guarantee reliable delivery?
Strong answer:
TCP uses sequence numbers to track bytes, acknowledgements to confirm receipt, timeouts and retransmissions to recover lost data, checksums to detect corruption, and flow/congestion control to avoid overwhelming the receiver or network.
4. What happens if a TCP packet is lost?
Strong answer:
The receiver will not acknowledge the missing data. The sender may detect loss through a timeout or duplicate acknowledgements. TCP then retransmits the missing segment.
5. What is the difference between flow control and congestion control?
Strong answer:
Flow control stops the sender from overwhelming the receiver. Congestion control stops the sender from overwhelming the network. Flow control uses the receiver’s advertised window. Congestion control adjusts the sending rate based on network conditions.
6. Why does TCP close with four messages?
Strong answer:
TCP is full-duplex, so each direction must be closed independently. One side sends FIN, the other side acknowledges it. If the other side still has data to send, it sends that data first. When it is done, it sends its own FIN, and the first side acknowledges it. This results in FIN, ACK, FIN, ACK.
7. What is TIME_WAIT?
Strong answer:
TIME_WAIT is a state entered by the side that actively closes a TCP connection. It waits briefly to ensure the final ACK is received and to allow old delayed packets to disappear. This prevents old packets from interfering with new connections.
8. Why is UDP used for DNS?
Strong answer:
DNS queries are usually small and simple. UDP avoids TCP connection setup overhead, making queries faster. If a response is lost, the client can retry. TCP is used when DNS responses are large or for zone transfers.
9. What is head-of-line blocking?
Strong answer:
Head-of-line blocking happens when TCP must deliver data in order, so a missing packet blocks later packets from being given to the application even if they have already arrived. This can increase latency. Real-time systems sometimes prefer UDP or QUIC to reduce this problem.
10. If TCP is more reliable, why not always use TCP?
Strong answer:
TCP’s reliability adds latency and overhead. For real-time applications like video calls, gaming, or live streaming, delayed data is often useless. UDP allows the application to move faster and decide how to handle loss.

#### Quick Revision

Transport Layer = app-to-app delivery
Port = application endpoint
TCP = reliable, ordered, connection-oriented
UDP = fast, unordered, connectionless

TCP reliability:
sequence numbers + ACKs + retransmission

TCP handshake:
SYN -> SYN-ACK -> ACK

TCP termination:
FIN -> ACK -> FIN -> ACK

Flow control = protect receiver
Congestion control = protect network

TCP use cases:
HTTP, HTTPS, SSH, APIs, email, databases

UDP use cases:
DNS, video calls, gaming, streaming, telemetry

#### 10 Memory Points

IP delivers to the machine; ports deliver to the application.
Ports are 16-bit numbers: 0 to 65535.
TCP is reliable and ordered.
UDP is fast and lightweight.
TCP uses sequence numbers, ACKs, and retransmission.
TCP handshake: SYN, SYN-ACK, ACK.
TCP termination: FIN, ACK, FIN, ACK.
Flow control protects the receiver.
Congestion control protects the network.
Use TCP for correctness, UDP for speed.
Are you ready for Chapter 8 — DNS?
Here is Chapter 8 of Computer Networks for Interviews — From Zero to Interview Ready.

