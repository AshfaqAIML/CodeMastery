---
lesson_id: ADVANCED-PYTHON-CH06-L03
title: "Part 41: OOP PROJECT 1: BANK ACCOUNT SYSTEM"
chapter_id: ADVANCED-PYTHON-CH06
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 3
original_slug: "part-41-oop-project-1-bank-account-system"
---

**Prerequisites.** None recorded.

---


## 1. Concept

Welcome to your first major Object-Oriented Project.

In Part 14, we built a Student Management System using only functions and global lists. It worked, but it was messy, fragile, and hard to scale.

Today, we are going to build a **Bank Account System** using proper Object-Oriented Programming.

We will use:
- **Classes and Objects** to represent real-world things.
- **Encapsulation** to protect sensitive data (like balances).
- **Properties** to control access to data.
- **Custom Exceptions** to handle errors professionally.
- **Composition** to build a Bank that contains Accounts.


# 2. Project Requirements

Our system needs to do the following:

1. **Create Account:** Add a new user with an account number and initial balance.
2. **Deposit:** Add money to an account.
3. **Withdraw:** Remove money from an account.
4. **Check Balance:** View the current balance safely.
5. **Transfer Money:** Move money from one account to another.
6. **Validation:** Prevent negative balances, negative deposits, and overdrafts.


# 3. Architecture Design (Planning Before Coding)

Before writing code, professional developers plan the structure.

### The Objects We Need:
1. **BankAccount:** Represents a single user’s money.
2. **Bank:** Represents the institution that manages all the accounts.

### The Relationships:
- A `Bank` **HAS-A** collection of `BankAccount` objects. (Composition)
- A `BankAccount` **IS-NOT** a `Bank`. It is a smaller part of the system.

### The Errors We Need:
Instead of using generic `ValueError`, we will create a family of custom exceptions so our error handling is precise.

```text
BankError (Base)
 ├── InvalidAmountError
 ├── InsufficientBalanceError
 ├── AccountNotFoundError
 └── AccountAlreadyExistsError
```


# 4. Step 1: Custom Exceptions

Let’s build our exception hierarchy first.

```python
Class BankError(Exception):
    “””Base exception for all bank-related errors.”””
    Pass

Class InvalidAmountError(BankError):
    “””Raised when a deposit or withdrawal amount is not positive.”””
    Pass

Class InsufficientBalanceError(BankError):
    “””Raised when trying to withdraw more money than available.”””

    Def __init__(self, message, attempted_amount, available_balance):
        Super().__init__(message)
        Self.attempted_amount = attempted_amount
        Self.available_balance = available_balance

Class AccountNotFoundError(BankError):
    “””Raised when an account number does not exist.”””
    Pass

Class AccountAlreadyExistsError(BankError):
    “””Raised when trying to create an account with an existing number.”””
    Pass
```

**Why this is good:**
If we want to catch *any* bank error later, we can just catch `BankError`. If we want to catch only missing accounts, we catch `AccountNotFoundError`.


# 5. Step 2: The `BankAccount` Class

This is the core object. It holds the money.

We will use **Encapsulation** to hide the balance so no one can set it to `$1,000,000` by accident.

```python
Class BankAccount:

    Def __init__(self, account_number: str, owner: str, initial_balance: float = 0.0):
        If initial_balance < 0:
            Raise InvalidAmountError(“Initial balance cannot be negative.”)

        Self.account_number = account_number
        Self.owner = owner
        Self.__balance = initial_balance  # Private attribute

    @property
    Def balance(self) -> float:
        “””Allows reading the balance, but prevents setting it directly.”””
        Return self.__balance

    Def deposit(self, amount: float):
        “””Adds money to the account.”””
        If amount <= 0:
            Raise InvalidAmountError(“Deposit amount must be positive.”)

        Self.__balance += amount

    Def withdraw(self, amount: float):
        “””Removes money from the account if sufficient funds exist.”””
        If amount <= 0:
            Raise InvalidAmountError(“Withdrawal amount must be positive.”)

        If amount > self.__balance:
            Raise InsufficientBalanceError(
                “Insufficient funds for withdrawal.”,
                Attempted_amount=amount,
                Available_balance=self.__balance
            )

        Self.__balance -= amount
```

**Key OOP Features Used:**
- `__balance`: The double underscore makes it private.
- `@property`: We can write `account.balance` to read it, but `account.balance = 500` will throw an error.
- Validation inside methods: The account protects its own state.


# 6. Step 3: The `Bank` Class

The Bank will manage all the accounts. It will use a dictionary to store them.

