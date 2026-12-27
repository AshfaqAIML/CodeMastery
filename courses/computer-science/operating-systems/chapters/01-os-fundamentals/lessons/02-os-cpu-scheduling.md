---
lesson_id: OPERATING-SYSTEMS-CH01-L02
title: "CPU Scheduling Algorithms"
chapter_id: OPERATING-SYSTEMS-CH01
course_id: OPERATING-SYSTEMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 35
order: 2
tags: "cpu-scheduling,fcfs,sjf,round-robin,priority-scheduling"
original_slug: "os-cpu-scheduling"
---

**Summary.** Chapter 4: CPU Scheduling Algorithms
**Prerequisites.** None recorded.

---


### Chapter 4 — CPU Scheduling

Overall importance: [MUST KNOW]
CPU scheduling is one of the most frequently asked Operating System topics in interviews. It is also one of the easiest to score well in if you understand the basic formulas and algorithms clearly.

## 1. Simple Introduction

A CPU can execute only one process at a time on a single core.
But modern computers usually have many ready processes:
Browser
Music player
Terminal
Code editor
Background services
If all of them want the CPU, the Operating System must decide:
Which process should use the CPU next?
This decision-making is called CPU scheduling.
In simple words:
CPU scheduling is the method by which the OS chooses which ready process gets the CPU.

## 2. Why Is CPU Scheduling Needed?

CPU scheduling is needed because CPU time is a limited resource.
Suppose five processes are ready to run.
If there is only one CPU core, only one process can run at a time.
The OS must decide:
Which process runs now?
For how long?
What happens when a process waits for I/O?
How to keep the CPU busy?
How to make the system feel responsive?
Without scheduling:
One process may use the CPU forever.
Other processes may starve.
The system may feel slow or unfair.
CPU may sit idle while some processes wait.
So scheduling helps the OS achieve:
Fairness
Efficiency
Responsiveness
High CPU utilization
High throughput
Importance: [MUST KNOW]

## 3. Basic Idea of a Scheduler

The OS keeps a list of ready processes.
This is often called the ready queue.
Ready Queue:
P1, P2, P3, P4
The scheduler selects one process from the ready queue and gives it the CPU.
Ready Queue
   |
   | Scheduler chooses
   v
CPU
When the process finishes or needs to wait, the scheduler chooses another process.

## 4. Important Terms You Must Know

Before learning scheduling algorithms, we must define the common terms used in scheduling problems.
Importance: [MUST KNOW]

### 1. Arrival Time

Arrival time is the time when a process enters the ready queue.
Example:
If process P1 arrives at time 0:
Arrival Time of P1 = 0
If process P2 arrives at time 3:
Arrival Time of P2 = 3

### 2. Burst Time

Burst time is the amount of CPU time a process needs to complete its execution.
Example:
If P1 needs 5 milliseconds of CPU time:
Burst Time of P1 = 5 ms
In real systems, a process may have multiple CPU bursts and I/O waits.
But in basic scheduling problems, we usually use one total CPU burst time.

### 3. Completion Time

Completion time is the time when a process finishes execution.
Example:
If P1 starts at time 0 and finishes at time 5:
Completion Time of P1 = 5

### 4. Turnaround Time

Turnaround time is the total time taken from arrival to completion.
Formula:
Turnaround Time = Completion Time - Arrival Time
Example:
Arrival Time = 2
Completion Time = 10
Then:
Turnaround Time = 10 - 2 = 8
Interview importance: [MUST KNOW]

### 5. Waiting Time

Waiting time is the total time a process spends waiting in the ready queue.
Formula:
Waiting Time = Turnaround Time - Burst Time
Example:
Turnaround Time = 8
Burst Time = 5
Then:
Waiting Time = 8 - 5 = 3
Interview importance: [MUST KNOW]

### 6. Response Time

Response time is the time from arrival until the process first gets the CPU.
Formula:
Response Time = First Start Time - Arrival Time
Example:
Arrival Time = 2
Process first starts at time 6
Then:
Response Time = 6 - 2 = 4
Important:
Response time is not the same as waiting time.
Response time only cares about the first time the process gets the CPU.
Waiting time includes all waiting before completion.
Interview importance: [MUST KNOW]

