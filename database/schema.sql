-- ============================================================================
-- PlayArena Sports Ground Booking Platform — MySQL 8 Schema
-- Matches the React frontend Axios services (/api/*)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS playarena_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE playarena_db;

-- 1. Users (PLAYER, OWNER, ADMIN)
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(30) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('PLAYER', 'OWNER', 'ADMIN') NOT NULL DEFAULT 'PLAYER',
  city VARCHAR(80) DEFAULT 'Chennai',
  bio TEXT,
  status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
  joined_at DATE NOT NULL DEFAULT (CURRENT_DATE),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_role_status (role, status)
) ENGINE=InnoDB;

-- 2. Sports Grounds
CREATE TABLE grounds (
  id VARCHAR(36) PRIMARY KEY,
  owner_id VARCHAR(36) NOT NULL,
  name VARCHAR(160) NOT NULL,
  sport VARCHAR(60) NOT NULL,
  city VARCHAR(80) NOT NULL,
  state VARCHAR(80) NOT NULL,
  address VARCHAR(255) NOT NULL,
  pincode VARCHAR(12) NOT NULL,
  price_per_hour DECIMAL(10, 2) NOT NULL,
  rating DECIMAL(2, 1) NOT NULL DEFAULT 0.0,
  review_count INT NOT NULL DEFAULT 0,
  opening_time VARCHAR(10) NOT NULL DEFAULT '06:00',
  closing_time VARCHAR(10) NOT NULL DEFAULT '22:00',
  surface VARCHAR(120),
  size_label VARCHAR(120),
  description TEXT,
  approval_status ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
  is_active BOOLEAN NOT NULL DEFAULT FALSE,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_grounds_owner FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE RESTRICT,
  INDEX idx_grounds_filter (sport, city, approval_status, is_active),
  INDEX idx_grounds_price (price_per_hour),
  INDEX idx_grounds_rating (rating)
) ENGINE=InnoDB;

-- 3. Ground Images
CREATE TABLE ground_images (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  ground_id VARCHAR(36) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_ground_images_ground FOREIGN KEY (ground_id) REFERENCES grounds(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Ground Facilities
CREATE TABLE ground_facilities (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  ground_id VARCHAR(36) NOT NULL,
  facility_name VARCHAR(80) NOT NULL,
  UNIQUE KEY uq_ground_facility (ground_id, facility_name),
  CONSTRAINT fk_ground_facilities_ground FOREIGN KEY (ground_id) REFERENCES grounds(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Blocked Availability Slots
CREATE TABLE blocked_slots (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  ground_id VARCHAR(36) NOT NULL,
  slot_date DATE NOT NULL,
  time_slot VARCHAR(40) NOT NULL,
  reason VARCHAR(200),
  UNIQUE KEY uq_blocked_slot (ground_id, slot_date, time_slot),
  CONSTRAINT fk_blocked_slots_ground FOREIGN KEY (ground_id) REFERENCES grounds(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Bookings
CREATE TABLE bookings (
  id VARCHAR(36) PRIMARY KEY,
  ground_id VARCHAR(36) NOT NULL,
  player_id VARCHAR(36) NOT NULL,
  booking_date DATE NOT NULL,
  time_slot VARCHAR(40) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  status ENUM('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
  notes VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_bookings_ground FOREIGN KEY (ground_id) REFERENCES grounds(id) ON DELETE RESTRICT,
  CONSTRAINT fk_bookings_player FOREIGN KEY (player_id) REFERENCES users(id) ON DELETE RESTRICT,
  INDEX idx_bookings_ground_date (ground_id, booking_date, status),
  INDEX idx_bookings_player (player_id, created_at),
  INDEX idx_bookings_status (status)
) ENGINE=InnoDB;

-- 7. Teams
CREATE TABLE teams (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  sport VARCHAR(60) NOT NULL,
  city VARCHAR(80) NOT NULL,
  captain_id VARCHAR(36) NOT NULL,
  accent_color VARCHAR(20) NOT NULL DEFAULT '#123D2A',
  max_members INT NOT NULL DEFAULT 12,
  founded_year VARCHAR(4),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_teams_captain FOREIGN KEY (captain_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 8. Team Members
CREATE TABLE team_members (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  team_id VARCHAR(36) NOT NULL,
  user_id VARCHAR(36) NULL,
  member_name VARCHAR(120) NOT NULL,
  role_label VARCHAR(80) NOT NULL DEFAULT 'Player',
  phone VARCHAR(30),
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_team_members_team FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
  CONSTRAINT fk_team_members_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 9. Team Join Requests
CREATE TABLE team_join_requests (
  id VARCHAR(36) PRIMARY KEY,
  team_id VARCHAR(36) NOT NULL,
  requester_id VARCHAR(36) NULL,
  requester_name VARCHAR(120) NOT NULL,
  position_label VARCHAR(80) DEFAULT 'All-Rounder',
  status ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
  requested_at DATE NOT NULL DEFAULT (CURRENT_DATE),
  CONSTRAINT fk_join_requests_team FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 10. Tournaments
CREATE TABLE tournaments (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(180) NOT NULL,
  sport VARCHAR(60) NOT NULL,
  city VARCHAR(80) NOT NULL,
  venue_name VARCHAR(160) NOT NULL,
  event_date DATE NOT NULL,
  registration_deadline DATE NOT NULL,
  max_teams INT NOT NULL,
  registered_teams INT NOT NULL DEFAULT 0,
  entry_fee DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  prize_pool DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  status ENUM('OPEN', 'CLOSED', 'COMPLETED') NOT NULL DEFAULT 'OPEN',
  image_url VARCHAR(500),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 11. Tournament Registrations
CREATE TABLE tournament_registrations (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  tournament_id VARCHAR(36) NOT NULL,
  team_id VARCHAR(36) NULL,
  team_name VARCHAR(120) NOT NULL,
  registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_trn_team (tournament_id, team_name),
  CONSTRAINT fk_trn_reg_tournament FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
  CONSTRAINT fk_trn_reg_team FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 12. Tournament Match Schedule
CREATE TABLE tournament_matches (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  tournament_id VARCHAR(36) NOT NULL,
  round_name VARCHAR(80) NOT NULL,
  match_title VARCHAR(180) NOT NULL,
  schedule_label VARCHAR(80) NOT NULL,
  score_label VARCHAR(60) NOT NULL DEFAULT 'Scheduled',
  CONSTRAINT fk_trn_matches_tournament FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 13. Reviews
CREATE TABLE reviews (
  id VARCHAR(36) PRIMARY KEY,
  ground_id VARCHAR(36) NOT NULL,
  author_id VARCHAR(36) NULL,
  author_name VARCHAR(120) NOT NULL,
  author_role VARCHAR(100) DEFAULT 'Verified Player',
  rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  review_date DATE NOT NULL DEFAULT (CURRENT_DATE),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_reviews_ground FOREIGN KEY (ground_id) REFERENCES grounds(id) ON DELETE CASCADE,
  CONSTRAINT fk_reviews_author FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 14. Complaints
CREATE TABLE complaints (
  id VARCHAR(36) PRIMARY KEY,
  ground_id VARCHAR(36) NULL,
  ground_name VARCHAR(160) NOT NULL,
  submitted_by_id VARCHAR(36) NULL,
  submitted_by_name VARCHAR(120) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  details TEXT NOT NULL,
  status ENUM('OPEN', 'IN_PROGRESS', 'RESOLVED') NOT NULL DEFAULT 'OPEN',
  submitted_date DATE NOT NULL DEFAULT (CURRENT_DATE),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_complaints_ground FOREIGN KEY (ground_id) REFERENCES grounds(id) ON DELETE SET NULL
) ENGINE=InnoDB;
