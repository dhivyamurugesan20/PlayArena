# PlayArena — Spring Boot Backend API

Java 17 + Spring Boot 3.3 REST API matching every Axios endpoint in the PlayArena React frontend.

## Tech Stack
- Java 17, Spring Boot 3.3.5
- Spring Web, Spring Data JPA (Hibernate)
- Spring Security + JWT (`jjwt 0.12.6`) + BCrypt
- Jakarta Bean Validation
- MySQL 8

## Quick Start

1. Import `schema.sql` from the **database** zip into MySQL 8.
2. Export environment variables (copy from `.env.example`):
   ```bash
   export DB_USERNAME=root
   export DB_PASSWORD=your_mysql_password
   export JWT_SECRET=your_very_long_random_secret_key_here
   ```
3. Run the backend:
   ```bash
   mvn spring-boot:run
   ```
4. API base URL: `http://localhost:8080/api`
   Set `VITE_USE_MOCK_DATA=false` and `VITE_API_BASE_URL=http://localhost:8080/api` in the frontend `.env` to connect live.

## Seeded Demo Accounts (when `SEED_DEMO_DATA=true` and `users` is empty)
- **Player:** `player@playarena.in` / `Password@123`
- **Ground Owner:** `owner@playarena.in` / `Password@123`
- **Admin:** `admin@playarena.in` / `Password@123`

## API Route Groups
- `/api/auth/*` — login, register (`PLAYER`/`OWNER` only), me, forgot-password, change-password
- `/api/users/me` — update profile
- `/api/grounds/*` — public browse/search/availability + owner create/update/toggle
- `/api/bookings/*` — player create/list/cancel + owner requests/approve/reject
- `/api/teams/*` — list, create, join request, accept/decline, invite, leave
- `/api/tournaments/*` — browse, register team + admin create/update/delete
- `/api/reviews/*` & `/api/grounds/{id}/reviews`
- `/api/admin/*` — overview, users, ground approvals, bookings, complaints
