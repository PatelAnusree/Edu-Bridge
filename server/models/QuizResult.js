import mongoose from 'mongoose';

const quizResultSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: true,
    },
    score: {
      type: Number,
      required: true,
    },
    totalQuestions: Number,
    percentage: Number,
    answers: [
      {
        questionIndex: Number,
        selectedAnswer: Number,
        isCorrect: Boolean,
      },
    ],
    timeSpent: Number, // in seconds
    attemptNumber: Number,
    isPassed: Boolean,
  },
  { timestamps: true }
);

quizResultSchema.index({ studentId: 1, quizId: 1 });
quizResultSchema.index({ createdAt: -1 });

export default mongoose.model('QuizResult', quizResultSchema);
