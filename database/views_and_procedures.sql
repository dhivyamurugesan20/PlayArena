-- ============================================================================
-- PlayArena MySQL 8 Views & Stored Procedures
-- ============================================================================

USE playarena_db;

-- View 1: Active Grounds Summary with Owner Name
CREATE OR REPLACE VIEW v_ground_summary AS
SELECT
  g.id,
  g.name,
  g.sport,
  g.city,
  g.price_per_hour,
  g.rating,
  g.review_count,
  g.approval_status,
  g.is_active,
  u.name AS owner_name,
  u.email AS owner_email
FROM grounds g
JOIN users u ON u.id = g.owner_id;

-- View 2: Monthly Revenue Summary
CREATE OR REPLACE VIEW v_monthly_revenue AS
SELECT
  DATE_FORMAT(booking_date, '%Y-%m') AS month_key,
  COUNT(*) AS total_bookings,
  COALESCE(SUM(amount), 0) AS total_revenue
FROM bookings
WHERE status IN ('CONFIRMED', 'COMPLETED')
GROUP BY DATE_FORMAT(booking_date, '%Y-%m')
ORDER BY month_key ASC;
