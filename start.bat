@echo off
echo =======================================================
echo Starting AuraMed Platform (Version 1.0.0)
echo =======================================================

echo Checking environment configuration...
if not exist ".env" (
    echo .env not found. Copying .env.example to .env
    copy .env.example .env
)

echo Starting Docker services (PostgreSQL, Redis, API, AI, Web)...
docker-compose up --build -d

echo.
echo Waiting for services to initialize...
timeout /t 10 /nobreak >nul

echo.
echo =======================================================
echo A U R A M E D   I S   L I V E
echo =======================================================
echo.
echo [Frontend / Web App]
echo Patient/Doctor/Admin Portals: http://localhost:3000
echo.
echo [Backend API]
echo Swagger API Docs: http://localhost:3001/api/docs
echo Base URL: http://localhost:3001
echo.
echo [AI Engine]
echo Base URL: http://localhost:8000
echo.
echo [Database UI]
echo Run 'npx prisma studio' inside apps/api to access: http://localhost:5555
echo.
echo =======================================================
echo DEMO ACCOUNTS
echo =======================================================
echo Role: Patient
echo Phone: 9876543210 (OTP: 1234)
echo.
echo Role: Doctor
echo Email: doctor@auramed.in (Password: doctor123)
echo.
echo Role: Admin
echo Email: admin@auramed.in (Password: admin123)
echo =======================================================
echo To view live logs: docker-compose logs -f
echo To stop services: docker-compose down
echo =======================================================