### 7. Throughput

Throughput is the number of processes completed per unit time.
Example:
If 10 processes complete in 20 milliseconds:
Throughput = 10 / 20 = 0.5 processes per millisecond
Interview importance: [IMPORTANT]

### 8. CPU Utilization

CPU utilization means how much of the CPU’s capacity is being used.
If the CPU is always busy:
CPU utilization is high
If the CPU is often idle:
CPU utilization is low
Interview importance: [IMPORTANT]

## 5. Preemptive vs Non-Preemptive Scheduling

This is a very important interview concept.

### Non-preemptive scheduling

Once a process gets the CPU, it keeps the CPU until:
It finishes, or
It goes for I/O, or
It blocks itself
The OS does not forcefully take the CPU away just because another process arrived.
Example:
P1 gets CPU.
P2 arrives.
P1 continues until completion.

### Preemptive scheduling

The OS can take the CPU away from a running process and give it to another process.
Example:
P1 is running.
P2 arrives with higher priority.
OS stops P1 and gives CPU to P2.

### Simple analogy

Non-preemptive:
You start eating a full plate and finish it before giving the table to someone else.
Preemptive:
You are eating, but someone with higher urgency arrives, so you pause and give the table to them.

### Why does this matter?

Many interview mistakes happen because students forget whether an algorithm is preemptive or non-preemptive.
Importance: [MUST KNOW]

## 6. Goals of CPU Scheduling

Different scheduling algorithms try to optimize different goals.

### 1. Maximize CPU utilization

Keep the CPU busy as much as possible.

### 2. Maximize throughput

Complete as many processes as possible.

### 3. Minimize waiting time

Reduce time spent waiting in the ready queue.

### 4. Minimize response time

Start responding to processes quickly.

### 5. Minimize turnaround time

Finish processes as quickly as possible from arrival to completion.

### 6. Fairness

No process should be ignored forever.

### 7. Avoid starvation

Starvation means a process waits indefinitely for the CPU.
A good scheduler should avoid or reduce starvation.
Importance: [IMPORTANT]

## 7. CPU Scheduling Algorithms

Now we will learn the major CPU scheduling algorithms.
For interviews, focus on:
How the algorithm works
Whether it is preemptive or non-preemptive
Advantages
Disadvantages
Simple numerical problems

## 8. FCFS: First Come First Serve


### What is FCFS?

FCFS means the process that arrives first is executed first.
It is like a simple queue at a ticket counter.
First arrived process gets the CPU first.

### Type

Usually:
Non-preemptive
Importance: [MUST KNOW]

### FCFS Example

Suppose we have:
FCFS schedule:
Time:   0    4    7    9
        | P1 | P2 | P3 |
Explanation:
P1 arrives at 0, so it runs first from 0 to 4.
P2 arrived at 1, but waits until P1 finishes.
P3 arrived at 2, but waits until P2 finishes.
Completion times:
Turnaround Time:
TAT = Completion - Arrival
Average Turnaround Time:
(4 + 6 + 7) / 3 = 17 / 3 = 5.67
Waiting Time:
Waiting Time = Turnaround Time - Burst Time
Average Waiting Time:
(0 + 3 + 5) / 3 = 8 / 3 = 2.67

### Advantages of FCFS

Simple to understand.
Easy to implement.
Fair in arrival order.
No starvation due to priority.

### Disadvantages of FCFS

Can cause high average waiting time.
Not suitable for interactive systems.
Suffers from the convoy effect.

### What is the convoy effect?

The convoy effect happens when one long process keeps the CPU for a long time, and many short processes wait behind it.
Example:
P1 runs from 0 to 100.
P2 and P3 wait for a long time even though they need only 1 unit of CPU.
This reduces responsiveness.
Importance: [IMPORTANT]

## 9. SJF: Shortest Job First


### What is SJF?

SJF chooses the process with the smallest burst time next.
Shortest burst time first.

### Type

Basic SJF is usually:
Non-preemptive
The preemptive version is called SRTF, which we will see next.
Importance: [MUST KNOW]

