# Warehouse Management System – Frontend

React and TypeScript frontend for the Warehouse Management System.

**Frontend repository:** https://github.com/mstkarthik/warehouse-ui

**Backend repository:** https://github.com/mstkarthik/warehouse-api

## Technology Stack

- React and TypeScript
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

Prerequisites: Node.js, npm, and a running backend API.

```bash
git clone https://github.com/mstkarthik/warehouse-ui.git
cd warehouse-ui
npm install
npx playwright install chromium
```

## Environment Configuration

Create a `.env` file:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

The frontend supports `VITE_API_BASE_URL`, `REACT_APP_API_BASE_URL`, and `API_BASE_URL`, with the Vite variable taking precedence.

## Running Locally

Start the backend separately, then run:

```bash
npm start
```

The default development address is `http://localhost:5173`.

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start Vite development server |
| `npm run dev` | Start Vite development server |
| `npm run build` | TypeScript check and production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run Playwright tests |

## Testing

```bash
npm test
```

The Playwright configuration uses Chromium and generates a JSON report.

To specify a report path:

```powershell
$env:PLAYWRIGHT_JSON_OUTPUT_FILE="test-results/results.json"
npm test
```

The test configuration supports `UI_BASE_URL` and `BASE_URL`.

Authentication tests use the following environment variables:

- `EVAL_ADMIN_USERNAME`
- `EVAL_ADMIN_PASSWORD`
- `EVAL_AUDITOR_USERNAME`
- `EVAL_AUDITOR_PASSWORD`
- `EVAL_TECHNICIAN_USERNAME`
- `EVAL_TECHNICIAN_PASSWORD`

Set credentials locally before running authentication tests. Never commit passwords.

## Backend API

The frontend communicates with the Django REST Framework backend.

See the [backend repository](https://github.com/mstkarthik/warehouse-api) for setup, database configuration, API endpoints, migrations, and demo data seeding.

## Security

- JWT access tokens are stored in session storage.
- API requests use Bearer token authentication.
- Frontend role checks control visibility; backend permissions enforce authorization.
- Environment files and credentials are excluded from version control.

## Project Documentation

- `DESIGN.md` – Architecture, workflows, role permissions, assumptions, and limitations.
- `AI_USAGE.md` – AI assistance and verification disclosure.