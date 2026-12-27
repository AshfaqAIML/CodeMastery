---
lesson_id: ADVANCED-PYTHON-CH06-L05
title: "Part 43: OOP PROJECT 3: LIBRARY MANAGEMENT SYSTEM"
chapter_id: ADVANCED-PYTHON-CH06
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 5
original_slug: "part-43-oop-project-3-library-management-system"
---

**Prerequisites.** None recorded.

---


---

## 1. Concept

Welcome to your third major Object-Oriented Project.

In this project, we are building a **Library Management System**. This system is more complex than the Bank and Student systems because it involves **multiple types of objects interacting with each other**.

We will model:
- **Books** that can be borrowed and returned.
- **Members** who hold borrowed books.
- **A Library** that manages the inventory and enforces the rules.
- **A Librarian** who oversees the system.

This project will heavily utilize **Composition** (objects containing other objects) and **Object Interaction** (objects calling methods on other objects).

---

# 2. Project Requirements

Our system needs to support the following features:

1. **Add Books:** Add new books to the library inventory.
2. **Remove Books:** Remove books from the inventory.
3. **Register Members:** Add new members to the system.
4. **Borrow Books:** Allow a member to borrow an available book.
5. **Return Books:** Allow a member to return a borrowed book.
6. **Search Books:** Find books by title or author.
7. **Track Availability:** See which books are currently available.

---

# 3. Architecture Design

Before writing code, let's plan the classes and their relationships.

### The Classes We Need:
1. **Book:** Represents a single book.
2. **Member:** Represents a person who can borrow books.
3. **Librarian:** Represents the staff member managing the library.
4. **Library:** The central system that connects books and members.

### The Relationships:
- A `Library` **HAS-A** collection of `Book` objects.
- A `Library` **HAS-A** collection of `Member` objects.
- A `Library` **HAS-A** `Librarian`.
- A `Member` **HAS-A** list of borrowed `Book` objects.

### The Custom Exceptions:
```text
LibraryError (Base)
 ├── BookNotFoundError
 ├── BookNotAvailableError
 ├── MemberNotFoundError
 └── BookNotBorrowedError
```

---

# 4. Step 1: Custom Exceptions

Let's build our exception hierarchy first.

```python
class LibraryError(Exception):
    """Base exception for all library-related errors."""
    pass

class BookNotFoundError(LibraryError):
    """Raised when a book is not found in the library."""
    pass

class BookNotAvailableError(LibraryError):
    """Raised when trying to borrow a book that is already borrowed."""
    pass

class MemberNotFoundError(LibraryError):
    """Raised when a member is not found in the system."""
    pass

class BookNotBorrowedError(LibraryError):
    """Raised when trying to return a book the member didn't borrow."""
    pass
```

---

# 5. Step 2: The `Book` Class

The `Book` class represents a single physical book in the library.

```python
class Book:

    def __init__(self, isbn: str, title: str, author: str):
        self.isbn = isbn
        self.title = title
        self.author = author
        self.is_available = True  # Books start as available

    def __str__(self):
        status = "Available" if self.is_available else "Borrowed"
        return f"'{self.title}' by {self.author} (ISBN: {self.isbn}) [{status}]"
```

**Key Design Decision:**
The `is_available` flag is stored inside the `Book` object. This means the book knows its own status.

---

# 6. Step 3: The `Member` Class

The `Member` class represents a person who can borrow books.

```python
class Member:

    def __init__(self, member_id: str, name: str):
        self.member_id = member_id
        self.name = name
        self.borrowed_books = []  # List of Book objects

    def borrow(self, book: Book):
        """Adds a book to the member's borrowed list."""
        self.borrowed_books.append(book)

    def return_book(self, book: Book):
        """Removes a book from the member's borrowed list."""
        if book in self.borrowed_books:
            self.borrowed_books.remove(book)

    def __str__(self):
        return f"Member: {self.name} (ID: {self.member_id}) | Books Borrowed: {len(self.borrowed_books)}"
```

