# ⚡ TaskFlow - Modern Task Management Platform

[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg)](https://reactjs.org/)
[![Express](https://img.shields.io/badge/Express-4.19-green.svg)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-darkblue.svg)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Tests-17%20Passing-brightgreen.svg)]()
[![License](https://img.shields.io/badge/License-MIT-purple.svg)]()

**TaskFlow** is a complete, production-ready, full-stack Task Management Web Application built with React, Vite, TypeScript, Tailwind CSS, Node.js, Express, PostgreSQL, and Prisma ORM.

Designed with a modern SaaS aesthetic, TaskFlow empowers individuals and teams to organize tasks, track productivity momentum with real-time statistics, visualize priorities through flexible **Grid, List, and Kanban views**, and stay ahead of deadlines with smart overdue indicators.

---

## 🌟 Key Features

### 🔐 User Authentication & Security
- **Secure Registration & Login**: Validated email formatting, minimum 8-character password enforcement, and password confirmation checks.
- **JWT Authorization**: Stateless JWT token authentication with automated request interceptors and token expiration handling.
- **Password Security**: Strong hashing with `bcryptjs` (salt factor 10) — passwords never exposed or stored in plain text.
- **User Isolation**: Strict database scoping ensuring users can only view, edit, or delete their own tasks.
- **Account Settings**: Update user name, email, and securely change password with current password verification.

### 📋 Complete Task Management (CRUD)
- **Create Tasks**: Set title, description, status, priority, and due dates with validation.
- **Dynamic Views**: Switch seamlessly between **Grid View**, **List View**, and **Kanban Board** (drag/select columns).
- **Update & Status Patch**: One-click completion checkboxes and modal-based comprehensive editing.
- **Delete Confirmation**: Modal confirmation dialog preventing accidental deletions.
- **Due Date Tracking**: Intelligent date badges flagging overdue items in distinct urgency indicators.

### 📊 Productivity Dashboard & Analytics
- **6 Key Metrics Cards**: Total Tasks, To Do, In Progress, Completed, High Priority, and Overdue Tasks.
- **Productivity Momentum Gauge**: Visual completion percentage progress bar with dynamic motivating feedback.
- **Status Breakdown**: Multi-segment visual distribution chart.
- **Priority Spectrum**: Visual breakdown for High, Medium, and Low priority items.
- **Recent Action Items**: Quick task management list directly on the dashboard.

### 🔍 Advanced Search, Filtering & Sorting
- **Debounced Search**: Instant full-text search across task titles and descriptions.
- **Status Filters**: Filter by `All`, `To Do`, `In Progress`, or `Completed`.
- **Priority Filters**: Filter by `All`, `High`, `Medium`, or `Low`.
- **Multi-criteria Sorting**: Sort by `Newest First`, `Oldest First`, `Due Date (Earliest/Latest)`, or `Priority`.
- **One-Click Reset**: Easily reset all filters to default view.

### 🎨 Modern SaaS User Experience
- **Responsive Layout**: Mobile-first architecture with collapsible navigation drawer and desktop sidebar support.
- **Toast Notification System**: Real-time feedback for creation, updates, completion, and error states.
- **Empty & Loading States**: Skeleton loaders during network requests and "You're all caught up!" empty state illustrations.
- **Demo Account Quick-Fill**: Instant 1-click credential loader on the login page for rapid evaluation.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite 5, TypeScript 5, Tailwind CSS 3, Lucide Icons, Axios, React Router 6, date-fns |
| **Backend** | Node.js, Express.js, TypeScript, JWT (`jsonwebtoken`), `bcryptjs`, `zod`, `helmet`, `cors`, `morgan` |
| **Database** | PostgreSQL, Prisma ORM |
| **Testing** | Vitest, Supertest |
| **Tooling** | npm workspaces/scripts, Concurrently, ESLint, Prettier, PostCSS, Autoprefixer |

---

## 📁 Project Structure

```text
task-management-app/
├── client/                          # React + Vite + TypeScript Frontend
│   ├── src/
│   │   ├── api/                     # Centralized Axios client & API endpoints
│   │   │   ├── client.ts            # Base client with interceptors & auth injection
│   │   │   ├── auth.ts              # Auth API calls
│   │   │   ├── tasks.ts             # Task CRUD & stats API calls
│   │   │   └── users.ts             # User profile API calls
│   │   ├── components/
│   │   │   ├── common/              # Navbar, Footer, Button, Input, Modal, ConfirmDialog
│   │   │   ├── dashboard/           # StatCard, ProductivityScore, StatusDistributionChart, PriorityBreakdown, RecentTasksList
│   │   │   ├── tasks/               # TaskCard, TaskListItem, TaskKanbanBoard, TaskFilterBar, TaskFormModal, Badges
│   │   │   └── ui/                  # SkeletonLoader, EmptyState, PageHeader
│   │   ├── context/                 # AuthContext, TaskContext, ToastContext
│   │   ├── hooks/                   # useAuth, useTasks, useToast, useDebounce
│   │   ├── pages/                   # Landing, Login, Register, Dashboard, Tasks, Profile, NotFound
│   │   ├── types/                   # TypeScript models & API interfaces
│   │   ├── utils/                   # Date formatting, constants & color maps
│   │   ├── App.tsx                  # App routing & protected route wrappers
│   │   ├── main.tsx                 # DOM Entrypoint
│   │   └── index.css                # Tailwind CSS styling & animations
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── package.json
│
├── server/                          # Express + TypeScript + Prisma Backend
│   ├── src/
│   │   ├── controllers/             # AuthController, TaskController, UserController
│   │   ├── middleware/              # authMiddleware, validateMiddleware, errorMiddleware
│   │   ├── routes/                  # authRoutes, taskRoutes, userRoutes, api router
│   │   ├── services/                # AuthService, TaskService, UserService
│   │   ├── utils/                   # Prisma singleton, JWT, bcrypt hash, Zod validators
│   │   ├── types/                   # Backend request/response types
│   │   ├── app.ts                   # Express application setup
│   │   └── index.ts                 # Server entry point & graceful shutdown
│   ├── prisma/
│   │   ├── schema.prisma            # PostgreSQL schema with User & Task models
│   │   └── seed.ts                  # Demo user & mock tasks seed script
│   ├── tests/
│   │   ├── auth.test.ts             # Auth endpoint tests (Register, Login, Me, Validation)
│   │   ├── tasks.test.ts            # Tasks CRUD, filters, isolation & stats tests
│   │   └── setup.ts                 # Vitest test configuration
│   ├── vitest.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── .env.example                     # Root environment variable template
├── .gitignore                       # Git ignore rules
├── README.md                        # Documentation
└── package.json                     # Root orchestrator scripts
```

---

## 🚀 Quick Start (Local Setup)

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **PostgreSQL Database**: Running locally on port 5432 or hosted on [Supabase](https://supabase.com), [Neon](https://neon.tech), or [Railway](https://railway.app).

---

### 2. Clone & Install Dependencies

Clone the repository and install all root, server, and client dependencies:

```bash
# Install all dependencies across root, server, and client
npm run install:all
```

Or install individually:
```bash
npm install
cd server && npm install
cd ../client && npm install
cd ..
```

---

### 3. Environment Variables Configuration

Copy `.env.example` to create `.env` in the root and `server/` directory:

```bash
# Create server .env
cp server/.env.example server/.env

# Create client .env
cp client/.env.example client/.env
```

#### Backend Variables (`server/.env`):
```env
PORT=5000
NODE_ENV=development

# PostgreSQL Connection String
DATABASE_URL="postgresql://your_db_user:your_db_password@localhost:5432/taskflow_db?schema=public"

# JWT Secret (Min 32 characters - generate a secure random string for production)
JWT_SECRET="your-super-secret-jwt-key-min-32-chars-long"
JWT_EXPIRES_IN="7d"

# Client URL (for CORS)
CLIENT_URL="http://localhost:5173"
```

#### Frontend Variables (`client/.env`):
```env
# API endpoint (Uses Vite proxy in development by default)
VITE_API_URL="/api"
```

---

### 4. Database Setup & Prisma Migrations

Ensure your PostgreSQL instance is running, then run Prisma migration and generate the Prisma Client:

```bash
# Generate Prisma Client
npm run prisma:generate

# Push database schema or run migrations
cd server
npx prisma db push
```

#### Optional: Seed Demo Data
Populate the database with a preconfigured demo account containing varied tasks (different statuses, priorities, due dates, and overdue examples):

```bash
npm run prisma:seed
```

**Demo Credentials**:
- **Email**: `demo@taskflow.com`
- **Password**: `DemoPassword123!`

---

### 5. Running the Application Locally

Start both the backend server (Port 5000) and frontend client (Port 5173) simultaneously:

```bash
npm run dev
```

The application will be accessible at:
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **API Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🧪 Running Automated Tests

The backend includes a comprehensive automated test suite testing authentication, token verification, task CRUD, user data isolation, and metric computations using Vitest and Supertest:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

---

## 🔨 Production Build & Run

Build both frontend and backend for production:

```bash
# Build both client and server
npm run build

# Start production server
npm start
```

---

## 📡 RESTful API Reference

All API routes are prefixed with `/api`. Protected routes require `Authorization: Bearer <token>` header.

### Authentication Endpoints
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user account | No |
| `POST` | `/api/auth/login` | Authenticate user & return JWT | No |
| `GET` | `/api/auth/me` | Get current authenticated user profile | **Yes** |
| `POST` | `/api/auth/logout` | Client logout hook | No |

### Task Endpoints
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/tasks` | Get filtered/searched/sorted task list | **Yes** |
| `GET` | `/api/tasks/stats/summary` | Get productivity statistics & metrics | **Yes** |
| `GET` | `/api/tasks/:id` | Get task details by ID | **Yes** |
| `POST` | `/api/tasks` | Create a new task | **Yes** |
| `PUT` | `/api/tasks/:id` | Update an existing task | **Yes** |
| `PATCH` | `/api/tasks/:id/status` | Quick update task status (`TODO`, `IN_PROGRESS`, `COMPLETED`) | **Yes** |
| `DELETE` | `/api/tasks/:id` | Delete a task | **Yes** |

### User Profile Endpoints
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/users/profile` | Get user profile and task counters | **Yes** |
| `PUT` | `/api/users/profile` | Update name, email, or change password | **Yes** |

---

## 🚢 Deployment Guide

### Option 1: Full-Stack on Render / Railway

1. **Database**: Create a free PostgreSQL database on [Supabase](https://supabase.com) or [Neon](https://neon.tech).
2. **Backend**:
   - Create a Web Service pointing to the repository.
   - Root directory: `server`.
   - Build command: `npm install && npx prisma generate && npm run build`.
   - Start command: `npm start`.
   - Add environment variables (`DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV=production`).
3. **Frontend**:
   - Create a Static Site on [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
   - Root directory: `client`.
   - Build command: `npm run build`.
   - Output directory: `dist`.
   - Add environment variable `VITE_API_URL=https://your-backend-url.com/api`.

---

## 🔒 Security Best Practices Implemented

- ✅ **Password Hashing**: `bcryptjs` with salt rounds = 10.
- ✅ **Stateless JWT**: Standard Authorization header bearer tokens.
- ✅ **Strict Ownership Verification**: Queries check `userId` preventing unauthorized cross-user modifications.
- ✅ **Helmet & CORS**: Strict HTTP security headers and configurable CORS origins.
- ✅ **Input Validation**: Zod schema validation on request payloads.
- ✅ **Sanitized Responses**: Passwords and raw database errors are never returned to clients.
- ✅ **Git Protection**: `.env` files, `.db` files, and `node_modules` are excluded in `.gitignore`.

---

## 📄 License

This project is licensed under the MIT License.