### SJF Example

Same processes:
At time 0, only P1 is available.
So P1 runs first.
Time 0 to 4: P1 runs
At time 4, P2 and P3 are both available.
P3 has burst time 2.
P2 has burst time 3.
So P3 runs next.
Time 4 to 6: P3 runs
Then P2 runs.
Time 6 to 9: P2 runs
Gantt chart:
Time:   0    4    6    9
        | P1 | P3 | P2 |
Completion times:
Turnaround Time:
Average Turnaround Time:
(4 + 4 + 8) / 3 = 16 / 3 = 5.33
Waiting Time:
Average Waiting Time:
(0 + 2 + 5) / 3 = 7 / 3 = 2.33
This is better than FCFS for this example.

### Advantages of SJF

Can reduce average waiting time.
Good for batch systems.
Often better than FCFS for short jobs.

### Disadvantages of SJF

Needs to know burst time in advance, which is difficult in practice.
Long processes may starve.
Not ideal for interactive systems.

### Important interview point

SJF can give good average waiting time, but it requires estimating CPU burst time, and long processes may suffer starvation.
Importance: [IMPORTANT]

## 10. SRTF: Shortest Remaining Time First


### What is SRTF?

SRTF is the preemptive version of SJF.
The OS always chooses the process with the shortest remaining time.
If a newly arrived process has less remaining time than the current process,
the current process can be preempted.

### Type

Preemptive
Importance: [MUST KNOW]

### SRTF Example

Suppose:
Step by step:

#### Time 0

Only P1 is available.
P1 starts.
P1 remaining time = 7

#### Time 2

P2 arrives with burst time 4.
P1 has already run for 2 units.
P1 remaining time = 5
P2 remaining time = 4
P2 has shorter remaining time.
So P2 preempts P1.
P2 runs from 2 to 4

#### Time 4

P3 arrives with burst time 1.
Current remaining times:
P1 remaining = 5
P2 remaining = 2
P3 remaining = 1
P3 has the shortest remaining time.
So P3 runs.
P3 runs from 4 to 5 and finishes

#### Time 5

Now compare P1 and P2:
P1 remaining = 5
P2 remaining = 2
P2 has shorter remaining time.
P2 runs from 5 to 7 and finishes

#### Time 7

Only P1 remains.
P1 runs from 7 to 12 and finishes
Gantt chart:
Time:   0    2    4    5    7    12
        | P1 | P2 | P3 | P2 | P1 |
Completion times:
Turnaround Time:
Waiting Time:
Waiting Time = Turnaround Time - Burst Time
Average Waiting Time:
(5 + 1 + 0) / 3 = 6 / 3 = 2

### Advantages of SRTF

Often gives lower average waiting time than SJF.
Responsive to newly arrived short processes.
Good for time-sharing-like behavior.

### Disadvantages of SRTF

More context switches.
Higher overhead.
Needs remaining time estimation.
Long processes may starve.

### Important interview point

SRTF is preemptive SJF. It can improve average waiting time but may cause starvation for long processes and increase context-switch overhead.
Importance: [IMPORTANT]

## 11. Priority Scheduling


### What is Priority Scheduling?

Each process is assigned a priority.
The scheduler selects the process with the highest priority.
The meaning of priority can vary:
In some systems, lower number means higher priority.
In other systems, higher number means higher priority.
In interviews, always clarify the convention if needed.
Example:
Priority 1 = highest
Priority 5 = lowest
or
Priority 10 = highest
Priority 1 = lowest

### Type

Priority scheduling can be:
Preemptive or non-preemptive
Importance: [MUST KNOW]

### Non-preemptive priority scheduling

The CPU is given to the highest-priority available process.
Once it starts, it runs until completion or I/O.

### Preemptive priority scheduling

If a higher-priority process arrives, the current process can be preempted.

### Advantages of Priority Scheduling

Important processes can get CPU quickly.
Useful for real-time or urgent tasks.
Flexible.

### Disadvantages of Priority Scheduling

Low-priority processes may starve.
Priority must be chosen carefully.
Can cause priority inversion if not managed.

