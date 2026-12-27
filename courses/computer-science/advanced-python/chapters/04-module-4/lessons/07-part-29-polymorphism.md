---
lesson_id: ADVANCED-PYTHON-CH04-L07
title: "Part 29: POLYMORPHISM"
chapter_id: ADVANCED-PYTHON-CH04
course_id: ADVANCED-PYTHON
status: published
published: true
difficulty: "advanced"
estimated_minutes: 30
order: 7
original_slug: "part-29-polymorphism"
---

**Prerequisites.** None recorded.

---


## 1. Concept
Polymorphism means:
The same method, function, or operator can behave differently depending on the object it is used with.
The word comes from Greek:
poly = many
morph = forms
So polymorphism literally means:
many forms
In simple English:
One interface, many behaviors.
You use the same name or same action.
But different objects respond in their own way.

# 2. Why Polymorphism Exists
Imagine you have many different types of objects:
Dog
Cat
Cow
Duck
Each animal makes a different sound.
But you want one simple function:
make_sound(animal)
You do not want to write:
make_dog_sound(dog)
make_cat_sound(cat)
make_cow_sound(cow)
make_duck_sound(duck)
That would become messy.
Polymorphism allows you to write:
animal.speak()
and let each object decide what that means.

# 3. Real-World Analogy: “Speak”
Think about the command:
Speak!
If you say “Speak!” to different animals, you get different results.
Dog   -> Woof
Cat   -> Meow
Cow   -> Moo
Duck  -> Quack
The command is the same:
speak
But the behavior is different for each animal.
That is polymorphism.

# 4. Another Real-World Analogy: “Open”
Think about the word:
Open
Different objects understand it differently.
Open a door       -> unlock and pull
Open a book       -> turn the cover
Open a website    -> load the page
Open a bank account -> fill forms and verify identity
Same action name.
Different behavior.
That is polymorphism.

# 5. Another Real-World Analogy: Remote Control
Imagine one button on a remote:
Power button
If you press it:
TV turns on
AC turns on
Speaker turns on
The button is the same.
Each device responds differently.
That is polymorphism.

# 6. Polymorphism in Python
Python is naturally polymorphic.
You already use polymorphism without knowing it.
Example:
print(len("Hello"))
print(len([1, 2, 3]))
print(len({"name": "Kamraan"}))
Output:
5
3
1
The function is the same:
len()
But it behaves differently depending on the object.
For a string:
counts characters
For a list:
counts items
For a dictionary:
counts keys

# 7. Operator Polymorphism
Operators in Python are also polymorphic.
Example:
print(2 + 3)
print("Hello" + "World")
print([1, 2] + [3, 4])
Output:
5
HelloWorld
[1, 2, 3, 4]
The + operator is the same symbol.
But it behaves differently depending on the objects.
For numbers:
addition
For strings:
joining text
For lists:
combining lists
This is operator polymorphism.

# 8. Method Overriding Is a Form of Polymorphism
You already learned method overriding.
Now you will see how it creates polymorphism.
Example:
class Dog:

    def speak(self):
        print("Woof")

class Cat:

    def speak(self):
        print("Meow")

class Cow:

    def speak(self):
        print("Moo")
Each class has the same method name:
speak
But each class has its own behavior.

# 9. Polymorphic Function
Now we write one function that works with all of them.
def make_sound(animal):
    animal.speak()
This function does not care whether the object is a dog, cat, or cow.
It only cares that the object has a speak() method.

# 10. Full Example
class Dog:

    def speak(self):
        print("Woof")

class Cat:

    def speak(self):
        print("Meow")

class Cow:

    def speak(self):
        print("Moo")

def make_sound(animal):
    animal.speak()

dog = Dog()
cat = Cat()
cow = Cow()

make_sound(dog)
make_sound(cat)
make_sound(cow)
Output:
Woof
Meow
Moo

