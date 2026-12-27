---
lesson_id: OPERATING-SYSTEMS-CH01-L08
title: "Inter-Process Communication"
chapter_id: OPERATING-SYSTEMS-CH01
course_id: OPERATING-SYSTEMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 30
order: 8
tags: "ipc,shared-memory,pipes,sockets,signals,message-queues"
original_slug: "os-ipc"
---

**Summary.** Chapter 12: Inter-Process Communication
**Prerequisites.** None recorded.

---

Overall importance: [IMPORTANT]
Inter-Process Communication, or IPC, is essential for backend, systems, and distributed programming interviews. Processes are isolated by default, but real applications constantly need to exchange data, coordinate work, and send notifications.

## 1. Simple Introduction

In earlier chapters, we learned that the Operating System gives each process its own memory space.
This is good because:
One process cannot easily corrupt another process.
Processes are more secure.
The system is more stable.
But there is a problem:
Processes often need to talk to each other.
Examples:
A shell command sends output to another command.
A web server sends data to a database process.
A browser process talks to a renderer process.
A producer process creates data for a consumer process.
One service tells another service to stop or restart.
The techniques that allow processes to exchange information are called Inter-Process Communication, or IPC.
In simple words:
IPC is the set of methods that allow separate processes to communicate and coordinate with each other.

## 2. Why Do Processes Need to Communicate?

Processes communicate for several reasons.

### 1. Information sharing

One process may have data that another process needs.
Example:
A sensor process collects temperature data.
A logging process stores that data.
A display process shows it.

### 2. Computation speedup

A large task can be divided among multiple processes.
Example:
One process handles image compression.
Another process handles saving the file.
Another process updates the user interface.

### 3. Modularity

Large systems are easier to build if divided into smaller processes.
Example:
A web browser may use separate processes for:
UI
Networking
Rendering
Plugins
GPU handling

### 4. Coordination

Processes may need to wait for each other or notify each other.
Example:
A build system starts testing only after compilation finishes.

### 5. Resource sharing

Multiple processes may need controlled access to the same resource.
Example:
Several processes may need to read from a shared database or shared memory area.

## 3. Real-World Analogy: Office Workers

Imagine a company office.
Each employee works in their own room.
The rooms are like processes.
The employees need to communicate.
They can use different methods:
Each method has advantages and disadvantages.

## 4. Two Main IPC Models

Most IPC mechanisms fall into two broad categories:
Shared memory
Message passing
This is a very important interview distinction.
Importance: [MUST KNOW]

### Shared memory model

Processes share a region of memory.
One process writes data into that memory.
Another process reads data from that memory.
Process A ----> Shared Memory <---- Process B
The OS sets up the shared memory, but after that, processes can read and write directly.

### Message passing model

Processes exchange messages through the Operating System.
One process sends a message.
The OS delivers it.
Another process receives it.
Process A ----> OS/message channel ----> Process B
Examples:
Pipes
Message queues
Sockets
Signals, in a limited sense

## 5. Shared Memory vs Message Passing

This comparison is frequently asked.
Interview answer:
Shared memory is usually faster because processes access the same memory directly, but it requires synchronization. Message passing is safer and easier to structure, but it has more overhead because the OS or communication channel handles message delivery.

## 6. Shared Memory

[MUST KNOW]

### What is shared memory?

Shared memory is an IPC method where two or more processes attach to the same memory region.
One process can write to it.
Another process can read from it.

### Why is it fast?

Because the processes directly read and write memory.
They do not need to copy data through the kernel for every message.

### How does it work?

Basic steps:
One process asks the OS to create a shared memory segment.
Other processes attach to that segment.
Processes read/write the shared region.
Processes detach when done.
The OS eventually removes the shared memory segment.
Conceptual example:
Process A creates shared memory segment ID 123.
Process B attaches to segment ID 123.
Process A writes: "Task ready".
Process B reads: "Task ready".

### The big problem: synchronization

Shared memory does not automatically protect you from race conditions.
If two processes write to the same location at the same time, data can become corrupted.
Example:
Shared counter = 0

Process A increments counter
Process B increments counter
If both read and write at the same time, the final value may be wrong.
Therefore, shared memory usually needs synchronization tools such as:
Mutexes
Semaphores
Atomic operations
Condition variables
This connects directly to Chapter 5: Process Synchronization.

