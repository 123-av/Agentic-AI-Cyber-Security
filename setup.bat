@echo off
REM ========================================
REM Agentic AI - Quick Setup Script (Windows)
REM ========================================

echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║         Agentic AI Cyber Security - Setup             ║
echo ║              Windows Quick Start Script               ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker is not installed or not in PATH
    echo Please install Docker Desktop from: https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

echo [✓] Docker found
echo.

REM Check if Docker daemon is running
docker ps >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker daemon is not running
    echo Please start Docker Desktop and try again
    pause
    exit /b 1
)

echo [✓] Docker daemon is running
echo.

REM Main menu
:menu
echo.
echo Select an option:
echo.
echo 1. Start all services (docker-compose up -d)
echo 2. Stop all services (docker-compose down)
echo 3. View logs (docker-compose logs -f)
echo 4. Run threat detection test (python live_threat_detection.py)
echo 5. Verify system (docker ps)
echo 6. Rebuild everything (docker-compose up --build -d)
echo 7. Clean up (docker system prune)
echo 8. Open Dashboard (http://localhost:5173)
echo 9. Exit
echo.

set /p choice="Enter your choice (1-9): "

if "%choice%"=="1" goto start_services
if "%choice%"=="2" goto stop_services
if "%choice%"=="3" goto view_logs
if "%choice%"=="4" goto run_threat_test
if "%choice%"=="5" goto verify_system
if "%choice%"=="6" goto rebuild
if "%choice%"=="7" goto cleanup
if "%choice%"=="8" goto open_dashboard
if "%choice%"=="9" goto exit

echo [ERROR] Invalid choice
goto menu

:start_services
echo.
echo [*] Starting all services...
docker-compose up -d
echo [✓] Services started!
echo.
echo Dashboard:   http://localhost:5173
echo Backend API: http://localhost:5000
echo AI Service:  http://localhost:8000
echo Database:    localhost:27017
echo.
pause
goto menu

:stop_services
echo.
echo [*] Stopping services...
docker-compose down
echo [✓] Services stopped!
pause
goto menu

:view_logs
echo.
echo [*] Displaying logs (Press Ctrl+C to exit)...
docker-compose logs -f
goto menu

:run_threat_test
echo.
echo [*] Running threat detection test...
echo.
python live_threat_detection.py
echo.
pause
goto menu

:verify_system
echo.
echo [*] Verifying system...
echo.
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
echo.
pause
goto menu

:rebuild
echo.
echo [WARNING] This will rebuild everything - continue? (y/n)
set /p confirm="Continue (y/n): "
if /i "%confirm%"=="y" (
    echo [*] Rebuilding...
    docker-compose down -v
    docker-compose up --build -d
    echo [✓] Rebuild complete!
) else (
    echo [*] Rebuild cancelled
)
pause
goto menu

:cleanup
echo.
echo [WARNING] This will remove unused Docker resources - continue? (y/n)
set /p confirm="Continue (y/n): "
if /i "%confirm%"=="y" (
    echo [*] Cleaning up...
    docker system prune -f
    echo [✓] Cleanup complete!
) else (
    echo [*] Cleanup cancelled
)
pause
goto menu

:open_dashboard
echo.
echo [*] Opening dashboard...
start http://localhost:5173
echo [✓] Dashboard opened in browser
pause
goto menu

:exit
echo.
echo [*] Goodbye!
echo.
exit /b 0
