const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateUserPayload, validateStorePayload } = require('../middleware/validate');

// Every route here requires a logged-in admin
router.use(authenticate, authorize('admin'));

router.get('/dashboard', adminController.getDashboard);

router.post('/users', validateUserPayload, adminController.createUser);
router.get('/users', adminController.listUsers);
router.get('/users/:id', adminController.getUserDetail);

router.post('/stores', validateStorePayload, adminController.createStore);
router.get('/stores', adminController.listStores);

module.exports = router;
