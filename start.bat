@echo off
REM ============================================================================
REM Job Portal - Docker Compose Startup Script (Windows)
REM Usage: start.bat [command]
REM ============================================================================

setlocal enabledelayedexpansion

REM Configuration
set PROJECT_NAME=job-portal
set COMPOSE_FILE=docker-compose.yml
set ENV_FILE=.env

REM Colors (approximated for Windows)
set "SUCCESS=[OK]"
set "ERROR=[ERROR]"
set "WARNING=[WARNING]"

cls
goto :main

REM ============================================================================
REM Functions
REM ============================================================================

:check_prerequisites
echo.
echo ============================================================================
echo Checking Prerequisites
echo ============================================================================

REM Check Docker
docker --version >nul 2>&1
if errorlevel 1 (
    echo %ERROR% Docker is not installed. Please install Docker first.
    pause
    exit /b 1
)
echo %SUCCESS% Docker is installed

REM Check Docker Compose
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo %ERROR% Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)
echo %SUCCESS% Docker Compose is installed

REM Check .env file
if not exist "%ENV_FILE%" (
    echo %WARNING% .env file not found. Creating from .env.example
    if exist ".env.example" (
        copy .env.example .env >nul
        echo %SUCCESS% Created .env file
    ) else (
        echo %ERROR% .env.example not found
        pause
        exit /b 1
    )
)
echo %SUCCESS% .env file exists

REM Check Docker daemon
docker ps >nul 2>&1
if errorlevel 1 (
    echo %ERROR% Docker daemon is not running. Please start Docker.
    pause
    exit /b 1
)
echo %SUCCESS% Docker daemon is running
exit /b 0

:show_status
echo.
echo ============================================================================
echo Service Status
echo ============================================================================
docker-compose ps
exit /b 0

:show_endpoints
echo.
echo ============================================================================
echo Available Endpoints
echo ============================================================================
echo.
echo Frontend Applications:
echo   Candidate Portal: http://localhost:5173
echo   Employer Portal:  http://localhost:5174
echo.
echo Backend Services:
echo   API Gateway:      http://localhost:8080
echo   Swagger UI:       http://localhost:8080/swagger-ui.html
echo   Discovery Server: http://localhost:8761
echo.
echo Backend Service Ports:
echo   Identity Service: http://localhost:8081
echo   Company Service:  http://localhost:8082
echo   Job Service:      http://localhost:8083
echo   Profile Service:  http://localhost:8084
echo   Recruitment:      http://localhost:8085
echo.
echo Database:
echo   MySQL: localhost:3306
echo   User:  root
echo   Pass:  123456
echo.
echo WebSocket Endpoint:
echo   Chat: ws://localhost:8080/ws/chat
echo.
echo New Features:
echo   CV Analysis:   http://localhost:5173/phan-tich-cv
echo   AI Chatbot:    http://localhost:5173/tro-ly-ai
echo   Chat:          http://localhost:5173/chat/:receiverId
echo.
exit /b 0

:show_help
echo.
echo Job Portal - Docker Compose Manager
echo.
echo Usage:
echo   start.bat [COMMAND]
echo.
echo Commands:
echo   start               Start all services (default)
echo   stop                Stop all services
echo   restart             Restart all services
echo   rebuild             Rebuild and start services
echo   status              Show service status
echo   logs                Show service logs
echo   logs-gateway        Show API Gateway logs
echo   logs-job            Show Job Service logs
echo   logs-profile        Show Profile Service logs
echo   down                Stop and remove containers
echo   help                Show this help message
echo.
echo Examples:
echo   start.bat                   # Start all services
echo   start.bat status            # Show status
echo   start.bat logs              # Show all logs
echo   start.bat stop              # Stop all services
echo.
exit /b 0

REM ============================================================================
REM Main Script
REM ============================================================================
:main

set COMMAND=%1
if "%COMMAND%"=="" set COMMAND=start

if "%COMMAND%"=="start" (
    call :check_prerequisites
    if errorlevel 1 exit /b 1
    
    echo.
    echo ============================================================================
    echo Pulling Docker Images
    echo ============================================================================
    docker-compose pull
    
    echo.
    echo ============================================================================
    echo Starting Docker Services
    echo ============================================================================
    docker-compose up -d
    
    echo %SUCCESS% Services started
    
    echo.
    echo Waiting for services to be healthy...
    timeout /t 5 >nul
    
    call :show_status
    call :show_endpoints
    
    echo.
    echo %SUCCESS% All services are running! 
    echo.
    echo Open your browser at:
    echo   Candidate: http://localhost:5173
    echo   Employer:  http://localhost:5174
    echo.
    pause
    
) else if "%COMMAND%"=="stop" (
    echo.
    echo ============================================================================
    echo Stopping Docker Services
    echo ============================================================================
    docker-compose stop
    echo %SUCCESS% Services stopped
    pause
    
) else if "%COMMAND%"=="restart" (
    echo.
    echo ============================================================================
    echo Restarting Docker Services
    echo ============================================================================
    docker-compose restart
    echo %SUCCESS% Services restarted
    call :show_status
    pause
    
) else if "%COMMAND%"=="rebuild" (
    call :check_prerequisites
    if errorlevel 1 exit /b 1
    
    echo.
    echo ============================================================================
    echo Building Docker Images
    echo ============================================================================
    docker-compose build
    
    echo.
    echo ============================================================================
    echo Starting Docker Services
    echo ============================================================================
    docker-compose up -d
    
    echo %SUCCESS% Services rebuilt and started
    
    echo.
    echo Waiting for services to be healthy...
    timeout /t 10 >nul
    
    call :show_status
    call :show_endpoints
    pause
    
) else if "%COMMAND%"=="status" (
    call :show_status
    pause
    
) else if "%COMMAND%"=="logs" (
    echo.
    echo ============================================================================
    echo Service Logs (Press Ctrl+C to exit)
    echo ============================================================================
    docker-compose logs -f
    
) else if "%COMMAND%"=="logs-gateway" (
    echo.
    echo ============================================================================
    echo API Gateway Logs (Press Ctrl+C to exit)
    echo ============================================================================
    docker-compose logs -f api-gateway
    
) else if "%COMMAND%"=="logs-job" (
    echo.
    echo ============================================================================
    echo Job Service Logs (Press Ctrl+C to exit)
    echo ============================================================================
    docker-compose logs -f job-service
    
) else if "%COMMAND%"=="logs-profile" (
    echo.
    echo ============================================================================
    echo Profile Service Logs (Press Ctrl+C to exit)
    echo ============================================================================
    docker-compose logs -f profile-service
    
) else if "%COMMAND%"=="down" (
    echo.
    set /p confirm="Remove all containers? (y/n): "
    if /i "%confirm%"=="y" (
        docker-compose down
        echo %SUCCESS% Containers removed
    )
    pause
    
) else if "%COMMAND%"=="help" (
    call :show_help
    pause
    
) else (
    echo %ERROR% Unknown command: %COMMAND%
    echo.
    call :show_help
    pause
    exit /b 1
)

endlocal
