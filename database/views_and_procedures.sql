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

-- View 3: Sport Demand Breakdown
CREATE OR REPLACE VIEW v_sport_demand AS
SELECT
  g.sport,
  COUNT(b.id) AS total_bookings,
  COALESCE(SUM(CASE WHEN b.status IN ('CONFIRMED', 'COMPLETED') THEN b.amount ELSE 0 END), 0) AS total_revenue
FROM grounds g
LEFT JOIN bookings b ON b.ground_id = g.id
GROUP BY g.sport
ORDER BY total_bookings DESC;

-- Stored Procedure: Get unavailable slots for a ground on a given date
DROP PROCEDURE IF EXISTS sp_get_unavailable_slots;
DELIMITER //
CREATE PROCEDURE sp_get_unavailable_slots(
  IN p_ground_id VARCHAR(36),
  IN p_date DATE
)
BEGIN
  SELECT time_slot, 'BOOKED' AS reason
  FROM bookings
  WHERE ground_id = p_ground_id
    AND booking_date = p_date
    AND status NOT IN ('CANCELLED', 'REJECTED')
  UNION
  SELECT time_slot, COALESCE(reason, 'BLOCKED') AS reason
  FROM blocked_slots
  WHERE ground_id = p_ground_id
    AND slot_date = p_date
  ORDER BY time_slot ASC;
END //
DELIMITER ;
