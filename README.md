# Task 33 — Full-Stack To-Do List Application

A full-stack To-Do List web application built with **MongoDB**, **Express.js**, **React.js (Vite)**, **Node.js**, and **Axios**, implementing the REST API blueprint designed in **Task 32**.

## Features

- Create tasks with a required title and optional description
- View all tasks with summary counts (`Total`, `Pending`, `Completed`)
- Toggle task completion status with clear visual distinction
- Edit existing task titles and descriptions inline
- View individual task timestamps (`Details` via `GET /api/tasks/:id`)
- Delete tasks
- Search tasks by title or description (`GET /api/tasks?search=...`) and filter by status (`All`, `Pending`, `Completed`)
- Loading indicators, validation, and user-friendly error messages

## Technologies Used

- **Backend:** Node.js, Express.js, Mongoose, CORS, dotenv, Nodemon
- **Database:** MongoDB (local MongoDB Community Server for development, MongoDB Atlas for production)
- **Frontend:** React.js, Vite, Axios, CSS

## Project Folder Structure

```text
Task 33/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── package.json
│   ├── postman_collection.json
│   ├── README.md
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── taskApi.js
│   │   ├── components/
│   │   │   ├── SearchBar.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   └── TaskList.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** (v18+ recommended; tested on v24.21.0) and **npm**
- **MongoDB Community Server** (local) or a **MongoDB Atlas** account
- **Git**

## Installation

1. Clone the repository and open the project folder:
   ```bash
   git clone <your-github-repo-url>
   cd "Task 33"
   ```
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

## Environment Variable Setup

1. **Backend (`backend/.env`):** Copy `backend/.env.example` to `backend/.env` and set your values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/todo_app
   CORS_ORIGIN=http://localhost:5173
   ```
2. **Frontend (`frontend/.env`):** Optional for local development (defaults to `http://localhost:5000`). See `frontend/.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

## Running Locally

1. **Start MongoDB locally:**
   ```powershell
   mongod --config "D:\Development\MongoDB\config\mongod.cfg"
   ```
2. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```
   Backend runs at `http://localhost:5000`.
3. **Start the frontend development server:**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend runs at `http://localhost:5173`.

## API Endpoint Summary

| Operation | Method | Endpoint | Success Status |
| :--- | :--- | :--- | :--- |
| Health Check | `GET` | `/` | `200 OK` |
| Create Task | `POST` | `/api/tasks` | `201 Created` |
| Get / Search Tasks | `GET` | `/api/tasks` (optional `?search=`) | `200 OK` |
| Get Specific Task | `GET` | `/api/tasks/:id` | `200 OK` |
| Update Task | `PATCH` | `/api/tasks/:id` | `200 OK` |
| Delete Task | `DELETE` | `/api/tasks/:id` | `200 OK` |

## Testing

- **Backend API:** Import `backend/postman_collection.json` into Postman, or test endpoints against `http://localhost:5000/api/tasks`.
- **Frontend:** Run `npm run lint` and `npm run build` inside `frontend/`.

## Deployment

- **Database:** MongoDB Atlas (set `MONGODB_URI` in Render environment variables).
- **Backend (Render):**
  - Root Directory: `backend`
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Environment Variables: `MONGODB_URI`, `CORS_ORIGIN` (deployed Netlify URL)
- **Frontend (Netlify):**
  - Base Directory: `frontend`
  - Build Command: `npm run build`
  - Publish Directory: `dist`
  - Environment Variables: `VITE_API_URL` (deployed Render backend URL)
