---
lesson_id: OPERATING-SYSTEMS-CH01-L11
title: "Processes and Programs"
chapter_id: OPERATING-SYSTEMS-CH01
course_id: OPERATING-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 40
order: 11
tags: "processes,programs,process-states,pcb,fork,context-switch"
original_slug: "os-processes"
---

**Summary.** Chapter 2: Processes and Programs
**Prerequisites.** None recorded.

---


### Chapter 2 — Processes and Programs

Overall importance: [MUST KNOW]
Processes are one of the most important Operating System topics for interviews. Many questions about CPU scheduling, threads, synchronization, deadlocks, and Linux commands are connected to processes.

## 1. Simple Introduction

In Chapter 1, we learned that the Operating System manages hardware and allows applications to run.
Now we need to answer a very important question:
When you run a program, what exactly happens inside the computer?
For example, you write this Python code:
print("Hello")
You save it as:
hello.py
Then you run:
python hello.py
The program prints:
Hello
But from the Operating System’s point of view, something important happened:
The OS created a process.
This chapter teaches the difference between a program and a process, how processes are created, how they change state, and how the OS manages them.

## 2. Program vs Process

This is one of the most common Operating System interview questions.

### What is a program?

A program is a file containing instructions.
It is usually stored on disk.
Example:
calculator.exe
or
hello.py
A program by itself is passive.
It is just code sitting on storage.
It does not do anything until it is executed.

### What is a process?

A process is a program in execution.
When you run a program, the Operating System creates a process.
A process is active.
It has:
The program code
Current instruction being executed
CPU registers
Memory
Stack
Data
Open files
Permissions
Process ID

### Simple analogy

Think of a recipe.
A recipe on paper does nothing by itself.
Cooking is the active process.
Similarly:
A program file does nothing by itself.
When it runs, it becomes a process.

### Interview definition

A program is a passive file containing instructions, while a process is an active instance of that program during execution.
Importance: [MUST KNOW]

## 3. Program vs Process: Comparison Table


## 4. Why Do We Need Processes?

Why does the OS not just run code directly?
Because modern computers run many applications at the same time.
You may have:
Browser
Music player
Code editor
Terminal
Antivirus
Each running application needs its own execution environment.
The OS uses processes to provide:
Isolation
One process should not corrupt another process.
Resource management
Each process needs CPU time and memory.
Security
Processes should not read each other’s private data without permission.
Multitasking
The OS can switch between processes quickly.
Tracking
The OS can monitor and control running programs.
So a process is the OS’s way of managing running programs.

## 5. What Is Inside a Process?

A process is not just code.
When a process runs, it contains several parts.

### 1. Program code

This is the instructions of the program.
Example:
x = 5
y = 10
print(x + y)

### 2. Program counter

The program counter tells the CPU which instruction to execute next.
Think of it as a bookmark in a book.
If the program is at line 10, the program counter points to line 10.

### 3. Registers

Registers are very small, very fast storage locations inside the CPU.
They hold temporary values needed by the CPU.
Example:
Current calculation result
Memory address being used
Status flags

### 4. Stack

The stack stores function calls, local variables, and return addresses.
Example:
def add(a, b):
    return a + b

result = add(2, 3)
When add is called, the process uses stack memory for that function call.

### 5. Heap

The heap is memory used for dynamic allocation.
This means memory that can be requested while the program is running.
Example in C:
int *p = malloc(100);
Here, 100 bytes are allocated dynamically from the heap.
In Python, many objects are also allocated in heap-like memory, but you usually do not manage it manually.

### 6. Data section

This stores global and static variables.
Example in C:
int counter = 0;

### Simple process memory layout

+----------------------+
|        Stack         |
| Function calls and   |
| local variables      |
+----------------------+
|          |           |
|          v           |
|                      |
|          ^           |
|          |           |
+----------------------+
|         Heap         |
| Dynamic memory       |
+----------------------+
|   Global/Static Data |
+----------------------+
|       Code/Text      |
| Program instructions |
+----------------------+
For interviews, you do not need extremely deep low-level detail yet, but you should know these terms.
Importance: [IMPORTANT]

## 6. Process ID

