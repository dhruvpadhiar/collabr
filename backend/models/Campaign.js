import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema(
  {
    business: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, minlength: 50 },
    isBarterOnly: { type: Boolean, default: false },
    budgetMin: { type: Number, default: 0 },
    budgetMax: { type: Number, default: 0 },
    tags: [{ type: String, trim: true }],
    deadline: { type: Date, required: true },
    status: { type: String, enum: ['active', 'closed', 'completed'], default: 'active' },
  },
  { timestamps: true }
);

const Campaign = mongoose.model('Campaign', campaignSchema);
export default Campaign;
