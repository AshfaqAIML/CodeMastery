---
lesson_id: PYTHON-ENGINEERING-CH02-L12
title: "Polymorphism & Duck Typing"
chapter_id: PYTHON-ENGINEERING-CH02
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 12
tags: "python-mastery"
original_slug: "chapter-24-polymorphism-duck-typing"
---

**Summary.** Polymorphism is an important concept in Object-Oriented Programming that allows the same interface or method name to behave differently depending on the object that uses it.
**Prerequisites.** None recorded.

---

# Polymorphism & Duck Typing

## Concept Explanation

Polymorphism is an important concept in Object-Oriented Programming that allows the same interface or method name to behave differently depending on the object that uses it.

### The word polymorphism comes from two Greek words:

### poly → manymorph → forms

### So polymorphism means “many forms.”

In programming, it means a single method or function can work with different types of objects.

Polymorphism makes programs flexible, extensible, and easier to maintain.

## Real-World Analogy

Consider a remote control.

### The same power button can work for different devices:

### TVAir ConditionerSpeakerProjector

### The interface is the same:

### Power Button

But the behavior is different depending on the device.

This is exactly how polymorphism works in programming.

## Polymorphism in Python

Python supports polymorphism in several ways.

### Common forms include:

### Function polymorphismMethod overridingOperator overloadingDuck typing

These techniques allow the same function or method to behave differently depending on the input.

## Function Polymorphism

Python functions can operate on different data types.

### Example:

```py
print("Hello")print(10)print([1,2,3])
```

### The same print() function works with:

### stringsnumberslistsobjects

### Another example:

### len("Python")len([1,2,3,4])

len() works for different types.

This is built-in polymorphism.

## Method Overriding (Runtime Polymorphism)

Polymorphism often appears when child classes override methods from parent classes.

### Example:

```py
class Animal: def sound(self): print("Animal makes a sound")class Dog(Animal): def sound(self): print("Dog barks")class Cat(Animal): def sound(self): print("Cat meows")
```

### Usage:

### animals = [Dog(), Cat()]for animal in animals: animal.sound()

### Output:

### Dog barksCat meows

The same method name behaves differently depending on the object.

## Operator Overloading

Python operators also demonstrate polymorphism.

### Example:

```py
print(5 + 3)print("Hello " + "World")
```

### The + operator behaves differently:

### Numbers → additionStrings → concatenation

This behavior is called operator overloading.

## Duck Typing

Python follows a unique concept called Duck Typing.

### Principle:

### "If it walks like a duck and quacks like a duck, it is a duck."

This means Python does not care about the object's type, only whether the object supports the required method.

### Example:

```py
class Bird: def fly(self): print("Bird flying")class Airplane: def fly(self): print("Airplane flying")
```

### Function:

```py
def start_flying(entity): entity.fly()
```

### Usage:

### start_flying(Bird())start_flying(Airplane())

### Output:

### Bird flyingAirplane flying

Both objects work because they implement the fly() method.

Python only checks behavior, not type.

## Polymorphism Without Inheritance

Unlike some languages, Python allows polymorphism even without inheritance.

### Example:

```py
class Dog: def speak(self): print("Dog barks")class Cat: def speak(self): print("Cat meows")
```

### Function:

```py
def animal_sound(animal): animal.speak()
```

### Usage:

### animal_sound(Dog())animal_sound(Cat())

Both objects respond to the same interface.

## Benefits of Polymorphism

Polymorphism provides several advantages.

### Code Flexibility

Functions can operate on many object types.

### Code Reusability

The same interface works across multiple classes.

### Easier Maintenance

New classes can be added without modifying existing code.

### Cleaner Design

Programs become more modular.

## Polymorphism Diagram

### Example hierarchy:

### Animal / \ Dog Cat

Each class defines its own implementation of sound().

### Usage:

### animal.sound()

Result depends on object type.

## Real-World Example — Payment System

### Entities:

### CreditCardPaymentUPIPaymentPayPalPayment

### Each class implements the same method:

### process_payment()

### Example:

```py
class CreditCardPayment: def process_payment(self): print("Processing credit card payment")class UPIPayment: def process_payment(self): print("Processing UPI payment")
```

### Usage:

payments = [CreditCardPayment(), UPIPayment()]for payment in payments: payment.process_payment()

This demonstrates polymorphism.

## Common Mistakes

### Confusing polymorphism with inheritance

Polymorphism can exist without inheritance.

### Using type checking unnecessarily

### Bad practice:

### if type(obj) == Dog:

### Better approach:

### obj.speak()

This follows duck typing.

### Overcomplicating designs

Polymorphism should simplify code, not make it confusing.

## Interview Traps

### Interviewers often ask:

- What is polymorphism?

- Difference between polymorphism and inheritance

- What is method overriding?

- What is duck typing in Python?

- Give real-world examples of polymorphism.

### Example question:

### What is duck typing in Python?

### Expected answer:

Python determines object suitability based on methods rather than type.

## Practice Questions

- Define polymorphism in OOP.

- Demonstrate method overriding in Python.

- Explain operator overloading with examples.

- Write a program demonstrating duck typing.

- Give a real-world example of polymorphism.

## Mini Project

### Notification System

### Notification types:

### EmailNotificationSMSNotificationPushNotification

### Each class implements:

### send()

### Example:

```py
class EmailNotification: def send(self): print("Email sent")class SMSNotification: def send(self): print("SMS sent")
```

### Usage:

notifications = [EmailNotification(), SMSNotification()]for n in notifications: n.send()

This system works using polymorphism.

## Key Takeaways

Polymorphism allows the same method or interface to behave differently depending on the object.

### Key ideas:

### One interfaceMultiple implementationsFlexible object behavior

### Python supports polymorphism through:

### Method overridingOperator overloadingDuck typingBuilt-in polymorphic functions

Polymorphism is essential for designing flexible, scalable, and reusable software systems.

## Summary

Polymorphism is an Object-Oriented Programming concept that allows a single interface, method, or function to work in multiple ways depending on the object or data type. The word polymorphism means “many forms,” indicating that the same operation can behave differently for different objects.

In programming, polymorphism enables developers to write flexible code where different classes can implement the same method name but perform different actions. For example, different animal classes such as Dog and Cat may each implement a method called sound(), but each produces a different output.

Python supports polymorphism in several ways. One common form is method overriding, where a child class provides its own implementation of a method defined in the parent class. Another form is operator overloading, where operators such as + behave differently depending on the data type they operate on, such as numbers or strings.

Python also uses a concept called duck typing, which means that the type of an object is less important than the methods it provides. If an object has the required method or behavior, Python allows it to be used regardless of its actual class. This principle follows the idea: “If it behaves like a duck, it can be treated as a duck.”

Polymorphism improves software design by allowing the same interface to work with different objects, making programs more flexible, reusable, and easier to extend. It also reduces the need for complex conditional logic based on object types.

Because of these advantages, polymorphism is widely used in frameworks, APIs, plugin systems, and large software applications, where different components must work together using a common interface.

