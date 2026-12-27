---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03-L05
title: "Designing a Chat System"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH03
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 5
tags: "backend-developer-interview-mastery"
original_slug: "chapter-29-designing-a-chat-system"
---

**Summary.** A chat system is one of the most common system design interview questions. Examples include: WhatsApp Messenger Telegram Designing a chat system tests your understanding of: Real-time communication Scalability Data storage System architecture
**Prerequisites.** None recorded.

---

# Designing a Chat System

## Introduction

A chat system is one of the most common system design interview questions.

Examples include:

WhatsApp

Messenger

Telegram

Designing a chat system tests your understanding of:

Real-time communication

Scalability

Data storage

System architecture

## Requirements

### Functional Requirements

- Users can send messages

- Users can receive messages

- One-to-one chat

- Group chat (optional)

- Message history

### Non-Functional Requirements

- Low latency (instant messaging)

- High availability

- Scalability (millions of users)

- Reliable message delivery

## Basic Idea

- User sends message

- Message goes to server

- Server delivers message to receiver

- Message stored in database

## High-Level Architecture

### Client → Load Balancer → Chat Server → Database ↓ Message Queue

## Components

## Client

- Mobile app or web app

- Sends and receives messages

## Load Balancer

- Distributes requests across servers

## Chat Server

### Handles:

- Message sending

- Message delivery

- User connections

## Database

### Stores:

- Messages

- Users

- Conversations

## Message Queue

### Used for:

- Asynchronous message processing

- Reliable delivery

## Communication Protocols

## HTTP

- Simple

- Not real-time

## WebSocket

- Real-time communication

- Persistent connection

### Why WebSocket?

- Low latency

- Instant messaging

- Bi-directional communication

## Message Flow (Real-Time)

- User A sends message

- Message sent via WebSocket

- Server receives message

- Server checks if User B is online

- If online → deliver instantly

- If offline → store in database

## Diagram

### User A → Chat Server → User B ↓ Database

## Handling Offline Users

- Store messages in database

- Deliver when user comes online

## Message Storage Design

### Table: Messages

### | id | sender | receiver | message | timestamp |

## Scaling the Chat System

### Horizontal Scaling

- Add multiple chat servers

### Load Balancing

- Distribute users across servers

### Partitioning

- Split users/messages across databases

### Message Queue

- Handle high traffic

## Message Delivery Guarantees

### At Most Once

### Message may be lost

### At Least Once

### Message delivered but may duplicate

### Exactly Once

### Ideal but complex

## Read Receipts and Status

- Sent

- Delivered

- Read

## Group Chat Design

- Create group entity

- Store group members

- Send message to all members

## Real-Time Presence

### Track:

- Online

- Offline

## Security Considerations

- Authentication required

- Encrypt messages (optional)

- Prevent spam

- Rate limiting

## Trade-Offs

### Consistency vs Availability

- Real-time apps prefer availability

### Storage vs Performance

- Store all messages → more storage

- Delete old messages → save space

## Real-World Example

### WhatsApp

- Uses WebSocket-like connections

- Stores messages

- Syncs across devices

## Common Mistakes

- Using HTTP instead of WebSocket

- Not handling offline users

- Poor database design

- Ignoring scalability

- No message queue

## Key Concepts to Remember

- Use WebSocket for real-time messaging

- Store messages for offline users

- Use load balancing and scaling

- Use message queues for reliability

## Interview Questions and Answers

### How do you design a chat system?

Define components, use WebSocket, store messages, and scale system.

### Why use WebSocket?

For real-time communication.

### How to handle offline users?

Store messages and deliver later.

### What is message queue?

A system for handling asynchronous processing.

### How to scale chat system?

Use load balancing, multiple servers, and partitioning.

## Interview Tip

### Explain in steps:

- Requirements

- Architecture

- Data flow

- Scaling

- Trade-offs

## Mini Practice Task

### Think:

### How would you design group chat?

### Answer:

- Store group

- Send message to all users

- Handle delivery

## Chapter Summary

## Key Takeaways (recorded)

- Chat system requires real-time communication
- WebSocket is key technology
- Must handle scalability and offline users
- Common system design interview problem

