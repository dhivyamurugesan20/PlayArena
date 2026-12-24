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
SELECT
  DATE_FORMAT(booking_date, '%Y-%m') AS month_key,
  COUNT(*) AS total_bookings,
  SUM(amount) AS total_revenue
FROM bookings
WHERE status IN ('CONFIRMED', 'COMPLETED')
GROUP BY month_key
ORDER BY month_key ASC;

-- 3. Sport demand breakdown
SELECT
  g.sport,
  COUNT(b.id) AS total_bookings
FROM grounds g
LEFT JOIN bookings b ON b.ground_id = g.id
GROUP BY g.sport
ORDER BY total_bookings DESC;

-- 4. Owner revenue report
SELECT
  u.name AS owner_name,
  g.name AS ground_name,
  COUNT(b.id) AS confirmed_slots,
  COALESCE(SUM(b.amount), 0) AS revenue
FROM grounds g
JOIN users u ON u.id = g.owner_id
LEFT JOIN bookings b
  ON b.ground_id = g.id AND b.status IN ('CONFIRMED', 'COMPLETED')
GROUP BY u.name, g.name
ORDER BY revenue DESC;
