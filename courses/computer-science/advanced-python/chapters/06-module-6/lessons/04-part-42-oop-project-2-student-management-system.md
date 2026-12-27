---
lesson_id: ADVANCED-PYTHON-CH06-L04
title: "Part 42: OOP PROJECT 2: STUDENT MANAGEMENT SYSTEM"
chapter_id: ADVANCED-PYTHON-CH06
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 4
original_slug: "part-42-oop-project-2-student-management-system"
---

**Prerequisites.** None recorded.

---


## 1. Concept

In Part 14, we built a **Student Management System** using only functions and global variables. It worked, but as the program grew, it became fragile, messy, and hard to maintain.

Today, we are going to rebuild the exact same system using **Object-Oriented Programming**.

Our goal is not just to make it work. Our goal is to answer this question:

**What exactly does OOP improve?**

By the end of this part, you will see the difference clearly.


# 2. Recall: The Procedural Design (Part 14)

Let’s briefly remember how we did it before.

### The Data
We used a global list of dictionaries.
```python
Students = []  # Global variable
```

### The Behavior
We used separate functions that manipulated the global list.
```python
Def add_student(name, marks): …
Def delete_student(name): …
Def calculate_average(): …
```

### The Problems
1. **Global State:** Any function could accidentally modify or delete the `students` list.
2. **Dumb Data:** A student was just a dictionary. It didn’t know how to calculate its own average.
3. **Naming Collisions:** If we wanted to add a `Teacher` system later, we would need `teachers = []`, `add_teacher()`, `delete_teacher()`, flooding our file with unrelated functions.
4. **No Encapsulation:** Anyone could write `student[“marks”] = -5000` and break the system.


# 3. The OOP Architecture Design

Instead of a global list and scattered functions, we will create two main classes.

### 1. The `Student` Class
This represents a single student.
- **State:** `name`, `marks`
- **Behavior:** `add_mark()`, `get_average()`, `get_status()`

### 2. The `StudentManager` Class
This represents the system that manages all students.
- **State:** A list of `Student` objects.
- **Behavior:** `add_student()`, `find_student()`, `delete_student()`, `get_class_average()`

### The Relationship
- A `StudentManager` **HAS-A** collection of `Student` objects. (Composition)
- A `Student` **IS-A** smart object that manages its own marks and calculations.


# 4. Step 1: The `Student` Class

Let’s build the individual student. Notice how the student now knows how to calculate its own average.

```python
Class Student:

    Def __init__(self, name: str):
        Self.name = name
        Self.marks = []  # Each student gets their own list of marks

    Def add_mark(self, mark: float):
        “””Adds a mark to the student’s record with validation.”””
        If mark < 0 or mark > 100:
            Raise ValueError(“Mark must be between 0 and 100.”)

        Self.marks.append(mark)

    Def get_average(self) -> float:
        “””Calculates and returns the student’s average mark.”””
        If len(self.marks) == 0:
            Return 0.0

        Return sum(self.marks) / len(self.marks)

    Def get_status(self) -> str:
        “””Returns ‘Pass’ or ‘Fail’ based on the average.”””
        Return “Pass” if self.get_average() >= 50 else “Fail”
```

**Why this is better:**
- The `marks` list is attached to the student, not a global variable.
- Validation happens inside `add_mark()`. You cannot accidentally add `-50`.
- The student calculates its own average. We don’t need a separate `calculate_student_average(student_dict)` function anymore.


# 5. Step 2: The `StudentManager` Class

Now let’s build the manager that holds all the students.

