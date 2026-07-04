import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    subject: String,
    totalSessionsCompleted: Number,
    averageScore: Number,
    weakAreas: [String],
    strongAreas: [String],
    lastUpdated: Date,
    progressData: [
      {
        week: Date,
        score: Number,
        sessionsAttended: Number,
      },
    ],
  },
  { timestamps: true }
);

progressSchema.index({ studentId: 1, subject: 1 });

export default mongoose.model('Progress', progressSchema);
