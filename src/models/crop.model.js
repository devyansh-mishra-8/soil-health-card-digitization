import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    /**
     * 🔹 NUTRIENT REQUIREMENTS (per acre)
     */
    nutrientRequirements: {
      nitrogen: { type: Number, required: true },
      phosphorus: { type: Number, required: true },
      potassium: { type: Number, required: true },
    },

    /**
     * 🔹 OPTIONAL MICRONUTRIENTS
     */
    micronutrients: {
      zinc: Number,
      boron: Number,
      iron: Number,
      manganese: Number,
      copper: Number,
    },

    /**
     * 🔹 PH RANGE
     */
    phRange: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
    },

    /**
     * 🔹 SEASON SUPPORT
     */
    seasons: {
      type: [String], // e.g., ["kharif", "rabi"]
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Crop = mongoose.model("Crop", cropSchema);

export default Crop;