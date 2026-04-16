import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema(
  {
    campaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true },
    influencer: { type: mongoose.Schema.Types.ObjectId, ref: 'Influencer', required: true },
    contentLink: { type: String, trim: true },
    fileUrls: [{ type: String, trim: true }],
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    feedback: { type: String, trim: true },
  },
  { timestamps: true }
);

const Submission = mongoose.model('Submission', submissionSchema);
export default Submission;
