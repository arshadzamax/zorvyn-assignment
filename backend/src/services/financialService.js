const financialRepo = require('../repositories/financialRepository');
const AppError = require('../utils/AppError');
const { PAGINATION } = require('../config/constants');

const createRecord = async (userId, data) => {
  return financialRepo.create({ userId, ...data });
};

const getRecord = async (id, requestingUser) => {
  const record = await financialRepo.findById(id);
  if (!record) throw new AppError('Record not found', 404);

  // Non-admins can only view their own records
  if (requestingUser.role !== 'admin' && record.user_id !== requestingUser.id) {
    throw new AppError('Access denied', 403);
  }

  return record;
};

const updateRecord = async (id, requestingUser, data) => {
  const record = await financialRepo.findById(id);
  if (!record) throw new AppError('Record not found', 404);

  if (requestingUser.role !== 'admin' && record.user_id !== requestingUser.id) {
    throw new AppError('Access denied', 403);
  }

  const updated = await financialRepo.updateById(id, data);
  return updated;
};

const deleteRecord = async (id) => {
  const record = await financialRepo.findById(id);
  if (!record) throw new AppError('Record not found', 404);

  return financialRepo.softDelete(id);
};

const listRecords = async (requestingUser, filters) => {
  const page = Math.max(1, parseInt(filters.page) || PAGINATION.DEFAULT_PAGE);
  const limit = Math.min(
    parseInt(filters.limit) || PAGINATION.DEFAULT_LIMIT,
    PAGINATION.MAX_LIMIT
  );

  const { records, total } = await financialRepo.listWithFilters({
    userId: requestingUser.id,
    role: requestingUser.role,
    type: filters.type,
    category: filters.category,
    startDate: filters.startDate,
    endDate: filters.endDate,
    search: filters.search,
    page,
    limit,
  });

  return {
    records,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

module.exports = { createRecord, getRecord, updateRecord, deleteRecord, listRecords };
