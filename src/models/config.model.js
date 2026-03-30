import mongoose from "mongoose";

const configSchema = new mongoose.Schema(
  {
    /**
     * 🔹 FIELD MAPPINGS (for OCR parsing)
     */
    fieldMappings: {
      type: Object,
      default: {},
    },

    /**
     * 🔹 NUTRIENT THRESHOLDS (for classification)
     * Example:
     * nitrogen: { low: 100, medium: 250 }
     */
    nutrientThresholds: {
      type: Object,
      default: {},
    },

    /**
     * 🔹 UNIT CONVERSION RULES
     */
    unitConversions: {
      type: Object,
      default: {},
    },

    /**
     * 🔹 GENERAL SYSTEM RULES
     */
    rules: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

const Config = mongoose.model("Config", configSchema);

export default Config;