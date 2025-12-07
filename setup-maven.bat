@echo off
echo ========================================
echo  Maven Setup Helper
echo ========================================
echo.

echo Checking for Maven installation...
where mvn >nul 2>&1
if %errorlevel% equ 0 (
    echo Maven is already installed!
    mvn -version
    echo.
    echo You can now run the backend with:
    echo cd backend
    echo mvn spring-boot:run
    pause
    exit /b 0
)

echo Maven is not installed.
echo.
echo ========================================
echo  Installation Options:
echo ========================================
echo.
echo Option 1: Install Maven with Chocolatey (Recommended)
echo   1. Open PowerShell as Administrator
echo   2. Run: Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
echo   3. Run: choco install maven
echo   4. Restart this script
echo.
echo Option 2: Manual Installation
echo   1. Download Maven from: https://maven.apache.org/download.cgi
echo   2. Extract to C:\Program Files\Apache\maven
echo   3. Add to PATH: C:\Program Files\Apache\maven\bin
echo   4. Restart terminal and run this script again
echo.
echo Option 3: Use IDE (IntelliJ IDEA / Eclipse)
echo   1. Open backend folder in your IDE
echo   2. IDE will handle Maven automatically
echo   3. Right-click pom.xml and run Spring Boot
echo.
echo Option 4: Continue with Demo Mode (No Backend Needed)
echo   The frontend is already running with localStorage!
echo   Open: http://localhost:5174
echo.
echo ========================================

pause
