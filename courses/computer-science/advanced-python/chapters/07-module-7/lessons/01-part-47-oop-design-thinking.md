---
lesson_id: ADVANCED-PYTHON-CH07-L01
title: "Part 47: OOP DESIGN THINKING"
chapter_id: ADVANCED-PYTHON-CH07
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 1
original_slug: "part-47-oop-design-thinking"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

You now know how to write classes, objects, inheritance, polymorphism, and composition.

But here is the question that separates beginners from professional developers:

> **When someone gives you a problem description, how do you decide what classes to create?**

This is called **OOP Design Thinking**.

In simple English:

> OOP Design Thinking is the process of reading a problem statement and identifying the classes, attributes, methods, and relationships needed to build the system.

It is the bridge between:

```text
"A university has students. Students enroll in courses."
```

and:

```python
class University:
    ...

class Student:
    ...

class Course:
    ...
```

---

# 2. Why This Skill Matters

Most tutorials teach you:

> "Here is a class. Here is how you write it."

But in real jobs, nobody hands you a class design.

Your manager says:

> "Build a system that manages our library."

Your client says:

> "I need an app where customers order food from restaurants."

Your team lead says:

> "Design the payment module for our e-commerce platform."

You must look at those words and decide:

```text
What classes do I need?
What data does each class hold?
What actions can each class perform?
How do the classes connect to each other?
```

This part teaches you a **repeatable, step-by-step process** for answering those questions.

---

# 3. Real-World Analogy

Imagine you are an architect hired to build a house.

The client says:

> "I want a house with three bedrooms, two bathrooms, a kitchen, and a garage."

You do not immediately start pouring concrete.

First, you **identify the components**:

```text
Bedroom
Bathroom
Kitchen
Garage
```

Then you decide **what each component contains**:

```text
Bedroom → bed, wardrobe, window
Kitchen → stove, refrigerator, sink
```

Then you decide **what each component can do**:

```text
Kitchen → cook(), clean()
Garage → open_door(), park_car()
```

Then you decide **how they connect**:

```text
House HAS-A Kitchen
House HAS-A Garage
Kitchen HAS-A Stove
```

OOP design is exactly the same process. You are the architect. The problem statement is the client's request. Classes are the rooms.

---

# 4. The 4-Step Design Framework

Every OOP design problem can be solved using these four steps:

```text
Step 1: Find the NOUNS        → These become CLASSES
Step 2: Find the PROPERTIES   → These become ATTRIBUTES
Step 3: Find the ACTIONS      → These become METHODS
Step 4: Find the RELATIONSHIPS → These become COMPOSITION / INHERITANCE / ASSOCIATION
```

Let's learn each step in detail.

---

# 5. Step 1: Find the Nouns → Classes

Read the problem statement. Underline every **noun**.

Nouns represent **things**. In OOP, things become **classes**.

### Example Problem:

> "A university has students. Students enroll in courses. Each course has a teacher. Teachers belong to departments."

Underline the nouns:

> "A **university** has **students**. **Students** enroll in **courses**. Each **course** has a **teacher**. **Teachers** belong to **departments**."

Nouns found:

```text
university
students
courses
teacher
departments
```

These become your classes:

```python
class University:
    pass

class Student:
    pass

class Course:
    pass

class Teacher:
    pass

class Department:
    pass
```

### ⚠️ Warning: Not Every Noun Becomes a Class

Some nouns are just data values, not objects.

Example:

> "A student has a **name** and an **age**."

`name` and `age` are nouns, but they are just strings and integers. They do not need their own class.

**Rule:** A noun becomes a class only if it has **its own properties and behaviors**. If it is just a single value, it becomes an attribute.

---

# 6. Step 2: Find the Properties → Attributes

Now look for **adjectives** and **describing phrases**. These tell you what data each class holds.

### Example:

> "Each student has a **name**, a **student ID**, and a **GPA**."

This tells you the `Student` class has three attributes:

```python
class Student:
    def __init__(self, name, student_id, gpa):
        self.name = name
        self.student_id = student_id
        self.gpa = gpa
```

### Example:

> "Each course has a **title**, a **course code**, and a **maximum capacity**."

```python
class Course:
    def __init__(self, title, course_code, max_capacity):
        self.title = title
        self.course_code = course_code
        self.max_capacity = max_capacity
```

