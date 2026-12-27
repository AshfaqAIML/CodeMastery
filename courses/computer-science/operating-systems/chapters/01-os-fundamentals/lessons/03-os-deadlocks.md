---
lesson_id: OPERATING-SYSTEMS-CH01-L03
title: "Deadlocks"
chapter_id: OPERATING-SYSTEMS-CH01
course_id: OPERATING-SYSTEMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 3
tags: "deadlock,bankers-algorithm,prevention,avoidance,detection"
original_slug: "os-deadlocks"
---

**Summary.** Chapter 6: Deadlocks
**Prerequisites.** None recorded.

---


### Chapter 6 — Deadlocks

Overall importance: [MUST KNOW]
Deadlocks are one of the most frequently asked Operating System topics. Interviewers use them to test whether you understand shared resources, synchronization, and system failure scenarios.

## 1. Simple Introduction

Imagine two processes running in a computer.
Process A holds a printer.
Process B holds a scanner.
Now:
Process A needs the scanner to finish.
Process B needs the printer to finish.
But neither process will release what it already holds until it finishes.
So:
A waits for B.
B waits for A.
Neither can continue.
This situation is called a deadlock.
In simple words:
A deadlock is a situation where two or more processes are waiting for each other forever, and no process can make progress.

## 2. What Is a Deadlock?

A deadlock happens when a group of processes is blocked because each process is holding a resource and waiting for another resource held by another process in the same group.

### Simple definition

A deadlock is a system state where every process in a group is waiting for an event or resource that can only be released by another process in the same group.
Importance: [MUST KNOW]

## 3. Real-World Analogy: A Narrow Bridge

Imagine a narrow bridge that only allows traffic in one direction at a time.
Car A enters from the left.
Car B enters from the right.
They meet in the middle.
Now:
Car A waits for Car B to back up.
Car B waits for Car A to back up.
If neither car backs up, they are stuck forever.
This is a deadlock.

### How to fix it?

You can solve it by:
Allowing only one car to enter the bridge at a time.
Making one car back up.
Designing traffic rules to prevent opposite entry.
Detecting the blockage and manually resolving it.
Operating Systems use similar ideas.

## 4. Why Do Deadlocks Happen?

Deadlocks happen because of three broad reasons:

### 1. Limited resources

A computer has limited resources:
CPU
Memory
Files
Printers
Database locks
Network sockets
Devices
If two processes need exclusive access to resources, conflict can occur.

### 2. Non-shareable resources

Some resources cannot be shared.
Example:
A printer usually serves one print job at a time.
If two processes want the printer, one must wait.

### 3. Processes holding resources while waiting

A process may hold one resource while waiting for another.
This creates dependency chains.
If the dependency chain becomes circular, deadlock can happen.

## 5. Deadlock Example With Two Resources

Suppose a system has:
Printer
Scanner
Two processes:
Process P1
Process P2
Initial state:
P1 holds Printer
P2 holds Scanner
Now:
P1 needs Scanner to finish
P2 needs Printer to finish
Diagram:
P1 -- holds --> Printer
P1 -- waits for --> Scanner

P2 -- holds --> Scanner
P2 -- waits for --> Printer
This creates a circular wait:
P1 -> Scanner -> P2 -> Printer -> P1
Both wait forever.
This is a deadlock.

## 6. Four Necessary Conditions for Deadlock

This is one of the most important interview questions.
A deadlock can occur only if all four of the following conditions hold at the same time.
Importance: [MUST KNOW]

### 1. Mutual Exclusion

At least one resource must be non-shareable.
That means only one process can use the resource at a time.
Example:
Only one process can write to a file at a time.
Only one process can use a printer at a time.
If resources can always be shared safely, deadlock is less likely.

### 2. Hold and Wait

A process is holding at least one resource while waiting for additional resources held by other processes.
Example:
P1 holds Printer
P1 waits for Scanner
If processes were required to release all resources before waiting for new ones, deadlock could be avoided.

### 3. No Preemption

Resources cannot be forcibly taken away from a process.
A process must release the resource voluntarily.
Example:
If P1 holds a printer, the OS does not simply take the printer away and give it to P2.
If resources could be forcibly preempted, some deadlocks could be broken.

