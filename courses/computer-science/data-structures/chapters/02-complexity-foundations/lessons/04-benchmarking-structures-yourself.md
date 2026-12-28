---
lesson_id: DATA-STRUCTURES-CH02-L04
title: "Benchmarking Structures Yourself"
chapter_id: DATA-STRUCTURES-CH02
course_id: DATA-STRUCTURES
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 4
tags: "benchmarking,python,timeit,performance,experiments"
---

**Summary.** Benchmarking measures how long a defined task takes on a particular system. A fair experiment keeps the task, inputs and conditions comparable, repeats measurements and interprets results alongside complexity analysis.

**Prerequisites.** Lessons 1–3 — Big-O, amortised cost and memory layout. You should know how to write and run a small Python program.

# Benchmarking Structures Yourself

## Why measure a program?

Big-O helps predict how an operation grows as input becomes larger. Memory layout helps explain why two operations with the same Big-O can behave differently on real hardware.

But theory does not tell us the exact time a program will take on your computer. To study that, we run a **benchmark**: a controlled measurement of a clearly defined task.

Think of comparing two bicycles. You should ride the same route, carry the same load and use comparable conditions. Timing one bicycle downhill and the other uphill would not be a fair test.

Benchmarking code follows the same principle.

## What makes a benchmark fair?

Before measuring, define the experiment.

1. **One clear question:** What exactly are you comparing?
2. **Equivalent work:** Both versions must perform the same logical task.
3. **Comparable inputs:** Use the same input sizes and data conditions.
4. **Separate setup where appropriate:** Do not accidentally time file loading or random data generation when you only want to compare an operation.
5. **Repeat measurements:** A single run can be affected by background activity.
6. **Use a summary:** The median of repeated runs is often more robust than choosing one unusually fast result.
7. **Record the environment:** Note the language version, machine and relevant software conditions.

![A fair benchmarking workflow from question and equivalent inputs through repeated timing to interpretation.](./04-fair-benchmark-workflow.svg)

## Use the right timer

Python provides a standard module named timeit for measuring small pieces of code. It helps reduce some common timing mistakes.

Python also provides time.perf_counter(), a high-resolution clock designed for measuring elapsed time. For short snippets, start with timeit.

Do not use print() inside the timed section unless printing is part of the task you want to measure. Printing can be much slower than the data-structure operation and may hide the difference you are trying to observe.

## A simple comparison: insert at the front

A Python list is a dynamic array. Inserting at its front requires moving existing references to make room, so one front insertion is O(n).

A collections.deque is designed for efficient operations at both ends. Appending to its left is typically O(1).

We will compare the total task of adding n values to the front of an initially empty structure. Both versions produce the values in reverse insertion order.

~~~python
from collections import deque
from timeit import repeat
from statistics import median


def build_with_list(n):
    values = []
    for number in range(n):
        values.insert(0, number)
    return values


def build_with_deque(n):
    values = deque()
    for number in range(n):
        values.appendleft(number)
    return values


sizes = [100, 500, 1_000, 2_000, 4_000]

for size in sizes:
    list_times = repeat(
        lambda: build_with_list(size),
        repeat=5,
        number=1
    )

    deque_times = repeat(
        lambda: build_with_deque(size),
        repeat=5,
        number=1
    )

    print(
        f"n={size:>5} | "
        f"list median={median(list_times):.6f}s | "
        f"deque median={median(deque_times):.6f}s"
    )
~~~

The functions create a fresh structure for each measured run. Each repetition begins from the same empty state and completes the same logical task.

Exact times depend on your computer, Python implementation and background activity. Your numbers will not necessarily match someone else's.

## Predict before you measure

Before running the experiment, write down your prediction.

For the list, inserting at index 0 shifts existing elements. Repeating that operation n times moves approximately:

0 + 1 + 2 + ... + (n - 1)

items, which grows as O(n²).

For the deque, each append-left operation is designed to be efficient at the end. Repeating it n times gives O(n) total work for n operations.

As n increases, we expect the list version to grow faster than the deque version. A benchmark tests whether the measurement broadly agrees with the prediction on your system.

A benchmark result does not prove a complexity class by itself. A small experiment can be affected by constant factors, interpreter overhead and measurement noise. Complexity analysis explains the growth model; benchmarking checks practical behaviour.

## Why repeat and use the median?

Suppose five measurements are:

0.010, 0.011, 0.010, 0.012 and 0.080 seconds.

The unusually high final value may have been affected by another process or a momentary system event. The median is 0.011 seconds, which is a better summary of this set than the largest value.

Repeated runs do not remove every source of bias, but they make the result less dependent on one noisy measurement.

## A benchmark should match the question

Consider two questions:

- “How long does one search operation take on an already-built collection?”
- “How long does it take to build a collection and then search it?”

They are different experiments.

For the first question, construct the collection outside the timed section so you measure search only. For the second, include construction because it is part of the work being compared.

Neither method is automatically correct. The benchmark is fair when its timed section matches the question and both candidates are treated consistently.

## A reusable measurement helper

~~~python
from statistics import median
from timeit import repeat


def benchmark(function, repeat_count=7):
    samples = repeat(
        function,
        repeat=repeat_count,
        number=1
    )
    return {
        "median_seconds": median(samples),
        "minimum_seconds": min(samples),
        "all_samples": samples,
    }
