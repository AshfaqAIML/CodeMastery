---
lesson_id: ADVANCED-PYTHON-CH05-L04
title: "Part 34: ASSOCIATION, AGGREGATION AND COMPOSITION"
chapter_id: ADVANCED-PYTHON-CH05
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 4
original_slug: "part-34-association-aggregation-and-composition"
---

**Prerequisites.** None recorded.

---


## 1. Concept

In the last part, you learned **composition**:

```text
HAS-A relationship
One object contains another object
```

But in real software design, “HAS-A” can have different strengths.

There are three common object relationships:

```text
Association
Aggregation
Composition
```

In simple English:

```text
Association  -> objects know each other
Aggregation  -> one object contains another, but the contained object can exist independently
Composition  -> one object contains another, and the contained object strongly belongs to it
```


# 2. Why These Relationships Matter

When designing classes, you need to decide:

```text
Does this object own the other object?
Can the other object exist without this object?
Who creates the other object?
Who is responsible for its lifecycle?
```

These questions help you design clean systems.

For example:

```text
A teacher works with students.
A team has players.
An order has order items.
```

These are all relationships, but they are not the same kind of relationship.


# 3. Real-World Analogy

Think about people and objects in daily life.

## Association

```text
A teacher teaches students.
```

The teacher and students know each other.

But:

```text
The teacher can exist without a specific student.
The student can exist without the teacher.
```

This is a loose relationship.


## Aggregation

```text
A team has players.
```

The team contains players.

But if the team is deleted:

```text
The players still exist.
```

Players are not destroyed just because the team is removed.


## Composition

```text
A house has rooms.
```

Rooms are part of the house.

If the house is destroyed:

```text
The rooms are conceptually destroyed too.
```

A room inside a house does not usually exist independently.


# 4. The Big Difference: Lifecycle

The main difference between these relationships is **lifecycle**.

Lifecycle means:

```text
When is the object created?
When is it destroyed?
Does it depend on another object?
```


# 5. Quick Comparison Table

| Relationship | Meaning | Lifecycle | Example |
| Association | Objects are connected | Independent | Teacher and Student |
| Aggregation | Container HAS parts, but parts can live independently | Mostly independent | Team and Player |
| Composition | Container owns parts strongly | Dependent | Order and OrderItem |


# 6. Visual Symbols

In diagrams, you may see:

```text
Association:
Teacher ---- Student

Aggregation:
Team ◇----- Player

Composition:
House ◆----- Room
```

Do not worry about memorizing the diagram symbols.

The idea is more important than the symbol.


# 7. Association

**Association** means objects are connected, but neither strongly owns the other.

Example:

```text
Teacher teaches Student.
Student learns from Teacher.
```

Both can exist separately.


# 8. Python Example: Association

```python
Class Student:

    Def __init__(self, name):
        Self.name = name

Class Teacher:

    Def __init__(self, name):
        Self.name = name
        Self.students = []

    Def add_student(self, student):
        Self.students.append(student)

    Def show_students(self):
        For student in self.students:
            Print(student.name)
```

Usage:

```python
Student1 = Student(“Ali”)
Student2 = Student(“Sara”)

Teacher = Teacher(“Kamraan”)

Teacher.add_student(student1)
Teacher.add_student(student2)

Teacher.show_students()
```

Output:

```text
Ali
Sara
```


# 9. Explanation

Here:

```text
Teacher knows Students.
Students are connected to Teacher.
```

But the students were created outside the teacher.

```python
Student1 = Student(“Ali”)
Student2 = Student(“Sara”)
```

If we delete the teacher:

```python
Del teacher
```

The student objects can still exist because they were created independently.

This is association.


# 10. Association Diagram

```text
Teacher
   │
   │ knows / teaches
   ↓
Student
```

Both objects are independent.


# 11. Aggregation

**Aggregation** is a stronger relationship than association.

It is still a HAS-A relationship, but the contained objects can exist independently.

Example:

```text
Team has Players.
```

A team contains players.

But players can exist without the team.


# 12. Python Example: Aggregation

```python
Class Player:

    Def __init__(self, name):
        Self.name = name

Class Team:

    Def __init__(self, team_name):
        Self.team_name = team_name
        Self.players = []

    Def add_player(self, player):
        Self.players.append(player)

    Def show_players(self):
        Print(f”Team: {self.team_name}”)

        For player in self.players:
            Print(player.name)
```

