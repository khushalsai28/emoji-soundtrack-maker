# PowerShell script to start both backend and frontend
Write-Host "Starting Emoji Soundtrack Maker Development Environment..." -ForegroundColor Green

# Start backend in a new window
Write-Host "Starting backend server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start frontend
Write-Host "Starting frontend development server..." -ForegroundColor Yellow
npm run dev
