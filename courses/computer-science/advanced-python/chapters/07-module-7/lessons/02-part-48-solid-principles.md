---
lesson_id: ADVANCED-PYTHON-CH07-L02
title: "Part 48: SOLID PRINCIPLES"
chapter_id: ADVANCED-PYTHON-CH07
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 2
original_slug: "part-48-solid-principles"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

You now know how to design classes, use inheritance, and build systems.

But as your program grows from 100 lines to 10,000 lines, a new problem appears:

> **Code Rot.**

Code rot happens when adding a new feature breaks an old feature. It happens when changing one class forces you to change ten other classes. It happens when your code becomes a tangled, fragile web.

To prevent this, professional developers follow five design rules known as the **SOLID principles**.

In simple English:

> SOLID is a set of five rules that keep your Object-Oriented code clean, flexible, and easy to maintain as it grows.

---

# 2. Why SOLID Exists

Imagine you are building a skyscraper.

If you build a 2-story house, you can use cheap materials and ignore structural engineering. It will stand fine.

But if you try to add 50 more floors to that same house without changing the foundation, it will collapse.

SOLID principles are the **structural engineering rules for software**. They ensure that when you add new features (new floors), the existing code (the foundation) doesn't break.

---

# 3. Real-World Analogy: The Restaurant Kitchen

Think of a professional restaurant kitchen.

- The **Chef** only cooks. (Single Responsibility)
- The kitchen is designed so you can add a **Pizza Oven** without tearing down the walls. (Open/Closed)
- A **Sous-Chef** can perfectly replace the **Head Chef** without confusing the waiters. (Liskov Substitution)
- The **Waiter** only needs a small notepad, not the Chef's massive recipe book. (Interface Segregation)
- The **Manager** orders food from a "Supplier Contract", not from one specific farmer. (Dependency Inversion)

Let's break down each letter of S.O.L.I.D.

---

# 4. S — Single Responsibility Principle (SRP)

### The Rule:
> **A class should have only ONE reason to change.**

In simple English: A class should do exactly **one thing** and do it well.

### The Problem (Bad Design):

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def calculate_pay(self):
        # Logic for calculating tax and salary
        return self.salary * 0.9

    def save_to_database(self):
        # Logic for connecting to SQL and saving
        print(f"Saving {self.name} to database...")

    def generate_report(self):
        # Logic for creating a PDF report
        print(f"Generating PDF for {self.name}...")
```

**Why is this bad?**
This class has three reasons to change:
1. If the tax laws change, you must edit `calculate_pay`.
2. If you switch from SQL to MongoDB, you must edit `save_to_database`.
3. If you want a CSV report instead of PDF, you must edit `generate_report`.

If you make a mistake in the PDF logic, you might accidentally break the database saving logic.

### The Solution (Good Design):

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

class PayCalculator:
    def calculate_pay(self, employee):
        return employee.salary * 0.9

class EmployeeRepository:
    def save_to_database(self, employee):
        print(f"Saving {employee.name} to database...")

class ReportGenerator:
    def generate_report(self, employee):
        print(f"Generating PDF for {employee.name}...")
```

**Why is this good?**
Each class has ONE job. If the database changes, you only touch `EmployeeRepository`. The `Employee` class remains completely untouched.

---

# 5. O — Open/Closed Principle (OCP)

### The Rule:
> **Software entities should be OPEN for extension, but CLOSED for modification.**

In simple English: You should be able to add new features without changing existing, working code.

### The Problem (Bad Design):

```python
class Discount:
    def calculate(self, price, customer_type):
        if customer_type == "regular":
            return price
        elif customer_type == "vip":
            return price * 0.80
        elif customer_type == "student":
            return price * 0.90
        # What happens when we add "senior" or "military"?
        # We have to open this working code and add more elifs!
```

**Why is this bad?**
Every time marketing invents a new discount type, you must modify the `calculate` method. You risk breaking the existing "vip" and "student" logic. The code is not *closed* for modification.

### The Solution (Good Design):

Use **Polymorphism** (which you learned in Part 29).

```python
from abc import ABC, abstractmethod

class DiscountStrategy(ABC):
    @abstractmethod
    def calculate(self, price):
        pass

class RegularDiscount(DiscountStrategy):
    def calculate(self, price):
        return price

class VIPDiscount(DiscountStrategy):
    def calculate(self, price):
        return price * 0.80

class StudentDiscount(DiscountStrategy):
    def calculate(self, price):
        return price * 0.90

# Now, the checkout system doesn't care about the types:
class Checkout:
    def process(self, price, discount_strategy: DiscountStrategy):
        final_price = discount_strategy.calculate(price)
        return final_price
```

**Why is this good?**
If marketing invents a "Senior Discount", you simply create a new `SeniorDiscount` class. You **never touch** the `Checkout` class or the existing discount classes. The system is *open* for new discounts, but *closed* for modification.

---

# 6. L — Liskov Substitution Principle (LSP)

### The Rule:
> **Subclasses must be substitutable for their base classes.**

In simple English: If a class inherits from a parent, it must be able to do everything the parent promises to do, without breaking the program or surprising the user.

