const pool = require('../config/db');
const { buildListQuery } = require('../utils/queryBuilder');

async function createStore({ name, email, address, ownerId }) {
  const [result] = await pool.query(
    `INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)`,
    [name, email, address, ownerId]
  );
  return result.insertId;
}

// Admin listing: name/email/address/rating, sortable
async function listStoresForAdmin(query) {
  const { where, orderBy, params } = buildListQuery(
    query,
    ['name', 'email', 'address'],
    ['name', 'email', 'address'],
    'name'
  );
  const [rows] = await pool.query(
    `SELECT s.id, s.name, s.email, s.address,
            ROUND(AVG(r.rating), 1) as rating
     FROM stores s
     LEFT JOIN ratings r ON r.store_id = s.id
     ${where}
     GROUP BY s.id
     ${orderBy}`,
    params
  );
  return rows;
}

// Normal user listing: name/address search, includes overall rating +
// the current user's own submitted rating for each store
async function listStoresForUser(query, userId) {
  const { where, orderBy, params } = buildListQuery(
    query,
    ['name', 'address'],
    ['name', 'address'],
    'name'
  );
  const [rows] = await pool.query(
    `SELECT s.id, s.name, s.address,
            ROUND(AVG(r.rating), 1) as overallRating,
            (SELECT rating FROM ratings WHERE store_id = s.id AND user_id = ?) as userRating
     FROM stores s
     LEFT JOIN ratings r ON r.store_id = s.id
     ${where}
     GROUP BY s.id
     ${orderBy}`,
    [userId, ...params]
  );
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query(`SELECT * FROM stores WHERE id = ?`, [id]);
  return rows[0] || null;
}

async function findByOwnerId(ownerId) {
  const [rows] = await pool.query(`SELECT * FROM stores WHERE owner_id = ?`, [ownerId]);
  return rows[0] || null;
}

async function countStores() {
  const [rows] = await pool.query(`SELECT COUNT(*) as count FROM stores`);
  return rows[0].count;
}

module.exports = {
  createStore,
  listStoresForAdmin,
  listStoresForUser,
  findById,
  findByOwnerId,
  countStores,
};
