---
lesson_id: OPERATING-SYSTEMS-CH01-L16
title: "Virtual Memory"
chapter_id: OPERATING-SYSTEMS-CH01
course_id: OPERATING-SYSTEMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 35
order: 16
tags: "virtual-memory,demand-paging,page-replacement,tlb,thrashing"
original_slug: "os-virtual-memory"
---

**Summary.** Chapter 8: Virtual Memory
**Prerequisites.** None recorded.

---

Overall importance: [MUST KNOW]
Virtual memory is one of the most important OS interview topics. It explains how modern computers run large programs even when physical RAM is limited.

## 1. Simple Introduction

In the previous chapter, we learned that processes need memory.
But there is a practical problem:
Physical RAM is limited.
Example:
RAM = 8 GB
Running processes need = 12 GB
How can the computer run these processes?
The operating system uses a technique called virtual memory.
In simple words:
Virtual memory makes a computer behave as if it has more memory than the actual physical RAM.
It does this by using disk storage as an extension of RAM.

## 2. What Is Virtual Memory?

Virtual memory is a memory management technique that allows the operating system to run processes that are larger than physical RAM.
It separates:
What a process thinks it has
What is actually in physical RAM
A process sees a large, continuous address space.
But in reality, only some parts of that address space are in RAM.
Other parts may be stored on disk until needed.

### Simple definition

Virtual memory is an abstraction that gives each process its own large address space and automatically moves data between RAM and disk when needed.
Importance: [MUST KNOW]

## 3. Why Do We Need Virtual Memory?

Without virtual memory:
A process must be fully loaded into RAM.
Large programs may not run if RAM is small.
Multiple large processes cannot run together easily.
Memory protection becomes harder.
Memory usage is less flexible.
With virtual memory:
Only needed parts of a program can be loaded.
Programs can be larger than physical RAM.
More processes can run at the same time.
Each process gets its own address space.
The OS can move inactive data to disk.

## 4. Real-World Analogy: Library Books

Imagine RAM as your study table.
Your table has limited space.
You are reading 10 books, but the table can hold only 3.
Instead of keeping all 10 books on the table, you keep only the books you are currently using.
When you need another book, you take it from the shelf and maybe put one back.
Study table = RAM
Shelf = Disk
Books = Pages of a process
You do not need all books on the table at once.
You only need the ones currently relevant.
This is the main idea behind virtual memory.

## 5. Virtual Address Space

Each process sees its own memory layout.
This is called its virtual address space.
Example:
A process may think it has addresses from:
0 to 4 GB
But physically, only some of those addresses are currently in RAM.
Others may be on disk.
The process does not need to know this.
The OS and hardware handle the translation.
Importance: [IMPORTANT]

## 6. Demand Paging

Virtual memory is commonly implemented using demand paging.

### What is demand paging?

Demand paging means loading pages only when they are demanded.
A page is loaded into RAM only when the process actually needs it.
Instead of loading the entire process into RAM:
Load all pages immediately
The OS does:
Load pages when needed
Importance: [MUST KNOW]

### Example

Suppose a program has 100 pages.
But at startup, it only uses 10 pages.
With demand paging:
Load only those 10 pages into RAM.
Later, if it needs page 45, the OS loads page 45.
This saves RAM and makes program startup faster.

## 7. What Is a Page Fault?

A page fault happens when a process tries to access a page that is not currently in RAM.
The page exists, but it is not in physical memory.
Usually, it is stored on disk.

### Simple definition

A page fault is an interrupt raised when a required page is not present in physical memory.
Importance: [MUST KNOW]

## 8. What Happens During a Page Fault?

When a page fault occurs, the operating system performs these steps:

### Step 1: Trap to the OS

The CPU stops the current process and transfers control to the OS.

### Step 2: Check the request

The OS checks whether the memory access is valid.
If the access is invalid, the process may be terminated.
Example:
A segmentation fault may occur if the process accesses memory it is not allowed to access.

### Step 3: Find a free frame

The OS looks for a free frame in physical RAM.
If no frame is free, the OS must choose a victim page to remove.

### Step 4: Read the page from disk

The required page is read from disk into RAM.
This is slow compared to memory access.

### Step 5: Update the page table

The OS updates the page table to show that the page is now in RAM.

### Step 6: Restart the instruction

The instruction that caused the page fault is restarted.
Now the page is available in memory.

### Page Fault Diagram

Process accesses page
        |
        v
Is page in RAM?
        |
        +-- Yes --> Continue normally
        |
        +-- No --> Page fault
                    |
                    v
              OS handles fault
                    |
                    v
              Load page from disk
                    |
                    v
              Update page table
                    |
                    v
              Restart instruction

