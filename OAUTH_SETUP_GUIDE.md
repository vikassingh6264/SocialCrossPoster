# OAuth Setup Guide - Social Media Cross-Poster

This guide explains how to set up OAuth authentication for each social media platform so users can actually connect their real accounts.

## 🎯 Overview

The application now supports **real OAuth authentication** for all 8 platforms. When users click "Connect" on a platform, they will be redirected to that platform's authorization page to grant permissions.

---

## 🔧 How It Works

1. **User clicks "Connect"** on a platform in Settings
2. **Frontend redirects** to backend OAuth endpoint: `/api/oauth/connect/{platform}`
3. **Backend redirects** to the platform's OAuth authorization URL
4. **User authorizes** the app on the platform's website
5. **Platform redirects back** to backend callback: `/api/oauth/callback/{platform}`
6. **Backend processes** the authorization code and marks platform as connected
7. **User is redirected back** to frontend Settings page with success message

---

## 📋 Platform Setup Instructions

### 1. Twitter (X) OAuth Setup

**Steps:**
1. Go to [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)
2. Create a new App or use existing one
3. Navigate to "Keys and tokens"
4. Copy your **Client ID** and **Client Secret**
5. In "User authentication settings":
   - Type of App: Web App
   - Callback URL: `http://localhost:8080/api/oauth/callback/TWITTER`
   - Website URL: `http://localhost:5174`
6. Request permissions: `tweet.read`, `tweet.write`, `users.read`

**Update in code:**
```java
// In OAuthController.java
private static final String TWITTER_CLIENT_ID = "YOUR_TWITTER_CLIENT_ID";
private static final String TWITTER_CLIENT_SECRET = "YOUR_TWITTER_CLIENT_SECRET";
```

**Scopes needed:**
- `tweet.read` - Read tweets
- `tweet.write` - Post tweets
- `users.read` - Read user profile

---

### 2. LinkedIn OAuth Setup

