---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH06-L02
title: "Files and File Systems: Paths, Permissions, and Organization"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH06
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 24
order: 2
tags: "files,directories,folders,paths,absolute-path,relative-path,file-extensions,file-permissions,ntfs,fat32,exfat,ext4,journaling,metadata"
original_slug: "files-and-file-systems-paths-permissions"
---

**Summary.** In Part 10, we learned that storage drives save data in physical chunks called blocks. In Part 20, we saw that the Operating System manages those drives. This part bridges the two: how the OS translates raw physical blocks into the logical, organized world of files, folders, paths, and permissions that you and your programs actually interact with.
**Prerequisites.** label: Part 10 — Storage (understanding physical blocks); subjectSlug: computer-science-foundations; tutorialSlug: storage-hdd-ssd-nvme-file-systems-blocks; label: Part 20 — Operating Systems (understanding the OS role); subjectSlug: computer-science-foundations; tutorialSlug: operating-system-fundamentals

**Learning objectives.** By the end of this lesson you should be able to:
- Files and folders (directories)
- Absolute vs. relative paths
- File extensions and metadata
- File permissions (Read, Write, Execute)
- The file system and journaling
- Common file systems: FAT32, exFAT, NTFS, ext4

---

# Files and File Systems: Paths, Permissions, and Organization

## 21.1 The Logical View: Files and Folders

To a hard drive, data is just a sea of billions of physical blocks (Part 10). But to a human or a program, data needs to be organized into meaningful units. The Operating System provides this logical layer.

- **File** — A named, logical collection of related data stored on a drive. It could be a document, an image, or a compiled program.
- **Folder (or Directory)** — A logical container used to organize files and other folders into a hierarchy. (Computer scientists traditionally use the word "directory," while everyday users say "folder." They mean the exact same thing).

Folders can contain files, and they can contain other folders (subdirectories). This creates a tree structure (Part 19) that starts at a single, top-level root.

```text
/ (Root Directory)
├── home/
│   └── alice/
│       ├── documents/
│       │   └── resume.txt
│       └── photos/
│           └── vacation.jpg
└── etc/
    └── config.sys
```

## 21.2 Paths: Finding Your Way

When a program wants to open `resume.txt`, it cannot just say "open resume." There might be fifty files named "resume" on the computer. It must provide the exact route to the file. This route is called a **path**.

There are two ways to write a path:

### Absolute Path

**Absolute Path:** The complete, exact address of a file, starting from the very top of the file system (the root). It always points to the same place, no matter where you currently are.

On Linux/macOS, the root is a forward slash `/`. On Windows, it is a drive letter like `C:\`.

```bash
/home/alice/documents/resume.txt
```

### Relative Path

**Relative Path:** A path that starts from your *current location* (called the Current Working Directory). It does not start from the root.

If you are currently standing inside the `alice` folder, the relative path to the resume is simply:

```bash
documents/resume.txt
```

> analogy: Real-World Analogy An absolute path is like a full GPS coordinate or a complete postal address (123 Main St, Springfield, IL). It works for anyone, anywhere in the world. A relative path is like giving local directions: "Go out my front door and turn left." This only works if the person listening is already standing inside your house. If they are in another city, "turn left" is useless.

> warning: Common Bug: A massive percentage of beginner programming errors (like "File Not Found") happen because the code uses a relative path, but the program is being executed from a different working directory than the programmer assumed. When in doubt, use an absolute path.

## 21.3 File Extensions and Metadata

Most files have a name and an **extension** — a suffix following a dot, like `.txt`, `.jpg`, or `.exe`.

**What an extension actually is:** It is simply a naming convention. It tells the Operating System (and the user) what kind of data is inside the file, so the OS knows which application to open it with.

**What an extension is NOT:** It does not magically change the file's contents. Remember Part 6: all files are just bytes. If you take a text file named `notes.txt` and rename it to `notes.jpg`, it does not become a picture. The OS will just be very confused when it tries to open it with an image viewer.

Beyond the name, the OS tracks **metadata** (data about data, from Part 4) for every file:

- Size (in bytes)
- Creation and modification dates
- Owner and permissions
- The physical block addresses where the data actually lives

## 21.4 File Permissions: Who Can Do What?

In Part 20, we learned about user accounts. The OS must prevent User A from reading User B's private passwords. It does this using **file permissions**.

Every file and folder has three basic permission types:

- **Read (r)** — The right to view the contents of a file, or list the contents of a folder.
- **Write (w)** — The right to modify, delete, or rename the file, or add new files into a folder.
- **Execute (x)** — The right to run the file as a program or script, or (for a folder) the right to enter it and access its contents.

On systems like Linux and macOS, these permissions are assigned to three different groups of people:

1. Owner (u): The user who created the file.
1. Group (g): A specific team or group of users.
1. Others (o): Everyone else on the system.

```text
-rwxr-xr--  1 alice  developers  4096  Oct 24 10:00  deploy.sh
 │││ │││ │││
 │││ │││ └── Others: Read only (r--)
 │││ └────── Group:  Read & Execute (r-x)
 └────────── Owner:  Read, Write, Execute (rwx)
