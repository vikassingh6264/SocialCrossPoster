# Social Media Cross-Poster API Documentation

## Base URL
```
http://localhost:8080
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `201 Created`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Error Responses:**
- `409 Conflict` - Email already exists
- `400 Bad Request` - Validation errors

---

### 2. Login User
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Error Responses:**
- `401 Unauthorized` - Invalid credentials
- `400 Bad Request` - Validation errors

---

## Settings Endpoints

### 3. Get Connected Platforms
**GET** `/api/settings/platforms`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
[
  {
    "platform": "TWITTER",
    "connected": true,
    "connectedAt": "2024-01-15T10:30:00"
  },
  {
    "platform": "LINKEDIN",
    "connected": false,
    "connectedAt": null
  },
  {
    "platform": "INSTAGRAM",
    "connected": false,
    "connectedAt": null
  }
]
```

**Error Responses:**
- `401 Unauthorized` - Invalid or missing token

---

### 4. Connect Platform
**POST** `/api/settings/connect/{platform}`

**Path Parameters:**
- `platform`: TWITTER | LINKEDIN | INSTAGRAM

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "platform": "TWITTER",
  "connected": true,
  "connectedAt": "2024-01-15T10:35:00"
}
```

**Error Responses:**
- `409 Conflict` - Platform already connected
- `400 Bad Request` - Invalid platform name
- `401 Unauthorized` - Invalid or missing token

---

### 5. Disconnect Platform
**DELETE** `/api/settings/disconnect/{platform}`

**Path Parameters:**
- `platform`: TWITTER | LINKEDIN | INSTAGRAM

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "platform": "TWITTER",
  "connected": false,
  "connectedAt": null
}
```

**Error Responses:**
- `404 Not Found` - Platform not connected
- `400 Bad Request` - Invalid platform name
- `401 Unauthorized` - Invalid or missing token

---

## Post Endpoints

### 6. Create Post
**POST** `/api/posts`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body (Post Now):**
```json
{
  "text": "This is my post content that will be optimized for each platform!",
  "mediaUrl": "https://example.com/image.jpg",
  "platforms": ["TWITTER", "LINKEDIN", "INSTAGRAM"],
  "isScheduled": false,
  "scheduledTime": null
}
```

**Request Body (Scheduled Post):**
```json
{
  "text": "This post will be published later",
  "mediaUrl": null,
  "platforms": ["TWITTER", "LINKEDIN"],
  "isScheduled": true,
  "scheduledTime": "2024-01-20T15:30:00"
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "originalText": "This is my post content...",
  "mediaUrl": "https://example.com/image.jpg",
  "isScheduled": false,
  "scheduledTime": null,
  "createdAt": "2024-01-15T10:40:00",
  "platformPosts": [
    {
      "platform": "TWITTER",
      "platformText": "This is my post content optimized for Twitter! 🚀 #socialmedia",
      "status": "POSTED",
      "postedAt": "2024-01-15T10:40:05",
      "errorMessage": null
    },
    {
      "platform": "LINKEDIN",
      "platformText": "This is my post content that will be optimized for each platform. Professional insights on social media management.",
      "status": "POSTED",
      "postedAt": "2024-01-15T10:40:06",
      "errorMessage": null
    },
    {
      "platform": "INSTAGRAM",
      "platformText": "This is my post content! 📱✨ #socialmedia #content #digital #marketing",
      "status": "POSTED",
      "postedAt": "2024-01-15T10:40:07",
      "errorMessage": null
    }
  ]
}
```

**Error Responses:**
- `400 Bad Request` - Validation errors (missing text, no platforms selected, etc.)
- `401 Unauthorized` - Invalid or missing token

---

### 7. Get All User Posts
**GET** `/api/posts`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
[
  {
    "id": 2,
    "originalText": "Another post",
    "mediaUrl": null,
    "isScheduled": true,
    "scheduledTime": "2024-01-20T15:30:00",
    "createdAt": "2024-01-15T11:00:00",
    "platformPosts": [
      {
        "platform": "TWITTER",
        "platformText": "Another post optimized for Twitter",
        "status": "PENDING",
        "postedAt": null,
        "errorMessage": null
      }
    ]
  },
  {
    "id": 1,
    "originalText": "This is my post content...",
    "mediaUrl": "https://example.com/image.jpg",
    "isScheduled": false,
    "scheduledTime": null,
    "createdAt": "2024-01-15T10:40:00",
    "platformPosts": [...]
  }
]
```

**Error Responses:**
- `401 Unauthorized` - Invalid or missing token

---

### 8. Get Single Post
**GET** `/api/posts/{id}`

**Path Parameters:**
- `id`: Post ID

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "originalText": "This is my post content...",
  "mediaUrl": "https://example.com/image.jpg",
  "isScheduled": false,
  "scheduledTime": null,
  "createdAt": "2024-01-15T10:40:00",
  "platformPosts": [...]
}
```

**Error Responses:**
- `404 Not Found` - Post not found or doesn't belong to user
- `401 Unauthorized` - Invalid or missing token

---

## Post Status Values

- `PENDING` - Post is waiting to be published (scheduled or in queue)
- `POSTED` - Post was successfully published to the platform
- `FAILED` - Post failed to publish (check errorMessage for details)

---

## Platform Values

- `TWITTER` - Twitter/X
- `LINKEDIN` - LinkedIn
- `INSTAGRAM` - Instagram

---

## Error Response Format

All error responses follow this format:
```json
{
  "timestamp": "2024-01-15T10:40:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed: text is required",
  "path": "/api/posts"
}
```

---

## Notes

1. **AI Content Generation**: When creating a post, the original text is automatically converted to platform-specific versions using OpenAI API.

2. **Scheduled Posts**: Posts with `isScheduled: true` are processed by a background scheduler that runs every minute.

3. **Platform Connections**: Users must connect platforms in Settings before posting to them. Attempting to post to an unconnected platform will result in a FAILED status.

4. **Media URLs**: Currently accepts media URLs. File upload functionality can be added later.

5. **Token Expiration**: JWT tokens expire after 24 hours. Users must login again after expiration.
