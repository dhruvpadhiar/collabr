import jwt from 'jsonwebtoken';
import Business from '../models/Business.js';
import Influencer from '../models/Influencer.js';

/**
 * Protect routes — verifies JWT and attaches req.user.
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: 'Not authorized — no token' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user from the correct collection
    const Model = decoded.userType === 'Business' ? Business : Influencer;
    const user = await Model.findById(decoded.id);

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'User no longer exists' });
    }

    req.user = user;
    req.userType = decoded.userType;
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: 'Not authorized — token invalid' });
  }
};

/**
 * Restrict route to a specific user type ('Business' or 'Influencer').
 */
export const requireRole = (role) => (req, res, next) => {
  if (req.userType !== role) {
    return res.status(403).json({ success: false, message: `Access restricted to ${role} accounts` });
  }
  next();
};
