---
lesson_id: OPERATING-SYSTEMS-CH01-L14
title: "System Calls"
chapter_id: OPERATING-SYSTEMS-CH01
course_id: OPERATING-SYSTEMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 30
order: 14
tags: "system-calls,user-mode,kernel-mode,linux,api"
original_slug: "os-system-calls"
---

**Summary.** Chapter 11: System Calls
**Prerequisites.** None recorded.

---

Overall importance: [MUST KNOW]
System calls are the fundamental bridge between your application and the operating system. If you are writing backend code, C/C++, or doing systems programming, you are using system calls constantly. Interviewers use this topic to test if you understand what actually happens "under the hood" when your code interacts with the OS.

## 1. Simple Introduction

In Chapter 1, we learned that applications run in User Space and the core OS runs in Kernel Space. We also learned that applications are not allowed to touch hardware directly for security and stability reasons.
But if your Python script wants to read a file, or your C++ program wants to allocate more memory, or your Java server wants to send data over a network... how do they actually do it if they aren't allowed to touch the hardware?
They must ask the Kernel for help.
The mechanism used to ask the Kernel for help is called a System Call.

## 2. What Is a System Call?

[MUST KNOW]

#### 1. What is it?

A system call (often abbreviated as syscall) is a programmatic way for a user-space application to request a service from the operating system kernel.

#### 2. Why do we need it?

We need it for protection and abstraction. If every programmer had to write code to physically spin a hard drive platter or send voltage to a network card, software development would be impossible. Furthermore, if apps had direct hardware access, a buggy app could crash the whole machine or steal data from other apps. The system call acts as a secure, controlled gateway.

#### 3. How does it work?

When an application makes a system call, it triggers a special software interrupt (often called a "trap"). The CPU pauses the application, switches from User Mode to Kernel Mode, executes the privileged kernel code, and then switches back to User Mode to return the result to the application.

#### 4. Where is it used?

Everywhere. Every time you open a file, print to the console, create a thread, or allocate memory, a system call is invoked under the hood.

#### 5. What is a simple real-world example?

Think of a high-end restaurant.
You (User Space App): You want a specific dish, but you aren't allowed in the kitchen.
The Waiter (System Call): You give your order to the waiter. The waiter walks through the restricted doors into the kitchen.
The Kitchen (Kernel Space): The chefs have access to the stoves, knives, and ingredients (Hardware). They prepare the food and hand it back to the waiter, who brings it to you.

#### 6. What does it look like technically?

In C/C++ on Linux, it looks like a normal function call, but at the assembly level, it involves placing arguments into specific CPU registers and executing a special instruction like syscall or int 0x80.

#### 7. What mistakes do beginners make?

Beginners often think system calls are just normal functions and don't realize they carry a heavy performance cost (context/mode switching). They also confuse standard library functions (like printf) with actual system calls (like write).

#### 8. What can an interviewer ask about it?

"What is the difference between a system call and an API/Library function?"
"What happens to the CPU when a system call is made?"
"Why are system calls considered slow/expensive?"

## 3. The Mechanics: User Mode to Kernel Mode

When you call a normal function in your code (like add(a, b)), the CPU just jumps to another memory address in your program. This is very fast.
When you make a system call, a much heavier process occurs:
The Trap: The application executes a trap instruction.
Mode Switch: The CPU hardware changes its privilege level from User Mode (Ring 3) to Kernel Mode (Ring 0).
Context Save: The OS saves the current state of the application (registers, program counter).
Execution: The kernel looks up the system call number in the System Call Table and executes the corresponding kernel function.
Return: The kernel restores the application's state, switches the CPU back to User Mode, and resumes the application.
Important Interview Distinction:
A Mode Switch (User to Kernel) is different from a Context Switch (Process A to Process B). A system call causes a mode switch. It only causes a context switch if the kernel decides to pause your process and schedule a different one while handling the request.

## 4. Common Categories of System Calls

Operating systems provide hundreds of system calls, but they generally fall into five main categories.

### 1. Process Control

fork(): Create a new process.
exec(): Load a new program into a process.
exit(): Terminate a process.
wait(): Wait for a child process to finish.

### 2. File Management

open(): Open a file and get a file descriptor.
read(): Read bytes from a file descriptor.
write(): Write bytes to a file descriptor.
close(): Close a file descriptor.