**Key Design Decision:**
The `Member` object holds a list of `Book` objects, not just book titles. This is **Composition** in action. The member is directly connected to the actual book objects they have borrowed.

---

# 7. Step 4: The `Librarian` Class

The `Librarian` class represents the staff member managing the library.

```python
class Librarian:

    def __init__(self, staff_id: str, name: str):
        self.staff_id = staff_id
        self.name = name

    def __str__(self):
        return f"Librarian: {self.name} (Staff ID: {self.staff_id})"
```

This is a simple class for now. In a more complex system, the librarian might have special permissions or methods to generate reports.

---

# 8. Step 5: The `Library` Class (The Orchestrator)

This is the most important class. It manages the books, members, and the rules for borrowing and returning.

```python
class Library:

    def __init__(self, name: str, librarian: Librarian):
        self.name = name
        self.librarian = librarian
        self.books = []      # List of Book objects
        self.members = []    # List of Member objects

    # --- Book Management ---
    def add_book(self, book: Book):
        """Adds a new book to the library."""
        self.books.append(book)
        print(f"Added: {book.title}")

    def remove_book(self, isbn: str):
        """Removes a book from the library if it's available."""
        book = self.find_book(isbn)

        if book.is_available:
            self.books.remove(book)
            print(f"Removed: {book.title}")
        else:
            raise LibraryError(f"Cannot remove '{book.title}' because it is currently borrowed.")

    def find_book(self, isbn: str) -> Book:
        """Finds a book by ISBN. Raises error if not found."""
        for book in self.books:
            if book.isbn == isbn:
                return book

        raise BookNotFoundError(f"No book found with ISBN: {isbn}")

    def search_books(self, query: str) -> list:
        """Searches for books by title or author."""
        results = []
        query_lower = query.lower()

        for book in self.books:
            if query_lower in book.title.lower() or query_lower in book.author.lower():
                results.append(book)

        return results

    # --- Member Management ---
    def register_member(self, member: Member):
        """Registers a new member."""
        self.members.append(member)
        print(f"Registered: {member.name}")

    def find_member(self, member_id: str) -> Member:
        """Finds a member by ID. Raises error if not found."""
        for member in self.members:
            if member.member_id == member_id:
                return member

        raise MemberNotFoundError(f"No member found with ID: {member_id}")

    # --- Borrowing Logic ---
    def borrow_book(self, member_id: str, isbn: str):
        """Orchestrates the process of a member borrowing a book."""
        # Step 1: Find the member and the book
        member = self.find_member(member_id)
        book = self.find_book(isbn)

        # Step 2: Check if the book is available
        if not book.is_available:
            raise BookNotAvailableError(f"'{book.title}' is currently unavailable.")

        # Step 3: Update the book status and member's list
        book.is_available = False
        member.borrow(book)
        print(f"Success: {member.name} borrowed '{book.title}'.")

    def return_book(self, member_id: str, isbn: str):
        """Orchestrates the process of a member returning a book."""
        # Step 1: Find the member and the book
        member = self.find_member(member_id)
        book = self.find_book(isbn)

        # Step 2: Check if the member actually borrowed this book
        if book not in member.borrowed_books:
            raise BookNotBorrowedError(f"{member.name} has not borrowed '{book.title}'.")

        # Step 3: Update the book status and member's list
        member.return_book(book)
        book.is_available = True
        print(f"Success: {member.name} returned '{book.title}'.")
```

**Key Design Decision:**
The `Library` class is the **orchestrator**. It doesn't just blindly add or remove books. It checks the rules:
- Is the book available?
- Does the member exist?
- Did the member actually borrow this book?

This ensures the system stays consistent.

---

# 9. Step 6: The User Interface (Main Menu)

Now we create the command-line menu to interact with our system.

