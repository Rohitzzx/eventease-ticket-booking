
# EventEase - Event Ticket Booking System

A full-stack event ticket booking application built using Java Spring Boot, PostgreSQL, React, and Tailwind CSS.

## Project Status

Under Development.

## Technology Stack

- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- PostgreSQL
- React.js
- Tailwind CSS
- JUnit 5
- Mockito

## Features

- User registration and login
- JWT authentication
- Event management
- Event search and filtering
- Ticket booking
- Booking cancellation
- Admin dashboard

## My AI Usage

This project is developed with assistance from ChatGPT.

AI assistance will be documented transparently, including its use for brainstorming, test-case design, debugging, and development guidance.

## Setup Instructions

# EventEase – Event Ticket Booking System

EventEase is a full-stack web application that allows users to explore events, book tickets, and manage their bookings. It also provides an admin dashboard to manage events.

## 1. Features

### User Features
- User registration and login.
- JWT-based authentication.
- Browse available events.
- Search events by title and location.
- Book event tickets.
- View booking history.
- Cancel eligible bookings.
- Automatic seat availability updates.

### Admin Features
- Role-based admin access.
- Admin dashboard.
- View event statistics.
- Create new events.
- Update existing events.
- Delete events.
- Manage event seats, prices, dates, and details.

## 2. Technology Stack

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- PostgreSQL
- Maven

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

### Tools
- Spring Tool Suite (STS)
- Visual Studio Code
- PostgreSQL / pgAdmin
- Postman
- Git and GitHub

## 3. Project Structure

```text
eventease-ticket-booking/
│
├── eventease-backend/
│
├── eventease-frontend/
│
├── screenshots/
│
├── prompts/
│
├── README.md
│
└── .gitignore
```

## 4. Backend Setup

### Prerequisites
- JDK compatible with the Java version configured in `pom.xml`.
- Maven.
- PostgreSQL.

### Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE eventease_db;
```

### Environment Variables

Configure the following environment variables before starting the backend:

```text
DB_PASSWORD=your_postgresql_password
JWT_SECRET=your_base64_encoded_jwt_secret
```

The JWT secret must be a secure Base64-encoded key suitable for HS256 signing.

### Application Configuration

Update `eventease-backend/src/main/resources/application.properties`:

```properties
spring.application.name=eventease-backend

server.port=8080

spring.datasource.url=jdbc:postgresql://localhost:5432/eventease_db
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD}

spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

jwt.secret=${JWT_SECRET}
```

### Run Backend

Open the backend project and run:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

## 5. Frontend Setup

Navigate to the frontend directory:

```bash
cd eventease-frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 6. Authentication and Authorization

EventEase uses JWT-based authentication.

1. Users register with their name, email, and password.
2. Passwords are encrypted using BCrypt.
3. Users log in using their registered credentials.
4. The backend generates a JWT token.
5. The frontend stores the token and includes it in authenticated API requests.
6. Spring Security validates the token and checks the user's role.

### User Roles

| Role | Permissions |
|---|---|
| USER | Browse events, book tickets, view and cancel own bookings |
| ADMIN | User permissions plus event management |

## 7. Admin Dashboard Setup

The Admin Dashboard is accessible only to authenticated users with the `ADMIN` role.

### How to create an admin account

1. Register a user through the EventEase registration page.
2. Open PostgreSQL / pgAdmin.
3. Execute the following SQL, replacing the email with the registered account's email:

```sql
UPDATE users
SET role = 'ADMIN'
WHERE email = 'admin@example.com';
```

4. Verify the role:

```sql
SELECT id, name, email, role
FROM users
WHERE email = 'admin@example.com';
```

5. Log out and log in again to refresh the frontend user's role information.
6. Open the Admin Dashboard from the navigation bar.

Admin Dashboard URL:

```text
http://localhost:5173/admin
```

**Security:** Admin access is protected on both the frontend and backend. The frontend route guard controls page access, while Spring Security enforces authorization for protected API operations. Never publish real admin passwords or JWT secrets.

## 8. REST API Endpoints

Base URL:

```text
http://localhost:8080/api
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Login and generate JWT |

### Events

| Method | Endpoint | Description |
|---|---|---|
| GET | `/events` | Get all events |
| GET | `/events/{id}` | Get event by ID |
| POST | `/events` | Create event (ADMIN) |
| PUT | `/events/{id}` | Update event (ADMIN) |
| DELETE | `/events/{id}` | Delete event (ADMIN) |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/bookings` | Book tickets |
| GET | `/bookings/my` | View logged-in user's bookings |
| PUT | `/bookings/{id}/cancel` | Cancel a booking |

Authenticated endpoints require:

```text
Authorization: Bearer <JWT_TOKEN>
```

## 9. Booking Business Rules

- Ticket quantity must be at least one.
- Ticket quantity cannot exceed available seats.
- Past events cannot be booked.
- Total booking price is calculated using the event ticket price and ticket quantity.
- Booking details and booking status are stored in the database.
- Users can cancel only their own bookings.
- A booking cannot be cancelled more than once.
- Cancellation is not allowed after the event starts.
- Available seats are restored after a successful cancellation.

## 10. Testing

Backend tests can be executed using:

```bash
mvn test
```

API endpoints can also be tested using Postman.

Frontend production build can be checked using:

```bash
npm run build
```

Add the actual test results and relevant screenshots before final submission.

## 11. Screenshots

Add application screenshots inside the `screenshots/` directory.

Suggested screenshots:

- Login page
- Registration page
- Home page
- Events listing
- Event search
- Booking confirmation
- My Bookings page
- Admin Dashboard
- Admin event creation and editing

## 12. My AI Usage

AI tools were used as development assistance during this project.

They helped with:
- Understanding application architecture.
- Reviewing implementation approaches.
- Debugging errors.
- Understanding Spring Boot and React concepts.
- Improving code readability and documentation.

All generated suggestions were reviewed, modified where necessary, and tested during development.

The final implementation and testing decisions were made by the developer.

## 13. Future Improvements

- Payment gateway integration.
- Email booking confirmations.
- Event category filtering.
- Pagination and sorting.
- Admin booking and user management.
- Improved automated test coverage.

---

**Project:** EventEase – Event Ticket Booking System  
**Backend:** Java, Spring Boot, PostgreSQL  
**Frontend:** React.js, Vite, Tailwind CSS  
**Authentication:** Spring Security and JWT

