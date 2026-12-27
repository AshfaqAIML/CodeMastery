---
lesson_id: JAVA-CH01-L04
title: "Object-Oriented Programming in Java"
chapter_id: JAVA-CH01
course_id: JAVA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 4
tags: "java,oop,inheritance,polymorphism,interfaces"
original_slug: "oop-in-java"
---

**Summary.** Classes, inheritance, polymorphism, interfaces.
**Prerequisites.** None recorded.

---

# OOP in Java

Java is fundamentally object-oriented — almost everything is a class or an object.

## Classes and Objects

```java
public class Dog {
    private String name;

    public Dog(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public void bark() {
        System.out.println(name + " says woof!");
    }
}

Dog d = new Dog("Rex");
d.bark();
```

## The Four Pillars

### Encapsulation
Bundle data and methods; hide internal state with `private` and expose via getters/setters.

### Inheritance
```java
public class Puppy extends Dog {
    public Puppy(String name) { super(name); }
    @Override public void bark() { System.out.println("yip!"); }
}
```

### Polymorphism
A `Dog` reference can point to a `Puppy` and call overridden methods at runtime.

### Abstraction
Use `abstract class` or `interface` to define behaviour without implementation.

## Interfaces

```java
public interface Comparable<T> {
    int compareTo(T other);
}

public class Person implements Comparable<Person> {
    public int compareTo(Person other) { /* ... */ return 0; }
}
```

Java 8+ allows default and static methods on interfaces; Java 9+ allows private methods.

## Records (Java 16+)

Concise immutable data carriers:

```java
public record Point(int x, int y) {}
```

Generates constructor, getters, equals, hashCode, toString.

## Key Takeaways

- Encapsulation, inheritance, polymorphism, abstraction are Java's core OOP tools.
- Prefer interfaces over abstract classes for type hierarchies.
- Use records for simple immutable data.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
