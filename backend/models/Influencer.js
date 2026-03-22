import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

export const NICHE_TAGS = [
  'Food',
  'Travel',
  'Beauty',
  'Fashion',
  'Fitness',
  'Tech',
  'Gaming',
  'Music',
  'Lifestyle',
  'Education',
];

export const FOLLOWER_RANGES = [
  '1K - 5K',
  '5K - 10K',
  '10K - 25K',
  '25K - 50K',
  '50K - 100K',
  '100K - 250K',
  '250K - 500K',
  '500K - 1M',
  '1M+',
];

const influencerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    socialPlatform: {
      type: String,
      required: [true, 'Social media platform is required'],
      trim: true,
    },
    socialAccountLink: {
      type: String,
      required: [true, 'Social account link is required'],
      trim: true,
    },
    youtubeLink: { type: String, trim: true },
    nicheTags: {
      type: [String],
      required: [true, 'At least one niche tag is required'],
      validate: {
        validator: (v) => v.length >= 1 && v.length <= 3,
        message: 'You must select between 1 and 3 niche tags',
      },
      enum: {
        values: NICHE_TAGS,
        message: '{VALUE} is not a valid niche tag',
      },
    },
    followerRange: {
      type: String,
      required: [true, 'Follower range is required'],
      enum: {
        values: FOLLOWER_RANGES,
        message: '{VALUE} is not a valid follower range',
      },
    },
    baseRate: {
      type: Number,
      required: [true, 'Base rate is required'],
      min: [0, 'Base rate cannot be negative'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },

    // --- Optional fields ---
    secondSocialHandle: { type: String, trim: true },
    portfolioLinks: {
      type: [String],
      validate: {
        validator: (v) => v.length <= 3,
        message: 'Maximum 3 portfolio links allowed',
      },
    },
    shortBio: { type: String, trim: true, maxlength: 500 },
    profilePhoto: { type: String, trim: true }, // URL only
  },
  { timestamps: true }
);

// --- Hash password before saving ---
influencerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// --- Compare candidate password ---
influencerSchema.methods.matchPassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const Influencer = mongoose.model('Influencer', influencerSchema);
export default Influencer;
