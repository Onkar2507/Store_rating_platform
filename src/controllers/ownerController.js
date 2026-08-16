const storeModel = require('../models/storeModel');
const ratingModel = require('../models/ratingModel');

async function getDashboard(req, res) {
  try {
    const store = await storeModel.findByOwnerId(req.user.id);
    if (!store) {
      return res.status(404).json({ message: 'No store found for this owner' });
    }

    const [raters, avg] = await Promise.all([
      ratingModel.listRatingsForStore(store.id),
      ratingModel.averageRatingForStore(store.id),
    ]);

    res.json({
      store: { id: store.id, name: store.name, address: store.address },
      averageRating: avg.avgRating || 0,
      ratingCount: avg.ratingCount,
      raters,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching owner dashboard' });
  }
}

module.exports = { getDashboard };
