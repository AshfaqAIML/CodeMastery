---
lesson_id: OPERATING-SYSTEMS-CH01-L06
title: "Operating System Introduction: What Is an OS?"
chapter_id: OPERATING-SYSTEMS-CH01
course_id: OPERATING-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 45
order: 6
tags: "operating-system,kernel,user-space,kernel-space,system-calls,introduction"
original_slug: "os-introduction"
---

**Summary.** Chapter 1: Operating System Introduction: What Is an OS?
**Prerequisites.** None recorded.

---


### Chapter 1 — What Is an Operating System?

Importance: [MUST KNOW]
This chapter builds the foundation for almost every Operating System interview topic. If you understand this chapter clearly, later topics like processes, memory, file systems, and system calls will become much easier.

## 1. Simple Introduction

Before we talk about Operating Systems, let us understand a very basic thing:

### What does a computer actually do?

At the simplest level, a computer does three things:
Takes input
Example: you type on a keyboard.
Processes the input
Example: the computer figures out which letter you pressed.
Produces output
Example: the letter appears on the screen.
That sounds simple, but inside the computer there are many hardware parts:
CPU
Memory
Keyboard
Mouse
Screen
Hard disk / SSD
Network card
Printer
Speakers
Each hardware part needs instructions to work.
Now imagine you write a program. Your program may want to:
Read a file
Print something
Use the network
Allocate memory
Open a camera
Play audio
Should every programmer directly control all hardware?
No.
That would be extremely difficult and dangerous.
This is where the Operating System comes in.

## 2. What Is an Operating System?

An Operating System, or OS, is the main system software that manages computer hardware and provides a controlled environment for applications to run.
In very simple words:
An Operating System is the manager between users/applications and computer hardware.
It sits between:
The user
The applications
The hardware

### Simple definition

An Operating System is a program that:
Controls hardware
Runs applications
Manages memory
Manages files
Handles input/output
Provides security
Makes the computer easy and safe to use
Examples:
Windows
macOS
Linux
Android
iOS

## 3. Why Do We Need an Operating System?

Imagine a computer without an operating system.
You want to run a music player.
The music player needs to talk to the sound card.
You want to open a browser.
The browser needs to talk to the network card.
You want to save a file.
Your text editor needs to talk to the disk.
If every application directly controls hardware, many problems happen.

### Problem 1: Hardware complexity

Every hardware device has its own rules.
Talking to a keyboard is different from talking to a disk.
Talking to a screen is different from talking to a printer.
If every programmer had to handle all hardware details, software development would become very hard.

### Problem 2: Resource conflict

Suppose two applications want to use the same printer at the same time.
Who decides which one goes first?
Suppose two applications want to use the same part of memory.
Who prevents them from destroying each other’s data?
We need a manager.
That manager is the OS.

### Problem 3: Security

Without an OS, one application could read another application’s private data.
A malicious program could access your keyboard, files, or network without permission.
The OS prevents unauthorized access.

### Problem 4: Convenience

You do not want to manually control disk sectors, screen pixels, CPU registers, or network chips.
The OS gives you simple interfaces:
Open a file by name
Print a document
Play audio
Connect to Wi-Fi
Run multiple apps together
So the OS exists because it makes computers:
Safe
Organized
Efficient
Easier to use
Able to run multiple programs

## 4. Real-World Analogy: The Restaurant

Think of a computer as a restaurant.
A customer does not go into the kitchen and start cooking.
The customer asks the waiter.
The waiter communicates with the kitchen.
The kitchen manager decides:
Which order is prepared first
Who uses the stove
How ingredients are shared
How to avoid chaos
Similarly:
Your application does not directly control hardware.
It asks the Operating System.
The OS decides how hardware resources are used.
This is one of the most useful mental models for Operating Systems.

## 5. What Happens Between a User and Hardware?

