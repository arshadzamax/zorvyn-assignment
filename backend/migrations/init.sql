-- Finance Dashboard Database Schema
-- Run: psql -U postgres -d finance_db -f migrations/init.sql

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Drop tables if re-running (dev convenience)
DROP TABLE IF EXISTS financial_records CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ─────────────────────────────────────────────
-- Users
-- ─────────────────────────────────────────────
CREATE TABLE users (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(255) UNIQUE NOT NULL,
  password   VARCHAR(255) NOT NULL,
  role       VARCHAR(20) NOT NULL DEFAULT 'viewer'
               CHECK (role IN ('viewer', 'analyst', 'admin')),
  is_active  BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_email    ON users(email);
CREATE INDEX idx_users_role     ON users(role);
CREATE INDEX idx_users_active   ON users(is_active);

-- ─────────────────────────────────────────────
-- Financial Records
-- ─────────────────────────────────────────────
CREATE TABLE financial_records (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount     NUMERIC(14, 2) NOT NULL CHECK (amount > 0),
  type       VARCHAR(10) NOT NULL CHECK (type IN ('income', 'expense')),
  category   VARCHAR(100) NOT NULL,
  date       DATE NOT NULL,
  notes      TEXT,
  is_deleted BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_records_user_id   ON financial_records(user_id);
CREATE INDEX idx_records_date      ON financial_records(date DESC);
CREATE INDEX idx_records_type      ON financial_records(type);
CREATE INDEX idx_records_category  ON financial_records(category);
CREATE INDEX idx_records_deleted   ON financial_records(is_deleted);

-- Composite index for common analytics query
CREATE INDEX idx_records_user_date_type
  ON financial_records(user_id, date, type)
  WHERE is_deleted = false;

-- ─────────────────────────────────────────────
-- Auto-update updated_at trigger
-- ─────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_records_updated_at
  BEFORE UPDATE ON financial_records
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
