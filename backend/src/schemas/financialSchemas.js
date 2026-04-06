const { z } = require('zod');
const { CATEGORIES } = require('../config/constants');

const recordBodySchema = z.object({
  amount: z.number({ invalid_type_error: 'Amount must be a number' }).positive('Amount must be positive'),
  type: z.enum(['income', 'expense'], { errorMap: () => ({ message: 'Type must be income or expense' }) }),
  category: z.string().min(1, 'Category is required').max(100),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
  notes: z.string().max(500).optional().nullable(),
});

const createRecordSchema = { body: recordBodySchema };
const updateRecordSchema = { body: recordBodySchema };

const listRecordsSchema = {
  query: z.object({
    type: z.enum(['income', 'expense']).optional(),
    category: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    search: z.string().optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
};

const recordIdSchema = {
  params: z.object({
    id: z.string().uuid('Invalid record ID'),
  }),
};

module.exports = { createRecordSchema, updateRecordSchema, listRecordsSchema, recordIdSchema };