### 💡 Tip: Ask "What does this thing HAVE?"

For every class you identified, ask:

> "What information does this thing need to remember?"

The answers are your attributes.

```text
What does a Student remember?    → name, ID, GPA, enrolled courses
What does a Course remember?     → title, code, capacity, teacher
What does a Teacher remember?    → name, salary, department
What does a Department remember? → name, list of teachers
```

---

# 7. Step 3: Find the Actions → Methods

Now look for **verbs**. Verbs tell you what each class can **do**.

### Example:

> "Students **enroll** in courses. Students **drop** courses. Students **view** their grades."

Verbs for `Student`:

```text
enroll
drop
view_grades
```

```python
class Student:
    def enroll(self, course):
        ...

    def drop(self, course):
        ...

    def view_grades(self):
        ...
```

### Example:

> "Teachers **teach** courses. Teachers **assign** grades."

Verbs for `Teacher`:

```text
teach
assign_grade
```

```python
class Teacher:
    def teach(self, course):
        ...

    def assign_grade(self, student, grade):
        ...
```

### 💡 Tip: Ask "What can this thing DO?"

For every class, ask:

> "What actions can this thing perform?"

```text
What can a Student do?     → enroll, drop, view_grades
What can a Course do?      → add_student, remove_student, is_full
What can a Teacher do?     → teach, assign_grade
What can a University do?  → add_student, add_course, get_statistics
```

---

# 8. Step 4: Find the Relationships → Composition / Inheritance / Association

This is the most important and most difficult step.

You must decide **how the classes connect to each other**.

Use these three questions:

### Question A: "IS-A" → Inheritance

> "Is a `Dog` a type of `Animal`?"

If YES → Use **Inheritance**.

```python
class Animal:
    pass

class Dog(Animal):
    pass
```

### Question B: "HAS-A" → Composition

> "Does a `Car` have an `Engine`?"

If YES → Use **Composition**.

```python
class Car:
    def __init__(self):
        self.engine = Engine()
```

### Question C: "USES-A" / "KNOWS-A" → Association

> "Does a `Student` use a `Library`?"

If YES, but neither owns the other → Use **Association** (pass as parameter).

```python
class Student:
    def study_at(self, library):
        library.find_book("Python Basics")
```

### The Decision Table

| Relationship | Test Question | Example | Implementation |
|---|---|---|---|
| **Inheritance** | "Is X a type of Y?" | Dog IS-A Animal | `class Dog(Animal):` |
| **Composition** | "Does X HAVE a Y?" | Car HAS-A Engine | `self.engine = Engine()` |
| **Association** | "Does X USE a Y?" | Student USES Library | Pass as method parameter |
| **Aggregation** | "Does X CONTAIN Y, but Y can exist alone?" | Team HAS Players | `self.players.append(player)` |

---

# 9. Worked Example 1: University System

Let's apply the full 4-step framework to a complete problem.

### The Problem Statement:

> "A university has students. Students enroll in courses. Each course has a teacher. Teachers belong to departments. Each department has a head. The university can add new courses, register new students, and generate enrollment reports."

---

### Step 1: Find the Nouns

Underline the nouns:

> "A **university** has **students**. **Students** enroll in **courses**. Each **course** has a **teacher**. **Teachers** belong to **departments**. Each **department** has a **head**. The **university** can add new **courses**, register new **students**, and generate enrollment **reports**."

Nouns:

```text
university
students
courses
teacher
departments
head
reports
```

Classes to create:

```python
class University:
    pass

class Student:
    pass

class Course:
    pass

class Teacher:
    pass

class Department:
    pass
```

What about `head` and `reports`?

- `head` is not a separate class. A head is just a `Teacher` with a special role. It becomes an attribute: `self.head = teacher_object`.
- `reports` is not a class. It is a string or data structure returned by a method.

---

### Step 2: Find the Properties

For each class, ask: "What does this thing remember?"

```text
University:
    name
    students (list)
    courses (list)
    departments (list)

Student:
    name
    student_id
    gpa
    enrolled_courses (list)

Course:
    title
    course_code
    max_capacity
    teacher
    enrolled_students (list)

Teacher:
    name
    teacher_id
    salary
    department

Department:
    name
    teachers (list)
    head (a Teacher object)
```

---

### Step 3: Find the Actions