### Example: Producer-Consumer Using Shared Memory

A producer process writes items into a shared buffer.
A consumer process reads items from that buffer.
Producer --> Shared Buffer --> Consumer
But synchronization is required:
Producer must wait if the buffer is full.
Consumer must wait if the buffer is empty.
Only one process should modify the buffer at a time.
This is usually solved using semaphores and a mutex.
Importance: [IMPORTANT]

### Advantages of shared memory

Very fast.
Efficient for large amounts of data.
Avoids repeated copying.
Good for tightly coupled processes on the same machine.

### Disadvantages of shared memory

Requires careful synchronization.
Risk of race conditions.
Harder to debug.
One process crashing can corrupt shared data.
Not suitable across machines without additional mechanisms.

## 7. Pipes

[MUST KNOW]

### What is a pipe?

A pipe is a one-way communication channel between processes.
One process writes to the pipe.
Another process reads from the pipe.
Process A ---> Pipe ---> Process B
Pipes are very common in Unix/Linux systems.

### Anonymous pipes

The most common pipe is an anonymous pipe.
It has no name in the file system.
It is usually created by a parent process and inherited by a child process.
This is why anonymous pipes are commonly used between related processes.
Example:
Parent creates pipe.
Parent forks child.
Parent writes to pipe.
Child reads from pipe.

### Shell pipe example

You have probably used pipes without realizing it.
In Linux:
ls | grep ".txt"
Here:
ls lists files.
The pipe connects the output of ls to the input of grep.
grep filters only files ending with .txt.
Diagram:
ls stdout ---> pipe ---> grep stdin
This is a perfect real-world example of IPC.

### Pipe characteristics

Usually one-way.
Byte-stream oriented.
Data is read in the order it was written.
Often used between related processes.
Limited buffer size.
If two processes need two-way communication, they often use two pipes:
Pipe 1: A -> B
Pipe 2: B -> A
Or they use sockets.

### Advantages of pipes

Simple.
Built into shells.
Good for streaming data.
Automatically handles some buffering.

### Disadvantages of pipes

Usually one-way.
Anonymous pipes only work between related processes.
Not suitable for complex communication.
Limited capacity compared to other mechanisms.

## 8. Named Pipes

[IMPORTANT]

### What is a named pipe?

A named pipe, also called a FIFO, is a pipe that appears in the file system with a name.
Example:
mkfifo mypipe
Now processes can open mypipe by name.
Unlike anonymous pipes, named pipes can be used by unrelated processes.

### How named pipes work

One process opens the named pipe for writing.
Another process opens the same named pipe for reading.
Then they communicate.
Process A opens mypipe for writing
Process B opens mypipe for reading

Process A writes data
Process B reads data

### Named pipe vs anonymous pipe


### Advantages of named pipes

Allows unrelated processes to communicate.
Uses familiar file-like interface.
Good for simple local communication.

### Disadvantages of named pipes

Still one-way unless you create two FIFOs.
Local machine only.
Not as flexible as sockets.

## 9. Message Queues

[IMPORTANT]

### What is a message queue?

A message queue is an IPC mechanism where processes send and receive messages through a queue managed by the OS.
Instead of a raw byte stream, message queues often allow structured messages.
Process A sends message
        |
        v
+----------------+
| Message Queue  |
+----------------+
        |
        v
Process B receives message

### How message queues work

A process creates or accesses a message queue.
Then it can:
Send a message to the queue.
Receive a message from the queue.
Messages can wait in the queue until the receiving process is ready.

### Message queue vs pipe


### Advantages of message queues

Messages can be buffered.
Sender and receiver do not need to run at the exact same time.
Can support multiple processes.
Can include message types or priorities.

### Disadvantages of message queues

More overhead than pipes.
More complex to set up.
Usually local only.
Requires cleanup if queue persists.

## 10. Sockets

[MUST KNOW]

### What is a socket?

A socket is a communication endpoint used to send and receive data.
Sockets are most famous for network communication, but they can also be used for local IPC.
For interviews, sockets are extremely important, especially for backend development.

### Socket endpoint