Every process has a unique identifier called a Process ID, or PID.
Example:
PID 1234
PID 1235
PID 1236
The PID helps the OS track processes.
Example in Linux:
ps
This command shows running processes.
A simplified output may look like this:
PID TTY          TIME CMD
 1023 pts/0    00:00:00 bash
 1201 pts/0    00:00:00 python
Here:
1023 is the PID of the bash process.
1201 is the PID of the Python process.
If you want to stop a process, you may use its PID:
kill 1201
This asks the OS to terminate process 1201.
Importance: [MUST KNOW]

## 7. Process Lifecycle

A process does not stay in the same condition forever.
It changes state during its lifetime.
For example:
It is created.
It waits for CPU.
It runs.
It may wait for input.
It may run again.
It terminates.
This is called the process lifecycle.

## 8. Process States

This is a very important interview topic.
A process can be in different states.
The basic five-state model is:
New
Ready
Running
Waiting / Blocked
Terminated
Importance: [MUST KNOW]

### 1. New

The process is being created.
Example:
You run:
python app.py
The OS starts creating a process for it.
At this point, the process is in the new state.

### 2. Ready

The process is ready to run and is waiting for the CPU.
It has everything it needs except CPU time.
Example:
Your music player is ready to play, but the CPU is busy with another process.

### 3. Running

The process is currently executing on the CPU.
Only one process can run on one CPU core at a time.
If there are multiple CPU cores, multiple processes can run at the same time.
But for a single core, only one process is running at any exact moment.

### 4. Waiting / Blocked

The process cannot continue until something happens.
Examples:
Waiting for keyboard input
Waiting for a file to be read
Waiting for network data
Waiting for a timer
This state is also called blocked.
Important point:
A waiting process is not using the CPU.
It is waiting for an event.

### 5. Terminated

The process has finished execution.
It may terminate because:
It completed normally
It encountered an error
It was killed by the user
It was killed by the OS

## 9. Process State Diagram

+-----------+
                 |   New     |
                 +-----+-----+
                       |
                       | admitted
                       v
                 +-----------+       CPU allocated      +-----------+
                 |   Ready   | -----------------------> |  Running  |
                 +-----+-----+                          +-----+-----+
                       ^                                      |
                       |                                      |
                       | CPU taken away                     |
                       |                              I/O or event wait
                       |                                      |
                       |                                      v
                       |                                +-----------+
                       +--------------------------------| Waiting/  |
                             event completed            | Blocked   |
                                                        +-----+-----+
                                                              |
                                                              | process finished
                                                              v
                                                        +-----------+
                                                        | Terminated|
                                                        +-----------+
Explanation:
New → Ready: OS accepts the process.
Ready → Running: CPU is given to the process.
Running → Ready: CPU is taken away so another process can run.
Running → Waiting: process needs to wait for I/O or an event.
Waiting → Ready: the event completes.
Running → Terminated: process finishes.

## 10. Ready vs Waiting: Very Common Interview Confusion

Many beginners confuse ready and waiting.

### Ready

The process can run now.
It only needs the CPU.
Example:
A game is loaded in memory and ready to run, but the CPU is busy.

### Waiting / Blocked

The process cannot run even if it gets the CPU.
It is waiting for something else.
Example:
A program is waiting for the user to type something.
Giving it the CPU will not help until the input arrives.

### Simple rule

Interview importance: [MUST KNOW]

## 11. Process Control Block

The OS must keep information about every process.
This information is stored in a data structure called the Process Control Block, or PCB.

### What is a PCB?

A PCB is a record maintained by the OS for each process.
It contains details such as:
Process ID
Process state
Program counter
CPU registers
Memory information
Open files
Owner user
Priority
CPU time used
Parent process ID

### Analogy

Think of a hospital patient record.
Each patient has a file containing:
Patient ID
Current condition
Medical history
Assigned doctor
Treatment status
Similarly, each process has a PCB containing its current information.

### Why is the PCB important?

The OS uses the PCB to:
Track the process
Schedule the process
Save state during context switching
Restore state when the process runs again
Terminate the process cleanly
Importance: [MUST KNOW]

## 12. What Is Stored in the PCB?

