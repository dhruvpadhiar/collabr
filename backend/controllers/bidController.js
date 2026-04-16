import Bid from '../models/Bid.js';
import Campaign from '../models/Campaign.js';

// POST /api/bids — influencer places a bid
export const placeBid = async (req, res) => {
  try {
    const { campaignId, amount, message } = req.body;

    const campaign = await Campaign.findById(campaignId);
    if (!campaign || campaign.status !== 'active') {
      return res.status(404).json({ success: false, message: 'Campaign not found or closed' });
    }

    const existing = await Bid.findOne({ campaign: campaignId, influencer: req.user.id });
    if (existing) {
      return res.status(409).json({ success: false, message: 'You already placed a bid on this campaign' });
    }

    const bid = await Bid.create({
      campaign: campaignId,
      influencer: req.user.id,
      amount: Number(amount),
      message,
    });

    return res.status(201).json({ success: true, data: bid });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/bids/mine — influencer's own bids
export const getMyBids = async (req, res) => {
  try {
    const bids = await Bid.find({ influencer: req.user.id })
      .populate('campaign', 'title business deadline')
      .populate({ path: 'campaign', populate: { path: 'business', select: 'businessName city' } })
      .sort({ createdAt: -1 });

    const shaped = bids.map((b) => ({
      id: b._id,
      campaignId: b.campaign?._id,
      campaignTitle: b.campaign?.title || '',
      brandName: b.campaign?.business?.businessName || '',
      city: b.campaign?.business?.city || '',
      amount: b.amount,
      message: b.message,
      status: b.status,
      createdAt: b.createdAt,
    }));

    return res.json({ success: true, data: shaped });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/bids/campaign/:campaignId — business reviews bids for a campaign
export const getBidsForCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.campaignId);
    if (!campaign || campaign.business.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorised' });
    }

    const bids = await Bid.find({ campaign: req.params.campaignId })
      .populate('influencer', 'fullName followerRange nicheTags isVerified')
      .sort({ createdAt: -1 });

    const shaped = bids.map((b) => ({
      id: b._id,
      influencerName: b.influencer?.fullName || '',
      followers: b.influencer?.followerRange || '',
      nicheTags: b.influencer?.nicheTags || [],
      isVerified: b.influencer?.isVerified || false,
      amount: b.amount,
      message: b.message,
      status: b.status,
    }));

    return res.json({ success: true, data: shaped });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/bids/all — all pending bids across business's campaigns
export const getAllBidsForBusiness = async (req, res) => {
  try {
    const campaigns = await Campaign.find({ business: req.user.id }).select('_id');
    const campaignIds = campaigns.map((c) => c._id);

    const bids = await Bid.find({ campaign: { $in: campaignIds }, status: 'pending' })
      .populate('influencer', 'fullName followerRange nicheTags')
      .populate('campaign', 'title')
      .sort({ createdAt: -1 });

    const shaped = bids.map((b) => ({
      id: b._id,
      campaignTitle: b.campaign?.title || '',
      influencerName: b.influencer?.fullName || '',
      followers: b.influencer?.followerRange || '',
      nicheTags: b.influencer?.nicheTags || [],
      amount: b.amount,
      message: b.message,
      status: b.status,
    }));

    return res.json({ success: true, data: shaped });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/bids/:id — accept or decline
export const updateBidStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['accepted', 'declined'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const bid = await Bid.findById(req.params.id).populate('campaign');
    if (!bid) return res.status(404).json({ success: false, message: 'Bid not found' });

    if (bid.campaign.business.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorised' });
    }

    bid.status = status;
    await bid.save();

    return res.json({ success: true, data: { id: bid._id, status: bid.status } });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/bids/stats — influencer dashboard stats
export const getInfluencerBidStats = async (req, res) => {
  try {
    const [active, completed] = await Promise.all([
      Bid.countDocuments({ influencer: req.user.id, status: 'pending' }),
      Bid.countDocuments({ influencer: req.user.id, status: 'accepted' }),
    ]);
    return res.json({ success: true, data: { activeBids: active, completedCollabs: completed } });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