A network socket is often identified by:
IP address + Port number
Example:
127.0.0.1:8080
Here:
127.0.0.1 means the local machine.
8080 is the port number.

### Client-server model

Sockets are commonly used in client-server communication.
Client process
    |
    | socket connection
    v
Server process
Example:
A web browser connects to a web server.
Browser client -> HTTP request -> Web server
Web server -> HTTP response -> Browser client

### TCP sockets

TCP provides reliable, ordered, connection-based communication.
Characteristics:
Data arrives in order.
Lost packets are retransmitted.
Connection is established before data transfer.
Good for correctness.
Examples:
HTTP
SSH
Database connections
File transfer

### UDP sockets

UDP provides fast, connectionless communication.
Characteristics:
No guaranteed delivery.
No guaranteed ordering.
Lower overhead.
Good for speed-sensitive applications.
Examples:
Video streaming
Online gaming
DNS queries
Voice calls

### TCP vs UDP

Importance: [MUST KNOW]

### Local sockets

Sockets do not have to go over the internet.
Many operating systems support local domain sockets.
On Linux/Unix, these are often called Unix domain sockets.
They allow processes on the same machine to communicate using the socket API.
Example use:
Database client talking to local database server.
Docker daemon communication.
Web server talking to local application server.

### Advantages of sockets

Works locally and over networks.
Standardized and widely supported.
Supports client-server architecture.
Can handle many connections.
Good for distributed systems.

### Disadvantages of sockets

More setup than pipes.
Network communication can be slower than shared memory.
Requires handling connection errors, timeouts, retries.
Security must be considered.

## 11. Signals

[IMPORTANT]

### What is a signal?

A signal is a lightweight notification sent to a process.
Signals are not used to send large amounts of data.
They are used to notify a process that something happened.
Example:
User presses Ctrl+C
Operating system sends SIGINT to the process
Process terminates or handles the signal

### Common signals


### Example

In Linux:
kill -SIGTERM 1234
This asks process 1234 to terminate gracefully.
kill -SIGKILL 1234
This forcefully kills process 1234.

### Signal handlers

A process can register a function called a signal handler to respond to certain signals.
Example:
A server receives SIGTERM.
Instead of dying immediately, it:
Stops accepting new requests.
Finishes current requests.
Saves state.
Exits cleanly.

### Advantages of signals

Very lightweight.
Good for notifications.
Built into Unix/Linux.
Useful for process control.

### Disadvantages of signals

Cannot carry much data.
Asynchronous behavior can be tricky.
Signal handlers must be written carefully.
Not suitable for complex communication.

## 12. Shared Memory vs Message Passing: Detailed Interview Comparison

This is a very common interview question.

### Shared memory

Best when:
Processes are on the same machine.
Large data must be shared.
Speed is critical.
You can manage synchronization carefully.
Example:
High-performance trading system sharing market data between local processes.

### Message passing

Best when:
Processes need clean separation.
Communication may cross machines.
You want safer, structured communication.
You are building client-server systems.
Example:
Web frontend sending requests to backend server over TCP sockets.

## 13. Choosing an IPC Mechanism

Use this practical guide.

## 14. Practical Examples of IPC


### Example 1: Shell pipeline

cat file.txt | sort | uniq
Here:
cat output -> sort input
sort output -> uniq input
This uses anonymous pipes.

### Example 2: Producer-consumer system

Producer process generates tasks
Shared queue holds tasks
Consumer process takes tasks
This can be implemented using:
Shared memory plus semaphores
Message queue
Pipe
Socket-based queue service

### Example 3: Web server and database

Web server process -> TCP socket -> Database server process
The web server sends queries.
The database sends results.
This is message passing using sockets.

### Example 4: Graceful shutdown

System sends SIGTERM to server
Server finishes active requests
Server exits cleanly
This uses signals.

## 15. Important Terms


## 16. Common Mistakes Beginners Make


### Mistake 1: Thinking shared memory is automatically safe

Shared memory does not synchronize access for you.
If two processes modify shared data at the same time, race conditions can occur.
You still need mutexes, semaphores, or atomic operations.

### Mistake 2: Thinking pipes are always bidirectional

Standard pipes are usually one-way.
For two-way communication, use two pipes or sockets.

