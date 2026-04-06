const authService = require('../services/authService');
const userRepo = require('../repositories/userRepository');
const { error } = require('../utils/response');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return error(res, 'Authentication required', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = authService.verifyToken(token);

    // Fetch fresh user data to check active status
    const user = await userRepo.findById(decoded.id);
    if (!user) {
      return error(res, 'User no longer exists', 401);
    }
    if (!user.is_active) {
      return error(res, 'Account is deactivated', 403);
    }

    req.user = user;
    next();
  } catch (err) {
    return error(res, err.message || 'Authentication failed', err.statusCode || 401);
  }
};

module.exports = authenticate;
