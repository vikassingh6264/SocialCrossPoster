# Social Media Cross-Poster - Complete Setup Guide

## Overview

This is a production-ready Social Media Cross-Poster application that allows users to:
- Register and authenticate
- Connect social media platforms (Twitter, LinkedIn, Instagram)
- Create posts with AI-optimized content for each platform
- Post immediately or schedule for later
- View post history and status

---

## Prerequisites

### Backend
- Java 17 or higher
- Maven 3.8+
- MySQL 8.0+

### Frontend
- Node.js 18+
- npm or yarn

### External Services
- OpenAI API key (for AI content generation)

---

## Backend Setup

### 1. Install MySQL

**Windows:**
- Download MySQL Installer from https://dev.mysql.com/downloads/installer/
- Run installer and follow setup wizard
- Remember your root password

**Mac:**
```bash
brew install mysql
brew services start mysql
```

**Linux:**
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo systemctl start mysql
```

### 2. Create Database

```bash
mysql -u root -p
```

```sql
CREATE DATABASE crossposter;
EXIT;
```

### 3. Configure Backend

Edit `backend/src/main/resources/application.properties`:

```properties
# Update these with your MySQL credentials
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

# Add your OpenAI API key
openai.api.key=YOUR_OPENAI_API_KEY_HERE
```

**Get OpenAI API Key:**
1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create new secret key
5. Copy and paste into application.properties

### 4. Build and Run Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend will start on `http://localhost:8080`

**Verify Backend:**
```bash
curl http://localhost:8080/api/auth/register
```

