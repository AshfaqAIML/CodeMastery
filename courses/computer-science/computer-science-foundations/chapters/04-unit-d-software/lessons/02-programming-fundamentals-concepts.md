---
lesson_id: COMPUTER-SCIENCE-FOUNDATIONS-CH04-L02
title: "Programming Fundamentals: How Humans Write Machine Instructions"
chapter_id: COMPUTER-SCIENCE-FOUNDATIONS-CH04
course_id: COMPUTER-SCIENCE-FOUNDATIONS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 30
order: 2
tags: "programming,programming-languages,source-code,machine-code,assembly,variables,data-types,operators,conditions,loops,functions,input-output,pseudocode"
original_slug: "programming-fundamentals-concepts"
---

**Summary.** Part 13 mapped the software world. This part answers the next question: how do humans actually create software? We introduce programming from zero — what programming languages are, why they exist, and the building blocks every language shares: variables, data types, operators, conditions, loops, functions, input, and output. This is the conceptual foundation you need before learning any specific language.
**Prerequisites.** label: Part 1 — the definition of an algorithm; subjectSlug: computer-science-foundations; tutorialSlug: introduction-to-computer-science; label: Part 6 — data representation (bits and meaning); subjectSlug: computer-science-foundations; tutorialSlug: bits-bytes-data-representation; label: Part 8 — the CPU and machine instructions; subjectSlug: computer-science-foundations; tutorialSlug: cpu-cores-threads-cache-fetch-decode-execute; label: Part 13 — the software stack; subjectSlug: computer-science-foundations; tutorialSlug: software-fundamentals-system-application-drivers

**Learning objectives.** By the end of this lesson you should be able to:
- What programming is, and why languages exist
- Source code vs assembly vs machine code
- Low-level vs high-level languages
- Variables and data types
- Operators, expressions, and statements
- Conditions, loops, and functions
- Input, output, and the three kinds of errors

---

# Programming Fundamentals: How Humans Write Machine Instructions

## 14.1 What Is Programming?

Recall Part 1: an algorithm is a precise, finite sequence of steps that solves a problem. An algorithm is an *idea*. To make a computer run it, the idea must be written down in a form the machine can eventually execute.

**Programming:** The process of designing, writing, and testing instructions that a computer can execute to solve a problem.

So the relationship is simple:

- Algorithm: the solution idea (human language, diagrams, pseudocode).
- Program: that idea expressed in a language a computer can run.

Programming is therefore not mainly about typing code. It is about thinking clearly enough to describe a solution so precisely that even a literal-minded machine cannot misunderstand it.

## 14.2 Why Programming Languages Exist

Part 8 established a hard fact: the CPU understands only **machine instructions** — bit patterns defined by its instruction set. The CPU cannot read English, and it certainly cannot guess what you meant.

Writing programs directly in raw bit patterns would be impossibly tedious and error-prone. So computer scientists invented a ladder of languages, each one more human-friendly than the last:

```text
Human thinking
     ↓
High-level language (Python, Java, C++)     ← you write this
     ↓  translated by a compiler/interpreter
Assembly language                            ← symbolic, close to hardware
     ↓  translated by an assembler
Machine code (binary)                        ← the CPU runs this
```

Let us define each rung.

- **Machine code** — Instructions in pure binary — the only thing a CPU can execute directly. Unreadable for humans beyond tiny fragments.
- **Assembly language** — A low-level language that replaces binary patterns with short symbols. Instead of writing `1000101100000011`, you write something like `ADD`. Each assembly instruction corresponds almost exactly to one machine instruction.
- **Source code** — Program text written in a programming language by a human. It must be translated into machine code before the CPU can run it.

The translation tools — **compilers**, **interpreters**, and **assemblers** — are the next part's topic. For now, just know that translation exists, and that it lets you write in a language built for human minds while the machine still gets its binary.

## 14.3 Low-Level vs High-Level Languages

Languages sit on a spectrum:

- **Low-level language** — Close to the hardware. Offers fine control over memory and the CPU, but requires managing many details by hand. Examples: assembly, and (relatively) C.
- **High-level language** — Far from the hardware, close to human language. Handles details like memory automatically. Examples: Python, Java, JavaScript.