```python
Class StudentManager:

    Def __init__(self):
        Self.students = []  # A list of Student objects

    Def add_student(self, name: str):
        “””Creates a new Student object and adds it to the list.”””
        If self.find_student(name) is not None:
            Raise ValueError(f”Student ‘{name}’ already exists.”)

        New_student = Student(name)
        Self.students.append(new_student)
        Return new_student

    Def find_student(self, name: str) -> Student | None:
        “””Searches for a student by name (case-insensitive).”””
        For student in self.students:
            If student.name.lower() == name.lower():
                Return student

        Return None

    Def delete_student(self, name: str):
        “””Removes a student from the list.”””
        Student = self.find_student(name)

        If student is None:
            Raise ValueError(f”Student ‘{name}’ not found.”)

        Self.students.remove(student)

    Def add_mark_to_student(self, name: str, mark: float):
        “””Finds a student and tells them to add a mark.”””
        Student = self.find_student(name)

        If student is None:
            Raise ValueError(f”Student ‘{name}’ not found.”)

        Student.add_mark(mark)

    Def get_class_average(self) -> float:
        “””Calculates the average of all students’ averages.”””
        If len(self.students) == 0:
            Return 0.0

        Total_averages = 0.0

        For student in self.students:
            Total_averages += student.get_average()

        Return total_averages / len(self.students)
```

**Why this is better:**
- The `students` list is hidden inside the `StudentManager` object.
- We don’t use global variables.
- The manager delegates work to the student objects (e.g., `student.add_mark(mark)`).


# 6. Step 3: The User Interface (Main Menu)

Now we create the command-line menu to interact with our system.

```python
Def show_menu():
    Print(“\n=== STUDENT MANAGEMENT SYSTEM ===”)
    Print(“1. Add Student”)
    Print(“2. View All Students”)
    Print(“3. Add Mark to Student”)
    Print(“4. Delete Student”)
    Print(“5. View Class Average”)
    Print(“6. Exit”)
    Print(“=================================”)

Def main():
    Manager = StudentManager()

    While True:
        Show_menu()
        Choice = input(“Enter your choice (1-6): “)

        Try:
            If choice == ‘1’:
                Name = input(“Enter student name: “)
                Manager.add_student(name)
                Print(f”Success: {name} was added.”)

            Elif choice == ‘2’:
                If len(manager.students) == 0:
                    Print(“No students found.”)
                Else:
                    Print(“\n--- Student Records ---“)
                    For student in manager.students:
                        Print(f”Name: {student.name} | Avg: {student.get_average():.2f} | Status: {student.get_status()}”)
                    Print(“-----------------------“)

            Elif choice == ‘3’:
                Name = input(“Enter student name: “)
                Mark = float(input(“Enter mark (0-100): “))
                Manager.add_mark_to_student(name, mark)
                Print(f”Success: Mark added for {name}.”)

            Elif choice == ‘4’:
                Name = input(“Enter student name to delete: “)
                Manager.delete_student(name)
                Print(f”Success: {name} was deleted.”)

            Elif choice == ‘5’:
                Average = manager.get_class_average()
                Print(f”Class Average: {average:.2f}”)

            Elif choice == ‘6’:
                Print(“Exiting program. Goodbye!”)
                Break

            Else:
                Print(“Invalid choice. Please enter 1-6.”)

        Except ValueError as error:
            Print(f”Error: {error}”)

If __name__ == “__main__”:
    Main()
```


# 7. Full Code Assembly

Here is the complete, working program. Copy this into your Python editor and run it.