### Mistake 3: Thinking sockets are only for networking

Sockets can also be used for local IPC.
Unix domain sockets are commonly used on the same machine.

### Mistake 4: Using signals to send data

Signals are notifications, not data channels.
They usually carry only a small amount of information.
For real data, use pipes, queues, sockets, or shared memory.

### Mistake 5: Forgetting to clean up IPC resources

Some IPC resources, like shared memory segments or message queues, can remain in the system after processes exit.
If not removed, they can cause resource leaks.

### Mistake 6: Choosing shared memory just because it is fastest

Shared memory is fast, but it is harder to manage.
If your application needs modular communication or network support, sockets or message queues may be better.

## 17. Interview-Focused Points

Remember these for interviews:
Processes are isolated by default.
IPC allows processes to communicate.
The two main models are shared memory and message passing.
Shared memory is fast but needs synchronization.
Message passing is safer but has more overhead.
Pipes are byte-stream channels, usually one-way.
Anonymous pipes are for related processes.
Named pipes allow unrelated local processes.
Message queues support structured messages.
Sockets support local and network communication.
TCP is reliable; UDP is faster but unreliable.
Signals are lightweight notifications, not bulk data channels.

## 18. Beginner Interview Questions


### Question 1: What is inter-process communication?

Good answer:
Inter-process communication is the set of mechanisms that allow separate processes to exchange data and coordinate with each other.

### Question 2: Why do processes need IPC?

Good answer:
Processes usually have isolated memory spaces, so they need IPC mechanisms to share data, coordinate tasks, send notifications, or build modular systems.

### Question 3: What are the two main IPC models?

Good answer:
The two main models are shared memory and message passing. Shared memory allows processes to access a common memory region, while message passing sends messages through an OS-managed channel.

### Question 4: What is a pipe?

Good answer:
A pipe is a one-way communication channel between processes. It is commonly used in Unix/Linux to connect the output of one process to the input of another.

### Question 5: What is the difference between an anonymous pipe and a named pipe?

Good answer:
An anonymous pipe has no name in the file system and is usually used between related processes, such as parent and child. A named pipe has a filesystem name and can be used by unrelated processes.

### Question 6: What is shared memory?

Good answer:
Shared memory is an IPC mechanism where multiple processes attach to the same memory region and communicate by reading and writing that shared area.

### Question 7: What is a socket?

Good answer:
A socket is a communication endpoint used to send and receive data. It can be used for local IPC or network communication, commonly using TCP or UDP.

### Question 8: What is a signal?

Good answer:
A signal is a lightweight notification sent to a process to indicate that an event occurred, such as termination request or segmentation fault.

## 19. Intermediate Interview Questions


### Question 9: Compare shared memory and message passing.

Good answer:
Shared memory is usually faster because processes directly read and write a common memory region, but it requires explicit synchronization. Message passing is easier to use safely and works well across modules or machines, but it has more overhead due to copying and OS involvement.

### Question 10: Why does shared memory need synchronization?

Good answer:
Because multiple processes can access the same memory at the same time. Without synchronization, concurrent reads and writes can cause race conditions, inconsistent data, or corruption.

### Question 11: How does a shell pipe work?

Good answer:
A shell pipe connects the standard output of one process to the standard input of another process using an anonymous pipe. For example, in ls | grep file, the output of ls becomes the input of grep.

### Question 12: What is the difference between TCP and UDP sockets?

Good answer:
TCP provides reliable, ordered, connection-based communication. UDP is connectionless and does not guarantee delivery or ordering, but it has lower overhead and is useful for speed-sensitive applications.

### Question 13: Can sockets be used on the same machine?

Good answer:
Yes. Sockets can be used for local IPC. Unix domain sockets are specifically designed for communication between processes on the same machine.

### Question 14: What is a message queue?

Good answer:
A message queue is an IPC mechanism where processes send and receive structured messages through an OS-managed queue. It allows sender and receiver to communicate without being tightly synchronized.

### Question 15: Why are signals not suitable for transferring large data?

Good answer:
Signals are designed for lightweight notifications and process control. They carry very limited information and are asynchronous, making them unsuitable for reliable bulk data transfer.

