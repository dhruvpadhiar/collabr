import express from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import {
  placeBid,
  getMyBids,
  getBidsForCampaign,
  getAllBidsForBusiness,
  updateBidStatus,
  getInfluencerBidStats,
} from '../controllers/bidController.js';

const router = express.Router();

router.post('/', protect, requireRole('Influencer'), placeBid);
router.get('/mine', protect, requireRole('Influencer'), getMyBids);
router.get('/stats', protect, requireRole('Influencer'), getInfluencerBidStats);
router.get('/all', protect, requireRole('Business'), getAllBidsForBusiness);
router.get('/campaign/:campaignId', protect, requireRole('Business'), getBidsForCampaign);
router.patch('/:id', protect, requireRole('Business'), updateBidStatus);

export default router;
