import express from "express";
import cors from "cors";
import morgan from "morgan";

import routes from "./routes/index.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

/**
 * 🔹 GLOBAL MIDDLEWARES
 */
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

/**
 * 🔹 HEALTH CHECK ROUTE
 */
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
  });
});

/**
 * 🔹 API ROUTES
 */
app.use("/api", routes);

/**
 * 🔹 ERROR HANDLER (MUST BE LAST)
 */
app.use(errorMiddleware);

export default app;