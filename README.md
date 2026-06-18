# My Task-Manager

## Project Title & Description

**My Task-Manager** is a full-stack, single-user task management application built as part of a MERN stack exercise. The goal was to build a "glorified to-do list" that lets a user create, view, update, and delete personal tasks — without any authentication overhead. The app supports adding tasks with a title (required), an optional description, and an optional due date. Tasks can be toggled between active and completed, filtered by status (All / Active / Completed), searched by title in real-time, and visually highlights overdue tasks. The frontend is built with React (Vite) and communicates with a RESTful Express API backed by MongoDB Atlas.

---

## Live Demo Links

> 🚧 Not deployed yet. Run locally using the steps below.

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| **Database** | [MongoDB Atlas](https://www.mongodb.com/atlas) | Cloud-hosted NoSQL database; flexible document model maps naturally to task objects |
| **ODM** | [Mongoose](https://mongoosejs.com/) | Schema definition, validation, and clean query API on top of MongoDB |
| **Backend** | [Node.js](https://nodejs.org/) + [Express.js](https://expressjs.com/) | Minimal, fast REST API server; huge ecosystem and easy routing |
| **Frontend** | [React](https://react.dev/) via [Vite](https://vitejs.dev/) | Component-based UI with instant hot-module replacement during development |
| **HTTP Client** | [Axios](https://axios-http.com/) | Promise-based HTTP client; cleaner API than fetch with easy base-URL config |
| **Dev Server** | [Nodemon](https://nodemon.io/) | Auto-restarts the backend on file changes during development |
| **Styling** | Vanilla CSS | Full control over design; no framework overhead |
| **Font** | [Google Fonts — Inter + Fraunces](https://fonts.google.com/) | Clean, readable sans-serif body with a distinctive serif heading |

---

## How to Run Locally

> **Prerequisite:** Node.js installed (v18 or above recommended). That's it.

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd task-manager
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` with the following content:

```env
MONGO_URI=your_mongodb_atlas_connection_string
DB_NAME=task-manager
PORT=5000
```

> Replace `your_mongodb_atlas_connection_string` with your Atlas URI.  
> In Atlas: **Connect → Drivers** → copy the `mongodb://...` string.

Start the backend dev server:

```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB Atlas — database: "task-manager"
🚀 Server running on http://localhost:5000
```

### 3. Set up the Frontend

Open a **new terminal**, then:

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
VITE ready in ~400ms
➜ Local: http://localhost:5173/
```

### 4. Open the app

Visit **[https://personal-task-manager-gold.vercel.app/](https://personal-task-manager-gold.vercel.app)** in your browser.

---

## API Documentation

**Base URL:** `http://localhost:5000/api`

All request bodies are JSON. All responses return JSON.

---

### `GET /tasks`

Fetch all tasks, sorted by creation date (newest first).

**Request body:** none

**Response:**
```json
[
  {
    "_id": "665abc123...",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "dueDate": "2026-06-25T00:00:00.000Z",
    "completed": false,
    "createdAt": "2026-06-18T08:00:00.000Z",
    "updatedAt": "2026-06-18T08:00:00.000Z"
  }
]
```

---

### `POST /tasks`

Create a new task.

**Request body:**
```json
{
  "title": "Buy groceries",       // required
  "description": "Milk, eggs",    // optional
  "dueDate": "2026-06-25"         // optional, ISO date string
}
```

**Response** `201 Created`:
```json
{
  "_id": "665abc123...",
  "title": "Buy groceries",
  "description": "Milk, eggs",
  "dueDate": "2026-06-25T00:00:00.000Z",
  "completed": false,
  "createdAt": "2026-06-18T08:00:00.000Z",
  "updatedAt": "2026-06-18T08:00:00.000Z"
}
```

**Error** `400` if title is missing:
```json
{ "message": "Title is required" }
```

---

### `PUT /tasks/:id`

Update a task's title, description, or due date.

**Request body** (all fields optional, but at least one should be provided):
```json
{
  "title": "Buy groceries and fruit",
  "description": "Updated list",
  "dueDate": "2026-06-30"
}
```

**Response** `200 OK`: returns the updated task object (same shape as POST response).

**Error** `404` if task not found:
```json
{ "message": "Task not found" }
```

---

### `PATCH /tasks/:id/toggle`

Toggle a task's `completed` status (true → false or false → true).

**Request body:** none

**Response** `200 OK`: returns the updated task object with the flipped `completed` field.

---

### `DELETE /tasks/:id`

Permanently delete a task.

**Request body:** none

**Response** `200 OK`:
```json
{ "message": "Task deleted successfully", "id": "665abc123..." }
```

**Error** `404` if task not found:
```json
{ "message": "Task not found" }
```

---

## Project Structure

```
task-manager/
│
├── .gitignore
│
├── backend/                        # Node.js + Express REST API
│   ├── .env                        # Environment variables (MONGO_URI, DB_NAME, PORT)
│   ├── package.json
│   ├── server.js                   # App entry point — Express setup & MongoDB connection
│   │
│   ├── models/
│   │   └── Task.js                 # Mongoose schema: title, description, dueDate, completed
│   │
│   └── routes/
│       └── tasks.js                # All CRUD route handlers for /api/tasks
│
└── frontend/                       # React app (Vite)
    ├── index.html                  # HTML entry point with page title & meta tags
    ├── package.json
    │
    └── src/
        ├── main.jsx                # React DOM root render
        ├── App.jsx                 # Root component — all state management & API calls
        ├── index.css               # Global design system (colors, layout, animations)
        │
        ├── api/
        │   └── tasks.js            # Axios instance & all API call functions
        │
        └── components/
            ├── Header.jsx          # App title + active/completed task count
            ├── SearchBar.jsx       # Real-time search input (filters by title)
            ├── FilterTabs.jsx      # All / Active / Completed filter tabs with counts
            ├── TaskList.jsx        # Renders task cards or context-aware empty state
            ├── TaskCard.jsx        # Individual task — toggle, overdue badge, edit/delete
            ├── TaskForm.jsx        # Add / Edit task modal with validation
            └── ConfirmDialog.jsx   # Delete confirmation modal
```

---

## Notes

- The `.env` file is listed in `.gitignore` and will **not** be committed. Reviewers must create their own with their Atlas credentials.
- The database name (`task-manager`) and cluster URI are defined as separate environment variables so either can be changed independently.
- No authentication is implemented — the app assumes a single user.
