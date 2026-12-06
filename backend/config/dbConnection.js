import dns from "node:dns";
import mongoose from "mongoose";

const DB_NAME = "ecommerce_db";

let listenersRegistered = false;

/**
 * Connect to MongoDB using the MONGO_URI environment variable
 * and bind to the ecommerce_db database.
 */
export async function connectDB() {
  const uri = process.env.MONGO_URI?.trim();

  if (!uri) {
    throw new Error(
      "MONGO_URI is not configured in backend/.env. Set a valid MongoDB connection string."
    );
  }

  // On Windows, Node's c-ares resolver can default to loopback (127.0.0.1),
  // causing mongodb+srv:// SRV lookups to fail with ECONNREFUSED.
  if (uri.startsWith("mongodb+srv://")) {
    const currentServers = dns.getServers();
    const onlyLoopback =
      currentServers.length === 0 ||
      currentServers.every((s) => s === "127.0.0.1" || s === "::1");
    if (onlyLoopback) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }
  }

  if (!listenersRegistered) {
    mongoose.connection.on("error", (err) => {
      console.error(`[DB] MongoDB runtime error: ${err.message}`);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("[DB] MongoDB disconnected.");
    });

    listenersRegistered = true;
  }

  try {
    const conn = await mongoose.connect(uri, {
      dbName: DB_NAME,
    });

    console.log(
      `[DB] MongoDB connected: ${conn.connection.host} (Database: ${conn.connection.name})`
    );
    return conn;
  } catch (error) {
    console.error(`[DB] MongoDB connection failed: ${error.message}`);
    throw error;
  }
}

export default connectDB;
