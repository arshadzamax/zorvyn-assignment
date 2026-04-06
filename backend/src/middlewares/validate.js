const { ZodError } = require('zod');

/**
 * Zod validation middleware factory
 * @param {Object} schema - Zod schema with optional body, query, params
 */
const validate = (schema) => (req, res, next) => {
  try {
    if (schema.body) {
      req.body = schema.body.parse(req.body);
    }
    if (schema.query) {
      req.query = schema.query.parse(req.query);
    }
    if (schema.params) {
      req.params = schema.params.parse(req.params);
    }
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return res.status(422).json({
        success: false,
        message: 'Validation failed',
        errors: (err.errors || err.issues || []).map((e) => ({
          field: e.path ? e.path.join('.') : 'unknown',
          message: e.message,
        })),
      });
    }
    next(err);
  }
};

module.exports = validate;