### 4. Circular Wait

A circular chain of processes exists, where each process is waiting for a resource held by the next process.
Example:
P1 waits for resource held by P2
P2 waits for resource held by P3
P3 waits for resource held by P1
Diagram:
P1 -> P2 -> P3 -> P1
This circular dependency makes progress impossible.

## 7. Memory Trick for the Four Conditions

Remember:

### M-H-N-C

Mutual Exclusion
Hold and Wait
No Preemption
Circular Wait
Or:

### “My Hungry Neighbor Cooks”

My = Mutual Exclusion
Hungry = Hold and Wait
Neighbor = No Preemption
Cooks = Circular Wait

## 8. Important Point About the Four Conditions

For a deadlock to happen, all four conditions must be true together.
If you break even one condition, deadlock cannot occur.
This is the foundation of deadlock handling.
Interview answer:
Deadlock occurs only when mutual exclusion, hold and wait, no preemption, and circular wait all exist simultaneously. Preventing or breaking any one of these conditions can prevent deadlock.

## 9. Resource Allocation

Before we discuss deadlock handling, we need to understand how processes request and release resources.
A process usually interacts with a resource in three steps:

### 1. Request

The process asks for a resource.
Example:
P1 requests Printer
If the resource is available, the OS gives it.
If not, the process waits.

### 2. Use

The process uses the resource.
Example:
P1 prints a document

### 3. Release

The process releases the resource.
Example:
P1 releases Printer
Deadlocks happen when processes get stuck during request/wait while holding other resources.

## 10. Resource Allocation Graph

A resource allocation graph is a visual way to represent processes and resources.
Importance: [GOOD TO KNOW]

### Basic symbols

Process = Circle
Resource = Square
Request = Dotted arrow
Allocation = Solid arrow
Example:
P1 requests R1:

P1 ----> R1
(dotted arrow)
Example:
R1 is allocated to P1:

R1 ----> P1
(solid arrow)

### Deadlock example graph

P1 holds R1 and waits for R2
P2 holds R2 and waits for R1
Graph idea:
R1 --> P1
P1 --> R2
R2 --> P2
P2 --> R1
This forms a cycle.
For single-instance resources:
If the resource allocation graph has a cycle, deadlock exists.
For multi-instance resources:
A cycle may indicate possible deadlock, but it is not always sufficient proof.

## 11. How Does the OS Handle Deadlocks?

There are four main strategies:
Deadlock prevention
Deadlock avoidance
Deadlock detection and recovery
Ignore the problem
Importance: [MUST KNOW]
We will study each one.

## 12. Deadlock Prevention

Deadlock prevention means designing the system so that at least one of the four necessary conditions cannot hold.
Importance: [MUST KNOW]

### Preventing Mutual Exclusion

Make resources shareable whenever possible.
Example:
Read-only files can be shared.
Multiple processes can read the same file at the same time.
But some resources cannot be made shareable.
Example:
A printer or a write lock on a database row usually must be exclusive.
So this method is not always possible.

### Preventing Hold and Wait

Require processes to request all resources at once before starting.
Example:
A process must request printer, scanner, and file access before it begins.
If all are available, it starts.
If not, it waits without holding anything.

#### Advantage

Eliminates hold and wait.

#### Disadvantage

Low resource utilization.
A process may hold resources for a long time even if it does not need them immediately.

### Preventing No Preemption

Allow the OS to forcibly take resources away.
Example:
If a process is holding a CPU or memory block, the OS can preempt it and give it to another process.
But this does not work well for all resources.
Example:
You cannot easily preempt a printer in the middle of printing.

### Preventing Circular Wait

Impose a strict ordering on resource requests.
Example:
Assign numbers to resources:
Printer = 1
Scanner = 2
Camera = 3
Rule:
Processes must request resources only in increasing order.
If a process holds Printer 1, it can request Scanner 2, but it cannot request Printer 1 again or request a lower-numbered resource.
This prevents circular wait.
This is a very practical and common technique.
Interview importance: [IMPORTANT]

## 13. Deadlock Avoidance

