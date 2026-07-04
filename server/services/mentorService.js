import Mentor from '../models/Mentor.js';
import Match from '../models/Match.js';
import QuizResult from '../models/QuizResult.js';

const getWeakSubjects = (quizResults = []) => {
  const stats = new Map();

  for (const result of quizResults) {
    const subject = result.quizId?.subject || 'Unknown';
    if (!stats.has(subject)) {
      stats.set(subject, { total: 0, count: 0 });
    }
    const stat = stats.get(subject);
    stat.total += Number(result.percentage || 0);
    stat.count += 1;
  }

  return [...stats.entries()]
    .map(([subject, stat]) => ({
      subject,
      average: stat.count ? Math.round(stat.total / stat.count) : 0,
    }))
    .sort((a, b) => a.average - b.average)
    .slice(0, 5);
};

export const getMentorRecommendationContext = async (student) => {
  const quizResults = await QuizResult.find({ studentId: student._id })
    .populate('quizId', 'subject difficultyLevel title')
    .sort({ createdAt: -1 })
    .limit(20);

  const weakSubjects = getWeakSubjects(quizResults);

  const availableMentors = await Mentor.find({
    applicationStatus: 'Approved',
    $or: [
      { academicSubjects: { $in: student.subjectsInterested || [] } },
      { skillWorkshops: { $in: student.extraCurricularInterests || [] } },
    ],
  })
    .populate('userId', 'fullName profilePhoto')
    .sort({ averageRating: -1, totalReviews: -1 })
    .limit(10);

  const existingMatches = await Match.find({ studentId: student._id })
    .populate({ path: 'mentorId', populate: { path: 'userId', select: 'fullName profilePhoto' } })
    .sort({ matchScore: -1 })
    .limit(10);

  return {
    quizResults,
    weakSubjects,
    availableMentors,
    existingMatches,
  };
};