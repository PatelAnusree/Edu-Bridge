import Student from '../models/Student.js';
import { detectIntent } from '../services/intentService.js';
import { buildPrompt } from '../services/promptService.js';
import { generateAIResponse } from '../services/aiService.js';
import { getDashboardData } from '../services/dashboardService.js';
import { getQuizContext } from '../services/quizService.js';
import { getMentorRecommendationContext } from '../services/mentorService.js';
import { getStudyPlanContext } from '../services/studyPlanService.js';

const loadStudent = async (userId) => {
    return Student.findOne({ userId }).populate('userId', 'fullName email phoneNumber profilePhoto');
};

const normalizeMessage = (value = '') => value.toString().trim();

export const chat = async (req, res) => {
    try {
        if (!process.env.GROQ_API_KEY) {
            return res.status(500).json({
                success: false,
                message: 'Chat service is not configured.',
            });
        }

        const message = normalizeMessage(req.body?.message);
        if (!message) {
            return res.status(400).json({
                success: false,
                message: 'Message is required.',
            });
        }

        const student = await loadStudent(req.userId);
        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student profile not found.',
            });
        }

        const intent = detectIntent(message);

        let payload = null;
        if (intent === 'dashboard' || intent === 'progress' || intent === 'certificate') {
            payload = await getDashboardData(student);
        } else if (intent === 'study_plan') {
            payload = await getStudyPlanContext(student);
        } else if (intent === 'mentor') {
            payload = await getMentorRecommendationContext(student);
        } else if (intent === 'quiz') {
            payload = await getQuizContext(student);
        }

        const prompt = buildPrompt({ intent, student, payload });
        const response = await generateAIResponse({ prompt, message });

        return res.status(200).json({
            success: true,
            intent,
            response,
            meta: {
                studentId: student._id,
                intent,
            },
        });
    } catch (error) {
        console.error('Chat controller error:', error);
        return res.status(500).json({
            success: false,
            message: 'Chat is unavailable right now. Please try again later.',
        });
    }
};