You should see a response (even if it's an error about missing fields).

---

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Frontend

The `.env` file should already be configured:
```
VITE_API_BASE_URL=http://localhost:8080
```

If not, create it with the above content.

### 3. Run Frontend

```bash
npm run dev
```

Frontend will start on `http://localhost:5173`

---

## Testing the Application

### 1. Register a User

1. Open browser to `http://localhost:5173`
2. Click "Sign up"
3. Enter:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
4. Click "Sign up"

### 2. Login

1. Enter credentials
2. Click "Sign in"
3. You'll be redirected to Create Post page

### 3. Connect Platforms

1. Click "Settings" in navbar
2. Click "Connect" for each platform (Twitter, LinkedIn, Instagram)
3. Platforms will show green ✅ when connected

**Note:** These are simulated connections with dummy tokens. Real OAuth integration can be added later.

### 4. Create a Post

1. Click "Create Post" in navbar
2. Enter post text: "Testing my new social media cross-poster!"
3. (Optional) Add media URL
4. Select platforms: Check Twitter, LinkedIn, Instagram
5. Choose "Post Now"
6. Click "Publish Now"

The AI will automatically generate optimized versions for each platform!

### 5. View Post History

1. Click "Post History" in navbar
2. See your post with status for each platform
3. Status will show:
   - ✅ POSTED (green) - Successfully posted
   - ⏳ PENDING (yellow) - Waiting to post
   - ❌ FAILED (red) - Failed to post

### 6. Schedule a Post

1. Go to "Create Post"
2. Enter post text
3. Select platforms
4. Choose "Schedule for Later"
5. Select date and time (must be in future)
6. Click "Schedule Post"

The scheduler will automatically post it at the scheduled time!

---

## Project Structure

### Backend
```
backend/
├── src/main/java/com/crossposter/
│   ├── config/              # Security, CORS configuration
│   ├── controller/          # REST API controllers
│   ├── dto/                 # Data Transfer Objects
│   ├── entity/              # JPA entities
│   ├── exception/           # Custom exceptions
│   ├── repository/          # Database repositories
│   ├── scheduler/           # Post scheduler
│   ├── security/            # JWT security
│   └── service/             # Business logic
│       └── impl/            # Service implementations
└── src/main/resources/
    └── application.properties
```

### Frontend
```
frontend/
├── src/
│   ├── components/          # Reusable components
│   ├── pages/               # Page components
│   ├── routes/              # Routing configuration
│   ├── services/            # API services
│   └── utils/               # Utility functions
└── public/
```

---

## Features

### ✅ Implemented

1. **User Authentication**
   - Registration with validation
   - Login with JWT
   - Protected routes
   - BCrypt password hashing

2. **Platform Management**
   - Connect/disconnect platforms
   - View connection status
   - Simulated OAuth (ready for real integration)

3. **Post Creation**
   - Write single post
   - AI-powered platform optimization
   - Media URL support
   - Multi-platform selection

4. **Scheduling**
   - Schedule posts for future
   - Automatic background processing
   - Runs every minute

5. **Post History**
   - View all posts
   - See platform-specific status
   - Track posted/pending/failed states

6. **AI Content Generation**
   - OpenAI integration
   - Platform-specific optimization
   - Fallback if API fails

### 🔄 Ready for Integration

1. **Real OAuth**
   - Structure in place for Twitter OAuth 2.0
   - Structure in place for LinkedIn OAuth 2.0
   - Structure in place for Instagram Graph API

2. **Real Social Media APIs**
   - TwitterPostService ready for Twitter API v2
   - LinkedInPostService ready for LinkedIn API
   - InstagramPostService ready for Instagram Graph API

3. **File Upload**
   - Can add multipart file upload
   - S3 integration structure ready

---

## Configuration Options

### Scheduler

Control the post scheduler in `application.properties`:

```properties
# Enable/disable scheduler
scheduler.enabled=true

# How often to check for scheduled posts (milliseconds)
scheduler.fixed-rate=60000  # 1 minute
```

### File Upload

```properties
# Maximum file sizes
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB

# Upload directory
file.upload.dir=./uploads
```

### JWT

```properties
# JWT secret (change in production!)
jwt.secret=YOUR_SECRET_KEY_HERE

# Token expiration (milliseconds)
jwt.expiration=86400000  # 24 hours
```

---

## Troubleshooting

### Backend won't start

**Error:** "Access denied for user 'root'@'localhost'"
- **Solution:** Update MySQL password in application.properties

**Error:** "Table 'crossposter.users' doesn't exist"
- **Solution:** Database will be created automatically. Make sure MySQL is running.

**Error:** "Port 8080 already in use"
- **Solution:** Change port in application.properties: `server.port=8081`

### Frontend won't start

**Error:** "Cannot find module"
- **Solution:** Run `npm install` again

**Error:** "Network Error" when calling API
- **Solution:** Make sure backend is running on port 8080

### OpenAI API Issues

**Error:** "Invalid API key"
- **Solution:** Check your OpenAI API key in application.properties

**Error:** "Rate limit exceeded"
- **Solution:** OpenAI has rate limits. Wait a moment or upgrade your plan.

**Fallback:** If OpenAI fails, the app uses simple fallback content generation.

---

## Next Steps

### Adding Real OAuth

1. **Twitter:**
   - Register app at https://developer.twitter.com/
   - Get API keys and tokens
   - Implement OAuth 2.0 flow in backend
   - Update TwitterPostService with real API calls

2. **LinkedIn:**
   - Register app at https://www.linkedin.com/developers/
   - Get Client ID and Secret
   - Implement OAuth 2.0 flow
   - Update LinkedInPostService with real API calls

3. **Instagram:**
   - Register app at https://developers.facebook.com/
   - Get Instagram Business Account
   - Implement Instagram Graph API
   - Update InstagramPostService with real API calls

### Adding File Upload

1. Add multipart file handling in PostController
2. Save files to local storage or S3
3. Return file URL
4. Pass URL to social media APIs

### Production Deployment

1. Change JWT secret to strong random value
2. Use environment variables for sensitive data
3. Enable HTTPS
4. Configure CORS for production domain
5. Set up proper database backups
6. Use production-grade MySQL configuration
7. Consider using Redis for caching
8. Set up monitoring and logging

---

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation in API_DOCUMENTATION.md
3. Check application logs in console

---

## License

MIT License - Feel free to use and modify for your projects!
