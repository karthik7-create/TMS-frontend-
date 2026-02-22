# ✨ Task Manager — Frontend

A modern, responsive task management UI built with **React 19** and **Vite**.

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 7** | Build tool & dev server |
| **React Router 7** | Client-side routing |
| **Axios** | HTTP client |
| **Vanilla CSS** | Styling with custom properties |

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── api/             # API service layer
│   │   ├── axiosClient.js   # Configured Axios instance with JWT
│   │   ├── authService.js   # Login & register API calls
│   │   └── taskService.js   # Task CRUD API calls
│   ├── components/      # Reusable UI components
│   │   ├── TaskTable.*      # Task list table
│   │   ├── TaskForm.*       # Create/edit task form
│   │   ├── FilterBar.*      # Status filter & search
│   │   ├── StatusDropdown.* # Status selector
│   │   ├── Pagination.*     # Page navigation
│   │   ├── Loader.*         # Loading spinner
│   │   └── ErrorMessage.*   # Error display
│   ├── constants/       # App constants
│   ├── context/         # Auth context (React Context)
│   ├── hooks/           # Custom hooks (useDebounce)
│   ├── pages/           # Page components
│   │   ├── Home.jsx         # Main dashboard
│   │   ├── Login.jsx        # Login page
│   │   └── Register.jsx     # Registration page
│   ├── App.jsx          # Root component with routing
│   └── main.jsx         # App entry point
├── .env                 # Environment variables
├── index.html           # HTML template
├── package.json         # Dependencies
└── vite.config.js       # Vite configuration
```

---

## ✅ Features

- 🔐 **JWT Authentication** — Register, login, and protected routes
- 📋 **Task CRUD** — Create, read, update, and delete tasks
- 🔍 **Search & Filter** — Filter by status, search by title
- 📄 **Pagination** — Server-side pagination
- 🎨 **Modern UI** — Glassmorphism, gradients, micro-animations
- 👤 **User Association** — Tasks display which user created them

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Setup

1. **Clone the repo:**
   ```bash
   git clone <your-repo-url>
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**

   Create a `.env` file:
   ```env
   VITE_API_BASE_URL=https://tms-backend-trnk.onrender.com
   ```
   > Remove or change this to `http://localhost:8080` for local backend development.

4. **Start the dev server:**
   ```bash
   npm run dev
   ```

   App runs at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

---

## 🔗 Backend API

The frontend connects to the backend REST API:
- **Production:** `https://tms-backend-trnk.onrender.com`
- **Local:** `http://localhost:8080`

Configured via the `VITE_API_BASE_URL` environment variable.

---

## 📄 License

This project is for educational purposes.
