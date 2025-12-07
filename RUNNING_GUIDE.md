# Social Media Cross-Poster - Complete Running Guide

This guide will help you set up and run both the backend and frontend of the application.

## Prerequisites

### Required Software
- **Java 17 or higher** - For Spring Boot backend
- **Maven 3.6+** - For building the backend
- **Node.js 16+** - For React frontend
- **MySQL 8.0+** - For database
- **Git** - For version control

### Check Installations
```bash
# Check Java version
java -version

# Check Maven version
mvn -version

# Check Node.js version
node -version

# Check npm version
npm -version

# Check MySQL
mysql --version
```

---

## Part 1: Database Setup

### Step 1: Start MySQL Server
```bash
# Windows (if MySQL is installed as a service)
net start MySQL80

# Or start MySQL Workbench and connect to your local instance
```

### Step 2: Create Database
```sql
-- Open MySQL Workbench or command line
mysql -u root -p

-- Create database
CREATE DATABASE crossposter_db;

-- Verify
SHOW DATABASES;

-- Exit
EXIT;
```

### Step 3: Run Database Schema
```bash
# Navigate to backend directory
cd backend

# Run the schema file
mysql -u root -p crossposter_db < database/schema.sql

# Verify tables were created
mysql -u root -p crossposter_db -e "SHOW TABLES;"
```

---

## Part 2: Backend Setup (Spring Boot)

### Step 1: Configure Database Connection

Edit `backend/src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/crossposter_db
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
spring.jpa.properties.hibernate.format_sql=true

# Server Configuration
server.port=8080

# JWT Configuration
jwt.secret=your-secret-key-change-this-in-production-make-it-very-long-and-secure
jwt.expiration=86400000

# CORS Configuration
cors.allowed.origins=http://localhost:5173

# Logging
logging.level.com.crossposter=DEBUG
logging.level.org.springframework.web=DEBUG
```

### Step 2: Build the Backend
```bash
# Navigate to backend directory
cd backend

# Clean and build
mvn clean install

# Or skip tests if needed
mvn clean install -DskipTests
```

### Step 3: Run the Backend
```bash
# Option 1: Using Maven
mvn spring-boot:run

# Option 2: Using the JAR file
java -jar target/crossposter-0.0.1-SNAPSHOT.jar

# The backend should start on http://localhost:8080
```

### Step 4: Verify Backend is Running
```bash
# Test health endpoint (if you have one)
curl http://localhost:8080/api/auth/test

# Or open in browser
# http://localhost:8080
```

---

## Part 3: Frontend Setup (React + Vite)

### Step 1: Install Dependencies
```bash
# Navigate to frontend directory
cd frontend

# Install all dependencies
npm install
```

### Step 2: Configure API Base URL

Create or edit `frontend/src/config/api.js`:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

export default API_BASE_URL
```

Create `frontend/.env` file:

```env
VITE_API_URL=http://localhost:8080/api
```

### Step 3: Run the Frontend
```bash
# Start development server
npm run dev

# The frontend should start on http://localhost:5173
```

### Step 4: Build for Production (Optional)
```bash
# Build the frontend
npm run build

# Preview the build
npm run preview
```

---

## Part 4: Testing the Application

### 1. Open the Application
- Open your browser and go to: `http://localhost:5173`
- You should see the landing page

### 2. Register a New User
- Click "Get Started" or "Sign Up"
- Fill in:
  - Name: Test User
  - Email: test@example.com
  - Password: password123
- Click "Sign up"

### 3. Login
- Use the credentials you just created
- You should be redirected to the Dashboard

### 4. Connect Platforms
- Go to Settings
- Click "Connect" on any platform (Twitter, LinkedIn, Instagram, etc.)
- The platform should show as connected

### 5. Create a Post
- Go to "Create Post"
- Write some content
- Select platforms
- Upload an image (optional)
- Click "Publish Now" or "Schedule Post"

### 6. View Post History
- Go to "Post History"
- You should see your created posts

---

## Part 5: Troubleshooting

### Backend Issues

#### Port 8080 Already in Use
```bash
# Windows - Find and kill process
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Change port in application.properties
server.port=8081
```

#### Database Connection Failed
- Check MySQL is running
- Verify credentials in `application.properties`
- Ensure database `crossposter_db` exists
- Check firewall settings

#### Build Failures
```bash
# Clear Maven cache
mvn clean

# Update dependencies
mvn dependency:purge-local-repository

# Rebuild
mvn clean install -U
```

### Frontend Issues

#### Port 5173 Already in Use
```bash
# Kill the process or change port in vite.config.js
export default defineConfig({
  server: {
    port: 3000
  }
})
```

#### CORS Errors
- Ensure backend `cors.allowed.origins` includes frontend URL
- Check backend is running
- Clear browser cache

#### Module Not Found
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Part 6: Running Both Services Together

### Option 1: Two Terminal Windows

**Terminal 1 - Backend:**
```bash
cd backend
mvn spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Option 2: Using Scripts (Create these)

**Windows - `start-all.bat`:**
```batch
@echo off
echo Starting Backend...
start cmd /k "cd backend && mvn spring-boot:run"

timeout /t 10

echo Starting Frontend...
start cmd /k "cd frontend && npm run dev"

echo Both services are starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:5173
```

**Linux/Mac - `start-all.sh`:**
```bash
#!/bin/bash

echo "Starting Backend..."
cd backend
mvn spring-boot:run &
BACKEND_PID=$!

sleep 10

echo "Starting Frontend..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo "Both services are running"
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Backend: http://localhost:8080"
echo "Frontend: http://localhost:5173"

wait
```

---

## Part 7: API Endpoints Reference

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Platforms
- `GET /api/settings/platforms` - Get all platforms
- `POST /api/settings/connect/{platform}` - Connect platform
- `DELETE /api/settings/disconnect/{platform}` - Disconnect platform

### Posts
- `POST /api/posts` - Create new post
- `GET /api/posts` - Get all user posts
- `GET /api/posts/{id}` - Get specific post

---

## Part 8: Environment Variables

### Backend (`application.properties`)
```properties
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/crossposter_db}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:password}
jwt.secret=${JWT_SECRET:your-secret-key}
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:8080/api
```

---

## Part 9: Production Deployment

### Backend
```bash
# Build JAR
mvn clean package -DskipTests

# Run with production profile
java -jar target/crossposter-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

### Frontend
```bash
# Build for production
npm run build

# The build files will be in frontend/dist
# Deploy to any static hosting (Netlify, Vercel, etc.)
```

---

## Quick Start Commands

```bash
# 1. Setup Database
mysql -u root -p -e "CREATE DATABASE crossposter_db;"
mysql -u root -p crossposter_db < backend/database/schema.sql

# 2. Start Backend
cd backend
mvn spring-boot:run

# 3. Start Frontend (in new terminal)
cd frontend
npm install
npm run dev

# 4. Open browser
# http://localhost:5173
```

---

## Support

If you encounter any issues:
1. Check the console logs (both backend and frontend)
2. Verify all services are running
3. Check database connections
4. Review the troubleshooting section above

Happy coding! 🚀