## 9. Valid and Invalid Bits

Page table entries often contain a bit that tells whether the page is currently valid in RAM.
Valid = page is in RAM
Invalid = page is not in RAM or access is not allowed
Example:
If the process accesses Page 1, a page fault occurs.
Importance: [IMPORTANT]

## 10. Page Replacement

Sometimes RAM is full.
When a new page must be loaded, the OS must choose an existing page to remove from RAM.
This is called page replacement.
The page chosen for removal is called the victim page.

### Simple definition

Page replacement is the process of choosing which page to remove from RAM when a free frame is not available.
Importance: [MUST KNOW]

## 11. Dirty Bit

When a page is modified in RAM, the OS must eventually write it back to disk.
To track this, page table entries often use a dirty bit.
Dirty bit = 1: page was modified
Dirty bit = 0: page was not modified
If a victim page is dirty:
Write it back to disk before removing it.
If a victim page is not dirty:
No need to write it back.
This saves time.
Importance: [IMPORTANT]

## 12. Page Replacement Algorithms

The OS needs a rule to decide which page to replace.
Common algorithms:
FIFO
LRU
Optimal Page Replacement
Importance: [MUST KNOW]

## 13. FIFO Page Replacement

FIFO stands for First In, First Out.
The page that has been in memory the longest is replaced.
Oldest page is removed first.

### FIFO Example

Frames available:
3
Reference string:
7, 0, 1, 2, 0, 3, 0, 4
Step by step:
Total page faults:
7

### Advantages of FIFO

Simple to understand.
Easy to implement.

### Disadvantages of FIFO

Does not consider how often a page is used.
May remove a frequently used page.
Can suffer from Belady’s anomaly.
Importance: [MUST KNOW]

## 14. LRU Page Replacement

LRU stands for Least Recently Used.
The page that has not been used for the longest time is replaced.
Remove the page that was used least recently.

### LRU Example

Frames available:
3
Reference string:
7, 0, 1, 2, 0, 3, 0, 4
Step by step:
Total page faults:
6
In this example, LRU performs better than FIFO.

### Advantages of LRU

Usually performs well.
Keeps recently used pages in memory.
Based on the idea that recently used pages may be used again soon.

### Disadvantages of LRU

Harder to implement perfectly.
Requires tracking page usage.
Can add overhead.
Importance: [MUST KNOW]

## 15. Optimal Page Replacement

Optimal page replacement replaces the page that will not be used for the longest time in the future.
Replace the page whose next use is farthest away.

### Example

Frames available:
3
Reference string:
7, 0, 1, 2, 0, 3, 0, 4
At each replacement, the algorithm looks into the future.
For example, when choosing between pages 7, 0, and 1 before loading page 2:
Page 7 is not used again soon.
Page 0 is used again later.
Page 1 is not used again soon.
So the algorithm replaces a page that is least useful in the future.
For this reference string, optimal page replacement gives:
6 page faults

### Important point

Optimal replacement gives the best possible number of page faults, but it is not practical because the OS cannot know the future.
It is mainly used as a theoretical benchmark.
Interview answer:
Optimal page replacement gives the minimum possible page faults, but it cannot be implemented perfectly in real systems because it requires future knowledge of page references.
Importance: [IMPORTANT]

## 16. FIFO vs LRU vs Optimal

Importance: [MUST KNOW]

## 17. Belady’s Anomaly

Belady’s anomaly is a strange behavior of FIFO page replacement.
Usually, adding more frames should reduce page faults.
But in FIFO, sometimes increasing the number of frames increases page faults.
Example idea:
With 3 frames: 9 page faults
With 4 frames: 10 page faults
This is called Belady’s anomaly.
Important interview point:
Belady’s anomaly can occur in FIFO page replacement. It does not occur in stack-based algorithms like LRU and Optimal.
Importance: [GOOD TO KNOW]

## 18. Thrashing

Thrashing is a very important interview concept.

### What is thrashing?

Thrashing happens when the system spends most of its time swapping pages between RAM and disk instead of executing useful work.
In simple words:
Thrashing means too many page faults and too little actual processing.

### Why does thrashing happen?

Thrashing can happen when:
Too many processes run at the same time.
Each process has too few frames.
Processes do not have their active pages in memory.
Memory is overloaded.

### Symptoms of thrashing

High disk activity
Low CPU utilization
Many page faults
System becomes very slow

### Simple example

Suppose the CPU is mostly waiting for pages to load from disk.
CPU utilization = 10%
Disk activity = very high
Page fault rate = very high
The system is thrashing.
Importance: [MUST KNOW]

