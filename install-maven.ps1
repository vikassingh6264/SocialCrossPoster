# Maven Installation Script for Windows
# Run this script as Administrator

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Maven Installation Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "ERROR: This script must be run as Administrator!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Right-click PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
    Write-Host ""
    pause
    exit 1
}

# Check if Maven is already installed
Write-Host "Checking for existing Maven installation..." -ForegroundColor Yellow
$mavenExists = Get-Command mvn -ErrorAction SilentlyContinue

if ($mavenExists) {
    Write-Host "Maven is already installed!" -ForegroundColor Green
    mvn -version
    Write-Host ""
    Write-Host "You can now run the backend with:" -ForegroundColor Green
    Write-Host "  cd backend" -ForegroundColor White
    Write-Host "  mvn spring-boot:run" -ForegroundColor White
    pause
    exit 0
}

Write-Host "Maven not found. Installing..." -ForegroundColor Yellow
Write-Host ""

# Check if Chocolatey is installed
Write-Host "Checking for Chocolatey..." -ForegroundColor Yellow
$chocoExists = Get-Command choco -ErrorAction SilentlyContinue

if (-not $chocoExists) {
    Write-Host "Chocolatey not found. Installing Chocolatey first..." -ForegroundColor Yellow
    Write-Host ""
    
    try {
        Set-ExecutionPolicy Bypass -Scope Process -Force
        [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
        Invoke-Expression ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
        
        Write-Host "Chocolatey installed successfully!" -ForegroundColor Green
        Write-Host ""
    }
    catch {
        Write-Host "ERROR: Failed to install Chocolatey" -ForegroundColor Red
        Write-Host $_.Exception.Message -ForegroundColor Red
        Write-Host ""
        Write-Host "Please install Maven manually from: https://maven.apache.org/download.cgi" -ForegroundColor Yellow
        pause
        exit 1
    }
}

# Install Maven using Chocolatey
Write-Host "Installing Maven using Chocolatey..." -ForegroundColor Yellow
Write-Host ""

try {
    choco install maven -y
    
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host " Maven installed successfully!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    
    # Refresh environment variables
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    
    Write-Host "Verifying installation..." -ForegroundColor Yellow
    mvn -version
    
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Close this PowerShell window" -ForegroundColor White
    Write-Host "2. Open a NEW terminal/PowerShell" -ForegroundColor White
    Write-Host "3. Navigate to backend folder: cd backend" -ForegroundColor White
    Write-Host "4. Run: mvn spring-boot:run" -ForegroundColor White
    Write-Host ""
    Write-Host "Or simply run: start-all.bat" -ForegroundColor Green
    Write-Host ""
}
catch {
    Write-Host "ERROR: Failed to install Maven" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Maven manually from: https://maven.apache.org/download.cgi" -ForegroundColor Yellow
    pause
    exit 1
}

pause