```python
Class Bank:

    Def __init__(self, name: str):
        Self.name = name
        Self.__accounts = {}  # Maps account_number -> BankAccount object

    Def create_account(self, account_number: str, owner: str, initial_balance: float = 0.0):
        “””Creates a new account and adds it to the bank.”””
        If account_number in self.__accounts:
            Raise AccountAlreadyExistsError(f”Account {account_number} already exists.”)

        Account = BankAccount(account_number, owner, initial_balance)
        Self.__accounts[account_number] = account
        Return account

    Def get_account(self, account_number: str) -> BankAccount:
        “””Retrieves an account or raises an error if not found.”””
        If account_number not in self.__accounts:
            Raise AccountNotFoundError(f”Account {account_number} not found.”)

        Return self.__accounts[account_number]

    Def deposit(self, account_number: str, amount: float):
        “””Deposits money into a specific account.”””
        Account = self.get_account(account_number)
        Account.deposit(amount)

    Def withdraw(self, account_number: str, amount: float):
        “””Withdraws money from a specific account.”””
        Account = self.get_account(account_number)
        Account.withdraw(amount)

    Def check_balance(self, account_number: str) -> float:
        “””Returns the balance of a specific account.”””
        Account = self.get_account(account_number)
        Return account.balance

    Def transfer(self, from_acc_num: str, to_acc_num: str, amount: float):
        “””Transfers money between two accounts.”””
        # We use withdraw first to ensure the sender has enough money.
        # If withdraw fails, the deposit below never runs.
        Self.withdraw(from_acc_num, amount)
        Self.deposit(to_acc_num, amount)
```

**Key OOP Features Used:**
- **Composition:** The Bank contains a dictionary of `BankAccount` objects.
- **Delegation:** The Bank doesn’t know how to add money. It tells the `BankAccount` object to do it.


# 7. Step 4: The User Interface (Main Menu)

Now we create a simple command-line menu so users can interact with our system.

```python
Def show_menu():
    Print(“\n=== BANK OF PYTHON ===”)
    Print(“1. Create Account”)
    Print(“2. Deposit”)
    Print(“3. Withdraw”)
    Print(“4. Check Balance”)
    Print(“5. Transfer Money”)
    Print(“6. Exit”)
    Print(“======================”)

Def main():
    Bank = Bank(“Python National Bank”)

    While True:
        Show_menu()
        Choice = input(“Enter your choice (1-6): “)

        Try:
            If choice == ‘1’:
                Acc_num = input(“Enter account number: “)
                Owner = input(“Enter owner name: “)
                Balance = float(input(“Enter initial balance: “))
                Bank.create_account(acc_num, owner, balance)
                Print(f”Success: Account created for {owner}.”)

            Elif choice == ‘2’:
                Acc_num = input(“Enter account number: “)
                Amount = float(input(“Enter deposit amount: “))
                Bank.deposit(acc_num, amount)
                Print(f”Success: Deposited {amount}.”)

            Elif choice == ‘3’:
                Acc_num = input(“Enter account number: “)
                Amount = float(input(“Enter withdrawal amount: “))
                Bank.withdraw(acc_num, amount)
                Print(f”Success: Withdrew {amount}.”)

            Elif choice == ‘4’:
                Acc_num = input(“Enter account number: “)
                Balance = bank.check_balance(acc_num)
                Print(f”Current Balance: {balance}”)

            Elif choice == ‘5’:
                From_acc = input(“Enter sender account number: “)
                To_acc = input(“Enter receiver account number: “)
                Amount = float(input(“Enter transfer amount: “))
                Bank.transfer(from_acc, to_acc, amount)
                Print(f”Success: Transferred {amount} from {from_acc} to {to_acc}.”)

            Elif choice == ‘6’:
                Print(“Thank you for banking with us. Goodbye!”)
                Break

            Else:
                Print(“Invalid choice. Please enter 1-6.”)

        Except BankError as error:
            # Catch all custom bank errors here
            Print(f”Transaction Failed: {error}”)

            # If it’s an insufficient balance error, show extra details
            If isinstance(error, InsufficientBalanceError):
                Print(f”Attempted: {error.attempted_amount}, Available: {error.available_balance}”)

        Except ValueError:
            # Catch invalid number inputs (like typing “abc” instead of a number)
            Print(“Invalid input. Please enter numeric values for amounts.”)

# Run the program
If __name__ == “__main__”:
    Main()
```


# 8. Testing the System

Let’s trace what happens when we run this code.

### Scenario 1: Creating Accounts
```text
Create Account
   Account Number: 101
   Owner: Kamraan
   Balance: 1000

Create Account
   Account Number: 102
   Owner: Ali
   Balance: 500
```

### Scenario 2: Depositing
```text
Deposit 500 into Account 101
-> Bank gets account 101
-> Account 101 validates amount > 0
-> Balance becomes 1500
```

### Scenario 3: Withdrawing Too Much
```text
Withdraw 2000 from Account 101
-> Bank gets account 101
-> Account 101 checks: 2000 > 1500? Yes.
-> Raises InsufficientBalanceError
-> Main menu catches it and prints:
   “Transaction Failed: Insufficient funds for withdrawal.”
   “Attempted: 2000, Available: 1500”
```

