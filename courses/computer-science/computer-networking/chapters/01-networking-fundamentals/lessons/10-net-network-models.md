---
lesson_id: COMPUTER-NETWORKING-CH01-L10
title: "Network Models"
chapter_id: COMPUTER-NETWORKING-CH01
course_id: COMPUTER-NETWORKING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 10
tags: "networking,network,models"
original_slug: "net-network-models"
---

**Summary.** Chapter 3: Network Models
**Prerequisites.** None recorded.

---

Imagine you are tasked with building a car from scratch. If you try to build the engine, the chassis, the electrical system, and the interior all at the exact same time, you will fail. Instead, car manufacturers divide the work into separate departments. The engine team doesn't need to know how the radio works; they just need to know where the engine mounts to the chassis.
Computer networks are infinitely more complex than cars. To manage this complexity, engineers created Network Models.
A network model breaks down the massive task of "sending data across the world" into smaller, manageable, isolated layers. Each layer has a specific job, and it only talks to the layer directly above it and directly below it.
In this chapter, we will learn the two models that rule the networking world: the theoretical OSI Model and the practical TCP/IP Model.

### 1. The OSI Model (The Theoretical Map) [MUST KNOW]

The OSI (Open Systems Interconnection) model is a 7-layer conceptual framework. It is the "textbook" way to understand networking. Even though the internet doesn't strictly follow all 7 layers in code, every networking interview will use OSI terminology to ask you questions.

#### The 8-Point Breakdown

What is it? A 7-layer reference model that standardizes how different computing systems communicate over a network.
Why do we need it? Troubleshooting and interoperability. If your Wi-Fi is broken, you know it's a Layer 1 or Layer 2 issue. If a website gives a 404 error, you know it's a Layer 7 issue. It gives engineers a common language.
How does it work? Data starts at the top layer (Application) on the sender's computer, travels down through the layers, goes across the physical wire, and travels up the layers on the receiver's computer.
Where is it used? In network design, troubleshooting, and technical interviews.
Real-world example: A corporate mailroom system. (We will break this down layer-by-layer below).
Technical look: A stack of 7 distinct software/hardware protocols processing data sequentially.
Beginner mistakes: Thinking the OSI model is actual code running on your computer. It is a conceptual map. The actual code running on your computer uses the TCP/IP model (covered next).
Interviewer ask: "At what layer of the OSI model does a Router operate? What about a Switch?"
Strong Answer: A router operates at Layer 3 (Network) because it routes data based on logical IP addresses. A switch operates at Layer 2 (Data Link) because it forwards data based on physical MAC addresses.

#### The 7 Layers of OSI (Bottom to Top)

Let’s trace a message from you (Sender) to your friend (Receiver) using the corporate mailroom analogy.
Layer 1: Physical (The Cables and Signals)
Responsibility: Transmitting raw, unstructured bits (1s and 0s) over a physical medium (cables, radio waves, light).
Real-world: The physical delivery trucks and the asphalt roads.
Hardware/Protocols: Ethernet cables, Fiber optics, Hubs, Wi-Fi radio waves.
Data Unit: Bits.
Layer 2: Data Link (The Local Delivery)
Responsibility: Node-to-node delivery within the same network. It handles MAC addresses and error checking for the physical layer.
Real-world: The mailroom clerk inside your specific office building. They look at the employee name (MAC address) and put the mail in the correct physical desk bin.
Hardware/Protocols: Switches, Ethernet, Wi-Fi (802.11).
Data Unit: Frames.
Layer 3: Network (The Global Routing)
Responsibility: Routing data across different networks. It handles logical IP addresses and determines the best path to the destination.
Real-world: The central Post Office. It looks at the zip code and street address (IP address) and puts the mail on a truck heading to the correct city.
Hardware/Protocols: Routers, IP (Internet Protocol), ICMP.
Data Unit: Packets.
Layer 4: Transport (The Reliability Manager)
Responsibility: End-to-end delivery, reliability, flow control, and Ports. It chops large data into smaller pieces and numbers them so they can be reassembled.
Real-world: The secretary who takes a 500-page document, chops it into 50 envelopes, numbers them 1 to 50, and tracks which ones have been received.
Hardware/Protocols: TCP, UDP, Ports.
Data Unit: Segments.
Layer 5: Session (The Conversation Manager)
Responsibility: Establishing, maintaining, and terminating communication sessions between applications.
Real-world: The formal phone call greeting. "Hi, is this John? Yes, it's me. Okay, let's talk."
Hardware/Protocols: NetBIOS, RPC, PPTP.
Layer 6: Presentation (The Translator)
Responsibility: Data translation, encryption, and compression. It ensures the data is in a format the receiving application can understand.
Real-world: Translating a letter from English to French before sending it, or locking it in a secure safe (Encryption).
Hardware/Protocols: TLS/SSL (Encryption), JPEG, ASCII, GIF.
Layer 7: Application (The User Interface to the Network)
Responsibility: The protocols that the end-user software actually interacts with to send and receive data.
Real-world: You actually writing the letter and handing it to the secretary.
Hardware/Protocols: HTTP, HTTPS, DNS, FTP, SMTP, SSH.
Data Unit: Data.

### 2. The TCP/IP Model (The Practical Engine) [MUST KNOW]

While the OSI model was being debated in academic committees, the US Department of Defense was actually building the internet. They created the TCP/IP Model. It is simpler, more practical, and it is the model the actual Internet uses today.
It condenses the 7 OSI layers into 4 Layers:
Application Layer: Combines OSI Layers 5, 6, and 7. (HTTP, DNS, SMTP).
Transport Layer: Matches OSI Layer 4. (TCP, UDP).
Internet Layer: Matches OSI Layer 3. (IP, Routing).
Network Access (or Link) Layer: Combines OSI Layers 1 and 2. (Ethernet, MAC, Switches).

