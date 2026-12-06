import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/dbConnection.js";
import User from "../models/User.js";

dotenv.config();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

async function promptForMissingCredentials() {
  let name = process.env.ADMIN_NAME?.trim() || "";
  let email = process.env.ADMIN_EMAIL?.trim().toLowerCase() || "";
  let password = process.env.ADMIN_PASSWORD || "";

  if (name && email && password) {
    return { name, email, password };
  }

  if (!input.isTTY) {
    throw new Error(
      "Missing ADMIN_NAME, ADMIN_EMAIL, or ADMIN_PASSWORD environment variables in non-interactive mode."
    );
  }

  const rl = createInterface({ input, output });
  try {
    if (!name) {
      name = (await rl.question("Admin Name: ")).trim();
    }
    if (!email) {
      email = (await rl.question("Admin Email: ")).trim().toLowerCase();
    }
    if (!password) {
      password = await rl.question("Admin Password (min 8 chars): ");
    }
  } finally {
    rl.close();
  }

  return { name, email, password };
}

async function seedAdmin() {
  if (process.env.NODE_ENV === "production") {
    console.error(
      "[Admin Seed] Aborted: This setup script is disabled in production."
    );
    process.exit(1);
  }

  try {
    const { name, email, password } = await promptForMissingCredentials();

    if (!name || !email || !password) {
      throw new Error("Admin name, email, and password are all required.");
    }

    if (!EMAIL_REGEX.test(email)) {
      throw new Error("Please provide a valid admin email address.");
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      throw new Error(
        `Admin password must be at least ${MIN_PASSWORD_LENGTH} characters long.`
      );
    }

    await connectDB();

    const existingAdmin = await User.findOne({ role: "admin" }).select("_id email");
    if (existingAdmin) {
      console.log(
        `[Admin Seed] An admin account already exists (${existingAdmin.email}). Skipping creation to prevent duplicates.`
      );
      return;
    }

    const existingEmail = await User.findOne({ email }).select("_id role");
    if (existingEmail) {
      console.error(
        `[Admin Seed] A user with email "${email}" already exists with role "${existingEmail.role}".`
      );
      process.exitCode = 1;
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });

    console.log(
      `[Admin Seed] Admin account created successfully: ${admin.email} (ID: ${admin._id})`
    );
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

seedAdmin().catch((error) => {
  console.error(`[Admin Seed] Error: ${error.message}`);
  process.exit(1);
});
