const ratingModel = require('../models/ratingModel');
const storeModel = require('../models/storeModel');

// Handles both "submit" and "modify" — same upsert, thanks to the
// UNIQUE(user_id, store_id) constraint on the ratings table.
async function submitRating(req, res) {
  try {
    const storeId = req.params.id;
    const { rating } = req.body;

    const store = await storeModel.findById(storeId);
    if (!store) return res.status(404).json({ message: 'Store not found' });

    await ratingModel.upsertRating(req.user.id, storeId, rating);
    res.json({ message: 'Rating saved' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error saving rating' });
  }
}

module.exports = { submitRating };
