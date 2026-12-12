# To-Do List Frontend (React + Vite + Axios)

React.js frontend for the Task 33 To-Do List application.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

## Axios & Environment Configuration

Axios is configured in `src/api/taskApi.js` using:

```js
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
```

- **Local development:** Defaults to `http://localhost:5000` (no `.env` file required, or set `VITE_API_URL=http://localhost:5000` in `frontend/.env`).
- **Production (Netlify):** Set `VITE_API_URL` in Netlify environment variables to your deployed Render backend URL (for example, `https://your-backend.onrender.com`).

See `frontend/.env.example` for reference.

## Available Scripts

- **Start development server:**
  ```bash
  npm run dev
  ```
  Opens at `http://localhost:5173`.

- **Lint code:**
  ```bash
  npm run lint
  ```

- **Create production build:**
  ```bash
  npm run build
  ```
  Outputs static files to `dist/`.
