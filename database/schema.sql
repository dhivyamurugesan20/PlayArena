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
