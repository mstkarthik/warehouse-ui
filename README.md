# Warehouse Management System – Frontend

React and TypeScript frontend for the Warehouse Management System.

## Live Application

**Frontend:** https://warehouse-ui-nine.vercel.app

**Backend API:** https://warehouse-api-ocoh.onrender.com

## Repositories

- [Frontend Repository](https://github.com/mstkarthik/warehouse-ui)
- [Backend Repository](https://github.com/mstkarthik/warehouse-api)

## Technology Stack

- React 19 and TypeScript
- Vite
- React Router
- Axios
- Recharts
- Lucide React
- Playwright

## Features

- JWT authentication and protected routes.
- Role-based access for Admin, Auditor, and Technician.
- Interactive 5×5 warehouse grid.
- Pallet loading and unloading.
- Shuttle status monitoring.
- Seven-day occupancy analytics and activity history.
- Admin user management.
- Automatic warehouse map refresh every five seconds.

## Installation

Prerequisites: Node.js and npm.

```bash
git clone https://github.com/mstkarthik/warehouse-ui.git
cd warehouse-ui
npm install
```

For browser-based tests:

```bash
npx playwright install chromium
```

## Environment Configuration

Create a local `.env` file:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

The frontend uses `VITE_API_BASE_URL` to configure the backend API address.

For production, configure the following environment variable in Vercel:

```env
VITE_API_BASE_URL=https://warehouse-api-ocoh.onrender.com/api
```

Environment files containing local or sensitive configuration should not be committed.

## Running Locally

Start the Django backend separately, then run:

```bash
npm run dev
```

The default development address is:

http://localhost:5173

Alternatively:

```bash
npm start
```

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start Vite development server |
| `npm run dev` | Start Vite development server |
| `npm run build` | TypeScript check and production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run Playwright tests |
| `npm run preview` | Preview production build locally |

## Testing

Run frontend tests:

```bash
npm test
```

The Playwright configuration uses Chromium.

Authentication tests can use these environment variables:

- `EVAL_ADMIN_USERNAME`
- `EVAL_ADMIN_PASSWORD`
- `EVAL_AUDITOR_USERNAME`
- `EVAL_AUDITOR_PASSWORD`
- `EVAL_TECHNICIAN_USERNAME`
- `EVAL_TECHNICIAN_PASSWORD`

Set credentials locally before running authentication tests. Never commit passwords.

## Backend API

The frontend communicates with a Django REST Framework backend using Axios and JWT Bearer authentication.

See the [backend repository](https://github.com/mstkarthik/warehouse-api) for backend setup, database configuration, API endpoints, migrations, and demo data seeding.

## Security

- JWT access tokens are stored in session storage.
- API requests use Bearer token authentication.
- Frontend role checks control feature visibility.
- Backend permissions enforce authorization.
- Environment files and credentials are excluded from version control.

## Project Documentation
- `DESIGN.md` – Architecture, workflows, role permissions, assumptions, and limitations.
- `AI_USAGE.md` – AI assistance and verification disclosure.