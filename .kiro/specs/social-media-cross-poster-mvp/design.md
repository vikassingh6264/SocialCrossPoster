# Design Document

## Overview

The Social Media Cross-Poster MVP is a full-stack web application that provides user authentication and social platform connection management. The system uses a React + Vite frontend with Tailwind CSS, communicating via REST APIs with a Spring Boot backend secured by JWT authentication. The backend uses Spring Security, JPA/Hibernate for data persistence with MySQL, and follows clean architecture principles with clear separation of concerns.

This phase focuses exclusively on establishing the authentication infrastructure and platform connection management without implementing actual social media posting functionality. OAuth integration is simulated using dummy tokens to validate the architecture while deferring real third-party API integration to future phases.

## Architecture

### System Architecture

The application follows a three-tier architecture:

1. **Presentation Layer (React Frontend)**
   - Single Page Application (SPA) using React 18+ with Vite
   - Client-side routing with React Router v6
   - Tailwind CSS for responsive styling
   - Axios for HTTP communication with JWT interceptors

2. **Application Layer (Spring Boot Backend)**
   - RESTful API endpoints
   - JWT-based stateless authentication
   - Business logic in service layer
   - Clean architecture with layered separation

3. **Data Layer (MySQL Database)**
   - Relational database with JPA/Hibernate ORM
   - Two main tables: users and user_social_accounts
   - Foreign key relationships for data integrity

### Communication Flow

```
User Browser
    ↓ (HTTPS)
React Frontend (Port 5173)
    ↓ (REST API + JWT)
Spring Boot Backend (Port 8080)
    ↓ (JPA/Hibernate)
MySQL Database (Port 3306)
```

### Security Architecture

- **Authentication**: JWT tokens issued on successful login
- **Authorization**: Spring Security filter chain validates JWT on protected endpoints
- **Password Storage**: BCrypt hashing with salt (work factor 10+)
- **Token Storage**: Frontend stores JWT in localStorage (with XSS considerations)
- **CORS**: Configured to allow frontend origin during development

## Components and Interfaces

### Backend Components

#### 1. Config Package (`com.crossposter.config`)

**JwtConfig**
- Manages JWT secret key and expiration time
- Provides configuration properties for token generation

**SecurityConfig**
- Configures Spring Security filter chain
- Defines public vs protected endpoints
- Integrates JWT authentication filter
- Configures CORS policies
- Disables CSRF for stateless API

**CorsConfig**
- Configures allowed origins, methods, and headers
- Enables credentials for JWT transmission

#### 2. Security Package (`com.crossposter.security`)

**JwtTokenProvider**
- `generateToken(Authentication)`: Creates JWT with user details and expiration
- `getUserIdFromToken(String)`: Extracts user ID from valid token
- `validateToken(String)`: Validates token signature and expiration
- Uses HMAC-SHA256 algorithm for signing

**JwtAuthenticationFilter**
- Extends OncePerRequestFilter
- Intercepts requests to extract and validate JWT from Authorization header
- Sets SecurityContext with authenticated user details
- Format: `Authorization: Bearer <token>`

**CustomUserDetailsService**
- Implements UserDetailsService
- Loads user by email for authentication
- Converts User entity to Spring Security UserDetails

#### 3. Controller Package (`com.crossposter.controller`)

**AuthController**
- `POST /api/auth/register`: Accepts RegisterRequest, returns AuthResponse with JWT
- `POST /api/auth/login`: Accepts LoginRequest, returns AuthResponse with JWT
- Handles validation errors and returns appropriate HTTP status codes

**SettingsController**
- `GET /api/settings/platforms`: Returns list of all platforms with connection status
- `POST /api/settings/connect/{platform}`: Connects specified platform, returns updated status
- `DELETE /api/settings/disconnect/{platform}`: Disconnects platform, returns updated status
- All endpoints require JWT authentication

#### 4. Service Package (`com.crossposter.service`)

**AuthService**
- `registerUser(RegisterRequest)`: Validates, encrypts password, creates user, generates JWT
- `loginUser(LoginRequest)`: Authenticates credentials, generates JWT
- Throws custom exceptions for business logic errors

**PlatformService**
- `getConnectedPlatforms(Long userId)`: Retrieves all platforms with connection status
- `connectPlatform(Long userId, String platform)`: Creates connection with dummy tokens
- `disconnectPlatform(Long userId, String platform)`: Removes connection
- Validates platform enum values (TWITTER, LINKEDIN, INSTAGRAM)
- Generates UUID-based dummy tokens for simulation

#### 5. Repository Package (`com.crossposter.repository`)

