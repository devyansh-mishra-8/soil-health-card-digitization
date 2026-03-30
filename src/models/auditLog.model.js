import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
  {
    /**
     * 🔹 ACTION TYPE
     * Example: "UPDATE_FERTILIZER_PRICE", "UPDATE_CROP_DATA"
     */
    action: {
      type: String,
      required: true,
    },

    /**
     * 🔹 WHO PERFORMED THE ACTION
     */
    performedBy: {
      type: String, // can be admin ID later
      required: true,
    },

    /**
     * 🔹 WHAT WAS CHANGED
     */
    changes: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

const AuditLog = mongoose.model("AuditLog", auditLogSchema);

export default AuditLog;