Let us understand the flow.
Suppose you open a text editor and type a document.
What happens?
You press a key.
The keyboard sends a signal to the computer.
The Operating System receives the input.
The OS understands which key was pressed.
The OS passes the information to the correct application.
The text editor updates the screen.
The OS helps display the output through graphics hardware.
So the user does not directly talk to hardware.
The OS sits in the middle.

## 6. Basic Diagram: User, OS, Hardware

A simple layered view:
+---------------------+
|        User         |
+---------------------+
          |
          v
+---------------------+
|    Applications     |
|  Browser, Editor,   |
|  Music Player, etc. |
+---------------------+
          |
          v
+---------------------+
|  Operating System   |
+---------------------+
          |
          v
+---------------------+
|       Hardware      |
| CPU, RAM, Disk, I/O |
+---------------------+
The application asks the OS.
The OS asks the hardware.
The hardware sends results back through the OS to the application.

## 7. What Is the Kernel?

Now we come to a very important interview term:

### Kernel

The kernel is the core part of the Operating System.
It is the part that has direct control over hardware.
If the OS is the restaurant manager, the kernel is the head chef who actually has authority inside the kitchen.
The kernel handles low-level tasks such as:
Managing processes
Managing memory
Handling device communication
Managing interrupts
Controlling access to hardware

### Important point

The Operating System is a broader term.
The kernel is the most important core part of the OS.
In many interview answers, you can say:
The kernel is the core component of the operating system that interacts directly with hardware.
Examples:
Linux has a Linux kernel.
Windows has the Windows NT kernel.
macOS uses the XNU kernel.

## 8. User Space and Kernel Space

This is a very common interview topic.
A computer system divides software into two main areas:
User space
Kernel space

### User space

User space is where normal applications run.
Examples:
Web browser
Text editor
Music player
Terminal
Game
These programs do not have full freedom to touch hardware directly.
Why?
Because if any program could freely change hardware or memory, the whole system could crash or become insecure.

### Kernel space

Kernel space is where the core OS code runs.
This part has special privileges.
It can:
Talk to hardware
Manage memory
Schedule processes
Handle system calls
Enforce security

### Diagram

+-----------------------------------+
|            USER SPACE             |
|                                   |
|  Browser   Editor   Music Player  |
+----------------+------------------+
                 |
                 | System Call
                 v
+-----------------------------------+
|           KERNEL SPACE            |
|                                   |
| Process Manager                   |
| Memory Manager                    |
| File System                       |
| Device Drivers                    |
+----------------+------------------+
                 |
                 v
+-----------------------------------+
|             HARDWARE              |
| CPU, RAM, Disk, Keyboard, Screen  |
+-----------------------------------+

## 9. Why Do We Have User Space and Kernel Space?

The main reason is protection.
If every application could directly execute privileged operations, then:
A buggy app could crash the whole computer.
A malicious app could steal data.
One app could overwrite another app’s memory.
Hardware could be misused.
So the CPU provides different modes of operation.
Usually:
User mode
Kernel mode

### User mode

Normal applications run in user mode.
They have limited power.
They cannot directly perform dangerous operations.

### Kernel mode

The OS kernel runs in kernel mode.
It has higher privilege.
It can perform restricted operations.

### Important interview phrase

User applications run in user mode, while the operating system kernel runs in kernel mode. This separation improves security and stability.

## 10. What Is a System Call?

If applications run in user space and hardware is managed by kernel space, how does an application ask the OS to do something?
It uses a system call.
A system call is a request from an application to the operating system for a service that requires kernel-level access.
Examples:
Open a file
Read from a file
Write to a file
Create a new process
Allocate memory
Send data over a network

### Simple analogy

A system call is like pressing a call button in a restaurant.
You cannot go into the kitchen and cook yourself.
You press a button and ask the staff.
Similarly:
An application cannot directly access hardware.
It makes a system call and asks the OS.

### Example

If a program wants to read a file:
Application: "I want to read file.txt"
        |
        | System call
        v
Operating System Kernel:
- Checks permission
- Accesses file system
- Talks to disk
- Returns data to application
This is a very important concept for interviews.
We will cover system calls in more detail later in the book.

