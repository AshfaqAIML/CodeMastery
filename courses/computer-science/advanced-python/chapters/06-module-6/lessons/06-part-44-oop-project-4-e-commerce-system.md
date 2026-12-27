---
lesson_id: ADVANCED-PYTHON-CH06-L06
title: "Part 44: OOP PROJECT 4: E-COMMERCE SYSTEM"
chapter_id: ADVANCED-PYTHON-CH06
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 6
original_slug: "part-44-oop-project-4-e-commerce-system"
---

**Prerequisites.** None recorded.

---


## 1. Concept

Welcome to your most advanced Object-Oriented project yet.

In this project, we are building a complete **E-Commerce System**. This system is complex because it requires multiple different types of objects to interact seamlessly, and it will use almost every OOP concept you have learned so far.

We will use:
- **Dataclasses** for simple data containers (Products).
- **Abstraction** and **Polymorphism** for processing payments.
- **Composition** to build Carts and Orders.
- **Encapsulation** to protect stock levels and order histories.
- **Custom Exceptions** for business logic errors.


# 2. Project Requirements

Our system needs to support:

1. **Products:** Items with a price and limited stock.
2. **Shopping Cart:** A temporary holder for products a user wants to buy.
3. **Customers:** Users who own carts and have an order history.
4. **Payments:** Multiple ways to pay (Credit Card, PayPal).
5. **Orders:** A finalized, paid record of a purchase.
6. **The Store:** The central system that connects everything.


# 3. Architecture Design

### The Classes:
1. **`Product`** (Dataclass): Holds name, price, stock.
2. **`PaymentMethod`** (Abstract Base Class): The blueprint for paying.
3. **`CreditCardPayment`** & **`PayPalPayment`**: Concrete payment methods.
4. **`Cart`**: Holds products and quantities.
5. **`Order`**: Represents a completed transaction.
6. **`Customer`**: Holds a cart and a list of past orders.
7. **`ECommerceStore`**: The orchestrator that manages products and checkout.

### The Relationships:
- A `Cart` **HAS-A** list of `Product` items.
- A `Customer` **HAS-A** `Cart` and **HAS-A** list of `Order` objects.
- An `Order` **HAS-A** list of `Product` items and **HAS-A** `PaymentMethod`.
- `CreditCardPayment` **IS-A** `PaymentMethod` (Inheritance).


# 4. Step 1: Custom Exceptions

First, we define errors specific to our store.

```python
Class ECommerceError(Exception):
    “””Base exception for store errors.”””
    Pass

Class OutOfStockError(ECommerceError):
    “””Raised when a product doesn’t have enough stock.”””
    Pass

Class PaymentFailedError(ECommerceError):
    “””Raised when a payment gateway rejects the transaction.”””
    Pass

Class EmptyCartError(ECommerceError):
    “””Raised when trying to checkout with no items.”””
    Pass
```


# 5. Step 2: The `Product` Class (Using Dataclass)

A product is mostly just data. This is a perfect use case for a `@dataclass`.

```python
From dataclasses import dataclass

@dataclass
Class Product:
    Sku: str          # Stock Keeping Unit (unique ID)
    Name: str
    Price: float
    Stock: int

    Def reduce_stock(self, quantity: int):
        “””Encapsulated logic to safely reduce stock.”””
        If quantity > self.stock:
            Raise OutOfStockError(f”Only {self.stock} left of ‘{self.name}’.”)
        Self.stock -= quantity

    Def __str__(self):
        Return f”{self.name} (${self.price:.2f})”
```
*Note: Even though it is a dataclass, we can still add custom methods like `reduce_stock()` to protect the data!*


# 6. Step 3: Payment System (Abstraction & Polymorphism)

We want to accept different payment methods without rewriting the checkout logic every time. We use an **Abstract Base Class**.

