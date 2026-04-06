const express = require('express');
const router = express.Router();
const controller = require('../controllers/financialController');
const authenticate = require('../middlewares/authenticate');
const authorize = require('../middlewares/authorize');
const validate = require('../middlewares/validate');
const {
  createRecordSchema,
  updateRecordSchema,
  listRecordsSchema,
  recordIdSchema,
} = require('../schemas/financialSchemas');

// All routes require authentication
router.use(authenticate);

router.get('/', validate(listRecordsSchema), controller.listRecords);
router.get('/:id', validate(recordIdSchema), controller.getRecord);
router.post('/', authorize.minRole('analyst'), controller.createRecord);
router.put('/:id', authorize.minRole('analyst'), validate(recordIdSchema), controller.updateRecord);
router.delete('/:id', authorize('admin'), validate(recordIdSchema), controller.deleteRecord);

module.exports = router;
