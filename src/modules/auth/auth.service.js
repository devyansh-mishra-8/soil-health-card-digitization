import User from "../../models/user.model.js";
import { OTP_EXPIRY_MINUTES, JWT_SECRET } from "../../config/env.js";
import jwt from "jsonwebtoken";

/**
 * 🔹 Generate 6-digit OTP
 */
const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * 🔹 SEND OTP
 */
export const sendOtpService = async (mobile) => {
  let user = await User.findOne({ mobile });

  const otp = generateOtp();

  const expiry = new Date();
  expiry.setMinutes(expiry.getMinutes() + Number(OTP_EXPIRY_MINUTES));

  if (!user) {
    user = new User({
      mobile,
      otp,
      otpExpiry: expiry,
    });
  } else {
    user.otp = otp;
    user.otpExpiry = expiry;
  }

  await user.save();

  // 🔹 TEMP: console log (replace with SMS later)
  console.log(`📲 OTP for ${mobile}: ${otp}`);

  return {
    message: "OTP sent successfully",
  };
};

/**
 * 🔹 VERIFY OTP
 */
export const verifyOtpService = async (mobile, otp) => {
  const user = await User.findOne({ mobile });

  if (!user) {
    throw { statusCode: 404, message: "User not found" };
  }

  if (!user.otp || user.otp !== otp) {
    throw { statusCode: 400, message: "Invalid OTP" };
  }

  if (new Date() > user.otpExpiry) {
    throw { statusCode: 400, message: "OTP expired" };
  }

  user.isVerified = true;
  user.otp = null;
  user.otpExpiry = null;

  await user.save();

  // 🔹 Generate JWT
  const token = jwt.sign(
    { id: user._id, mobile: user.mobile },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    message: "Login successful",
    token,
    user: {
      id: user._id,
      mobile: user.mobile,
    },
  };
};