# 11. Line-by-Line Explanation
## Classes
class Dog:

    def speak(self):
        print("Woof")
This defines a dog that can speak.
Its version of speak prints:
Woof

## Cat Class
class Cat:

    def speak(self):
        print("Meow")
Cat also has speak.
But it prints:
Meow

## Cow Class
class Cow:

    def speak(self):
        print("Moo")
Cow also has speak.
But it prints:
Moo

## Polymorphic Function
def make_sound(animal):
    animal.speak()
This function receives any object.
It calls:
animal.speak()
The actual behavior depends on the object.

## Calls
make_sound(dog)
Python runs:
dog.speak()
Output:
Woof
 make_sound(cat)
Python runs:
cat.speak()
Output:
Meow
 make_sound(cow)
Python runs:
cow.speak()
Output:
Moo

# 12. Why This Is Powerful
The make_sound function does not need to know the exact type of animal.
It does not need:
if animal is Dog:
    print("Woof")
elif animal is Cat:
    print("Meow")
elif animal is Cow:
    print("Moo")
That would be painful.
Instead, it simply calls:
animal.speak()
Each object handles its own behavior.
This makes code flexible and easy to extend.

# 13. Adding a New Object Without Changing the Function
Suppose later you add a new animal:
class Duck:

    def speak(self):
        print("Quack")
You do not need to change make_sound.
duck = Duck()
make_sound(duck)
Output:
Quack
The same function works automatically.
That is the power of polymorphism.

# 14. Polymorphism with Inheritance
Polymorphism becomes even more useful with inheritance.
Example:
class Animal:

    def speak(self):
        print("Some animal sound")

class Dog(Animal):

    def speak(self):
        print("Woof")

class Cat(Animal):

    def speak(self):
        print("Meow")
Now all animals share the same base class.
But each one overrides speak.

# 15. Polymorphic Loop
You can store different objects in one list.
animals = [Dog(), Cat(), Dog()]

for animal in animals:
    animal.speak()
Output:
Woof
Meow
Woof
The loop does not care what type each animal is.
It simply calls:
animal.speak()
Python chooses the correct method at runtime.

# 16. Runtime Behavior
This is very important.
Python decides which method to call based on the actual object, not the variable name.
Example:
animal = Dog()
animal.speak()
Python sees the object is a Dog.
It runs:
Dog.speak
Then:
animal = Cat()
animal.speak()
Python sees the object is a Cat.
It runs:
Cat.speak
Same variable.
Different object.
Different behavior.

# 17. Duck Typing
Now we come to a very Python-specific idea.
Python often does not care what class an object belongs to.
It only cares whether the object has the method or attribute you need.
This is called duck typing.
It comes from the idea:
If it walks like a duck and quacks like a duck,
it must be a duck.
In Python:
If it has a speak() method,
we can call speak() on it.

# 18. Duck Typing Example
class Dog:

    def speak(self):
        print("Woof")

class Robot:

    def speak(self):
        print("Beep beep")

class Person:

    def speak(self):
        print("Hello")

def make_sound(thing):
    thing.speak()

make_sound(Dog())
make_sound(Robot())
make_sound(Person())
Output:
Woof
Beep beep
Hello
Notice something important:
Dog, Robot, and Person do not inherit from the same class.
But make_sound still works with all of them.
Why?
Because all three objects have a speak() method.
That is duck typing.

# 19. Duck Typing Mental Model
Python does not ask:
What class is this object?
Python usually asks:
Does this object have the behavior I need?
If yes, Python can use it.

# 20. Duck Typing vs Traditional OOP
In some languages like Java or C++, polymorphism usually requires classes to be connected by inheritance or interfaces.
Example idea:
Dog must be an Animal
Cat must be an Animal
Python is more flexible.
In Python, objects can be used together if they support the same behavior.
They do not always need to inherit from the same parent.
This is one of Python’s superpowers.

