import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    description: String,
    difficultyLevel: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    duration: {
      type: Number,
      required: true, // in minutes
    },
    questions: [
      {
        question: String,
        options: [String],
        correctAnswer: Number,
        explanation: String,
      },
    ],
    passingPercentage: {
      type: Number,
      default: 60,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    // Grade range this quiz targets (1–12)
    gradeMin: { type: Number, default: 1 },
    gradeMax: { type: Number, default: 12 },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

quizSchema.index({ subject: 1, difficultyLevel: 1 });
quizSchema.index({ subject: 1, gradeMin: 1, gradeMax: 1 });

export default mongoose.model('Quiz', quizSchema);
