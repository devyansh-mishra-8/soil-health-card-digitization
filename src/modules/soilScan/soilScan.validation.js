import Joi from "joi";

/**
 * 🔹 CREATE SOIL SCAN VALIDATION
 */
export const createSoilScanValidation = (data) => {
  const schema = Joi.object({
    /**
     * Image (base64 or URL for now)
     */
    image: Joi.string().required().messages({
      "any.required": "Soil card image is required",
    }),

    /**
     * Optional: manual override data
     */
    soilData: Joi.object({
      ph: Joi.number().min(0).max(14),
      nitrogen: Joi.number().min(0),
      phosphorus: Joi.number().min(0),
      potassium: Joi.number().min(0),
      organicCarbon: Joi.number().min(0),
    }).optional(),

    /**
     * Optional crop (user may select later)
     */
    crop: Joi.string().optional(),
  });

  return schema.validate(data, { abortEarly: false });
};