### What is starvation?

Starvation means a process waits for a very long time or indefinitely.
Example:
If high-priority processes keep arriving, a low-priority process may never get the CPU.

### What is aging?

Aging is a technique to avoid starvation.
The longer a process waits, the more its priority is gradually increased.
Example:
Process P5 waits for a long time.
OS increases its priority slowly.
Eventually P5 gets the CPU.
Interview importance: [IMPORTANT]

## 12. Round Robin Scheduling


### What is Round Robin?

Round Robin gives each process a fixed time slice called a time quantum.
Each process gets the CPU for a small fixed amount of time.
If the process does not finish in that time, it is paused and placed at the back of the ready queue.

### Type

Preemptive
Importance: [MUST KNOW]

### Why Round Robin?

Round Robin is useful for time-sharing and interactive systems.
It gives each process a chance to run regularly.
This improves response time.

### Time Quantum

The time quantum is the maximum continuous CPU time given to a process.
Example:
Quantum = 2 ms
If a process needs more than 2 ms, it runs for 2 ms, then waits for its next turn.

### Round Robin Example

Suppose all processes arrive at time 0.
Quantum = 2.
Step by step:
P1 runs 0 to 2
P2 runs 2 to 4
P3 runs 4 to 5 and finishes
P1 runs 5 to 7
P2 runs 7 to 8 and finishes
P1 runs 8 to 9 and finishes
Gantt chart:
Time:   0    2    4    5    7    8    9
        | P1 | P2 | P3 | P1 | P2 | P1 |
Completion times:
Turnaround Time:
Average Turnaround Time:
(9 + 8 + 5) / 3 = 22 / 3 = 7.33
Waiting Time:
Average Waiting Time:
(4 + 5 + 4) / 3 = 13 / 3 = 4.33
Response Time:
Average Response Time:
(0 + 2 + 4) / 3 = 2

### Effect of Time Quantum

This is a very common interview question.

### If quantum is too large

Round Robin behaves like FCFS.
Example:
If quantum is 100 and most processes finish in less than 100, each process runs to completion.

### If quantum is too small

There are too many context switches.
This increases overhead.

### Best practice

The quantum should be balanced.
It should be large enough to avoid too many context switches, but small enough to give good response time.
Interview answer:
In Round Robin, the time quantum should be chosen carefully. If it is too large, RR behaves like FCFS. If it is too small, context-switch overhead increases.
Importance: [MUST KNOW]

## 13. Multilevel Queue Scheduling


### What is Multilevel Queue Scheduling?

In multilevel queue scheduling, processes are divided into different queues.
Each queue has its own scheduling policy.
Example:
Queue 1: System processes
Queue 2: Interactive processes
Queue 3: Batch processes
Each queue may have a different priority.
High-priority queue
Medium-priority queue
Low-priority queue

### Type

Usually:
Preemptive between queues
But inside a queue, any algorithm can be used.
Importance: [IMPORTANT]

### Example

Queue 1: Interactive processes -> Round Robin
Queue 2: Background processes -> FCFS
The scheduler may give priority to Queue 1.
If Queue 1 is empty, it may schedule from Queue 2.

### Advantages

Different types of processes can be handled differently.
Better control over priorities.
Can improve response time for important processes.

### Disadvantages

Low-priority queues may starve.
Processes usually cannot move between queues.
More complex than single-queue scheduling.

## 14. Multilevel Feedback Queue Scheduling


### What is Multilevel Feedback Queue?

Multilevel Feedback Queue, or MLFQ, is similar to multilevel queue scheduling, but processes can move between queues.
This movement is based on process behavior.
Example:
A process that uses CPU for a long time may be moved to a lower-priority queue.
A process that waits for I/O often may stay in a higher-priority queue.
A process waiting too long may be moved up to avoid starvation.

### Type

Preemptive
Importance: [IMPORTANT]

### Basic Idea

High-priority queue: short time quantum
Middle-priority queue: medium time quantum
Low-priority queue: long time quantum or FCFS
A new process may start in the high-priority queue.
If it uses too much CPU, it is moved down.
If it does I/O quickly, it may remain higher.

