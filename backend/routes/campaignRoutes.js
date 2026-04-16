import express from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import {
  getCampaigns,
  getMyCampaigns,
  createCampaign,
  getCampaignStats,
} from '../controllers/campaignController.js';

const router = express.Router();

router.get('/', protect, getCampaigns);
router.get('/mine', protect, requireRole('Business'), getMyCampaigns);
router.get('/stats', protect, requireRole('Business'), getCampaignStats);
router.post('/', protect, requireRole('Business'), createCampaign);

export default router;
