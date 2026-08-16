const storeModel = require('../models/storeModel');

// Normal user: browse/search stores, sees overall rating + their own rating
async function listStoresForUser(req, res) {
  try {
    const stores = await storeModel.listStoresForUser(req.query, req.user.id);
    res.json(stores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error listing stores' });
  }
}

module.exports = { listStoresForUser };
