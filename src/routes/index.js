import { Router } from "express";

// Future module routes
import authRoutes from "../modules/auth/auth.routes.js";
import soilScanRoutes from "../modules/soilScan/soilScan.routes.js";

const router = Router();

/**
 * 🔹 BASE ROUTE
 */
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is working",
  });
});

/**
 * 🔹 MODULE ROUTES (WILL ENABLE LATER)
 */
router.use("/auth", authRoutes);
router.use("/soil-scan", soilScanRoutes);

export default router;