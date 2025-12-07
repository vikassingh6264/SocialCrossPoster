# LocalStorage Data Structure

This document describes how data is stored in browser localStorage for the demo version.

## Storage Keys

### 1. `crossposter_users`
Stores all registered users.

**Structure:**
```json
[
  {
    "id": 1670000000000,
    "name": "John Doe",
    "email": "john@example.com",
    "password": "aGFzaGVkX3Bhc3N3b3Jk",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

### 2. `crossposter_platforms`
Stores all platform connections for all users.

**Structure:**
```json
[
  {
    "id": 1670000000001,
    "userId": 1670000000000,
    "platform": "TWITTER",
    "accessToken": "dummy_access_token_abc123",
    "refreshToken": "dummy_refresh_token_xyz789",
    "connectedAt": "2024-01-15T10:35:00.000Z"
  },
  {
    "id": 1670000000002,
    "userId": 1670000000000,
    "platform": "LINKEDIN",
    "accessToken": "dummy_access_token_def456",
    "refreshToken": "dummy_refresh_token_uvw012",
    "connectedAt": "2024-01-15T10:36:00.000Z"
  }
]
```

### 3. `token`
Stores the current user's JWT token (simulated).

**Structure:**
```json
"eyJ1c2VySWQiOjE2NzAwMDAwMDAwMDAsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSIsImV4cCI6MTY3MDA4NjQwMDAwMH0="
```

**Decoded:**
```json
{
  "userId": 1670000000000,
  "email": "john@example.com",
  "exp": 1670086400000
}
```

### 4. `user`
Stores the current user's profile information.

**Structure:**
```json
{
  "userId": 1670000000000,
  "name": "John Doe",
  "email": "john@example.com"
}
```

## Platform Types

The system supports three platforms:
- `TWITTER`
- `LINKEDIN`
- `INSTAGRAM`

## Viewing Data

To view the data in your browser:

1. Open DevTools (F12)
2. Go to Application/Storage tab
3. Expand "Local Storage"
4. Click on your domain
5. View the keys and values

## Clearing Data

To reset the demo:

**Option 1: Clear All**
```javascript
localStorage.clear()
```

**Option 2: Clear Specific Keys**
```javascript
localStorage.removeItem('crossposter_users')
localStorage.removeItem('crossposter_platforms')
localStorage.removeItem('token')
localStorage.removeItem('user')
```

## Security Notes

⚠️ **This is a demo implementation only!**

- Passwords are base64 encoded, NOT securely hashed
- JWT tokens are NOT cryptographically signed
- Data is visible in browser DevTools
- No server-side validation
- Not suitable for production use

For production, use the full backend with:
- BCrypt password hashing
- Cryptographically signed JWT tokens
- Server-side validation
- MySQL database
- HTTPS encryption