```python
From abc import ABC, abstractmethod

Class PaymentMethod(ABC):

    @abstractmethod
    Def pay(self, amount: float) -> bool:
        “””Attempts to process the payment. Returns True if successful.”””
        Pass

Class CreditCardPayment(PaymentMethod):
    Def __init__(self, card_number: str):
        Self.card_number = card_number

    Def pay(self, amount: float) -> bool:
        # In a real app, this would call a Stripe/PayPal API
        Print(f”Processing ${amount:.2f} on Credit Card ending in {self.card_number[-4:]}…”)
        Return True

Class PayPalPayment(PaymentMethod):
    Def __init__(self, email: str):
        Self.email = email

    Def pay(self, amount: float) -> bool:
        Print(f”Processing ${amount:.2f} via PayPal ({self.email})…”)
        Return True
```
*Polymorphism in action: The store doesn’t care if it’s a Credit Card or PayPal. It just calls `.pay(amount)`.*


# 7. Step 4: The `Cart` Class (Composition)

The cart holds products and quantities.

```python
Class Cart:
    Def __init__(self):
        # We use a list of dictionaries to map Product -> Quantity
        Self.items = []

    Def add_product(self, product: Product, quantity: int = 1):
        # Check if product is already in cart
        For item in self.items:
            If item[“product”] == product:
                Item[“quantity”] += quantity
                Return

        # If not, add as new item
        Self.items.append({“product”: product, “quantity”: quantity})

    Def get_total(self) -> float:
        Total = 0.0
        For item in self.items:
            Total += item[“product”].price * item[“quantity”]
        Return total

    Def is_empty(self) -> bool:
        Return len(self.items) == 0

    Def clear(self):
        Self.items = []
```


# 8. Step 5: The `Order` Class

An order is a permanent record of a successful checkout.

```python
Import datetime

Class Order:
    Def __init__(self, order_id: str, customer_name: str, items: list, total: float, payment_method: PaymentMethod):
        Self.order_id = order_id
        Self.customer_name = customer_name
        Self.items = items      # Snapshot of the cart items
        Self.total = total
        Self.payment_method = payment_method
        Self.date = datetime.datetime.now()

    Def __str__(self):
        Return f”Order #{self.order_id} | {self.customer_name} | ${self.total:.2f} | {self.date.strftime(‘%Y-%m-%d’)}”
```


# 9. Step 6: The `Customer` Class

The customer owns a cart and keeps a history of their orders.

```python
Class Customer:
    Def __init__(self, name: str, email: str):
        Self.name = name
        Self.email = email
        Self.cart = Cart()           # Composition: Customer HAS-A Cart
        Self.order_history = []      # Composition: Customer HAS-A Orders

    Def add_to_cart(self, product: Product, quantity: int = 1):
        Self.cart.add_product(product, quantity)
        Print(f”Added {quantity}x {product.name} to {self.name}’s cart.”)

    Def view_cart(self):
        If self.cart.is_empty():
            Print(f”{self.name}’s cart is empty.”)
            Return

        Print(f”\n--- {self.name}’s Cart ---“)
        For item in self.cart.items:
            P = item[“product”]
            Q = item[“quantity”]
            Print(f”{q}x {p.name} @ ${p.price:.2f} = ${p.price * q:.2f}”)
        Print(f”Total: ${self.cart.get_total():.2f}\n”)
```


# 10. Step 7: The `ECommerceStore` (The Orchestrator)

This is the brain of the application. It holds the inventory and processes the complex logic of checking out.

