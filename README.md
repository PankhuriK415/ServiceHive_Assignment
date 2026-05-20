# ⚡ Smart Leads Dashboard

A high-performance, enterprise-grade Lead Management SaaS Dashboard built using modern scalable engineering conventions and clean architectural designs. Featuring dynamic multi-channel filtering, custom CSV builders, strict Role-Based Access Control (RBAC), search debouncing, and automated Docker orchestration.

---

## 🏗️ 1. ARCHITECTURE & FOLDER DESIGN

This system implements a modular **monorepo** layout structure using **TypeScript** for strict type safety from database persistence layers to client-side renders.

```
SmartLeads_Workspace/
 ├── backend/                 # Node/Express API Server (clean TypeScript)
 │    ├── src/
 │    │    ├── config/        # Database connectivity & environmental configurations
 │    │    ├── middleware/    # JWT Auth, Role validation, and centralized Error handlers
 │    │    ├── features/      # Highly cohesive feature-oriented architecture
 │    │    │    ├── auth/     # Controllers, Services, Repositories, Schemas for Users
 │    │    │    └── leads/    # Controllers, Services, Repositories, Schemas for Leads
 │    │    ├── utils/         # Helper functions (CSV generators, JWT tokens, cryptos)
 │    │    ├── app.ts         # Global CORS, logging, and Express initialization
 │    │    └── server.ts      # Main HTTP boot entry point listener
 │    ├── Dockerfile         # Optimized multi-stage build container
 │    └── package.json
 ├── frontend/                # React Vite Single Page App (TypeScript + Tailwind CSS)
 │    ├── src/
 │    │    ├── app/           # Main entry points
 │    │    ├── components/    # Reusable structural UI layout elements
 │    │    ├── features/      # Stateful feature sub-components (AuthPage, LeadsDashboard)
 │    │    ├── hooks/         # Custom react hooks (useDebounce, useDarkMode)
 │    │    ├── services/      # Global Axios HTTP client interceptors
 │    │    ├── types/         # Strict TypeScript schemas
 │    │    └── index.css      # Custom animations and dark mode theme definitions
 │    ├── Dockerfile         # Optimized Multi-Stage asset Nginx host container
 │    ├── nginx.conf         # Custom router rewrites & proxy rules
 │    └── package.json
 ├── docker-compose.yml       # Production-ready compose orchestrator
 ├── postman_collection.json  # Complete API sandbox collection
 └── README.md
```

### 🧠 Clean Architecture Pattern
The backend is designed using the **Controller ➡️ Service ➡️ Repository** pattern:
1. **Controller Layer**: Handles REST HTTP serialization/deserialization, parses inputs, maps routes, and handles query parameters.
2. **Service Layer**: Coordinates business operations (e.g. hashing passwords, computing statistics, structuring CSV data flows).
3. **Repository Layer**: Directly interfaces with MongoDB database entities using strictly defined Mongoose Schemas.

---

## 🗄️ 2. DATABASE & SCHEMAS DESIGN

We leverage MongoDB as our document storage engine, bound with indexing to guarantee sub-millisecond query execution.

### User Collection (`users`)
Keeps credentials and roles secure:
- `name` (String, required)
- `email` (String, unique, index)
- `passwordHash` (String, encrypted via `bcryptjs` with salt round 10)
- `role` ('Admin' | 'Sales', defaults to 'Sales')

### Lead Collection (`leads`)
Optimized for complex queries:
- `name` (String, required)
- `email` (String, required)
- `status` ('New' | 'Contacted' | 'Qualified' | 'Lost', indexed)
- `source` ('Website' | 'Instagram' | 'Referral', indexed)
- `assignedTo` (ObjectId ref 'User', optional)
- `createdBy` (ObjectId ref 'User', required, indexed)
- **Compounded Index**: `{ status: 1, source: 1, createdAt: -1 }` for high-velocity paginated dashboard sorting.

---

## 🔐 3. ROLE-BASED ACCESS CONTROL (RBAC)

The platform secures endpoints using granular role permission gates:
- **🛡️ Admin Role**: Complete platform visibility. Able to view analytics, register users, perform Lead CRUD, update statuses, assign representatives, and **delete lead records**.
- **💼 Sales Role**: Limited capabilities. Allowed to view leads, create lead records, update states, and export CSVs. However, Sales users are strictly **forbidden from deleting leads** (prevented by backend middleware and disabled on the UI with secure warnings).

---

## 🚀 4. KEY FEATURE SUITE

