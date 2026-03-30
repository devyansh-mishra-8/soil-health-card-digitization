import mongoose from "mongoose";

const fertilizerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    /**
     * 🔹 NUTRIENT COMPOSITION (%)
     * Example:
     * Urea → { nitrogen: 46 }
     * DAP → { nitrogen: 18, phosphorus: 46 }
     */
    nutrientContent: {
      nitrogen: { type: Number, default: 0 },
      phosphorus: { type: Number, default: 0 },
      potassium: { type: Number, default: 0 },
    },

    /**
     * 🔹 MICRONUTRIENTS (OPTIONAL)
     */
    micronutrients: {
      zinc: Number,
      boron: Number,
      iron: Number,
      manganese: Number,
      copper: Number,
    },

    /**
     * 🔹 PRICE PER UNIT (e.g., per bag)
     */
    pricePerUnit: {
      type: Number,
      required: true,
    },

    /**
     * 🔹 UNIT TYPE (kg, bag, etc.)
     */
    unit: {
      type: String,
      default: "kg",
    },
  },
  {
    timestamps: true,
  }
);

const Fertilizer = mongoose.model("Fertilizer", fertilizerSchema);

export default Fertilizer;