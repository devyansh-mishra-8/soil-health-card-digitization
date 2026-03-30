/**
 * 🔹 Standard API Response Helpers
 */

export const successResponse = (res, data = {}, message = "Success", status = 200) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
};

export const errorResponse = (res, message = "Error", status = 500, errors = []) => {
  return res.status(status).json({
    success: false,
    message,
    errors,
  });
};