## 19. How to Fix Thrashing

Common ways to reduce thrashing:

### 1. Reduce the number of running processes

If fewer processes are active, each process can get more frames.

### 2. Add more RAM

More physical memory means more frames.

### 3. Improve program locality

Programs that use nearby pages together are more memory-efficient.
Good locality:
Use pages 1, 2, 3, then move slowly to 4, 5, 6.
Poor locality:
Jump randomly between pages 1, 100, 50, 900, 20.

### 4. Use working set model

Keep the currently active pages of each process in memory.
We will discuss this next.

## 20. Working Set

The working set is the set of pages a process is actively using during a recent time window.
Example:
If in the last few milliseconds a process referenced these pages:
1, 2, 3, 2, 4, 2, 3
Its working set is:
{1, 2, 3, 4}
The OS tries to keep the working set in RAM.
If the working set is in memory, page faults reduce.
If the working set is not in memory, thrashing may occur.
Importance: [IMPORTANT]

## 21. Locality of Reference

Working set is based on the idea of locality of reference.
Programs often access a small set of pages repeatedly for a while.

### Temporal locality

If a page was used recently, it may be used again soon.
Example:
A loop repeatedly uses the same variables.

### Spatial locality

If a page is used, nearby pages may be used soon.
Example:
Reading an array sequentially.
Importance: [GOOD TO KNOW]

## 22. TLB: Translation Lookaside Buffer

A TLB is a small, fast memory inside or near the CPU.
It stores recent page table translations.
TLB stands for:
Translation Lookaside Buffer
Importance: [MUST KNOW]

### Why Do We Need a TLB?

Without a TLB, every logical address translation may require:
Access page table in memory.
Access actual data in memory.
That means two memory accesses for every memory operation.
This is slow.
The TLB caches recent translations so the system can avoid repeated page table lookups.

### TLB Diagram

CPU generates logical address
        |
        v
Check TLB
        |
        +-- TLB hit --> Get frame number quickly
        |
        +-- TLB miss --> Check page table in memory
                         |
                         v
                    Get frame number
                         |
                         v
                    Update TLB if needed

## 23. TLB Hit and TLB Miss


### TLB hit

The page-to-frame translation is found in the TLB.
This is fast.

### TLB miss

The translation is not in the TLB.
The system must check the page table in memory.
This is slower.

## 24. Effective Access Time With TLB

This is sometimes asked in interviews.
Suppose:
Memory access time = 100 ns
TLB access time = 10 ns
TLB hit ratio = 90%
On TLB hit:
TLB access + one memory access
= 10 + 100
= 110 ns
On TLB miss:
TLB access + page table memory access + data memory access
= 10 + 100 + 100
= 210 ns
Effective access time:
EAT = 0.9 × 110 + 0.1 × 210
EAT = 99 + 21
EAT = 120 ns
So the average memory access time becomes 120 ns.
Importance: [GOOD TO KNOW]

## 25. Virtual Memory and Disk

Virtual memory uses disk storage to extend RAM.
But disk is much slower than RAM.
Approximate idea:
RAM access = very fast
Disk access = very slow
Because of this, too many page faults can make the system very slow.
Important interview point:
Virtual memory increases the apparent size of memory, but it does not make the system as fast as having more physical RAM.
Importance: [MUST KNOW]

## 26. Virtual Memory vs Physical Memory

Importance: [MUST KNOW]

## 27. Page Fault vs Segment Fault

This is a common confusion.

### Page fault

A page fault occurs when a required page is not currently in RAM.
It can be normal behavior in virtual memory.
Example:
A program accesses a page that was swapped out.
The OS loads it and continues.

### Segmentation fault

A segmentation fault occurs when a program accesses memory it is not allowed to access.
It is usually an error.
Example:
A program tries to access an invalid address or protected memory.
Interview answer:
A page fault means the page is not currently in physical memory. A segmentation fault means the memory access itself is invalid or unauthorized.
Importance: [IMPORTANT]

## 28. Practical Example: Why a Program Can Start Fast

Suppose you open a large application.
The application may be hundreds of megabytes on disk.
But it opens quickly because the OS does not load everything at once.
It loads:
Startup code
Initial data
Required libraries
Other parts are loaded only when needed.
This is demand paging in action.

## 29. Practical Example: Why a System Becomes Slow

Suppose you open many browser tabs.
Each tab needs memory.
If RAM becomes too full, the OS may start moving pages to disk.
When you switch to an inactive tab, it may freeze for a moment.
This can happen because the tab’s pages were removed from RAM and must be loaded again.
If many tabs do this repeatedly, the system may feel very slow.
This is related to page faults and thrashing.

