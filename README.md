# 📝 Simple Todo App

A modern fullstack one-page Todo List application built with a TypeScript-first architecture.

This project demonstrates clean API design, modular backend structure, typed frontend integration, and a scalable monorepo setup using npm workspaces.

---

## 🚀 Project Overview

This application allows users to:

- Create, update, and delete todos
- Set todos as completed or pending
- Assign priority levels (low, medium, high)
- Search todos

The system is designed with clear separation between API and client while maintaining a unified development workflow.

---

# 🏗 Architecture

```
React (Vite + TypeScript)
        ↓ REST API (JSON)
NestJS Backend
        ↓
MongoDB (Mongoose)
```

Monorepo managed using npm workspaces.

---

# 📦 Tech Stack

## Backend

- NestJS ^10.x
- MongoDB ^6.x
- Mongoose ^7.x
- class-validator ^0.14.x
- TypeScript
- Node.js >= 18

## Frontend

- React ^18.x
- TypeScript ^5.x
- Vite ^5.x

## Tooling

- npm workspaces
- concurrently
- ESLint
- Prettier

---

# 📁 Project Structure

```
simple-todo-app/
├─ backend/              # NestJS API
│  ├─ src/
│  ├─ .env
│  └─ package.json
│
├─ frontend/             # React + Vite + TS
│  ├─ src/
│  ├─ .env
│  └─ package.json
│
├─ package.json          # Workspace configuration
└─ README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/garfieldvans/simple-todo-app.git
cd simple-todo-app
```

## 2️⃣ Install Dependencies

```bash
npm install
```

This project uses npm workspaces, so all dependencies are installed from the root directory.

## 3️⃣ Environment Variables

### Backend

Create:

```
backend/.env
```

Example:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/todo-app
```

### Frontend

Create:

```
frontend/.env
```

Example:

```
VITE_API_URL=http://localhost:5173
```

---

# 🏃 Running the Application

All commands are executed from the root directory.

## ▶ Run Backend Only

```bash
npm run dev:be
```

API runs on:

```
http://localhost:3000
```

## ▶ Run Frontend Only

```bash
npm run dev:fe
```

Frontend runs on:

```
http://localhost:5173
```

## 🔥 Run Both (Recommended)

```bash
npm run dev
```

---

# 🏗 Production Build

Build both applications:

```bash
npm run build
```

---

# 🔍 Example API Endpoints

| Method | Endpoint        | Description        |
|--------|-----------------|-------------------|
| GET    | /todos          | Get all todos     |
| POST   | /todos          | Create new todo   |
| PATCH  | /todos/:id      | Update todo       |
| DELETE | /todos/:id      | Delete todo       |

Example response:

```json
{
  "_id": "65a8c1d123abc",
  "title": "Finish test",
  "description":" finishing test",
  "completed": false,
  "priority": "high",
  "status":"in-progress",
  "dueDate": "2026-02-20T00:00:00.000Z"
}
```

---

# 🧠 Technical Decisions

## 1️⃣ Monorepo with npm Workspaces

Backend and frontend are managed in a single repository to:

- Centralize dependency management
- Simplify development workflow
- Maintain clear separation of concerns
- Enable easier scaling in the future

## 2️⃣ MongoDB + Mongoose

MongoDB was selected for:

- Flexible schema design
- Rapid prototyping
- Simple integration with NestJS

Mongoose provides schema validation and structured modeling for todo data.

## 3️⃣ Full TypeScript Stack

TypeScript is used across backend and frontend to:

- Ensure type safety
- Improve maintainability
- Reduce runtime errors
- Provide better refactoring support

---

# 🧪 Future Improvements ?

- User authentication (JWT)
- Pagination 
- Unit & integration testing
- Docker containerization
- CI/CD setup
- Cloud deployment

---

# 📌 Requirements

- Node.js >= 18
- npm >= 9
- MongoDB (local or cloud)

---

# 📄 License

MIT