Usage:

```python
Player1 = Player(“Ali”)
Player2 = Player(“Sara”)

Team = Team(“Python Warriors”)

Team.add_player(player1)
Team.add_player(player2)

Team.show_players()
```

Output:

```text
Team: Python Warriors
Ali
Sara
```


# 13. Explanation

The team contains players:

```python
Self.players.append(player)
```

But the players were created outside:

```python
Player1 = Player(“Ali”)
Player2 = Player(“Sara”)
```

The team does not own the players completely.

If the team is deleted:

```python
Del team
```

The players can still exist if other variables refer to them.

This is aggregation.


# 14. Aggregation Diagram

```text
Team
 ◇
 │
 │ contains
 ↓
Player
```

Meaning:

```text
Team has players.
Players can exist without the team.
```


# 15. Composition

**Composition** is the strongest HAS-A relationship.

The contained object is strongly owned by the container.

The part usually:

```text
Is created by the container
Belongs to the container
Does not make sense without the container
```

Example:

```text
Order has OrderItems.
```

An order item usually only makes sense as part of an order.


# 16. Python Example: Composition

```python
Class OrderItem:

    Def __init__(self, product_name, price, quantity):
        Self.product_name = product_name
        Self.price = price
        Self.quantity = quantity

    Def total(self):
        Return self.price * self.quantity

Class Order:

    Def __init__(self, order_id):
        Self.order_id = order_id
        Self.items = []

    Def add_item(self, product_name, price, quantity):
        Item = OrderItem(product_name, price, quantity)
        Self.items.append(item)

    Def calculate_total(self):
        Total = 0

        For item in self.items:
            Total = total + item.total()

        Return total
```

Usage:

```python
Order = Order(101)

Order.add_item(“Laptop”, 1000, 1)
Order.add_item(“Mouse”, 20, 2)

Print(order.calculate_total())
```

Output:

```text
1040
```


# 17. Explanation

Look carefully at this line:

```python
Item = OrderItem(product_name, price, quantity)
Self.items.append(item)
```

The `Order` creates the `OrderItem`.

The item is created inside the order.

The order owns the item.

If the order is deleted, the order items usually lose their purpose.

This is composition.


# 18. Composition Diagram

```text
Order
 ◆
 │
 │ owns / contains
 ↓
OrderItem
```

Meaning:

```text
Order has items.
Items strongly belong to the order.
```


# 19. Another Composition Example: House and Rooms

```python
Class Room:

    Def __init__(self, name):
        Self.name = name

Class House:

    Def __init__(self):
        Self.rooms = [
            Room(“Kitchen”),
            Room(“Bedroom”),
            Room(“Bathroom”)
        ]

    Def show_rooms(self):
        For room in self.rooms:
            Print(room.name)
```

Usage:

```python
House = House()
House.show_rooms()
```

Output:

```text
Kitchen
Bedroom
Bathroom
```

Here, the house creates the rooms.

The rooms are part of the house.

This is composition.


# 20. Association vs Aggregation vs Composition

Let’s compare them using simple examples.


## Association

```text
Teacher and Student
```

```python
Teacher.add_student(student)
```

Student is created outside.

Student can exist without teacher.


## Aggregation

```text
Team and Player
```

```python
Team.add_player(player)
```

Player is created outside.

Player can exist without team.

But team contains players.


## Composition

```text
Order and OrderItem
```

```python
Item = OrderItem(…)
Self.items.append(item)
```

Item is created inside the order.

Item belongs strongly to the order.


# 21. Lifecycle Comparison

## Association

```text
Student created independently.
Teacher references student.
Teacher deleted -> student still exists.
```


## Aggregation

```text
Player created independently.
Team contains player.
Team deleted -> player still exists.
```


## Composition

```text
Order creates items.
Order owns items.
Order deleted -> items conceptually disappear with it.
```


# 22. Important Python Note

Python does not strictly destroy objects just because their container is deleted.

Python uses references and garbage collection.

If another variable still refers to an object, the object continues to exist.

Example:

```python
Player = Player(“Ali”)
Team = Team(“Python Warriors”)

Team.add_player(player)

Del team
```

The player still exists because the variable `player` still refers to it.

So in Python, these relationships are mostly about **design intention**, not absolute memory rules.


# 23. How to Decide Which Relationship to Use

Ask these questions:

## Question 1: Can the part exist without the whole?

