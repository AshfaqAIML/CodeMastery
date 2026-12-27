---
lesson_id: ADVANCED-PYTHON-CH02-L07
title: "Part 14: MINI PROJECT: FUNCTION-BASED APPLICATION"
chapter_id: ADVANCED-PYTHON-CH02
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 7
original_slug: "part-14-mini-project-function-based-application"
---

**Prerequisites.** None recorded.

---


## 1. Concept

You have now learned:

```text
Variables
Data structures
Functions
Parameters
Return values
Scope
Recursion
Function design
```

It is time to put them together into a complete, working program.

We will build a **Student Management System** that runs in the terminal.

But there is one important rule for this part:

**We will NOT use classes or objects yet.**

We will only use functions, lists, and dictionaries.

Why?

Because building this system using *only* functions will help you feel the exact problems that Object-Oriented Programming (OOP) was invented to solve.


# 2. Project Requirements

Our system needs these features:

```text
1. Add a student
2. View all students
3. Search for a student
4. Update a student’s marks
5. Delete a student
6. Calculate the class average marks
7. Display pass/fail results
8. A main menu to keep the program running
```


# 3. Data Structure Design

Since we don’t have classes yet, how do we store a student?

We will use a **dictionary** for each student:

```python
{
    “name”: “Kamraan”,
    “marks”: 85.0
}
```

And we will store all students in a **global list**:

```python
Students = []
```


# 4. Step 1: The Global Data

At the very top of our file, we create the list that will hold our data.

```python
# This is our “database” for the program
Students = []
```

Every function in our program will need to access or change this list.


# 5. Step 2: Add a Student

We need a function to create a dictionary and add it to the list.

```python
Def add_student(name: str, marks: float) -> None:
    “””Add a new student to the global list.”””

    # Check if student already exists
    For student in students:
        If student[“name”].lower() == name.lower():
            Print(f”Error: Student ‘{name}’ already exists.”)
            Return

    # Create the student dictionary
    New_student = {
        “name”: name,
        “marks”: marks
    }

    # Add to global list
    Students.append(new_student)
    Print(f”Success: {name} was added.”)
```

Notice that this function does not `return` anything. It just modifies the global `students` list.


# 6. Step 3: View All Students

```python
Def view_students() -> None:
    “””Print all students in the system.”””
    If len(students) == 0:
        Print(“No students found.”)
        Return

    Print(“\n--- Student List ---“)
    For student in students:
        Print(f”Name: {student[‘name’]} | Marks: {student[‘marks’]}”)
    Print(“--------------------\n”)
```


# 7. Step 4: Search for a Student

```python
Def search_student(name: str) -> dict | None:
    “””Find a student by name. Returns the dictionary or None.”””
    For student in students:
        If student[“name”].lower() == name.lower():
            Return student

    Return None
```

This function is very useful. Other functions (like update and delete) can use it so we don’t repeat code.


# 8. Step 5: Update and Delete

Let’s use our `search_student` function to make these easier.

```python
Def update_student(name: str, new_marks: float) -> None:
    “””Update the marks of an existing student.”””
    Student = search_student(name)

    If student is None:
        Print(f”Error: Student ‘{name}’ not found.”)
    Else:
        Old_marks = student[“marks”]
        Student[“marks”] = new_marks
        Print(f”Success: {name}’s marks updated from {old_marks} to {new_marks}.”)

Def delete_student(name: str) -> None:
    “””Remove a student from the system.”””
    Student = search_student(name)

    If student is None:
        Print(f”Error: Student ‘{name}’ not found.”)
    Else:
        Students.remove(student)
        Print(f”Success: {name} was deleted.”)
```


# 9. Step 6: Calculate Average and Display Results

```python
Def calculate_class_average() -> float:
    “””Calculate the average marks of all students.”””
    If len(students) == 0:
        Print(“No students to calculate average.”)
        Return 0.0

    Total = 0.0
    For student in students:
        Total += student[“marks”]

    Average = total / len(students)
    Return average

Def display_results() -> None:
    “””Show pass/fail status for every student.”””
    If len(students) == 0:
        Print(“No students to display.”)
        Return

    Print(“\n--- Exam Results ---“)
    For student in students:
        Name = student[“name”]
        Marks = student[“marks”]

        If marks >= 50.0:
            Status = “PASS”
        Else:
            Status = “FAIL”

        Print(f”{name}: {marks} ({status})”)
    Print(“--------------------\n”)
```


# 10. Step 7: The Main Menu

To make this a real application, we need a `while` loop that keeps asking the user what they want to do.

