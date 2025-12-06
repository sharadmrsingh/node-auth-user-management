const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateJWT, optionalAuth } = require('../middleware/auth');


router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh', authController.refreshToken);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);
router.get('/me', authenticateJWT, authController.me);
router.post('/logout', authenticateJWT, authController.logout);


module.exports = router;