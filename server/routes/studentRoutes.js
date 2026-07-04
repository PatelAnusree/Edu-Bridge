import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  getStudentDashboard,
  getStudentProfile,
  getStudentQuizzes,
  triggerMatching,
} from '../controllers/studentController.js';

const router = express.Router();

router.get('/dashboard', authenticate, authorize('student'), getStudentDashboard);
router.get('/profile', authenticate, authorize('student'), getStudentProfile);
router.get('/my-quizzes', authenticate, authorize('student'), getStudentQuizzes);
router.post('/trigger-matching', authenticate, authorize('student'), triggerMatching);

export default router;