```python
Class ECommerceStore:
    Def __init__(self, name: str):
        Self.name = name
        Self.inventory = {}  # Maps SKU -> Product
        Self.orders = []     # Global record of all orders
        Self._next_order_id = 1000

    Def add_to_inventory(self, product: Product):
        Self.inventory[product.sku] = product

    Def checkout(self, customer: Customer, payment_method: PaymentMethod):
        “””The most complex method: orchestrates the entire purchase.”””

        # 1. Validate Cart
        If customer.cart.is_empty():
            Raise EmptyCartError(“Cannot checkout with an empty cart.”)

        # 2. Validate Stock for ALL items before doing anything
        For item in customer.cart.items:
            Product = item[“product”]
            Quantity = item[“quantity”]
            If quantity > product.stock:
                Raise OutOfStockError(f”Not enough stock for {product.name}.”)

        # 3. Process Payment (Polymorphism)
        Total = customer.cart.get_total()
        Payment_success = payment_method.pay(total)

        If not payment_success:
            Raise PaymentFailedError(“Payment was declined.”)

        # 4. Reduce Stock (Now that payment is confirmed)
        For item in customer.cart.items:
            Product = item[“product”]
            Quantity = item[“quantity”]
            Product.reduce_stock(quantity)

        # 5. Create Order Record
        Order_id = f”ORD-{self._next_order_id}”
        Self._next_order_id += 1

        # We copy the cart items so the order history isn’t affected when the cart is cleared
        Order_snapshot = [item.copy() for item in customer.cart.items]

        New_order = Order(order_id, customer.name, order_snapshot, total, payment_method)

        # 6. Save Order and Clear Cart
        Self.orders.append(new_order)
        Customer.order_history.append(new_order)
        Customer.cart.clear()

        Print(f”Checkout Successful! {new_order}”)
```


# 11. Full Code Assembly & Simulation

Here is the complete system. Copy this into your editor and run it to see OOP in action.

