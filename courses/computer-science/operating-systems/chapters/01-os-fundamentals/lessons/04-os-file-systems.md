---
lesson_id: OPERATING-SYSTEMS-CH01-L04
title: "File Systems"
chapter_id: OPERATING-SYSTEMS-CH01
course_id: OPERATING-SYSTEMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 25
order: 4
tags: "file-systems,files,directories,permissions,allocation"
original_slug: "os-file-systems"
---

**Summary.** Chapter 9: File Systems
**Prerequisites.** None recorded.

---

Overall importance: [IMPORTANT]
File systems are essential for backend, systems programming, and Linux-based interviews. Understanding how files are stored, accessed, and protected is critical for debugging real-world application performance and storage issues.

## 1. Simple Introduction

When a computer is turned off, RAM loses all its data.
To keep data permanently, computers use secondary storage like Hard Disk Drives (HDDs) or Solid State Drives (SSDs).
But a disk is essentially just a massive block of billions of microscopic magnetic or electronic switches. If the OS just dumped data onto the disk randomly, it would be impossible to find anything later.
We need a system to organize, name, and track this data.
This system is called a File System.

## 2. What Is a File?

[MUST KNOW]
A file is a named collection of related information recorded on secondary storage.
From the user’s perspective, a file is a document, an image, a video, or a program. From the OS’s perspective, a file is simply a logical sequence of bytes stored on a disk.

### Types of Files

Regular files: Text, binary, images, audio.
Directories (Folders): Files that contain information about other files.
Special files: Devices, pipes, and sockets (especially in Linux/Unix).

## 3. File Attributes

To manage files, the OS stores metadata (data about data) for every file. These are called file attributes.

## 4. Directories (Folders)

A directory is a special type of file whose sole purpose is to organize other files.

### Real-World Analogy: The Filing Cabinet

The disk is the physical filing cabinet.
A file is a paper document.
A directory is a folder holding related documents.
A subdirectory is a smaller folder placed inside a larger folder.
The OS uses a Directory Tree structure to organize files hierarchically, starting from a single top-level directory called the Root.

## 5. What Is a File System?

[MUST KNOW]
A file system is the specific method and data structure the OS uses to organize, store, and retrieve files on a storage device.
Without a file system, data on a disk is just one giant, meaningless block of bits. The file system acts as the index and the librarian.

#### Common File Systems

FAT32 / exFAT: Older, simple, widely compatible (used in USB drives).
NTFS: Standard for modern Windows.
ext4: Standard for most Linux distributions.
APFS: Standard for modern macOS and iOS.
When you format a hard drive, you are choosing which file system to build on it.

## 6. File Allocation Methods

[MUST KNOW]
When you save a 10 MB video file, the OS must find space on the disk to store it. But how does the OS remember which physical blocks on the disk belong to this specific file?
There are three classic methods taught in OS theory (and frequently asked in interviews).

### A. Contiguous Allocation

The OS allocates a single, continuous chunk of disk blocks for the file.
File A: Blocks [10, 11, 12, 13, 14]
File B: Blocks [15, 16]
Pros: Extremely fast to read sequentially because the disk head doesn't need to jump around.
Cons: External fragmentation (free space gets broken into tiny unusable chunks). Also, it is very hard to make a file larger later because the adjacent blocks might already be taken.

### B. Linked Allocation

The file is broken into blocks, and each block contains a pointer to the next block.
Block 10 (Data + Pointer to 25) -> Block 25 (Data + Pointer to 4) -> Block 4 (Data + End Pointer)
Pros: No external fragmentation. Files can grow easily.
Cons: Terrible for random access (to read the 100th block, you must read the first 99 blocks to follow the pointers). If one block is corrupted and the pointer is lost, the rest of the file is gone.

### C. Indexed Allocation

The OS creates a special block called an Index Block for each file. This index block contains an array of pointers to all the actual data blocks.
Index Block for File A: [Points to 10, Points to 25, Points to 4]
Pros: Supports fast direct/random access. No external fragmentation.
Cons: The index block itself takes up memory. For massive files, the index block might become too large to fit in a single disk block.
Modern file systems (like ext4) use advanced variations of Indexed Allocation (like extents and B-trees).

## 7. File Paths

To find a file, you need its path.

### Absolute Path

The complete path starting from the root directory. It never changes regardless of where you currently are in the system.
Windows: C:\Users\Alice\Documents\resume.pdf
Linux/Mac: /home/alice/documents/resume.pdf

### Relative Path

The path relative to your Current Working Directory (where you are right now).
If you are in /home/alice, the relative path is documents/resume.pdf.
. means current directory.
.. means parent directory.

