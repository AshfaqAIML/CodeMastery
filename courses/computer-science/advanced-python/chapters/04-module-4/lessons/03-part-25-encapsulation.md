---
lesson_id: ADVANCED-PYTHON-CH04-L03
title: "Part 25: ENCAPSULATION"
chapter_id: ADVANCED-PYTHON-CH04
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 3
original_slug: "part-25-encapsulation"
---

**Prerequisites.** None recorded.

---


## 1. Concept
Encapsulation means:
Bundling data and methods together, and controlling who can access or modify that data.
In simple English:
Encapsulation protects an object’s internal state from outside interference.
Think of an object as a capsule.
Inside the capsule:
data
internal logic
rules
Outside the capsule:
other code
Encapsulation decides:
what outside code can see
what outside code can change
what outside code must not touch

# 2. Why Encapsulation Exists
Without encapsulation, any part of your program can change an object’s data directly.
This can cause serious problems.
Example:
account.balance = -5000
If balance is completely open, anyone can set it to an invalid value.
But in a real banking system:
balance cannot be negative
balance must be changed through deposit/withdraw
withdraw must check if enough money exists
Encapsulation helps enforce these rules.

# 3. Real-World Analogy: ATM
Think of an ATM.
The ATM has internal data:
your balance
cash inside the machine
transaction logs
You cannot open the ATM and change your balance manually.
You must use official actions:
deposit()
withdraw()
check_balance()
These actions protect the internal data.
That is encapsulation.

# 4. Another Analogy: Car Engine
When you drive a car, you use:
accelerator
brake
steering wheel
You do not directly touch:
fuel injection
engine valves
electrical wiring
The car hides complex internal details and gives you safe controls.
Encapsulation is the same idea.

# 5. Public Attributes in Python
By default, attributes in Python are public.
Example:
class Student:

    def __init__(self, name):
        self.name = name

student = Student("Ali")
print(student.name)
Output:
Ali
You can also change it directly:
student.name = "Kamraan"
Python allows this.
There is no built-in strict privacy by default.

# 6. The Problem with Fully Public Data
Let’s build a simple bank account without encapsulation.
class BankAccount:

    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

account = BankAccount("Ali", 1000)
print(account.balance)
Output:
1000
Now someone does this:
account.balance = -5000
print(account.balance)
Output:
-5000
This is dangerous.
A bank account balance should not be allowed to become negative by direct assignment.

# 7. Another Problem
Someone could also do:
account.balance = "one million"
Now the balance is a string.
Your program may crash later when doing math:
account.balance + 100
Error:
TypeError
Encapsulation helps prevent invalid states.

# 8. Naming Conventions in Python
Python uses naming conventions to indicate how attributes should be treated.
There are three main styles:
name
_name
__name
Each has a different meaning.

# 9. Public Attribute
self.name
Meaning:
This attribute is public.
Anyone can read or change it.
Example:
class Student:

    def __init__(self, name):
        self.name = name
This is fine for data that is safe to expose.

# 10. Internal or “Protected” Attribute
self._name
Meaning:
This attribute is meant for internal use.
Please do not access or change it from outside.
Example:
class Student:

    def __init__(self, name):
        self._name = name
Python does not stop you from accessing it:
print(student._name)
But the underscore is a warning:
This is internal. Use with caution.

# 11. Why Use _variable?
It tells other developers:
This is not part of the public interface.
It may change in the future.
Do not rely on it directly.
This is a convention, not a law.

# 12. Private Attribute with Double Underscore
self.__name
This triggers a Python feature called name mangling.
Example:
class Student:

    def __init__(self, name):
        self.__name = name
Now try:
student = Student("Ali")
print(student.__name)
Error:
AttributeError: 'Student' object has no attribute '__name'
Why?
Because Python changed the internal name to make it harder to access accidentally.

# 13. Name Mangling
When you write:
self.__name
Python internally changes it to something like:
self._Student__name
This is called name mangling.
It is not true security.
It is a safety mechanism to prevent accidental access.

# 14. Accessing a Mangled Name
You can technically still access it:
class Student:

    def __init__(self, name):
        self.__name = name

student = Student("Ali")

print(student._Student__name)
Output:
Ali
But you should not do this in normal code.
The double underscore means:
Stay away unless you have a very strong reason.

# 15. Encapsulation Is About Design, Not Just Hiding
Encapsulation is not only about making things private.
It is about designing clean boundaries.
Good encapsulation:
protects internal state
prevents invalid data
makes code easier to maintain
reduces accidental interference

