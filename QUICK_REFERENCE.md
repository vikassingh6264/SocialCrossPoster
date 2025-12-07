# Quick Reference Guide

## Essential Commands

### Backend
```bash
# Start backend
cd backend
mvn spring-boot:run

# Build
mvn clean install

# Run tests
mvn test
```

### Frontend
```bash
# Start frontend
cd frontend
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Database
```bash
# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE crossposter;

# Show tables
USE crossposter;
SHOW TABLES;

# View users
SELECT * FROM users;

# View posts
SELECT * FROM posts;
```

---

## Default Ports

- **Backend**: http://localhost:8080
- **Frontend**: http://localhost:5173
- **MySQL**: localhost:3306

---

## Environment Variables

### Backend (`application.properties`)
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
openai.api.key=YOUR_OPENAI_KEY
jwt.secret=YOUR_JWT_SECRET
```

### Frontend (`.env`)
```
VITE_API_BASE_URL=http://localhost:8080
```

---

## API Quick Reference

### Auth
```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Posts (with token)
```bash
# Create post
curl -X POST http://localhost:8080/api/posts \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"text":"My post","platforms":["TWITTER","LINKEDIN"],"isScheduled":false}'

# Get posts
curl -X GET http://localhost:8080/api/posts \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Common Issues & Solutions

### "Port 8080 already in use"
```properties
# Change in application.properties
server.port=8081
```

### "Access denied for user 'root'"
```properties
# Update in application.properties
spring.datasource.password=YOUR_ACTUAL_PASSWORD
```

### "OpenAI API error"
```properties
# Verify key in application.properties
openai.api.key=sk-...
```

### Frontend can't connect to backend
```bash
# Check backend is running
curl http://localhost:8080/api/auth/login

# Check .env file
cat frontend/.env
```

---

## File Locations

### Configuration
- Backend config: `backend/src/main/resources/application.properties`
- Frontend config: `frontend/.env`
- Database schema: `backend/database/schema.sql`

### Main Files
- Main backend class: `backend/src/main/java/com/crossposter/CrossPosterApplication.java`
- Main frontend file: `frontend/src/main.jsx`
- Routing: `frontend/src/routes/AppRoutes.jsx`

### Services
- AI Content: `backend/src/main/java/com/crossposter/service/AiContentService.java`
- Post Service: `backend/src/main/java/com/crossposter/service/PostService.java`
- Scheduler: `backend/src/main/java/com/crossposter/scheduler/PostScheduler.java`

---

## Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can connect platforms in Settings
- [ ] Can create immediate post
- [ ] Can create scheduled post
- [ ] Can view post history
- [ ] Posts show correct status
- [ ] AI generates platform-specific content

---

## Platform Values

```
TWITTER
LINKEDIN
INSTAGRAM
```

## Post Status Values

```
PENDING  - Waiting to post
POSTED   - Successfully posted
FAILED   - Failed to post
```

---

## Useful MySQL Queries

```sql
-- View all users
SELECT id, name, email, created_at FROM users;

-- View connected platforms
SELECT u.name, usa.platform, usa.connected_at 
FROM users u 
JOIN user_social_accounts usa ON u.id = usa.user_id;

-- View all posts with status
SELECT p.id, u.name, p.original_text, p.is_scheduled, p.created_at
FROM posts p
JOIN users u ON p.user_id = u.id
ORDER BY p.created_at DESC;

-- View platform post status
SELECT p.id, pp.platform, pp.status, pp.posted_at
FROM posts p
JOIN platform_posts pp ON p.id = pp.post_id
ORDER BY p.created_at DESC;

-- Count posts by status
SELECT pp.platform, pp.status, COUNT(*) as count
FROM platform_posts pp
GROUP BY pp.platform, pp.status;
```

---

## Scheduler Control

```properties
# Disable scheduler
scheduler.enabled=false

# Change check frequency (milliseconds)
scheduler.fixed-rate=30000  # 30 seconds
scheduler.fixed-rate=120000 # 2 minutes
```

---

## Production Checklist

- [ ] Change JWT secret to strong random value
- [ ] Update CORS to production domain
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS
- [ ] Set up database backups
- [ ] Configure proper logging
- [ ] Add rate limiting
- [ ] Set up monitoring
- [ ] Use production MySQL configuration
- [ ] Minify frontend build
- [ ] Add error tracking (e.g., Sentry)

---

## Getting Help

1. **Setup Issues**: See [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. **API Questions**: See [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. **Application Logs**: Check console output
4. **Database Issues**: Check MySQL logs

---

## Quick Links

- OpenAI Platform: https://platform.openai.com/
- Twitter Developer: https://developer.twitter.com/
- LinkedIn Developer: https://www.linkedin.com/developers/
- Facebook Developer: https://developers.facebook.com/
- Spring Boot Docs: https://spring.io/projects/spring-boot
- React Docs: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/
