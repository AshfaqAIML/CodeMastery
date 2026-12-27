---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH03-L06
title: "How a Computer Starts: The Boot Process from Button to Screen"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH03
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 22
order: 6
tags: "boot-process,bios,uefi,post,bootloader,kernel,operating-system,user-space,efi"
original_slug: "how-a-computer-starts-boot-process"
---

**Summary.** When you press the power button, the computer is just a collection of cold, silent silicon and metal. Within seconds, it transforms into a complex, interactive system. This part traces that exact journey — the "boot process" — step by step. We will follow the electrical signal from the button, through the firmware, the bootloader, and the kernel, until the operating system finally asks for your password.
**Prerequisites.** label: Part 7 — Hardware Overview (ROM, Firmware); subjectSlug: computer-science-foundations; tutorialSlug: computer-hardware-overview; label: Part 9 — Memory (RAM); subjectSlug: computer-science-foundations; tutorialSlug: memory-hierarchy-addresses-stack-heap-virtual; label: Part 11 — Motherboard (BIOS, UEFI, Storage interfaces); subjectSlug: computer-science-foundations; tutorialSlug: motherboard-buses-pcie-usb-sata-bios-uefi

**Learning objectives.** By the end of this lesson you should be able to:
- The origin of the word "booting"
- Step 1: Power and the first instruction
- Step 2: POST (Power-On Self-Test)
- Step 3: Finding the Bootloader
- Step 4: The Bootloader's job
- Step 5: The Kernel takes over
- Step 6: User Space and the login screen

---

# How a Computer Starts: The Boot Process from Button to Screen

## 12.1 Why Is It Called "Booting"?

When a computer is turned off, it has no operating system in its memory (RAM). But the operating system is the software that knows how to read the storage drive to load programs. How can the computer load the OS if it needs the OS to load things?

This is a classic chicken-and-egg problem. The solution is a chain of tiny, specialized programs that pull each other up into memory, one step at a time. In the 1970s, engineers compared this to the impossible physical feat of "pulling yourself up by your own bootstraps." The term was shortened to **booting**.

Here is the complete chain, from dead hardware to a live system:

```text
Power Button
    ↓
1. Firmware (BIOS/UEFI) wakes up
    ↓
2. POST (Hardware Check)
    ↓
3. Finds the Bootloader on the Storage Drive
    ↓
4. Bootloader loads the Kernel into RAM
    ↓
5. Kernel initializes hardware and drivers
    ↓
6. User Space starts (Login Screen)
```

## 12.2 Step 1: Power and the First Instruction

When you press the power button, the Power Supply Unit (PSU) starts sending electricity to the motherboard. Once the voltage is stable, the PSU sends a specific electrical signal to the motherboard called the **"Power Good"** signal.

This signal tells the CPU: *"The power is stable. You can start working."*

The CPU wakes up. But its RAM is completely empty. It has no instructions to execute. By physical design, when a CPU resets, it is hardcoded to look for its very first instruction at one specific, permanent memory address. That address is wired directly to the **ROM chip** on the motherboard, which holds the **Firmware** (the BIOS or UEFI, which we met in Part 11).

The CPU reads the firmware code and begins executing it. The firmware is now in charge.

## 12.3 Step 2: POST (Power-On Self-Test)

Before the firmware tries to load an operating system, it needs to make sure the basic hardware is actually working. It runs a diagnostic sequence called the **POST (Power-On Self-Test)**.

**POST (Power-On Self-Test):** A rapid series of hardware checks performed by the firmware immediately after power-on to ensure critical components like the CPU, RAM, and keyboard are present and functioning.

During POST, the firmware:

- Checks the CPU registers.
- Tests the first few megabytes of RAM to ensure it can hold data.
- Checks if essential input devices (like a keyboard) are connected.
- Initializes the video card so it can display text on the screen.

