const pool = require('../config/db');

// Upsert: submit rating if none exists, modify it if one does.
// The UNIQUE(user_id, store_id) constraint is what makes this safe.
async function upsertRating(userId, storeId, rating) {
  await pool.query(
    `INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE rating = VALUES(rating)`,
    [userId, storeId, rating]
  );
}

async function countRatings() {
  const [rows] = await pool.query(`SELECT COUNT(*) as count FROM ratings`);
  return rows[0].count;
}

// For store owner dashboard: list of users who rated their store + their ratings
async function listRatingsForStore(storeId) {
  const [rows] = await pool.query(
    `SELECT u.id as userId, u.name, u.email, r.rating, r.updated_at
     FROM ratings r
     JOIN users u ON u.id = r.user_id
     WHERE r.store_id = ?
     ORDER BY r.updated_at DESC`,
    [storeId]
  );
  return rows;
}

async function averageRatingForStore(storeId) {
  const [rows] = await pool.query(
    `SELECT ROUND(AVG(rating), 1) as avgRating, COUNT(*) as ratingCount
     FROM ratings WHERE store_id = ?`,
    [storeId]
  );
  return rows[0];
}

module.exports = {
  upsertRating,
  countRatings,
  listRatingsForStore,
  averageRatingForStore,
};