# 21. Polymorphism with Built-in Functions
Built-in functions are often polymorphic.
Example:
print(len("Python"))
print(len([1, 2, 3, 4]))
print(len({"a": 1, "b": 2}))
Output:
6
4
2
The same function:
len()
works differently for different types.

# 22. Polymorphism with Methods Across Objects
Example:
class PDFFile:

    def open(self):
        print("Opening PDF file")

class WordFile:

    def open(self):
        print("Opening Word file")

class ImageFile:

    def open(self):
        print("Opening image file")

def open_file(file):
    file.open()

open_file(PDFFile())
open_file(WordFile())
open_file(ImageFile())
Output:
Opening PDF file
Opening Word file
Opening image file
The function:
open_file
does not need to know the exact file type.
It only needs the object to have an open() method.

# 23. Polymorphism Makes Code Flexible
Without polymorphism:
def open_pdf(file):
    ...

def open_word(file):
    ...

def open_image(file):
    ...
With polymorphism:
def open_file(file):
    file.open()
Now any file type can be opened as long as it has an open() method.

# 24. Polymorphism with Shapes
This is a classic example.
class Circle:

    def area(self):
        return 3.14 * self.radius * self.radius

    def __init__(self, radius):
        self.radius = radius

class Rectangle:

    def area(self):
        return self.width * self.height

    def __init__(self, width, height):
        self.width = width
        self.height = height
Both classes have:
area()
But they calculate area differently.

# 25. Polymorphic Shape Function
def print_area(shape):
    print(shape.area())

circle = Circle(5)
rectangle = Rectangle(4, 6)

print_area(circle)
print_area(rectangle)
Output:
78.5
24
The function does not know whether it received a circle or rectangle.
It simply calls:
shape.area()
Each object knows how to calculate its own area.

# 26. Polymorphism with Lists
You can store different objects together and treat them the same way.
shapes = [Circle(2), Rectangle(3, 4), Circle(10)]

for shape in shapes:
    print(shape.area())
Output:
12.56
12
314.0
The loop uses the same method name:
area()
But each object responds differently.

# 27. Polymorphism and isinstance
Sometimes you may want to check object type.
def describe(animal):
    if isinstance(animal, Dog):
        print("This is a dog")
    elif isinstance(animal, Cat):
        print("This is a cat")
This works.
But often it is better to rely on behavior:
def make_sound(animal):
    animal.speak()
Why?
Because the second version is more flexible.
It works with any object that can speak.

# 28. When to Use Type Checking
Type checking with isinstance is not always bad.
It can be useful for:
validation
debugging
special cases
But if you find yourself writing many if isinstance checks, ask:
Can I use polymorphism instead?

# 29. Polymorphism with Operator +
Let’s look again at operator polymorphism.
print(10 + 20)
Output:
30
 print("Hello " + "World")
Output:
Hello World
 print([1, 2] + [3])
Output:
[1, 2, 3]
Same operator.
Different behavior.
Python internally translates + into special method calls.
For objects, Python often uses:
__add__
We will study this deeply in Part 32, Operator Overloading.
For now, just understand:
operators can behave differently depending on object type

# 30. Polymorphism with Multiplication
print(3 * 4)
Output:
12
 print("Ha" * 3)
Output:
HaHaHa
For numbers, * multiplies.
For strings, * repeats.
Again:
same operator
different behavior

# 31. Polymorphism with print()
The print() function can print many types.
print(10)
print(10.5)
print("Hello")
print([1, 2, 3])
print({"name": "Ali"})
All work.
The behavior changes depending on the object.

# 32. Polymorphism with Methods You Define
You can design your own polymorphic systems.
Example:
class Payment:

    def pay(self):
        print("Processing payment")

class CashPayment(Payment):

    def pay(self):
        print("Paying with cash")

class CardPayment(Payment):

    def pay(self):
        print("Paying with card")

class MobilePayment(Payment):

    def pay(self):
        print("Paying with mobile wallet")