### Why is MLFQ useful?

It tries to balance:
Response time for interactive processes
Throughput for background processes
Fairness
Starvation avoidance
Many practical scheduling systems use ideas similar to MLFQ.
Interview answer:
Multilevel Feedback Queue scheduling separates processes into multiple queues and allows processes to move between queues based on behavior. It improves responsiveness and fairness compared to fixed multilevel queues.

## 15. Comparison of Scheduling Algorithms

Importance: [MUST KNOW]

## 16. How to Solve CPU Scheduling Problems in Interviews

This is very important.
Many students know algorithms but make calculation mistakes.
Use a systematic method.

### Step 1: Read whether the algorithm is preemptive or non-preemptive

This changes everything.
Example:
SJF is usually non-preemptive.
SRTF is preemptive.
Round Robin is preemptive.

### Step 2: Sort by arrival time initially

At time 0, only arrived processes are eligible.
Do not choose a process that has not arrived yet.

### Step 3: Draw a timeline

Use a Gantt chart.
Example:
0    2    5    7
| P1 | P2 | P1 |
This prevents mistakes.

### Step 4: Update remaining time after each interval

For preemptive algorithms, track remaining time.
Example:
P1 burst = 7
Runs 0 to 2
Remaining = 5

### Step 5: Handle arrivals carefully

If a process arrives during another process’s quantum, it becomes eligible.
In Round Robin, newly arrived processes are added to the ready queue.

### Step 6: Find completion time

Completion time is the time when the process finishes.

### Step 7: Calculate turnaround time

Turnaround Time = Completion Time - Arrival Time

### Step 8: Calculate waiting time

Waiting Time = Turnaround Time - Burst Time

### Step 9: Calculate response time if asked

Response Time = First Start Time - Arrival Time

### Step 10: Calculate averages

Add all values and divide by number of processes.

## 17. Scheduling Problem-Solving Tips


### Tip 1: Do not ignore arrival time

A common mistake is choosing the shortest process even if it has not arrived yet.
Wrong:
At time 0, choosing P3 because burst is shortest,
even though P3 arrives at time 5.
Correct:
Only consider processes that have arrived.

### Tip 2: Remember preemptive algorithms can interrupt

For SRTF and preemptive priority, always compare the current running process with newly arrived processes.

### Tip 3: Do not confuse waiting time and response time

Waiting time includes all waiting before completion.
Response time only measures the wait until first CPU allocation.

### Tip 4: Ignore context-switch overhead unless specified

Many textbook problems ignore context-switch time.
If the question says context-switch time is 1 unit, include it carefully.

### Tip 5: For Round Robin, maintain queue order

The order of the ready queue matters.
Usually:
Newly arrived processes enter the queue.
The currently running process goes to the back if its quantum expires.

## 18. Common Beginner Mistakes


### Mistake 1: Forgetting arrival time

Always check which processes are available at the current time.

### Mistake 2: Treating SJF and SRTF as the same

SJF is usually non-preemptive.
SRTF is preemptive.

### Mistake 3: Assuming FCFS is always bad

FCFS is simple and fair by arrival order, but it can be inefficient for short processes waiting behind long ones.

### Mistake 4: Thinking Round Robin always gives best performance

Round Robin improves response time, but if the quantum is poorly chosen, performance can suffer.

### Mistake 5: Forgetting starvation

SJF, SRTF, and priority scheduling can starve long or low-priority processes.

### Mistake 6: Confusing throughput and turnaround time

Throughput:
Number of processes completed per unit time.
Turnaround time:
Time from arrival to completion for a process.
They are different metrics.

## 19. Interview-Focused Points

For interviews, remember:
CPU scheduling decides which ready process gets the CPU.
Arrival time, burst time, completion time, turnaround time, waiting time, and response time are core terms.
Turnaround time = completion time - arrival time.
Waiting time = turnaround time - burst time.
Response time = first start time - arrival time.
FCFS is simple but can cause convoy effect.
SJF chooses the shortest burst but may starve long processes.
SRTF is preemptive SJF.
Priority scheduling can cause starvation; aging helps.
Round Robin uses a time quantum and is good for interactive systems.
Multilevel feedback queues are practical and flexible.
No single algorithm is perfect for all situations.

