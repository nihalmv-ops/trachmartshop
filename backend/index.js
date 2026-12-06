import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "./config/dbConnection.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

/* ==========================================
   MIDDLEWARE
========================================== */

const allowedOrigins = [
  process.env.CLIENT_URL || "http://localhost:5173",
  process.env.ADMIN_URL || "http://localhost:5174",
  ...(process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(",").map((origin) => origin.trim())
    : []),
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests without an Origin header (e.g. Postman, curl, server-to-server)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      const corsError = new Error(`CORS policy blocked origin: ${origin}`);
      corsError.statusCode = 403;
      return callback(corsError);
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ==========================================
   HEALTH CHECK
========================================== */

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TechNest API is running",
  });
});

/* ==========================================
   API ROUTES
========================================== */

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);

/* ==========================================
   ERROR HANDLING
========================================== */

app.use(notFound);
app.use(errorHandler);

/* ==========================================
   START SERVER AFTER DB CONNECTION
========================================== */

const PORT = Number(process.env.PORT) || 5000;
let server = null;

async function shutdown(signal) {
  console.log(`[Server] ${signal} received. Closing server...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("unhandledRejection", (reason) => {
  console.error("[Server] Unhandled Rejection:", reason);
});

process.on("uncaughtException", (err) => {
  console.error("[Server] Uncaught Exception:", err);
  process.exit(1);
});

async function startServer() {
  try {
    await connectDB();

    server = app.listen(PORT, (err) => {
      if (err) {
        if (err.code === "EADDRINUSE") {
          console.error(
            `[Server] Port ${PORT} is already in use. Stop the other process using port ${PORT} and try again.`
          );
        } else {
          console.error(`[Server] HTTP server error: ${err.message}`);
        }
        process.exit(1);
      }

      console.log(`[Server] TechNest API running on http://localhost:${PORT}`);
    });

    server.on("error", (err) => {
      console.error(`[Server] HTTP server error: ${err.message}`);
      process.exit(1);
    });
  } catch (error) {
    console.error(
      `[Server] Failed to start due to database connection error: ${error.message}`
    );
    process.exit(1);
  }
}

startServer();