```python
Class Student:

    Def __init__(self, name: str):
        Self.name = name
        Self.marks = []

    Def add_mark(self, mark: float):
        If mark < 0 or mark > 100:
            Raise ValueError(“Mark must be between 0 and 100.”)
        Self.marks.append(mark)

    Def get_average(self) -> float:
        If len(self.marks) == 0:
            Return 0.0
        Return sum(self.marks) / len(self.marks)

    Def get_status(self) -> str:
        Return “Pass” if self.get_average() >= 50 else “Fail”


Class StudentManager:

    Def __init__(self):
        Self.students = []

    Def add_student(self, name: str):
        If self.find_student(name) is not None:
            Raise ValueError(f”Student ‘{name}’ already exists.”)
        New_student = Student(name)
        Self.students.append(new_student)
        Return new_student

    Def find_student(self, name: str):
        For student in self.students:
            If student.name.lower() == name.lower():
                Return student
        Return None

    Def delete_student(self, name: str):
        Student = self.find_student(name)
        If student is None:
            Raise ValueError(f”Student ‘{name}’ not found.”)
        Self.students.remove(student)

    Def add_mark_to_student(self, name: str, mark: float):
        Student = self.find_student(name)
        If student is None:
            Raise ValueError(f”Student ‘{name}’ not found.”)
        Student.add_mark(mark)

    Def get_class_average(self) -> float:
        If len(self.students) == 0:
            Return 0.0
        Total = 0.0
        For student in self.students:
            Total += student.get_average()
        Return total / len(self.students)


Def show_menu():
    Print(“\n=== STUDENT MANAGEMENT SYSTEM ===”)
    Print(“1. Add Student”)
    Print(“2. View All Students”)
    Print(“3. Add Mark to Student”)
    Print(“4. Delete Student”)
    Print(“5. View Class Average”)
    Print(“6. Exit”)
    Print(“=================================”)

Def main():
    Manager = StudentManager()

    While True:
        Show_menu()
        Choice = input(“Enter your choice (1-6): “)

        Try:
            If choice == ‘1’:
                Name = input(“Enter student name: “)
                Manager.add_student(name)
                Print(f”Success: {name} was added.”)

            Elif choice == ‘2’:
                If len(manager.students) == 0:
                    Print(“No students found.”)
                Else:
                    Print(“\n--- Student Records ---“)
                    For student in manager.students:
                        Print(f”Name: {student.name} | Avg: {student.get_average():.2f} | Status: {student.get_status()}”)
                    Print(“-----------------------“)

            Elif choice == ‘3’:
                Name = input(“Enter student name: “)
                Mark = float(input(“Enter mark (0-100): “))
                Manager.add_mark_to_student(name, mark)
                Print(f”Success: Mark added for {name}.”)

            Elif choice == ‘4’:
                Name = input(“Enter student name to delete: “)
                Manager.delete_student(name)
                Print(f”Success: {name} was deleted.”)

            Elif choice == ‘5’:
                Average = manager.get_class_average()
                Print(f”Class Average: {average:.2f}”)

            Elif choice == ‘6’:
                Print(“Exiting program. Goodbye!”)
                Break

            Else:
                Print(“Invalid choice. Please enter 1-6.”)

        Except ValueError as error:
            Print(f”Error: {error}”)

If __name__ == “__main__”:
    Main()
```


# 8. Side-by-Side Comparison: Function-Based vs OOP

Let’s compare the exact same tasks from Part 14 and Part 42.

### Task 1: Calculating a Student’s Average

**Function-Based (Part 14)**
```python
Def calculate_student_average(student_dict):
    Marks = student_dict[“marks”]
    Total = 0
    For mark in marks:
        Total += mark
    Return total / len(marks)
```
*Problem:* The function has to reach into the dictionary and pull out the data. The dictionary doesn’t know how to do it itself.

**Object-Oriented (Part 42)**
```python
Student.get_average()
```
*Improvement:* The student object knows its own marks and knows how to calculate its own average.


### Task 2: Adding a Mark

**Function-Based (Part 14)**
```python
Def add_mark(student_dict, mark):
    If mark < 0 or mark > 100:
        Print(“Invalid mark”)
        Return
    Student_dict[“marks”].append(mark)
```
*Problem:* Validation is scattered. If you forget to call this function and just do `student_dict[“marks”].append(-50)`, the system breaks.

**Object-Oriented (Part 42)**
```python
Student.add_mark(95)
```
*Improvement:* Validation is built into the object. It is impossible to add an invalid mark through the public interface.


### Task 3: Data Structure

**Function-Based (Part 14)**
```python
Students = []  # Global variable
```
*Problem:* Any function anywhere in the file can accidentally overwrite or delete this list.

**Object-Oriented (Part 42)**
```python
Class StudentManager:
    Def __init__(self):
        Self.students = []
```
*Improvement:* The list is encapsulated inside the manager object. It is not floating around globally.


# 9. What Exactly Did OOP Improve?

Let’s summarize the exact improvements.

### 1. Data and Behavior are Together
In the procedural version, data (dictionaries) and functions were separate. In OOP, the data and the functions that operate on that data are bundled into one object.

### 2. No Global Variables
We eliminated the global `students` list. The data is now owned by the `StudentManager` object. This prevents accidental modifications from unrelated parts of the code.