```python
From dataclasses import dataclass
From abc import ABC, abstractmethod
Import datetime

# --- EXCEPTIONS ---
Class ECommerceError(Exception): pass
Class OutOfStockError(ECommerceError): pass
Class PaymentFailedError(ECommerceError): pass
Class EmptyCartError(ECommerceError): pass

# --- PRODUCT ---
@dataclass
Class Product:
    Sku: str
    Name: str
    Price: float
    Stock: int

    Def reduce_stock(self, quantity: int):
        If quantity > self.stock:
            Raise OutOfStockError(f”Only {self.stock} left of ‘{self.name}’.”)
        Self.stock -= quantity

    Def __str__(self):
        Return f”{self.name} (${self.price:.2f})”

# --- PAYMENTS (Abstraction & Polymorphism) ---
Class PaymentMethod(ABC):
    @abstractmethod
    Def pay(self, amount: float) -> bool: pass

Class CreditCardPayment(PaymentMethod):
    Def __init__(self, card_number: str):
        Self.card_number = card_number
    Def pay(self, amount: float) -> bool:
        Print(f”Processing ${amount:.2f} on Credit Card ending in {self.card_number[-4:]}…”)
        Return True

Class PayPalPayment(PaymentMethod):
    Def __init__(self, email: str):
        Self.email = email
    Def pay(self, amount: float) -> bool:
        Print(f”Processing ${amount:.2f} via PayPal ({self.email})…”)
        Return True

# --- CART ---
Class Cart:
    Def __init__(self):
        Self.items = []
    Def add_product(self, product: Product, quantity: int = 1):
        For item in self.items:
            If item[“product”].sku == product.sku:
                Item[“quantity”] += quantity
                Return
        Self.items.append({“product”: product, “quantity”: quantity})
    Def get_total(self) -> float:
        Return sum(item[“product”].price * item[“quantity”] for item in self.items)
    Def is_empty(self) -> bool:
        Return len(self.items) == 0
    Def clear(self):
        Self.items = []

# --- ORDER ---
Class Order:
    Def __init__(self, order_id: str, customer_name: str, items: list, total: float, payment_method: PaymentMethod):
        Self.order_id = order_id
        Self.customer_name = customer_name
        Self.items = items
        Self.total = total
        Self.payment_method = payment_method
        Self.date = datetime.datetime.now()
    Def __str__(self):
        Return f”Order #{self.order_id} | {self.customer_name} | ${self.total:.2f}”

# --- CUSTOMER ---
Class Customer:
    Def __init__(self, name: str):
        Self.name = name
        Self.cart = Cart()
        Self.order_history = []
    Def add_to_cart(self, product: Product, quantity: int = 1):
        Self.cart.add_product(product, quantity)
        Print(f”Added {quantity}x {product.name} to {self.name}’s cart.”)
    Def view_cart(self):
        If self.cart.is_empty():
            Print(f”{self.name}’s cart is empty.”)
            Return
        Print(f”\n--- {self.name}’s Cart ---“)
        For item in self.cart.items:
            P = item[“product”]; q = item[“quantity”]
            Print(f”{q}x {p.name} @ ${p.price:.2f} = ${p.price * q:.2f}”)
        Print(f”Total: ${self.cart.get_total():.2f}\n”)

# --- STORE ---
Class ECommerceStore:
    Def __init__(self, name: str):
        Self.name = name
        Self.inventory = {}
        Self._next_order_id = 1000

    Def add_to_inventory(self, product: Product):
        Self.inventory[product.sku] = product

    Def checkout(self, customer: Customer, payment_method: PaymentMethod):
        If customer.cart.is_empty():
            Raise EmptyCartError(“Cannot checkout with an empty cart.”)

        # Validate stock
        For item in customer.cart.items:
            If item[“quantity”] > item[“product”].stock:
                Raise OutOfStockError(f”Not enough stock for {item[‘product’].name}.”)

        # Process Payment
        Total = customer.cart.get_total()
        If not payment_method.pay(total):
            Raise PaymentFailedError(“Payment declined.”)

        # Reduce stock & Create Order
        Order_snapshot = []
        For item in customer.cart.items:
            Item[“product”].reduce_stock(item[“quantity”])
            Order_snapshot.append(item.copy())

        Order_id = f”ORD-{self._next_order_id}”
        Self._next_order_id += 1

        New_order = Order(order_id, customer.name, order_snapshot, total, payment_method)
        Customer.order_history.append(new_order)
        Customer.cart.clear()

        Print(f”Checkout Successful! {new_order}\n”)

# --- SIMULATION ---
If __name__ == “__main__”:
    # 1. Setup Store and Inventory
    Store = ECommerceStore(“Python Mega Store”)

    Laptop = Product(“SKU-001”, “Gaming Laptop”, 1200.00, 5)
    Mouse = Product(“SKU-002”, “Wireless Mouse”, 25.50, 50)
    Keyboard = Product(“SKU-003”, “Mechanical Keyboard”, 85.00, 0) # Out of stock!

    Store.add_to_inventory(laptop)
    Store.add_to_inventory(mouse)
    Store.add_to_inventory(keyboard)

    # 2. Create Customer and Shop
    Alice = Customer(“Alice”)
    Alice.add_to_cart(laptop, 1)
    Alice.add_to_cart(mouse, 2)

    Alice.view_cart()

    # 3. Checkout with Credit Card
    Cc_payment = CreditCardPayment(“1234567890123456”)
    Store.checkout(alice, cc_payment)

    # 4. Try to buy an out-of-stock item
    Bob = Customer(“Bob”)
    Bob.add_to_cart(keyboard, 1)
    Paypal_payment = PayPalPayment(bob@email.com)

    Try:
        Store.checkout(bob, paypal_payment)
    Except ECommerceError as e:
        Print(f”Bob’s checkout failed: {e}\n”)

    # 5. Verify Stock was reduced
    Print(f”Laptops remaining in store: {laptop.stock}”)
```


# 12. Review: Which OOP Concepts Did We Use?

Let’s look at how this project proves your OOP mastery:

1. **Encapsulation:** The `Product` class hides the logic for reducing stock inside `reduce_stock()`. You can’t just set `product.stock = -10`.
2. **Inheritance:** `CreditCardPayment` and `PayPalPayment` inherit from `PaymentMethod`.
3. **Abstraction:** `PaymentMethod` is an abstract class. It forces all payment types to have a `pay()` method, but doesn’t care *how* they implement it.
4. **Polymorphism:** In `store.checkout()`, the line `payment_method.pay(total)` works perfectly whether the customer uses a Credit Card or PayPal. The store doesn't need `if/else` statements for every payment type.
5. **Composition:** A `Customer` *has a* `Cart`. A `Cart` *has* `Products`. An `Order` *has* a snapshot of items.
6. **Dataclasses:** We used `@dataclass` for `Product` to avoid writing a boring `__init__` and `__repr__` manually.


