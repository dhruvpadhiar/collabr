import jwt from 'jsonwebtoken';

/**
 * Sign a JWT containing the user's id and userType.
 * @param {string} id        — Mongoose ObjectId
 * @param {string} userType  — 'Business' | 'Influencer'
 * @returns {string} signed JWT
 */
const generateToken = (id, userType) => {
  return jwt.sign({ id, userType }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

export default generateToken;
