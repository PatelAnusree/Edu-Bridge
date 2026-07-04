import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    mentorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mentor',
      required: true,
    },
    matchScore: {
      type: Number,
      required: true, // 0-100
    },
    matchingFactors: {
      subjectMatch: Number,
      availabilityOverlap: Number,
      gradeMatch: Number,
      languageMatch: Number,
      experienceLevel: Number,
      locationModePreference: Number,
    },
    matchCategory: {
      type: String,
      enum: ['Top match', 'Good match', 'Alternative match'],
    },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Rejected', 'In Progress', 'Completed'],
      default: 'Pending',
    },
    acceptedAt: Date,
    startedAt: Date,
    completedAt: Date,
  },
  { timestamps: true }
);

matchSchema.index({ studentId: 1, status: 1 });
matchSchema.index({ mentorId: 1, status: 1 });
matchSchema.index({ matchScore: -1 });

export default mongoose.model('Match', matchSchema);