# 16. Getters and Setters
A common way to control access is to use methods.
## Getter
A method that gets a value.
def get_balance(self):
    return self.balance
## Setter
A method that sets a value.
def set_balance(self, amount):
    self.balance = amount

# 17. BankAccount with Getters and Setters
class BankAccount:

    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance

    def get_balance(self):
        return self.__balance

    def set_balance(self, amount):
        if amount < 0:
            raise ValueError("Balance cannot be negative")

        self.__balance = amount
Usage:
account = BankAccount("Ali", 1000)

print(account.get_balance())

account.set_balance(1500)
print(account.get_balance())
Output:
1000
1500

# 18. Why This Is Better
Now you cannot do:
account.set_balance(-5000)
because the setter checks the value.
Error:
ValueError: Balance cannot be negative
The object is protected.

# 19. But Getters and Setters Are Not Very Pythonic
In languages like Java, getters and setters are very common.
In Python, we often prefer a cleaner syntax.
Instead of:
account.get_balance()
account.set_balance(1500)
Python gives us:
account.balance
account.balance = 1500
But with validation.
This is done using:
@property

# 20. The @property Decorator
The @property decorator lets you define a method that behaves like an attribute.
Example:
class BankAccount:

    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance

    @property
    def balance(self):
        return self.__balance
Usage:
account = BankAccount("Ali", 1000)

print(account.balance)
Output:
1000
Notice:
account.balance
No parentheses.
It looks like an attribute.
But internally, it is a method.

# 21. Adding a Setter with @balance.setter
Now let’s control assignment.
class BankAccount:

    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance

    @property
    def balance(self):
        return self.__balance

    @balance.setter
    def balance(self, amount):
        if amount < 0:
            raise ValueError("Balance cannot be negative")

        self.__balance = amount
Usage:
account = BankAccount("Ali", 1000)

account.balance = 2000
print(account.balance)
Output:
2000
Now try invalid data:
account.balance = -5000
Error:
ValueError: Balance cannot be negative

# 22. Explanation of the Property Code
## Private attribute
self.__balance = balance
This stores the actual data.

## Getter
@property
def balance(self):
    return self.__balance
This allows reading:
account.balance

## Setter
@balance.setter
def balance(self, amount):
    if amount < 0:
        raise ValueError("Balance cannot be negative")

    self.__balance = amount
This allows controlled assignment:
account.balance = 1000

# 23. Read-Only Property
Sometimes you want an attribute to be readable but not changeable.
Example:
class BankAccount:

    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance

    @property
    def balance(self):
        return self.__balance
There is no setter.
Now this fails:
account.balance = 5000
Error:
AttributeError: can't set attribute
This makes balance read-only.

# 24. Full BankAccount Example
class BankAccount:

    def __init__(self, owner, balance=0):
        self.owner = owner
        self.__balance = 0
        self.deposit(balance)

    @property
    def balance(self):
        return self.__balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit amount must be positive")

        self.__balance += amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("Withdrawal amount must be positive")

        if amount > self.__balance:
            raise ValueError("Insufficient balance")

        self.__balance -= amount
Usage:
account = BankAccount("Ali", 1000)

print(account.balance)

account.deposit(500)
print(account.balance)

account.withdraw(300)
print(account.balance)
Output:
1000
1500
1200
Now try:
account.withdraw(5000)
Error:
ValueError: Insufficient balance

# 25. Why This Design Is Strong
The balance cannot be changed directly.
It can only change through:
deposit()
withdraw()
These methods enforce rules.
This prevents invalid states like:
negative balance
string balance
random balance changes

# 26. Encapsulation and Methods
Encapsulation is not only about attributes.
It also means hiding complex logic behind simple methods.
Example:
order.calculate_total()
The outside code does not need to know:
how discounts are applied
how taxes are calculated
how shipping is added
It only calls:
calculate_total()
This reduces complexity.

# 27. Public Interface
A class should expose a clean public interface.
Example:
account.deposit(amount)
account.withdraw(amount)
account.balance
These are safe ways to interact with the object.
Internal details should remain hidden.

# 28. Encapsulation Does Not Mean Hide Everything
Do not make everything private just because you can.
If data is safe to expose, it can be public.
Example:
student.name
may be perfectly fine as public.
Use encapsulation when:
data can become invalid
internal state must be protected
changing data requires rules

# 29. Common Beginner Mistake 1
## Mistake
Thinking double underscore makes data truly secure.
Incorrect:
__balance is impossible to access.
Correct:
__balance is harder to access, but not impossible.
Python’s privacy is about design and convention, not strict security.

