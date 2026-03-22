import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

export const BUSINESS_CATEGORIES = [
  'Restaurant/Cafe',
  'Cloud Kitchen',
  'Event/Concert',
  'D2C Brand',
  'App/SaaS',
  'Gym/Wellness',
  'Retail/Salon',
  'Real Estate',
  'EdTech',
  'Other',
];

const businessSchema = new mongoose.Schema(
  {
    businessName: {
      type: String,
      required: [true, 'Business name is required'],
      trim: true,
    },
    businessCategory: {
      type: String,
      required: [true, 'Business category is required'],
      enum: {
        values: BUSINESS_CATEGORIES,
        message: '{VALUE} is not a valid business category',
      },
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // don't return password in queries by default
    },
    verificationDocument: {
      type: {
        type: String,
        enum: ['fssai', 'gst'],
        required: [true, 'Verification document type is required'],
      },
      value: {
        type: String,
        required: [true, 'Verification document value is required'],
      },
    },

    // --- Optional fields (can fill later) ---
    websiteUrl: { type: String, trim: true },
    socialPlatform: { type: String, trim: true },
    socialAccountLink: { type: String, trim: true },
    businessDescription: { type: String, trim: true },
    profilePhoto: { type: String, trim: true }, // URL only
  },
  { timestamps: true }
);

// --- Hash password before saving ---
businessSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// --- Compare candidate password ---
businessSchema.methods.matchPassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const Business = mongoose.model('Business', businessSchema);
export default Business;