## 11. Main Responsibilities of an Operating System

An OS does many things, but for interviews, focus on the major responsibilities.

### 1. Process management

A process is a program that is currently running.
The OS decides:
Which process uses the CPU
When a process starts
When a process stops
How processes share CPU time
How processes communicate
Example:
You can run a browser and music player at the same time.
The OS manages both.
Importance: [MUST KNOW]

### 2. Memory management

Programs need memory to run.
The OS manages:
Which process gets how much memory
Which memory is free
Which memory is being used
How to protect one process from another
Example:
Your browser should not accidentally overwrite the memory used by your text editor.
Importance: [MUST KNOW]

### 3. File management

The OS organizes data into files and folders.
It handles:
Creating files
Deleting files
Reading files
Writing files
Renaming files
Moving files
Permissions
Example:
When you save a photo, the OS decides how and where it is stored on the disk.
Importance: [MUST KNOW]

### 4. Device management

The OS manages hardware devices:
Keyboard
Mouse
Printer
Disk
Network card
Display
It uses special software called device drivers.
A device driver is software that helps the OS communicate with a specific hardware device.
Example:
A printer driver helps the OS understand how to talk to a particular printer.
Importance: [IMPORTANT]

### 5. Input/Output management

Input/Output means communication between the computer and outside devices.
Input examples:
Keyboard
Mouse
Microphone
Output examples:
Screen
Speakers
Printer
The OS manages these input and output operations.
Importance: [IMPORTANT]

### 6. Security and protection

The OS protects the system from:
Unauthorized users
Malicious software
Accidental memory corruption
Invalid resource access
It uses:
User accounts
Passwords
Permissions
Process isolation
Access control
Example:
One user should not be able to read another user’s private files unless permitted.
Importance: [IMPORTANT]

### 7. Resource management

A computer has limited resources:
CPU time
Memory
Disk space
Network bandwidth
Open file handles
The OS shares these resources fairly and efficiently.
Example:
If ten processes want CPU time, the OS schedules them.
Importance: [MUST KNOW]

## 12. Operating System as a Resource Manager

This is one of the most important interview definitions.
An Operating System is a resource manager that manages CPU, memory, files, and devices, and provides a convenient environment for users and applications.
If someone asks:
“What is the main role of an OS?”
You can answer:
The main role of an operating system is to manage hardware resources and provide a safe, convenient environment for applications to run.
This answer is simple and correct.

## 13. Operating System as an Interface

The OS also acts as an interface between user/application and hardware.
There are two common interfaces:

### Command-Line Interface

You type commands.
Example:
Linux terminal:
ls
This lists files.

### Graphical User Interface

You click icons and buttons.
Example:
Double-clicking a file icon to open it.
For interviews, remember:
The OS provides both a user interface and a programming interface.
The programming interface is mainly through system calls.

## 14. System Software vs Application Software

This is a basic but important comparison.

### System software

System software manages and controls computer hardware.
Examples:
Operating System
Device drivers
Utility software
Compilers, in some contexts

### Application software

Application software helps users perform specific tasks.
Examples:
Web browser
Text editor
Music player
Game
Calculator

### Comparison table

Interview importance: [IMPORTANT]

## 15. Types of Operating Systems

For interviews, do not memorize endless classifications. Understand the practical types.

### 1. Desktop operating systems

Used on personal computers.
Examples:
Windows
macOS
Linux distributions like Ubuntu
They focus on:
User interface
Running multiple applications
File management
Multimedia
Importance: [GOOD TO KNOW]

### 2. Server operating systems

Used on servers.
Examples:
Linux servers
Windows Server
FreeBSD
Servers usually handle:
Web requests
Databases
File sharing
Network services
They focus on:
Stability
Security
Networking
Multi-user support
Importance: [IMPORTANT]

### 3. Mobile operating systems