### 3. Encapsulation and Safety
The `Student` object protects its own marks. You cannot add invalid marks because the `add_mark()` method validates the input. In the procedural version, anyone could directly modify the dictionary.

### 4. Easier to Extend
If we wanted to add a `Teacher` class later, we would just create a new `Teacher` class and a `TeacherManager` class. We wouldn’t need to flood the global namespace with `add_teacher()`, `delete_teacher()`, `calculate_teacher_salary()`, etc.

### 5. Easier to Test
We can test the `Student` class in isolation. We can create a student, add marks, and check the average without needing to set up the entire `StudentManager` or global lists.


# 10. Common Beginner Mistakes in This Project

### Mistake 1: Returning `None` from `find_student()`
```python
Student = manager.find_student(“Kamraan”)
Student.add_mark(90)  # ERROR if student is None!
```
Always check if the student was found before calling methods on it.

### Mistake 2: Modifying the `students` list directly from outside
```python
Manager.students.clear()  # Bad practice!
```
Instead of modifying the internal list directly, you should add a method like `manager.remove_all_students()` if needed. This preserves encapsulation.

### Mistake 3: Forgetting to handle `ValueError` in the main loop
When you call `float(input(…))`, and the user types `”abc”`, Python raises a `ValueError`. We caught this in the main menu to keep the program running.


# 11. Practice and Extensions

## Level 1 — Beginner
### Exercise 1: Add a `get_top_student()` method
Add a method to the `StudentManager` class that returns the student with the highest average mark. Add a menu option to display it.

### Exercise 2: Add a `remove_mark()` method
Add a method to the `Student` class that removes the last mark added. Add a method to the `StudentManager` to call it.


## Level 2 — Intermediate
### Exercise 3: Save to File
Add methods to `StudentManager` to save the student data to a `.txt` or `.json` file, and load it when the program starts.

### Exercise 4: Multiple Subjects
Modify the `Student` class to store marks per subject.
```python
Self.marks = {“math”: [], “science”: [], “english”: []}
```
Update the `add_mark()` method to accept a subject parameter. Update the average calculation to handle this.


## Level 3 — Challenge
### Exercise 5: Inheritance with `GraduateStudent`
Create a `GraduateStudent` class that inherits from `Student`.
Override the `get_status()` method so that graduate students need an average of 70 to pass instead of 50.
Modify the `StudentManager` to allow adding graduate students.


# 12. Interview Questions

### Question 1
What is the main advantage of using a `Student` class instead of a dictionary to store student data?
**Expected Answer:**
A class bundles data (attributes) and behavior (methods) together. It allows the student object to calculate its own average, validate marks, and protect its internal state, which a plain dictionary cannot do.

### Question 2
Why did we put the `students` list inside the `StudentManager` class instead of making it global?
**Expected Answer:**
To avoid global state. Encapsulating the list inside the manager prevents other parts of the program from accidentally modifying or deleting the student data. It also makes the code easier to test and maintain.

### Question 3
How does this project demonstrate Composition?
**Expected Answer:**
The `StudentManager` class contains a list of `Student` objects. The manager uses the students to perform operations like calculating the class average, demonstrating a HAS-A relationship.

### Question 4
Why is it better to call `student.add_mark(mark)` instead of `student.marks.append(mark)`?
**Expected Answer:**
Because `add_mark()` includes validation logic. Directly appending to the list bypasses the validation and allows invalid marks (like negative numbers) to be added.

### Question 5
If you wanted to add a `Teacher` system to this project, how would OOP make it easier than the function-based approach?
**Expected Answer:**
We would create a `Teacher` class and a `TeacherManager` class. We wouldn’t need to create global variables or worry about naming collisions with existing functions. The new system would be self-contained and modular.


# End of Part 42

You have successfully rebuilt the Student Management System using Object-Oriented Programming.

You now understand:
```text
How to transition from functions to classes
How to bundle data and behavior
How to eliminate global variables
How to encapsulate logic inside objects
The exact improvements OOP brings to a project
```

Next, we are going to build a more complex system that involves multiple interacting objects and relationships.

