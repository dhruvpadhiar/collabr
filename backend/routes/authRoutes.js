import express from 'express';
import * as authController from '../controllers/authController.js';

const router = express.Router();

// Signup
router.post('/signup/business', authController.signupBusiness);
router.post('/signup/influencer', authController.signupInfluencer);

// Login (Step 1 — credentials → OTP)
router.post('/login', authController.login);

// Login (Step 2 — verify OTP → JWT)
router.post('/verify-otp', authController.verifyOtp);

// Resend OTP
router.post('/resend-otp', authController.resendOtp);

export default router;