Used on phones and tablets.
Examples:
Android
iOS
They focus on:
Battery management
Touch input
Sensors
App sandboxing
Network connectivity
Importance: [GOOD TO KNOW]

### 4. Embedded operating systems

Used inside specialized devices.
Examples:
Smart TVs
Routers
Washing machines
Medical devices
Car systems
They are usually smaller and designed for specific tasks.
Importance: [GOOD TO KNOW]

### 5. Real-Time Operating Systems

A Real-Time Operating System, or RTOS, is used when tasks must complete within strict time limits.
Examples:
Industrial robots
Airplane control systems
Medical devices
Automotive systems
The key point is not just “fast”.
It is predictable timing.
Example:
If a car’s braking system must respond within 5 milliseconds, the OS must guarantee that timing.
Importance: [GOOD TO KNOW]

## 16. Basic Examples: Linux, Windows, macOS


### Windows

Windows is a popular desktop operating system.
Common uses:
Personal computers
Office work
Gaming
Enterprise desktops
Interview relevance:
You may be asked about processes, services, file paths, and permissions.
Example Windows path:
C:\Users\Alice\Documents\notes.txt

### macOS

macOS is Apple’s desktop operating system.
It is Unix-like, meaning it has many concepts similar to Unix/Linux systems.
Example macOS path:
/Users/Alice/Documents/notes.txt

### Linux

Linux is very important for backend and system interviews.
Many servers run Linux.
Common Linux concepts:
Files
Permissions
Processes
Shell
Pipes
File descriptors
Example Linux path:
/home/alice/notes.txt
Linux example command:
ls
This lists files in the current directory.
Another example:
ps
This shows process information.
We will cover practical Linux commands later in the book.
Interview importance: [MUST KNOW]

## 17. What Is a File System?

We will cover file systems deeply later, but you should know the basic idea now.
A file system is the way an operating system organizes files on storage.
It decides:
How files are named
How files are stored
How folders are organized
How permissions work
How data is located on disk
Example:
When you save a file named resume.pdf, the file system stores it in a way that the OS can find later.
Importance: [IMPORTANT]

## 18. What Is a Process?

We will cover processes deeply in Chapter 2, but for now:
A process is a program in execution.
Example:
python script.py is a program file.
When you run it, the operating system creates a process.
The process includes:
The program code
Its current activity
Its memory
Its CPU state
Its resources
Importance: [MUST KNOW]

## 19. What Is Memory?

For this chapter, you only need the basic idea.
Memory is where the computer temporarily stores data and instructions that are being used.
The most common type is RAM.
RAM means Random Access Memory.
RAM is fast temporary storage.
When you open a browser, the OS loads parts of the browser into memory so the CPU can use them quickly.
Importance: [MUST KNOW]

## 20. What Is the CPU?

The CPU is the processor.
It executes instructions.
Example instructions:
Add two numbers
Compare two values
Move data
Jump to another instruction
The OS manages how different processes share the CPU.
Importance: [MUST KNOW]

## 21. What Are Devices?

Devices are hardware components connected to the computer.
Examples:
Keyboard
Mouse
Printer
Disk
Network card
The OS manages devices through drivers.
Importance: [IMPORTANT]

## 22. What Happens When You Turn On a Computer?

This is a common beginner interview question.
You do not need extremely low-level BIOS/UEFI details for most interviews. Just understand the high-level flow.
When you turn on a computer:
Hardware powers on.
Firmware performs basic startup checks.
Bootloader starts loading the operating system.
The OS kernel is loaded into memory.
The kernel initializes hardware and essential services.
The login screen or desktop appears.
Simple answer for interviews:
When a computer starts, firmware initializes hardware and loads a bootloader. The bootloader loads the operating system kernel into memory. The kernel then initializes devices and starts essential system services.
Importance: [GOOD TO KNOW]

## 23. Why Is the OS Important for Interviews?

