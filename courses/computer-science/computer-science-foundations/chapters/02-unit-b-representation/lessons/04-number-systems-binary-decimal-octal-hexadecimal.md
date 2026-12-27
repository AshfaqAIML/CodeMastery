---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH02-L04
title: "Number Systems: Binary, Decimal, Octal, and Hexadecimal"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH02
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 4
tags: "number-systems,binary,decimal,octal,hexadecimal,base-conversion,bits,bytes"
original_slug: "number-systems-binary-decimal-octal-hexadecimal"
---

**Summary.** Part 4 ended with a promise: inside a computer, everything becomes numbers. This part teaches the numbering systems computers actually use. We start from the very beginning — what a digit is, what a base is — and build up to full conversions between decimal, binary, octal, and hexadecimal, with worked examples at every step.
**Prerequisites.** label: Part 4 — Data and Information; subjectSlug: computer-science-foundations; tutorialSlug: data-and-information-raw-structured-metadata; label: Basic arithmetic: addition, multiplication, and division with remainders

**Learning objectives.** By the end of this lesson you should be able to:
- Digits, bases, and positional notation
- How the decimal system really works
- Why computers use binary
- Binary ↔ decimal conversions
- Octal and hexadecimal, and why they exist
- Fast grouping conversions between binary, octal, and hex
- Bits, bytes, and storage units

---

# Number Systems: Binary, Decimal, Octal, and Hexadecimal

## 5.1 Before Any Conversion: Digits, Bases, and Positional Notation

You have used numbers your whole life, so let us slow down and examine three ideas that most people have never consciously thought about.

- **Digit** — A single symbol used to build numbers. In the everyday system you already know, the digits are 0, 1, 2, 3, 4, 5, 6, 7, 8, and 9.
- **Base (or radix)** — The total number of digits a number system uses. The everyday system uses 10 digits, so it is called **base 10** (or decimal).
- **Positional notation** — A way of writing numbers where a digit's value depends on its *position*. The digit 5 means five in "5", but fifty in "50" and five hundred in "500". Same symbol, different value, different position.

Every number system in this part — decimal, binary, octal, hexadecimal — works on exactly the same principle:

> important: Key idea: Each position is worth the previous position multiplied by the base. The rightmost position is always worth 1.

We will write small subscripts to show which base a number is in. For example, `1011₂` means "1011 in base 2" and `47₁₀` means "47 in base 10." The subscript simply prevents confusion.

## 5.2 The Decimal System (Base 10) — The System You Already Know

The everyday number system is called **decimal**: it has 10 digits (0–9) and is base 10. Let us break apart the number 374.

```text
Number:        3       7       4
Position:      hundreds  tens   ones
Place value:   100      10      1

Value = 3 × 100  +  7 × 10  +  4 × 1
      = 300      +  70      +  4
      = 374
```

Notice the pattern in the place values: 1, 10, 100, 1000… Each one is the previous multiplied by 10. That is what "base 10" means.

Keep this place-value table in mind. Every other number system works identically — only the base changes.

## 5.3 Why Computers Use Binary

Part 4 stated that everything inside a computer is numbers. But computers do not use base 10. They use **binary** — base 2. Why?

Recall from Part 2: computers are built from **transistors**, which are tiny electronic switches. A switch has exactly two reliable states: **off** and **on**. Trying to build a transistor that reliably holds 10 distinct levels would be fragile — electrical noise would smear the levels together. Two states are robust, cheap, and fast.

So computers map:

- off → the digit 0
- on → the digit 1

> important: Key idea: Binary is not some arbitrary choice. It is the direct mathematical mirror of the physical hardware: two states, two digits.

## 5.4 The Binary System (Base 2)

**Binary** uses only two digits: 0 and 1. Each position is worth the previous position multiplied by 2. Let us list the first place values:

*Powers of two — the binary place values*
| Position | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|
| Place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

Memorize this row: **1, 2, 4, 8, 16, 32, 64, 128**. Each value is double the previous one. This single row will do most of the binary work in this entire course.

A single binary digit has a special name: a **bit** (short for "binary digit"). Eight bits together form a **byte**. We cover bits and bytes fully in section 5.10.

