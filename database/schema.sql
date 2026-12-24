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
