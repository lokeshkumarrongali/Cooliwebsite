const express = require('express');
const router = express.Router();
const authRoutes = require('./auth.routes');
const authMiddleware = require('../middleware/auth.middleware');
const { sendResponse } = require('../utils/response');
const { STATUS_CODES } = require('../utils/constants');

// Health Check
router.get('/health', (req, res) => {
  sendResponse(res, STATUS_CODES.SUCCESS, 'Cooli API is healthy');
});

// Auth Routes
router.use('/auth', authRoutes);

// Protected Route Placeholder
router.get('/protected', authMiddleware, (req, res) => {
  sendResponse(res, STATUS_CODES.SUCCESS, 'You have accessed a protected route', { user: req.user });
});

module.exports = router;