*Low-level vs high-level languages*
| Aspect | Low-level | High-level |
|---|---|---|
| Readability for humans | Hard | Easy |
| Control over hardware | Very fine | Abstracted away |
| Typical use | Operating systems, drivers, embedded devices | Web apps, data science, general software |
| Example | Assembly, C | Python, JavaScript |

> analogy: Real-World Analogy Low-level languages are like driving a manual transmission car: full control, more work, mistakes stall the engine. High-level languages are like driving an automatic: easier and safer, with the machinery hidden under the hood. Neither is "better" — the right choice depends on the job.

## 14.4 The Building Blocks Every Language Shares

Here is a remarkable fact: nearly all programming languages — old and new, low and high level — are built from the same handful of concepts. Master the concepts once, and every new language becomes a matter of learning new spelling, not new thinking.

The universal building blocks are:

- Variables — named storage
- Data types — what kind of value is stored
- Operators — actions on values
- Conditions — decisions
- Loops — repetition
- Functions — reusable procedures
- Input / Output — communication with the outside world

In this part we use **pseudocode** — fake, plain-language code that follows programming structure but belongs to no real language. It lets us focus on ideas, not spelling.

## 14.5 Variables: Named Storage

**Variable:** A named reference to a value stored in memory. You give the value a name so the program can use it, change it, and talk about it.

Creating a variable and giving it a value is called **assignment**:

```text
age ← 25
name ← "Amina"
```

Read `←` as "gets." The first line says: the variable named `age` gets the value 25.

Under the hood, remember Part 6 and Part 9: the value lives in RAM, at some memory address. The variable's name is the human-friendly label for that location. You never need to know the address — the language tracks it for you.

Variables can be **reassigned** — that is why they are called variables:

```text
score ← 10
score ← score + 5     → score is now 15
```

> analogy: Real-World Analogy A variable is a labeled box. The label ( score ) stays the same, but you can take out the old content and put new content in. The box is a location in memory; the value is what it currently holds.

## 14.6 Data Types: What Kind of Value?

Every value has a **type** — a category that determines what you can do with it.

*The four fundamental data types*
| Type | What it holds | Examples |
|---|---|---|
| Integer | Whole numbers | 7, −3, 0 |
| Floating-point | Numbers with fractions | 3.14, −0.5 |
| String | Text — a sequence of characters | "hello", "Amina" |
| Boolean | Exactly one of two values: true or false | true, false |

The **Boolean** type deserves a moment. Named after the mathematician George Boole, it represents yes/no questions: "Is the user logged in?" "Is the temperature above 30?" Conditions (below) run on Booleans.

Now connect this to Part 6's key idea: *bits have no built-in meaning*. The same bit pattern can be a number or a letter depending on interpretation. A data type is exactly that: it tells the program **how to interpret the bits** and which operations are allowed. Adding two integers makes sense; multiplying two strings does not.

## 14.7 Operators, Expressions, and Statements

- **Operator** — A symbol that performs an action on values. The values it works on are called **operands** — the same term we used for machine instructions in Part 8.
- **Expression** — A combination of values, variables, and operators that produces a single result. Example: `price * 3 + 2`.
- **Statement** — A complete instruction the program executes. Example: an assignment like `total ← price * 3 + 2`.

Three families of operators matter most:

- Arithmetic: + , − , * (multiply), / (divide).
- Comparison: > (greater than), < (less than), = or == (equal to). A comparison produces a Boolean: true or false.
- Logic: AND (both must be true), OR (at least one true), NOT (flip true and false).

One more operator you will meet constantly:

**MOD (modulo):** Returns the remainder of a division, exactly like the remainders you used in Part 5's binary conversions. `17 MOD 5 = 2`, because 17 ÷ 5 is 3 with 2 left over.

## 14.8 Conditions: Teaching Programs to Decide

So far a program is just a straight list of steps. Real programs must make decisions. That is the job of **conditions**.

```text
IF temperature > 30 THEN
    PRINT "It is hot outside"
ELSE
    PRINT "It is cool outside"
END IF
```

How it works, step by step:

1. The program evaluates the comparison temperature > 30 .
1. The result is a Boolean: true or false.
1. If true, the program runs the first branch. If false, it runs the ELSE branch.
1. Execution continues after END IF .