Now one function can handle all payment types.
def process_payment(payment):
    payment.pay()
Usage:
process_payment(CashPayment())
process_payment(CardPayment())
process_payment(MobilePayment())
Output:
Paying with cash
Paying with card
Paying with mobile wallet

# 33. Why This Is Better Than Many if Statements
Bad style:
def process_payment(payment):
    if payment.type == "cash":
        print("Paying with cash")
    elif payment.type == "card":
        print("Paying with card")
    elif payment.type == "mobile":
        print("Paying with mobile wallet")
This becomes hard to maintain.
Every new payment type requires changing this function.
Better style:
def process_payment(payment):
    payment.pay()
Now each payment class handles its own behavior.
Adding a new payment type does not require changing the function.

# 34. Open/Closed Idea
Polymorphism helps your code become:
open for extension
closed for modification
Meaning:
You can add new behavior easily.
You do not need to change existing working code.
This is a big idea in clean software design.
We will discuss it more later in SOLID principles.

# 35. Duck Typing and Safety
Duck typing is flexible, but sometimes objects may not have the method you expect.
Example:
class Stone:
    pass

def make_sound(thing):
    thing.speak()

make_sound(Stone())
Error:
AttributeError: 'Stone' object has no attribute 'speak'
Because Stone does not have speak.

# 36. Handling Missing Methods
You can handle this safely using hasattr.
def make_sound(thing):
    if hasattr(thing, "speak"):
        thing.speak()
    else:
        print("This object cannot speak")
Now:
make_sound(Dog())
make_sound(Stone())
Output:
Woof
This object cannot speak

# 37. Another Way: try/except
Python often prefers:
try it, and handle the problem if it fails
Example:
def make_sound(thing):
    try:
        thing.speak()
    except AttributeError:
        print("This object cannot speak")
This is also common in Python.

# 38. Polymorphism with File-Like Objects
Python’s duck typing is used heavily in real libraries.
For example, many things can behave like files:
real files
network responses
in-memory text buffers
compressed files
If an object supports methods like:
read()
write()
close()
your code can often use it like a file.
You do not always need to know the exact class.

# 39. Mental Model
Polymorphism
     ↓
same name or action
     ↓
different objects respond differently
Examples:
animal.speak()
shape.area()
payment.pay()
file.open()
len(object)
object + object

# 40. Polymorphism Summary Table

# 41. Common Beginner Mistake 1
## Mistake
Thinking polymorphism requires all classes to be related by inheritance.
In Python, this is not always true.
This works:
class Dog:
    def speak(self):
        print("Woof")

class Robot:
    def speak(self):
        print("Beep")

def make_sound(thing):
    thing.speak()
Dog and Robot are not related.
But both can be used because both have speak.

# 42. Common Beginner Mistake 2
## Mistake
Writing too many type checks.
Less flexible:
def make_sound(animal):
    if isinstance(animal, Dog):
        print("Woof")
    elif isinstance(animal, Cat):
        print("Meow")
More flexible:
def make_sound(animal):
    animal.speak()
Let the object decide its behavior.

# 43. Common Beginner Mistake 3
## Mistake
Calling a method the object does not have.
class Stone:
    pass

def make_sound(thing):
    thing.speak()

make_sound(Stone())
Error:
AttributeError
Use validation or exception handling if the object may not support the behavior.

# 44. Common Beginner Mistake 4
## Mistake
Assuming all objects behave the same just because they have the same method name.
Example:
class Dog:
    def speak(self):
        print("Woof")

class BrokenSpeaker:
    def speak(self):
        return 12345
Both have speak.
But one prints, the other returns a number.
Polymorphism gives flexibility, but you still need good design.
Method names should have consistent meaning.

# 45. Common Beginner Mistake 5
## Mistake
Confusing polymorphism with inheritance.
Inheritance is one way to achieve polymorphism.
But polymorphism is the bigger idea.
Inheritance:
    Dog is an Animal