If yes:

```text
Use association or aggregation.
```

If no:

```text
Use composition.
```


## Question 2: Who creates the part?

If the outside code creates it:

```text
Use association or aggregation.
```

If the container creates it:

```text
Use composition.
```


## Question 3: Who owns the part?

If no strong ownership:

```text
Use association.
```

If shared ownership:

```text
Use aggregation.
```

If full ownership:

```text
Use composition.
```


# 24. Practical Design Example: Library

Let’s design a simple library.

We have:

```text
Library
Book
Member
```

What relationships should we use?


## Library and Books

A library contains books.

But books can exist without a library.

So this is usually aggregation.

```python
Class Book:

    Def __init__(self, title):
        Self.title = title

Class Library:

    Def __init__(self):
        Self.books = []

    Def add_book(self, book):
        Self.books.append(book)
```

Books are created outside and added.


## Library and Members

A library has members.

Members can exist without the library.

So this is association or aggregation.

```python
Class Member:

    Def __init__(self, name):
        Self.name = name

Class Library:

    Def __init__(self):
        Self.members = []

    Def register_member(self, member):
        Self.members.append(member)
```


## Member and Borrowed Books

A member may borrow books.

This is association.

The member does not own the books permanently.

```python
Class Member:

    Def __init__(self, name):
        Self.name = name
        Self.borrowed_books = []

    Def borrow(self, book):
        Self.borrowed_books.append(book)
```


# 25. Full Mini Example

```python
Class Book:

    Def __init__(self, title):
        Self.title = title

Class Member:

    Def __init__(self, name):
        Self.name = name
        Self.borrowed_books = []

    Def borrow(self, book):
        Self.borrowed_books.append(book)

Class Library:

    Def __init__(self, name):
        Self.name = name
        Self.books = []
        Self.members = []

    Def add_book(self, book):
        Self.books.append(book)

    Def register_member(self, member):
        Self.members.append(member)

    Def lend_book(self, book_title, member):
        For book in self.books:
            If book.title == book_title:
                Self.books.remove(book)
                Member.borrow(book)
                Return True

        Return False
```

Usage:

```python
Book1 = Book(“Python Basics”)
Book2 = Book(“OOP in Python”)

Member = Member(“Kamraan”)

Library = Library(“City Library”)

Library.add_book(book1)
Library.add_book(book2)
Library.register_member(member)

Library.lend_book(“Python Basics”, member)

Print(member.borrowed_books[0].title)
```

Output:

```text
Python Basics
```

Relationships:

```text
Library and Book       -> aggregation
Library and Member     -> association/aggregation
Member and borrowed Book -> association
```


# 26. Composition Example in the Same System

What if we create a `LoanRecord` every time a book is borrowed?

A loan record only makes sense as part of the borrowing system.

```python
Class LoanRecord:

    Def __init__(self, book_title, member_name):
        Self.book_title = book_title
        Self.member_name = member_name

Class LoanManager:

    Def __init__(self):
        Self.loans = []

    Def create_loan(self, book_title, member_name):
        Loan = LoanRecord(book_title, member_name)
        Self.loans.append(loan)
```

Here:

```text
LoanManager creates LoanRecord.
LoanRecord strongly belongs to LoanManager.
```

This is composition.


# 27. Common Beginner Mistake 1

## Mistake

Using inheritance for HAS-A relationships.

Incorrect:

```python
Class Engine:
    Pass

Class Car(Engine):
    Pass
```

A car is not an engine.

Correct:

```python
Class Car:

    Def __init__(self):
        Self.engine = Engine()
```

A car has an engine.


# 28. Common Beginner Mistake 2

## Mistake

Making every relationship composition.

Not every contained object should be strongly owned.

Example:

```python
Class Team:
    Def __init__(self):
        Self.players = [Player(“Ali”)]
```

If players should exist outside the team, create them externally and add them.

```python
Player = Player(“Ali”)
Team.add_player(player)
```

This is aggregation.


# 29. Common Beginner Mistake 3

## Mistake

Overthinking the exact UML category.

Do not spend too much time arguing:

```text
Is this aggregation or composition?
```

Focus on the practical questions:

```text
Who creates the object?
Who owns it?
Can it exist independently?
```

That is more important than the formal label.


# 30. Common Beginner Mistake 4

## Mistake

Confusing object references with object ownership.

If you store an object in a list:

