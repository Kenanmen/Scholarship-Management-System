# Scholarship Management System - Backend

A Node.js backend application for managing scholarships with AI-powered recommendations, built using Express.js, PostgreSQL, and Prisma.

## Architecture

This project follows Clean Architecture principles with clear separation of concerns:

- **Domain Layer**: Entities, Value Objects, and Repository Interfaces
- **Use Cases**: Business logic for each feature
- **Infrastructure**: Database, AI clients, authentication, and external services
- **Controllers**: HTTP request handlers
- **Routes**: API endpoint definitions

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=3000
   DATABASE_URL="postgresql://user:password@localhost:5432/scholarship_db"
   JWT_SECRET=your-secret-key-change-in-production
   JWT_EXPIRES_IN=24h
   ```

4. Set up Prisma:
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

## Running the Application

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (protected)

### Example Request (Register)

```json
POST /api/auth/register
{
  "email": "student@example.com",
  "password": "password123",
  "role": "STUDENT"
}
```

### Example Request (Login)

```json
POST /api/auth/login
{
  "email": "student@example.com",
  "password": "password123"
}
```

## Project Structure

```
src/
├── domain/           # Domain entities and value objects
├── usecases/         # Business logic use cases
├── repositories/     # Data access implementations
├── controllers/      # HTTP request handlers
├── routes/           # API route definitions
├── infrastructure/   # External services and database
├── middlewares/      # Express middlewares
├── config/           # Configuration files
├── app.js            # Express app setup
└── server.js         # Server entry point
```

## Development

- The project uses ES6 modules (`"type": "module"` in package.json)
- Prisma is used for database ORM
- JWT is used for authentication
- bcrypt is used for password hashing

## License

ISC

