const pool = require('../config/db');
const { buildListQuery } = require('../utils/queryBuilder');

async function createUser({ name, email, hashedPassword, address, role }) {
  const [result] = await pool.query(
    `INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)`,
    [name, email, hashedPassword, address, role]
  );
  return result.insertId;
}

async function findByEmail(email) {
  const [rows] = await pool.query(`SELECT * FROM users WHERE email = ?`, [email]);
  return rows[0] || null;
}

async function findById(id) {
  const [rows] = await pool.query(
    `SELECT id, name, email, address, role, created_at FROM users WHERE id = ?`,
    [id]
  );
  return rows[0] || null;
}

// For admin user detail view - if store_owner, include their store's rating
async function findByIdWithRating(id) {
  const user = await findById(id);
  if (!user) return null;

  if (user.role === 'store_owner') {
    const [rows] = await pool.query(
      `SELECT AVG(r.rating) as avgRating, COUNT(r.id) as ratingCount
       FROM stores s
       LEFT JOIN ratings r ON r.store_id = s.id
       WHERE s.owner_id = ?`,
      [id]
    );
    user.rating = rows[0].avgRating ? Number(rows[0].avgRating).toFixed(1) : null;
    user.ratingCount = rows[0].ratingCount;
  }
  return user;
}

async function updatePassword(id, hashedPassword) {
  await pool.query(`UPDATE users SET password = ? WHERE id = ?`, [hashedPassword, id]);
}

// Admin listing: filter by name/email/address/role, sortable
async function listUsers(query) {
  const { where, orderBy, params } = buildListQuery(
    query,
    ['name', 'email', 'address', 'role'],
    ['name', 'email', 'address', 'role', 'created_at'],
    'name'
  );
  const [rows] = await pool.query(
    `SELECT id, name, email, address, role, created_at FROM users ${where} ${orderBy}`,
    params
  );
  return rows;
}

async function countUsers() {
  const [rows] = await pool.query(`SELECT COUNT(*) as count FROM users`);
  return rows[0].count;
}

module.exports = {
  createUser,
  findByEmail,
  findById,
  findByIdWithRating,
  updatePassword,
  listUsers,
  countUsers,
};
