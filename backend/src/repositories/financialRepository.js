const db = require('../config/db');

/**
 * Financial Records Repository — parameterized SQL queries
 */

const create = async ({ userId, amount, type, category, date, notes }) => {
  const result = await db.query(
    `INSERT INTO financial_records (user_id, amount, type, category, date, notes)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [userId, amount, type, category, date, notes || null]
  );
  return result.rows[0];
};

const findById = async (id) => {
  const result = await db.query(
    `SELECT fr.*, u.name AS user_name, u.email AS user_email
     FROM financial_records fr
     LEFT JOIN users u ON fr.user_id = u.id
     WHERE fr.id = $1 AND fr.is_deleted = false`,
    [id]
  );
  return result.rows[0] || null;
};

const updateById = async (id, { amount, type, category, date, notes }) => {
  const result = await db.query(
    `UPDATE financial_records
     SET amount = $1, type = $2, category = $3, date = $4, notes = $5
     WHERE id = $6 AND is_deleted = false
     RETURNING *`,
    [amount, type, category, date, notes || null, id]
  );
  return result.rows[0] || null;
};

const softDelete = async (id) => {
  const result = await db.query(
    `UPDATE financial_records SET is_deleted = true WHERE id = $1 RETURNING id`,
    [id]
  );
  return result.rows[0] || null;
};

const listWithFilters = async ({ userId, role, type, category, startDate, endDate, search, page, limit }) => {
  const params = [];
  const conditions = ['fr.is_deleted = false'];

  // Viewers and analysts only see their own records; admins see all
  if (role !== 'admin') {
    params.push(userId);
    conditions.push(`fr.user_id = $${params.length}`);
  }

  if (type) {
    params.push(type);
    conditions.push(`fr.type = $${params.length}`);
  }

  if (category) {
    params.push(category);
    conditions.push(`fr.category = $${params.length}`);
  }

  if (startDate) {
    params.push(startDate);
    conditions.push(`fr.date >= $${params.length}`);
  }

  if (endDate) {
    params.push(endDate);
    conditions.push(`fr.date <= $${params.length}`);
  }

  if (search) {
    params.push(`%${search}%`);
    conditions.push(`(fr.category ILIKE $${params.length} OR fr.notes ILIKE $${params.length})`);
  }

  const where = conditions.join(' AND ');
  const offset = (page - 1) * limit;

  const [dataResult, countResult] = await Promise.all([
    db.query(
      `SELECT fr.*, u.name AS user_name
       FROM financial_records fr
       LEFT JOIN users u ON fr.user_id = u.id
       WHERE ${where}
       ORDER BY fr.date DESC, fr.created_at DESC
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limit, offset]
    ),
    db.query(
      `SELECT COUNT(*) FROM financial_records fr WHERE ${where}`,
      params
    ),
  ]);

  return {
    records: dataResult.rows,
    total: parseInt(countResult.rows[0].count, 10),
  };
};

// ─────────────────────────────────────────────
// Analytics queries (all DB-level aggregation)
// ─────────────────────────────────────────────

const getSummary = async ({ userId, role }) => {
  const condition = role === 'admin' ? 'is_deleted = false' : 'user_id = $1 AND is_deleted = false';
  const params = role === 'admin' ? [] : [userId];

  const result = await db.query(
    `SELECT
       COALESCE(SUM(CASE WHEN type = 'income'  THEN amount ELSE 0 END), 0) AS total_income,
       COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS total_expense,
       COALESCE(SUM(CASE WHEN type = 'income'  THEN amount
                         WHEN type = 'expense' THEN -amount ELSE 0 END), 0) AS net_balance,
       COUNT(*) AS total_records
     FROM financial_records
     WHERE ${condition}`,
    params
  );
  return result.rows[0];
};

const getMonthlyTrends = async ({ userId, role }) => {
  const condition = role === 'admin' ? 'is_deleted = false' : 'user_id = $1 AND is_deleted = false';
  const params = role === 'admin' ? [] : [userId];

  const result = await db.query(
    `SELECT
       TO_CHAR(date, 'YYYY-MM') AS month,
       COALESCE(SUM(CASE WHEN type = 'income'  THEN amount ELSE 0 END), 0) AS income,
       COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS expense
     FROM financial_records
     WHERE ${condition}
       AND date >= DATE_TRUNC('month', NOW() - INTERVAL '11 months')
     GROUP BY TO_CHAR(date, 'YYYY-MM')
     ORDER BY month`,
    params
  );
  return result.rows;
};

const getCategoryBreakdown = async ({ userId, role, type }) => {
  const params = [];
  const conditions = ['is_deleted = false'];

  if (role !== 'admin') {
    params.push(userId);
    conditions.push(`user_id = $${params.length}`);
  }

  if (type) {
    params.push(type);
    conditions.push(`type = $${params.length}`);
  }

  const result = await db.query(
    `SELECT
       category,
       type,
       COALESCE(SUM(amount), 0) AS total,
       COUNT(*) AS count
     FROM financial_records
     WHERE ${conditions.join(' AND ')}
     GROUP BY category, type
     ORDER BY total DESC`,
    params
  );
  return result.rows;
};

const getRecentActivity = async ({ userId, role, limit = 10 }) => {
  const condition = role === 'admin' ? 'fr.is_deleted = false' : 'fr.user_id = $1 AND fr.is_deleted = false';
  const params = role === 'admin' ? [limit] : [userId, limit];

  const result = await db.query(
    `SELECT fr.*, u.name AS user_name
     FROM financial_records fr
     LEFT JOIN users u ON fr.user_id = u.id
     WHERE ${condition}
     ORDER BY fr.date DESC, fr.created_at DESC
     LIMIT $${params.length}`,
    params
  );
  return result.rows;
};

module.exports = {
  create,
  findById,
  updateById,
  softDelete,
  listWithFilters,
  getSummary,
  getMonthlyTrends,
  getCategoryBreakdown,
  getRecentActivity,
};