## 5.5 Binary → Decimal Conversion

**Method:** write the place values under each digit, multiply each digit by its place value, and add the results.

### Worked Example 1: Convert 1011₂ to decimal

```text
Binary:        1      0      1      1
Place value:   8      4      2      1

Calculation:   1×8  + 0×4  + 1×2  + 1×1
             = 8    + 0    + 2    + 1
             = 11
```

So `1011₂ = 11₁₀`.

### Worked Example 2: Convert 11010₂ to decimal

```text
Binary:        1     1     0     1     0
Place value:   16    8     4     2     1

Calculation:   1×16 + 1×8 + 0×4 + 1×2 + 0×1
             = 16   + 8   + 0   + 2   + 0
             = 26
```

So `11010₂ = 26₁₀`.

> tip: Tip: Only the positions containing a 1 contribute anything. You can skip straight to adding the place values that have a 1 above them. For 11010₂: 16 + 8 + 2 = 26.

## 5.6 Decimal → Binary Conversion

Going the other way uses a different method: **repeated division by 2**.

First, a quick term we need:

**Remainder:** What is left over after dividing as evenly as possible. For example, 13 ÷ 2 = 6 with remainder 1, because 2 × 6 = 12 and one is left over.

**Method:** divide the number by 2. Record the whole result and the remainder. Divide the result by 2 again. Repeat until you reach 0. Then read the remainders *from bottom to top*.

### Worked Example 3: Convert 13₁₀ to binary

```text
13 ÷ 2 = 6   remainder 1
 6 ÷ 2 = 3   remainder 0
 3 ÷ 2 = 1   remainder 1
 1 ÷ 2 = 0   remainder 1
                      ↑
Read bottom to top:  1101

So 13₁₀ = 1101₂
```

### Worked Example 4: Convert 25₁₀ to binary

```text
25 ÷ 2 = 12  remainder 1
12 ÷ 2 = 6   remainder 0
 6 ÷ 2 = 3   remainder 0
 3 ÷ 2 = 1   remainder 1
 1 ÷ 2 = 0   remainder 1
                      ↑
Read bottom to top:  11001

So 25₁₀ = 11001₂
```

### Check Your Answer

Always verify by converting back: 11001₂ = 16 + 8 + 0 + 0 + 1 = 25. Correct. Building this verify-habit is exactly what professional engineers do.

## 5.7 Octal (Base 8)

**Octal** uses eight digits: 0 through 7. Each position is worth the previous multiplied by 8. The place values are 1, 8, 64, 512…

Octal exists mainly as a convenient shorthand. Because 8 is 2³, every octal digit maps exactly to three binary digits, which makes conversion fast (see below).

### Worked Example 5: Convert 56₈ to decimal

```text
Octal:         5      6
Place value:   8      1

Calculation:   5×8  + 6×1
             = 40   + 6
             = 46

So 56₈ = 46₁₀
```

Decimal → octal works exactly like decimal → binary, but you divide by 8 instead of 2.

## 5.8 Hexadecimal (Base 16)

**Hexadecimal** ("hex" for short) uses sixteen digits. We can write 0–9 as usual, but then we run out of digit symbols before reaching sixteen. The solution: use letters for the values 10 through 15.

*Hexadecimal digits*
| Value | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hex digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | A | B | C | D | E | F |

Hex place values are 1, 16, 256, 4096… Each position is worth the previous multiplied by 16.

### Worked Example 6: Convert 2F₁₆ to decimal

```text
Hex:           2      F (which is 15)
Place value:   16     1

Calculation:   2×16 + 15×1
             = 32   + 15
             = 47

So 2F₁₆ = 47₁₀
```

### Worked Example 7: Convert 45₁₀ to hexadecimal

```text
Divide by 16, collect remainders:

45 ÷ 16 = 2   remainder 13  → 13 is D
 2 ÷ 16 = 0   remainder 2   → 2
                      ↑
Read bottom to top:  2D

So 45₁₀ = 2D₁₆
```

Check: 2D₁₆ = 2×16 + 13 = 45. Correct.

## 5.9 The Fast Way: Grouping Binary ↔ Hex ↔ Octal

