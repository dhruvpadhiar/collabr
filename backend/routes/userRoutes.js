import express from 'express';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/me — returns the logged-in user's profile
router.get('/', protect, (req, res) => {
  const user = req.user.toObject();
  delete user.password;
  res.json({ success: true, data: { ...user, userType: req.userType } });
});

export default router;