**UserRepository**
- Extends JpaRepository<User, Long>
- `Optional<User> findByEmail(String email)`: Finds user by email
- `boolean existsByEmail(String email)`: Checks email existence

**UserSocialAccountRepository**
- Extends JpaRepository<UserSocialAccount, Long>
- `List<UserSocialAccount> findByUserId(Long userId)`: Gets all connections for user
- `Optional<UserSocialAccount> findByUserIdAndPlatform(Long userId, Platform platform)`: Finds specific connection
- `void deleteByUserIdAndPlatform(Long userId, Platform platform)`: Removes connection

#### 6. Entity Package (`com.crossposter.entity`)

**User**
- `id` (Long, Primary Key, Auto-generated)
- `name` (String, Not Null)
- `email` (String, Unique, Not Null)
- `password` (String, Not Null, BCrypt hash)
- `createdAt` (LocalDateTime, Not Null)
- Relationship: OneToMany with UserSocialAccount

**UserSocialAccount**
- `id` (Long, Primary Key, Auto-generated)
- `userId` (Long, Foreign Key, Not Null)
- `platform` (Enum: TWITTER, LINKEDIN, INSTAGRAM, Not Null)
- `accessToken` (String, Not Null)
- `refreshToken` (String, Nullable)
- `connectedAt` (LocalDateTime, Not Null)
- Relationship: ManyToOne with User
- Unique constraint on (userId, platform)

**Platform (Enum)**
- TWITTER
- LINKEDIN
- INSTAGRAM

#### 7. DTO Package (`com.crossposter.dto`)

**RegisterRequest**
- name (String, required, 2-50 chars)
- email (String, required, valid email format)
- password (String, required, min 8 chars)

**LoginRequest**
- email (String, required)
- password (String, required)

**AuthResponse**
- token (String, JWT)
- userId (Long)
- name (String)
- email (String)

**PlatformStatusResponse**
- platform (String)
- connected (boolean)
- connectedAt (LocalDateTime, nullable)

**ApiErrorResponse**
- timestamp (LocalDateTime)
- status (int)
- error (String)
- message (String)
- path (String)

### Frontend Components

#### 1. Pages (`src/pages/`)

**Register.jsx**
- Form with name, email, password fields
- Client-side validation
- Calls `/api/auth/register` via AuthService
- Redirects to login on success
- Displays error messages

**Login.jsx**
- Form with email, password fields
- Calls `/api/auth/login` via AuthService
- Stores JWT in localStorage
- Redirects to settings page on success
- Displays error messages

**Settings.jsx**
- Protected route requiring authentication
- Displays three platform cards (Twitter, LinkedIn, Instagram)
- Shows connection status with visual indicators (✅ green / ❌ red)
- Connect/Disconnect buttons per platform
- Calls PlatformService methods
- Handles loading and error states

#### 2. Components (`src/components/`)

**PrivateRoute.jsx**
- Wrapper component for protected routes
- Checks for JWT in localStorage
- Redirects to login if not authenticated
- Validates token expiration

**PlatformCard.jsx**
- Reusable component for displaying platform status
- Props: platform name, connected status, onConnect, onDisconnect
- Conditional rendering of buttons based on status
- Visual indicators using Tailwind classes

**ErrorMessage.jsx**
- Displays error messages with consistent styling
- Props: message, onClose

**LoadingSpinner.jsx**
- Reusable loading indicator
- Used during API calls

#### 3. Services (`src/services/`)

**api.js**
- Axios instance with base URL configuration
- Request interceptor to attach JWT to headers
- Response interceptor to handle 401 errors (redirect to login)
- Error handling utilities

**authService.js**
- `register(name, email, password)`: POST to /api/auth/register
- `login(email, password)`: POST to /api/auth/login, stores token
- `logout()`: Clears localStorage
- `getCurrentUser()`: Returns user from token
- `isAuthenticated()`: Checks token validity

**platformService.js**
- `getPlatforms()`: GET /api/settings/platforms
- `connectPlatform(platform)`: POST /api/settings/connect/{platform}
- `disconnectPlatform(platform)`: DELETE /api/settings/disconnect/{platform}

#### 4. Routes (`src/routes/`)

**AppRoutes.jsx**
- Defines application routing structure
- Public routes: /login, /register
- Protected routes: /settings
- Default redirect logic

#### 5. Utils (`src/utils/`)

**tokenUtils.js**
- `decodeToken(token)`: Decodes JWT payload
- `isTokenExpired(token)`: Checks expiration
- `getTokenExpirationDate(token)`: Extracts exp claim

## Data Models

### Database Schema

