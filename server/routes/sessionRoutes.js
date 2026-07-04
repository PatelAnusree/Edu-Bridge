import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Book session
router.post('/book', authenticate, async (req, res) => {
  res.json({ success: true, message: 'Book session' });
});

// Get user sessions
router.get('/my-sessions', authenticate, async (req, res) => {
  res.json({ success: true, message: 'Get my sessions' });
});

// Cancel session
router.post('/:sessionId/cancel', authenticate, async (req, res) => {
  res.json({ success: true, message: 'Cancel session' });
});

// Reschedule session
router.post('/:sessionId/reschedule', authenticate, async (req, res) => {
  res.json({ success: true, message: 'Reschedule session' });
});

export default router;
