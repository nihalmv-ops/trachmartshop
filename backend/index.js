import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/dbConnection.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

/* ==========================================
   MIDDLEWARE
========================================== */

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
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
   ERROR HANDLING
========================================== */

app.use(notFound);
app.use(errorHandler);

/* ==========================================
   START SERVER
========================================== */

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`[Server] TechNest API running on http://localhost:${PORT}`);
  });
}

startServer();
