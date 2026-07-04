import Quiz from '../models/Quiz.js';
import QuizResult from '../models/QuizResult.js';
import Student from '../models/Student.js';

// GET /api/quizzes — list quizzes (no correct answers exposed)
export const getAllQuizzes = async (req, res) => {
  try {
    const { subject, difficulty } = req.query;
    const query = { isActive: true };
    if (subject) query.subject = subject;
    if (difficulty) query.difficultyLevel = difficulty;

    const quizzes = await Quiz.find(query).select('-questions.correctAnswer -questions.explanation');
    res.json({ success: true, quizzes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/quizzes/:quizId — get quiz for taking (no answers exposed until submit)
export const getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId)
      .select('-questions.correctAnswer -questions.explanation');
    if (!quiz) return res.status(404).json({ success: false, message: 'Quiz not found' });
    res.json({ success: true, quiz });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/quizzes/:quizId/submit
export const submitQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { answers, timeSpent } = req.body;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ success: false, message: 'Quiz not found' });

    // Resolve Student _id from userId
    const student = await Student.findOne({ userId: req.userId });
    if (!student) return res.status(404).json({ success: false, message: 'Student profile not found' });

    // Evaluate answers
    let correctCount = 0;
    const weakSubTopics = [];
    const evaluatedAnswers = answers.map((answer, index) => {
      const q = quiz.questions[index];
      const isCorrect = answer.selectedAnswer === q.correctAnswer;
      if (isCorrect) correctCount++;
      else weakSubTopics.push(q.question?.slice(0, 50));
      return { questionIndex: index, selectedAnswer: answer.selectedAnswer, isCorrect };
    });

    const percentage = Math.round((correctCount / quiz.questions.length) * 100);
    const isPassed = percentage >= quiz.passingPercentage;

    // Check previous attempts
    const prevAttempts = await QuizResult.countDocuments({ studentId: student._id, quizId });

    const quizResult = new QuizResult({
      studentId: student._id,
      quizId,
      score: correctCount,
      totalQuestions: quiz.questions.length,
      percentage,
      answers: evaluatedAnswers,
      timeSpent,
      isPassed,
      attemptNumber: prevAttempts + 1,
    });
    await quizResult.save();

    // Update student level based on all quiz averages
    const allResults = await QuizResult.find({ studentId: student._id });
    const avgPercentage = allResults.reduce((sum, r) => sum + r.percentage, 0) / allResults.length;

    let newLevel = 'Beginner';
    if (avgPercentage >= 80) newLevel = 'Advanced';
    else if (avgPercentage >= 55) newLevel = 'Intermediate';

    // Update quizScores array and level
    student.currentLevel = newLevel;
    student.totalPoints = (student.totalPoints || 0) + correctCount * 10;
    // Update daily streak
    const today = new Date().toDateString();
    const lastQuizDate = student.quizScores?.length
      ? new Date(student.quizScores[student.quizScores.length - 1].attemptedAt).toDateString()
      : null;
    if (lastQuizDate !== today) {
      student.dailyStreak = (student.dailyStreak || 0) + 1;
    }
    student.quizScores.push({ quizId, score: correctCount, attemptedAt: new Date() });
    await student.save();

    // Identify weak areas (questions answered wrong)
    const wrongIndexes = evaluatedAnswers.filter(a => !a.isCorrect).map(a => a.questionIndex);
    const weakAreas = wrongIndexes.map(i => quiz.questions[i]?.question?.slice(0, 60)).filter(Boolean);

    res.json({
      success: true,
      message: 'Quiz submitted successfully',
      result: {
        score: correctCount,
        totalQuestions: quiz.questions.length,
        percentage,
        isPassed,
        newLevel,
        weakAreas,
        correctAnswers: quiz.questions.map((q, i) => ({
          questionIndex: i,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
        })),
      },
    });
  } catch (error) {
    console.error('Quiz submit error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/quizzes/results/:quizId
export const getQuizResults = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.userId });
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    const results = await QuizResult.find({ quizId: req.params.quizId, studentId: student._id })
      .sort({ createdAt: -1 });
    res.json({ success: true, results });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/quizzes/create (admin only)
export const createQuiz = async (req, res) => {
  try {
    const { title, subject, description, difficulty, duration, questions, passingPercentage } = req.body;
    const quiz = new Quiz({
      title, subject, description,
      difficultyLevel: difficulty,
      duration, questions, passingPercentage,
      createdBy: req.userId,
    });
    await quiz.save();
    res.status(201).json({ success: true, message: 'Quiz created successfully', quiz });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