Converting through decimal every time is slow. Because 16 is 2⁴ and 8 is 2³, hex and octal group perfectly with binary:

- 1 hex digit = 4 binary digits
- 1 octal digit = 3 binary digits

*Binary ↔ hex quick reference (memorize this)*
| Hex | Binary | Hex | Binary |
|---|---|---|---|
| 0 | 0000 | 8 | 1000 |
| 1 | 0001 | 9 | 1001 |
| 2 | 0010 | A | 1010 |
| 3 | 0011 | B | 1011 |
| 4 | 0100 | C | 1100 |
| 5 | 0101 | D | 1101 |
| 6 | 0110 | E | 1110 |
| 7 | 0111 | F | 1111 |

### Worked Example 8: Binary → Hex (group by 4)

```text
Convert 10101101₂ to hex.

Step 1: split into groups of 4 from the right:
        1010   1101

Step 2: convert each group using the table:
        1010 = A
        1101 = D

Result: AD₁₆
```

### Worked Example 9: Hex → Binary (expand each digit)

```text
Convert 3C₁₆ to binary.

Step 1: expand each hex digit into 4 bits:
        3 → 0011
        C → 1100

Step 2: join them:
        00111100₂

Result: 111100₂ (leading zeros dropped)
```

### Worked Example 10: Binary → Octal (group by 3)

```text
Convert 101110₂ to octal.

Step 1: split into groups of 3 from the right:
        101   110

Step 2: convert each group:
        101 = 5
        110 = 6

Result: 56₈
```

### Worked Example 11: Octal → Binary

```text
Convert 47₈ to binary.

Step 1: expand each octal digit into 3 bits:
        4 → 100
        7 → 111

Step 2: join them:
        100111₂

Result: 100111₂
```

> tip: Tip: If the leftmost group has fewer digits than needed, just add leading zeros. For example, 11₂ in groups of 4 is 0011. Adding zeros on the left never changes the value.

## 5.10 Bits, Bytes, and Storage Units

Now we can define the units you see on every device spec sheet.

- **Bit** — A single binary digit: one 0 or one 1. The smallest unit of information a computer can hold. Abbreviated with a lowercase **b**.
- **Byte** — A group of 8 bits. Roughly enough to store one character of text. Abbreviated with an uppercase **B**.

Larger units build on the byte:

*Common storage units*
| Unit | Abbreviation | Approximate size | Typical example |
|---|---|---|---|
| Kilobyte | KB | ~1,000 bytes | A short text document |
| Megabyte | MB | ~1,000,000 bytes | A photo |
| Gigabyte | GB | ~1,000,000,000 bytes | A high-definition movie |
| Terabyte | TB | ~1,000,000,000,000 bytes | A modern hard drive |

> info: The 1000 vs 1024 detail: Because computers count in powers of 2, the closest binary step to 1,000 is 1,024 (which is 2¹⁰). Memory has traditionally been counted in 1,024s, while hard-drive makers market in 1,000s. Both conventions are in use; do not be surprised when the two disagree slightly. Part 6 and the storage parts (Part 9, Part 10) revisit this.

## 5.11 Why Octal and Hex Exist at All

You might wonder: if hardware is binary, why bother with octal and hex? Because long binary strings are unreadable for humans. Compare:

```text
Binary:         1010110100111110
Hexadecimal:    AD3E
```

Same value. Hex is simply a *human-readable shorthand* for binary. You will see hex everywhere in real systems: color codes in web design (like `#FF0000` for red), memory addresses, and network addresses.

## Where This Knowledge Is Used Later

- Part 6 — Data Representation — text, images, and audio are encoded using exactly these binary patterns.
- Parts 8–9 — CPU and Memory — memory addresses are written in hexadecimal.
- Networking (Part 22) — IP addresses and subnet masks are binary underneath.
- Web development — colors are hex codes.
- C and C++ — bitwise operations work directly on binary.
- Interviews — base conversion is a classic screening question.

## Common Beginner Mistakes

