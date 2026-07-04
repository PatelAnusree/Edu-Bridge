import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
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
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Session',
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    comment: String,
    reviewType: {
      type: String,
      enum: ['Teaching Quality', 'Communication', 'Knowledge', 'Punctuality', 'Overall'],
    },
    isVerified: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

reviewSchema.index({ mentorId: 1 });
reviewSchema.index({ studentId: 1 });

export default mongoose.model('Review', reviewSchema);