## 8. File Permissions

[MUST KNOW]
Operating systems must protect files from unauthorized access. They do this using permissions.
In Linux/Unix, every file has three sets of permissions:
Owner: The user who created/owns the file.
Group: A specific group of users.
Others: Everyone else on the system.
Each set can have three actions:
Read (r): View the file contents (or list directory contents).
Write (w): Modify or delete the file.
Execute (x): Run the file as a program (or enter the directory).

#### Example: rwxr-xr--

rwx (Owner): Can read, write, and execute.
r-x (Group): Can read and execute, but not modify.
r-- (Others): Can only read.

#### Octal Representation

Interviewers love asking you to translate letters to numbers.
Read = 4
Write = 2
Execute = 1
Add them up!
Owner (rwx) = 4+2+1 = 7
Group (r-x) = 4+0+1 = 5
Others (r--) = 4+0+0 = 4
Result: 754

## 9. File Descriptors

[MUST KNOW]
When a program opens a file in Linux, the OS doesn't give the program the file's name or physical disk location. Instead, it gives the program an integer called a File Descriptor (FD).
The program uses this integer to read or write to the file.

#### Standard File Descriptors

Every Linux process starts with three FDs already open:
0: Standard Input (stdin) - usually the keyboard.
1: Standard Output (stdout) - usually the terminal screen.
2: Standard Error (stderr) - usually the terminal screen for errors.
This is why in Linux you can redirect output using > (which redirects FD 1) or 2> (which redirects FD 2).

## 10. Basic Linux File System Concepts

[IMPORTANT]
If you are interviewing for a backend or systems role, you must understand these Linux-specific file concepts.

### 1. "Everything is a file"

In Linux, almost everything is treated as a file.
Regular documents are files.
Directories are files.
Hardware devices (like your keyboard or disk) are files located in /dev.
Network sockets are files. This allows programs to use the exact same read() and write() commands to interact with a text document or a network connection.

### 2. The Root Directory (/)

Unlike Windows, which has multiple roots (C:\, D:\), Linux has a single, unified tree starting at the root /. All drives and USB sticks are "mounted" as folders inside this single tree.

### 3. Inodes (Index Nodes)

[MUST KNOW] An inode is a data structure on the disk that stores all the metadata about a file (permissions, owner, size, timestamps, and pointers to the data blocks). Crucial Interview Fact: The inode does NOT store the file name. File names are stored in the directory file that links the name to the inode number.

### 4. Hard Links vs Soft (Symbolic) Links

Hard Link: A second name pointing to the exact same inode. If you delete the original name, the file still exists because the hard link still points to the inode.
Soft Link (Symlink): A special file that just contains the path to another file (like a shortcut in Windows). If you delete the original file, the soft link breaks.

## 11. Important Terms


## 12. Common Mistakes Beginners Make


### Mistake 1: Thinking the inode stores the file name.

The directory stores the file name and maps it to the inode number. The inode only stores metadata and data locations.

### Mistake 2: Confusing "running out of disk space" with "running out of inodes."

A disk can have 100 GB of free space, but if it has millions of tiny 1-byte files, it will run out of inodes. When inodes are exhausted, you cannot create any new files, even though you have plenty of storage space!

### Mistake 3: Thinking delete immediately wipes the file data.

When you delete a file, the OS just removes the directory entry and marks the inode and data blocks as "free." The actual 1s and 0s remain on the disk until they are overwritten by new data.

### Mistake 4: Forgetting standard file descriptors.

Many beginners don't realize that stdin, stdout, and stderr are just file descriptors (0, 1, and 2) under the hood.

## 13. Interview-Focused Points

File Allocation: Be ready to compare Contiguous, Linked, and Indexed allocation. Modern systems use Indexed (often via B-Trees or Extents).
Inodes: Know what they are, what they store, and the "out of inodes" scenario.
File Descriptors: Know that processes interact with files via integer FDs, and know the standard 0, 1, 2.
Permissions: Be able to convert rwxr-xr-x to 755 in your head.
Everything is a file: Understand this Linux philosophy for handling I/O and devices.

## 14. Beginner Interview Questions


### Question 1: What is a file system?

Good answer:
A file system is the method and data structure the operating system uses to organize, name, store, and retrieve data on a storage device. Without it, a disk is just a meaningless collection of bits.

### Question 2: What is the difference between an absolute and a relative path?

Good answer:
An absolute path specifies the complete location of a file starting from the root directory (e.g., /home/user/file.txt). A relative path specifies the location relative to the current working directory (e.g., ./docs/file.txt).

