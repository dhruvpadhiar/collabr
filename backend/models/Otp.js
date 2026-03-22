import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'userType',
  },
  userType: {
    type: String,
    required: true,
    enum: ['Business', 'Influencer'],
  },
  code: {
    type: String,
    required: true,
  },
  identifier: {
    type: String,
    required: true, // email or phone the OTP was "sent" to
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 600, // TTL index — auto-delete after 10 minutes
  },
});

const Otp = mongoose.model('Otp', otpSchema);
export default Otp;
