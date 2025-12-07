# Fix Maven Issue - Quick Guide

## Problem
Maven is not installed on your system, so the backend cannot start.

## ✅ Quick Solutions

### Option 1: Auto-Install Maven (Easiest - 2 minutes)

1. **Right-click PowerShell** and select **"Run as Administrator"**
2. **Navigate to project folder**:
   ```powershell
   cd E:\Cross-poster-webApp
   ```
3. **Run the installation script**:
   ```powershell
   .\install-maven.ps1
   ```
4. **Close and reopen terminal** (to refresh PATH)
5. **Run the application**:
   ```bash
   start-all.bat
   ```

### Option 2: Manual Maven Installation (5 minutes)

1. **Download Maven**:
   - Go to: https://maven.apache.org/download.cgi
   - Download: `apache-maven-3.9.x-bin.zip`

2. **Extract**:
   - Extract to: `C:\Program Files\Apache\maven`

3. **Add to PATH**:
   - Open: System Properties → Environment Variables
   - Edit "Path" variable
   - Add: `C:\Program Files\Apache\maven\bin`
   - Click OK

4. **Verify**:
   - Open NEW terminal
   - Run: `mvn -version`

5. **Start application**:
   ```bash
   start-all.bat
   ```

### Option 3: Use Chocolatey Package Manager (3 minutes)

1. **Install Chocolatey** (if not installed):
   - Open PowerShell as Administrator
   - Run:
   ```powershell
   Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
   ```

2. **Install Maven**:
   ```powershell
   choco install maven -y
   ```

3. **Close and reopen terminal**

4. **Verify**:
   ```bash
   mvn -version
   ```

5. **Start application**:
   ```bash
   start-all.bat
   ```

### Option 4: Use IDE (IntelliJ IDEA / Eclipse)

1. **Open IntelliJ IDEA or Eclipse**
2. **Import Project**: File → Open → Select `backend` folder
3. **Wait for Maven to sync** (automatic)
4. **Run**: Right-click `pom.xml` → Run As → Spring Boot App
5. **Frontend is already running** at http://localhost:5174

### Option 5: Continue with Demo Mode (No Backend Needed!)

**Good News**: Your frontend is already fully functional! 🎉

The application is currently running in **demo mode** using localStorage, which means:
- ✅ No backend needed
- ✅ All features work
- ✅ Data stored in browser
- ✅ Perfect for testing

**Just open**: http://localhost:5174

---

## Current Status

✅ **Frontend**: Running on http://localhost:5174
❌ **Backend**: Needs Maven to start

## After Installing Maven

Once Maven is installed, you can:

1. **Start backend manually**:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

2. **Or use the startup script**:
   ```bash
   start-all.bat
   ```

3. **Switch to backend mode**:
   - Edit `frontend/.env`
   - Change: `VITE_USE_LOCAL_STORAGE=false`
   - Restart frontend: `npm run dev`

---

## Troubleshooting

### "mvn is not recognized"
- Maven not in PATH
- Restart terminal after installation
- Verify with: `mvn -version`

### "Permission denied"
- Run PowerShell as Administrator
- Check antivirus settings

### "Port 8080 already in use"
- Another app is using port 8080
- Change port in `application.properties`
- Or stop the other application

---

## Need Help?

1. Check if Maven is installed: `mvn -version`
2. Check Java is installed: `java -version`
3. Review `RUNNING_GUIDE.md` for detailed instructions
4. Use demo mode (no backend needed)

---

## Quick Commands Reference

```bash
# Check Maven
mvn -version

# Check Java
java -version

# Start backend only
cd backend
mvn spring-boot:run

# Start frontend only
cd frontend
npm run dev

# Start everything (after Maven is installed)
start-all.bat
```

---

**For now, enjoy testing the demo mode at http://localhost:5174!** 🚀
