import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Mentor registration
router.post('/register', authenticate, authorize('mentor'), async (req, res) => {
  res.json({ success: true, message: 'Mentor registration endpoint' });
});

// Get mentor profile
router.get('/profile', authenticate, authorize('mentor'), async (req, res) => {
  res.json({ success: true, message: 'Get mentor profile' });
});

// Update mentor profile
router.put('/profile', authenticate, authorize('mentor'), async (req, res) => {
  res.json({ success: true, message: 'Update mentor profile' });
});

// Get dashboard
router.get('/dashboard', authenticate, authorize('mentor'), async (req, res) => {
  res.json({ success: true, message: 'Get mentor dashboard' });
});

export default router;
