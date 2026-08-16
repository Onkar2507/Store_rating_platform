const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { validateUserPayload, validatePasswordUpdatePayload } = require('../middleware/validate');

router.post('/signup', validateUserPayload, authController.signup);
router.post('/login', authController.login);
router.put('/password', authenticate, validatePasswordUpdatePayload, authController.updatePassword);

module.exports = router;