### 3. Device Management

ioctl(): Send specific control commands to a device (like ejecting a CD-ROM or changing screen resolution).
mmap(): Map a device or file directly into memory.

### 4. Information Maintenance

getpid(): Get the current process ID.
time(): Get the current system time.
chmod(): Change file permissions.

### 5. Communication

socket(): Create a network endpoint.
send() / recv(): Send and receive network data.
pipe(): Create a one-way communication channel between processes.

## 5. Deep Dive: Essential Linux System Calls

If you are interviewing for backend or systems roles, you must know these specific Linux system calls.

#### fork()

Creates an exact clone of the current process (the child). Both parent and child continue executing from the next line of code.
pid_t pid = fork();
if (pid == 0) {
    // I am the child
} else {
    // I am the parent
}

#### exec() (family of functions like execvp)

Replaces the current process's memory space with a brand new program. It does not create a new process; it overwrites the current one.
// Replaces current process with the 'ls' command
execvp("ls", args); 
// Code down here will NEVER run unless exec fails

#### open(), read(), write(), close()

The holy quartet of file I/O.
int fd = open("data.txt", O_RDONLY); // Syscall to open
char buffer[100];
read(fd, buffer, 100);               // Syscall to read
write(1, buffer, 100);               // Syscall to write to stdout (FD 1)
close(fd);                           // Syscall to close

## 6. System Call vs Library Function (API)

[MUST KNOW]
This is one of the most common interview traps.
When you write printf("Hello"); in C, are you making a system call? No. printf is a Library Function (part of the C Standard Library, glibc). It runs entirely in User Space.
However, eventually, the text needs to get to the screen. So, deep inside the printf code, it eventually calls the write() System Call to ask the kernel to output the bytes to the terminal.

#### Comparison Table

Real-world analogy: printf is you formatting your order nicely and handing it to the waiter. write is the waiter actually walking through the door into the kitchen.

## 7. The Cost of System Calls

[IMPORTANT]
System calls are not free. Because they require a mode switch, saving registers, and sometimes flushing CPU caches, they are significantly slower than normal function calls.
If your application makes millions of system calls per second for tiny tasks, the CPU will spend all its time switching between User Mode and Kernel Mode instead of doing actual work.

#### How do we optimize this?

Buffering. Instead of calling the write() system call every time you want to print a single character, the C library (printf) stores characters in a user-space buffer. When the buffer is full (e.g., 4 KB), it makes one single write() system call to send the whole block at once.

## 8. Common Mistakes Beginners Make


### Mistake 1: Thinking malloc() is a system call.

malloc() is a library function. It manages a pool of memory in User Space. It only calls the brk() or mmap() system calls when it needs to ask the OS for more raw memory from the heap.

### Mistake 2: Confusing API and System Call.

An API (like the POSIX C API) is a set of functions provided to the programmer. A system call is the actual entry point into the kernel. An API function might use zero, one, or multiple system calls to do its job.

### Mistake 3: Ignoring the return value of system calls.