```python
Def show_menu() -> None:
    Print(“\n=== STUDENT MANAGEMENT SYSTEM ===”)
    Print(“1. Add Student”)
    Print(“2. View Students”)
    Print(“3. Search Student”)
    Print(“4. Update Student Marks”)
    Print(“5. Delete Student”)
    Print(“6. Calculate Class Average”)
    Print(“7. Display Results”)
    Print(“8. Exit”)
    Print(“=================================”)

Def main():
    “””The main loop that runs the application.”””
    While True:
        Show_menu()
        Choice = input(“Enter your choice (1-8): “)

        If choice == ‘1’:
            Name = input(“Enter student name: “)
            Try:
                Marks = float(input(“Enter marks: “))
                Add_student(name, marks)
            Except ValueError:
                Print(“Error: Marks must be a number.”)

        Elif choice == ‘2’:
            View_students()

        Elif choice == ‘3’:
            Name = input(“Enter name to search: “)
            Student = search_student(name)
            If student:
                Print(f”Found: {student[‘name’]} – {student[‘marks’]}”)
            Else:
                Print(“Student not found.”)

        Elif choice == ‘4’:
            Name = input(“Enter student name: “)
            Try:
                New_marks = float(input(“Enter new marks: “))
                Update_student(name, new_marks)
            Except ValueError:
                Print(“Error: Marks must be a number.”)

        Elif choice == ‘5’:
            Name = input(“Enter student name to delete: “)
            Delete_student(name)

        Elif choice == ‘6’:
            Avg = calculate_class_average()
            If avg > 0:
                Print(f”Class Average: {avg:.2f}”)

        Elif choice == ‘7’:
            Display_results()

        Elif choice == ‘8’:
            Print(“Exiting program. Goodbye!”)
            Break

        Else:
            Print(“Invalid choice. Please enter 1-8.”)

# Start the program
If __name__ == “__main__”:
    Main()
```


# 11. Try It Out

If you run this code, you have a fully working, interactive terminal application!

You can add “Kamraan” with 85 marks, add “Ali” with 40 marks, view them, calculate the average (62.5), and see that Kamraan passed while Ali failed.

It works perfectly.

So… what is the problem?


# 12. The Big Question: What Problems Will Appear When This Application Becomes Much Larger?

Right now, the program is about 150 lines long. It is easy to read.

But imagine this application grows.

Imagine we add:
- Teachers
- Courses
- Classrooms
- Attendance
- Fees
- Exams

Suddenly, your file is 5,000 lines long.

Here are the massive problems you will face with our current **Function-Based (Procedural)** approach:

### Problem 1: The Global Variable Nightmare
Right now, `students = []` is a global variable.
If our program has 100 functions, any of those 100 functions could accidentally change, delete, or break the `students` list.
Tracking down *which* function ruined your data becomes impossible.

### Problem 2: Data and Behavior are Separated
Look at our code.
The **data** (`students = []`) sits at the top of the file.
The **behavior** (`add_student`, `delete_student`) sits somewhere else.
They are disconnected. If you want to move the “Student” logic to another file, you have to carefully copy the list AND all 7 functions, making sure you don’t break anything.

### Problem 3: Naming Collisions
What if we add a Library system to the same app?
We will need:
```python
Books = []
Members = []

Def add_book(): …
Def add_member(): …
Def delete_book(): …
Def delete_member(): …
```
The file becomes flooded with hundreds of loose functions. You have to constantly invent new names just to avoid conflicts.

### Problem 4: “Dumb” Data
Right now, a student is just a “dumb” dictionary.
```python
{“name”: “Kamraan”, “marks”: 85.0}
```
A dictionary doesn’t know how to do anything. It just sits there.
If we want to know if Kamraan passed, we have to write a separate function (`display_results`) that reaches into the dictionary, pulls out the marks, and checks them.
In the real world, a Student *knows* things about themselves. A Student should be able to say, “I am passing.”

### Problem 5: No Real-World Modeling
When you read the code, you don’t see “Students”. You see lists, dictionaries, loops, and isolated functions.
The code doesn’t look like the real world. It looks like machine instructions.


# 13. The Bridge to Object-Oriented Programming (OOP)

Because of these exact problems, programmers in the 1960s and 1970s realized they needed a better way to organize large programs.

They asked:
“What if we could bundle the **data** and the **behavior** together into one single package?”

“What if a Student wasn’t just a dumb dictionary, but a smart entity that holds its own data and has its own functions?”


“What if we could create a blueprint called `Student`, and just stamp out as many real Students as we need, without using global variables?”

This idea is called **Object-Oriented Programming (OOP)**.

In the next part, we will completely change how we think about code.

We will stop writing “functions that manipulate global lists” and start creating “Objects that manage themselves.”


# 14. Practice & Reflection

Before moving to OOP, take a moment to look at the code we just wrote.

### Exercise 1
Look at the `update_student` function.
If we accidentally misspelled the dictionary key and wrote `student[“mark”] = new_marks` instead of `student[“marks”]`, what would happen to our program later when we try to calculate the average?
*(Answer: It would crash with a KeyError, because the original “marks” key is still there, but we created a new, useless “mark” key. This is the danger of “dumb” dictionaries!)*

### Exercise 2
Imagine we want to add a `Teacher` system.
Write down the names of 3 global variables and 4 functions you would need to add to this exact same file. Notice how messy the file is getting.


# 15. Interview Question

**Question:** What is the main disadvantage of procedural (function-based) programming when building large applications?

**Expected Answer:**
In procedural programming, data and the functions that manipulate that data are kept separate. As the program grows, managing global state becomes difficult, functions can unintentionally modify shared data, and the code becomes hard to organize, maintain, and map to real-world concepts.


# End of Part 14

You have successfully built a procedural application and, more importantly, you have felt its limitations.

You are now perfectly prepared for the biggest shift in your Python journey.

