# Fleet Operations & Predictive Maintenance Platform

Enterprise-grade full-stack application for managing large vehicle fleets.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Django 5.0 + Django REST Framework |
| Database | PostgreSQL |
| Auth | JWT (djangorestframework-simplejwt) |
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS |
| State | Zustand + React Query |
| API Docs | Swagger (drf-spectacular) |

## Project Structure

```
fleet-platform/
├── backend/
│   ├── fleet_project/        # Django project config
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── pagination.py
│   │   ├── exceptions.py
│   │   └── middleware.py
│   ├── apps/
│   │   ├── users/            # Auth + roles
│   │   ├── vehicles/         # Vehicle CRUD
│   │   ├── drivers/          # Driver management
│   │   ├── routes/           # Route planning
│   │   ├── maintenance/      # Maintenance records
│   │   ├── alerts/           # Alert system
│   │   └── reports/          # Analytics & reports
│   ├── requirements.txt
│   └── manage.py
└── frontend/
    └── src/
        ├── components/       # Shared UI components
        ├── pages/            # Route-level pages
        ├── services/         # Axios API client
        ├── store/            # Zustand stores
        ├── types/            # TypeScript types
        └── hooks/            # Custom React hooks
```

## Quick Start

```bash
# 1. Clone and run setup
chmod +x setup.sh && ./setup.sh

# 2. Start backend
cd backend
source venv/bin/activate
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

# 3. Start frontend (new terminal)
cd frontend
npm run dev
```

## API Endpoints

| Resource | Endpoint |
|----------|----------|
| Auth | `/api/v1/auth/` |
| Vehicles | `/api/v1/vehicles/` |
| Drivers | `/api/v1/drivers/` |
| Routes | `/api/v1/routes/` |
| Maintenance | `/api/v1/maintenance/` |
| Alerts | `/api/v1/alerts/` |
| Reports | `/api/v1/reports/` |
| Swagger UI | `/api/docs/` |
| ReDoc | `/api/redoc/` |

## User Roles

| Role | Access |
|------|--------|
| Admin | Full system access |
| Fleet Manager | Vehicles, routes, drivers, alerts |
| Driver | Own routes and profile |
| Mechanic | Maintenance records |
| Analyst | Read-only + reports |

## Development Phases

- [x] **Phase 1** — Project setup ← *you are here*
- [ ] **Phase 2** — Database models & ER diagram
- [ ] **Phase 3** — Auth, JWT, roles & permissions
- [ ] **Phase 4** — REST API (all endpoints)
- [ ] **Phase 5** — React frontend & dashboard
- [ ] **Phase 6** — Testing (unit, API, UI, security)
- [ ] **Phase 7** — Deployment & CI/CD
