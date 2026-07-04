import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all users
router.get('/users', authenticate, authorize('admin'), async (req, res) => {
  res.json({ success: true, message: 'Get all users' });
});

// Get all mentor applications
router.get('/applications', authenticate, authorize('admin'), async (req, res) => {
  res.json({ success: true, message: 'Get mentor applications' });
});

// Approve mentor
router.post('/approve-mentor/:mentorId', authenticate, authorize('admin'), async (req, res) => {
  res.json({ success: true, message: 'Approve mentor' });
});

// Reject mentor
router.post('/reject-mentor/:mentorId', authenticate, authorize('admin'), async (req, res) => {
  res.json({ success: true, message: 'Reject mentor' });
});

// Get dashboard stats
router.get('/dashboard', authenticate, authorize('admin'), async (req, res) => {
  res.json({ success: true, message: 'Get admin dashboard' });
});

export default router;
