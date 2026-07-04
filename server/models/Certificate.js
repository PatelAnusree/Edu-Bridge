import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    certificateType: {
      type: String,
      enum: ['Course Completion', 'Achievement Badge', 'Skill Certification'],
    },
    title: String,
    description: String,
    issuedDate: Date,
    certificateUrl: String,
    verificationCode: String,
  },
  { timestamps: true }
);

certificateSchema.index({ studentId: 1 });

export default mongoose.model('Certificate', certificateSchema);
