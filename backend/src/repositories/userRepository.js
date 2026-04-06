const db = require('../config/db');

/**
 * User Repository — all raw SQL queries for the users table
 */

const findByEmail = async (email) => {
  const result = await db.query(
    'SELECT * FROM users WHERE email = $1 AND is_active = true',
    [email]
  );
  return result.rows[0] || null;
};

const findById = async (id) => {
  const result = await db.query(
    'SELECT id, name, email, role, is_active, created_at, updated_at FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0] || null;
};

const create = async ({ name, email, password, role = 'viewer' }) => {
  const result = await db.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, is_active, created_at`,
    [name, email, password, role]
  );
  return result.rows[0];
};

const listAll = async ({ page = 1, limit = 10 }) => {
  const offset = (page - 1) * limit;

  const [dataResult, countResult] = await Promise.all([
    db.query(
      `SELECT id, name, email, role, is_active, created_at, updated_at
       FROM users
       ORDER BY created_at DESC
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    ),
    db.query('SELECT COUNT(*) FROM users'),
  ]);

  return {
    users: dataResult.rows,
    total: parseInt(countResult.rows[0].count, 10),
  };
};

const updateRole = async (id, role) => {
  const result = await db.query(
    `UPDATE users SET role = $1 WHERE id = $2
     RETURNING id, name, email, role, is_active, updated_at`,
    [role, id]
  );
  return result.rows[0] || null;
};

const updateStatus = async (id, isActive) => {
  const result = await db.query(
    `UPDATE users SET is_active = $1 WHERE id = $2
     RETURNING id, name, email, role, is_active, updated_at`,
    [isActive, id]
  );
  return result.rows[0] || null;
};

const emailExists = async (email) => {
  const result = await db.query('SELECT 1 FROM users WHERE email = $1', [email]);
  return result.rowCount > 0;
};

module.exports = { findByEmail, findById, create, listAll, updateRole, updateStatus, emailExists };
