#!/bin/bash
set -e
echo "=============================="
echo " Fleet Platform — Setup Script"
echo "=============================="

# ── 1. PostgreSQL ──────────────────────────────────────────────────────────
echo ""
echo "→ Creating PostgreSQL database..."
psql -U postgres <<SQL
CREATE USER fleet_user WITH PASSWORD 'fleet_password';
CREATE DATABASE fleet_db OWNER fleet_user;
GRANT ALL PRIVILEGES ON DATABASE fleet_db TO fleet_user;
SQL
echo "  ✓ Database created"

# ── 2. Backend ─────────────────────────────────────────────────────────────
echo ""
echo "→ Setting up Django backend..."
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Copy env
cp .env.example .env
echo "  ✓ .env created — update DB_PASSWORD if different"

# Logs dir
mkdir -p logs

# Migrations (Phase 2 models needed first)
# python manage.py migrate
# python manage.py createsuperuser

echo "  ✓ Backend ready"
deactivate
cd ..

# ── 3. Frontend ────────────────────────────────────────────────────────────
echo ""
echo "→ Setting up React frontend..."
cd frontend
npm install
echo "  ✓ Frontend packages installed"
cd ..

echo ""
echo "=============================="
echo " Setup complete!"
echo ""
echo " Start backend:  cd backend && source venv/bin/activate && python manage.py runserver"
echo " Start frontend: cd frontend && npm run dev"
echo " API docs:       http://localhost:8000/api/docs/"
echo "=============================="
