import mongoose from "mongoose";

/**
 * Connect to MongoDB using the MONGO_URI environment variable.
 * Skips connection with a warning if MONGO_URI is not configured yet.
 */
export async function connectDB() {
  const uri = process.env.MONGO_URI?.trim();

  if (!uri) {
    console.warn(
      "[DB] MONGO_URI is not set in .env — skipping database connection for now."
    );
    return null;
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`[DB] MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`[DB] MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
}

export default connectDB;