Many interviewers ask Operating System questions because OS knowledge shows that you understand what happens beneath your code.
For example:
Why does my program slow down?
Why does a web server handle thousands of requests?
What happens when I create a thread?
Why does memory leak cause problems?
How do two programs communicate?
What is a deadlock?
Why does CPU scheduling matter?
Even if you are a frontend developer, backend developer, mobile developer, or data engineer, OS fundamentals help you reason about performance, concurrency, memory, and system behavior.

## 24. Important Terms

Here are the key terms from this chapter.

## 25. Common Mistakes Beginners Make


### Mistake 1: Thinking the OS is only the graphical interface

Many beginners think the OS is just the desktop, icons, and settings.
But the OS includes much more:
Kernel
Memory management
Process management
File systems
Device drivers
Security mechanisms
The graphical interface is only one visible layer.

### Mistake 2: Confusing OS and kernel

The kernel is part of the OS, but the OS is broader.
The OS may include:
Kernel
System libraries
User interface
Utilities
Services
The kernel is the core component that directly manages hardware.

### Mistake 3: Thinking applications directly control hardware

Usually, applications do not directly control hardware.
They ask the OS.
The OS provides safe and controlled access.

### Mistake 4: Thinking system calls and normal functions are the same

A normal library function may run entirely in user space.
A system call enters the kernel to request a privileged service.
Some library functions internally use system calls.
We will explain this properly in the System Calls chapter.

### Mistake 5: Thinking only servers need OS knowledge

Even if you write simple applications, OS knowledge helps you understand:
Performance
Memory usage
Concurrency
File handling
Networking
Debugging

## 26. Interview-Focused Points

Before answering OS interview questions, remember these key points:
The OS is a resource manager.
The OS is also an interface between user/application and hardware.
The kernel is the core part of the OS.
User space is for normal applications.
Kernel space is for core OS operations.
System calls allow applications to request kernel services.
The OS manages processes, memory, files, devices, and security.
The separation between user mode and kernel mode improves safety.
Linux is very important for backend and system interviews.
Do not give overly academic answers; give practical, clear answers.

## 27. Beginner Interview Questions


### Question 1: What is an operating system?

Good answer:
An operating system is system software that manages computer hardware and provides a controlled environment for applications to run. It manages processes, memory, files, devices, and security.

### Question 2: Why do we need an operating system?

Good answer:
We need an operating system because it manages hardware resources, prevents conflicts between programs, provides security, and gives applications a simple way to use hardware through system calls.

### Question 3: What is a kernel?

Good answer:
A kernel is the core part of the operating system. It directly interacts with hardware and manages important resources such as CPU, memory, processes, and devices.

### Question 4: What is the difference between user space and kernel space?

Good answer:
User space is where normal applications run. Kernel space is where the core operating system runs. Applications cannot directly access hardware; they must ask the kernel through system calls.

### Question 5: What is a system call?

Good answer:
A system call is a request made by an application to the operating system kernel for a service such as reading a file, creating a process, or allocating memory.

### Question 6: Is the operating system a program?

Good answer:
Yes, the operating system is software. More precisely, it is a collection of system software, and the kernel is its core component.

### Question 7: Give examples of operating systems.

Good answer:
Windows, macOS, Linux, Android, and iOS are examples of operating systems.

### Question 8: What is the difference between system software and application software?

Good answer:
System software manages the computer system, such as the operating system and device drivers. Application software helps users perform tasks, such as a browser or text editor.

## 28. Intermediate Interview Questions


### Question 9: What happens when an application wants to read a file?

Good answer:
The application makes a system call to request file access. The operating system checks permissions, accesses the file system, communicates with the storage device if needed, and returns the data to the application.

### Question 10: Why do we have user mode and kernel mode?

Good answer:
User mode limits normal applications so they cannot directly perform dangerous operations. Kernel mode allows trusted operating system code to manage hardware and protected resources. This separation improves security and stability.

### Question 11: Can an application directly access hardware?

Good answer:
Normally, no. Applications request hardware access through the operating system using system calls. Some specialized programs may have direct access in controlled situations, but general-purpose operating systems prevent direct hardware access for safety.