Here is a beginner-friendly table.
Interview answer:
The Process Control Block is a data structure used by the operating system to store all information needed to manage a process, such as PID, state, registers, program counter, memory details, and open files.

## 13. Process Creation

How does a new process start?
Usually, one process creates another.
The creating process is called the parent process.
The created process is called the child process.
Example:
Shell process
   |
   | creates
   v
Python process
When you type a command in a Linux terminal:
python app.py
The shell creates a child process to run the command.
Importance: [IMPORTANT]

## 14. Parent and Child Processes


### Parent process

A parent process creates another process.

### Child process

A child process is created by another process.
A child can create its own child.
Example:
Process A
   |
   +-- Child B
         |
         +-- Child C
Here:
A is parent of B.
B is parent of C.
B is child of A.

### Why parent-child relationship matters

The OS tracks relationships between processes.
This helps with:
Process termination
Resource cleanup
Waiting for child completion
Sending signals
Debugging

## 15. Process Creation in Unix/Linux: fork and exec

This is a common interview topic.
In Unix-like systems such as Linux, process creation often uses two important concepts:
fork
exec
Do not worry if these look new. We will explain them simply.

### fork

fork creates a new process.
The new process is almost a copy of the parent process.
Example idea:
pid_t pid = fork();
After fork, there are two processes:
Parent process
Child process
Both continue execution from the point after fork.
But they get different return values.
Simplified behavior:
In parent: fork returns child PID
In child: fork returns 0
This allows the program to know whether it is the parent or child.

### Simple conceptual example

#include <stdio.h>
#include <unistd.h>

int main() {
    pid_t pid = fork();

    if (pid == 0) {
        printf("I am the child\n");
    } else {
        printf("I am the parent\n");
    }

    return 0;
}
Possible output order may vary, but conceptually:
One process prints:
I am the child
The other prints:
I am the parent
Important interview point:
After fork, both parent and child execute the code after fork. The child is a copy, but it has its own PID and separate execution.

### exec

exec replaces the current process image with a new program.
Example:
A shell creates a child using fork.
Then the child uses exec to run the requested program.
Conceptual flow:
Shell
  |
  +-- fork creates child
        |
        +-- exec replaces child with new program
Example command:
ls
Simplified steps:
Shell process is running.
Shell calls fork to create a child.
Child calls exec to run ls.
The child becomes the ls process.
Importance: [IMPORTANT]

## 16. Process Termination

A process can end in several ways.

### 1. Normal termination

The process finishes its work.
Example:
print("Done")
Program completes normally.

### 2. Error termination

The process crashes due to an error.
Examples:
Divide by zero
Invalid memory access
Missing file
Unhandled exception

### 3. Killed by another process or user

In Linux, you can terminate a process using:
kill PID
Example:
kill 1201
This sends a signal asking the process to terminate.
A stronger termination command is:
kill -9 1201
This forcefully kills the process.

### 4. Terminated by the OS

The OS may terminate a process if:
The process violates security rules
The system is out of resources
The process is misbehaving
Importance: [IMPORTANT]

## 17. Exit Status

When a process finishes, it usually returns an exit status.
Common convention:
0 means success
non-zero means error
Example in Linux shell:
echo $?
This prints the exit status of the previous command.
If the previous command succeeded, you often see:
0
If it failed, you may see a non-zero number.
Importance: [GOOD TO KNOW]

## 18. Zombie and Orphan Processes

These are frequently asked in Linux-oriented interviews.
Importance: [GOOD TO KNOW]

### Zombie process

A zombie process is a child process that has finished execution, but its parent has not yet read its exit status.
The child is dead, but an entry remains in the process table.
Analogy:
A student has graduated, but the school has not updated the record yet.
The record still exists temporarily.

#### Why is this a problem?

A few zombies are usually harmless.
But many zombies can waste process table entries.

#### How are zombies removed?

When the parent reads the child’s exit status, the zombie is removed.
If the parent never reads it, the OS eventually cleans it up when the parent terminates.

### Orphan process

An orphan process is a process whose parent has terminated before it.
The child is still running, but its parent is gone.
In Unix-like systems, orphan processes are usually adopted by a special system process.
Traditionally:
init
On modern Linux:
systemd
or another init-like process.
Example:
Parent A creates Child B
Parent A terminates
Child B is still running
Child B becomes orphan
Init/systemd adopts Child B

