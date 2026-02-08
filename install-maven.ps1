# Maven Installation Script
# Run this script as Administrator: Right-click PowerShell -> Run as Administrator

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Maven Installation Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "ERROR: This script must be run as Administrator!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please do the following:" -ForegroundColor Yellow
    Write-Host "1. Close this PowerShell window" -ForegroundColor Yellow
    Write-Host "2. Right-click on PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
    Write-Host "3. Navigate to: cd 'F:\Java Developement\Cake Website'" -ForegroundColor Yellow
    Write-Host "4. Run: .\install-maven.ps1" -ForegroundColor Yellow
    Write-Host ""
    pause
    exit 1
}

Write-Host "✓ Running with Administrator privileges" -ForegroundColor Green
Write-Host ""

# Check if Maven is already installed
$mvnExists = Get-Command mvn -ErrorAction SilentlyContinue
if ($mvnExists) {
    Write-Host "Maven is already installed!" -ForegroundColor Green
    mvn -version
    Write-Host ""
    Write-Host "If you see the version above, Maven is ready to use." -ForegroundColor Green
    pause
    exit 0
}

Write-Host "Installing Maven using Chocolatey..." -ForegroundColor Cyan
Write-Host ""

# Install Maven
try {
    choco install maven -y
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✓ Maven installed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Please close and reopen your terminal, then run:" -ForegroundColor Yellow
        Write-Host "  mvn -version" -ForegroundColor Cyan
        Write-Host ""
    } else {
        Write-Host ""
        Write-Host "Installation failed. See manual installation instructions below." -ForegroundColor Red
        Write-Host ""
    }
} catch {
    Write-Host "ERROR: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please try manual installation (see MAVEN_INSTALL.md)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
pause
