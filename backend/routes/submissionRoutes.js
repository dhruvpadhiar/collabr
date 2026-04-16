import express from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import { submitContent, getPendingSubmissions, reviewSubmission } from '../controllers/submissionController.js';

const router = express.Router();

router.post('/', protect, requireRole('Influencer'), submitContent);
router.get('/pending', protect, requireRole('Business'), getPendingSubmissions);
router.patch('/:id', protect, requireRole('Business'), reviewSubmission);

export default router;