- **🔐 Robust Authentication**: Standard JWT token handshakes verified via Bearer header keys. Passwords hashed using bcrypt.
- **🔍 Combined Multi-Channel Filtering**: Frontend state parameters (Status, Source, Sort, Search keyword) sync dynamically and execute single-pipeline queries inside MongoDB.
- **📄 Backend Pagination**: Prevents massive client-side load. Skip/Limit computed on the backend (default limit: 10). Emits pagination details (`currentPage`, `totalPages`, `totalRecords`, `hasNext`, `hasPrev`).
- **✅ Debounced Searching**: Integrates `useDebounce` hook to postpone API calls for 350ms while typing, drastically cutting server overhead.
- **✅ Custom CSV Streaming**: Dynamic generation of formatted CSV files matching user queries directly streamed by the backend.
- **🌙 Class-based Dark Mode**: Fully native dark theme support using Tailwind CSS classes, persisted in localStorage.

---

## ⚙️ 5. ENVIRONMENT CONFIGURATIONS

A `.env.example` file is included in the root directory. Copy this to `.env` to configure ports and secrets.

| Environment Variable | Description | Local Default Value | Docker Default Value |
| :--- | :--- | :--- | :--- |
| `PORT` | Backend service HTTP port | `5000` | `5000` |
| `MONGODB_URI` | Database connection URI | `mongodb://127.0.0.1:27017/smart-leads` | `mongodb://mongodb:27017/smart-leads` |
| `JWT_SECRET` | Cryptographic signature key | `super_secret_jwt_sign_key_smart_leads_dashboard_2026` | `super_secret_jwt_sign_key_smart_leads_dashboard_2026` |
| `JWT_EXPIRES_IN` | Token duration expiry | `1d` | `1d` |
| `NODE_ENV` | Environment state mode | `development` | `production` |

---

## 🐳 6. CONTAINERIZATION (DOCKER)

We use Docker Compose to spin up the entire multi-service monorepo out of the box.

### Quick Start (Build & Boot)
Run this single command at the root of the workspace:
```bash
docker compose up --build
```

This launches three interconnected containers:
1. **`smartleads-database`**: MongoDB 6.0 Alpine instance with persistence volumes.
2. **`smartleads-api-server`**: Express server transpiling and serving compiled JS on port `5000`.
3. **`smartleads-web-client`**: React application built via Vite and served by Nginx on port `80`.

To view the dashboard, navigate your browser to:
➡️ **`http://localhost/`**

---

## 🛠️ 7. LOCAL SETUP (MANUAL BOOTING)

If you prefer to run services manually on your local host:

### Prerequisites
- Node.js (v18+)
- MongoDB running locally on port `27017`

### 1. Build and Start Backend
```bash
cd backend
npm install
npm run build
npm start
```
*Backend executes at:* `http://localhost:5000/`

### 2. Build and Start Frontend
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
*Frontend executes at:* `http://localhost:3000/`

---

## 🌐 8. API DOCUMENTATION SUMMARY

All endpoints are fully documented in the attached **`postman_collection.json`** located in the root folder. You can import this JSON directly into Postman or Insomnia.

### Quick Route Reference

| Method | Endpoint | Description | Role Lock | Header requirements |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | Public | None |
| `POST` | `/api/auth/login` | Authenticate user credentials | Public | None |
| `GET` | `/api/auth/me` | Fetch active user session | Admin / Sales | `Authorization: Bearer <token>` |
| `GET` | `/api/auth/users` | List organization team members | Admin / Sales | `Authorization: Bearer <token>` |
| `POST` | `/api/leads` | Create a lead profile | Admin / Sales | `Authorization: Bearer <token>` |
| `GET` | `/api/leads` | List leads (paginated/filtered) | Admin / Sales | `Authorization: Bearer <token>` |
| `GET` | `/api/leads/stats` | Fetch pipeline metrics counts | Admin / Sales | `Authorization: Bearer <token>` |
| `GET` | `/api/leads/export` | Download filtered leads as CSV | Admin / Sales | `Authorization: Bearer <token>` |
| `GET` | `/api/leads/:id` | Fetch specific lead details | Admin / Sales | `Authorization: Bearer <token>` |
| `PATCH` | `/api/leads/:id` | Update lead properties | Admin / Sales | `Authorization: Bearer <token>` |
| `DELETE` | `/api/leads/:id` | Remove lead from system database | **Admin Only** 🔒 | `Authorization: Bearer <token>` |