Deadlock prevention blocks a condition from ever happening.
Deadlock avoidance is different.
It allows the conditions to exist, but the OS carefully decides whether granting a request could lead to deadlock.
Importance: [IMPORTANT]

### Basic Idea

Before giving a resource to a process, the OS checks:
If I grant this request, will the system still be in a safe state?
If yes, grant it.
If no, make the process wait.

### Safe State

A system is in a safe state if there exists at least one safe sequence in which all processes can finish.
A safe sequence is an order of process execution where each process can get the resources it needs, finish, and release its resources.
Example:
P1, P3, P2
If this order allows all processes to complete, the system is safe.

### Unsafe State

An unsafe state does not necessarily mean deadlock has already happened.
It means deadlock may happen.
Important interview point:
Every deadlock state is unsafe, but not every unsafe state is deadlocked.
Importance: [IMPORTANT]

## 14. Banker’s Algorithm

The Banker’s Algorithm is the most famous deadlock avoidance algorithm.
It is usually asked conceptually in interviews.
Importance: [IMPORTANT]

### Why Is It Called the Banker’s Algorithm?

Think of a bank that lends money.
The bank never gives out money in a way that makes it impossible for all customers to eventually repay.
Similarly, the OS never allocates resources in a way that makes it impossible for all processes to finish.

### Information Needed

For each process, the OS knows:
Allocation
How many resources the process currently holds.
Max
The maximum resources the process may need.
Need
How many more resources the process still needs.
Formula:
Need = Max - Allocation
The OS also knows:
Available = number of free resources

### Banker’s Algorithm Steps

To check if a state is safe:
Calculate each process’s Need.
Need = Max - Allocation
Find a process whose Need is less than or equal to Available.
Pretend to give that process the resources it needs.
Assume the process finishes and releases all its allocated resources.
Add those released resources back to Available.
Repeat until all processes can finish.
If all processes can finish, the system is in a safe state.

### Simple Banker’s Algorithm Example

Suppose there is one resource type with 10 total instances.
Current Available:
Available = 3
Processes:
Need is calculated as:
Need = Max - Allocation
Now check safety.

#### Step 1

Available = 3.
P1 needs 2.
2 <= 3
So P1 can finish.
After P1 finishes, it releases its allocation:
Available = 3 + 2 = 5

#### Step 2

Available = 5.
P3 needs 2.
2 <= 5
So P3 can finish.
After P3 finishes:
Available = 5 + 2 = 7

#### Step 3

Available = 7.
P2 needs 3.
3 <= 7
So P2 can finish.
After P2 finishes:
Available = 7 + 3 = 10
All processes finished.
So a safe sequence is:
P1 -> P3 -> P2
The system is in a safe state.

### Limitations of Banker’s Algorithm

This is important for interviews.

#### 1. It needs to know maximum future resource requests

In real systems, processes often do not know exactly how many resources they will need in the future.

#### 2. It assumes fixed number of resources

Real systems have dynamic resources.

#### 3. It can be inefficient

Checking safety repeatedly can be costly.

#### 4. It is not widely used in modern general-purpose OSes

Modern systems often use deadlock prevention, detection, or simple recovery instead.
Interview answer:
The Banker’s Algorithm avoids deadlock by ensuring the system remains in a safe state after each resource allocation. However, it requires knowing maximum resource demands in advance, which is often impractical in real operating systems.

## 15. Deadlock Detection

Some systems allow deadlocks to happen.
Then the OS detects them and recovers.
Importance: [IMPORTANT]

### How Detection Works

The OS periodically checks resource allocation graphs or wait-for graphs.
A wait-for graph shows which process is waiting for which process.
Example:
P1 waits for P2
P2 waits for P3
P3 waits for P1
Graph:
P1 -> P2 -> P3 -> P1
A cycle means deadlock.
For single-instance resources:
Cycle in wait-for graph means deadlock.
For multi-instance resources:
Cycle detection is more complex, but cycles are still an important warning sign.

## 16. Deadlock Recovery

Once deadlock is detected, the OS must recover.
Importance: [IMPORTANT]
Common recovery methods:

### 1. Terminate processes

The OS kills one or more deadlocked processes.
Options:
Kill all deadlocked processes.
Kill one process at a time until deadlock is broken.
This is simple but may lose work.