## 20. Beginner Interview Questions


### Question 1: What is CPU scheduling?

Good answer:
CPU scheduling is the process by which the operating system decides which ready process gets the CPU when multiple processes are waiting to run.

### Question 2: Why is CPU scheduling needed?

Good answer:
CPU scheduling is needed because the CPU is a limited resource and many processes may be ready at the same time. The OS must decide which process runs next to improve fairness, responsiveness, and CPU utilization.

### Question 3: What is turnaround time?

Good answer:
Turnaround time is the total time from a process’s arrival to its completion. It is calculated as completion time minus arrival time.

### Question 4: What is waiting time?

Good answer:
Waiting time is the time a process spends waiting in the ready queue. It can be calculated as turnaround time minus burst time.

### Question 5: What is response time?

Good answer:
Response time is the time from a process’s arrival until it first gets the CPU.

### Question 6: What is throughput?

Good answer:
Throughput is the number of processes completed per unit time.

### Question 7: What is the difference between preemptive and non-preemptive scheduling?

Good answer:
In preemptive scheduling, the OS can take the CPU away from a running process. In non-preemptive scheduling, the process keeps the CPU until it finishes or blocks.

### Question 8: What is FCFS scheduling?

Good answer:
FCFS executes processes in arrival order. It is simple but can cause high waiting time, especially if a long process arrives before many short processes.

## 21. Intermediate Interview Questions


### Question 9: What is the convoy effect?

Good answer:
The convoy effect happens when a long process holds the CPU, causing many shorter processes to wait behind it. This can increase average waiting time and reduce responsiveness.

### Question 10: What is the difference between SJF and SRTF?

Good answer:
SJF is usually non-preemptive and selects the process with the shortest burst time. SRTF is preemptive and selects the process with the shortest remaining time, allowing the current process to be interrupted.

### Question 11: Why can SJF cause starvation?

Good answer:
If short processes keep arriving, long processes may keep waiting because the scheduler always chooses shorter jobs. This can cause starvation for long processes.

### Question 12: What is aging?

Good answer:
Aging is a technique where the priority of a waiting process increases over time to prevent starvation.

### Question 13: Why is Round Robin useful for interactive systems?

Good answer:
Round Robin gives each process a fixed time slice, so no process waits too long for its first or next turn. This improves response time.

### Question 14: What happens if the time quantum in Round Robin is very large?

Good answer:
If the time quantum is very large, Round Robin behaves similarly to FCFS because processes may finish before being preempted.

### Question 15: What happens if the time quantum in Round Robin is very small?

Good answer:
If the time quantum is very small, the system may spend too much time context switching, which increases overhead.

### Question 16: What is multilevel feedback queue scheduling?

Good answer:
Multilevel feedback queue scheduling uses multiple ready queues and allows processes to move between queues based on their behavior, such as CPU usage or waiting time.

### Question 17: Which scheduling algorithm is best?

Good answer:
There is no single best algorithm for all cases. FCFS is simple, SJF can reduce average waiting time, Round Robin improves response time, and priority or feedback queues are useful for real systems. The best choice depends on system goals.

## 22. Tricky Interview Questions


### Question 18: Can a scheduling algorithm be both preemptive and non-preemptive?

Good answer:
Some algorithms, like priority scheduling, can be implemented in either preemptive or non-preemptive mode. The question should specify which mode is being used.

### Question 19: Is response time always less than or equal to waiting time?

Good answer:
Usually, response time measures only the wait until first CPU allocation, while waiting time includes all waiting before completion. So response time is often less than or equal to waiting time, but the exact relationship depends on the schedule.

### Question 20: Why is SJF difficult to implement in real systems?

Good answer:
SJF requires knowing or estimating the future CPU burst time. In real systems, exact future burst times are not known, so the OS must estimate them.

### Question 21: Does Round Robin eliminate starvation?

Good answer:
Round Robin generally prevents starvation because every process gets a time slice, assuming the system is designed fairly. However, poor configuration or extreme overload can still cause performance problems.