For each class, ask: "What can this thing do?"

```text
University:
    add_student(student)
    add_course(course)
    add_department(department)
    generate_enrollment_report()

Student:
    enroll(course)
    drop(course)
    view_grades()

Course:
    add_student(student)
    remove_student(student)
    is_full()
    get_enrollment_count()

Teacher:
    teach(course)
    assign_grade(student, grade)

Department:
    add_teacher(teacher)
    set_head(teacher)
    get_teacher_count()
```

---

### Step 4: Find the Relationships

Apply the IS-A / HAS-A / USES-A tests:

| Relationship | Test | Result | Type |
|---|---|---|---|
| University and Student | Does University HAVE Students? | Yes | **Composition** (University owns the student list) |
| University and Course | Does University HAVE Courses? | Yes | **Composition** |
| University and Department | Does University HAVE Departments? | Yes | **Composition** |
| Course and Teacher | Does Course HAVE a Teacher? | Yes | **Association** (Course references a Teacher) |
| Teacher and Department | Does Teacher BELONG TO a Department? | Yes | **Association** |
| Department and Teacher | Does Department HAVE Teachers? | Yes | **Aggregation** (Teachers can exist without a department) |
| Department and Head | Does Department HAVE a Head? | Yes | **Association** (Head is a Teacher) |
| Student and Course | Does Student ENROLL IN a Course? | Yes | **Association** (neither owns the other) |

---

### The Class Skeleton

```python
class University:
    def __init__(self, name):
        self.name = name
        self.students = []
        self.courses = []
        self.departments = []

    def add_student(self, student):
        self.students.append(student)

    def add_course(self, course):
        self.courses.append(course)

    def generate_enrollment_report(self):
        report = []
        for course in self.courses:
            report.append(f"{course.title}: {course.get_enrollment_count()} students")
        return "\n".join(report)


class Student:
    def __init__(self, name, student_id):
        self.name = name
        self.student_id = student_id
        self.enrolled_courses = []

    def enroll(self, course):
        if not course.is_full():
            self.enrolled_courses.append(course)
            course.add_student(self)
        else:
            raise Exception(f"Course {course.title} is full.")

    def drop(self, course):
        if course in self.enrolled_courses:
            self.enrolled_courses.remove(course)
            course.remove_student(self)


class Course:
    def __init__(self, title, course_code, max_capacity):
        self.title = title
        self.course_code = course_code
        self.max_capacity = max_capacity
        self.teacher = None
        self.enrolled_students = []

    def add_student(self, student):
        self.enrolled_students.append(student)

    def remove_student(self, student):
        self.enrolled_students.remove(student)

    def is_full(self):
        return len(self.enrolled_students) >= self.max_capacity

    def get_enrollment_count(self):
        return len(self.enrolled_students)


class Teacher:
    def __init__(self, name, teacher_id):
        self.name = name
        self.teacher_id = teacher_id
        self.department = None

    def assign_grade(self, student, grade):
        print(f"{self.name} assigned grade '{grade}' to {student.name}")


class Department:
    def __init__(self, name):
        self.name = name
        self.teachers = []
        self.head = None

    def add_teacher(self, teacher):
        self.teachers.append(teacher)
        teacher.department = self

    def set_head(self, teacher):
        self.head = teacher
```

---

# 10. Worked Example 2: Restaurant Ordering System

### The Problem Statement:

> "A restaurant has a menu. The menu contains food items. Each food item has a name, price, and category. Customers can place orders. An order contains multiple food items. The kitchen prepares orders. Waiters deliver orders to customers."

---

### Step 1: Nouns → Classes

```text
restaurant
menu
food items
name, price, category
customers
orders
kitchen
waiters
```

Classes:

```python
class Restaurant
class MenuItem
class Customer
class Order
class Kitchen
class Waiter
```

What about `menu`? A menu is just a list of `MenuItem` objects. It can be an attribute of `Restaurant`, not a separate class.

What about `name`, `price`, `category`? These are attributes of `MenuItem`, not separate classes.

---

### Step 2: Properties → Attributes

```text
Restaurant:
    name
    menu_items (list of MenuItem)
    orders (list of Order)
    kitchen
    waiters (list)

MenuItem:
    name
    price
    category

Customer:
    name
    table_number
    order

Order:
    order_id
    items (list of MenuItem)
    status (pending, preparing, delivered)
    total_price

Kitchen:
    active_orders (list)

Waiter:
    name
    assigned_tables (list)
```