# 13. Common Beginner Mistakes in E-Commerce Design

### Mistake 1: Reducing stock *before* payment is confirmed.
If you reduce the stock, but the credit card declines, the item is lost from inventory! Always validate and process payment *first*, then reduce stock.

### Mistake 2: Storing Cart references in the Order history.
If the `Order` object just saves a reference to the `Cart` object, what happens when the customer clears their cart for the next shopping session? The historical order becomes empty! You must create a **snapshot** (a copy) of the cart items at the exact moment of checkout.

### Mistake 3: Hardcoding Payment Gateways in the Store.
If you write `if payment_type == “credit_card”:` inside the `checkout` method, you break the Open/Closed Principle. Every time you add ApplePay or Crypto, you have to rewrite the Store. Using the `PaymentMethod` abstract class prevents this.


# 14. Practice and Extensions

## Level 1 — Beginner
### Exercise 1: Add a `remove_from_cart` method
Add a method to the `Cart` class that allows a customer to remove a product or reduce its quantity.

### Exercise 2: Add a `DiscountCode` system
Create a `DiscountCode` class with a `code` string and a `percentage` float. Add a method to the `Cart` to apply a discount to the total.


## Level 2 — Intermediate
### Exercise 3: Digital Products (Inheritance)
Create a `DigitalProduct` class that inherits from `Product`. Digital products (like eBooks) should have unlimited stock and shouldn’t raise `OutOfStockError`. Override the `reduce_stock` method to do nothing.

### Exercise 4: Failed Payments
Modify the `CreditCardPayment` class so that if the card number starts with `”0000”`, the `pay()` method returns `False`. Test how the Store handles this `PaymentFailedError`.


## Level 3 — Challenge
### Exercise 5: Shopping Cart Persistence
Right now, if the program stops, the cart is lost. Use the `json` module to save the Customer’s cart to a file when they add items, and load it back when the program starts.

### Exercise 6: Order Fulfillment States
Add a `status` attribute to the `Order` class (e.g., “Pending”, “Shipped”, “Delivered”). Add methods to the `Store` class to allow an admin to update the status of an order.


# 15. Interview Questions

### Question 1
Why did we use an Abstract Base Class for `PaymentMethod`?
**Expected Answer:**
It enforces a contract. Any new payment gateway added to the system *must* implement the `pay()` method. It also allows us to use polymorphism in the checkout process without needing to know the specific payment class.

### Question 2
How does the system prevent selling items that are out of stock?
**Expected Answer:**
The `checkout` method first loops through the cart and checks the `stock` attribute of every product. If any item lacks sufficient stock, it raises an `OutOfStockError` and aborts the transaction before any payment is processed or stock is reduced.

### Question 3
Why do we copy the cart items into the `Order` object instead of just saving the `Cart` object?
**Expected Answer:**
Because the `Cart` is mutable and will be cleared or reused for future shopping. If the `Order` just held a reference to the `Cart`, the historical order data would disappear when the cart is cleared. We need an immutable snapshot of the items at the time of purchase.

### Question 4
Where is Encapsulation used in the `Product` class?
**Expected Answer:**
The logic for reducing stock is encapsulated in the `reduce_stock()` method. This ensures that stock can only be reduced by valid quantities and prevents external code from setting the stock to invalid numbers (like negative values).


# End of Part 44

You have successfully built a professional-grade E-Commerce System.

You now understand:
```text
How to combine Dataclasses, Abstraction, and Polymorphism
How to manage complex object lifecycles (Cart -> Order)
How to handle state changes safely (Stock reduction)
How to design scalable payment gateways
```

Now that you can build complex systems, you need to know how to ensure they don’t break when you add new features. Professional developers use design principles to keep OOP code clean.

The next part will
PART 45 — COMMON BEGINNER MISTAKES

---

## 1. Concept

You have learned a massive amount of Python, from basic functions to advanced Object-Oriented Programming.

Along the way, there are specific traps that almost every beginner falls into. Some are syntax errors that crash your program. Others are design mistakes that make your code messy and hard to maintain.

