---
lesson_id: DATA-STRUCTURES-CH13-L03
title: "Benchmark and Compare Your Structures"
chapter_id: DATA-STRUCTURES-CH13
course_id: DATA-STRUCTURES
status: completed
order: 3
---

# Benchmark and Compare Your Structures

## Why this matters

You have built a dynamic array and a hash map. The final step is to compare them with Python's built-in list and dictionary.

A benchmark is a controlled measurement of how long a program takes to perform a defined task. It is like comparing two vehicles on the same route, with the same load and conditions. If one vehicle carries passengers while the other is empty, the comparison is not fair.

The purpose is not to prove your implementation is faster. A learning implementation is usually slower than an optimised built-in. The purpose is to understand the difference between theoretical complexity and real execution.

## Learning objectives

- Design a fair benchmark for equivalent operations.
- Use repeated measurements and report a stable summary.
- Compare custom and built-in structures without changing the workload.
- Interpret results without claiming more than the experiment shows.
- Write a short, evidence-based performance report.

## Prerequisites

Complete Lessons 1 and 2. Save the DynamicArray and HashMap classes in a module named custom_structures.py so the benchmark scripts can import them.

## What makes a fair benchmark?

A useful benchmark controls:

1. **Same workload:** both candidates receive the same values and perform equivalent operations.
2. **Same environment:** run on the same machine, Python version and operating conditions.
3. **Warm-up:** run a trial before collecting measurements to reduce one-time effects.
4. **Repetition:** measure several rounds rather than trusting one run.
5. **No unrelated work:** do not include printing or random data generation inside the timed section unless these are part of the task.
6. **Correctness:** verify that both candidates produce the same result.
7. **Honest reporting:** include input size, method, repetitions and limitations.

![A benchmark compares equivalent workloads through repeated timed trials and correctness checks.](./04-benchmark-workflow.svg)

## Benchmark append performance

The following script measures building a custom dynamic array and a Python list from the same sequence of integers. It uses time.perf_counter(), a high-resolution performance counter intended for measuring short durations.

~~~python
from statistics import median
from time import perf_counter
from custom_structures import DynamicArray

def measure_seconds(operation, repeats=7):
    operation()  # warm-up
    samples = []
    for _ in range(repeats):
        start = perf_counter()
        operation()
        samples.append(perf_counter() - start)
    return median(samples)

def build_custom(values):
    result = DynamicArray()
    for value in values:
        result.append(value)
    return result

def build_builtin(values):
    result = []
    for value in values:
        result.append(value)
    return result

def benchmark_append(n=50_000):
    values = list(range(n))
    custom_result = build_custom(values)
    builtin_result = build_builtin(values)
    assert list(custom_result) == builtin_result

    custom_time = measure_seconds(lambda: build_custom(values))
    builtin_time = measure_seconds(lambda: build_builtin(values))

    print(f"Items: {n:,}")
    print(f"Custom DynamicArray: {custom_time:.6f} seconds")
    print(f"Python list:         {builtin_time:.6f} seconds")
    print(f"Custom / built-in:   {custom_time / builtin_time:.2f}x")

if __name__ == "__main__":
    benchmark_append()
~~~

The median is the middle measurement after sorting the samples. It is less affected by one unusually slow trial than the mean. The input values are created before timing so both implementations receive the same data.

## Benchmark hash map lookup

Save the HashMap class from Lesson 2 in custom_structures.py beside the dynamic array class. Then run:

~~~python
from statistics import median
from time import perf_counter
from custom_structures import HashMap

def timed_lookup(lookup, keys, repeats=7):
    lookup(keys[0])
    samples = []
    for _ in range(repeats):
        start = perf_counter()
        checksum = 0
        for key in keys:
            checksum += lookup(key)
        elapsed = perf_counter() - start
        samples.append(elapsed)
        assert checksum >= 0
    return median(samples)

def benchmark_lookup(n=30_000):
    keys = [f"user-{i}" for i in range(n)]
    values = {key: i for i, key in enumerate(keys)}

    custom = HashMap()
    for i, key in enumerate(keys):
        custom.set(key, i)

    custom_time = timed_lookup(lambda key: custom.get(key), keys)
    builtin_time = timed_lookup(lambda key: values.get(key), keys)

    for key in keys:
        assert custom.get(key) == values.get(key)

    print(f"Lookups: {n:,}")
    print(f"Custom HashMap: {custom_time:.6f} seconds")
    print(f"Python dict:    {builtin_time:.6f} seconds")
    print(f"Custom / built-in: {custom_time / builtin_time:.2f}x")

if __name__ == "__main__":
    benchmark_lookup()
