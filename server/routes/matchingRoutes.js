import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get matched mentors
router.get('/mentors', authenticate, authorize('student'), async (req, res) => {
  res.json({ success: true, message: 'Get matched mentors' });
});

// Get match details
router.get('/details/:matchId', authenticate, async (req, res) => {
  res.json({ success: true, message: 'Get match details' });
});

export default router;
