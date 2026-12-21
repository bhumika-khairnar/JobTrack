
const express = require('express');
const router = express.Router();
const { authLimiter } = require('../middleware/rateLimiter');
const {
    registerUser,
    loginUser
} = require('../controllers/authController');

// Register API
router.post('/register', authLimiter, registerUser);

// Login API
router.post('/login', authLimiter, loginUser);

module.exports = router;