```python
def show_menu():
    print("\n=== LIBRARY MANAGEMENT SYSTEM ===")
    print("1. Add Book")
    print("2. Register Member")
    print("3. Borrow Book")
    print("4. Return Book")
    print("5. Search Books")
    print("6. View All Books")
    print("7. View All Members")
    print("8. Exit")
    print("=================================")

def main():
    # Setup the library with a librarian
    librarian = Librarian("L001", "Alice Smith")
    library = Library("City Central Library", librarian)

    while True:
        show_menu()
        choice = input("Enter your choice (1-8): ")

        try:
            if choice == '1':
                isbn = input("Enter ISBN: ")
                title = input("Enter Title: ")
                author = input("Enter Author: ")
                book = Book(isbn, title, author)
                library.add_book(book)

            elif choice == '2':
                member_id = input("Enter Member ID: ")
                name = input("Enter Member Name: ")
                member = Member(member_id, name)
                library.register_member(member)

            elif choice == '3':
                member_id = input("Enter Member ID: ")
                isbn = input("Enter Book ISBN: ")
                library.borrow_book(member_id, isbn)

            elif choice == '4':
                member_id = input("Enter Member ID: ")
                isbn = input("Enter Book ISBN: ")
                library.return_book(member_id, isbn)

            elif choice == '5':
                query = input("Enter search term (title or author): ")
                results = library.search_books(query)

                if results:
                    print("\n--- Search Results ---")
                    for book in results:
                        print(book)
                    print("----------------------")
                else:
                    print("No books found matching your search.")

            elif choice == '6':
                if library.books:
                    print("\n--- Library Inventory ---")
                    for book in library.books:
                        print(book)
                    print("-------------------------")
                else:
                    print("No books in the library.")

            elif choice == '7':
                if library.members:
                    print("\n--- Registered Members ---")
                    for member in library.members:
                        print(member)
                    print("--------------------------")
                else:
                    print("No members registered.")

            elif choice == '8':
                print("Exiting Library System. Goodbye!")
                break

            else:
                print("Invalid choice. Please enter 1-8.")

        except LibraryError as error:
            print(f"Library Error: {error}")
        except Exception as error:
            print(f"Unexpected Error: {error}")

if __name__ == "__main__":
    main()
```

---

# 10. Full Code Assembly

Here is the complete, working program. Copy this into your Python editor and run it.

