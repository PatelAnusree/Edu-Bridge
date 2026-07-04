import QuizResult from '../models/QuizResult.js';
import Quiz from '../models/Quiz.js';

export const getQuizContext = async (student) => {
  const quizResults = await QuizResult.find({ studentId: student._id })
    .populate('quizId', 'title subject difficultyLevel passingPercentage')
    .sort({ createdAt: -1 })
    .limit(20);

  const takenQuizIds = quizResults.map((result) => result.quizId?._id).filter(Boolean);

  const availableQuizzes = await Quiz.find({
    subject: { $in: student.subjectsInterested || [] },
    isActive: true,
    _id: { $nin: takenQuizIds },
  }).select('title subject difficultyLevel duration gradeMin gradeMax passingPercentage');

  const subjectStats = new Map();

  for (const result of quizResults) {
    const subject = result.quizId?.subject || 'Unknown';
    if (!subjectStats.has(subject)) {
      subjectStats.set(subject, { total: 0, count: 0 });
    }
    const stat = subjectStats.get(subject);
    stat.total += Number(result.percentage || 0);
    stat.count += 1;
  }

  const weakSubjects = [...subjectStats.entries()]
    .map(([subject, stat]) => ({
      subject,
      average: stat.count ? Math.round(stat.total / stat.count) : 0,
    }))
    .sort((a, b) => a.average - b.average);

  const averageScore = quizResults.length
    ? Math.round(quizResults.reduce((sum, result) => sum + Number(result.percentage || 0), 0) / quizResults.length)
    : 0;

  return {
    quizResults,
    availableQuizzes,
    weakSubjects,
    averageScore,
    completedQuizzes: quizResults.length,
  };
};