---

### Step 3: Actions → Methods

```text
Restaurant:
    add_menu_item(item)
    place_order(customer, items)
    get_revenue()

MenuItem:
    (mostly data, maybe format_price())

Customer:
    place_order(items)
    view_menu()

Order:
    add_item(menu_item)
    calculate_total()
    update_status(new_status)

Kitchen:
    prepare_order(order)
    get_pending_orders()

Waiter:
    deliver_order(order)
    take_order(customer)
```

---

### Step 4: Relationships

| Relationship | Test | Type |
|---|---|---|
| Restaurant HAS MenuItems | HAS-A | Composition |
| Restaurant HAS Kitchen | HAS-A | Composition |
| Restaurant HAS Waiters | HAS-A | Composition |
| Order HAS MenuItems | HAS-A | Aggregation (MenuItems exist without orders) |
| Customer PLACES Order | USES-A | Association |
| Kitchen PREPARES Order | USES-A | Association |
| Waiter DELIVERS Order | USES-A | Association |

---

# 11. Worked Example 3: Hospital Management System

### The Problem Statement:

> "A hospital has doctors and patients. Doctors have specializations. Patients book appointments with doctors. Each appointment has a date, time, and reason. Doctors can prescribe medications. Each medication has a name, dosage, and frequency."

---

### Step 1: Nouns → Classes

```text
hospital
doctors
patients
specializations
appointments
date, time, reason
medications
name, dosage, frequency
```

Classes:

```python
class Hospital
class Doctor
class Patient
class Appointment
class Medication
```

`specializations` is not a class. It is a string attribute of `Doctor`.
`date`, `time`, `reason` are attributes of `Appointment`.
`name`, `dosage`, `frequency` are attributes of `Medication`.

---

### Step 2: Properties → Attributes

```text
Hospital:
    name
    doctors (list)
    patients (list)
    appointments (list)

Doctor:
    name
    doctor_id
    specialization
    appointments (list)

Patient:
    name
    patient_id
    appointments (list)

Appointment:
    date
    time
    reason
    doctor
    patient
    status

Medication:
    name
    dosage
    frequency
```

---

### Step 3: Actions → Methods

```text
Hospital:
    add_doctor(doctor)
    register_patient(patient)
    book_appointment(patient, doctor, date, time, reason)

Doctor:
    view_appointments()
    prescribe_medication(patient, medication)
    cancel_appointment(appointment)

Patient:
    book_appointment(doctor, date, time, reason)
    view_prescriptions()
    cancel_appointment(appointment)

Appointment:
    confirm()
    cancel()
    reschedule(new_date, new_time)
```

---

### Step 4: Relationships

| Relationship | Test | Type |
|---|---|---|
| Hospital HAS Doctors | HAS-A | Composition |
| Hospital HAS Patients | HAS-A | Composition |
| Doctor HAS Appointments | HAS-A | Composition |
| Appointment HAS Doctor | USES-A | Association |
| Appointment HAS Patient | USES-A | Association |
| Doctor PRESCRIBES Medication | USES-A | Association |
| Patient HAS Prescriptions | HAS-A | Aggregation |

---

# 12. Common Beginner Mistakes in OOP Design

### Mistake 1: Making Every Noun a Class

**Problem Statement:**
> "A student has a name, age, and address."

**Incorrect Design:**
```python
class Name:
    pass

class Age:
    pass

class Address:
    pass

class Student:
    def __init__(self):
        self.name = Name()
        self.age = Age()
        self.address = Address()
```

**Why it's wrong:** `name` is a string. `age` is an integer. They don't have their own behavior. They don't need a class.

**Correct Design:**
```python
class Student:
    def __init__(self, name, age, address):
        self.name = name      # str
        self.age = age        # int
        self.address = address  # str
```

**Rule:** Only create a class if the noun has **its own attributes AND its own methods**. If it's just a value, use a built-in type.

---

### Mistake 2: Using Inheritance When Composition Is Correct

**Problem Statement:**
> "A car has an engine."

**Incorrect Design:**
```python
class Engine:
    def start(self):
        print("Engine started")

class Car(Engine):  # WRONG! A car IS NOT an engine.
    pass
```

