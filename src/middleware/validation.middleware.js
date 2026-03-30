/**
 * 🔹 Generic Validation Middleware
 * Accepts a validation function and applies it to req.body
 */

const validationMiddleware = (validateFn) => {
  return (req, res, next) => {
    try {
      const { error, value } = validateFn(req.body);

      if (error) {
        return res.status(400).json({
          success: false,
          message: "Validation Error",
          details: error.details.map((err) => err.message),
        });
      }

      // Replace body with validated/sanitized value
      req.body = value;

      next();

    } catch (err) {
      next(err);
    }
  };
};

export default validationMiddleware;