~~~

This experiment includes a complete traversal of the same key list. It tests successful lookups only; a fuller study should separately test missing keys, updates, insertions and collision-heavy keys.

## Read results carefully

A result such as “custom map is 8 times slower” does not mean the hash map idea is poor. Python's dictionary is implemented and optimised at a much lower level than this teaching class. It also has a mature implementation with years of performance engineering.

Potential causes of a gap include:
- Python method-call overhead for each custom operation.
- A Python list allocation for every bucket.
- Tuple creation and unpacking for entries.
- Additional loops and equality checks.
- Different memory layouts and cache behaviour.
- Runtime effects such as garbage collection and operating-system scheduling.

Big-O describes how cost grows as input size increases. It does not predict every constant factor or implementation detail.

## A better experiment matrix

Run several sizes, for example 1,000, 10,000 and 50,000 items. Record:

| Experiment | Custom structure | Built-in | What it tests |
|---|---|---|---|
| Append | DynamicArray.append | list.append | Growth and append overhead |
| Indexed read | DynamicArray.get | list[index] | Direct access |
| Key lookup | HashMap.get | dict.get | Bucket and collision overhead |
| Insert/update | HashMap.set | dict assignment | Update and insertion cost |
| Iteration | DynamicArray iteration | list iteration | Sequential traversal |

Do not combine different operations into one timing and then claim to know which operation caused the result.

![A benchmark report compares structures across sizes and operation categories.](./05-benchmark-results-matrix.svg)

## Record reproducible results

Your report should include:
- Date and machine details.
- Operating system and Python version.
- Exact input sizes and key distribution.
- Code version or commit identifier.
- Warm-up and repetition method.
- Median times and units.
- Correctness checks.
- Known limitations.

Do not publish invented numbers. Run the scripts in your own environment and paste measured output into the report. Another machine, Python version or background workload may produce different timings.

## Practical project

Create a short report with these sections:

1. **Question:** What performance difference are you investigating?
2. **Candidates:** Which custom and built-in structures are compared?
3. **Method:** What operations, input sizes and repetitions are used?
4. **Correctness:** How did you confirm both candidates return equivalent results?
5. **Results:** Present your measured median timings in a table.
6. **Interpretation:** Explain likely reasons for the differences.
7. **Limitations:** State what the experiment did not measure.
8. **Conclusion:** Say which structure you would use in an actual Python application and why.

### Answer guidance

A reasonable conclusion is that Python's built-in list and dictionary should be preferred for ordinary application code because they are mature, optimised implementations. The custom structures are valuable for learning their internal mechanics, invariants and complexity. A benchmark only supports claims about the tested environment and workload.

## Common mistakes

- Timing different operations or different input data.
- Running one trial and treating it as conclusive.
- Including printing or data generation in only one timed candidate.
- Forgetting correctness checks.
- Reporting results without input sizes or machine details.
- Assuming the fastest result on one small input is always the best choice.
- Inventing benchmark figures rather than running the code.
- Treating Big-O as a complete prediction of real-world speed.

## Summary

Benchmarking turns a design expectation into measured evidence. A fair experiment uses equivalent workloads, warm-ups, repeated trials, correctness checks and honest reporting. Built-in Python containers are expected to outperform these teaching implementations in many cases; the learning value is understanding why, not trying to replace the standard library.

## Key terminology

- **Benchmark:** a controlled performance measurement.
- **Workload:** the exact operations and data used in a test.
- **Warm-up:** an initial run before measurements are collected.
- **Median:** the middle value in an ordered set of measurements.
- **High-resolution timer:** a clock suitable for measuring short intervals.
- **Correctness check:** a test that confirms candidates produce equivalent results.
- **Reproducibility:** enough details for another person to repeat an experiment.
- **Constant factor:** an implementation-dependent multiplier hidden by asymptotic notation.

## Knowledge assessment

1. Why should two benchmark candidates receive equivalent workloads?
2. Why is one measurement not enough?
3. Why use a median rather than relying on one trial?
4. What does Big-O analysis tell you that a benchmark does not?
5. Why might Python's built-in dictionary outperform the custom map?
6. Why should correctness be checked before interpreting speed?
7. What details belong in a reproducible benchmark report?
8. Why should benchmark results not be invented or generalised to every machine?

## Further reading

- Python timeit documentation: https://docs.python.org/3/library/timeit.html
- Python perf_counter: https://docs.python.org/3/library/time.html#time.perf_counter
- Python statistics median: https://docs.python.org/3/library/statistics.html#statistics.median
- pyperf benchmarking toolkit: https://pyperf.readthedocs.io/
