@echo off
echo Setting up Emoji Soundtrack Maker...
echo.

echo Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)

echo.
echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo.
echo Initializing database...
call npm run init-db
if %errorlevel% neq 0 (
    echo Error initializing database
    pause
    exit /b 1
)

cd ..
echo.
echo Setup complete! You can now run:
echo   npm run dev          - Start frontend development server
echo   cd backend && npm run dev  - Start backend server
echo.
pause
