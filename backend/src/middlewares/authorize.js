const { error } = require('../utils/response');
const { ROLE_HIERARCHY } = require('../config/constants');

/**
 * Role-based access control middleware factory
 * Usage: authorize('admin') or authorize('analyst', 'admin')
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return error(res, 'Authentication required', 401);
    }

    if (!allowedRoles.includes(req.user.role)) {
      return error(
        res,
        `Access denied. Required role: ${allowedRoles.join(' or ')}`,
        403
      );
    }

    next();
  };
};

/**
 * Minimum role level guard (hierarchy-based)
 * authorize.minRole('analyst') allows analyst and admin
 */
authorize.minRole = (minRole) => {
  const minLevel = ROLE_HIERARCHY[minRole] || 0;
  return (req, res, next) => {
    if (!req.user) {
      return error(res, 'Authentication required', 401);
    }

    const userLevel = ROLE_HIERARCHY[req.user.role] || 0;
    if (userLevel < minLevel) {
      return error(res, `Access denied. Minimum role required: ${minRole}`, 403);
    }

    next();
  };
};

module.exports = authorize;
