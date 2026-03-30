import { Router } from "express";
import { createSoilScanController } from "./soilScan.controller.js";

import validationMiddleware from "../../middleware/validation.middleware.js";
import { createSoilScanValidation } from "./soilScan.validation.js";

const router = Router();

/**
 * 🔹 CREATE SOIL SCAN
 */
router.post(
  "/create",
  validationMiddleware(createSoilScanValidation),
  createSoilScanController
);

export default router;