### Question 12: What is the role of device drivers?

Good answer:
Device drivers are software components that allow the operating system to communicate with specific hardware devices, such as printers, network cards, or graphics cards.

### Question 13: Why is Linux important for backend interviews?

Good answer:
Many servers run Linux, and backend engineers often work with processes, files, permissions, networking, memory, and shell commands. Linux provides a practical environment where many OS concepts are visible and frequently used.

### Question 14: What is the difference between an OS and a bootloader?

Good answer:
A bootloader starts the operating system by loading the kernel into memory. The operating system then manages the system after it is running.

### Question 15: What are the major resources managed by an OS?

Good answer:
The major resources managed by an OS are CPU, memory, files, devices, processes, and network resources.

## 29. Scenario-Based Explanation

Suppose you double-click a browser icon.
What does the OS do?
It loads the browser program from disk into memory.
It creates a process or processes for the browser.
It allocates memory for the browser.
It gives the browser CPU time.
It handles keyboard and mouse input for the browser.
It draws the browser window using graphics support.
It manages network access if the browser opens a webpage.
It protects the browser from interfering with other processes.
This is why the OS is called a resource manager.

## 30. Simple Mental Model

Remember this:
User
  -> Application
      -> Operating System
          -> Hardware
And this:
Application in User Space
  -> System Call
      -> Kernel
          -> Hardware
If you remember these two diagrams, you already understand the main idea of this chapter.

## 31. Memory Trick

Use this trick:

### OS = “Our Supervisor”

The OS supervises:
Processes
Memory
Files
Devices
Security
Or remember:

### KERNEL = “Core Controller”

Core part of OS
Controls hardware access
Manages critical resources

## 32. Key Takeaways

An Operating System is the manager between users/applications and hardware.
It makes computers safe, convenient, and efficient.
The kernel is the core part of the OS that directly manages hardware.
User space is where normal applications run.
Kernel space is where core OS code runs.
User mode is limited; kernel mode is privileged.
System calls allow applications to request kernel services.
The OS manages processes, memory, files, devices, and security.
System software manages the computer; application software performs user tasks.
Linux, Windows, and macOS are common OS examples relevant to interviews.

## 33. Common Mistakes

Thinking the OS is only the desktop interface.
Confusing the whole OS with only the kernel.
Thinking applications directly control hardware.
Forgetting that system calls enter the kernel.
Ignoring Linux for backend interviews.
Giving overly theoretical answers instead of clear practical answers.

## 34. Interview Questions


### Beginner

What is an operating system?
Why do we need an OS?
What is a kernel?
What is user space?
What is kernel space?
What is a system call?
What is system software?
What is application software?
Give examples of operating systems.
What is a file system?

### Intermediate

What happens when an application reads a file?
Why do we separate user mode and kernel mode?
Can applications directly access hardware? Why or why not?
What is the role of device drivers?
Why is Linux important in backend interviews?
What resources does an OS manage?
What is the difference between OS and kernel?
What happens when a computer boots?
How does the OS help multiple applications run together?
Why is the OS called a resource manager?

## 35. Quick Revision Summary

If you only have two minutes before an interview, remember this:
OS = manager between applications and hardware.
Kernel = core OS component.
User space = normal apps.
Kernel space = core OS.
System call = app asking OS for help.
OS manages CPU, memory, files, devices, and security.
System software = OS, drivers, utilities.
Application software = browser, editor, games.
Linux is highly important for backend/system interviews.
The main reason OS exists is safe and efficient resource management.

## 36. 10 Memory Points

An Operating System manages hardware and applications.
The kernel is the core part of the OS.
User space is for normal applications.
Kernel space is for privileged OS operations.
System calls connect user applications to the kernel.
The OS manages processes.
The OS manages memory.
The OS manages files and devices.
User mode and kernel mode protect the system.
Linux is extremely important for backend interviews.
End of Chapter 1.

