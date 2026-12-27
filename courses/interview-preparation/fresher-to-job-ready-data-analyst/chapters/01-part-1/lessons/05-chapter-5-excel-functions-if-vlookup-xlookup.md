---
lesson_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH01-L05
title: "Excel Functions (IF, VLOOKUP, XLOOKUP)"
chapter_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH01
course_id: FRESHER-TO-JOB-READY-DATA-ANALYST
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 5
tags: "fresher-to-job-ready-data-analyst"
original_slug: "chapter-5-excel-functions-if-vlookup-xlookup"
---

**Summary.** Excel functions are built-in formulas that help us perform calculations and analysis easily.
**Prerequisites.** None recorded.

---

# Excel Functions (IF, VLOOKUP, XLOOKUP)

## Explanation

Excel functions are built-in formulas that help us perform calculations and analysis easily.

### In simple words:

### Excel functions help us save time and avoid manual work

### Example:

### Instead of calculating totals manually,

Excel functions help us calculate instantly.

## Key Concepts

## What are Excel Functions?

- Predefined formulas

- Used to perform tasks automatically

### Excel functions help us:

- Calculate values

- Apply logic

- Search data

- Manipulate text

## Categories of Functions

- Logical Functions → IF

- Lookup Functions → VLOOKUP, XLOOKUP

- Text Functions → LEFT, RIGHT, CONCAT

## Syntax (Structure of Function)

### Every function follows:

### =FUNCTION_NAME(arguments)

### Example:

### =SUM(A1:A5)

## Real-Life Business Examples

### Example 1: Discount System

### IF function helps us:

- Apply discount if sales > 1000

### Example 2: Employee Data

### VLOOKUP helps us:

- Find employee name using ID

### Example 3: Product Database

### XLOOKUP helps us:

- Fetch price of a product

## Step-by-Step Explanation

## IF Function (Logical Function)

Excel IF function helps us apply conditions.

### Syntax:

### =IF(condition, value_if_true, value_if_false)

### Example:

### =IF(A2>1000, "High", "Low")

### Meaning:

- If value > 1000 → “High”

- Otherwise → “Low”

## VLOOKUP (Vertical Lookup)

VLOOKUP helps us search data in a table vertically.

### Syntax:

### =VLOOKUP(value, table, column_number, FALSE)

### Example:

### =VLOOKUP(101, A2:C10, 2, FALSE)

### Meaning:

- Find ID 101

- Return value from 2nd column

### Limitation:

- VLOOKUP only searches left to right

## XLOOKUP (Modern Function)

XLOOKUP helps us search data more easily and flexibly.

### Syntax:

### =XLOOKUP(lookup_value, lookup_array, return_array)

### Example:

### =XLOOKUP(101, A2:A10, B2:B10)

### Meaning:

- Find 101 in column A

- Return corresponding value from column B

### Advantage:

- Works in any direction

- More powerful than VLOOKUP

## Text Functions

### CONCAT

### CONCAT helps us join text

### =CONCAT(A1, " ", B1)

### LEFT

### LEFT helps us extract characters from left

### =LEFT(A1, 3)

### RIGHT

### RIGHT helps us extract characters from right

### =RIGHT(A1, 2)

## Tools / Techniques Used

## Tools

- Microsoft Excel

## Techniques

- Logical analysis (IF)

- Data lookup (VLOOKUP, XLOOKUP)

- Text manipulation

## Common Mistakes

### ❌ Wrong column number in VLOOKUP

### Returns incorrect data

### ❌ Forgetting FALSE in VLOOKUP

### Gives approximate result

### ❌ Using VLOOKUP when XLOOKUP is better

### Less flexibility

### ❌ Incorrect condition in IF

### Wrong output

### ❌ Mixing text and numbers

### Errors in results

## Interview Questions

### Q1: What are Excel functions?

### Answer:

Excel functions are predefined formulas that help us perform calculations and data analysis efficiently.

### Q2: What is IF function?

### Answer:

The IF function helps us apply logical conditions and return results based on true or false conditions.

### Q3: What is VLOOKUP?

### Answer:

VLOOKUP helps us search for a value in a table and return a corresponding value from another column.

### Q4: Difference between VLOOKUP and XLOOKUP?

### Answer:

- VLOOKUP works only left to right

- XLOOKUP works in any direction and is more flexible

### Q5: What are text functions?

### Answer:

Text functions help us manipulate text data, such as joining or extracting characters.

## Mini Practice Tasks

### Task 1

### Create:

### Use IF:

- 1000 → High

- Otherwise → Low

### Task 2

### Use VLOOKUP:

### Find product name using product ID

### Task 3

### Use XLOOKUP:

### Fetch price from dataset

### Task 4

### Use CONCAT:

### Combine first name and last name

## Summary

## Final Interview Tip

### Instead of saying:

### “I know Excel functions”

### Say:

“Excel functions help us perform logical analysis, lookup operations, and data transformation efficiently.”

## Key Takeaways (recorded)

- Excel functions help us automate calculations
- Important functions:
- IF → logical
- VLOOKUP → lookup
- XLOOKUP → advanced lookup
- CONCAT, LEFT, RIGHT → text
- Always:
- Use correct syntax
- Prefer XLOOKUP over VLOOKUP

