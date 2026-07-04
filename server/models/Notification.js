import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: [
        'Registration',
        'EmailVerification',
        'MentorApproval',
        'MentorRejection',
        'MentorMatch',
        'SessionReminder',
        'QuizDeadline',
        'NewMessage',
        'SessionCancelled',
        'SessionRescheduled',
      ],
    },
    title: String,
    message: String,
    relatedId: mongoose.Schema.Types.ObjectId, // Can be mentorId, sessionId, etc.
    isRead: {
      type: Boolean,
      default: false,
    },
    readAt: Date,
    actionUrl: String, // Link to take action
  },
  { timestamps: true }
);

notificationSchema.index({ userId: 1, isRead: 1, createdAt: -1 });

export default mongoose.model('Notification', notificationSchema);
