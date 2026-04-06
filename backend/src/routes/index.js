const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/records', require('./records'));
router.use('/analytics', require('./analytics'));
router.use('/users', require('./users'));

// Health check
router.get('/health', (req, res) => {
  res.json({ success: true, message: 'Finance Dashboard API is running', timestamp: new Date().toISOString() });
});

module.exports = router;