Under the hood, this is Part 8 all over again: the ALU performs the comparison, and the CPU uses a *jump* instruction to skip to the correct branch. Conditions are where logic meets hardware.

## 14.9 Loops: Teaching Programs to Repeat

Computers excel at repetition without fatigue (Part 1). A **loop** tells the program to repeat a block of code — either a fixed number of times, or until a condition becomes false.

Each repetition is called an **iteration**. Here is a `WHILE` loop — it repeats as long as its condition stays true:

```text
count ← 1
WHILE count ≤ 5 DO
    PRINT count
    count ← count + 1
END WHILE
```

Trace it on paper and you will see it prints:

```text
1
2
3
4
5
```

Notice the line `count ← count + 1`. Without it, the condition would never become false and the loop would run forever — a classic beginner bug called an **infinite loop**.

Many languages also provide a `FOR` loop, designed for counting through a known range: "for each number from 1 to 5, do this." Same idea, tidier spelling.

## 14.10 Functions: Reusable Procedures

Suppose your program needs to square numbers in ten different places. Copying the same code ten times is fragile — one fix means ten edits. The solution is a **function**.

**Function:** A named block of code that performs one specific task. You can call (run) it whenever you need it, giving it inputs and receiving an output.

Two function vocabulary words:

- **Parameter** — An input value the function receives. A function can have zero, one, or many parameters.
- **Return value** — The result the function hands back to whoever called it.

```text
FUNCTION square(number)
    RETURN number * number
END FUNCTION

result ← square(7)     → result is now 49
```

Functions are the foundation of organized software. They let you break big problems into small, named, testable pieces — the skill called **decomposition**, which Part 17 explores as part of computational thinking.

## 14.11 Input and Output: Meeting the Outside World

A program that cannot receive data or show results is useless. Remember Part 3's universal model — every program is that model in miniature:

```text
INPUT  →  variables, operators, conditions, loops  →  OUTPUT
```

- Input: data entering the program — typed text, a file, a network message.
- Output: results leaving the program — printed text, a saved file, a screen display.

## 14.12 Putting It All Together: A Complete Program

Here is a complete program using nearly everything from this part. It asks the user for a number and reports whether it is even or odd.

### The program in pseudocode

```text
PRINT "Enter a number:"
number ← INPUT

remainder ← number MOD 2

IF remainder = 0 THEN
    PRINT "Even"
ELSE
    PRINT "Odd"
END IF
```

### How it works

1. The program outputs a prompt and reads the user's input into the variable number .
1. number MOD 2 divides by 2 and keeps the remainder. Even numbers have remainder 0; odd numbers have remainder 1.
1. The condition checks whether the remainder equals 0 and prints the matching answer.

And here is the same logic in the real language Python, so you can see what actual source code looks like. Every piece is explained below — do not worry about memorizing it.

```python
number = int(input("Enter a number: "))

if number % 2 == 0:
    print("Even")
else:
    print("Odd")
```

### Reading the Python version

1. input(...) reads what the user types. int(...) converts that text into an integer.
1. = is assignment (the variable gets the value). == is comparison (are they equal?). They are different operations.
1. % is Python's name for MOD — the remainder operator.
1. if , else , and print do exactly what the pseudocode versions did.

*Output (if the user types 7)*
```output
Enter a number:
Odd
```

## 14.13 When Programs Go Wrong: Three Kinds of Errors

Every programmer meets these three. Name them, and you can fix them.

- **Syntax error** — You broke the language's grammar — a missing bracket, a misspelled keyword. The program cannot even start until it is fixed.
- **Runtime error** — The grammar is fine, but something impossible happens while running — dividing by zero, opening a file that does not exist. The program crashes at that moment.
- **Logic error** — The program runs without crashing but does the wrong thing — the algorithm itself is flawed. These are the hardest to find because the computer gives no error message; it simply obeys your mistaken instructions.

> tip: Tip: Finding and fixing errors is called debugging (a "bug" is a flaw in a program). Debugging is not a sign of failure — it is a core professional skill you will use every day of an engineering career.

## Where This Knowledge Is Used Later

