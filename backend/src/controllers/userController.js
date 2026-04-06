const userService = require('../services/userService');
const { success } = require('../utils/response');

const listUsers = async (req, res, next) => {
  try {
    const { users, pagination } = await userService.listUsers(req.query);
    return res.status(200).json({ success: true, message: 'Users retrieved', data: users, pagination });
  } catch (err) {
    next(err);
  }
};

const updateRole = async (req, res, next) => {
  try {
    const user = await userService.updateRole(req.params.id, req.body.role);
    return success(res, user, 'User role updated');
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const user = await userService.updateStatus(req.params.id, req.body.is_active);
    return success(res, user, 'User status updated');
  } catch (err) {
    next(err);
  }
};

module.exports = { listUsers, updateRole, updateStatus };
