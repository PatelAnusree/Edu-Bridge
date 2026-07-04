import QuizResult from '../models/QuizResult.js';
import Match from '../models/Match.js';
import Session from '../models/Session.js';
import Notification from '../models/Notification.js';
import Quiz from '../models/Quiz.js';
import Certificate from '../models/Certificate.js';
import Progress from '../models/Progress.js';

const getWeakSubjectsFromResults = (results = []) => {
  const subjectStats = new Map();

  for (const result of results) {
    const subject = result.quizId?.subject || result.subject || 'Unknown';
    if (!subjectStats.has(subject)) {
      subjectStats.set(subject, { total: 0, count: 0 });
    }
    const stat = subjectStats.get(subject);
    stat.total += Number(result.percentage || 0);
    stat.count += 1;
  }

  return [...subjectStats.entries()]
    .map(([subject, stat]) => ({
      subject,
      average: stat.count ? Math.round(stat.total / stat.count) : 0,
    }))
    .sort((a, b) => a.average - b.average);
};

export const getDashboardData = async (student) => {
  const quizResults = await QuizResult.find({ studentId: student._id })
    .populate('quizId', 'title subject difficultyLevel')
    .sort({ createdAt: -1 })
    .limit(20);

  const matches = await Match.find({ studentId: student._id })
    .populate({ path: 'mentorId', populate: { path: 'userId', select: 'fullName profilePhoto' } })
    .sort({ matchScore: -1 })
    .limit(10);

  const upcomingSessions = await Session.find({
    studentId: student._id,
    status: 'Upcoming',
    scheduledDate: { $gte: new Date() },
  })
    .populate({ path: 'mentorId', populate: { path: 'userId', select: 'fullName profilePhoto' } })
    .sort({ scheduledDate: 1 })
    .limit(10);

  const notifications = await Notification.find({ userId: student.userId, isRead: false })
    .sort({ createdAt: -1 })
    .limit(10);

  const certificates = await Certificate.find({ studentId: student._id })
    .sort({ issuedDate: -1, createdAt: -1 })
    .limit(10);

  const pendingQuizzes = await Quiz.find({
    subject: { $in: student.subjectsInterested || [] },
    isActive: true,
    _id: { $nin: quizResults.map((result) => result.quizId?._id).filter(Boolean) },
  }).select('title subject difficultyLevel duration gradeMin gradeMax');

  const progress = await Progress.find({ studentId: student._id }).sort({ lastUpdated: -1 });

  const weakSubjects = getWeakSubjectsFromResults(quizResults).slice(0, 3);
  const recentLearningActivity = [
    ...quizResults.slice(0, 3).map((result) => ({
      type: 'quiz',
      title: result.quizId?.title || 'Quiz',
      subject: result.quizId?.subject || 'Unknown',
      score: result.percentage || 0,
      date: result.createdAt,
    })),
    ...upcomingSessions.slice(0, 2).map((session) => ({
      type: 'session',
      title: session.subject || 'Session',
      mentor: session.mentorId?.userId?.fullName || 'Mentor',
      date: session.scheduledDate,
    })),
    ...notifications.slice(0, 2).map((notification) => ({
      type: 'notification',
      title: notification.title,
      message: notification.message,
      date: notification.createdAt,
    })),
  ].filter(Boolean);

  return {
    student: {
      id: student._id,
      name: student.userId?.fullName,
      board: student.board,
      class: student.currentGrade,
      subjects: student.subjectsInterested || [],
      extracurricularInterests: student.extraCurricularInterests || [],
      currentLevel: student.currentLevel,
      dailyStreak: student.dailyStreak || 0,
      totalPoints: student.totalPoints || 0,
      quizCompleted: quizResults.length > 0,
    },
    quizResults: quizResults.slice(0, 10),
    weakSubjects,
    matches,
    upcomingSessions,
    notifications,
    certificates,
    pendingQuizzes,
    progress,
    recentLearningActivity,
  };
};