# PlayArena — MySQL Database Package

## Included Files
- `schema.sql` — Complete MySQL 8 schema (14 normalized tables, foreign keys, indexes, enums)
- `seed.sql` — Sample sports grounds, facilities, bookings, teams, tournaments, reviews, and complaints
- `views_and_procedures.sql` — SQL reporting views and `sp_get_unavailable_slots` stored procedure
- `queries.sql` — Ready-to-use availability and analytics queries

## Setup Steps

1. Make sure **MySQL 8.0+** is running.
2. Run the schema script:
   ```bash
   mysql -u root -p < schema.sql
   ```
3. Load optional sample data (or let the Spring Boot backend auto-seed valid BCrypt demo passwords on first boot):
   ```bash
   mysql -u root -p < seed.sql
   ```
4. Configure the connection string inside the backend `.env` or environment variables:
   ```
   DB_URL=jdbc:mysql://localhost:3306/playarena_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
   DB_USERNAME=root
   DB_PASSWORD=your_mysql_password
   ```
