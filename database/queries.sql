-- Useful PlayArena Analytics & Availability Queries
USE playarena_db;

-- 1. Check unavailable time slots for a specific ground & date
SELECT time_slot, 'BOOKED' AS source
FROM bookings
WHERE ground_id = 'grd-01'
  AND booking_date = '2026-12-27'
