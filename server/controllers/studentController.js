import Student from '../models/Student.js';
import QuizResult from '../models/QuizResult.js';
import Quiz from '../models/Quiz.js';
import Match from '../models/Match.js';
import Notification from '../models/Notification.js';
import Session from '../models/Session.js';
import { matchStudentWithMentors } from '../services/matchingService.js';

// GET /api/students/dashboard
export const getStudentDashboard = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId });
    if (!student) return res.status(404).json({ success: false, message: 'Student profile not found' });

    // Quiz results
    const quizResults = await QuizResult.find({ studentId: student._id })
      .populate('quizId', 'title subject difficultyLevel')
      .sort({ createdAt: -1 })
      .limit(10);

    // Compute per-subject average
    const subjectScores = {};
    for (const r of quizResults) {
      const subj = r.quizId?.subject || 'Unknown';
      if (!subjectScores[subj]) subjectScores[subj] = { total: 0, count: 0 };
      subjectScores[subj].total += r.percentage;
      subjectScores[subj].count += 1;
    }
    const subjectProgress = Object.entries(subjectScores).map(([subject, data]) => ({
      subject,
      avgScore: Math.round(data.total / data.count),
    }));

    // Recommended mentors (top 3 from matching)
    let recommendedMentors = [];
    try {
      const matches = await Match.find({ studentId: student._id })
        .populate({ path: 'mentorId', populate: { path: 'userId', select: 'fullName profilePhoto' } })
        .sort({ matchScore: -1 })
        .limit(3);
      recommendedMentors = matches.map(m => ({
        matchId: m._id,
        matchScore: m.matchScore,
        matchCategory: m.matchCategory,
        mentor: {
          _id: m.mentorId?._id,
          name: m.mentorId?.userId?.fullName,
          photo: m.mentorId?.userId?.profilePhoto,
          subjects: m.mentorId?.academicSubjects,
          rating: m.mentorId?.averageRating,
          bio: m.mentorId?.bio,
        },
      }));
    } catch (_) {}

    // My mentors (accepted matches)
    const myMentors = await Match.find({ studentId: student._id, status: 'Accepted' })
      .populate({ path: 'mentorId', populate: { path: 'userId', select: 'fullName profilePhoto' } });

    // Upcoming sessions
    let upcomingSessions = [];
    try {
      upcomingSessions = await Session.find({
        studentId: student._id,
        status: 'Upcoming',
        scheduledDate: { $gte: new Date() },
      })
        .populate({ path: 'mentorId', populate: { path: 'userId', select: 'fullName' } })
        .sort({ scheduledDate: 1 })
        .limit(5);
    } catch (_) {}

    // Notifications (unread)
    const notifications = await Notification.find({ userId: req.userId, isRead: false })
      .sort({ createdAt: -1 })
      .limit(10);

    // Weekly activity — last 7 quiz attempts per day
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 6);
    const weeklyResults = await QuizResult.find({
      studentId: student._id,
      createdAt: { $gte: oneWeekAgo },
    });
    const weeklyActivity = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const dayStr = d.toISOString().split('T')[0];
      const count = weeklyResults.filter(r => r.createdAt.toISOString().split('T')[0] === dayStr).length;
      return { day: d.toLocaleDateString('en', { weekday: 'short' }), quizzes: count };
    });

    // Pending quizzes (quizzes for student's subjects not yet taken)
    const takenQuizIds = quizResults.map(r => r.quizId?._id?.toString());
    const pendingQuizzes = await Quiz.find({
      subject: { $in: student.subjectsInterested },
      isActive: true,
      _id: { $nin: takenQuizIds },
    }).select('title subject difficultyLevel duration').limit(5);

    res.json({
      success: true,
      data: {
        student: {
          _id: student._id,
          currentLevel: student.currentLevel,
          dailyStreak: student.dailyStreak,
          totalPoints: student.totalPoints,
          subjectsInterested: student.subjectsInterested,
          currentGrade: student.currentGrade,
          schoolName: student.schoolName,
          learningMode: student.learningMode,
          extraCurricularInterests: student.extraCurricularInterests,
          quizCompleted: quizResults.length > 0,
        },
        quizResults: quizResults.slice(0, 5),
        subjectProgress,
        recommendedMentors,
        myMentors,
        upcomingSessions,
        notifications,
        weeklyActivity,
        pendingQuizzes,
        notificationCount: notifications.length,
      },
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/students/profile
export const getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId }).populate('userId', 'fullName email phoneNumber profilePhoto');
    if (!student) return res.status(404).json({ success: false, message: 'Student profile not found' });
    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/students/my-quizzes — grade + subject + proficiency aware
export const getStudentQuizzes = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId });
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    // Parse grade number: "Grade 7" → 7
    const gradeNum = parseInt((student.currentGrade || '').replace(/\D/g, '')) || 5;

    // Grade → expected difficulty band
    const gradeToDifficulty = (g) => {
      if (g <= 4) return ['Easy'];
      if (g <= 7) return ['Easy', 'Medium'];
      if (g <= 10) return ['Medium'];
      return ['Hard'];
    };
    const allowedDifficulties = gradeToDifficulty(gradeNum);

    // Subject proficiency map from student profile
    const proficiency = student.subjectProficiencyLevels
      ? Object.fromEntries(student.subjectProficiencyLevels)
      : {};

    // IDs already taken
    const taken = await QuizResult.find({ studentId: student._id }).distinct('quizId');

    // Quizzes that cover this grade for the student's subjects
    const gradeQuizzes = await Quiz.find({
      subject: { $in: student.subjectsInterested },
      isActive: true,
      gradeMin: { $lte: gradeNum },
      gradeMax: { $gte: gradeNum },
    }).select('-questions.correctAnswer -questions.explanation');

    // Advanced proficiency override — also fetch Hard quizzes for those subjects
    const advancedSubjects = Object.keys(proficiency).filter(
      s => proficiency[s] === 'Advanced' && student.subjectsInterested.includes(s)
    );
    let overrideQuizzes = [];
    if (advancedSubjects.length > 0) {
      overrideQuizzes = await Quiz.find({
        subject: { $in: advancedSubjects },
        difficultyLevel: 'Hard',
        isActive: true,
      }).select('-questions.correctAnswer -questions.explanation');
    }

    // Merge + deduplicate
    const seen = new Set();
    const merged = [];
    for (const q of [...gradeQuizzes, ...overrideQuizzes]) {
      const id = q._id.toString();
      if (!seen.has(id)) { seen.add(id); merged.push(q); }
    }

    // Apply per-subject difficulty filter
    const filtered = merged.filter(q => {
      const level = proficiency[q.subject];
      if (level === 'Advanced') return true;
      if (level === 'Intermediate') return ['Easy', 'Medium'].includes(q.difficultyLevel);
      return allowedDifficulties.includes(q.difficultyLevel);
    });

    const result = filtered.map(q => ({
      ...q.toObject(),
      isTaken: taken.some(id => id.toString() === q._id.toString()),
    }));

    res.json({ success: true, quizzes: result, studentGrade: gradeNum });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/students/trigger-matching — run matching after quiz
export const triggerMatching = async (req, res) => {
  try {
    await matchStudentWithMentors(req.userId);
    res.json({ success: true, message: 'Matching completed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