Polymorphism:
    Different objects can respond to the same method call
Duck typing allows polymorphism even without inheritance.

# 46. Real-World Usage
## Payment systems
payment.pay()
Different payment methods handle payment differently.

## File systems
file.save()
file.open()
Different file types handle saving/opening differently.

## Games
enemy.attack()
Different enemies attack differently.

## GUI buttons
button.on_click()
Different buttons perform different actions.

## Data exporters
exporter.export(data)
One exporter writes CSV.
Another writes JSON.
Another writes PDF.
The calling code can stay the same.

# 47. Practice
Attempt these before moving forward.

## Level 1 — Beginner
### Exercise 1
Create two classes:
Dog
Cat
Each should have a method:
def speak(self):
Dog should print:
Woof
Cat should print:
Meow
Create a function:
def make_sound(animal):
It should call:
animal.speak()
Test with both objects.

### Exercise 2
Predict the output:
print(len("Python"))
print(len([10, 20, 30]))
print(len({"a": 1, "b": 2}))
Explain why this is polymorphism.

### Exercise 3
Predict the output:
print(2 + 3)
print("2" + "3")
Explain why the results are different.

## Level 2 — Intermediate
### Exercise 4
Create classes:
Circle
Rectangle
Each should have:
def area(self):
Write a function:
def show_area(shape):
It should print:
shape.area()
Test with both objects.

### Exercise 5
Create classes:
CashPayment
CardPayment
Each should have:
def pay(self):
Write a function:
def checkout(payment):
It should call:
payment.pay()
Test with both objects.

### Exercise 6
Create a class:
Duck
with:
def quack(self):
    print("Quack")
Create another class:
Person
with:
def quack(self):
    print("I am pretending to be a duck")
Write a function:
def make_it_quack(thing):
It should call:
thing.quack()
Test with both objects.
Explain why this is duck typing.

## Level 3 — Challenge
### Exercise 7
Create a system for notifications.
Classes:
EmailNotification
SMSNotification
PushNotification
Each should have:
def send(self):
Each should print a different message.
Then write:
def send_all(notifications):
It should loop through the list and call:
notification.send()
Test with a list containing all three notification objects.

### Exercise 8
Create classes:
PDFReport
ExcelReport
TextReport
Each should have:
def export(self):
Write a function:
def export_report(report):
It should call:
report.export()
Explain how this design lets you add a new report type without changing export_report.

# 48. Interview Questions

## Question 1
What is polymorphism?
Expected answer:
Polymorphism means the same method, function, or operator can behave differently depending on the object it is used with.

## Question 2
Give a simple example of polymorphism in Python.
Expected answer:
len() works with strings, lists, dictionaries, and other objects, but it behaves differently for each type.

## Question 3
What is duck typing?
Expected answer:
Duck typing means Python cares more about whether an object supports the needed behavior than about its exact class. If it has the required method, it can be used.

## Question 4
Why is this function polymorphic?
def make_sound(animal):
    animal.speak()
Expected answer:
Because it can work with any object that has a speak() method. Different objects will produce different behavior.

## Question 5
How does method overriding relate to polymorphism?
Expected answer:
Method overriding allows child classes to provide different implementations of the same method, enabling polymorphic behavior.

## Question 6
Does Python require classes to inherit from the same parent for polymorphism?
Expected answer:
No. Because of duck typing, unrelated classes can be used polymorphically if they support the same methods or behavior.

## Question 7
What is operator polymorphism?
Expected answer:
The same operator behaves differently with different types. For example, + adds numbers, concatenates strings, and combines lists.

## Question 8
Why is polymorphism useful in large programs?
Expected answer:
It makes code flexible and extensible. New object types can be added without changing existing functions that work with those objects.

# End of Part 29
You now understand:
polymorphism
method overriding as polymorphism
polymorphic functions
duck typing
operator polymorphism
built-in polymorphism
why polymorphism makes code flexible