```python
class LibraryError(Exception):
    pass

class BookNotFoundError(LibraryError):
    pass

class BookNotAvailableError(LibraryError):
    pass

class MemberNotFoundError(LibraryError):
    pass

class BookNotBorrowedError(LibraryError):
    pass


class Book:
    def __init__(self, isbn: str, title: str, author: str):
        self.isbn = isbn
        self.title = title
        self.author = author
        self.is_available = True

    def __str__(self):
        status = "Available" if self.is_available else "Borrowed"
        return f"'{self.title}' by {self.author} [{status}]"


class Member:
    def __init__(self, member_id: str, name: str):
        self.member_id = member_id
        self.name = name
        self.borrowed_books = []

    def borrow(self, book: Book):
        self.borrowed_books.append(book)

    def return_book(self, book: Book):
        if book in self.borrowed_books:
            self.borrowed_books.remove(book)

    def __str__(self):
        return f"Member: {self.name} (ID: {self.member_id}) | Borrowed: {len(self.borrowed_books)}"


class Librarian:
    def __init__(self, staff_id: str, name: str):
        self.staff_id = staff_id
        self.name = name

    def __str__(self):
        return f"Librarian: {self.name} (Staff ID: {self.staff_id})"


class Library:
    def __init__(self, name: str, librarian: Librarian):
        self.name = name
        self.librarian = librarian
        self.books = []
        self.members = []

    def add_book(self, book: Book):
        self.books.append(book)
        print(f"Added: {book.title}")

    def register_member(self, member: Member):
        self.members.append(member)
        print(f"Registered: {member.name}")

    def find_book(self, isbn: str) -> Book:
        for book in self.books:
            if book.isbn == isbn:
                return book
        raise BookNotFoundError(f"No book found with ISBN: {isbn}")

    def find_member(self, member_id: str) -> Member:
        for member in self.members:
            if member.member_id == member_id:
                return member
        raise MemberNotFoundError(f"No member found with ID: {member_id}")

    def search_books(self, query: str) -> list:
        results = []
        query_lower = query.lower()
        for book in self.books:
            if query_lower in book.title.lower() or query_lower in book.author.lower():
                results.append(book)
        return results

    def borrow_book(self, member_id: str, isbn: str):
        member = self.find_member(member_id)
        book = self.find_book(isbn)

        if not book.is_available:
            raise BookNotAvailableError(f"'{book.title}' is currently unavailable.")

        book.is_available = False
        member.borrow(book)
        print(f"Success: {member.name} borrowed '{book.title}'.")

    def return_book(self, member_id: str, isbn: str):
        member = self.find_member(member_id)
        book = self.find_book(isbn)

        if book not in member.borrowed_books:
            raise BookNotBorrowedError(f"{member.name} has not borrowed '{book.title}'.")

        member.return_book(book)
        book.is_available = True
        print(f"Success: {member.name} returned '{book.title}'.")


def show_menu():
    print("\n=== LIBRARY MANAGEMENT SYSTEM ===")
    print("1. Add Book")
    print("2. Register Member")
    print("3. Borrow Book")
    print("4. Return Book")
    print("5. Search Books")
    print("6. View All Books")
    print("7. View All Members")
    print("8. Exit")
    print("=================================")

def main():
    librarian = Librarian("L001", "Alice Smith")
    library = Library("City Central Library", librarian)

    while True:
        show_menu()
        choice = input("Enter your choice (1-8): ")

        try:
            if choice == '1':
                isbn = input("Enter ISBN: ")
                title = input("Enter Title: ")
                author = input("Enter Author: ")
                library.add_book(Book(isbn, title, author))

            elif choice == '2':
                member_id = input("Enter Member ID: ")
                name = input("Enter Member Name: ")
                library.register_member(Member(member_id, name))

            elif choice == '3':
                member_id = input("Enter Member ID: ")
                isbn = input("Enter Book ISBN: ")
                library.borrow_book(member_id, isbn)

            elif choice == '4':
                member_id = input("Enter Member ID: ")
                isbn = input("Enter Book ISBN: ")
                library.return_book(member_id, isbn)

            elif choice == '5':
                query = input("Enter search term: ")
                results = library.search_books(query)
                if results:
                    print("\n--- Search Results ---")
                    for book in results:
                        print(book)
                else:
                    print("No books found.")

            elif choice == '6':
                print("\n--- Library Inventory ---")
                for book in library.books:
                    print(book)
                print("-------------------------")

            elif choice == '7':
                print("\n--- Registered Members ---")
                for member in library.members:
                    print(member)
                print("--------------------------")

            elif choice == '8':
                print("Exiting Library System. Goodbye!")
                break

            else:
                print("Invalid choice.")

        except LibraryError as error:
            print(f"Library Error: {error}")
        except Exception as error:
            print(f"Unexpected Error: {error}")

if __name__ == "__main__":
    main()
```

---

# 11. How the Objects Interact: The Borrow Flow

Let's trace what happens when a member borrows a book. This is the heart of OOP.

```text
User selects "Borrow Book"
     ↓
Library.borrow_book(member_id, isbn) is called
     ↓
Library calls find_member(member_id)
     ↓
Library calls find_book(isbn)
     ↓
Library checks: Is book.is_available == True?
     ↓
If YES:
     ↓
     book.is_available = False
     ↓
     member.borrow(book)  <-- Member adds book to its list
     ↓
     Print success message
```

Notice how the `Library` object coordinates the interaction between the `Member` object and the `Book` object. Neither the member nor the book can complete the transaction on their own. They need the library to enforce the rules.

---

# 12. What OOP Improved in This Project

### 1. Object Interaction
In the procedural version, we would have to manually loop through lists and update dictionaries. In OOP, objects talk to each other. The library tells the member to borrow the book, and the book updates its own status.

### 2. Clear Responsibility
- The `Book` is responsible for knowing if it's available.
- The `Member` is responsible for knowing what books they have.
- The `Library` is responsible for enforcing the rules.

### 3. Scalability
If we wanted to add a `DVD` or `Magazine` class later, we could create them and add them to the library without changing the core borrowing logic. We could use inheritance to create a base `LibraryItem` class.

