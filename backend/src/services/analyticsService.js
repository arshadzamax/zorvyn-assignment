const financialRepo = require('../repositories/financialRepository');

const getSummary = async (requestingUser) => {
  return financialRepo.getSummary({
    userId: requestingUser.id,
    role: requestingUser.role,
  });
};

const getMonthlyTrends = async (requestingUser) => {
  return financialRepo.getMonthlyTrends({
    userId: requestingUser.id,
    role: requestingUser.role,
  });
};

const getCategoryBreakdown = async (requestingUser, type) => {
  return financialRepo.getCategoryBreakdown({
    userId: requestingUser.id,
    role: requestingUser.role,
    type,
  });
};

const getRecentActivity = async (requestingUser, limit = 10) => {
  return financialRepo.getRecentActivity({
    userId: requestingUser.id,
    role: requestingUser.role,
    limit,
  });
};

module.exports = { getSummary, getMonthlyTrends, getCategoryBreakdown, getRecentActivity };
