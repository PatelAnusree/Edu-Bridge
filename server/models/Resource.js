import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    resourceType: {
      type: String,
      enum: ['Document', 'Video', 'Article', 'Quiz', 'Assignment'],
    },
    subject: String,
    gradeLevel: String,
    fileUrl: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    downloads: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

resourceSchema.index({ subject: 1, gradeLevel: 1 });

export default mongoose.model('Resource', resourceSchema);