If POST finds a critical failure (for example, no RAM is installed), the computer cannot show an error on screen because the video system isn't ready yet. Instead, the motherboard speaker will emit a specific pattern of beeps called **beep codes** to tell a technician what is broken. If POST passes, you usually see the manufacturer's logo on the screen.

## 12.4 Step 3: Finding the Boot Device

The hardware is healthy. Now the firmware needs to find the operating system. But the OS is asleep on the storage drive (the SSD or HDD).

The firmware checks a pre-configured list called the **Boot Order** (or Boot Priority). It might look like this:

1. USB Drive
1. Network (PXE boot)
1. Internal NVMe SSD

The firmware checks the first device. Is there a bootable system here? If no, it checks the next. This is why, if you plug in a USB drive containing an operating system installer and restart, the computer will boot from the USB instead of your normal Windows or macOS drive.

> info: Legacy BIOS vs. Modern UEFI: Old BIOS systems looked for a tiny 512-byte "boot sector" at the very beginning of the drive. Modern UEFI systems are smarter: they look for a specific folder (the EFI System Partition) on the drive that contains boot files. Both achieve the same goal: finding the next link in the chain.

## 12.5 Step 4: The Bootloader

Once the firmware finds the correct drive, it loads a tiny program from that drive into RAM and hands control to it. This tiny program is the **Bootloader**.

**Bootloader:** A small, specialized program whose only job is to locate the main Operating System Kernel on the storage drive, load it into RAM, and start it.

**Why do we need a bootloader? Why doesn't the firmware just load the OS directly?**

The firmware (BIOS/UEFI) is very basic. It knows how to talk to the motherboard, but it does not understand complex modern **file systems** (like NTFS or APFS, from Part 10). The OS Kernel is just a large file sitting somewhere on the drive. The firmware cannot find it.

The bootloader, however, *does* understand the file system. It wakes up, reads the drive, finds the file named "Kernel" (or "Windows Boot Manager" or "GRUB" on Linux), copies it into RAM, and jumps to its starting address.

Once the Kernel is in RAM, the bootloader's job is done. It quietly exits.

## 12.6 Step 5: The Kernel Takes Over

Now the star of the show wakes up: the **Kernel**.

**Kernel:** The absolute core of the Operating System. It is the master program that has complete control over everything in the system. It manages the CPU, memory, devices, and file systems.

When the Kernel first executes, the computer is still in a fragile state. The Kernel immediately performs massive initialization:

1. Memory Management: It sets up Virtual Memory (Part 9) and divides RAM into protected areas.
1. CPU Scheduling: It takes control of the CPU cores and prepares to run multiple processes at once.
1. Device Drivers: It loads "drivers" — small pieces of software that teach the Kernel how to talk to specific hardware (like your exact model of Wi-Fi card or GPU).
1. File Systems: It mounts the storage drives so files can actually be read and written.

> important: Key idea: The Kernel is the ultimate authority. If a normal application wants to draw a pixel on the screen or save a file, it cannot do it directly. It must politely ask the Kernel to do it on its behalf. This protects the hardware from buggy software.

## 12.7 Step 6: User Space and the Login Screen

Once the Kernel has stabilized the hardware, it starts the rest of the operating system. This brings us to a vital architectural concept: the division between **Kernel Space** and **User Space**.

- **Kernel Space** — A strictly protected area of memory where the Kernel and critical hardware drivers run. Code here has unlimited power. A bug here crashes the whole computer (the "Blue Screen of Death" or "Kernel Panic").
- **User Space** — The restricted area of memory where all normal applications run: your web browser, games, and even the graphical login screen. Code here is sandboxed. If a web browser crashes, only the browser closes; the Kernel survives.

The Kernel launches the first User Space programs: background services (like the network manager and audio system) and the **Display Manager** — the software that draws the graphical login screen.

You see the screen. You type your password. The Kernel verifies it, creates a "user session," and launches your desktop environment.

The boot process is complete. You are now in control.

## Where This Knowledge Is Used Later