```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);

CREATE TABLE user_social_accounts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    platform VARCHAR(50) NOT NULL,
    access_token VARCHAR(500) NOT NULL,
    refresh_token VARCHAR(500),
    connected_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_platform (user_id, platform),
    INDEX idx_user_id (user_id)
);
```

### Entity Relationships

- User (1) ←→ (N) UserSocialAccount
- Each user can have multiple social account connections
- Each social account connection belongs to exactly one user
- Cascade delete: Removing a user removes all their connections
- Unique constraint prevents duplicate platform connections per user

### JWT Token Structure

```json
{
  "sub": "user@example.com",
  "userId": 123,
  "name": "John Doe",
  "iat": 1234567890,
  "exp": 1234654290
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

After analyzing all acceptance criteria, I identified several areas where properties can be consolidated:

- Properties 1.4 and 7.1 both test BCrypt encryption of passwords - these can be combined
- Properties 1.5 and 4.4 both test that sensitive data is never exposed - these can be combined into a broader security property
- Properties 4.2 and 9.2 both test connected platform indicators - these are redundant
- Properties 4.3 and 9.3 both test disconnected platform indicators - these are redundant
- Properties 3.1 and 3.5 both test valid JWT access - 3.5 is more comprehensive
- Properties 5.1 and 5.2 both test connection creation - 5.2 is more comprehensive
- Properties 6.1 and 6.3 both test disconnection and cleanup - 6.3 is more comprehensive

After consolidation, we have 28 unique properties that provide comprehensive coverage without redundancy.

### Authentication Properties

**Property 1: Valid registration creates encrypted user**
*For any* valid registration data (name, email, password), submitting it should create a new user account where the stored password is BCrypt encrypted and not plain text.
**Validates: Requirements 1.1, 1.4, 7.1, 7.3**

**Property 2: Duplicate email rejection**
*For any* email that already exists in the system, attempting to register with that email should be rejected with an error message.
**Validates: Requirements 1.2**

**Property 3: Missing field validation**
*For any* registration data with one or more missing required fields (name, email, or password), the registration should be rejected with validation errors.
**Validates: Requirements 1.3**

**Property 4: Registration response excludes password**
*For any* successful registration, the response should contain user details (id, name, email) but never include the password field.
**Validates: Requirements 1.5**

**Property 5: Valid login returns JWT**
*For any* registered user, logging in with correct credentials should return a JWT token that contains user identification information (userId, email) and an expiration time.
**Validates: Requirements 2.1, 2.3, 2.4**

**Property 6: Invalid credentials rejection**
*For any* login attempt with incorrect email or password, the system should reject the attempt and return an authentication error.
**Validates: Requirements 2.2**

**Property 7: Login validation**
*For any* login request with missing email or password fields, the system should reject the request with validation errors.
**Validates: Requirements 2.5**

**Property 8: BCrypt password comparison**
*For any* registered user, the login process should correctly authenticate when the submitted password matches the stored BCrypt hash, and reject when it doesn't.
**Validates: Requirements 7.2**

**Property 9: BCrypt work factor**
*For any* stored password hash, it should use a BCrypt work factor of at least 10 to ensure sufficient computational cost.
**Validates: Requirements 7.4**

### Authorization Properties

**Property 10: Valid JWT grants access**
*For any* protected endpoint and valid JWT token, the request should be granted access and the user identity should be correctly extracted from the token.
**Validates: Requirements 3.1, 3.5**

**Property 11: Missing JWT denies access**
*For any* protected endpoint, a request without a JWT token should be denied with an authentication error.
**Validates: Requirements 3.2**

**Property 12: Expired JWT denies access**
*For any* protected endpoint and expired JWT token, the request should be denied with an authentication error.
**Validates: Requirements 3.3**

**Property 13: Invalid JWT denies access**
*For any* protected endpoint and malformed or tampered JWT token, the request should be denied with an authentication error.
**Validates: Requirements 3.4**

### Platform Connection Properties

**Property 14: Platform list completeness**
*For any* authenticated user requesting their platforms, the response should include all three Social Platforms (Twitter, LinkedIn, Instagram) with their connection status.
**Validates: Requirements 4.1**

**Property 15: Token exposure prevention**
*For any* API response containing platform connection data, the response should never include access tokens or refresh tokens.
**Validates: Requirements 4.4**

**Property 16: Unauthenticated platform access denied**
*For any* platform-related endpoint (get, connect, disconnect), requests without valid JWT should be denied with an authentication error.
**Validates: Requirements 4.5, 6.5**

**Property 17: Platform connection creates record**
*For any* Social Platform that is not yet connected, initiating connection should create a Platform Connection record with platform type, dummy access token, dummy refresh token, connection timestamp, and correct user association.
**Validates: Requirements 5.1, 5.2, 5.4**

**Property 18: Duplicate connection rejection**
*For any* Social Platform that is already connected for a user, attempting to connect it again should be rejected with an error message.
**Validates: Requirements 5.3**

**Property 19: Connection response shows status**
*For any* successful platform connection, the response should show the platform as connected with updated status.
**Validates: Requirements 5.5**

**Property 20: Platform disconnection removes data**
*For any* connected Social Platform, initiating disconnection should remove the Platform Connection record and delete all associated token data.
**Validates: Requirements 6.1, 6.3**

**Property 21: Disconnection of unconnected platform rejected**
*For any* Social Platform that is not connected for a user, attempting to disconnect it should be rejected with an error message.
**Validates: Requirements 6.2**

**Property 22: Disconnection response shows status**
*For any* successful platform disconnection, the response should show the platform as not connected with updated status.
**Validates: Requirements 6.4**

### Data Transfer Properties

**Property 23: DTO usage in responses**
*For any* API response, the system should return DTO objects rather than exposing entity objects directly.
**Validates: Requirements 8.4**

**Property 24: Consistent error format**
*For any* error across all endpoints, the error response should follow a consistent format with timestamp, status, error, message, and path fields.
**Validates: Requirements 10.4**

### UI Properties

**Property 25: Connected platform indicator**
*For any* Social Platform that is connected, the settings page should display a green checkmark indicator.
**Validates: Requirements 4.2, 9.2**

**Property 26: Disconnected platform indicator**
*For any* Social Platform that is not connected, the settings page should display a red X indicator.
**Validates: Requirements 4.3, 9.3**

**Property 27: Responsive layout adaptation**
*For any* viewport size (mobile, tablet, desktop), the settings page should adapt its layout responsively.
**Validates: Requirements 9.4**

**Property 28: User-friendly error messages**
*For any* error during platform operations, the UI should display a user-friendly error message rather than technical error details.
**Validates: Requirements 9.5**



## Error Handling

### Backend Error Handling

**Exception Hierarchy**
- `CustomException` (base class)
  - `ResourceNotFoundException`: 404 errors (user not found, platform not found)
  - `DuplicateResourceException`: 409 errors (email already exists, platform already connected)
  - `ValidationException`: 400 errors (invalid input data)
  - `AuthenticationException`: 401 errors (invalid credentials, invalid token)
  - `AuthorizationException`: 403 errors (insufficient permissions)

**Global Exception Handler**
- `@ControllerAdvice` class to handle all exceptions
- Converts exceptions to `ApiErrorResponse` DTOs
- Logs errors with appropriate severity levels
- Returns consistent error format across all endpoints

**Validation Strategy**
- Use `@Valid` annotation with DTOs
- Bean Validation annotations (@NotNull, @Email, @Size, etc.)
- Custom validators for business rules
- Return 400 with field-level error details

**JWT Error Handling**
- Invalid signature: 401 Unauthorized
- Expired token: 401 Unauthorized with specific message
- Malformed token: 401 Unauthorized
- Missing token: 401 Unauthorized

### Frontend Error Handling

**API Error Interceptor**
- Axios response interceptor catches all API errors
- 401 errors: Clear localStorage and redirect to login
- 403 errors: Show "Access Denied" message
- 400 errors: Display validation messages
- 500 errors: Show generic "Server Error" message
- Network errors: Show "Connection Failed" message

**Component Error States**
- Each component maintains error state
- Display errors using `ErrorMessage` component
- Clear errors on retry or navigation
- Prevent form submission during error state

**Form Validation**
- Client-side validation before API calls
- Email format validation
- Password strength requirements (min 8 chars)
- Required field validation
- Display inline error messages

## Testing Strategy

### Backend Testing

#### Unit Tests
The backend will use JUnit 5 and Mockito for unit testing. Unit tests will focus on:

**Service Layer Tests**
- Test business logic in isolation
- Mock repository dependencies
- Verify exception handling
- Test edge cases (empty inputs, null values)
- Example: Test that `AuthService.registerUser()` throws `DuplicateResourceException` when email exists

**Repository Tests**
- Use `@DataJpaTest` for repository testing
- Test custom query methods
- Verify cascade operations
- Test unique constraints
- Example: Test that `UserRepository.findByEmail()` returns correct user

**Controller Tests**
- Use `@WebMvcTest` for controller testing
- Mock service layer
- Test request/response mapping
- Verify HTTP status codes
- Test validation annotations
- Example: Test that POST /api/auth/register returns 201 with valid data

**Security Tests**
- Test JWT generation and validation
- Test authentication filter behavior
- Verify password encryption
- Test authorization rules
- Example: Test that expired JWT is rejected

#### Property-Based Tests
The backend will use **jqwik** (Java property-based testing library) for property-based testing. Each property-based test will:

- Run a minimum of 100 iterations with randomly generated inputs
- Be tagged with a comment referencing the design document property
- Use format: `// Feature: social-media-cross-poster-mvp, Property X: [property text]`
- Focus on universal properties that should hold across all inputs

**Property Test Examples**
- Property 1: Generate random valid user data, verify BCrypt encryption
- Property 5: Generate random users, verify JWT contains correct claims
- Property 17: Generate random platform connections, verify all fields stored correctly
- Property 24: Trigger various errors, verify consistent error format

**Property Test Configuration**
```java
@Property(tries = 100)
void propertyTestExample(@ForAll @AlphaChars String name) {
    // Test implementation
}
```

### Frontend Testing

#### Unit Tests
The frontend will use **Vitest** and **React Testing Library** for unit testing. Unit tests will focus on:

**Component Tests**
- Test rendering with different props
- Test user interactions (clicks, form submissions)
- Test conditional rendering
- Verify error states
- Example: Test that `PlatformCard` shows Connect button when not connected

**Service Tests**
- Test API call construction
- Test response handling
- Test error handling
- Mock axios responses
- Example: Test that `authService.login()` stores JWT in localStorage

**Utility Tests**
- Test token decoding
- Test token expiration checking
- Test validation functions
- Example: Test that `isTokenExpired()` correctly identifies expired tokens

#### Property-Based Tests
The frontend will use **fast-check** (JavaScript property-based testing library) for property-based testing. Each property-based test will:

- Run a minimum of 100 iterations
- Be tagged with a comment referencing the design document property
- Use format: `// Feature: social-media-cross-poster-mvp, Property X: [property text]`

**Property Test Examples**
- Property 4: Generate random registration responses, verify password never included
- Property 25: Generate random platform states, verify correct indicator shown
- Property 28: Generate random errors, verify user-friendly messages displayed

**Property Test Configuration**
```javascript
fc.assert(
  fc.property(fc.string(), (input) => {
    // Test implementation
  }),
  { numRuns: 100 }
);
```

### Integration Testing

**API Integration Tests**
- Use `@SpringBootTest` with `@AutoConfigureMockMvc`
- Test complete request/response flows
- Test authentication and authorization
- Test database persistence
- Example: Register user, login, connect platform, verify in database

**End-to-End Tests**
- Use Playwright or Cypress for E2E testing
- Test complete user workflows
- Test across different browsers
- Verify UI interactions with real backend
- Example: Complete flow from registration to platform connection

### Test Coverage Goals

- Backend: Minimum 80% code coverage
- Frontend: Minimum 70% code coverage
- All correctness properties must have corresponding property-based tests
- All critical paths must have integration tests

## Deployment Considerations

### Development Environment

**Backend Setup**
- Java 17 or higher
- Maven 3.8+
- MySQL 8.0+
- IDE: IntelliJ IDEA or Eclipse

**Frontend Setup**
- Node.js 18+
- npm or yarn
- VS Code recommended

**Environment Variables**
```
# Backend (.env or application.properties)
DB_URL=jdbc:mysql://localhost:3306/crossposter
DB_USERNAME=root
DB_PASSWORD=password
JWT_SECRET=your-secret-key-min-256-bits
JWT_EXPIRATION=86400000

# Frontend (.env)
VITE_API_BASE_URL=http://localhost:8080
```

### Build and Run

**Backend**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

### Database Initialization

- Use Flyway or Liquibase for database migrations
- Initial schema creation script provided
- Seed data for development (optional)

### Security Considerations

**Production Checklist**
- Use strong JWT secret (minimum 256 bits)
- Enable HTTPS
- Configure CORS for production domain only
- Set secure cookie flags if using cookies
- Implement rate limiting
- Add request logging
- Enable SQL injection protection (parameterized queries)
- Implement XSS protection headers
- Use environment variables for secrets
- Regular dependency updates

**JWT Best Practices**
- Short expiration time (1-24 hours)
- Implement refresh token mechanism (future phase)
- Store JWT in httpOnly cookies (alternative to localStorage)
- Implement token revocation (future phase)

## Future Enhancements (Post-MVP)

- Real OAuth integration with Twitter, LinkedIn, Instagram APIs
- Refresh token implementation
- Content posting functionality
- Post scheduling
- Analytics dashboard
- Multi-account support per platform
- Profile picture upload
- Email verification
- Password reset functionality
- Two-factor authentication
- Activity logs
- Admin panel
