// Creates the first admin account so you have a way into the system.
// Run once: node seed.js
// Uses env vars if set, otherwise falls back to defaults below —
// change the defaults or set SEED_ADMIN_* env vars before running.

require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('./src/config/db');

async function seed() {
  const name = process.env.SEED_ADMIN_NAME || 'System Administrator Account';
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@roxiler.com';
  const password = process.env.SEED_ADMIN_PASSWORD || 'Admin@1234';
  const address = process.env.SEED_ADMIN_ADDRESS || 'Head Office';

  const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length) {
    console.log(`Admin already exists for ${email}, skipping.`);
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await pool.query(
    `INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, 'admin')`,
    [name, email, hashedPassword, address]
  );

  console.log('Admin account created:');
  console.log(`  email:    ${email}`);
  console.log(`  password: ${password}`);
  console.log('Log in and change this password immediately.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
