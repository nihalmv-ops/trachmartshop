import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * Verify JWT from the Authorization header ("Bearer <token>"),
 * load the latest user record from MongoDB, and attach it to req.user.
 */
export async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || typeof authHeader !== "string") {
      return res.status(401).json({
        success: false,
        message: "Not authorized, authentication token is required",
      });
    }

    const parts = authHeader.trim().split(/\s+/);
    if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, invalid authorization header format",
      });
    }

    const token = parts[1];
    const secret = process.env.JWT_SECRET?.trim();

    if (!secret) {
      const err = new Error("JWT configuration error");
      err.statusCode = 500;
      return next(err);
    }

    let decoded;
    try {
      decoded = jwt.verify(token, secret);
    } catch (jwtError) {
      const message =
        jwtError.name === "TokenExpiredError"
          ? "Not authorized, token has expired"
          : "Not authorized, invalid token";
      return res.status(401).json({
        success: false,
        message,
      });
    }

    if (!decoded?.id) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, invalid token payload",
      });
    }

    // Always read user and role from MongoDB rather than trusting request data.
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, user account no longer exists",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Access denied. Your account is inactive.",
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
}

/**
 * Restrict route access to authenticated users with role === "admin".
 * Must be used after the protect middleware.
 */
export function adminOnly(req, res, next) {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Not authorized, authentication required",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin privileges required.",
    });
  }

  return next();
}