**Correct Design:**
```python
class Car:
    def __init__(self):
        self.engine = Engine()  # A car HAS an engine.
```

**Rule:** Apply the IS-A test. "Is a Car an Engine?" No. "Does a Car have an Engine?" Yes. Use composition.

---

### Mistake 3: Creating God Classes

**Problem Statement:**
> "A system manages users, products, orders, payments, and shipping."

**Incorrect Design:**
```python
class System:
    def manage_users(self): ...
    def manage_products(self): ...
    def manage_orders(self): ...
    def process_payments(self): ...
    def handle_shipping(self): ...
```

**Why it's wrong:** One class is doing everything. It violates the Single Responsibility Principle. It becomes impossible to test, maintain, or extend.

**Correct Design:**
```python
class UserManager: ...
class ProductManager: ...
class OrderManager: ...
class PaymentProcessor: ...
class ShippingService: ...
```

**Rule:** Each class should have ONE clear responsibility. If you can't describe the class's purpose in one sentence, it's too big.

---

### Mistake 4: Forgetting Relationships

**Problem Statement:**
> "A library has books. Members borrow books."

**Incorrect Design:**
```python
class Book:
    def __init__(self, title):
        self.title = title

class Member:
    def __init__(self, name):
        self.name = name
```

**What's missing?** There is no connection between `Member` and `Book`. How does a member borrow a book? Where is the borrowing tracked?

**Correct Design:**
```python
class Member:
    def __init__(self, name):
        self.name = name
        self.borrowed_books = []  # Relationship!

    def borrow(self, book):
        self.borrowed_books.append(book)
        book.is_available = False
```

**Rule:** Always ask: "How do these two classes talk to each other?" If you can't answer, you're missing a relationship.

---

### Mistake 5: Designing Methods Before Attributes

Beginners often jump straight to writing methods without deciding what data the class holds.

**Incorrect Approach:**
```python
class Student:
    def enroll(self):
        # Wait, what course? What's the student's name?
        # I don't have any attributes yet!
        pass
```

**Correct Approach:**
1. First, decide the attributes (what data the class holds).
2. Then, decide the methods (what the class can do with that data).

```python
class Student:
    def __init__(self, name, student_id):  # Attributes first
        self.name = name
        self.student_id = student_id
        self.enrolled_courses = []

    def enroll(self, course):  # Methods second
        self.enrolled_courses.append(course)
```

---

# 13. The Design Checklist

Before you write any code, answer these questions:

```text
☐ Have I identified all the nouns (classes)?
☐ Have I removed nouns that are just data values?
☐ Have I listed the attributes for each class?
☐ Have I listed the methods for each class?
☐ Have I identified the relationships between classes?
☐ Have I applied the IS-A / HAS-A / USES-A tests?
☐ Does each class have ONE clear responsibility?
☐ Can I describe each class's purpose in one sentence?
☐ Have I avoided God Classes?
☐ Have I avoided inheritance where composition is correct?
```

If you can check all ten boxes, you are ready to write code.

---

# 14. Real-World Usage

This exact process is used in professional software development:

### In Software Architecture Meetings
A product manager describes a feature. The engineering team whiteboards the classes, attributes, and relationships before anyone writes code.

### In System Design Interviews
Interviewers say: "Design Twitter." You must identify the classes (`User`, `Tweet`, `Feed`, `Notification`), their attributes, methods, and relationships — all before writing a single line of code.

### In Agile Sprints
Developers receive a user story: "As a customer, I want to add items to my cart." They identify the classes (`Customer`, `Cart`, `Product`), design the relationships, then implement.

### In Code Reviews
Reviewers check: "Does this class have one responsibility? Are the relationships correct? Is this inheritance or composition?"

**The developers who get promoted fastest are the ones who design well before they code.**

---

# 15. Practice

### Level 1 — Beginner

**Exercise 1:**
Read this problem statement and identify the nouns, attributes, methods, and relationships.

> "A bank has accounts. Each account has an owner, a balance, and an account number. Customers can deposit money, withdraw money, and check their balance."

Write down:
- Classes
- Attributes for each class
- Methods for each class
- Relationships between classes

---

**Exercise 2:**
Read this problem statement and identify the classes.

> "A school has teachers and students. Teachers teach subjects. Students attend classes. Each class has a room number, a subject, and a teacher."

