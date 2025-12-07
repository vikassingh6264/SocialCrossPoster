# 🚀 Social Media Cross-Poster - Full Production Application

A complete, production-ready Social Media Cross-Poster application that allows users to create, optimize, and publish content across multiple social media platforms.

![Mobile Responsive](https://img.shields.io/badge/Mobile-Responsive-success) ![8 Platforms](https://img.shields.io/badge/Platforms-8-blue) ![Rose Gold Theme](https://img.shields.io/badge/Theme-Rose%20Gold-ff69b4)

## 🎯 Quick Start (One Command!)

**Windows:**
```bash
start-all.bat
```

**Linux/Mac:**
```bash
chmod +x start-all.sh && ./start-all.sh
```

Then open: **http://localhost:5173** 🎉

---

## Overview

This application provides a comprehensive solution for social media management:
- **User Authentication** - Secure registration and login with JWT
- **8 Platform Support** - Twitter, LinkedIn, Instagram, Facebook, TikTok, YouTube, Pinterest, Threads
- **AI-Powered Content** - Automatically optimize posts for each platform using OpenAI
- **Post Scheduling** - Schedule posts for future publication
- **Post History** - Track all posts and their status across platforms
- **Real-time Status** - Monitor posting success/failure for each platform
- **📱 Mobile Responsive** - Works perfectly on all devices
- **🎨 Beautiful UI** - Rose gold gradient theme with glassmorphism

## Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS
- React Router v6
- Axios for API calls

### Backend
- Java 17
- Spring Boot 3.2
- Spring Security + JWT
- Spring Data JPA (Hibernate)
- MySQL 8.0
- Spring Scheduler
- WebClient for external APIs
- Maven

### External Services
- OpenAI API (GPT-3.5-turbo) for content optimization
- Ready for Twitter API v2
- Ready for LinkedIn API
- Ready for Instagram Graph API

## Quick Start

### Prerequisites
- Java 17+
- Maven 3.8+
- MySQL 8.0+
- Node.js 18+
- OpenAI API key

### 1. Setup MySQL Database

```bash
mysql -u root -p
```

```sql
CREATE DATABASE crossposter;
EXIT;
```

### 2. Configure Backend

Edit `backend/src/main/resources/application.properties`:

```properties
# Update MySQL credentials
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

# Add OpenAI API key
openai.api.key=YOUR_OPENAI_API_KEY
```

### 3. Start Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

### 4. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

### 5. Test the Application

1. Open `http://localhost:5173`
2. Register a new account
3. Connect platforms in Settings
4. Create your first post!

📖 **For detailed setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)**

## Features

### ✅ Core Features

1. **User Authentication**
   - Secure registration and login
   - JWT-based authentication
   - BCrypt password hashing
   - Protected routes

2. **Platform Management**
   - Connect/disconnect social platforms
   - View connection status
   - Simulated OAuth (ready for real integration)

3. **AI-Powered Post Creation**
   - Write once, optimize for each platform
   - OpenAI GPT-3.5-turbo integration
   - Platform-specific content generation:
     - Twitter: Concise, engaging (max 280 chars)
     - LinkedIn: Professional tone
     - Instagram: Casual with emojis and hashtags

4. **Post Scheduling**
   - Post immediately or schedule for later
   - Background scheduler (runs every minute)
   - Automatic publishing at scheduled time

5. **Post History & Tracking**
   - View all posts
   - Track status per platform (Pending/Posted/Failed)
   - See posting timestamps
   - Error messages for failed posts

6. **Responsive UI**
   - Clean, modern design with Tailwind CSS
   - Mobile-friendly
   - Intuitive navigation

### 🔄 Ready for Production Integration

- **Real OAuth**: Structure in place for Twitter, LinkedIn, Instagram OAuth
- **Real Social APIs**: Service layer ready for actual API integration
- **File Upload**: Can easily add multipart file upload
- **AWS S3**: Structure ready for cloud storage

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Settings (Protected)
- `GET /api/settings/platforms` - Get connected platforms
- `POST /api/settings/connect/{platform}` - Connect platform
- `DELETE /api/settings/disconnect/{platform}` - Disconnect platform

