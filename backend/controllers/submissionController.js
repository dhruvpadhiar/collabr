import Submission from '../models/Submission.js';
import Bid from '../models/Bid.js';
import Campaign from '../models/Campaign.js';

// POST /api/submissions — influencer submits content
export const submitContent = async (req, res) => {
  try {
    const { campaignId, contentLink, fileUrls } = req.body;

    // Must have an accepted bid
    const bid = await Bid.findOne({ campaign: campaignId, influencer: req.user.id, status: 'accepted' });
    if (!bid) {
      return res.status(403).json({ success: false, message: 'No accepted bid found for this campaign' });
    }

    const existing = await Submission.findOne({ campaign: campaignId, influencer: req.user.id });
    if (existing) {
      existing.contentLink = contentLink || existing.contentLink;
      if (fileUrls?.length) existing.fileUrls = fileUrls;
      existing.status = 'pending';
      await existing.save();
      return res.json({ success: true, data: existing });
    }

    const submission = await Submission.create({
      campaign: campaignId,
      influencer: req.user.id,
      contentLink,
      fileUrls: fileUrls || [],
    });

    return res.status(201).json({ success: true, data: submission });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/submissions/pending — business sees pending submissions
export const getPendingSubmissions = async (req, res) => {
  try {
    const campaigns = await Campaign.find({ business: req.user.id }).select('_id title');
    const campaignIds = campaigns.map((c) => c._id);
    const campaignMap = Object.fromEntries(campaigns.map((c) => [c._id.toString(), c.title]));

    const submissions = await Submission.find({ campaign: { $in: campaignIds }, status: 'pending' })
      .populate('influencer', 'fullName')
      .sort({ createdAt: -1 });

    const shaped = submissions.map((s) => ({
      id: s._id,
      campaignTitle: campaignMap[s.campaign.toString()] || '',
      influencerName: s.influencer?.fullName || '',
      contentLink: s.contentLink,
      fileUrls: s.fileUrls,
      status: s.status,
      createdAt: s.createdAt,
    }));

    return res.json({ success: true, data: shaped });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/submissions/:id — approve or reject
export const reviewSubmission = async (req, res) => {
  try {
    const { status, feedback } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const submission = await Submission.findById(req.params.id).populate('campaign');
    if (!submission) return res.status(404).json({ success: false, message: 'Submission not found' });

    if (submission.campaign.business.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorised' });
    }

    submission.status = status;
    if (feedback) submission.feedback = feedback;
    await submission.save();

    return res.json({ success: true, data: { id: submission._id, status: submission.status } });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
