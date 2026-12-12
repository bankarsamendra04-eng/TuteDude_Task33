# To-Do List Backend (Express.js + MongoDB)

RESTful API server for the Task 33 To-Do List application, built with **Node.js**, **Express.js**, and **Mongoose**.

## Dependencies

- `express` — HTTP server and routing
- `mongoose` — MongoDB object modeling and schema validation
- `cors` — Cross-Origin Resource Sharing middleware
- `dotenv` — Loads environment variables from `.env`
- `nodemon` (devDependency) — Auto-restarts the server during development

## Setup & Configuration

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in `backend/` (based on `.env.example`):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/todo_app
   CORS_ORIGIN=http://localhost:5173
   ```
   - `PORT`: Port the Express server listens on (assigned automatically by Render in production).
   - `MONGODB_URI`: Local MongoDB URI or MongoDB Atlas connection string.
   - `CORS_ORIGIN`: Allowed frontend origin (e.g., `http://localhost:5173` locally or your Netlify URL in production).

## Starting the Server

- **Development (with Nodemon):**
  ```bash
  npm run dev
  ```
- **Production:**
  ```bash
  npm start
  ```

## API Endpoints

### `GET /`
Health check endpoint.
- **Response (`200 OK`):**
  ```json
  { "message": "To-Do List API is running" }
  ```

### `POST /api/tasks`
Creates a new task.
- **Request Body:**
  ```json
  {
    "title": "Complete assignment",
    "description": "Finish the MongoDB backend"
  }
  ```
- **Response (`201 Created`):**
  ```json
  {
    "message": "Task created successfully",
    "task": {
      "id": "6b1d2adf89e5108fe2375ca5",
      "title": "Complete assignment",
      "description": "Finish the MongoDB backend",
      "completed": false,
      "createdAt": "2026-12-12T10:00:00.000Z",
      "updatedAt": "2026-12-12T10:00:00.000Z"
    }
  }
  ```

### `GET /api/tasks`
Retrieves all tasks. Supports optional `?search=` (or `?q=`) query parameter for case-insensitive matching on `title` and `description`.
- **Response (`200 OK`):**
  ```json
  {
    "count": 1,
    "tasks": [ ... ]
  }
  ```

### `GET /api/tasks/:id`
Retrieves a single task by ID (`400` if invalid ID format, `404` if not found).
- **Response (`200 OK`):**
  ```json
  {
    "task": { ... }
  }
  ```

### `PATCH /api/tasks/:id`
Partially updates `title`, `description`, or `completed`. Rejects empty bodies or protected-field-only updates (`400`).
- **Request Body:**
  ```json
  { "completed": true }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "message": "Task updated successfully",
    "task": { ... }
  }
  ```

### `DELETE /api/tasks/:id`
Deletes a task by ID (`400` if invalid ID format, `404` if not found).
- **Response (`200 OK`):**
  ```json
  {
    "message": "Task deleted successfully",
    "deletedTaskId": "6b1d2adf89e5108fe2375ca5"
  }
  ```