Which nouns become classes? Which nouns become attributes?

---

**Exercise 3:**
For each pair, decide if the relationship is Inheritance, Composition, or Association:

1. `Dog` and `Animal`
2. `Car` and `Engine`
3. `Student` and `Library`
4. `Manager` and `Employee`
5. `Order` and `Product`

---

### Level 2 — Intermediate

**Exercise 4:**
Design a simple **Parking Lot** system.

> "A parking lot has multiple floors. Each floor has parking spots. Each spot can be empty or occupied. Vehicles can park in spots. A vehicle has a license plate, type (car, motorcycle, truck), and entry time."

Identify:
- Classes
- Attributes
- Methods
- Relationships
- Which relationships are composition vs association

---

**Exercise 5:**
Design a **Social Media Post** system.

> "A user can create posts. Each post has text, a timestamp, and a list of comments. Other users can comment on posts and like posts. Users can follow other users."

Identify:
- Classes
- Attributes
- Methods
- Relationships

---

### Level 3 — Challenge

**Exercise 6:**
Design a **Hotel Booking System**.

> "A hotel has rooms. Each room has a room number, type (single, double, suite), and price per night. Guests can book rooms for specific date ranges. A booking includes the guest, the room, the check-in date, the check-out date, and the total price. Guests can cancel bookings. The hotel can check room availability for a date range."

Produce a complete design:
- All classes with attributes and methods
- All relationships with IS-A / HAS-A / USES-A labels
- A class skeleton in Python (just `__init__` and method signatures)

---

**Exercise 7:**
Design an **Online Learning Platform**.

> "A platform has courses and students. Each course has modules. Each module has lessons. Students can enroll in courses. Students can mark lessons as complete. The platform tracks each student's progress as a percentage. Instructors create courses and modules."

This is a complex system. Take your time. Draw the relationships on paper before writing code.

---

# 16. Interview Questions

### Question 1
How do you identify classes from a problem statement?

**Expected Answer:**
> I look for nouns in the problem statement. Nouns that represent entities with their own data and behavior become classes. Nouns that are just single values (like "name" or "price") become attributes of other classes.

### Question 2
How do you decide between inheritance and composition?

**Expected Answer:**
> I use the IS-A / HAS-A test. If X IS-A type of Y (Dog IS-A Animal), I use inheritance. If X HAS-A Y (Car HAS-A Engine), I use composition. In practice, composition is preferred in most cases because it is more flexible.

### Question 3
What is a "God Class" and how do you avoid it?

**Expected Answer:**
> A God Class is a class that takes on too many responsibilities. It knows too much and does too much. I avoid it by applying the Single Responsibility Principle: each class should have one clear purpose. If I can't describe the class in one sentence, I split it.

### Question 4
You're asked to design an e-commerce system. Walk me through your design process.

**Expected Answer:**
> First, I identify the nouns: Product, Customer, Cart, Order, Payment. Then I identify attributes: Product has name and price, Cart has items, Order has total. Then I identify methods: Customer can add_to_cart, Cart can calculate_total, Order can process_payment. Then I identify relationships: Cart HAS-A Product, Order HAS-A Payment, Customer PLACES Order. Finally, I check each class for single responsibility.

### Question 5
What's the difference between Association, Aggregation, and Composition?

**Expected Answer:**
> All three are "HAS-A" relationships with different ownership strength. Association means one object uses another (Student USES Library). Aggregation means one object contains another, but the contained object can exist independently (Team HAS Players). Composition means one object owns another, and the contained object cannot exist without the owner (Order HAS OrderItems).

---

# End of Part 47

You now have a **repeatable, 4-step framework** for designing any OOP system:

```text
Step 1: Nouns        → Classes
Step 2: Properties   → Attributes
Step 3: Actions      → Methods
Step 4: Relationships → Composition / Inheritance / Association
```

You have applied this framework to three complete systems:
- University System
- Restaurant Ordering System
- Hospital Management System

You have learned to avoid the five most common design mistakes:
- Making every noun a class
- Using inheritance when composition is correct
- Creating God Classes
- Forgetting relationships
- Designing methods before attributes

**You are now thinking like a software architect, not just a code typist.**

---

Next, we will learn the five principles that professional developers use to keep their OOP designs clean, maintainable, and scalable.

The next part will be:

