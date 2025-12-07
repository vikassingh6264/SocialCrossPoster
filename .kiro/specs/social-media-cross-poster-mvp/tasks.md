# Implementation Plan

- [x] 1. Set up project structure and dependencies



  - Create Spring Boot project with Maven
  - Add dependencies: Spring Web, Spring Security, Spring Data JPA, MySQL Driver, JWT library (jjwt), Lombok, Validation
  - Create React + Vite project
  - Add frontend dependencies: React Router, Axios, Tailwind CSS
  - Configure Tailwind CSS
  - Set up directory structure for both projects
  - _Requirements: 8.1, 8.2_

- [x] 2. Set up database and core entities


  - Create MySQL database schema
  - Implement User entity with JPA annotations
  - Implement UserSocialAccount entity with relationships
  - Create Platform enum (TWITTER, LINKEDIN, INSTAGRAM)
  - Configure JPA properties and MySQL connection
  - _Requirements: 1.1, 5.2_

- [ ]* 2.1 Write property test for User entity
  - **Property 1: Valid registration creates encrypted user**
  - **Validates: Requirements 1.1, 1.4, 7.1, 7.3**

- [x] 3. Implement repository layer


  - Create UserRepository with findByEmail and existsByEmail methods
  - Create UserSocialAccountRepository with custom query methods
  - _Requirements: 8.3_

- [ ]* 3.1 Write repository tests
  - Test UserRepository.findByEmail returns correct user
  - Test UserSocialAccountRepository.findByUserId returns all connections
  - Test unique constraint on (userId, platform)
  - _Requirements: 1.2, 5.3_

