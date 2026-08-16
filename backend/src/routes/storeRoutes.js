const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const ratingController = require('../controllers/ratingController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateRatingPayload } = require('../middleware/validate');

// Only normal_user browses/rates stores
router.use(authenticate, authorize('normal_user'));

router.get('/', storeController.listStoresForUser);
router.post('/:id/ratings', validateRatingPayload, ratingController.submitRating);

module.exports = router;
