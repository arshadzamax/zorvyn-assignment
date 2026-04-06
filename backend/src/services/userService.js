const userRepo = require('../repositories/userRepository');
const AppError = require('../utils/AppError');
const { ROLES, PAGINATION } = require('../config/constants');

const listUsers = async ({ page, limit }) => {
  const p = Math.max(1, parseInt(page) || PAGINATION.DEFAULT_PAGE);
  const l = Math.min(parseInt(limit) || PAGINATION.DEFAULT_LIMIT, PAGINATION.MAX_LIMIT);

  const { users, total } = await userRepo.listAll({ page: p, limit: l });

  return {
    users,
    pagination: {
      page: p,
      limit: l,
      total,
      totalPages: Math.ceil(total / l),
    },
  };
};

const updateRole = async (id, role) => {
  if (!Object.values(ROLES).includes(role)) {
    throw new AppError(`Invalid role. Must be one of: ${Object.values(ROLES).join(', ')}`, 400);
  }

  const user = await userRepo.findById(id);
  if (!user) throw new AppError('User not found', 404);

  return userRepo.updateRole(id, role);
};

const updateStatus = async (id, isActive) => {
  const user = await userRepo.findById(id);
  if (!user) throw new AppError('User not found', 404);

  return userRepo.updateStatus(id, isActive);
};

module.exports = { listUsers, updateRole, updateStatus };
