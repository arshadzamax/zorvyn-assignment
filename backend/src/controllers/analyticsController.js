const analyticsService = require('../services/analyticsService');
const { success } = require('../utils/response');

const getSummary = async (req, res, next) => {
  try {
    const data = await analyticsService.getSummary(req.user);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const getMonthlyTrends = async (req, res, next) => {
  try {
    const data = await analyticsService.getMonthlyTrends(req.user);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const getCategoryBreakdown = async (req, res, next) => {
  try {
    const data = await analyticsService.getCategoryBreakdown(req.user, req.query.type);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const getRecentActivity = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const data = await analyticsService.getRecentActivity(req.user, limit);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

module.exports = { getSummary, getMonthlyTrends, getCategoryBreakdown, getRecentActivity };