### Real-World Analogy:
If you ask for a "Bird", and I hand you a Penguin, and you tell it to `fly()`, it crashes. A Penguin is technically a bird, but it breaks the "Bird" contract.

### The Problem (Bad Design):

```python
class Document:
    def __init__(self, content):
        self.content = content

    def write(self, new_text):
        self.content += new_text

class ReadOnlyDocument(Document):
    def write(self, new_text):
        raise Exception("Cannot write to a read-only document!")

# Usage:
def process_document(doc: Document):
    # The function expects ANY Document to be writable
    doc.write(" Added text.")
    print(doc.content)

my_doc = ReadOnlyDocument("Hello")
process_document(my_doc) # CRASH!
```

**Why is this bad?**
The `process_document` function expects a `Document`. It assumes all documents can `write()`. The `ReadOnlyDocument` subclass broke that promise by throwing an error. You cannot safely substitute the child for the parent.

### The Solution (Good Design):

Redesign the hierarchy so the parent only promises what *all* children can do.

```python
class ReadableDocument:
    def __init__(self, content):
        self.content = content

    def read(self):
        return self.content

class WritableDocument(ReadableDocument):
    def write(self, new_text):
        self.content += new_text

# Now, ReadOnlyDocument inherits from ReadableDocument (no write method).
# WritableDocument inherits from ReadableDocument and adds write.
```

**Why is this good?**
Now, if a function asks for a `ReadableDocument`, you can pass *either* a read-only or writable document, and it will never crash. The substitution is safe.

---

# 7. I — Interface Segregation Principle (ISP)

### The Rule:
> **Clients should not be forced to depend on methods they do not use.**

In simple English: It is better to have many small, specific interfaces (contracts) than one giant, bloated one.

### The Problem (Bad Design):

```python
from abc import ABC, abstractmethod

class Worker(ABC):
    @abstractmethod
    def work(self): pass

    @abstractmethod
    def eat(self): pass

class HumanWorker(Worker):
    def work(self): print("Human working")
    def eat(self): print("Human eating")

class RobotWorker(Worker):
    def work(self): print("Robot working")
    def eat(self):
        # Robots don't eat! But we are forced to implement this.
        raise Exception("Robots don't eat!")
```

**Why is this bad?**
The `Worker` interface is too fat. It forces the `RobotWorker` to implement an `eat()` method that makes no sense for a robot.

### The Solution (Good Design):

Split the fat interface into smaller, specific ones.

```python
from abc import ABC, abstractmethod

class Workable(ABC):
    @abstractmethod
    def work(self): pass

class Eatable(ABC):
    @abstractmethod
    def eat(self): pass

class HumanWorker(Workable, Eatable):
    def work(self): print("Human working")
    def eat(self): print("Human eating")

class RobotWorker(Workable):
    # Robot only implements Workable. No forced eat() method!
    def work(self): print("Robot working")
```

**Why is this good?**
The Robot is no longer forced to implement methods it doesn't need. The contracts are small and specific.

---

# 8. D — Dependency Inversion Principle (DIP)

### The Rule:
> **High-level modules should not depend on low-level modules. Both should depend on abstractions.**

In simple English: Your core business logic shouldn't be hardcoded to use specific tools. It should rely on "plugs" (interfaces) so you can swap the tools out easily.

### Real-World Analogy:
You don't hardwire your laptop directly into the power plant (low-level detail). You plug it into a standard wall socket (abstraction). If the power plant changes from coal to solar, your laptop doesn't care, as long as the socket provides 120V.

### The Problem (Bad Design):

```python
class EmailSender:
    def send(self, message):
        print(f"Sending email: {message}")

class NotificationService:
    def __init__(self):
        # High-level service is hardcoded to a low-level EmailSender
        self.sender = EmailSender()

    def notify(self, message):
        self.sender.send(message)
```

**Why is this bad?**
What if tomorrow the boss says, "We need to send SMS instead of Email"? You have to open the `NotificationService` and rewrite its internal code. The high-level policy is tightly coupled to the low-level detail.

### The Solution (Good Design):

Depend on an abstraction (an interface), and inject the specific tool.

```python
from abc import ABC, abstractmethod

# 1. Create the Abstraction (The Socket)
class MessageSender(ABC):
    @abstractmethod
    def send(self, message): pass

# 2. Create Low-Level Tools (The Plugs)
class EmailSender(MessageSender):
    def send(self, message):
        print(f"Sending email: {message}")

class SMSSender(MessageSender):
    def send(self, message):
        print(f"Sending SMS: {message}")

# 3. High-Level Module depends on the Abstraction
class NotificationService:
    def __init__(self, sender: MessageSender): # Dependency Injection!
        self.sender = sender

    def notify(self, message):
        self.sender.send(message)

# Usage:
email_service = NotificationService(EmailSender())
sms_service = NotificationService(SMSSender())
```

**Why is this good?**
The `NotificationService` doesn't know or care if it's sending an email, an SMS, or a WhatsApp message. It just knows it has a `MessageSender`. You can add 50 new sender types without ever touching the `NotificationService` code.