#### OSI vs. TCP/IP Comparison [IMPORTANT]

OSI is a 7-layer theoretical reference model created before the internet was fully built. It is used for teaching and troubleshooting.
TCP/IP is a 4-layer practical implementation model that the internet actually runs on.
Interview Tip: If an interviewer asks "What layer is HTTP on?", you can say "Layer 7 in OSI, or the Application layer in TCP/IP." Both are correct, but knowing the distinction shows senior-level maturity.

### 3. Encapsulation: How Data Moves [MUST KNOW]

This is one of the most frequently tested concepts in networking interviews.
When you send an email, the data doesn't just fly through the air. As it moves down the layers on your computer, each layer adds its own specific "Header" (like putting an envelope inside a bigger envelope). This is called Encapsulation.
When the data arrives at the destination, it moves up the layers, and each layer strips off its corresponding header. This is called Decapsulation.

#### Visual Diagram: Encapsulation

[Layer 7: Application] -> Creates "DATA"
       ⬇
[Layer 4: Transport]   -> Adds TCP Header (Ports) = "SEGMENT"
       ⬇
[Layer 3: Network]     -> Adds IP Header (IP Addresses) = "PACKET"
       ⬇
[Layer 2: Data Link]   -> Adds MAC Header (MAC Addresses) + Trailer = "FRAME"
       ⬇
[Layer 1: Physical]    -> Converts to 1s and 0s = "BITS" -> Sends over wire!
The Terminology Trap (Protocol Data Units - PDUs): Interviewers love to ask what the data is called at each layer. Memorize this mapping:
Layer 7, 6, 5 = Data
Layer 4 = Segment (TCP) or Datagram (UDP)
Layer 3 = Packet
Layer 2 = Frame
Layer 1 = Bits

### 4. Easy Memory Methods

Memorizing the 7 layers in order is mandatory for interviews. Use these mnemononics:
Top-Down (Layer 7 to 1): All People Seem To Need Data Processing (Application, Presentation, Session, Transport, Network, Data Link, Physical)
Bottom-Up (Layer 1 to 7): Please Do Not Throw Sausage Pizza Away (Physical, Data Link, Network, Transport, Session, Presentation, Application)

### Chapter 3 Review


#### Key Takeaways

Network models divide complex communication tasks into isolated, manageable layers.
The OSI Model has 7 layers and is the universal language for networking theory and troubleshooting.
The TCP/IP Model has 4 layers and is the actual architecture of the modern internet.
Encapsulation is the process of adding headers as data moves down the stack; Decapsulation is removing them as data moves up.
You must know the PDU (Protocol Data Unit) names: Data, Segment, Packet, Frame, Bits.

#### Common Mistakes

Mistake: Thinking the "Application Layer" is the web browser or mobile app itself (like Chrome or WhatsApp). Correction: The Application Layer consists of the protocols (like HTTP or DNS) that the app uses to talk to the network. The UI of Chrome is not part of the OSI model.
Mistake: Saying a switch operates at Layer 3. Correction: Standard switches operate at Layer 2 (Data Link/MAC). Routers operate at Layer 3 (Network/IP). (Note: "Layer 3 switches" exist in enterprise networking, but in a general interview, Switch = L2, Router = L3).
Mistake: Forgetting that TLS/SSL (Encryption) operates at Layer 6 (Presentation), not Layer 7.

#### Interview Questions

Q: What is the difference between a Packet and a Frame?
A: A Packet is a Layer 3 (Network) PDU that contains IP addresses and is used by routers to navigate across the internet. A Frame is a Layer 2 (Data Link) PDU that contains MAC addresses and is used by switches to deliver data locally. A Packet is essentially encapsulated inside a Frame when traveling over a local network.
Q: If a website is loading slowly, but it eventually loads, how would you use the OSI model to troubleshoot?
A: Since it eventually loads, Layers 1 through 4 (Physical up to Transport) are working correctly—the connection is established and reliable. The issue is likely at Layer 7 (Application), such as a slow database query on the server, unoptimized images, or a heavy JavaScript payload.
Q: Where does a Load Balancer operate?
A: This is a trick question! A load balancer can operate at Layer 4 (Transport - routing based purely on IP and Port, very fast) or Layer 7 (Application - routing based on the actual HTTP URL, cookies, or headers, which is smarter but slower).

#### Quick Revision

OSI: 7 Layers (Theoretical).
TCP/IP: 4 Layers (Practical).
L7 Application: HTTP, DNS. (Data)
L6 Presentation: TLS, Encryption. (Data)
L5 Session: Connection maintenance. (Data)
L4 Transport: TCP, UDP, Ports. (Segments)
L3 Network: IP, Routers. (Packets)
L2 Data Link: MAC, Switches. (Frames)
L1 Physical: Cables, Wi-Fi. (Bits)

#### 7 Memory Points to Lock In

OSI is the map; TCP/IP is the actual car.
Routers = Layer 3 (IP). Switches = Layer 2 (MAC).
Data goes DOWN the stack on the sender, UP the stack on the receiver.
Encapsulation adds headers; Decapsulation strips them.
Layer 4 PDU is a Segment. Layer 3 PDU is a Packet. Layer 2 PDU is a Frame.
"Please Do Not Throw Sausage Pizza Away" (Layers 1 to 7).
The Application layer is the protocol, not the user interface.
Are you ready for Chapter 4 — IP Addresses and Networking Basics (Subnetting, NAT, and CIDR)?
Here is Chapter 4 of Computer Networks for Interviews — From Zero to Interview Ready.