### Question 16: What happens if a shared memory segment is not removed?

Good answer:
It may remain in the system even after the processes exit, causing resource leakage. Proper cleanup is needed, usually by removing the shared memory segment when it is no longer required.

## 20. Scenario-Based Questions


### Scenario 1: You need to connect the output of one command to the input of another command in Linux. Which IPC mechanism is used?

Good answer:
An anonymous pipe is used. The shell connects the standard output of the first command to the standard input of the second command.

### Scenario 2: Two unrelated processes on the same machine need fast access to a large data buffer. Which mechanism is suitable?

Good answer:
Shared memory is suitable because it allows fast direct access to common data. However, synchronization such as mutexes or semaphores is needed to avoid race conditions.

### Scenario 3: A client application needs to send requests to a server application, possibly on another machine. Which IPC mechanism is best?

Good answer:
Sockets are the best choice because they support both local and network communication and can use reliable protocols like TCP.

### Scenario 4: A process needs to tell another process to shut down gracefully. Which mechanism is appropriate?

Good answer:
A signal such as SIGTERM is appropriate. It notifies the process to terminate, allowing it to clean up resources before exiting.

## 21. Quick Comparison Tables


### Pipe vs Named Pipe


### Shared Memory vs Sockets


### TCP vs UDP


### Signals vs Message Queues


## 22. Memory Trick

Remember IPC as:

### “Shared or Send”

Either processes share memory:
Shared memory
Or they send messages:
Pipes
Message queues
Sockets
Signals
For mechanisms:

### “Pipe, Queue, Socket, Signal, Shared”

Pipe = stream
Queue = messages
Socket = network/local endpoint
Signal = notification
Shared = fast memory

## 23. Key Takeaways

Processes are isolated, so they need IPC to communicate.
IPC mechanisms allow data sharing, coordination, and notifications.
The two main IPC models are shared memory and message passing.
Shared memory is fast but requires synchronization.
Message passing is safer and more modular but has overhead.
Pipes are simple one-way byte streams.
Named pipes allow unrelated local processes to communicate.
Message queues allow structured local messaging.
Sockets support both local and network communication.
TCP is reliable; UDP is faster but unreliable.
Signals are lightweight notifications, not bulk data channels.
Choosing the right IPC mechanism depends on speed, scope, and complexity.

## 24. Common Mistakes

Thinking shared memory is automatically synchronized.
Using pipes as if they are always bidirectional.
Thinking sockets are only for network communication.
Using signals for large data transfer.
Forgetting to remove shared memory or message queues.
Choosing shared memory without considering synchronization complexity.
Ignoring TCP/UDP differences in backend interviews.
Forgetting that anonymous pipes usually require related processes.

## 25. Interview Questions


### Beginner

What is IPC?
Why do processes need IPC?
What is shared memory?
What is message passing?
What is a pipe?
What is a named pipe?
What is a socket?
What is a signal?
What is TCP?
What is UDP?

### Intermediate

Compare shared memory and message passing.
Why does shared memory need synchronization?
Difference between anonymous pipe and named pipe?
How does ls | grep work internally?
Difference between TCP and UDP sockets?
What is a Unix domain socket?
What is a message queue?
Why are signals unsuitable for large data?
How can two processes communicate bidirectionally using pipes?
What IPC mechanism would you choose for a client-server system?

## 26. Quick Revision Summary

If you only have two minutes before an interview:
IPC = communication between processes.
Two main models: shared memory and message passing.
Shared memory = fast, needs synchronization.
Message passing = safer, more overhead.
Pipe = one-way byte stream.
Anonymous pipe = related processes.
Named pipe/FIFO = unrelated local processes.
Message queue = structured messages.
Socket = local or network endpoint.
TCP = reliable.
UDP = fast, unreliable.
Signal = notification only.

## 27. 10 Memory Points

Processes are isolated by default.
IPC lets processes communicate.
Shared memory is fast but unsafe without synchronization.
Message passing is structured but slower.
Pipes connect process input/output.
Named pipes work for unrelated local processes.
Message queues buffer structured messages.
Sockets work locally and across networks.
Signals are small notifications.
Choose IPC based on speed, scope, and complexity.
End of Chapter 12.

