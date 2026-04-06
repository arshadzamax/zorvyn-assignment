const financialService = require('../services/financialService');
const { success, created, paginated } = require('../utils/response');

const createRecord = async (req, res, next) => {
  try {
    const record = await financialService.createRecord(req.user.id, req.body);
    return created(res, record, 'Record created successfully');
  } catch (err) {
    next(err);
  }
};

const getRecord = async (req, res, next) => {
  try {
    const record = await financialService.getRecord(req.params.id, req.user);
    return success(res, record);
  } catch (err) {
    next(err);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const record = await financialService.updateRecord(req.params.id, req.user, req.body);
    return success(res, record, 'Record updated successfully');
  } catch (err) {
    next(err);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    await financialService.deleteRecord(req.params.id);
    return success(res, null, 'Record deleted successfully');
  } catch (err) {
    next(err);
  }
};

const listRecords = async (req, res, next) => {
  try {
    const { records, pagination } = await financialService.listRecords(req.user, req.query);
    return paginated(res, records, pagination);
  } catch (err) {
    next(err);
  }
};

module.exports = { createRecord, getRecord, updateRecord, deleteRecord, listRecords };
