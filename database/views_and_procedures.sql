-- ============================================================================
-- PlayArena MySQL 8 Views & Stored Procedures
-- ============================================================================

USE playarena_db;

-- View 1: Active Grounds Summary with Owner Name
CREATE OR REPLACE VIEW v_ground_summary AS
SELECT
  g.id,
  g.name,
