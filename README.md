# Event Booking System (Node.js + Express + MongoDB)

Backend API for:
- User registration and JWT authentication
- Event creation/listing/update/delete
- Event booking with real-time seat checks
- Role-based access (`admin` manages events, `user` views/books)
- Rate limiting for sensitive endpoints
- OpenAPI documentation

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- Validation (`express-validator`)

## Project Structure
- `src/controllers` - request handlers
- `src/routes` - route definitions
- `src/models` - Mongoose schemas
- `src/services` - business logic
- `src/middlewares` - auth, validation, error handling, rate limiting
- `src/docs/openapi.js` - OpenAPI specification

## Setup
1. Install dependencies:
```bash
npm install
```

2. Copy environment file and update values:
```bash
cp .env.example .env
```

3. Run MongoDB locally (or use Atlas), then update `MONGODB_URL` in `.env`.

4. Start server:
```bash
npm run dev
```

Server default: `http://localhost:3000`

## API Base URL
`/api`

## Authentication
Use header:
`Authorization: Bearer <token>`

## Core Endpoints

### User Management
- `POST /api/register`
  - Body: `{ "name": "John", "email": "john@example.com", "password": "secret123" }`
- `POST /api/login`
  - Body: `{ "email": "john@example.com", "password": "secret123" }`
- `GET /api/profile` (protected)

### Event Management
- `POST /api/events` (protected, admin only)
  - Body: `{ "name": "Event Name", "date": "2026-12-25", "capacity": 100 }`
- `GET /api/events`
  - Date filter: `GET /api/events?start=2026-12-01&end=2026-12-31`
  - Pagination: `GET /api/events?page=1&limit=10`
- `PUT /api/events/:id` (protected, admin only)
- `DELETE /api/events/:id` (protected, admin only)

## Bonus Endpoints
- `POST /api/events/:eventId/book` (protected, user/admin)
  - Body: `{ "seats": 1 }`
- `GET /api/bookings/me` (protected)
- `GET /api/bookings/export` (protected, admin only, CSV)

## Roles
- `admin`: can manage events and export bookings
- `user`: can view events and create bookings

## Rate Limiting
- Applied on login routes
- Applied on booking creation route

## OpenAPI Documentation
- JSON spec: `GET /api/docs.json`
- Simple docs page: `GET /api/docs`

## Database Schema

### Users
- `id`
- `name`
- `email` (unique)
- `password` (hashed)

### Events
- `id`
- `name`
- `date`
- `capacity`
- `availableSeats`

### Bookings
- `id`
- `user` (ref User)
- `event` (ref Event)
- `seats`

## Notes
- Passwords are hashed using bcrypt hooks in the models.
- Event booking uses a transactional flow to decrement `availableSeats` safely.
- Input validation and consistent error responses are implemented at middleware level.