In this part, we will review the **16 most common beginner mistakes**.

For every mistake, we will follow this format:
1. **Incorrect Code:** What beginners usually write.
2. **The Problem:** Why it fails or why it is bad design.
3. **Corrected Code:** How to fix it.
4. **Why it Works:** The underlying concept.

---

# SECTION 1: FUNCTION BASICS

### Mistake 1: Forgetting parentheses when calling a function

**Incorrect Code:**
```python
def greet():
    print("Hello")

greet  # Missing parentheses
```

**The Problem:**
Without parentheses, Python does not execute the function. It simply refers to the function object in memory. Nothing prints.

**Corrected Code:**
```python
greet()
```

**Why it Works:**
The parentheses `()` are the "execute" button. They tell Python to jump into the function body and run it.

---

### Mistake 2: Confusing parameters and arguments

**The Problem:**
Beginners often use these words interchangeably, which leads to confusion when reading documentation or error messages.

**Correct Understanding:**
```python
def greet(name):       # 'name' is the PARAMETER (the placeholder)
    print("Hello", name)

greet("Kamraan")       # "Kamraan" is the ARGUMENT (the actual value)
```

**Why it Matters:**
When Python throws an error like `missing 1 required positional argument`, you need to know it means you forgot to pass a value when *calling* the function, not that you defined the *parameter* wrong.

---

### Mistake 3 & 4: Forgetting `return` / Using `print()` instead of `return`

**Incorrect Code:**
```python
def add(a, b):
    print(a + b)

total = add(2, 3)
final = total + 10  # CRASH!
```

**The Problem:**
`print()` only displays text on the screen. It does not send data back to the program. Because there is no `return`, `add()` returns `None`. You cannot add `10` to `None`.

**Corrected Code:**
```python
def add(a, b):
    return a + b

total = add(2, 3)
final = total + 10  # Works perfectly (15)
```

**Why it Works:**
`return` passes the actual value back to the caller so the program can store it in a variable and use it for further calculations.

---

# SECTION 2: SCOPE AND STATE

### Mistake 5: Misunderstanding local/global scope

**Incorrect Code:**
```python
count = 0

def increment():
    count = count + 1  # CRASH!

increment()
```

**The Problem:**
Because you assign a value to `count` inside the function, Python treats it as a *local* variable. But on the right side of the `=`, you try to read it before it has been created locally. This causes an `UnboundLocalError`.

**Corrected Code:**
```python
count = 0

def increment():
    global count
    count = count + 1

increment()
```
*(Or better yet, avoid globals and use `return count + 1`)*.

**Why it Works:**
The `global` keyword explicitly tells Python, "Do not create a new local variable; use the one that already exists outside the function."

---

### Mistake 6: Incorrect use of class variables (The Mutable Trap)

**Incorrect Code:**
```python
class Student:
    marks = []  # Class variable

    def __init__(self, name):
        self.name = name

s1 = Student("Ali")
s2 = Student("Sara")

s1.marks.append(90)
print(s2.marks)  # Prints [90]! Sara got Ali's marks!
```

**The Problem:**
`marks` is a class variable. Lists are mutable. All instances of `Student` share the exact same list in memory.

**Corrected Code:**
```python
class Student:
    def __init__(self, name):
        self.name = name
        self.marks = []  # Instance variable
```

**Why it Works:**
By putting `self.marks = []` inside `__init__`, every time a new `Student` object is created, Python generates a brand new, separate list for that specific object.

---

# SECTION 3: CLASS AND OBJECT BASICS

### Mistake 7: Forgetting `self` in methods

**Incorrect Code:**
```python
class Dog:
    def bark():  # Missing self
        print("Woof!")

my_dog = Dog()
my_dog.bark()  # CRASH!
```

**The Problem:**
When you call `my_dog.bark()`, Python automatically passes the `my_dog` object into the method as the first argument. Because `bark()` has no parameters to receive it, Python throws a `TypeError`.

