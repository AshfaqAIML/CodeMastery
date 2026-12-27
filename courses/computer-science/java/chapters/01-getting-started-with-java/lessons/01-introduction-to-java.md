---
lesson_id: JAVA-CH01-L01
title: "Introduction to Java"
chapter_id: JAVA-CH01
course_id: JAVA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 14
order: 1
tags: "java,jvm,bytecode,introduction"
original_slug: "introduction-to-java"
---

**Summary.** What Java is, the JVM, and your first program.
**Prerequisites.** None recorded.

---

# Introduction to Java

Java was released by Sun Microsystems (now Oracle) in 1995. Its promise — "write once, run anywhere" — comes from the **Java Virtual Machine (JVM)**, which runs compiled bytecode rather than native machine code.

## Your First Java Program

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

Save as `HelloWorld.java` (filename must match the class name), then:

```bash
javac HelloWorld.java   # compiles to HelloWorld.class
java HelloWorld          # runs the bytecode on the JVM
```

## The JVM

Java source compiles to bytecode (`.class` files), which the JVM interprets and JIT-compiles to native code at runtime. This is why Java runs on any platform with a JVM.

## Java vs Other Languages

| Feature           | Java | Python | C++ |
|-------------------|------|--------|-----|
| Compilation       | Bytecode | Interpreted | Native |
| Memory management | GC   | GC     | Manual |
| Static typing     | Yes  | No     | Yes |
| Platform           | JVM  | Interpreter | Native |

## Why Learn Java?

- **Enterprise** — banks, insurance, large-scale backends.
- **Android** — official language (along with Kotlin).
- **Big data** — Hadoop, Spark, Kafka are JVM-based.
- **Ecosystem** — mature libraries, tooling, and frameworks (Spring).

## Key Takeaways

- Java compiles to bytecode, which runs on the JVM — platform-independent.
- The JVM's garbage collector manages memory automatically.
- Java is statically typed and object-oriented.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
