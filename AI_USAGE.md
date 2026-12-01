# AI Usage Disclosure

## 1. Overview

AI tools, including ChatGPT, were used as development assistants during the implementation of the Warehouse Management System.

AI assistance was used to understand requirements, explore implementation approaches, troubleshoot errors, improve code quality, and prepare project documentation.

The application code, integration, testing, and final verification were performed as part of the project development process.

## 2. Areas Where AI Assistance Was Used

### Backend Development
- Understanding Django and Django REST Framework concepts.
- Assistance with API implementation and serializer validation.
- Reviewing role-based access control.
- Troubleshooting database and migration issues.
- Assistance with seed commands and demo data.
- Reviewing API error handling and test cases.

### Frontend Development
- Understanding React and TypeScript implementation patterns.
- Assistance with component structure and state management.
- Troubleshooting API integration and authentication.
- Improving role-based UI visibility.
- Reviewing polling and refresh behavior.
- Resolving ESLint and TypeScript errors.

### Testing
- Assistance with Playwright test structure.
- Troubleshooting test execution and browser connectivity.
- Reviewing authentication and role-based test scenarios.
- Interpreting test failures and applying corrections.

### Documentation
- Assistance in preparing README.md.
- Assistance in preparing DESIGN.md.
- Assistance in documenting assumptions, trade-offs, and limitations.

## 3. Verification Performed

The implementation was manually reviewed and verified through the following checks:

### Backend
- Django system checks.
- Database migrations and demo data seeding.
- API authentication and authorization checks.
- Backend automated tests.

### Frontend
- ESLint validation.
- TypeScript production compilation.
- Vite production build.
- Playwright browser tests using Chromium.

### Playwright Results

The frontend test suite completed successfully with:

- 5 tests passed.
- 0 tests failed.

Tests covered login page rendering, administrator login, and role-based login and user management visibility for Admin, Auditor, and Technician accounts.

## 4. Responsible AI Usage

AI-generated suggestions were reviewed and adapted to the actual project implementation.

No claim is made that AI independently implemented, deployed, or verified the entire application.

The developer remains responsible for the submitted source code, configuration, testing, credentials, and deployment.

## 5. Known Limitations

The limitations documented in DESIGN.md remain applicable. Passing the current automated tests does not guarantee the absence of all defects or production-readiness under every deployment condition.
