---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH02-L05
title: "Bits, Bytes and Data Representation: How Everything Becomes Bits"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH02
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 5
tags: "bits,bytes,nibble,word,twos-complement,floating-point,ascii,unicode,utf-8,image-audio-video-representation"
original_slug: "bits-bytes-data-representation"
---

**Summary.** Part 5 taught you to count in binary. This part answers the bigger question: how does a computer store negative numbers, fractions, letters, emojis, photos, and songs using nothing but 0s and 1s? Every encoding is explained from first principles, with worked examples.
**Prerequisites.** label: Part 5 — Number Systems (binary, decimal, hex conversions); subjectSlug: computer-science-foundations; tutorialSlug: number-systems-binary-decimal-octal-hexadecimal

**Learning objectives.** By the end of this lesson you should be able to:
- The units of data: bit, nibble, byte, word
- Unsigned vs signed integers
- Two's complement: how computers store negative numbers
- Floating-point: how computers store fractions
- Character encoding: ASCII, Unicode, UTF-8
- How images, audio, and video become numbers

---

# Bits, Bytes and Data Representation: How Everything Becomes Bits

## 6.1 The Units of Data: Bit, Nibble, Byte, Word

Let us define the four units you will use constantly.

- **Bit** — One binary digit — a single 0 or 1. The smallest possible unit of information. Abbreviated **b**.
- **Nibble** — A group of 4 bits. Exactly one hexadecimal digit. A fun name, but a real term you will meet in low-level work.
- **Byte** — A group of 8 bits. The standard building block of storage. Abbreviated **B**. One byte can hold 256 different patterns (2⁸ = 256).
- **Word** — The natural chunk of data a CPU processes in one go. Word size depends on the machine: older computers used 16-bit words, and most modern desktop and laptop CPUs use 64-bit words. When you hear "a 64-bit system," this is what it refers to.

*Data units at a glance*
| Unit | Size | Patterns possible |
|---|---|---|
| Bit | 1 bit | 2 (0 or 1) |
| Nibble | 4 bits | 16 |
| Byte | 8 bits | 256 |
| Word (modern) | 64 bits | about 18 quintillion |

> important: Key idea: Every encoding scheme in this part is just an agreement about what a pattern of bits means . The bits themselves are identical; the interpretation changes. The pattern 01000001 can mean the number 65 — or the letter "A", depending on the agreement in use.

## 6.2 Unsigned Integers

An **integer** is a whole number: no fractions, no decimal point. Examples: 0, 1, 42, 1000.

An **unsigned integer** is an integer that can only be zero or positive. This is the direct binary counting you learned in Part 5.

How high can you count with a fixed number of bits? With *n* bits, you get 2ⁿ patterns, so the range is 0 to 2ⁿ − 1:

*Unsigned integer ranges*
| Bits | Smallest | Largest |
|---|---|---|
| 8 bits (1 byte) | 0 | 255 |
| 16 bits | 0 | 65,535 |
| 32 bits | 0 | about 4.29 billion |
| 64 bits | 0 | about 18 quintillion |

If a program tries to store 256 in an 8-bit unsigned number, there is no pattern for it — the value wraps or errors. This is called **overflow**, and it is a real source of bugs in production software.

## 6.3 Signed Integers: The Negative Number Problem

A **signed integer** can be positive, zero, or negative. But bits are just 0s and 1s — how do we express a minus sign?

The first idea most people have is to reserve one bit as a **sign bit**: 0 for positive, 1 for negative. For example, with 4 bits: 0011 = +3, 1011 = −3. This scheme is called **signed magnitude**. It works, but it has two serious problems:

- There are two zeros: +0 (0000) and −0 (1000). Wasteful and confusing.
- Adding a negative number requires special logic — ordinary binary addition gives wrong answers.

Computers want addition to "just work." The solution, used by virtually every modern computer, is called **two's complement**.

## 6.4 Two's Complement

**Two's complement:** A system for representing negative numbers in which the leftmost bit indicates the sign, and ordinary binary addition works correctly for positive and negative numbers alike.

**How to encode a negative number (three steps):**

1. Write the positive version in binary.
1. Flip every bit (0 becomes 1, 1 becomes 0).
1. Add 1.

