import { sendOtpService, verifyOtpService } from "./auth.service.js";
import { successResponse } from "../../utils/apiResponse.js";

/**
 * 🔹 SEND OTP CONTROLLER
 */
export const sendOtpController = async (req, res, next) => {
  try {
    const { mobile } = req.body;

    const result = await sendOtpService(mobile);

    return successResponse(res, result, "OTP sent successfully");

  } catch (error) {
    next(error);
  }
};

/**
 * 🔹 VERIFY OTP CONTROLLER
 */
export const verifyOtpController = async (req, res, next) => {
  try {
    const { mobile, otp } = req.body;

    const result = await verifyOtpService(mobile, otp);

    return successResponse(res, result, "Login successful");

  } catch (error) {
    next(error);
  }
};