1. Mistake: Reading a binary number as if it were decimal. **Why it happens:** `101` *looks* like "one hundred one." **Better approach:** Always check the base first. `101₂` is 4 + 1 = 5. Write the subscript until it becomes habit.
1. Mistake: Reading division remainders top-to-bottom. **Why it happens:** That is the natural reading order. **Better approach:** The first remainder you compute is the *rightmost* bit. Always read remainders bottom-to-top, then verify by converting back.
1. Mistake: Thinking A–F in hex are letters with special meaning. **Why it happens:** They look like alphabet letters. **Better approach:** They are just digit symbols standing in for the values 10–15. F means fifteen, nothing more.
1. Mistake: Confusing bits and bytes. **Why it happens:** Both start with "b." **Better approach:** Lowercase b = bit; uppercase B = byte. Internet speeds are usually measured in bits per second; storage is measured in bytes. A 100 Mbps connection transfers about 12.5 MB per second, not 100 MB.
1. Mistake: Believing octal and hex are "different kinds of numbers." **Why it happens:** They look unfamiliar. **Better approach:** They are just different *spellings* of the same quantity. 26₁₀, 11010₂, 32₈, and 1A₁₆ are all the same number.

## Check Your Understanding

### Practical Questions

1. Why does a computer use base 2 instead of base 10?
1. What is a bit? What is a byte? How are they related?
1. Why do we need letters in hexadecimal?
1. Why is hex useful if hardware only understands binary?

### Conversion Exercises (answers below)

1. Convert 1101₂ to decimal.
1. Convert 100000₂ to decimal.
1. Convert 9₁₀ to binary.
1. Convert 30₁₀ to binary.
1. Convert 3A₁₆ to decimal.
1. Convert 200₁₀ to hexadecimal.
1. Convert 11110011₂ to hexadecimal.
1. Convert E5₁₆ to binary.
1. Convert 73₈ to binary.

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>1101₂ = 8 + 4 + 0 + 1 = 13₁₀</li>
                    <li>100000₂ = 32₁₀</li>
                    <li>9₁₀ = 1001₂</li>
                    <li>30₁₀ = 11110₂</li>
                    <li>3A₁₆ = 3×16 + 10 = 58₁₀</li>
                    <li>200 ÷ 16 = 12 r 8 → C8₁₆</li>
                    <li>1111 0011 → F3₁₆</li>
                    <li>E = 1110, 5 = 0101 → 11100101₂</li>
                    <li>7 = 111, 3 = 011 → 111011₂</li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Write your age in binary using the place-value row (1, 2, 4, 8, 16, 32, 64, 128).
1. Count from 0 to 15 in binary. Notice the pattern: the rightmost bit flips every number, the next one flips every two numbers, the next every four.
1. Take any hex color code you find online (for example #00FF00 ) and expand each pair into binary.

## Summary

- A number system is defined by its digits and its base; positional notation gives each position a place value.
- Decimal is base 10; binary is base 2; octal is base 8; hexadecimal is base 16.
- Computers use binary because transistors are two-state switches: off = 0, on = 1.
- Binary → decimal: multiply each digit by its place value and add.
- Decimal → binary: divide repeatedly by 2 and read remainders bottom-to-top.
- Hex ↔ binary: group by 4 bits. Octal ↔ binary: group by 3 bits.
- A bit is one binary digit; a byte is 8 bits; KB, MB, GB, and TB scale up by roughly a thousand each.
- Hex and octal are human-friendly shorthand for the same binary values.

## Learning Objectives (recorded)

- Digits, bases, and positional notation
- How the decimal system really works
- Why computers use binary
- Binary ↔ decimal conversions
- Octal and hexadecimal, and why they exist
- Fast grouping conversions between binary, octal, and hex
- Bits, bytes, and storage units

## Key Takeaways (recorded)

- Same number, different spelling: 26₁₀ = 11010₂ = 32₈ = 1A₁₆.
- Memorize the row 1, 2, 4, 8, 16, 32, 64, 128 — it powers most binary work.
- Every conversion can be checked by converting back. Always verify.
- Binary mirrors the hardware; hex exists for human eyes.

## Self-Assessment (recorded)

- Explain what a base is, using decimal as the example?
- Explain why computers use binary in one sentence?
- Convert 10110₂ to decimal without help?
- Convert 42₁₀ to binary using repeated division?
- Convert a binary number to hex using grouping?
- State how many bits are in a byte?