### 2. Resource preemption

The OS forcibly takes resources from some processes and gives them to others.
The preempted process may be rolled back and restarted.

### 3. Rollback

The OS restores a process to a previous safe checkpoint.
Then it restarts the process with a different resource allocation order.

## 17. Ignore the Problem: Ostrich Algorithm

Some operating systems simply ignore deadlock.
This is informally called the ostrich algorithm.
The idea is:
Pretend the problem does not exist.
Many general-purpose systems accept that deadlocks are rare and that handling them fully may cost too much.
Instead, they rely on:
Good programming practices
Timeouts
Application-level recovery
Restarting processes
Interview importance: [GOOD TO KNOW]

## 18. Deadlock vs Starvation

This is a common comparison question.
Importance: [MUST KNOW]

### Deadlock

Deadlock means processes are stuck forever because they wait for each other.
No process in the deadlocked group can proceed.

### Starvation

Starvation means a process waits for a long time because other processes keep getting priority.
The system as a whole may still be running.
The starved process may eventually run, or it may wait indefinitely if fairness is not handled.

### Comparison Table


## 19. Practical Examples of Deadlock


### Example 1: Database locks

Transaction A locks row 1 and wants row 2.
Transaction B locks row 2 and wants row 1.
Both wait forever.
This is a very common backend interview example.

### Example 2: Thread locks

Thread 1 locks Mutex A and then tries to lock Mutex B.
Thread 2 locks Mutex B and then tries to lock Mutex A.
Both wait forever.
This is common in multithreaded programming.

### Example 3: Print spooling

Process A holds a printer and waits for a file.
Process B holds the file and waits for the printer.
If neither releases, deadlock occurs.

## 20. How to Avoid Deadlocks in Real Programming

This is very useful for coding interviews.
Importance: [MUST KNOW]

### 1. Lock ordering

Always acquire locks in the same global order.
Example:
If all threads must lock Resource A before Resource B, circular wait between A and B cannot occur.

### 2. Use timeouts

If a thread cannot acquire a lock within a fixed time, it gives up and retries later.
Example idea:
Try lock for 2 seconds.
If failed, release held locks and retry.
This prevents indefinite waiting.

### 3. Keep critical sections small

Do not hold locks while doing slow I/O.
Bad:
Lock database
Read from disk slowly
Write log slowly
Unlock database
Better:
Prepare data
Lock database
Update quickly
Unlock database

### 4. Avoid nested locks when possible

The more locks a thread holds at the same time, the higher the deadlock risk.

### 5. Use higher-level concurrency tools

Thread-safe queues, semaphores, monitors, and actor models can reduce manual lock management.

## 21. Important Terms


## 22. Common Mistakes Beginners Make


### Mistake 1: Thinking deadlock and starvation are the same

Deadlock is circular blocking.
Starvation is unfair waiting.
They are different.

### Mistake 2: Thinking unsafe state means deadlock

An unsafe state means deadlock may happen.
It does not mean deadlock has already happened.

### Mistake 3: Forgetting that all four conditions are needed

Deadlock requires all four conditions together.
Breaking one condition can prevent deadlock.

### Mistake 4: Assuming Banker’s Algorithm is used everywhere

It is important theoretically, but modern OSes often use prevention, detection, or simple recovery because real resource demands are hard to predict.

### Mistake 5: Thinking a cycle always means deadlock

For single-instance resources, a cycle in the resource allocation graph usually means deadlock.
For multi-instance resources, a cycle may not be sufficient proof.

### Mistake 6: Holding multiple locks in different orders

This is one of the most common real-world programming mistakes.
If Thread 1 locks A then B, and Thread 2 locks B then A, deadlock can occur.

## 23. Interview-Focused Points

Remember these for interviews:
A deadlock is a circular wait where no process can proceed.
Four necessary conditions: mutual exclusion, hold and wait, no preemption, circular wait.
Deadlock prevention breaks at least one condition.
Deadlock avoidance checks for safe states before allocation.
Banker’s Algorithm uses Allocation, Max, Need, and Available.
Safe state means all processes can eventually finish.
Unsafe state does not necessarily mean deadlock.
Deadlock detection uses wait-for graphs or resource graphs.
Recovery can involve killing processes or preempting resources.
Deadlock is not starvation.

