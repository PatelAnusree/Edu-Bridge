import QuizResult from '../models/QuizResult.js';
import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';

export const getStudyPlanContext = async (student) => {
  const quizResults = await QuizResult.find({ studentId: student._id })
    .populate('quizId', 'title subject difficultyLevel')
    .sort({ createdAt: -1 })
    .limit(20);

  const progress = await Progress.find({ studentId: student._id }).sort({ lastUpdated: -1 });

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

  const subjectAverages = [...stats.entries()].map(([subject, stat]) => ({
    subject,
    average: stat.count ? Math.round(stat.total / stat.count) : 0,
  }));

  const weakSubjects = subjectAverages
    .filter((item) => item.average < 70)
    .sort((a, b) => a.average - b.average);

  const completedQuizzes = quizResults.map((result) => ({
    title: result.quizId?.title,
    subject: result.quizId?.subject,
    percentage: result.percentage,
  }));

  const recommendedQuizzes = await Quiz.find({
    subject: { $in: student.subjectsInterested || [] },
    isActive: true,
  }).select('title subject difficultyLevel duration gradeMin gradeMax');

  return {
    quizResults,
    progress,
    weakSubjects,
    subjectAverages,
    completedQuizzes,
    recommendedQuizzes,
    averageScore: quizResults.length
      ? Math.round(quizResults.reduce((sum, item) => sum + Number(item.percentage || 0), 0) / quizResults.length)
      : 0,
  };
};