# Finance Dashboard

A modern, full-stack Finance Dashboard application using Node.js/Express, React.js, and PostgreSQL. Features a strict Bauhaus design system with high contrast, geometric layouts, and clear typographic hierarchy.

## Features
- **Role-Based Access Control (RBAC):**
  - **Viewer**: Read-only access to their own records.
  - **Analyst**: CRUD access to their own records and analytics.
  - **Admin**: Full CRUD, user management, and system-wide analytics.
- **Financial Records**: Track income and expenses with rich filtering, categorization, and validation. Features soft-delete.
- **Analytics**: DB-aggregated summaries, category breakdowns, and monthly trend data visualized with Recharts.
- **Design System**: Functional, minimalistic Bauhaus system powered by Tailwind CSS v4 and Framer Motion. Form follows function.
- **Security**: JWT-based authentication, bcrypt hashing, Zod validation, helmet protections.

---

## Architecture Overview

### Backend (Node.js + Express)
Uses a layered architecture to keep code scalable and maintainable:
- `controllers/`: Handles request parsing and response formatting.
- `services/`: Contains core business logic and authorization checks.
- `repositories/`: Pure, parameterized SQL queries using `pg`. Analytics functions leverage PostgreSQL aggregations for optimized reporting.
- `middlewares/`: JWT authentication, role guards (`authorize.minRole`), Zod input validation, and centralized error handling formatting.
- `schemas/`: Zod objects describing API contract borders.

### Frontend (React.js + Vite)
Adheres strictly to Bauhaus layout principles.
- **CSS**: Uses native CSS custom properties for tokens (`index.css`), driven seamlessly by Tailwind v4. No decorative shadows or gradients. 100% hard-edged.
- **Routing**: `react-router-dom` v6 with nested routes and a `ProtectedRoute` component handling role-based navigation guards.
- **State**: Auth state via `React Context` + `useReducer`. Record state bound locally per page. Network requests wrapped via standard `Axios` interceptors for JWT injection and 401 unauth redirect handling.

---

## Local Setup

### 1. Database
You must have PostgreSQL running.
1. Create a database named `finance_db`:
   ```bash
   psql -U postgres -c "CREATE DATABASE finance_db;"
   ```
2. Configure `.env` in `backend/.env` using `.env.example` as a template.

### 2. Backend
```bash
cd backend
npm install
npm run migrate # Sets up tables and indexes
npm run seed    # Optional: creates demo admin/analyst/viewer users and 12 months of test data
npm run dev     # Runs on http://localhost:5000
```
**Demo Users (if seeded):**
- admin@finance.com / Admin@1234
- analyst@finance.com / Analyst@1234
- viewer@finance.com / Viewer@1234

### 3. Frontend
```bash
cd frontend
npm install
npm run dev     # Runs on http://localhost:5173
```
Using `.env` to define `VITE_API_BASE_URL` (points to `http://localhost:5000/api` by default).

---

## Deployment
- **Backend (Render / Railway):** Requires Node.js environment. Set `DATABASE_URL`, `JWT_SECRET`, and `FRONTEND_URL`. 
  - Ensure `npm run start` is the startup script and `npm run migrate` runs during the build step.
- **Frontend (Vercel):** Build command `npm run build`, publish directory `dist`. Set `VITE_API_BASE_URL` to the deployed backend root.