## 19. Context Switching

This is another [MUST KNOW] topic.
Modern computers run many processes.
But one CPU core can execute only one process at a time.
So how do many processes appear to run together?
The OS switches between them very quickly.
This is called context switching.

### What is context switching?

Context switching is the action of stopping one process on the CPU and starting another.
To do this, the OS must:
Save the state of the current process.
Load the state of the next process.
Start executing the next process.
The saved state is stored in the PCB.

### Analogy

Imagine one teacher helping multiple students.
The teacher helps Student A for a few minutes.
Then the teacher pauses Student A’s work, remembers where they stopped, and helps Student B.
Later, the teacher returns to Student A and continues from the saved point.
That pause-and-resume action is like context switching.

## 20. Why Does Context Switching Happen?

Context switching can happen because:
The current process used its allowed CPU time.
A higher-priority process needs the CPU.
The current process is waiting for I/O.
The current process makes a blocking system call.
An interrupt occurs.
Example:
A process asks the disk to read a file.
Disk reading is slow compared to CPU.
Instead of waiting uselessly, the OS switches to another process.

## 21. Context Switch Diagram

Process A running
     |
     | time expires or I/O needed
     v
Save state of Process A into PCB A
     |
     v
Load state of Process B from PCB B
     |
     v
Process B running
Later:
Save state of Process B into PCB B
     |
     v
Load state of Process A from PCB A
     |
     v
Process A running

## 22. Is Context Switching Free?

No.
Context switching has overhead.
The CPU spends time doing work that is not directly part of your application.
It must:
Save registers
Update PCB
Change memory mapping
Load new process state
Possibly flush or update caches
So too many context switches can reduce performance.
Interview answer:
Context switching enables multitasking, but it has overhead because the OS must save and restore process state. Excessive context switching can reduce CPU efficiency.
Importance: [MUST KNOW]

## 23. Context Switch vs Mode Switch

This is a common subtle interview question.
We will cover comparisons later in the book, but here is the basic idea.

### Context switch

Switches from one process to another.
Example:
Browser process -> Music player process

### Mode switch

Switches between user mode and kernel mode within the same process.
Example:
Application user mode -> kernel mode for system call -> back to user mode
So:
Context switch changes the process.
Mode switch changes privilege level.
Importance: [GOOD TO KNOW]

## 24. CPU Burst and I/O Burst

Processes do different types of work.
Sometimes they use the CPU.
Sometimes they wait for input/output.

### CPU burst

A CPU burst is a period where the process mainly uses the CPU.
Example:
Calculating a large sum
Compressing a file
Encoding video
Sorting a large array

### I/O burst

An I/O burst is a period where the process mainly waits for input/output.
Examples:
Reading from disk
Waiting for keyboard input
Waiting for network response
Writing to a file

### CPU-bound process

A process that spends most of its time using the CPU.
Example:
Video encoding.

### I/O-bound process

A process that spends most of its time waiting for I/O.
Example:
A web server waiting for network requests.
Importance: [IMPORTANT]

## 25. Example: CPU-Bound vs I/O-Bound

Imagine two processes.

### Process A: CPU-bound

It calculates prime numbers.
It rarely waits for disk or network.
It wants long CPU time.

### Process B: I/O-bound

It waits for user input.
It spends a lot of time blocked.
The OS can use the CPU for Process A while Process B waits.
This improves overall CPU utilization.
This idea is very important for CPU scheduling.

## 26. Multiprogramming and Multitasking

You may hear these terms in interviews.

### Multiprogramming

Running multiple programs in memory so the CPU can switch between them.
The goal is to keep the CPU busy.
If one program waits for I/O, another program can use the CPU.

### Multitasking

A more user-visible form of multiprogramming where multiple tasks appear to run at the same time.
Example:
You listen to music while browsing the internet.
On a single CPU core, the OS switches rapidly between processes.
On multiple CPU cores, some processes can truly run at the same time.
Importance: [GOOD TO KNOW]

## 27. Practical Example: Running a Python Script

Suppose you have:
import time