```python
Self.items.append(item)
```

That does not automatically mean full ownership.

Ownership depends on design:

```text
Did this object create the item?
Should the item exist without it?
```


# 31. Common Beginner Mistake 5

## Mistake

Creating tight dependencies unnecessarily.

Bad:

```python
Class Car:

    Def __init__(self):
        Self.engine = SpecificV8Engine()
```

Better if you want flexibility:

```python
Class Car:

    Def __init__(self, engine):
        Self.engine = engine
```

Now different engines can be passed.

This makes your design more flexible.


# 32. Real-World Usage

## E-commerce

```text
Order has OrderItems -> composition
Customer has addresses -> aggregation or composition depending on design
Product has reviews -> aggregation or composition depending on business rules
```


## School system

```text
Teacher and Student -> association
Course and Student -> association
Exam and Questions -> composition
```


## Games

```text
Player and Weapon -> aggregation or association
Character and HealthBar -> composition
Level and Enemies -> aggregation or composition
```


# 33. Mental Model

```text
Association
    ↓
Objects know each other

Aggregation
    ↓
One object contains another
But the part can exist independently

Composition
    ↓
One object strongly owns another
The part usually depends on the whole
```


# 34. Practice

Attempt these before moving forward.


## Level 1 — Beginner

### Exercise 1

Create two classes:

```python
Doctor
Patient
```

A doctor should be able to have a list of patients.

Patients should be created outside the doctor.

Which relationship is this?


### Exercise 2

Create two classes:

```python
Playlist
Song
```

A playlist should contain songs.

Songs should be created outside and added to the playlist.

Which relationship is this?


### Exercise 3

Create two classes:

```python
Invoice
InvoiceLine
```

An invoice should create its own invoice lines.

Invoice lines should not make sense without the invoice.

Which relationship is this?


## Level 2 — Intermediate

### Exercise 4

Create:

```python
Team
Player
```

Requirements:

```text
Players are created outside the team.
Team can add players.
Team can show players.
```

Explain why this is aggregation.


### Exercise 5

Create:

```python
House
Room
```

Requirements:

```text
House creates its rooms inside __init__.
House can show rooms.
```

Explain why this is composition.


### Exercise 6

Create:

```python
Library
Book
Member
```

Requirements:

```text
Library can add books.
Library can register members.
Member can borrow a book.
```

Think carefully:

```text
Which relationship is Library and Book?
Which relationship is Library and Member?
Which relationship is Member and borrowed Book?
```


## Level 3 — Challenge

### Exercise 7

Design a small system:

```text
Restaurant
Menu
MenuItem
Customer
Order
OrderItem
```

Decide:

```text
Restaurant HAS-A Menu?
Menu HAS-A MenuItems?
Order HAS-A OrderItems?
Customer associated with Order?
```

Then write Python classes for:

```text
Restaurant
Menu
MenuItem
Order
OrderItem
```

Use composition where appropriate.


### Exercise 8

Explain in your own words:

```text
Why is Order and OrderItem usually composition?
Why is Team and Player usually aggregation?
Why is Teacher and Student usually association?
```


# 35. Interview Questions


## Question 1

What is association?

Expected answer:

Association is a relationship between objects where they know about each other but can exist independently.


## Question 2

What is aggregation?

Expected answer:

Aggregation is a HAS-A relationship where one object contains another, but the contained object can exist independently.


## Question 3

What is composition?

Expected answer:

Composition is a strong HAS-A relationship where the container owns the contained object, and the contained object usually depends on the container.


## Question 4

What is the main difference between aggregation and composition?

Expected answer:

Lifecycle and ownership. In aggregation, the part can exist independently. In composition, the part strongly belongs to the whole and often cannot exist without it.


## Question 5

Give an example of composition.

Expected answer:

An Order has OrderItems. Order items usually only make sense as part of an order.


## Question 6

Give an example of aggregation.

Expected answer:

A Team has Players. Players can exist without the team.


## Question 7

Give an example of association.

Expected answer:

A Teacher teaches Students. Both can exist independently.


## Question 8

Does Python enforce aggregation or composition?

Expected answer:

No. Python does not enforce these relationships strictly. They are design ideas. Python uses object references and garbage collection.


# End of Part 34

You now understand:

```text
Association
Aggregation
Composition
Object lifecycle
Ownership
HAS-A relationship strengths
How to choose the right relationship
```

```