```

> important: Key idea: If you write a brilliant Python or Bash script, but you forget to give it "Execute" ( x ) permission, the OS will refuse to run it, usually throwing a "Permission denied" error. The code is perfect; the OS security rules are blocking it.

## 21.5 The File System and Journaling

The **File System** is the specific software structure the OS uses to keep track of all these files, folders, permissions, and physical blocks. It is the master map (Part 10).

Modern file systems use a critical safety feature called **journaling**.

**Journaling:** A technique where the file system keeps a "journal" (a log) of changes it is *about* to make before it actually makes them.

**Why do we need this?** Imagine you are saving a massive video file. The OS updates the file's data blocks, but before it can update the master map to say "the file is finished," the power goes out. Without journaling, the file system map is now corrupted, and the drive might become unreadable.

With journaling, the OS writes "I am about to update the map for video.mp4" in the journal. If the power dies, the OS reboots, reads the journal, realizes the job was interrupted, and safely rolls back the incomplete change. The drive survives intact.

## 21.6 Common File Systems

Different operating systems use different file systems, optimized for different needs.

*The major file systems*
| File System | Primary OS | Key Characteristics |
|---|---|---|
| **FAT32** | Older Windows, universally compatible | Very simple, works on Mac/PC/Consoles. *Major flaw:* Cannot store a single file larger than 4 GB. |
| **exFAT** | Modern USB drives, SD cards | The modern replacement for FAT32. Cross-platform compatible, but removes the 4 GB file size limit. Lacks advanced permissions. |
| **NTFS** | Windows (Internal drives) | Supports journaling, massive files, and complex Windows permissions. Macs can read it but cannot natively write to it. |
| **ext4** | Linux | The standard for Linux. Highly robust, handles millions of files efficiently, native Linux permissions. Windows cannot read it natively. |
| **APFS** | Apple (macOS, iOS) | Optimized specifically for modern SSDs and flash storage, with strong encryption and fast cloning. |

> tip: Practical Rule: If you are formatting a USB thumb drive to move files between a Windows PC and a Mac, format it as exFAT . If you format it as NTFS, the Mac won't let you copy files onto it. If you format it as FAT32, your 5 GB movie file won't fit.

## Where This Knowledge Is Used Later

- Backend Engineering & Cloud (Parts 28-30): Servers run Linux (ext4). Understanding absolute paths and read/write permissions is mandatory to deploy web applications and configure servers.
- Git and Version Control (Part 26): Git tracks changes to files. Understanding working directories and relative paths is how you navigate code repositories.
- Cybersecurity (Part 25): Many malware attacks rely on tricking the OS into granting "Write" or "Execute" permissions to the wrong user. Permission management is the first line of defense.
- Databases (Part 24): Database engines manage their own files on the disk. If the underlying file system doesn't support fast journaling, the database can corrupt during a crash.

## Common Beginner Mistakes

1. Mistake: Believing that changing a file's extension changes its format. **Why it happens:** It seems logical that renaming `image.txt` to `image.jpg` makes it a JPEG. **Better approach:** Remember that extensions are just labels for the OS. The internal bytes (Part 6) dictate the true format. You must use software to *convert* the data, not just rename the file.
1. Mistake: Hardcoding absolute paths in software projects. **Why it happens:** It works perfectly on the developer's specific laptop. **Better approach:** Use relative paths or configuration variables. If you write `C:\Users\John\project\data.csv`, the code will instantly crash when deployed to a server running Linux where that path doesn't exist.
1. Mistake: Ignoring the "Execute" permission on scripts. **Why it happens:** In Windows, double-clicking a `.bat` or `.exe` just runs it. In Linux/macOS, execution is a specific permission bit. **Better approach:** When writing shell scripts or deploying code to Linux servers, always ensure the file has the `+x` (execute) permission enabled.

## Check Your Understanding

### Practical Questions

1. What is the difference between a file and a directory?
1. If you are inside the /home/user folder, what is the relative path to /home/user/docs/notes.txt ?
1. Why does a modern file system use journaling?
1. If a file has permissions r-- for "Others", what can a stranger do to that file?
1. Why is FAT32 rarely used for modern internal hard drives?

### Mini Exercises

1. Open your computer's terminal (Command Prompt on Windows, Terminal on Mac/Linux). Type pwd (or cd on Windows) to see your absolute current working directory. Then use cd .. to move up one directory using a relative path.
1. Find a file on your computer, right-click it, and open "Properties" or "Get Info". Identify its absolute path, its size in bytes, and its exact creation date (metadata).

## Summary

- Files are logical collections of data; folders (directories) are logical containers that organize them into a tree.
- Absolute paths start from the root and are universal; relative paths start from the current working directory.
- File extensions are naming conventions for the OS, not actual transformations of the underlying bytes.
- File permissions (Read, Write, Execute) dictate who (Owner, Group, Others) can interact with a file.
- Journaling protects the file system map from corruption during sudden power losses.
- Different file systems (NTFS, ext4, exFAT) are optimized for different operating systems and use cases.

## Learning Objectives (recorded)

- Files and folders (directories)
- Absolute vs. relative paths
- File extensions and metadata
- File permissions (Read, Write, Execute)
- The file system and journaling
- Common file systems: FAT32, exFAT, NTFS, ext4

## Key Takeaways (recorded)

- The OS translates physical blocks into a logical tree of files and folders.
- Relative paths make code portable; absolute paths make it fragile.
- Permissions are the boundary between a user and the system's integrity.
- Always format cross-platform USB drives as exFAT.

## Self-Assessment (recorded)

- Explain the difference between an absolute and relative path using the GPS analogy?
- Read a Linux permission string like
- -rwxr-xr--
- and explain who can do what?
- Explain why journaling prevents drive corruption?
- Choose the correct file system (FAT32, exFAT, NTFS, ext4) for a specific scenario?