### Scenario 4: Transferring Money
```text
Transfer 300 from 101 to 102
-> Bank withdraws 300 from 101 (Balance drops to 1200)
-> Bank deposits 300 into 102 (Balance rises to 800)
```


# 9. Why This Is Better Than Part 14

Remember the function-based Student Management System?

### The Procedural Way (Part 14)
```python
Accounts = []

Def deposit(account_number, amount):
    For account in accounts:
        If account[“number”] == account_number:
            Account[“balance”] += amount
            Return
    Print(“Account not found”)
```
- Data is a dumb dictionary.
- Logic is scattered.
- Anyone can accidentally write `account[“balance”] = -5000`.

### The OOP Way (Part 41)
```python
Bank.deposit(“101”, 500)
```
- Data is protected inside the `BankAccount` object.
- Logic is bundled with the data.
- It is impossible to set a negative balance because `__balance` is private and `deposit()` validates the input.


# 10. Common Beginner Mistakes in This Project

### Mistake 1: Allowing Negative Balances
If you forget to check `amount <= 0` in `deposit()`, a user could deposit `-500` and effectively steal money.

### Mistake 2: Not Catching `ValueError` for Inputs
When you use `float(input(…))`, and the user types `”abc”`, Python raises a `ValueError`. If you don’t catch it, your entire program crashes. We caught it in the main menu to keep the program running.

### Mistake 3: Transferring Money Backwards
If you deposit into the receiver *before* withdrawing from the sender, and the sender doesn’t have enough money, the receiver gets money out of thin air!
Always **withdraw first**, then **deposit**.


# 11. Practice and Extensions

Now that you have the base project, try to extend it.

## Level 1 — Beginner
### Exercise 1: Add a `list_accounts()` method
Add a method to the `Bank` class that prints the account number and owner of every account in the bank. Add a menu option to call it.

### Exercise 2: Add a `delete_account()` method
Add a method to the `Bank` class that removes an account from the dictionary. Raise `AccountNotFoundError` if it doesn’t exist.


## Level 2 — Intermediate
### Exercise 3: Transaction History
Modify the `BankAccount` class.
Add a private list `__transactions`.
Every time `deposit` or `withdraw` is called, add a string to the list like:
`”Deposited 500. New balance: 1500”`
Add a method `print_history()` to display it.

### Exercise 4: Savings Account
Create a new class `SavingsAccount` that inherits from `BankAccount`.
Add an `interest_rate` attribute.
Add a method `apply_interest()` that increases the balance by the interest rate.
Modify the `Bank` class to allow creating Savings Accounts.


## Level 3 — Challenge
### Exercise 5: Overdraft Protection
Create a new exception called `OverdraftLimitExceededError`.
Modify the `BankAccount` class to accept an `overdraft_limit` (e.g., 100).
Allow the user to withdraw up to `balance + overdraft_limit`, but raise the new error if they go beyond that.

### Exercise 6: File Persistence
Right now, when you close the program, all accounts disappear.
Research how to use the `json` module.
Add a `save_to_file()` method to the `Bank` class that writes the accounts to a `.json` file.
Add a `load_from_file()` method to `__init__` so the bank remembers the accounts when you restart the program.


# 12. Interview Questions

### Question 1
Why did we make `__balance` private and use a `@property` instead of just making it public?
**Expected Answer:**
Making it private prevents external code from directly modifying the balance (e.g., setting it to a negative number). The `@property` allows read-only access so users can check their balance without being able to change it.

### Question 2
Why do we call `withdraw()` before `deposit()` in the `transfer()` method?
**Expected Answer:**
To ensure the sender has sufficient funds. If the withdrawal fails and raises an exception, the program jumps to the `except` block, and the deposit line is never executed. This prevents money from being created out of thin air.

### Question 3
What is the benefit of creating a base `BankError` class?
**Expected Answer:**
It allows us to group all custom exceptions together. In the main menu, we can catch `BankError` to handle any banking-specific problem gracefully, while letting unexpected system errors crash so we can debug them.

### Question 4
How does this project demonstrate Composition?
**Expected Answer:**
The `Bank` class contains a dictionary of `BankAccount` objects. The Bank manages the accounts, but the accounts are independent objects that handle their own state and behavior.

### Question 5
Why did we catch `ValueError` separately in the main menu?
**Expected Answer:**
The `float(input())` function raises a built-in `ValueError` if the user types text instead of a number. Catching it separately allows us to print a friendly message about numeric input without crashing the program.


# End of Part 41

You have successfully built a robust, professional-grade Bank Account System using Object-Oriented Programming.

You now understand:
```text
How to design an OOP architecture
How to protect data with encapsulation
How to use properties for read-only access
How to create and use custom exception hierarchies
How to use composition to manage collections of objects
```

Next, we are going to take the exact same project we built in Part 14 (The Function-Based Student Management System) and rebuild it using OOP, so you can see the direct comparison side-by-side.


```