# 30. Common Beginner Mistake 2
## Mistake
Using getters and setters everywhere unnecessarily.
Less Pythonic:
def get_name(self):
    return self.name

def set_name(self, name):
    self.name = name
If no validation is needed, simple attributes are often fine.
student.name = "Ali"
Use properties when you need control.

# 31. Common Beginner Mistake 3
## Mistake
Accessing private attributes directly from outside.
Incorrect:
account._BankAccount__balance = 1000000
This defeats encapsulation.
Use the public interface:
account.deposit(1000000)

# 32. Common Beginner Mistake 4
## Mistake
Forgetting the setter name must match the property name.
Incorrect:
@property
def balance(self):
    return self.__balance

@bal.setter
def balance(self, amount):
    self.__balance = amount
Correct:
@property
def balance(self):
    return self.__balance

@balance.setter
def balance(self, amount):
    self.__balance = amount
The setter decorator must be:
@balance.setter
not:
@bal.setter

# 33. Common Beginner Mistake 5
## Mistake
Using _variable but still treating it like a fully public API.
If you write:
account._balance = 5000
you are ignoring the convention.
The underscore means:
internal use only

# 34. Real-World Usage
Encapsulation is used everywhere.
## User accounts
user.set_password("new_password")
You do not directly assign:
user.password = "123"
because passwords need hashing and validation.

## File handling
file.write(data)
You do not manually modify internal file buffers.

## Web frameworks
request.get_json()
Internal parsing is hidden.

# 35. Mental Model
Object
 ├── Public Interface
 │    ├── methods
 │    └── safe properties
 │
 └── Internal State
      ├── private attributes
      ├── validation rules
      └── internal logic
Encapsulation protects the internal state.

# 36. Practice
Attempt these before moving forward.

## Level 1 — Beginner
### Exercise 1
Create a class:
Person
Use __init__ to accept:
name
age
Make name public.
Make _age internal using one underscore.
Print both from outside.

### Exercise 2
Create a class:
BankAccount
Use a private attribute:
__balance
Add a method:
def deposit(self, amount):
It should increase the balance.
Test it.

### Exercise 3
Predict what happens:
class Student:

    def __init__(self, name):
        self.__name = name

student = Student("Ali")
print(student.__name)
Explain why.

## Level 2 — Intermediate
### Exercise 4
Create a class:
Product
Use:
__price
Add a property:
price
The property should return __price.
Add a setter that prevents negative price.
Test it.

### Exercise 5
Create a class:
Employee
Use:
__salary
Add a read-only property:
salary
Do not add a setter.
Try setting salary from outside and observe the error.

### Exercise 6
Create a class:
Rectangle
Use:
width
height
Add a property:
area
It should return:
width * height
Do not store area as an attribute.
Calculate it dynamically.

## Level 3 — Challenge
### Exercise 7
Build a stronger BankAccount.
Requirements:
owner is public
__balance is private
balance property is read-only
deposit() validates positive amount
withdraw() validates positive amount
withdraw() checks sufficient balance
initial balance cannot be negative
Test valid and invalid cases.

### Exercise 8
Create a class:
Temperature
Store temperature internally in Celsius.
Add a property:
fahrenheit
It should return Fahrenheit.
Add a setter for fahrenheit that converts back to Celsius.
Formulas:
F = C * 9/5 + 32
C = (F - 32) * 5/9
Test it.

# 37. Interview Questions

## Question 1
What is encapsulation?
Expected answer:
Encapsulation is the practice of bundling data and methods together and controlling access to the internal state of an object.

## Question 2
Why is encapsulation useful?
Expected answer:
It protects object state, prevents invalid data, hides complexity, and makes code easier to maintain.

## Question 3
What does a single underscore before a variable mean?
Expected answer:
It is a convention meaning the attribute is intended for internal use. It is not enforced by Python.

## Question 4
What does a double underscore before a variable do?
Expected answer:
It triggers name mangling, making the attribute harder to access accidentally from outside the class.

## Question 5
Is double underscore true privacy?
Expected answer:
No. It is not true security. It is a protection against accidental access.

## Question 6
What is @property used for?
Expected answer:
It allows a method to be accessed like an attribute. It is commonly used for getters.

## Question 7
What is @balance.setter used for?
Expected answer:
It defines the setter method for the balance property, allowing controlled assignment.

## Question 8
Why is this better?
account.deposit(100)
than:
account.balance += 100
Expected answer:
Because the method can enforce rules, validate input, and protect the internal state.

# End of Part 25
You now understand:
encapsulation
public attributes
_single underscore
__double underscore
name mangling
getters
setters
@property
read-only properties
protected internal state

