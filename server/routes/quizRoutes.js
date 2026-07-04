import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  getAllQuizzes,
  getQuiz,
  submitQuiz,
  getQuizResults,
  createQuiz,
} from '../controllers/quizController.js';

const router = express.Router();

// Get all quizzes
router.get('/', authenticate, getAllQuizzes);

// Get quiz by ID
router.get('/:quizId', authenticate, getQuiz);

// Submit quiz
router.post('/:quizId/submit', authenticate, submitQuiz);

// Get quiz results
router.get('/results/:quizId', authenticate, getQuizResults);

// Create quiz (admin only)
router.post('/create', authenticate, authorize('admin'), createQuiz);

export default router;
