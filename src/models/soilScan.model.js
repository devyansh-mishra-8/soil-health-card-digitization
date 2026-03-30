import mongoose from "mongoose";

const soilScanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    /**
     * 🔹 RAW OCR DATA
     */
    rawOCR: {
      type: Object,
      default: {},
    },

    /**
     * 🔹 PARSED DATA (after OCR parsing)
     */
    parsedData: {
      type: Object,
      default: {},
    },

    /**
     * 🔹 VALIDATED DATA
     */
    validatedData: {
      type: Object,
      default: {},
    },

    /**
     * 🔹 NORMALIZED DATA (units fixed)
     */
    normalizedData: {
      type: Object,
      default: {},
    },

    /**
     * 🔹 FINAL OUTPUT (recommendations)
     */
    finalResults: {
      type: Object,
      default: {},
    },

    /**
     * 🔹 SELECTED CROP
     */
    selectedCrop: {
      type: String,
    },

    /**
     * 🔹 ENGINE VERSION (for future upgrades)
     */
    engineVersion: {
      type: String,
      default: "v1.0",
    },
  },
  {
    timestamps: true,
  }
);

const SoilScan = mongoose.model("SoilScan", soilScanSchema);

export default SoilScan;