# Social Media Cross-Poster - Demo Instructions

This is a **localStorage-based demo** that runs entirely in your browser. No backend or database setup required!

## Quick Start

1. **Install and Run**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. **Open Browser**: Navigate to `http://localhost:5173`

3. **Try It Out**:
   - Register a new account
   - Login with your credentials
   - Connect/disconnect social platforms (Twitter, LinkedIn, Instagram)
   - See real-time status updates with visual indicators (✅/❌)

## Features Demonstrated

✅ **User Registration**
- Name, email, and password validation
- Duplicate email detection
- Password encryption (simulated)

✅ **User Authentication**
- Login with email and password
- JWT token generation (simulated)
- Protected routes

✅ **Platform Management**
- View all platforms with connection status
- Connect platforms with simulated OAuth
- Disconnect platforms
- Visual indicators (green ✅ for connected, red ❌ for disconnected)

✅ **Responsive Design**
- Works on desktop, tablet, and mobile
- Clean Tailwind CSS styling

## Data Storage

All data is stored in your browser's **localStorage**:
- `crossposter_users` - User accounts
- `crossposter_platforms` - Platform connections
- `token` - Current user's JWT token
- `user` - Current user's profile

## Reset Demo

To clear all data and start fresh:
1. Open browser DevTools (F12)
2. Go to Application/Storage tab
3. Clear localStorage
4. Refresh the page

Or run this in the browser console:
```javascript
localStorage.clear()
```

## Architecture

```
Browser
  ↓
React Frontend (Port 5173)
  ↓
LocalStorage Service
  ↓
Browser LocalStorage
```

## Future Enhancements

This demo can be easily upgraded to use the full backend:
- Replace `localStorageService` with API calls
- Start the Spring Boot backend
- Connect to MySQL database
- All frontend components remain the same!

## Notes

- This is a **demo/prototype** version
- Password hashing is simulated (not secure)
- JWT tokens are simulated (not cryptographically signed)
- For production, use the full backend with MySQL