## 24. Beginner Interview Questions


### Question 1: What is a deadlock?

Good answer:
A deadlock is a situation where two or more processes are waiting for each other to release resources, so none of them can continue.

### Question 2: What are the four necessary conditions for deadlock?

Good answer:
The four necessary conditions are mutual exclusion, hold and wait, no preemption, and circular wait. All four must hold for deadlock to occur.

### Question 3: What is mutual exclusion?

Good answer:
Mutual exclusion means a resource can be used by only one process at a time.

### Question 4: What is hold and wait?

Good answer:
Hold and wait means a process is holding at least one resource while waiting for additional resources held by other processes.

### Question 5: What is circular wait?

Good answer:
Circular wait means there is a circular chain of processes where each process waits for a resource held by the next process.

### Question 6: What is the difference between deadlock and starvation?

Good answer:
Deadlock occurs when processes block each other in a circular dependency. Starvation occurs when a process waits for a long time because other processes are continuously given priority.

### Question 7: What is a safe state?

Good answer:
A safe state is a system state where there exists at least one sequence in which all processes can obtain needed resources, finish, and release their resources.

### Question 8: What is an unsafe state?

Good answer:
An unsafe state is a state where deadlock may occur. It does not necessarily mean deadlock has already happened.

## 25. Intermediate Interview Questions


### Question 9: How can deadlock be prevented?

Good answer:
Deadlock can be prevented by breaking at least one of the four necessary conditions. For example, impose a global resource ordering to prevent circular wait, require processes to request all resources at once to prevent hold and wait, or allow preemption where possible.

### Question 10: How can deadlock be avoided?

Good answer:
Deadlock avoidance checks whether granting a resource request will leave the system in a safe state. If yes, the request is granted. If no, the process waits. The Banker’s Algorithm is a classic example.

### Question 11: Explain the Banker’s Algorithm simply.

Good answer:
The Banker’s Algorithm keeps track of each process’s allocated resources, maximum possible need, and remaining need. Before allocating resources, it checks whether a safe sequence exists where all processes can finish. If such a sequence exists, the allocation is allowed.

### Question 12: What is the formula for Need in Banker’s Algorithm?

Good answer:
Need equals Max minus Allocation.
Need = Max - Allocation

### Question 13: Why is the Banker’s Algorithm not widely used in real systems?

Good answer:
It requires processes to declare their maximum future resource needs in advance, which is often unrealistic. Real systems have dynamic resource demands and many resource types, making the algorithm difficult to apply efficiently.

### Question 14: What is a resource allocation graph?

Good answer:
A resource allocation graph is a directed graph showing which processes hold which resources and which processes are waiting for which resources. It helps visualize possible deadlocks.

### Question 15: What is a wait-for graph?

Good answer:
A wait-for graph shows processes waiting for other processes. If there is a cycle, deadlock may exist, especially in single-instance resource systems.

### Question 16: How can deadlock be detected?

Good answer:
The OS can periodically examine resource allocation or wait-for graphs to find cycles or unsafe dependency patterns indicating deadlock.

### Question 17: How can the system recover from deadlock?

Good answer:
The system can terminate one or more deadlocked processes, preempt resources and roll back processes to a safe state, or restart processes in a controlled order.

### Question 18: Can deadlock occur with only one process?

Good answer:
Usually no, because deadlock involves circular waiting among multiple processes. However, a single process can be blocked waiting for unavailable resources, but that is not typically called deadlock.

## 26. Scenario-Based Questions


### Scenario 1: Two threads lock two mutexes in opposite order. What can happen?

Good answer:
This can cause deadlock. If Thread 1 locks Mutex A then waits for Mutex B, while Thread 2 locks Mutex B then waits for Mutex A, both threads will wait forever. The fix is to acquire locks in the same global order or use timeouts.

### Scenario 2: A database transaction locks row A and then requests row B. Another transaction locks row B and requests row A. What is this?

Good answer:
This is a deadlock caused by circular waiting. One transaction must be rolled back or killed so the other can proceed.