- [x] 4. Implement JWT security infrastructure


  - Create JwtTokenProvider with generateToken, validateToken, getUserIdFromToken methods
  - Create JwtAuthenticationFilter to intercept and validate requests
  - Create CustomUserDetailsService to load users for authentication
  - Configure SecurityConfig with filter chain and CORS
  - Configure public endpoints (/api/auth/**) and protected endpoints
  - _Requirements: 2.1, 2.3, 2.4, 3.1, 3.2_

- [ ]* 4.1 Write property test for JWT generation
  - **Property 5: Valid login returns JWT**
  - **Validates: Requirements 2.1, 2.3, 2.4**

- [ ]* 4.2 Write property test for JWT validation
  - **Property 10: Valid JWT grants access**
  - **Validates: Requirements 3.1, 3.5**

- [ ]* 4.3 Write property test for expired JWT
  - **Property 12: Expired JWT denies access**
  - **Validates: Requirements 3.3**

- [ ]* 4.4 Write property test for invalid JWT
  - **Property 13: Invalid JWT denies access**
  - **Validates: Requirements 3.4**

- [ ]* 4.5 Write property test for missing JWT
  - **Property 11: Missing JWT denies access**
  - **Validates: Requirements 3.2**

- [x] 5. Implement DTOs for data transfer


  - Create RegisterRequest DTO with validation annotations
  - Create LoginRequest DTO with validation annotations
  - Create AuthResponse DTO
  - Create PlatformStatusResponse DTO
  - Create ApiErrorResponse DTO
  - _Requirements: 8.4, 10.4_

- [ ]* 5.1 Write property test for DTO usage
  - **Property 23: DTO usage in responses**
  - **Validates: Requirements 8.4**

- [x] 6. Implement authentication service layer


  - Create AuthService with registerUser method (BCrypt password encryption)
  - Implement loginUser method with authentication and JWT generation
  - Add validation for duplicate email registration
  - Add password validation and error handling
  - _Requirements: 1.1, 1.2, 1.3, 2.1, 2.2, 7.1, 7.2_

- [ ]* 6.1 Write property test for duplicate email rejection
  - **Property 2: Duplicate email rejection**
  - **Validates: Requirements 1.2**

- [ ]* 6.2 Write property test for missing field validation
  - **Property 3: Missing field validation**
  - **Validates: Requirements 1.3**

- [ ]* 6.3 Write property test for password exclusion
  - **Property 4: Registration response excludes password**
  - **Validates: Requirements 1.5**

- [ ]* 6.4 Write property test for invalid credentials
  - **Property 6: Invalid credentials rejection**
  - **Validates: Requirements 2.2**

- [ ]* 6.5 Write property test for login validation
  - **Property 7: Login validation**
  - **Validates: Requirements 2.5**

- [ ]* 6.6 Write property test for BCrypt comparison
  - **Property 8: BCrypt password comparison**
  - **Validates: Requirements 7.2**

- [ ]* 6.7 Write property test for BCrypt work factor
  - **Property 9: BCrypt work factor**
  - **Validates: Requirements 7.4**

- [x] 7. Implement authentication controllers


  - Create AuthController with POST /api/auth/register endpoint
  - Implement POST /api/auth/login endpoint
  - Add request validation and error handling
  - Return appropriate HTTP status codes (200, 201, 400, 401, 409)
  - _Requirements: 1.1, 1.2, 1.3, 1.5, 2.1, 2.2, 2.5_

- [ ]* 7.1 Write controller tests for authentication
  - Test registration with valid data returns 201
  - Test registration with duplicate email returns 409
  - Test login with valid credentials returns 200 with JWT
  - Test login with invalid credentials returns 401
  - _Requirements: 1.1, 1.2, 2.1, 2.2_

- [x] 8. Implement platform service layer


  - Create PlatformService with getConnectedPlatforms method
  - Implement connectPlatform method with dummy token generation
  - Implement disconnectPlatform method
  - Add validation for platform enum values
  - Add duplicate connection prevention
  - Add validation for disconnecting non-connected platforms
  - _Requirements: 4.1, 5.1, 5.2, 5.3, 6.1, 6.2_

- [ ]* 8.1 Write property test for platform list completeness
  - **Property 14: Platform list completeness**
  - **Validates: Requirements 4.1**

- [ ]* 8.2 Write property test for token exposure prevention
  - **Property 15: Token exposure prevention**
  - **Validates: Requirements 4.4**

- [ ]* 8.3 Write property test for platform connection
  - **Property 17: Platform connection creates record**
  - **Validates: Requirements 5.1, 5.2, 5.4**

- [ ]* 8.4 Write property test for duplicate connection rejection
  - **Property 18: Duplicate connection rejection**
  - **Validates: Requirements 5.3**

- [ ]* 8.5 Write property test for connection response
  - **Property 19: Connection response shows status**
  - **Validates: Requirements 5.5**

- [ ]* 8.6 Write property test for platform disconnection
  - **Property 20: Platform disconnection removes data**
  - **Validates: Requirements 6.1, 6.3**

- [ ]* 8.7 Write property test for invalid disconnection
  - **Property 21: Disconnection of unconnected platform rejected**
  - **Validates: Requirements 6.2**

- [ ]* 8.8 Write property test for disconnection response
  - **Property 22: Disconnection response shows status**
  - **Validates: Requirements 6.4**

- [x] 9. Implement settings controller


  - Create SettingsController with GET /api/settings/platforms endpoint
  - Implement POST /api/settings/connect/{platform} endpoint
  - Implement DELETE /api/settings/disconnect/{platform} endpoint
  - Add JWT authentication requirement to all endpoints
  - Extract user ID from JWT token
  - Return appropriate HTTP status codes
  - _Requirements: 4.1, 4.5, 5.1, 5.5, 6.1, 6.4, 6.5_

- [ ]* 9.1 Write property test for unauthenticated access denial
  - **Property 16: Unauthenticated platform access denied**
  - **Validates: Requirements 4.5, 6.5**

- [ ]* 9.2 Write controller tests for settings
  - Test GET platforms returns all three platforms
  - Test POST connect creates connection
  - Test DELETE disconnect removes connection
  - Test all endpoints require authentication
  - _Requirements: 4.1, 5.1, 6.1_

- [x] 10. Implement global exception handler


  - Create @ControllerAdvice class for exception handling
  - Implement handlers for custom exceptions (ResourceNotFoundException, DuplicateResourceException, etc.)
  - Implement handler for validation errors
  - Implement handler for authentication errors
  - Return consistent ApiErrorResponse format
  - _Requirements: 10.4_

- [ ]* 10.1 Write property test for consistent error format
  - **Property 24: Consistent error format**
  - **Validates: Requirements 10.4**

- [ ] 11. Checkpoint - Ensure backend tests pass
  - Run all backend tests
  - Verify database schema is correct
  - Test API endpoints manually with Postman or curl
  - Ensure all tests pass, ask the user if questions arise

- [x] 12. Set up frontend project structure

  - Create pages directory with Login.jsx, Register.jsx, Settings.jsx
  - Create components directory with PrivateRoute.jsx, PlatformCard.jsx, ErrorMessage.jsx, LoadingSpinner.jsx
  - Create services directory with api.js, authService.js, platformService.js
  - Create utils directory with tokenUtils.js
  - Create routes directory with AppRoutes.jsx
  - _Requirements: 8.1_

- [x] 13. Implement API service and interceptors


  - Create axios instance with base URL configuration
  - Implement request interceptor to attach JWT to Authorization header
  - Implement response interceptor to handle 401 errors (redirect to login)
  - Add error handling utilities
  - _Requirements: 3.2, 3.3_

- [x] 14. Implement token utilities


  - Create decodeToken function to parse JWT payload
  - Create isTokenExpired function to check expiration
  - Create getTokenExpirationDate function
  - _Requirements: 3.3_

- [ ]* 14.1 Write unit tests for token utilities
  - Test decodeToken correctly parses JWT
  - Test isTokenExpired identifies expired tokens
  - _Requirements: 3.3_

- [x] 15. Implement authentication service


  - Create authService with register function (POST /api/auth/register)
  - Implement login function (POST /api/auth/login, store JWT in localStorage)
  - Implement logout function (clear localStorage)
  - Implement getCurrentUser function (decode JWT)
  - Implement isAuthenticated function (check token validity)
  - _Requirements: 1.1, 2.1, 3.1_

- [ ]* 15.1 Write unit tests for auth service
  - Test login stores JWT in localStorage
  - Test logout clears localStorage
  - Test isAuthenticated checks token validity
  - _Requirements: 2.1, 3.1_

- [x] 16. Implement platform service


  - Create platformService with getPlatforms function (GET /api/settings/platforms)
  - Implement connectPlatform function (POST /api/settings/connect/{platform})
  - Implement disconnectPlatform function (DELETE /api/settings/disconnect/{platform})
  - _Requirements: 4.1, 5.1, 6.1_

- [x] 17. Implement Register page


  - Create form with name, email, password fields
  - Add client-side validation (required fields, email format, password min length)
  - Call authService.register on form submission
  - Display loading state during API call
  - Display error messages on failure
  - Redirect to login page on success
  - Style with Tailwind CSS
  - _Requirements: 1.1, 1.3_

- [ ]* 17.1 Write component tests for Register page
  - Test form renders correctly
  - Test validation errors display
  - Test successful registration redirects to login
  - _Requirements: 1.1_

- [x] 18. Implement Login page


  - Create form with email, password fields
  - Add client-side validation
  - Call authService.login on form submission
  - Display loading state during API call
  - Display error messages on failure
  - Redirect to settings page on success
  - Style with Tailwind CSS
  - _Requirements: 2.1, 2.2_

- [ ]* 18.1 Write component tests for Login page
  - Test form renders correctly
  - Test successful login redirects to settings
  - Test error messages display on invalid credentials
  - _Requirements: 2.1, 2.2_

- [x] 19. Implement PrivateRoute component


  - Check for JWT in localStorage
  - Validate token expiration
  - Redirect to login if not authenticated
  - Render protected component if authenticated
  - _Requirements: 3.1, 3.2_

- [ ]* 19.1 Write component tests for PrivateRoute
  - Test redirects to login when not authenticated
  - Test renders component when authenticated
  - _Requirements: 3.2_

- [x] 20. Implement PlatformCard component


  - Accept props: platform name, connected status, onConnect, onDisconnect callbacks
  - Display platform name
  - Show green checkmark (✅) when connected
  - Show red X (❌) when not connected
  - Render Connect button when not connected
  - Render Disconnect button when connected
  - Style with Tailwind CSS for responsive layout
  - _Requirements: 4.2, 4.3, 9.1, 9.2, 9.3_

- [ ]* 20.1 Write property test for connected indicator
  - **Property 25: Connected platform indicator**
  - **Validates: Requirements 4.2, 9.2**

- [ ]* 20.2 Write property test for disconnected indicator
  - **Property 26: Disconnected platform indicator**
  - **Validates: Requirements 4.3, 9.3**

- [ ]* 20.3 Write component tests for PlatformCard
  - Test renders Connect button when not connected
  - Test renders Disconnect button when connected
  - Test displays correct status indicator
  - _Requirements: 4.2, 4.3_

- [x] 21. Implement ErrorMessage component


  - Accept message prop
  - Display error with consistent styling
  - Add close button (optional)
  - Style with Tailwind CSS (red background, white text)
  - _Requirements: 9.5_

- [x] 22. Implement LoadingSpinner component


  - Create animated spinner
  - Style with Tailwind CSS
  - Reusable across pages
  - _Requirements: 9.1_

- [x] 23. Implement Settings page


  - Fetch connected platforms on component mount using platformService.getPlatforms
  - Display three PlatformCard components (Twitter, LinkedIn, Instagram)
  - Implement handleConnect function to call platformService.connectPlatform
  - Implement handleDisconnect function to call platformService.disconnectPlatform
  - Display loading state during API calls
  - Display error messages using ErrorMessage component
  - Refresh platform list after connect/disconnect
  - Style with Tailwind CSS for responsive layout
  - _Requirements: 4.1, 4.2, 4.3, 5.1, 6.1, 9.1, 9.2, 9.3, 9.4, 9.5_

- [ ]* 23.1 Write property test for responsive layout
  - **Property 27: Responsive layout adaptation**
  - **Validates: Requirements 9.4**

- [ ]* 23.2 Write property test for user-friendly errors
  - **Property 28: User-friendly error messages**
  - **Validates: Requirements 9.5**

- [ ]* 23.3 Write component tests for Settings page
  - Test displays all three platforms
  - Test connect button calls platformService
  - Test disconnect button calls platformService
  - Test error messages display on API failure
  - _Requirements: 4.1, 5.1, 6.1, 9.5_

- [x] 24. Implement routing


  - Create AppRoutes component with React Router
  - Define public routes: /login, /register
  - Define protected route: /settings (wrapped with PrivateRoute)
  - Add default redirect from / to /login or /settings based on auth status
  - Configure App.jsx to use AppRoutes
  - _Requirements: 3.1, 3.2_

- [x] 25. Add environment configuration

  - Create .env file for backend with DB credentials and JWT secret
  - Create .env file for frontend with API base URL
  - Document environment variables in README
  - _Requirements: 10.1_

- [x] 26. Create setup and run documentation


  - Write README for backend with setup instructions
  - Write README for frontend with setup instructions
  - Document API endpoints with request/response examples
  - Include database schema SQL script
  - Document JWT authentication flow
  - _Requirements: 10.1, 10.2, 10.3_

- [ ] 27. Final checkpoint - End-to-end testing
  - Start backend server
  - Start frontend development server
  - Test complete user flow: register → login → connect platforms → disconnect platforms
  - Verify JWT authentication works correctly
  - Verify all API endpoints return correct responses
  - Verify UI displays correctly on different screen sizes
  - Ensure all tests pass, ask the user if questions arise
