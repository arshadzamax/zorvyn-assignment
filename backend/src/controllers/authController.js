const authService = require('../services/authService');
const userRepo = require('../repositories/userRepository');
const { success, created } = require('../utils/response');

const register = async (req, res, next) => {
  try {
    const { user, token } = await authService.register(req.body);
    return created(res, { user, token }, 'Registration successful');
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { user, token } = await authService.login(req.body);
    return success(res, { user, token }, 'Login successful');
  } catch (err) {
    next(err);
  }
};

const me = async (req, res, next) => {
  try {
    const user = await userRepo.findById(req.user.id);
    return success(res, user, 'User profile retrieved');
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, me };
