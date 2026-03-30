import { createSoilScanService } from "./soilScan.service.js";
import { successResponse } from "../../utils/apiResponse.js";

/**
 * 🔹 CREATE SOIL SCAN CONTROLLER
 */
export const createSoilScanController = async (req, res, next) => {
  try {
    const { image, soilData, crop } = req.body;

    // userId from auth (for now we mock or pass later)
    const userId = req.user?.id || null;

    const result = await createSoilScanService({
      userId,
      image,
      soilData,
      crop,
    });

    return successResponse(res, result, "Soil scan created");

  } catch (error) {
    next(error);
  }
};