### Scenario 3: A low-priority process waits for a long time, but other processes keep running. Is this deadlock?

Good answer:
No. This is starvation. The system is still making progress, but the low-priority process is not being scheduled fairly. Aging or fair scheduling can help.

## 27. How to Solve a Deadlock Interview Problem

When given a deadlock problem, follow this method.

### Step 1: Identify resources and processes

List which process holds which resource.
Example:
P1 holds R1
P2 holds R2

### Step 2: Identify waiting relationships

Example:
P1 waits for R2
P2 waits for R1

### Step 3: Draw the dependency graph

P1 -> P2
P2 -> P1

### Step 4: Check for cycle

If there is a cycle, deadlock may exist.

### Step 5: Check four conditions

Confirm:
Mutual exclusion?
Hold and wait?
No preemption?
Circular wait?

### Step 6: Suggest prevention method

Common fixes:
Lock ordering
Timeouts
Resource preemption
Kill and restart
Avoid nested locks

## 28. Quick Comparison Tables


### Deadlock Prevention vs Deadlock Avoidance


### Deadlock Detection vs Avoidance


### Deadlock vs Starvation


## 29. Memory Tricks


### Four Conditions

Use:
M-H-N-C
Mutual Exclusion
Hold and Wait
No Preemption
Circular Wait

### Banker’s Algorithm

Use:
AMNA
Allocation
Max
Need
Available
And:
Need = Max - Allocation

### Safe State

Remember:
If all processes can finish in some order, the state is safe.

## 30. Key Takeaways

A deadlock is a circular wait where processes block each other forever.
Deadlock requires four conditions: mutual exclusion, hold and wait, no preemption, circular wait.
Prevention breaks at least one condition.
Avoidance keeps the system in a safe state.
Banker’s Algorithm checks whether a safe sequence exists.
Detection finds deadlock using wait-for or resource allocation graphs.
Recovery may involve killing processes or preempting resources.
Deadlock is different from starvation.
Real-world deadlock prevention often uses lock ordering, timeouts, and careful design.
Unsafe state means deadlock may happen, not that it has definitely happened.

## 31. Common Mistakes

Confusing deadlock with starvation.
Thinking unsafe state always means deadlock.
Forgetting that all four conditions must hold.
Assuming Banker’s Algorithm is used everywhere.
Thinking cycles always prove deadlock in multi-instance resource systems.
Acquiring locks in inconsistent order.
Holding locks during slow I/O operations.
Forgetting to release locks after exceptions or early returns.

## 32. Interview Questions


### Beginner

What is deadlock?
What are the four necessary conditions for deadlock?
What is mutual exclusion?
What is hold and wait?
What is no preemption?
What is circular wait?
What is the difference between deadlock and starvation?
What is a safe state?
What is an unsafe state?
Give a simple real-world example of deadlock.

### Intermediate

How can deadlock be prevented?
How can deadlock be avoided?
Explain Banker’s Algorithm.
What is Need in Banker’s Algorithm?
Why is Banker’s Algorithm not always practical?
What is a resource allocation graph?
What is a wait-for graph?
How can deadlock be detected?
How can deadlock be recovered from?
How do you avoid deadlocks in multithreaded code?

## 33. Quick Revision Summary

If you only have two minutes before an interview:
Deadlock = circular waiting forever.
Four conditions = Mutual exclusion, Hold and wait, No preemption, Circular wait.
Break one condition to prevent deadlock.
Prevention = stop condition from happening.
Avoidance = only allow safe allocations.
Banker’s Algorithm = check safe sequence.
Need = Max - Allocation.
Detection = wait-for graph cycles.
Recovery = kill, preempt, rollback.
Deadlock != starvation.

## 34. 10 Memory Points

Deadlock is a circular wait.
Four conditions must all hold.
Mutual exclusion means exclusive resource access.
Hold and wait means holding while requesting.
No preemption means resources cannot be forcibly taken.
Circular wait means a waiting cycle.
Prevention breaks one condition.
Avoidance checks safe state.
Banker’s Algorithm uses Need, Allocation, Max, Available.
Deadlock is different from starvation.
End of Chapter 6.

