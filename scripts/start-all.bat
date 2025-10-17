@echo off
echo ==========================================
echo   Logistics Platform - Starting All Services
echo ==========================================

REM Check if Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker is not running. Please start Docker Desktop first.
    pause
    exit /b 1
)

echo.
echo Step 1: Stopping existing containers...
docker-compose down

echo.
echo Step 2: Building Docker images...
docker-compose build

echo.
echo Step 3: Starting all services...
docker-compose up -d

echo.
echo Step 4: Waiting for services to be healthy...
timeout /t 10 /nobreak

echo.
echo All services started successfully!
echo.
echo ==========================================
echo   Service URLs:
echo ==========================================
echo   Frontend:         http://localhost:3000
echo   API Gateway:      http://localhost:4000
echo   Auth Service:     http://localhost:3001
echo   Order Service:    http://localhost:3002
echo   Fleet Service:    http://localhost:3003
echo   WebSocket:        http://localhost:3004
echo   Route Service:    http://localhost:3005
echo   PostgreSQL:       localhost:5432
echo   Redis:            localhost:6379
echo ==========================================
echo.
echo View logs: docker-compose logs -f [service-name]
echo Stop all:  docker-compose down
echo.
pause