**Corrected Code:**
```python
class Dog:
    def bark(self):
        print("Woof!")
```

**Why it Works:**
`self` acts as the catcher's mitt. It receives the object that called the method, allowing the method to access that specific object's attributes.

---

### Mistake 8: Confusing class and object

**Incorrect Code:**
```python
class User:
    def __init__(self, name):
        self.name = name

User.name = "Kamraan"  # CRASH or logical error
```

**The Problem:**
`User` is the blueprint (the class). It doesn't have a specific `name` until an actual object is built from it.

**Corrected Code:**
```python
user1 = User("Kamraan")  # Create the object
print(user1.name)
```

**Why it Works:**
Classes define *structure*. Objects hold *actual data*. You must instantiate the class to get an object that can hold state.

---

### Mistake 9: Forgetting `__init__` (Doing setup manually)

**Incorrect Code:**
```python
class Car:
    pass

my_car = Car()
my_car.brand = "Toyota"
my_car.color = "Red"
```

**The Problem:**
This is tedious, prone to typos, and means different `Car` objects might end up with different attributes if you forget to set one.

**Corrected Code:**
```python
class Car:
    def __init__(self, brand, color):
        self.brand = brand
        self.color = color

my_car = Car("Toyota", "Red")
```

**Why it Works:**
`__init__` guarantees that every single `Car` object is born with the exact same structure and required data.

---

# SECTION 4: INHERITANCE AND ADVANCED OOP

### Mistake 10: Misusing `super()`

**Incorrect Code:**
```python
class Manager(Employee):
    def __init__(self, name, department):
        super().__init__(self, name)  # Passing self manually!
        self.department = department
```

**The Problem:**
`super()` already knows which object it is operating on. Passing `self` manually means the parent's `__init__` receives *two* objects, causing a `TypeError`.

**Corrected Code:**
```python
class Manager(Employee):
    def __init__(self, name, department):
        super().__init__(name)  # Just pass the arguments
        self.department = department
```

**Why it Works:**
`super()` automatically binds the current instance. You only need to pass the specific arguments the parent method expects.

---

### Mistake 11: Incorrect Inheritance (Failing the "IS-A" test)

**Incorrect Code:**
```python
class Engine:
    def start(self): pass

class Car(Engine):  # A car IS NOT an engine!
    pass
```

**The Problem:**
Inheritance implies an "IS-A" relationship. A Car is not a type of Engine. This leads to bizarre logic where a Car object inherits engine methods directly.

**Corrected Code:**
```python
class Car:
    def __init__(self):
        self.engine = Engine()  # A car HAS AN engine (Composition)
```

**Why it Works:**
Composition ("HAS-A") correctly models the real world. The car *contains* an engine and delegates the starting behavior to it.

---

### Mistake 12: Overusing Inheritance

**The Problem:**
Beginners often create deep, 5-level inheritance trees (e.g., `Entity` -> `Movable` -> `Vehicle` -> `Car` -> `SportsCar`) just to reuse a few lines of code. This makes the code incredibly hard to trace and debug.

**Correct Approach:**
Keep inheritance shallow (1 or 2 levels). If you just need to share a small utility function, use **Composition** or **Mixins** instead of forcing a parent-child relationship.

---

# SECTION 5: DESIGN AND ARCHITECTURE

### Mistake 13: Creating unnecessary classes

**Incorrect Code:**
```python
class MathHelper:
    @staticmethod
    def add(a, b):
        return a + b

result = MathHelper.add(2, 3)
```

**The Problem:**
Not everything needs to be a class. `MathHelper` has no state (no `__init__`, no `self`). It is just a namespace holding a function.

**Corrected Code:**
```python
def add(a, b):
    return a + b

result = add(2, 3)
```

**Why it Works:**
Python is a multi-paradigm language. Simple, stateless operations should just be standalone functions. Don't force OOP where it doesn't belong.

---

### Mistake 14: Using OOP when simple functions would be better

**Incorrect Code:**
```python
class FileProcessor:
    def __init__(self, filename):
        self.filename = filename

    def read_lines(self):
        with open(self.filename) as f:
            return f.readlines()

processor = FileProcessor("data.txt")
lines = processor.read_lines()
```

