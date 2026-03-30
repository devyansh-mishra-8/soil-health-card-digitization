import dotenv from "dotenv";

dotenv.config();

/**
 * 🔹 ENV VARIABLES (WITH DEFAULTS)
 */

export const PORT = process.env.PORT || 5000;

export const MONGO_URI = process.env.MONGO_URI || "";

export const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export const NODE_ENV = process.env.NODE_ENV || "development";

/**
 * 🔹 EXTERNAL SERVICES
 */

export const WEATHER_API_KEY = process.env.WEATHER_API_KEY || "";

export const FIREBASE_SERVER_KEY = process.env.FIREBASE_SERVER_KEY || "";

/**
 * 🔹 OTP CONFIG (for mobile auth)
 */
export const OTP_EXPIRY_MINUTES = process.env.OTP_EXPIRY_MINUTES || 5;