import Joi from "joi";

/**
 * 🔹 Send OTP Validation
 */
export const sendOtpValidation = (data) => {
  const schema = Joi.object({
    mobile: Joi.string()
      .pattern(/^[6-9]\d{9}$/)
      .required()
      .messages({
        "string.pattern.base": "Invalid mobile number",
      }),
  });

  return schema.validate(data, { abortEarly: false });
};

/**
 * 🔹 Verify OTP Validation
 */
export const verifyOtpValidation = (data) => {
  const schema = Joi.object({
    mobile: Joi.string()
      .pattern(/^[6-9]\d{9}$/)
      .required(),

    otp: Joi.string()
      .length(6)
      .required()
      .messages({
        "string.length": "OTP must be 6 digits",
      }),
  });

  return schema.validate(data, { abortEarly: false });
};