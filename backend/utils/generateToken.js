import jwt from "jsonwebtoken";

/**
 * Generate a signed JSON Web Token containing user ID and role.
 * Reads JWT_SECRET from environment variables.
 */
export function generateToken(userId, role = "user") {
  const secret = process.env.JWT_SECRET?.trim();

  if (!secret) {
    const err = new Error("JWT configuration error");
    err.statusCode = 500;
    throw err;
  }

  const expiresIn = process.env.JWT_EXPIRE?.trim() || "7d";

  return jwt.sign({ id: userId, role }, secret, { expiresIn });
}

export default generateToken;