- Part 15 — how source code becomes machine code: compilers, interpreters, and runtimes.
- C, C++, Python, Java courses — everything here reappears with real syntax.
- DSA (algorithms and data structures) — loops, conditions, and functions are the tools every algorithm is built from.
- Part 17 — Computational Thinking — decomposition, the thinking behind functions.
- Every engineering role — reading code (like the Python example above) is required even in roles that write little of it.

## Common Beginner Mistakes

1. Mistake: Believing programming requires being a math genius. **Why it happens:** Code looks like mathematics. **Better approach:** Most programming is clear thinking and precise communication — closer to writing a careful recipe than solving calculus. Basic arithmetic is enough to start.
1. Mistake: Confusing assignment ( = ) with comparison ( == ). **Why it happens:** In math, `=` means equality. **Better approach:** In most languages, `=` means "store this value," while `==` asks "are these equal?" Mixing them up causes subtle logic errors.
1. Mistake: Treating an algorithm and a program as the same thing. **Why it happens:** The words are used loosely in conversation. **Better approach:** An algorithm is the idea; a program is the idea written in a language a computer can run. One is language-independent; the other is not.
1. Mistake: Writing loops whose condition never becomes false. **Why it happens:** Forgetting to update the variable the condition checks. **Better approach:** Every loop must change something its condition depends on. Trace the loop on paper before trusting it.

## Check Your Understanding

### Practical Questions

1. Why can't you give the CPU your program in plain English?
1. What is the difference between a high-level and a low-level language?
1. Why do data types matter, in terms of Part 6's "bits have no meaning" idea?
1. What Boolean value does the expression 5 > 9 produce?
1. Name the three kinds of errors and say which one crashes the program silently with no message.

### Exercises (answers below)

1. Trace this pseudocode and write the final value of total : total ← 0 count ← 1 WHILE count ≤ 3 DO total ← total + count count ← count + 1 END WHILE
1. What does 20 MOD 6 evaluate to?
1. A function is defined as FUNCTION triple(n) RETURN n * 3 . What is triple(4) ?
1. The even/odd program receives the input 12. What does it print?

<details>
            <summary>Show answers</summary>
            <div class="answer">
                <ol>
                    <li>
                        The loop runs three iterations, adding 1, then 2,
                        then 3. <strong>total = 6</strong>.
                    </li>
                    <li>
                        20 ÷ 6 is 3 with remainder 2. <strong>Answer: 2</strong>.
                    </li>
                    <li><strong>12</strong> (4 × 3).</li>
                    <li>
                        12 MOD 2 is 0, so the condition is true:
                        <strong>"Even"</strong>.
                    </li>
                </ol>
            </div>
        </details>

### Mini Exercises

1. Write pseudocode for a program that prints your name five times using a loop.
1. Write pseudocode for a function called celsiusToFahrenheit that takes a Celsius temperature and returns celsius * 9 / 5 + 32 .
1. Describe your morning routine as an algorithm containing at least one condition ("IF it is raining…") and one loop ("WHILE the cup is not full…").

## Summary

- Programming is the act of expressing algorithms so a computer can execute them.
- Programming languages exist because CPUs understand only machine code; languages bridge human thinking and binary.
- Source code is human-written; assembly is symbolic machine code; machine code is pure binary.
- Variables are named memory locations; data types define what a value means and what you can do with it.
- Operators build expressions; expressions inside statements perform the program's work.
- Conditions choose paths; loops repeat work; functions package logic for reuse.
- Input and output connect programs to the world — every program is Part 3's model in miniature.
- Errors come in three kinds: syntax, runtime, and logic.

## Learning Objectives (recorded)

- What programming is, and why languages exist
- Source code vs assembly vs machine code
- Low-level vs high-level languages
- Variables and data types
- Operators, expressions, and statements
- Conditions, loops, and functions
- Input, output, and the three kinds of errors

## Key Takeaways (recorded)

- All languages share the same building blocks; learn the concepts once and every language becomes easier.
- A program is an algorithm written down precisely enough for a literal machine.
- Data types are the "meaning layer" on top of meaningless bits.
- Debugging is a daily professional skill, not a failure.

## Self-Assessment (recorded)

- Explain why programming languages exist?
- Distinguish source code, assembly, and machine code?
- Define variable, data type, operator, expression, and statement?
- Trace a simple loop by hand?
- Explain what a function's parameters and return value are?
- Read the Python even/odd program and explain every line?