## 30. Important Terms


## 31. Common Mistakes Beginners Make


### Mistake 1: Thinking virtual memory is the same as RAM

Virtual memory is not actual RAM.
It uses RAM plus disk-backed storage.
It gives the illusion of more memory, but disk access is much slower.

### Mistake 2: Thinking page faults are always errors

Page faults can be normal in virtual memory.
They simply mean the required page is not in RAM.

### Mistake 3: Confusing page fault with segmentation fault

Page fault:
Page not present in RAM.
Segmentation fault:
Invalid or unauthorized memory access.

### Mistake 4: Thinking more virtual memory always improves performance

More virtual memory can allow more programs to run, but if the system starts paging heavily, performance can become very poor.

### Mistake 5: Thinking FIFO is always better because it is simple

FIFO is simple but can perform poorly.
LRU is often better but has more overhead.

### Mistake 6: Forgetting that optimal replacement is theoretical

Optimal replacement requires future knowledge, so real systems cannot implement it perfectly.

### Mistake 7: Ignoring the TLB

TLB is important because it speeds up address translation.
Interviewers often ask how TLB affects memory access time.

## 32. Interview-Focused Points

Remember these for interviews:
Virtual memory allows processes to run even if they do not fit completely in RAM.
Demand paging loads pages only when needed.
A page fault occurs when a required page is not in RAM.
Page replacement selects a victim page when RAM is full.
FIFO replaces the oldest page.
LRU replaces the least recently used page.
Optimal replaces the page not used for the longest future time.
Optimal is theoretical.
Thrashing happens when paging dominates CPU work.
Working set tracks active pages to reduce thrashing.
TLB caches page table translations.
Dirty bit avoids unnecessary disk writes.

## 33. Beginner Interview Questions


### Question 1: What is virtual memory?

Good answer:
Virtual memory is a memory management technique that gives each process its own address space and allows programs to use more memory than physical RAM by moving pages between RAM and disk.

### Question 2: Why do we need virtual memory?

Good answer:
We need virtual memory because physical RAM is limited. It allows large programs to run, supports multitasking, and provides each process with its own protected address space.

### Question 3: What is demand paging?

Good answer:
Demand paging is a technique where pages are loaded into memory only when they are actually needed by the process.

### Question 4: What is a page fault?

Good answer:
A page fault occurs when a process accesses a page that is not currently present in physical memory.

### Question 5: What is page replacement?

Good answer:
Page replacement is the process of choosing which page to remove from RAM when a new page must be loaded and no free frame is available.

### Question 6: What is FIFO page replacement?

Good answer:
FIFO replaces the page that has been in memory the longest. It is simple but can perform poorly.

### Question 7: What is LRU page replacement?

Good answer:
LRU replaces the page that has not been used for the longest time. It usually performs better than FIFO but has more overhead.

### Question 8: What is thrashing?

Good answer:
Thrashing is a condition where the system spends most of its time swapping pages between RAM and disk instead of executing processes.

## 34. Intermediate Interview Questions


### Question 9: What happens when a page fault occurs?

Good answer:
The CPU traps to the OS. The OS validates the access, finds a free frame or selects a victim page, loads the required page from disk into RAM, updates the page table, and restarts the instruction.

### Question 10: What is the difference between a page fault and a segmentation fault?

Good answer:
A page fault means the requested page is not currently in physical memory but may be valid. A segmentation fault means the program made an invalid or unauthorized memory access.

### Question 11: What is the dirty bit?

Good answer:
The dirty bit indicates whether a page has been modified. If a dirty page is replaced, it must be written back to disk. If it is not dirty, it can be discarded without writing.

### Question 12: What is optimal page replacement?

Good answer:
Optimal page replacement replaces the page that will not be used for the longest time in the future. It gives the minimum possible page faults but is not practical because future references are unknown.

### Question 13: What is Belady’s anomaly?

Good answer:
Belady’s anomaly is a phenomenon in FIFO page replacement where increasing the number of frames can sometimes increase the number of page faults.

### Question 14: What is a TLB?

Good answer:
A TLB, or Translation Lookaside Buffer, is a small fast cache that stores recent logical-to-physical address translations to speed up paging.

### Question 15: What happens on a TLB miss?

Good answer:
On a TLB miss, the system must access the page table in memory to find the frame number. This is slower than a TLB hit. The translation may then be added to the TLB.

### Question 16: What is the working set model?

Good answer:
The working set model keeps the set of pages a process has referenced recently in memory. This helps reduce page faults and prevent thrashing.