print("Start")
time.sleep(5)
print("End")
When you run it:
python sleep_example.py
What happens?
Shell asks OS to run Python.
OS creates a process.
Process starts executing.
It prints Start.
It calls time.sleep(5).
The process waits for the timer.
The OS may switch to another process while waiting.
After 5 seconds, the process becomes ready again.
It prints End.
The process terminates.
This shows that a process can move through multiple states.

## 28. Useful Linux Commands for Processes

You do not need to memorize many commands now, but these are very useful.

### View current processes

ps
More detailed:
ps -ef

### Monitor processes in real time

top
or on many systems:
htop

### Kill a process

kill PID
Force kill:
kill -9 PID

### View process tree

pstree
These commands connect OS theory to real systems.
Interview importance: [IMPORTANT]

## 29. Important Terms


## 30. Common Mistakes Beginners Make


### Mistake 1: Saying program and process are the same

They are not.
A program is a file.
A process is a running instance.

### Mistake 2: Thinking ready and waiting are the same

Ready means the process can run if it gets the CPU.
Waiting means the process cannot proceed even if it gets the CPU.

### Mistake 3: Thinking context switching is free

Context switching takes time.
Too many context switches can hurt performance.

### Mistake 4: Forgetting the PCB

The OS needs the PCB to manage and switch processes.
Without PCB, the OS would not know how to resume a process.

### Mistake 5: Thinking a child process is just another function call

A child process is a separate process.
It has its own PID and execution context.

### Mistake 6: Confusing zombie and orphan

Zombie:
Child finished, parent has not read its exit status.
Orphan:
Parent finished, child is still running.

## 31. Interview-Focused Points

For interviews, remember:
A program is passive; a process is active.
A process includes code, data, registers, stack, heap, and OS resources.
Every process has a PID.
The OS stores process information in the PCB.
Basic process states: new, ready, running, waiting, terminated.
Ready means waiting for CPU.
Waiting means waiting for an event.
Context switching saves and restores process state.
Context switching has overhead.
fork creates a child process in Unix/Linux.
exec replaces the process image with a new program.
CPU-bound processes use CPU heavily; I/O-bound processes wait for I/O.

## 32. Beginner Interview Questions


### Question 1: What is the difference between a program and a process?

Good answer:
A program is a passive file containing instructions, while a process is an active instance of a program during execution. A process has its own memory, registers, process ID, and state.

### Question 2: What is a process?

Good answer:
A process is a running instance of a program managed by the operating system. It contains the program code, current execution state, memory, registers, and allocated resources.

### Question 3: What is a PID?

Good answer:
PID stands for Process ID. It is a unique number assigned by the operating system to identify a process.

### Question 4: What are the basic states of a process?

Good answer:
The basic process states are new, ready, running, waiting or blocked, and terminated.

### Question 5: What is the difference between ready and waiting?

Good answer:
A ready process is waiting for the CPU. A waiting or blocked process is waiting for some event such as I/O completion, so it cannot run even if the CPU is available.

### Question 6: What is a PCB?

Good answer:
A PCB, or Process Control Block, is a data structure used by the operating system to store information about a process, such as PID, state, program counter, registers, memory details, and open files.

### Question 7: What is context switching?

Good answer:
Context switching is the process of saving the state of the currently running process and loading the state of another process so the CPU can switch between them.

### Question 8: What is the difference between parent and child processes?

Good answer:
A parent process creates another process. The created process is called the child process. The OS tracks their relationship using process IDs.

## 33. Intermediate Interview Questions


### Question 9: What happens when you run a command in Linux?

Good answer:
The shell interprets the command, asks the operating system to create a new process, often using fork, and then the child process uses exec to run the requested program.

### Question 10: What does fork return?

Good answer:
In the parent process, fork returns the child’s PID. In the child process, it returns 0. If it fails, it returns a negative value.

### Question 11: What is the difference between fork and exec?

Good answer:
fork creates a new process as a copy of the current process. exec replaces the current process image with a new program.

### Question 12: What is a zombie process?

Good answer:
A zombie process is a child process that has finished execution but still has an entry in the process table because the parent has not yet read its exit status.

### Question 13: What is an orphan process?