~~~

Example use:

~~~python
result = benchmark(lambda: build_with_deque(2_000))

print("Median:", result["median_seconds"])
print("Minimum:", result["minimum_seconds"])
print("Samples:", result["all_samples"])
~~~

The minimum can show the fastest observed run under relatively undisturbed conditions, but it should not be treated as a guaranteed future time. The median gives a more balanced summary.

## Common benchmark mistakes

| Mistake | Why it causes trouble | Better approach |
|---|---|---|
| Timing only one run | One run may be unusually fast or slow | Repeat the experiment |
| Comparing different tasks | The result does not isolate the structure | Make the logical work equivalent |
| Generating input inside one timed version only | Setup work contaminates the comparison | Move setup outside or include equivalent setup in both |
| Printing during measurement | Output can dominate the measured time | Keep output outside the timed function |
| Using different input sizes | The comparison is not like-for-like | Test the same sizes |
| Ignoring data shape | Sorted, random and repeated values can behave differently | Record and control input characteristics |
| Running other heavy applications | Background work can interrupt measurements | Close unnecessary tasks and repeat |
| Claiming theory from one benchmark | Finite measurements cannot prove asymptotic growth | Use theory and experiments together |

## Record the environment

A useful benchmark report records enough context for someone else to understand the result.

| Item | Example record |
|---|---|
| Question | Compare repeated front insertion |
| Language | Python 3.x (record exact version) |
| Structures | list and collections.deque |
| Input sizes | 100, 500, 1,000, 2,000, 4,000 |
| Repetitions | 5 per size |
| Summary | Median elapsed time |
| Machine | Record processor and memory if known |
| Conditions | Other applications closed where practical |
| Prediction | List O(n²) total; deque O(n) total |

Do not invent missing environment details. Record only what you actually know.

## Practical exercise

1. Run the front-insertion benchmark.
2. Record the median time for each input size.
3. Create a table containing n, list time and deque time.
4. Describe how the results change as n grows.
5. Compare your observations with the O(n²) and O(n) predictions.
6. Repeat the experiment after closing unnecessary applications. Note whether exact values change and whether the overall trend remains.
7. Write two sentences describing one limitation of your experiment.

**Stretch task:** Design a second benchmark comparing search in an unsorted list with binary search in a sorted list. Account for the cost of sorting and explain whether it belongs inside or outside the timed section for your chosen question.

## Answer guidance

Your exact measurements will differ. A sound report should:

- Use the same values and input sizes for each candidate.
- Begin each repetition with a fresh structure.
- Repeat each measurement and report a summary such as the median.
- Keep printing and unrelated setup outside the timed function.
- Explain that exact times depend on the machine and runtime.
- State that a benchmark supports or challenges a prediction but does not prove the asymptotic complexity by itself.

For the stretch task, there are at least two valid experiments:

- If the question is “How fast is each search after data is ready?”, sort the data before timing, then compare only the search operations.
- If the question is “How much work does it take to prepare and search?”, include sorting in the sorted-array workflow and compare the complete process.

State clearly which question you chose.

## Summary

Benchmarking measures a defined task on a particular system. A fair benchmark compares equivalent work on controlled inputs, repeats measurements and summarises results. Use Python's timeit, avoid timing unrelated setup or output, and record the environment. Interpret measurements alongside Big-O analysis rather than treating a small experiment as proof of theoretical growth.

## Key terminology

| Term | Beginner-friendly meaning |
|---|---|
| Benchmark | A measurement of a clearly defined computing task |
| Timed section | The part of the program whose elapsed time is measured |
| Input size | The amount of data used in an experiment |
| Repeat | Run the same timed task again |
| Median | The middle value after measurements are sorted |
| Measurement noise | Variation caused by factors other than the operation being studied |
| Equivalent work | The same logical task performed by each candidate |
| Runtime environment | The language, version, machine and system conditions |
| Prediction | An expectation based on reasoning before measuring |
| Reproducibility | Enough detail for another person to repeat and understand an experiment |

## Knowledge check

1. What is a benchmark?
2. Why should two candidates perform equivalent work?
3. Why is it useful to repeat a measurement?
4. Why can printing inside the timed section mislead you?
5. When should setup be inside the timed section?
6. Why does a benchmark not prove an asymptotic complexity class by itself?
7. What information should a useful benchmark report record?

## Further reading

- Python documentation, timeit: https://docs.python.org/3/library/timeit.html
- Python documentation, time: https://docs.python.org/3/library/time.html
- Python documentation, collections.deque: https://docs.python.org/3/library/collections.html#collections.deque
- Pat Morin, *Open Data Structures*: https://opendatastructures.org/

## Visual Learning Lab

![A fair benchmark defines the task, matches inputs, repeats runs and summarises measurements.](./04-fair-benchmark-loop.svg)

![Different input sizes, one-off runs, unequal operations and missing environment details can invalidate a benchmark comparison.](./04-benchmark-pitfalls.svg)

![Complexity analysis predicts growth while benchmarking measures behaviour on a particular system.](./04-theory-vs-measurement.svg)

**Explore the browser lab:** [Open the Complexity Foundations 3D Lab](../complexity-3d-lab.html#growth). Its small JavaScript microbenchmark is an optional experiment only; use the lesson's Python timeit activity for the course benchmark, and compare equivalent tasks with repeated runs.
