const express = require('express');
const router = express.Router();
const controller = require('../controllers/userController');
const authenticate = require('../middlewares/authenticate');
const authorize = require('../middlewares/authorize');
const validate = require('../middlewares/validate');
const { updateRoleSchema, updateStatusSchema } = require('../schemas/userSchemas');

// All user management routes require admin role
router.use(authenticate, authorize('admin'));

router.get('/', controller.listUsers);
router.patch('/:id/role', validate(updateRoleSchema), controller.updateRole);
router.patch('/:id/status', validate(updateStatusSchema), controller.updateStatus);

module.exports = router;