---

# 9. SOLID Summary Table

| Letter | Principle | Simple Rule | Python Tool Used |
|---|---|---|---|
| **S** | Single Responsibility | One class, one job. | Splitting classes |
| **O** | Open/Closed | Add new features without editing old code. | Polymorphism, Inheritance |
| **L** | Liskov Substitution | Subclasses must not break parent promises. | Proper Inheritance design |
| **I** | Interface Segregation | Many small contracts > one giant contract. | Multiple small ABCs |
| **D** | Dependency Inversion | Depend on abstractions, not concrete tools. | Dependency Injection, ABCs |

---

# 10. Common Beginner Mistakes with SOLID

### Mistake 1: Over-engineering (Applying SOLID to everything)
**Problem:** You are writing a 50-line script to rename some files, and you create 8 classes, 3 interfaces, and a factory pattern to do it.
**Correction:** SOLID is for **maintainability in large systems**. If a script is small and will only be run once, keep it simple. Don't use a sledgehammer to crack a nut.

### Mistake 2: Confusing SRP with "One Method per Class"
**Problem:** "Single Responsibility means a class can only have one method!"
**Correction:** No. A class can have many methods, as long as they all serve the **same single purpose**. A `UserRepository` might have `save()`, `delete()`, and `find()`. That's still one responsibility: Managing User Data.

### Mistake 3: Forgetting that Python uses "Duck Typing" for Interfaces
**Problem:** Trying to force strict Java-style interfaces everywhere in Python.
**Correction:** Python often relies on Duck Typing (if it has a `send()` method, it's a sender). You don't *always* need an `ABC` for the Interface Segregation or Dependency Inversion principles, though ABCs make the contract explicit and safe.

---

# 11. Practice

### Level 1 — Beginner

**Exercise 1 (SRP):**
Look at this class. It violates the Single Responsibility Principle. Split it into appropriate classes.
```python
class User:
    def __init__(self, username, email):
        self.username = username
        self.email = email

    def save_to_db(self):
        print("Saving to SQL database...")

    def send_welcome_email(self):
        print("Sending welcome email via SMTP...")

    def format_username(self):
        return self.username.lower().strip()
```

**Exercise 2 (OCP):**
You have a `ShapeAreaCalculator` that uses `if/elif` to calculate the area of Circles and Squares. Rewrite it using the Open/Closed Principle so that adding a `Triangle` doesn't require changing the calculator's code.

---

### Level 2 — Intermediate

**Exercise 3 (LSP):**
You have a `Bird` class with a `fly()` method. You create a `Penguin` subclass, but `Penguin.fly()` throws an error. How do you redesign the class hierarchy to fix this Liskov violation?

**Exercise 4 (ISP):**
You have a `SmartDevice` ABC with methods: `turn_on()`, `connect_to_wifi()`, and `make_phone_call()`. A `SmartLightBulb` inherits from it but crashes on `make_phone_call()`. Fix this using Interface Segregation.

---

### Level 3 — Challenge

**Exercise 5 (DIP):**
Build a `WeatherApp` class that fetches weather data.
Currently, it hardcodes the `OpenWeatherAPI` class inside its `__init__`.
Refactor it using the Dependency Inversion Principle so that you can easily swap `OpenWeatherAPI` for a `MockWeatherAPI` (for testing) or a `WeatherGovAPI` without changing the `WeatherApp` code.

---

# 12. Interview Questions

### Question 1
What does the Single Responsibility Principle mean in practice?
**Expected Answer:**
> It means a class should have only one reason to change. It should encapsulate one specific piece of business logic or functionality. If a class handles both database saving and PDF generation, it violates SRP and should be split.

### Question 2
How do you achieve the Open/Closed Principle in Python?
**Expected Answer:**
> Primarily through polymorphism and inheritance (or strategy patterns). Instead of using long `if/elif` chains to handle different types, you define a base class or interface, and create new subclasses for new behaviors. This allows you to extend the system without modifying existing, tested code.

### Question 3
Can you give an example of a Liskov Substitution Principle violation?
**Expected Answer:**
> A classic example is a `ReadOnlyFile` inheriting from a `File` class. If the parent `File` class has a `write()` method, the `ReadOnlyFile` either has to throw an exception or do nothing when `write()` is called. This breaks the expectation of the parent class, meaning you cannot safely substitute the child for the parent.

### Question 4
Why is Dependency Inversion important for testing?
**Expected Answer:**
> Because it allows you to inject "mock" or "fake" dependencies during testing. If a high-level service depends on an abstract `Database` interface rather than a concrete `PostgreSQLDatabase` class, you can inject an `InMemoryDatabase` during tests, making tests fast and isolated.

---

# End of Part 48

You now understand the **SOLID principles**, the gold standard for professional Object-Oriented design.

You know how to:
- Keep classes focused (SRP)
- Add features safely (OCP)
- Design safe inheritance (LSP)
- Create clean contracts (ISP)
- Decouple your architecture (DIP)

Next, we will take these principles and apply them to make our code look professional, readable, and robust.