### Question 17: How can thrashing be reduced?

Good answer:
Thrashing can be reduced by adding more RAM, running fewer processes at the same time, improving program locality, or using the working set model to ensure active pages stay in memory.

## 35. Scenario-Based Questions


### Scenario 1: CPU utilization is low, but disk activity is extremely high. What might be happening?

Good answer:
The system may be thrashing. It is spending too much time moving pages between disk and RAM instead of executing processes.

### Scenario 2: A program starts quickly even though it is very large. Why?

Good answer:
The operating system may use demand paging. It loads only the pages needed to start the program, and loads other pages later when they are accessed.

### Scenario 3: A process accesses a page that is not in RAM, but the access is valid. What happens?

Good answer:
A page fault occurs. The OS loads the required page from disk into RAM, updates the page table, and restarts the instruction.

## 36. Simple Page Replacement Practice Method

When solving page replacement questions, follow these steps:

### Step 1: Note the number of frames

Example:
Frames = 3

### Step 2: Read the reference string

Example:
7, 0, 1, 2, 0, 3, 0, 4

### Step 3: Process each reference one by one

For each reference:
If the page is already in a frame, it is a hit.
If the page is not in a frame, it is a fault.

### Step 4: For a fault, choose the victim page

Use the algorithm rule:
FIFO: replace oldest page
LRU: replace least recently used page
Optimal: replace page used farthest in future

### Step 5: Count total faults

The final count is your answer.

## 37. Quick Comparison Tables


### FIFO vs LRU


### Demand Paging vs Full Loading


### Page Fault vs TLB Miss

A TLB miss may still result in a valid page in RAM.
A page fault means the page must be loaded from disk.

## 38. Memory Tricks


### Virtual Memory

Remember:
Virtual memory = RAM + smart use of disk

### Page Fault Steps

Remember:
Trap -> Check -> Frame -> Disk -> Update -> Restart

### FIFO vs LRU vs Optimal

Remember:
FIFO = Oldest
LRU = Least Recently Used
Optimal = Farthest Future Use

### Thrashing

Remember:
Too many faults, too little work

## 39. Key Takeaways

Virtual memory allows processes to use more memory than physical RAM.
It uses disk as an extension of RAM.
Demand paging loads pages only when needed.
A page fault occurs when a needed page is not in RAM.
Page replacement chooses a victim page when RAM is full.
FIFO replaces the oldest page.
LRU replaces the least recently used page.
Optimal replacement is theoretical but gives the best result.
Thrashing occurs when paging consumes most system time.
Working set helps keep active pages in memory.
TLB speeds up address translation.
Dirty bit avoids unnecessary disk writes.

## 40. Common Mistakes

Thinking virtual memory is the same as physical RAM.
Thinking page faults are always errors.
Confusing page fault with segmentation fault.
Assuming optimal replacement is practical.
Forgetting the dirty bit during page replacement.
Ignoring TLB in address translation questions.
Thinking adding more frames always reduces faults in FIFO.
Confusing thrashing with normal slow disk access.

## 41. Interview Questions


### Beginner

What is virtual memory?
Why is virtual memory needed?
What is demand paging?
What is a page fault?
What is page replacement?
What is FIFO page replacement?
What is LRU page replacement?
What is thrashing?
What is a TLB?
What is a dirty bit?

### Intermediate

Explain the steps involved in handling a page fault.
Compare FIFO, LRU, and Optimal page replacement.
What is Belady’s anomaly?
What is the working set model?
How does TLB improve paging performance?
What is the difference between TLB miss and page fault?
How can thrashing be detected and reduced?
What is locality of reference?
Why is optimal page replacement not practical?
How does virtual memory help multitasking?

## 42. Quick Revision Summary

If you only have two minutes before an interview:
Virtual memory = illusion of larger memory.
Uses RAM + disk.
Demand paging = load pages only when needed.
Page fault = required page not in RAM.
Page replacement = choose victim page.
FIFO = oldest page.
LRU = least recently used page.
Optimal = farthest future use, theoretical.
Thrashing = too much paging, too little work.
Working set = active pages of a process.
TLB = fast cache for address translation.
Dirty bit = modified page must be written back.

## 43. 10 Memory Points

Virtual memory makes limited RAM feel larger.
Demand paging loads pages only when needed.
Page fault means page is not in RAM.
Page replacement chooses a victim page.
FIFO replaces the oldest page.
LRU replaces the least recently used page.
Optimal replacement is theoretical best.
Thrashing happens when paging dominates execution.
TLB speeds up logical-to-physical translation.
Dirty bit tells whether a page must be written back to disk.
End of Chapter 8.

