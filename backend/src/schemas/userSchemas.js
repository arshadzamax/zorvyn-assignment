const { z } = require('zod');

const updateRoleSchema = {
  body: z.object({
    role: z.enum(['viewer', 'analyst', 'admin'], {
      errorMap: () => ({ message: 'Role must be viewer, analyst, or admin' }),
    }),
  }),
  params: z.object({ id: z.string().uuid('Invalid user ID') }),
};

const updateStatusSchema = {
  body: z.object({
    is_active: z.boolean({ invalid_type_error: 'is_active must be a boolean' }),
  }),
  params: z.object({ id: z.string().uuid('Invalid user ID') }),
};

module.exports = { updateRoleSchema, updateStatusSchema };