- Operating Systems (Part 20): The Kernel's job (memory management, scheduling, drivers) is the entire focus of OS theory.
- System Administration / IT: Fixing a computer that "won't boot" requires knowing exactly which step of this chain is failing (e.g., beep codes mean POST failed; a blinking cursor means the bootloader failed).
- Cybersecurity (Part 25): "Bootkits" are advanced malware that infect the Bootloader or UEFI firmware, allowing them to load before the OS and hide from antivirus software.
- Cloud Computing (Part 29): When you launch a Virtual Machine in the cloud, you are triggering this exact boot process on a remote server.

## Common Beginner Mistakes

1. Mistake: Thinking the BIOS/UEFI is part of the Operating System. **Why it happens:** It has a user interface and settings, so it looks like software. **Better approach:** The firmware is permanently burned (or flashed) onto the motherboard. It exists and functions even if you completely remove the hard drive and have no OS installed.
1. Mistake: Confusing the Bootloader with the OS. **Why it happens:** Bootloaders like GRUB sometimes show menus letting you choose an OS, making them look like the main event. **Better approach:** The bootloader is just a delivery truck. Its only job is to drop the Kernel into RAM and then get out of the way.
1. Mistake: Believing "restarting" is the same as shutting down and turning it back on. **Why it happens:** The result (a fresh OS) looks identical. **Better approach:** A "warm reboot" (restart) often skips the deep hardware POST checks to save time, because the hardware hasn't lost power. A "cold boot" (from a full shutdown) runs the complete hardware initialization.

## Check Your Understanding

### Practical Questions

1. Why does the CPU look at the ROM chip for its very first instruction instead of the RAM?
1. What happens if the POST detects that no RAM is installed?
1. Why can't the BIOS/UEFI just load the Windows or Linux Kernel directly without a bootloader?
1. What is the difference between Kernel Space and User Space, and why does the separation exist?
1. Which component is responsible for loading device drivers?

### Mini Exercises

1. The Boot Order: Restart your computer and enter the BIOS/UEFI settings. Find the "Boot Priority" list. What device is first? What happens if you change it to a device that doesn't exist? (Don't save the changes if you aren't sure!).
1. Trace the Chain: Write down the 6 steps of the boot process from memory. Next to each step, write the component responsible (e.g., Firmware, Bootloader, Kernel).

## Summary

- Booting is the chain of programs pulling each other into memory to solve the chicken-and-egg problem of loading an OS.
- The Power Good signal wakes the CPU, which immediately executes the Firmware (BIOS/UEFI) from the motherboard ROM.
- The Firmware runs the POST to verify hardware health, then searches the Boot Order for a valid drive.
- The Firmware loads the Bootloader, a tiny program that understands the drive's file system.
- The Bootloader finds the OS Kernel, loads it into RAM, and exits.
- The Kernel initializes memory, CPU scheduling, and device drivers, taking full control of the hardware.
- The Kernel launches User Space services, resulting in the graphical login screen.

## Learning Objectives (recorded)

- The origin of the word "booting"
- Step 1: Power and the first instruction
- Step 2: POST (Power-On Self-Test)
- Step 3: Finding the Bootloader
- Step 4: The Bootloader's job
- Step 5: The Kernel takes over
- Step 6: User Space and the login screen

## Key Takeaways (recorded)

- Hardware wakes Firmware. Firmware wakes Bootloader. Bootloader wakes Kernel. Kernel wakes Applications.
- The Kernel is the undisputed master of the hardware; applications only get what the Kernel allows.
- The separation of Kernel Space and User Space is what keeps a crashing web browser from crashing the whole computer.

## Self-Assessment (recorded)

- Explain why the CPU starts by reading the ROM chip?
- Define POST and explain what it checks?
- Explain the exact job of the Bootloader?
- Define the Kernel and list three things it initializes?
- Explain why a bug in User Space is less dangerous than a bug in Kernel Space?

