import mongoose from 'mongoose';

const bidSchema = new mongoose.Schema(
  {
    campaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true },
    influencer: { type: mongoose.Schema.Types.ObjectId, ref: 'Influencer', required: true },
    amount: { type: Number, required: true, min: 0 },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
  },
  { timestamps: true }
);

// One bid per influencer per campaign
bidSchema.index({ campaign: 1, influencer: 1 }, { unique: true });

const Bid = mongoose.model('Bid', bidSchema);
export default Bid;
