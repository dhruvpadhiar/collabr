import Business from '../models/Business.js';
import Influencer from '../models/Influencer.js';
import Otp from '../models/Otp.js';
import generateToken from '../utils/generateToken.js';
import { generateOtp, sendOtp } from '../utils/generateOtp.js';

// Helper: pick the right model
const getModel = (userType) =>
  userType === 'business' ? Business : Influencer;

// =============================================================
//  SIGNUP — Business
// =============================================================
export const signupBusiness = async (req, res) => {
  try {
    const { email } = req.body;

    // Check if email already registered
    const exists = await Business.findOne({ email });
    if (exists) {
      return res
        .status(409)
        .json({ success: false, message: 'Email already registered as a Business' });
    }

    const business = await Business.create(req.body);

    return res.status(201).json({
      success: true,
      message: 'Business account created successfully',
      data: {
        id: business._id,
        businessName: business.businessName,
        email: business.email,
      },
    });
  } catch (error) {
    console.error('signupBusiness error:', error);
    return res
      .status(500)
      .json({ success: false, message: 'Server error', error: error.message });
  }
};

// =============================================================
//  SIGNUP — Influencer
// =============================================================
export const signupInfluencer = async (req, res) => {
  try {
    const { email } = req.body;

    const exists = await Influencer.findOne({ email });
    if (exists) {
      return res
        .status(409)
        .json({ success: false, message: 'Email already registered as an Influencer' });
    }

    const influencer = await Influencer.create(req.body);

    return res.status(201).json({
      success: true,
      message: 'Influencer account created successfully',
      data: {
        id: influencer._id,
        fullName: influencer.fullName,
        email: influencer.email,
      },
    });
  } catch (error) {
    console.error('signupInfluencer error:', error);
    return res
      .status(500)
      .json({ success: false, message: 'Server error', error: error.message });
  }
};

// =============================================================
//  LOGIN (Step 1) — verify credentials, send OTP
// =============================================================
export const login = async (req, res) => {
  try {
    const { password, userType } = req.body;
    // Identifier can be email (both) or phone (influencer only)
    const identifier = req.body.email || req.body.phone;

    if (!identifier) {
      return res
        .status(400)
        .json({ success: false, message: 'Email or phone is required' });
    }

    const Model = getModel(userType);

    // Build query — business: email only; influencer: email OR phone
    let query;
    if (userType === 'business') {
      query = { email: identifier.toLowerCase() };
    } else {
      // Try email first, fall back to phone
      query = identifier.includes('@')
        ? { email: identifier.toLowerCase() }
        : { phone: identifier };
    }

    const user = await Model.findOne(query).select('+password');
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: 'Invalid credentials' });
    }

    // ---- Generate & "send" OTP ----
    // Determine where to send OTP
    let otpTarget;
    if (userType === 'business') {
      // Business: OTP sent to phone
      otpTarget = user.phone;
    } else {
      // Influencer: OTP sent to whichever channel was NOT used to log in
      otpTarget = identifier.includes('@') ? user.phone : user.email;
    }

    // Delete any existing OTPs for this user
    await Otp.deleteMany({ userId: user._id });

    const otpCode = generateOtp();
    const expiresAt = new Date(
      Date.now() + (parseInt(process.env.OTP_EXPIRES_MINUTES) || 10) * 60 * 1000
    );

    await Otp.create({
      userId: user._id,
      userType: userType === 'business' ? 'Business' : 'Influencer',
      code: otpCode,
      identifier: otpTarget,
      expiresAt,
    });

    sendOtp(otpTarget, otpCode);

    return res.status(200).json({
      success: true,
      message: `OTP sent to ${otpTarget}`,
      otpRequired: true,
      data: {
        userId: user._id,
        userType,
        otpSentTo: otpTarget,
      },
    });
  } catch (error) {
    console.error('login error:', error);
    return res
      .status(500)
      .json({ success: false, message: 'Server error', error: error.message });
  }
};

// =============================================================
//  VERIFY OTP (Step 2) — issue JWT
// =============================================================
export const verifyOtp = async (req, res) => {
  try {
    const { otp, userId, userType } = req.body;
    const modelUserType = userType === 'business' ? 'Business' : 'Influencer';

    const otpRecord = await Otp.findOne({
      userId,
      userType: modelUserType,
    });

    if (!otpRecord) {
      return res
        .status(400)
        .json({ success: false, message: 'OTP not found or already expired' });
    }

    if (new Date() > otpRecord.expiresAt) {
      await Otp.deleteOne({ _id: otpRecord._id });
      return res
        .status(400)
        .json({ success: false, message: 'OTP has expired. Please request a new one.' });
    }

    if (otpRecord.code !== otp) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid OTP' });
    }

    // OTP is valid — clean up and issue token
    await Otp.deleteOne({ _id: otpRecord._id });

    const token = generateToken(userId, modelUserType);

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      userType,
    });
  } catch (error) {
    console.error('verifyOtp error:', error);
    return res
      .status(500)
      .json({ success: false, message: 'Server error', error: error.message });
  }
};

// =============================================================
//  RESEND OTP
// =============================================================
export const resendOtp = async (req, res) => {
  try {
    const { userId, userType } = req.body;

    if (!userId || !userType) {
      return res
        .status(400)
        .json({ success: false, message: 'userId and userType are required' });
    }

    const modelUserType = userType === 'business' ? 'Business' : 'Influencer';

    // Enforce 30-second cooldown
    const existingOtp = await Otp.findOne({ userId, userType: modelUserType });
    if (existingOtp) {
      const secondsSinceCreated =
        (Date.now() - new Date(existingOtp.createdAt).getTime()) / 1000;
      if (secondsSinceCreated < 30) {
        const waitSeconds = Math.ceil(30 - secondsSinceCreated);
        return res.status(429).json({
          success: false,
          message: `Please wait ${waitSeconds} seconds before requesting a new OTP`,
        });
      }
    }

    // Look up user to get contact info
    const Model = getModel(userType);
    const user = await Model.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: 'User not found' });
    }

    // Delete old OTPs and create a new one
    await Otp.deleteMany({ userId });

    const otpCode = generateOtp();
    const expiresAt = new Date(
      Date.now() + (parseInt(process.env.OTP_EXPIRES_MINUTES) || 10) * 60 * 1000
    );

    // Determine target (use same logic as login — for resend we default to phone)
    const otpTarget = user.phone || user.email;

    await Otp.create({
      userId: user._id,
      userType: modelUserType,
      code: otpCode,
      identifier: otpTarget,
      expiresAt,
    });

    sendOtp(otpTarget, otpCode);

    return res.status(200).json({
      success: true,
      message: `OTP resent to ${otpTarget}`,
      otpSentTo: otpTarget,
    });
  } catch (error) {
    console.error('resendOtp error:', error);
    return res
      .status(500)
      .json({ success: false, message: 'Server error', error: error.message });
  }
};
