# 📝 Simple Todo App  
> Fullstack TypeScript Application — NestJS + Prisma + PostgreSQL + React (Vite)

A modern fullstack Todo application built with a TypeScript-first architecture using clean API design, modular backend structure, and scalable monorepo setup.

This project demonstrates real-world backend architecture patterns, ORM-based database management, and typed frontend integration.

---

## 🚀 Architecture Overview

```
React (Vite + TypeScript)
        ↓ REST API (JSON)
NestJS Backend
        ↓
Prisma ORM
        ↓
PostgreSQL
```

Monorepo managed using **npm workspaces**.

---

## ✨ Features

- Create, update, and delete todos
- Toggle completion state
- Filter todos by status
- Priority levels (low, medium, high)
- Clean RESTful API design
- Type-safe database access via Prisma
- Environment-based configuration

---

## 🛠 Tech Stack

### Backend
- NestJS
- Prisma ORM
- PostgreSQL
- class-validator
- TypeScript
- Node.js 18+

### Frontend
- React 18
- TypeScript
- Vite

### Tooling
- npm workspaces (monorepo)
- concurrently
- ESLint
- Prettier

---

## 📂 Project Structure

```
simple-todo-app/
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── .env
│   └── package.json
│
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

### 1️⃣ Clone Repository

```bash
git clone https://github.com/garfieldvans/simple-todo-app.git
cd simple-todo-app
```

---

### 2️⃣ Install Dependencies

From root:

```bash
npm install
```

Because this project uses npm workspaces, all dependencies are installed automatically.

---

## 🗄 Database Setup (PostgreSQL)

Make sure PostgreSQL is installed and running.

Create a new database:

```sql
CREATE DATABASE simple_todo;
```

---

### Backend Environment Setup

Create:

```
backend/.env
```

Example:

```
PORT=3000
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/simple_todo?schema=public
```

---

### Run Prisma Migration

```bash
cd backend
npx prisma migrate dev --name init
```

This will:
- Create database tables
- Generate Prisma Client

---

## 🌐 Frontend Environment Setup

Create:

```
frontend/.env
```

Example:

```
VITE_API_URL=http://localhost:3000/api/todos
```

⚠ Must start with `VITE_`

Restart frontend after editing.

---

## ▶ Running the Application

From root directory:

### Run backend only
```bash
npm run dev:be
```

### Run frontend only
```bash
npm run dev:fe
```

### Run both (recommended)
```bash
npm run dev
```

Backend runs at:
```
http://localhost:3000
```

Frontend runs at:
```
http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|------------|
| GET | /todos | Get all todos |
| GET | /todos?status=completed | Filter by status |
| POST | /todos | Create new todo |
| PUT | /todos/:id | Update todo |
| DELETE | /todos/:id | Delete todo |
| PUT | /todos/:id/toggle | Toggle completion |

---

## 📦 Example Response

```json
{
  "id": 1,
  "title": "Finish migration",
  "description": "Switch MongoDB to PostgreSQL",
  "completed": false,
  "priority": "high",
  "status": "in-progress",
  "createdAt": "2026-02-23T02:30:00.000Z"
}
```

---

## 🧠 Engineering Decisions

### Prisma over raw SQL
- Type-safe queries
- Automatic migrations
- Strong TypeScript integration
- Cleaner data layer abstraction

### PostgreSQL over NoSQL
- Structured relational data
- Better scalability for production
- Strong consistency guarantees

### Monorepo Architecture
- Centralized dependency management
- Clear separation between frontend and backend
- Easier future scalability

### Full TypeScript Stack
- Shared type safety across layers
- Safer refactoring
- Improved developer experience

---

## 🚀 Future Improvements

- JWT Authentication
- Pagination
- Testing (Unit & Integration)
- Docker support
- CI/CD pipeline
- Cloud deployment

---

## 📋 Requirements

- Node.js >= 18
- npm >= 9
- PostgreSQL >= 14

---

## 📄 License

MIT