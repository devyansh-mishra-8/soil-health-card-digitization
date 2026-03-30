import { Router } from "express";
import {
  sendOtpController,
  verifyOtpController,
} from "./auth.controller.js";

import validationMiddleware from "../../middleware/validation.middleware.js";
import {
  sendOtpValidation,
  verifyOtpValidation,
} from "./auth.validation.js";

const router = Router();

/**
 * 🔹 SEND OTP
 */
router.post(
  "/send-otp",
  validationMiddleware(sendOtpValidation),
  sendOtpController
);

/**
 * 🔹 VERIFY OTP
 */
router.post(
  "/verify-otp",
  validationMiddleware(verifyOtpValidation),
  verifyOtpController
);

export default router;