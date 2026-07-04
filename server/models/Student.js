import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    parentGuardianName: String,
    parentGuardianPhone: String,
    age: Number,
    dateOfBirth: Date,
    gender: String,
    currentGrade: String,
    schoolName: String,
    board: {
      type: String,
      enum: ['SSC', 'CBSE', 'ICSE'],
    },
    mediumOfInstruction: String,
    address: String,
    city: String,
    emergencyContactEmail: String,
    
    // Learning preferences
    subjectsInterested: [String],
    subjectProficiencyLevels: {
      type: Map,
      of: String, // e.g., { "Mathematics": "Basic" }
    },
    
    // Extra-curricular interests
    extraCurricularInterests: [String],
    
    // Availability
    availableDays: [String],
    availableTimeSlots: [
      {
        startTime: String,
        endTime: String,
      },
    ],
    preferredSessionDuration: Number, // in minutes
    preferredLanguage: String,
    learningMode: {
      type: String,
      enum: ['Online', 'Offline', 'Both'],
    },
    
    // Learning goals
    reasonForJoining: String,
    academicGoals: String,
    skillsToImprove: [String],
    learningPurpose: {
      type: String,
      enum: ['School support', 'Exam preparation', 'Skill learning', 'Hobby development'],
    },
    
    // Additional info
    internetDeviceAccess: Boolean,
    accessibilityNeeds: String,
    parentConsentGiven: Boolean,
    
    // Progress tracking
    dailyStreak: {
      type: Number,
      default: 0,
    },
    totalPoints: {
      type: Number,
      default: 0,
    },
    quizScores: [
      {
        quizId: mongoose.Schema.Types.ObjectId,
        score: Number,
        attemptedAt: Date,
      },
    ],
    currentLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
  },
  { timestamps: true }
);

studentSchema.index({ city: 1, learningMode: 1 });

export default mongoose.model('Student', studentSchema);