Good answer:
An orphan process is a process whose parent has terminated. In Unix-like systems, it is usually adopted by an init-like process.

### Question 14: Why is context switching not free?

Good answer:
Context switching requires saving registers, updating the PCB, changing memory mappings, and restoring the next process state. This uses CPU time and may affect cache performance.

### Question 15: What is the difference between CPU-bound and I/O-bound processes?

Good answer:
A CPU-bound process spends most of its time using the CPU, while an I/O-bound process spends most of its time waiting for input/output operations such as disk or network access.

### Question 16: Can two processes have the same PID at the same time?

Good answer:
No. Each active process has a unique PID at a time. After a process terminates, its PID may be reused later.

### Question 17: What information is stored in a PCB?

Good answer:
A PCB stores process ID, process state, program counter, CPU registers, memory information, open files, priority, CPU usage, and parent process information.

## 34. Scenario-Based Questions


### Scenario 1: You open a terminal and run python app.py. What happens?

Good answer:
The terminal shell asks the operating system to create a new process. In Unix-like systems, the shell may fork a child process, and the child may exec the Python interpreter. The OS assigns a PID, allocates memory, loads the program, and schedules it for execution.

### Scenario 2: A process requests data from disk. What may happen?

Good answer:
The process may move from running to waiting because disk I/O is slow. The OS can switch to another ready process. When the disk operation completes, the waiting process becomes ready again.

### Scenario 3: A child process finishes but the parent does not call wait. What can happen?

Good answer:
The child can become a zombie because its exit status has not been collected by the parent.

## 35. Simple Diagram Summary

Program on disk
      |
      | executed
      v
Process created
      |
      v
PCB created
      |
      v
Process moves through states:
New -> Ready -> Running -> Waiting -> Ready -> Running -> Terminated

## 36. Memory Trick

Remember:

### PROCESS = “Program Running Under CPU Control”

And for states:

### N-R-R-W-T

New
Ready
Running
Waiting
Terminated
For PCB:

### “PID State PC Reg Mem Files”

PID
State
Program Counter
Registers
Memory info
Files

## 37. Key Takeaways

A program is a passive file; a process is an active running instance.
Every process has a unique PID.
The OS manages processes using the Process Control Block.
A process changes states during its lifecycle.
Ready means waiting for CPU.
Waiting means waiting for an event.
Context switching allows multitasking but has overhead.
Parent and child processes are related by creation.
In Unix/Linux, fork creates a process and exec runs a new program.
CPU-bound processes use CPU heavily; I/O-bound processes wait for I/O.

## 38. Common Mistakes

Confusing program with process.
Confusing ready with waiting.
Forgetting that context switching has overhead.
Thinking child process is just a function call.
Forgetting the role of PCB.
Confusing zombie and orphan processes.
Thinking one CPU core can run many processes truly simultaneously without switching.

## 39. Interview Questions


### Beginner

What is a process?
What is the difference between program and process?
What is PID?
What are process states?
What is ready state?
What is waiting state?
What is PCB?
What is context switching?
What is a parent process?
What is a child process?

### Intermediate

Explain the process lifecycle.
What is stored in a PCB?
Why is context switching needed?
Why does context switching have overhead?
What is the difference between CPU-bound and I/O-bound processes?
What is the difference between ready and blocked?
What does fork do?
What does exec do?
What is a zombie process?
What is an orphan process?

## 40. Quick Revision Summary

If you only have two minutes before an interview:
Program = file on disk.
Process = running program.
PID = unique process ID.
PCB = process information stored by OS.
States = New, Ready, Running, Waiting, Terminated.
Ready = needs CPU.
Waiting = needs event/I/O.
Context switch = save old process state, load new one.
Context switch overhead = not free.
fork = create child.
exec = replace with new program.
CPU-bound = uses CPU a lot.
I/O-bound = waits for I/O a lot.

## 41. 10 Memory Points

Program is passive; process is active.
A process is a running instance of a program.
Every process has a PID.
PCB stores process state and metadata.
Process states: New, Ready, Running, Waiting, Terminated.
Ready means waiting for CPU.
Waiting means waiting for an event.
Context switching enables multitasking.
fork creates a child process.
exec loads and runs a new program in the process.
End of Chapter 2.

