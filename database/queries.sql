-- Useful PlayArena Analytics & Availability Queries
USE playarena_db;

-- 1. Check unavailable time slots for a specific ground & date
SELECT time_slot, 'BOOKED' AS source
FROM bookings
WHERE ground_id = 'grd-01'
  AND booking_date = '2026-12-27'
  AND status NOT IN ('CANCELLED', 'REJECTED')
UNION
SELECT time_slot, 'BLOCKED' AS source
FROM blocked_slots
WHERE ground_id = 'grd-01'
  AND slot_date = '2026-12-27';

-- 2. Monthly platform revenue summary