---

# 13. Common Beginner Mistakes

### Mistake 1: Forgetting to Check Availability
If you don't check `book.is_available` before borrowing, two members could borrow the same book at the same time. Always validate state before changing it.

### Mistake 2: Storing Book Titles Instead of Book Objects
If the member stores `book.title` instead of the `book` object, it becomes very hard to mark the book as available again when it's returned. Always store the actual object reference.

### Mistake 3: Not Handling "Book Not Borrowed" Errors
If a member tries to return a book they never borrowed, your program should catch this and raise a `BookNotBorrowedError`. Otherwise, you might accidentally mark a book as available when it's still borrowed by someone else.

---

# 14. Practice and Extensions

## Level 1 — Beginner
### Exercise 1: Add a `remove_member()` method
Add a method to the `Library` class that removes a member from the system. Ensure the member has no borrowed books before removing them.

### Exercise 2: Add a `list_available_books()` method
Add a method to the `Library` class that prints only the books that are currently available.

---

## Level 2 — Intermediate
### Exercise 3: Maximum Borrow Limit
Modify the `Member` class to have a `max_books` attribute (e.g., 3).
Modify the `Library.borrow_book()` method to check if the member has already reached their limit before allowing them to borrow another book.

### Exercise 4: Due Dates
Add a `due_date` attribute to the `Book` class when it's borrowed.
Modify the `borrow_book()` method to set the due date to 14 days from now (you can use the `datetime` module).
Add a method to check for overdue books.

---

## Level 3 — Challenge
### Exercise 5: Inheritance with `LibraryItem`
Create a base class `LibraryItem` with attributes `isbn`, `title`, and `is_available`.
Create subclasses `Book` and `DVD` that inherit from `LibraryItem`.
Add a `runtime` attribute to `DVD`.
Modify the `Library` class to handle both books and DVDs.

### Exercise 6: Fine Calculation
Add a `calculate_fine()` method to the `Library` class.
If a book is returned after its due date, calculate a fine of $0.50 per day.
Add a method to the `Member` class to track their total fines.

---

# 15. Interview Questions

### Question 1
Why does the `Library` class handle the borrowing logic instead of the `Member` class?
**Expected Answer:**
> The Library is responsible for enforcing the rules and maintaining consistency. It needs to check if the book exists, if it's available, and if the member exists. If the Member handled it, they could borrow books that don't exist or are already borrowed by someone else.

### Question 2
Why do we store `Book` objects in the `Member.borrowed_books` list instead of just book titles?
**Expected Answer:**
> Storing the actual object references allows us to easily update the book's status (e.g., `is_available = True`) when it's returned. It also allows us to access all the book's attributes without having to search the library inventory again.

### Question 3
How does this project demonstrate Composition?
**Expected Answer:**
> The `Library` class contains lists of `Book` and `Member` objects. The `Member` class contains a list of `Book` objects. These objects are composed together to build the larger system.

### Question 4
What is the purpose of the `find_book()` and `find_member()` methods?
**Expected Answer:**
> They encapsulate the search logic. Instead of writing loops every time we need to find a book or member, we call these methods. They also raise specific exceptions if the item is not found, making error handling cleaner.

### Question 5
How would you extend this system to support different types of media (e.g., DVDs, Magazines)?
**Expected Answer:**
> I would create a base class called `LibraryItem` with common attributes like `isbn`, `title`, and `is_available`. Then I would create subclasses like `Book`, `DVD`, and `Magazine` that inherit from `LibraryItem` and add their own specific attributes (e.g., `runtime` for DVD). The `Library` class would manage a list of `LibraryItem` objects.

---

# End of Part 43

You have successfully built a Library Management System using Object-Oriented Programming.

You now understand:
```text
How to model multiple interacting objects
How to use composition to build complex systems
How to enforce business rules through object methods
How to manage object state and relationships
```

Next, we are going to build our largest and most complex project yet. We will model a real-world e-commerce system with products, customers, carts, orders, and payments.

```

