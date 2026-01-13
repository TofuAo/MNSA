# Quick script to run Masjid MNSA Desktop App

Write-Host "🕌 Starting Masjid MNSA Desktop App..." -ForegroundColor Cyan
Write-Host ""

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host "Launching desktop app..." -ForegroundColor Green
Write-Host ""
Write-Host "The app window should open shortly!" -ForegroundColor Cyan
Write-Host ""

npm start
