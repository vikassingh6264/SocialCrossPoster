# Quick Start Guide - Social Media Cross-Poster

Get up and running in 5 minutes!

## Prerequisites
- Java 17+
- Maven 3.6+
- Node.js 16+
- MySQL 8.0+

## Step 1: Database Setup (2 minutes)

```bash
# Create database
mysql -u root -p -e "CREATE DATABASE crossposter_db;"

# Run schema
mysql -u root -p crossposter_db < backend/database/schema.sql
```

## Step 2: Configure Backend (1 minute)

Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

## Step 3: Install Frontend Dependencies (1 minute)

```bash
cd frontend
npm install
```

## Step 4: Start Everything (1 minute)

### Windows:
```bash
# Double-click or run:
start-all.bat
```

### Linux/Mac:
```bash
chmod +x start-all.sh
./start-all.sh
```

### Manual Start:
```bash
# Terminal 1 - Backend
cd backend
mvn spring-boot:run

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Step 5: Open Application

Open your browser and go to: **http://localhost:5173**

## Default Test Account

You can create a new account or use localStorage mode (already configured).

## Switching Between Demo and Real Backend

Edit `frontend/.env`:

```env
# Demo mode (uses localStorage)
VITE_USE_LOCAL_STORAGE=true

# Real backend mode
VITE_USE_LOCAL_STORAGE=false
```

## Troubleshooting

### Port Already in Use
- Backend (8080): Change in `application.properties`
- Frontend (5173): Change in `vite.config.js`

### Database Connection Failed
- Check MySQL is running: `mysql -u root -p`
- Verify credentials in `application.properties`

### Build Errors
```bash
# Backend
cd backend
mvn clean install

# Frontend
cd frontend
rm -rf node_modules
npm install
```

## Next Steps

1. Register a new account
2. Connect social media platforms in Settings
3. Create your first post
4. View post history

For detailed documentation, see [RUNNING_GUIDE.md](RUNNING_GUIDE.md)

## Mobile Testing

The application is fully responsive! Test on:
- Desktop browsers
- Mobile browsers
- Tablet devices

Enjoy! 🚀