### Posts (Protected)
- `POST /api/posts` - Create new post (immediate or scheduled)
- `GET /api/posts` - Get all user posts
- `GET /api/posts/{id}` - Get specific post

📖 **For complete API documentation, see [API_DOCUMENTATION.md](API_DOCUMENTATION.md)**

## Project Structure

```
.
├── backend/                           # Spring Boot backend
│   ├── src/main/java/com/crossposter/
│   │   ├── config/                   # Security, CORS config
│   │   ├── controller/               # REST controllers
│   │   ├── dto/                      # Data Transfer Objects
│   │   ├── entity/                   # JPA entities
│   │   ├── exception/                # Custom exceptions
│   │   ├── repository/               # Database repositories
│   │   ├── scheduler/                # Post scheduler
│   │   ├── security/                 # JWT security
│   │   └── service/                  # Business logic
│   │       └── impl/                 # Service implementations
│   └── database/schema.sql           # Database schema
│
├── frontend/                          # React frontend
│   ├── src/
│   │   ├── components/               # Reusable components
│   │   ├── pages/                    # Page components
│   │   ├── routes/                   # Routing
│   │   ├── services/                 # API services
│   │   └── utils/                    # Utilities
│   └── package.json
│
├── API_DOCUMENTATION.md              # Complete API docs
├── SETUP_GUIDE.md                    # Detailed setup guide
└── README.md                         # This file
```

## Database Schema

```sql
users
├── id (PK)
├── name
├── email (unique)
├── password (BCrypt)
└── created_at

user_social_accounts
├── id (PK)
├── user_id (FK)
├── platform (ENUM)
├── access_token
├── refresh_token
└── connected_at

posts
├── id (PK)
├── user_id (FK)
├── original_text
├── media_url
├── is_scheduled
├── scheduled_time
└── created_at

platform_posts
├── id (PK)
├── post_id (FK)
├── platform (ENUM)
├── platform_text
├── status (ENUM: PENDING/POSTED/FAILED)
├── posted_at
└── error_message
```

## Security

- **Authentication**: JWT tokens with 24-hour expiration
- **Password Hashing**: BCrypt with work factor 10+
- **Protected Routes**: All user data endpoints require authentication
- **CORS**: Configured for development (update for production)
- **Input Validation**: Bean validation on all DTOs

## Configuration

Key configuration options in `application.properties`:

```properties
# OpenAI
openai.api.key=YOUR_KEY
openai.model=gpt-3.5-turbo

# Scheduler
scheduler.enabled=true
scheduler.fixed-rate=60000  # Check every minute

# File Upload
spring.servlet.multipart.max-file-size=10MB
file.upload.dir=./uploads

# JWT
jwt.secret=YOUR_SECRET
jwt.expiration=86400000  # 24 hours
```

## Next Steps

### Adding Real OAuth

The application is structured to easily integrate real OAuth:

1. **Twitter OAuth 2.0**
   - Register app at developer.twitter.com
   - Implement OAuth flow in backend
   - Update TwitterPostService with Twitter API v2

2. **LinkedIn OAuth 2.0**
   - Register app at linkedin.com/developers
   - Implement OAuth flow
   - Update LinkedInPostService with LinkedIn API

3. **Instagram Graph API**
   - Register app at developers.facebook.com
   - Get Instagram Business Account
   - Update InstagramPostService with Graph API

### Adding File Upload

1. Add multipart file handling in controller
2. Save to local storage or AWS S3
3. Return file URL for social media APIs

## Documentation

- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete setup instructions
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Full API reference
- **[DEMO.md](DEMO.md)** - Demo version instructions (localStorage)

## Troubleshooting

**Backend won't start?**
- Check MySQL is running
- Verify credentials in application.properties
- Ensure port 8080 is available

**Frontend errors?**
- Run `npm install` again
- Check backend is running on port 8080
- Verify VITE_API_BASE_URL in .env

**OpenAI errors?**
- Verify API key in application.properties
- Check OpenAI account has credits
- App has fallback if OpenAI fails

## License

MIT License - Free to use and modify for your projects!

## Support

For detailed help:
1. Check [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. Check application logs in console