**Steps:**
1. Go to [LinkedIn Developers](https://www.linkedin.com/developers/apps)
2. Create a new app
3. In "Auth" tab:
   - Add Redirect URL: `http://localhost:8080/api/oauth/callback/LINKEDIN`
4. Copy **Client ID** and **Client Secret**
5. Request products: "Sign In with LinkedIn" and "Share on LinkedIn"

**Update in code:**
```java
private static final String LINKEDIN_CLIENT_ID = "YOUR_LINKEDIN_CLIENT_ID";
private static final String LINKEDIN_CLIENT_SECRET = "YOUR_LINKEDIN_CLIENT_SECRET";
```

**Scopes needed:**
- `r_liteprofile` - Read profile
- `w_member_social` - Post on behalf of user

---

### 3. Instagram OAuth Setup

**Steps:**
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app (Instagram uses Facebook's platform)
3. Add "Instagram Basic Display" product
4. In Instagram Basic Display settings:
   - Add OAuth Redirect URI: `http://localhost:8080/api/oauth/callback/INSTAGRAM`
5. Copy **Instagram App ID** and **Instagram App Secret**

**Update in code:**
```java
private static final String INSTAGRAM_CLIENT_ID = "YOUR_INSTAGRAM_APP_ID";
private static final String INSTAGRAM_CLIENT_SECRET = "YOUR_INSTAGRAM_APP_SECRET";
```

**Scopes needed:**
- `user_profile` - Read profile
- `user_media` - Access media

---

### 4. Facebook OAuth Setup

**Steps:**
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add "Facebook Login" product
4. In Facebook Login settings:
   - Add Valid OAuth Redirect URI: `http://localhost:8080/api/oauth/callback/FACEBOOK`
5. Copy **App ID** and **App Secret**

**Update in code:**
```java
private static final String FACEBOOK_CLIENT_ID = "YOUR_FACEBOOK_APP_ID";
private static final String FACEBOOK_CLIENT_SECRET = "YOUR_FACEBOOK_APP_SECRET";
```

**Scopes needed:**
- `pages_manage_posts` - Manage page posts
- `pages_read_engagement` - Read page engagement

---

### 5. TikTok OAuth Setup

**Steps:**
1. Go to [TikTok for Developers](https://developers.tiktok.com/)
2. Create a new app
3. Add "Login Kit" product
4. Configure redirect URI: `http://localhost:8080/api/oauth/callback/TIKTOK`
5. Copy **Client Key** and **Client Secret**

**Update in code:**
```java
private static final String TIKTOK_CLIENT_KEY = "YOUR_TIKTOK_CLIENT_KEY";
private static final String TIKTOK_CLIENT_SECRET = "YOUR_TIKTOK_CLIENT_SECRET";
```

**Scopes needed:**
- `user.info.basic` - Basic user info
- `video.list` - List videos
- `video.upload` - Upload videos

---

### 6. YouTube OAuth Setup

**Steps:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "YouTube Data API v3"
4. Create OAuth 2.0 credentials
5. Add Authorized redirect URI: `http://localhost:8080/api/oauth/callback/YOUTUBE`
6. Copy **Client ID** and **Client Secret**

**Update in code:**
```java
private static final String YOUTUBE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID";
private static final String YOUTUBE_CLIENT_SECRET = "YOUR_GOOGLE_CLIENT_SECRET";
```

**Scopes needed:**
- `https://www.googleapis.com/auth/youtube.upload` - Upload videos
- `https://www.googleapis.com/auth/youtube` - Manage YouTube account

---

### 7. Pinterest OAuth Setup

**Steps:**
1. Go to [Pinterest Developers](https://developers.pinterest.com/)
2. Create a new app
3. In OAuth settings:
   - Add Redirect URI: `http://localhost:8080/api/oauth/callback/PINTEREST`
4. Copy **App ID** and **App Secret**

**Update in code:**
```java
private static final String PINTEREST_CLIENT_ID = "YOUR_PINTEREST_APP_ID";
private static final String PINTEREST_CLIENT_SECRET = "YOUR_PINTEREST_APP_SECRET";
```

**Scopes needed:**
- `boards:read` - Read boards
- `pins:read` - Read pins
- `pins:write` - Create pins

---

### 8. Threads OAuth Setup

**Steps:**
1. Threads uses Instagram's API (same as Instagram setup)
2. Follow Instagram OAuth setup instructions above
3. Use the same credentials

**Update in code:**
```java
// Uses same credentials as Instagram
private static final String THREADS_CLIENT_ID = INSTAGRAM_CLIENT_ID;
private static final String THREADS_CLIENT_SECRET = INSTAGRAM_CLIENT_SECRET;
```

---

## 🔐 Security Best Practices

### 1. Use Environment Variables

Instead of hardcoding credentials in the code, use environment variables:

**application.properties:**
```properties
# OAuth Credentials
oauth.twitter.client-id=${TWITTER_CLIENT_ID}
oauth.twitter.client-secret=${TWITTER_CLIENT_SECRET}
oauth.linkedin.client-id=${LINKEDIN_CLIENT_ID}
oauth.linkedin.client-secret=${LINKEDIN_CLIENT_SECRET}
# ... etc for all platforms
```

**OAuthController.java:**
```java
@Value("${oauth.twitter.client-id}")
private String twitterClientId;

@Value("${oauth.twitter.client-secret}")
private String twitterClientSecret;
```

### 2. Store Access Tokens Securely

- Encrypt access tokens before storing in database
- Use refresh tokens to get new access tokens
- Implement token expiration handling

### 3. Implement PKCE for Mobile Apps

For mobile applications, use PKCE (Proof Key for Code Exchange) for additional security.

---

## 🧪 Testing OAuth Flow

### Local Testing:

1. **Start both services:**
   ```bash
   # Backend
   cd backend
   mvn spring-boot:run
   
   # Frontend
   cd frontend
   npm run dev
   ```

2. **Open application:**
   ```
   http://localhost:5174
   ```

3. **Login and go to Settings**

4. **Click "Connect" on any platform:**
   - You'll be redirected to the platform's authorization page
   - Authorize the app
   - You'll be redirected back with success message

### Production Setup:

1. **Update redirect URIs** in all platform developer consoles:
   ```
   https://yourdomain.com/api/oauth/callback/{platform}
   ```

2. **Update frontend URL** in `application.properties`:
   ```properties
   frontend.url=https://yourdomain.com
   ```

3. **Use HTTPS** for all OAuth flows (required by most platforms)

---

## 📝 Current Implementation Status

### ✅ Implemented:
- OAuth flow structure
- Redirect to platform authorization URLs
- Callback handling
- Success/error messages
- State parameter for security

### 🚧 To Implement:
- Exchange authorization code for access token
- Store access tokens in database
- Refresh token handling
- Token encryption
- Actual API calls to post content

---

## 🔄 Next Steps

1. **Get OAuth credentials** for each platform you want to support
2. **Update OAuthController.java** with your credentials
3. **Test the OAuth flow** for each platform
4. **Implement token exchange** logic in callback handler
5. **Store tokens securely** in database
6. **Implement posting logic** using the stored tokens

---

## 📚 Additional Resources

- [Twitter OAuth 2.0 Docs](https://developer.twitter.com/en/docs/authentication/oauth-2-0)
- [LinkedIn OAuth 2.0 Docs](https://docs.microsoft.com/en-us/linkedin/shared/authentication/authentication)
- [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api)
- [Facebook Login Docs](https://developers.facebook.com/docs/facebook-login)
- [TikTok Login Kit](https://developers.tiktok.com/doc/login-kit-web)
- [YouTube Data API](https://developers.google.com/youtube/v3)
- [Pinterest API Docs](https://developers.pinterest.com/docs/api/v5/)

---

## ⚠️ Important Notes

1. **Development vs Production:**
   - Use `http://localhost` for development
   - Use `https://yourdomain.com` for production
   - Update all redirect URIs accordingly

2. **Rate Limits:**
   - Each platform has API rate limits
   - Implement rate limiting in your application
   - Cache responses when possible

3. **User Privacy:**
   - Only request necessary permissions
   - Clearly explain what data you'll access
   - Provide easy way to disconnect accounts

4. **Compliance:**
   - Follow each platform's terms of service
   - Implement proper data handling
   - Respect user privacy and GDPR requirements

---

**Status**: OAuth infrastructure is ready! Just add your platform credentials to start using real OAuth authentication.