### Question 3: What are the three basic file permissions in Linux?

Good answer:
Read (view contents), Write (modify contents), and Execute (run as a program or enter a directory). These are applied to the Owner, Group, and Others.

### Question 4: What is a file descriptor?

Good answer:
A file descriptor is a non-negative integer used by the OS kernel to identify an open file, socket, or device within a specific process. Standard inputs and outputs use FDs 0, 1, and 2.

## 15. Intermediate Interview Questions


### Question 5: Compare Contiguous, Linked, and Indexed file allocation.

Good answer:
Contiguous stores files in continuous blocks; it's fast for sequential access but suffers from external fragmentation. Linked uses pointers in each block to the next; it solves fragmentation but is slow for random access. Indexed uses a central index block containing all pointers, supporting both fast direct access and dynamic file growth without external fragmentation.

### Question 6: What is an Inode in Linux? What does it NOT store?

Good answer:
An inode is a data structure that stores all file metadata (permissions, owner, size, timestamps) and pointers to the data blocks on the disk. Crucially, it does not store the file name; the file name is stored in the directory file that maps names to inode numbers.

### Question 7: Your server has 500 GB of free disk space, but you get an error saying "No space left on device" when trying to create a new file. What could be wrong?

Good answer:
The system has likely run out of inodes. Every file, no matter how small, requires an inode. If the server hosts millions of tiny files (like session cache files), it can exhaust the fixed number of inodes allocated during formatting, preventing new files from being created despite having physical storage space.

### Question 8: What is the difference between a hard link and a soft link?

Good answer:
A hard link is a direct pointer to the same underlying inode as the original file. If the original file name is deleted, the data remains accessible via the hard link. A soft link (symlink) is a separate file that simply contains the path to the target file. If the target file is deleted, the soft link becomes broken.

## 16. Scenario-Based Questions


### Scenario 1: You write a Python script that opens 10,000 files simultaneously but never closes them. The program crashes with an OSError: [Errno 24] Too many open files. Why?

Good answer:
Every time a file is opened, the OS assigns it a file descriptor. The OS imposes a limit on the maximum number of file descriptors a single process can hold open at once (often 1024 by default in Linux) to prevent one program from exhausting system resources. The script needs to close files after use or use context managers (with open(...)) to handle them properly.

### Scenario 2: You change the permissions of a directory to chmod 444 dir_name (Read-only for everyone). Users complain they cannot create new files inside it, but they can read existing files. Why?

Good answer:
To create or delete a file inside a directory, a user needs Write permission on the directory itself, because creating a file means modifying the directory's internal list of names and inodes. Read permission only allows listing the contents.

## 17. Quick Revision Summary

If you only have two minutes before an interview:
File System: OS structure to manage disk data.
Inode: Stores metadata and block pointers. Does NOT store file name.
File Descriptors: Integers (0, 1, 2) used by processes to interact with open files.
Permissions: Read (4), Write (2), Execute (1). Evaluated for Owner, Group, Others.
Allocation: Indexed is the modern standard (avoids contiguous fragmentation and linked slowness).
Everything is a file: Linux treats devices and sockets as files for unified I/O.
Out of Inodes: Can happen even with free disk space if there are too many tiny files.

## 18. Key Takeaways

A file system translates a raw disk into an organized, searchable hierarchy.
Contiguous allocation is fast but fragments; Linked allocation is slow; Indexed allocation is the best balance and used in modern systems.
Inodes are the backbone of Linux file systems, tracking all metadata except the filename.
File descriptors abstract file I/O into simple integer handles for processes.
Understanding the "Everything is a file" philosophy is crucial for Linux backend development.
Permission errors are often tied to directory write-access, not just file access.

## 19. Common Mistakes (Recap)

Believing inodes store filenames.
Confusing disk space exhaustion with inode exhaustion.
Forgetting that creating a file requires Write permission on the parent directory.
Thinking deleting a file securely wipes the data immediately.
Ignoring the limits on open file descriptors in server applications.

## 20. 10 Memory Points

File System = The disk's librarian and index.
Inode = Metadata + Block Pointers (No filename!).
File Descriptor = Integer handle for open files (0=In, 1=Out, 2=Err).
Indexed Allocation = The modern standard for disk blocks.
Contiguous Allocation = Fast but causes external fragmentation.
Permissions = Read(4) + Write(2) + Execute(1).
Absolute Path = Starts at Root (/).
Relative Path = Starts at Current Directory (./).
Hard Link = Points to the Inode.
Soft Link = Points to the Path.
End of Chapter 9.

