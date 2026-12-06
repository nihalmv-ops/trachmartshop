import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { formatUserResponse } from "../controllers/authController.js";

const router = express.Router();

/**
 * @desc    Return only the authenticated user's profile
 * @route   GET /api/user/profile
 * @access  Private
 */
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      ...formatUserResponse(req.user),
      address: req.user.address || {},
      createdAt: req.user.createdAt,
      updatedAt: req.user.updatedAt,
    },
  });
});

export default router;
