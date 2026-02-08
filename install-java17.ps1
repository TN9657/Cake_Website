# Install Java 17 Script
# Run this script as Administrator

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Java 17 Installation Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "ERROR: This script must be run as Administrator!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please do the following:" -ForegroundColor Yellow
    Write-Host "1. Right-click on PowerShell" -ForegroundColor Yellow
    Write-Host "2. Select 'Run as Administrator'" -ForegroundColor Yellow
    Write-Host "3. Navigate to: cd 'F:\Java Developement\Cake Website'" -ForegroundColor Yellow
    Write-Host "4. Run: .\install-java17.ps1" -ForegroundColor Yellow
    Write-Host ""
    pause
    exit 1
}

Write-Host "✓ Running with Administrator privileges" -ForegroundColor Green
Write-Host ""

Write-Host "Current Java version:" -ForegroundColor Cyan
java -version
Write-Host ""

Write-Host "Installing OpenJDK 17..." -ForegroundColor Cyan
Write-Host ""

choco install openjdk17 -y

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ Java 17 installed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "IMPORTANT: Close and reopen all terminals" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Then verify installation:" -ForegroundColor Cyan
    Write-Host "  java -version" -ForegroundColor White
    Write-Host ""
    Write-Host "Then rebuild your project:" -ForegroundColor Cyan
    Write-Host "  cd backend" -ForegroundColor White
    Write-Host "  mvn clean install" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "Installation failed. Try manual installation:" -ForegroundColor Red
    Write-Host "https://adoptium.net/temurin/releases/?version=17" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
pause