### Worked Example 1: Store −5 in 8 bits

```text
Step 1:  +5 in 8 bits          00000101
Step 2:  flip every bit        11111010
Step 3:  add 1                 11111011

So −5 in 8-bit two's complement is 11111011.
```

**How to check it:** add −5 and +5 in binary:

```text
   11111011   (−5)
 + 00000101   (+5)
 ----------
 1 00000000

The 1 on the left spills outside the 8 bits and is dropped,
leaving 00000000 — exactly zero. The math works.
```

**How to read a two's complement number quickly:** treat the leftmost bit as having a *negative* place value. In 8 bits, the place values are:

```text
Bit:          1      1      1      1      1      0      1      1
Place value: −128    64     32     16      8      0      2      1

Sum: −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5
```

Notice the result matches. This negative-place-value trick is the fastest way to read any two's complement number.

### Signed Ranges

Because one pattern space is now shared between positives and negatives, the 8-bit signed range is:

*Signed integer ranges (two's complement)*
| Bits | Smallest | Largest |
|---|---|---|
| 8 | −128 | 127 |
| 16 | −32,768 | 32,767 |
| 32 | about −2.1 billion | about 2.1 billion |
| 64 | about −9.2 quintillion | about 9.2 quintillion |

> info: Why −128 but only +127? Zero occupies one of the 256 patterns on the positive side, so negatives get one extra value. This asymmetry trips up beginners, but it falls out naturally from the system.

## 6.5 Floating-Point Numbers: Storing Fractions

Integers cannot represent 3.14, 0.5, or −2.75. For numbers with fractional parts, computers use **floating-point** representation.

The idea copies scientific notation. In decimal, you can write 1,230,000 as 1.23 × 10⁶. A small number of digits (1.23) plus a scale factor (10⁶) represents a huge range of values.

Floating-point numbers do the same thing in binary. Every value is stored using three parts:

- **Sign** — Whether the number is positive or negative.
- **Fraction (mantissa)** — The significant digits of the number.
- **Exponent** — Where the binary point sits — effectively, the scale.

The international standard that defines this layout is called **IEEE 754**. A common version uses 32 bits: 1 sign bit, 8 exponent bits, and 23 fraction bits. A larger 64-bit version ("double precision") is even more common in serious calculations.

### The Precision Trap

Floating-point is clever, but it has a famous weakness. Just as 1/3 cannot be written exactly in decimal (it becomes 0.3333…), the fraction 0.1 cannot be written exactly in binary — the digits repeat forever. So 0.1 is stored as a very close approximation.

Consequence, in nearly every programming language:

```text
0.1 + 0.2  →  0.30000000000000004
```

> warning: Warning: Never compare floating-point results for exact equality, and never use floating-point for money. Financial systems use integer counts of cents or special decimal types instead. This is one of the most common real-world bugs.

## 6.6 Character Representation: ASCII

Text is stored as numbers too, using a lookup table called a **character encoding**: each character is assigned a number.

**ASCII (American Standard Code for Information Interchange):** A 7-bit encoding from the 1960s that assigns numbers 0–127 to the English alphabet (upper and lower case), digits, punctuation, and control characters.

*Selected ASCII codes*
| Character | Decimal code | Binary |
|---|---|---|
| (space) | 32 | 0100000 |
| 0 | 48 | 0110000 |
| A | 65 | 1000001 |
| B | 66 | 1000010 |
| a | 97 | 1100001 |

Notice the elegant design: digits "0"–"9" are consecutive (48–57), uppercase letters are consecutive (65–90), and lowercase are consecutive (97–122). Sorting text becomes simple number comparison.

**The problem:** ASCII has room for only 128 characters. No accents (é), no Greek, no Arabic, no Chinese, no emoji. The world needed something bigger.

## 6.7 Unicode: One Number for Every Character

**Unicode:** A universal standard that assigns a unique number — called a **code point** — to over 140,000 characters from virtually every writing system on Earth, plus symbols and emoji.

Code points are written like `U+0041` for "A" or `U+1F600` for the 😀 emoji. Unicode is just the numbering — it does not say how those numbers are stored as bytes. For that, you need an encoding.

## 6.8 UTF-8: How Unicode Becomes Bytes

**UTF-8:** A variable-length encoding for Unicode. Each character is stored in 1 to 4 bytes, depending on its code point.

*How UTF-8 sizes work*
| Kind of character | Bytes used | Example |
|---|---|---|
| ASCII characters | 1 byte | A, 7, ! |
| Accented European letters | 2 bytes | é, ñ |
| Most common Asian characters | 3 bytes | 中, あ |
| Rare symbols and emoji | 4 bytes | 😀 |

UTF-8 dominates the modern web for two reasons:

- ASCII compatibility: any ASCII text is already valid UTF-8, byte for byte. Old files kept working.
- Efficiency: English text stays at one byte per character, so nothing is wasted for the most common case.

> tip: Practical rule: When you ever store or transmit text, choose UTF-8 unless you have a specific reason not to. It is the default of the web, of most databases, and of modern programming languages.

## 6.9 Images as Numbers

An image is a grid of tiny colored dots called **pixels** (picture elements). Each pixel's color is stored as numbers.

The most common scheme is **RGB**: each pixel has three numbers — red, green, and blue intensity — each from 0 to 255, one byte each.

*Colors as RGB numbers*
| Color | Red | Green | Blue | Hex |
|---|---|---|---|---|
| Black | 0 | 0 | 0 | #000000 |
| White | 255 | 255 | 255 | #FFFFFF |
| Pure red | 255 | 0 | 0 | #FF0000 |
| Yellow | 255 | 255 | 0 | #FFFF00 |

Notice the hex column — this is exactly why Part 5 taught you hexadecimal. Web colors are RGB values written in hex, two digits per channel.

With 3 bytes per pixel, 256 × 256 × 256 ≈ 16.7 million colors are possible. A 1920 × 1080 screen displays over 2 million pixels — about 6 megabytes for a single uncompressed frame. Real image files are much smaller because they are **compressed** — stored in a shorter form that can be restored later.

## 6.10 Audio as Numbers

Sound is a wave of air pressure — continuous, analog. To store it, computers use **sampling**, introduced in Part 4: measure the wave's height at regular intervals and record each measurement as a number.

- **Sample rate** — How many measurements are taken per second. CD-quality audio uses 44,100 samples per second.
- **Bit depth** — How precisely each sample is measured — for example, 16 bits per sample gives 65,536 possible height values.

More samples and more bits mean higher fidelity and larger files. Like images, real audio files are usually compressed.

## 6.11 Video as Numbers

Video is simply a sequence of images — called **frames** — shown rapidly, typically 24 to 60 per second, plus an audio track.

Consider the raw size of one minute of full-HD video:

```text
1920 × 1080 pixels × 3 bytes  ≈  6.2 MB per frame
× 30 frames per second        ≈  186 MB per second
× 60 seconds                  ≈  over 11 GB per minute
```

That is why video relies heavily on compression — encoding that removes redundancy between frames. Without it, streaming would be impossible.

## 6.12 The Big Picture: Everything Is Bits

*How each type of information is encoded*
| Information type | Encoding approach |
|---|---|
| Whole numbers ≥ 0 | Unsigned binary |
| Whole numbers with negatives | Two's complement |
| Fractions and real numbers | Floating-point (IEEE 754) |
| Text | Unicode code points, stored as UTF-8 |
| Images | RGB numbers per pixel |
| Audio | Sampled wave-height numbers |
| Video | Sequences of frames + audio, compressed |
| Programs themselves | Numbers interpreted as instructions |

> important: Key idea: A computer never stores "meaning." It stores bit patterns, and the context — the program, the file format, the data type — decides what those patterns mean. This single insight explains half of the strange behaviors you will ever encounter in programming.

## Where This Knowledge Is Used Later

- C and C++ — data types like int, char, and float are exactly these encodings; overflow and precision bugs are classic C pitfalls.
- Parts 8–9 — CPU and Memory — word size, registers, and memory addresses build on bits and bytes.
- Databases (Part 24) — every column type (integer, decimal, text) maps to one of these encodings.
- Networking (Part 22) — data moves over networks as bytes; speeds are measured in bits per second.
- Machine Learning (Part 33) — models are fed numbers; text must become numbers (embeddings, Part 34) before a model can learn from it.

## Common Beginner Mistakes

1. Mistake: Thinking letters and numbers are fundamentally different things inside a computer. **Why it happens:** They look different on screen. **Better approach:** Both are bit patterns. "A" is simply the pattern 65 interpreted through ASCII. That is why "1" + "1" can produce "11" in some languages and 2 in others — the interpretation decides.
1. Mistake: Expecting decimal math to be exact in floating-point. **Why it happens:** 0.1 looks finite in decimal. **Better approach:** Remember: 0.1 repeats forever in binary, so it is stored as an approximation. Never compare floats for exact equality; never store money as float.
1. Mistake: Assuming one character is always one byte. **Why it happens:** True for ASCII text. **Better approach:** In UTF-8, characters take 1 to 4 bytes. Emoji are 4 bytes. This affects string lengths, database sizes, and text processing.
1. Mistake: Treating two's complement as an arbitrary trick. **Why it happens:** The flip-and-add-1 recipe feels magical. **Better approach:** Understand the payoff: ordinary addition works for positive and negative numbers with no special logic. Hardware gets simpler — that is why the scheme won.

## Check Your Understanding

### Practical Questions

1. Why can an 8-bit unsigned integer not store 300?
1. Why did signed magnitude lose to two's complement?
1. Why does 0.1 + 0.2 not equal exactly 0.3 on a computer?
1. Why did the world move from ASCII to Unicode?
1. What makes UTF-8 a good choice for the web?

### Exercises (answers below)

1. Store −12 in 8-bit two's complement.
1. Decode the 8-bit two's complement number 11100000.
1. What is the largest number storable in 16 unsigned bits?
1. Give the range of a 16-bit signed integer.
1. If "A" is ASCII 65, what is the code for "E"?
1. How many bytes does an uncompressed 100 × 100 pixel RGB image need?

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>+12 = 00001100 → flip: 11110011 → add 1: <strong>11110100</strong></li>
                    <li>Leftmost bit is 1, so negative: −128 + 64 + 32 = <strong>−32</strong></li>
                    <li>2¹⁶ − 1 = <strong>65,535</strong></li>
                    <li><strong>−32,768 to 32,767</strong></li>
                    <li>E is four letters after A: 65 + 4 = <strong>69</strong></li>
                    <li>100 × 100 × 3 = <strong>30,000 bytes</strong></li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Encode your birth year in 16-bit binary, then convert it to hex.
1. Take any sentence and look up the ASCII codes of its first three characters. Write the bits.
1. Send an emoji in a chat and consider: that single symbol travels as a 4-byte UTF-8 sequence.

## Summary

- A bit is one binary digit; a nibble is 4 bits; a byte is 8 bits; a word is the CPU's natural chunk size.
- Unsigned integers hold only zero and positives; n bits give the range 0 to 2ⁿ − 1.
- Negative integers use two's complement: flip the bits and add 1. Ordinary addition then works for all signs.
- Fractions use floating-point (IEEE 754): sign, fraction, and exponent — powerful but approximate.
- ASCII encodes 128 characters; Unicode numbers over 140,000; UTF-8 stores them in 1–4 bytes.
- Images are RGB numbers per pixel; audio is sampled wave heights; video is frames plus sound, heavily compressed.
- Bits have no inherent meaning — context decides what a pattern represents.

## Learning Objectives (recorded)

- The units of data: bit, nibble, byte, word
- Unsigned vs signed integers
- Two's complement: how computers store negative numbers
- Floating-point: how computers store fractions
- Character encoding: ASCII, Unicode, UTF-8
- How images, audio, and video become numbers

## Key Takeaways (recorded)

- Every type of information is an agreement about what bits mean.
- Two's complement exists so hardware can add without special cases.
- Floating-point trades exactness for enormous range.
- Text is numbers; images are numbers; sound is numbers. Computation is unified.

## Self-Assessment (recorded)

- Define bit, nibble, byte, and word?
- Encode −7 in 8-bit two's complement and verify by addition?
- Explain why financial software avoids floating-point?
- Explain the relationship between ASCII, Unicode, and UTF-8?
- Describe how a photograph is stored as numbers?
- Explain why raw video files would be enormous without compression?

