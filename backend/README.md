# Social Media Cross-Poster Backend

Spring Boot backend for the Social Media Cross-Poster MVP application.

## Prerequisites

- Java 17 or higher
- Maven 3.8+
- MySQL 8.0+

## Setup Instructions

1. **Install MySQL** and create a database:
   ```sql
   CREATE DATABASE crossposter;
   ```

2. **Configure Database**: Update `src/main/resources/application.properties` with your MySQL credentials:
   ```properties
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

3. **Install Dependencies**:
   ```bash
   mvn clean install
   ```

4. **Run the Application**:
   ```bash
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

## Project Structure

```
src/main/java/com/crossposter/
├── config/          # Configuration classes
├── controller/      # REST controllers
├── service/         # Business logic
├── repository/      # Data access layer
├── entity/          # JPA entities
├── dto/             # Data transfer objects
└── security/        # JWT and authentication
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Settings (Protected)
- `GET /api/settings/platforms` - Get connected platforms
- `POST /api/settings/connect/{platform}` - Connect platform
- `DELETE /api/settings/disconnect/{platform}` - Disconnect platform

## Testing

Run tests with:
```bash
mvn test
```