System calls frequently fail (e.g., file doesn't exist, permission denied, disk full). They usually return -1 on failure and set a global variable called errno. Beginners often forget to check for -1, leading to silent bugs and security vulnerabilities.

## 9. Interview-Focused Points

Definition: System calls are the only way user-space apps can request kernel services.
Mode Switch: They trigger a transition from User Mode to Kernel Mode.
Performance: They are expensive due to context/mode switching overhead.
Library vs Syscall: printf is a library function; write is the system call.
Error Handling: Syscalls return -1 on error and set errno. Always check them in C/C++.
Process Creation: fork() duplicates, exec() replaces.
File I/O: open() returns a file descriptor (integer), which is then passed to read()/write().

## 10. Beginner Interview Questions


### Question 1: What is a system call?

Good answer:
A system call is a programmatic interface that allows a user-space application to request a privileged service from the operating system kernel, such as reading a file, allocating memory, or creating a process.

### Question 2: What is the difference between a system call and a normal function call?

Good answer:
A normal function call simply jumps to another memory address within the same user-space process. A system call triggers a software interrupt (trap) that forces the CPU to switch from User Mode to Kernel Mode, execute privileged OS code, and then switch back. This makes system calls much slower than normal functions.

### Question 3: Is printf a system call?

Good answer:
No, printf is a standard C library function that runs in user space. It formats the string and stores it in a buffer. When the buffer is full or flushed, the library internally calls the write() system call to actually send the data to the OS kernel.

### Question 4: Why are system calls considered expensive?

Good answer:
They are expensive because they require a mode switch from user to kernel space. This involves saving the current CPU state, changing privilege levels, potentially flushing hardware caches, and executing the kernel handler before reversing the process to return to the application.

## 11. Intermediate Interview Questions


### Question 5: Explain how fork() and exec() work together to run a new program in Linux.

Good answer:
When you type a command in the shell, the shell first calls fork() to create an exact clone of itself (a child process). Then, the child process calls exec() to replace its own memory image with the new program (like ls or python). The parent shell usually calls wait() to pause until the child finishes.

### Question 6: What happens if a system call fails? How do you handle it in C?

Good answer:
When a system call fails (e.g., trying to open a non-existent file), it typically returns -1. To find out exactly why it failed, the programmer must check the global errno variable (or use the perror() function), which contains a specific error code like ENOENT (No such file) or EACCES (Permission denied).

### Question 7: What is the difference between a Mode Switch and a Context Switch?

Good answer:
A mode switch happens when the CPU changes privilege levels (e.g., User Mode to Kernel Mode during a system call). The current process remains the same. A context switch happens when the OS pauses one process entirely, saves its state, and loads a completely different process onto the CPU. A system call always causes a mode switch, but only causes a context switch if the kernel decides to schedule a different process while handling the request.

## 12. Scenario-Based Questions


### Scenario 1: You are writing a high-frequency trading application in C++. You need to log millions of tiny messages per second to a file. You use the write() system call for every single message. The CPU usage spikes to 100%, but the actual logic is very simple. What is the problem?

Good answer:
The application is suffering from system call overhead. Making millions of individual mode switches into the kernel is choking the CPU. The fix is to implement user-space buffering: accumulate the log messages in a memory buffer and only invoke the write() system call when the buffer reaches a certain size (e.g., 4KB or 8KB), drastically reducing the number of kernel transitions.

### Scenario 2: A junior developer writes int fd = open("data.txt", O_RDONLY); read(fd, buffer, 100); but the program crashes or reads garbage. What did they forget?

Good answer:
They forgot to check the return value of the open() system call. If data.txt doesn't exist or permissions are denied, open() returns -1. Passing -1 as the file descriptor to read() will cause the read() system call to fail, leaving the buffer uninitialized (garbage data) or causing a segmentation fault if memory is improperly handled.

## 13. Quick Revision Summary

If you only have two minutes before an interview:
System Call: The bridge between User Space and Kernel Space.
Mode Switch: CPU changes from Ring 3 (User) to Ring 0 (Kernel).
Cost: Expensive due to state saving and privilege changing.
Library vs Syscall: printf (User space) calls write (Kernel space).
Categories: Process (fork), File (open), Device (ioctl), Network (socket).
Error Handling: Returns -1 on failure; check errno.
Optimization: Use buffering to reduce the number of system calls.

## 14. Key Takeaways

System calls are the strictly controlled gateways through which applications request hardware and OS resources.
They enforce system security by ensuring user programs never execute privileged CPU instructions directly.
The transition from User Mode to Kernel Mode is a "mode switch," which carries significant performance overhead.
Standard library functions (APIs) are wrappers that provide convenience and buffering, eventually invoking system calls under the hood.
Proper error handling of system calls (checking for -1 and errno) is mandatory for robust systems programming.

## 15. Common Mistakes (Recap)

Confusing standard library functions (like malloc or printf) with actual system calls (brk or write).
Assuming system calls are as fast as normal function calls.
Forgetting to check the return values of system calls for errors.
Confusing a mode switch (User to Kernel) with a context switch (Process A to Process B).
Making too many tiny system calls instead of using buffered I/O.

## 16. 10 Memory Points

Syscall = App asking Kernel for a service.
Triggers a Mode Switch (User -> Kernel).
Expensive operation (overhead).
printf = Library; write = Syscall.
fork = Clone process; exec = Replace process.
open returns a File Descriptor (integer).
Fails return -1.
Check errno for specific error details.
Buffering reduces syscall overhead.
Security: Prevents apps from touching hardware directly.
End of Chapter 11.

