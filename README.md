# Secure Product Management System

## Project Overview
A complete production-style full-stack application for managing products securely. It includes a Spring Boot backend and a React frontend. The application features JWT Authentication, Role-Based Access Control (RBAC), Product CRUD operations, pagination, search, sorting, and global error handling.

## Features
- **Authentication**: JWT-based stateless authentication (Login & Register).
- **Authorization**: RBAC with `ADMIN` and `USER` roles. (The first user registered is automatically an ADMIN, subsequent ones are USERs).
- **Product Management**: Full CRUD operations for products (ADMIN only).
- **Advanced Listing**: Pagination, searching by name, and sorting products (USER & ADMIN).
- **API Documentation**: OpenAPI/Swagger UI integration.
- **Global Exception Handling**: Standardized JSON error responses and validation handling.
- **Dockerized**: Easy setup with Docker Compose.

## Tech Stack
- **Backend**: Java 21, Spring Boot 3, Spring Data JPA, Spring Security, PostgreSQL, Maven, OpenAPI. (Lombok was removed to ensure maximum compatibility).
- **Frontend**: React, Vite, React Router, Axios.

## Setup Instructions

### Prerequisites
- Docker and Docker Compose
- Node.js 20.19+ or 22.12+ (for local frontend development)
- Java 21 (for local backend development)
- Maven (for local backend development)

### Using Docker (Recommended)
1. Navigate to the root directory of the project.
2. Run `docker-compose up --build -d`
3. Access the Frontend at: `http://localhost:5173`
4. Access the Backend API at: `http://localhost:8080/api/v1`
5. Access Swagger UI at: `http://localhost:8080/swagger-ui.html`

### Local Development Setup
**Backend**:
1. Navigate to `backend/` directory.
2. Update `application.yml` or export `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` for your local PostgreSQL.
3. Run `mvn spring-boot:run`.

**Frontend**:
1. Navigate to `frontend/` directory.
2. Run `npm install`
3. Run `npm run dev`
4. Application will run on `http://localhost:5173`.

## API Endpoints
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login to get JWT
- `GET /api/v1/products` - Get paginated products (Supports `page`, `size`, `search`, `sortBy`, `sortDir`)
- `GET /api/v1/products/{id}` - Get product by ID
- `POST /api/v1/products` - Create product (ADMIN only)
- `PUT /api/v1/products/{id}` - Update product (ADMIN only)
- `DELETE /api/v1/products/{id}` - Delete product (ADMIN only)

## Future Improvements
- Add unit and integration tests.
- Add image upload feature for products.
- Implement Refresh Tokens.
- Add caching for product listings.
