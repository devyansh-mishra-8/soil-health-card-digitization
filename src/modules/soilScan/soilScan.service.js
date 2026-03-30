import SoilScan from "../../models/soilScan.model.js";
import { normalizeSoilData } from "../../utils/unitConverter.js";

/**
 * 🔹 CREATE SOIL SCAN
 */
export const createSoilScanService = async ({ userId, image, soilData, crop }) => {
  /**
   * STEP 1: RAW OCR (for now just store image)
   */
  const rawOCR = {
    image,
  };

  /**
   * STEP 2: PARSED DATA
   * (TEMP: using manual soilData if provided)
   * OCR parsing will replace this later
   */
  const parsedData = soilData || {};

  /**
   * STEP 3: VALIDATED DATA
   * (Assume already validated via middleware)
   */
  const validatedData = parsedData;

  /**
   * STEP 4: NORMALIZED DATA
   */
  const normalizedData = normalizeSoilData(validatedData);

  /**
   * STEP 5: SAVE TO DB
   */
  const soilScan = await SoilScan.create({
    userId,
    rawOCR,
    parsedData,
    validatedData,
    normalizedData,
    selectedCrop: crop || null,
  });

  return {
    message: "Soil scan created successfully",
    soilScan,
  };
};