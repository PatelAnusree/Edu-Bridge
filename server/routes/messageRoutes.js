import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Send message
router.post('/send', authenticate, async (req, res) => {
  res.json({ success: true, message: 'Send message' });
});

// Get conversation
router.get('/conversation/:userId', authenticate, async (req, res) => {
  res.json({ success: true, message: 'Get conversation' });
});

// Mark as read
router.post('/:messageId/read', authenticate, async (req, res) => {
  res.json({ success: true, message: 'Mark as read' });
});

export default router;
