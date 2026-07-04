import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema(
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
    subject: String,
    topic: String,
    description: String,
    scheduledDate: {
      type: Date,
      required: true,
    },
    startTime: String,
    endTime: String,
    duration: Number, // in minutes
    sessionFormat: {
      type: String,
      enum: ['Online', 'Offline'],
    },
    meetingLink: String,
    location: String,
    status: {
      type: String,
      enum: ['Upcoming', 'Completed', 'Cancelled', 'Rescheduled'],
      default: 'Upcoming',
    },
    notes: String,
    sessionRecordingLink: String,
    studentFeedback: {
      rating: Number,
      comment: String,
    },
    mentorFeedback: {
      notes: String,
      progress: String,
    },
    cancellationReason: String,
    cancelledBy: {
      type: String,
      enum: ['Student', 'Mentor', 'Admin'],
    },
  },
  { timestamps: true }
);

sessionSchema.index({ studentId: 1, mentorId: 1 });
sessionSchema.index({ scheduledDate: 1, status: 1 });

export default mongoose.model('Session', sessionSchema);
