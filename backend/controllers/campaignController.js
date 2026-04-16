import Campaign from '../models/Campaign.js';

// GET /api/campaigns — public feed (influencer)
export const getCampaigns = async (req, res) => {
  try {
    const { niche } = req.query;
    const filter = { status: 'active' };
    if (niche && niche !== 'all') filter.tags = niche;

    const campaigns = await Campaign.find(filter)
      .populate('business', 'businessName city isVerified')
      .sort({ createdAt: -1 });

    const now = Date.now();
    const shaped = campaigns.map((c) => ({
      id: c._id,
      brandName: c.business?.businessName || 'Unknown',
      city: c.business?.city || '',
      isVerified: c.business?.isVerified || false,
      title: c.title,
      description: c.description,
      isBarterOnly: c.isBarterOnly,
      budgetMin: c.budgetMin,
      budgetMax: c.budgetMax,
      tags: c.tags,
      daysLeft: Math.max(0, Math.ceil((new Date(c.deadline) - now) / 86400000)),
    }));

    return res.json({ success: true, data: shaped });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/campaigns/mine — business's own campaigns
export const getMyCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find({ business: req.user.id }).sort({ createdAt: -1 });
    const now = Date.now();
    const shaped = campaigns.map((c) => ({
      id: c._id,
      title: c.title,
      description: c.description,
      isBarterOnly: c.isBarterOnly,
      budgetMin: c.budgetMin,
      budgetMax: c.budgetMax,
      tags: c.tags,
      status: c.status,
      daysLeft: Math.max(0, Math.ceil((new Date(c.deadline) - now) / 86400000)),
    }));
    return res.json({ success: true, data: shaped });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/campaigns — create (business only)
export const createCampaign = async (req, res) => {
  try {
    const { title, description, isBarterOnly, budgetMin, budgetMax, daysLeft, tags } = req.body;

    const deadline = new Date(Date.now() + Number(daysLeft) * 86400000);

    const campaign = await Campaign.create({
      business: req.user.id,
      title,
      description,
      isBarterOnly: !!isBarterOnly,
      budgetMin: isBarterOnly ? 0 : Number(budgetMin),
      budgetMax: isBarterOnly ? 0 : Number(budgetMax),
      tags: tags || [],
      deadline,
    });

    return res.status(201).json({ success: true, data: campaign });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/campaigns/stats — dashboard summary
export const getCampaignStats = async (req, res) => {
  try {
    const active = await Campaign.countDocuments({ business: req.user.id, status: 'active' });
    const completed = await Campaign.countDocuments({ business: req.user.id, status: 'completed' });
    return res.json({ success: true, data: { activeCampaigns: active, completedCampaigns: completed } });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