## 23. Scenario-Based Questions


### Scenario 1: Many short processes arrive behind one long process. Which algorithm may perform poorly?

Good answer:
FCFS may perform poorly because the long process blocks the short processes. SJF or SRTF may perform better if burst times are known or estimated.

### Scenario 2: A system must respond quickly to user input. Which scheduling idea is useful?

Good answer:
Round Robin or priority-based scheduling can help. Round Robin gives each process a regular time slice, while priority scheduling can give urgent interactive processes higher priority.

### Scenario 3: Low-priority processes are waiting forever. What can be done?

Good answer:
The system can use aging to gradually increase the priority of waiting processes so they eventually get CPU time.

## 24. Quick Comparison Tables


### Waiting Time vs Response Time


### Turnaround Time vs Completion Time


### FCFS vs Round Robin


### SJF vs SRTF


## 25. Memory Tricks


### Formulas

Remember:
TAT = C - A
WT = TAT - B
RT = First Start - A
Where:
TAT = Turnaround Time
C = Completion Time
A = Arrival Time
WT = Waiting Time
B = Burst Time
RT = Response Time

### Algorithms

Remember:
FCFS: First arrived, first served
SJF: Shortest burst first
SRTF: Shortest remaining first, can interrupt
Priority: Urgent first
RR: Small slice for everyone
MLFQ: Queues with feedback

## 26. Key Takeaways

CPU scheduling decides which ready process gets the CPU.
Important metrics are turnaround time, waiting time, response time, throughput, and CPU utilization.
Preemptive scheduling can interrupt a running process.
Non-preemptive scheduling lets a process run until it finishes or blocks.
FCFS is simple but can cause the convoy effect.
SJF reduces average waiting time but may starve long processes.
SRTF is the preemptive version of SJF.
Priority scheduling supports urgent tasks but needs aging to avoid starvation.
Round Robin gives each process a fixed time quantum and is useful for interactive systems.
Multilevel Feedback Queue scheduling is flexible and used in practical systems.

## 27. Common Mistakes

Ignoring arrival time.
Confusing SJF and SRTF.
Forgetting whether scheduling is preemptive.
Confusing waiting time with response time.
Assuming one algorithm is always best.
Ignoring starvation in SJF, SRTF, and priority scheduling.
Choosing a very large or very small time quantum in Round Robin without reasoning.
Not drawing a Gantt chart while solving numerical problems.

## 28. Interview Questions


### Beginner

What is CPU scheduling?
What is arrival time?
What is burst time?
What is completion time?
What is turnaround time?
What is waiting time?
What is response time?
What is throughput?
What is preemptive scheduling?
What is non-preemptive scheduling?

### Intermediate

Explain FCFS with an example.
What is the convoy effect?
Explain SJF scheduling.
What is the difference between SJF and SRTF?
Why can SJF cause starvation?
What is aging?
Explain Round Robin scheduling.
What happens if Round Robin’s quantum is too large?
What happens if Round Robin’s quantum is too small?
What is multilevel feedback queue scheduling?

## 29. Quick Revision Summary

If you only have two minutes before an interview:
CPU scheduling chooses which ready process gets the CPU.
Turnaround Time = Completion Time - Arrival Time.
Waiting Time = Turnaround Time - Burst Time.
Response Time = First Start Time - Arrival Time.
FCFS = arrival order.
SJF = shortest burst first.
SRTF = shortest remaining time first, preemptive.
Priority = highest priority first.
Round Robin = fixed time quantum.
MLFQ = multiple queues with feedback.
Preemptive = OS can interrupt.
Non-preemptive = process runs until done or blocked.

## 30. 10 Memory Points

CPU scheduling manages access to the CPU.
Arrival time is when a process enters the ready queue.
Burst time is CPU time needed.
Turnaround time = completion - arrival.
Waiting time = turnaround - burst.
Response time = first start - arrival.
FCFS can cause convoy effect.
SJF/SRTF may starve long processes.
Round Robin depends heavily on time quantum.
Real schedulers often combine priority and feedback ideas.
End of Chapter 4.