**The Problem:**
If an object is created, used exactly once, and immediately thrown away, a class is usually overkill.

**Corrected Code:**
```python
def read_file_lines(filename):
    with open(filename) as f:
        return f.readlines()

lines = read_file_lines("data.txt")
```

**Why it Works:**
Functions are perfect for "Input -> Process -> Output" pipelines. Reserve classes for things that need to maintain *state* over time (like a `BankAccount` or `ShoppingCart`).

---

### Mistake 15: Making everything private

**Incorrect Code:**
```python
class User:
    def __init__(self, name, age):
        self.__name = name
        self.__age = age

    def get_name(self): return self.__name
    def set_name(self, name): self.__name = name
    # ... getters and setters for everything
```

**The Problem:**
This is "Java-style" Python. It adds massive amounts of boilerplate code. If `name` and `age` don't require complex validation, hiding them is pointless.

**Corrected Code:**
```python
class User:
    def __init__(self, name, age):
        self.name = name  # Public
        self.age = age    # Public
```

**Why it Works:**
Python trusts developers. Make attributes public by default. Only use `__private` or `@property` when you actually need to enforce validation or protect sensitive internal state (like a bank balance).

---

### Mistake 16: Writing extremely large classes ("God Classes")

**The Problem:**
Beginners often create one giant class (e.g., `GameManager`) that handles rendering, physics, user input, and score tracking. This violates the **Single Responsibility Principle**. It becomes impossible to test or modify without breaking something else.

**Correct Approach:**
Break the "God Class" into smaller, focused classes using Composition.
```python
class GameManager:
    def __init__(self):
        self.renderer = Renderer()
        self.physics = PhysicsEngine()
        self.score_tracker = ScoreTracker()
```

**Why it Works:**
Each class now has one job. You can update the `PhysicsEngine` without accidentally breaking the `ScoreTracker`.

---

# 2. Summary Checklist

Before you push your code or finish a project, ask yourself:

- [ ] Did I use `return` instead of `print` for calculations?
- [ ] Are my mutable defaults (like lists) inside `__init__` instead of class variables?
- [ ] Did I include `self` in all my instance methods?
- [ ] Am I using Inheritance for "IS-A" and Composition for "HAS-A"?
- [ ] Is my class doing only one main thing?
- [ ] Did I avoid creating a class when a simple function would work?

---

# 3. Interview Questions

### Question 1
What is the difference between `print()` and `return`?
**Expected Answer:**
> `print()` outputs text to the console for the user to see, but returns `None` to the program. `return` passes a value back to the caller so it can be stored in a variable and used in further logic.

### Question 2
Why is it dangerous to use a mutable object like a list as a class variable?
**Expected Answer:**
> Class variables are shared among all instances of the class. If you use a mutable object like a list, all instances will share the exact same list. Modifying it in one instance will unexpectedly change it for all other instances.

### Question 3
When should you use Composition instead of Inheritance?
**Expected Answer:**
> You should use Composition when the relationship is "HAS-A" (e.g., a Car has an Engine) rather than "IS-A" (e.g., a Dog is an Animal). Composition is generally more flexible and prevents deep, rigid inheritance hierarchies.

### Question 4
What is a "God Class" and why is it bad?
**Expected Answer:**
> A God Class is a class that takes on too many responsibilities and knows too much about the system. It is bad because it violates the Single Responsibility Principle, making the code difficult to test, maintain, and scale.

### Question 5
Why is it considered un-Pythonic to write getters and setters for every attribute?
**Expected Answer:**
> Python embraces the philosophy that "we are all consenting adults here." Attributes should be public by default. Getters and setters should only be introduced (often via the `@property` decorator) when validation or complex computation is actually required.

---

# End of Part 45

You now have a professional checklist of mistakes to avoid. Recognizing these traps is what separates a beginner from an intermediate developer.

Next, we will zoom out and look at the big picture of how to choose between the two main paradigms you've learned.

