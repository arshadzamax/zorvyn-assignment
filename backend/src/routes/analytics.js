const express = require('express');
const router = express.Router();
const controller = require('../controllers/analyticsController');
const authenticate = require('../middlewares/authenticate');
const authorize = require('../middlewares/authorize');

router.use(authenticate);

// Summary available to all authenticated users
router.get('/summary', controller.getSummary);
router.get('/recent', controller.getRecentActivity);

// Detailed analytics for analyst and admin
router.get('/monthly', authorize.minRole('analyst'), controller.getMonthlyTrends);
router.get('/categories', authorize.minRole('analyst'), controller.getCategoryBreakdown);

module.exports = router;
