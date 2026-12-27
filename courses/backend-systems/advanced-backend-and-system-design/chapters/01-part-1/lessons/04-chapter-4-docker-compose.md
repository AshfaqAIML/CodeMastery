---
lesson_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01-L04
title: "Docker Compose"
chapter_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01
course_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 4
tags: "advanced-backend-and-system-design"
original_slug: "chapter-4-docker-compose"
---

**Summary.** In real backend systems, you don’t run just one service.
**Prerequisites.** None recorded.

---

# Docker Compose

### (Multi-Service Setup, Backend + Database + Redis, Service Communication)

## Introduction (Why This Matters in Backend)

In real backend systems, you don’t run just one service.

### 🔹 Typical Backend Setup:

- Backend API (FastAPI)

- Database (PostgreSQL / MySQL)

- Cache (Redis)

### 👉 Running each manually is difficult:

### ❌ Multiple terminals

### ❌ Complex setup

### ❌ Hard to manage

### 👉 Solution:

### 👉 Docker Compose

### 🔹 What is Docker Compose?

### Docker Compose is a tool that:

### 👉 Runs multiple containers together using a single file

### 👉 With one command:

### docker-compose up

### 👉 If you master this:

- You can run full backend systems

- You can manage microservices

- You become production-ready

## Core Concepts

## What is docker-compose.yml?

### A file that defines:

### 👉 Multiple services

### Example Structure:

### version: "3"services: app: db: redis:

## Multi-Service Architecture

### Example:

### Client → Backend → Database → Redis

### Backend Insight:

- Each service runs in separate container

## Basic Docker Compose File

version: "3"services: app: build: . ports: - "8000:8000" db: image: postgres ports: - "5432:5432" redis: image: redis

### 🔹 Explanation:

- app → FastAPI backend

- db → PostgreSQL

- redis → cache

## Service Configuration (Deep Understanding)

### 🔹 App Service:

### app: build: . depends_on: - db - redis

### 👉 depends_on:

- Ensures db & redis start first

### 🔹 Database Service:

### db: image: postgres environment: POSTGRES_USER: user POSTGRES_PASSWORD: pass

### 🔹 Redis Service:

### redis: image: redis

## Networking (Very Important)

### 🔹 How Services Communicate?

### 👉 Using service names

### Example:

```text
DATABASE_URL = "postgresql://user:pass@db:5432/dbname"
```

### 👉 db = service name

### Backend Insight:

- No need for localhost

- Use service name

## Volumes (Data Persistence)

### 🔹 Problem:

### Container restart → data lost

### 🔹 Solution:

### db: volumes: - postgres_data:/var/lib/postgresql/data

### Define Volume:

### volumes: postgres_data:

### Backend Insight:

- Keeps database data safe

## Running Docker Compose

### Start:

### docker-compose up

### Run in Background:

### docker-compose up -d

### Stop:

### docker-compose down

## Environment Variables

### Example:

```text
environment: DATABASE_URL: postgres://user:pass@db:5432/db
```

### Backend Insight:

- Use .env file

## Scaling Services

### Example:

### docker-compose up --scale app=3

### Backend Insight:

- Useful for load handling

## Production Considerations

### 🔹 Use proper images

### 🔹 Secure credentials

### 🔹 Use separate configs

## Real-World Example (Complete Setup)

version: "3"services: app: build: . ports: - "8000:8000" depends_on: - db - redis db: image: postgres environment: POSTGRES_USER: user POSTGRES_PASSWORD: pass volumes: - postgres_data:/var/lib/postgresql/data redis: image: redisvolumes: postgres_data:

## Code Examples (Important Patterns)

### Pattern 1: Multi-Service

### services: app: db:

### Pattern 2: Dependency

### depends_on:

### Pattern 3: Volume

### volumes:

### Pattern 4: Environment

### environment:

## Common Mistakes

### ❌ Using localhost inside containers

### ❌ Not using volumes

### ❌ Hardcoding secrets

### ❌ Not using depends_on

### ❌ Misconfigured ports

## Interview Questions with Answers

### Q1: What is Docker Compose?

### Tool to run multiple containers

### Q2: What is service?

### Container definition

### Q3: How services communicate?

### Using service names

### Q4: What is depends_on?

### Defines dependency

### Q5: What is volume?

### Persistent storage

### Q6: How to start services?

### docker-compose up

### Q7: Why use Docker Compose?

### Manage multi-service apps

### Q8: App + DB connection?

### Use service name

## Summary (Quick Revision)

- Docker Compose = multi-container tool

- Use:

- services

- volumes

- environment

- Commands:

- up

- down

- Always:

- use service names

- persist data

### 👉 Master Docker Compose =

### ✔ Run full backend system

### ✔ Handle multi-service architecture

### ✔ Production-ready deployment 🚀

